/* 7-sinf Ona tili — 86–90-darslar (darslik: «Ona tili 7», RTM, 2022, 178–189-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan. Uyga vazifa yo‘q. */

export const OT7_D18 = {
  /* ───────────── 86-dars. Esselar tahlili va tahriri. Mustahkamlash ───────────── */
  'ot7-86': [
    {
      title: 'Esselar tahlili',
      emoji: '📝',
      text: 'O‘zingiz qatnashgan marosim haqida 120–180 so‘zli esse yozgan edingiz. Endi uni sinfda o‘qiymiz va tahrir qilamiz.',
      steps: [
        { e: '1', t: 'O‘qish', d: 'Har kim o‘z essesini o‘qiydi.' },
        { e: '2', t: 'Savollar', d: 'Sinfdoshlar aniqlashtiruvchi savol beradi.' },
        { e: '3', t: 'Tuzilish', d: 'Kirish, tayyorgarlik, borishi, xulosa — bormi?' },
        { e: '4', t: 'Qayta yozish', d: 'Asosli taklif va e’tirozlarni hisobga olib.' },
      ],
    },
    {
      title: 'Tekshiruv varaqasi',
      emoji: '✅',
      table: {
        head: ['Savol', 'Ha / Yo‘q'],
        rows: [
          ['Marosim nomi, joyi, vaqti aytilganmi?', ''],
          ['Tayyorgarlik alohida xatboshida berilganmi?', ''],
          ['Voqealar o‘tgan zamonda bayon qilinganmi?', ''],
          ['His-tuyg‘ular va xulosa bormi?', ''],
          ['Tasviriy so‘zlar ishlatilganmi?', ''],
          ['Imlo va tinish belgilari to‘g‘rimi?', ''],
        ],
      },
    },
    {
      title: 'Ko‘chirma gapga aylantiramiz',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['O‘zlashtirma gap', 'Ko‘chirma gap'],
        rows: [
          { bad: 'Emma O‘zbekistonga birinchi marta kelayotganini aytdi.', good: 'Emma: «O‘zbekistonga birinchi marta kelyapman», – dedi.' },
          { bad: 'Shayxzoda Navoiy g‘azal mulkining sultoni ekanini ta’kidladi.', good: '«Navoiy — g‘azal mulkining sultoni», – deb ta’kidladi Shayxzoda.' },
          { bad: 'Ustozimiz Eynshteyn ham maktabda qiynalganini aytdi.', good: 'Ustozimiz aytdi: «Eynshteyn ham maktabda qiynalgan».' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: '«Eynshteyn maktabda ikkichi bo‘lgan» degan gap — mashhur afsona. Aslida u matematikadan a’lochi bo‘lgan.' },
    },
    {
      title: 'Ko‘p nuqtani qayerga qo‘yamiz?',
      emoji: '💭',
      sents: {
        items: [
          { s: 'Agar ertaga yomg‘ir yog‘masa{...|tugallanmagan fikr}' },
          { s: 'Bilmadim{...|ikkilanish} balki{...|ikkilanish} ertaga aytarman.' },
          { s: 'Qani endi yoz tezroq kelsa{...|orzu}' },
        ],
      },
    },
  ],

  /* ───────────── 87-dars. Oliy Majlis. «Parlament nima?» ───────────── */
  'ot7-87': [
    {
      title: 'Oliy Majlis',
      emoji: '🏛️',
      art: 'vatan',
      text: 'Bu mavzuda davlat boshqaruvi, parlamentning o‘rni, nuqtali vergul va rasmiy uslubni o‘rganamiz.',
      memo: { e: '🤔', t: 'Faraz qiling', d: 'Siz deputatsiz. Qaysi muammoni birinchi hal qilardingiz? Nega?' },
    },
    {
      title: '«Parlament nima?»',
      emoji: '🗳️',
      text: 'Huquqshunos Abduqahhor Rahimov maqolasi bayoni: demokratik davlatda hokimiyat manbai — xalq. Hamma birdaniga davlatni boshqara olmaydi, shuning uchun odamlar saylovda o‘zlari ishongan kishilarga ovoz beradi. Saylanganlar xalq nomidan qonunlar chiqaradi; yaxshi ishlamasa, xalq boshqa odamni saylashi mumkin.',
      cards: [
        { e: '🗳️', t: 'Saylov', d: 'Ota-onamiz ham ovoz berib, boshqaruvda qatnashadi.' },
        { e: '📜', t: 'Qonun', d: 'Hamma uchun majburiy rasmiy qoida.' },
        { e: '🏛️', t: 'Parlament', d: 'O‘zbekistonda — Oliy Majlis.' },
      ],
    },
    {
      title: 'Oliy Majlis tarkibi',
      emoji: '👥',
      compare: {
        plain: true,
        labels: ['Palata', 'A’zolar'],
        rows: [
          { bad: 'Qonunchilik palatasi', good: '150 nafar deputat' },
          { bad: 'Senat', good: 'senatorlar (hozir 65 nafar)' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda «100 senator, jami 250 kishi» deyilgan. 2023-yilgi yangi Konstitutsiyadan keyin Senat 65 a’zodan iborat qilib qisqartirildi: hududlardan 4 tadan saylanadi, 9 nafarini Prezident tayinlaydi.' },
    },
    {
      title: 'Qonunchilik atamalari',
      emoji: '📚',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['Deputat', 'vakolatli davlat organiga saylangan kishi, vakil'],
          ['Senator', 'oliy davlat organi — Senat a’zosi'],
          ['Qonun', 'hamma uchun majburiy rasmiy qoida'],
          ['Saylov', 'ovoz berish orqali organlarni tashkil etish'],
          ['Parlament', 'oliy vakillik va qonunchilik organi'],
          ['Davlat', 'fuqarolar huquqini himoya qiluvchi mustaqil mamlakat'],
        ],
      },
    },
    {
      title: 'To‘g‘ri yoki noto‘g‘ri xulosa?',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'Deputatlar davlatni o‘z xohishicha boshqaradi.', good: 'Ular odamlarning istaklariga qarab, xalq nomidan boshqaradi.' },
          { bad: 'Oliy Majlis 150 kishidan iborat.', good: 'Ikki palata: Qonunchilik palatasi va Senat.' },
          { bad: 'Prezident deputatlar ishini boshqaradi.', good: 'Matnga ko‘ra Prezident ularning ishiga aralasha olmaydi.' },
        ],
      },
    },
  ],

  /* ───────────── 88-dars. Nuqtali vergul ───────────── */
  'ot7-88': [
    {
      title: 'Nuqtali vergul',
      emoji: '📑',
      rule: 'Reja, qaror, farmon, buyruq, qonun kabi rasmiy hujjatlardagi tasniflovchi bandlar oxirida nuqtali vergul qo‘yiladi. Oxirgi bandda esa nuqta qo‘yiladi.',
      doc: {
        title: 'Namuna (Konstitutsiya moddasi tuzilishida)',
        text: 'Qonunchilik palatasining mutlaq vakolatlariga: 1) Spiker va uning o‘rinbosarlarini saylash; 2) o‘z faoliyatini tashkil etish bilan bog‘liq qarorlar qabul qilish; 3) ichki va tashqi siyosat masalalari yuzasidan qarorlar qabul qilish kiradi.',
        from: 'Darslikdagi 79-modda asosida qisqartirildi',
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda Konstitutsiyaning eski tahriri moddalari keltirilgan. 2023-yilgi yangi tahrirda modda raqamlari va mazmuni o‘zgargan — aniq matnni lex.uz dan oling.' },
    },
    {
      title: 'Nuqtali vergul qo‘ying',
      emoji: '✏️',
      sents: {
        title: 'Tanlov shartlari',
        items: [
          { s: '1) ishtirokchilar — 7-sinf o‘quvchilari{;|nuqtali vergul}' },
          { s: '2) ijodiy ish — she’r, hikoya yoki esse{;|nuqtali vergul}' },
          { s: '3) hajmi — bir sahifadan oshmasin{;|nuqtali vergul}' },
          { s: '4) ishlar 10-noyabrgacha qabul qilinadi{.|oxirgi band — nuqta}' },
        ],
      },
    },
    {
      title: 'Rasmiy va publitsistik uslub',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Rasmiy uslub', 'Publitsistik uslub'],
        rows: [
          { bad: 'bajariladi, belgilanadi, kafolatlanadi', good: 'so‘zlashmoqda, bormoqdamiz, namoyish etilyapti' },
          { bad: 'so‘zlar o‘z ma’nosida', good: 'ta’sirchan so‘zlar, maqollar' },
          { bad: 'bajaruvchi noma’lum', good: 'ritorik so‘roq, undalma' },
          { bad: 'qat’iy qolip', good: 'erkin, jonli bayon' },
        ],
      },
      memo: { e: '💡', d: 'Ikkalasiga umumiy: gaplar aniq, tushunarli; soha atamalari ishlatiladi.' },
    },
    {
      title: 'Rasmiydan publitsistikka',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Rasmiy', 'Publitsistik'],
        rows: [
          { bad: 'Har bir shaxs davlat organlariga ariza, taklif va shikoyat bilan murojaat qilish huquqiga ega.', good: 'Bilasizmi, bosh qomusimizga ko‘ra har birimiz davlat idoralariga ariza, taklif va shikoyat bilan murojaat qilishimiz mumkin!' },
          { bad: 'Arizalar qonunda belgilangan muddatlarda ko‘rib chiqilishi shart.', good: 'Fuqarolardan kelgan arizalar esa o‘z vaqtida ko‘rib chiqilishi shart ekanligi alohida ta’kidlangan.' },
        ],
      },
    },
  ],

  /* ───────────── 89-dars. Matn asosida topshiriqlar. Lug‘atlar ───────────── */
  'ot7-89': [
    {
      title: 'Xalq — hokimiyat manbai',
      emoji: '📜',
      text: 'Konstitutsiyada xalq davlat hokimiyatining birdan bir manbai ekani belgilangan. Hokimiyat faqat Konstitutsiya va qonunlar vakolat bergan idoralar tomonidan amalga oshiriladi.',
      compare: {
        plain: true,
        labels: ['Rasmiy matn (Konstitutsiya)', 'Publitsistik matn'],
        rows: [
          { bad: 'faqat darak gaplar', good: 'so‘roq, undov gaplar ham bor' },
          { bad: 'so‘zlar o‘z ma’nosida', good: '«Keling», «albatta», «negaki» kabi murojaat va ta’kidlar' },
          { bad: 'atamalar: hokimiyat, vakolat', good: 'oddiy so‘zlar: biz, hammamiz' },
        ],
      },
    },
    {
      title: 'Lug‘at bilan ishlaymiz',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['muvoziy', 'barobar, teng, parallel'],
          ['vakolat', 'biror ishni qilish huquqi'],
          ['manba', 'kelib chiqish joyi, asos'],
          ['xilof', 'zid, qarshi'],
          ['qomus', 'ensiklopediya; bosh qomus — Konstitutsiya'],
        ],
      },
    },
    {
      title: '«Tovar» — o‘zbekcha so‘z',
      emoji: '📦',
      text: 'Orif Tolib fikri bayoni: ko‘pchilik «tovar»ni ruscha deb o‘ylaydi, aslida u turkiy so‘z. Mahmud Koshg‘ariy lug‘atida «tavar» — mol, mato ma’nosida keladi. So‘z turkiy tillardan rus, bolgar, chex, polyak tillariga o‘tgan.',
      memo: { e: '🐑', d: 'Avval «chorva moli», keyin har qanday boylik ma’nosini olgan. Lotincha «caput» (bosh) dan kelgan «kapital» ham chorva boshi sanog‘iga borib taqaladi.' },
    },
    {
      title: '«Kechqurun»dagi «qurun»',
      emoji: '🌆',
      text: 'Eshqobil Shukur kuzatishi bayoni: «qurun» qadimgi tilda «vaqt» ma’nosini bergan. Navoiy asarlarida bu so‘z alohida ham uchraydi. Demak, «kechqurun» — «kechki vaqt».',
      morph: {
        items: [
          { parts: [{ t: 'kech', l: 'kech' }, { t: 'qurun', c: 'rose', l: 'vaqt' }], d: 'kechki vaqt' },
        ],
      },
    },
  ],

  /* ───────────── 90-dars. E’lon matnini yaratish ───────────── */
  'ot7-90': [
    {
      title: 'Nigoraning tanlovi',
      emoji: '🌟',
      art: 'afisha',
      text: 'Nigora 7-sinflar o‘rtasida «Mening iste’dodim» tanlovini o‘tkazmoqchi. Ijodiy ishlar 10-oktyabrdan 10-noyabrgacha «Yosh adabiyotshunoslar» to‘garagi xonasida soat 10:00 dan 14:00 gacha qabul qilinadi, g‘olib 15-noyabrda e’lon qilinadi. Endi e’lon yozish kerak!',
    },
    {
      title: 'E’longa qo‘yiladigan talablar',
      emoji: '📌',
      cards: [
        { e: '📅', t: 'Vaqt va joy', d: 'Tadbir yoki tanlov qachon, qayerda?' },
        { e: '🎯', t: 'Mavzu', d: 'Tanlov nima haqida?' },
        { e: '📋', t: 'Shartlar', d: 'Kim, qanday qatnashadi?' },
        { e: '🏫', t: 'Tashkilotchi', d: 'Nomi yoki manzili.' },
      ],
    },
    {
      title: 'E’lonlardagi kamchiliklar',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['E’lon', 'Nima yetishmaydi?'],
        rows: [
          { bad: '1-e’lon: rasmlar tanlovi', good: 'ishtirokchilar yoshi, aloqa manzili' },
          { bad: '2-e’lon: videoroliklar tanlovi', good: 'qaysi qurilmada olish, yosh cheklovi' },
          { bad: '3-e’lon: masofaviy kurslar', good: 'manzil, oylik to‘lov, aniq sana' },
        ],
      },
      memo: { e: '💡', d: 'E’lon dizayni ham muhim: katta sarlavha, «Diqqat!» kabi chorlov so‘zlari.' },
    },
    {
      title: 'Namuna e’lon',
      emoji: '📣',
      doc: {
        title: 'DIQQAT! TANLOVGA CHORLAYMIZ!',
        text: '«Mening iste’dodim» tanlovi! Maktabimiz 7-sinf o‘quvchilarini o‘z iste’dodini ko‘rsatishga taklif etadi. Shartlar: she’r, hikoya, rasm yoki boshqa ijodiy ish taqdim etiladi; har bir o‘quvchi bitta ish topshiradi. Ishlar 10-oktyabrdan 10-noyabrgacha «Yosh adabiyotshunoslar» to‘garagi xonasida soat 10:00 dan 14:00 gacha qabul qilinadi. G‘olib 15-noyabrda e’lon qilinadi!',
        from: 'Darslikdagi ma’lumotlar asosida tuzilgan namuna',
      },
    },
    {
      title: '«Konstitutsiyamiz bilimdoni»',
      emoji: '🏆',
      text: 'Guruhlarda shu tanlov uchun e’lon yozing. Avval jadvalni to‘ldiring:',
      steps: [
        { e: '1', t: 'Nomi', d: 'Tanlov yoki tadbir nomi.' },
        { e: '2', t: 'Vaqt va joy', d: 'Qachon, qayerda o‘tadi?' },
        { e: '3', t: 'Maqsad va shartlar', d: 'Shartlarni nuqtali vergul bilan sanang.' },
        { e: '4', t: 'Tashkilotchi', d: 'Kim o‘tkazadi?' },
      ],
    },
  ],
};
