/* 8-sinf Adabiyot: darslik videolari (RTM QR, qr.rtmuzedu.uz/8/adabiyot/ozbek). Audio yo‘q (2026-12-02).
   Video RTM'ning Cloudflare Stream oqimidan sayt ichida ijro etiladi, fayl nusxalanmaydi. */
const CARD = 'https://qr.rtmuzedu.uz/8/adabiyot/ozbek?card=';
const vi = (card, cf, page, title, dur, label, thumb = 20) => ({ href: CARD + card, cf, page, title, dur, label, thumb });

export const AD8_MEDIA = {
  baxshi: vi(1, '6f936c07ccdc40773adb0bb81d8e2d6a', 10, 'Baxshi ijrosi: Abdunazar Poyonov, «Alpomish» dostoni (1-qism)', 2196, 'Doston ijrosi • video', 300),
  lutfiy: vi(4, '3154cd3b06c093eda4a78fd0c133ee9b', 84, 'Lutfiy g‘azallari hofizlar ijrosida', 1998, 'Qo‘shiq • video', 300),
  jaloliddin: vi(5, '2d08ad8683fb9e1d24c5b62acb394ead', 144, 'Jaloliddin Manguberdi haqida film parchasi', 711, 'Film', 60),
  iltijo: vi(7, 'b568160233d8702e751105308cb135b4', 217, '«Iltijo» («Ketma bahor mening bog‘imdan») — Sherali Jo‘rayev', 359, 'Qo‘shiq • video', 40),
  myusuf: vi(8, 'b9a2e83994d6c27ab614c7f970461b6e', 223, 'Muhammad Yusuf haqida video', 88, 'Darslik videosi', 20),
};
