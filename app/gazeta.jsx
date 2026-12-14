'use client';

/**
 * «Dars play gazetasi» — /yangiliklar sahifasi.
 * Ma’lumot: SITE_NEWS (news.jsx) + to‘liq maqolalar (gazeta-maqolalar.js).
 * Har bir sana — gazetaning bitta soni. Eng so‘nggi son — bosh sahifa.
 */
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Printer, Send, Scissors } from 'lucide-react';
import { SITE_NEWS, NEWS_CATS, NEWS_CHANNEL, NEWS_CHANNEL_URL, newsDate, isFreshNews, useNewsSeen } from './news';
import { NEWS_ARTICLES } from './gazeta-maqolalar';

const WEEKDAYS = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
const SUBJ = { 'ona-tili': 'Ona tili', adabiyot: 'Adabiyot' };
const RUBRICS = [['all', 'Bosh sahifa'], ['dars', 'Darslar'], ['imkoniyat', 'Imkoniyatlar'], ['oyin', 'O‘yinlar'], ['elon', 'E’lonlar'], ['arxiv', 'Arxiv']];
const RUBRIC_TITLE = { dars: 'Yangi darslar', imkoniyat: 'Imkoniyatlar', oyin: 'O‘yinlar', elon: 'E’lonlar' };

const weekday = (iso) => { const [y, m, d] = iso.split('-').map(Number); return WEEKDAYS[new Date(y, m - 1, d).getDay()]; };
const fullDate = (iso) => `${iso.slice(0, 4)}-yil ${newsDate(iso)}, ${weekday(iso)}`;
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
function Story({ n, size = 'md', hl, figure }) {
  const a = art(n);
  const body = a.body || [n.text];
  const c = NEWS_CATS[n.cat] || NEWS_CATS.elon;
  const who = forWhom(n);
  const H = size === 'lead' ? 'text-[2.4rem] leading-[1.04] md:text-[3.6rem]' : size === 'md' ? 'text-[1.7rem] leading-[1.1] md:text-[2rem]' : 'text-[1.35rem] leading-[1.15]';
  return (
    <article id={`news-${n.id}`} className={`gz-avoid scroll-mt-24 ${hl ? 'gz-hl' : ''} ${size === 'sm' ? 'mb-7 pb-6 gz-rule-b' : ''}`}>
      <div className="gz-kicker flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] md:text-xs">
        <span>{a.kicker || c.label}</span>
        {isFreshNews(n, 3) && <span className="rounded-sm bg-[var(--gz-red)] px-1.5 py-px text-[10px] tracking-[.12em] text-[#f3ecdc]">Yangi</span>}
      </div>
      <h2 className={`gz-display mt-2 font-black ${H}`}>{n.title}</h2>
      {(a.deck || (size !== 'sm' && !a.body)) && (
        <p className={`mt-3 italic gz-soft ${size === 'lead' ? 'text-xl md:text-2xl leading-snug' : 'text-lg leading-snug'}`}>{a.deck || ''}</p>
      )}
      <div className="gz-sans mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-wider gz-soft">
        <span>Muharririyat</span><span aria-hidden="true">•</span><span>{newsDate(n.date)}</span>
        {who && <><span aria-hidden="true">•</span><span className="text-[var(--gz-ink)]">{who}</span></>}
      </div>
      {figure && (
        <figure className="gz-fig mt-4">
          <Engraving cat={n.cat} id={n.id} />
          <figcaption className="mt-1.5 text-sm italic gz-soft">{RUBRIC_TITLE[n.cat] || 'Yangilik'} — Dars play muharririyati chizgan rasm.</figcaption>
        </figure>
      )}
      <div className={`gz-body mt-4 ${size === 'lead' ? 'gz-justify gz-cols-2 text-[1.1rem]' : size === 'md' ? 'text-[1.05rem]' : 'text-[1rem]'}`}>
        {body.map((p, i) => {
          if (i || size === 'sm') return <p key={i}>{p}</p>;
          const m = p.match(/^([«"“]?)([0-9A-Za-zА-Яа-яЎўҚқҒғҲҳ])(.*)$/s);
          if (!m) return <p key={i}>{p}</p>;
          return <p key={i}><span className="gz-cap">{m[1] && <span className="gz-cap-q">{m[1]}</span>}{m[2]}</span>{m[3]}</p>;
        })}
      </div>
      {a.box && (
        <aside className="gz-box gz-avoid mt-4 p-4">
          <div className="gz-kicker text-[11px]">{a.box.title}</div>
          <ul className="mt-2 space-y-1.5 text-[1rem]">
            {a.box.items.map((t) => <li key={t} className="flex gap-2"><span className="gz-red font-black">■</span>{t}</li>)}
          </ul>
        </aside>
      )}
    </article>
  );
}

/* ---------- Sahifa ---------- */
export default function GazetaPage() {
  const issues = useMemo(() => {
    const m = new Map();
    SITE_NEWS.forEach((n) => { if (!m.has(n.date)) m.set(n.date, []); m.get(n.date).push(n); });
    const arr = [...m.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([date, items]) => ({ date, items }));
    return arr.map((x, i) => ({ ...x, no: arr.length - i }));
  }, []);
  const [rub, setRub] = useState('all');
  const [hl, setHl] = useState(null);
  const { markAll, ready } = useNewsSeen();
  useEffect(() => { if (ready) markAll(); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const id = decodeURIComponent((window.location.hash || '').replace(/^#news-/, '').replace(/^#/, ''));
    if (!id || !SITE_NEWS.some((n) => n.id === id)) return undefined;
    setHl(id);
    const t = setTimeout(() => document.getElementById(`news-${id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 250);
    return () => clearTimeout(t);
  }, []);

  const latest = issues[0];
  const lead = latest.items.find((n) => n.top) || latest.items[0];
  const second = latest.items.filter((n) => n.id !== lead.id);
  const older = issues.slice(1);
  const week = SITE_NEWS.filter((n) => isFreshNews(n, 7)).length;
  const month = SITE_NEWS.filter((n) => isFreshNews(n, 31)).length;
  const counts = Object.fromEntries(Object.keys(NEWS_CATS).map((k) => [k, SITE_NEWS.filter((n) => n.cat === k).length]));
  const pick = (k) => { setRub(k); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className="gz-paper">
      {/* Saytga qaytish */}
      <div className="gz-noprint gz-sans sticky top-0 z-30 border-b border-[var(--gz-rule)] bg-[#f3ecdc]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 md:px-8">
          <a href="/" className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-base font-black hover:bg-[#e8dcc2]"><ArrowLeft size={18} /> Dars play’ga qaytish</a>
          <div className="flex items-center gap-2">
            <a href={NEWS_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-base font-black hover:bg-[#e8dcc2] sm:inline-flex"><Send size={17} /> @{NEWS_CHANNEL}</a>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--gz-ink)] px-3.5 py-1.5 text-base font-black hover:bg-[var(--gz-ink)] hover:text-[#f3ecdc]"><Printer size={17} /> Chop etish</button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-8 md:pt-8">
        {/* Gazeta bosh qismi */}
        <header>
          <div className="gz-sans flex flex-wrap items-center justify-between gap-2 text-[11px] font-black uppercase tracking-[.14em] md:text-xs">
            <span>№ {latest.no} • {fullDate(latest.date)}</span>
            <span className="hidden md:inline">O‘qituvchilar uchun nashr • 2026-yildan beri</span>
            <span>Narxi: bepul</span>
          </div>
          <div className="mt-3 grid grid-cols-1 items-center gap-4 gz-double py-4 md:grid-cols-[180px_1fr_180px] md:py-5">
            <div className="gz-box hidden p-3 text-center md:block">
              <div className="gz-kicker text-[10px]">Bu sonda</div>
              <div className="gz-display mt-1 text-4xl font-black">{latest.items.length}</div>
              <div className="text-sm italic gz-soft">ta yangilik</div>
            </div>
            <div className="text-center">
              <h1 className="gz-display text-[3.4rem] font-black leading-[.9] tracking-tight sm:text-[5rem] md:text-[6.6rem] lg:text-[7.6rem]">Dars play</h1>
              <div className="gz-sans mt-4 text-xs font-black uppercase tracking-[.5em] md:mt-6 md:text-sm">Gazetasi</div>
              <p className="mt-2 text-lg italic gz-soft md:text-xl">«Butun dars — bitta ekranda»</p>
            </div>
            <div className="gz-box hidden p-3 text-center md:block">
              <div className="gz-kicker text-[10px]">Telegram</div>
              <div className="gz-display mt-1 text-xl font-black leading-tight">@{NEWS_CHANNEL}</div>
              <div className="text-sm italic gz-soft">birinchi bo‘lib biling</div>
            </div>
          </div>
          <nav className="gz-noprint gz-sans gz-rule-b flex flex-wrap justify-center gap-x-1 gap-y-0 py-1 text-sm font-black uppercase tracking-[.12em] md:gap-x-4">
            {RUBRICS.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={rub === k} onClick={() => pick(k)} className="gz-tab px-2 py-2.5 hover:text-[var(--gz-red)]">
                {l}{counts[k] ? <span className="ml-1 text-[10px] gz-soft">{counts[k]}</span> : null}
              </button>
            ))}
          </nav>
        </header>

        {rub === 'all' && (
          <>
            {/* Bosh sahifa */}
            <section className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
              <div className="min-w-0">
                <Story n={lead} size="lead" figure hl={hl === lead.id} />
              </div>
              <aside className="min-w-0 space-y-7 lg:border-l lg:border-[var(--gz-rule)] lg:pl-8">
                <div>
                  <div className="gz-kicker text-xs">Bu sonda</div>
                  <ol className="mt-3 space-y-3">
                    {latest.items.map((n, i) => (
                      <li key={n.id} className="flex gap-3 gz-rule-b pb-3">
                        <span className="gz-display text-2xl font-black gz-red">{i + 1}</span>
                        <a href={`#news-${n.id}`} className="gz-display text-lg font-bold leading-snug hover:text-[var(--gz-red)]">{n.title}</a>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="gz-box p-4">
                  <div className="gz-kicker text-xs">Raqamlarda</div>
                  <dl className="mt-3 grid grid-cols-2 gap-3 text-center">
                    {[[week, 'shu haftada'], [month, 'shu oyda'], [counts.dars, 'dars xabari'], [counts.oyin, 'o‘yin xabari']].map(([v, l]) => (
                      <div key={l}><dt className="gz-display text-4xl font-black">{v}</dt><dd className="text-sm italic gz-soft">{l}</dd></div>
                    ))}
                  </dl>
                </div>
                <div className="border-y-2 border-[var(--gz-ink)] py-4">
                  <div className="gz-kicker text-xs">Sinf ob-havosi</div>
                  <p className="mt-2 text-[1.02rem] leading-relaxed">Bugun darsda — <b>quyoshli</b>. Bilim shamoli shimoldan, o‘yinlar ehtimoli — <b>100%</b>. Uy vazifasi: mo‘tadil, kechga tomon tarqaladi.</p>
                </div>
                <div>
                  <div className="gz-kicker text-xs">Yaqinda</div>
                  <ul className="mt-2 space-y-2 text-[1.02rem]">
                    {['Ona tili 5-sinf — qolgan darslar', '11-sinf Ona tili va Adabiyot', 'Chorak yakunida o‘quvchilarga diplomlar'].map((t) => (
                      <li key={t} className="flex gap-2"><span className="gz-red">—</span>{t}</li>
                    ))}
                  </ul>
                </div>
                <a href={NEWS_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="gz-coupon relative block p-4 hover:bg-[#ebe1c9]">
                  <Scissors size={18} className="absolute -top-3 left-4 bg-[var(--gz-bg)] px-0.5" />
                  <div className="gz-kicker text-xs">Obuna kuponi</div>
                  <div className="gz-display mt-1 text-xl font-black leading-tight">Yangiliklarni Telegramda oling</div>
                  <p className="mt-1 text-sm italic gz-soft">Kanal: @{NEWS_CHANNEL} — bepul, har hafta.</p>
                </a>
              </aside>
            </section>

            {second.length > 0 && (
              <section className="mt-10 gz-thick pt-6">
                <div className="gz-kicker mb-5 text-xs">Shu sonda yana</div>
                <div className="gz-cols-3">
                  {second.map((n, i) => (
                    <div key={n.id} className="gz-avoid mb-8 gz-rule-b pb-7">
                      <Story n={n} size="md" figure={i === 0} hl={hl === n.id} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {older.length > 0 && (
              <section className="mt-12">
                <div className="gz-double py-2 text-center">
                  <h2 className="gz-display text-3xl font-black md:text-4xl">Oldingi sonlar</h2>
                </div>
                {older.map((iss) => (
                  <div key={iss.date} className="mt-8">
                    <div className="gz-sans mb-5 flex items-center gap-3 text-xs font-black uppercase tracking-[.14em]">
                      <span className="whitespace-nowrap">№ {iss.no} • {fullDate(iss.date)}</span>
                      <span className="h-px flex-1 bg-[var(--gz-rule)]" />
                    </div>
                    <div className="gz-cols-3">
                      {iss.items.map((n) => <Story key={n.id} n={n} size="sm" hl={hl === n.id} />)}
                    </div>
                  </div>
                ))}
              </section>
            )}
          </>
        )}

        {RUBRIC_TITLE[rub] && (
          <section className="mt-8">
            <div className="text-center">
              <div className="gz-kicker text-xs">Rubrika</div>
              <h2 className="gz-display mt-1 text-4xl font-black md:text-5xl">{RUBRIC_TITLE[rub]}</h2>
              <p className="mt-1 italic gz-soft">{counts[rub]} ta maqola, eng yangisi birinchi</p>
            </div>
            <div className="gz-cols-3 mt-8">
              {SITE_NEWS.filter((n) => n.cat === rub).map((n) => <Story key={n.id} n={n} size="sm" hl={hl === n.id} />)}
            </div>
          </section>
        )}

        {rub === 'arxiv' && (
          <section className="mt-8">
            <h2 className="gz-display text-center text-4xl font-black md:text-5xl">Sonlar arxivi</h2>
            <div className="mx-auto mt-8 max-w-3xl">
              {issues.map((iss) => (
                <div key={iss.date} className="gz-rule-b grid grid-cols-[84px_1fr] gap-4 py-4">
                  <div className="text-center">
                    <div className="gz-display text-4xl font-black gz-red">№ {iss.no}</div>
                    <div className="gz-sans text-[11px] font-black uppercase tracking-wider gz-soft">{newsDate(iss.date)}</div>
                  </div>
                  <ul className="space-y-1.5">
                    {iss.items.map((n) => (
                      <li key={n.id}>
                        <button type="button" className="gz-link gz-display text-left text-lg font-bold leading-snug"
                          onClick={() => { setRub('all'); setHl(n.id); setTimeout(() => document.getElementById(`news-${n.id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80); }}>
                          {n.title}
                        </button>
                        <span className="gz-sans ml-2 text-[11px] font-black uppercase tracking-wider gz-soft">{(NEWS_CATS[n.cat] || NEWS_CATS.elon).label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-14 gz-double py-4 text-center">
          <div className="gz-display text-2xl font-black">Dars play gazetasi</div>
          <p className="mt-1 text-sm italic gz-soft">O‘zbekiston maktablari o‘qituvchilari uchun • darsplay.netlify.app • Telegram: @{NEWS_CHANNEL}</p>
          <p className="gz-sans mt-2 text-[11px] font-black uppercase tracking-[.14em] gz-soft">Tahririyat • © {latest.date.slice(0, 4)}</p>
        </footer>
      </div>
    </div>
  );
}
