'use client';
/* Ona tili darslari uchun ko‘rgazmali slayd bloklari (savolsiz, faqat tushuntirish).
   Slayd maydonlari:
   - morph:   { title?, items: [{ parts: [{ t, l?, c? }], eq?, d? }] }      — so‘z tarkibi bloklari
   - sents:   { title?, items: [{ s: 'Men {kitob|to‘ldiruvchi} o‘qidim.', d? }] } — rangli gap misollari
   - compare: { title?, labels?: [xato, to‘g‘ri], rows: [{ bad, good, why? }] } — noto‘g‘ri / to‘g‘ri
   - tree:    { root, d?, branches: [{ t, d?, ex?: [] , e? }] }            — tasnif sxemasi
   - memo:    { t?, d, e? } yoki shunday obyektlar massivi                   — «Yodda tuting» */
import { Check, X, Sparkles, GitBranch, Puzzle, MessageSquareQuote, ArrowRight } from 'lucide-react';

const G_COLORS = {
  blue: { block: 'bg-blue-600 text-white', soft: 'bg-blue-50 text-blue-900 ring-blue-200', line: 'decoration-blue-500', tag: 'bg-blue-600', dot: 'bg-blue-500' },
  amber: { block: 'bg-amber-400 text-amber-950', soft: 'bg-amber-50 text-amber-900 ring-amber-200', line: 'decoration-amber-500', tag: 'bg-amber-500', dot: 'bg-amber-500' },
  rose: { block: 'bg-rose-500 text-white', soft: 'bg-rose-50 text-rose-900 ring-rose-200', line: 'decoration-rose-500', tag: 'bg-rose-500', dot: 'bg-rose-500' },
  firuza: { block: 'bg-firuza-600 text-white', soft: 'bg-firuza-50 text-firuza-700 ring-firuza-300', line: 'decoration-firuza-500', tag: 'bg-firuza-600', dot: 'bg-firuza-500' },
  violet: { block: 'bg-violet-500 text-white', soft: 'bg-violet-50 text-violet-900 ring-violet-200', line: 'decoration-violet-500', tag: 'bg-violet-500', dot: 'bg-violet-500' },
  orange: { block: 'bg-orange-500 text-white', soft: 'bg-orange-50 text-orange-900 ring-orange-200', line: 'decoration-orange-500', tag: 'bg-orange-500', dot: 'bg-orange-500' },
  sky: { block: 'bg-sky-500 text-white', soft: 'bg-sky-50 text-sky-900 ring-sky-200', line: 'decoration-sky-500', tag: 'bg-sky-500', dot: 'bg-sky-500' },
  slate: { block: 'bg-slate-600 text-white', soft: 'bg-slate-50 text-slate-800 ring-slate-200', line: 'decoration-slate-500', tag: 'bg-slate-600', dot: 'bg-slate-500' },
};
const G_ORDER = ['blue', 'rose', 'firuza', 'amber', 'violet', 'orange', 'sky', 'slate'];
const gc = (c, k = 0) => G_COLORS[c] || G_COLORS[G_ORDER[k % G_ORDER.length]];

function Kicker({ icon: Icon, children }) {
  return (
    <div className="mb-3 inline-flex items-center gap-2 text-base font-extrabold uppercase tracking-wide text-slate-500">
      <Icon size={18} /> {children}
    </div>
  );
}

