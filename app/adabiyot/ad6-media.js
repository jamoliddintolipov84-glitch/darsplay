/* 6-sinf Adabiyot: darslikdagi QR kodlar havolalari (RTM QR'da 6-sinf sahifasi yo‘q — kodlar tashqi saytlarga olib boradi).
   Fayllar nusxalanmaydi: tugma manba sahifani yangi oynada ochadi. */
const ln = (href, page, title, label) => ({ href, page, title, label });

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
};
