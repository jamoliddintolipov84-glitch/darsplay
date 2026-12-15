import { AD7_EXTRA } from '../adabiyot/ad7-extra';

/** 7-sinf Adabiyot: qo‘shimcha test savollarini mavzu quiz’iga qo‘shadi (har mavzuda 30+). */
export const withAd7Extra = (arr) => arr.map((t) => {
  const x = AD7_EXTRA[t.id];
  if (!x) return t;
  return { ...t, quiz: [...(t.quiz || []), ...x.map(([q, a, ...w]) => ({ q, options: [a, ...w], answer: 0 }))] };
});

/**
 * Qo‘shimcha test savollari va tushuntirish slaydlarini mavzularga qo‘shadi (10-sinf: har mavzuda 100+ test).
 * extra: { id: [[savol, to‘g‘ri, xato1, xato2, xato3], ...] } — to‘g‘ri javob 0-variant, o‘yinda aralashtiriladi.
 * plus:  { id: [slayd, ...] } — dars oxiridagi xulosa slaydidan oldin qo‘shiladi.
 * pool:  { id: [boshqa mavzu id lari] } — BSB/CHSB/mustahkamlash darslariga o‘sha mavzularning qo‘shimcha testlari ham qo‘shiladi.
 */
export const withExtra = (arr, extra = {}, plus = {}, pool = {}) => {
  const toQ = (rows) => (rows || []).map(([q, a, ...w]) => ({ q, options: [a, ...w], answer: 0 }));
  return arr.map((t) => {
    const own = toQ(extra[t.id]);
    const pooled = (pool[t.id] || []).flatMap((id) => toQ(extra[id]));
    const slides = plus[t.id];
    if (!own.length && !pooled.length && !slides) return t;
    const seen = new Set();
    const quiz = [...(t.quiz || []), ...own, ...pooled].filter((x) => { const k = `${x.q}|${x.options[x.answer]}`; return seen.has(k) ? false : (seen.add(k), true); });
    let lesson = t.lesson;
    if (slides && Array.isArray(lesson)) {
      const at = Math.max(1, lesson.length - 1);
      lesson = [...lesson.slice(0, at), ...slides, ...lesson.slice(at)];
    }
    return { ...t, quiz, lesson };
  });
};
