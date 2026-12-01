/* 10-sinf Ona tili — VI bob «Tilim — boyligim» (darslik: 92–108-betlar). */

export const OT10_D5 = {
  /* ───────────── 27-dars. So‘z mas’uliyati. So‘z yasovchi qo‘shimchalar ───────────── */
  'ot10-27': [
    {
      title: 'So‘z — gavhardan qimmat',
      emoji: '💎',
      poem: { author: 'Alisher Navoiy', lines: ['So‘z guharig‘a erur oncha sharaf', 'Kim, bo‘la olmas anga gavhar sadaf.'] },
      text: 'Tilshunos Alibek Rustamov fikricha, havo tirik jon uchun qanchalik zarur bo‘lsa, so‘z insonning ma’naviy hayoti uchun shunchalik zarur. So‘z qiymatga emas, qadrga ega.',
    },
    {
      title: 'Notiqning burchi',
      emoji: '🎙️',
      text: 'Navoiy «Mahbub ul-qulub»da voizlik haqida yozadi: notiq avval o‘zi yo‘lni bosib o‘tishi, keyin elni boshqarishi kerak.',
      quote: { text: 'Ulki, buyurub o‘zi qilmag‘ay, hech kimga foyda va asar aning so‘zi qilmag‘ay.', by: 'Alisher Navoiy' },
    },
    {
      title: 'So‘z yasovchi qo‘shimchalar uslubiyati',
      emoji: '🧪',
      rule: 'So‘z yasovchi qo‘shimchalarda, asosan, sinonimlikda uslubiy ma’no nozikligi ifodalanadi. Ba’zan ijodkorlar o‘ziga xos so‘zlar ham yasaydi.',
      morph: {
        items: [
          { parts: [{ t: 'mehnat' }, { t: 'kash', l: 'ijobiy', c: 'firuza' }], eq: 'mehnatkash' },
          { parts: [{ t: 'mehnat' }, { t: 'chi', l: 'betaraf', c: 'slate' }], eq: 'mehnatchi' },
          { parts: [{ t: 'jilva' }, { t: 'li', c: 'slate' }], eq: 'jilvali' },
          { parts: [{ t: 'jilva' }, { t: 'kor', l: 'kitobiy', c: 'violet' }], eq: 'jilvakor' },
          { parts: [{ t: 'jilva' }, { t: 'gar', l: 'badiiy', c: 'violet' }], eq: 'jilvagar' },
          { parts: [{ t: 'ba', c: 'amber' }, { t: 'savlat' }], eq: 'basavlat = sersavlat = savlatdor' },
        ],
      },
      sents: { items: [{ s: 'Bu dunyo asli bir {ko‘ngilzor|ijodkor yasagan so‘z} edi. (B. Fazliddin)' }] },
    },
    {
      title: 'Yanglish yasalishlar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'yog‘lik osh', good: 'yog‘li osh' },
          { bad: 'befarosatsizlik', good: 'befarosatlik / farosatsizlik', why: 'be- va -siz bir so‘zda birga kelmaydi.' },
          { bad: 'besabrsizlik', good: 'besabrlik / sabrsizlik' },
        ],
      },
    },
    {
      title: 'Maqolda to‘g‘ri yasama',
      emoji: '💬',
      sents: {
        items: [
          { s: 'Har {yaltiragan|yiltillagan emas} oltin emas.' },
          { s: 'Tekinxo‘r qopib yeydi, {mehnatkash|mehnatchi emas} topib yeydi.' },
          { s: 'Muzdan suv tomar, {so‘zamol|so‘zshunos emas}dan — bol.' },
        ],
      },
    },
    {
      title: 'So‘zlar ildizi',
      emoji: '🌱',
      text: 'Erkin Vohidov «sodda kashfiyot»larida so‘zlarning ildizini izlaydi:',
      morph: {
        items: [
          { parts: [{ t: 'uz', l: 'uzmoq', c: 'blue' }, { t: 'um', c: 'amber' }], eq: 'uzum' },
          { parts: [{ t: 'un', l: 'unmoq', c: 'blue' }, { t: 'um', c: 'amber' }], eq: 'unum' },
          { parts: [{ t: 'tuz', l: 'tuzmoq', c: 'blue' }, { t: 'um', c: 'amber' }], eq: 'tuzum' },
          { parts: [{ t: 'kur', l: 'kurmoq', c: 'blue' }, { t: 'ak', c: 'amber' }], eq: 'kurak' },
          { parts: [{ t: 'xon', c: 'blue' }, { t: 'im', l: 'uma — ona', c: 'rose' }], eq: 'xonim' },
        ],
      },
      memo: { e: '🧳', t: 'Til sandig‘i', d: '«Sheriklik oshni it yemaydi» — «birga yemayman» degani emas: talashib, yolg‘iz yeyish itga xos, inson esa taomni baham ko‘radi.' },
    },
  ],

  /* ───────────── 28-dars. Tagma’nolar. Shevaga xos so‘zlar ───────────── */
  'ot10-28': [
    {
      title: 'Tagma’no',
      emoji: '🪶',
      text: '«O‘tkan kunlar»da Otabek otasi Yusufbek hojini qipchoqlarga qarshi majlisda qatnashganlikda ayblaydi. Hoji ko‘ziga yosh olib javob beradi:',
      quote: { text: 'Nega yong‘an yurakimga yana sen ham zahar sochasan?!', by: 'Abdulla Qodiriy, «O‘tkan kunlar»' },
      memo: { d: '«Yong‘an yurak», «zahar sochmoq» — hoji mamlakat fojiasidan iztirobda; o‘g‘lining ayblovi bu dardni battar og‘irlashtiradi.' },
    },
    {
      title: '«Yumshoq» va «qattiq» ifodalar',
      emoji: '🎚️',
      compare: {
        plain: true,
        labels: ['🪶 Yumshoq (evfemizm)', '🪨 Qattiq (disfemizm)'],
        rows: [
          { bad: 'ahliyatingizmi? (xotiningizmi?)', good: 'o‘marib ketgan (o‘g‘irlagan)' },
          { bad: 'bedarak ketdi (o‘ldi)', good: 'burnini artolmay yurardi (juda yosh edi)' },
          { bad: 'bola turmadi (vafot etdi)', good: '«husni Yusuf» (xunuk — kinoya)' },
          { bad: 'vafot etmoq, olamdan o‘tmoq', good: 'o‘lmoq, jon bermoq' },
        ],
      },
      memo: { e: '🏠', d: '«Mehrobdan chayon»da er-xotin bir-birini bosh farzandi ismi bilan — «Ra’no» deb chaqiradi. Bu — hurmat va andisha belgisi.' },
    },
    {
      title: 'Shevaga xos so‘zlar',
      emoji: '🗺️',
      rule: 'Ma’lum bir hududda yashovchi kishilar nutqiga xos so‘z shevaga xos so‘z (dialektizm) deyiladi. Badiiy adabiyot va kinofilmlarda mahalliy ruhni aks ettirish, qahramon nutqini aniq berish maqsadida foydalaniladi.',
      morph: {
        items: [
          { parts: [{ t: 'kallapo‘sh', l: 'Buxoro', c: 'amber' }], eq: 'do‘ppi' },
          { parts: [{ t: 'g‘o‘z', l: 'Xorazm', c: 'amber' }], eq: 'yong‘oq' },
          { parts: [{ t: 'mishiq', l: 'Farg‘ona', c: 'amber' }], eq: 'mushuk' },
        ],
      },
      memo: { e: '⚠️', d: 'Sheva so‘zini adabiy tildagi muqobiliga sinonim sanamaslik lozim.' },
    },
    {
      title: 'Bir so‘z — turli hududda turli ma’no',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['So‘z', 'Ma’nolari'],
        rows: [
          { bad: 'irkit', good: 'adabiy tilda — kir, iflos; bir shevada — ayron xalta; boshqasida — beo‘xshov' },
          { bad: 'lagan', good: 'Toshkentda — osh suziladigan tovoq; Samarqandda — kir yuviladigan tog‘ora' },
          { bad: 'pashsha', good: 'adabiy tilda — kunduzgi hasharot; ayrim shevada — chivin (shuning uchun «pashshaxona»)' },
        ],
      },
    },
    {
      title: 'Shevani adabiy tilga',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Shevada', 'Adabiy tilda'],
        rows: [
          { bad: 'Gunlarim o‘tayotir sannan mosuvo', good: 'Kunlarim o‘tmoqda sendan uzoqda' },
          { bad: 'Yuraking qulpini kiliti manda', good: 'Yuraging qulfining kaliti menda' },
          { bad: 'jetadi, jurgan, jo‘q, jigit', good: 'yetadi, yurgan, yo‘q, yigit' },
          { bad: 'cho‘kichminan, shuytib, sag‘al', good: 'cho‘kich bilan, shunday qilib, sal' },
        ],
      },
    },
    {
      title: 'O‘limni nozik aytish',
      emoji: '🎻',
      text: 'Erkin Vohidovning «Kuy avjida uzilmasin tor» she’rida «o‘lim» so‘zi bir marta ham ishlatilmaydi. Shoir uni obrazlar bilan ifodalaydi:',
      sents: {
        items: [
          { s: 'Kuy avjida {uzilmasin tor|o‘lim obrazi}.' },
          { s: 'She’r yarmida {singan qalam|o‘lim obrazi}.' },
          { s: 'Lab tekkanda {to‘kilgan may|o‘lim obrazi}.' },
        ],
      },
    },
  ],

  /* ───────────── 29-dars. Tillar taqdiri. Asos va qo‘shimchalar imlosi ───────────── */
  'ot10-29': [
    {
      title: 'Tillar taraqqiyoti va tanazzuli',
      emoji: '🌍',
      text: 'Baxtiyor Mengliyev maqolasida dunyo tillarining taqdiri haqida so‘z boradi.',
      facts: [
        { n: '~7000', l: 'til mavjud' },
        { n: '13', l: 'tilda 50 mln dan ortiq kishi so‘zlashadi' },
        { n: '30 mln+', l: 'o‘zbek tilida so‘zlashuvchi' },
      ],
      memo: { d: '21-fevral — Xalqaro ona tili kuni: YUNESKO 1999-yilda e’lon qilgan.' },
    },
    {
      title: 'Til nega o‘ladi?',
      emoji: '🥀',
      tree: {
        root: 'Tilning yashovchanligi',
        branches: [
          { e: '🗣️', t: 'So‘zlashuvchi', d: 'Odamlar «obro‘li» tilga o‘tsa, ona tili kuchsizlanadi.' },
          { e: '🏛️', t: 'Maqom', d: 'Davlat tili, alifbo va imlo.' },
          { e: '🏫', t: 'Ta’lim', d: 'Bolalar shu tilda o‘qishi kerak.' },
          { e: '💻', t: 'Internet', d: 'Axborot texnologiyalari tili bo‘lishi.' },
        ],
      },
      memo: { e: '📖', d: 'Rasul Hamzatov: o‘z tog‘lariga bog‘lanmagan odam olamning vakili bo‘la olmaydi; xalqning pasporti — uning olimi, shoiri, bastakori.' },
    },
    {
      title: 'Asos va qo‘shimchalar imlosi',
      emoji: '🔤',
      rule: 'Ayrim so‘zlarga qo‘shimcha qo‘shilishi natijasida tarkibida fonetik hodisalar yuz beradi: tovush o‘zgarishi, tovush tushishi va tovush ortishi.',
      tree: {
        root: 'Fonetik hodisalar',
        branches: [
          { e: '🔁', t: 'O‘zgarish', ex: ['sayla — saylov', 'so‘ra — so‘roq', 'o‘qi — o‘quvchi', 'yurak — yuragim', 'qoshiq — qoshig‘i', 'tok + ga — tokka'] },
          { e: '✂️', t: 'Tushish', ex: ['o‘rin — o‘rnim', 'burun — burning', 'o‘g‘il — o‘g‘ling', 'ulug‘ — ulg‘ay', 'ikki — ikkov'] },
          { e: '➕', t: 'Ortish', ex: ['unda, bunday, o‘shancha', 'parvoyim', 'obro‘yim', 'mavzusi'] },
        ],
      },
    },
    {
      title: 'Qo‘shib yozamiz',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'yura', c: 'blue' }, { t: 'k→g', c: 'rose' }, { t: 'im', c: 'firuza' }], eq: 'yuragim' },
          { parts: [{ t: 'qoshi', c: 'blue' }, { t: 'q→g‘', c: 'rose' }, { t: 'i', c: 'firuza' }], eq: 'qoshig‘i' },
          { parts: [{ t: 'qishloq', c: 'blue' }, { t: 'g→q', c: 'rose' }, { t: 'qa', c: 'firuza' }], eq: 'qishloqqa' },
          { parts: [{ t: 'og‘', c: 'blue' }, { t: '(i)', l: 'tushadi', c: 'slate' }, { t: 'z' }, { t: 'i', c: 'firuza' }], eq: 'og‘zi' },
          { parts: [{ t: 'obro‘', c: 'blue' }, { t: 'y', l: 'ortadi', c: 'amber' }, { t: 'im', c: 'firuza' }], eq: 'obro‘yim' },
          { parts: [{ t: 'sin', c: 'blue' }, { t: 'a→o', c: 'rose' }, { t: 'v', c: 'firuza' }], eq: 'sinov' },
        ],
      },
    },
    {
      title: 'Imlo xatolari',
      emoji: '🩹',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'yurakim, tilakim', good: 'yuragim, tilagim' },
          { bad: 'qishloqga, tokga', good: 'qishloqqa, tokka' },
          { bad: 'o‘g‘iling, burunim', good: 'o‘g‘ling, burnim' },
          { bad: 'obro‘im, parvoim', good: 'obro‘yim, parvoyim' },
          { bad: 'saylav, so‘raq', good: 'saylov, so‘roq' },
        ],
      },
      memo: { e: '🧳', t: 'Til sandig‘i: TOM', d: 'Uchta «tom»: uy tomi, kitob tomi va arabcha «tom» — to‘la, butunlay. «Qulog‘i tom bitgan» — butunlay eshitmaydi.' },
    },
  ],

  /* ───────────── 30-dars. Mustahkamlash ───────────── */
  'ot10-30': [
    {
      title: 'Dunyo tillari haqida: fakt yoki da’vo?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Matndagi gap', 'Tekshiruv'],
        rows: [
          { bad: 'O‘zbek tilida 1,4–1,6 mln so‘z bor.', good: 'Taxmin: lug‘atlardagi so‘z soni ancha kam, hisob usuliga bog‘liq.' },
          { bad: 'AQSHning 23 shtatida davlat tili — ispan tili.', good: 'Shubhali: ishonchli manbada tasdiqlanmaydi.' },
          { bad: 'Ispan tili dunyoda keng tarqalgan.', good: 'To‘g‘ri.' },
        ],
      },
      memo: { d: 'Har qanday raqam va da’voni ishonchli manba bilan tekshiring.' },
    },
    {
      title: 'Informatika atamalari',
      emoji: '🖥️',
      compare: {
        plain: true,
        labels: ['Matndagi atamalar', 'O‘zbekcha muqobillar'],
        rows: [
          { bad: 'server, mijoz, global tarmoq', good: 'sichqoncha, gipermatn' },
          { bad: 'dasturlash tili, ma’lumotlar bazasi', good: 'disk yurituvchi, foydalanuvchi, saqlash' },
        ],
      },
    },
    {
      title: 'Zamonaviy manqurtlik',
      emoji: '📱',
      text: 'Qo‘chqor Norqobil hikoyasida o‘zga sayyoralik bir xalq «qo‘ltelefon vabosi»ga yo‘liqqanini aytadi: ota ham, ona ham, farzand ham telefonga yopishgan.',
      quote: { text: 'O‘zini yeb bitirish uchun o‘ylab topilgan qurol bo‘lsa kerak.', by: 'Q. Norqobil' },
    },
    {
      title: 'SMS savodxonligi',
      emoji: '💬',
      compare: {
        labels: ['SMS', 'Adabiy imloda'],
        rows: [
          { bad: 'Sava! Tuzumsan iwla qaley bugn oqwga borasami', good: 'Salom! Tuzukmisan, ishlar qalay? Bugun ovqatga borasanmi?' },
          { bad: 'borsen maniyam bor qildrb qoy vawe iwm kop tezro javop yoz.', good: 'Borsang, meni ham qo‘shib qo‘y. Umuman, ishim ko‘p, tezroq javob yoz.' },
        ],
      },
    },
    {
      title: 'VI bob xaritasi',
      emoji: '🗺️',
      tree: {
        root: 'Tilim — boyligim',
        branches: [
          { e: '💎', t: 'So‘z mas’uliyati', ex: ['so‘z yasovchi qo‘shimchalar uslubiyati'] },
          { e: '🪶', t: 'Tagma’nolar', ex: ['yumshoq va qattiq ifodalar', 'sheva so‘zlari'] },
          { e: '🌍', t: 'Tillar taqdiri', ex: ['asos va qo‘shimchalar imlosi'] },
        ],
      },
    },
  ],

  /* ───────────── 2-CHSB ───────────── */
  'ot10-chsb2': [
    {
      title: '2-CHSB: II chorak yakuni',
      emoji: '📋',
      text: 'Nutq sofligi, so‘z va gap uslubiyati hamda imlo bo‘yicha summativ baholash (40 ball).',
      steps: [
        { e: '🪞', t: 'IV bob', d: 'Nutq sofligi, kirish va kiritmalar, ko‘plik qo‘shimchasi.' },
        { e: '🕊️', t: 'V bob', d: 'Qo‘shma gap va gap bo‘laklari tartibi uslubiyati, argo va jargon.' },
        { e: '💎', t: 'VI bob', d: 'So‘z yasovchi qo‘shimchalar, sheva, tagma’no, asos va qo‘shimchalar imlosi.' },
      ],
    },
    {
      title: 'Tez takrorlash',
      emoji: '⚡',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: '«Uje kech qoldik» — qanday birlik?', good: 'Varvarizm' },
          { bad: '«Tog‘amlar keldilar» — -lar ma’nosi?', good: 'Hurmat' },
          { bad: '«Oldingmi yem?» — tartib?', good: 'Inversiya' },
          { bad: 'qishloq + ga', good: 'qishloqqa' },
        ],
      },
    },
    {
      title: 'Ish tuzilmasi (taxminiy)',
      emoji: '🧮',
      table: {
        head: ['Qism', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Test: 10 savol', '10'],
          ['2', 'Nutq sofligini buzuvchi birliklarni adabiy tilga o‘girish', '8'],
          ['3', 'Kirish va kiritmali gaplar', '6'],
          ['4', 'Imlo: qo‘shimcha qo‘shilganda o‘zgaradigan so‘zlar', '8'],
          ['5', 'Qisqa matn', '8'],
        ],
      },
      memo: { d: 'Ustoz topshiriqlarni o‘zgartirishi mumkin.' },
    },
  ],

  /* ───────────── CHSB tahlili ───────────── */
  'ot10-chsb2-tahlil': [
    {
      title: 'Xatolar ustida ishlash',
      emoji: '🌱',
      steps: [
        { e: '1', t: 'Xatoni toping' },
        { e: '2', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi?' },
        { e: '3', t: 'To‘g‘risini yozing', d: 'Darslikdan qoidani toping.' },
        { e: '4', t: 'Xulosa', d: '«Keyingi safar ... qilaman.»' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      tree: {
        root: 'Xato turlari',
        branches: [
          { e: '🌍', t: 'Varvarizm', ex: ['ostanovka', 'svet', 'uje'] },
          { e: '🔤', t: 'Tovush o‘zgarishi', ex: ['yurakim', 'qishloqga', 'o‘g‘iling'] },
          { e: '❓', t: 'Kirish', ex: ['vergul qo‘yilmagan: xullas, tabiiyki'] },
          { e: '🧩', t: 'Ortiqcha qo‘shimcha', ex: ['12 ta bolalar', 'befarosatsizlik'] },
        ],
      },
    },
    {
      title: 'Qayta mashq',
      emoji: '🔁',
      compare: {
        rows: [
          { bad: 'Ostanovkada kutib tur, svet yo‘q.', good: 'Bekatda kutib tur, elektr yo‘q.' },
          { bad: 'Xullas biz yutdik.', good: 'Xullas, biz yutdik.' },
          { bad: 'Yurakim qishloqga intiladi.', good: 'Yuragim qishloqqa intiladi.' },
          { bad: 'Besabrsiz odam.', good: 'Sabrsiz odam.' },
        ],
      },
    },
  ],
};
