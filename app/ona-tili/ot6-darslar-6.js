/* 6-sinf Ona tili — 51–60-darslar (darslik: «Ona tili 6», RTM, 2022, 96–114-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D6 = {
  /* ───────────── 51-dars. Import va eksport. Infografika ───────────── */
  'ot6-51': [
    {
      title: 'Import yoki eksport?',
      emoji: '🚢',
      text: 'Do‘kondagi mahsulotlar qayerda ishlab chiqarilgan? Ba’zilari O‘zbekistonda, ba’zilari esa boshqa davlatlardan keltirilgan. Bugun shu haqda gaplashamiz.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Import va eksport tovarlari • infografika va diagrammani o‘qish • maqola tuzilishi • fikrni izchil ifodalash • qo‘shma sifatlar • kelishiklar • taqdimot.' },
    },
    {
      title: 'Ikki asosiy tushuncha',
      emoji: '📌',
      rule: 'Eksport — davlat o‘zida ishlab chiqarilgan mahsulotni boshqa davlatga sotishi. Import — mahsulotni boshqa davlatdan sotib olish. Tashqi savdo aylanmasi — eksport va import yig‘indisi.',
      compare: {
        plain: true,
        labels: ['Eksport (sotamiz)', 'Import (sotib olamiz)'],
        rows: [
          { bad: 'oltin va rangli metallar', good: 'samolyot' },
          { bad: 'tabiiy gaz', good: 'turli dastgohlar' },
          { bad: 'paxta', good: 'kiyim-kechak' },
          { bad: 'qishloq xo‘jaligi mahsulotlari', good: 'dori-darmon' },
        ],
      },
    },
    {
      title: 'Infografikani o‘qiymiz',
      emoji: '📊',
      text: 'Darslikdagi infografika (96-bet): 2021-yilda O‘zbekistonning tashqi savdo aylanmasi.',
      facts: [
        { n: '≈16 mlrd $', l: 'eksport' },
        { n: '≈25 mlrd $', l: 'import' },
        { n: '≈41 mlrd $', l: 'tashqi savdo aylanmasi (yig‘indi)' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Raqamlar darslik infografikasidan, yaxlitlangan. Aniq qiymatlarni darslikdagi rasmdan tekshiring.' },
    },
    {
      title: 'Savollar',
      emoji: '💬',
      reveal: [
        { q: '2021-yilda qaysi biri ko‘p: eksportmi yoki import?', a: 'Import — sotib olganimiz sotganimizdan ko‘p bo‘lgan.' },
        { q: 'Nega biz ba’zi narsalarni sotib olamiz?', a: 'Ularni hali o‘zimiz ishlab chiqarmaymiz yoki yetarli ishlab chiqara olmaymiz.' },
        { q: 'Davlat rivoji uchun nima ko‘proq kerak?', a: 'Eksport — ayniqsa tayyor mahsulot eksporti.' },
      ],
    },
    {
      title: 'Qaysi biri ko‘p bo‘lsin?',
      emoji: '⚖️',
      vs: {
        q: 'Davlatimiz rivojlanishi uchun ko‘proq eksport qilish kerakmi yoki import?',
        a: { t: 'Ko‘proq eksport', pts: ['Mamlakatga pul kiradi', 'Zavodlar va ish o‘rinlari ko‘payadi'] },
        b: { t: 'Import ham kerak', pts: ['Yangi texnologiya keltiriladi', 'O‘zimizda yo‘q mahsulotlar topiladi'] },
      },
    },
    {
      title: 'Og‘zaki taqdimot',
      emoji: '🎤',
      mission: { t: '1 daqiqalik hisobot', d: 'Juftlikda infografikaga qarab 2021-yildagi tashqi savdo haqida 1 daqiqalik og‘zaki hisobot tayyorlang: eksport qancha, import qancha, qaysi biri ko‘p, bundan qanday xulosa chiqadi.', sec: 300 },
    },
  ],

  /* ───────────── 52-dars. Diagramma bilan ishlash. Iqtisodga oid atamalar ───────────── */
  'ot6-52': [
    {
      title: 'Diagramma: mahsulot turlari',
      emoji: '📈',
      text: 'Darslikdagi diagrammada (97-bet) 2021-yilgi eksport va import mahsulot turlari bo‘yicha ko‘rsatilgan.',
      cards: [
        { e: '🍞', t: 'Oziq-ovqat va ichimliklar', d: 'shakar, o‘simlik yog‘i, meva-sabzavot' },
        { e: '🌿', t: 'Xomashyo', d: 'paxta tolasi, yog‘och, ip' },
        { e: '⛽', t: 'Yonilg‘i', d: 'tabiiy gaz, benzin, ko‘mir' },
        { e: '🧪', t: 'Kimyoviy moddalar', d: 'o‘g‘it, plastmassa, bo‘yoq' },
        { e: '🧵', t: 'Sanoat mollari', d: 'gazlama, sement, metall buyumlar' },
        { e: '⚙️', t: 'Mashina va uskunalar', d: 'avtomobil, dastgoh, kompyuter' },
        { e: '📦', t: 'Tayyor mahsulotlar', d: 'kiyim, poyabzal, mebel' },
        { e: '🛎️', t: 'Xizmatlar', d: 'turizm, transport, aloqa' },
        { e: '🪙', t: 'Oltin va rangli metallar', d: 'oltin, mis, kumush' },
      ],
    },
    {
      title: 'Diagrammani o‘qish tartibi',
      emoji: '🔎',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'Nima haqida, qaysi yil?' },
        { e: '2', t: 'Ranglar', d: 'Qaysi rang eksport, qaysi biri import?' },
        { e: '3', t: 'Ustunlar', d: 'Har bir ustun qaysi mahsulot turi?' },
        { e: '4', t: 'O‘lchov', d: 'Chap tomondagi raqamlar — qiymat.' },
        { e: '5', t: 'Xulosa', d: 'Eng ko‘p sotiladigan va eng ko‘p sotib olinadigan tur.' },
      ],
      memo: { e: '📖', t: 'Topshiriq', d: 'Darslikdagi diagrammaga qarab ayting: eksportda va importda qaysi ustun eng baland?' },
    },
    {
      title: 'Iqtisodiy atamalar',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['eksport', 'mahsulotni chet davlatga sotish'],
          ['import', 'mahsulotni chet davlatdan sotib olish'],
          ['tashqi savdo aylanmasi', 'eksport va import yig‘indisi'],
          ['tovar', 'sotish uchun ishlab chiqarilgan mahsulot'],
          ['xomashyo', 'qayta ishlanmagan dastlabki material'],
          ['tayyor mahsulot', 'qayta ishlangan, iste’molga tayyor tovar'],
          ['iqtisod', 'ishlab chiqarish, savdo va xo‘jalik tizimi'],
        ],
      },
    },
    {
      title: 'Mahsulot nima uchun kerak?',
      emoji: '💭',
      reveal: [
        { q: 'Yonilg‘i nima uchun kerak?', a: 'Uyni isitish, mashina yurgizish, elektr ishlab chiqarish uchun.' },
        { q: 'Mashina va uskunalarni nega ko‘p sotib olamiz?', a: 'Zavod va fabrikalarni jihozlash uchun; ularni o‘zimiz kam ishlab chiqaramiz.' },
        { q: 'Xizmatlar ham sotiladimi?', a: 'Ha: turizm, transport tashish, aloqa xizmatlari ham eksport bo‘ladi.' },
      ],
    },
    {
      title: 'Bir mahsulot — bir matn',
      emoji: '✍️',
      mission: { t: 'Mahsulot elchisi', d: 'Har guruh bitta mahsulot turini tanlab, u O‘zbekiston iqtisodi uchun qanchalik foydali ekanini 5–6 gapda yozadi va sinfga o‘qib beradi.', sec: 420 },
    },
  ],

  /* ───────────── 53-dars. «Eksport yoki import?». Maqola qismlari. So‘z va qo‘shimchalar ───────────── */
  'ot6-53': [
    {
      title: '«Eksport yoki import?»',
      emoji: '📰',
      text: '«Jajji akademik» jurnalidan olingan maqola (99-bet, bayon). O‘zbekiston asosan xomashyo sotadi, tayyor mahsulotni esa ko‘proq sotib oladi. Bu xomashyoni qayta ishlaydigan zavodlar kamligini bildiradi; xomashyodan tayyor mahsulot yasab sotayotgan xorijliklar esa yaxshi daromad oladi.',
      memo: { e: '💡', t: 'Maqola xulosasi', d: 'Eksportbop tovarlar ishlab chiqarishga e’tibor qaratish kerak: eksporti ko‘p davlatning iqtisodi baquvvat, aholisi farovon bo‘ladi.' },
    },
    {
      title: 'Maqola matnining qismlari',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Sarlavha', d: '«Eksport yoki import?»' },
        { e: '2', t: 'Kirish', d: 'Bu so‘zlarni hamma eshitgan, tushunish qiyin emas.' },
        { e: '3', t: 'Muhim ma’lumot', d: 'Eksport va importning ta’rifi.' },
        { e: '4', t: 'Misollar bilan tushuntirish', d: 'O‘zbekiston nimani sotadi, nimani sotib oladi.' },
        { e: '5', t: 'Muammo va tahlil', d: 'Xomashyo ko‘p sotiladi — zavodlar kam.' },
        { e: '6', t: 'Xulosa va yechim', d: 'Eksportbop tovar ishlab chiqarish kerak.' },
        { e: '7', t: 'Fikrlashga undovchi savol', d: 'Tadbirkor bo‘lsangiz, eksport bilan shug‘ullanasizmi yoki import?' },
        { e: '8', t: 'Manba', d: '«Jajji akademik» jurnalidan.' },
      ],
    },
    {
      title: 'Qismlar ustida savollar',
      emoji: '💬',
      reveal: [
        { q: 'Ikkinchi qism nega «Kirish»?', a: 'O‘quvchini mavzuga olib kiradi, qiziqish uyg‘otadi.' },
        { q: '«Muammo va tahlil»dagi muammo qaysi gap?', a: '«Biz asosan xomashyoni ko‘p eksport qilamiz. Tayyor mahsulotni esa ko‘proq import qilamiz.»' },
        { q: 'Oxirgi savol nima uchun berilgan?', a: 'O‘quvchini o‘ylashga, o‘z fikrini bildirishga undash uchun.' },
      ],
    },
    {
      title: 'So‘z + qo‘shimcha = sifat',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'eksport', l: 'ot', c: 'blue' }, { t: 'bop', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'hunar', l: 'ot', c: 'blue' }, { t: 'mand', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'quvvat', l: 'ot', c: 'blue' }, { t: 'li', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'ser', l: 'old qo‘shimcha', c: 'amber' }, { t: 'daromad', l: 'ot', c: 'blue' }] },
          { parts: [{ t: 'qadim', l: 'ot', c: 'blue' }, { t: 'gi', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'xaridor', l: 'ot', c: 'blue' }, { t: 'gir', l: 'sifat yasovchi', c: 'amber' }] },
        ],
      },
      examples: ['bozorbop', 'puldor', 'talabchan', 'baquvvat', 'serdaromad', 'qadimgi'],
    },
    {
      title: 'Qo‘shma sifatlar imlosi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'mehnat sevar', good: 'mehnatsevar', why: 'Qo‘shma sifat qo‘shib yoziladi.' },
          { bad: 'xush muomala', good: 'xushmuomala', why: 'Qo‘shib.' },
          { bad: 'jon kuyar', good: 'jonkuyar', why: 'Qo‘shib.' },
          { bad: 'ish yoqmas', good: 'ishyoqmas', why: 'Qo‘shib.' },
          { bad: 'kam xarj', good: 'kamxarj', why: 'Qo‘shib.' },
          { bad: 'xaridor talab', good: 'xaridortalab', why: 'Qo‘shib.' },
        ],
      },
    },
    {
      title: 'Maqola yozamiz',
      emoji: '✍️',
      mission: { t: 'Uch qismli maqola', d: 'O‘zingiz tanlagan mavzuda (masalan, «Mahalliy mahsulot — mening tanlovim») kirish, muammo va tahlil, xulosa qismlaridan iborat qisqa maqola yozing. Kamida 2 ta yasama yoki qo‘shma sifat ishlating.', sec: 600 },
    },
  ],

  /* ───────────── 54-dars. Kelishik shakllari va ularning imlosi ───────────── */
  'ot6-54': [
    {
      title: 'Kelishik nima?',
      emoji: '🔗',
      rule: 'Bir so‘zga qo‘shilib, shu so‘zni ikkinchi so‘zga bog‘lovchi qo‘shimchalar kelishik shakllari sanaladi. O‘zbek tilida oltita kelishik bor. Kelishik qo‘shimchalarini yanglish qo‘llash uslubiy xato hisoblanadi.',
      ruleLabel: 'Qoida (darslik, 102-bet)',
    },
    {
      title: 'Olti kelishik',
      emoji: '📋',
      table: {
        head: ['Kelishik', 'Qo‘shimcha', 'So‘roq', 'Misol'],
        rows: [
          ['Bosh', '—', 'kim? nima?', 'davlat'],
          ['Qaratqich', '-ning', 'kimning? nimaning?', 'dori-darmonning qismi'],
          ['Tushum', '-ni', 'kimni? nimani?', 'mahsulotlarini sotadi'],
          ['Jo‘nalish', '-ga (-ka, -qa)', 'kimga? qayerga?', 'davlatga sotadi'],
          ['O‘rin-payt', '-da', 'kimda? qayerda?', 'O‘zbekistonda'],
          ['Chiqish', '-dan', 'kimdan? qayerdan?', 'davlatdan sotib oladi'],
        ],
      },
    },
    {
      title: 'Jo‘nalish kelishigi imlosi',
      emoji: '✏️',
      rule: 'k bilan tugagan so‘zga -ka, q bilan tugagan so‘zga -qa qo‘shiladi: yurak — yurakka, qishloq — qishloqqa. Boshqa holatlarda -ga: davlatga, bozorga.',
      morph: {
        items: [
          { parts: [{ t: 'yurak', c: 'blue' }, { t: 'ka', l: '-ga → -ka', c: 'amber' }] },
          { parts: [{ t: 'qishloq', c: 'blue' }, { t: 'qa', l: '-ga → -qa', c: 'amber' }] },
          { parts: [{ t: 'tog‘', c: 'blue' }, { t: 'ga', l: 'g‘ dan keyin -ga', c: 'amber' }] },
          { parts: [{ t: 'bozor', c: 'blue' }, { t: 'ga', c: 'amber' }] },
        ],
      },
      memo: { e: '💡', t: 'Eslab qoling', d: 'tog‘ + ga = tog‘ga (tovqa emas!), bog‘ + ga = bog‘ga.' },
    },
    {
      title: 'Mos kelishikni qo‘ying',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Agar import mahsulotlari{ni|tushum} o‘zimiz ishlab chiqarganimizda...' },
          { s: 'Chet davlat{dan|chiqish} biror narsa sotib olganimizda...' },
          { s: 'Pullar o‘sha davlat{ga|jo‘nalish} chiqib ketadi.' },
          { s: 'Biz bor e’tiborimiz{ni|tushum} eksportbop tovarlarga qaratishimiz kerak.' },
          { s: 'Shu davlat{ning|qaratqich} iqtisodi baquvvat bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Uslubiy xatolar',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Kitobni varag‘i yirtildi.', good: 'Kitobning varag‘i yirtildi.', why: 'Qaratqich -ning kerak.' },
          { bad: 'Men maktabga keldim, maktabdan o‘qiyman.', good: '... maktabda o‘qiyman.', why: 'Joy — o‘rin-payt -da.' },
          { bad: 'Akamdan kitobni berdim.', good: 'Akamga kitobni berdim.', why: 'Yo‘nalish — jo‘nalish -ga.' },
          { bad: 'qishloqga', good: 'qishloqqa', why: 'q dan keyin -qa.' },
        ],
      },
    },
    {
      title: 'Kelishik ovi',
      emoji: '🎯',
      mission: { t: 'Jadvalni to‘ldiring', d: 'Jamoalar «Eksport yoki import?» matnidan har bir kelishikka 2 tadan misol topadi va bog‘langan so‘zi bilan yozadi (masalan, «davlatga sotsa» — jo‘nalish). Eng tez va to‘g‘ri to‘ldirgan jamoa g‘olib.', sec: 420 },
    },
  ],

  /* ───────────── 55-dars. Atamalar. «2035-yildagi tashqi savdo aylanmasi» taqdimotiga tayyorlanish ───────────── */
  'ot6-55': [
    {
      title: 'Atamalarni izohlaymiz',
      emoji: '📖',
      reveal: [
        { q: 'Import —', a: 'mahsulotni boshqa davlatdan sotib olish.' },
        { q: 'Eksport —', a: 'o‘zimizda ishlab chiqarilgan mahsulotni boshqa davlatga sotish.' },
        { q: 'Tashqi savdo aylanmasi —', a: 'ma’lum davrdagi eksport va import qiymatining yig‘indisi.' },
        { q: 'Tovar —', a: 'sotish uchun ishlab chiqarilgan mahsulot.' },
        { q: 'Xomashyo —', a: 'qayta ishlanmagan, mahsulot tayyorlanadigan dastlabki material.' },
      ],
    },
    {
      title: '2035-yilni tasavvur qiling',
      emoji: '🔮',
      text: '2035-yilda siz taxminan 26–27 yoshda bo‘lasiz. O‘zbekiston iqtisodi qanday bo‘ladi? Tasavvuringizga va olgan bilimlaringizga tayanib, hisobot taqdimotini tayyorlang.',
      list: ['Umumiy tashqi savdo aylanmasi qancha bo‘ladi (AQSh dollarida)?', 'Uning qancha qismi eksport, qanchasi import?', 'Qanday tovarlar eksport va import qilinadi — diagramma yoki boshqa ko‘rgazma bilan.'],
      memo: { e: '⚠️', t: 'Eslatma', d: 'Bu bashorat — taxminiy raqamlar. Ularni asoslab bering: nega aynan shunday deb o‘ylaysiz?' },
    },
    {
      title: 'Taqdimot rejasi',
      emoji: '🗂️',
      steps: [
        { e: '1', t: 'Kirish', d: 'Salomlashish, mavzu va maqsad.' },
        { e: '2', t: 'Raqamlar', d: 'Umumiy aylanma, eksport va import ulushi.' },
        { e: '3', t: 'Diagramma', d: 'Tovar turlari bo‘yicha.' },
        { e: '4', t: 'Asoslash', d: 'Nega shunday bo‘ladi? Qanday zavodlar quriladi?' },
        { e: '5', t: 'Xulosa', d: 'Bu yurt uchun nimani anglatadi?' },
      ],
    },
    {
      title: 'Diagramma chizish',
      emoji: '📊',
      table: {
        head: ['Tovar turi', 'Eksport (namuna)', 'Import (namuna)'],
        rows: [
          ['tayyor mahsulotlar', 'ko‘p', 'kam'],
          ['xomashyo', 'kam', 'o‘rtacha'],
          ['mashina va uskunalar', 'o‘rtacha', 'ko‘p'],
          ['xizmatlar (turizm, IT)', 'ko‘p', 'o‘rtacha'],
        ],
      },
      memo: { e: '💡', t: 'Maslahat', d: 'Ustunli diagrammada eksport va importni ikki xil rangda ko‘rsating, sarlavha va o‘lchov birligini yozing.' },
    },
    {
      title: 'Guruhda tayyorlanamiz',
      emoji: '👥',
      mission: { t: 'Hisobot tayyorlash', d: 'Guruhlar 2035-yil uchun hisobot raqamlarini belgilab, diagramma chizadi va 3 daqiqalik nutqni taqsimlaydi: kim kirish, kim raqamlar, kim xulosa aytadi.', sec: 900 },
    },
  ],

  /* ───────────── 56-dars. Taqdimot muhokamasi ───────────── */
  'ot6-56': [
    {
      title: 'Taqdimot qoidalari',
      emoji: '🎤',
      list: ['butun sinfning e’tiborini jalb qiling;', 'ma’ruzaning asosiy maqsadini ayting;', 'ajratilgan vaqtdan (3 daqiqa) chiqmang;', 'nutqingiz izchil va ravon bo‘lsin.'],
      facts: [{ n: '3', l: 'daqiqa — har guruh uchun' }],
    },
    {
      title: 'Taqdimotlar',
      emoji: '📺',
      mission: { t: '«O‘zbekiston — 2035»', d: 'Har guruh 3 daqiqada hisobotini taqdim etadi. Qolganlar baholash varag‘iga qisqa izoh yozadi.', sec: 900 },
    },
    {
      title: 'Baholash varag‘i',
      emoji: '📋',
      table: {
        head: ['Mezon', 'Ha', 'Qisman', 'Yo‘q'],
        rows: [
          ['E’tiborni jalb qildi', '', '', ''],
          ['Maqsadni aniq aytdi', '', '', ''],
          ['Vaqtga sig‘di', '', '', ''],
          ['Nutqi izchil va ravon', '', '', ''],
          ['Raqamlarni asosladi', '', '', ''],
        ],
      },
    },
    {
      title: 'Munosabat qanday yoziladi?',
      emoji: '✍️',
      doc: { title: 'Namuna', text: 'Nodir: – o‘z nutqi va harakatlari bilan barchani jalb qila oldi; – diagrammasi aniq va tushunarli edi; – bir xil fikrni bir necha marta takrorladi; – vaqtdan biroz chiqib ketdi.', from: 'Darslik namunasi asosida (104-bet)' },
      memo: { e: '🤝', t: 'Odob', d: 'Avval yutuqni, keyin kamchilikni ayting. Kamchilikni tuzatish yo‘lini ham taklif qiling.' },
    },
    {
      title: 'Yakuniy savollar',
      emoji: '🏁',
      reveal: [
        { q: 'Qaysi guruhning bashorati eng asosli bo‘ldi? Nega?', a: 'Sinf muhokamasi asosida.' },
        { q: 'Taqdimotda eng qiyin narsa nima bo‘ldi?', a: 'Masalan: vaqtga sig‘ish, raqamlarni asoslash, hayajonni yengish.' },
        { q: 'Keyingi safar nimani yaxshilaysiz?', a: 'Har kim o‘zi uchun bitta maqsad qo‘yadi.' },
      ],
    },
  ],

  /* ───────────── 57-dars. Soliqlar va ularning turlari. Infografika ───────────── */
  'ot6-57': [
    {
      title: 'Soliqlarni to‘lab borasizmi?',
      emoji: '🏛️',
      text: 'Maktab, shifoxona, yo‘l — bularning hammasi qanday pulga quriladi? Javob — soliqlar.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Soliqlar va ularning turlari, ijtimoiy ahamiyati • infografika • sifat darajalari • gaplarni bog‘lovchi vositalar • ma’ruza.' },
    },
    {
      title: 'Soliq turlari',
      emoji: '📋',
      cards: [
        { e: '🏠', t: 'Mol-mulk solig‘i', d: 'Odamlar egalik qilayotgan mol-mulk uchun to‘laydi.' },
        { e: '💼', t: 'Daromad solig‘i', d: 'Daromadning bir qismini davlatga to‘laydi.' },
        { e: '🌾', t: 'Yer solig‘i', d: 'Foydalanilayotgan yer maydoni uchun to‘lanadi.' },
      ],
    },
    {
      title: 'Gaplarni bog‘lab matn tuzamiz',
      emoji: '🔗',
      text: 'Uchta gapni bog‘lovchi so‘zlar va olmoshlar bilan bog‘lang: shuningdek, ular, yana, ham, hamda, demak, xullas, shuning uchun.',
      doc: { title: 'Namuna', text: 'Odamlar o‘zlari egalik qilib turgan mol-mulk uchun soliq to‘laydi. Shuningdek, ular daromadining bir qismini ham davlatga to‘laydi. Yana foydalanayotgan yer maydoni uchun yer solig‘i to‘lanadi. Xullas, har bir fuqaro davlat oldidagi majburiyatini bajaradi.', from: 'O‘zimiz tuzgan namuna' },
    },
    {
      title: 'Soliqlar nimaga sarflanadi?',
      emoji: '📊',
      text: 'Darslikdagi infografika (106-bet):',
      cards: [
        { e: '🏫', t: 'Ta’lim', d: 'maktab, o‘qituvchilar maoshi' },
        { e: '🏥', t: 'Shifoxonalar', d: 'davolash, dori' },
        { e: '🛡️', t: 'Vatan himoyasi', d: 'armiya' },
        { e: '🌳', t: 'Tabiatni asrash', d: 'bog‘lar, ekologiya' },
        { e: '🛣️', t: 'Yo‘llar qurish', d: 'ko‘cha, ko‘prik' },
      ],
      memo: { e: '💡', t: 'Namuna sharh', d: 'Davlat soliqlarni ta’lim uchun sarflaydi. Soliqlar o‘z vaqtida to‘lansa, farzandlarimiz zamonaviy maktablarda o‘qiydi.' },
    },
    {
      title: 'Gap bo‘laklari',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Odamlar|ega} yer maydoni uchun soliq {to‘laydi|kesim}.' },
          { s: '{Davlat|ega} {soliqlarni|ikkinchi darajali} {ta’lim uchun|ikkinchi darajali} {sarflaydi|kesim}.' },
        ],
      },
    },
    {
      title: 'Hokimga murojaat',
      emoji: '✉️',
      steps: [
        { e: '1', t: 'Murojaat', d: '«Hurmatli tuman hokimi!»' },
        { e: '2', t: 'Muammo', d: 'Hududdagi aniq muammo (masalan, bolalar maydonchasi yo‘q).' },
        { e: '3', t: 'Taklif', d: 'Soliqdan tushgan mablag‘ni qanday sarflash kerak?' },
        { e: '4', t: 'Yakun', d: 'Minnatdorlik, ism, sinf, sana.' },
      ],
      mission: { t: 'Xat yozamiz', d: 'Har kim 4 qadam asosida 5–6 gaplik rasmiy murojaat xati yozadi. Rasmiy uslubga e’tibor bering.', sec: 600 },
    },
  ],

  /* ───────────── 58-dars. «Soliqlar» matni. Ko‘plik ma’nosi bor so‘zlar ───────────── */
  'ot6-58': [
    {
      title: '«Soliqlar»',
      emoji: '📜',
      text: 'Huquqshunos Abduqahhor Rahimov matni (107-bet, bayon). Soliq — davlat byudjetiga yo‘naltiriladigan majburiy pul to‘lovi. Armiya misoli: davlat aholini himoya qilish uchun armiya saqlaydi, askarlarning ovqati va ish haqi uchun pulni aholidan yig‘adi — bu soliq. Soliqlar evaziga bolalar maktabda, odamlar shifoxonada bepul xizmat oladi.',
      quote: { text: 'Soliqlar esa majburiy tarzda undirib olinadi.', by: 'Abduqahhor Rahimov' },
    },
    {
      title: 'Matn tahlili',
      emoji: '🔍',
      reveal: [
        { q: 'Soliqning huquqiy ta’rifi qaysi gapda?', a: '«Soliqlar deganda davlat byudjetiga yo‘naltiriladigan majburiy pul to‘lovlari tushuniladi.»' },
        { q: 'Soliq to‘lamaganlar qanday javobgar bo‘ladi?', a: 'Ma’muriy va jinoiy javobgarlikka tortiladi.' },
        { q: '«Byudjet» nima?', a: 'Davlatning daromad va xarajatlari rejasi, umumiy mablag‘i.' },
      ],
    },
    {
      title: 'Kichik sarlavhalar tartibi',
      emoji: '🏷️',
      steps: [
        { e: '1', t: 'Soliqlar haqida ko‘p eshitgansiz', d: 'kirish' },
        { e: '2', t: 'Soliq nima?', d: 'ta’rif' },
        { e: '3', t: 'Armiya soliqlar evaziga ta’minlanadi', d: 'misol' },
        { e: '4', t: 'Soliq — yurtning ravnaqi', d: 'xulosa' },
      ],
    },
    {
      title: '-lar qo‘shimchasi',
      emoji: '📌',
      rule: '-lar qo‘shimchasi ko‘plikni bildiradi: soliqlar, askarlar. Ba’zi so‘zlarning o‘zida ko‘plik ma’nosi bor: xalq, poda, jamoa, guruh, to‘da, olomon, aholi. Ularga -lar qo‘shilsa, «bir necha xalq, bir necha jamoa» ma’nosi chiqadi.',
      compare: {
        plain: true,
        labels: ['Birlik shakl, ko‘plik ma’no', 'Izoh'],
        rows: [
          { bad: 'aholi', good: 'ko‘p odamlar — -lar shart emas' },
          { bad: 'poda', good: 'ko‘p mol to‘dasi' },
          { bad: 'jamoa', good: 'bir guruh odam' },
          { bad: 'olomon', good: 'ko‘p odam to‘plangan joy' },
        ],
      },
    },
    {
      title: 'Ko‘plik ma’noli so‘zlar bilan gap',
      emoji: '✏️',
      sents: {
        items: [
          { s: '{Xalq|ko‘plik ma’noli} soliqlarni o‘z vaqtida to‘lab bormoqda.' },
          { s: 'Cho‘pon {podani|ko‘plik ma’noli} yaylovga haydadi.' },
          { s: 'Maktab {jamoasi|ko‘plik ma’noli} hasharga chiqdi.' },
          { s: 'Maydonda {olomon|ko‘plik ma’noli} yig‘ildi.' },
        ],
      },
    },
    {
      title: 'Oila va yurt',
      emoji: '👨‍👩‍👧',
      mission: { t: '«Oilamning yurt ravnaqiga hissasi»', d: 'Oilangizdagi kattalar mehnati yurt ravnaqiga qanday hissa qo‘shishi haqida 5–6 gaplik matn yozing. Kamida 2 ta ko‘plik ma’noli so‘z (xalq, jamoa, aholi) ishlating.', sec: 480 },
    },
  ],

  /* ───────────── 59-dars. Taqqoslash. Sifat darajalari ───────────── */
  'ot6-59': [
    {
      title: 'Ajratilgan so‘zlarning umumiy belgisi',
      emoji: '🔍',
      text: '«Soliqlar» matnidagi «majburiy», «huquqiy», «ijtimoiy», «ma’muriy», «jinoiy» so‘zlarini taqqoslang.',
      reveal: [
        { q: 'Ular harakatning belgisini bildiradimi?', a: 'Yo‘q — narsa (to‘lov, javobgarlik) belgisini bildiradi.' },
        { q: '«Qanday?» so‘rog‘iga javob bo‘ladimi?', a: 'Ha.' },
        { q: 'Qanday qo‘shimcha bilan yasalgan?', a: '-iy qo‘shimchasi bilan: majbur+iy, huquq+iy, ijtimo+iy.' },
        { q: 'Ular darajalanadimi?', a: 'Yo‘q, bunday nisbiy sifatlar odatda daraja olmaydi: «majburiyroq» deyilmaydi.' },
      ],
    },
    {
      title: 'Darajalanadigan va darajalanmaydigan sifatlar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Darajalanadi', 'Darajalanmaydi'],
        rows: [
          { bad: 'baland — balandroq — eng baland', good: 'majburiy' },
          { bad: 'katta — kattaroq — juda katta', good: 'huquqiy' },
          { bad: 'yaxshi — yaxshiroq — eng yaxshi', good: 'ma’muriy' },
          { bad: 'qizil — qizg‘ish — qip-qizil', good: 'temir (eshik)' },
        ],
      },
    },
    {
      title: 'Sifatlarni darajalaymiz',
      emoji: '📶',
      table: {
        head: ['Oddiy', 'Qiyosiy', 'Orttirma', 'Ozaytirma'],
        rows: [
          ['baland', 'balandroq', 'eng baland', 'sal baland'],
          ['og‘ir', 'og‘irroq', 'juda og‘ir', 'biroz og‘ir'],
          ['arzon', 'arzonroq', 'eng arzon', 'sal arzon'],
          ['qimmat', 'qimmatroq', 'juda qimmat', 'biroz qimmat'],
        ],
      },
    },
    {
      title: 'So‘roq va gapdagi vazifa',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Soliq to‘lovchilar to‘lagan {pul|nima? — ega} davlat rivojiga sarflanadi.' },
          { s: 'Bolalar {maktabda|qayerda? — ikkinchi darajali} {bepul|qanday? — ikkinchi darajali} o‘qiydi.' },
          { s: 'Soliqlar majburiy tarzda {undirib olinadi|nima qilinadi? — kesim}.' },
        ],
      },
    },
    {
      title: 'Elektron to‘lov',
      emoji: '📱',
      text: 'Darslikdagi infografika (110-bet): soliqni elektron shaklda to‘lash.',
      steps: [
        { e: '1', t: 'Mobil ilova', d: 'Soliq turi tanlanadi, shaxsiy raqam va summa kiritiladi.' },
        { e: '2', t: 'To‘lov', d: 'Elektron to‘lov amalga oshiriladi.' },
        { e: '3', t: 'Byudjetga tushum', d: 'Pul davlat byudjetiga tushadi.' },
      ],
      memo: { e: '🔒', t: 'Xavfsizlik', d: 'To‘lovni faqat kattalar qiladi. Shaxsiy raqam (JShShIR), parol va karta ma’lumotlarini hech kimga aytmang va notanish saytlarga kiritmang.' },
    },
    {
      title: 'Infografikani matnga aylantiramiz',
      emoji: '✍️',
      mission: { t: 'Yo‘riqnoma matni', d: 'Infografikani 5–6 gaplik matnga aylantiring: qanday usullar bor, afzalliklari nimada, kimlarga foydali. Infografikaga nom qo‘ying. Kamida 2 ta sifat darajasini ishlating (masalan, «tezroq», «eng qulay»).', sec: 420 },
    },
  ],

  /* ───────────── 60-dars. «Chegarada nega boj to‘lashadi?». Ritorik so‘roq gap ───────────── */
  'ot6-60': [
    {
      title: '«Chegarada nega boj to‘lashadi?»',
      emoji: '🛃',
      text: 'Audiomatn asosida (112-bet). Hikoyada bobo nabirasiga boj va bojxona haqida tushuntiradi.',
      cards: [
        { e: '💰', t: 'Boj', d: 'Chegaradan olib o‘tilayotgan mol uchun to‘lanadigan to‘lov.' },
        { e: '🏢', t: 'Bojxona', d: 'Bojlarni undiradigan va mollarni hisobga oladigan idora.' },
        { e: '🏦', t: 'Daromad', d: 'Bojdan tushgan pul shu mamlakatning o‘zida qoladi.' },
        { e: '🤝', t: 'Kelishuv', d: 'Davlatlar o‘zaro kelishib, bojni kamaytirishi yoki bekor qilishi mumkin («umumiy bozor»).' },
      ],
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz darslikdan o‘qib beradi yoki QR orqali eshittiradi.' },
    },
    {
      title: 'Germaniyadan O‘zbekistonga',
      emoji: '🚛',
      text: 'Germaniyadan sotib olingan avtomobil yurtimizga qaysi davlatlar orqali kelishi mumkin? Ro‘yxatdagi ortiqcha davlatlar: Avstraliya, Pokiston, Avstriya, Gretsiya.',
      steps: [
        { e: '🚗', t: 'Germaniya', d: 'boshlanish' },
        { e: '1', t: 'Polsha', d: '' },
        { e: '2', t: 'Ukraina', d: '' },
        { e: '3', t: 'Rossiya', d: '' },
        { e: '4', t: 'Qozog‘iston', d: '' },
        { e: '🏁', t: 'O‘zbekiston', d: 'manzil' },
      ],
      memo: { e: 'ℹ️', t: 'Taxminiy', d: 'Yo‘nalish xarita bo‘yicha taxminiy; audiomatndagi tartib bilan solishtiring.' },
    },
    {
      title: 'Ritorik so‘roq gap',
      emoji: '❓',
      rule: 'Ritorik so‘roq gap — javob kutmasdan, fikrni ta’kidlash, tinglovchini o‘ylatish uchun beriladigan so‘roq gap. Uning javobi odatda ma’lum yoki gapning o‘zida yashiringan bo‘ladi.',
      examples: ['Soliq to‘lamasak, maktab va shifoxonalar qanday quriladi?', 'Kim o‘z yurtining obod bo‘lishini istamaydi?', 'Mehnat bilan topilgan non shirin emasmi?'],
      memo: { e: '💡', t: 'Qayerda ishlatiladi?', d: 'Nutq, maqola, she’rda — ta’sirchanlikni oshirish uchun. Matn boshida diqqatni jalb qiladi.' },
    },
    {
      title: 'Oddiy so‘roq yoki ritorik?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Oddiy so‘roq (javob kutiladi)', 'Ritorik so‘roq (javob kutilmaydi)'],
        rows: [
          { bad: 'Boj qayerda to‘lanadi?', good: 'Bojsiz davlat qanday yashaydi?' },
          { bad: 'Soat nechada qaytasiz?', good: 'Vaqtni behuda o‘tkazish kimga foyda keltirgan?' },
          { bad: 'Bu kitob kimniki?', good: 'Kitob o‘qimagan odam dunyoni qanday taniydi?' },
        ],
      },
    },
    {
      title: 'Erkalash va kichraytirish',
      emoji: '💞',
      text: 'Hikoyadan: «Kel, qizalog‘im...», «Qizcha shoshib bobosining yoniga keldi», «Nima uchun, bobojon?»',
      table: {
        head: ['So‘z', 'Qo‘shimcha', 'Ma’no'],
        rows: [
          ['kitobcha', '-cha', 'kichraytirish'],
          ['toychoq', '-choq', 'kichraytirish-erkalash'],
          ['tugunchak', '-chak', 'kichraytirish'],
          ['akajon', '-jon', 'erkalash'],
          ['Lolaxon', '-xon', 'hurmat-erkalash'],
          ['bechoragina', '-gina', 'achinish'],
        ],
      },
    },
    {
      title: 'Eslatma matni',
      emoji: '✍️',
      mission: { t: 'Nega soliqni vaqtida to‘lash kerak?', d: 'Reja asosida eslatma matni yozing: Soliq nima? Nima uchun to‘lanadi? Qayerga sarflanadi? To‘lanmasa nima bo‘ladi? Matnni ritorik so‘roq gap bilan boshlang.', sec: 480 },
    },
  ],
};
