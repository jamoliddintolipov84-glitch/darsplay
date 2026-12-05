/* 7-sinf Adabiyot — IV chorak «Turfa qiyofalar» (darslik: 179–219-betlar). Zamonaviy matnlar va tarjimalar o‘z so‘zimiz bilan bayon qilingan. */

export const AD7_D4 = {
  /* ───────────── 53-dars. O‘lmas Umarbekov ───────────── */
  'ad7-qiyomat-muallif': [
    {
      title: 'O‘lmas Umarbekov',
      emoji: '✍️',
      facts: [
        { n: '1934–1994', l: 'yashagan yillari' },
        { n: 'Toshkent', l: 'tug‘ilgan shahri' },
        { n: '🎬', l: 'ssenariylari asosida filmlar' },
      ],
      steps: [
        { e: '✈️', t: 'Orzular', d: 'Bolaligida uchuvchi, bog‘bon bo‘lishni ham orzu qilgan — adabiyot barchasidan kuchli chiqqan.' },
        { e: '🎓', t: 'Ta’lim', d: 'Toshkent davlat universitetining filologiya fakultetida o‘qigan.' },
        { e: '📚', t: 'Ijod', d: 'Yozuvchi, kinossenariynavis, tarjimon, davlat arbobi.' },
      ],
    },
    {
      title: '«Qiyomat qarz» nomi',
      emoji: '⚖️',
      morph: {
        items: [{ parts: [{ t: 'qiyomat', l: 'oxirat, so‘nggi hisob', c: 'violet' }, { t: 'qarz', l: 'uzilishi shart burch', c: 'amber' }], eq: 'ikki dunyoda ham uzilishi shart bo‘lgan muqaddas burch' }],
      },
      memo: { d: 'Hikoyada e’tiqod, diyonat va va’daga vafo masalalari Sarsonboy ota obrazi orqali ochiladi.' },
    },
    {
      title: 'Hikoya boshlanishi: detallar',
      emoji: '🔍',
      text: 'Sarsonboy ota tongda bozorga keladi. Bozor daryo bo‘yida, urush yillaridan beri shu yerda: yigitlar frontga ham shu yerdan jo‘nashgan. To‘riq ot endi o‘zi ustun tagida egasini kutadi. Chol choyxonada doim singan deraza yonida o‘tiradi.',
      tree: {
        root: 'Detallar nimaga ishora qiladi?',
        branches: [
          { e: '🪟', t: 'Singan deraza', d: 'U yerdan bozor va ko‘prik ko‘rinadi — chol kimnidir kutyapti.' },
          { e: '🌉', t: 'Ko‘prik', d: 'Urush xotirasi: yigitlar shu yo‘ldan ketgan.' },
          { e: '🐴', t: 'To‘riq', d: 'Har yakshanba kanda qilmay kelish — sabr va sadoqat.' },
        ],
      },
    },
  ],

  /* ───────────── 54-dars. «Qiyomat qarz»: matn ───────────── */
  'ad7-qiyomat-matn': [
    {
      title: 'Choyxonadagi suhbat',
      emoji: '🫖',
      text: 'Choyxonachi Madumar aka cholga achinadi: kutgandan yomon narsa yo‘q. O‘g‘lidan qoraxat kelgach, chol va xotini Zebi xola o‘n yil kutishgan. Zebi xola endi uning bozorga borishini istamaydi.',
      compare: {
        plain: true,
        labels: ['Zebi xola', 'Sarsonboy ota'],
        rows: [{ bad: 'Yolg‘iz qolishdan, cholning qiynalishidan qo‘rqadi', good: 'Xotiniga ham og‘irligini tushunadi: «endi so‘kmayman»' }],
      },
    },
    {
      title: 'Retrospektiva: urush yillari',
      emoji: '⏪',
      steps: [
        { e: '🌉', t: 'Ko‘prik', d: 'Urush yillari yigitlar shu ko‘prikdan frontga jo‘nagan; ko‘pi qaytmagan.' },
        { e: '✉️', t: 'Qoraxat', d: 'Yagona o‘g‘li G‘ofurdan qoraxat keladi.' },
        { e: '🐑', t: 'Omonat', d: 'G‘ofurning o‘rtog‘i Haydarali frontga ketar chog‘i ikki qo‘yni otaga omonat qoldiradi.' },
        { e: '🔴', t: 'Yigirma yil', d: 'Ikki qo‘y qirqtadan oshadi; chol ularning bo‘yniga qizil latta bog‘laydi.' },
      ],
      memo: { d: 'Retrospektiva — voqea orasida o‘tmishga qaytish. U kutishning sababini asta-sekin ochib, ta’sirni kuchaytiradi.' },
    },
    {
      title: 'Sinov',
      emoji: '🛡️',
      text: 'Kaklik oviga kelgan mast yigitlar choldan qo‘y sotishni so‘raydi, keyin o‘zlari tutib olmoqchi bo‘ladi. Chol bu qo‘ylar boshqa odamniki ekanini aytib, ularni insofga chaqiradi — yigitlar qaytishadi.',
      quote: { text: 'Qiyomat qarz bu. Qarz bilan go‘rga kirmoqchi emasman', by: 'Sarsonboy ota' },
    },
    {
      title: 'Voqealar tartibi',
      emoji: '🔢',
      compare: {
        plain: true,
        labels: ['Hikoyada', 'Hayotda (xronologik)'],
        rows: [
          { bad: '1. Bozor, choyxona', good: '1. Haydarali qo‘ylarni omonat qoldiradi' },
          { bad: '2. Zebi xola bilan suhbat', good: '2. G‘ofurdan qoraxat' },
          { bad: '3. Urush xotiralari', good: '3. Yigirma yil qo‘y boqish' },
          { bad: '4. Mast yigitlar', good: '4. Har yakshanba bozorda kutish' },
        ],
      },
    },
  ],

  /* ───────────── 55-dars. «Qiyomat qarz»: muhokama ───────────── */
  'ad7-qiyomat-muhokama': [
    {
      title: 'Muhokama qilamiz',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Savol', 'Talqin'],
        rows: [
          { bad: 'Hikoya nega bozor tasviri bilan boshlanadi?', good: 'Bozor — kutish joyi: yigitlar shu yerdan ketgan, chol shu yerda omonat egasini izlaydi.' },
          { bad: 'To‘riq tasviri nimaga yordam beradi?', good: 'Ot ham egasining umidiga sherik.' },
          { bad: 'Muallif nega retrospektivani tanlagan?', good: 'Kutish sababi asta ochiladi, qiziqish va ta’sir kuchayadi.' },
        ],
      },
    },
    {
      title: 'Detallar',
      emoji: '🔎',
      cards: [
        { e: '🪟', t: 'Singan deraza', d: 'Kutish va kuzatish joyi.' },
        { e: '🌉', t: 'Lapanglagan ko‘prik', d: 'Ketganlar qaytmagan yo‘l.' },
        { e: '🔴', t: 'Qizil latta', d: 'Omonatni o‘z molidan ajratish — diyonat belgisi.' },
        { e: '🐴', t: 'To‘riq', d: 'Otning yurishida ham egasidek umid bor.' },
      ],
    },
    {
      title: 'Umidvorlik: ikki tomon',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Kuchi', 'Og‘irligi'],
        rows: [
          { bad: 'Yashashga kuch beradi', good: 'Yillab azob' },
          { bad: 'Va’daga sodiqlik', good: 'Yaqinlar ham qiynaladi (Zebi xola)' },
          { bad: 'Insonni ezgu qiladi', good: 'O‘zini ayamaslik' },
        ],
      },
    },
    {
      title: 'Milliy xarakter',
      emoji: '🤲',
      tree: {
        root: 'Sarsonboy ota',
        branches: [
          { e: '🤝', t: 'Diyonat', d: 'Begona molni o‘zinikidan ajratadi.' },
          { e: '🐑', t: 'Omonatga sadoqat', d: 'Yigirma yil boqadi.' },
          { e: '💪', t: 'Mehnatsevarlik', d: 'Ikki qo‘yni qirqtaga yetkazadi.' },
          { e: '⚖️', t: 'Insof', d: 'Mast yigitlarni insofga chaqiradi.' },
        ],
      },
    },
  ],

  /* ───────────── 56-dars. Loyiha taqdimoti ───────────── */
  'ad7-qiyomat-loyiha': [
    {
      title: 'Loyiha: qarz va omonat',
      emoji: '👴',
      text: 'Darslik guruhlarga mahalladagi yoshi ulug‘lar bilan qarz va omonatga xiyonat qilmaslik haqida suhbatlashishni taklif qiladi. Suhbat qilinmagan bo‘lsa, guruh oiladagi kattalardan eshitgan hikmat va maqollar asosida ishlaydi.',
      table: {
        head: ['Suhbatdosh fikri', 'Sababi', 'Biz uchun yangi jihat'],
        rows: [
          ['Masalan: «Qarzni vaqtida qaytar»', 'ishonch saqlanadi', 'kichik qarz ham katta ishonchni buzadi'],
          ['Masalan: «Omonat — muqaddas»', 'axloqiy qadriyat', 'egasi bo‘lmasa ham saqlanadi'],
        ],
      },
    },
    {
      title: 'Taqdimot',
      emoji: '🎤',
      steps: [
        { e: '1', t: 'Kirish', d: 'Kim bilan suhbatlashdingiz («mahalladagi bobomiz»).' },
        { e: '2', t: 'Fikrlar', d: '3 ta fikr va sababi.' },
        { e: '3', t: 'Hikoya bilan bog‘lash', d: 'Sarsonboy ota xatti-harakati bilan qanday mos?' },
        { e: '4', t: 'Xulosa', d: 'Guruh o‘zi uchun qanday saboq oldi?' },
      ],
      memo: { e: '💬', d: 'Maqol: «Qarz qirq yilda ham qarz».' },
    },
  ],

  /* ───────────── 57-dars. Qamchibek Kenja ───────────── */
  'ad7-baliq-muallif': [
    {
      title: 'Qamchibek Kenja',
      emoji: '✍️',
      facts: [
        { n: '1946', l: 'Andijon viloyatida tug‘ilgan' },
        { n: 'TDU', l: 'tahsil olgan' },
        { n: 'Bobur', l: 'xalqaro ekspeditsiyasi a’zosi' },
      ],
      text: 'Maktabda o‘qituvchi, turli nashrlarda va Yozuvchilar uyushmasida ishlagan. She’riy va nasriy kitoblari, tarjimalari chop etilgan. Ekspeditsiya bilan ajdodlar izidan safarlar qilgan.',
    },
    {
      title: '«Baliq ovi»: hikoyachi',
      emoji: '🗣️',
      compare: {
        plain: true,
        labels: ['Kim?', 'Kim haqida?'],
        rows: [{ bad: 'Komron — birinchi sinf o‘quvchisi, kichik uka («men» tilidan)', good: 'Akasi Komil — baliqni to‘rda ham, qo‘lda ham tutadi, ilondan qo‘rqmaydi' }],
      },
      memo: { d: 'Hikoyaning Ernazar Yorbekov o‘qigan audiovarianti bor.' },
    },
    {
      title: '«Baliqxo‘r kishi»: portret',
      emoji: '🎭',
      text: 'Otasi bilan doim birga keladigan mehmon bolaga yoqmaydi. Uyda uni yashirincha «baliqxo‘r kishi» deyishadi.',
      tree: {
        root: 'Portret detallari',
        branches: [
          { e: '🧍', t: 'Beso‘naqay gavda, sovuq rang', d: 'yoqimsiz, qo‘pol' },
          { e: '👀', t: 'Chaqchaygan ko‘zlar, osilgan mo‘ylov', d: 'dag‘al, qahrli' },
          { e: '✋', t: 'Bolaning sochini dag‘al g‘ijimlaydi', d: 'mensimaslik' },
          { e: '🐟', t: 'Baliqni ochko‘zlik bilan yeydi', d: 'ochko‘zlik' },
        ],
      },
    },
  ],

  /* ───────────── 58-dars. «Baliq ovi»: matn ───────────── */
  'ad7-baliq-matn': [
    {
      title: 'Erta bahor',
      emoji: '🥶',
      text: 'Ota buyruq beradi: Komil, ukangni olib to‘qayga bor, mo‘lroq tut. Ona sovuqni aytib e’tiroz qiladi, aka indamay olovga tikiladi. To‘r bilan baliq chiqmaydi — Komil muzdek suvga sho‘ng‘ib, o‘n beshta zog‘orabaliq tutadi.',
      memo: { d: 'Izg‘irin, qurigan qamish shitiri — xavotirli kayfiyat: peyzaj fojiaga ishora qiladi.' },
    },
    {
      title: 'Mehmonlar',
      emoji: '🍽️',
      compare: {
        plain: true,
        labels: ['Mehmonlar', 'Oila'],
        rows: [
          { bad: 'Baliqni maqtaydi, Komilni «botir yigit» deydi', good: 'Bolaning azobini ko‘radi' },
          { bad: 'Pishirilmagan baliqlarni ham olib ketadi', good: 'Ona dasturxonni jirkanib yig‘ishtiradi' },
        ],
      },
    },
    {
      title: 'Fojia',
      emoji: '🥀',
      steps: [
        { e: '🤒', t: 'Isitma', d: 'Komil alahsiraydi: «Baliqning konini topdim!»' },
        { e: '😠', t: 'Ona g‘azabi', d: 'Ona otani ayblaydi.' },
        { e: '👴', t: 'Ota', d: 'Bir kecha-kunduzda siniq qariyaga aylanadi.' },
        { e: '⚫', t: 'O‘lim', d: 'Ikkinchi kecha Komil vafot etadi.' },
        { e: '🚫', t: 'Yuz o‘girish', d: 'Ta’ziyaga kelgan «baliqxo‘r»dan ota teskari o‘giriladi.' },
      ],
      quote: { text: 'O‘shandan beri baliqni ko‘rsam, seskanib ketaman.', by: 'Komron, «Baliq ovi»' },
    },
    {
      title: 'Ikki portret',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['«Baliqxo‘r kishi»', 'Komil'],
        rows: [
          { bad: 'Ochko‘z, qo‘pol, boshqalarni mensimaydi', good: 'Itoatkor, jasur, ishni oxiriga yetkazadi' },
          { bad: 'Mansab egasi, ota undan foyda ko‘zlaydi', good: 'Otaning gapini ikki qilmaydi — qurbon bo‘ladi' },
        ],
      },
      memo: { d: 'Hikoya saboqi: birovning manfaati yo‘lida bolani xavfga qo‘yish kechirib bo‘lmas xato.' },
    },
  ],

  /* ───────────── 4-BSB. Insho ───────────── */
  'ad7-bsb-4': [
    {
      title: '4-BSB: insho',
      emoji: '✍️',
      rule: 'Insho — muayyan mavzuda o‘quvchining o‘z fikr-mulohazasini izchil, dalillar bilan bayon qiladigan yozma ish. Unda asardan misol, hayotiy tajriba va shaxsiy xulosa birlashadi.',
      ruleLabel: 'Ta’rif',
      cards: [
        { e: '🐑', t: '«Omonat — qiyomat qarz»', d: '«Qiyomat qarz» asosida.' },
        { e: '🎣', t: '«Bolalikning eng og‘ir saboqlari»', d: '«Baliq ovi» asosida.' },
        { e: '👴', t: '«Xalqimiz xarakteri»', d: 'Sarsonboy ota, «Ota» hikoyasi.' },
        { e: '⭐', t: '«Kitob qahramoni bilan suhbat»', d: 'Erkin mavzu.' },
      ],
    },
    {
      title: 'Insho tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Savol, maqol yoki lavha; asosiy fikr.' },
        { e: '📌', t: '1-dalil', d: 'Asardan voqea va izoh.' },
        { e: '📌', t: '2-dalil', d: 'Boshqa asar yoki hayotiy misol.' },
        { e: '🏁', t: 'Xulosa', d: 'Asosiy fikr yangi so‘zlar bilan.' },
      ],
      table: {
        head: ['Mezon (taxminiy)', 'Ball'],
        rows: [
          ['Mavzuning ochilishi', '10'],
          ['Dalil va misollar', '15'],
          ['Tuzilish va izchillik', '10'],
          ['Til boyligi', '5'],
          ['Imlo va tinish belgilari', '10'],
        ],
      },
    },
  ],

  /* ───────────── 60-dars. Zunnunova va Iqbol Mirzo ───────────── */
  'ad7-giyoh-daraxtlar': [
    {
      title: 'Ikki shoir',
      emoji: '🌿',
      compare: {
        plain: true,
        labels: ['Saida Zunnunova (1926–1977)', 'Iqbol Mirzo (1967-y. tug‘ilgan)'],
        rows: [
          { bad: 'Andijonda tug‘ilgan, otasidan erta yetim qolgan', good: 'Farg‘ona viloyatida ziyolilar oilasida tug‘ilgan' },
          { bad: '15 yoshida o‘qituvchilar institutida o‘qigan, maktabda dars bergan', good: '5-sinfda Yesenin she’rlarini (E. Vohidov tarjimasi) yod olgan' },
          { bad: 'Yozuvchi Said Ahmadning rafiqasi', good: 'Davlat mukofotlari sohibi' },
        ],
      },
    },
    {
      title: '«Asfaltni qoq yorib unibdi giyoh...»',
      emoji: '🌱',
      text: 'Asfaltni yorib chiqqan kichik giyoh har bir yo‘lovchining nigohini tortadi; bag‘ritosh odam ham uni toptamaydi. Bog‘da maysani bemalol bosib o‘tadigan yurak bu yerda shafqatga to‘ladi.',
      quote: { text: 'Bu – buyuk intilish, bu – hayot, qudrat', by: 'Saida Zunnunova' },
      morph: {
        items: [{ parts: [{ t: 'giyoh', l: 'kichik o‘simlik', c: 'firuza' }, { t: 'asfalt', l: 'to‘siq, qiyinchilik', c: 'slate' }], eq: 'ramz: taslim bo‘lmaydigan hayot kuchi' }],
      },
    },
    {
      title: '«Daraxtlar»',
      emoji: '🌳',
      text: 'Lirik qahramon daraxtlarga bardoshi uchun minnatdorlik bildiradi: ular bo‘ron, qahraton, sel, olov va chaqmoqqa chidab o‘saverdi; meva berib, havoni tozaladi. Oxirida shoir ularni vatandosh, yurtdosh deb ataydi.',
      tree: {
        root: 'Daraxt — ramz',
        branches: [
          { e: '🌪️', t: 'Quturgan bo‘ron', d: 'Hayot sinovlari, tarixning og‘ir kunlari.' },
          { e: '🍎', t: 'Meva, toza havo', d: 'Elga xizmat.' },
          { e: '🏠', t: 'Vatandosh', d: 'Shu yurtda ildiz otgan, el bilan birga sinov ko‘rgan.' },
        ],
      },
    },
    {
      title: 'Solishtiramiz',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Zunnunova: giyoh', 'Iqbol Mirzo: daraxtlar'],
        rows: [
          { bad: 'Kichik giyoh', good: 'Ko‘p yillik daraxtlar' },
          { bad: 'Qisqa — ikki band', good: 'Murojaat shakli' },
          { bad: 'Intilish va hayot kuchi', good: 'Bardosh va matonat' },
          { bad: 'Insonda shafqat uyg‘otadi', good: 'Vatandoshlik, minnatdorlik' },
        ],
      },
      memo: { e: '✍️', d: 'Ijodiy ish: bitta o‘simlikni (lola, tok, archa) nimaning ramzi qilishingizni ayting va 2–4 misrali she’r yozing.' },
    },
  ],

  /* ───────────── 61-dars. Lirikani solishtirish ───────────── */
  'ad7-giyoh-qiyos': [
    {
      title: 'Saida Zunnunova she’rlari',
      emoji: '🌺',
      cards: [
        { e: '💪', t: '«Hayotdan nolisa birov...»', d: 'Qo‘l-oyog‘i sog‘ bo‘la turib nolishni yoqtirmaydi; mehnatsiz shodlikni o‘g‘irlik deb biladi; umrining bir lahzasi ham izsiz o‘tmasin, deydi.' },
        { e: '🌸', t: '«Qog‘oz gul»', d: 'Qog‘oz gul chiroyli, lekin unga ari, kapalak, bulbul begona. Derazadan qor ostidan quyoshga intilgan nimjon novda ko‘rinadi.' },
      ],
      compare: {
        plain: true,
        labels: ['Qog‘oz gul', 'Qor ostidagi novda'],
        rows: [{ bad: 'Chiroyli, ammo jonsiz, hayotdan qochgan umr', good: 'Qiyinchilikka qaramay intilgan, chinakam hayot' }],
      },
    },
    {
      title: 'Iqbol Mirzo she’rlari',
      emoji: '🍂',
      cards: [
        { e: '🌳', t: '«Go‘yo»', d: 'Mag‘rur daraxt, o‘jar irmoq, go‘zal dilbar, dunyo yiqqan kimsa — hammasi go‘yo abadiyday ko‘rinadi.' },
        { e: '🍼', t: '«Horg‘in rohat»', d: 'Lirik qahramon go‘yo tuproq ostida, undan quvvat olib yangi avlod — beshiklar o‘smoqda; u shundan taskin topadi.' },
      ],
      quote: { text: 'Go‘yo bu zot aslo o‘lmaydiganday', by: 'Iqbol Mirzo, «Go‘yo»' },
      memo: { d: '«Go‘yo» — kinoya: dunyo yiqqan kimsa o‘zini abadiy deb biladi, aslida hamma narsa o‘tkinchi.' },
    },
    {
      title: 'Qiyosiy jadval',
      emoji: '📊',
      table: {
        head: ['Belgi', 'Zunnunova', 'Iqbol Mirzo'],
        rows: [
          ['G‘oya', 'faol, mehnatli, izli hayot', 'umr o‘tkinchiligi, avlodlar davomiyligi'],
          ['Obraz', 'qog‘oz gul va jonli novda', 'daraxt, irmoq, beshiklar'],
          ['Vosita', 'zidlantirish', 'takror, kinoya'],
          ['Kayfiyat', 'qat’iy, hayotsevar', 'mulohazali, ma’yus, taskinli'],
        ],
      },
    },
  ],

  /* ───────────── 62-dars. Chexov ───────────── */
  'ad7-xameleon-muallif': [
    {
      title: 'Anton Chexov',
      emoji: '✍️',
      facts: [
        { n: '1860–1904', l: 'yashagan yillari' },
        { n: 'Taganrog', l: 'tug‘ilgan shahri' },
        { n: '🩺', l: 'Moskva universitetida tibbiyotni o‘qigan' },
      ],
      steps: [
        { e: '🎭', t: 'Gimnaziya', d: 'Teatrga qatnagan, spektakllarda o‘ynagan, adabiy jurnallar tashkil qilgan.' },
        { e: '📰', t: 'Talabalik', d: 'Hikoyalari matbuotda chiqa boshlagan.' },
        { e: '✂️', t: 'Uslub', d: 'Gazetalar hajmni cheklagani uchun qisqa yozishga o‘rgangan: kam so‘z — katta ma’no.' },
      ],
    },
    {
      title: 'Xameleon kim?',
      emoji: '🦎',
      text: 'Xameleonlar (buqalamunlar) — kaltakesaklar oilasi, 90 ga yaqin turi bor. Rangi yorug‘lik va atrof-muhitga qarab tez o‘zgaradi.',
      morph: {
        items: [{ parts: [{ t: 'xameleon', l: 'rangini o‘zgartiradi', c: 'firuza' }], eq: 'ko‘chma ma’no: manfaatga qarab fikrini o‘zgartiradigan odam' }],
      },
    },
    {
      title: 'O‘qishga tayyorlanamiz',
      emoji: '📖',
      text: 'Hikoya XIX asr ikkinchi yarmida Rossiyadagi kichik shaharchada kechadi. Bosh qahramon — politsiya nazoratchisi Ochumelov.',
      memo: { d: 'Tarjima — Abdulla Qahhorniki. Audiovariantini O‘zbekiston xalq artisti Amin Turdiyev o‘qigan.' },
    },
  ],

  /* ───────────── 63-dars. «Xameleon»: matn ───────────── */
  'ad7-xameleon-matn': [
    {
      title: 'Bozor maydoni',
      emoji: '🏪',
      text: 'Yangi shinel kiygan Ochumelov bozordan o‘tmoqda; orqasidan gorodovoy Yeldirin musodara qilingan krijovnik to‘la g‘alvirni ko‘tarib kelyapti. Birdan qichqiriq: zargar Xryukinning barmog‘ini kuchukcha tishlagan emish. Bir zumda olomon yig‘iladi.',
      memo: { d: 'Zerikkan olomon tomosha izlaydi — har qanday janjal ular uchun ermak.' },
    },
    {
      title: 'Ochumelovning «rangi»',
      emoji: '🦎',
      table: {
        head: ['Kim aytdi?', 'It kimniki?', 'Ochumelov qarori'],
        rows: [
          ['—', 'noma’lum', 'egasiga jarima, itni yo‘qotish'],
          ['olomondan kimdir', 'general Jigalovniki', 'Xryukin o‘zi barmog‘ini teshgan'],
          ['gorodovoy', 'generalniki emas', 'rasvo it, Xryukinni himoya qilish'],
          ['gorodovoy, olomon', 'ehtimol generalniki', 'itni generalga eltish'],
          ['oshpaz Proxor', 'generalniki emas', 'sayoq it — o‘ldirish kerak'],
          ['oshpaz Proxor', 'general ukasiniki', 'itga mehr, Xryukinga do‘q'],
        ],
      },
      memo: { e: '🔑', d: 'Qaror haqiqatga emas, itning egasi kimligiga — amalga qarab o‘zgaradi.' },
    },
    {
      title: 'Shinel detali',
      emoji: '🧥',
      compare: {
        plain: true,
        labels: ['It generalniki bo‘lsa', 'Yana noaniq bo‘lsa'],
        rows: [{ bad: '«Kun isib ketdi» — shinelni yechtiradi', good: '«Shamol turdi» — qayta kiyadi' }],
      },
      quote: { text: 'Yeldirin, qani paltomni yechib ol: juda ham kun isib ketdi!', by: 'Ochumelov (A. Qahhor tarjimasi)' },
      memo: { d: 'Shinel — ichki hayajon, qo‘rquv va «rang o‘zgartirish» belgisi.' },
    },
  ],

  /* ───────────── 64-dars. «Xameleon»: muhokama ───────────── */
  'ad7-xameleon-muhokama': [
    {
      title: 'Muhokama qilamiz',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Ochumelov munosabati necha marta o‘zgardi?', good: 'Dastlabki qarordan keyin besh marta' },
          { bad: 'O‘zgarish qanday vositalar bilan ko‘rsatiladi?', good: 'Shinel detali, «Himm...» undovi, nutq ohangi, takror' },
          { bad: 'Olomon qanday rol o‘ynaydi?', good: 'Tomoshabin: gap tarqatadi, oxirida zaifni — Xryukinni masxara qiladi' },
        ],
      },
    },
    {
      title: 'Kim «xameleon»?',
      emoji: '🦎',
      tree: {
        root: '«Rang» o‘zgartiruvchilar',
        branches: [
          { e: '👮', t: 'Ochumelov', d: 'Fikrini amal egasiga qarab o‘zgartiradi.' },
          { e: '💍', t: 'Xryukin', d: 'Tovon ilinjida arz qiladi.' },
          { e: '🧺', t: 'Yeldirin', d: 'Ehtiyotkor ikkilanadi.' },
          { e: '👥', t: 'Olomon', d: 'Kuchli tomonga og‘adi.' },
        ],
      },
    },
    {
      title: 'Sahnalashtiramiz',
      emoji: '🎭',
      steps: [
        { e: '👥', t: 'Rollar', d: 'Ochumelov, Xryukin, Yeldirin, Proxor, olomon, hikoyachi.' },
        { e: '🗣️', t: 'Ohang', d: 'Ochumelov: buyruqli → qo‘rqoq → yaltoq; Xryukin: arzgo‘y → yolvoruvchi.' },
        { e: '🧥', t: 'Rekvizit', d: 'Shinel (kurtka), g‘alvir, o‘yinchoq it.' },
        { e: '👏', t: 'Baholash', d: 'Qaysi aktyor xarakterni yaxshiroq ochdi?' },
      ],
    },
  ],

  /* ───────────── 65-dars. Satira va yumor. Detal ───────────── */
  'ad7-xameleon-satira': [
    {
      title: 'Yumor va satira',
      emoji: '😏',
      compare: {
        plain: true,
        labels: ['😄 Yumor', '🗡️ Satira'],
        rows: [
          { bad: 'Hazil-mutoyiba, yengil kulgi', good: 'Achchiq, keskin kulgi' },
          { bad: 'Ayrim kishilardagi nuqsonlar', good: 'Jamiyatdagi xavfli illatlar' },
          { bad: 'Tuzatishga da’vat', good: 'Butunlay yo‘qotishga chorlov' },
        ],
      },
      memo: { e: '🎯', d: '«Xameleon» — asosan satira: amalparastlik, yaltoqlik va adolatsizlik keskin fosh etiladi.' },
    },
    {
      title: 'Detal',
      emoji: '🔎',
      rule: 'Detal — badiiy obrazning muallif tomonidan ajratib ko‘rsatilgan muhim elementi. U qahramon va voqeani yorqin tasavvur qilishga, asar g‘oyasini tushunishga yordam beradi: buyum, tashqi ko‘rinish, nutq yoki xatti-harakatdagi o‘ziga xoslik.',
      ruleLabel: 'Ta’rif',
      memo: { d: 'Misol: gorodovoy qo‘lidagi musodara qilingan krijovnik to‘la g‘alvir. Jinoyatga qarshi kurashishi kerak bo‘lgan mansabdorlar oddiy sotuvchining mevasini tortib olgan.' },
    },
    {
      title: 'Detallar jadvali',
      emoji: '📋',
      table: {
        head: ['Obraz', 'Detal', 'Nimani ochadi?'],
        rows: [
          ['Ochumelov', 'yangi shinel, tuguncha, «Himm...»', 'o‘zgaruvchan, ta’magir amaldor'],
          ['Xryukin', 'qonli barmoq — «g‘alaba tug‘i»', 'arzgo‘y, tovon ilinjidagi ayyor'],
          ['Yeldirin', 'krijovnikli g‘alvir', 'musodara ijrochisi, ehtiyotkor'],
          ['it', 'titrash, yoshli ko‘zlar', 'haqiqiy jabrlanuvchi'],
        ],
      },
    },
  ],

  /* ───────────── 66-dars. Adabiyot va tasviriy san’at ───────────── */
  'ad7-tasviriy': [
    {
      title: 'Ikki xil portret',
      emoji: '🖼️',
      compare: {
        plain: true,
        labels: ['✍️ Adabiyotda', '🎨 Tasviriy san’atda'],
        rows: [
          { bad: 'So‘z bilan chiziladi', good: 'Rang, chiziq, yorug‘lik' },
          { bad: 'Tashqi ko‘rinish + ichki dunyo', good: 'Bir lahzadagi holat' },
          { bad: 'Harakat va vaqtda o‘zgarishi mumkin', good: 'Ichki dunyo nigoh va qiyofada' },
        ],
      },
    },
    {
      title: 'Oybek tasvirlagan Navoiy',
      emoji: '📖',
      text: 'Oybekning «Navoiy» romanida shoir shunday tasvirlanadi: boshida ko‘k taqyaga o‘ralgan salla, egnida odmi to‘n va chakmon; qomati baland, ingichka, lekin pishiq; barmoqlari uzun va nafis; qisqa qora soqol; yuzida tafakkur, ma’naviy qudrat va yengil horg‘inlik; ko‘zlarida iroda kuchi.',
      tree: {
        root: 'Portret qatlamlari',
        branches: [
          { e: '👳', t: 'Tashqi', ex: ['salla', 'to‘n, chakmon', 'qomat', 'soqol'] },
          { e: '🧠', t: 'Ichki', ex: ['tafakkur', 'ma’naviy qudrat', 'horg‘inlik', 'iroda'] },
        ],
      },
      memo: { d: 'Darslikdagi Navoiy portretlari (V. Kaydalov, A. Aliqulov, G. Nikitin) bilan solishtiring: qaysi biri Oybek tasviriga yaqin?' },
    },
    {
      title: 'Rasmni so‘z bilan tasvirlaymiz',
      emoji: '✍️',
      steps: [
        { e: '1', t: 'Tanlang', d: '«Mehnatkash portreti» (P. Benkov), «Opa-singillar» (R. Ahmedov) yoki «Sholizorda» (N. Pak).' },
        { e: '2', t: 'Tashqi qiyofa', d: 'Yuz, qomat, kiyim, rang, fon.' },
        { e: '3', t: 'Ichki dunyo', d: 'Nigoh, holat, kayfiyat.' },
        { e: '4', t: 'O‘qing', d: 'Sinf qaysi rasm ekanini topadi.' },
      ],
    },
  ],

  /* ───────────── 4-CHSB ───────────── */
  'ad7-chsb-4': [
    {
      title: '4-CHSB: chorak yakuni',
      emoji: '📋',
      text: 'IV chorak — «Turfa qiyofalar» bo‘yicha summativ baholash (40 ball).',
      tree: {
        root: 'Takrorlash xaritasi',
        branches: [
          { e: '📚', t: 'Asarlar', ex: ['«Qiyomat qarz»', '«Baliq ovi»', '«Xameleon»'] },
          { e: '🌿', t: 'Lirika', ex: ['Zunnunova', 'Iqbol Mirzo'] },
          { e: '🧭', t: 'Nazariya', ex: ['detal', 'yumor va satira', 'retrospektiva', 'ramz'] },
        ],
      },
    },
    {
      title: 'Namunaviy mashq: «Qoplon»',
      emoji: '🐕',
      text: 'Darslikdagi takrorlash matni: garajda ishlaydigan Qurbonboy direktor Tillayevga yordam berib, Qoplon ismli it olib keladi va ishonchini qozonadi. Tillayev nafaqaga chiqqach, Qurbonboy itni olib ketadi — it yangi direktorning hovlisida paydo bo‘ladi.',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Asosiy g‘oya?', good: 'Xushomadgo‘y insonga emas, amalga xizmat qiladi' },
          { bad: 'Qaysi detal Qurbonboyni ochadi?', good: 'It — kimning kursisi bo‘lsa, o‘sha hovliga o‘tadi' },
          { bad: 'Satira yoki yumor?', good: 'Satira: xushomadgo‘ylik — jamiyat illati' },
        ],
      },
    },
    {
      title: 'Muvaffaqiyat sirlari',
      emoji: '🗝️',
      cards: [
        { e: '🔎', t: 'Detalni toping', d: 'U xarakter haqida nima aytadi?' },
        { e: '😏', t: 'Kulgini aniqlang', d: 'Yengil — yumor; achchiq, fosh etuvchi — satira.' },
        { e: '📝', t: 'Dalil', d: 'Javobni matndan lavha bilan isbotlang.' },
      ],
      table: {
        head: ['Qism (taxminiy)', 'Ball'],
        rows: [
          ['Test va moslashtirish', '20'],
          ['Parcha: g‘oya, detal, satira yoki yumor', '10'],
          ['Qisqa yozma javob', '10'],
        ],
      },
    },
  ],

  /* ───────────── 4-CHSB tahlili va yil yakuni ───────────── */
  'ad7-chsb-4-tahlil': [
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Har qanday kulgini yumor deyish', good: 'Illatni achchiq fosh etsa — satira' },
          { bad: 'Detalni topib, izohlamaslik', good: 'Detalning maqsadini ham ayting' },
          { bad: 'Komil — hikoya qiluvchi', good: 'Komron — hikoya qiluvchi uka, Komil — aka' },
          { bad: 'Xryukin — gorodovoy', good: 'Xryukin — zargar, Yeldirin — gorodovoy' },
        ],
      },
    },
    {
      title: '7-sinf adabiyot xaritasi',
      emoji: '🗺️',
      steps: [
        { e: 'I', t: 'Inson va tabiat', d: '«Oqbo‘yin», «Lobo», «Chol va dengiz» — syujet, retrospektiva, peyzaj, ramz.' },
        { e: 'II', t: 'Vatan va oila', d: '«Gumbazdagi nur», «Ota», Vatan lirikasi — doston, barmoq tizimi.' },
        { e: 'III', t: 'O‘tmishdan sadolar', d: 'Navoiy, Uvaysiy, «Mehrobdan chayon», «Yulduzli tunlar» — qit’a, fard, g‘azal, konflikt.' },
        { e: 'IV', t: 'Turfa qiyofalar', d: '«Qiyomat qarz», «Baliq ovi», «Xameleon» — detal, yumor va satira.' },
      ],
    },
    {
      title: 'Yozgi mutolaa',
      emoji: '☀️',
      cards: [
        { e: '📗', t: 'Abdulla Qodiriy', d: '«Uloqda»' },
        { e: '📘', t: 'Pirimqul Qodirov', d: '«Ilinj»' },
        { e: '📙', t: 'O‘lmas Umarbekov', d: '«Sovg‘a»' },
        { e: '📕', t: 'Qamchibek Kenja', d: '«Lafz»' },
        { e: '📓', t: 'Anton Chexov', d: '«Latta»' },
      ],
      memo: { d: 'Darslikda mustaqil o‘qishga tavsiya qilingan asarlar. Yozgi mutolaa — ixtiyoriy.' },
    },
  ],
};
