/**
 * Faqat serverda (build paytida) ishlaydi: barcha sinflarni yuklab, yengil ro‘yxat (stub) yasaydi.
 * Brauzerga faqat shu ro‘yxat ketadi; to‘liq darslar app/content/grades.js orqali talab bo‘yicha yuklanadi.
 * GRADE_LOADERS bilan bir xil bo‘lishi shart.
 */
import ot5 from './g/ot5';
import ot6 from './g/ot6';
import ot7 from './g/ot7';
import ot8 from './g/ot8';
import ot9 from './g/ot9';
import ot10 from './g/ot10';
import ad5 from './g/ad5';
import ad6 from './g/ad6';
import ad7 from './g/ad7';
import ad8 from './g/ad8';
import ad9 from './g/ad9';
import ad10 from './g/ad10';
import fz9 from './g/fz9';

const GRADE_MODULES = {
  'ona-tili': { 5: ot5, 6: ot6, 7: ot7, 8: ot8, 9: ot9, 10: ot10 },
  adabiyot: { 5: ad5, 6: ad6, 7: ad7, 8: ad8, 9: ad9, 10: ad10 },
  fizika: { 9: fz9 },
};

const stub = (t) => {
  const s = { id: t.id, title: t.title };
  if (t.short) s.short = t.short;
  if (t.source) s.source = t.source;
  if (t.theme?.emoji) s.emoji = t.theme.emoji;
  return s;
};

export function buildContentIndex() {
  const out = {};
  Object.entries(GRADE_MODULES).forEach(([sid, byGrade]) => {
    out[sid] = {};
    Object.entries(byGrade).forEach(([g, arr]) => { out[sid][g] = (arr || []).map(stub); });
  });
  return out;
}
