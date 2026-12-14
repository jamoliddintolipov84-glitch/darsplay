/* 10-sinf Adabiyot — qo‘shimcha test savollari (har mavzuda 100+) va tushuntirish slaydlari.
   Savollar: ad10x/ad10x-N.js, slaydlar: ad10x/ad10p-N.js. Ulash: page.jsx → withExtra. */

import { A1 } from './ad10x/ad10x-1';
import { A2 } from './ad10x/ad10x-2';
import { AP1 } from './ad10x/ad10p-1';

export const AD10_EXTRA = { ...A1, ...A2 };
export const AD10_PLUS = { ...AP1 };

const CH1 = ['ad10-tahlil-1', 'ad10-tahlil-2', 'ad10-gorogli-turkum', 'ad10-gorogli-tugilishi', 'ad10-gorogli-xususiyat', 'ad10-gorogli-xorazm', 'ad10-gorogli-qiyos', 'ad10-qadimgi-dunyo', 'ad10-iliada-tarix', 'ad10-iliada-6', 'ad10-iliada-22', 'ad10-iliada-tahlil', 'ad10-odisseya-alpomish', 'ad10-motivlar'];
const CH2 = ['ad10-vii-xiv', 'ad10-qutadgu-bilig', 'ad10-qutadgu-loyiha', 'ad10-xiv-xix', 'ad10-xamsa', 'ad10-saddi-tuzilish', 'ad10-saddi-sad', 'ad10-uygonish', 'ad10-don-kixot-davr', 'ad10-don-kixot-matn'];
const CH3 = ['ad10-mashrab', 'ad10-mashrab-ortar', 'ad10-mashrab-gazallar', 'ad10-ogahiy', 'ad10-ogahiy-sanat', 'ad10-ogahiy-tuyuq', 'ad10-shoiralar', 'ad10-anbar-otin', 'ad10-risola-matn', 'ad10-xix-xx', 'ad10-muqimiy', 'ad10-muqimiy-satira', 'ad10-muqimiy-loyiha', 'ad10-xvii-xix-jahon', 'ad10-pushkin', 'ad10-onegin-1', 'ad10-onegin-2'];
const CH4 = ['ad10-jadid', 'ad10-jadid-loyiha', 'ad10-fitrat', 'ad10-abulfayz-1', 'ad10-abulfayz-2', 'ad10-abulfayz-3', 'ad10-xx-jahon', 'ad10-remark', 'ad10-remark-matn-1', 'ad10-remark-matn-2', 'ad10-remark-muhokama', 'ad10-remark-loyiha'];

/** BSB, CHSB, takrorlash va mustaqil o‘qish darslari — o‘sha mavzular savollari bilan to‘ldiriladi. */
export const AD10_POOL = {
  'ad10-bsb-1': CH1.slice(0, 7),
  'ad10-takrorlash-1': CH1,
  'ad10-chsb-1': CH1,
  'ad10-chsb-1-tahlil': CH1,
  'ad10-bsb-2': CH2.slice(0, 7),
  'ad10-takrorlash-2': CH2,
  'ad10-chsb-2': CH2,
  'ad10-chsb-2-tahlil': CH2,
  'ad10-bsb-3': CH3.slice(0, 9),
  'ad10-chsb-3': CH3,
  'ad10-chsb-3-tahlil': CH3,
  'ad10-bsb-4': CH4.slice(0, 6),
  'ad10-mustaqil-oqish': CH4,
  'ad10-chsb-4': CH4,
  'ad10-chsb-4-tahlil': CH4,
};
