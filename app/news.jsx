'use client';

/**
 * Dars play — Yangiliklar: ma’lumot va komponentlar.
 * Landing (login sahifasi) va o‘qituvchi bosh sahifasida ishlatiladi.
 * Yangi yangilik qo‘shish: SITE_NEWS boshiga bitta obyekt qo‘shing (eng yangisi birinchi).
 *   id    — takrorlanmas qisqa nom
 *   date  — 'YYYY-MM-DD'
 *   cat   — 'dars' | 'imkoniyat' | 'oyin' | 'elon'
 *   subj  — ixtiyoriy: 'ona-tili' | 'adabiyot' (o‘qituvchiga «Sizning sinfingiz» belgisi uchun)
 *   grades— ixtiyoriy: [5, 6, ...]
 *   top   — ixtiyoriy: landingda katta karta bo‘lib chiqadi
 */
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen, Sparkles, Gamepad2, Megaphone, ArrowRight, X, Send, CalendarDays, Newspaper, Bell, ChevronDown, Check, LayoutGrid,
} from 'lucide-react';

export const NEWS_CHANNEL = 'dars_play';
export const NEWS_CHANNEL_URL = `https://t.me/${NEWS_CHANNEL}`;

export const SITE_NEWS = [
  { id: 'tanlash-12', date: '2026-12-15', cat: 'imkoniyat', top: true,
    title: 'O‘quvchi tanlashda 3 ta yangi usul',
    text: '«Omad avtomati» — dastakni torting, baraban ismlar bo‘ylab aylanib to‘xtaydi, ikki yulduz chiqsa — jekpot! «Sharlar» — ismli sharlar osmonda suzadi, nishon bittasini yoradi. «Yong‘oq tushadi» — yong‘oq mixlar orasidan sakrab, ismli uyachaga tushadi. Endi jami 12 ta usul.' },
  { id: 'chapak', date: '2026-12-15', cat: 'imkoniyat',
    title: 'Chapak — bir bosishda butun sinf olqishi',
    text: 'Sarlavhadagi «Asboblar» menyusida «Chapak» tugmasi paydo bo‘ldi: o‘quvchi yaxshi javob berganda bosing — sinf olqishi yangraydi. Haftaning yulduzlari e’lon qilinganda ham chapak chalinadi.' },
  { id: 'karnay-ovoz', date: '2026-12-15', cat: 'imkoniyat',
    title: 'Karnay-surnay jonlandi',
    text: 'O‘yin oxiridagi karnay-surnayda endi haqiqiy doira, nog‘ora va qarsak ovozlari yangraydi, ustidan karnayning bo‘kirishi va surnay kuyi chalinadi.' },
  { id: 'tabiiy-ovozlar', date: '2026-12-15', cat: 'imkoniyat',
    title: 'Ovozlar endi tabiiy',
    text: 'Elektron «pip»lar o‘rniga haqiqiy yozilgan ovozlar: to‘g‘ri va xato javob, baraban shiqirlashi, karta ochilishi, qo‘ng‘iroq, shar yorilishi, yong‘oqning taxtachaga tegishi va g‘alaba kuyi. Ovozni sarlavhadagi «Asboblar» menyusidan o‘chirish mumkin.' },
  { id: 'davomat', date: '2026-12-15', cat: 'imkoniyat',
    title: 'Davomat: bugun kim yo‘q?',
    text: 'Mavzular sahifasidagi «Davomat» tugmasi bilan kelmaganlarni belgilang — ular shu kuni baraban, kartalar, partalar va jamoalarga tushmaydi. Sarlavhadagi kichik tugmalar ham bitta «Asboblar» menyusiga yig‘ildi.' },
  { id: 'ot5-120', date: '2026-12-14', cat: 'dars', subj: 'ona-tili', grades: [5],
    title: 'Ona tili 5-sinf — 136 dars, yil to‘liq',
    text: '5-sinf Ona tili kursi yakunlandi: 61–136-darslar qo‘shildi — «Milliy qadriyatlar», «San’at», «Bolalar o‘yinlari», «Orzu va imkon», «Kitob – bilim bulog‘i» bo‘limlari, BSB va CHSB darslari tahlili bilan.' },
  { id: 'milliy-bezak', date: '2026-12-14', cat: 'imkoniyat',
    title: 'Do‘ppi naqshi, karnay-surnay va bayram tasmalari',
    text: 'Sayt bezagi sokinlashdi — yagona milliy motiv Chust do‘ppisi qalampiri. O‘yin oxirida karnay-surnay chalinadi va «Barakalla» muhri bosiladi, bayram kunlari sahifada bayram tasmasi chiqadi.' },
  { id: 'gaplab', date: '2026-12-14', cat: 'oyin', subj: 'ona-tili', grades: [5, 6, 7, 8, 9, 10], top: true,
    title: '«Gap laboratoriyasi» — gap bo‘laklari ko‘z oldingizda',
    text: 'Ona tilining barcha sinflarida yangi o‘yin: havoda suzib yurgan 3D bloklardan gap tuziladi yoki har bir so‘z o‘z bo‘lagi rangiga bo‘yaladi. To‘g‘ri javobdan keyin tagiga maktabdagi belgilar chiziladi va gap daraxti o‘sib chiqadi — kesimdan so‘roqlar beriladi.' },
  { id: 'ad5-full', date: '2026-12-14', cat: 'dars', subj: 'adabiyot', grades: [5],
    title: 'Adabiyot 5-sinf — 68 dars, yil to‘liq',
    text: 'Yillik rejaning hamma darslari tayyor: xalq ertaklari, hadislar, Navoiy hikoyatlari, Bobur ruboiylari, Kipling, Rodari, masallar va komiks loyihasi. BSB va CHSB darslari ham bor.' },
  { id: 'partalar', date: '2026-12-14', cat: 'imkoniyat',
    title: '«Partalar» — sinfingiz ekranda',
    text: 'O‘quvchi tanlashda yangi usul: haqiqiy sinfxona — yog‘och partalar, derazalar, ustoz stoli. Har bir o‘quvchi o‘z o‘rnida maktab formasidagi odamcha bo‘lib o‘tiradi, tepasida ismi. Tanlangan o‘quvchi ustiga nur tushadi va u qo‘l ko‘taradi. Jamoalar qatorlar bo‘yicha bir bosishda tuziladi. Xarita sinfga saqlanadi.' },
  { id: 'ballar-doskasi', date: '2026-12-14', cat: 'oyin',
    title: '«Ballar doskasi» o‘yini barcha sinflarda',
    text: '5 bo‘lim, har birida 10 dan 50 ballgacha savollar — jamoalar o‘zi savol tanlaydi. «Qaysi harf?» va «Imlo bellashuvi»ga darslikdan tashqari qiyin so‘zlar banki qo‘shildi.' },
  { id: 'adolatli-ball', date: '2026-12-14', cat: 'imkoniyat',
    title: 'Jamoaviy o‘yinda ball — g‘olib jamoaga',
    text: 'Jamoaviy o‘yinda eng ko‘p ball to‘plagan jamoaning har bir a’zosiga shu ball yoziladi, qolgan jamoalarga yozilmaydi. Teng kelsa — ikkala jamoaga. O‘yin oxirida kimga necha ball yozilgani ko‘rsatiladi. Partalarda familiya emas, ism ko‘rinadi.' },
  { id: 'ot5-60', date: '2026-12-13', cat: 'dars', subj: 'ona-tili', grades: [5],
    title: 'Ona tili 5-sinf: 1–60-darslar tayyor',
    text: 'Atoqli otlar, shakldosh so‘zlar, istak gap, joy nomlari imlosi va boshqa mavzular. Qolgan darslar ham tez orada.' },
  { id: '3d', date: '2026-12-13', cat: 'imkoniyat',
    title: 'Sayt yangi 3D ko‘rinishda',
    text: 'Kartalar sichqonchaga qarab egiladi, tugmalar hajmli, bosh sahifada aylantirsa bo‘ladigan girih yulduzi va kitoblar sahnasi.' },
  { id: 'maskotlar', date: '2026-12-13', cat: 'imkoniyat',
    title: '11 xil sinf maskoti',
    text: 'Bek bo‘ridan tashqari qor qoploni, burgut, alabay, Buxoro bug‘usi, jayron, lochin, silovsin, ayiq, tulki va boyqush — milliy kiyimda. To‘g‘ri javoblar bilan o‘sadi va mukofotlar kiyadi.' },
  { id: 'soat', date: '2026-12-13', cat: 'imkoniyat',
    title: 'Katta soat va dars taymeri',
    text: 'Sarlavhadagi soatni bosing: milliy naqshli siferblat, 1 dan 20 daqiqagacha taymer, oxirgi soniyalarda ovozli signal.' },
  { id: 'yulduzlar', date: '2026-12-13', cat: 'elon',
    title: 'Hafta va oy yulduzlari',
    text: 'Eng faol o‘quvchilar faqat o‘z maktabingiz ichida e’lon qilinadi. Maktablar va sinflar reytingi esa ismsiz, hammaga ochiq.' },
  { id: 'ot6-full', date: '2026-12-11', cat: 'dars', subj: 'ona-tili', grades: [6],
    title: 'Ona tili 6-sinf — 136 dars, yil yakunlandi',
    text: 'Barcha choraklar, BSB va CHSB darslari, batafsil qoida slaydlari va audiomatnlar.' },
  { id: 'darslarim', date: '2026-12-11', cat: 'elon',
    title: 'O‘qituvchi sahifasi soddalashdi',
    text: 'Kirgandan keyin faqat obunangizdagi fan va sinflar ko‘rinadi. «Darslarim» ekranida sinf guruhlari, mavzular esa bo‘limlar paneli bilan.' },
  { id: 'soz-oyinlari', date: '2026-12-08', cat: 'oyin',
    title: '5 ta yangi so‘z o‘yini',
    text: 'Krossvord, So‘ztop, Yettilik, Guruhlar va Tugunlar — barcha sinf va fanlarda, mavzu so‘zlari asosida.' },
  { id: 'ad6-full', date: '2026-12-08', cat: 'dars', subj: 'adabiyot', grades: [6],
    title: 'Adabiyot 6-sinf — 68 dars',
    text: 'Yillik reja to‘liq. 29 ta audio va video endi sayt ichida ochiladi — boshqa sahifaga o‘tish shart emas.' },
  { id: 'takrorlash', date: '2026-12-08', cat: 'imkoniyat',
    title: 'O‘yinlarda takrorlash',
    text: 'Test o‘yinlarida savollarning taxminan uchdan biri oldingi mavzulardan olinadi — o‘tilgan dars unutilmaydi.' },
  { id: 'bekatlar', date: '2026-12-07', cat: 'oyin', subj: 'adabiyot', grades: [6, 7, 8, 9, 10],
    title: '«O‘yin bekatlari» — Adabiyot 6–10',
    text: '8 bekatli jamoaviy sayohat: baraban, blits va savollar. Bitta o‘yinda savol takrorlanmaydi.' },
  { id: '7-full', date: '2026-12-05', cat: 'dars', subj: 'ona-tili', grades: [7],
    title: '7-sinf: Ona tili 102 dars, Adabiyot 68 dars',
    text: 'Ikkala fan bo‘yicha yillik reja to‘liq yopildi, darslar yangi ko‘rgazmali uslubda.' },
  { id: 'video', date: '2026-12-02', cat: 'imkoniyat',
    title: 'Darslik videolari sayt ichida',
    text: 'Videolar o‘z pleyerimizda ochiladi. Bir o‘yinda bitta savol ikki marta chiqmaydi.' },
  { id: 'ot9-10', date: '2026-12-01', cat: 'dars', subj: 'ona-tili', grades: [9, 10],
    title: '9- va 10-sinf Ona tili yangi uslubda',
    text: '9-sinfning 80 darsi va 10-sinfning 68 darsi to‘liq qayta yozildi: ko‘proq misol, jadval va qoida slaydlari.' },
  { id: 'ad10-full', date: '2026-11-30', cat: 'dars', subj: 'adabiyot', grades: [10],
    title: 'Adabiyot 10-sinf — 68 dars',
    text: '«Go‘ro‘g‘li»dan Remarkkacha — yillik reja to‘liq, 4 ta CHSB tahlili bilan.' },
];

