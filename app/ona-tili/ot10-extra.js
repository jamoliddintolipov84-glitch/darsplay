/* 10-sinf Ona tili — qo‘shimcha test savollari (har mavzuda 100+) va tushuntirish slaydlari.
   Savollar: ot10x/ot10x-N.js, slaydlar: ot10x/ot10p-N.js. Ulash: page.jsx → withExtra. */
import { X1 } from './ot10x/ot10x-1';
import { X2 } from './ot10x/ot10x-2';
import { X3 } from './ot10x/ot10x-3';
import { P1 } from './ot10x/ot10p-1';

export const OT10_EXTRA = { ...X1, ...X2, ...X3 };
export const OT10_PLUS = { ...P1 };

const r = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => `ot10-${a + i}`);
const CH1 = [...r(1, 9), ...r(11, 15)];
const CH2 = [...r(19, 24), ...r(26, 29)];
const CH3 = [...r(33, 42), ...r(44, 49)];
const CH4 = [...r(53, 60), ...r(62, 66)];

/** BSB, CHSB va mustahkamlash darslari — o‘sha mavzular savollari bilan to‘ldiriladi. */
export const OT10_POOL = {
  'ot10-bsb1': r(1, 9),
  'ot10-16': CH1,
  'ot10-chsb1': CH1,
  'ot10-chsb1-tahlil': CH1,
  'ot10-bsb2': r(19, 24),
  'ot10-30': CH2,
  'ot10-chsb2': CH2,
  'ot10-chsb2-tahlil': CH2,
  'ot10-bsb3': r(33, 42),
  'ot10-50': r(44, 49),
  'ot10-chsb3': CH3,
  'ot10-chsb3-tahlil': CH3,
  'ot10-bsb4': r(53, 60),
  'ot10-chsb4': CH4,
  'ot10-chsb4-tahlil': CH4,
};
