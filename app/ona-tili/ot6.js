/* 6-sinf Ona tili (darslik «Ona tili 6», RTM, 2022; taqvim-mavzu reja 2026–2027, 136 soat).
   Slaydlar ot6-darslar-N.js, o‘yin ma’lumotlari ot6-mavzular-N.js fayllarida (ixcham shakl). */
import { OT6_T1 } from './ot6-mavzular-1';
import { OT6_T2 } from './ot6-mavzular-2';
import { OT6_T3 } from './ot6-mavzular-3';
import { OT6_T4 } from './ot6-mavzular-4';
import { OT6_T5 } from './ot6-mavzular-5';
import { OT6_T6 } from './ot6-mavzular-6';
import { OT6_T7 } from './ot6-mavzular-7';
import { OT6_T8 } from './ot6-mavzular-8';
import { OT6_T9 } from './ot6-mavzular-9';
import { OT6_T10 } from './ot6-mavzular-10';
import { OT6_T11 } from './ot6-mavzular-11';
import { OT6_T12 } from './ot6-mavzular-12';
import { OT6_T13 } from './ot6-mavzular-13';
import { OT6_T14 } from './ot6-mavzular-14';
import { tozalaDars } from './ot6-tozalash';
import { OT6_CH, OT6_MEDIA } from './ot6-chuqur';

function mediaQosh(id, lesson) {
  const m = OT6_MEDIA[id];
  if (!m || !lesson[m.at]) return lesson;
  return lesson.map((s, i) => (i === m.at ? { ...s, video: m.video } : s));
}

function xQuiz([q, a, ...w]) { return { q, options: [a, ...w], answer: 0 }; }
function xLetter(str) { const [w, a, b] = str.split('|'); return { w, opts: [a, b], a }; }
function xSpell([right, wrong]) { return { opts: [right, wrong], a: 0 }; }

export const ONA_TILI_6_ALL = [...OT6_T1, ...OT6_T2, ...OT6_T3, ...OT6_T4, ...OT6_T5, ...OT6_T6, ...OT6_T7, ...OT6_T8, ...OT6_T9, ...OT6_T10, ...OT6_T11, ...OT6_T12, ...OT6_T13, ...OT6_T14].map((t) => ({
  ...t,
  // reveal/vs/mission almashtiriladi, oxiriga «Batafsil» slaydlari qo‘shiladi (ot6-chuqur*.js)
  lesson: [...mediaQosh(t.id, tozalaDars(t.lesson || [])), ...(OT6_CH[t.id] || [])],
  quiz: t.quiz.map(xQuiz),
  letters: t.letters.map(xLetter),
  spell: t.spell.map(xSpell),
}));
