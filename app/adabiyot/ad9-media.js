/* 9-sinf Adabiyot: she’rlarning qo‘shiq va ifodali ijrolari (RTM QR, qr.rtmuzedu.uz/9/adabiyot/ozbek).
   Fayllar nusxalanmaydi — audio RTM serveridan oqim qilib ijro etiladi, video RTM sahifasida ochiladi. */
const R2 = 'https://pub-7252bcc0b20d4741a11a90daada643e7.r2.dev/media/9/adabiyot/ozbek/';
const CARD = 'https://qr.rtmuzedu.uz/9/adabiyot/ozbek?card=';

const au = (file, card, page, title, label = 'Qo‘shiq') => ({ src: R2 + file + '.mp3', page, title, label, href: CARD + card, credit: 'RTM QR' });
const vi = (card, page, title) => ({ href: CARD + card, page, title, label: 'Qo‘shiq • video' });

export const AD9_MEDIA = {
  karvon: au('9eee0ca4-009d-4ed9-918c-e8eb834791aa', 2, 43, '«Karvon» — Sherali Jo‘rayev ijrosida'),
  koring: [
    au('6f280606-2b53-4aa9-b7af-f4ed51369808', 6, 109, '«Ko‘ring» («Har yigitning aslin bilay desangiz») — qo‘shiq'),
    au('96e72907-3604-4a8b-923d-247ff5c0994d', 5, 109, '«Ko‘ring» — ikkinchi ijro'),
  ],
  yoshlik: vi(7, 113, '«Yoshlik bizni tashlab ketadi» — Xurshid Rasulov'),
  lola: vi(10, 149, '«Lola» («Xatting aro uzoring...») — Ozodbek Nazarbekov'),
  tishingDur: vi(9, 149, 'Bobur g‘azali asosidagi qo‘shiq — Ozodbek Nazarbekov'),
  buyuklar: vi(11, 152, 'Bobur g‘azali — Ozodbek Nazarbekov, «Buyuklar bisotidan»'),
  uyqu: [
    vi(13, 179, '«Jim turing» — Nuriddin Hamroqulov'),
    vi(14, 179, '«Uyqu» she’ri asosidagi videoklip'),
  ],
  dorilomon: au('00af77c2-5724-46bc-97b5-74f65efc06a0', 15, 210, 'Darslikdagi audio', 'Audio'),
};
