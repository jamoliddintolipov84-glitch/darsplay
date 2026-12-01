/* 10-sinf Ona tili — X bob «Inson va tabiat» (darslik: 170–190-betlar). */

export const OT10_D9 = {
  /* ───────────── 53-dars. Odam va ekologiya. Matnni qisqartirish. Qavs ───────────── */
  'ot10-53': [
    {
      title: 'Odam va ekologiya',
      emoji: '🌍',
      text: 'Matnga ko‘ra, ekotizim faqat o‘rmon va yovvoyi tabiat emas: karavot ostidagi hasharot, nondagi zamburug‘ ham uning namunasi. Tirik mavjudotlar bir-biriga va muhitga bog‘liq.',
      steps: [
        { e: '🌾', t: 'Muammo', d: 'Urushdan keyin Xitoyda oziq-ovqat yetishmaydi.' },
        { e: '🚫', t: 'Qaror', d: 'Hosilni asrash uchun chumchuqlarni ommaviy yo‘q qilish buyuriladi.' },
        { e: '🐛', t: 'Oqibat', d: 'Hasharotlar ko‘payib, hosil yanada kamayadi.' },
        { e: '💡', t: 'Saboq', d: 'Chumchuq dalani hasharotdan tozalovchi «sanitar» ekan.' },
      ],
    },
    {
      title: 'Matnni qisqartirish',
      emoji: '✂️',
      rule: 'Matnni qisqartirish ikki xil usulda amalga oshiriladi: 1) matnni tahrirlash orqali qisqartirish; 2) matnning mazmunini qayta ixchamlashtirib yozish. Avval matnning maqsadi, g‘oyasi va asosiy fikri aniqlanadi.',
      tree: {
        root: 'Qanday qisqartiriladi?',
        branches: [
          { e: '🧺', t: 'Uyushiq bo‘lak, kiritma, eslatmalarni qisqartirish' },
          { e: '🔁', t: 'Birikmani sinonim so‘z bilan almashtirish' },
          { e: '🗜️', t: 'Yoyiq gap → yig‘iq; qo‘shma gap → sodda' },
          { e: '🗨️', t: 'Ko‘chirma gap → o‘zlashma gap' },
          { e: '🎨', t: 'Takror va badiiy ifodalarni soddalashtirish' },
        ],
      },
    },
    {
      title: 'Qisqartirish namunasi',
      emoji: '📝',
      compare: {
        plain: true,
        labels: ['Asl matn', 'Qisqartirilgan'],
        rows: [
          { bad: 'Konlarni faol o‘zlashtirish jarayonida ifloslanish radiusi 40 kilometrgacha bo‘lishi mumkin.', good: 'Konlarni faol o‘zlashtirishda ifloslanish radiusi 40 kmgacha bo‘ladi.' },
          { bad: 'Qachonki yerga ko‘p miqdorda zaharli moddalar tushsa, daraxtlar, butalar va hatto o‘tlar unib chiqmaydi.', good: 'Yerga ko‘p zaharli modda tushganda nabotot olami nobud bo‘ladi.' },
          { bad: 'Binobarin, hayvonlar uchun ozuqa yo‘q, ular nobud bo‘ladi yoki yangi joy izlab ketishadi.', good: 'Ozuqa yo‘qligidan hayvonlar qirilib ketadi yoki boshqa joy qidiradi.' },
        ],
      },
    },
    {
      title: 'Qisqa ifodasini toping',
      emoji: '🔎',
      morph: {
        items: [
          { parts: [{ t: 'tabiatning «yashil qo‘rg‘oni»', c: 'slate' }], eq: 'o‘rmon' },
          { parts: [{ t: 'echkining bolasi', c: 'slate' }], eq: 'uloq' },
          { parts: [{ t: 'tirik mavjudotlar', c: 'slate' }], eq: 'jonzotlar' },
          { parts: [{ t: 'sayyoramizni ikkiga bo‘lgan belbog‘', c: 'slate' }], eq: 'ekvator' },
          { parts: [{ t: 'insonning qanotli do‘stlari', c: 'slate' }], eq: 'qushlar' },
        ],
      },
    },
    {
      title: 'Qavs ( )',
      emoji: '🔣',
      sents: {
        items: [
          { s: '«Al-jome’ as-sahih» {(«Ishonchli hadislar to‘plami»)|tarjima}' },
          { s: 'Jannat onalar oyog‘i ostidadir {(Hadisdan)|manba}.' },
          { s: 'Belgini {(rang, maza-ta’m, hid...)|sanash} bildiruvchi so‘roqlar.' },
          { s: 'Ruslan Nuriddinov {(Siz uni taniysiz)|muallif izohi} peshqadam.' },
          { s: 'Qozi Nizom. Kisht. {(Bir dona surar)|dramada remarka}.' },
        ],
      },
      memo: { e: '🗣️', t: 'O‘zbekchasi bor!', d: 'musor — chiqindi; shtraf — jarima; optom — ulgurji; otdix — dam.' },
    },
  ],

  /* ───────────── 54-dars. Orol. Salgadolar. Tushunish omillari. Ko‘p nuqta ───────────── */
  'ot10-54': [
    {
      title: 'Insonning tabiatga ta’siri',
      emoji: '🏜️',
      text: 'Orol fojiasi — insonning tabiatga noto‘g‘ri aralashuvi oqibati. Lekin inson tabiatni tiklay ham oladi.',
      compare: {
        plain: true,
        labels: ['💔 Zarar', '🌱 Tiklash'],
        rows: [{ bad: 'Daryolar suvi haddan ortiq olinib, Orol qurib bordi', good: 'Salgadolar oilasi qurigan yerda o‘rmonni qayta tikladi' }],
      },
    },
    {
      title: 'Salgadolar o‘rmoni',
      emoji: '🌳',
      text: 'Braziliyalik fotojurnalist Sebastyan Salgado ruhan ezilib vataniga qaytadi va bolaligidagi o‘rmon qurib qolganini ko‘radi. Turmush o‘rtog‘i Leliya o‘rmonni tiklashni taklif qiladi.',
      facts: [
        { n: '1998', l: 'ilk nihollar ekildi' },
        { n: '4 mln+', l: 'daraxt ekildi (matnga ko‘ra)' },
        { n: '💧', l: 'irmoqlar yana oqdi, jonivorlar qaytdi' },
      ],
      memo: { d: '«O‘rmonni tiklash Sebastyanning taklifi bilan boshlandi» — noto‘g‘ri: taklif Leliyadan chiqqan.' },
    },
    {
      title: 'Tushunishga ta’sir etuvchi omillar',
      emoji: '🧠',
      rule: 'Odatda o‘qilgan matnni, o‘zgalarning fikrini doim ham muallif nazarda tutganidek tushunavermaymiz. Tushunishga til birliklarining ifodasi bilan bog‘liq omillar va tushunuvchining xususiyatlari bilan bog‘liq omillar ta’sir etadi.',
      tree: {
        root: 'Tushunish omillari',
        branches: [
          { e: '🔤', t: 'Til birliklari', d: 'So‘zni o‘rinli, to‘g‘ri, ifodali tanlash; imo-ishora, yuz, qo‘l harakatlari.' },
          { e: '👤', t: 'Tushunuvchi', d: 'Yashash muhiti, yoshi, xarakteri, mavzudan xabardorligi.' },
        ],
      },
    },
    {
      title: 'Ko‘p nuqta (...)',
      emoji: '⋯',
      sents: {
        items: [
          { s: 'Qish{...|his-hayajon} Butun atrof oppoq libosda{...|his-hayajon}' },
          { s: 'Turkistonda birinchi {m...m...m...|duduqlanish} artaba...' },
          { s: '— Tushundingizmi, deyapman? — {...|javobsiz qolgan}' },
          { s: '«Ilkimdin kelguncha{...|jumla qisqartirilgan}» — deb boshlanar edi.' },
        ],
      },
      memo: { e: '🏺', t: 'Unutilgan so‘zlar', d: 'im, o‘ron — parol; archi — sumka; utug — dazmol; ulatu — dastro‘mol.' },
    },
  ],

  /* ───────────── 55-dars. Qizil kitob. Imlo. Nutqiy vaziyat ───────────── */
  'ot10-55': [
    {
      title: 'Qizil kitob',
      emoji: '📕',
      text: 'Qizil kitob — yo‘qolib borayotgan noyob o‘simlik va hayvon turlari qayd etiladigan kitob. Muallif uni «xavf va umid kitobi» deb ataydi.',
      steps: [
        { e: '🌍', t: '1948', d: 'Tabiatni muhofaza qilish xalqaro ittifoqi tuziladi.' },
        { e: '📚', t: '1966', d: 'Xalqaro Qizil kitob nashri boshlanadi.' },
        { e: '🏛️', t: '1974', d: 'O‘zbekiston Qizil kitobi ta’sis etiladi (matnga ko‘ra).' },
      ],
    },
    {
      title: 'Turlar to‘rt guruhga bo‘linadi',
      emoji: '🚦',
      cards: [
        { e: '🔴', t: '1-guruh', d: 'Yo‘qolish arafasidagi turlar.' },
        { e: '🟠', t: '2-guruh', d: 'Kun sayin kamayib borayotgan turlar.' },
        { e: '🟡', t: '3-guruh', d: 'Kamyob, kichik hududda uchraydigan turlar.' },
        { e: '🟢', t: '4-guruh', d: 'Soni qisqarayotgan, nazorat talab qiladigan turlar.' },
      ],
    },
    {
      title: 'Talaffuz va imlo farqi',
      emoji: '🔤',
      rule: '1) [u] unlili bir bo‘g‘inli so‘zga -ir, -il, -ib qo‘shimchalari qo‘shilsa, -ur, -ul, -ub deb talaffuz qilinsa-da, asliga muvofiq yoziladi. 2) -yap qo‘shimchasi undosh bilan tugagan fe’lga qo‘shilib, -ayap holida talaffuz qilinsa ham, -yap yoziladi.',
      compare: {
        labels: ['Aytilishi', 'Yozilishi'],
        rows: [
          { bad: 'tushurmoq, quvulmoq', good: 'tushirmoq, quvilmoq' },
          { bad: 'tug‘ulmoq, urunmoq', good: 'tug‘ilmoq, urinmoq' },
          { bad: 'uzub olmoq', good: 'uzib olmoq' },
          { bad: 'kelayapti, borayapman', good: 'kelyapti, boryapman' },
        ],
      },
    },
    {
      title: 'Nutqiy vaziyatlarda muloqot',
      emoji: '🗣️',
      rule: 'Nutqiy vaziyatlarda muloqot so‘zga hisobdorlikni, nozik fahm-farosatni talab etadi: bir mazmundagi fikr suhbatdoshning yoshi, jinsi, nutq vaziyatidan kelib chiqib turli shaklda bayon etiladi.',
      compare: {
        plain: true,
        labels: ['Kimga?', 'Qanday aytiladi?'],
        rows: [
          { bad: 'Do‘stga, ukaga', good: 'Menga yordam ber.' },
          { bad: 'Tanish, yoshi katta kishiga', good: 'Menga ko‘maklashib yuboring.' },
          { bad: 'Notanish yoshi katta kishiga', good: 'Menga qarashib yubora olasizmi?' },
          { bad: 'Notanish ayol kishiga', good: 'Kechirasiz, menga ko‘maklashib yubora olasizmi?' },
        ],
      },
      memo: { e: '💬', d: '«Har mevaning po‘chog‘i bor, har so‘zning o‘lchovi bor.» «Achchiq savol berib, shirin javob kutma.»' },
    },
  ],

  /* ───────────── 56-dars. Greta Tunberg. Matnni kengaytirish ───────────── */
  'ot10-56': [
    {
      title: 'Greta Tunberg',
      emoji: '🪧',
      text: 'Daryo.uz maqolasiga ko‘ra, 2018-yil avgustida 15 yoshli shved qizi Greta Tunberg parlament oldiga «Iqlim uchun maktab noroziligi» plakati bilan chiqqan va siyosatchilarni iqlim o‘zgarishiga e’tibor berishga chaqirgan.',
      steps: [
        { e: '🪧', t: '2018', d: 'Yolg‘iz o‘zi parlament oldida.' },
        { e: '📅', t: '«Kelajak uchun juma»', d: 'Aksiyaga dunyo bo‘ylab yoshlar qo‘shiladi.' },
        { e: '🎤', t: '2019', d: 'Davos forumi va BMTda nutq.' },
      ],
      memo: { d: 'Matnni tanqidiy o‘qing: undagi raqamlarni ishonchli manba bilan tekshirish kerak.' },
    },
    {
      title: 'Matnni kengaytirish',
      emoji: '➕',
      rule: 'Matnni kengaytirishdan oldin u nima maqsadda yozilgani, qanday fikrlar bildirilgani, g‘oyasi aniqlab olinadi. So‘ng mazmundan uzoqlashmasdan kengaytiriladi.',
      tree: {
        root: 'Qanday kengaytiriladi?',
        branches: [
          { e: '🧩', t: 'Kiritma, izoh, lirik chekinish qo‘shish' },
          { e: '💬', t: 'Maqol, ibora, hikmatli so‘z, iqtibos' },
          { e: '📏', t: 'Yig‘iq → yoyiq; sodda → qo‘shma gap' },
          { e: '🗨️', t: 'O‘zlashtirma → ko‘chirma gap' },
          { e: '❓', t: 'Ritorik so‘roq, murojaat, undov' },
        ],
      },
    },
    {
      title: 'Yig‘iqdan yoyiqqa',
      emoji: '📏',
      compare: {
        plain: true,
        labels: ['Yig‘iq gap', 'Yoyiq gap'],
        rows: [
          { bad: 'Men qatnashdim.', good: 'Men kecha do‘stlarim bilan mahallamizni obod qilish uchun tashkil etilgan hasharda qatnashdim.' },
          { bad: 'Boshlandi.', good: 'Maktabimizda «Yashil makon» aksiyasi bugun ertalab boshlandi.' },
          { bad: 'Ekaylik.', good: 'Har birimiz hovlimizga kamida bitta mevali daraxt ekaylik.' },
        ],
      },
    },
    {
      title: 'Ko‘chirma ↔ o‘zlashtirma',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['O‘zlashtirma (qisqa)', 'Ko‘chirma (kengroq)'],
        rows: [
          { bad: 'Stiven Kovi ko‘p odamlar tushunish uchun emas, javob berish uchun tinglashini aytgan.', good: 'Stiven Kovi shunday degan: «Ko‘p odamlar tushunish niyatida emas, javob berish niyatida tinglaydi».' },
          { bad: 'Saodat aya boyaqishning umri yelday sovurilayotganini aytdi.', good: '«Boyaqishning umri yelday sovurilyapti», — dedi Saodat aya.' },
        ],
      },
      memo: { e: '🗣️', t: 'O‘zbekchasi bor!', d: 'naushnik — quloqchin; svejiy — yangi, barra; otdelniy — alohida.' },
    },
  ],

  /* ───────────── 57-dars. Mustahkamlash ───────────── */
  'ot10-57': [
    {
      title: 'X bob xaritasi',
      emoji: '🗺️',
      tree: {
        root: 'Inson va tabiat',
        branches: [
          { e: '✂️', t: 'Qisqartirish', ex: ['tahrirlash', 'qayta ixchamlab yozish'] },
          { e: '➕', t: 'Kengaytirish', ex: ['izoh, maqol', 'yoyiq va qo‘shma gap'] },
          { e: '🧠', t: 'Tushunish omillari', ex: ['til birliklari', 'tushunuvchi'] },
          { e: '🔣', t: 'Belgilar va imlo', ex: ['qavs', 'ko‘p nuqta', 'tug‘ilmoq, kelyapti'] },
        ],
      },
    },
    {
      title: 'Tez takrorlash',
      emoji: '⚡',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Qisqartirishda ko‘chirma gap nimaga aylanadi?', good: 'O‘zlashtirma gapga' },
          { bad: 'Kengaytirishda sodda gap nimaga aylanadi?', good: 'Qo‘shma gapga' },
          { bad: 'Tug‘ulmoq yoki tug‘ilmoq?', good: 'Tug‘ilmoq' },
          { bad: '(Hadisdan) — qavs nima uchun?', good: 'Manbani ko‘rsatish' },
        ],
      },
    },
    {
      title: 'Esse: «Inson va tabiat»',
      emoji: '✍️',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Ikki tushunchani izohlang, mavzu dolzarbligini ayting.' },
        { e: '📌', t: 'Asosiy qism', d: 'Misollar: Orol, chumchuqlar saboqi, Salgadolar o‘rmoni, Qizil kitob.' },
        { e: '💭', t: 'Fikr', d: 'Inson tabiatning xo‘jayinimi yoki farzandimi?' },
        { e: '🏁', t: 'Xulosa', d: 'Taklif yoki chaqiriq.' },
      ],
    },
  ],
};
