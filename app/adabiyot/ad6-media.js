/* 6-sinf Adabiyot: audio va videolar (RTM QR'da 6-sinf sahifasi yo‘q).
   Fayllar nusxalanmaydi: audio ziyouz.com audiokutubxonasidan oqim bilan, video YouTube pleyerida sayt ichida ijro etiladi.
   Qolgan QR havolalar (kitob.uz, matn sahifalari) tashqi tugma bo‘lib qoladi. */
const ln = (href, page, title, label) => ({ href, page, title, label });
const ZY = 'https://n.ziyouz.com/kutubxona/category/';
// ziyouz.com audiokutubxonasi — mp3 sayt ichida ijro etiladi (tekshirilgan, 2026-12-08)
const zy = (cat, id, page, title, label = 'Audio') => ({
  src: `${ZY}${cat}?download=${id}`, page, title, label,
  href: `${ZY}${cat}`, hrefText: 'ziyouz.com sahifasida oching', credit: 'ziyouz.com audiokutubxonasi',
});
// YouTube — sayt ichidagi pleyer (embed ruxsati tekshirilgan, 2026-12-08); dur — soniya
const yt = (id, page, title, dur, label = 'Audiokitob') => ({
  yt: id, href: `https://www.youtube.com/watch?v=${id}`, hrefText: 'Ochilmasa: YouTube’da', page, title, dur, label,
});

