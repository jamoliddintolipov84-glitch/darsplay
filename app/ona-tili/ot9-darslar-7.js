/* 9-sinf Ona tili — VII bo‘lim «San’at» (darslik, 2025: 135–153-betlar). */

export const OT9_D7 = {
  /* ───────────── San’at turlari. «Musiqiy terapiya» ───────────── */
  'ot9-50': [
    {
      title: 'San’at turlari',
      emoji: '🎨',
      rule: 'Yaratilish maqsadi va foydalanish shakliga ko‘ra san’at ikkiga bo‘linadi. Badiiy san’at insonning kechinmalari, g‘oyalari va estetik qarashlarini ifodalaydi. Amaliy san’at kundalik buyumlarni bezash, ularni go‘zal qilishga yo‘naltirilgan.',
      tree: {
        root: 'San’at',
        branches: [
          { e: '🎭', t: 'Badiiy san’at', d: 'Go‘zallik va hissiyot uyg‘otadi.', ex: ['rassomchilik', 'haykaltaroshlik', 'musiqa', 'teatr', 'kino', 'raqs', 'adabiyot', 'xattotlik', 'miniatyura'] },
          { e: '🏺', t: 'Amaliy san’at', d: 'Buyumni foydali va go‘zal qiladi.', ex: ['zardo‘zlik', 'kulolchilik', 'gilamdo‘zlik', 'kashtachilik', 'ganchkorlik', 'pichoqchilik', 'do‘ppido‘zlik'] },
        ],
      },
    },
    {
      title: '«Musiqiy terapiya»',
      emoji: '🎼',
      text: 'Nigora Orzimurodova maqolasiga ko‘ra, musiqaning shifobaxsh xususiyati qadimdan ma’lum.',
      steps: [
        { e: '📖', t: 'Ibn Sino', d: '«Tib qonunlari»da yoqimli ohang og‘riqni yengillatishi, tushkun bemorni tinchlantirishini yozgan.' },
        { e: '🏛️', t: 'Arastu', d: 'Musiqaning shaxs shakllanishiga ijobiy ta’sirini qayd etgan.' },
        { e: '🎻', t: 'Mumtoz kuylar', d: '«Ushshoq», Bethoven, Motsart kuylari miyani tinch holatga keltiradi.' },
        { e: '🔊', t: 'Shovqinli musiqa', d: 'Matnga ko‘ra, yurak urishini tezlashtiradi, qon bosimini oshiradi.' },
      ],
    },
    {
      title: 'Davo yoki dard?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['🙂 To‘g‘ri tanlangan musiqa', '😣 Haddan tashqari baland musiqa'],
        rows: [
          { bad: 'Asabni tinchlantiradi', good: 'Yurak urishini tezlashtiradi' },
          { bad: 'Uyquni yaxshilaydi', good: 'Qon bosimini oshiradi' },
          { bad: 'Mehnat unumini oshiradi', good: 'To‘ydagi baland ovoz tinglovchiga ham, sozandaga ham zarar' },
        ],
      },
      rule: 'Musiqa to‘g‘ri tanlansa — davo, haddan tashqari baland va shovqinli bo‘lsa — dard.',
      ruleLabel: 'Xulosa',
    },
    {
      title: 'Muhokama savollari',
      emoji: '💬',
      cards: [
        { e: '🎯', t: 'Tanlov', d: 'Qaysi san’at turini o‘rganmoqchi bo‘lardingiz va nega?' },
        { e: '🗣️', t: 'Nutq', d: 'San’atkor uchun nutq madaniyati qanchalik muhim?' },
        { e: '🤖', t: 'SI', d: 'Sun’iy idrok san’at rivojiga qanday ta’sir qilmoqda?' },
      ],
    },
  ],

  /* ───────────── Nutq ravonligi ───────────── */
  'ot9-51': [
    {
      title: 'Nutq ravonligi',
      emoji: '🗣️',
      rule: 'Og‘zaki nutqda fikr yetishmasligi, tajribasizlik tufayli «yopishqoq», ma’nosiz birliklar qo‘llanadi. Ular nutqning sofligini buzadi, ulardan tiyilish kerak.',
      tree: {
        root: 'Nutq sofligini buzuvchilar',
        branches: [
          { e: '🦠', t: 'Parazit so‘zlar', d: 'O‘z ma’nosida ishlatilmaydi.', ex: ['xo‘sh', 'haligi', 'anaqa', 'demak', 'anavi'] },
          { e: '〰️', t: 'Ma’nosiz birliklar', d: 'Fikr uzilgan joyni to‘ldiradi.', ex: ['eee', 'imm', 'mmm', 'haa'] },
          { e: '🚫', t: 'Varvar so‘zlar', d: 'O‘rinsiz o‘zlashma.', ex: ['tak shto', 'davay', 'uje'] },
        ],
      },
    },
    {
      title: 'Tozalaymiz',
      emoji: '🧹',
      compare: {
        rows: [
          { bad: 'Chingizxon, haa, Samarqand, Buxoro, haa, Xivani egallashda shafqatsiz bo‘ldi.', good: 'Chingizxon Samarqand, Buxoro va Xivani egallashda shafqatsiz bo‘ldi.' },
          { bad: 'Anavi, haligi, dandon sopli pichog‘ingiz sinib qolibdi.', good: 'Dandon sopli pichog‘ingiz sinib qolibdi.' },
          { bad: 'Davay, uje boshlaymiz, tak shto vaqt yo‘q.', good: 'Qani, boshlaymiz, vaqt kam qoldi.' },
        ],
      },
    },
    {
      title: 'Ravonlikni baholash mezoni',
      emoji: '📏',
      table: {
        head: ['Mezon', '3 ball', '2 ball', '1 ball'],
        rows: [
          ['Parazit so‘zlar', 'umuman yo‘q', '1–3 o‘rinda', '4–6 o‘rinda'],
          ['Ma’nosiz birliklar', 'nutq ravon', '1–3 marta uzildi', '4–6 marta uzildi'],
          ['Varvar so‘zlar', 'umuman yo‘q', '1–3 o‘rinda', '4–6 o‘rinda'],
        ],
      },
      memo: { e: '🎤', d: 'Mashq: «Musiqiy terapiya» bo‘yicha xulosangizni 1–2 daqiqada ayting. Sinfdoshlaringiz jadval bo‘yicha baholasin.' },
    },
    {
      title: 'Fakt yoki fikr?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Fakt (tekshirsa bo‘ladi)', 'Fikr (shaxsiy baho)'],
        rows: [
          { bad: 'Petrovskiy murakkab amaliyotlarda sokin musiqa eshitgan.', good: 'Mumtoz kuylar zamonaviy musiqadan ustundir.' },
          { bad: 'G‘azabni musiqa sadolari bilan davolashgan.', good: 'Musiqa — eng kuchli san’at turi.' },
        ],
      },
      memo: { d: 'Fikrni bildiruvchi belgilar: «ustun», «eng», «yaxshiroq», «menimcha». Fakt raqam, ism, sana, voqeaga tayanadi.' },
    },
  ],

  /* ───────────── Ohang, to‘xtam va yuz ifodasi ───────────── */
  'ot9-52': [
    {
      title: 'Ohang, to‘xtam va yuz ifodasi',
      emoji: '🎭',
      rule: 'Og‘zaki nutq mazmuniga ohang, to‘xtam, yuz ifodasi ham ta’sir qiladi. Ohangning ko‘tarilishi yoki pasayishi taajjub, buyruq, norozilik kabi hislarni ifodalaydi.',
      compare: {
        plain: true,
        labels: ['Yumshoq ohang', 'Istehzoli, keskin ohang'],
        rows: [{ bad: '«Yaxshi bo‘pti!» — rozilik 🙂', good: '«Yaxshi bo‘pti!» — norozilik, kinoya 😒' }],
      },
    },
    {
      title: 'Nutq vositalari',
      emoji: '🎚️',
      cards: [
        { e: '⏩', t: 'Tez nutq', d: 'Hayajon, shoshilish' },
        { e: '🐢', t: 'Sekin nutq', d: 'Jiddiylik, o‘ychanlik yoki tushkunlik' },
        { e: '⏸️', t: 'To‘xtam', d: 'Hayrat, noaniqlik, pushaymonlik' },
        { e: '🔊', t: 'Baland ovoz', d: 'G‘azab yoki hayajon' },
        { e: '🙂', t: 'Jilmayish', d: 'Mamnunlik, yaqinlik yoki kinoya' },
        { e: '😑', t: 'Yuz ifodasi', d: 'Norozilik, charchoq, mamnunlik' },
      ],
    },
    {
      title: '«Sen keldingmi?» — uch ma’no',
      emoji: '🔁',
      sents: {
        items: [
          { s: '{Sen keldingmi?!|hayrat, yuqori ohang → quvonch}' },
          { s: '{Sen keldingmi.|sovuq, past ohang → befarqlik}' },
          { s: '{Sen keldingmi?!|achchiq, baland → g‘azab}' },
        ],
      },
    },
    {
      title: 'Yozuvda ohangni tinish belgisi beradi',
      emoji: '✒️',
      compare: {
        labels: ['Talaffuz', 'Yozuv'],
        rows: [
          { bad: 'Senga ishongandim [pauza] lekin... barbod qilding [keskin]', good: 'Senga ishongandim, lekin sen barchasini barbod qilding!' },
          { bad: 'Voy [hayrat] bu juda ajoyib sovg‘a', good: 'Voy, bu juda ajoyib sovg‘a!' },
          { bad: 'Ha [tan olish] men aybdorman', good: 'Ha, men aybdorman, lekin meni tushun.' },
        ],
      },
    },
    {
      title: 'Ikki xil ohangda ayting',
      emoji: '🎤',
      compare: {
        plain: true,
        labels: ['Gap', 'Ikki ma’no'],
        rows: [
          { bad: '«Ha, sen haqsan.»', good: 'rozilik / kinoya' },
          { bad: '«Barakalla!»', good: 'maqtov / masxara' },
          { bad: '«Bo‘ldi, endi yetar.»', good: 'charchoq / g‘azab' },
          { bad: '«Men faqat yordam bermoqchi edim.»', good: 'xafalik / uzr' },
        ],
      },
    },
  ],

  /* ───────────── Xayriddin Sulton. «Navoiy — 30» ───────────── */
  'ot9-53': [
    {
      title: 'Xayriddin Sulton. «Navoiy — 30»dan',
      emoji: '🎭',
      text: 'Muallif talabalik yillarini eslaydi: antik adabiyot o‘qituvchisi Viloyat Fayziyeva talabalarni «Shoh Edip» spektakliga taklif qiladi.',
      steps: [
        { e: '1', t: 'Birinchi taklif', d: 'Talabalar shanbani futbol va oshga almashtiradi. Ustoz koyimaydi.' },
        { e: '2', t: 'Ikkinchi taklif', d: '25 talabadan faqat 3 qiz boradi.' },
        { e: '3', t: 'Uchinchi taklif', d: '«Teatr, galereya, muzeyni ko‘rmay qanday ziyoli bo‘lasiz?»' },
        { e: '★', t: 'Natija', d: 'Shukur Burhon o‘yinini ko‘rib, «butunlay boshqa odam» bo‘lib chiqadilar; teatr shaydosiga aylanadilar.' },
      ],
    },
    {
      title: 'G‘oya',
      emoji: '💡',
      rule: 'Haqiqiy ustoz o‘quvchini majburlamaydi, balki sabr va ishonch bilan go‘zallikka yetaklaydi. San’at insonni ichdan o‘zgartiradi.',
      ruleLabel: 'Asosiy fikr',
      compare: {
        plain: true,
        labels: ['Talabalar — avval', 'Talabalar — keyin'],
        rows: [{ bad: 'O‘yinqaroq, beparvo, bahona qidiruvchi', good: 'Teatr shaydosi, o‘zgargan, minnatdor' }],
      },
      memo: { e: '👩‍🏫', t: 'Muallim', d: 'Talabchan, sabrli, mehribon, millatparvar.' },
    },
    {
      title: 'Iboralar va sinonimlari',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Ustozning gapidan keyin {ruhim yengillashdi|yengil tortdim}.' },
          { s: 'O‘sha kun hech {yodimdan ko‘tarilmaydi|esdan chiqmaydi}.' },
          { s: 'Uyalganimdan {bo‘yin egdim|boshimni egdim}.' },
          { s: 'Ustozni {kuchli o‘y-tashvish bosdi|g‘am bosdi}.' },
        ],
      },
    },
  ],

  /* ───────────── Qo‘shma gapda tinish belgilari ───────────── */
  'ot9-54': [
    {
      title: 'Qo‘shma gapda tinish belgilari',
      emoji: '✒️',
      tree: {
        root: 'Qismlar qanday bog‘langan?',
        branches: [
          { e: '🔗', t: 'Bog‘lovchi, vosita (ammo, chunki, -sa)', d: 'Vergul.' },
          { e: '➕', t: '«va», «hamda»', d: 'Belgi qo‘yilmaydi.' },
          { e: '🎵', t: 'Bog‘lovchisiz', d: 'Vergul, tire yoki ikki nuqta.' },
        ],
      },
    },
    {
      title: 'Vergul',
      emoji: '❜',
      rule: 'Qismlar bir paytda yoki ketma-ket voqealarni ifodalasa, shuningdek bog‘lovchi yoki vosita bilan bog‘lansa, vergul qo‘yiladi.',
      sents: {
        items: [
          { s: 'Kuz keldi{,|ketma-ketlik} yig‘im-terim boshlandi.' },
          { s: 'Siz yashirdingiz{, ammo|bog‘lovchi} men yashirmayman.' },
          { s: 'Kim izlansa{,|-sa vositasi} albatta, maqsadiga erishadi.' },
        ],
      },
    },
    {
      title: 'Tire va ikki nuqta',
      emoji: '➖',
      compare: {
        plain: true,
        labels: ['Tire — o‘xshatish, zidlash, shart, natija', 'Ikki nuqta — izoh, sabab'],
        rows: [
          { bad: 'Hamal keldi — amal keldi.', good: 'Bizning qarorimiz shu: hasharda barchamiz qatnashamiz.' },
          { bad: 'Davlat tinch — sen tinch.', good: 'Urilmoq ham foyda: katta tajriba hosil qilasiz.' },
          { bad: 'Soni ko‘p — salmog‘i yo‘q.', good: 'Sodiqjon to‘xtadi: orqasidan kimdir kelayotgan edi.' },
        ],
      },
      memo: { e: '🔑', d: 'Ikki nuqta o‘rniga «ya’ni» yoki «chunki» qo‘yib ko‘ring. Ma’no saqlansa — ikki nuqta.' },
    },
    {
      title: 'Teatr haqida hikmatlar',
      emoji: '🎭',
      sents: {
        items: [
          { s: 'Teatr hayotga ta’sir ko‘rsatishi uchun turmushdan kuchliroq bo‘lishi kerak{:|izoh} teatr fidoyilikni talab qiladi. (F. Kafka)' },
          { s: 'Aktyor tomoshabinlar qatori teatrni tark etmaydi {—|izoh} sahnadagi hayot uning xayolida davom etadi. (M. Uyg‘ur)' },
        ],
      },
      memo: { e: '🏛️', d: 'Behbudiy teatrni «ibratxona» deb atagan: unda ko‘zlilar ko‘rib, quloqlilar eshitib ta’sirlanadi.' },
    },
  ],

  /* ───────────── «Ming pari va bir surat» ───────────── */
  'ot9-55': [
    {
      title: '«Ming pari va bir surat»',
      emoji: '🖼️',
      text: 'Talant Bek (Oyina.uz) maqolasi rassom Lekim Ibrohimov ijodi haqida: Samarqand miniatyurasi ilhomini tarbiyalagan, Toshkent ulg‘aytirgan, Florensiyada dunyoga tanilgan.',
      facts: [
        { n: '🥇', l: 'Florensiya biyennalesida oltin medal olgan birinchi o‘zbek rassomi' },
        { n: '8 × 66 m', l: 'megapolotno o‘lchami' },
        { n: '528 m²', l: 'Ginnes rekordlar kitobiga kiritilgan' },
      ],
    },
    {
      title: 'Asosiy fikr',
      emoji: '💡',
      rule: 'Chin ijodkor uchun chegara yo‘q, ammo millat ruhi bor. Lekim Ibrohimov Sharq rassomchiligiga yangi nafas olib kirdi va san’atning bozordan ustunligini ko‘rsatdi.',
      ruleLabel: 'G‘oya',
      memo: { d: '«Ming pari va bir surat» ko‘rgazmasi «Ming bir kecha» ertaklari va Afrosiyob devoriy suratlarini eslatadi.' },
    },
    {
      title: 'Atamalar',
      emoji: '🔤',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['syurrealizm, kubizm, modernizm', 'tasviriy san’at oqimlari'],
          ['polotno, megapolotno', 'yirik hajmli rangtasvir asari'],
          ['biyennale', 'har ikki yilda o‘tkaziladigan xalqaro ko‘rgazma'],
          ['Afrosiyob', 'Samarqand yaqinidagi qadimiy shahar xarobalari'],
          ['Pegas', 'afsonalardagi qanotli oq ot'],
          ['boshkent', 'poytaxt'],
        ],
      },
    },
    {
      title: 'Sifatlarning ma’no guruhlari',
      emoji: '🏷️',
      sents: {
        items: [
          { s: '{eng qisqa|hajm-o‘lchov} vaqt, {go‘zal|xususiyat} «Devon», {qadimiy|xususiyat} madaniyat' },
          { s: '{oq|rang-tus} ot, {ilohiy|xususiyat} farishtalar' },
        ],
      },
      memo: { e: '💬', d: '«Sportda baland sakrab Ginnesga kirish mumkin, san’atda-chi?!» — muallif san’atda rekordga erishish ancha qiyin ekanini ta’kidlaydi.' },
    },
  ],

  /* ───────────── Tadbir rejasi va tushuntirish xati ───────────── */
  'ot9-56': [
    {
      title: 'Tadbir rejasi',
      emoji: '🗓️',
      rule: 'Tadbir rejasi — tadbirning tuzilishi va mazmunini ifodalaydigan hujjat. Unda amalga oshiriladigan ishlar vaqt kesimida ko‘rsatiladi.',
      ruleLabel: 'Ta’rif',
      table: {
        head: ['Vaqt', '«Ona tilim — faxrim» musobaqasi'],
        rows: [
          ['9:00–9:05', 'Kirish: maqsad va qoidalar'],
          ['9:05–9:10', '1-shart: tanishtiruv (nom, shior)'],
          ['9:10–9:20', '2-shart: «So‘z ko‘rki — maqol»'],
          ['9:20–9:30', '3-shart: «So‘z ichida so‘z»'],
          ['9:30–9:45', '4-shart: «Adabiyot bilimdonlari»'],
          ['9:45–10:15', '5-shart: sahna ko‘rinishi'],
          ['10:15–10:30', 'Natijalar va taqdirlash'],
        ],
      },
    },
    {
      title: 'Boshlovchiga kerak xislatlar',
      emoji: '🎤',
      cards: [
        { e: '🗣️', t: 'Ravon nutq', d: 'Ta’sirli, aniq gapirish.' },
        { e: '⏱️', t: 'Vaqt hissi', d: 'Reja bo‘yicha boshqarish.' },
        { e: '💡', t: 'Topqirlik', d: 'Kutilmagan vaziyatda yo‘l topish.' },
        { e: '🤝', t: 'Muloqot', d: 'Tomoshabin bilan til topishish.' },
      ],
    },
    {
      title: 'Tushuntirish xati',
      emoji: '📝',
      rule: 'Tushuntirish xati — biror voqea, xatti-harakat yoki holat sababini izohlash uchun yoziladigan rasmiy hujjat. U o‘tgan voqea haqida yoziladi.',
      ruleLabel: 'Ta’rif',
      doc: {
        title: 'Tushuntirish xati',
        text: 'Olmazor tumani 46-maktab direktori M. Olimovga 9-«D» sinf o‘quvchisi S. Shamsiddinovadan. Avtobus yo‘lda buzilgani sababli 5-may kuni 1–2-soat darslarga yetib kela olmadim.',
        from: '(imzo) S. Shamsiddinova, 2025-yil 5-may',
      },
    },
    {
      title: 'Ariza yoki tushuntirish xati?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ariza', 'Tushuntirish xati'],
        rows: [
          { bad: 'Iltimos, murojaat', good: 'Voqea sababini izohlash' },
          { bad: 'Kelgusi vaziyat uchun', good: 'O‘tgan voqea uchun' },
          { bad: 'Ta’til, o‘qishga kirish', good: 'Kechikish, dars qoldirish' },
          { bad: '«...ruxsat berishingizni so‘rayman»', good: '«...sababli darsga kela olmadim»' },
        ],
      },
      memo: { e: '✍️', d: 'Topshiriq: tishingiz og‘rib shifokorga borganingiz uchun darsga kelolmadingiz. Direktor nomiga tushuntirish xati yozing.' },
    },
  ],
};
