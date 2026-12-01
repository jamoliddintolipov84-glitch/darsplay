/* 10-sinf Ona tili — II bob «Jamiyatning bir bo‘lagiman» (darslik: 23–43-betlar). */

export const OT10_D2 = {
  /* ───────────── 6-dars. «Hikikomori». Uslubiy xatolar ───────────── */
  'ot10-6': [
    {
      title: '«Hikikomori»: jamiyatdan ayro odamlar',
      emoji: '🚪',
      rule: 'Hikikomori (qisqasi — hikki) — o‘z ixtiyori bilan jamiyatdan uzilgan, ijtimoiy aloqalardan qochadigan, o‘qish va ishni tashlab qo‘ygan odamlar. Bu hodisa ayniqsa Yaponiyada keng tarqalgan.',
      ruleLabel: 'Ta’rif',
      facts: [
        { n: '800 000+', l: 'Yaponiyadagi hikkilar' },
        { n: '~30', l: 'yosh — o‘rtacha yoshi' },
        { n: '1998', l: 'T. Saito: «Hikikomori: abadiy o‘smirlar»' },
      ],
    },
    {
      title: 'Matn mazmuni',
      emoji: '🛏️',
      tree: {
        root: 'Hikki hayoti',
        branches: [
          { e: '🌙', t: 'Turmush tarzi', d: 'Xonasida uxlaydi, kompyuter va telefon bilan vaqt o‘tkazadi; asosiy hayot — tunda.' },
          { e: '❓', t: 'Sabablari', d: 'Fe’l-atvor, sotsiofobiya, tushkunlik, bulling; ba’zilar mas’uliyatsiz hayotni qulay deb tanlaydi.' },
          { e: '🛒', t: 'Agorafobdan farqi', d: 'Agorafob ko‘chaga chiqishdan qo‘rqadi. Hikki do‘konga chiqadi — u qo‘rqmaydi, xohlamaydi.' },
          { e: '🗾', t: 'Nega Yaponiyada?', d: 'Oilalar o‘smirni to‘liq ta’minlay oladi; muammoni yashirish odati.' },
        ],
      },
      memo: { e: '💬', d: '«Hikikomori»ni o‘zbekcha qanday atash mumkin? Matnning o‘zida «xonanishinlik» ishlatilgan; «uyqamal», «odamovi» ham taklif qilinadi.' },
    },
    {
      title: 'Uslubiy xatolar',
      emoji: '⚠️',
      rule: 'Birliklarni (qo‘shimcha, so‘z, iboralarni) qo‘llashga doir me’yorlarning buzilishi oqibatida uslubiy xato kelib chiqadi.',
      tree: {
        root: 'Uslubiy xato turlari',
        branches: [
          { e: '🧷', t: 'Qo‘shimcha', ex: ['keraksiz qo‘llash', 'yanglish qo‘llash'] },
          { e: '🔤', t: 'So‘z', ex: ['sinonimni yanglish tanlash', 'paronimni adashtirish', 'keraksiz takror'] },
          { e: '🎭', t: 'Ibora', ex: ['yanglish qo‘llash'] },
          { e: '🧠', t: 'Mantiq', ex: ['mantiqiy xatolik'] },
        ],
      },
    },
    {
      title: 'Darslikdagi yetti xato',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'Choyxonada uchta do‘stlarim bilan o‘tirdik.', good: 'Choyxonada uchta do‘stim bilan o‘tirdik.', why: 'Qo‘shimchani keraksiz qo‘llash: sondan keyin -lar kelmaydi.' },
          { bad: 'Kitobni bitta varag‘i yo‘q ekan.', good: 'Kitobning bitta varag‘i yo‘q ekan.', why: 'Qo‘shimchani yanglish qo‘llash.' },
          { bad: 'Ozg‘ingina, suluv yigit ekan.', good: 'Ozg‘ingina, kelishgan yigit ekan.', why: '«Suluv» — qizlarga nisbatan.' },
          { bad: 'Bobomni yoqlashga ketyapman.', good: 'Bobomni yo‘qlashga ketyapman.', why: 'Paronim: yoqlamoq — himoya qilmoq.' },
          { bad: 'Sen haqingda sendan so‘ray qolay degandim.', good: 'Sen haqingda o‘zingdan so‘ray qolay degandim.', why: 'Keraksiz takror.' },
          { bad: 'U butkul oyoq uzatgan (ketgan ma’nosida).', good: 'U bu yerlardan butkul bosh olib ketgan.', why: '«Oyoq uzatmoq» — o‘lmoq.' },
          { bad: 'U nafaqat kitdan, balki akuladan ham katta.', good: 'U nafaqat akuladan, balki kitdan ham katta.', why: 'Mantiq: kichikdan kattaga.' },
        ],
      },
    },
    {
      title: 'Xatoni tuzatamiz (6.5)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Men va Sodiq teatrga bordim.', good: 'Sodiq bilan men teatrga bordik.' },
          { bad: 'Har bir xabarlar nazoratdan o‘tadi.', good: 'Har bir xabar nazoratdan o‘tadi.' },
          { bad: 'Sen o‘qishga aniq kirasan.', good: 'Sen o‘qishga albatta kirasan.' },
          { bad: '«Xamsa» — Navoiyning shox asari.', good: '«Xamsa» — Navoiyning shoh asari.' },
          { bad: 'X asrga mos yodgorliklar.', good: 'X asrga oid yodgorliklar.' },
        ],
      },
    },
    {
      title: 'Paronimlar',
      emoji: '👂',
      rule: 'Paronimlar — talaffuzi yaqin, ma’nosi boshqa-boshqa so‘zlar. Ularni almashtirib yuborish uslubiy xatoga olib keladi.',
      sents: {
        items: [
          { s: 'Navoiy — o‘zbek {adabiy|adabiyotga oid} tilining asoschisi. Bu {abadiy|mangu} do‘stlik.' },
          { s: '«Xamsa» — {shoh|eng yaxshi} asar. Daraxt {shoxi|novda} sindi.' },
          { s: 'Bemorni {yo‘qladik|holidan xabar oldik}. Haqiqatni {yoqladi|himoya qildi}.' },
          { s: 'Yuzida kichik {xol|dog‘cha} bor. Bemorning {holi|ahvoli} yaxshi.' },
        ],
      },
    },
    {
      title: 'Nutq so‘zlash: illat haqida',
      emoji: '🎤',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Qaysi illat haqida gapirishingizni ayting. Noan’anaviy kirish: kichik voqea yoki iqtibos.' },
        { e: '🧱', t: 'Asosiy qism', d: 'Illatning ko‘rinishlari, jamiyatga ta’siri, o‘z fikringiz.' },
        { e: '🏁', t: 'Xulosa', d: 'So‘ngso‘z va chorlov; tinglovchilarga tashakkur.' },
      ],
      memo: { e: '🧳', t: 'Til sandig‘i: MUNCHOQ', d: '«Bonchuq» ← «bo‘yinchoq»: bo‘yinga taqiladigan taqinchoq. b va m almashadi: bo‘yin — mo‘yin, buni — muni, burch — murch.' },
    },
  ],

  /* ───────────── 7-dars. Odatlar. Sinonimlar uslubiyati ───────────── */
  'ot10-7': [
    {
      title: 'Dunyo xalqlarining odatlari',
      emoji: '🌍',
      cards: [
        { e: '☔', t: 'Yaponiya', d: 'Yomg‘irda haydovchi birinchi tushib, yo‘lovchilar soyabon ochguncha ularni pana qiladi.' },
        { e: '📖', t: 'Gruziya', d: 'Kelin-kuyovga Rustavelining «Yo‘lbars terisini yopingan pahlavon» asari sovg‘a qilinadi.' },
        { e: '🎬', t: 'Italiya', d: 'Kinoteatrda film o‘rtasida 5 daqiqalik tanaffus.' },
        { e: '🏗️', t: 'Shvetsiya', d: 'Qurilish to‘siqlarida kattalar va bolalar uchun turli balandlikdagi darchalar.' },
      ],
      memo: { e: '💬', d: 'Qaysi odatni yurtimizga olib kelardingiz? Javobni adabiy til me’yorida asoslang.' },
    },
    {
      title: 'Sinonimlar uslubiyati',
      emoji: '🎚️',
      rule: 'Sinonimlarning ma’nosi yaqin bo‘lsa-da, bir xil emas. Ular bo‘yog‘i, uslubi va davriga ko‘ra farqlanadi.',
      tree: {
        root: 'Sinonimlar qanday farqlanadi?',
        branches: [
          { e: '🔊', t: 'Bo‘yoq kuchi', ex: ['kambag‘al — yo‘qsil', 'bo‘sh — latta'] },
          { e: '🙂', t: 'Ijobiy — salbiy', ex: ['jilmaymoq — tirjaymoq', 'yuz — bashara'] },
          { e: '📄', t: 'Uslubi', ex: ['ruxsat — izn', 'bermoq — taqdim qilmoq'] },
          { e: '🏺', t: 'Davri', ex: ['osmon — gardun', 'dushman — yog‘iy'] },
        ],
      },
    },
    {
      title: 'Bitta gap — turli bo‘yoq',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Qiz menga qarab {jilmaydi|ijobiy}.' },
          { s: 'U menga qarab {tirjaydi|salbiy}.' },
          { s: 'Rahbar mukofotni {taqdim etdi|rasmiy}. Akam menga kitob {berdi|betaraf}.' },
          { s: '{Gardun|eskirgan, badiiy} zulmidan shoir nola qiladi.' },
        ],
      },
    },
    {
      title: '«Osmon»ning sinonimlari',
      emoji: '🌌',
      compare: {
        plain: true,
        labels: ['Gap', 'Sinonim'],
        rows: [
          { bad: 'Osmon tiniq.', good: 'samo, ko‘k' },
          { bad: 'Bozorda narxlar osmon.', good: 'baland, qimmat' },
          { bad: 'Buncha osmon bo‘lmasa bu bola!', good: 'mag‘rur, kibrli' },
        ],
      },
      memo: { d: 'Bir so‘z turli ma’nolari bilan har xil so‘zlarga sinonim bo‘ladi. Sinonim gap ichida oydinlashadi; ko‘chma ma’noda so‘z boshqa turkumdagi so‘zga ham sinonim bo‘lishi mumkin.' },
    },
    {
      title: 'Matnda almashtiramiz (7.4)',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Hikkilar hayoti {bir xil|ayni} ssenariy asosida o‘tadi.' },
          { s: 'Bunday hayotni tanlaganlar ham {talaygina|bir qancha}.' },
          { s: 'Ularning {haqiqiy|rosmana} hayoti tunda boshlanadi.' },
          { s: 'Muammo davlat {miqyosida|darajasida} hal qilinmoqda.' },
          { s: 'Ota-onalar farzandini qaytarishga harakat qilib {ko‘rishadi|urinishadi}.' },
        ],
      },
    },
    {
      title: 'Bizdagi odatlar: kerakmi?',
      emoji: '🗳️',
      cards: [
        { e: '🧹', t: 'Yangi kelinning saharda ko‘cha supurishi' },
        { e: '🏠', t: 'Ota uyining kenja farzandga qolishi' },
        { e: '🪑', t: 'Old partalarda a’lochilar o‘tirishi' },
        { e: '👶', t: 'Chaqaloqni beshikka belash' },
      ],
      memo: { d: 'Har bir odat uchun «kerak» va «kerak emas» degan dalillarni sinonimlardan to‘g‘ri foydalanib bayon qiling.' },
    },
  ],

  /* ───────────── 8-dars. Illatlar. Eskirgan so‘zlar ───────────── */
  'ot10-8': [
    {
      title: 'Behbudiy: «Ikki qattol dushman»',
      emoji: '📰',
      text: '1915-yil, «Oyina» jurnali. Mahmudxo‘ja Behbudiy xalqni kasalliklardan ham yomonroq ikki «qattol dushman» kemirayotganini yozadi.',
      quote: { text: '...to‘y, azo ismindagi ikki qattol dushmanni derman.', by: 'Mahmudxo‘ja Behbudiy' },
    },
    {
      title: 'Maqola mazmuni',
      emoji: '⚖️',
      steps: [
        { e: '⏳', t: 'Ta’ziya', d: 'Ma’raka va xudoyilar deb haftalab, oylab ishdan qolinadi.' },
        { e: '😢', t: 'Merosxo‘r zarari', d: 'Xudoyi deb yetim va bevalar merosi sotiladi; varis darbadar bo‘ladi.' },
        { e: '💍', t: 'To‘y', d: 'O‘rtahol odam to‘yga katta pul sarflab, oxiri ota-bobo mulkini sotib qarz uzadi.' },
        { e: '🏫', t: 'Yechim', d: 'Bu pulni ilm, maktab va masjidga sarflasak, ilg‘or xalqlardek taraqqiy etamiz.' },
      ],
      memo: { e: '💬', d: 'Behbudiy aytgan illatlar bugun ham bormi? Dalil bilan fikr bildiring.' },
    },
    {
      title: 'Eskirgan so‘zlar',
      emoji: '🏺',
      rule: 'So‘zlar ikki sababga ko‘ra eskiradi: 1) ular nomlagan tushuncha yo‘qoladi — tarixiy so‘zlar; 2) ular o‘rnida boshqa so‘z faol qo‘llanadi — arxaik so‘zlar.',
      tree: {
        root: 'Eskirgan so‘zlar',
        branches: [
          { e: '🏹', t: 'Tarixiy so‘zlar', d: 'Tushunchaning o‘zi yo‘q.', ex: ['palaxmon', 'kanizak', 'jizya', 'jallod', 'qutidor'] },
          { e: '🪶', t: 'Arxaik so‘zlar', d: 'Tushuncha bor, nomi boshqa.', ex: ['mujgon → kiprik', 'dudoq → lab', 'ilig → qo‘l', 'g‘ani → boy', 'gardun → osmon'] },
        ],
      },
      memo: { d: 'Eskirgan so‘zlar tarixiy asarlarda davr ruhini berish uchun ishlatiladi. Bugungi rasmiy va ilmiy matnda — faqat hozirgi muqobili.' },
    },
    {
      title: 'Maqoladagi so‘zlar (8.2)',
      emoji: '🔤',
      morph: {
        items: [
          { parts: [{ t: 'sarvat', c: 'slate' }], eq: 'boylik' },
          { parts: [{ t: 'sag‘ir', c: 'slate' }], eq: 'yetim' },
          { parts: [{ t: 'mushtipar', c: 'slate' }], eq: 'ojiz, zaif' },
          { parts: [{ t: 'zillat', c: 'slate' }], eq: 'xor-zorlik' },
          { parts: [{ t: 'qattol', c: 'slate' }], eq: 'o‘ldiruvchi, qotil' },
          { parts: [{ t: 'miskinat', c: 'slate' }], eq: 'qashshoqlik' },
          { parts: [{ t: 'varisa', c: 'slate' }], eq: 'merosxo‘r' },
        ],
      },
    },
    {
      title: 'Bugungi tilda yozamiz (8.3)',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Behbudiy (1915)', 'Bugungi adabiy til'],
        rows: [
          { bad: '...zaxm-u maraznimi gumon etarsiz?', good: '...zaxm-u maraz deb o‘ylaysizmi?' },
          { bad: 'Biz na uchun Xudo va rasulni so‘zig‘a amal qilmaymiz?', good: 'Biz nima uchun Xudo va rasulning so‘ziga amal qilmaymiz?' },
          { bad: 'Har kun o‘lgon ila-da qutulmas.', good: 'Har kuni o‘lgani bilan ham qutulmaydi.' },
          { bad: '...kelar zamonamizni o‘ylayluk.', good: '...kelajagimizni o‘ylaylik.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «Ustoz otangdan ulug‘»',
      emoji: '🧳',
      text: 'Maqol mantiqsizdek ko‘rinadi, ba’zilar uni «otangdek ulug‘» deb o‘zgartiradi. Aslida maqolda bo‘rttirish usuli qo‘llangan.',
      compare: {
        plain: true,
        labels: ['Maqol', 'Ma’nosi'],
        rows: [
          { bad: 'Ustoz otangdan ulug‘.', good: 'Ustozning ulug‘ligini ta’kidlash: hatto otangdan ham.' },
          { bad: 'Otangni o‘ldirganga onangni ber.', good: 'Yomonlikka ham yaxshilik bilan javob ber.' },
        ],
      },
    },
  ],

  /* ───────────── 9-dars. Ismlar. Bosh harflar imlosi ───────────── */
  'ot10-9': [
    {
      title: 'Ism va odat',
      emoji: '🏷️',
      compare: {
        plain: true,
        labels: ['Ismlar', 'Qachon qo‘yilgan'],
        rows: [
          { bad: 'Muqaddam / Soniya', good: 'oiladagi birinchi / ikkinchi farzandga' },
          { bad: 'Jumavoy, Jumagul', good: 'juma kuni tug‘ilganga' },
          { bad: 'Navro‘za', good: 'Navro‘zda tug‘ilganga' },
          { bad: 'Yodgor', good: 'otasi yoki onasi vafot etgan chaqaloqqa' },
          { bad: 'O‘g‘iloy, Ulbo‘lsin', good: 'ketma-ket qizlardan keyin o‘g‘il niyatida' },
          { bad: 'Yashar, Tursun, O‘lmas', good: 'chaqaloq yashab ketsin deb' },
          { bad: 'O‘rol', good: 'kindigiga o‘ralib tug‘ilganda' },
        ],
      },
    },
    {
      title: 'Ismni o‘zgartirish',
      emoji: '📝',
      steps: [
        { e: '🎂', t: '16 yoshdan', d: 'Fuqaro ismini, familiyasini, ota ismini o‘zgartirishi mumkin.' },
        { e: '🏢', t: 'FHDY bo‘limi', d: 'Ariza, pasport nusxasi, tug‘ilganlik guvohnomasi, surat.' },
        { e: '✅', t: 'Yangi guvohnoma', d: 'Tekshiruvdan so‘ng beriladi.' },
      ],
      memo: { d: '-bek, -jon, -xon, -bonu; -ov(a), -yev(a); -ovich, -ovna; o‘g‘li, qizi kabilarni olib tashlash yoki qo‘shish — yoshdan qat’i nazar mumkin.' },
    },
    {
      title: 'Eng ko‘p qo‘yilgan ismlar',
      emoji: '📊',
      table: {
        head: ['Yil', 'O‘g‘il bola', 'Qiz bola'],
        rows: [
          ['2017', 'Azizbek', 'Madina'],
          ['2018', 'Mustafo', 'Soliha'],
          ['2019–2022', 'Muhammadali', 'Soliha'],
        ],
      },
      memo: { d: 'Manba: Davlat xizmatlari agentligi. Xulosa: ko‘pchilik diniy ma’noli, Payg‘ambar va sahobalar nomi bilan bog‘liq ismlarni tanlamoqda.' },
    },
    {
      title: 'Bosh harflar imlosi',
      emoji: '🔠',
      rule: 'Tilimizga bosh harf tushunchasi XX asr 1-yarmida kirib kelgan: arab alifbosidagi eski o‘zbek yozuvida bosh va kichik harf farqi yo‘q edi.',
      ruleLabel: 'Tarix',
      table: {
        head: ['Bosh harf bilan yoziladi', 'Misollar'],
        rows: [
          ['Kishi nomlari', 'Aziza, Olimov, Nosir qizi, Beruniy'],
          ['Joy nomlari', 'Yaqin Sharq, Janubiy Koreya, Andijon'],
          ['Osmon jismlari', 'Quyosh, Oy, Mars, Hulkar, Tinchlik dengizi (Oyda)'],
          ['Qo‘shtirnoqdagi nomlar', '«Paxtakor» (stadion), «Qo‘rqma» (roman), «Ermak» (pista)'],
          ['Bayram nomlari', 'Mustaqillik kuni, Ramazon hayiti, Navro‘z bayrami'],
          ['Gap va she’r satri boshi', 'Bir kuni Afandi ovga chiqibdi.'],
          ['Bosh harfli qisqartmalar', 'BMT, DTM, AES'],
        ],
      },
    },
    {
      title: 'Katta yoki kichik? (9.4)',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Bulutlar orasidan {quyosh|oddiy ma’no: kichik} ko‘rindi. Yer {Quyosh|osmon jismi: katta} atrofida aylanadi.' },
          { s: 'Bizning {respublikada|turdosh ot} uy-joy qimmat. Men O‘zbekiston {Respublikasi|nom tarkibi} fuqarosiman.' },
          { s: 'Menga {Sharq|joy nomi} adabiyoti yoqadi. Biz {sharq|tomon: kichik} tomonga yurdik.' },
          { s: '{«Marslik»|film nomi} filmini ko‘rdim. Asar bir {marslik|turdosh}ning Yerga qo‘nishidan boshlanadi.' },
        ],
      },
    },
    {
      title: 'Xorij ismlari va imlo',
      emoji: '🌐',
      compare: {
        plain: true,
        labels: ['Xorijda', 'O‘zbekchada'],
        rows: [
          { bad: 'Isaak, Avraam, Iakov', good: 'Is’hoq, Ibrohim, Yoqub' },
          { bad: 'Iosif, Solomon, Jesus', good: 'Yusuf, Sulaymon, Iso' },
        ],
      },
      memo: { e: '🧩', t: 'Mantiq vaqti', d: 'Samira → Amira → amir → mir (Mirzo, Mirjalol) → mi (nota).' },
    },
    {
      title: 'Ismlarning to‘g‘ri yozilishi',
      emoji: '✏️',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'Shoxrux, Shoxruh', good: 'Shohruh' },
          { bad: 'Aslbek', good: 'Asilbek' },
          { bad: 'Bekzot', good: 'Bekzod' },
          { bad: 'Xasanxo‘ja', good: 'Hasanxo‘ja' },
          { bad: 'Mayram', good: 'Maryam' },
          { bad: 'Isxoq, Ishoq', good: 'Is’hoq' },
        ],
      },
    },
  ],

  /* ───────────── 1-BSB ───────────── */
  'ot10-bsb1': [
    {
      title: '1-BSB: nimalarni takrorlaymiz?',
      emoji: '📋',
      text: 'I va II boblar bo‘yicha bo‘lim summativ baholashi (50 ball).',
      tree: {
        root: 'Takrorlash xaritasi',
        branches: [
          { e: '📚', t: 'Matn', ex: ['yozma / og‘zaki', 'monolog / dialog', 'mikro / makro', 'hikoya / tasviriy / muhokama'] },
          { e: '🎨', t: 'Uslublar', ex: ['so‘zlashuv', 'publitsistik', 'ilmiy', 'rasmiy', 'badiiy'] },
          { e: '🔤', t: 'Leksika', ex: ['sinonim va antonim uslubiyati', 'paronimlar', 'eskirgan so‘zlar'] },
          { e: '✏️', t: 'Imlo va uslub', ex: ['uslubiy xatolar', 'bosh harflar imlosi'] },
        ],
      },
    },
    {
      title: 'Uslubni aniqlang',
      emoji: '🎨',
      compare: {
        plain: true,
        labels: ['Parcha', 'Uslub'],
        rows: [
          { bad: 'Menga 3 kunlik ta’til berishingizni so‘rayman.', good: '📄 rasmiy' },
          { bad: 'Oy kabi yuzlar, kulib boqishlar...', good: '🎭 badiiy' },
          { bad: 'Tana harakatining ulushi 55 foizni tashkil etadi.', good: '🔬 ilmiy-ommabop' },
          { bad: 'Anaqa, ertaga bormaymizmi?', good: '🗣️ so‘zlashuv' },
        ],
      },
    },
    {
      title: 'Xatoni tuzating',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'Beshta o‘quvchilar keldi.', good: 'Beshta o‘quvchi keldi.' },
          { bad: 'Ustozimni yoqlab bordim.', good: 'Ustozimni yo‘qlab bordim.' },
          { bad: 'Bu — shoirning shox asari.', good: 'Bu — shoirning shoh asari.' },
          { bad: 'Yer quyosh atrofida aylanadi.', good: 'Yer Quyosh atrofida aylanadi.' },
        ],
      },
    },
    {
      title: 'Yozma ish: argumentli esse',
      emoji: '✍️',
      cards: [
        { e: '📱', t: 'Hikkilar va telefon', d: 'Yoshlar telefon tufayli jamiyatdan uzilyaptimi?' },
        { e: '💍', t: 'Dabdabali to‘ylar', d: 'Behbudiy aytgan illat bugun ham bormi?' },
        { e: '🏷️', t: 'Ism tanlash', d: 'Farzandga ism qo‘yishda nimaga e’tibor berish kerak?' },
        { e: '🎓', t: 'O‘qishmi, ishmi?', d: 'Maktabdan keyin qaysi yo‘l ma’qul?' },
      ],
      memo: { d: 'Taxminiy baholash (ustoz o‘zgartirishi mumkin): savol-javob 10, uslub 8, xatolarni tuzatish 12, esse 20 — jami 50 ball.' },
    },
  ],

  /* ───────────── 11-dars. Kishining o‘rni. Olmoshlar ───────────── */
  'ot10-11': [
    {
      title: 'Bir dona mix',
      emoji: '🧲',
      text: '«Prussiyalik onalar allasi» she’rida ona farzandiga vatan qanday qo‘ldan ketganini aytadi. Sabablar zanjiri:',
      steps: [
        { e: '🧲', t: 'Taqachiga bitta mix yetmadi' },
        { e: '🐎', t: 'Ot taqasiz qoldi, sarkarda otdan yiqildi' },
        { e: '⚔️', t: 'Sarkarda halok bo‘ldi, qo‘shin yengildi' },
        { e: '🏰', t: 'Shahar dushman qo‘liga o‘tdi' },
      ],
      rule: 'Jamiyatda kichik ish, kichik odam bo‘lmaydi: har kimning o‘rni bor. Bir kishining beparvoligi butun xalqqa qimmatga tushishi mumkin.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'Har bir kasbning o‘rni bor',
      emoji: '🧑‍🔧',
      cards: [
        { e: '🧹', t: 'Farroshlar', d: 'Hayotda farroshlarning muhim o‘rni bor...' },
        { e: '🏠', t: 'Uy bekalari', d: 'Ularning xizmatini ham yuqori baholashimiz kerak...' },
        { e: '✂️', t: 'Sartaroshlar', d: 'Ularning xizmatisiz hayotni tasavvur qilish qiyin...' },
        { e: '🌐', t: 'Tarjimonlar', d: 'Tarjimonlar hamisha kerak...' },
      ],
    },
    {
      title: 'Olmoshlarning qo‘llanishi',
      emoji: '🎭',
      rule: 'Olmoshlar nutq ravon bo‘lishida, muallifning ijobiy yoki salbiy munosabatini yaqqol ifodalashda muhim ahamiyatga ega.',
      sents: {
        items: [
          { s: 'Shoir chekinmadi, {u|takrorning oldini olish} chekinishi mumkin emas edi.' },
          { s: '{O‘zlarida|kesatish} ham ayb bor.' },
          { s: '{Biz|kamtarlik: men o‘rnida} ham qarab turmaymiz.' },
          { s: 'Yana {anavining|mensimaslik} gapiga kirdingmi?' },
          { s: 'Aka, {siz|hurmat} ham biroz dam oling.' },
          { s: '{Senlarga|qo‘pollik} aytilgan edi-ku!' },
        ],
      },
    },
    {
      title: '«Sizmi yo sen?»',
      emoji: '🙇',
      text: 'Zuhriddin Isomiddinov o‘zbeklarning bir-birini sizlab gaplashishini milliy mentalitet belgisi deb biladi.',
      compare: {
        plain: true,
        labels: ['O‘zbekona', 'Boshqacha'],
        rows: [
          { bad: '«O‘zlaridan bo‘lsin»', good: '«Sen boshla»' },
          { bad: '«U kishi aytdilar»', good: '«Anavi aytdi»' },
          { bad: '«Iltimos, suyanmangiz»', good: 'Qat’iy taqiq: «Suyanmang!»' },
          { bad: '«Boshqalar qayerda?»', good: '«Hamma qayerda?»' },
        ],
      },
      memo: { d: 'Kichiklarga, hatto notanish bolaga ham «siz» deymiz; ba’zi viloyatlarda o‘z farzandini ham sizlashadi.' },
    },
    {
      title: '«Birov» so‘zi (10.4)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'O‘sha kungi voqeani {birov|hech kim} bilmasin.' },
          { s: 'Qolaver: {birov|kimdir} seni haydayaptimi?' },
          { s: '{Birovlardan|begonalardan} qarz olishing nimasi?!' },
          { s: '«{Birovlarga|ishora, kesatiq} atirimizning hidi yoqmas emish», — dedi xotiniga shama qilib.' },
        ],
      },
      memo: { e: '🧳', t: 'Til sandig‘i: KIMSAN', d: 'Kimsan (kimson) — «Navoiy asarlari lug‘ati»ga ko‘ra, oltinga o‘xshash yaltiroq modda. Kimsanboy — «oltinday yaltiroq».' },
    },
  ],
};
