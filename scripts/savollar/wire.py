#!/usr/bin/env python3
# ot8-bank.js va ad8-bank.js ni mavjud savollar fayllaridan qayta yasaydi
import glob, os, re
R=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app')
def gen(d, prefix, base_import, base_name, out_name):
    files = sorted(glob.glob(f'{R}/{d}/{prefix}-savollar-*.js'), key=lambda p: int(re.search(r'-(\d+)\.js$', p).group(1)))
    ns = [re.search(r'-(\d+)\.js$', p).group(1) for p in files]
    T = prefix.upper()
    lines = [f"/* {prefix}: mavzular + savollar banki (har mavzuda 100+ test) + «Chuqurroq» slaydlar. build: /bank/wire.py */",
             "import { withBank } from '../savollar';"]
    if base_import: lines.append(base_import)
    for n in ns: lines.append(f"import {{ {T}_SAV{n}, {T}_CHQ{n} }} from './{prefix}-savollar-{n}';")
    lines.append(f"export const {T}_BANKS = [{', '.join(f'{T}_SAV{n}' for n in ns)}];")
    lines.append(f"export const {T}_CHQS = [{', '.join(f'{T}_CHQ{n}' for n in ns)}];")
    if base_name: lines.append(f"export const {out_name} = withBank({base_name}, {T}_BANKS, {T}_CHQS);")
    open(f'{R}/{d}/{prefix}-bank.js','w').write('\n'.join(lines)+'\n')
    print(prefix, ns)
gen('ona-tili','ot8',"import { ONA_TILI_8_ALL } from './ot8';",'ONA_TILI_8_ALL','ONA_TILI_8_BANKED')
if glob.glob(f'{R}/adabiyot/ad8-savollar-*.js'): gen('adabiyot','ad8',None,None,None)
