/* 7-sinf Ona tili — 91–95-darslar (darslik: «Ona tili 7», RTM, 2022, 188–194-betlar).
   Qonun moddalari qisqartirilgan; audiomatn o‘rniga ustoz o‘qiydigan matn. Uyga vazifa yo‘q. */

export const OT7_D19 = {
  /* ───────────── 91-dars. 6-BSB «Mana endi ayting-chi?!» ───────────── */
  'ot7-91': [
    {
      title: '6-BSB. «Mana endi ayting-chi?!»',
      emoji: '🏁',
      text: '«Boburnoma», «Sharq taronalari» va «Oliy Majlis» bo‘limlari bo‘yicha savol va topshiriqlar.',
      facts: [
        { n: '50', l: 'ball' },
        { n: '3', l: 'bo‘lim' },
        { n: '4', l: 'topshiriq turi' },
      ],
    },
    {
      title: 'Bo‘limlarda nimalarni o‘rgandik?',
      emoji: '🗂️',
      tree: {
        root: 'Takrorlaymiz',
        branches: [
          { e: '📜', t: '«Boburnoma»', ex: ['tabdil', 'memuar', 'ko‘chirma gap', 'tarjimayi hol'] },
          { e: '🎶', t: '«Sharq taronalari»', ex: ['ikki nuqta', 'ko‘p nuqta', 'tavsifiy matn', 'sanalar imlosi'] },
          { e: '🏛️', t: 'Oliy Majlis', ex: ['nuqtali vergul', 'rasmiy uslub', 'atamalar', 'e’lon'] },
        ],
      },
    },
    {
      title: 'Namuna savollar',
      emoji: '❓',
      table: {
        head: ['Savol', 'Javob'],
        rows: [
          ['«Poytaxtidur» ning tabdili?', 'poytaxtidir'],
          ['Memuar nima?', 'muallif guvoh bo‘lgan voqealar xotirasi'],
          ['Tasnifdan oldin qaysi belgi?', 'ikki nuqta'],
          ['Rasmiy hujjat bandlari oxirida?', 'nuqtali vergul'],
          ['«26 avgust» to‘g‘rimi?', 'yo‘q — 26-avgust'],
          ['Qonunchilik palatasida nechta deputat?', '150'],
        ],
      },
    },
    {
      title: 'Topshiriq turlari va ballar',
      emoji: '📊',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['Test savollari (10 ta)', '20'],
          ['Tinish belgilarini qo‘yish', '10'],
          ['Eski matn tabdili (2–3 gap)', '10'],
          ['E’lon yoki tavsifiy matn yozish', '10'],
          ['Jami', '50'],
        ],
      },
    },
  ],

  /* ───────────── 92-dars. BSB tahlili ───────────── */
  'ot7-92': [
    {
      title: 'BSB tahlili',
      emoji: '🔬',
      steps: [
        { e: '1', t: 'Natijalar', d: 'Qaysi topshiriqda eng ko‘p ball yo‘qotildi?' },
        { e: '2', t: 'Xato turlari', d: 'Imlo, tinish belgisi yoki mazmun?' },
        { e: '3', t: 'Qoida', d: 'Har bir xato uchun qoidani qayta ayting.' },
        { e: '4', t: 'Qayta bajarish', d: 'Xato topshiriqni to‘g‘ri yozing.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '⚠️',
      compare: {
        rows: [
          { bad: '1997 yil', good: '1997-yil', why: 'yildan oldin chiziqcha' },
          { bad: '21-asr', good: 'XXI asr', why: 'asr rim raqamida' },
          { bad: 'Pave de Kurteyl yozgan «Bobur — mard»', good: 'Pave de Kurteyl yozgan: «Bobur — mard».', why: 'ikki nuqta' },
          { bad: '1) ...,  2) ...,  3) ....', good: '1) ...;  2) ...;  3) ....', why: 'bandlarda nuqtali vergul' },
        ],
      },
    },
    {
      title: 'Ko‘chirma gapni to‘g‘rilang',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: '«Kelaman» dedi Emma.', good: '«Kelaman», – dedi Emma.' },
          { bad: 'Ustoz dedi «Ertaga test».', good: 'Ustoz dedi: «Ertaga test».' },
          { bad: '«Bobur, deb yozgan muallif, mard edi».', good: '«Bobur, – deb yozgan muallif, – mard edi».' },
        ],
      },
    },
  ],

  /* ───────────── 93-dars. «Konstitutsiyamiz bilimdoni» e’loni ───────────── */
  'ot7-93': [
    {
      title: '«Konstitutsiyamiz bilimdoni»',
      emoji: '🏆',
      art: 'afisha',
      text: 'Bugun maktab tanlovi uchun to‘liq e’lon yozamiz: avval jadvalni to‘ldiramiz, keyin matn tuzamiz.',
    },
    {
      title: 'E’lon jadvali',
      emoji: '📋',
      table: {
        head: ['Band', 'Namuna'],
        rows: [
          ['Tanlov nomi', '«Konstitutsiyamiz bilimdoni»'],
          ['Vaqt va joy', '8-dekabr, soat 14:00, faollar zali'],
          ['Maqsad', 'Konstitutsiyani bilishni rag‘batlantirish'],
          ['Shartlar', '7–9-sinf o‘quvchilari; 3 kishilik jamoa; ariza 5-dekabrgacha'],
          ['Tashkilotchi', 'maktab huquq to‘garagi'],
        ],
      },
    },
    {
      title: 'Shartlarni nuqtali vergul bilan yozamiz',
      emoji: '✏️',
      sents: {
        title: 'Tanlov shartlari:',
        items: [
          { s: '1) 7–9-sinf o‘quvchilari qatnashadi{;|nuqtali vergul}' },
          { s: '2) har bir jamoa 3 kishidan iborat{;|nuqtali vergul}' },
          { s: '3) savollar Konstitutsiya matni asosida tuziladi{;|nuqtali vergul}' },
          { s: '4) arizalar 5-dekabrgacha qabul qilinadi{.|oxirgi band — nuqta}' },
        ],
      },
    },
    {
      title: 'Namuna e’lon',
      emoji: '📣',
      doc: {
        title: 'DIQQAT! O‘Z BILIMINGIZNI SINAB KO‘RING!',
        text: 'Maktabimiz huquq to‘garagi 8-dekabr kuni soat 14:00 da faollar zalida «Konstitutsiyamiz bilimdoni» tanlovini o‘tkazadi. Maqsad — bosh qomusimizni chuqur bilgan o‘quvchilarni aniqlash. Tanlov shartlari: 7–9-sinf o‘quvchilari qatnashadi; har bir jamoa 3 kishidan iborat; arizalar 5-dekabrgacha huquq o‘qituvchisiga topshiriladi. G‘oliblar esdalik sovg‘alari bilan taqdirlanadi!',
        from: 'Sinf uchun namuna (sanalar o‘ylab topilgan)',
      },
    },
    {
      title: 'Bir-birimizni baholaymiz',
      emoji: '✅',
      cards: [
        { e: '📅', t: 'Vaqt va joy bormi?', d: 'Sana, soat, xona.' },
        { e: '🎯', t: 'Maqsad aniqmi?', d: 'Tanlov nega o‘tkaziladi?' },
        { e: '📜', t: 'Shartlar to‘g‘ri yozilganmi?', d: 'Nuqtali vergul, oxirida nuqta.' },
        { e: '🎨', t: 'E’tiborni tortadimi?', d: 'Sarlavha, chorlov so‘zlari, dizayn.' },
      ],
    },
  ],

  /* ───────────── 94-dars. Mualliflik huquqi ───────────── */
  'ot7-94': [
    {
      title: 'Mualliflik huquqi',
      emoji: '©️',
      text: 'Bu mavzuda mualliflik huquqlari, ko‘chirmachilik zarari, huquqiy atamalar va gap tuzishni o‘rganamiz.',
      cards: [
        { e: '✍️', t: 'Yozuvchi', d: 'hikoya, she’r, kitob' },
        { e: '🎨', t: 'Rassom', d: 'rasm, haykal, dizayn' },
        { e: '🎵', t: 'Bastakor', d: 'kuy, qo‘shiq' },
        { e: '💻', t: 'Dasturchi', d: 'kompyuter dasturi, o‘yin' },
        { e: '📷', t: 'Fotograf', d: 'suratlar' },
        { e: '🏗️', t: 'Me’mor', d: 'bino loyihasi' },
      ],
    },
    {
      title: 'Audiomatn: mualliflik huquqi nima?',
      emoji: '🎧',
      text: 'Darslikdagi audiomatn RTM saytida yo‘q. Ustoz o‘qiydigan matn (o‘zimiz tuzgan):',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: 'Kimdir hikoya yozsa, rasm chizsa yoki qo‘shiq yaratsa, u shu asarning muallifi bo‘ladi. Mualliflik huquqi asar yaratilgan paytdan boshlab o‘z-o‘zidan paydo bo‘ladi. U adabiyot, fan va san’at asarlarini himoya qiladi — asar qanday maqsadda yaratilgani va qanchalik qimmatli ekanidan qat’i nazar. Lekin g‘oya, usul yoki tizimning o‘zi himoya qilinmaydi — faqat ifoda shakli, ya’ni muallif yozgan aniq matn, chizgan aniq rasm himoyalanadi. Muallifning ismi va obro‘si muddatsiz himoya qilinadi. Asardan foydalanish huquqi esa muallifning butun hayoti davomida va vafotidan keyin yetmish yil amal qiladi.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Nima himoyalanadi?',
      emoji: '🛡️',
      compare: {
        plain: true,
        labels: ['Himoyalanadi', 'Himoyalanmaydi'],
        rows: [
          { bad: 'aniq yozilgan hikoya matni', good: '«do‘stlik haqida hikoya» g‘oyasi' },
          { bad: 'chizilgan aniq rasm', good: 'rasm chizish usuli' },
          { bad: 'kompyuter dasturi kodi', good: 'algoritm, tizim tamoyili' },
          { bad: 'qo‘shiq kuyi va so‘zlari', good: 'musiqa uslubi (masalan, maqom uslubi)' },
        ],
      },
    },
    {
      title: 'Muddatlar',
      emoji: '⏳',
      compare: {
        plain: true,
        labels: ['Holat', 'Muddat'],
        rows: [
          { bad: 'Muallif tirik', good: 'butun hayoti davomida' },
          { bad: 'Muallif vafotidan keyin', good: '70 yil' },
          { bad: 'Vafotdan keyin birinchi e’lon qilingan asar', good: 'e’lon qilingandan keyin 70 yil' },
          { bad: 'Muallif ismi va obro‘si', good: 'muddatsiz' },
        ],
      },
      memo: { e: '💡', d: '2021-yilgacha bu muddat 50 yil edi, keyin 70 yilga uzaytirildi.' },
    },
    {
      title: 'Muhokama',
      emoji: '💭',
      text: 'Ijtimoiy tarmoqda birovning surati yoki yozganini muallifini ko‘rsatmay joylash mumkinmi?',
      steps: [
        { e: '❌', t: 'Yo‘q', d: 'Bu muallifning huquqini buzish hisoblanadi.' },
        { e: '✅', t: 'To‘g‘ri yo‘l', d: 'Muallifni ko‘rsatish, iloji bo‘lsa ruxsat so‘rash.' },
        { e: '🔗', t: 'Havola', d: 'Asl manbaga havola berish.' },
      ],
    },
  ],

  /* ───────────── 95-dars. Qonunning 3-, 6-moddalari ───────────── */
  'ot7-95': [
    {
      title: 'Qonun tushunchalari',
      emoji: '⚖️',
      text: '«Mualliflik huquqi va turdosh huquqlar to‘g‘risida»gi qonunning 3-moddasidagi tushunchalar (qisqartirib):',
      table: {
        head: ['Tushuncha', 'Ma’nosi'],
        rows: [
          ['Muallif', 'ijodiy mehnati bilan asar yaratgan shaxs'],
          ['Asar nusxasi', 'asarning har qanday moddiy shakldagi ko‘chirmasi'],
          ['Ijro', 'asarni o‘yin, o‘qish, kuylash, raqs orqali taqdim etish'],
          ['Ijrochi', 'aktyor, xonanda, sozanda, raqqos, rejissyor, dirijyor'],
          ['Chop etish', 'muallif roziligi bilan nusxalarni muomalaga chiqarish'],
          ['Huquq egasi', 'muallif, merosxo‘rlari yoki huquqni olgan boshqa shaxs'],
        ],
      },
    },
    {
      title: 'Mualliflik huquqi obyektlari (6-modda)',
      emoji: '📚',
      tree: {
        root: 'Asarlar',
        branches: [
          { e: '📖', t: 'Adabiy', ex: ['badiiy', 'ilmiy', 'o‘quv', 'publitsistik'] },
          { e: '🎭', t: 'Sahna', ex: ['drama', 'ssenariy', 'xoreografiya'] },
          { e: '🎬', t: 'Audiovizual', ex: ['film', 'multfilm'] },
          { e: '🎨', t: 'Tasviriy', ex: ['rangtasvir', 'haykal', 'grafika', 'dizayn', 'fotografiya'] },
          { e: '🏛️', t: 'Arxitektura', ex: ['bino', 'bog‘-park'] },
          { e: '💻', t: 'Dasturlar', ex: ['EHM dasturi', 'operatsion tizim'] },
        ],
      },
    },
    {
      title: 'Misollar keltiramiz',
      emoji: '✍️',
      compare: {
        plain: true,
        labels: ['Asar turi', 'Misol'],
        rows: [
          { bad: 'Adabiy asar', good: 'Normurod Norqobilovning «Oqbo‘yin» qissasi' },
          { bad: 'Ilmiy asar', good: 'Cho‘lponning «Adabiyot nadur?» maqolasi' },
          { bad: 'Musiqa asari', good: 'sevimli qo‘shig‘ingiz kuyi' },
          { bad: 'Dastur', good: 'maktabda ishlatiladigan ilova' },
        ],
      },
    },
    {
      title: 'Rasmiy uslub belgilari',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Quyidagilar mualliflik huquqi {obyektlaridir|kesim — rasmiy}{:|tasnif}' },
          { s: 'adabiy asarlar{;|band}' },
          { s: 'musiqa asarlari{;|band}' },
          { s: 'fotografiya asarlari{.|oxirgi band}' },
        ],
      },
      memo: { e: '💡', d: 'Qonun matnida ikki nuqta va nuqtali vergul — tasnifning doimiy belgilari.' },
    },
  ],
};
