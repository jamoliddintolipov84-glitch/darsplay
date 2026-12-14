'use client';
/* ============================================================
   GAP LABORATORIYASI — Ona tili (sintaksis)
   Rejimlar: «Gap tuzish» (3D bloklardan gap yig‘ish) va «Bo‘laklarni bo‘yash» (gap bo‘laklarini aniqlash).
   To‘g‘ri bo‘lgach: bo‘laklar rangga bo‘yaladi, maktabdagi tagiga chizish belgilari chiqadi
   va gap «daraxti» o‘sib chiqadi (kesim — ildiz, tarmoqlarda so‘roqlar).
   Props: { topic, grade, award(ball), nextTurn(), onFinish(), teamName, kit: { PrimaryButton, FeedbackBadge, playSound } }
   ============================================================ */
import { useMemo, useState } from 'react';
import { GAPLAB_BANK_EXTRA } from './gaplab-bank';
import { Blocks, Paintbrush, Shuffle, RotateCcw, Check, ArrowRight, Lightbulb, Sparkles, Undo2 } from 'lucide-react';

/* ---------- Gap bo‘laklari ---------- */
export const GAP_ROLES = {
  E: { name: 'Ega', short: 'Ega', q: 'kim? nima?', color: '#2F5BB7', soft: '#E3EBFA', line: 'Bir chiziq' },
  K: { name: 'Kesim', short: 'Kesim', q: 'nima qildi?', color: '#C8463D', soft: '#FBE6E3', line: 'Ikki chiziq' },
  T: { name: 'To‘ldiruvchi', short: 'To‘ldir.', q: 'kimni? nimani?', color: '#1F9488', soft: '#DDF3F0', line: 'Uzuq chiziq' },
  A: { name: 'Aniqlovchi', short: 'Aniql.', q: 'qanday? kimning?', color: '#C48A1C', soft: '#FBF0D9', line: 'To‘lqinli chiziq' },
  H: { name: 'Hol', short: 'Hol', q: 'qachon? qayerda? qanday?', color: '#7B4FC2', soft: '#EEE6FA', line: 'Nuqta-chiziq' },
};
export const GAP_ROLE_IDS = ['E', 'K', 'T', 'A', 'H'];
const HOL_KIND = { p: 'payt holi', o: 'o‘rin holi', h: 'holat holi', s: 'sabab holi', m: 'maqsad holi', q: 'miqdor holi' };

/* ---------- Gaplar banki ----------
   Yozuv: «so‘z/ROL» bo‘sh joy bilan ajratiladi. Ko‘p so‘zli bo‘lak: so‘zlar «_» bilan («olib_keldi»).
   ROL: E, K, T, A, Hp|Ho|Hh|Hs|Hm|Hq. «*» — atoqli ot (bosh harf bilan).
   «>n» — qaysi so‘zga bog‘lanishi (1 dan sanaladi). Standart: aniqlovchi — o‘ngdagi birinchi aniqlovchi bo‘lmagan so‘zga,
   qolganlari — kesimga. «?so‘roq» — so‘roqni qo‘lda berish (bo‘sh joy o‘rniga «_»). */
