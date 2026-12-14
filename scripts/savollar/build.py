#!/usr/bin/env python3
"""DSL -> JS. Usage: build.py <prefix> <N> <srcfile...>
prefix: ot8 | ad8 ; writes app/<dir>/<prefix>-savollar-N.js"""
import sys, re, json, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
prefix, N, files = sys.argv[1], sys.argv[2], sys.argv[3:]
def fix(s):
    s = s.strip()
    s = re.sub(r"([oOgG])[’'`]", lambda m: m.group(1) + '‘', s)
    s = s.replace("'", '’').replace('`', '‘')
    s = re.sub(r'\s+', ' ', s)
    return s
bank, slides, errs = {}, {}, []
cur = None; sl = None
for f in files:
    for ln, raw in enumerate(open(f, encoding='utf-8'), 1):
        line = raw.rstrip('\n')
        if not line.strip() or line.lstrip().startswith('//'): continue
        if line.startswith('@'):
            cur = line[1:].strip(); bank.setdefault(cur, []); slides.setdefault(cur, []); sl = None; continue
        if line.startswith('>'):
            tag, _, rest = line[1:].partition(' ')
            rest = fix(rest)
            if tag == 'slide':
                t, _, e = rest.partition('|'); sl = {'title': t.strip(), 'emoji': e.strip() or '💡'}; slides[cur].append(sl)
            elif tag in ('text', 'rule', 'note'): sl[tag] = rest
            elif tag == 'list': sl['list'] = [x.strip() for x in rest.split(';;') if x.strip()]
            elif tag == 'memo':
                t, _, d = rest.partition('::'); sl.setdefault('memo', []).append({'e': '📌', 't': t.strip(), 'd': d.strip()})
            elif tag == 'card':
                e, t, d = [x.strip() for x in rest.split('|', 2)]; sl.setdefault('cards', []).append({'e': e, 't': t, 'd': d})
            elif tag == 'sent':
                sl.setdefault('sents', {'items': []})['items'].append({'s': rest})
            elif tag == 'cmp':
                b, g, *w = [x.strip() for x in rest.split('|')]
                r = {'bad': b, 'good': g}
                if w: r['why'] = w[0]
                sl.setdefault('compare', {'rows': []})['rows'].append(r)
            else: errs.append(f'{f}:{ln} unknown tag {tag}')
            continue
        parts = [fix(p) for p in line.split('|')]
        if len(parts) != 5 or not all(parts):
            errs.append(f'{f}:{ln} bad: {line[:80]}'); continue
        q, *opts = parts
        if len({o.lower() for o in opts}) != 4: errs.append(f'{f}:{ln} dup opt: {line[:80]}')
        if len(q) > 190: errs.append(f'{f}:{ln} long q ({len(q)})')
        for o in opts:
            if len(o) > 90: errs.append(f'{f}:{ln} long opt ({len(o)}): {o[:40]}')
        if any(q.lower() == x[0].lower() and opts[0].lower() == x[1].lower() for x in bank[cur]): errs.append(f'{f}:{ln} dup q: {q[:60]}')
        bank[cur].append([q, *opts])
for e in errs: print('ERR', e)
d = 'ona-tili' if prefix.startswith('ot') else 'adabiyot'
tag = prefix.upper()
out = os.path.join(ROOT, "app", d, f"{prefix}-savollar-{N}.js")
with open(out, 'w', encoding='utf-8') as fh:
    fh.write(f"/* {prefix} savollar banki ({N}) — har mavzuga qo‘shimcha test savollari [savol, to‘g‘ri, xato, xato, xato]\n   va «Chuqurroq» tushuntirish slaydlari. Manba: build.py DSL. */\n")
    fh.write(f"export const {tag}_SAV{N} = " + json.dumps(bank, ensure_ascii=False, indent=0) + ";\n")
    fh.write(f"export const {tag}_CHQ{N} = " + json.dumps({k: v for k, v in slides.items() if v}, ensure_ascii=False, indent=1) + ";\n")
long0 = sum(1 for v in bank.values() for r in v if len(r[1]) > max(len(x) for x in r[2:]))
tot = sum(len(v) for v in bank.values())
print(out, {k: len(v) for k, v in bank.items()}, 'slides', {k: len(v) for k, v in slides.items()}, f'correct-longest {long0}/{tot}')
