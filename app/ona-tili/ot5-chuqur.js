/* 5-sinf Ona tili: «Batafsil» slaydlar va sayt ichidagi audio (2026-12-14). */
import { OT5_CH1 } from './ot5-chuqur-1';
import { OT5_CH2 } from './ot5-chuqur-2';

export const OT5_CH = { ...OT5_CH1, ...OT5_CH2 };

// Darslikdagi audiomatnlarning YouTube’dagi o‘qilishi (embed ruxsati tekshirilgan, 2026-12-14).
const yt = (id, page, title, dur) => ({
  yt: id, href: `https://www.youtube.com/watch?v=${id}`, hrefText: 'Ochilmasa: YouTube’da', page, title, dur, label: 'Audiomatn',
});
// { dars id: { at: slayd indeksi, video } }
export const OT5_MEDIA = {
  'ot5-72': { at: 1, video: yt('6OokF6kP6O4', 23, '«Pahlavonning beshigi» — audiomatn (2-qism, 23-bet; «Sayxun 24» kanali)', 477) },
};