const BANK = [
  // 1-daraja (5–6-sinflar): 3–4 bo‘lak
  [1, 'Bolalar/E bog‘da/Ho o‘ynashdi/K'],
  [1, 'Lola/E* kitob/T o‘qidi/K'],
  [1, 'Ertalab/Hp qor/E yog‘di/K'],
  [1, 'Akam/E maktubni/T yozdi/K'],
  [1, 'Biz/E Toshkentga/Ho* bordik/K'],
  [1, 'Qushlar/E janubga/Ho uchib_ketdi/K'],
  [1, 'Onam/E mazali/A osh/T pishirdi/K'],
  [1, 'Kichkina/A mushuk/E sut/T ichdi/K'],
  [1, 'Bog‘bon/E daraxtlarni/T sug‘ordi/K'],
  [1, 'Darslar/E soat_sakkizda/Hp boshlanadi/K'],
  [1, 'Oyna/E shamoldan/Hs sindi/K?nima_bo‘ldi?'],
  [1, 'Dildora/E* ukasiga/T?kimga? kitob/T berdi/K'],
  [1, 'Quyosh/E charaqlab/Hh porladi/K'],
  [1, 'Shamol/E kechasi/Hp tindi/K?nima_bo‘ldi?'],
  [1, 'Ukam/E rasm/T chizyapti/K'],
  // 2-daraja (7-sinf): 5–6 bo‘lak
  [2, 'Mening/A ukam/E har_kuni/Hp stadionda/Ho yuguradi/K'],
  [2, 'Aqlli/A bola/E savolga/T tez/Hh javob_berdi/K'],
  [2, 'Bobom/E bog‘da/Ho chiroyli/A gullar/T o‘stiradi/K'],
  [2, 'Kecha/Hp kutubxonadan/Ho qiziqarli/A kitob/T oldim/K'],
  [2, 'Biz/E dam_olish_uchun/Hm tog‘ga/Ho bordik/K'],
  [2, 'Charchaganidan/Hs bola/E tez/Hh uxlab_qoldi/K'],
  [2, 'Ustoz/E darsni/T qiziqarli/Hh o‘tdi/K'],
  [2, 'Do‘stimning/A akasi/E shifoxonada/Ho ishlaydi/K'],
  [2, 'Bu/A?qaysi? yil/Hp maktabimizda/Ho yangi/A sport_zali/E ochildi/K?nima_qilindi?'],
  [2, 'Har_bir/A?qaysi? o‘quvchi/E uch_ta/A kitob/T o‘qidi/K'],
  [2, 'Oqshom/Hp osmonda/Ho yorqin/A yulduzlar/E paydo_bo‘ldi/K?nima_bo‘ldi?'],
  [2, 'Bolalar/E quvonganidan/Hs qiyqirib/Hh yugurishdi/K'],
  [2, 'Men/E bu/A?qaysi? kitobni/T ikki/A kunda/Hp o‘qib_chiqdim/K'],
  [2, 'Kuz/A?qaysi? faslida/Hp bog‘larda/Ho mevalar/E pishadi/K'],
  [2, 'Sinfimiz/A o‘quvchilari/E bayramga/T puxta/Hh tayyorlanishdi/K'],
  // 3-daraja (8–11-sinflar): 6–8 bo‘lak, bog‘lanishlar zanjiri
  [3, 'Samarqandning/A* qadimiy/A obidalari/E butun/A>5 dunyo/A sayyohlarini/T o‘ziga/T?kimga? tortadi/K'],
  [3, 'Yaxshi/A baho/T>3 olish_uchun/Hm Jasur/E* kechgacha/Hp tinmay/Hh shug‘ullandi/K'],
  [3, 'Hovlimizdagi/A?qaysi? keksa/A tut/E har_yili/Hp mo‘l/A hosil/T beradi/K'],
  [3, 'O‘qituvchimiz/E bizga/T?kimga? o‘zbek/A>4?qaysi? xalqining/A>6 boy/A tarixi_haqida/T gapirib_berdi/K'],
  [3, 'Toshkent/A* metrosi/E chiroyli/A bekatlari_bilan/T mashhur/K?qanday?'],
  [3, 'Toshkentdan/Ho* Samarqandgacha/Ho* tezyurar/A poyezd/E ikki/A soatda/Hp yetib_boradi/K'],
  [3, 'Dadam/E menga/T?kimga? tug‘ilgan/A kunimda/Hp yangi/A velosiped/T sovg‘a_qildi/K'],
  [3, 'Kuchli/A yomg‘irdan_keyin/Hp osmonda/Ho rang-barang/A kamalak/E paydo_bo‘ldi/K?nima_bo‘ldi?'],
  [3, 'Qishloq/A?qaysi? bolalari/E yozgi/A ta’tilda/Hp daryo_bo‘yida/Ho baliq/T tutishadi/K'],
  [3, 'Bahorgi/A yomg‘irlardan_so‘ng/Hp keng/A dalalar/E yam-yashil_bo‘ldi/K?qanday_bo‘ldi?'],
  [3, 'Tajribali/A usta/E eski/A uyimizni/T bir_haftada/Hp ta’mirlab_berdi/K'],
  [3, 'Kitobxonlar/E sevimli/A yozuvchisi_bilan/T kutubxonada/Ho uchrashdi/K'],
  [3, 'Mehnatkash/A dehqonlar/E ertadan_kechgacha/Hp paxta_dalasida/Ho ishlaydi/K'],
  [3, 'Navro‘z/A*?qaysi? bayramida/Hp mahallamiz/A ayollari/E qozonda/Ho sumalak/T pishirishdi/K'],
  [3, 'Sport_bilan/T>2 shug‘ullanadigan/A>3 odam/E kam/Hq?qanchalik? kasal_bo‘ladi/K?nima_bo‘ladi?'],
];

const ROLE_RE = /^(.+)\/(E|K|T|A|H[pohsmq]?)(\*)?(?:>(\d+))?(?:\?(.+))?$/;

function kesimQ(w) {
  const s = w.replace(/_/g, ' ').toLowerCase();
  if (/(moqda|ishmoqda)$/.test(s)) return /ishmoqda$/.test(s) ? 'nima qilishmoqda?' : 'nima qilmoqda?';
  if (/yapmiz$/.test(s)) return 'nima qilyapmiz?';
  if (/(a|y)miz$/.test(s)) return 'nima qilamiz?';
  if (/(a|y)man$/.test(s)) return 'nima qilaman?';
  if (/madi$/.test(s)) return 'nima qilmadi?';
  if (/(gan|kan|qan)$/.test(s)) return 'nima qilgan?';
  if (/ardi$/.test(s)) return 'nima qilardi?';
  if (/dik$/.test(s)) return 'nima qildik?';
  if (/dim$/.test(s)) return 'nima qildim?';
  if (/dilar$/.test(s)) return 'nima qilishdi?';
  if (/ishadi$/.test(s)) return 'nima qilishadi?';
  if (/yapti$/.test(s)) return 'nima qilyapti?';
  if (/(adi|ydi)$/.test(s)) return 'nima qiladi?';
  return 'nima qildi?';
}
/* Shaxs bildiruvchi so‘zlar — so‘roq «kim?», qolganlari «nima?» */
const PERSON_WORDS = new Set(['u', 'men', 'sen', 'biz', 'siz', 'ular', 'hamma', 'menga', 'senga', 'unga', 'bizga', 'sizga', 'ularga', 'meni', 'seni', 'uni', 'bizni', 'sizni', 'ularni', 'mendan', 'sendan', 'undan', 'bizdan', 'ulardan', 'o‘ziga', 'o‘zini', 'hammani', 'barcha']);
const PERSON_STEMS = ['o‘quvchi', 'bola', 'ona', 'oyi', 'ota', 'dad', 'do‘st', 'ustoz', 'o‘qituvchi', 'mehmon', 'odam', 'aka', 'uka', 'opa', 'singl', 'buvi', 'bobo', 'raqib', 'sayyoh', 'talaba', 'yozuvchi', 'shifokor', 'bemor', 'qiz', 'o‘g‘il', 'inson', 'sinfdosh', 'kitobxon', 'tomoshabin', 'aktyor', 'haydovchi', 'dehqon', 'usta', 'bog‘bon', 'sportchi', 'futbolchi', 'olim', 'jurnalist', 'ishchi', 'hakam', 'muhandis', 'rassom', 'shoir', 'oshpaz', 'nonvoy', 'cho‘pon', 'qo‘shni', 'yigit', 'keksa', 'bitiruvchi', 'direktor', 'kutubxonachi', 'navbatchi', 'pochtachi', 'duradgor', 'hamshira', 'quruvchi', 'mutaxassis', 'homiy', 'tadqiqotchi', 'ixtirochi', 'dasturchi', 'professor', 'chavandoz', 'kurashchi', 'bokschi', 'shaxmatchi', 'ekolog', 'yong‘inchi', 'o‘rmonchi', 'fuqaro', 'murabbiy', 'mehnatkash', 'rahbar', 'ota-ona', 'yosh', 'ayol', 'ahl', 'erkak', 'chaqaloq'];
const NOT_PERSON = /^(ona (til|yurt|tabiat|qishlog)|ota-bobolarimizdan qolgan|yoshlik|bolalik|qizil|oilaviy|xalqaro|usta(xona)|olim(piada))/;
function isPerson(w, proper, role) {
  const s = w.toLowerCase();
  const first = s.split(' ')[0];
  if (proper) return role === 'E';
  if (NOT_PERSON.test(s)) return false;
  if (PERSON_WORDS.has(first)) return true;
  return PERSON_STEMS.some((st) => first.startsWith(st));
}

