/* 7-sinf Ona tili — 66–70-darslar (darslik: «Ona tili 7», RTM, 2022, 142–150-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan; audiomatn o‘rniga ustoz o‘qiydigan matn. Uyga vazifa yo‘q. */

export const OT7_D14 = {
  /* ───────────── 66-dars. Mustahkamlash ───────────── */
  'ot7-66': [
    {
      title: 'Mustahkamlash',
      emoji: '🧱',
      tree: {
        root: '«Yozuvchi bo‘lish osonmi?»',
        branches: [
          { e: '🎨', t: 'Badiiy uslub', ex: ['obrazlilik', 'o‘xshatish', 'ko‘chma ma’no'] },
          { e: '👯', t: 'Shakldoshlar', ex: ['yoz', 'uy', 'och', 'ot'] },
          { e: '🔗', t: 'Ma’nodoshlar', ex: ['kuch — quvvat — mador'] },
          { e: '🏗️', t: 'Hikoya qurilishi', ex: ['kirish', 'muammo', 'rivoj', 'kulminatsiya', 'yechim'] },
        ],
      },
    },
    {
      title: '«El» va «qo‘l»',
      emoji: '🤲',
      text: 'Eshqobil Shukur kuzatishlari bayoni: «el» so‘zi xalq, davlat, tinchlik ma’nolarini bildiradi. Etimologik lug‘atda u «qo‘l» ma’nosidagi «il» so‘zidan kelib chiqqan deyiladi. «Ilik» — qo‘l shakli dostonda ham uchraydi:',
      poem: { lines: ['Sabr aylasang, murodingga yetarsan,', 'Nasib bo‘lsa, yor ilkidan tutarsan.'], author: '«Tohir va Zuhra» dostoni (xalq og‘zaki ijodi)' },
      memo: { e: '✊', d: 'Barmoqlar birlashsa — musht, odamlar birlashsa — el.' },
    },
    {
      title: '«Kabob»ning o‘zbekchasi',
      emoji: '🍢',
      text: 'Orif Tolib maqolasi bayoni:',
      compare: {
        plain: true,
        labels: ['So‘z', 'Kelib chiqishi'],
        rows: [
          { bad: 'kabob', good: 'forschadan kirgan; ildizi akkadcha «kuydirmoq» ma’nosidagi so‘z' },
          { bad: 'shashlik', good: 'turkiycha: «sish» (six) — sixga terib pishirilgan taom' },
          { bad: 'shashmaqom', good: 'forscha «shash» — olti: olti maqom' },
          { bad: 'suqmoq', good: 'o‘sha «sish — six» o‘zagidan' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'So‘zlar tarixi haqida olimlar fikri har xil bo‘lishi mumkin — bu muallifning izohi.' },
    },
    {
      title: 'Ibora yoki erkin birikma?',
      emoji: '🧩',
      rule: 'Ibora hosil bo‘lishi uchun ko‘chma ma’no ifodalanishi zarur. Barcha so‘zlar o‘z ma’nosida kelsa — bu ibora emas, oddiy birikma.',
      compare: {
        plain: true,
        labels: ['Ibora (ko‘chma)', 'Erkin birikma'],
        rows: [
          { bad: 'onani boshga ko‘tarmoq — e’zozlamoq', good: 'yukni boshga ko‘tarmoq' },
          { bad: 'xonani boshga ko‘tarmoq — to‘polon qilmoq', good: 'savatni boshga ko‘tarmoq' },
          { bad: 'qo‘li uzun — qudratli', good: 'yengi uzun' },
        ],
      },
    },
  ],

  /* ───────────── 67-dars. 5-BSB. Loyiha ishi — hikoya yozish ───────────── */
  'ot7-67': [
    {
      title: '5-BSB. Hikoya yozish',
      emoji: '📘',
      text: 'Loyiha ishi: o‘z hikoyangizni rejaga asoslanib yozasiz.',
      facts: [
        { n: '25', l: 'ball' },
        { n: '5', l: 'qism: hikoya qurilishi' },
        { n: '1', l: 'sahifa atrofida' },
      ],
    },
    {
      title: 'Mavzu tanlang',
      emoji: '🎲',
      cards: [
        { e: '🐕', t: 'Yo‘qolgan kuchukcha', d: 'Topilgunga qadar bo‘lgan voqealar.' },
        { e: '🎤', t: 'Birinchi chiqish', d: 'Sahnadagi hayajon va g‘alaba.' },
        { e: '🚗', t: 'Kelajak mashinasi', d: 'Bobomning elektromobilga ishonmagani.' },
        { e: '🏛️', t: 'Muzeydagi sir', d: 'Eksponat yonidagi kutilmagan topilma.' },
      ],
    },
    {
      title: 'Reja qolipi',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Kirish', d: 'Kim? Qayerda? Qachon? — 2–3 gap.' },
        { e: '2', t: 'Muammo', d: 'Nima sodir bo‘ldi?' },
        { e: '3', t: 'Rivoj', d: 'Qahramon nima qildi? Kimlar yordam berdi?' },
        { e: '4', t: 'Kulminatsiya', d: 'Eng hayajonli lahza.' },
        { e: '5', t: 'Yechim', d: 'Yakun va xulosa.' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📊',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Hikoya qurilishi (5 qism)', '6'],
          ['G‘oya va qiziqarlilik', '4'],
          ['Badiiy tasvir (o‘xshatish, ibora)', '4'],
          ['Imlo', '5'],
          ['Tinish belgilari (undalma, ko‘chirma gap)', '4'],
          ['Taqdimot', '2'],
          ['Jami', '25'],
        ],
      },
    },
  ],

  /* ───────────── 68-dars. «Ochiq osmon ostidagi muzey». Audiomatn ───────────── */
  'ot7-68': [
    {
      title: 'Ochiq osmon ostidagi muzey',
      emoji: '🏛️',
      text: 'Bu mavzuda Xiva va madaniy yodgorliklar, muzeylar, nomshunoslik, omonim iboralar va tavsifiy matnni o‘rganamiz.',
      cards: [
        { e: '👑', t: 'Temuriylar tarixi davlat muzeyi', d: 'Toshkent' },
        { e: '🦖', t: 'O‘zbekiston davlat tabiat muzeyi', d: 'Toshkent' },
        { e: '🏺', t: 'Termiz davlat arxeologiya muzeyi', d: 'Termiz' },
        { e: '🧵', t: 'O‘zbekiston amaliy san’at muzeyi', d: 'Toshkent' },
        { e: '📜', t: 'Alisher Navoiy nomidagi davlat adabiyot muzeyi', d: 'Toshkent' },
        { e: '📚', t: 'O‘zbekiston tarixi davlat muzeyi', d: 'Toshkent' },
      ],
    },
    {
      title: 'Muzey belgilari',
      emoji: '🚫',
      compare: {
        plain: true,
        labels: ['Belgi', 'Ko‘rsatma'],
        rows: [
          { bad: '📷 ustidan chiziq', good: 'Suratga olmang!' },
          { bad: '✋ ustidan chiziq', good: 'Eksponatlarga tegmang!' },
          { bad: '🍔 ustidan chiziq', good: 'Ovqat bilan kirish taqiqlanadi!' },
          { bad: '🔇', good: 'Sokinlikni saqlang!' },
        ],
      },
    },
    {
      title: 'Audiomatn: «Dron nega dron deyilgan?»',
      emoji: '🎧',
      text: 'Darslikdagi audiomatn RTM saytida yo‘q. Ustoz o‘qiydigan matn (o‘zimiz tuzgan):',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: 'XX asrning 30-yillarida Angliyada uchuvchisiz, radio orqali boshqariladigan nishon-samolyot yaratilib, unga «Qirolicha ari» deb nom berilgan. Keyinroq amerikaliklar shunga o‘xshash apparatlarni «drone» deb atay boshlashdi. Ingliz tilida bu so‘z erkak arini bildiradi. Erkak ari g‘uvillab, bir maromda ovoz chiqaradi — uchuvchisiz apparatlarning ovozi ham xuddi shunday. Bundan tashqari, erkak ari uyada o‘zi ish qilmaydi, boshqalarning buyrug‘iga bo‘ysunadi; dron ham o‘zicha emas, uzoqdan boshqariladi. Shunday qilib, nom tovush va vazifadagi o‘xshashlikka qarab tanlangan.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Nom qanday tanlanadi?',
      emoji: '🏷️',
      tree: {
        root: 'Nomlash asosi',
        branches: [
          { e: '🔊', t: 'Tovush', ex: ['dron', 'kakku', 'shildirma'] },
          { e: '👁️', t: 'Ko‘rinish', ex: ['Qizilqum', 'Oqtepa', 'Ko‘ksaroy'] },
          { e: '🛠️', t: 'Vazifa', ex: ['changyutgich', 'muzlatkich', 'yukxona'] },
          { e: '👤', t: 'Shaxs nomi', ex: ['Navoiy viloyati', 'Alisher Navoiy nomidagi muzey'] },
        ],
      },
      memo: { e: '💬', d: 'Muhokama: nega narsalarga nom beramiz? Nomsiz dunyo qanday bo‘lardi?' },
    },
  ],

  /* ───────────── 69-dars. «Inson hayoti davomida ko‘rishi kerak bo‘lgan shahar» ───────────── */
  'ot7-69': [
    {
      title: 'Muzey shahar — Xiva',
      emoji: '🕌',
      art: 'madrasa',
      text: 'Odilbek Odamboyev maqolasi bayoni («Xalq so‘zi», 2018): Xiva «Ochiq osmon ostidagi muzey shahar» deb e’tirof etilgan va YUNESKOning Butunjahon madaniy merosi ro‘yxatiga kiritilgan. Sayohat Ichan qal’adan boshlanadi: bozorlar, hunarmandchilik maktablari, tor ko‘chalar.',
    },
    {
      title: 'Xorazm yodgorliklari',
      emoji: '📊',
      table: {
        head: ['Turi', 'Soni'],
        rows: [
          ['Me’morchilik', '132'],
          ['Haykaltaroshlik', '66'],
          ['Muqaddas qadamjolar', '32'],
          ['Arxeologiya', '18'],
          ['Diqqatga sazovor joylar', '6'],
          ['Jami', '254'],
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Raqamlar 2018-yilgi maqoladan olingan, bugun o‘zgargan bo‘lishi mumkin.' },
    },
    {
      title: 'Raqamlarda Xiva',
      emoji: '🔢',
      facts: [
        { n: '39 ming', l: 'eksponat' },
        { n: '254', l: 'yodgorlik' },
        { n: '35', l: 'shahar ro‘yxati' },
      ],
      memo: { e: '🌍', d: '«The Telegraph» nashrining «Hayotda ko‘rish kerak bo‘lgan 35 shahar» ro‘yxatida Parij, Sankt-Peterburg qatorida Xiva ham bor.' },
    },
    {
      title: 'Muzey lug‘ati',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['Fond', 'muzeyda saqlanadigan barcha buyumlar majmui'],
          ['Eksponat', 'ko‘rgazmaga qo‘yilgan buyum'],
          ['Restavratsiya', 'asl holiga keltirib ta’mirlash'],
          ['Rekonstruksiya', 'qayta qurish, yangilash'],
          ['Galereya', 'rasm va san’at asarlari ko‘rgazmasi'],
          ['Amfiteatr', 'o‘rindiqlari pog‘ona-pog‘ona ko‘tarilgan ochiq tomoshagoh'],
        ],
      },
    },
    {
      title: 'Bo‘sh o‘rinni to‘ldiring',
      emoji: '✏️',
      sents: {
        items: [
          { s: 'Olim sovg‘a qilgan buyumlar evaziga muzey {fondi|so‘z} yanada boyidi.' },
          { s: 'Tuproq ostidan topilgan buyumlarni {arxeologiya|so‘z} muzeyiga topshirdik.' },
          { s: 'Ikki yuz yillik buyumlar {restavratsiya|so‘z} qilinishi zarur edi.' },
          { s: 'Majmuaning {rekonstruksiya|so‘z} qilinishi quvonarli voqea bo‘ldi.' },
        ],
      },
    },
  ],

  /* ───────────── 70-dars. -lar qo‘shimchasining xususiyatlari ───────────── */
  'ot7-70': [
    {
      title: '-lar faqat ko‘plik emas!',
      emoji: '🔀',
      rule: '-lar qo‘shimchasining birlamchi vazifasi — ko‘plik: olma → olmalar. Ammo u hurmat, ma’no kuchaytirish, kesatish, birgalik, taxmin va umumlashtirish ma’nolarini ham ifodalaydi.',
      tree: {
        root: '-lar vazifalari',
        branches: [
          { e: '🙏', t: 'Hurmat', d: 'akamlar, dadamlar' },
          { e: '💥', t: 'Kuchaytirish', d: 'boshlarim og‘rib ketdi' },
          { e: '😏', t: 'Kesatish', d: 'o‘zlari kelibdilar-da' },
          { e: '👥', t: 'Birgalik', d: 'Sobirlar bilan (Sobir va sheriklari)' },
          { e: '🕔', t: 'Taxmin', d: 'soat beshlarda' },
          { e: '🧺', t: 'Umumlashtirish', d: 'Shirinlarning fojiasi; suvlar sotilmoqda' },
        ],
      },
    },
    {
      title: 'Qiyoslang',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Oddiy', '-lar bilan'],
        rows: [
          { bad: 'akalaring (bir nechta aka)', good: 'akanglar — hurmat' },
          { bad: 'zavqim', good: 'zavqlarim — kuchaytirish' },
          { bad: 'un', good: 'unlar — turli xil un' },
          { bad: 'yozning oxirida', good: 'yozning oxirlarida — taxmin' },
          { bad: 'Xivani', good: 'Xivalarni — Xiva kabi shaharlarni' },
        ],
      },
    },
    {
      title: 'Qaysi ma’no?',
      emoji: '🔍',
      sents: {
        items: [
          { s: '{Dadamlar|hurmat} bilan muzeyga borganimiz esimda.' },
          { s: 'Ichan qal’a {martlarda|taxmin} yanada go‘zal bo‘ladi.' },
          { s: '{Karimalar|birgalik} ham men bilan boradi.' },
          { s: 'Mahalla raisi bu safar {o‘zlari|hurmat} bosh bo‘lib borarmishlar.' },
          { s: 'Do‘konda {do‘ppilar|turli xil} sotilarkan.' },
        ],
      },
    },
    {
      title: 'So‘rovnoma natijasi qanday yoziladi?',
      emoji: '📋',
      steps: [
        { e: '1', t: 'Kirish', d: 'Maqsad, kimlar orasida, qanday savol berildi — bitta xatboshi.' },
        { e: '2', t: 'Asosiy qism', d: 'Har bir savol natijasi — alohida xatboshida.' },
        { e: '3', t: 'Xulosa', d: 'Sizning xulosangiz va holatni yaxshilash bo‘yicha taklif.' },
      ],
      memo: { e: '🗣️', d: 'Bog‘lovchi iboralar: «Birinchi navbatda...», «Keyin...», «Oxirida...»' },
    },
    {
      title: 'Shakldosh iboralar',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['I ma’no', 'II ma’no'],
        rows: [
          { bad: 'joni chiqdi — jon berdi', good: 'joni chiqdi — qattiq achchiqlandi' },
          { bad: 'boshiga ko‘tardi — e’zozladi', good: 'boshiga ko‘tardi — to‘polon qildi' },
          { bad: 'yelkasiga tushdi — mas’uliyat zimmasiga tushdi', good: 'yelkasiga tushdi (soch) — erkin birikma' },
        ],
      },
    },
  ],
};
