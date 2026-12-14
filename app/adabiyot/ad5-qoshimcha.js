/* 5-sinf Adabiyot — qo‘shimchalar (2026-12-14):
   1) AD5_MEDIA — darslik matnining o‘qilishi (YouTube, sayt ichidagi pleyer; embed ruxsati tekshirilgan).
      «Zamira Rahmonova» kanali — «5-sinf adabiyoti (2024) / Audio Kitob» seriyasi darslik matnining o‘zi.
   2) AD5_CHUQUR — adabiy tushunchalar bo‘yicha «Batafsil» slaydlar (dars oxiriga qo‘shiladi). */

const yt = (id, title, dur, label = 'Audiokitob') => ({
  yt: id, href: `https://www.youtube.com/watch?v=${id}`, hrefText: 'Ochilmasa: YouTube’da', title, dur, label,
});
const ZR = ' — darslik matni, audiokitob (Zamira Rahmonova)';

const V = {
  oripov: yt('VT3DneETk1w', '«Men nechun sevaman O‘zbekistonni?» — she’r o‘qilishi', 143, 'Audio'),
  oripovQoshiq: yt('pWWOxHBcbHc', '«Men nechun sevaman» — she’r asosidagi qo‘shiq (Kumush Razzoqova, Bekmurod Jo‘rayev)', 217, 'Qo‘shiq'),
  ertak: yt('SGtnP8oARyU', '«Uch og‘a-ini botirlar» ertagi' + ZR, 1724),
  buxoriy: yt('WA_WRfVyXQo', '«Imom al-Buxoriy hayoti va faoliyati»' + ZR, 516),
  girgitton: yt('ky9vVI55cpo', '«“Girgitton buvi”ning yapon nevarasi»' + ZR, 294),
  kochimov: yt('cOUGpd-cU3w', '«Boychechak», «Hovlidagi maydoncha»' + ZR, 2028),
  darsdan: yt('lDvDFKFrMnA', '«Darsdan so‘ng…» she’ri' + ZR, 276),
  rivoyat: yt('EfZzG3mMY-o', '«Sharq hikoyat va rivoyatlari»' + ZR, 691),
  imonberdiyev: yt('M73XoUbWL2k', '«Ohu», «Turnalar», «G‘anicha» she’rlari' + ZR, 477),
  otam: yt('XSl1Wye1fUw', '«Otamga nimadir bo‘ldi…» hikoyasi' + ZR, 1282),
  mirtemir: yt('6eYHJlkQGSM', 'Mirtemir she’rlari' + ZR, 509),
  navoiy: yt('Hm2YK0qNT8Q', 'Alisher Navoiy hikoyatlari' + ZR, 671),
  hellados: yt('A3us_hN0KbA', '«Hellados» hikoyasi' + ZR, 2309),
  bobur: yt('bfWsusSP2m0', 'Bobur ruboiylari' + ZR, 243),
  vohidov: yt('aouVT4e7hBI', 'Erkin Vohidov she’rlari' + ZR, 545),
  maugli: yt('2H95pZJRQLg', '«Maugli» asaridan parcha' + ZR, 4672),
  ozbekiston: yt('GtPE5TMAufo', 'Hamid Olimjon, «O‘zbekiston»' + ZR, 352),
  rodari: yt('RbkFPdT-MJg', '«Hurishni bilmaydigan kuchukcha»' + ZR, 1165),
  ezop: yt('Qqglz-lSf4o', 'Ezop masallari' + ZR, 249),
  krilov: yt('lUA0lo8YHRo', 'Ivan Krilov masallari' + ZR, 297),
  xudoyqulov: yt('iMN0NTMStiQ', 'Muxtor Xudoyqulov masallari' + ZR, 204),
  qalpoqcha: yt('wR4zTjS7Ot8', '«Sehrli qalpoqcha»' + ZR, 3126),
};