export const NEWS_CATS = {
  dars: { label: 'Yangi darslar', icon: BookOpen, chip: 'bg-blue-50 text-blue-700', dot: 'bg-blue-600', grad: 'from-blue-600 to-blue-900' },
  imkoniyat: { label: 'Imkoniyat', icon: Sparkles, chip: 'bg-firuza-50 text-firuza-700', dot: 'bg-firuza-500', grad: 'from-firuza-500 to-firuza-700' },
  oyin: { label: 'O‘yinlar', icon: Gamepad2, chip: 'bg-amber-100 text-amber-900', dot: 'bg-amber-400', grad: 'from-amber-400 to-orange-500' },
  elon: { label: 'E’lon', icon: Megaphone, chip: 'bg-anor-100 text-anor-600', dot: 'bg-anor-500', grad: 'from-anor-400 to-anor-600' },
};

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const dayMs = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
export function newsDate(iso) { const [, m, d] = iso.split('-').map(Number); return `${d}-${MONTHS[m - 1]}`; }
export function newsAgo(iso) {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  const n = Math.round((t.getTime() - dayMs(iso)) / 864e5);
  if (n <= 0) return 'bugun';
  if (n === 1) return 'kecha';
  if (n < 7) return `${n} kun oldin`;
  return newsDate(iso);
}
export const isFreshNews = (n, days = 7) => Date.now() - dayMs(n.date) < days * 864e5;

