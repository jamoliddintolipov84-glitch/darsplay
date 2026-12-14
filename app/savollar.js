/* Savollar banki (2026-12-14): mavzularga qo‘shimcha test savollari va «Chuqurroq» tushuntirish slaydlari.
   bank: { mavzuId: [[savol, to‘g‘ri, xato, xato, xato], ...] } — to‘g‘ri javob doim 0-variant
   (o‘yinda variantlar aralashtiriladi, savollar esa takrorsiz navbat bilan chiqadi — drawQuestions).
   chuqur: { mavzuId: [slayd, ...] } — darsning oxirgi slaydidan oldin qo‘yiladi. */

export function withBank(topics, banks = [], chuqur = []) {
  const bank = Object.assign({}, ...banks);
  const extra = Object.assign({}, ...chuqur);
  return topics.map((t) => {
    const rows = bank[t.id];
    const sl = extra[t.id];
    if (!rows && !sl) return t;
    const out = { ...t };
    if (rows) {
      const key = (q, a) => `${String(q).trim().toLowerCase()}|${String(a).trim().toLowerCase()}`;
      const seen = new Set((t.quiz || []).map((x) => key(x.q, (x.options || [])[x.answer ?? 0])));
      const add = [];
      rows.forEach(([q, ...options]) => {
        const k = key(q, options[0]);
        if (seen.has(k)) return;
        seen.add(k);
        add.push({ q, options, answer: 0 });
      });
      out.quiz = [...(t.quiz || []), ...add];
    }
    if (sl && Array.isArray(t.lesson) && t.lesson.length) {
      const l = t.lesson;
      out.lesson = l.length > 1 ? [...l.slice(0, -1), ...sl, l[l.length - 1]] : [...l, ...sl];
    }
    return out;
  });
}