// { dars id: [[slayd indeksi, video], ...] }
export const AD5_MEDIA = {
  'ad5-oripov-vatan': [[3, V.oripov], [4, V.oripovQoshiq]],
  'ad5-ertak-1': [[2, V.ertak]],
  'ad5-buxoriy': [[3, V.buxoriy]],
  'ad5-hadis-hikoya': [[1, V.girgitton]],
  'ad5-boychechak-muallif': [[4, V.kochimov]],
  'ad5-hovli-maydoncha': [[0, V.kochimov]],
  'ad5-darsdan-song': [[2, V.darsdan]],
  'ad5-ibn-sino-non': [[2, V.rivoyat]],
  'ad5-ota-vasiyati': [[0, V.rivoyat]],
  'ad5-ohu': [[2, V.imonberdiyev]],
  'ad5-turnalar-ganicha': [[0, V.imonberdiyev]],
  'ad5-otam-1': [[2, V.otam]],
  'ad5-bulut': [[1, V.mirtemir]],
  'ad5-torgay-shudring': [[0, V.mirtemir]],
  'ad5-sher-durroj': [[2, V.navoiy]],
  'ad5-hotami-toy': [[1, V.navoiy]],
  'ad5-qanoatli': [[1, V.navoiy]],
  'ad5-hellados-1': [[2, V.hellados]],
  'ad5-bobur-1': [[2, V.bobur]],
  'ad5-tandir-ertak': [[2, V.vohidov]],
  'ad5-matmusa-tandiri': [[1, V.vohidov]],
  'ad5-maugli-1': [[2, V.maugli]],
  'ad5-ozbekiston': [[1, V.ozbekiston]],
  'ad5-kuchukcha': [[1, V.rodari]],
  'ad5-ezop': [[2, V.ezop]],
  'ad5-krilov': [[1, V.krilov]],
  'ad5-xudoyqulov': [[1, V.xudoyqulov]],
  'ad5-qalpoqcha-1': [[1, V.qalpoqcha]],
};

