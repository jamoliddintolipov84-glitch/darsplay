/* 5-sinf Ona tili — 71–80-darslar (darslik: «Ona tili 5», 2-qism, 21–42-betlar).
   Zamonaviy matnlar («Pahlavonning beshigi» audiomatni, «Qiziqarli tomoshalar») bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. 77-dars (4-BSB) — o‘zimiz tuzgan, taxminiy. */

export const OT5_D8 = {
  /* ───────────── 71-dars. J undoshi. E’lon yozish ───────────── */
  'ot5-71': [
    {
      title: 'J undoshi qanday aytiladi?',
      emoji: '🔤',
      text: '«Gulxan» jurnali e’lonidagi so‘zlarni talaffuz qiling: bolajonlar, jurnal, ajoyib, Gulxanjon, kelajak, ijod. J har doim bir xil aytiladimi?',
    },
    {
      title: 'J ning ikki xil talaffuzi',
      emoji: '🗣️',
      compare: {
        plain: true,
        labels: ['[dj] — qorishiq tovush', '[zh] — sirg‘aluvchi tovush'],
        rows: [
          { bad: 'javob, jahon, juda', good: 'jurnal' },
          { bad: 'ajdar, vijdon, jajji', good: 'garaj' },
          { bad: 'avj, g‘ijjak, kelajak', good: 'tiraj' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'O‘zbekcha so‘zlarda j odatda [dj] aytiladi. Ruscha va baynalmilal so‘zlarda (jurnal, garaj, tiraj) — [zh]. Ikkalasi ham j harfi bilan yoziladi.' },
    },
    {
      title: 'So‘z oxirida j',
      emoji: '✏️',
      rule: 'Ayrim so‘zlar oxirida j [ch] tarzida eshitilsa ham, j yoziladi: mavj, boj, muhtoj, xuruj, kamxarj, dilxiroj.',
      ruleLabel: 'Eslatma (darslik, 2-qism, 32-betdagi mashq asosida)',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'mavch', good: 'mavj' },
          { bad: 'muhtoch', good: 'muhtoj' },
          { bad: 'kamxarch', good: 'kamxarj' },
          { bad: 'izjil', good: 'izchil', why: 'Bu so‘zda ch yoziladi.' },
        ],
      },
    },
    {
      title: 'E’lonni to‘ldiramiz',
      emoji: '📣',
      table: {
        head: ['E’lon matnidan', 'Bo‘sh o‘ringa'],
        rows: [
          ['… Navro‘z bayramiga bag‘ishlangan sayil …', 'bo‘lib o‘tadi'],
          ['Barcha o‘quvchilarni ushbu tadbirga …', 'taklif qilamiz'],
          ['… xalq o‘yinlari tomoshalari …', 'kutmoqda'],
          ['… «Men kelajakni qanday tasavvur qilaman?» mavzusida tanlov …', 'e’lon qiladi'],
          ['… ijodiy ishlaringiz bilan …', 'qatnashishingiz mumkin'],
          ['G‘oliblar maktab ma’muriyati tomonidan …', 'taqdirlanadi'],
        ],
      },
      memo: { e: '📌', t: 'Eslatma', d: 'Bular namunaviy javoblar — boshqa mos so‘zlar ham qabul qilinadi.' },
    },
    {
      title: 'E’tiborni tortuvchi jumlalar',
      emoji: '✨',
      cards: [
        { e: '📢', t: 'Diqqat, diqqat!', d: 'har qanday e’lon boshida' },
        { e: '⏰', t: 'Shoshiling!', d: 'joylar soni cheklanganda' },
        { e: '😄', t: 'Kulgi shinavandalari diqqatiga!', d: 'ma’lum qiziqishdagilarga' },
        { e: '🎁', t: 'Sizni sovg‘alar kutmoqda!', d: 'tanlov va tadbirlarda' },
      ],
    },
    {
      title: 'E’lon yozamiz: 1-iyun',
      emoji: '🧒',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'E’lon (yoki «Diqqat, bayram!»)' },
        { e: '2', t: 'Asosiy qism', d: 'tadbir nomi, vaqti, joyi, mavzusi' },
        { e: '3', t: 'Yakuniy qism', d: 'tadbirni o‘tkazuvchilar' },
      ],
      memo: { e: '✍️', t: 'Topshiriq', d: '1-iyun — Bolalarni himoya qilish kuni munosabati bilan maktabdagi tadbir uchun e’lon yozing.' },
    },
  ],

  /* ───────────── 72-dars. «Pahlavonning beshigi» ───────────── */
  'ot5-72': [
    {
      title: 'Suyunchi',
      emoji: '🎁',
      text: 'Suyunchi nima? U nima maqsadda so‘raladi? Siz biror marta suyunchi olganmisiz?',
      memo: { e: '💡', t: 'Suyunchi', d: 'Xushxabar yetkazgan kishiga beriladigan sovg‘a. «Suyunchi bering!» — xushxabar aytishdan oldin aytiladi.' },
    },
    {
      title: '«Pahlavonning beshigi» audiomatni',
      emoji: '🎧',
      text: 'Hikoyadagi bolakayning ukasi tug‘iladi. U xursand bo‘lib hammadan suyunchi so‘raydi va ancha-muncha pulli bo‘lib qoladi. So‘ng chaqaloqni beshikka belash marosimi tasvirlanadi.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Audiomatn bu yerda berilmagan. Mazmun faqat darslikdagi savollar va matndan olingan jumlalar asosida yozildi.' },
    },
    {
      title: 'Tinglab tushunish savollari',
      emoji: '❓',
      list: [
        'Bolakay nima uchun xursand bo‘lib, hammadan suyunchi so‘radi?',
        'Atrofdagilar unga qanday munosabatda bo‘lishdi?',
        'Ukali bo‘lishning qanday «yomon» tomoni haqida gap ketadi?',
        'Beshikka belash marosimi haqida nimalarni bilib oldingiz?',
      ],
    },
    {
      title: 'Beshik bilan bog‘liq so‘zlar',
      emoji: '🛏️',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['gavrapo‘sh', 'beshik ustiga yopiladigan mato'],
          ['qovuz', 'ichida tariq po‘sti bor chaqaloq to‘shakchasi'],
          ['yo‘rgak', 'chaqaloqni o‘raydigan kichik choyshab'],
          ['ukpar', 'ukki pati — bosh kiyimni bezash uchun chatiladi'],
          ['taxmon', 'devordagi ko‘rpa yig‘iladigan tokchasimon joy'],
          ['xokandoz', 'olov, kul olish uchun dastali asbob'],
          ['shinni', 'tut, uzum shirasidan qaynatilgan qiyom'],
          ['chaqa', 'metalldan yasalgan mayda pul'],
        ],
      },
    },
    {
      title: 'Og‘zaki nutqdan yozma nutqqa',
      emoji: '✍️',
      compare: {
        plain: true,
        labels: ['Og‘zaki (so‘zlashuv)', 'Yozma (adabiy)'],
        rows: [
          { bad: 'tug‘dila', good: 'tug‘dilar' },
          { bad: 'Obkeling!', good: 'Olib keling!' },
          { bad: 'gapizam', good: 'gapingiz ham' },
          { bad: 'Mani', good: 'Meni' },
          { bad: 'kotta odam', good: 'katta odam' },
          { bad: 'bo‘lashib', good: 'bo‘lishib' },
        ],
      },
      memo: { e: '💡', t: 'Nega shunday?', d: 'Yozuvchi qahramonlar nutqini jonli va tabiiy ko‘rsatish uchun og‘zaki shakllardan foydalanadi.' },
    },
    {
      title: 'Marosim qo‘shiqlari',
      emoji: '🎶',
      text: 'Ota-onangiz bilan milliy marosim qo‘shiqlari haqida suhbatlashing: ramazon oyida kuylanadigan qo‘shiqlar, Navro‘z sayillaridagi qo‘shiqlar, alla, yor-yor.',
      memo: { e: '👥', t: 'Sinfda', d: 'Rasmlardagi vaziyatlar asosida partadoshingiz bilan dialog tuzing.' },
    },
  ],

  /* ───────────── 73-dars. Rasmiy uslubda og‘zaki nutq ───────────── */
  'ot5-73': [
    {
      title: 'O‘zini tanishtirish',
      emoji: '🤝',
      text: 'Qanday vaziyatlarda o‘zingizni tanishtirish so‘raladi? Kishi o‘zini tanishtirganda qanday ma’lumotlarni aytishi muhim?',
    },
    {
      title: 'Rasmiy suhbat namunasi',
      emoji: '💼',
      text: 'Darslikdagi dialogda Azizjon Sultonov elektron nashr rahbari Mardonbek Shuhratov bilan suhbatlashadi. U yoshi, tug‘ilgan joyi, oilasi, ma’lumoti, yutuq va qiziqishlari haqida aniq va hurmat bilan gapiradi.',
      table: {
        head: ['Savol', 'Javobdagi ma’lumot'],
        rows: [
          ['Ismingiz nima?', 'ism va familiya'],
          ['Tug‘ilgan joyingiz, oilangiz?', 'shahar, ota-ona kasbi, opa-singil'],
          ['Ma’lumotingiz?', 'universitet, yo‘nalish'],
          ['Yutuq va qiziqishlaringiz?', 'tajriba, kitob mutolaasi, xorijiy tillar'],
        ],
      },
    },
    {
      title: 'Gap oxiridagi belgi va gap turi',
      emoji: '📢',
      table: {
        head: ['Gap', 'Belgi', 'Turi'],
        rows: [
          ['Xayrli kun!', 'undov', 'his-hayajon (undov) gap'],
          ['Ismingiz nima?', 'so‘roq', 'so‘roq gap'],
          ['Men ushbu elektron nashr rahbariman.', 'nuqta', 'darak gap'],
          ['Juda yaxshi!', 'undov', 'his-hayajon (undov) gap'],
        ],
      },
    },
    {
      title: 'Iltimosni so‘roq gapga aylantiramiz',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Darak / buyruq gap', 'So‘roq gap'],
        rows: [
          { bad: 'Savollar bilan murojaat qilmoqchiman.', good: 'Savollar bilan murojaat qilsam maylimi?' },
          { bad: 'Oila a’zolaringiz haqida gapirib bersangiz.', good: 'Oila a’zolaringiz haqida gapirib bera olasizmi?' },
          { bad: 'Ma’lumotingiz haqida aytib o‘tsangiz.', good: 'Ma’lumotingiz haqida aytib o‘tasizmi?' },
        ],
      },
    },
    {
      title: 'Qo‘shimchalar vazifasi',
      emoji: '🧩',
      table: {
        head: ['So‘z', 'Qo‘shimcha', 'Vazifasi'],
        rows: [
          ['Azizjon, Azimjon', '-jon', 'erkalash'],
          ['Mardonbek', '-bek', 'erkalash, hurmat'],
          ['Zulfiyaxon, Gulnoraxon', '-xon', 'erkalash, hurmat'],
          ['adabiyotlar, nashrlar', '-lar', 'ko‘plik'],
          ['mutaxassislar', '-lar', 'ko‘plik'],
        ],
      },
    },
    {
      title: 'Rasmiy uslub belgilari',
      emoji: '📌',
      cards: [
        { e: '🙇', t: 'Siz deb murojaat', d: 'Ismingiz nima?' },
        { e: '🎯', t: 'Aniq ma’lumot', d: 'sana, joy, kasb' },
        { e: '🧹', t: 'Erkalash so‘zlari yo‘q', d: 'ukajonim emas — ukam' },
        { e: '🙏', t: 'Odob so‘zlari', d: 'Rahmat. Xayrli kun!' },
      ],
      memo: { e: '👥', t: 'Sinfda', d: 'Partadoshingiz haqida bilish uchun 3 ta savol tayyorlang va rasmiy suhbat quring.' },
    },
  ],

  /* ───────────── 74-dars. O‘zi haqida ma’lumot berish ───────────── */
  'ot5-74': [
    {
      title: 'Barchasi men haqimda…',
      emoji: '🙋',
      list: ['Ismim, familiyam', 'Tug‘ilgan joyim', 'Maktabim, sinfim', 'Sevimli taomim, kitobim, fanlarim, rangim', 'Men ulg‘aygach … bo‘lishni xohlayman.'],
    },
    {
      title: 'Kirish qismi',
      emoji: '🚪',
      table: {
        head: ['Nima aytiladi?', 'Namunaviy jumlalar'],
        rows: [
          ['ruxsat so‘rash', 'O‘zimni tanishtirishga ruxsat bersangiz.'],
          ['ism', 'Mening ismim Azimjon Karimov. / Men Azimjon Elyor o‘g‘liman.'],
          ['yosh', 'Men 11 yoshdaman. / Men 2013-yilda tug‘ilganman.'],
          ['joy', 'Men samarqandlikman. / Tug‘ilgan joyim — Samarqand.'],
        ],
      },
    },
    {
      title: 'Asosiy qism',
      emoji: '📚',
      table: {
        head: ['Nima aytiladi?', 'Namunaviy jumlalar'],
        rows: [
          ['o‘qish joyi', 'Men 34-maktabning 5-sinfida o‘qiyman.'],
          ['sevimli fan', 'Mening sevimli fanlarim — ona tili va tarix.'],
          ['qiziqish', 'Bo‘sh vaqtlarimda sport bilan shug‘ullanaman.'],
          ['fe’l-atvor', 'Ko‘pchilik meni quvnoq bola deb hisoblaydi.'],
        ],
      },
    },
    {
      title: 'Yakuniy qism',
      emoji: '🌟',
      examples: ['Men kelajakda shifokor bo‘lishni xohlayman.', 'Orzum — dunyo bo‘ylab sayohat qilish.', 'E’tiboringiz uchun rahmat.', 'Meni tinglaganingiz uchun tashakkur.'],
      memo: { e: '💡', t: 'Eslatma', d: 'Nutqni suhbatdoshga minnatdorlik bildirish bilan yakunlang.' },
    },
    {
      title: 'Rasmiy uslubga xos so‘zlar',
      emoji: '🎩',
      compare: {
        plain: true,
        labels: ['So‘zlashuv uslubi', 'Rasmiy uslub'],
        rows: [
          { bad: 'man', good: 'men' },
          { bad: 'dadam', good: 'otam' },
          { bad: 'ayam', good: 'onam' },
          { bad: 'opacham', good: 'opam' },
          { bad: 'ukajonim', good: 'ukam' },
          { bad: 'singilginam', good: 'singlim' },
        ],
      },
    },
    {
      title: 'Nutqni baholaymiz',
      emoji: '🎥',
      list: ['O‘zingizni qanday tutdingiz (yuz, ko‘z, qo‘l harakatlari)?', 'Nutq tezligi qanday edi?', 'Fikr to‘liq yetkazildimi?', 'Qanday yutuqlar bor?', 'Nimani tuzatish kerak?'],
      memo: { e: '👥', t: 'Sinfda', d: 'Sinfdoshlaringiz nutqini tinglang va ularga xayrixoh tavsiyalar yozing.' },
    },
  ],

  /* ───────────── 75-dars. Tarjimayi hol ───────────── */
  'ot5-75': [
    {
      title: 'Tarjimayi hol nima?',
      emoji: '📄',
      text: 'Tarjimayi hol — kishining o‘zi haqida rasmiy uslubda yozgan qisqa ma’lumoti: kim, qachon va qayerda tug‘ilgan, oilasi, o‘qishi, yutuqlari.',
      memo: { e: '💡', t: 'Qayerda kerak?', d: 'Maktabga, to‘garakka, tanlovga, keyinchalik o‘qish va ishga hujjat topshirganda.' },
    },
    {
      title: 'Tarjimayi hol qismlari',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Shaxsiy ma’lumot', d: 'ism, familiya, otaism, tug‘ilgan sana va joy, ota-ona haqida' },
        { e: '2', t: 'Ma’lumoti', d: 'o‘qish joyi, sinfi, to‘garaklar' },
        { e: '3', t: 'Yutuqlari', d: 'tanlov, olimpiadalardagi natijalar' },
        { e: '4', t: 'Turarjoyi', d: 'yashash manzili' },
        { e: '5', t: 'Sana va imzo', d: 'oxirida' },
      ],
    },
    {
      title: 'Namuna (darslikdan)',
      emoji: '📝',
      text: 'Men, Karim Salimov Olim o‘g‘li, 2013-yil 15-sentyabrda Toshkent shahrida, ziyoli oilada tug‘ildim. … 2020-yildan buyon Toshkent shahridagi 14-maktabda tahsil olmoqdaman. Hozir 5-sinf o‘quvchisiman. … Yashash manzilim: Toshkent shahri Alisher Navoiy ko‘chasi 5-uy 27-xonadon. Sana: 2024.12.03. Imzo.',
      memo: { e: '📌', t: 'Kuzating', d: 'Matn birinchi shaxsda yoziladi, erkalash so‘zlari ishlatilmaydi, ota-ona to‘liq ismi bilan yoziladi.' },
    },
    {
      title: 'Rasmiy uslubdagi ifodalar',
      emoji: '🎩',
      compare: {
        plain: true,
        labels: ['Oddiy so‘zlashuv', 'Tarjimayi holda'],
        rows: [
          { bad: 'maktabda o‘qiyman', good: 'maktabda tahsil olmoqdaman' },
          { bad: 'dadam o‘qituvchi', good: 'otam … o‘qituvchi bo‘lib ishlaydilar' },
          { bad: 'tanlovda ikkinchi bo‘ldim', good: 'tanlovda 2-o‘rinni qo‘lga kiritganman' },
          { bad: 'uyim …da', good: 'Yashash manzilim: …' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari (5 ball)',
      emoji: '✅',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Matn qismlari to‘g‘ri ketma-ketlikda', '1'],
          ['Oila a’zolari nomlari to‘g‘ri yozilgan', '1'],
          ['Rasmiy uslub birliklari ishlatilgan', '1'],
          ['Imlo xatolari 3 tagacha', '1'],
          ['Ishoraviy (tinish belgisi) xatolar 3 tagacha', '1'],
        ],
      },
      memo: { e: '👥', t: 'Sinfda', d: 'Tarjimayi holingizni partadoshingizniki bilan almashtiring va mezonlar asosida baholang.' },
    },
  ],

  /* ───────────── 76-dars. Bob yuzasidan takrorlash ───────────── */
  'ot5-76': [
    {
      title: '«Milliy qadriyatlar» bobini takrorlaymiz',
      emoji: '🔁',
      cards: [
        { e: '✨', t: 'Sehrli so‘zlar', d: 'odob va hurmat ifodalari' },
        { e: '📢', t: 'Gap turlari', d: 'darak, so‘roq, buyruq, istak' },
        { e: '🧸', t: 'Otlar shakllari', d: '-lar, erkalash, kichraytirish' },
        { e: '📣', t: 'E’lon', d: 'sarlavha, matn, e’lon beruvchi' },
        { e: '🔤', t: 'Undoshlar', d: 'F va V, Q va G‘, J' },
        { e: '📄', t: 'Tarjimayi hol', d: 'rasmiy uslub' },
      ],
    },
    {
      title: 'Ayron tayyorlaymiz',
      emoji: '🥛',
      text: 'Masalliqlar: 2 piyola qatiq, 2 piyola ichimlik suvi, ta’bga ko‘ra tuz, rayhon barglari, ko‘katlar. Tayyorlash tartibini buyruq gaplar bilan yozing.',
      steps: [
        { e: '1', t: 'Aralashtiring', d: 'Qatiqqa suvni qo‘shib, yaxshilab aralashtiring.' },
        { e: '2', t: 'Tuz soling', d: 'Ta’bga ko‘ra tuz qo‘shing.' },
        { e: '3', t: 'Bezang', d: 'Rayhon va maydalangan ko‘katlarni soling.' },
        { e: '4', t: 'Torting', d: 'Sovutib, piyolalarga quyib dasturxonga torting.' },
      ],
    },
    {
      title: 'Sarlavha va manba',
      emoji: '📚',
      table: {
        head: ['Sarlavha', 'Taxminiy manba'],
        rows: [
          ['Kino olamining bo‘lajak yulduzlari', 'gazeta yoki jurnal'],
          ['Yulduz Qambarovaning tarjimayi holi', 'shaxsiy hujjatlar yig‘majildi'],
          ['Eng yorqin yulduz qaysi?', 'bolalar ensiklopediyasi'],
          ['Oy bo‘lishni istagan yulduz', 'hikoyalar to‘plami'],
        ],
      },
    },
    {
      title: 'J yoki CH?',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'zirapja', good: 'zirapcha' },
          { bad: 'boch', good: 'boj' },
          { bad: 'mavch', good: 'mavj' },
          { bad: 'xuruch', good: 'xuruj' },
          { bad: 'dilxiroch', good: 'dilxiroj' },
          { bad: 'izjil', good: 'izchil' },
        ],
      },
    },
    {
      title: '-ga qo‘shimchasi: q va g‘',
      emoji: '🧩',
      table: {
        head: ['So‘z', '+ ga', 'So‘z', '+ ga'],
        rows: [
          ['qaymoq', 'qaymoqqa', 'o‘choq', 'o‘choqqa'],
          ['toshloq', 'toshloqqa', 'bayroq', 'bayroqqa'],
          ['chorbog‘', 'chorbog‘ga', 'yarog‘', 'yarog‘ga'],
        ],
      },
      memo: { e: '✍️', t: 'Ijodiy topshiriq', d: 'Ishtirok etgan milliy bayram yoki marosim haqida do‘stingizga xat yozing: qayerda, qachon, kimlar, sizga nimasi yoqdi.' },
    },
  ],

  /* ───────────── 77-dars. 4-BSB ───────────── */
  'ot5-77': [
    {
      title: '4-BSB. «Mana endi ayting-chi?» (25 ball)',
      emoji: '🏁',
      text: '«Milliy qadriyatlar» bobi bo‘yicha savol va topshiriqlar.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '10', l: 'ball — 10 ta savol' },
        { n: '10', l: 'ball — 5 ta topshiriq' },
        { n: '5', l: 'ball — e’lon yozish' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda faqat ish nomi va 25 ball berilgan. Savol va topshiriqlarni o‘zimiz tuzdik.' },
    },
    {
      title: '1-qism. Savollar (har biri 1 ball)',
      emoji: '❓',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«Rahmat» so‘zining ma’nodoshi?', 'Tashakkur'],
          ['2', '«Hayitlik» hikoyasi muallifi?', 'Munavvara Usmonova'],
          ['3', '«Qani edi dadam kela qolsa!..» — qanday gap?', 'istak gap'],
          ['4', '«Dadamlar» so‘zida -lar ma’nosi?', 'hurmat'],
          ['5', '«toychoq» — qanday ma’no?', 'kichraytirish'],
          ['6', 'E’lonning zaruriy qismlari?', 'sarlavha, matn, e’lon beruvchi'],
          ['7', '«shavqat»ni to‘g‘ri yozing', 'shafqat'],
          ['8', '«quduq + ga»', 'quduqqa'],
          ['9', '«tog‘ + ga»', 'tog‘ga'],
          ['10', 'Tarjimayi hol qaysi uslubda yoziladi?', 'rasmiy uslub'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar (har biri 2 ball)',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Namunaviy javob'],
        rows: [
          ['«Baxtli bo‘ling!» o‘rniga ikki ifoda yozing.', 'Toleyingiz baland bo‘lsin! Iqbolingiz ziyoda bo‘lsin!'],
          ['«yosh» so‘zining ikki ma’nosida gap tuzing.', 'U o‘n yoshda. Ko‘zidan yosh oqdi.'],
          ['«uy, toy, Bobur» so‘zlariga mos qo‘shimcha qo‘shing.', 'uycha, toychoq, Boburjon'],
          ['«bulog‘i, qishloqqa» so‘zlarida o‘zgarish qayerda?', 'bulog‘i — asosda; qishloqqa — qo‘shimchada'],
          ['«dadam, ukajonim» so‘zlarini rasmiy uslubga o‘tkazing.', 'otam, ukam'],
        ],
      },
    },
    {
      title: '3-qism. E’lon yozish (5 ball)',
      emoji: '📣',
      text: 'Maktabingizdagi kitob ko‘rgazmasi haqida e’lon yozing.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Sarlavha bor va e’tiborni tortadi', '1'],
          ['Tadbir nomi, vaqti va joyi aniq', '2'],
          ['E’lon beruvchi ko‘rsatilgan', '1'],
          ['Imlo va tinish belgilari to‘g‘ri', '1'],
        ],
      },
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Mezonlar tavsiya sifatida berilgan.' },
    },
    {
      title: 'Ish yakunida',
      emoji: '🔍',
      text: 'Javoblarni tekshiring: har bir gap oxirida tinish belgisi bormi? F/V, Q/G‘ va J yozilishiga qarang.',
      memo: { e: '👥', t: 'Sinfda', d: 'Ustoz bilan javoblarni birga ko‘rib chiqing.' },
    },
  ],

  /* ───────────── 78-dars. San’at. Atamalar lug‘ati ───────────── */
  'ot5-78': [
    {
      title: 'San’at',
      emoji: '🎭',
      text: 'Yangi bob: «San’at». Rasmlarda qanday san’at turlari aks etgan? Qaysi biri sizga ko‘proq yoqadi? San’at hayotimizga qanday ta’sir qiladi?',
      memo: { e: '💡', t: 'San’at turlari', d: 'Musiqa, tasviriy san’at, teatr, kino, raqs, amaliy san’at (kulolchilik, gilamdo‘zlik), sirk.' },
    },
    {
      title: 'Cholg‘u nomlari imlosi',
      emoji: '🎻',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'rubop', good: 'rubob' },
          { bad: 'piyanina', good: 'pianino' },
          { bad: 'rayal', good: 'royal' },
          { bad: 'do‘mbara', good: 'do‘mbira' },
        ],
      },
    },
    {
      title: 'San’at vakillari',
      emoji: '🎨',
      table: {
        head: ['Kim?', 'Vazifasi'],
        rows: [
          ['baxshi', 'dostonlar kuylaydi'],
          ['kulol', 'loydan buyumlar yasaydi'],
          ['adib', 'badiiy asar yozadi'],
          ['gilamdo‘z', 'gilam to‘qiydi'],
          ['bastakor', 'musiqa bastalaydi'],
          ['musavvir', 'rasm chizadi'],
          ['aktyor', 'rol ijro etadi'],
          ['dirijyor', 'musiqiy asar ijrosi uyg‘unligini ta’minlaydi'],
        ],
      },
    },
    {
      title: 'Atamalar lug‘ati qanday tuziladi?',
      emoji: '📖',
      steps: [
        { e: '1', t: 'Soha tanlang', d: 'masalan, musiqa yoki teatr' },
        { e: '2', t: 'Atamalarni to‘plang', d: '8–10 ta so‘z' },
        { e: '3', t: 'Alifbo tartibi', d: 'so‘zlarni tartiblang' },
        { e: '4', t: 'Izoh yozing', d: 'qisqa va aniq' },
      ],
    },
    {
      title: 'Namuna: musiqa atamalari',
      emoji: '🎼',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['bastakor', 'kuy yaratuvchi'],
          ['dirijyor', 'orkestrni boshqaruvchi'],
          ['doston', 'baxshi kuylaydigan katta she’riy asar'],
          ['nota', 'kuyni yozish belgilari'],
          ['orkestr', 'birga chaladigan sozandalar jamoasi'],
          ['rubob', 'torli cholg‘u asbobi'],
        ],
      },
      memo: { e: '✍️', t: 'Topshiriq', d: 'Dor, mashq, sulola, langar, muvozanat so‘zlari asosida dorbozlik haqida kichik matn yozing.' },
    },
  ],

  /* ───────────── 79-dars. «Qiziqarli tomoshalar» ───────────── */
  'ot5-79': [
    {
      title: 'Sirk va teatr',
      emoji: '🎪',
      text: 'Sirk haqida nimalarni bilasiz? Sirk tomoshasi va spektaklning qanday farqi bor?',
    },
    {
      title: '«Qiziqarli tomoshalar» (Kichkintoy ensiklopediyasidan)',
      emoji: '🤹',
      text: 'Sirk odatda yumaloq arenali, baland gumbazli binoda bo‘ladi. Akrobatlar sim ustida yuradi, o‘rgatilgan hayvonlar tomosha ko‘rsatadi, masxarabozlar hammani kuldiradi, jonglyorlar buyumlarni otib tutadi. Teatrda aktyorlardan tashqari rejissyor, rassom, liboschi, grimchi, chiroq ustalari ishlaydi. Qadimda aktyorlar niqob taqqan. Qo‘g‘irchoq va soyalar teatri ham bor.',
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['gumbaz', 'qubba shaklidagi tom'],
          ['jonglyor', 'narsalarni otib, qayta tutib oluvchi artist'],
          ['liboschi', 'spektakl uchun libos tikuvchi'],
          ['niqob', 'yuzga tutiladigan narsa'],
          ['rol', 'aktyor sahnada ijro etadigan obraz'],
          ['rejissyor', 'asarni sahnalashtiruvchi rahbar'],
          ['halqa', 'aylana shaklidagi buyum'],
          ['grimchi', 'aktyor qiyofasini o‘zgartiruvchi'],
        ],
      },
    },
    {
      title: 'Teatrda kim nima qiladi?',
      emoji: '🎭',
      table: {
        head: ['Kim?', 'Vazifasi'],
        rows: [
          ['yozuvchi', 'asar yozadi'],
          ['rejissyor', 'rollarni taqsimlaydi, repetitsiya o‘tkazadi'],
          ['aktyor', 'rol ijro etadi'],
          ['rassom', 'sahna bezaklari va liboslarni chizadi'],
          ['liboschi', 'kiyim tikadi'],
          ['chiroqchi', 'sahnani yoritadi'],
          ['bastakor', 'spektakl uchun musiqa yozadi'],
        ],
      },
    },
    {
      title: 'To‘g‘rimi, noto‘g‘rimi?',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Avvallari teatr aktyorlari niqob taqqan.', good: 'To‘g‘ri' },
          { bad: 'Teatrda aktyorlar rollarni taqsimlab, repetitsiya o‘tkazadi.', good: 'Noto‘g‘ri — buni rejissyor qiladi' },
          { bad: 'Rassom sahna bezaklari va liboslarni chizadi.', good: 'To‘g‘ri' },
          { bad: 'Teatrlarda qo‘g‘irchoqlar ham «rol o‘ynaydi».', good: 'To‘g‘ri' },
        ],
      },
    },
    {
      title: 'Nega niqob taqishgan?',
      emoji: '🎭',
      text: 'Niqob tomoshabinlarga qahramon qanday ekanini — rahmdil yoki jahldor, quvnoq yoki g‘amginligini — tushunishga yordam bergan. Hozir aktyorlar rollarni niqobsiz ijro etadi.',
      memo: { e: '🏠', t: 'Uyda teatr', d: 'Qiziqarli hikoya tanlang, rollarni taqsimlang, libos tayyorlang — tomoshabinlar oila a’zolaringiz bo‘ladi.' },
    },
  ],

  /* ───────────── 80-dars. X va H ───────────── */
  'ot5-80': [
    {
      title: 'X yoki H?',
      emoji: '🔤',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'xayrat', good: 'hayrat' },
          { bad: 'xavo', good: 'havo' },
          { bad: 'habar', good: 'xabar' },
          { bad: 'xikoya', good: 'hikoya' },
          { bad: 'qaxramon', good: 'qahramon' },
          { bad: 'xaqiqiy', good: 'haqiqiy' },
          { bad: 'hayr', good: 'xayr' },
          { bad: 'yahshi', good: 'yaxshi' },
        ],
      },
    },
    {
      title: 'Qayerda hosil bo‘ladi?',
      emoji: '👄',
      rule: 'X tovushi og‘izda (kichik tilda), h esa bo‘g‘izda hosil bo‘ladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 42-bet)',
      cards: [
        { e: '👅', t: 'X', d: 'kichik tilda: xabar, yaxshi, xayr' },
        { e: '🫁', t: 'H', d: 'bo‘g‘izda: havo, hikoya, mehnat' },
      ],
    },
    {
      title: 'Bo‘g‘indagi qonuniyat',
      emoji: '📌',
      tree: {
        root: 'Bir bo‘g‘inda',
        branches: [
          { e: '🅴', t: 'e dan keyin — ko‘pincha h', d: 'meh-mon, deh-qon, eh-tiyot', ex: ['mehr', 'sehr', 'chehra', 'mehribon'] },
          { e: '🅸', t: 'i dan keyin — ko‘pincha x', d: 'ix-tiyor, ix-los, ix-tiro', ex: ['ixcham', 'mix', 'six', 'pix'] },
        ],
      },
    },
    {
      title: 'To‘g‘ri shaklini tanlaymiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'xodisa', good: 'hodisa' },
          { bad: 'xarakat', good: 'harakat' },
          { bad: 'xar hil', good: 'har xil' },
          { bad: 'saxna', good: 'sahna' },
          { bad: 'mexnat', good: 'mehnat' },
          { bad: 'tehnika', good: 'texnika' },
          { bad: 'mahsus', good: 'maxsus' },
          { bad: 'hilma-hil', good: 'xilma-xil' },
        ],
      },
    },
    {
      title: 'Matnni to‘ldiramiz',
      emoji: '🖼️',
      text: 'San’at inson mehnati, aql-idroki bilan yaratilgan ijod mahsulidir. San’at asarida shaxsning o‘ziga xos iste’dodi namoyon bo‘ladi. San’at dunyoni ma’naviy anglashning maxsus turidir. U hozirgi davrga qadar insoniyat taraqqiyoti bilan bog‘liq holda rivojlanib kelgan.',
      memo: { e: '💡', t: 'Kuzating', d: 'mehnati, mahsuli, shaxs, hozirgi, holda — h; xos, maxsus — x. Shubha bo‘lsa, imlo lug‘atiga qarang.' },
    },
  ],
};
