/* ============================================================
   SO‘Z O‘YINLARI — ma’lumot qismi (React’siz, node’da sinash mumkin)
   Krossvord, So‘ztop, Yettilik, Guruhlar, Tugunlar.
   Har bir darsning mavjud materialidan (quiz, qa, pairs, sort, odd)
   avtomatik yig‘iladi — alohida kontent yozish shart emas.
   ============================================================ */

export const WG_IDS = ['crossword', 'wordle', 'bee', 'groups', 'strands'];

const APOS_ALL = /[‘’'ʻʼ`]/g;

/** Kichik harf, apostroflar bitta ‘ ga keltiriladi. */
export function wgNorm(s) {
  return String(s ?? '').toLowerCase().replace(APOS_ALL, '‘').replace(/\s+/g, ' ').trim();
}

/** O‘zbek harflari: o‘, g‘, sh, ch — bitta harf. */
export function wgTokens(word) {
  const w = wgNorm(word);
  const out = [];
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    const n = w[i + 1];
    if ((c === 'o' || c === 'g') && n === '‘') { out.push(c + '‘'); i++; continue; }
    if ((c === 's' || c === 'c') && n === 'h') { out.push(c + 'h'); i++; continue; }
    out.push(c);
  }
  return out;
}

export function shuffleArr(arr, rnd = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Bitta so‘z (lotin o‘zbek harflari), 3–10 harf. */
function cleanWord(raw) {
  const w = wgNorm(String(raw ?? '').replace(/\(.*?\)/g, '').replace(/[.,!?«»"“”:;]/g, ''));
  if (!w || w.includes(' ')) return null;
  if (!/^[a-z‘]+$/.test(w)) return null;
  if (w.startsWith('‘') || /‘‘/.test(w)) return null;
  // apostrof faqat o‘/g‘ dan keyin yoki tutuq belgisi sifatida (ma’no, san’at) bo‘lishi mumkin
  const t = wgTokens(w);
  if (t.includes('‘')) return null; // tutuq belgili so‘zlar katakka sig‘maydi
  if (t.length < 3 || t.length > 10) return null;
  return w;
}

const clip = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const words = (s) => clip(s).split(' ').filter(Boolean).length;

/** Mavzudan «so‘z + izoh» kartalari. Sifatli izohlilar (test, savol-javob) oldin. */
export function wgCards(topic) {
  if (!topic) return [];
  const seen = new Set();
  const seenHint = new Set();
  const out = [];
  const add = (raw, hint, src, rank) => {
    const w = cleanWord(raw);
    if (!w || !hint) return;
    const h = clip(hint);
    if (!h || wgNorm(h).includes(w)) return; // izohda javobning o‘zi bo‘lmasin
    if (h.length > 140) return;
    if (seen.has(w) || seenHint.has(wgNorm(h))) return; // bir xil izohli ikki so‘z bo‘lmasin
    seen.add(w);
    seenHint.add(wgNorm(h));
    out.push({ word: w, tokens: wgTokens(w), hint: h, src, rank });
  };
  (topic.quiz || []).forEach((q) => add(q.options?.[q.answer ?? 0], q.q, 'quiz', 0));
  (topic.qa || []).forEach((x) => add(x.a, x.q, 'qa', 1));
  (topic.pairs || []).forEach(([a, b]) => {
    if (!a || !b) return;
    if (words(b) >= 2 || clip(b).length > clip(a).length + 4) add(a, b, 'pairs', 2);
    else if (words(a) >= 2) add(b, `Juftini toping: ${clip(a)}`, 'pairs', 3);
    else { add(a, `Juftligi: ${clip(b)}`, 'pairs', 3); add(b, `Juftligi: ${clip(a)}`, 'pairs', 4); }
  });
  (Array.isArray(topic.lesson) ? topic.lesson : []).forEach((sl) => {
    (Array.isArray(sl?.reveal) ? sl.reveal : []).forEach((r) => add(r?.a, r?.q, 'lesson', 1));
    (Array.isArray(sl?.cards) ? sl.cards : []).forEach((c) => add(c?.t, c?.d, 'lesson', 2));
    (Array.isArray(sl?.steps) ? sl.steps : []).forEach((c) => add(c?.t, c?.d, 'lesson', 3));
    (Array.isArray(sl?.facts) ? sl.facts : []).forEach((f) => { if (f && !/\d/.test(String(f.l))) add(f.n, f.l, 'lesson', 3); });
  });
  (topic.twins || []).forEach((x) => { if (x.a) add(x.w, x.a, 'twins', 2); else if (x.x) add(x.w, `Juftligi: ${x.x}`, 'twins', 3); });
  if (topic.sort?.items) {
    topic.sort.items.forEach((it) => add(it.text, `«${topic.sort.categories?.[it.cat] ?? ''}» guruhiga kiradi`, 'sort', 5));
  }
  (topic.odd || []).forEach((o) => (o.items || []).forEach((it) => { if (it !== o.answer && o.why) add(it, `Guruh: ${clip(o.why).slice(0, 90)}`, 'odd', 6); }));
  return out.sort((a, b) => a.rank - b.rank);
}

/* ---------------- Takrorlanmaslik: qaysi so‘z necha marta chiqqani ----------------
   localStorage `darsplay_wg_used_v1` = { so‘z: son }. Har o‘yin avval kam chiqqan so‘zlarni oladi. */
const WG_USED_KEY = 'darsplay_wg_used_v1';
let WG_USED = null;
function usedStore() {
  if (WG_USED) return WG_USED;
  WG_USED = {};
  try { WG_USED = JSON.parse(localStorage.getItem(WG_USED_KEY) || '{}') || {}; } catch { WG_USED = {}; }
  return WG_USED;
}
export const wordUse = (w) => usedStore()[w] || 0;
export function markWords(words) {
  const st = usedStore();
  words.forEach((w) => { st[w] = (st[w] || 0) + 1; });
  try {
    const keys = Object.keys(st);
    if (keys.length > 6000) keys.sort((a, b) => st[a] - st[b]).slice(0, keys.length - 6000).forEach((k) => delete st[k]);
    localStorage.setItem(WG_USED_KEY, JSON.stringify(st));
  } catch { /* localStorage yopiq bo‘lishi mumkin */ }
}
/** Kam chiqqanlari oldin (bir xil sonlilar orasida tasodifiy). */
export function byUse(cards, rnd = Math.random) {
  return shuffleArr(cards, rnd).map((c, i) => ({ c, s: wordUse(c.word) * 10 + i / cards.length })).sort((a, b) => a.s - b.s).map((o) => o.c);
}
/** Shu darsdan `ownN` ta, oldingi darslardan `revN` ta (takrorlash) — kam chiqqanlari oldin. */
export function mixPool(data, ownN, revN, filter = () => true) {
  const own = byUse(wgPool({ ...data, near: [] }, ownN).filter(filter));
  const rev = byUse(data.near.filter((c) => c.rank <= 4 && filter(c)));
  // Dars so‘zlari ko‘p chiqib bo‘lgan bo‘lsa, ularning o‘rnini kamroq chiqqan takrorlash so‘zlari oladi
  const revMin = rev.length ? wordUse(rev[0].word) : Infinity;
  const a = own.filter((c) => wordUse(c.word) <= revMin).slice(0, ownN);
  const b = rev.slice(0, revN + Math.max(0, ownN - a.length));
  const rest = [...own.filter((c) => !a.includes(c)), ...rev.slice(b.length)];
  return { picked: [...a, ...b], rest };
}

/* ---------------- Krossvord ---------------- */

const key = (r, c) => `${r},${c}`;

function tryPlace(grid, tokens, r, c, dir) {
  const dr = dir === 'v' ? 1 : 0;
  const dc = dir === 'h' ? 1 : 0;
  const n = tokens.length;
  // oldi va orqasi bo‘sh bo‘lsin
  if (grid.has(key(r - dr, c - dc)) || grid.has(key(r + dr * n, c + dc * n))) return -1;
  let cross = 0;
  for (let i = 0; i < n; i++) {
    const rr = r + dr * i;
    const cc = c + dc * i;
    const cell = grid.get(key(rr, cc));
    if (cell) {
      if (cell.t !== tokens[i] || cell[dir]) return -1;
      cross++;
    } else {
      // yon tomondagi katakchalar bo‘sh bo‘lsin (yopishib qolmasin)
      if (grid.has(key(rr + dc, cc + dr)) || grid.has(key(rr - dc, cc - dr))) return -1;
    }
  }
  return cross;
}

function placeWord(grid, tokens, r, c, dir, idx) {
  const dr = dir === 'v' ? 1 : 0;
  const dc = dir === 'h' ? 1 : 0;
  tokens.forEach((t, i) => {
    const k = key(r + dr * i, c + dc * i);
    const cell = grid.get(k) || { t };
    cell[dir] = idx + 1;
    grid.set(k, cell);
  });
}

function buildOnce(cards, rnd) {
  const list = [...cards];
  const grid = new Map();
  const placed = [];
  const first = list.shift();
  placeWord(grid, first.tokens, 0, 0, 'h', 0);
  placed.push({ ...first, r: 0, c: 0, dir: 'h' });
  let pending = list;
  for (let pass = 0; pass < 2; pass++) {
    const left = [];
    for (const card of pending) {
      let best = null;
      placed.forEach((p) => {
        const pdr = p.dir === 'v' ? 1 : 0;
        const pdc = p.dir === 'h' ? 1 : 0;
        const dir = p.dir === 'h' ? 'v' : 'h';
        p.tokens.forEach((pt, pi) => {
          card.tokens.forEach((ct, ci) => {
            if (pt !== ct) return;
            const pr = p.r + pdr * pi;
            const pc = p.c + pdc * pi;
            const r = dir === 'v' ? pr - ci : pr;
            const c = dir === 'h' ? pc - ci : pc;
            const cross = tryPlace(grid, card.tokens, r, c, dir);
            if (cross < 1) return;
            const score = cross * 10 + rnd() * 3;
            if (!best || score > best.score) best = { r, c, dir, score };
          });
        });
      });
      if (best) {
        placeWord(grid, card.tokens, best.r, best.c, best.dir, placed.length);
        placed.push({ ...card, r: best.r, c: best.c, dir: best.dir });
      } else left.push(card);
    }
    pending = left;
  }
  let minR = 0, minC = 0, maxR = 0, maxC = 0;
  grid.forEach((_, k) => {
    const [r, c] = k.split(',').map(Number);
    minR = Math.min(minR, r); minC = Math.min(minC, c); maxR = Math.max(maxR, r); maxC = Math.max(maxC, c);
  });
  return { placed, rows: maxR - minR + 1, cols: maxC - minC + 1, minR, minC };
}

/** Krossvord: eng ko‘p so‘z sig‘gan va ixcham variant tanlanadi. */
export function buildCrossword(cards, { max = 10, tries = 40, maxSide = 15, rnd = Math.random } = {}) {
  const pool = cards.filter((c) => c.tokens.length >= 3 && c.tokens.length <= 10);
  if (pool.length < 4) return null;
  let best = null;
  for (let t = 0; t < tries; t++) {
    const pick = shuffleArr(pool, rnd).slice(0, Math.min(pool.length, max + 4));
    pick.sort((a, b) => b.tokens.length - a.tokens.length + (rnd() - 0.5) * 3);
    const res = buildOnce(pick, rnd);
    let placed = res.placed.slice(0, max);
    // juda katta bo‘lsa — qisqartirmaymiz, keyingi urinish
    if (res.rows > maxSide || res.cols > maxSide) continue;
    if (res.placed.length > max) {
      // ortiqchasini kesish layoutni buzmaydi (keyin qo‘yilganlar oldingilarga tayanadi, ular kesilmaydi)
      placed = res.placed.slice(0, max);
    }
    const area = res.rows * res.cols;
    const score = placed.length * 100 - area * 0.4 - Math.abs(res.rows - res.cols) * 2;
    if (!best || score > best.score) best = { ...res, placed, score };
  }
  if (!best || best.placed.length < 4) return null;
  // koordinatalarni 0 dan boshlab, qayta hisoblaymiz (kesilgan so‘zlardan keyin)
  let minR = Infinity, minC = Infinity, maxR = -Infinity, maxC = -Infinity;
  best.placed.forEach((p) => {
    const er = p.r + (p.dir === 'v' ? p.tokens.length - 1 : 0);
    const ec = p.c + (p.dir === 'h' ? p.tokens.length - 1 : 0);
    minR = Math.min(minR, p.r); minC = Math.min(minC, p.c); maxR = Math.max(maxR, er); maxC = Math.max(maxC, ec);
  });
  const words = best.placed.map((p) => ({ ...p, r: p.r - minR, c: p.c - minC }));
  // raqamlash: boshlanish katagi bo‘yicha, yuqoridan pastga, chapdan o‘ngga
  const starts = [...new Set(words.map((w) => key(w.r, w.c)))]
    .map((k) => k.split(',').map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const numOf = new Map(starts.map(([r, c], i) => [key(r, c), i + 1]));
  words.forEach((w, i) => { w.id = i; w.num = numOf.get(key(w.r, w.c)); });
  const cells = new Map();
  words.forEach((w) => w.tokens.forEach((t, i) => {
    const r = w.r + (w.dir === 'v' ? i : 0);
    const c = w.c + (w.dir === 'h' ? i : 0);
    const k = key(r, c);
    const cell = cells.get(k) || { r, c, t, words: [] };
    cell.words.push(w.id);
    if (i === 0) cell.num = w.num;
    cells.set(k, cell);
  }));
  return { rows: maxR - minR + 1, cols: maxC - minC + 1, words, cells: [...cells.values()] };
}

/* ---------------- Tugunlar (so‘z yashirilgan harf to‘ri) ---------------- */

const UZ_FILL = ['a', 'a', 'a', 'i', 'i', 'o', 'o', 'u', 'e', 'r', 'r', 'l', 'n', 'n', 's', 't', 'k', 'm', 'b', 'd', 'y', 'q', 'sh', 'z', 'g', 'h', 'x', 'o‘', 'ch', 'v', 'j', 'f', 'p', 'g‘'];

function placePath(grid, rows, cols, tokens, rnd) {
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const starts = shuffleArr(Array.from({ length: rows * cols }, (_, i) => i), rnd);
  for (const s of starts) {
    const r0 = Math.floor(s / cols), c0 = s % cols;
    if (grid[r0][c0]) continue;
    const path = [[r0, c0]];
    const used = new Set([key(r0, c0)]);
    let steps = 0;
    const dfs = () => {
      if (++steps > 4000) return false;
      if (path.length === tokens.length) return true;
      const [r, c] = path[path.length - 1];
      // to‘g‘ri chiziqqa biroz moyil, lekin egilishi ham mumkin
      for (const [dr, dc] of shuffleArr(dirs, rnd)) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
        if (grid[nr][nc] || used.has(key(nr, nc))) continue;
        path.push([nr, nc]); used.add(key(nr, nc));
        if (dfs()) return true;
        path.pop(); used.delete(key(nr, nc));
      }
      return false;
    };
    if (dfs()) return path;
  }
  return null;
}

/** Harf to‘ri: mavzu so‘zlari ilon izi bo‘lib yashiriladi, qolgan kataklar tasodifiy harflar. */
export function buildStrands(cards, { rows = 6, cols = 8, minWords = 3, maxWords = 6, tries = 30, rnd = Math.random } = {}) {
  const pool = cards.filter((c) => c.tokens.length >= 3 && c.tokens.length <= Math.min(cols, 9));
  if (pool.length < minWords) return null;
  let best = null;
  for (let t = 0; t < tries; t++) {
    const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
    const words = [];
    let letters = 0;
    for (const card of shuffleArr(pool, rnd)) {
      if (words.length >= maxWords) break;
      if (letters + card.tokens.length > rows * cols * 0.85) continue;
      const path = placePath(grid, rows, cols, card.tokens, rnd);
      if (!path) continue;
      path.forEach(([r, c], i) => { grid[r][c] = { t: card.tokens[i], w: words.length }; });
      words.push({ ...card, path, id: words.length });
      letters += card.tokens.length;
    }
    const score = words.length * 100 + letters;
    if (!best || score > best.score) best = { grid, words, score };
    if (words.length >= maxWords) break;
  }
  if (!best || best.words.length < minWords) return null;
  const grid = best.grid.map((row) => row.map((cell) => cell || { t: UZ_FILL[Math.floor(rnd() * UZ_FILL.length)], w: -1 }));
  return { rows, cols, grid, words: best.words };
}

/* ---------------- Yettilik ---------------- */

/** 7 harfli gul: markaziy harf har so‘zda bo‘lishi shart. */
export function buildBee(ownCards, lexicon, { rnd = Math.random } = {}) {
  const lex = [...new Map(lexicon.filter((c) => c.tokens.length >= 3).map((c) => [c.word, c])).values()];
  const fillers = ['a', 'i', 'o', 'r', 'l', 'n', 'k', 's', 't', 'm', 'e', 'u', 'b', 'd', 'y', 'q'];
  const bases = [...ownCards, ...lex].filter((c) => {
    const d = new Set(c.tokens).size;
    return d >= 4 && d <= 7 && c.tokens.length >= 4;
  });
  if (!bases.length) return null;
  let best = null;
  const seenBase = new Set();
  for (const base of bases.slice(0, 60)) {
    if (seenBase.has(base.word)) continue;
    seenBase.add(base.word);
    const set = [...new Set(base.tokens)];
    // yetishmagan harflarni lug‘atda eng ko‘p so‘z beradiganlari bilan to‘ldiramiz
    const extra = fillers.filter((f) => !set.includes(f));
    while (set.length < 7 && extra.length) {
      let bi = 0, bc = -1;
      extra.forEach((f, i) => {
        const s2 = new Set([...set, f]);
        const cnt = lex.filter((c) => c.tokens.every((t) => s2.has(t))).length + rnd() * 0.5;
        if (cnt > bc) { bc = cnt; bi = i; }
      });
      set.push(extra.splice(bi, 1)[0]);
    }
    if (set.length !== 7) continue;
    const s = new Set(set);
    const fits = lex.filter((c) => c.tokens.every((t) => s.has(t)));
    base.tokens.forEach((center) => {
      const answers = fits.filter((c) => c.tokens.includes(center));
      const own = ownCards.some((o) => o.word === base.word) ? 3 : 0;
      const score = answers.length * 10 + own + rnd();
      if (!best || score > best.score) best = { letters: set, center, answers, base, score };
    });
  }
  if (!best) return null;
  const answers = best.answers.some((a) => a.word === best.base.word) ? best.answers : [best.base, ...best.answers];
  const outer = shuffleArr(best.letters.filter((l) => l !== best.center), rnd);
  return { center: best.center, outer, letters: best.letters, answers, base: best.base.word };
}

/* ---------------- Guruhlar ---------------- */

const shortLabel = (t) => {
  const v = clip(t).replace(/\s*\(.*?\)\s*/g, ' ').trim();
  return v.length > 42 ? `${v.slice(0, 40)}…` : v;
};
const tileOk = (s) => { const v = clip(s); return v.length >= 2 && v.length <= 26; };

/**
 * 16 ta so‘z — 4 guruh. Manbalar: shu darsning «Joyida» guruhlari, «Ortiqchasini top» guruhlari,
 * so‘ng qo‘shni darslarning kalit so‘zlari (guruh nomi — dars nomi).
 */
export function buildGroups(topic, neighbours = [], { rnd = Math.random } = {}) {
  const groups = [];
  const used = new Set();
  const take = (label, items, src) => {
    if (groups.length >= 4) return;
    const fresh = [...new Set(items.map(clip))].filter((x) => tileOk(x) && !used.has(wgNorm(x)));
    if (fresh.length < 4) return;
    const four = shuffleArr(fresh, rnd).slice(0, 4);
    four.forEach((x) => used.add(wgNorm(x)));
    groups.push({ label: shortLabel(label), items: four, src });
  };
  const sort = topic?.sort;
  if (sort?.items?.length) {
    shuffleArr(sort.categories.map((c, i) => [c, i]), rnd).forEach(([cat, i]) => take(cat, sort.items.filter((x) => x.cat === i).map((x) => x.text), 'sort'));
  }
  (topic?.odd || []).forEach((o) => {
    const rest = (o.items || []).filter((x) => x !== o.answer);
    if (rest.length >= 4 && o.why) take(o.why, rest, 'odd');
  });
  const ownCards = wgCards(topic).filter((c) => c.rank <= 4);
  // O‘z darsining guruhlari 2 tadan kam bo‘lsa — dars so‘zlari bitta guruh bo‘ladi
  if (groups.length < 2 && ownCards.length >= 4) take(topic.title, ownCards.map((c) => c.word), 'own');
  for (const nb of neighbours) {
    if (groups.length >= 4) break;
    const cards = wgCards(nb).filter((c) => c.rank <= 4);
    if (cards.length >= 4) take(nb.title, cards.map((c) => c.word), 'near');
  }
  if (groups.length < 4) return null;
  return { groups };
}

/* ---------------- Umumiy: mavzu uchun ma’lumot ---------------- */

/**
 * @param topic  dars
 * @param ctx    { neighbours: [yaqin darslar, yaqinligi bo‘yicha], gradeTopics: [shu sinf/fanning barcha darslari] }
 */
export function wgData(topic, ctx = {}) {
  const own = wgCards(topic);
  const neighbours = (ctx.neighbours || []).filter((t) => t && t !== topic);
  const near = [];
  const seen = new Set(own.map((c) => c.word));
  // ctx.neighbours: avval oldingi darslar (eng yaqini birinchi), keyin — faqat zaxira sifatida — keyingilari
  const prevN = ctx.prevCount ?? neighbours.length;
  neighbours.slice(0, Math.max(6, Math.min(prevN, 10))).forEach((nb, k) => wgCards(nb).forEach((c) => {
    if (!seen.has(c.word)) { seen.add(c.word); near.push({ ...c, rev: nb.title, ahead: k >= prevN }); }
  }));
  const lexicon = [];
  const ls = new Set();
  [topic, ...(ctx.gradeTopics || [])].forEach((t) => wgCards(t).forEach((c) => { if (!ls.has(c.word)) { ls.add(c.word); lexicon.push(c); } }));
  const good = own.filter((c) => c.rank <= 4);
  return { topic, own, good, near, neighbours, lexicon };
}

/** Krossvord va So‘ztop uchun: avval dars so‘zlari, yetmasa qo‘shni darslardan. */
export function wgPool(data, min) {
  const base = data.good.length >= min ? data.good : [...data.good, ...data.own.filter((c) => c.rank > 4)];
  if (base.length >= min) return base;
  return [...base, ...data.near.filter((c) => c.rank <= 4)];
}

/** Krossvord: dars so‘zlari kesishmasa, yaqin darslardan so‘z qo‘shib qayta uriniladi. */
export function makeCrossword(data, opts = {}) {
  const prevOnly = (c) => !c.ahead;
  const tries = [
    mixPool(data, 8, 3, prevOnly),
    mixPool(data, 8, 8, prevOnly),
    mixPool(data, 12, 14),
  ];
  for (const { picked, rest } of tries) {
    const pool = [...new Map([...picked, ...rest.slice(0, 6)].map((c) => [c.word, c])).values()];
    // max+4 so‘z — kam chiqqanlar boshida; buildCrossword ichida aralashtiriladi
    const cw = buildCrossword(pool.slice(0, 14), { max: 10, ...opts });
    if (cw && cw.words.length >= 5) return cw;
  }
  return null;
}

const wordleOk = (c) => c.tokens.length >= 4 && c.tokens.length <= 7;
export const wordleCards = (data) => [...wgPool(data, 3), ...data.near.filter((c) => c.rank <= 4 && !c.ahead)].filter(wordleOk);
/** So‘ztop: 2 ta shu darsdan + 1 ta takrorlash (kam chiqqanlari). */
export function wordleRound(data) {
  const { picked, rest } = mixPool(data, 2, 1, (c) => wordleOk(c) && !c.ahead);
  const all = [...picked, ...rest];
  return all.length >= 3 ? all.slice(0, 3) : byUse(wordleCards(data)).slice(0, 3);
}

export function wgAvailable(id, data) {
  if (!data) return false;
  if (id === 'crossword') {
    if (data._cw === undefined) data._cw = !!makeCrossword(data, { tries: 25 });
    return data._cw;
  }
  if (id === 'wordle') return wordleCards(data).length >= 3;
  if (id === 'bee') return data.lexicon.length >= 6 && [...data.own, ...data.lexicon].some((c) => new Set(c.tokens).size >= 4 && new Set(c.tokens).size <= 7);
  if (id === 'groups') return !!buildGroups(data.topic, data.neighbours, { rnd: () => 0.5 });
  if (id === 'strands') return [...data.good, ...data.own].filter((c) => c.tokens.length >= 3 && c.tokens.length <= 8).length >= 4;
  return false;
}
