'use client';

/**
 * «Dars play gazetasi» — /yangiliklar sahifasi.
 * Ma’lumot: SITE_NEWS (news.jsx) + to‘liq maqolalar (gazeta-maqolalar.js).
 * Har bir sana — gazetaning bitta soni. Eng so‘nggi son — bosh sahifa.
 */
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Printer, Send, ChevronDown } from 'lucide-react';
import { SITE_NEWS, NEWS_CATS, NEWS_CHANNEL, NEWS_CHANNEL_URL, newsDate, isFreshNews, useNewsSeen } from './news';
import { NEWS_ARTICLES } from './gazeta-maqolalar';

const WEEKDAYS = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
const SUBJ = { 'ona-tili': 'Ona tili', adabiyot: 'Adabiyot' };
const RUBRICS = [['all', 'Hammasi'], ['dars', 'Yangi darslar'], ['oyin', 'O‘yinlar'], ['imkoniyat', 'Imkoniyatlar'], ['elon', 'E’lonlar']];

const weekday = (iso) => { const [y, m, d] = iso.split('-').map(Number); return WEEKDAYS[new Date(y, m - 1, d).getDay()]; };
const fullDate = (iso) => `${iso.slice(0, 4)}-yil ${newsDate(iso)}, ${weekday(iso)}`;
const dayTitle = (iso) => { const t = new Date(); t.setHours(0, 0, 0, 0); const [y, m, d] = iso.split('-').map(Number); const n = Math.round((t - new Date(y, m - 1, d)) / 864e5); return n === 0 ? 'Bugun' : n === 1 ? 'Kecha' : `${newsDate(iso)}`; };
const CAT_COLOR = { dars: '#1d4ed8', oyin: '#b45309', imkoniyat: '#0f766e', elon: '#9b2c1f' };
const gradeSpan = (g) => (!g || !g.length ? '' : g.length === 1 ? `${g[0]}-sinf` : `${Math.min(...g)}–${Math.max(...g)}-sinflar`);
const forWhom = (n) => [SUBJ[n.subj], gradeSpan(n.grades)].filter(Boolean).join(' • ');
const art = (n) => NEWS_ARTICLES[n.id] || {};

/* ---------- Gravyura uslubidagi rasmlar ---------- */
function Hatch({ id }) {
  return (
    <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="#1f1a14" strokeWidth="1.1" />
    </pattern>
  );
}

function Engraving({ cat, id }) {
  const h = `gzh-${id}`;
  const ink = '#1f1a14';
  const common = { fill: 'none', stroke: ink, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 400 230" role="img" aria-label="Rasm" className="mix-blend-multiply">
      <defs><Hatch id={h} /></defs>
      <rect x="1" y="1" width="398" height="228" fill="#efe5cf" stroke={ink} strokeWidth="1.5" />
      {/* nur chiziqlari */}
      {Array.from({ length: 13 }).map((_, i) => <line key={i} x1="200" y1="250" x2={-40 + i * 40} y2="0" stroke={ink} strokeOpacity=".07" strokeWidth="9" />)}
      <path d="M0 196 H400" stroke={ink} strokeWidth="1.5" />
      <rect x="0" y="196" width="400" height="34" fill={`url(#${h})`} opacity=".45" />
      {cat === 'dars' && (
        <g {...common}>
          <path d="M200 66 Q140 46 72 58 V186 Q140 174 200 194 Z" fill="#f8f2e2" />
          <path d="M200 66 Q260 46 328 58 V186 Q260 174 200 194 Z" fill="#f8f2e2" />
          <path d="M200 66 V194" />
          {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M88 ${82 + k * 16} Q140 ${74 + k * 16} 186 ${86 + k * 16}`} strokeWidth="1.2" />)}
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M214 ${86 + k * 16} Q260 ${74 + k * 16} 312 ${82 + k * 16}`} strokeWidth="1.2" />)}
          <path d="M226 160 l30 -8 l8 14 l-30 8 z" fill={`url(#${h})`} />
          <path d="M72 186 Q140 174 200 194 Q260 174 328 186 L334 196 H66 Z" fill={`url(#${h})`} />
          <path d="M300 30 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 l12 -5 z" fill={ink} />
          <path d="M96 28 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 z" fill={ink} />
        </g>
      )}
      {cat === 'oyin' && (
        <g {...common}>
          {[[150, 120, 'A'], [226, 120, 'B'], [188, 62, 'C']].map(([x, y, l]) => (
            <g key={l}>
              <path d={`M${x} ${y} l34 -18 l34 18 l-34 18 z`} fill="#f8f2e2" />
              <path d={`M${x} ${y} v62 l34 18 v-62 z`} fill="#fbf7ec" />
              <path d={`M${x + 68} ${y} v62 l-34 18 v-62 z`} fill={`url(#${h})`} />
              <text x={x + 17} y={y + 48} fontSize="26" fontWeight="900" fill={ink} stroke="none" textAnchor="middle" fontFamily="Playfair Display, serif">{l}</text>
            </g>
          ))}
          <path d="M88 60 l6 14 l15 2 l-11 10 l3 15 l-13 -7 l-13 7 l3 -15 l-11 -10 l15 -2 z" fill={ink} />
          <path d="M318 46 l4 10 l10 1 l-8 7 l2 10 l-8 -5 l-9 5 l2 -10 l-8 -7 l11 -1 z" fill="none" />
          <path d="M60 150 q20 -10 40 0 t40 0" strokeWidth="1.4" />
        </g>
      )}
      {cat === 'imkoniyat' && (
        <g {...common}>
          <rect x="110" y="26" width="180" height="86" rx="3" fill="#2f3b2c" />
          <path d="M126 50 h70 M126 66 h110 M126 82 h88" stroke="#efe5cf" strokeWidth="2" />
          <path d="M250 92 l20 -30" stroke="#efe5cf" strokeWidth="2" />
          {[100, 226].map((x) => (
            <g key={x}>
              <circle cx={x + 22} cy="134" r="11" fill="#f8f2e2" /><circle cx={x + 52} cy="134" r="11" fill="#f8f2e2" />
              <path d={`M${x + 12} 166 q10 -20 20 0 M${x + 42} 166 q10 -20 20 0`} fill="#fbf7ec" />
              <path d={`M${x} 160 h74 l4 8 h-82 z`} fill="#f8f2e2" />
              <path d={`M${x + 2} 168 v28 M${x + 72} 168 v28`} strokeWidth="3" />
              <rect x={x + 6} y="168" width="62" height="14" fill={`url(#${h})`} stroke="none" />
            </g>
          ))}
          <path d="M226 118 v-14 m-3 3 l3 -6 l3 6" />
          <path d="M60 40 v150 M340 40 v150" strokeWidth="1.2" />
        </g>
      )}
      {cat === 'elon' && (
        <g {...common}>
          <path d="M70 170 L230 92 L236 104 L76 182 Z" fill="#f8f2e2" />
          <path d="M230 92 Q268 54 300 46 Q318 96 300 150 Q270 128 236 104 Z" fill={`url(#${h})`} />
          <ellipse cx="300" cy="98" rx="14" ry="52" fill="#f8f2e2" />
          {[0, 1, 2].map((k) => <path key={k} d={`M${330 + k * 14} ${62 - k * 6} q${14 + k * 4} 36 0 ${72 + k * 12}`} />)}
          <path d="M70 170 l-8 4 l6 12 l8 -4" fill={ink} />
          {[110, 150, 190].map((x) => <path key={x} d={`M${x} ${163 - (x - 70) * 0.49} l4 8`} strokeWidth="1.4" />)}
        </g>
      )}
    </svg>
  );
}

