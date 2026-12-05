/* 7-sinf Ona tili — 76–80-darslar (darslik: «Ona tili 7», RTM, 2022, 160–168-betlar).
   «Boburnoma» (XVI asr) parchalari asl holida; zamonaviy mualliflar matnlari bayon qilingan. Uyga vazifa yo‘q. */

export const OT7_D16 = {
  /* ───────────── 76-dars. Mustahkamlash ───────────── */
  'ot7-76': [
    {
      title: 'Temiryo‘lda xavfsizlik eslatmasi',
      emoji: '🚉',
      text: '«Har» so‘zi bilan qoidalar: har kim, har bir, har qanday, hamma...',
      cards: [
        { e: '🚫', t: 'Relsda o‘ynamang', d: 'Har kim temiryo‘l va kesishmalarda yurmasligi, o‘ynamasligi shart.' },
        { e: '🌉', t: 'Ko‘prikdan o‘ting', d: 'Poyezd tagiga kirmang — piyodalar ko‘prigidan foydalaning.' },
        { e: '🛑', t: 'To‘liq to‘xtasin', d: 'Poyezd batamom to‘xtamaguncha chiqmang va tushmang.' },
        { e: '🪟', t: 'Boshni chiqarmang', d: 'Har qanday holatda vagon oynasidan boshni chiqarish xavfli.' },
        { e: '🎒', t: 'Egasiz sumka', d: 'Darhol mashinist yoki ichki ishlar xodimiga xabar bering.' },
        { e: '🤫', t: 'Odob', d: 'Hamma joyini egallaydi, shovqin solmaydi, tozalikni saqlaydi.' },
      ],
    },
    {
      title: '«Yonilg‘i» va «yoqilg‘i»',
      emoji: '⛽',
      text: 'Orif Tolib fikri bayoni: bu so‘zlar ma’nodosh, lekin ma’no qirrasi farq qiladi.',
      compare: {
        plain: true,
        labels: ['Yonilg‘i', 'Yoqilg‘i'],
        rows: [
          { bad: 'yonadigan suyuq modda', good: 'issiqlik olish uchun yoqiladigan ashyo' },
          { bad: 'benzin, kerosin, solyarka', good: 'o‘tin, ko‘mir, gaz' },
          { bad: 'yonilg‘i quyish shoxobchasi ✅', good: 'yoqilg‘i quyish shoxobchasi — tahrir talab' },
        ],
      },
      memo: { e: '🍞', d: 'Non ham, sho‘rva ham qorinni to‘yg‘azadi, lekin nonni ichib bo‘lmaydi — so‘zlar ham shunday farqlanadi.' },
    },
    {
      title: 'Voha va vodiy',
      emoji: '🏞️',
      art: 'sahro',
      compare: {
        plain: true,
        labels: ['Voha', 'Vodiy'],
        rows: [
          { bad: 'cho‘l va chalacho‘lda obod qilingan joy', good: 'daryo bo‘yi yoki tog‘lar orasidagi tekislik' },
          { bad: 'Zarafshon vohasi', good: 'Farg‘ona vodiysi' },
          { bad: 'Xorazm vohasi', good: 'Surxon-Sherobod vodiysi' },
          { bad: 'Buxoro vohasi', good: 'Hisor vodiysi' },
        ],
      },
      memo: { e: '💡', d: 'Ikkala so‘z ham arab tilidan kirgan. Bir vodiy ichida bir nechta voha bo‘lishi mumkin.' },
    },
    {
      title: 'Takrorlaymiz',
      emoji: '🧱',
      tree: {
        root: '«Temiryo‘llar» bo‘limi',
        branches: [
          { e: '➖', t: 'Tire', ex: ['Toshkent – Samarqand', '«Navbahor» – «Nasaf»'] },
          { e: '‼️', t: 'Qo‘shaloq belgilar', ex: ['?!', '!!!', '?..', '», –'] },
          { e: '🛤️', t: 'Atamalar', ex: ['shlagbaum', 'kesishma', 'platforma'] },
          { e: '✍️', t: 'O‘zlashmalar', ex: ['rels', 'svetofor', 'avtobus', 'trotuar'] },
        ],
      },
    },
  ],

  /* ───────────── 77-dars. 3-CHSB. Test sinovi ───────────── */
  'ot7-77': [
    {
      title: '3-CHSB. Test sinovi',
      emoji: '📝',
      text: 'III chorak bo‘yicha summativ baholash. Tayyorgarlik uchun mavzularni takrorlaymiz.',
      facts: [
        { n: '40', l: 'ball' },
        { n: '49–76', l: 'darslar' },
        { n: '5', l: 'bo‘lim' },
      ],
    },
    {
      title: 'Chorakda nimalarni o‘rgandik?',
      emoji: '🗂️',
      tree: {
        root: 'III chorak',
        branches: [
          { e: '🔭', t: 'Fizika, Elektromobil', ex: ['tire', 'kelishiklar', 'grafik'] },
          { e: '🎤', t: 'Tutilmay gapiraman', ex: ['gap urg‘usi', 'egalik', 'dalil va fikr'] },
          { e: '✒️', t: 'Yozuvchi bo‘lish osonmi?', ex: ['badiiy uslub', 'omonim', 'hikoya qurilishi'] },
          { e: '🏛️', t: 'Muzey', ex: ['-lar vazifalari', 'so‘rovnoma'] },
          { e: '🚆', t: 'Temiryo‘llar', ex: ['qo‘shaloq belgilar', 'atamalar'] },
        ],
      },
    },
    {
      title: 'Namuna savollar',
      emoji: '❓',
      table: {
        head: ['Savol', 'Javob'],
        rows: [
          ['«Sinf jurnali»da qaratqich qanday?', 'belgisiz'],
          ['«Yutuq» + -i = ?', 'yutug‘i'],
          ['«Soat beshlarda» — -lar ma’nosi?', 'taxmin'],
          ['Hikoyaning eng ta’sirli qismi?', 'kulminatsiya'],
          ['His-hayajonli so‘roq oxirida?', '?!'],
          ['«Poezd» yoki «poyezd»?', 'poyezd'],
        ],
      },
    },
    {
      title: 'Test yechish sirlari',
      emoji: '🎯',
      steps: [
        { e: '1', t: 'Savolni oxirigacha o‘qing', d: '«Noto‘g‘ri», «ortiqcha» so‘zlariga e’tibor.' },
        { e: '2', t: 'Barcha variantni ko‘ring', d: 'Birinchi to‘g‘ridek tuyulgan javobda to‘xtamang.' },
        { e: '3', t: 'Chiqarib tashlang', d: 'Aniq xato variantlarni o‘chiring.' },
        { e: '4', t: 'Vaqtni taqsimlang', d: 'Qiyin savolga keyin qayting.' },
        { e: '5', t: 'Tekshiring', d: 'Javoblar varaqasini oxirida qayta ko‘ring.' },
      ],
      memo: { e: '📌', t: 'Taxminiy', d: 'Test tuzilishi va ballar — ustoz o‘zgartirishi mumkin.' },
    },
  ],

  /* ───────────── 78-dars. CHSB tahlili ───────────── */
  'ot7-78': [
    {
      title: 'CHSB tahlili',
      emoji: '🔬',
      text: 'Xatolar ustida ishlaymiz: xato — o‘rganishning eng yaxshi o‘qituvchisi.',
      steps: [
        { e: '1', t: 'Natijani ko‘ring', d: 'Qaysi bo‘limda ko‘p xato bo‘ldi?' },
        { e: '2', t: 'Sababini toping', d: 'Qoidani bilmadimmi yoki shoshildimmi?' },
        { e: '3', t: 'Qoidani takrorlang', d: 'Har bir xato uchun qoidani qayta yozing.' },
        { e: '4', t: 'Yangi misol', d: 'O‘z misolingizni tuzib, to‘g‘ri yozing.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '⚠️',
      compare: {
        rows: [
          { bad: 'qishloqga', good: 'qishloqqa', why: 'q bilan tugasa -qa' },
          { bad: 'o‘rtoqim', good: 'o‘rtog‘im', why: 'q → g‘' },
          { bad: 'shaharim', good: 'shahrim', why: 'unli tushadi' },
          { bad: 'BMT-ga', good: 'BMTga', why: 'qisqartmaga qo‘shib yoziladi' },
          { bad: 'Toshkent-Samarqand', good: 'Toshkent – Samarqand', why: 'tire bo‘sh joy bilan' },
        ],
      },
    },
    {
      title: '-lar qanday ma’noda?',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Buvimlar {kelibdilar|hurmat}.' },
          { s: 'Kechki {oltilarda|taxmin} uchrashamiz.' },
          { s: '{Nodiralar|birgalik} bilan kutubxonaga bordik.' },
          { s: 'Yugurib {oyoqlarim|kuchaytirish} zirqirab ketdi.' },
        ],
      },
    },
    {
      title: 'Tinish belgisini qo‘ying',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Belgisiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Nahotki bu sening ishing', good: 'Nahotki bu sening ishing?!' },
          { bad: 'Endi nima qilamiz', good: 'Endi nima qilamiz?..' },
          { bad: '«Kelaman» dedi Anvar', good: '«Kelaman», – dedi Anvar.' },
        ],
      },
    },
  ],

  /* ───────────── 79-dars. «Boburnoma» matni tabdili ───────────── */
  'ot7-79': [
    {
      title: '«Boburnoma» — memuar asar',
      emoji: '📜',
      art: 'alloma',
      text: 'Bu mavzuda memuar asar, Bobur siymosi, joy nomlari, ko‘chirma gaplar imlosi, eskirgan so‘zlar, tabdil, shevaga oid so‘zlar va tarjimayi holni o‘rganamiz.',
      rule: 'Tabdil («o‘zgartirish», «almashtirish») — tushunish qiyin bo‘lgan tilda (masalan, eski turkiyda) yozilgan matnni zamonaviy tilga moslashtirish.',
    },
    {
      title: 'Asl matn va tabdil',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['«Boburnoma» (asl)', 'Tabdil'],
        rows: [
          { bad: '(Andijon) Farg‘ona viloyatining poytaxtidur. Oshlig‘i vofir, mevasi farovon.', good: 'Farg‘ona viloyatining poytaxtidir. G‘allasi mo‘l, mevasi ko‘p.' },
          { bad: 'Qovun mahalida poliz boshida qovun sotmoq rasm emas.', good: 'Qovun pishig‘ida poliz boshida qovun sotish urf emas.' },
          { bad: 'Andijonning noshpotisidan yaxshiroq noshpoti bo‘lmas.', good: 'Andijonning nokidan yaxshiroq nok bo‘lmas.' },
        ],
      },
    },
    {
      title: 'Qo‘shimchalar qanday o‘zgargan?',
      emoji: '🔍',
      morph: {
        items: [
          { parts: [{ t: 'poytaxti' }, { t: 'dur', c: 'rose', l: 'eski' }], d: '→ poytaxtidir' },
          { parts: [{ t: 'Temurbek' }, { t: 'din', c: 'rose', l: 'eski' }], d: '→ Temurbekdan' },
          { parts: [{ t: 'qil' }, { t: 'g‘on', c: 'rose', l: 'eski' }], d: '→ qilgan' },
          { parts: [{ t: 'til' }, { t: ' bila', c: 'rose', l: 'eski' }], d: '→ tilda (til bilan)' },
        ],
      },
    },
    {
      title: 'Alisher Navoiy haqida',
      emoji: '🖋️',
      compare: {
        plain: true,
        labels: ['Asl', 'Tabdil'],
        rows: [
          { bad: 'Alisherbek naziri yo‘q kishi erdi.', good: 'Alisherbek o‘xshashi yo‘q kishi edi.' },
          { bad: 'Turkiy til bila to she’r aytibturlar, hech kim oncha ko‘p va xo‘b aytqon emas.', good: 'Turkiy tilda she’r yozganlar orasida hech kim u qadar ko‘p va yaxshi yozgan emas.' },
        ],
      },
    },
    {
      title: 'Umarshayx Mirzo ta’rifi',
      emoji: '👤',
      poem: {
        lines: ['…past bo‘yluq, tegirma soqolliq, qo‘ba yuzluk, tanbal kishi edi.', 'To‘nni bisyor tor kiyar edi…'],
        author: 'Zahiriddin Muhammad Bobur, «Boburnoma»',
      },
      table: {
        head: ['Eski so‘z', 'Ma’nosi'],
        rows: [
          ['bo‘yluq', 'bo‘yli'],
          ['tegirma', 'yumaloq'],
          ['qo‘ba', 'sarg‘ish'],
          ['tanbal', 'semiz'],
          ['bisyor', 'rosa, juda'],
          ['bog‘', 'belbog‘'],
        ],
      },
    },
  ],

  /* ───────────── 80-dars. «Boburning shoh asari». Memuar. Ko‘chirma gaplar ───────────── */
  'ot7-80': [
    {
      title: 'Boburning shoh asari',
      emoji: '👑',
      text: 'Vahob Rahmonov maqolasi bayoni: «Boburnoma» go‘yo ko‘p qismli film — unda 50 yilga yaqin davrdagi Movarounnahr, Xuroson va Hindiston voqealari kitobxon ko‘z o‘ngida jonlanadi.',
      cards: [
        { e: '🎓', t: 'Ko‘p qirrali', d: 'Podshoh, shoir, adabiyotshunos, tilshunos, tabiat bilimdoni — asar 20 dan ortiq sohaga qiziqishini ko‘rsatadi.' },
        { e: '🧭', t: 'Butun umr', d: 'O‘smir, shahzoda, lashkarboshi, podshoh, ota — Boburning hayot yo‘li.' },
        { e: '✅', t: 'Rostgo‘ylik', d: 'Bobur faqat bo‘lgan voqealarni rost yozishga ahd qilgan.' },
        { e: '❄️', t: 'Mardlik', d: 'Qorli dovonda o‘zi oldinga tushib, lashkarga yo‘l ochgan.' },
      ],
    },
    {
      title: 'Memuar nima?',
      emoji: '📔',
      rule: 'Memuar (fransuzcha — xotiralar, esdaliklar) — muallif o‘zi ishtirok etgan yoki guvohi bo‘lgan voqealar haqidagi xotiralari bayon qilingan asar. Ko‘pincha tarixiy manba sifatida qaraladi.',
      compare: {
        plain: true,
        labels: ['Memuar', 'Oddiy hikoya'],
        rows: [
          { bad: 'Voqealar haqiqatda bo‘lgan', good: 'Voqealar to‘qima bo‘lishi mumkin' },
          { bad: 'Muallif — ishtirokchi yoki guvoh', good: 'Muallif voqeani o‘ylab topadi' },
          { bad: 'Tarixiy manba', good: 'Badiiy asar' },
        ],
      },
    },
    {
      title: 'Ko‘chirma gapning uch shakli',
      emoji: '💬',
      text: 'Pave de Kurteyl (asarni fransuz tiliga tarjima qilgan) Bobur haqida yozgan:',
      sents: {
        items: [
          { s: 'Pave de Kurteyl yozgan{:|ikki nuqta} {«Bobur – har qanday sinovga bardosh bera oluvchi shaxs».|ko‘chirma gap}' },
          { s: '{«Bobur – har qanday sinovga bardosh bera oluvchi shaxs»,|ko‘chirma gap} {–|tire} deb yozgan Pave de Kurteyl.' },
          { s: '{«Bobur,|ko‘chirma gap boshi} {– deb yozgan Pave de Kurteyl, –|muallif gapi} {har qanday sinovga bardosh bera oluvchi shaxs».|ko‘chirma gap davomi}' },
        ],
      },
    },
    {
      title: 'Boburning sifatlari — dalillar bilan',
      emoji: '🛡️',
      compare: {
        plain: true,
        labels: ['Sifat', 'Matndagi dalil'],
        rows: [
          { bad: 'Mard', good: 'Qor bo‘ronida o‘zi qorda o‘ra qazib tong ottirgan.' },
          { bad: 'Sermahsul ijodkor', good: 'Bir asarida yigirmadan ortiq sohani qamragan.' },
          { bad: 'Matonatli', good: 'Har qanday sinovga bardosh bergan, qo‘shinni mohir boshqargan.' },
          { bad: 'Rostgo‘y', good: 'Faqat bo‘lgan voqealarni rost yozishga ahd qilgan.' },
        ],
      },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '🧠',
      steps: [
        { e: '1', t: 'Nega «ko‘p qismli film»?', d: '50 yillik voqealar tizimli aks etgan va kitobxon ko‘z o‘ngida jonlanadi.' },
        { e: '2', t: 'Butun umr yo‘li qayerda?', d: 'Matnning 3-qismida — o‘smirlikdan otalikkacha.' },
        { e: '3', t: 'Nega Bobur so‘zi keltirilgan?', d: 'Muallif o‘z fikrini Boburning o‘z so‘zi bilan dalillamoqchi.' },
      ],
      memo: { e: '📌', t: 'Taxminiy', d: 'Javoblar muhokama uchun — ustoz darslikdagi kalit bilan solishtirsin.' },
    },
  ],
};
