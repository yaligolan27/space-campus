"""How a formula is set: the small things that a book does and that nobody writes by hand.

A formula stands in a chapter as plain MathML. A browser sets it almost as a book does, except for these, which tidy() adds
to the tree of the formula when the packs are built (tools/build_hub_apollo.py):

  - sin θ, ln x: a small space after the name of a function, and between it and what it is multiplied by
  - T = −K: a minus that is a sign stands close to its number. Only a subtraction has air on both sides
  - brackets and bars are as high as what is inside them, and not as high as the whole line
  - a small space between a fraction and what stands beside it, and between a number and its unit
  - Δ and the other Greek capitals are upright, and the letter after them is slanted, as it is everywhere else
  - in small print (an index, a power, under a sum) the signs have no air around them

A space that the writer did set stays as it is. A node has a tag, attrs (a dict), kids (nodes and strings).

letters() marks, in a formula that is ready, the letters that a reader can press (the chapter's guide.formulas,
docs/lesson.md). A letter is named as it is said: r, m_1, v_e, Δλ, ṁ.

    python3 tools/formulas.py          # checks itself
"""
import unicodedata

FUNCTIONS = {"sin", "cos", "tan", "cot", "arcsin", "arccos", "arctan", "ln", "log", "exp"}
UNITS = {"km", "cm", "mm", "kg", "min", "Hz", "kHz", "MHz", "GHz", "dB", "dBm", "dBW"}      # one letter is a variable, unless it is written as text
CAPITALS = set("ΓΔΘΛΞΠΣΥΦΨΩ")
ROWS = {"math", "mrow", "msqrt", "mstyle", "mpadded", "mphantom", "menclose", "mtd"}
SCRIPTS = {"msub", "msup", "msubsup", "munder", "mover", "munderover", "mroot", "mmultiscripts"}      # from their second part on, small print
TALL = {"mfrac", "munder", "munderover", "msqrt", "mroot", "mtable"}      # what a bracket grows around
PAIRS = {"(": ")", "[": "]", "{": "}", "⟨": "⟩"}
AFTER = set("°′″!%")                 # signs that belong to what stands before them
UNSEEN = set("\u2061\u2062\u2063\u2064")
MINUS = set("−-+±∓")
BIG = set("∑∏∫")
THIN = "0.167em"


def els(n):
    return [k for k in n.kids if not isinstance(k, str)]


def text(n):
    return "".join(k if isinstance(k, str) else text(k) for k in n.kids).strip()


def base(n):
    """The thing itself, without its indices."""
    while n.tag in SCRIPTS and els(n):
        n = els(n)[0]
    return n


def tall(n, bar=False):
    return n.tag in TALL or (bar and n.tag == "mover") or any(tall(k, bar) for k in els(n))


def kind(n):
    """What n is for the thing that stands before it."""
    if n.tag == "mspace":
        return "space"
    b = base(n)
    if b.tag == "mi" and text(b) in FUNCTIONS:
        return "name"
    if b.tag == "mo" and (b is n or text(b) in BIG):
        t = text(b)
        if t in UNSEEN:
            return "unseen"
        if t in BIG:
            return "big"
        if t in PAIRS or (t == "|" and b.attrs.get("form") == "prefix"):
            return "open"
        if t in PAIRS.values() or t in AFTER or (t == "|" and b.attrs.get("form") == "postfix"):
            return "close"
        return "sign"
    if n.tag == "mrow" and els(n):
        return "open" if kind(els(n)[0]) == "open" else "thing"
    return "fraction" if n.tag == "mfrac" else "thing"


def pairs(kids):
    """The brackets and bars of one row that belong together, the inner ones first."""
    st, out = [], []
    for i, k in enumerate(kids):
        t = text(k) if k.tag == "mo" else ""
        if st and t and t == st[-1][1]:
            out.append((st.pop()[0], i))
        elif t in PAIRS or t == "|":
            st.append((i, PAIRS.get(t, "|")))
    return out


def tidy(n, small=False):
    """Sets the formula n, in place, and returns it."""
    make = type(n)
    if n.tag == "mi" and text(n) in CAPITALS:
        n.attrs.setdefault("mathvariant", "normal")
    kids = els(n)
    if not kids:
        return n
    row, out = n.tag in ROWS, []
    for i, k in enumerate(kids):
        t = text(k) if k.tag == "mi" and not k.attrs else ""
        if len(t) == 2 and (t[0] in CAPITALS or t == "dt"):      # Δv: two letters, each as it is on its own
            two = [make("mi", {"mathvariant": "normal"} if c in CAPITALS or t == "dt" and c == "d" else {}) for c in t]
            two[0].kids, two[1].kids = [t[0]], [t[1]]
            if row:
                out += ([make("mspace", {"width": THIN})] if t == "dt" and out else []) + two
                continue
            k = make("mrow")
            k.kids = two
        elif k.tag == "mtext" and k.kids and isinstance(k.kids[0], str) and k.kids[0][:1] == " " and k.kids[0].strip() and row and out:
            k.kids[0] = k.kids[0].lstrip(" ")                       # a space at the start of a text is not seen
            out.append(make("mspace", {"width": THIN}))
        out.append(tidy(k, small or (n.tag in SCRIPTS and i > 0)))
    n.kids = brackets(spaces(out, small, make), make) if row else out
    return n


