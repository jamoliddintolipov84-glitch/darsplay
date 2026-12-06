/* 7-sinf Ona tili — IV chorak (79–102-darslar) uchun batafsil tushuntirish slaydlari. */

export const OT7_CH4 = {
  'ot7-79': [
    {
      title: 'Batafsil: eski o‘zbek tili va hozirgi til',
      emoji: '📜',
      text: '«Boburnoma» XVI asrda eski o‘zbek (chig‘atoy) tilida yozilgan. Tabdil — eski matnni hozirgi tilga mazmunini saqlab o‘girish.',
      compare: {
        plain: true,
        labels: ['Eski shakl', 'Hozirgi shakl'],
        rows: [
          { bad: 'ul: «ul viloyat»', good: 'u: u viloyat' },
          { bad: '-g‘a, -qa: «Andijong‘a»', good: '-ga: Andijonga' },
          { bad: '-din: «Kobuldin»', good: '-dan: Kobuldan' },
          { bad: '-ur: «borur»', good: '-adi: boradi' },
          { bad: 'erdi', good: 'edi' },
        ],
      },
    },
  ],

  'ot7-80': [
    {
      title: 'Batafsil: ko‘chirma gapda tinish belgilari',
      emoji: '💬',
      rule: 'Ko‘chirma gap qo‘shtirnoq ichida yoziladi. Muallif gapi keyin kelsa, ko‘chirma gapdan so‘ng vergul (yoki ?, !) va tire qo‘yiladi. Muallif gapi oldin kelsa, undan keyin ikki nuqta qo‘yiladi va ko‘chirma bosh harf bilan boshlanadi.',
      table: {
        head: ['Qolip', 'Misol'],
        rows: [
          ['M: «K».', 'Bobur yozadi: «Andijonning mevasi mo‘l bo‘ladi».'],
          ['«K», — m.', '«Andijonning mevasi mo‘l», — deb yozadi Bobur.'],
          ['«K?» — m.', '«Qaysi shaharni ko‘rdingiz?» — so‘radi ustoz.'],
          ['«K, — m, — k».', '«Farg‘ona, — deydi Bobur, — kichik viloyatdir».'],
        ],
      },
      memo: { e: '💡', d: 'M — muallif gapi, K — ko‘chirma gap. Bosh harf bo‘lsa — gap boshi, kichik bo‘lsa — davomi.' },
    },
    {
      title: 'Ko‘chirma gapni o‘zlashtirma gapga aylantiramiz',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Ko‘chirma gap', 'O‘zlashtirma gap'],
        rows: [
          { bad: 'Bobur: «Men Andijonda tug‘ildim», — deydi.', good: 'Bobur Andijonda tug‘ilganini aytadi.' },
          { bad: '«Ertaga kelaman», — dedi do‘stim.', good: 'Do‘stim ertaga kelishini aytdi.' },
          { bad: 'Ustoz: «Kitobni o‘qinglar», — dedi.', good: 'Ustoz kitobni o‘qishimizni aytdi.' },
        ],
      },
    },
  ],

  'ot7-81': [
    {
      title: 'Batafsil: tarjimayi hol qanday yoziladi?',
      emoji: '📝',
      steps: [
        { e: '1', t: 'Ism-familiya', d: 'Men, Karimov Sardor Akmal o‘g‘li,' },
        { e: '2', t: 'Tug‘ilgan sana va joy', d: '2013-yil 5-mayda Samarqand shahrida tug‘ilganman.' },
        { e: '3', t: 'Oila', d: 'Otam — muhandis, onam — shifokor.' },
        { e: '4', t: 'Ta’lim', d: '2020-yilda 12-maktabning 1-sinfiga borganman.' },
        { e: '5', t: 'Yutuq va qiziqishlar', d: 'Shaxmat bo‘yicha tuman g‘olibiman.' },
        { e: '6', t: 'Sana va imzo', d: 'Hujjat oxirida.' },
      ],
      memo: { e: '⚠️', d: 'Tarjimayi hol rasmiy uslubda, I shaxsda, o‘tgan zamonda yoziladi. Badiiy tasvir ishlatilmaydi.' },
    },
  ],

  'ot7-82': [
    {
      title: 'Batafsil: ikki nuqta qo‘yiladigan o‘rinlar',
      emoji: '⁚',
      tree: {
        root: 'Ikki nuqta (:)',
        branches: [
          { e: '🧺', t: 'Umumlashtiruvchi so‘zdan keyin', ex: ['Festivalda uch qit’a vakillari bor: Osiyo, Yevropa, Afrika.'] },
          { e: '💬', t: 'Ko‘chirma gap oldidan', ex: ['Prezident dedi: «Xush kelibsiz!»'] },
          { e: '🔗', t: 'Qo‘shma gapda izoh, sabab', ex: ['Registon to‘ldi: festival boshlandi.'] },
          { e: '🕐', t: 'Vaqt va nisbatda', ex: ['18:00', '2:1 hisobida'] },
        ],
      },
    },
  ],

  'ot7-83': [
    {
      title: 'Batafsil: e’lon tili',
      emoji: '📢',
      compare: {
        plain: true,
        labels: ['Noaniq', 'Aniq va to‘liq'],
        rows: [
          { bad: 'Yaqinda konsert bo‘ladi.', good: '2027-yil 25-avgust, soat 19:00 da konsert bo‘ladi.' },
          { bad: 'Hammani kutamiz.', good: '7–11-sinf o‘quvchilari va ota-onalar taklif etiladi.' },
          { bad: 'Maktabda o‘tadi.', good: 'Manzil: 12-maktab faollar zali.' },
        ],
      },
      memo: { e: '💡', d: 'Yaxshi e’lon 5 savolga javob beradi: Nima? Qachon? Qayerda? Kim uchun? Qanday qatnashiladi?' },
    },
  ],

  'ot7-84': [
    {
      title: 'Batafsil: sana yozish qoidalari',
      emoji: '📅',
      rule: 'Sana «yil — oy — kun» tartibida yoziladi: 2027-yil 25-avgust. Oy nomi kichik harf bilan yoziladi. Raqam bilan yozilgan yil va kundan keyin chiziqcha qo‘yiladi. Bayram nomlarida birinchi so‘z bosh harf bilan: 1-sentyabr — Bilimlar kuni.',
      compare: {
        rows: [
          { bad: '25-Avgust 2027-yil', good: '2027-yil 25-avgust' },
          { bad: '2027 yil', good: '2027-yil' },
          { bad: '25 avgustda', good: '25-avgustda' },
          { bad: 'XXI-asrda', good: 'XXI asrda' },
          { bad: '1997-2027-yillar', good: '1997–2027-yillar', why: 'Oraliqda — uzun chiziq.' },
        ],
      },
    },
  ],

  'ot7-85': [
    {
      title: 'Batafsil: matn qismlarini bog‘lash',
      emoji: '🔗',
      text: 'Aralashgan qismlarni tartiblashda vaqt va ketma-ketlik so‘zlariga qaraymiz:',
      sents: {
        items: [
          { s: '{Avvaliga|boshlanish} maydonga mehmonlar to‘plandi.' },
          { s: '{So‘ngra|davomi} festival ochiq deb e’lon qilindi.' },
          { s: '{Shundan keyin|davomi} ijrochilar sahnaga chiqdi.' },
          { s: '{Nihoyat|yakun}, g‘oliblar taqdirlandi.' },
        ],
      },
    },
  ],

  'ot7-86': [
    {
      title: 'Ko‘p nuqta va ikki nuqta: farqlaymiz',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ko‘p nuqta (…)', 'Ikki nuqta (:)'],
        rows: [
          { bad: 'Musiqa yangradi… va hamma jim bo‘ldi.', good: 'Musiqa turlari: maqom, estrada, xalq qo‘shig‘i.' },
          { bad: 'Men… men birinchi o‘rinni oldimmi?', good: 'Hakam e’lon qildi: «Birinchi o‘rin!»' },
          { bad: 'Hissiyot, ikkilanish, tugallanmagan fikr', good: 'Sanash, izoh, ko‘chirma oldi' },
        ],
      },
    },
  ],

  'ot7-87': [
    {
      title: 'Batafsil: davlat organlari nomlari imlosi',
      emoji: '🏛️',
      rule: 'Oliy davlat organlari nomlarining har bir so‘zi bosh harf bilan yoziladi: Oliy Majlis, Qonunchilik palatasi (birinchi so‘zi), Senat, Konstitutsiyaviy sud. Rasmiy hujjat nomlarida birinchi so‘z bosh harf bilan: O‘zbekiston Respublikasi Konstitutsiyasi.',
      compare: {
        rows: [
          { bad: 'oliy majlis', good: 'Oliy Majlis' },
          { bad: 'Qonunchilik Palatasi', good: 'Qonunchilik palatasi' },
          { bad: 'senat', good: 'Senat' },
          { bad: 'o‘zbekiston respublikasi konstitutsiyasi', good: 'O‘zbekiston Respublikasi Konstitutsiyasi' },
        ],
      },
    },
  ],

  'ot7-88': [
    {
      title: 'Batafsil: nuqtali vergul qachon kerak?',
      emoji: '⁏',
      tree: {
        root: 'Nuqtali vergul (;)',
        branches: [
          { e: '🔗', t: 'Qo‘shma gap qismlari keng bo‘lsa', d: 'Ichida vergul bo‘lgan qismlar orasida.', ex: ['Qonunchilik palatasi qonun qabul qiladi; Senat esa uni ma’qullaydi.'] },
          { e: '📋', t: 'Ro‘yxat bandlari orasida', d: 'Har bir band kichik harf bilan boshlanadi, oxirgisi nuqta bilan tugaydi.', ex: ['a) qonun qabul qilish;', 'b) byudjetni tasdiqlash;', 'd) nazorat qilish.'] },
        ],
      },
    },
    {
      title: 'Vergul yoki nuqtali vergul?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Vergul', 'Nuqtali vergul'],
        rows: [
          { bad: 'Deputatlar yig‘ildi, majlis boshlandi.', good: 'Deputatlar, senatorlar va mehmonlar yig‘ildi; majlis o‘z vaqtida boshlandi.' },
          { bad: 'Qisqa, sodda qismlar', good: 'Ichida vergul bor uzun qismlar' },
        ],
      },
    },
  ],

  'ot7-89': [
    {
      title: 'Batafsil: lug‘at turlari',
      emoji: '📚',
      table: {
        head: ['Lug‘at', 'Nima beradi?', 'Misol'],
        rows: [
          ['Izohli', 'so‘z ma’nosi', '«O‘zbek tilining izohli lug‘ati»'],
          ['Imlo', 'to‘g‘ri yozilish', '«O‘zbek tilining imlo lug‘ati»'],
          ['Etimologik', 'so‘z kelib chiqishi', 'tovar — qadimgi turkiycha «mol, chorva»'],
          ['Sinonimlar', 'ma’nodosh so‘zlar', 'chiroyli — go‘zal — ko‘rkam'],
          ['Tarjima', 'boshqa tildagi muqobili', 'o‘zbekcha-inglizcha'],
          ['Ensiklopedik', 'keng ma’lumot', '«O‘zbekiston milliy ensiklopediyasi»'],
        ],
      },
    },
  ],

  'ot7-90': [
    {
      title: 'Batafsil: taklif va mulohaza bildirish',
      emoji: '💡',
      sents: {
        items: [
          { s: '{Taklif qilamanki,|taklif} tanlov sovrinlari ko‘paytirilsin.' },
          { s: '{Mening fikrimcha,|mulohaza} e’londa sana aniq ko‘rsatilmagan.' },
          { s: '{Yaxshi bo‘lardi,|maslahat} agar ro‘yxatdan o‘tish onlayn bo‘lsa.' },
          { s: '{Shuni ta’kidlash joizki,|ta’kid} e’lon juda qisqa va tushunarli.' },
        ],
      },
    },
  ],

  'ot7-91': [
    {
      title: '6-BSB oldidan eslatma',
      emoji: '🧠',
      tree: {
        root: 'Takrorlanadigan mavzular',
        branches: [
          { e: '💬', t: 'Ko‘chirma gap', d: '«K», — m. / M: «K».' },
          { e: '⁚', t: 'Ikki nuqta va ko‘p nuqta', d: 'sanash oldi / tugallanmagan fikr' },
          { e: '📅', t: 'Sana imlosi', d: '2027-yil 25-avgust' },
          { e: '⁏', t: 'Nuqtali vergul', d: 'ro‘yxat bandlari, keng qismlar' },
          { e: '🏛️', t: 'Davlat organlari nomi', d: 'Oliy Majlis, Senat' },
        ],
      },
    },
  ],

  'ot7-92': [
    {
      title: 'Ko‘chirma gap xatolari',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: '«Kel» dedi onam.', good: '«Kel», — dedi onam.' },
          { bad: 'Onam dedi «kel».', good: 'Onam dedi: «Kel».' },
          { bad: '«Qachon kelasan?», — so‘radi.', good: '«Qachon kelasan?» — so‘radi.', why: 'So‘roq belgisidan keyin vergul qo‘yilmaydi.' },
        ],
      },
    },
  ],

  'ot7-93': [
    {
      title: 'Tanlov e’loni qolipi',
      emoji: '📋',
      doc: {
        title: '«Konstitutsiyamiz bilimdoni» tanlovi',
        text: 'Hurmatli o‘quvchilar! Maktabimizda «Konstitutsiyamiz bilimdoni» tanlovi o‘tkaziladi. Tanlov shartlari: 7–11-sinf o‘quvchilari qatnashadi; jamoa 3 kishidan iborat bo‘ladi; ro‘yxatdan o‘tish 1-dekabrgacha davom etadi. Tanlov 8-dekabr kuni soat 14:00 da faollar zalida bo‘lib o‘tadi. G‘oliblar diplom va esdalik sovg‘alari bilan taqdirlanadi.',
        from: 'Namuna e’lon',
      },
    },
  ],

  'ot7-94': [
    {
      title: 'Batafsil: huquqiy atamalar',
      emoji: '⚖️',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['muallif', 'asarni o‘z ijodiy mehnati bilan yaratgan shaxs'],
          ['asar', 'adabiyot, san’at, fan sohasidagi ijod mahsuli'],
          ['plagiat', 'birovning asarini o‘ziniki qilib ko‘rsatish'],
          ['iqtibos', 'muallif va manba ko‘rsatilgan qisqa ko‘chirma'],
          ['litsenziya', 'asardan foydalanishga ruxsatnoma'],
        ],
      },
      memo: { e: '💡', d: 'Iqtibos keltirish mumkin — faqat manbani ko‘rsating: «…» (A. Qodiriy, «O‘tkan kunlar»).' },
    },
  ],

  'ot7-95': [
    {
      title: 'Batafsil: rasmiy uslub tili',
      emoji: '🧾',
      compare: {
        plain: true,
        labels: ['So‘zlashuv', 'Rasmiy uslub'],
        rows: [
          { bad: 'Birovning kitobini ko‘chirib bo‘lmaydi.', good: 'Muallifning roziligisiz asardan foydalanish taqiqlanadi.' },
          { bad: 'Kitob yozgan odam egasi bo‘ladi.', good: 'Mualliflik huquqi asar yaratilgan paytdan boshlab vujudga keladi.' },
          { bad: 'Bu narsalar ham himoya qilinadi.', good: 'Mualliflik huquqi obyektlariga quyidagilar kiradi.' },
        ],
      },
    },
  ],

  'ot7-96': [
    {
      title: 'Batafsil: undov belgisi',
      emoji: '❗',
      rule: 'Undov belgisi his-hayajon bilan aytilgan gap oxirida, undov so‘zdan keyin va undalma kuchli hayajon bilan aytilganda qo‘yiladi.',
      sents: {
        items: [
          { s: 'Ko‘chirmachilik — taraqqiyot ildiziga urilgan bolta{!|his-hayajon}' },
          { s: '{Voy!|undov so‘z} Bu ishni kim qildi?' },
          { s: '{Do‘stim!|undalma} O‘z mehnatingni qadrla!' },
          { s: 'Hech qachon ko‘chirmang{!|chaqiriq}' },
        ],
      },
    },
  ],

  'ot7-97': [
    {
      title: 'Batafsil: ko‘makchi fe’llar ma’nosi',
      emoji: '🧩',
      table: {
        head: ['Ko‘makchi fe’l', 'Ma’nosi', 'Misol'],
        rows: [
          ['-(i)b bo‘lmoq', 'tugallik', 'yozib bo‘ldi'],
          ['-(i)b chiqmoq', 'oxirigacha', 'o‘qib chiqdi'],
          ['-(i)b qo‘ymoq', 'kutilmaganda', 'aytib qo‘ydi'],
          ['-(i)b ko‘rmoq', 'sinab', 'yozib ko‘rdi'],
          ['-a olmoq', 'imkoniyat', 'yoza oldi'],
          ['-(i)b turmoq', 'davomiylik', 'kutib turdi'],
          ['-(i)b bermoq', 'birov uchun', 'tushuntirib berdi'],
          ['-(i)b yubormoq', 'tezlik, kutilmaganlik', 'kulib yubordi'],
        ],
      },
    },
    {
      title: '«Inson» va «odam»',
      emoji: '👤',
      compare: {
        plain: true,
        labels: ['odam', 'inson'],
        rows: [
          { bad: 'Ko‘chada odam ko‘p.', good: 'Inson qadri — eng oliy qadriyat.' },
          { bad: 'Bir odam keldi.', good: 'Haqiqiy inson o‘zgalar dardini his qiladi.' },
          { bad: 'Kundalik, neytral so‘z', good: 'Yuksak, ma’naviy ma’no; ko‘pincha rasmiy va badiiy uslubda' },
        ],
      },
    },
  ],

  'ot7-98': [
    {
      title: 'Yil davomidagi so‘z turkumlari xaritasi',
      emoji: '🗺️',
      tree: {
        root: '7-sinfda o‘rganilgan turkumlar',
        branches: [
          { e: '⚡', t: 'Fe’l', ex: ['munosabat shakllari', 'zamonlar', 'tuzilishi', 'ko‘makchi fe’llar'] },
          { e: '🧱', t: 'Ot', ex: ['kelishiklar', 'egalik', 'lug‘aviy shakllar'] },
          { e: '🌈', t: 'Sifat', ex: ['tuzilishi', 'yasalishi', 'darajalari'] },
          { e: '🔢', t: 'Son, olmosh, ravish', ex: ['miqdor/tartib', 'belgilash olmoshi', 'ravish turlari'] },
          { e: '🔧', t: 'Yordamchilar', ex: ['bog‘lovchi', 'ko‘makchi', 'yuklama'] },
        ],
      },
    },
  ],

  'ot7-99': [
    {
      title: 'Tinish belgilari xaritasi',
      emoji: '🔣',
      table: {
        head: ['Belgi', 'Asosiy o‘rni', 'Misol'],
        rows: [
          [',', 'uyushiq, undalma, kirish so‘z', 'Masalan, …'],
          ['—', 'ega-kesim orasi, umumlashtiruvchi so‘z', 'Bilim — kuch.'],
          [':', 'sanash oldidan, ko‘chirma oldidan', 'Uch fasl: …'],
          [';', 'keng qismlar, ro‘yxat bandlari', 'a) …; b) …'],
          ['…', 'tugallanmagan fikr', 'Agar…'],
          ['« »', 'nom, ko‘chirma', '«Boburnoma»'],
        ],
      },
    },
  ],

  'ot7-100': [
    {
      title: 'Yillik imlo takrori',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'harkim, hechnarsa', good: 'har kim, hech narsa' },
          { bad: 'qimmat baho', good: 'qimmatbaho' },
          { bad: 'yordamberdi', good: 'yordam berdi' },
          { bad: 'qishloqga', good: 'qishloqqa' },
          { bad: 'Bilasanku', good: 'Bilasan-ku' },
          { bad: '25-Avgust', good: '25-avgust' },
          { bad: 'BMT-ga', good: 'BMTga' },
        ],
      },
    },
  ],

  'ot7-101': [
    {
      title: 'Jamoaviy tahrir: namunaviy matn',
      emoji: '🖊️',
      compare: {
        plain: true,
        labels: ['Tahrirgacha', 'Tahrirdan keyin'],
        rows: [
          { bad: 'Yozda men kitob o‘qiyman. Yozda men sport bilan shug‘ullanaman. Yozda men buvimnikiga boraman.', good: 'Yozda kitob o‘qiyman, sport bilan shug‘ullanaman va buvimnikiga boraman.' },
          { bad: 'Kitob o‘qish zo‘r narsa, ketvoradi vaqt.', good: 'Kitob o‘qish foydali mashg‘ulot, vaqt sezilmay o‘tadi.' },
        ],
      },
    },
  ],

  'ot7-102': [
    {
      title: '7-sinfda o‘rganganlarimiz',
      emoji: '🎓',
      cards: [
        { e: '⚡', t: 'Fe’l', d: 'Munosabat shakllari, zamonlar, tuzilishi, ko‘makchi fe’llar.' },
        { e: '🧱', t: 'Ot', d: 'Kelishik, egalik, -lar ning ma’nolari.' },
        { e: '🌈', t: 'Sifat, son, ravish', d: 'Tuzilishi, yasalishi, ma’no turlari.' },
        { e: '🔣', t: 'Tinish belgilari', d: 'Vergul, tire, ikki nuqta, nuqtali vergul, ko‘p nuqta.' },
        { e: '📝', t: 'Matn turlari', d: 'Tasviriy, muammo-yechim, e’lon, tarjimayi hol, esse.' },
        { e: '🗣️', t: 'Nutq', d: 'Urg‘u, omma oldida nutq, fakt va fikr.' },
      ],
    },
  ],
};