export const AD6_MEDIA = {
  ogriAudio: ln('https://n.ziyouz.com/kutubxona/category/47-hikoyalar?download=12078:abdulla-qahhor-o-g-ri-nabi-rahimov-o-qigan', 12, '«O‘g‘ri» — Nabi Rahimov ijrosida (ziyouz.com)', 'Audio'),
  bemor: ln('https://ziyouz.uz/ozbek-nasri/abdulla-qahhor/abdulla-qahhor-bemor-hikoya/', 17, '«Bemor» hikoyasini o‘qish (ziyouz.uz)', 'Mustaqil o‘qish'),
  shumBolaAudio: ln('https://kitob.uz/audiobook/1164', 20, '«Shum bola» audiokitobi (kitob.uz)', 'Audio'),
  shumBolaFilm: ln('https://www.youtube.com/watch?v=IN_YECwjY6g', 28, '«Shum bola» filmidan lavha (YouTube)', 'Film'),
  ogriginaBolam: ln('https://n.ziyouz.com/portal-haqida/xarita/uzbek-nasri/g-afur-g-ulom-1903-1966/g-afur-g-ulom-mening-o-g-rigina-bolam-hikoya', 31, '«Mening o‘g‘rigina bolam» hikoyasini o‘qish (ziyouz.com)', 'Mustaqil o‘qish'),
  yaxshilikRadio: ln('https://n.ziyouz.com/kutubxona/category/226-radiodramalar?download=12600:odil-yoqubov-yaxshilik', 34, '«Yaxshilik» radiodramasi (ziyouz.com)', 'Radiodrama'),
  muzqaymoq: ln('https://n.ziyouz.com/portal-haqida/xarita/uzbek-nasri/odil-yoqubov-1926-2009/odil-yoqubov-muzqaymoq-hikoya', 45, '«Muzqaymoq» hikoyasini o‘qish (ziyouz.com)', 'Mustaqil o‘qish'),
  dunyoningIshlariAudio: ln('https://kitob.uz/audiobook/1157', 48, '«Dunyoning ishlari» audiokitobi (kitob.uz)', 'Audio'),
  urushningSonggi: ln('https://n.ziyouz.com/portal-haqida/xarita/uzbek-nasri/o-tkir-hoshimov-1941-2013/o-tkir-hoshimov-urushning-so-nggi-qurboni-hikoya', 53, '«Urushning so‘nggi qurboni» hikoyasini o‘qish (ziyouz.com)', 'Mustaqil o‘qish'),
  jintepaAudio: ln('https://kitob.uz/audiobook/296', 59, '«Jintepa» hikoyasini tinglash (kitob.uz)', 'Audio'),
  tangalikBolalar: ln('https://www.youtube.com/watch?v=3IK6BCpMAuQ', 62, '«Tangalik bolalar» filmidan lavha (YouTube)', 'Film'),
  olimjon: ln('https://kitob.uz/book/3035', 107, 'O. Quvvatov, «Olimjonning sarguzashtlari» qissasi (kitob.uz)', 'Mustaqil o‘qish'),
  azimov: ln('https://n.ziyouz.com/portal-haqida/xarita/jahon-nasri-onlayn-antologiyasi/ayzek-azimov-1920-1992-belorussiya-aqsh/ayzek-azimov-o-qituvchi-odam-bo-lgan-ekan-hikoya', 117, 'A. Azimov, «O‘qituvchi odam bo‘lgan ekan» hikoyasi (ziyouz.com)', 'Mustaqil o‘qish'),
  vernRoman: ln('https://n.ziyouz.com/books/bolalar_kutubxonasi/Jyul%20Vern.%20O%27n%20besh%20yoshli%20kapitan%20(roman).pdf', 141, '«O‘n besh yoshli kapitan» romanini to‘liq o‘qish (ziyouz.com)', 'Mustaqil o‘qish'),
  holmsRadio: ln('https://n.ziyouz.com/kutubxona/category/226-radiodramalar?download=12579:artur-konan-doyl-sherlok-holms', 144, '«Sherlok Xolms» radiodramasi (ziyouz.com)', 'Radiodrama'),
  hazratiRadio: ln('https://n.ziyouz.com/kutubxona/category/226-radiodramalar?download=12602:rahmat-fayziy-hazrati-inson', 176, '«Hazrati inson» radiospektakli (ziyouz.com)', 'Radiodrama'),
  baxtliAudio: ln('https://kitob.uz/audiobook/1322', 198, '«Baxtli shahzoda» ertagining audio varianti (kitob.uz)', 'Audio'),
  yulduzBola: ln('https://kitob.uz/audiobook/1323', 207, 'O. Uayld, «Yulduz-bola» ertagi (kitob.uz audio)', 'Mustaqil o‘qish'),

  // ── Sayt ichida ijro etiladigan audio (ziyouz.com) ──
  ogriAudioZ: zy('47-hikoyalar', 12078, 12, '«O‘g‘ri» — Nabi Rahimov ijrosida'),
  bemorAudio: zy('47-hikoyalar', 1051, 17, '«Bemor» — Davronbek Tojialiyev o‘qiydi'),
  ogriginaAudio: zy('47-hikoyalar', 1060, 31, '«Mening o‘g‘rigina bolam» — Davronbek Tojialiyev o‘qiydi'),
  yaxshilikRadioZ: zy('226-radiodramalar', 12600, 34, '«Yaxshilik» — radiodrama', 'Radiodrama'),
  holmsRadioZ: zy('226-radiodramalar', 12579, 144, '«Sherlok Xolms» — radiodrama', 'Radiodrama'),
  hazratiRadioZ: zy('226-radiodramalar', 12602, 176, '«Hazrati inson» — radiospektakl (2,5 soat)', 'Radiospektakl'),
  gurbatAudio: zy('48-g-azal-va-ruboiylar', 1013, 71, 'Navoiy: «G‘urbatda g‘arib shodmon bo‘lmas emish…»', 'Ruboiy'),
  johilAudio: zy('48-g-azal-va-ruboiylar', 1023, 71, 'Navoiy: «Johilki, hasad bo‘lg‘ay aning jahlig‘a zam…»', 'Ruboiy'),

  // ── Sayt ichida ijro etiladigan video/audiokitob (YouTube) ──
  shumBolaYt: yt('M5Rxabs8kAU', 20, '«Shum bola» — darslikdagi parcha, audiokitob (Zamira Rahmonova)', 1628),
  shumBolaFilmYt: yt('afCFvAnCdmA', 28, '«Shum bola» badiiy filmi (1977, «Uzbekkino»)', 5387, 'Film'),
  yaxshilikYt: yt('kEwB4OZfpzk', 34, '«Yaxshilik» — darslikdagi matn, audiokitob (Zamira Rahmonova)', 1817),
  dunyoYt: yt('iQ2L1q1OZ5s', 48, '«Dunyoning ishlari» — darslikdagi parcha, audiokitob (Zamira Rahmonova)', 734),
  tarixYt: yt('nGputNy_yjM', 0, '«Adabiyot va tarix» — darslik matni audio (Zamira Rahmonova)', 250),
  jintepaYt: yt('QDRnqOb8wAM', 59, '«Jintepa» hikoyasi — audio (O‘zbek audio kutubxonasi)', 1114),
  tangalikYt: yt('3IK6BCpMAuQ', 62, '«Tangalik bolalar» filmi («Uzbekkino»)', 0, 'Film'),
  abayAvazYt: yt('1qR8wdB4yZw', 0, 'Abay va Avaz O‘tar she’rlari — ifodali o‘qish', 295, 'Audio'),
  avazQoshiqYt: yt('lny6dtwXGZQ', 0, '«Har tilni biluv» — Og‘abek Sobirov ijrosida qo‘shiq', 182, 'Qo‘shiq'),
  hyuzYt: yt('uLHKQZ6YgMg', 0, '«Rahmat sizga, xonim» — audiokitob (Madina Musayeva)', 525),
  shayxovYt: yt('HNzgOzRTnHg', 0, '«Birinchi sinov» — audiokitob («Kitobsevar»)', 1211),
  bredberiYt: yt('3CsHjncetlA', 0, '«Bir kunlik yoz» — darslikdagi matn, audiokitob (Zamira Rahmonova)', 1102),
  vernYt: yt('aHBrJzIXI3k', 0, '«O‘n besh yoshli kapitan» — darslikdagi boblar, audiokitob (Zamira Rahmonova)', 3384),
  doylYt: yt('58_s6nY4bDQ', 0, '«Mallalar uyushmasi» — darslikdagi matn, audiokitob (Zamira Rahmonova)', 3835),
  texnologiyaYt: yt('hJV2hRnImQU', 0, '«Adabiyot va texnologiya» — darslik matni audio (Zamira Rahmonova)', 639),
  fayziyYt: yt('ro2RP-krJkA', 0, '«Hazrati inson» — darslikdagi parcha, audiokitob (Zamira Rahmonova)', 1336),
  yusupovDavronYt: yt('ee4U_caLelg', 0, '«Qadrdon so‘qmoqlar» va «Vatan devorlari» — ifodali o‘qish (Zamira Rahmonova)', 677, 'Audio'),
  baxtliYt: yt('GsgyJPVg45I', 198, '«Baxtli shahzoda» — audiokitob (Madina Musayeva)', 1570),
  suyunMatjonYt: yt('G032vmz9KG0', 0, '«Yomg‘ir yog‘ib o‘tdi…» va «Osmon sog‘inch kabi…» — ifodali o‘qish (Zamira Rahmonova)', 295, 'Audio'),
  sanatYt: yt('ADFsbphYaWs', 0, '«Adabiyot va tasviriy san’at» — darslik matni audio (Zamira Rahmonova)', 313),
  lugatYt: yt('D0iIxo9GTMY', 0, '6-sinf adabiy lug‘ati — audio (Zamira Rahmonova)', 588),
};
