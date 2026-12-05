/* 7-sinf Adabiyot — II chorak (darslik: 68–121-betlar). Zamonaviy matnlar o‘z so‘zimiz bilan bayon qilingan. */

export const AD7_D2 = {
  /* ───────────── 19-dars. «Gumbazdagi nur»: matn ───────────── */
  'ad7-gumbaz-matn': [
    {
      title: 'Muhammad Ali',
      emoji: '✍️',
      facts: [
        { n: '1942', l: 'Andijon viloyatida tug‘ilgan' },
        { n: '3-sinf', l: 'birinchi she’ri' },
        { n: '15 yosh', l: 'ilk she’ri gazetada' },
      ],
      cards: [
        { e: '🪶', t: 'Shoir', d: 'Asl ismi — Muhammad Ali Ahmedov; dehqon oilasida tug‘ilgan.' },
        { e: '🎓', t: 'Tahsil', d: 'Moskvadagi Adabiyot institutida o‘qigan.' },
        { e: '🏅', t: 'Mukofotlar', d: 'Ko‘plab nufuzli mukofotlar sohibi.' },
      ],
    },
    {
      title: 'Doston boshlanishi: bola va gumbaz',
      emoji: '🕌',
      text: 'Go‘ri Amir qoshida Temur ismli kichkina bola gumbazga termilib turibdi: «Buni qanday qurishgan? O‘shanda kranlar bormidi?» So‘ng tasvir o‘tmishga — Temur davri Samarqandiga ko‘chadi.',
      steps: [
        { e: '👦', t: 'Bugun', d: 'Bolaning hayrati — o‘tmish va bugunni bog‘laydi.' },
        { e: '🏙️', t: 'Temur Samarqandi', d: 'Minoralar, madrasalar, gavjum tim, zafarlar.' },
        { e: '🖤', t: 'Musibat', d: 'Suyukli nabira, valiahd Muhammad Sulton vafot etadi.' },
        { e: '📐', t: 'Buyruq', d: 'Temur me’morlarni chorlab, nabirasiga shohona daxma qurishni buyuradi.' },
      ],
    },
    {
      title: 'O‘n ikki me’mor',
      emoji: '🧱',
      morph: {
        items: [
          { parts: [{ t: 'Buxoro', c: 'amber' }], eq: 'sangtarosh — tosh yo‘nuvchi' },
          { parts: [{ t: 'Farg‘ona', c: 'amber' }], eq: 'gilkor' },
          { parts: [{ t: 'Shosh', c: 'amber' }], eq: 'naqqosh — naqsh soluvchi' },
          { parts: [{ t: 'Xorazm', c: 'amber' }], eq: 'ganchkor — ganch o‘ymakor' },
        ],
      },
      text: 'Turli yurtlardan kelgan o‘n ikki me’mor kecha-kunduz ishlaydi. Shoir ularning uzoqdagi uylarini, onalarini, yorlarini eslaydi. Nihoyat gumbaz ko‘kka bo‘y cho‘zadi.',
    },
    {
      title: 'Go‘ri Amir',
      emoji: '🏛️',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Go‘ri Amir qayerda?', good: 'Samarqandda' },
          { bad: 'Kim uchun qurilgan?', good: 'Dastlab nabira Muhammad Sulton uchun; keyin Amir Temur ham shu yerda dafn etilgan' },
        ],
      },
      memo: { e: '🏗️', d: 'Sizga shahringiz uchun imorat qurish imkoni berilsa, nima qurardingiz?' },
    },
  ],

  /* ───────────── 20-dars. «Gumbazdagi nur»: doston ───────────── */
  'ad7-gumbaz-doston': [
    {
      title: 'Nomsiz qahramonlar',
      emoji: '🕯️',
      text: 'Shoir o‘n ikki me’morni «oshkoralar ichida pinhon» deb ataydi: maqbara hammaning ko‘z oldida, lekin ularning ismi qolmagan. U Tarixni donishmand cholga o‘xshatib, me’morlar haqini talab qiladi.',
      rule: 'Bu faqat amir sag‘anasi emas — o‘n ikki me’morning haykalidir.',
      ruleLabel: 'Shoir xulosasi',
      quote: { text: 'Umr degan bu savdo Me’morlikdan iborat', by: 'Muhammad Ali' },
    },
    {
      title: 'Bunyodkorlik davom etadi',
      emoji: '🏗️',
      steps: [
        { e: '🕌', t: 'O‘n ikki me’mor', d: 'Temur davrida Go‘ri Amirni qurdi.' },
        { e: '🔭', t: 'Ulug‘bek', d: 'Yulduzlarga qaragan munajjim — ilm bunyodkori.' },
        { e: '🌊', t: 'Katta Farg‘ona kanali', d: '1939-yil: minglab kishi ketmon bilan kanal qazdi.' },
        { e: '⚡', t: 'Farhod darasi', d: 'Sirdaryoda gidroinshoot qurilishi.' },
        { e: '🏙️', t: '1966-yil', d: 'Zilziladan keyin Toshkentning qayta tiklanishi.' },
      ],
    },
    {
      title: 'Halqali kompozitsiya',
      emoji: '⭕',
      compare: {
        plain: true,
        labels: ['Doston boshida', 'Doston oxirida'],
        rows: [{ bad: 'Bola gumbaz oldida hayratda', good: 'Shoir bolani «ukam» deb uyga qaytishga chaqiradi' }],
      },
      memo: { d: 'Doston bola bilan boshlanib, bola bilan tugaydi: o‘tmish kelajak bilan tutashadi — bola me’morlar ishining davomchisi.' },
    },
    {
      title: 'Doston',
      emoji: '📜',
      rule: 'Doston — she’riy yo‘l bilan yozilgan yirik asar; unda voqealar bayoni bilan birga muallifning ularga munosabati, o‘ylari va kechinmalari tasvirlanadi.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['Doston', 'Lirik she’r'],
        rows: [
          { bad: 'Yirik hajm, boblarga bo‘linadi', good: 'Kichik hajm' },
          { bad: 'Voqea bayon qilinadi', good: 'Asosan his-tuyg‘u' },
          { bad: 'Muallif munosabati ham bor', good: 'Voqea kam yoki yo‘q' },
        ],
      },
      memo: { e: '✍️', t: 'Ijodiy ish', d: '«Mening O‘zbekistonim»: diqqatga sazovor joyga birinchi borganingiz haqida esse.' },
    },
  ],

  /* ───────────── 21-dars. Hamza va Sirojiddin Sayyid ───────────── */
  'ad7-hamza-sayyid': [
    {
      title: 'Ikki shoir',
      emoji: '🪶',
      compare: {
        plain: true,
        labels: ['📜 Hamza Hakimzoda Niyoziy (1889–1929)', '🌾 Sirojiddin Sayyid (1958-y. tug‘ilgan)'],
        rows: [
          { bad: 'Qo‘qonda tabib oilasida tug‘ilgan', good: 'Surxondaryoda tug‘ilgan' },
          { bad: 'Fors, arab, rus tillarini bilgan; maktablar ochgan, darslik yozgan', good: 'Onasi aytgan qo‘shiq va dostonlar adabiyotga mehr uyg‘otgan' },
          { bad: 'Shoir, musiqashunos, rejissyor, pedagog', good: 'She’riy to‘plamlari davlat mukofotlari bilan taqdirlangan' },
        ],
      },
    },
    {
      title: '«Jonlarni jononi Vatan»',
      emoji: '❤️',
      poem: {
        author: 'Hamza',
        lines: ['Vatan, Vatan der edilar, na der edim bilmay oni,', 'Endi bilsam, Vatan erkon bu tanlarning shirin joni.', 'Bir jon emas, ey suyguli, tomirlarning qoni Vatan,', 'Sensan, bale, bilganlara jonlarni jononi Vatan!'],
      },
      morph: {
        items: [
          { parts: [{ t: 'erkon', c: 'slate' }], eq: 'ekan' },
          { parts: [{ t: 'bale', c: 'slate' }], eq: 'ha, to‘g‘ri' },
          { parts: [{ t: 'ano', c: 'slate' }], eq: 'ona' },
          { parts: [{ t: 'o‘ng‘aylamoq', c: 'slate' }], eq: 'tuzatmoq' },
        ],
      },
    },
    {
      title: 'Vatan — jon, Vatan — qon',
      emoji: '🩸',
      sents: {
        items: [
          { s: 'Vatan — tanlarning {shirin joni|o‘xshatish}.' },
          { s: 'Vatan — tomirlarning {qoni|o‘xshatish}.' },
          { s: '{Jonlarni jononi Vatan|naqarot}!' },
        ],
      },
      memo: { d: 'Jon va qonsiz inson yashamaydi — Vatan ham hayot asosi. Har bandda takrorlanadigan satr (naqarot) g‘oyani kuchaytiradi.' },
    },
    {
      title: '«Vatanni o‘rganish»',
      emoji: '🤲',
      text: 'Lirik qahramon Vatanni oltindan yoki ertakdagi parilardan emas, onasining kaftidagi chiziqlar va ajinlardan o‘rgangan. U Vatanni kiyik so‘qmoqlaridan, rayhonlardan, buloq va egatlardan, ushoq non qadridan o‘rganadi. Begona, nokas odamlardan esa o‘rganmagan.',
      quote: { text: 'O‘z onamdan o‘rgandim men Vatanni', by: 'Sirojiddin Sayyid' },
    },
    {
      title: 'Ikki she’rda Vatan',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Hamza', 'Sirojiddin Sayyid'],
        rows: [
          { bad: 'Vatan — jon, qon, ona', good: 'Vatan — ona, so‘qmoq, giyoh' },
          { bad: 'Og‘riq, armon', good: 'Mehr, faxr, ko‘tarinkilik' },
          { bad: 'Xiyonat va bilimsizlik tanqidi', good: 'Vatanni o‘rganish yo‘li' },
          { bad: 'Naqarotli murojaat', good: '«O‘rgandim» takrori' },
        ],
      },
      memo: { d: 'Kayfiyat farqining sababi — davr: Hamza Vatan erki toptalgan zamonda yozgan (taxminiy talqin).' },
    },
  ],

  /* ───────────── 22-dars. Hamza va S. Sayyid: qiyos ───────────── */
  'ad7-hamza-sayyid-qiyos': [
    {
      title: 'She’r tahlili rejasi',
      emoji: '🔍',
      steps: [
        { e: '💡', t: 'G‘oya', d: 'She’rda qanday fikr ilgari surilgan?' },
        { e: '🔑', t: 'Kalit so‘z va obraz', d: 'G‘oyani qaysi so‘zlar ochadi?' },
        { e: '🎨', t: 'Tasvir vositalari', d: 'O‘xshatish, jonlantirish, takror, zidlantirish.' },
      ],
    },
    {
      title: 'Hamza: «Qalam»',
      emoji: '🖋️',
      poem: { author: 'Hamza', lines: ['Qoradir garchi, izi nuri haqiqatdir o‘zi,', 'Chunki bosgan yerda zulmatni ziyo qildi qalam.'] },
      sents: {
        items: [
          { s: 'Qalam — {ilm va ma’rifat|ramz}.' },
          { s: '{Qora|zid} qalam {nur|zid} sochadi, {zulmat|zid}ni {ziyo|zid} qiladi.' },
        ],
      },
      memo: { e: '✉️', t: '«Salom ayting»', d: 'G‘urbatda betob farzand yurtga salom yo‘llab, «sog‘ deng, onamni yig‘latmang» deydi — farzandlik mehri.' },
    },
    {
      title: 'Sirojiddin Sayyid: jonlantirish',
      emoji: '👟',
      cards: [
        { e: '🏠', t: '«Mensiz yasholmaydi...»', d: 'Qalam, daftar, uy, kovush, bog‘, hatto qayg‘u ham lirik qahramonsiz «yashay olmaydi».' },
        { e: '👟', t: '«Onamning kalishlari»', d: 'Dahlizdagi kalishlar ona sog‘inchi va farzand qarzining ramzi; ular go‘yo yig‘laydi.' },
      ],
      quote: { text: 'Onamning kalishlari... Bir umrlik qarzimday', by: 'Sirojiddin Sayyid' },
    },
    {
      title: 'Qiyoslaymiz',
      emoji: '📊',
      table: {
        head: ['Belgi', 'Hamza', 'S. Sayyid'],
        rows: [
          ['Mavzu', 'Vatan, oila, ilm', 'Vatan, ona, sog‘inch'],
          ['Til', 'eski so‘zlar ko‘p', 'zamonaviy, sodda'],
          ['Asosiy vosita', 'murojaat, takror', 'jonlantirish, ramz'],
          ['Umumiylik', 'ona mehri, farzandlik burchi', 'ona mehri, farzandlik burchi'],
        ],
      },
    },
  ],

  /* ───────────── 23-dars. «Ota»: muallif ───────────── */
  'ad7-ota-muallif': [
    {
      title: 'Nabi Jaloliddin',
      emoji: '✍️',
      facts: [
        { n: '1962', l: 'Andijon viloyatida tug‘ilgan' },
        { n: '16 yosh', l: 'ilk she’ri gazetada' },
        { n: '3', l: 'kasb: shoir, yozuvchi, rassom' },
      ],
      steps: [
        { e: '🎨', t: 'Bolalik', d: 'Ota-onasidan erta judo bo‘lgan; rassomchilik maktab-internatida o‘qigan.' },
        { e: '🎓', t: 'O‘qish', d: 'Harbiy xizmatdan keyin Toshkent davlat universitetida tahsil olgan.' },
        { e: '📚', t: 'Ish', d: 'Maktabda o‘qituvchi, keyin nashriyotlarda ishlagan.' },
      ],
    },
    {
      title: '«Ilk qadamlar»',
      emoji: '👣',
      text: 'Darslikda Van Gogning «Ilk qadamlar» surati berilgan: ota farzandining birinchi qadamlarini kutib, qo‘llarini yozib turibdi.',
      morph: { items: [{ parts: [{ t: 'tayanch', c: 'blue' }, { t: 'namuna', c: 'firuza' }, { t: 'yo‘l ko‘rsatuvchi', c: 'amber' }, { t: 'himoyachi', c: 'rose' }], eq: 'ota' }] },
    },
    {
      title: 'Hikoya boshlanishi',
      emoji: '🌉',
      text: 'Chol daryo bo‘yida ko‘prikda o‘ynayotgan bolalarni kuzatadi. Bolaligida bu tezoqar daryodan bemalol suzib o‘tardi; endi o‘ng oyog‘ining paylari tortishib qoladi. Ko‘ngil qarilikni tan olgisi kelmaydi.',
      compare: {
        plain: true,
        labels: ['Bolalikda', 'Keksalikda'],
        rows: [{ bad: 'Daryodan suzib o‘tardi', good: 'Suvga qo‘l solishga o‘ylanadi; oyoq paylari tortishadi' }],
      },
      memo: { e: '🔎', t: 'Detal', d: 'Oyoq paylarining tortishishi hikoya oxirida hal qiluvchi rol o‘ynaydi.' },
    },
  ],

  /* ───────────── 24-dars. «Ota»: matn ───────────── */
  'ad7-ota-matn': [
    {
      title: 'Katta oila',
      emoji: '👨‍👩‍👧‍👦',
      table: {
        head: ['Farzand', 'Kasbi'],
        rows: [
          ['to‘ng‘ich o‘g‘il', 'xo‘jalik raisi'],
          ['ikkinchi o‘g‘il', 'vazir, Toshkentda'],
          ['keyingi ikki o‘g‘il', 'muallim'],
          ['beshinchi o‘g‘il', 'jurnalist'],
          ['Hamidullo', 'haydovchi'],
          ['kenja o‘g‘il', 'ota-onaga qaraydi'],
          ['Gulira’no — «Chaman qiz»', 'eng kenjasi, erkasi'],
        ],
      },
      memo: { d: 'Ota baqir-chaqirli oilalarni yoqtirmaydi: ahillik va baraka — xotirjamlikda.' },
    },
    {
      title: 'Hamidullo janjali',
      emoji: '⚖️',
      text: 'Qo‘shnining tovuqlari sabab kelin qo‘shni bilan urishadi. Hamidullo xotiniga shapaloq tushiradi, kelin onasinikiga ketadi. Ota kelinni qaytartiradi va faqat o‘g‘liga tanbeh beradi.',
      compare: {
        plain: true,
        labels: ['Ota to‘g‘ri deydi', 'Ota qoralaydi'],
        rows: [{ bad: 'Qo‘shni bilan urishmaslik kerak', good: 'Ayolga qo‘l ko‘tarish, ayniqsa bolalar oldida' }],
      },
      memo: { d: 'Kelin tanbeh eshitmasa ham, otaning jimligidan battar uyaladi.' },
    },
    {
      title: '«Maylis»',
      emoji: '🏡',
      steps: [
        { e: '📣', t: 'Chaqiriq', d: 'Ota yakshanba kuni barcha farzandlarini to‘plashni aytadi.' },
        { e: '🫡', t: '«Janob prezident»', d: 'Kenja o‘g‘il hazil bilan «hisobot» beradi.' },
        { e: '🌸', t: 'Chaman qiz', d: 'Qizi otasini quchoqlaydi: «Sog‘inib ketdim, otajon!»' },
        { e: '📖', t: 'Nasihat', d: 'Niyat, oila birligi va otaga itoat haqida.' },
      ],
      quote: { text: 'Hayot kitobidan, bolam, hayot kitobidan', by: 'Nabi Jaloliddin, «Ota»' },
    },
    {
      title: 'Daryo bo‘yida',
      emoji: '🌊',
      text: 'Ota xursand kayfiyatda daryo bo‘yiga keladi. Birdan to‘lqinlar orasida kichkina qo‘l ko‘rinadi: bola cho‘kmoqda. Chol suvga o‘zini otib, bolani qirg‘oqqa chiqaradi, lekin oyoq paylari tortishib, o‘zi oqim bag‘riga g‘arq bo‘ladi.',
      memo: { e: '🕯️', d: 'Otaning «jon berishdan ham muhimroq ishlar bor» degan so‘zlari amalda isbotlanadi.' },
    },
  ],

  /* ───────────── 25-dars. «Ota»: muhokama ───────────── */
  'ad7-ota-muhokama': [
    {
      title: 'G‘oya',
      emoji: '💡',
      rule: 'Chin ota — oila va xalq uchun tayanch; u o‘zgalar hayoti uchun ham jonini fido qila oladi.',
      ruleLabel: 'Asosiy fikr',
      cards: [
        { e: '🏷️', t: 'Nega «Ota»?', d: 'Chol notanish bolaning ham otasi kabi yashadi — umumlashgan obraz.' },
        { e: '🕯️', t: 'Nega o‘lim bilan tugaydi?', d: 'O‘quvchi qalbida chuqur iz qolsin.' },
        { e: '🏛️', t: 'Ota — millat', d: 'Otasiga itoat etgan millatni yengib bo‘lmaydi.' },
      ],
    },
    {
      title: 'Zidlantirish',
      emoji: '☯️',
      compare: {
        plain: true,
        labels: ['Zid tushunchalar', 'Asardagi o‘rni'],
        rows: [
          { bad: 'bolalik — keksalik', good: 'Boshida cholning xotirasi va oyoq og‘rig‘i' },
          { bad: 'chol — bola', good: 'Oxirida cho‘kayotgan bolani qutqarish' },
          { bad: 'o‘lim — hayot', good: 'Chol halok bo‘ladi, bola hayot topadi' },
          { bad: 'shovqin — huvullash', good: 'Oila yig‘ini va bo‘m-bo‘sh hovli' },
        ],
      },
    },
    {
      title: 'Qahramonlar nutqi — sheva',
      emoji: '🗺️',
      morph: {
        items: [
          { parts: [{ t: 'nimcha', c: 'amber' }], eq: 'namuncha' },
          { parts: [{ t: 'jijisiminan', c: 'amber' }], eq: 'chaqalog‘i bilan' },
          { parts: [{ t: 'dilbuzar', c: 'amber' }], eq: 'televizor' },
          { parts: [{ t: 'buvi', c: 'amber' }], eq: 'ona' },
          { parts: [{ t: 'ashi', c: 'amber' }], eq: 'ana shu' },
        ],
      },
      memo: { d: 'Andijon shevasi qahramonlarni jonli, samimiy qiladi va joy ruhini his qildiradi.' },
    },
  ],

  /* ───────────── 26-dars. 2-BSB ───────────── */
  'ad7-bsb-2': [
    {
      title: '2-BSB: taassurot yozish',
      emoji: '✍️',
      rule: 'Taassurot — biror asar, joy yoki voqeaning qalbda qoldirgan izi haqidagi yozma ish. Unda nimani ko‘rganingiz emas, nimani his qilganingiz va nega shunday bo‘lgani muhim.',
      ruleLabel: 'Ta’rif',
      facts: [
        { n: '50', l: 'ball' },
        { n: '150–200', l: 'so‘z (tavsiya)' },
      ],
    },
    {
      title: 'Mavzu variantlari (taxminiy)',
      emoji: '🎲',
      cards: [
        { e: '🕌', t: '«Gumbazdagi nur»', d: 'Dostondan olgan taassurotim.' },
        { e: '👴', t: '«Ota»', d: 'Hikoya meni nimaga o‘ylantirdi?' },
        { e: '🏞️', t: 'Sayohat', d: 'Diqqatga sazovor joyga birinchi borganim.' },
        { e: '🪶', t: 'Vatan she’ri', d: 'Eng yoqqan she’rim.' },
      ],
    },
    {
      title: 'Reja va baholash',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Asar yoki joy nomi va birinchi tuyg‘u.' },
        { e: '✨', t: 'Eng yorqin lavha', d: 'Qaysi o‘rin esda qoldi?' },
        { e: '❤️', t: 'His-tuyg‘u', d: 'Qanday tuyg‘u uyg‘ondi va nega?' },
        { e: '🏁', t: 'Xulosa', d: 'Nimani anglab yetdingiz?' },
      ],
      table: {
        head: ['Mezon (taxminiy)', 'Ball'],
        rows: [
          ['Mavzu va samimiylik', '15'],
          ['Aniq lavha va dalil', '10'],
          ['Badiiy tasvir vositalari', '10'],
          ['Tuzilish', '5'],
          ['Imlo va tinish belgilari', '10'],
        ],
      },
    },
  ],

  /* ───────────── 27-dars. Yesenin va Hamzatov. Barmoq tizimi ───────────── */
  'ad7-yesenin-hamzatov': [
    {
      title: 'Ikki shoir',
      emoji: '🌾',
      compare: {
        plain: true,
        labels: ['🌾 Sergey Yesenin (1895–1925)', '⛰️ Rasul Hamzatov (1923–2003)'],
        rows: [
          { bad: 'Ryazan viloyatida dehqon oilasida tug‘ilgan', good: 'Dog‘istonda tug‘ilgan avar shoiri' },
          { bad: '1920-yillarda Toshkentda yashagan, Samarqandni ziyorat qilgan', good: 'She’riyatni otasidan o‘rgangan' },
          { bad: '«Fors taronalari» turkumi', good: 'Moskvadagi Adabiyot institutida o‘qigan' },
        ],
      },
    },
    {
      title: '«Shahinam, o, mening Shahinam...»',
      emoji: '🌙',
      text: 'Lirik qahramon go‘zal Sherozda Shahina ismli qizga Vatani — shimol haqida so‘zlaydi: dalalar, oy nur sepgan boshoqlar. Sheroz qanchalik chiroyli bo‘lmasin, unga aziz o‘lka — Ryazan; u yerda oy ham «yuz bora ulkan».',
      quote: { text: 'Bilsang, shimol Vatandir menga', by: 'Sergey Yesenin (E. Vohidov tarjimasi)' },
      sents: {
        items: [
          { s: 'Ryazan oyi {yuz bora ulkan|mubolag‘a}.' },
        ],
      },
    },
    {
      title: '«Qushqanotli, hoy karvon...»',
      emoji: '🕊️',
      text: 'Lirik qahramon uchib kelayotgan qushlar karvonidan Dog‘iston haqida so‘raydi: quyosh, oy, odamlar qanday? Karvon har safar «Dog‘istonda hali ham...» deb javob beradi va qurqurlab uchib ketadi.',
      memo: { d: '«Hali ham» — Vatan o‘zgarmagan, hamon go‘zal: bu shoirga taskin beradi.' },
    },
    {
      title: 'Barmoq tizimi',
      emoji: '✋',
      rule: 'Barmoq tizimida misralardagi bo‘g‘inlar soni teng bo‘ladi; misralar turoqlarga (pauzagacha bo‘lgan guruhlarga) bo‘linadi va turoqlardagi bo‘g‘inlar soni ham teng bo‘ladi.',
      ruleLabel: 'Qoida',
      morph: {
        items: [
          { parts: [{ t: 'Yur-tim, sen-ga', l: '4 bo‘g‘in', c: 'blue' }, { t: '|' }, { t: 'she’r bit-dim bu kun', l: '5 bo‘g‘in', c: 'firuza' }], eq: '4 + 5 = 9' },
          { parts: [{ t: 'Qi-yo-sing-ni', l: '4 bo‘g‘in', c: 'blue' }, { t: '|' }, { t: 'top-ma-dim as-lo', l: '5 bo‘g‘in', c: 'firuza' }], eq: '4 + 5 = 9' },
        ],
      },
      memo: { d: 'Misollar — Abdulla Oripov she’ridan. Barmoq tizimini chapak bilan chalib tekshirish mumkin.' },
    },
  ],

  /* ───────────── 28-dars. Yesenin va Hamzatov: qiyos ───────────── */
  'ad7-yesenin-qiyos': [
    {
      title: 'Yesenin she’rlari',
      emoji: '🌾',
      cards: [
        { e: '🙏', t: '«Ona ibodati»', d: 'Pastak uyda ona jang qilayotgan yolg‘iz o‘g‘lini eslab duo qiladi.' },
        { e: '🍂', t: '«Bizlar asta ketayotirmiz...»', d: 'Lirik qahramon yurtidagi qayinzor, dasht, hatto itlarigacha hammasini sevganini aytadi.' },
      ],
    },
    {
      title: 'Hamzatov she’rlari',
      emoji: '⛰️',
      cards: [
        { e: '💬', t: '«Ona tilim»', d: 'Tushida o‘lib yotgan lirik qahramon avar tilidagi gapni eshitib «tiriladi».' },
        { e: '🕊️', t: '«Turnalar»', d: 'Jangdan qaytmagan askarlar go‘yo oq turnalarga aylangan.' },
      ],
      quote: { text: 'Jonimga masihdir shu ona tilim', by: 'Rasul Hamzatov (E. Vohidov tarjimasi)' },
      memo: { e: '🔮', t: 'Ramz', d: 'Turnalar — urushda halok bo‘lganlar xotirasi.' },
    },
    {
      title: 'Qiyoslaymiz',
      emoji: '⚖️',
      table: {
        head: ['Belgi', 'Yesenin', 'Hamzatov'],
        rows: [
          ['Vatan obrazi', 'dala, bug‘doy, qayin, qishloq', 'tog‘, ovul, ona tili'],
          ['Asosiy tuyg‘u', 'sog‘inch, ma’yuslik', 'faxr, xotira, sadoqat'],
          ['Sevimli ramz', 'boshoq, oy', 'turnalar'],
          ['Umumiylik', 'Vatan va ona mehri', 'Vatan va ona mehri'],
        ],
      },
    },
  ],

  /* ───────────── 29-dars. Adabiyot va musiqa ───────────── */
  'ad7-musiqa': [
    {
      title: 'She’r va kuy',
      emoji: '🎵',
      text: 'Musiqa she’r mazmunini kuchaytiradi: ohang, sur’at va cholg‘u tuyg‘uni yanada yaqqol yetkazadi.',
      tree: {
        root: 'Kuy she’rga nima beradi?',
        branches: [
          { e: '🎼', t: 'Ohang', d: 'Kayfiyatni belgilaydi.' },
          { e: '⏱️', t: 'Sur’at', d: 'Tez yoki vazmin.' },
          { e: '🪕', t: 'Cholg‘u', d: 'Milliy yoki zamonaviy.' },
        ],
      },
    },
    {
      title: '«O‘zbekiston — Vatanim manim»',
      emoji: '🎶',
      text: 'Abdulla Oripov — O‘zbekiston xalq shoiri, O‘zbekiston Qahramoni, Davlat madhiyamiz matni muallifi. She’rda shoir yurtiga qiyos topolmaydi, uni hali bitilmagan doston deb ataydi. Har band naqarot bilan tugaydi.',
      quote: { text: 'O‘zbekiston, Vatanim manim', by: 'Abdulla Oripov (naqarot)' },
    },
    {
      title: 'Uch ijro',
      emoji: '🎙️',
      steps: [
        { e: '🎧', t: 'Tinglang', d: 'Sherali Jo‘rayev, Bahrom Nazarov va Umarjon Mahkamboyev ijrolari.' },
        { e: '📝', t: 'Taqqoslang', d: 'Sur’at, ohang, cholg‘u, kayfiyat qanday farq qiladi?' },
        { e: '❤️', t: 'Tanlang', d: 'Qaysi kuy she’r uyg‘otgan hislarga yaqinroq va nega?' },
      ],
      memo: { e: '🎶', t: 'Loyiha', d: 'A. Oripovning «Meni olib keting o‘z diyorimga!» satri bilan boshlanadigan she’rini kuyga solib ko‘ring.' },
    },
  ],

  /* ───────────── 30-dars. Takrorlash: «Mtsiri» ───────────── */
  'ad7-takrorlash-2': [
    {
      title: 'II chorak xaritasi',
      emoji: '🗺️',
      table: {
        head: ['Asar', 'Muallif', 'Tushuncha'],
        rows: [
          ['«Gumbazdagi nur»', 'Muhammad Ali', 'doston'],
          ['«Jonlarni jononi Vatan», «Vatanni o‘rganish»', 'Hamza, S. Sayyid', 'naqarot, qiyos'],
          ['«Ota»', 'Nabi Jaloliddin', 'zidlantirish, sheva'],
          ['«Shahinam...», «Qushqanotli, hoy karvon...»', 'Yesenin, Hamzatov', 'barmoq tizimi'],
        ],
      },
    },
    {
      title: '«Mtsiri»',
      emoji: '🏔️',
      text: 'Mixail Lermontov dostoni (Hamid G‘ulom tarjimasi). Rus generali tog‘lardan asir bolani monastirga olib keladi. Bola yurtini sog‘inib, bir kuz kechasi qochadi; uch kundan so‘ng behush holda topiladi. O‘lim oldidan u erkinlikdagi uch kuni haqida so‘zlaydi va o‘zini Kavkaz ko‘rinadigan bog‘ga dafn etishni so‘raydi.',
      memo: { d: 'Epigraf «Asaldan ozgina totib...» — Mtsiri erkinlikni atigi uch kun totdi.' },
    },
    {
      title: 'Tushunchalarni topamiz',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Tushuncha', '«Mtsiri»da'],
        rows: [
          { bad: 'Doston', good: 'She’riy yirik asar: voqea va kechinma' },
          { bad: 'Zidlantirish', good: 'Monastir devorlari — erkin tog‘lar; monax cholligi — Mtsiri yoshligi' },
          { bad: 'Retrospektiva', good: 'Ona yurt, ota va opalar haqidagi xotiralar' },
          { bad: 'Jonlantirish', good: 'Aragva va Kura opa-singildek quchoqlashadi' },
        ],
      },
    },
  ],

  /* ───────────── 31-dars. 2-CHSB ───────────── */
  'ad7-chsb-2': [
    {
      title: '2-CHSB: II chorak yakuni',
      emoji: '📋',
      facts: [
        { n: '40', l: 'ball' },
        { n: '7', l: 'muallif' },
      ],
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Doston nima?', good: 'She’riy yirik asar: voqea va muallif munosabati' },
          { bad: 'Barmoq tizimi belgisi?', good: 'Bo‘g‘in va turoqlar soni teng' },
          { bad: '«Ota»dagi asosiy zidlantirish?', good: 'Keksalik — bolalik, o‘lim — hayot' },
          { bad: 'Hamza va Sayyid kayfiyati?', good: 'Og‘riq va armon — mehr va ko‘tarinkilik' },
        ],
      },
    },
    {
      title: 'Ish tuzilmasi (taxminiy)',
      emoji: '🧮',
      table: {
        head: ['Qism', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Test va moslashtirish', '20'],
          ['2', 'She’rni bo‘g‘in va turoqqa ajratish', '10'],
          ['3', 'Qisqa yozma javob', '10'],
        ],
      },
      memo: { d: 'Ustoz tuzilmani o‘zgartirishi mumkin.' },
    },
  ],

  /* ───────────── 32-dars. CHSB tahlili ───────────── */
  'ad7-chsb-2-tahlil': [
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Doston — kichik lirik she’r', good: 'Doston — she’riy yirik asar' },
          { bad: 'Bo‘g‘inni so‘z bilan adashtirish', good: 'Yur-tim — 2 bo‘g‘in, 1 so‘z' },
          { bad: 'Hamza — XX asr oxiri shoiri', good: 'Hamza: 1889–1929' },
          { bad: '«Ota» — Hamidullo haqida hikoya', good: 'Bosh qahramon — ota (chol)' },
        ],
      },
    },
    {
      title: 'III chorak oldidan',
      emoji: '🔜',
      compare: {
        plain: true,
        labels: ['II chorak', 'III chorak'],
        rows: [
          { bad: 'Vatan mavzusi', good: '«O‘tmishdan sadolar»: mumtoz adabiyot' },
          { bad: 'Doston, barmoq tizimi', good: 'Qit’a, fard, g‘azal, chiston, roman' },
        ],
      },
    },
  ],
};
