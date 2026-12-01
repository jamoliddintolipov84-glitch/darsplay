/* 10-sinf Ona tili — XI bob «Takrorlash» (darslik: 191–221-betlar). */

export const OT10_D10 = {
  /* ───────────── 58-dars. O‘qish savodxonligi ───────────── */
  'ot10-58': [
    {
      title: 'O‘qish savodxonligi',
      emoji: '📖',
      text: 'Matndan kerakli ma’lumotni topish, uni izohlash va baholash, jadval va diagrammani o‘qiy olish. Xalqaro tadqiqotlar (PISA, PIRLS) aynan shu ko‘nikmani tekshiradi.',
      tree: {
        root: 'Uch ko‘nikma',
        branches: [
          { e: '🔎', t: 'Topish', ex: ['raqam', 'sana', 'ism'] },
          { e: '🧩', t: 'Izohlash', ex: ['so‘z ma’nosi', 'sabab', 'maqsad'] },
          { e: '⚖️', t: 'Baholash', ex: ['muallif maqsadi', 'to‘g‘ri / noto‘g‘ri / berilmagan'] },
        ],
      },
    },
    {
      title: '«Qon topshirish» matni',
      emoji: '🩸',
      facts: [
        { n: '450 ml', l: 'donordan olinadi' },
        { n: '18–65', l: 'yosh — donorlik' },
        { n: '8 hafta', l: 'topshirishlar orasidagi tanaffus' },
      ],
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: '«Sterillangan» ma’nosi?', good: 'Mikroblardan to‘liq tozalangan' },
          { bad: '70 kun oldin qon topshirgan 30 yoshli sog‘lom erkak yana topshira oladimi?', good: 'Ha: 8 hafta = 56 kun' },
          { bad: 'Matnning asosiy maqsadi?', good: 'Odamlarni qon topshirishga undash' },
        ],
      },
    },
    {
      title: '«Oyda o‘sgan paxta»',
      emoji: '🌱',
      text: '«Jajji akademik» matniga ko‘ra, Xitoyning «Chan’e-4» qurilmasidagi qutida tarixda ilk bor Oy sathida paxta urug‘i unib chiqqan.',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Fazoda birinchi o‘stirilgan o‘simlik — paxta.', good: '❌ Stansiyada avval ham o‘stirilgan; paxta Oyda birinchi' },
          { bad: 'Xitoyliklar Oyda birinchi bo‘lib o‘simlik ko‘kartirdi.', good: '✅ To‘g‘ri' },
        ],
      },
      memo: { e: '📅', t: 'Diqqat', d: '«Chan’e-4» Oyga 2019-yil 3-yanvarda qo‘ngan. Darslikdagi sanani shu bilan solishtiring.' },
    },
    {
      title: 'Jadval va raqamlar',
      emoji: '📊',
      compare: {
        plain: true,
        labels: ['Hukm', 'Tekshiruv'],
        rows: [
          { bad: '1991-yilda tug‘ilish hozirgidan ancha yuqori bo‘lgan.', good: '❌ 1991: 723,4 ming; 2019: 815,9 ming' },
          { bad: 'Respublikada daromad 10 yilda 8 barobar o‘sdi.', good: '❌ 1 641,7 → 8 908,4: taxminan 5,4 barobar' },
        ],
      },
      memo: { e: '🔑', d: 'Hukmdagi har bir raqam va so‘zni («har doim», «faqat», «ancha») matn bilan solishtiring.' },
    },
  ],

  /* ───────────── 59-dars. Grammatik savodxonlik ───────────── */
  'ot10-59': [
    {
      title: 'Imlo testlari',
      emoji: '🔤',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'kelayapti, o‘tkach, tugulgan', good: 'kelyapti, o‘tgach, tugilgan' },
          { bad: 'nutuq, do‘s', good: 'nutq, do‘st' },
          { bad: 'meyor', good: 'me’yor' },
          { bad: 'dek-abr', good: 'de-kabr' },
          { bad: 'shogir, mumkun', good: 'shogird, mumkin' },
        ],
      },
    },
    {
      title: 'Uslub va qo‘shimcha',
      emoji: '🎨',
      compare: {
        rows: [
          { bad: '...litsenziyasiz yo‘lovchilarni tashish qonunga xilof.', good: 'Yo‘lovchilarni litsenziyasiz tashish qonunga xilof.', why: '«Litsenziyasiz» — tashishga tegishli.' },
          { bad: 'Buni jamoada tashabbus uyg‘onishidan ko‘rinib turibdi.', good: 'Bu jamoada tashabbus uyg‘onishidan ko‘rinib turibdi.', why: '-ni ortiqcha.' },
          { bad: 'Ko‘chmas mulk haqida tuzulgan bitim.', good: 'Ko‘chmas mulk haqida tuzilgan bitim.' },
        ],
      },
      sents: {
        title: 'Tushum kelishigi qayerda?',
        items: [{ s: 'Sheriklariga yordam {qo‘lini|tushum} uzatadi, {safini|tushum} kengaytirib, yangi {g‘alabani|tushum} ko‘zlaydi.' }],
      },
    },
    {
      title: 'Qo‘shma so‘z va bosh harf',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['Qo‘shib', 'Ajratib'],
        rows: [
          { bad: 'havorang, molboqar, tog‘olcha', good: 'liq to‘la, O‘rta Osiyo, tarjimayi hol' },
          { bad: 'ko‘zoynak, To‘rtko‘l, biroz, suvosti', good: 'har kuni, o‘n ming' },
        ],
      },
      memo: { d: 'To‘g‘ri: «Oliy va o‘rta maxsus ta’lim vazirligi» — faqat birinchi so‘z bosh harf bilan. «Spark» avtomobili — qo‘shtirnoqda; Navoiy nomidagi teatr — qo‘shtirnoqsiz.' },
    },
    {
      title: 'Tinish belgilari',
      emoji: '✒️',
      compare: {
        labels: ['Belgisiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Nilufar: «Akam qayerga ketdilar shu mahalda» — deb xafa bo‘ldi.', good: '«Akam qayerga ketdilar shu mahalda?» — deb xafa bo‘ldi.' },
          { bad: 'Darhaqiqat O‘zbekistonning qayeriga borsangiz darxon kenagas jaloyir nayman kabi joy nomlari bor.', good: 'Darhaqiqat, O‘zbekistonning qayeriga borsangiz, darxon, kenagas, jaloyir, nayman kabi joy nomlari bor.' },
          { bad: 'Otamning akalari ham — haydovchi.', good: 'Otamning akalari ham haydovchi.', why: '«Ham»dan keyin tire qo‘yilmaydi.' },
        ],
      },
    },
  ],

  /* ───────────── 60-dars. Qiyosiy esse: «Internet va kitob» ───────────── */
  'ot10-60': [
    {
      title: 'Qiyosiy esse',
      emoji: '⚖️',
      rule: 'Qiyosiy esseda ikki tushuncha izohlanadi, o‘xshash va farqli tomonlari dalillar bilan solishtiriladi va o‘z xulosangiz beriladi.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['🌐 Internet', '📚 Kitob'],
        rows: [
          { bad: 'Tez, ko‘p, yangi ma’lumot', good: 'Chuqur, izchil bilim' },
          { bad: 'Ishonchsiz manbalar ham bor', good: 'Muharrir tekshirgan matn' },
          { bad: 'Diqqatni tarqatadi', good: 'Diqqatni jamlashga o‘rgatadi' },
        ],
      },
    },
    {
      title: 'Esse tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Ikki tushunchani izohlang.' },
        { e: '🤝', t: 'O‘xshashlik', d: 'Ikkalasi ham bilim manbai.' },
        { e: '↔️', t: 'Farq', d: 'Tezlik va chuqurlik, ishonchlilik — misol bilan.' },
        { e: '💭', t: 'Fikringiz', d: '«Menimcha, ...»' },
        { e: '🏁', t: 'Xulosa', d: 'Hozirgi davrdan kelib chiqib.' },
      ],
    },
    {
      title: 'Foydali iboralar',
      emoji: '🧰',
      sents: {
        items: [
          { s: '{Bir tomondan|qiyoslash}, internet tez; {ikkinchi tomondan|qiyoslash}, u yuzaki.' },
          { s: '{Masalan|dalil}, kitob o‘qigan odam fikrini izchil bayon qiladi.' },
          { s: '{Xulosa qilib aytganda|xulosa}, ikkalasi bir-birini to‘ldiradi.' },
        ],
      },
    },
  ],

  /* ───────────── 4-BSB. Esse ───────────── */
  'ot10-bsb4': [
    {
      title: '4-BSB: esse yozish',
      emoji: '✍️',
      text: 'Esse — muayyan mavzu bo‘yicha erkin, lekin izchil va dalilli shaxsiy fikr bayoni (50 ball, 200–250 so‘z).',
      cards: [
        { e: '🌳', t: 'Inson va tabiat', d: 'Inson tabiatning xo‘jayinimi yoki farzandimi?' },
        { e: '💰', t: 'Boylik va baxt', d: 'Haqiqiy boylik nima?' },
        { e: '🎬', t: 'Film va kitob', d: 'Qaysi biri kuchliroq ta’sir qiladi?' },
        { e: '🤖', t: 'Kelajak kasblari', d: 'Sun’iy aql davrida qanday kasb tanlash kerak?' },
      ],
    },
    {
      title: 'Esse qadamlari',
      emoji: '⏱️',
      steps: [
        { e: '🧠', t: 'O‘ylang — 3 daq.', d: 'Asosiy fikringizni bir gapda yozing.' },
        { e: '🗂️', t: 'Reja — 5 daq.', d: 'Kirish, 2–3 dalil, xulosa.' },
        { e: '✍️', t: 'Yozing — 25 daq.', d: 'Misol, maqol, iqtibos bilan dalillang.' },
        { e: '🔎', t: 'Tekshiring — 5 daq.', d: 'Imlo, tinish belgilari, takrorlar.' },
      ],
      table: {
        head: ['Mezon (taxminiy)', 'Ball'],
        rows: [
          ['Mavzuning ochilishi', '10'],
          ['Dalillar va misollar', '10'],
          ['Tuzilish', '10'],
          ['Uslub va so‘z boyligi', '10'],
          ['Imlo va tinish belgilari', '10'],
        ],
      },
    },
  ],

  /* ───────────── 62-dars. Diagramma bilan ishlash ───────────── */
  'ot10-62': [
    {
      title: 'Diagrammani gapirib berish',
      emoji: '📊',
      text: 'Imtihonda diagrammani ko‘rib, 30 soniya tayyorlanib, mazmunini og‘zaki bayon qilish kerak.',
      steps: [
        { e: '🏷️', t: 'Nima haqida?', d: '«Diagrammada ... ko‘rsatkichi berilgan.»' },
        { e: '⬆️', t: 'Eng yuqori', d: '«Eng ko‘p tashrif ... oyida — ... kishi.»' },
        { e: '⬇️', t: 'Eng past', d: '«Eng kam ko‘rsatkich ... oyiga to‘g‘ri keladi.»' },
        { e: '📈', t: 'Tendensiya', d: 'O‘sish, pasayish yoki barqarorlik.' },
        { e: '🏁', t: 'Sabab va xulosa', d: '«Bunga ... sabab bo‘lishi mumkin.»' },
      ],
    },
    {
      title: 'Foydali iboralar',
      emoji: '🧰',
      sents: {
        items: [
          { s: 'Yozda tashriflar {keskin oshdi|o‘sish} va avgustda {cho‘qqiga chiqdi|eng yuqori}.' },
          { s: 'Kuzda ko‘rsatkich {asta-sekin pasayib bordi|pasayish}.' },
          { s: 'Mart va aprel ko‘rsatkichlari {deyarli o‘zgarmadi|barqarorlik}.' },
          { s: 'Iyulda tashrif yanvardagidan {ikki barobar ko‘p|qiyoslash}.' },
        ],
      },
    },
    {
      title: 'Biletlar',
      emoji: '🎫',
      cards: [
        { e: '📚', t: '1-bilet: kutubxona', d: 'Kitobxonlar tashrifi: eng yuqori 5 671, eng past 2 608 atrofida.' },
        { e: '🏛️', t: '2-bilet: muzey', d: 'Eng ko‘p — 3 805, eng kam — 1 006.' },
        { e: '⚽', t: '3-bilet: stadion', d: 'Eng ko‘p — 5 608, eng kam — 2 000 atrofida.' },
      ],
      memo: { e: '💬', t: 'Namuna', d: '«Diagrammada kutubxonaga tashrif oylar kesimida berilgan. Eng ko‘p tashrif ... oyida — 5 671 kishi. Eng kam — 2 608. Bunga ta’til sabab bo‘lishi mumkin.»' },
    },
  ],

  /* ───────────── 63-dars. Matn ustida ishlash ───────────── */
  'ot10-63': [
    {
      title: '«O‘zbekning soddasi»',
      emoji: '📖',
      text: 'Shukur Xolmirzayev hikoyasida matlubot raisi savodsiz Polvon boboni aldab, katta pulni bo‘yniga qo‘yadi. Ona militsiyaga borishni istaydi, ota esa «insofi bo‘lsa, o‘zi keladi» deydi.',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: '«O‘tirik» so‘zining ma’nosi?', good: 'Yolg‘on, soxta (sheva)' },
          { bad: 'Yomonlikni o‘ylamaydigan, hammaga insof tilaydigan inson?', good: 'Polvon bobo' },
        ],
      },
    },
    {
      title: '«Chaqmoq va momaqaldiroq»',
      emoji: '⚡',
      facts: [
        { n: '300 000 km/s', l: 'yorug‘lik tezligi' },
        { n: '30 000 °', l: 'chaqmoq havosi harorati' },
      ],
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Nega momaqaldiroq chaqmoqdan keyin eshitiladi?', good: 'Tovush yorug‘likdan ancha sekin tarqaladi' },
          { bad: 'Chaqmoq energiyasidan foydalanish yo‘li topilganmi?', good: 'Matnga ko‘ra, yo‘q' },
        ],
      },
    },
    {
      title: 'Oila kodeksi: bola huquqlari',
      emoji: '👨‍👩‍👧',
      compare: {
        plain: true,
        labels: ['Vaziyat', 'Matnga ko‘ra'],
        rows: [
          { bad: '15 yoshli bolaning huquqi buzildi. Sudga kim murojaat qiladi?', good: '14 yoshdan bolaning o‘zi ham murojaat qila oladi' },
          { bad: 'Ajrashgan ota bolani onasi bilan ko‘rishtirmadi.', good: '❌ Bola har ikki ota-onasi bilan ko‘rishish huquqiga ega' },
          { bad: '12 yoshli bolaning ismini undan so‘ramay o‘zgartirishdi.', good: '❌ 10 yoshdan katta bolaning roziligi kerak' },
        ],
      },
    },
    {
      title: 'Strategiya',
      emoji: '🗝️',
      cards: [
        { e: '❓', t: 'Avval savol', d: 'Savolni o‘qib, keyin matnni o‘qing.' },
        { e: '✏️', t: 'Belgilang', d: 'Raqam, sana, ismlarni chizib qo‘ying.' },
        { e: '⚖️', t: 'Solishtiring', d: '«Har doim», «faqat» so‘zlariga e’tibor.' },
      ],
      memo: { e: '🚑', d: '«Bosh miya» matni: bosh jarohatida darhol 103 ga qo‘ng‘iroq qiling.' },
    },
  ],

  /* ───────────── 64-dars. Lug‘at va tinish belgilari testlari ───────────── */
  'ot10-64': [
    {
      title: 'Imlo: h va x',
      emoji: '🔤',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'muxandis, xakam, muxojir', good: 'muhandis, hakam, muhojir' },
          { bad: 'maxsulot, musoboqa, hususiy', good: 'mahsulot, musobaqa, xususiy' },
          { bad: 'yo‘llamma, ischil, tatqiqot', good: 'yo‘llanma, izchil, tadqiqot' },
          { bad: 'qatiy, maqul', good: 'qat’iy, ma’qul' },
          { bad: 'taasurot, tamon', good: 'taassurot, tomon' },
        ],
      },
    },
    {
      title: 'Lug‘at',
      emoji: '📖',
      sents: {
        items: [
          { s: 'Ozuqa zaxiralarimiz ertaga {bitadi|tugaydi}.' },
          { s: '{Ko‘kka ko‘tarmoq|↔ yerga urmoq} — zid ma’noli iboralar.' },
          { s: 'Yoshlik qilib xomxayollarga borib yurmang, usta! — {siz|yakka shaxsga hurmat}' },
        ],
      },
      memo: { d: '«Eplamoq, uddalamoq, sarflamoq» qatorida ma’nodosh bo‘lmagani — sarflamoq.' },
    },
    {
      title: 'Qo‘shimcha va qo‘shma so‘z',
      emoji: '🧩',
      compare: {
        rows: [
          { bad: 'Har bir inson ustozlarining e’zozlashi...', good: 'Har bir inson ustozlarini e’zozlashi...' },
          { bad: '...insonni ruhini tarbiyalaydi.', good: '...insonning ruhini tarbiyalaydi.' },
          { bad: 'Elparvar kishilarni moddiy yordamisiz...', good: 'Elparvar kishilarning moddiy yordamisiz...' },
        ],
      },
      memo: { d: 'Qo‘shib: so‘zboshi, Urto‘qmoq, fotoapparat, tokqaychi. Ajratib: shu yerga, yangidan yangi, och sariq.' },
    },
    {
      title: 'Tinish belgilari',
      emoji: '✒️',
      sents: {
        items: [
          { s: 'Tuhmat ko‘mirga o‘xshaydi{:|izoh} yonmaydi, lekin kuydiradi.' },
          { s: 'Tarixni o‘rganishdan asosiy maqsad {—|ega va kesim ot} milliy o‘zligimizni anglash.' },
          { s: '«Hunari va odobi bo‘lmagan kishidan{, —|vergul va tire} deydi Mahmud Koshg‘ariy{, —|vergul va tire} baxt va davlat ketadi.»' },
        ],
      },
    },
  ],

  /* ───────────── 65-dars. Qiyosiy esse: zamonaviylik va an’ana ───────────── */
  'ot10-65': [
    {
      title: 'Zamonaviylik va an’analarga sodiqlik',
      emoji: '🏺',
      compare: {
        plain: true,
        labels: ['🚀 Zamonaviylik', '🏺 An’anaga sodiqlik'],
        rows: [
          { bad: 'Yangi texnologiya va fikrlashni qabul qilish', good: 'Urf-odat, qadriyat va tilni asrash' },
          { bad: 'Navro‘z va hashar ijtimoiy tarmoqlar orqali tashkil qilinmoqda', good: 'Navro‘z va hashar — ming yillik an’ana' },
          { bad: 'Milliy liboslar zamonaviy modada', good: 'Ota-onani hurmat — o‘zgarmas qadriyat' },
        ],
      },
    },
    {
      title: 'Esse rejasi',
      emoji: '🗂️',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Ikki tushunchani izohlang.' },
        { e: '🤝', t: 'Bog‘liqlik', d: 'Qayerda bir-birini to‘ldiradi?' },
        { e: '↔️', t: 'Ziddiyat', d: 'Qayerda to‘qnashadi?' },
        { e: '💭', t: 'Fikringiz', d: '«Menimcha, ...»' },
        { e: '🏁', t: 'Xulosa', d: 'Yoshlarga tavsiya.' },
      ],
      memo: { e: '✅', d: 'O‘zingizni tekshiring: ikkala tushuncha izohlandimi? Kamida 2 misol bormi? Xulosa lo‘ndami?' },
    },
  ],

  /* ───────────── 66-dars. Mustaqil nutq ───────────── */
  'ot10-66': [
    {
      title: 'Mustaqil nutq imtihoni',
      emoji: '🎤',
      text: 'Biletda uch topshiriq bor. Tayyorlanish uchun 30 soniya beriladi.',
      steps: [
        { e: '👋', t: 'Tanishtiruv', d: 'Ism, maktab, sinf, qiziqishlar — 2–3 gap.' },
        { e: '📖', t: 'Tushuncha', d: '«... deganda men ...ni tushunaman.»' },
        { e: '🤔', t: 'Sabab', d: '«Menimcha, buning sababi ...»' },
      ],
    },
    {
      title: 'Biletlar',
      emoji: '🎫',
      cards: [
        { e: '👨‍👩‍👧', t: 'Farzandlik burchi', d: 'Ba’zilar ota-onasini hurmat qilmaydi, ba’zilar istagini oldindan sezadi. Nega?' },
        { e: '⚖️', t: 'Adolat', d: 'Ba’zilar adolatsizlik qiladi, ba’zilar adolatli. Nega?' },
        { e: '📱', t: 'Ijtimoiy tarmoqlar', d: 'Ba’zilar vaqtini isrof qiladi, ba’zilar foyda oladi. Nega?' },
      ],
      memo: { d: 'Qoidalar: fikrni rejalashtiring, faktga tayaning, vazmin gapiring, «menimcha»dan foydalaning, varvarizm va jargondan qoching.' },
    },
  ],

  /* ───────────── 4-CHSB ───────────── */
  'ot10-chsb4': [
    {
      title: '4-CHSB: yil yakuni',
      emoji: '🏁',
      tree: {
        root: 'To‘rt savodxonlik',
        branches: [
          { e: '📖', t: 'O‘qish', ex: ['matn va jadval', 'to‘g‘ri / noto‘g‘ri'] },
          { e: '🧩', t: 'Grammatik', ex: ['imlo', 'uslub', 'tinish belgilari'] },
          { e: '✍️', t: 'Yozish', ex: ['qiyosiy esse', 'qisqartirish'] },
          { e: '🎤', t: 'Nutq', ex: ['diagramma', 'mustaqil nutq'] },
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
          { bad: 'Qisqartirishda qo‘shma gap nimaga aylanadi?', good: 'Sodda gapga' },
          { bad: 'Kelayapti yoki kelyapti?', good: 'Kelyapti' },
          { bad: 'Muhandis yoki muxandis?', good: 'Muhandis' },
          { bad: 'Duduqlanishni qaysi belgi bildiradi?', good: 'Ko‘p nuqta' },
        ],
      },
      table: {
        head: ['Qism (taxminiy)', 'Ball'],
        rows: [
          ['Matn bo‘yicha savollar', '10'],
          ['Grammatik test', '10'],
          ['Matnni qisqartirish', '8'],
          ['Qisqa esse', '12'],
        ],
      },
    },
  ],

  /* ───────────── 4-CHSB tahlili ───────────── */
  'ot10-chsb4-tahlil': [
    {
      title: 'Yil xaritasi',
      emoji: '🗺️',
      steps: [
        { e: '❤️', t: 'I–III bob', d: 'Matn turlari, nutq uslublari, so‘z uslubiyati, imlo.' },
        { e: '🕊️', t: 'IV–VI bob', d: 'Nutq sofligi, gap uslubiyati, sheva, asos va qo‘shimcha imlosi.' },
        { e: '🎬', t: 'VII–IX bob', d: 'Zamon va nisbat, ma’no ko‘chishi, matn qismlari, tinish belgilari.' },
        { e: '🌿', t: 'X–XI bob', d: 'Qisqartirish, kengaytirish, to‘rt savodxonlik.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'muxandis, xakam, hususiy', good: 'muhandis, hakam, xususiy' },
          { bad: 'kelayapti, tug‘ulmoq', good: 'kelyapti, tug‘ilmoq' },
          { bad: 'Esse: bitta tushuncha izohlanmagan', good: 'Ikkala tushuncha ham izohlanadi' },
        ],
      },
      memo: { e: '☀️', d: 'Yozga reja: «Yozda ... ni mashq qilaman» deb bir gap yozing.' },
    },
  ],
};