/** Yangilik o‘qituvchining obunasiga tegishlimi (fan va sinf mos). */
export function newsForMe(n, access) {
  if (!access || !n.subj) return false;
  const g = access[n.subj] || [];
  return !n.grades || n.grades.some((x) => g.includes(x));
}

const SEEN_KEY = 'darsplay_news_seen_v1';
/** O‘qilmagan yangiliklar soni (shu brauzerda). */
export function useNewsSeen(items = SITE_NEWS) {
  const [seen, setSeen] = useState(null);
  useEffect(() => { try { setSeen(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]')); } catch { setSeen([]); } }, []);
  const unread = seen ? items.filter((n) => !seen.includes(n.id) && isFreshNews(n, 10)) : [];
  const markAll = () => {
    const ids = items.map((n) => n.id);
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)); } catch { /* yopiq */ }
    setSeen(ids);
  };
  return { unread, unreadIds: new Set(unread.map((n) => n.id)), markAll, ready: seen !== null };
}

function CatChip({ cat, small }) {
  const c = NEWS_CATS[cat] || NEWS_CATS.elon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-black ${small ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm'} ${c.chip}`}>
      <c.icon size={small ? 12 : 14} /> {c.label}
    </span>
  );
}

function FreshBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-anor-500 px-2 py-0.5 text-xs font-black uppercase tracking-wide text-white">
      <span className="relative flex h-1.5 w-1.5"><span className="dp-ping absolute inset-0 rounded-full bg-white" /><span className="relative h-1.5 w-1.5 rounded-full bg-white" /></span>
      Yangi
    </span>
  );
}