/* ---------- Maqola ---------- */
function Story({ n, lead, open, onToggle, hl }) {
  const a = art(n);
  const c = NEWS_CATS[n.cat] || NEWS_CATS.elon;
  const who = forWhom(n);
  const color = CAT_COLOR[n.cat] || CAT_COLOR.elon;
  const hasMore = !!a.body;
  return (
    <article id={`news-${n.id}`} className={`scroll-mt-20 ${hl ? 'gz-hl' : ''} ${lead ? '' : 'gz-rule-b py-7'}`}>
      <div className="gz-sans flex flex-wrap items-center gap-2 text-sm font-black">
        <span className="rounded-full px-2.5 py-0.5 text-white" style={{ background: color }}>{c.label}</span>
        {who && <span className="rounded-full border border-[var(--gz-rule)] bg-[#fbf7ec] px-2.5 py-0.5 text-[var(--gz-ink)]">{who}</span>}
        {isFreshNews(n, 3) && <span className="gz-red uppercase tracking-wider">• Yangi</span>}
      </div>
      <h2 className={`gz-display mt-3 font-black ${lead ? 'text-[2.3rem] leading-[1.08] md:text-[3.2rem]' : 'text-[1.7rem] leading-[1.15] md:text-[2rem]'}`}>{n.title}</h2>
      <p className={`mt-3 ${lead ? 'text-xl md:text-[1.4rem]' : 'text-lg md:text-[1.2rem]'} leading-relaxed`}>{n.text}</p>
      {lead && (
        <figure className="gz-fig mt-6"><Engraving cat={n.cat} id={n.id} /></figure>
      )}
      {hasMore && (
        <>
          {open && (
            <div className="gz-body mt-5 border-l-4 pl-5 text-[1.12rem]" style={{ borderColor: color }}>
              {a.body.map((p, i) => <p key={i}>{p}</p>)}
              {a.box && (
                <div className="mt-4 rounded-xl bg-[#fbf7ec] p-4 ring-1 ring-[var(--gz-rule)]">
                  <div className="gz-sans text-sm font-black uppercase tracking-wider" style={{ color }}>{a.box.title}</div>
                  <ul className="mt-2 space-y-1.5">
                    {a.box.items.map((t) => <li key={t} className="flex gap-2"><span style={{ color }}>●</span>{t}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
          <button type="button" onClick={onToggle} aria-expanded={open}
            className="gz-sans gz-noprint mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--gz-ink)] px-4 py-1.5 text-base font-black hover:bg-[var(--gz-ink)] hover:text-[#f3ecdc]">
            {open ? 'Qisqartirish' : 'To‘liq o‘qish'} <ChevronDown size={18} className={open ? 'rotate-180' : ''} />
          </button>
        </>
      )}
    </article>
  );
}

/* ---------- Sahifa ---------- */
export default function GazetaPage() {
  const [rub, setRub] = useState('all');
  const [hl, setHl] = useState(null);
  const [open, setOpen] = useState(() => new Set());
  const { markAll, ready } = useNewsSeen();
  useEffect(() => { if (ready) markAll(); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const id = decodeURIComponent((window.location.hash || '').replace(/^#news-/, '').replace(/^#/, ''));
    if (!id || !SITE_NEWS.some((n) => n.id === id)) return undefined;
    setHl(id); setOpen(new Set([id]));
    const t = setTimeout(() => document.getElementById(`news-${id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250);
    return () => clearTimeout(t);
  }, []);
  const toggle = (id) => setOpen((s) => { const x = new Set(s); if (x.has(id)) x.delete(id); else x.add(id); return x; });

  const list = SITE_NEWS.filter((n) => rub === 'all' || n.cat === rub);
  const lead = rub === 'all' ? (SITE_NEWS.find((n) => n.top && n.date === SITE_NEWS[0].date) || SITE_NEWS[0]) : null;
  const groups = useMemo(() => {
    const m = new Map();
    list.filter((n) => n !== lead).forEach((n) => { if (!m.has(n.date)) m.set(n.date, []); m.get(n.date).push(n); });
    return [...m.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
  }, [list, lead]);
  const counts = Object.fromEntries(Object.keys(NEWS_CATS).map((k) => [k, SITE_NEWS.filter((n) => n.cat === k).length]));
  const today = SITE_NEWS[0].date;

  return (
    <div className="gz-paper">
      <div className="gz-noprint gz-sans sticky top-0 z-30 border-b border-[var(--gz-rule)] bg-[#f3ecdc]/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2.5">
          <a href="/" className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-base font-black hover:bg-[#e8dcc2]"><ArrowLeft size={18} /> Saytga qaytish</a>
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-base font-black hover:bg-[#e8dcc2]"><Printer size={17} /> Chop etish</button>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 md:pt-10">
        <header className="text-center">
          <h1 className="gz-display text-[3rem] font-black leading-none md:text-[4.6rem]">Dars play gazetasi</h1>
          <div className="gz-double mt-4 py-2 gz-sans text-sm font-bold uppercase tracking-[.12em]">
            {fullDate(today)} • {SITE_NEWS.length} ta yangilik
          </div>
          <p className="mt-4 text-xl leading-relaxed gz-soft">Saytga nima qo‘shildi va nima o‘zgardi — qisqa va tushunarli. Batafsil bilish uchun «To‘liq o‘qish»ni bosing.</p>
        </header>

        <nav className="gz-noprint gz-sans mt-6 flex flex-wrap justify-center gap-2" aria-label="Bo‘limlar">
          {RUBRICS.map(([k, l]) => {
            const on = rub === k;
            return (
              <button key={k} type="button" aria-pressed={on} onClick={() => setRub(k)}
                className={`rounded-full px-4 py-2 text-base font-black transition ${on ? 'bg-[var(--gz-ink)] text-[#f3ecdc]' : 'bg-[#fbf7ec] ring-1 ring-[var(--gz-rule)] hover:bg-[#e8dcc2]'}`}>
                {l} <span className={`ml-0.5 text-sm ${on ? 'text-amber-300' : 'gz-soft'}`}>{k === 'all' ? SITE_NEWS.length : counts[k]}</span>
              </button>
            );
          })}
        </nav>

        {lead && (
          <section className="mt-10">
            <div className="gz-sans mb-3 text-sm font-black uppercase tracking-[.16em] gz-red">Bosh yangilik</div>
            <Story n={lead} lead open={open.has(lead.id)} onToggle={() => toggle(lead.id)} hl={hl === lead.id} />
          </section>
        )}

        {groups.map(([date, items]) => (
          <section key={date} className="mt-12">
            <div className="gz-thick flex items-baseline justify-between gap-3 pt-3">
              <h2 className="gz-display text-3xl font-black">{dayTitle(date)}</h2>
              <span className="gz-sans text-sm font-bold uppercase tracking-wider gz-soft">{newsDate(date)}, {weekday(date)} • {items.length} ta</span>
            </div>
            {items.map((n) => <Story key={n.id} n={n} open={open.has(n.id)} onToggle={() => toggle(n.id)} hl={hl === n.id} />)}
          </section>
        ))}

        <a href={NEWS_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="gz-noprint gz-sans mt-12 flex items-center gap-4 rounded-2xl bg-[var(--gz-ink)] p-5 text-[#f3ecdc] hover:opacity-95">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white"><Send size={24} /></span>
          <span className="min-w-0">
            <span className="block text-lg font-black">Yangiliklarni Telegramda oling</span>
            <span className="block text-sm font-semibold opacity-80">@{NEWS_CHANNEL} — yangi dars va o‘yinlar haqida birinchi bo‘lib biling</span>
          </span>
        </a>
      </div>
    </div>
  );
}