export const AD5_CHUQUR = {
  'ad5-kirish': [
    {
      title: 'Batafsil: badiiy adabiyot nima?',
      emoji: '📚',
      rule: 'Badiiy adabiyot — so‘z san’ati. Yozuvchi hayotni xayoliy to‘qima (badiiy to‘qima) orqali tasvirlaydi. To‘qima yolg‘ondan farq qiladi: u hech kimni aldamaydi, balki o‘quvchini o‘ylashga, his qilishga undaydi.',
      compare: {
        plain: true,
        labels: ['Badiiy to‘qima', 'Yolg‘on'],
        rows: [
          { bad: 'Maqsadi — qiziqtirish, ibrat berish', good: 'Maqsadi — foyda ko‘rish, aldash' },
          { bad: 'Hech kimga zarar yetkazmaydi', good: 'Kimgadir ziyon keltiradi' },
          { bad: 'Tinglovchi buni xayol ekanini biladi', good: 'Tinglovchi rost deb ishonadi' },
        ],
      },
    },
  ],
  'ad5-oripov-yulduz-burgut': [
    {
      title: 'Batafsil: she’rdagi tasvir vositalari',
      emoji: '🎨',
      table: {
        head: ['Vosita', 'Nima?', 'Misol'],
        rows: [
          ['O‘xshatish', 'bir narsani boshqasiga qiyoslash', 'Bo‘ron misol qo‘zg‘aldi'],
          ['Sifatlash', 'narsaga obrazli belgi berish', 'kumush bulut, mag‘rur ishonch'],
          ['Jonlantirish', 'jonsiz narsaga jon ato etish', 'mitti yulduz yosh to‘kadi'],
          ['Ramz (timsol)', 'obraz orqali boshqa ma’noni ifodalash', 'burgut — kuchli, intiluvchan inson'],
          ['Ritorik so‘roq', 'javob kutilmaydigan savol', 'Burgutning shiddatin uyg‘otgan nima?'],
        ],
      },
    },
  ],
  'ad5-ertak-1': [
    {
      title: 'Batafsil: ertak turlari',
      emoji: '🌳',
      tree: {
        root: 'Xalq ertaklari',
        branches: [
          { e: '🐺', t: 'Hayvonlar haqida', d: 'Qahramonlar — hayvonlar, ular odamlardek gapiradi.', ex: ['«Ayiq, bo‘ri va tulki»'] },
          { e: '✨', t: 'Sehrli-fantastik', d: 'Dev, pari, sehrli buyumlar.', ex: ['«Yalmog‘iz kampir»', '«Ur to‘qmoq»'] },
          { e: '🏡', t: 'Maishiy (hayotiy)', d: 'Oddiy odamlar hayoti, aql va mehnat.', ex: ['«Uch og‘a-ini botirlar»', '«Zumrad va Qimmat»'] },
        ],
      },
      memo: { e: '💡', d: 'Ertak tuzilishi: boshlama («Bir bor ekan…») → voqealar rivoji → yakun («murod-maqsadiga yetibdi»).' },
    },
  ],
  'ad5-buxoriy': [
    {
      title: 'Batafsil: hadis atamalari',
      emoji: '📖',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['hadis', 'Payg‘ambarimizning so‘zlari, ishlari, ko‘rsatmalari'],
          ['roviy', 'hadisni rivoyat qiluvchi, aytuvchi'],
          ['sahoba', 'Payg‘ambarimizni ko‘rgan, suhbatida bo‘lgan kishi'],
          ['tobein', 'sahobalarni ko‘rib, ulardan eshitgan kishi'],
          ['sanad', 'hadis qachon, kimlar orqali yetib kelgani'],
          ['matn', 'hadisning mazmuni'],
          ['muhaddis', 'hadislarni to‘plab, haqiqiysini aniqlovchi olim'],
        ],
      },
    },
  ],
  'ad5-boychechak': [
    {
      title: 'Batafsil: hikoya qanday quriladi?',
      emoji: '🧱',
      steps: [
        { e: '🎬', t: 'Ekspozitsiya', d: 'Qo‘zivoy, onasi, Tosh tog‘a bilan tanishamiz.' },
        { e: '⚡', t: 'Tugun', d: 'Tog‘a sovg‘a qilgan boychechak — bahsning boshlanishi.' },
        { e: '📈', t: 'Voqealar rivoji', d: '«Boychechak» aytish, xonadonlar, Ismat cho‘loqning hovlisi.' },
        { e: '🔝', t: 'Kulminatsiya', d: 'Saroydagi hisob-kitob, boychechak ko‘lmakka otiladi.' },
        { e: '🏁', t: 'Yechim', d: 'Pul Usmonga beriladi, Murod uyaladi.' },
      ],
    },
  ],
  'ad5-ibn-sino-non': [
    {
      title: 'Batafsil: hikoyat, rivoyat, ertak farqi',
      emoji: '⚖️',
      table: {
        head: ['Janr', 'Asosi', 'Misol'],
        rows: [
          ['Hikoyat', 'hayotiy voqea, ibrat', '«Ota vasiyati»'],
          ['Tarixiy rivoyat', 'tarixiy shaxs bilan bog‘liq voqea', '«Non hurmati» (Mirzo Ulug‘bek)'],
          ['Toponimik rivoyat', 'joy nomining kelib chiqishi', '«Qo‘ng‘irot», «Anda jon qoldi»'],
          ['Ertak', 'xayoliy-fantastik to‘qima', '«Uch og‘a-ini botirlar»'],
        ],
      },
    },
  ],
  'ad5-ohu': [
    {
      title: 'Batafsil: lirik va epik asar',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['Lirik asar', 'Epik asar'],
        rows: [
          { bad: 'Tuyg‘u va kechinma ifodalanadi', good: 'Voqea hikoya qilinadi' },
          { bad: '«Miltiraydi mitti yulduz», «Shudring»', good: 'Ertak, hikoya, «Maugli»' },
          { bad: 'Lirik qahramon — his qiluvchi «men»', good: 'Qahramonlar, voqealar zanjiri' },
        ],
      },
      memo: { e: '💡', d: '«Ohu» — voqeali she’r: unda lirika va epik voqea birlashgan (lirik-epik asar).' },
    },
  ],
  'ad5-otam-2': [
    {
      title: 'Batafsil: ochiq yakun',
      emoji: '🚪',
      rule: 'Muallif voqea qanday tugashini aniq aytmasa, bu ochiq yakun deyiladi. Ochiq yakun o‘quvchini o‘ylashga, davomini o‘zi tasavvur qilishga undaydi.',
      examples: [
        'Bola otasini topa oladimi? — muallif aytmaydi.',
        'Ota ham yo‘lga chiqqan bo‘lishi mumkin — faqat taxmin.',
        'Hikoya duo bilan tugaydi — bu muallifning tilagi.',
      ],
    },
  ],
  'ad5-bulut': [
    {
      title: 'Batafsil: tabiat lirikasi',
      emoji: '🌤️',
      rule: 'Tabiat manzaralari tasvirlangan she’rlar tabiat lirikasi deyiladi. Shoir tabiat orqali o‘z tuyg‘ularini, ona yurtga mehrini ifodalaydi.',
      table: {
        head: ['She’r', 'Tabiat hodisasi', 'Shoirning tuyg‘usi'],
        rows: [
          ['«Bulut»', 'bahor buluti, yomg‘ir', 'baraka, mo‘l hosil orzusi'],
          ['«To‘rg‘ay»', 'yoz tongi, qush ovozi', 'quvonch, tabiatga mehr'],
          ['«Shudring»', 'tonggi shudring', 'go‘zallikdan hayrat'],
          ['«Baliq ovi»', 'daryo, tong', 'tabiatni asrash, mehr'],
        ],
      },
    },
  ],
  'ad5-sher-durroj': [
    {
      title: 'Batafsil: doston va hikoyat',
      emoji: '📜',
      rule: 'Doston — katta hajmli she’riy asar. «Hayrat ul-abror» — Navoiy «Xamsa»sining birinchi dostoni. Unda 20 maqolat va har biridan keyin hikoyat bor. Hikoyat maqolatdagi fikrni voqea orqali isbotlaydi.',
      steps: [
        { e: '1', t: 'Maqolat', d: 'Fikr, nasihat (masalan, rostgo‘ylik haqida).' },
        { e: '2', t: 'Hikoyat', d: 'Shu fikrni isbotlovchi voqea («Sher bilan Durroj»).' },
        { e: '3', t: 'Xulosa', d: 'Hikoyatdan chiqadigan ibrat.' },
      ],
    },
  ],
  'ad5-bobur-1': [
    {
      title: 'Batafsil: ruboiy tuzilishi',
      emoji: '🔢',
      rule: 'Ruboiy — to‘rt misradan iborat she’r. Odatda 1, 2, 4-misralar o‘zaro qofiyalanadi (a-a-b-a). Qofiyadan keyin takrorlanadigan so‘z radif deyiladi.',
      table: {
        head: ['Misra', 'Qofiyalanish'],
        rows: [['1-misra', 'a'], ['2-misra', 'a'], ['3-misra', 'b (erkin)'], ['4-misra', 'a']],
      },
    },
  ],
  'ad5-tandir-ertak': [
    {
      title: 'Batafsil: hajviy asar',
      emoji: '😄',
      rule: 'Kulgi orqali odamlardagi kamchiliklarni (dangasalik, ziqnalik, ahmoqlik) tanqid qiladigan asar hajviy asar deyiladi. Hajv — kulgi bilan tarbiya.',
      compare: {
        plain: true,
        labels: ['Yumor', 'Hajv (satira)'],
        rows: [
          { bad: 'Yengil, mehribon kulgi', good: 'Achchiq, tanqidiy kulgi' },
          { bad: 'Chol-kampirning tandir haqidagi suhbati', good: 'Matmusaning «arzon» tadbirlari' },
        ],
      },
    },
  ],
  'ad5-maugli-1': [
    {
      title: 'Batafsil: sarguzasht asar',
      emoji: '🧭',
      cards: [
        { e: '🌿', t: 'G‘ayrioddiy muhit', d: 'Hindiston changalzori, bo‘rilar to‘dasi.' },
        { e: '⚔️', t: 'Xavf va kurash', d: 'Sherxon bilan to‘qnashuv.' },
        { e: '🐾', t: 'Jonli personajlar', d: 'Hayvonlar odamdek o‘ylaydi, gapiradi.' },
        { e: '📏', t: 'Qonun va ibrat', d: 'Changalzor qonuni — tartib va adolat.' },
      ],
    },
  ],
  'ad5-kuchukcha': [
    {
      title: 'Batafsil: xalq ertagi va adabiy ertak',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Xalq ertagi', 'Adabiy ertak'],
        rows: [
          { bad: 'Muallifi — xalq', good: 'Muallifi ma’lum (J. Rodari)' },
          { bad: 'Og‘izdan og‘izga o‘tgan', good: 'Yozma yaratilgan' },
          { bad: 'An’anaviy boshlama va yakun', good: 'Erkin tuzilish, hatto uchta yakun' },
        ],
      },
    },
  ],
  'ad5-ezop': [
    {
      title: 'Batafsil: masal tuzilishi',
      emoji: '🦊',
      rule: 'Masal — kichik hajmli, ko‘pincha hayvonlar timsolida odamlar xulqi tasvirlangan ibratli asar. Masal oxirida yoki boshida xulosa (qissadan hissa) beriladi.',
      tree: {
        root: 'Masal',
        branches: [
          { e: '🐾', t: 'Timsol', d: 'Tulki — ayyor, bo‘ri — zolim, qo‘zichoq — begunoh.' },
          { e: '📖', t: 'Voqea', d: 'Qisqa, bitta asosiy voqea.' },
          { e: '💡', t: 'Qissadan hissa', d: 'Ochiq aytilgan saboq.' },
        ],
      },
    },
  ],
  'ad5-qalpoqcha-1': [
    {
      title: 'Batafsil: roman va undan parcha',
      emoji: '📕',
      rule: 'Roman — katta hajmli epik asar: ko‘p qahramon, uzoq vaqt, ko‘plab voqealar. «Sehrli qalpoqcha» — X. To‘xtaboyevning «Sariq devni minib» romanidan olingan parcha.',
      compare: {
        plain: true,
        labels: ['Hikoya', 'Roman'],
        rows: [
          { bad: 'Kichik hajm, bitta asosiy voqea', good: 'Katta hajm, ko‘p voqealar' },
          { bad: '«Boychechak»', good: '«Sariq devni minib»' },
        ],
      },
    },
  ],
};