/** Hero ustidagi kichik e’lon tugmasi: eng so‘nggi yangilik. */
export function NewsTicker({ onOpen, items = SITE_NEWS }) {
  const [i, setI] = useState(0);
  const list = items.slice(0, 4);
  useEffect(() => {
    if (list.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % list.length), 4500);
    return () => clearInterval(t);
  }, [list.length]);
  const n = list[i];
  if (!n) return null;
  return (
    <button type="button" onClick={onOpen} className="group inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-white/90 py-1 pl-1 pr-3 text-left shadow-[0_6px_16px_-12px_rgba(27,36,64,.4)] transition hover:border-amber-300 hover:bg-white">
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-xs font-black uppercase tracking-wider text-amber-300"><Newspaper size={13} /> Yangilik</span>
      <span key={n.id} className="dp-rise min-w-0 truncate text-sm font-extrabold text-ink sm:text-base">{n.title}</span>
      <span className="hidden shrink-0 text-xs font-bold text-slate-400 sm:inline">{newsAgo(n.date)}</span>
      <ArrowRight size={16} className="shrink-0 text-ink transition group-hover:translate-x-0.5" />
    </button>
  );
}

/** Fan × sinf bo‘yicha tayyor darslar xaritasi. rows: [{ id, name, icon, counts: {5: n, ...} }] */
export function ReadinessGrid({ rows, grades = [5, 6, 7, 8, 9, 10, 11], mine = null }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-separate border-spacing-1 text-center sm:border-spacing-1.5">
        <thead>
          <tr>
            <th className="text-left text-xs font-black uppercase tracking-wider text-slate-400">Fan</th>
            {grades.map((g) => <th key={g} className="text-sm font-black text-slate-500">{g}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="whitespace-nowrap pr-1 text-left text-sm font-black text-ink sm:pr-2 sm:text-base">{r.name}</td>
              {grades.map((g) => {
                const n = r.counts[g] || 0;
                const my = mine && (mine[r.id] || []).includes(g);
                return (
                  <td key={g} title={n ? `${r.name}, ${g}-sinf: ${n} dars` : `${g}-sinf — tez orada`}
                    className={`h-10 min-w-[1.9rem] rounded-lg text-xs sm:h-11 sm:min-w-[2.6rem] sm:rounded-xl sm:text-sm font-black tabular-nums ${n ? (my ? 'bg-amber-400 text-ink ring-2 ring-amber-200' : 'bg-firuza-500 text-white') : 'bg-ganch text-slate-400'}`}>
                    {n || '…'}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold text-slate-500">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-firuza-500" /> tayyor darslar soni</span>
        {mine && <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-amber-400" /> sizning obunangiz</span>}
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-ganch ring-1 ring-line" /> tez orada</span>
      </div>
    </div>
  );
}

function ChannelCard({ dark }) {
  return (
    <a href={NEWS_CHANNEL_URL} target="_blank" rel="noopener noreferrer"
      className={`group relative flex items-center gap-4 overflow-hidden rounded-[1.6rem] p-5 transition hover:-translate-y-0.5 ${dark ? 'bg-ink text-white' : 'dp-sticker bg-white text-ink'}`}>
      {dark && <span className="dp-girih pointer-events-none absolute inset-0 opacity-40" />}
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-lg shadow-sky-500/30"><Send size={26} /></span>
      <span className="relative min-w-0 flex-1">
        <span className="block text-lg font-black leading-tight">Telegram kanalimiz</span>
        <span className={`block text-sm font-semibold ${dark ? 'text-blue-100' : 'text-slate-500'}`}>Yangi darslar va imkoniyatlar haqida birinchi bo‘lib biling — @{NEWS_CHANNEL}</span>
      </span>
      <ArrowRight size={22} className="relative shrink-0 transition group-hover:translate-x-1" />
    </a>
  );
}

function NewsRow({ n, fresh, mine, onClick, hl }) {
  const c = NEWS_CATS[n.cat] || NEWS_CATS.elon;
  return (
    <li id={`news-${n.id}`} className={`relative pl-8 ${hl ? 'rounded-2xl bg-amber-50 ring-2 ring-amber-300' : ''}`}>
      <span className={`absolute left-[7px] top-2 h-3.5 w-3.5 rounded-full ring-4 ring-white ${c.dot}`} />
      <div role={onClick ? 'button' : undefined} onClick={onClick} className="w-full rounded-2xl px-3 py-2.5 text-left">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-slate-400">{newsDate(n.date)}</span>
          <CatChip cat={n.cat} small />
          {fresh && <FreshBadge />}
          {mine && <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-black text-ink">Sizning sinfingiz</span>}
        </div>
        <div className="mt-1 text-lg font-black leading-snug text-ink">{n.title}</div>
        <p className="mt-0.5 text-base font-semibold leading-snug text-slate-600">{n.text}</p>
      </div>
    </li>
  );
}

/** Landing: «Yangiliklar» bo‘limining tanasi (sarlavhani page.jsx qo‘yadi). */
export function NewsBoard({ readiness, onGuest, items = SITE_NEWS, compact = false }) {
  const [cat, setCat] = useState('all');
  const [more, setMore] = useState(false);
  const feat = items.find((n) => n.top) || items[0];
  const rest = items.filter((n) => n.id !== feat.id && (cat === 'all' || n.cat === cat));
  const shown = compact ? rest.slice(0, 3) : more ? rest : rest.slice(0, 5);
  const counts = useMemo(() => Object.fromEntries(Object.keys(NEWS_CATS).map((k) => [k, items.filter((n) => n.cat === k).length])), [items]);
  const fc = NEWS_CATS[feat.cat];
  const week = items.filter((n) => isFreshNews(n, 7)).length;
  const month = items.filter((n) => isFreshNews(n, 30)).length;

  return (
    <div className={`mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] ${compact ? 'mt-10' : 'mt-14'}`}>
      <div className="min-w-0 space-y-6">
        {/* Asosiy yangilik */}
        <article data-tilt className="dp-sticker relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white md:p-9">
          <span className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
          <span className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${fc.grad} opacity-50 blur-3xl`} />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-black text-amber-300 ring-1 ring-white/15"><fc.icon size={15} /> {fc.label}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-100"><CalendarDays size={15} /> {newsDate(feat.date)} • {newsAgo(feat.date)}</span>
              {isFreshNews(feat) && <FreshBadge />}
            </div>
            <h3 className="mt-4 break-words text-3xl font-black leading-tight md:text-4xl">{feat.title}</h3>
            <p className="mt-3 max-w-2xl text-lg font-semibold leading-relaxed text-blue-50/90">{feat.text}</p>
            {onGuest && (
              <button type="button" onClick={onGuest} className="dp-btn mt-6 inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-lg font-black text-ink hover:bg-amber-300">
                <BookOpen size={20} /> Darslarni ko‘rish <ArrowRight size={18} />
              </button>
            )}
          </div>
        </article>

        {/* Lenta */}
        <div className="dp-sticker rounded-[2rem] bg-white p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-2xl font-black text-ink"><Newspaper size={24} className="text-blue-600" /> Yangiliklar lentasi</h3>
            {week > 0 && <span className="rounded-full bg-anor-100 px-3 py-1 text-sm font-black text-anor-600">Shu haftada: {week} ta{month > week ? ` • oyda: ${month}` : ''}</span>}
          </div>
          {!compact && <div className="mt-4 flex flex-wrap gap-2">
            {[['all', 'Hammasi', items.length - 1], ...Object.entries(NEWS_CATS).map(([k, v]) => [k, v.label, counts[k] - (feat.cat === k ? 1 : 0)])].map(([k, l, n]) => (
              <button key={k} type="button" onClick={() => { setCat(k); setMore(false); }}
                className={`rounded-xl px-3.5 py-2 text-base font-black transition ${cat === k ? 'bg-ink text-white' : 'bg-ganch text-ink hover:bg-amber-100'}`}>
                {l} <span className={`ml-1 text-xs ${cat === k ? 'text-amber-300' : 'text-slate-400'}`}>{n}</span>
              </button>
            ))}
          </div>}
          <ol className="relative mt-5 space-y-1 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:w-0.5 before:rounded before:bg-line">
            {shown.map((n) => <NewsRow key={n.id} n={n} fresh={isFreshNews(n, 3)} />)}
            {!shown.length && <li className="pl-8 text-base font-semibold text-slate-500">Bu bo‘limda hali yangilik yo‘q.</li>}
          </ol>
          {compact ? (
            <a href="/yangiliklar/" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-base font-black text-blue-700 hover:bg-blue-50">Barcha yangiliklar — gazetada <ArrowRight size={18} /></a>
          ) : rest.length > 5 && (
            <button type="button" onClick={() => setMore((m) => !m)} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-base font-black text-blue-700 hover:bg-blue-50">
              {more ? 'Kamroq ko‘rsatish' : `Yana ${rest.length - 5} ta yangilik`} <ChevronDown size={18} className={more ? 'rotate-180' : ''} />
            </button>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-6 lg:sticky lg:top-24 lg:self-start">
        {readiness && (
          <div className="dp-sticker rounded-[2rem] bg-white p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-xl font-black text-ink"><LayoutGrid size={22} className="text-firuza-600" /> Tayyor darslar xaritasi</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">Har katakda — shu sinf uchun tayyor darslar soni. Har hafta yangilanadi.</p>
            <div className="mt-4"><ReadinessGrid rows={readiness} /></div>
          </div>
        )}
        <ChannelCard dark />
        {!compact && <div className="dp-sticker rounded-[2rem] bg-paper p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-xl font-black text-ink"><Bell size={22} className="text-amber-600" /> Yaqinda</h3>
          <ul className="mt-3 space-y-2.5 text-base font-semibold text-slate-700">
            {['Ona tili 5-sinf — qolgan darslar', '11-sinf Ona tili va Adabiyot', 'Chorak yakunida o‘quvchilarga diplomlar'].map((t) => (
              <li key={t} className="flex items-start gap-2.5"><span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-amber-500" />{t}</li>
            ))}
          </ul>
        </div>}
      </div>
    </div>
  );
}

/** O‘qituvchi bosh sahifasi: ixcham yangiliklar kartasi. */
export function NewsCard({ access, onAll, items = SITE_NEWS }) {
  const { unread, unreadIds } = useNewsSeen(items);
  const top = items.slice(0, 4);
  return (
    <section className="dp-sticker dp-tint dp-tint-lojuvard relative overflow-hidden rounded-[1.75rem] bg-white p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-xl font-black text-ink">
          <span className="relative"><Newspaper size={22} className="text-blue-600" />{unread.length > 0 && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-anor-500 ring-2 ring-white" />}</span>
          Yangiliklar
        </h2>
        {unread.length > 0 && <span className="rounded-full bg-anor-500 px-2.5 py-0.5 text-sm font-black text-white">{unread.length} yangi</span>}
      </div>
      <ul className="mt-3 space-y-2">
        {top.map((n) => {
          const c = NEWS_CATS[n.cat] || NEWS_CATS.elon;
          const mine = newsForMe(n, access);
          return (
            <li key={n.id}>
              <button type="button" onClick={() => onAll?.(n.id)} className={`flex w-full items-start gap-3 rounded-2xl p-2.5 text-left transition hover:bg-paper ${unreadIds.has(n.id) ? 'bg-amber-50/70' : ''}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${c.grad}`}><c.icon size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-black leading-snug text-ink">{n.title}</span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-400">
                    {newsAgo(n.date)}
                    {mine && <span className="rounded-full bg-amber-400 px-1.5 py-px text-[11px] font-black text-ink">Sizning sinfingiz</span>}
                    {unreadIds.has(n.id) && <span className="h-1.5 w-1.5 rounded-full bg-anor-500" />}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => onAll?.()} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ganch py-2.5 text-base font-black text-ink transition hover:bg-amber-100">
        Barcha yangiliklar <ArrowRight size={18} />
      </button>
    </section>
  );
}

/** To‘liq yangiliklar oynasi (o‘qituvchi uchun). Ochilganda hammasi o‘qilgan deb belgilanadi. */
export function NewsModal({ access, focusId, onClose, readiness, items = SITE_NEWS }) {
  const { unreadIds, markAll, ready } = useNewsSeen(items);
  const [snap, setSnap] = useState(null);
  const [cat, setCat] = useState('all');
  const [onlyMine, setOnlyMine] = useState(false);
  useEffect(() => { if (ready && !snap) { setSnap(new Set(unreadIds)); markAll(); } }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  useEffect(() => {
    if (!focusId) return;
    const t = setTimeout(() => document.getElementById(`news-${focusId}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120);
    return () => clearTimeout(t);
  }, [focusId]);
  const list = items.filter((n) => (cat === 'all' || n.cat === cat) && (!onlyMine || newsForMe(n, access)));
  const hasMine = items.some((n) => newsForMe(n, access));
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Yangiliklar" className="dp-pop relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-white sm:rounded-[2rem]" onClick={(e) => e.stopPropagation()}>
        <div className="relative shrink-0 overflow-hidden bg-ink px-6 pb-5 pt-6 text-white">
          <span className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
          <button type="button" onClick={onClose} aria-label="Yopish" className="absolute right-4 top-4 rounded-full p-2 text-white/80 hover:bg-white/10"><X size={24} /></button>
          <h2 className="relative flex items-center gap-2 text-3xl font-black"><Newspaper size={28} className="text-amber-300" /> Dars play yangiliklari</h2>
          <p className="relative mt-1 text-base font-semibold text-blue-100">Saytga nima qo‘shildi va nima o‘zgardi</p>
          <div className="relative mt-4 flex flex-wrap gap-2">
            {[['all', 'Hammasi'], ...Object.entries(NEWS_CATS).map(([k, v]) => [k, v.label])].map(([k, l]) => (
              <button key={k} type="button" onClick={() => setCat(k)} className={`rounded-xl px-3 py-1.5 text-sm font-black transition ${cat === k ? 'bg-amber-400 text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>{l}</button>
            ))}
            {hasMine && (
              <button type="button" onClick={() => setOnlyMine((v) => !v)} className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-black transition ${onlyMine ? 'bg-amber-400 text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                {onlyMine && <Check size={15} strokeWidth={3} />} Faqat mening sinflarim
              </button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {readiness && cat === 'all' && !onlyMine && (
            <div className="mb-5 rounded-2xl bg-paper p-4 ring-1 ring-line">
              <div className="mb-2 flex items-center gap-2 text-base font-black text-ink"><LayoutGrid size={18} className="text-firuza-600" /> Tayyor darslar xaritasi</div>
              <ReadinessGrid rows={readiness} mine={access} />
            </div>
          )}
          <ol className="relative space-y-1 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:w-0.5 before:rounded before:bg-line">
            {list.map((n) => (
              <NewsRow key={n.id} n={n} hl={focusId === n.id} fresh={snap ? snap.has(n.id) : isFreshNews(n)} mine={newsForMe(n, access)} />
            ))}
            {!list.length && <li className="pl-8 text-base font-semibold text-slate-500">Bu bo‘limda yangilik yo‘q.</li>}
          </ol>
          <div className="mt-6"><ChannelCard /></div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