/* So‘z tarkibi: asos + qo‘shimchalar rangli bloklar bilan */
export function GramMorph({ m }) {
  return (
    <div className="mt-6 rounded-3xl bg-white p-5 md:p-6 ring-2 ring-line">
      <Kicker icon={Puzzle}>{m.title || 'Tuzilish sxemasi'}</Kicker>
      <div className="space-y-5">
        {m.items.map((it, k) => (
          <div key={k} className="flex flex-wrap items-center gap-x-2 gap-y-3">
            {it.parts.map((p, j) => {
              const col = gc(p.c, j === 0 ? 0 : j);
              return (
                <div key={j} className="flex items-center gap-2">
                  {j > 0 && <span className="text-2xl font-black text-slate-300">+</span>}
                  <div className="flex flex-col items-center">
                    <span className={`rounded-2xl px-4 py-2 text-2xl md:text-3xl font-black tracking-wide shadow-sm ${col.block}`}>{p.t}</span>
                    {p.l && <span className="mt-1 max-w-[11rem] text-center text-sm md:text-base font-bold leading-tight text-slate-500">{p.l}</span>}
                  </div>
                </div>
              );
            })}
            {it.eq && (
              <div className="flex items-center gap-2 self-start pt-2">
                <ArrowRight size={28} className="text-slate-300" />
                <span className="rounded-2xl bg-paper px-4 py-2 text-2xl md:text-3xl font-black text-ink ring-2 ring-line">{it.eq}</span>
              </div>
            )}
            {it.d && <p className="w-full text-lg md:text-xl leading-relaxed text-slate-600">{it.d}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Gap ichidagi {so‘z|yorliq} bo‘laklarini ajratish */
function parseMarked(s) {
  const out = [];
  const re = /\{([^{}|]+)(?:\|([^{}]+))?\}/g;
  let last = 0, mm;
  while ((mm = re.exec(s))) {
    if (mm.index > last) out.push({ t: s.slice(last, mm.index) });
    out.push({ t: mm[1], l: mm[2] || '', mark: true });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}

/* Rangli gap misollari: belgilangan so‘z ustida yorliq */
export function GramSents({ g }) {
  const labels = [];
  g.items.forEach((it) => parseMarked(it.s).forEach((p) => { if (p.mark && p.l && !labels.includes(p.l)) labels.push(p.l); }));
  const colorOf = (l) => (l ? gc(null, labels.indexOf(l)) : G_COLORS.amber);
  return (
    <div className="mt-6 rounded-3xl bg-paper p-5 md:p-6 ring-2 ring-line">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Kicker icon={MessageSquareQuote}>{g.title || 'Gaplarda ko‘ramiz'}</Kicker>
        {labels.length > 1 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {labels.map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-bold text-slate-600 ring-1 ring-line">
                <span className={`h-3 w-3 rounded-full ${colorOf(l).dot}`} /> {l}
              </span>
            ))}
          </div>
        )}
      </div>
      <ol className="space-y-4">
        {g.items.map((it, k) => (
          <li key={k} className="flex gap-3">
            <span className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-black text-white">{k + 1}</span>
            <div className="flex-1">
              <p className="text-2xl md:text-[1.7rem] leading-[1.9] text-slate-800">
                {parseMarked(it.s).map((p, j) => p.mark ? (
                  <span key={j}>
                    <span className={`rounded-lg px-1.5 py-0.5 font-extrabold ring-2 [box-decoration-break:clone] [-webkit-box-decoration-break:clone] ${colorOf(p.l).soft}`}>{p.t}</span>
                    {p.l && (
                      <span className={`ml-1 inline-block -translate-y-1 whitespace-nowrap rounded-md px-1.5 align-middle text-[0.7rem] md:text-xs font-extrabold uppercase leading-5 tracking-wide text-white ${colorOf(p.l).tag}`}>{p.l}</span>
                    )}
                  </span>
                ) : <span key={j}>{p.t}</span>)}
              </p>
              {it.d && <p className="mt-1 text-lg leading-relaxed text-slate-500">{it.d}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Noto‘g‘ri / To‘g‘ri */
export function GramCompare({ c }) {
  const [bl, gl] = c.labels || ['Noto‘g‘ri', 'To‘g‘ri'];
  const plain = !!c.plain; // plain: chap ustun xato emas, shunchaki taqqoslash
  return (
    <div className="mt-6">
      {c.title && <Kicker icon={Sparkles}>{c.title}</Kicker>}
      <div className="overflow-hidden rounded-3xl ring-2 ring-line">
        <div className="grid grid-cols-2 bg-ink text-white">
          <div className="flex items-center gap-2 px-5 py-3 text-lg font-extrabold"><span className={`flex h-7 w-7 items-center justify-center rounded-full ${plain ? 'bg-blue-500' : 'bg-anor-500'}`}>{plain ? <ArrowRight size={18} /> : <X size={18} />}</span>{bl}</div>
          <div className="flex items-center gap-2 px-5 py-3 text-lg font-extrabold"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-firuza-500">{plain ? <Sparkles size={16} /> : <Check size={18} />}</span>{gl}</div>
        </div>
        {c.rows.map((r, k) => (
          <div key={k} className={k % 2 ? 'bg-paper' : 'bg-white'}>
            <div className="grid grid-cols-2">
              <div className={`border-t border-line px-5 py-3 text-xl md:text-2xl ${plain ? 'text-slate-700' : 'text-anor-600'}`}><span className={plain ? '' : 'decoration-anor-400 decoration-2 line-through'}>{r.bad}</span></div>
              <div className="border-l border-t border-line px-5 py-3 text-xl md:text-2xl font-bold text-firuza-700">{r.good}</div>
            </div>
            {r.why && <div className="px-5 pb-3 text-base md:text-lg text-slate-500">💡 {r.why}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Tasnif sxemasi: ildiz va tarmoqlar */
export function GramTree({ t }) {
  const n = t.branches.length;
  const cols = n === 2 ? 'md:grid-cols-2' : n === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : n >= 5 ? 'md:grid-cols-3' : 'md:grid-cols-3';
  return (
    <div className="mt-6 rounded-3xl bg-white p-5 md:p-6 ring-2 ring-line">
      <Kicker icon={GitBranch}>Sxema</Kicker>
      <div className="flex flex-col items-center">
        <div className="rounded-2xl bg-ink px-6 py-3 text-center text-2xl md:text-3xl font-black text-white shadow-lg">{t.root}</div>
        {t.d && <p className="mt-2 max-w-3xl text-center text-lg text-slate-600">{t.d}</p>}
        <div className="h-6 w-1 rounded-full bg-line-strong" />
      </div>
      <div className={`relative grid gap-4 ${cols}`}>
        <span className="pointer-events-none absolute left-[8%] right-[8%] top-0 hidden h-1 rounded-full bg-line-strong md:block" />
        {t.branches.map((b, k) => {
          const col = gc(b.c, k);
          return (
            <div key={k} className="relative flex flex-col pt-4">
              <span className="absolute left-1/2 top-0 hidden h-4 w-1 -translate-x-1/2 rounded-full bg-line-strong md:block" />
              <div className={`flex-1 rounded-2xl p-4 ring-2 ${col.soft}`}>
                <div className="flex items-center gap-2">
                  {b.e && <span className="text-3xl">{b.e}</span>}
                  <span className="text-xl md:text-2xl font-black leading-tight">{b.t}</span>
                </div>
                {b.d && <p className="mt-2 text-lg leading-relaxed opacity-90">{b.d}</p>}
                {b.ex?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {b.ex.map((x) => <span key={x} className="rounded-xl bg-white/90 px-3 py-1 text-lg font-bold shadow-sm">{x}</span>)}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* «Yodda tuting» — kichik eslatma kartochkalari */
export function GramMemo({ m }) {
  const list = Array.isArray(m) ? m : [m];
  return (
    <div className={`mt-6 grid gap-4 ${list.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {list.map((x, k) => (
        <div key={k} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 p-5 md:p-6 ring-2 ring-amber-200">
          <span className="pointer-events-none absolute -right-3 -top-4 text-7xl opacity-20">{x.e || '📌'}</span>
          <div className="text-sm font-extrabold uppercase tracking-widest text-amber-700">{x.t || 'Yodda tuting'}</div>
          <p className="relative mt-1 text-xl md:text-2xl font-bold leading-relaxed text-amber-950">{x.d}</p>
        </div>
      ))}
    </div>
  );
}

export function GrammarBlocks({ s }) {
  return (
    <>
      {s.tree && <GramTree t={s.tree} />}
      {s.morph && <GramMorph m={s.morph} />}
      {s.sents && <GramSents g={s.sents} />}
      {s.compare && <GramCompare c={s.compare} />}
      {s.memo && <GramMemo m={s.memo} />}
    </>
  );
}