def spaces(kids, small, make):
    for a, z in pairs(kids):
        bar = text(kids[a]) == "|"
        grows = any(tall(k, bar) for k in kids[a + 1:z])
        for k, form in ((kids[a], "prefix"), (kids[z], "postfix")):
            if bar:
                k.attrs.update(form=form, fence="true")
            k.attrs["stretchy"] = "true" if grows else "false"
    out, was = [], ""                    # was: what stands before. A sign that is not seen (the function sign) changes nothing
    for k in kids:
        now = kind(k)
        if now == "unseen":
            out.append(k)
            continue
        if k.tag == "mo" and now == "sign":
            t = text(k)
            if t in MINUS and was in ("sign", "open", "name", ""):
                k.attrs.setdefault("form", "prefix")
            elif t == "/":
                k.attrs.setdefault("lspace", "0" if small else "0.05em")
                k.attrs.setdefault("rspace", "0" if small else "0.05em")
            elif small and t != ",":
                k.attrs.setdefault("lspace", "0")
                k.attrs.setdefault("rspace", "0")
        t = "".join(x for x in k.kids if isinstance(x, str))
        unit = was == "number" and (k.tag == "mi" and t in UNITS or k.tag == "mtext" and t.isascii() and 0 < len(t) <= 3)
        some = ("thing", "number", "fraction", "close")
        if (was == "name" and now in ("thing", "fraction", "name", "big")
                or now == "name" and was in some
                or not small and (unit or now == "fraction" and was in some or was == "fraction" and now in ("thing", "open", "big"))):
            out.append(make("mspace", {"width": THIN}))
        out.append(k)
        was = "number" if k.tag == "mn" else "thing" if k.tag == "mrow" else now      # and for the thing after it: a bracket with all that is in it is one thing
    return out


def brackets(kids, make):
    """A tall bracket and what is in it become one thing, so it grows with that and not with the whole row."""
    kids = list(kids)
    for a, z in pairs(kids):
        if (a or z < len(kids) - 1) and any(k and tall(k, text(kids[a]) == "|") for k in kids[a + 1:z]):
            one = make("mrow")
            one.kids = [k for k in kids[a:z + 1] if k]
            kids[a:z + 1] = [one] + [None] * (z - a)
    return [k for k in kids if k]


def called(n):
    """The name of a letter: r, m_1, Δλ, ṁ (the arrow of a vector is not part of it). Of anything that is not a letter: nothing."""
    kids = els(n)
    if n.tag == "mi":
        return text(n)
    if n.tag == "mover" and len(kids) == 2:
        return unicodedata.normalize("NFC", called(kids[0]) + "\u0307") if text(kids[1]) == "˙" else called(kids[0])
    if n.tag in ("msub", "msubsup") and called(kids[0]):
        return called(kids[0]) + "_" + text(kids[1])
    if n.tag == "mrow" and len(kids) == 2 and text(kids[0]) in CAPITALS and kids[1].tag == "mi":
        return text(kids[0]) + text(kids[1])
    return ""


def letters(n, names):
    """Marks every letter of the list in the formula n, which tidy() has set: data-l is its place in the list. Returns the names that it did not find."""
    lost, rest = set(names), []
    if called(n) in names:
        n.attrs["data-l"] = str(names.index(called(n)))
        return lost - {called(n)}
    for k in n.kids:
        if n.tag in ROWS and rest and not isinstance(k, str) and not isinstance(rest[-1], str):
            two = type(n)("mrow")         # Δ and the letter after it are one letter here
            two.kids = [rest[-1], k]
            if called(two) in names and rest[-1].tag == "mi":
                rest[-1] = two
                continue
        rest.append(k)
    n.kids = rest
    for k in els(n):
        lost &= letters(k, names)
    return lost


