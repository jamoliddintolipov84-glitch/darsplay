/* 6-sinf Ona tili — 73–110-darslar uchun batafsil tushuntirish slaydlari. */

export const OT6_CH3 = {
  'ot6-73': [
    {
      title: 'Batafsil: takrordan qochish usullari',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Takror bilan', 'Tahrirdan keyin'],
        rows: [
          { bad: 'Tuzni suvga soldik. Tuz suvda eridi. Tuz ko‘rinmay qoldi.', good: 'Tuzni suvga soldik. U eridi va ko‘rinmay qoldi.' },
          { bad: 'Tajriba qiziq bo‘ldi. Tajriba bizga ko‘p narsa o‘rgatdi.', good: 'Tajriba qiziq bo‘ldi va bizga ko‘p narsa o‘rgatdi.' },
          { bad: 'Kimyogar tajriba qildi. Kimyogar xulosa chiqardi.', good: 'Kimyogar tajriba qildi. Olim xulosa chiqardi.' },
        ],
      },
      memo: { e: '💡', d: 'Usullar: olmosh (u, bu), ma’nodosh so‘z (kimyogar — olim), gaplarni bog‘lovchi bilan qo‘shish.' },
    },
  ],

  'ot6-74': [
    {
      title: 'Lug‘at maqolasi namunasi',
      emoji: '📘',
      doc: {
        title: 'ALKIMYO',
        text: 'Alkimyo (arabcha) — ot. O‘rta asrlarda oddiy metallarni oltinga aylantirish yo‘lini izlagan fan. Kimyo fanining kelib chiqishiga asos bo‘lgan. Misol: Alkimyogarlar «falsafa toshi»ni izlashgan. Ma’nodoshi: — . Bog‘liq so‘zlar: alkimyogar, kimyo.',
        from: 'Namuna (o‘zimiz tuzgan)',
      },
    },
  ],

  'ot6-75': [
    {
      title: 'Batafsil: favqulodda raqamlar',
      emoji: '🚨',
      cards: [
        { e: '🚒', t: '101', d: 'Yong‘in xizmati' },
        { e: '🚓', t: '102', d: 'Ichki ishlar (militsiya)' },
        { e: '🚑', t: '103', d: 'Tez tibbiy yordam' },
        { e: '🔥', t: '104', d: 'Gaz avariya xizmati' },
      ],
      memo: { e: '📞', d: 'Qo‘ng‘iroqda: nima bo‘ldi, aniq manzil, ism — xotirjam va qisqa ayting.' },
    },
  ],

  'ot6-76': [
    {
      title: 'Batafsil: muhokama matni tuzilishi',
      emoji: '🧩',
      steps: [
        { e: '1', t: 'Tezis', d: 'Asosiy fikr: «Yong‘inga ko‘pincha ehtiyotsizlik sabab bo‘ladi.»' },
        { e: '2', t: 'Dalillar', d: 'Birinchidan… Ikkinchidan… Masalan…' },
        { e: '3', t: 'Qarshi fikr', d: 'Ba’zilar … deydi, lekin…' },
        { e: '4', t: 'Xulosa', d: 'Demak, … Shuning uchun …' },
      ],
    },
  ],

  'ot6-77': [
    {
      title: 'Batafsil: ko‘makchi fe’llar va ma’nolari',
      emoji: '🧩',
      table: {
        head: ['Ko‘makchi fe’l', 'Ma’nosi', 'Misol'],
        rows: [
          ['-(i)b bo‘lmoq', 'tugallik', 'o‘chirib bo‘ldi'],
          ['-(i)b chiqmoq', 'oxirigacha', 'o‘qib chiqdi'],
          ['-(i)b qo‘ymoq', 'kutilmaganda', 'yoqib qo‘ydi'],
          ['-(i)b ko‘rmoq', 'sinab', 'o‘chirib ko‘rdi'],
          ['-(i)b yubormoq', 'tezlik', 'o‘chirib yubordi'],
          ['-(i)b turmoq', 'davomiylik', 'kuzatib turdi'],
          ['-a olmoq', 'imkoniyat', 'o‘chira oldi'],
          ['-(i)b bermoq', 'birov uchun', 'tushuntirib berdi'],
        ],
      },
      memo: { e: '✍️', d: 'Yetakchi va ko‘makchi fe’l ajratib yoziladi: o‘chirib qo‘ydi, ko‘ra oldi.' },
    },
  ],

  'ot6-78': [
    {
      title: 'Batafsil: esse uchun bog‘lovchi iboralar',
      emoji: '🔗',
      table: {
        head: ['Vazifa', 'Iboralar'],
        rows: [
          ['Boshlash', 'Avvalo, … • Bu masala haqida turli fikrlar bor.'],
          ['Dalil', 'Birinchidan, … • Bundan tashqari, … • Masalan, …'],
          ['Qarshi fikr', 'Biroq, … • Boshqa tomondan, …'],
          ['Xulosa', 'Xulosa qilib aytganda, … • Demak, …'],
        ],
      },
    },
  ],

  'ot6-79': [
    {
      title: 'O‘rinsiz o‘zlashma — o‘zbekchasi',
      emoji: '🔁',
      compare: {
        rows: [
          { bad: 'sotsial set', good: 'ijtimoiy tarmoq' },
          { bad: 'prezentatsiya qildim', good: 'taqdimot qildim' },
          { bad: 'informatsiya', good: 'ma’lumot, axborot' },
          { bad: 'problema', good: 'muammo' },
          { bad: 'uchastka', good: 'hudud, maydon' },
        ],
      },
    },
  ],

  'ot6-80': [
    {
      title: 'Batafsil: ko‘chirma gap qoliplari',
      emoji: '💬',
      table: {
        head: ['Qolip', 'Misol'],
        rows: [
          ['M: «K».', 'Payg‘ambarimiz aytdilar: «Salomni yoyinglar».'],
          ['«K», — m.', '«Salomni yoyinglar», — dedilar.'],
          ['«K?» — m.', '«Salom berdingmi?» — so‘radi ota.'],
          ['«K!» — m.', '«Assalomu alaykum!» — dedi bola.'],
          ['«K, — m, — k».', '«Salom, — dedi ustoz, — eng yaxshi odob».'],
        ],
      },
      memo: { e: '💡', d: 'M — muallif gapi, K — ko‘chirma gap. Ko‘chirma gap qo‘shtirnoqda; muallif gapi oldin kelsa — ikki nuqta.' },
    },
  ],

  'ot6-81': [
    {
      title: 'Batafsil: ko‘p ma’noli so‘z va shakldosh',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['Ko‘p ma’noli (ma’nolar bog‘liq)', 'Shakldosh (ma’nolar bog‘liq emas)'],
        rows: [
          { bad: 'ko‘z (a’zo) — buloq ko‘zi — uzuk ko‘zi', good: 'o‘t (olov) — o‘t (maysa)' },
          { bad: 'og‘iz (a’zo) — g‘or og‘zi', good: 'tut (daraxt) — tut (ushla)' },
          { bad: 'oyoq (a’zo) — stol oyog‘i', good: 'yoz (fasl) — yoz (yozmoq)' },
        ],
      },
    },
  ],

  'ot6-82': [
    {
      title: 'Batafsil: tarixiy ismlar imlosi',
      emoji: '🔠',
      rule: '«Ibn», «abu» so‘zlari ismdan ajratib yoziladi va ism boshida kelsa «Abu» bosh harf bilan yoziladi: Abu Ali ibn Sino, Imom Buxoriy. Nisba (-iy) va taxallus bosh harf bilan yoziladi: Buxoriy, Termiziy, Navoiy.',
      compare: {
        rows: [
          { bad: 'Abu ali ibn sino', good: 'Abu Ali ibn Sino' },
          { bad: 'Imom buxoriy', good: 'Imom Buxoriy' },
          { bad: 'Abu Iso Muhammad At-termiziy', good: 'Abu Iso Muhammad at-Termiziy' },
          { bad: 'alisher navoiy', good: 'Alisher Navoiy' },
        ],
      },
    },
  ],

  'ot6-83': [
    {
      title: 'Batafsil: hikoya matni tuzilishi',
      emoji: '📖',
      steps: [
        { e: '🎬', t: 'Boshlanish', d: 'Kim? Qayerda? Qachon?' },
        { e: '⚡', t: 'Voqea', d: 'Qanday muammo yoki savol paydo bo‘ldi?' },
        { e: '🔝', t: 'Avj nuqta', d: 'Eng muhim lahza.' },
        { e: '🏁', t: 'Yakun va xulosa', d: 'Voqea qanday tugadi, qanday saboq?' },
      ],
    },
  ],

  'ot6-84': [
    {
      title: 'Gid nutqi uchun iboralar',
      emoji: '🧭',
      sents: {
        items: [
          { s: '{Hurmatli mehmonlar,|murojaat} Samarqandga xush kelibsiz!' },
          { s: '{Chap tomoningizda|yo‘nalish} Registon maydonini ko‘rib turibsiz.' },
          { s: 'Bu madrasa {XV asrda|vaqt} qurilgan.' },
          { s: '{Iltimos,|odob} suratga olishdan oldin ruxsat so‘rang.' },
        ],
      },
    },
  ],

  'ot6-85': [
    {
      title: '-a olmoq va -ib olmoq farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['-a olmoq (imkoniyat)', '-ib olmoq (o‘zi uchun)'],
        rows: [
          { bad: 'U inglizcha gapira oladi.', good: 'U inglizcha so‘zlarni yozib oldi.' },
          { bad: 'Gid yo‘lni ko‘rsata oldi.', good: 'Sayyoh xaritani sotib oldi.' },
          { bad: 'Men tog‘ga chiqa olaman.', good: 'Men suratga tushib oldim.' },
        ],
      },
    },
  ],

  'ot6-86': [
    {
      title: 'Batafsil: savol turlari',
      emoji: '❓',
      table: {
        head: ['Savol turi', 'Namuna'],
        rows: [
          ['Aniq ma’lumot', 'Muzey qachon ochiladi?'],
          ['Sabab', 'Nega bu minora qiyshaygan?'],
          ['Fikr so‘rash', 'Sizga qaysi joy ko‘proq yoqdi?'],
          ['Taklif', 'Ertaga tog‘ga borsak-chi?'],
        ],
      },
    },
  ],

  'ot6-87': [
    {
      title: 'Batafsil: son turlari va imlosi',
      emoji: '🔢',
      compare: {
        plain: true,
        labels: ['Miqdor son (nechta?)', 'Tartib son (nechanchi?)'],
        rows: [
          { bad: 'Biz saroyda uchta zalni ko‘rdik.', good: 'Uchinchi zalda qadimiy qurollar turardi.' },
          { bad: 'Gid beshta savolga javob berdi.', good: 'Beshinchi savol eng qiziq bo‘ldi.' },
          { bad: 'Sayohat ikki kun davom etdi.', good: 'Ikkinchi kuni muzeyga bordik.' },
        ],
      },
      memo: { e: '✍️', d: 'Tartib son: -(i)nchi yoki raqam + chiziqcha (4-hovli). Rim raqamidan keyin chiziqcha yo‘q (XV asr).' },
    },
  ],

  'ot6-88': [
    {
      title: 'Batafsil: maqol va aforizm farqi',
      emoji: '📜',
      compare: {
        plain: true,
        labels: ['Maqol', 'Aforizm'],
        rows: [
          { bad: 'Muallifi — xalq', good: 'Muallifi ma’lum shaxs' },
          { bad: 'Ilm — baxt keltirar, bilim — taxt.', good: '«Ilm — har bir insonning burchidir» kabi olim fikri' },
          { bad: 'Og‘izdan og‘izga o‘tib kelgan', good: 'Kitob, nutq, maktubdan olingan' },
        ],
      },
    },
  ],

  'ot6-89': [
    {
      title: 'Batafsil: ko‘cha yozuvlaridagi xatolar',
      emoji: '🪧',
      compare: {
        rows: [
          { bad: 'Oshxona «Lazzat»', good: '«Lazzat» oshxonasi', why: 'O‘zbek tilida aniqlovchi oldin keladi.' },
          { bad: 'Magazin', good: 'Do‘kon' },
          { bad: 'Remont obuvi', good: 'Poyabzal ta’miri' },
          { bad: 'Sotiladi Uy', good: 'Uy sotiladi' },
        ],
      },
    },
  ],

  'ot6-90': [
    {
      title: 'Batafsil: reklama tili vositalari',
      emoji: '📣',
      sents: {
        items: [
          { s: '{Eng|orttirma daraja} mazali non — faqat bizda!' },
          { s: '{Shoshiling!|da’vat} Chegirmalar tugayapti!' },
          { s: '{Sifat — bizning shiorimiz.|shior}' },
          { s: 'Bir marta tatib ko‘ring — {abadiy mijozimiz bo‘lasiz|bo‘rttirish}.' },
        ],
      },
      memo: { e: '⚠️', d: 'Reklamadagi bo‘rttirishga ishonmay, mahsulotni o‘zingiz tekshiring.' },
    },
  ],

  'ot6-91': [
    {
      title: 'Batafsil: sabab va maqsad ravishlari',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['Sabab ravishi (nega?)', 'Maqsad ravishi (nima maqsadda?)'],
        rows: [
          { bad: 'Noiloj rozi bo‘ldi.', good: 'Ataylab kechikdi.' },
          { bad: 'Bekordan bekorga xafa bo‘ldi.', good: 'Jo‘rttaga indamadi.' },
          { bad: 'Chorasizlikdan qaytib ketdi.', good: 'Atayin sovg‘a olib keldi.' },
        ],
      },
    },
  ],

  'ot6-92': [
    {
      title: 'Batafsil: tahrir tartibi',
      emoji: '🖊️',
      steps: [
        { e: '1', t: 'Mazmun', d: 'Fikr aniqmi? Ortiqcha gap yo‘qmi?' },
        { e: '2', t: 'Tuzilish', d: 'Xatboshilar tartibli bog‘langanmi?' },
        { e: '3', t: 'So‘z tanlash', d: 'Takror, o‘rinsiz o‘zlashma so‘z bormi?' },
        { e: '4', t: 'Imlo va tinish', d: 'Har bir so‘z va belgini tekshiring.' },
      ],
    },
  ],

  'ot6-93': [
    {
      title: 'Peshlavha xatolarini tuzatamiz',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: '«Supermarket Baraka»', good: '«Baraka» supermarketi' },
          { bad: 'Ovoshi-frukti', good: 'Meva-sabzavot' },
          { bad: 'Non va non mahsulotlari magazini', good: 'Non mahsulotlari do‘koni' },
          { bad: 'Ochiq 24/7 kun', good: 'Kecha-kunduz ochiq' },
        ],
      },
    },
  ],

  'ot6-95': [
    {
      title: 'Batafsil: mundarija va ko‘rsatkich',
      emoji: '📑',
      compare: {
        plain: true,
        labels: ['Mundarija', 'Ko‘rsatkich'],
        rows: [
          { bad: 'Kitob boshida yoki oxirida', good: 'Kitob oxirida' },
          { bad: 'Bo‘lim va mavzular tartib bilan', good: 'Nomlar, atamalar alifbo tartibida' },
          { bad: 'Mavzu qaysi betda boshlanishi', good: 'So‘z qaysi betlarda uchrashi' },
        ],
      },
    },
  ],

  'ot6-96': [
    {
      title: 'Batafsil: ravish turlari',
      emoji: '🌳',
      tree: {
        root: 'Ravish turlari',
        branches: [
          { e: '🚶', t: 'Holat', d: 'qanday?', ex: ['tez, sekin, piyoda'] },
          { e: '📍', t: 'O‘rin', d: 'qayerda?', ex: ['yuqorida, olg‘a, uzoqda'] },
          { e: '⏰', t: 'Payt', d: 'qachon?', ex: ['bugun, qadimda, hozir'] },
          { e: '🔢', t: 'Miqdor', d: 'qancha?', ex: ['ko‘p, oz, juda'] },
          { e: '❓', t: 'Sabab', d: 'nega?', ex: ['noiloj, chorasizlikdan'] },
          { e: '🎯', t: 'Maqsad', d: 'nima maqsadda?', ex: ['ataylab, jo‘rttaga'] },
        ],
      },
    },
    {
      title: 'Ravishlar imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'tez tez', good: 'tez-tez' },
          { bad: 'asta sekin', good: 'asta-sekin' },
          { bad: 'harkuni', good: 'har kuni' },
          { bad: 'bir yo‘la', good: 'biryo‘la' },
          { bad: 'bu kun', good: 'bugun' },
        ],
      },
    },
  ],

  'ot6-97': [
    {
      title: 'Ravish gapni qanday boyitadi?',
      emoji: '✨',
      compare: {
        plain: true,
        labels: ['Ravishsiz', 'Ravish bilan'],
        rows: [
          { bad: 'Minora qurildi.', good: 'Minora 1127-yilda puxta qurildi.' },
          { bad: 'Karvonlar keldi.', good: 'Karvonlar uzoqdan asta-sekin kelardi.' },
          { bad: 'Mehmonlar minoraga chiqdi.', good: 'Mehmonlar yuqoriga ehtiyotkorlik bilan chiqdi.' },
        ],
      },
    },
  ],

  'ot6-98': [
    {
      title: 'Batafsil: monologik nutq rejasi',
      emoji: '🎤',
      steps: [
        { e: '1', t: 'Kirish', d: 'Salom, mavzu, nima uchun muhim.' },
        { e: '2', t: 'Asosiy qism', d: '2–3 ta fikr, har biriga misol.' },
        { e: '3', t: 'Xulosa', d: 'Asosiy fikrni takrorlash.' },
        { e: '4', t: 'Minnatdorlik', d: '«E’tiboringiz uchun rahmat.»' },
      ],
    },
  ],

  'ot6-99': [
    {
      title: 'Batafsil: payt va o‘rin ravishlari bilan',
      emoji: '🐫',
      sents: {
        items: [
          { s: '{Qadimda|payt ravishi} karvonlar Xitoydan Yevropagacha yurgan.' },
          { s: 'Tuyalar {uzoqqa|o‘rin ravishi} yuk tashigan.' },
          { s: 'Savdogarlar {tunda|payt} karvonsaroyda dam olishgan.' },
          { s: 'Ipak {ko‘p|miqdor ravishi} qimmat turgan.' },
        ],
      },
    },
  ],

  'ot6-100': [
    {
      title: 'Batafsil: badiiy va ilmiy-ommabop matn',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ilmiy-ommabop', 'Badiiy'],
        rows: [
          { bad: 'Sardoba — gumbazli suv ombori.', good: 'Sahro qo‘ynida sardoba yo‘lchiga hayot suvi tutardi.' },
          { bad: 'Aniq raqam va fakt', good: 'Tasvir, o‘xshatish, his-tuyg‘u' },
          { bad: 'Atamalar ko‘p', good: 'Obrazli so‘zlar ko‘p' },
        ],
      },
    },
  ],

  'ot6-101': [
    {
      title: 'Ko‘makchi fe’l imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'olibkeldi', good: 'olib keldi' },
          { bad: 'aytaoldi', good: 'ayta oldi' },
          { bad: 'yozib-qo‘ydi', good: 'yozib qo‘ydi' },
          { bad: 'borib kelmoq (juft)', good: 'borib-kelmoq', why: 'Juft fe’l — chiziqcha.' },
        ],
      },
    },
  ],

  'ot6-102': [
    {
      title: 'Ravishlar — bir jadvalda',
      emoji: '🗂️',
      table: {
        head: ['Turi', 'So‘roq', 'Misollar'],
        rows: [
          ['Holat', 'qanday? qay tarzda?', 'tez, piyoda, birdan'],
          ['O‘rin', 'qayerda? qayerga?', 'yuqorida, olg‘a'],
          ['Payt', 'qachon?', 'qadimda, bugun'],
          ['Miqdor', 'qancha?', 'ko‘p, oz'],
          ['Sabab', 'nega?', 'noiloj'],
          ['Maqsad', 'nima maqsadda?', 'ataylab'],
        ],
      },
    },
  ],

  'ot6-104': [
    {
      title: 'III chorak qoidalari — bir sahifada',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Qoida', 'Misol'],
        rows: [
          ['Qisqartma', 'bosh harf, nuqtasiz, qo‘shimcha qo‘shib', 'BMTning'],
          ['Sonlar', 'raqam + chiziqcha; Rim raqami — chiziqchasiz', '1869-yil, XIX asr'],
          ['Ko‘makchi fe’l', 'ajratib yoziladi', 'o‘qib chiqdi'],
          ['Ko‘chirma gap', '«K», — m. / M: «K».', '«Salom», — dedi.'],
          ['Ravish', 'holat, o‘rin, payt, miqdor, sabab, maqsad', 'tez-tez, har kuni'],
        ],
      },
    },
  ],

  'ot6-105': [
    {
      title: 'Batafsil: tasviriy san’at so‘zlari',
      emoji: '🎨',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['miniatyura', 'kitobga ishlangan kichik, nozik rangli surat'],
          ['naqqosh', 'naqsh soluvchi usta'],
          ['musavvir', 'rassom (eskirgan so‘z)'],
          ['kompozitsiya', 'suratdagi narsalarning joylashuvi'],
          ['zarhal', 'oltin suvi bilan bezash'],
        ],
      },
    },
  ],

  'ot6-106': [
    {
      title: 'Batafsil: fe’lning tuzilish turlari',
      emoji: '🧱',
      table: {
        head: ['Tur', 'Yozilishi', 'Misol'],
        rows: [
          ['Sodda', 'bir so‘z', 'yozmoq, chizmoq'],
          ['Yasama', 'qo‘shimcha bilan', 'ishlamoq, bezamoq'],
          ['Qo‘shma', 'ajratib', 'tahrir qilmoq, nashr etmoq'],
          ['Juft', 'chiziqcha bilan', 'o‘qib-o‘rganmoq, yozib-chizmoq'],
          ['Takroriy', 'chiziqcha bilan', 'o‘ylay-o‘ylay'],
        ],
      },
    },
  ],

  'ot6-107': [
    {
      title: 'Batafsil: kitobat ustalari',
      emoji: '📜',
      table: {
        head: ['Usta', 'Vazifasi'],
        rows: [
          ['kotib (xattot)', 'matnni chiroyli xat bilan ko‘chiradi'],
          ['musavvir', 'miniatyura chizadi'],
          ['lavvoh', 'sahifa bezaklarini ishlaydi'],
          ['muqovasoz', 'muqova tayyorlaydi'],
          ['sahhof', 'kitob sotuvchi yoki tikuvchi'],
        ],
      },
    },
  ],

  'ot6-108': [
    {
      title: 'Sodda va qo‘shma fe’llar farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Sodda fe’l', 'Qo‘shma fe’l'],
        rows: [
          { bad: 'tahrirlamoq', good: 'tahrir qilmoq' },
          { bad: 'bezamoq', good: 'bezak bermoq' },
          { bad: 'o‘qimoq', good: 'mutolaa qilmoq' },
          { bad: 'yordamlashmoq', good: 'yordam bermoq' },
        ],
      },
    },
  ],

  'ot6-109': [
    {
      title: 'Batafsil: sarlavha qo‘yish qoidalari',
      emoji: '🏷️',
      steps: [
        { e: '1', t: 'Qisqa', d: '2–5 so‘z.' },
        { e: '2', t: 'Mazmunga mos', d: 'Asosiy fikrni aks ettirsin.' },
        { e: '3', t: 'Qiziqarli', d: 'Savol, ibora yoki ta’sirchan so‘z.' },
        { e: '4', t: 'Imlo', d: 'Birinchi so‘z bosh harf bilan, oxirida nuqta qo‘yilmaydi.' },
      ],
    },
  ],

  'ot6-110': [
    {
      title: 'Batafsil: taqlid so‘zlar imlosi',
      emoji: '🔊',
      rule: 'Takroriy va juft taqlid so‘zlar chiziqcha bilan yoziladi: shildir-shildir, taq-tuq, yalt-yult. Taqlid so‘zdan -la, -illa, -ira qo‘shimchalari bilan fe’l yasaladi va qo‘shib yoziladi: shildiramoq, yaltiramoq, g‘uvillamoq.',
      compare: {
        rows: [
          { bad: 'shildir shildir', good: 'shildir-shildir' },
          { bad: 'taqtuq', good: 'taq-tuq' },
          { bad: 'g‘uv-illadi', good: 'g‘uvilladi' },
          { bad: 'yalt yult', good: 'yalt-yult' },
        ],
      },
    },
  ],
};
