#!/usr/bin/env python3
"""Writes nested style rules out, for the browsers that do not know them.

maslul/reading.css (how a topic is read) is written with rules inside rules. A browser knows them since 2023 only: on an iPhone that stops at
iOS 15 or 16, and in the last Chrome and Edge of Windows 7 and 8, a study page would stand without most of its look. So tools/build_web.sh puts
this form of the file on the site, the same for every browser:

    .doc{--a:1;.les-col{z-index:3}@media (min-width:9px){&.wide{gap:0}}}
    ->  .doc{--a:1} .doc .les-col{z-index:3} @media (min-width:9px){.doc.wide{gap:0}}

The light mode (light.css) stays as it is written: a browser that has light-dark() has nested rules too.

  python3 tools/flat_css.py <in.css> <out.css>
"""
import re
import sys

GROUP = ("@media", "@supports", "@container", "@layer")      # what stands around rules; any other @rule is copied whole


def cut(text, by):
    """text, cut at every character of `by` that stands outside of brackets and quotes."""
    out, deep, quote, start = [], 0, "", 0
    for i, c in enumerate(text):
        if quote:
            quote = "" if c == quote else quote
        elif c in "\"'":
            quote = c
        elif c in "([":
            deep += 1
        elif c in ")]":
            deep -= 1
        elif c in by and not deep:
            out.append(text[start:i])
            start = i + 1
    return out + [text[start:]]


def parse(text, i=0):
    """The inside of a block from text[i]: [declaration, or (what stands before its bracket, [its inside])], and where it ends."""
    items = []
    while i < len(text):
        head = cut(text[i:], ";{}")[0]
        i += len(head)
        end, head = text[i:i + 1], head.strip()
        if end == "{":
            inside, i = parse(text, i + 1)
            items.append((head, inside))
            continue
        if head:
            items.append(head)
        i += 1
        if end == "}":
            break
    return items, i


def under(parents, child):
    """The selector of a rule that stands inside a rule, as the browser reads it (CSS Nesting)."""
    parent = parents[0] if len(parents) == 1 else ":is(" + ",".join(parents) + ")"
    out = []
    for c in (x.strip() for x in cut(child, ",")):
        if "&" not in c:
            out.append(parent + ("" if c[0] in ">+~" else " ") + c)
        else:      # & is the whole parent: where something stands before it, a parent of several steps needs its own brackets
            whole = parent if len(cut(parent, " >+~")) == 1 else ":is(" + parent + ")"
            out.append((parent if c[0] == "&" else c[0]) + c[1:].replace("&", whole))
    return out


def flat(css):
    out, around = [], []      # around: the @media and the like that are open now

    def stand(at):
        while around != at[:len(around)]:
            around.pop()
            out.append("}\n")
        for a in at[len(around):]:
            around.append(a)
            out.append(a + "{\n")

    def write(items, parents, at):
        run = []

        def flush():
            if run:
                stand(at)
                out.append((",".join(parents) + "{" if parents else "") + ";".join(run) + ("}\n" if parents else ";\n"))
                run.clear()

        for it in items:
            if isinstance(it, str):
                run.append(it)
                continue
            flush()      # what is said after a rule stays after it
            head, inside = it
            if head.startswith(GROUP):
                write(inside, parents, at + [head])
            elif head.startswith("@"):
                stand(at)
                out.append(head + "{" + "".join(i + ";" if isinstance(i, str) else i[0] + "{" + ";".join(i[1]) + "}" for i in inside) + "}\n")
            else:
                write(inside, under(parents, head) if parents else [s.strip() for s in cut(head, ",")], at)
        flush()

    write(parse(re.sub(r"/\*.*?\*/", "", css, flags=re.S))[0], [], [])
    stand([])
    return "".join(out)


if __name__ == "__main__":
    src, dst = sys.argv[1:]
    with open(src, encoding="utf-8") as f:
        text = flat(f.read())
    with open(dst, "w", encoding="utf-8") as f:
        f.write("/* " + src + ", its nested rules written out by tools/flat_css.py: change it there */\n" + text)
