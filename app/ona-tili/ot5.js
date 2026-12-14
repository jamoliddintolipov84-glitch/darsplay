/* 5-sinf Ona tili (darslik «Ona tili 5», 1-qism, K. Mavlonova va boshq., Novda Edutainment, 2024; taqvim-mavzu reja 2026–2027).
   Slaydlar ot5-darslar-N.js, o‘yin ma’lumotlari ot5-mavzular-N.js fayllarida (ixcham shakl). */
import { OT5_T1 } from './ot5-mavzular-1';
import { OT5_T2 } from './ot5-mavzular-2';
import { OT5_T3 } from './ot5-mavzular-3';
import { OT5_T4 } from './ot5-mavzular-4';
import { OT5_T5 } from './ot5-mavzular-5';
import { OT5_T6 } from './ot5-mavzular-6';
import { OT5_T7 } from './ot5-mavzular-7';
import { OT5_T8 } from './ot5-mavzular-8';
import { OT5_T9 } from './ot5-mavzular-9';
import { OT5_T10 } from './ot5-mavzular-10';
import { OT5_T11 } from './ot5-mavzular-11';
import { OT5_T12 } from './ot5-mavzular-12';
import { OT5_T13 } from './ot5-mavzular-13';
import { OT5_T14 } from './ot5-mavzular-14';
import { tozalaDars } from './ot6-tozalash';
import { OT5_CH, OT5_MEDIA } from './ot5-chuqur';

function mediaQosh(id, lesson) {
  const m = OT5_MEDIA[id];
  if (!m) return lesson;
  return lesson.map((sl, i) => (i === m.at && !sl.video ? { ...sl, video: m.video } : sl));
}

function xQuiz([q, a, ...w]) { return { q, options: [a, ...w], answer: 0 }; }
function xLetter(str) { const [w, a, b] = str.split('|'); return { w, opts: [a, b], a }; }
function xSpell([right, wrong]) { return { opts: [right, wrong], a: 0 }; }

export const ONA_TILI_5_ALL = [...OT5_T1, ...OT5_T2, ...OT5_T3, ...OT5_T4, ...OT5_T5, ...OT5_T6, ...OT5_T7, ...OT5_T8, ...OT5_T9, ...OT5_T10, ...OT5_T11, ...OT5_T12, ...OT5_T13, ...OT5_T14].map((t) => ({
  ...t,
  // reveal/vs/mission ustoz talabiga ko‘ra jadval va eslatmaga almashtiriladi (ot6-tozalash.js)
  lesson: [...mediaQosh(t.id, tozalaDars(t.lesson || [])), ...(OT5_CH[t.id] || [])],
  quiz: t.quiz.map(xQuiz),
  letters: t.letters.map(xLetter),
  spell: t.spell.map(xSpell),
}));