if __name__ == "__main__":
    from xml.etree import ElementTree

    class N:
        def __init__(self, tag, attrs=None):
            self.tag, self.attrs, self.kids = tag, dict(attrs or {}), []

    def read(e):
        n = N(e.tag, e.attrib)
        n.kids = ([e.text] if e.text else []) + [x for c in e for x in [read(c)] + ([c.tail] if c.tail else [])]
        return n

    def show(n):
        """A formula as one line: _ a small space, ~ a minus that is a sign, < > a bracket that grows, ^ upright."""
        if isinstance(n, str):
            return n.strip()
        t = "".join(show(k) for k in n.kids)
        if n.tag == "mspace":
            return "_"
        if n.tag == "mo":
            t = "~" if n.attrs.get("form") == "prefix" and t in MINUS else t
            return t if n.attrs.get("stretchy") == "false" or t not in "()[]|" else {"(": "<", ")": ">", "[": "<", "]": ">"}.get(t, "‖")
        return "^" + t if n.attrs.get("mathvariant") == "normal" else "{" + t + "}" if n.tag in ("mrow", "mfrac") else t

    O, I, M = "<mo>%s</mo>", "<mi>%s</mi>", "<mn>%s</mn>"
    F = "<mfrac><mi>a</mi><mi>b</mi></mfrac>"
    bad = 0
    for src, want in [
        (I % "a" + I % "sin" + I % "θ", "a_sin_θ"),
        (I % "sin" + O % "\u2061" + I % "i" + O % "·" + I % "cos" + I % "i", "sin\u2061_i·cos_i"),
        (I % "sin" + O % "(" + I % "x" + O % ")", "sin(x)"),
        (M % "5" + "<msup><mi>sin</mi><mn>2</mn></msup>" + I % "i", "5_sin2_i"),
        (I % "log" + '<mspace width="0.2em"/>' + I % "p", "log_p"),
        (I % "T" + O % "=" + O % "−" + I % "K" + O % "−" + I % "D", "T=~K−D"),
        (O % "(" + O % "−" + M % "2" + O % ")", "(~2)"),
        (I % "a" + O % "(" + M % "1" + O % "−" + I % "e" + O % ")", "a(1−e)"),
        (I % "c" + O % "(" + F + O % ")" + O % "+" + O % "(" + I % "t" + O % ")", "c{<{ab}>}+(t)"),
        (O % "(" + F + O % ")", "<{ab}>"),
        (O % "|" + I % "x" + O % "|" + O % "=" + O % "|" + "<mover><mi>r</mi><mo>→</mo></mover>" + O % "|", "|x|={‖r→‖}"),
        (I % "G" + F + I % "v", "G_{ab}_v"),
        (M % "42" + "<mtext> km</mtext>", "42_km"),
        (M % "2" + I % "m", "2m"),
        (I % "Δv" + O % "=" + I % "Δ" + I % "t", "^Δv=^Δt"),
        (I % "ΔΩ" + I % "x" + I % "dt", "^Δ^Ωx_^dt"),
        ("<msub><mi>F</mi><mrow><mn>1</mn><mo>→</mo><mn>2</mn></mrow></msub>", "F{1→2}"),
        (M % "360" + O % "°" + O % "−" + I % "x", "360°−x"),
        ("<mrow>" + O % "(" + F + O % ")" + "</mrow>" + O % "−" + M % "1", "{<{ab}>}−1"),
    ]:
        tree = tidy(read(ElementTree.fromstring("<math>" + src + "</math>")))
        got = show(tree)
        if got != want or show(tidy(tree)) != want:      # and a second time changes nothing
            bad += 1
            print("✗", want, "but:", got, "and then:", show(tree))
    marks = lambda n: "" if isinstance(n, str) else (f"[{n.attrs['data-l']}:{text(n)}]" if "data-l" in n.attrs else "") + "".join(marks(k) for k in n.kids)
    for src, names, want, left in [
        (I % "G" + "<msub><mi>m</mi><mn>1</mn></msub><msup><mi>r</mi><mn>2</mn></msup>", ["m_1", "r"], "[0:m1][1:r]", set()),
        (I % "Δv" + O % "=" + I % "v" + O % "·" + I % "Δ" + I % "i", ["Δi", "Δv", "v"], "[1:Δv][2:v][0:Δi]", set()),
        ("<mover><mi>m</mi><mo>˙</mo></mover><msub><mi>v</mi><mi>e</mi></msub><mover><mi>a</mi><mo>→</mo></mover>", ["v_e", "ṁ", "a"], "[1:m˙][0:ve][2:a→]", set()),
        ("<mfrac><mrow><mi>v</mi><mi>r</mi></mrow><mi>v</mi></mfrac>", ["v", "T"], "[0:v][0:v]", {"T"}),
    ]:
        tree = tidy(read(ElementTree.fromstring("<math>" + src + "</math>")))
        lost, got = letters(tree, names), marks(tree)
        if got != want or lost != left:
            bad += 1
            print("✗", want, left, "but:", got, lost)
    print("✗" if bad else "✓", "the formulas:", "%d wrong" % bad if bad else "set as they should be")
    raise SystemExit(bad > 0)
