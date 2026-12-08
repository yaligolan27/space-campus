#!/usr/bin/env python3
"""Build the stage 4 demo into one self-contained index.html.
Also converts the 8 real Apollo review questions (topic 1) into the compact deck format."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'
KNOWN = ['accel-direction', 'vec-add']


def bt(s):
    return '`' + s.replace('\\', '\\\\').replace('`', "'").replace('${', '$ {') + '`'


def real_items():
    qs = json.loads((SRC / 'review-t1.json').read_text(encoding='utf-8'))['questions']
    out = []
    for qid, q in qs.items():
        atoms = [a for a in q['atoms'] if a in KNOWN]
        head = "{ id: '%s', a: %s, s: %d, real: 1, " % (qid, json.dumps(atoms), q['review']['stage'])
        if q['type'] == 'mcq':
            opts = sorted(q['options'], key=lambda o: 0 if o.get('correct') else 1)
            o = ', '.join('[%s, %s]' % (bt(x['text']), bt(x.get('why', ''))) for x in opts)
            out.append(head + "t: 'mcq', p: %s, o: [%s], x: %s }" % (bt(q['prompt']), o, bt(q.get('explanation', ''))))
        elif q['type'] == 'numeric':
            out.append(head + "t: 'num', p: %s, ans: %s, tol: %s, unit: %s, x: %s }" % (
                bt(q['prompt']), q['answer'], q['tolerance'], bt(q.get('unit', '')), bt(q.get('explanation', ''))))
        elif q['type'] == 'open':
            pts = ', '.join(bt(p.replace('אמרתי ש', '').replace('הבחנתי בין', 'הבחנה בין')) for p in q['selfCheck'])
            out.append(head + "t: 'open', p: %s, model: %s, pts: [%s] }" % (bt(q['prompt'].replace('תקן אותו', 'תקנו אותו')), bt(q['model']), pts))
    return 'ITEMS.push(\n' + ',\n'.join(out) + '\n);\n'


def js_bundle():
    parts = [(SRC / 'deck.js').read_text(encoding='utf-8'), real_items(), (SRC / 'engine.js').read_text(encoding='utf-8')]
    return parts


def main():
    deck, real, engine = js_bundle()
    if '--engine' in sys.argv:
        (ROOT / 'out').mkdir(exist_ok=True)
        (ROOT / 'out' / 'engine-bundle.js').write_text(deck + real + engine, encoding='utf-8')
        return
    ui = (SRC / 'ui.js').read_text(encoding='utf-8')
    css = (SRC / 'style.css').read_text(encoding='utf-8')
    html = (SRC / 'template.html').read_text(encoding='utf-8')
    js = (deck + real + engine + ui).replace('</script', '<\\/script')
    html = html.replace('/*__CSS__*/', css).replace('/*__JS__*/', js)
    (ROOT / 'out').mkdir(exist_ok=True)
    (ROOT / 'out' / 'index.html').write_text(html, encoding='utf-8')
    print('built', len(html.encode('utf-8')), 'bytes')


if __name__ == '__main__':
    main()