function ownQ(role, sub, w, proper) {
  const s = w.replace(/_/g, ' ').toLowerCase();
  const who = isPerson(s, proper, role);
  if (role === 'E') return who ? 'kim?' : 'nima?';
  if (role === 'K') return kesimQ(w);
  if (role === 'T') {
    const k = who ? 'kim' : 'nima';
    if (/ bilan$/.test(s)) return `${k} bilan?`;
    if (/ haqida$/.test(s)) return `${k} haqida?`;
    if (/ uchun$/.test(s)) return `${k} uchun?`;
    if (/ orqali$/.test(s)) return `${k} orqali?`;
    if (/ni$/.test(s)) return `${k}ni?`;
    if (/(ga|ka|qa)$/.test(s)) return `${k}ga?`;
    if (/dan$/.test(s)) return `${k}dan?`;
    return `${k}?`;
  }
  if (role === 'A') {
    if (/ning$/.test(s)) return who || /^(mening|sening|uning|bizning|sizning|ularning|o‘zining)$/.test(s) ? 'kimning?' : 'nimaning?';
    if (/^(bir|ikki|uch|to‘rt|besh|olti|yetti|sakkiz|to‘qqiz|o‘n|yigirma|o‘ttiz|qirq|ellik|yuz)( ?ta)?$/.test(s)) return /ta$/.test(s) ? 'nechta?' : 'necha?';
    return 'qanday?';
  }
  if (role === 'H') {
    if (sub === 'p') return 'qachon?';
    if (sub === 'o') return /gacha$/.test(s) ? 'qayergacha?' : /dan$/.test(s) ? 'qayerdan?' : /(ga|ka|qa)$/.test(s) ? 'qayerga?' : 'qayerda?';
    if (sub === 'h') return 'qanday? qay tarzda?';
    if (sub === 's') return 'nega? nima sababdan?';
    if (sub === 'm') return 'nima uchun? nima maqsadda?';
    if (sub === 'q') return 'qancha?';
  }
  return '';
}

/** Gap yozuvini tokenlarga ajratadi: { i, w, role, sub, proper, head, q } */
export function parseSentence(src) {
  const raw = src.trim().split(/\s+/).map((p, i) => {
    const m = p.match(ROLE_RE);
    if (!m) throw new Error(`Gap laboratoriyasi: noto‘g‘ri yozuv «${p}»`);
    const role = m[2][0];
    const sub = m[2][1] || null;
    const w0 = m[1].replace(/_/g, ' ');
    return { i, w: m[3] ? w0 : w0.charAt(0).toLowerCase() + w0.slice(1), role, sub, proper: !!m[3], headN: m[4] ? Number(m[4]) - 1 : null, q: m[5] ? m[5].replace(/_/g, ' ') : null };
  });
  const k = raw.findIndex((t) => t.role === 'K');
  return raw.map((t) => {
    let head = null;
    if (t.role !== 'K') {
      if (t.headN != null) head = t.headN;
      else if (t.role === 'A') { head = raw.findIndex((x, j) => j > t.i && x.role !== 'A'); if (head < 0) head = k; }
      else head = k;
    }
    return { ...t, head, q: t.q || ownQ(t.role, t.sub, t.w, t.proper) };
  }).map((t, _, all) => {
    // Ko‘plikdagi ega + «-shdi» kesim → «nima qilishdi?» (yakka egada «ergashdi», «yaqinlashdi» — «nima qildi?»)
    if (t.role !== 'K' || t.q !== 'nima qildi?' || !/shdi$/.test(t.w)) return t;
    const ega = all.find((x) => x.role === 'E');
    const many = !ega || /lar(i|im|imiz|ingiz)?$/.test(ega.w) || /^(biz|ular)$/.test(ega.w);
    return many ? { ...t, q: 'nima qilishdi?' } : t;
  });
}

