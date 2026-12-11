/* 6-sinf Ona tili: batafsil tushuntirish slaydlari va sayt ichidagi audio (2026-12-11). */
import { OT6_CH1 } from './ot6-chuqur-1';
import { OT6_CH2 } from './ot6-chuqur-2';
import { OT6_CH3 } from './ot6-chuqur-3';
import { OT6_CH4 } from './ot6-chuqur-4';
import { OT6_CH5 } from './ot6-chuqur-5';

const BASE_CH = { ...OT6_CH1, ...OT6_CH2, ...OT6_CH3, ...OT6_CH4 };
// CH5 — 111–136 uchun ikkinchi «Batafsil» slayd: CH4 dagi slayd ustiga qo‘shiladi.
export const OT6_CH = { ...BASE_CH };
for (const [id, arr] of Object.entries(OT6_CH5)) OT6_CH[id] = [...(BASE_CH[id] || []), ...arr];

// Darslikdagi audiomatnlarning YouTube’dagi o‘qilishi (embed ruxsati tekshirilgan, 2026-12-11).
const yt = (id, page, title, dur) => ({
  yt: id, href: `https://www.youtube.com/watch?v=${id}`, hrefText: 'Ochilmasa: YouTube’da', page, title, dur, label: 'Audiomatn',
});
// { dars id: { at: slayd indeksi, video } }
export const OT6_MEDIA = {
  'ot6-28': { at: 0, video: yt('voqM0_7HfpM', 52, '«Optikaning otasi» — audiomatn (Dinara Ulasheva o‘qiydi)', 210) },
  'ot6-31': { at: 1, video: yt('M9_wbxGW21U', 59, '«Qontomirlar» — audiomatn (Dinara Ulasheva o‘qiydi)', 185) },
};
