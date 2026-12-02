/* 9-sinf Adabiyot: she’rlarning qo‘shiq ijrolari va darslik videolari (RTM QR, qr.rtmuzedu.uz/9/adabiyot/ozbek).
   Fayllar nusxalanmaydi — audio RTM serveridan oqim, video RTM'ning Cloudflare Stream oqimidan sayt ichida ijro etiladi. */
const R2 = 'https://pub-7252bcc0b20d4741a11a90daada643e7.r2.dev/media/9/adabiyot/ozbek/';
const CARD = 'https://qr.rtmuzedu.uz/9/adabiyot/ozbek?card=';

const au = (file, card, page, title, label = 'Qo‘shiq') => ({ src: R2 + file + '.mp3', page, title, label, href: CARD + card, credit: 'RTM QR' });
// cf — Cloudflare Stream video id, dur — soniya, thumb — muqova kadri (soniya)
const vi = (card, cf, page, title, dur, label = 'Qo‘shiq • video', thumb = 20) => ({ href: CARD + card, cf, page, title, dur, label, thumb });

export const AD9_MEDIA = {
  karvon: au('9eee0ca4-009d-4ed9-918c-e8eb834791aa', 2, 43, '«Karvon» — Sherali Jo‘rayev ijrosida'),
  koring: [
    au('6f280606-2b53-4aa9-b7af-f4ed51369808', 6, 109, '«Ko‘ring» («Har yigitning aslin bilay desangiz») — qo‘shiq'),
    au('96e72907-3604-4a8b-923d-247ff5c0994d', 5, 109, '«Ko‘ring» — ikkinchi ijro'),
  ],
  yoshlik: vi(7, 'eca02e030b3bd88289ac84146f10b0b7', 113, '«Yoshlik bizni tashlab ketadi» — Xurshid Rasulov', 157, undefined, 30),
  lola: vi(10, '2c0da5a8758021a936c800caae8bcfe4', 149, '«Lola» («Xatting aro uzoring...») — Ozodbek Nazarbekov', 271, undefined, 40),
  tishingDur: vi(9, 'bc0eca8f91bda1f6f5c51ae9cde209b5', 149, 'Bobur g‘azali asosidagi qo‘shiq — Ozodbek Nazarbekov', 273, undefined, 40),
  buyuklar: vi(11, '8d2808b7004978869a5cb085da994572', 152, 'Bobur g‘azali — Ozodbek Nazarbekov, «Buyuklar bisotidan»', 383, undefined, 60),
  uyqu: [
    vi(13, '857eabeb624ecb1db9ff7b4f71924b0e', 179, '«Jim turing» — Nuriddin Hamroqulov', 235, undefined, 50),
    vi(14, '782e3a0e93f3b7f5b545ba8556eb7f52', 179, '«Uyqu» she’ri asosidagi videoklip', 240, undefined, 50),
  ],
  dorilomon: au('00af77c2-5724-46bc-97b5-74f65efc06a0', 15, 210, 'Darslikdagi audio', 'Audio'),
  // Darslik videolari (film va hujjatli)
  alpomishFilm: vi(1, '67af9215561d22b6a15d58441439b7c3', 36, '«Alpomish» badiiy filmi («O‘zbekkino»)', 9563, 'Film', 600),
  oybekMuzey: vi(3, 'e8a6d37443dbce8776089ba254258c95', 69, 'Oybek uy-muzeyi haqida video', 730, 'Darslik videosi', 60),
  maxtumquliFilm: vi(4, '2f43de92d51132a6bccfb296cb9dc920', 108, '«Maxtumquli Firog‘iy» badiiy filmi', 6359, 'Film', 600),
  boburDoc: vi(8, '8d7b63de6ca5b0d0d27a00fa2cb08948', 147, 'Bobur haqida hujjatli video', 620, 'Darslik videosi', 60),
  cholponFilm: vi(12, '69954238d437e98d5a6a01dd39189ade', 173, 'Darslik videosi (Milliy kinofond filmi)', 1738, 'Film', 120),
};