const ALL_BANK = (() => {
  const seen = new Set();
  return [...BANK, ...GAPLAB_BANK_EXTRA].filter(([, src]) => { const k = src.replace(/\/[^ ]+/g, '').toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
})();
export const GAPLAB_SENTENCES = ALL_BANK.map(([lv, src], id) => ({ id, lv, src, tokens: parseSentence(src) }));

/** Bloklar tartibi to‘g‘rimi? Qoida: har bir bo‘lak o‘zi bog‘langan so‘zdan oldin turadi
    va uning «oilasi» (bog‘langan so‘zlari) uzilmaydi. Ega, to‘ldiruvchi, hol o‘rni erkin — kesim oxirida. */
export function checkOrder(tokens, order) {
  const pos = {};
  order.forEach((ti, p) => { pos[ti] = p; });
  const kids = tokens.map((t) => tokens.filter((x) => x.head === t.i).map((x) => x.i));
  const span = (i) => { const all = [i]; const st = [...kids[i]]; while (st.length) { const c = st.pop(); all.push(c); st.push(...kids[c]); } return all.map((x) => pos[x]); };
  const root = tokens.find((t) => t.head == null);
  if (root && pos[root.i] !== order.length - 1) return { ok: false, bad: root.i, why: `Kesim («${root.w}») gap oxirida keladi.` };
  for (const t of tokens) {
    if (t.head == null) continue;
    if (pos[t.i] > pos[t.head]) return { ok: false, bad: t.i, other: t.head, why: `«${t.w}» bog‘langan so‘zi «${tokens[t.head].w}»dan oldin kelishi kerak.` };
  }
  // Aniqlovchi bilan aniqlanmish orasiga begona so‘z tushmasin
  for (const t of tokens) {
    if (t.role !== 'A' || t.head == null) continue;
    for (let p = pos[t.i] + 1; p < pos[t.head]; p++) {
      let x = tokens[order[p]]; let inside = false;
      while (x && x.head != null) { if (x.head === t.head) { inside = true; break; } x = tokens[x.head]; }
      if (!inside) return { ok: false, bad: t.i, other: t.head, why: `«${t.w}» o‘zi aniqlayotgan «${tokens[t.head].w}» so‘zi yonida turishi kerak.` };
    }
  }
  for (const t of tokens) {
    if (t.head == null) continue;
    const s = span(t.i);
    if (Math.max(...s) - Math.min(...s) + 1 !== s.length) return { ok: false, bad: t.i, why: `«${t.w}» va unga bog‘langan so‘zlar yonma-yon turishi kerak.` };
  }
  return { ok: true };
}

const qShort = (q) => { const a = q.split('? ')[0]; return a.endsWith('?') ? a : `${a}?`; };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const shown = (t, first) => (first || t.proper ? cap(t.w) : t.w);
const endMark = () => '.';
function shuffleArr(a) { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }

/* ---------- Tagiga chizish (maktab belgilari) ---------- */
const WAVE = (c) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6'%3E%3Cpath d='M0 3 Q3 0 6 3 T12 3' fill='none' stroke='${encodeURIComponent(c)}' stroke-width='2'/%3E%3C/svg%3E")`;
function underlineStyle(role) {
  const c = GAP_ROLES[role].color;
  if (role === 'E') return { borderBottom: `3px solid ${c}` };
  if (role === 'K') return { borderBottom: `3px double ${c}`, borderBottomWidth: 7 };
  if (role === 'T') return { borderBottom: `3px dashed ${c}` };
  if (role === 'A') return { backgroundImage: WAVE(c), backgroundRepeat: 'repeat-x', backgroundPosition: 'bottom', backgroundSize: '12px 6px', paddingBottom: 8 };
  return { backgroundImage: `repeating-linear-gradient(90deg, ${c} 0 12px, transparent 12px 16px, ${c} 16px 19px, transparent 19px 23px)`, backgroundRepeat: 'no-repeat', backgroundPosition: 'bottom', backgroundSize: '100% 3px', paddingBottom: 6 };
}

export function SentenceMarks({ tokens, order, big }) {
  const ord = order || tokens.map((t) => t.i);
  return (
    <div className={`flex flex-wrap items-end justify-center gap-x-4 gap-y-3 font-black text-ink ${big ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>
      {ord.map((ti, p) => {
        const t = tokens[ti];
        return (
          <span key={ti} className="gl-rise relative pb-1" style={{ ...underlineStyle(t.role), animationDelay: `${p * 70}ms` }}>
            {shown(t, p === 0)}{p === ord.length - 1 ? endMark() : ''}
          </span>
        );
      })}
    </div>
  );
}

export function RoleLegend({ compact }) {
  return (
    <div className={`flex flex-wrap justify-center ${compact ? 'gap-2' : 'gap-3'}`}>
      {GAP_ROLE_IDS.map((r) => (
        <span key={r} className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-sm font-bold text-ink ring-1 ring-line">
          <span className="h-3 w-3 rounded-full" style={{ background: GAP_ROLES[r].color }} />
          {GAP_ROLES[r].name}
          <span className="inline-block w-8 pb-0.5" style={underlineStyle(r)}>&nbsp;</span>
        </span>
      ))}
    </div>
  );
}

/* ---------- Gap daraxti ---------- */
export function SyntaxTree({ tokens, order }) {
  const ord = order || tokens.map((t) => t.i);
  const depth = (t) => { let d = 0; let x = t; while (x.head != null && d < 12) { x = tokens[x.head]; d += 1; } return d; };
  const maxD = Math.max(...tokens.map(depth));
  const label = (t) => shown(t, ord[0] === t.i);
  const nodeW = (t) => Math.max(104, label(t).length * 14.5 + 36);
  const GAP = 34; const PAD = 24;
  const xs = {}; let cur = PAD;
  ord.forEach((ti) => { const w = nodeW(tokens[ti]); xs[ti] = cur + w / 2; cur += w + GAP; });
  let W = cur - GAP + PAD;
  if (W < 720) { const sh = (720 - W) / 2; Object.keys(xs).forEach((k) => { xs[k] += sh; }); W = 720; }
  const rowH = 160;
  const H = maxD * rowH + 100;
  const node = (t) => ({ x: xs[t.i], y: 40 + depth(t) * rowH });
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto block h-auto w-full" style={{ minWidth: Math.min(W, 900) * 0.8, maxWidth: W * 1.25 }} role="img" aria-label="Gap daraxti">
        {tokens.filter((t) => t.head != null).map((t) => {
          const a = node(t); const b = node(tokens[t.head]);
          const bot = b.y + 54;
          const busY = bot + 14;
          const q = qShort(t.q);
          const qw = Math.max(70, q.length * 9.5 + 26);
          const lx = a.x; const ly = a.y - 46;
          const r = 10; const dir = a.x > b.x ? 1 : a.x < b.x ? -1 : 0;
          const d = dir
            ? `M${b.x} ${bot} V ${busY - r} Q ${b.x} ${busY} ${b.x + dir * r} ${busY} H ${a.x - dir * r} Q ${a.x} ${busY} ${a.x} ${busY + r} V ${ly - 14}`
            : `M${b.x} ${bot} V ${ly - 14}`;
          const delay = depth(t) * 380;
          return (
            <g key={`e${t.i}`}>
              <path d={d} fill="none" stroke={GAP_ROLES[t.role].color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="gl-edge" style={{ animationDelay: `${delay}ms` }} />
              <g className="gl-pop" style={{ animationDelay: `${delay + 350}ms`, transformOrigin: `${lx}px ${ly}px` }}>
                <rect x={lx - qw / 2} y={ly - 14} width={qw} height="28" rx="14" fill="#fff" stroke={GAP_ROLES[t.role].color} strokeWidth="2" />
                <text x={lx} y={ly + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill={GAP_ROLES[t.role].color}>{q}</text>
              </g>
            </g>
          );
        })}
        {tokens.map((t) => {
          const { x, y } = node(t);
          const r = GAP_ROLES[t.role];
          const w = nodeW(t);
          return (
            <g key={`n${t.i}`} className="gl-pop" style={{ animationDelay: `${depth(t) * 380}ms`, transformOrigin: `${x}px ${y}px` }}>
              <rect x={x - w / 2} y={y - 24} width={w} height="48" rx="14" fill={r.color} />
              <rect x={x - w / 2 + 4} y={y - 21} width={w - 8} height="14" rx="7" fill="#fff" opacity="0.16" />
              <text x={x} y={y + 8} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">{label(t)}</text>
              <text x={x} y={y + 43} textAnchor="middle" fontSize="13" fontWeight="800" fill={r.color}>{t.role === 'H' && t.sub ? HOL_KIND[t.sub] : r.name.toLowerCase()}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const GL_CSS = `
@keyframes glFloat { 0%,100% { transform: translateY(0) rotateX(var(--rx)) rotateY(var(--ry)) } 50% { transform: translateY(-10px) rotateX(calc(var(--rx) * -1)) rotateY(calc(var(--ry) * -1)) } }
.gl-float { animation: glFloat var(--dur, 4s) ease-in-out infinite; transform-style: preserve-3d; }
.gl-block { box-shadow: 0 7px 0 rgba(27,36,64,.22), 0 14px 22px -10px rgba(27,36,64,.5); }
.gl-block:active { transform: translateY(4px); box-shadow: 0 3px 0 rgba(27,36,64,.22); }
@keyframes glIn { from { opacity: 0; transform: translateY(-40px) scale(.6) rotateX(60deg) } to { opacity: 1; transform: none } }
.gl-in { animation: glIn .38s cubic-bezier(.2,1.4,.4,1) both; }
@keyframes glRise { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
.gl-rise { animation: glRise .45s ease-out both; }
@keyframes glPop { 0% { opacity: 0; transform: scale(.3) } 70% { opacity: 1; transform: scale(1.08) } 100% { opacity: 1; transform: scale(1) } }
.gl-pop { animation: glPop .5s cubic-bezier(.2,1.3,.4,1) both; transform-box: view-box; }
@keyframes glEdge { from { stroke-dashoffset: 2400 } to { stroke-dashoffset: 0 } }
.gl-edge { stroke-dasharray: 2400; stroke-dashoffset: 2400; animation: glEdge 1s ease-out forwards; }
@keyframes glShake { 0%,100% { transform: translateX(0) } 20%,60% { transform: translateX(-9px) } 40%,80% { transform: translateX(9px) } }
.gl-shake { animation: glShake .45s ease-in-out 2; }
@keyframes glGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(42,157,143,.0) } 50% { box-shadow: 0 0 0 10px rgba(42,157,143,.25) } }
.gl-win { animation: glGlow 1.2s ease-in-out 2; }
.gl-stage { perspective: 900px; }
@media (prefers-reduced-motion: reduce) { .gl-float, .gl-in, .gl-rise, .gl-pop, .gl-shake, .gl-win { animation: none !important; } .gl-edge { animation: none; stroke-dashoffset: 0; } }
`;

const ROUNDS = 6;
const SEEN_KEY = 'darsplay_gaplab_seen_v1';
function levelsFor(grade) {
  if (grade <= 6) return [1, 2];
  if (grade === 7) return [1, 2, 3];
  return [2, 3];
}
function pickRounds(grade) {
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]'); } catch { /* */ }
  const lv = levelsFor(grade);
  const pool = GAPLAB_SENTENCES.filter((s) => lv.includes(s.lv));
  const fresh = shuffleArr(pool.filter((s) => !seen.includes(s.id)));
  const old = shuffleArr(pool.filter((s) => seen.includes(s.id)));
  const out = [...fresh, ...old].slice(0, ROUNDS).sort((a, b) => a.lv - b.lv || a.tokens.length - b.tokens.length);
  try {
    const next = [...seen.filter((id) => !out.some((s) => s.id === id)), ...out.map((s) => s.id)];
    localStorage.setItem(SEEN_KEY, JSON.stringify(next.length >= pool.length ? out.map((s) => s.id) : next));
  } catch { /* */ }
  return out;
}

/* ---------- Asosiy komponent ---------- */
export function GapLabGame({ grade = 8, award, nextTurn, onFinish, teamName, kit }) {
  const { PrimaryButton, playSound } = kit;
  const [mode, setMode] = useState(null); // 'build' | 'paint' | 'mix'
  const [rounds, setRounds] = useState(null);
  const [idx, setIdx] = useState(0);
  const start = (m) => { setMode(m); setRounds(pickRounds(grade)); setIdx(0); };

  if (!mode || !rounds) {
    return (
      <div className="mx-auto max-w-5xl">
        <style>{GL_CSS}</style>
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm font-black uppercase tracking-wider text-amber-300"><Sparkles size={16} /> Gap laboratoriyasi</span>
          <h2 className="mt-4 text-3xl font-black text-ink md:text-5xl">So‘zlardan gap quring, bo‘laklarini toping</h2>
          <p className="mx-auto mt-3 max-w-3xl text-lg font-semibold text-slate-600 md:text-xl">To‘g‘ri javobdan keyin gap rangga bo‘yaladi, tagiga maktabdagi belgilar chiziladi va gap «daraxti» o‘sib chiqadi: kesim — ildiz, tarmoqlarda so‘roqlar.</p>
        </div>
        <div className="mt-6"><RoleLegend /></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ['build', Blocks, 'Gap tuzish', 'Aralash bloklarni to‘g‘ri tartibda tering', 'from-blue-600 to-blue-900'],
            ['paint', Paintbrush, 'Bo‘laklarni bo‘yash', 'Har bir so‘zni o‘z gap bo‘lagi rangiga bo‘yang', 'from-firuza-500 to-firuza-700'],
            ['mix', Shuffle, 'Aralash', 'Navbat bilan: tuzish, keyin bo‘yash', 'from-anor-400 to-anor-600'],
          ].map(([id, I, t, d, g]) => (
            <button key={id} type="button" onClick={() => start(id)} className={`dp-btn group relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${g} p-6 text-left text-white`}>
              <span className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
              <I size={40} className="relative transition group-hover:scale-110" />
              <span className="relative mt-4 block text-2xl font-black md:text-3xl">{t}</span>
              <span className="relative mt-1 block text-base font-semibold text-white/85">{d}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-center text-base font-semibold text-slate-500">{ROUNDS} ta gap • {grade}-sinf darajasi • jamoalar navbat bilan</p>
      </div>
    );
  }

  const s = rounds[idx];
  const kind = mode === 'mix' ? (idx % 2 ? 'paint' : 'build') : mode;
  const next = () => {
    if (idx + 1 >= rounds.length) { onFinish(); return; }
    nextTurn();
    setIdx(idx + 1);
  };
  return (
    <div className="mx-auto max-w-6xl">
      <style>{GL_CSS}</style>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-ink px-4 py-2 text-lg font-black text-white">{idx + 1} / {rounds.length}</span>
          <span className="text-xl font-black text-ink md:text-2xl">{kind === 'build' ? 'Gap tuzing' : 'Bo‘laklarni bo‘yang'}</span>
        </div>
        {teamName && <span className="rounded-2xl bg-amber-100 px-4 py-2 text-lg font-black text-amber-900">Navbat: {teamName}</span>}
      </div>
      {kind === 'build'
        ? <BuildRound key={`b${idx}`} s={s} award={award} onNext={next} last={idx + 1 >= rounds.length} PrimaryButton={PrimaryButton} playSound={playSound} />
        : <PaintRound key={`p${idx}`} s={s} award={award} onNext={next} last={idx + 1 >= rounds.length} PrimaryButton={PrimaryButton} playSound={playSound} />}
    </div>
  );
}

function Reveal({ s, order, ok, text, onNext, last, PrimaryButton, note }) {
  return (
    <div className="gl-rise mt-6 space-y-5">
      <div className={`flex flex-wrap items-center justify-center gap-3 rounded-2xl px-5 py-3 text-xl font-extrabold ${ok ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
        {ok ? <Check size={26} /> : <Lightbulb size={26} />} {text}
      </div>
      <div className="rounded-[1.75rem] bg-paper p-5 ring-1 ring-line md:p-7">
        <SentenceMarks tokens={s.tokens} order={order} big />
        {note && <p className="mt-4 text-center text-lg font-bold text-firuza-700">{note}</p>}
        <div className="mt-5"><RoleLegend compact /></div>
      </div>
      <div className="rounded-[1.75rem] bg-white p-3 ring-1 ring-line md:p-5">
        <div className="mb-1 text-center text-sm font-black uppercase tracking-wider text-slate-400">Gap daraxti — kesimdan so‘roq beriladi</div>
        <SyntaxTree tokens={s.tokens} order={order} />
      </div>
      <div className="flex justify-center">
        <PrimaryButton onClick={onNext} icon={ArrowRight}>{last ? 'Natijalar' : 'Keyingi gap'}</PrimaryButton>
      </div>
    </div>
  );
}

/* 1) Gap tuzish */
function BuildRound({ s, award, onNext, last, PrimaryButton, playSound }) {
  const tokens = s.tokens;
  const cloud = useMemo(() => {
    let sh = shuffleArr(tokens.map((t) => t.i));
    if (tokens.length > 1 && sh.every((v, i) => v === i)) sh = [...sh.slice(1), sh[0]];
    return sh.map((ti) => ({ ti, rx: `${(Math.random() * 16 - 8).toFixed(1)}deg`, ry: `${(Math.random() * 24 - 12).toFixed(1)}deg`, dur: `${(3.2 + Math.random() * 2).toFixed(2)}s`, delay: `${(-Math.random() * 3).toFixed(2)}s` }));
  }, [tokens]);
  const [placed, setPlaced] = useState([]);
  const [tries, setTries] = useState(0);
  const [bad, setBad] = useState(null);
  const [done, setDone] = useState(null); // { ok, order }
  const [shakeKey, setShakeKey] = useState(0);
  const full = placed.length === tokens.length;
  const put = (ti) => { if (done) return; setBad(null); setPlaced((p) => (p.includes(ti) ? p : [...p, ti])); playSound?.('click'); };
  const take = (ti) => { if (done) return; setBad(null); setPlaced((p) => p.filter((x) => x !== ti)); };
  const check = () => {
    const r = checkOrder(tokens, placed);
    if (r.ok) {
      const pts = tries === 0 ? 20 : 10;
      award(pts);
      playSound?.('correct');
      setDone({ ok: true, order: placed, pts });
    } else if (tries >= 1) {
      playSound?.('wrong');
      setDone({ ok: false, order: tokens.map((t) => t.i), why: r.why });
    } else {
      playSound?.('wrong');
      setTries(1); setBad(r); setShakeKey((k) => k + 1);
    }
  };
  if (done) {
    const same = done.ok && done.order.every((v, i) => v === i);
    const original = tokens.map((t, p) => shown(t, p === 0)).join(' ') + endMark();
    return <Reveal s={s} order={done.order} ok={done.ok} PrimaryButton={PrimaryButton} last={last} onNext={onNext}
      text={done.ok ? `To‘g‘ri! +${done.pts}` : 'To‘g‘ri tartib shunday edi'}
      note={done.ok && !same ? `Sizning tartibingiz ham to‘g‘ri! O‘zbek tilida so‘z tartibi erkin. Darslikdagi variant: «${original}»` : !done.ok ? done.why : null} />;
  }
  return (
    <div>
      {/* Bulut: suzib yurgan 3D bloklar */}
      <div className="gl-stage relative flex min-h-[170px] flex-wrap items-center justify-center gap-4 rounded-[1.75rem] bg-gradient-to-b from-ink to-blue-900 p-6 md:gap-6 md:p-8">
        <span className="dp-girih pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-25" />
        {cloud.filter((c) => !placed.includes(c.ti)).map((c) => (
          <button key={c.ti} type="button" onClick={() => put(c.ti)} className="gl-float relative" style={{ '--rx': c.rx, '--ry': c.ry, '--dur': c.dur, animationDelay: c.delay }}>
            <span className="gl-block block rounded-2xl bg-white px-5 py-3 text-2xl font-black text-ink transition hover:bg-amber-50 md:px-6 md:py-4 md:text-4xl">{shown(tokens[c.ti], false)}</span>
          </button>
        ))}
        {!cloud.some((c) => !placed.includes(c.ti)) && <span className="relative text-xl font-bold text-blue-100">Hamma bloklar joyida — tekshiring!</span>}
      </div>
      {/* Gap qatori */}
      <div key={shakeKey} className={`mt-5 flex min-h-[110px] flex-wrap items-center justify-center gap-3 rounded-[1.75rem] border-4 border-dashed p-5 ${bad ? 'gl-shake border-rose-300 bg-rose-50' : full ? 'border-firuza-300 bg-firuza-50' : 'border-line bg-paper'}`}>
        {placed.map((ti, p) => {
          const isBad = bad && (bad.bad === ti || bad.other === ti);
          return (
            <button key={ti} type="button" onClick={() => take(ti)} title="Qaytarish" className={`gl-in gl-block rounded-2xl px-5 py-3 text-2xl font-black md:text-4xl ${isBad ? 'bg-rose-500 text-white' : 'bg-white text-ink'}`}>
              {shown(tokens[ti], p === 0)}{full && p === placed.length - 1 ? endMark() : ''}
            </button>
          );
        })}
        {Array.from({ length: tokens.length - placed.length }).map((_, k) => (
          <span key={`e${k}`} className="h-14 w-24 rounded-2xl border-2 border-dashed border-line-strong/60 md:h-[4.5rem] md:w-32" />
        ))}
      </div>
      {bad && <p className="gl-rise mt-3 text-center text-xl font-bold text-rose-700"><Lightbulb size={22} className="mr-1 inline" /> {bad.why} Yana bir urinish (10 ball).</p>}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <PrimaryButton onClick={check} disabled={!full} icon={Check}>Tekshirish</PrimaryButton>
        <button type="button" onClick={() => { setPlaced([]); setBad(null); }} disabled={!placed.length} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-4 text-lg font-black text-ink ring-1 ring-line hover:bg-paper disabled:opacity-40"><RotateCcw size={22} /> Qaytadan</button>
        <button type="button" onClick={() => setPlaced((p) => p.slice(0, -1))} disabled={!placed.length} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-4 text-lg font-black text-ink ring-1 ring-line hover:bg-paper disabled:opacity-40"><Undo2 size={22} /> Bittasini qaytarish</button>
      </div>
    </div>
  );
}

/* 2) Bo‘laklarni bo‘yash */
function PaintRound({ s, award, onNext, last, PrimaryButton, playSound }) {
  const tokens = s.tokens;
  const [brush, setBrush] = useState('K');
  const [paint, setPaint] = useState({});
  const [checked, setChecked] = useState(false);
  const all = tokens.every((t) => paint[t.i]);
  const correct = tokens.filter((t) => paint[t.i] === t.role).length;
  const check = () => {
    setChecked(true);
    const pts = correct === tokens.length ? 20 : correct * 2;
    if (pts) award(pts);
    playSound?.(correct === tokens.length ? 'correct' : 'wrong');
  };
  if (checked && correct === tokens.length) {
    return <Reveal s={s} ok PrimaryButton={PrimaryButton} last={last} onNext={onNext} text={`Hammasi to‘g‘ri! +20`} />;
  }
  return (
    <div>
      {/* Bo‘yoqlar */}
      <div className="flex flex-wrap justify-center gap-3">
        {GAP_ROLE_IDS.map((r) => {
          const R = GAP_ROLES[r];
          const on = brush === r;
          return (
            <button key={r} type="button" onClick={() => setBrush(r)} disabled={checked}
              className={`dp-btn flex min-w-[9rem] flex-col items-center rounded-2xl px-4 py-3 text-white transition ${on ? 'scale-105 ring-4 ring-offset-2' : 'opacity-80 hover:opacity-100'}`}
              style={{ background: R.color, '--tw-ring-color': R.color }}>
              <span className="flex items-center gap-2 text-xl font-black md:text-2xl"><Paintbrush size={20} /> {R.name}</span>
              <span className="text-sm font-bold text-white/85">{R.q}</span>
            </button>
          );
        })}
      </div>
      {/* Gap */}
      <div className="gl-stage mt-6 flex min-h-[150px] flex-wrap items-center justify-center gap-4 rounded-[1.75rem] bg-paper p-6 ring-1 ring-line md:p-8">
        {tokens.map((t, p) => {
          const c = paint[t.i];
          const R = c ? GAP_ROLES[c] : null;
          const ok = checked && c === t.role;
          const wrong = checked && c !== t.role;
          return (
            <button key={t.i} type="button" disabled={checked}
              onClick={() => { setPaint((o) => ({ ...o, [t.i]: o[t.i] === brush ? undefined : brush })); playSound?.('click'); }}
              className={`gl-block relative flex flex-col items-center rounded-2xl px-5 py-3 transition ${wrong ? 'gl-shake' : ''} ${ok ? 'gl-win' : ''}`}
              style={{ background: R ? R.color : '#fff', color: R ? '#fff' : '#1B2440' }}>
              <span className="text-2xl font-black md:text-4xl">{shown(t, p === 0)}{p === tokens.length - 1 ? endMark() : ''}</span>
              <span className={`mt-0.5 text-xs font-black uppercase tracking-wide ${R ? 'text-white/85' : 'text-slate-400'}`}>{R ? R.short : '?'}</span>
              {checked && (
                <span className={`absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full text-sm font-black text-white ring-2 ring-white ${ok ? 'bg-emerald-500' : 'bg-rose-500'}`}>{ok ? '✓' : '✗'}</span>
              )}
              {wrong && <span className="mt-1 rounded-lg bg-white px-2 py-0.5 text-sm font-black" style={{ color: GAP_ROLES[t.role].color }}>{GAP_ROLES[t.role].name} • {qShort(t.q)}</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-center text-base font-semibold text-slate-500">Bo‘yoqni tanlang, so‘ng so‘zni bosing. Qayta bossangiz — bo‘yoq o‘chadi. Maslahat: avval kesimni toping, so‘roqni undan bering.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {!checked && <PrimaryButton onClick={check} disabled={!all} icon={Check}>Tekshirish</PrimaryButton>}
        {checked && (
          <div className="flex flex-col items-center gap-4">
            <div className="rounded-2xl bg-rose-100 px-5 py-3 text-xl font-extrabold text-rose-700">{correct} / {tokens.length} to‘g‘ri{correct ? ` • +${correct * 2}` : ''}</div>
            <RevealAfterWrong s={s} onNext={onNext} last={last} PrimaryButton={PrimaryButton} />
          </div>
        )}
      </div>
    </div>
  );
}

function RevealAfterWrong({ s, onNext, last, PrimaryButton }) {
  const [open, setOpen] = useState(false);
  if (!open) return <PrimaryButton onClick={() => setOpen(true)} icon={ArrowRight}>To‘g‘ri javob va daraxt</PrimaryButton>;
  return (
    <div className="w-full max-w-6xl">
      <div className="rounded-[1.75rem] bg-paper p-5 ring-1 ring-line md:p-7">
        <SentenceMarks tokens={s.tokens} big />
        <div className="mt-5"><RoleLegend compact /></div>
      </div>
      <div className="mt-5 rounded-[1.75rem] bg-white p-3 ring-1 ring-line md:p-5"><SyntaxTree tokens={s.tokens} /></div>
      <div className="mt-5 flex justify-center"><PrimaryButton onClick={onNext} icon={ArrowRight}>{last ? 'Natijalar' : 'Keyingi gap'}</PrimaryButton></div>
    </div>
  );
}
