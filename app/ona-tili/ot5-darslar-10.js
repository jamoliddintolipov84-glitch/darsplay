/* 5-sinf Ona tili — 91–100-darslar (darslik: «Ona tili 5», 2-qism, 61–87-betlar).
   Zamonaviy matnlar (Y. Odilov «An’anaviy bolalar o‘yinlari», «Zakovat» matni) bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. */

export const OT5_D10 = {
  /* ───────────── 91-dars. O‘yin nomlari imlosi ───────────── */
  'ot5-91': [
    {
      title: 'Bolalar o‘yinlari',
      emoji: '🪁',
      text: 'Yangi bob: «Bolalar o‘yinlari». Rasmlarda qaysi o‘yinlar tasvirlangan? Qaysilarini ham o‘g‘il, ham qiz bolalar o‘ynaydi? Siz qanday o‘yinlarni o‘ynagansiz?',
    },
    {
      title: 'O‘yin nomlari qanday yoziladi?',
      emoji: '📌',
      rule: 'Xalq o‘yinlari nomi qo‘shtirnoqsiz, kichik harf bilan yoziladi. O‘yin o‘ynash chog‘ida aytiladigan so‘z va jumlalar bilan nomlangan bo‘lsa, qo‘shtirnoq ichida, birinchi so‘zi bosh harf bilan yoziladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 62-bet)',
      compare: {
        plain: true,
        labels: ['Oddiy nom — kichik harf', 'Jumla-nom — qo‘shtirnoqda'],
        rows: [
          { bad: 'Qizlar bekinmachoq o‘ynayapti.', good: 'Menga «Kim oladi-ya shuginani-ya?» o‘yini yoqadi.' },
          { bad: 'Bolalar chillak o‘ynashga tayyorlanmoqda.', good: '«Oq terakmi, ko‘k terak?» o‘yinini o‘ynadik.' },
        ],
      },
    },
    {
      title: 'To‘g‘ri shaklini tanlaymiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: '«Bekinmachoq»', good: 'bekinmachoq' },
          { bad: 'jon-kuyar', good: 'jonkuyar' },
          { bad: 'to‘p tosh', good: 'to‘ptosh' },
          { bad: 'quloq-cho‘zma', good: 'quloqcho‘zma' },
          { bad: 'Kim oladi-ya shuginani-ya?', good: '«Kim oladi-ya shuginani-ya?»' },
          { bad: '«Oq terak-mi, ko‘k terak?»', good: '«Oq terakmi, ko‘k terak?»' },
        ],
      },
    },
    {
      title: 'O‘yin nimani tarbiyalaydi?',
      emoji: '💪',
      table: {
        head: ['O‘yin', 'Nimani rivojlantiradi?'],
        rows: [
          ['bekinmachoq', 'tezkorlik, zukkolik'],
          ['arqon tortish', 'kuch, baquvvatlik'],
          ['lanka', 'epchillik, chaqqonlik'],
          ['shashka, shaxmat', 'tafakkur'],
        ],
      },
      memo: { e: '💭', t: 'O‘ylab ko‘ring', d: 'Baliqchi Zafar aka to‘rni tortib olishda qaysi o‘yin tajribasi yordam beradi? Raqs avtomatida-chi?' },
    },
    {
      title: 'Kattalardan so‘raymiz',
      emoji: '👴',
      text: 'Ota-onangiz, bobo-buvingiz bilan bolalikdagi o‘yinlari haqida suhbatlashing va qisqa matn yozing.',
      list: ['o‘yin nomi', 'kimlar o‘ynaydi', 'qanday o‘ynaladi', 'salomatlikka foydasi'],
    },
  ],

  /* ───────────── 92-dars. «An’anaviy bolalar o‘yinlari» ───────────── */
  'ot5-92': [
    {
      title: '«An’anaviy bolalar o‘yinlari» (Y. Odilov)',
      emoji: '⚽',
      text: 'Muallif bugun ko‘chada o‘ynayotgan bolalar kamayib, telefonga berilib ketganlar ko‘payganidan tashvishlanadi va aka-opalarimiz o‘ynagan milliy o‘yinlarni tanishtiradi.',
    },
    {
      title: 'O‘yinlar tavsifi',
      emoji: '📋',
      table: {
        head: ['O‘yin', 'Qanday o‘ynaladi?'],
        rows: [
          ['lanka (qarabtep)', 'teridan yasalgan anjomni oyoq bilan yerga tushirmay tepish'],
          ['jonkuyar', 'qizlar o‘rtadagi dugonasiga to‘p otadi; to‘p tegsa «jon»lar kuyadi'],
          ['to‘ptosh', 'toshchani otib-ilib, boshqasini marraga surish'],
          ['quloqcho‘zma', 'bakovul otgan sovrinni ilib, marragacha qochish'],
          ['xolakam', 'qizlarning mehmon-mehmon o‘yini'],
          ['innana', 'g‘o‘la ustidagi taxtada navbat bilan ko‘tarilib-tushish'],
          ['paqpaq', 'piyola shaklidagi loyni yerga urib paqillatish'],
          ['chillak', 'chillaksop bilan chillakbolani urib marraga yetkazish'],
        ],
      },
    },
    {
      title: 'Bir o‘yin — turli nomlar',
      emoji: '🗺️',
      table: {
        head: ['O‘yin', 'Boshqa nomi va joyi'],
        rows: [
          ['lanka', 'qarabtep'],
          ['xolakam', 'xolakam-xolakam (Qo‘qon)'],
          ['bekinmachoq', 'yashintopaloq — kechqurun o‘ynaladi (Farg‘ona vodiysi)'],
          ['paqpaq', 'loyporsildoq (Qo‘qon)'],
          ['eshakmindi', 'eshak-eshak (Toshkent)'],
        ],
      },
    },
    {
      title: 'Ma’nodosh so‘zlar',
      emoji: '🔁',
      table: {
        head: ['Matndagi so‘z', 'Ma’nodoshi'],
        rows: [
          ['muk tushib', 'boshini ko‘tarmay'],
          ['andarmon bo‘lib', 'berilib'],
          ['befarq', 'loqayd'],
          ['ilib olmoq', 'ushlab olmoq'],
          ['otmoq', 'uloqtirmoq'],
          ['sovrin', 'mukofot'],
          ['gal', 'navbat'],
          ['to‘plamoq', 'yig‘moq'],
        ],
      },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Savol yoki fikr', 'Javob'],
        rows: [
          { bad: 'Lanka, to‘ptosh, innana uchun umumiy jihat?', good: 'Nomi anjom yoki moslamadan olingan' },
          { bad: 'Qaysi o‘yinlarni qiz ham, o‘g‘il ham o‘ynaydi?', good: 'innana, bekinmachoq' },
          { bad: 'Qaysi o‘yinni toq sondagi bola o‘ynaydi?', good: 'eshakmindi (5 bola; Jizzaxda 11)' },
          { bad: 'Qaysi o‘yinda tez yugurish kerak?', good: 'quloqcho‘zma' },
          { bad: '«Jonkuyar»dagi kuyar — «bekor bo‘lar».', good: 'To‘g‘ri' },
          { bad: 'Bekinmachoqni bolalar kunduzi o‘ynaydi.', good: 'To‘g‘ri (yashintopaloq — kechqurun)' },
        ],
      },
    },
  ],

  /* ───────────── 93-dars. Sheva so‘zlari ───────────── */
  'ot5-93': [
    {
      title: 'Sheva so‘zlari',
      emoji: '🗺️',
      rule: 'Sheva so‘zlari ma’lum bir hududga xos bo‘lgan so‘zlardir.',
      ruleLabel: 'Qoida (darslik, 2-qism, 68-bet)',
      table: {
        head: ['Adabiy tilda', 'Shevada'],
        rows: [
          ['narvon', 'shoti (Farg‘ona vodiysi), zangi (Xorazm)'],
          ['chelak', 'satil (Buxoro), paqir (Farg‘ona vodiysi)'],
          ['baliq', 'boliq (Xorazm), balu (Toshkent)'],
          ['beryapti', 'bervotti (Toshkent), beropti (Buxoro), berutti (Namangan)'],
        ],
      },
    },
    {
      title: 'To‘rt sheva',
      emoji: '📊',
      table: {
        head: ['Adabiy', 'Xorazm', 'Toshkent', 'Namangan', 'Buxoro'],
        rows: [
          ['ona', 'opa', 'opa, oyi', 'aba', 'nana'],
          ['ota', 'aka', 'ada', 'deda', 'dada'],
          ['chumoli', 'qarinja', 'chumoli', 'chimaliq', 'mo‘rcha'],
          ['olcha', 'chiya', 'olcha', 'olvali', 'gilos'],
          ['kelyapti', 'galyatir', 'kevotti', 'kelutti', 'kelopti'],
        ],
      },
      memo: { e: '💭', t: 'Xulosa qiling', d: 'Shu so‘zlarga ko‘ra qaysi sheva adabiy tilga yaqinroq?' },
    },
    {
      title: 'Ikki xil sheva so‘zi',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Adabiy so‘zning o‘zgargan shakli', 'Butunlay boshqa so‘z'],
        rows: [
          { bad: 'chimaliq (chumoli)', good: 'qarinja, mo‘rcha (chumoli)' },
          { bad: 'kevotti, kelopti (kelyapti)', good: 'chiya, olvali (olcha)' },
          { bad: 'boliq, balu (baliq)', good: 'nana, aba (ona)' },
        ],
      },
    },
    {
      title: 'Adabiy tilga moslaymiz',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Shevada', 'Adabiy tilda'],
        rows: [
          { bad: 'Ovqatingdi jemaysamma?', good: 'Ovqatingni yemaysanmi?' },
          { bad: 'Jo‘ropni ol-da, yerni shipir.', good: 'Supurgini ol-da, yerni supur.' },
          { bad: 'Tur, soat jettilar bo‘p qoldi.', good: 'Tur, soat yettilar bo‘lib qoldi.' },
          { bad: 'Bir bor galing Xorazma.', good: 'Bir bor keling Xorazmga.' },
        ],
      },
    },
    {
      title: 'Qayerda adabiy tilda gapiramiz?',
      emoji: '🎙️',
      cards: [
        { e: '🏫', t: 'Darsda', d: 'hamma tushunishi uchun' },
        { e: '🤝', t: 'Rasmiy uchrashuvda', d: 'hurmat va aniqlik uchun' },
        { e: '📺', t: 'Televideniye va radioda', d: 'butun mamlakat tinglaydi' },
      ],
      memo: { e: '💡', t: 'Eslatma', d: 'Sheva — xalq boyligi. Uni uyda, yaqinlar bilan bemalol ishlatish mumkin, lekin rasmiy nutqda adabiy til me’yori kerak.' },
    },
  ],

  /* ───────────── 94-dars. «Tangalik bolalar» ───────────── */
  'ot5-94': [
    {
      title: '«Kim oladi-ya shuginani-ya?»',
      emoji: '🎩',
      text: '«Tangalik bolalar» filmidan videolavhada shu o‘yin ko‘rsatiladi. Asosiy maqsad — yerdagi bosh kiyimini (do‘ppini) qo‘l ishlatmay olish. O‘yin qo‘shiq, raqs va qarsak jo‘rligida o‘tadi.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Videolavha bu yerda berilmagan. Darslikdagi savollar va matndan foydalanamiz.' },
    },
    {
      title: 'Videolavha bo‘yicha savollar',
      emoji: '❓',
      list: [
        'O‘yin nega «Kim oladi-ya shuginani-ya?» deb nomlanadi? «Shugina» nima degani?',
        'Qo‘shiq, raqs va qarsak o‘yin uchun nega kerak?',
        'O‘smir yigit nega «shugina»ni ololmadi?',
        'Keksa kishining kasbi, fasl va yigitning mashg‘uloti haqidagi fikrlarni asoslang.',
      ],
    },
    {
      title: 'Xatolarni tuzatamiz',
      emoji: '✏️',
      compare: {
        labels: ['Matndagi xato', 'To‘g‘ri'],
        rows: [
          { bad: 'doyira bo‘lib', good: 'doira bo‘lib' },
          { bad: 'shugunani-ya', good: 'shuginani-ya' },
          { bad: 'dep, kelip', good: 'deb, kelib' },
          { bad: 'teppasiga', good: 'tepasiga' },
          { bad: 'tishlap, talap', good: 'tishlab, talab' },
          { bad: 'atroftagilar, holatta', good: 'atrofdagilar, holatda' },
          { bad: 'xududlarda', good: 'hududlarda' },
          { bad: 'g‘olip', good: 'g‘olib' },
        ],
      },
    },
    {
      title: 'Qo‘shiqdagi so‘zlar',
      emoji: '🎶',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['botir', 'qo‘rqmas'],
          ['shotir', 'yugurdak, xizmatkor'],
          ['gajir', 'o‘jar, qaysar'],
          ['epchil', 'chaqqon'],
        ],
      },
      memo: { e: '💭', t: 'O‘ylab ko‘ring', d: '«Men olaman-o shuginani-ya» deyayotgan ishtirokchi maqtanyaptimi yoki o‘ziga dalda beryaptimi?' },
    },
    {
      title: 'Shevadan adabiy tilga: latifa',
      emoji: '😄',
      text: 'Darslikdagi Afandi latifasi Toshkent shevasida berilgan: «ertalap», «o‘tip», «kulip» kabi so‘zlarda b o‘rniga p aytilgan. Latifani adabiy tilga moslab yozing.',
      compare: {
        plain: true,
        labels: ['Shevada', 'Adabiy tilda'],
        rows: [
          { bad: 'ertalap, o‘tip, kulip', good: 'ertalab, o‘tib, kulib' },
          { bad: 'ketvotkan, hovlizda', good: 'ketayotgan, hovlingizda' },
          { bad: 'chuship ketti', good: 'tushib ketdi' },
        ],
      },
      memo: { e: '🎲', t: 'Shart o‘ylab toping', d: 'Do‘ppini ololmagan ishtirokchi uchun quvnoq shart: tez aytish yoki bir harfdan boshlanuvchi 10 ta ism.' },
    },
  ],

  /* ───────────── 95-dars. Lagori. Sana imlosi ───────────── */
  'ot5-95': [
    {
      title: 'Lagori o‘yini',
      emoji: '🪨',
      text: 'Lagori — boshqa millat bolalarining milliy o‘yinlaridan biri: taxlangan yassi toshlar koptokcha bilan yiqitiladi, so‘ng ular qayta taxlanadi. Videolavha asosida qoidalarni, qaysi millatga xosligini va o‘yin talab qiladigan sifatlarni aniqlang.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Videolavha bu yerda berilmagan. O‘yin tavsifi umumiy ma’lumotga asoslangan.' },
    },
    {
      title: 'Sana qanday yoziladi?',
      emoji: '📅',
      rule: 'Sanani qisqacha ifodalashda yil, oy, kunni bildiruvchi sonlardan so‘ng nuqta qo‘yiladi. Bir xonali sonlar oldiga 0 qo‘shiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 72-bet)',
      examples: ['2024.12.03. — 2024-yil 3-dekabr', '2012.09.11. — 2012-yil 11-sentyabr'],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda «2012.09.11. (2012-yilning 9-noyabri)» deb berilgan. Yil.oy.kun tartibida bu 11-sentyabr bo‘ladi. Ustoz bilan aniqlashtiring.' },
    },
    {
      title: 'Ikki nuqta va tire',
      emoji: '⏰',
      table: {
        head: ['Nima?', 'Belgi', 'Misol'],
        rows: [
          ['soat', 'ikki nuqta', 'o‘yin 20:15 da boshlandi'],
          ['o‘yin hisobi', 'ikki nuqta', '3:1 hisobida g‘alaba'],
          ['oraliq (…dan …gacha)', 'tire', '5–9-sinflar, 1441–1501-yillar'],
        ],
      },
    },
    {
      title: 'D yoki T?',
      emoji: '✏️',
      table: {
        head: ['Gap', 'Javob'],
        rows: [
          ['Velosipe… mingan bola toshlarni tepib yiqitdi.', 'velosiped'],
          ['Sari kiygan ayol o‘tib ket…i.', 'ketdi'],
          ['Bolalar jamoa… joyida qoidalarga zi… harakatlanardi.', 'jamoat, zid'],
          ['Bunday hola… takrorlanmasligi uchun chora-ta…birlar ko‘rish kerak.', 'holat, tadbir'],
        ],
      },
    },
    {
      title: 'O‘yin o‘ynash odobi',
      emoji: '🚸',
      list: ['Yo‘l va transport yaqinida o‘ynamang.', 'Yo‘lovchilarga xalal bermang.', 'O‘rtog‘ingizga koptokni qo‘liga bering, yerga tashlamang.', 'Uzoqqa ketgan koptokni olishda ehtiyot bo‘ling.'],
      memo: { e: '✍️', t: 'Topshiriq', d: 'Jamoat joyida o‘ynash qoidalari ro‘yxatini tuzing va «O‘yin o‘ynash odobi» deb nomlang.' },
    },
  ],

  /* ───────────── 96-dars. Gapning bosh bo‘laklari ───────────── */
  'ot5-96': [
    {
      title: 'Asosiy ma’lumot qayerda?',
      emoji: '🎯',
      text: 'Tohirjon kecha ukasi bilan teatrga bordi. Bu gapda «Tohirjonning borgani» — asosiy ma’lumot; qachon, qayerga, kim bilan borgani — ikkinchi darajali ma’lumot.',
    },
    {
      title: 'Ega va kesim',
      emoji: '📌',
      rule: 'Kesim va ega gapning bosh bo‘laklari sanaladi, chunki asosiy ma’lumot ular orqali beriladi. Kesim ko‘pincha gap oxirida keladi. Kesimga kim?, nima?, qayer? so‘roqlarini berib, ega topiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 75-bet)',
      sents: {
        items: [
          { s: '{Yaxshilik|ega} bir kuni albatta {qaytadi|kesim}.' },
          { s: '{Tohirjon|ega} kecha ukasi bilan teatrga {bordi|kesim}.' },
          { s: 'Ertaga {jo‘naymiz|kesim}.' },
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: 'Ba’zan gapda ega qatnashmaydi: «Ertaga jo‘naymiz.»' },
    },
    {
      title: 'Egani qanday topamiz?',
      emoji: '🔍',
      steps: [
        { e: '1', t: 'Kesimni toping', d: 'ko‘pincha gap oxirida: qaytadi' },
        { e: '2', t: 'So‘roq bering', d: 'Kim? Nima? qaytadi' },
        { e: '3', t: 'Javob — ega', d: 'Yaxshilik qaytadi' },
      ],
    },
    {
      title: 'Asosiy ma’lumotni ajratamiz',
      emoji: '✂️',
      table: {
        head: ['Gap', 'Ega + kesim'],
        rows: [
          ['Har qanday o‘yin ma’lum qoidalar asosida o‘ynaladi.', 'o‘yin o‘ynaladi'],
          ['Lagorida ikkita muhim qoida bor.', 'qoida bor'],
          ['Ishtirokchilar xavfsizlik qoidalariga amal qilmayapti.', 'ishtirokchilar amal qilmayapti'],
          ['Lagorini kamida ikki ishtirokchi o‘ynaydi.', 'ishtirokchi o‘ynaydi'],
        ],
      },
    },
    {
      title: '«Gapimni to‘ldir»',
      emoji: '🤝',
      text: 'Siz faqat ega va kesimni yozasiz, partadoshingiz ikkinchi darajali bo‘laklarni qo‘shib gapni to‘ldiradi.',
      examples: ['akam keldi → Akam universitetdan keldi.', 'akam keldi → Kecha akam keldi.', 'akam keldi → Akam do‘stlari bilan keldi.'],
    },
  ],

  /* ───────────── 97-dars. Qo‘sh va qator undoshlar ───────────── */
  'ot5-97': [
    {
      title: 'Intellektual o‘yinlar',
      emoji: '🧩',
      text: 'Krossvord, rebus, shaxmat, shashka, sudoku — aqliy o‘yinlar. Ular harakatli o‘yinlardan (bekinmachoq, lanka, kurash) nimasi bilan farq qiladi?',
    },
    {
      title: 'Rebus qanday yechiladi?',
      emoji: '🔎',
      morph: {
        items: [
          { parts: [{ t: 'ix', l: 'mix − m', c: 'blue' }, { t: 'ti', l: 'tish − sh', c: 'amber' }, { t: 'ro', l: 'robot − bot', c: 'rose' }], d: 'ixtiro' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Rasm chetidagi vergul belgisi nechta harf olib tashlanishini ko‘rsatadi.' },
    },
    {
      title: 'Qo‘sh va qator undoshlar',
      emoji: '📌',
      rule: 'Qo‘sh undosh — yonma-yon kelgan bir xil undoshlar: tayyor, achchiq, jiddiy. So‘z boshida yoki oxirida kelgan qo‘sh undoshdan biri o‘qilmaydi: ssenariy, metall, kilogramm. Qator undoshlar — bir bo‘g‘inda yonma-yon kelgan har xil undoshlar: go‘sht, bad-jahl, qarz-ga, trak-tor.',
      ruleLabel: 'Qoida (darslik, 2-qism, 77-bet)',
      compare: {
        plain: true,
        labels: ['Qo‘sh undosh', 'Qator undosh'],
        rows: [
          { bad: 'tayyor, achchiq', good: 'go‘sht, do‘st' },
          { bad: 'jiddiy, katta', good: 'badjahl, qarzga' },
          { bad: 'ssenariy, metall', good: 'traktor, Toshkent' },
        ],
      },
    },
    {
      title: 'Xatoni tuzatamiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'senariy', good: 'ssenariy' },
          { bad: 'gram', good: 'gramm' },
          { bad: 'bajjahl', good: 'badjahl' },
          { bad: 'go‘sh', good: 'go‘sht' },
          { bad: 'metal', good: 'metall' },
          { bad: 'achiq', good: 'achchiq' },
        ],
      },
    },
    {
      title: 'Rebus tuzamiz',
      emoji: '🎨',
      text: 'Birida qo‘sh undosh, ikkinchisida qator undosh qatnashgan so‘zlarga rebus tuzing va sinfdoshingizga yechtiring.',
      examples: ['qo‘sh undosh: achchiq, tayyor, katta, metall', 'qator undosh: do‘st, go‘sht, Toshkent, traktor'],
    },
  ],

  /* ───────────── 98-dars. «Zakovat». Son ───────────── */
  'ot5-98': [
    {
      title: '«Zakovat» intellektual o‘yini',
      emoji: '🦉',
      text: '«Zakovat» — yumaloq stol atrofidagi olti bilimdon va savol mualliflari o‘rtasidagi bahsga asoslangan o‘yin. Teleo‘yin birinchi bor 2001-yilda namoyish etilgan; asoschisi va boshlovchisi — Abdurasul Abdullayev.',
      facts: [
        { n: '6', l: 'bilimdon stol atrofida' },
        { n: '1', l: 'daqiqa muhokama' },
        { n: '6', l: 'ochkogacha davom etadi' },
        { n: '2001', l: 'birinchi teleo‘yin' },
      ],
    },
    {
      title: 'Ligalar qanday farq qiladi?',
      emoji: '🏛️',
      list: [
        'Jamoalar savol mualliflari bilan emas, boshqa jamoalar bilan bahslashadi.',
        'Savollar 11 tadan ko‘p — masalan, 24 yoki 36 ta.',
        'Javoblar og‘zaki emas, yozma beriladi.',
        '2022-yildan barcha maktablarda «Zakovat» klubi tashkil qilindi.',
      ],
      memo: { e: '💡', t: 'O‘ylab ko‘ring', d: 'Teleo‘yin kamida 6, uzog‘i bilan 11 raund davom etadi. Nega?' },
    },
    {
      title: 'Son so‘z turkumi',
      emoji: '🔢',
      rule: 'Son so‘z turkumi deganda beshta, o‘ntacha, yuzlab kabi miqdorni, birinchi, yigirmanchi kabi tartibni bildiradigan so‘zlar tushuniladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 80-bet)',
      tree: {
        root: 'Son',
        branches: [
          { e: '🔢', t: 'Miqdor son', d: 'nechta? qancha?', ex: ['uchta uzuk', 'beshtacha bola', 'uchalasi', 'o‘ntadan', 'uchdan bir'] },
          { e: '🥇', t: 'Tartib son', d: 'nechanchi?', ex: ['birinchi', 'oltinchi', 'yigirmanchi'] },
        ],
      },
    },
    {
      title: 'Miqdor sonlarning ma’nolari',
      emoji: '📊',
      table: {
        head: ['Ma’no', 'Misol'],
        rows: [
          ['aniq miqdor', 'uchta uzuk, o‘n dona quti'],
          ['chama (noaniq)', 'beshtacha bola, o‘nlab she’r, o‘n ikki litrcha sut'],
          ['jam', 'uchalasi, beshovi, oltovlon'],
          ['taqsim', 'o‘ntadan olma'],
          ['kasr', 'uchdan bir, yarim, chorak'],
        ],
      },
    },
    {
      title: 'Raqam bilan yozilgan sonlar',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Qoida', 'Misol'],
        rows: [
          { bad: 'Son raqam bilan yozilsa, -ta qo‘shimchasi sondan ajratib yoziladi', good: '24 ta, 36 ta, 40 ta jamoa' },
          { bad: '-ta dan keyin kelgan -ga, -dan qo‘shimchalari qo‘shib yoziladi', good: '11 tadan, 6 taga' },
        ],
      },
      memo: { e: '👩‍🏫', t: 'Ustoz bilan', d: 'Matndagi «11 tadan», «24 ta», «40 ta jamoa» yozuvlarini kuzatib, qoidani o‘zingiz tushuntirib bering.' },
    },
  ],

  /* ───────────── 99-dars. Infografika. Foiz ───────────── */
  'ot5-99': [
    {
      title: 'Gadjetlar',
      emoji: '📱',
      text: 'Gadjet — ishimizni oson, qulay qiluvchi smartfon, planshet, aqlli soat kabi ixcham texnik vositalar. Gadjetlardan kuniga necha soat va qanday maqsadda foydalanasiz?',
    },
    {
      title: 'Infografika nima?',
      emoji: '📊',
      text: 'Darslikdagi infografikada 10–14 yoshli o‘g‘il va qiz bolalar internetdan nima maqsadda foydalanishi foizlarda ko‘rsatilgan: o‘yin, suhbat, kulgili videolar, yangiliklar, kino va musiqa, darsga tayyorlanish.',
      list: ['Nega ayrim raqamlar yashil, ayrimlari qizil berilgan?', '% belgisi nimani anglatadi?', 'Bu ma’lumot qaysi so‘rovnoma asosida tuzilgan bo‘lishi mumkin?'],
    },
    {
      title: 'Foiz qanday yoziladi?',
      emoji: '📌',
      rule: 'Foizni ifodalashda % belgisi yoki foiz so‘zi ishlatiladi. % belgisi o‘zidan oldingi songa qo‘shib yoziladi, keyingi qo‘shimchadan esa ajratiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 83-bet)',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: '25 %', good: '25%' },
          { bad: '25%iga', good: '25% iga' },
          { bad: '25%dan', good: '25% dan' },
        ],
      },
    },
    {
      title: 'Kompyuter o‘yinlari: foyda va zarar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Foydali tomoni', 'Zararli oqibati'],
        rows: [
          { bad: 'mantiq va tasavvurni rivojlantiradi', good: 'o‘yinga qaramlik' },
          { bad: 'dasturlashni o‘rgatishda qo‘llanadi', good: 'odamovilik, asabiylik' },
          { bad: 'ba’zan hayotiy ko‘nikma beradi', good: 'ko‘rishning pasayishi, bosh va bel og‘rig‘i' },
        ],
      },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['istiqomat qilmoq', 'yashamoq'],
          ['kezmoq', 'aylanib yurmoq'],
          ['atayin', 'bilib turib, qandaydir maqsadda'],
          ['o‘yinga qaramlik', 'o‘yin o‘ynamasa, tura olmaslik'],
          ['odamovilik', 'odamlardan o‘zini olib qochish'],
          ['asabiylik', 'tez jahli chiqish'],
        ],
      },
    },
  ],

  /* ───────────── 100-dars. O‘lchov so‘zlar ───────────── */
  'ot5-100': [
    {
      title: 'O‘lchov so‘zlari',
      emoji: '⚖️',
      rule: 'O‘lchov so‘zlari vazn, hajm, uzunlik kabi miqdorlarni o‘lchashga xizmat qiladigan birliklardir: uch gramm tuz, to‘rt litr sut, 3 metr masofa, 4 soat muhlat. Ular hisob so‘zlari ham deyiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 86-bet)',
    },
    {
      title: 'Aniq va taxminiy o‘lchov',
      emoji: '📏',
      compare: {
        plain: true,
        labels: ['Aniq o‘lchov birligi', 'O‘lchov vazifasidagi so‘z'],
        rows: [
          { bad: 'gramm, kilogramm', good: 'qoshiq, chelak' },
          { bad: 'litr, metr', good: 'quti, qop' },
          { bad: 'soat, daqiqa', good: 'qadam, og‘iz, uy' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Uch qoshiq tuz, o‘n qadam masofa, bir uy odam — bunday so‘zlar doim bir xil miqdorni anglatmaydi.' },
    },
    {
      title: 'Xalqona o‘lchovlar',
      emoji: '✋',
      table: {
        head: ['So‘z', 'Nimani o‘lchaydi?'],
        rows: [
          ['qarich', 'uzunlik — barmoqlar yoyilgandagi oraliq'],
          ['quloch', 'uzunlik — ikki qo‘l yozilgandagi oraliq'],
          ['siqim', 'kaftga sig‘adigan miqdor'],
          ['changal', 'panjaga sig‘adigan miqdor'],
          ['qultum', 'bir yutum suyuqlik'],
          ['nafar', 'kishi soni'],
        ],
      },
    },
    {
      title: 'Bo‘sh o‘rinni to‘ldiramiz',
      emoji: '✏️',
      table: {
        head: ['Gap', 'Mos so‘z'],
        rows: [
          ['Yurtim, bir … yeringni-da, bir … tuprog‘ingni-da o‘zgaga bermam.', 'qarich, siqim'],
          ['Qaqroq cho‘lda bir … suvga ham zor edik.', 'qultum'],
          ['Besh lagan osh ikki … odamga kamlik qilsa keragov.', 'uy'],
          ['Devor qalin ekan: naq ikki … keladi.', 'quloch'],
        ],
      },
    },
    {
      title: 'Raqam va son imlosi',
      emoji: '🔢',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'komiksning 4-qisimi', good: 'komiksning 4-qismi' },
          { bad: 'II ta maymun', good: '2 ta maymun' },
          { bad: 'XII-asr', good: 'XII asr' },
          { bad: '5 «A»-sinf', good: '5-«A» sinf' },
          { bad: 'III-V asrlar', good: 'III–V asrlar' },
          { bad: '5-8-sinflar', good: '5–8-sinflar' },
        ],
      },
      memo: { e: '✍️', t: 'Topshiriq', d: 'Shaxmat haqida oltita ma’lumot topib, daqiqa, gramm, santimetr kabi o‘lchov so‘zlari ishtirokida matn tuzing.' },
    },
  ],
};
