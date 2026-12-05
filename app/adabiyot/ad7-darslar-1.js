/* 7-sinf Adabiyot — I chorak (darslik: 3–67-betlar). Zamonaviy matnlar o‘z so‘zimiz bilan bayon qilingan. */

export const AD7_D1 = {
  /* ───────────── 1-dars. Kirish: badiiy tahlil asoslari ───────────── */
  'ad7-kirish': [
    {
      title: 'Asarning «yozilmagan» qismi',
      emoji: '🧊',
      quote: { text: 'Badiiy asarning yozilgan qismidan yozilmagani muhimroq.', by: 'Ernest Heminguey' },
      rule: 'Badiiy matnning muhim xususiyati — uning qator tagma’nolarga egaligi. Muallif eng muhim g‘oyalarini odatda ochiq-oydin aytmaydi. Biz matn, obrazlar, voqealar va badiiy vositalarni tahlil qilib, asarning «yozilmagan» qismini kashf qilamiz.',
      ruleLabel: 'Asosiy fikr',
      morph: { items: [{ parts: [{ t: 'ko‘rinib turgan matn', l: 'aysberg uchi', c: 'sky' }, { t: 'tagma’no', l: 'suv ostidagi katta qism', c: 'blue' }], eq: 'asar ma’nosi' }] },
    },
    {
      title: 'Tahlilning birinchi qadami — sarlavha',
      emoji: '🏷️',
      text: 'Shodiqul Hamroning «Hovlidagi daraxt» hikoyasi sarlavhasidagi har bir so‘z ma’no tashiydi:',
      tree: {
        root: '«Hovlidagi daraxt»',
        branches: [
          { e: '🏡', t: 'Hovli', d: 'Tug‘ilib o‘sgan joy, kichik vatan.' },
          { e: '🌳', t: 'Daraxt', d: 'Uzoq umr, sabr-matonat; adabiyotda oila boshlig‘i, millat, jamiyat ramzi.' },
        ],
      },
    },
    {
      title: 'Hikoya mazmuni',
      emoji: '🌳',
      steps: [
        { e: '🌸', t: 'Sirli daraxt', d: 'Yilda ikki marta gullaydi, lekin meva tugmaydi; tomiri yer qa’riga tik o‘sadi.' },
        { e: '👨‍👩‍👦', t: 'Otaning javobi', d: 'Bu daraxtning mevasi — biz, oila a’zolari.' },
        { e: '🧳', t: 'Muhojir', d: 'Qishloqqa chetdan kelgan kishi «havas uchun» payvand so‘raydi; ota rad etadi.' },
        { e: '☠️', t: 'Zahar', d: 'Daraxt ostiga zahar sepiladi. Ota «ilonday vishilladi».' },
        { e: '💧', t: 'Umid', d: 'Tomirlarda hali namlik bor — ota daraxtni qutqarish uchun «oyoqqa turishi» kerak.' },
      ],
    },
    {
      title: 'Tahlil savollari',
      emoji: '🔍',
      cards: [
        { e: '🗣️', t: 'Hikoyachi kim?', d: 'Ishtirokchimi yoki chetdan kuzatuvchimi?' },
        { e: '⚔️', t: 'Ziddiyat', d: 'Voqea qaysi qarama-qarshilik asosida rivojlanadi?' },
        { e: '⏪', t: 'Vaqt tartibi', d: 'Muallif o‘tmishga qaytadimi?' },
        { e: '🎨', t: 'Badiiy vosita', d: '«Ilonday vishilladi» — o‘xshatish darg‘azab otani ko‘rsatadi.' },
      ],
      memo: { e: '💡', d: 'Badiiy asar turlicha talqin qilinadi: har kitobxon o‘z xulosasini chiqaradi. Asosiysi — xulosa bizni yaxshilikka, insoniylikka chorlasin.' },
    },
  ],

  /* ───────────── 2-dars. «Oqbo‘yin»: muallif ───────────── */
  'ad7-oqboyin-muallif': [
    {
      title: 'Normurod Norqobilov',
      emoji: '✍️',
      facts: [
        { n: '1953', l: 'Qashqadaryoda tug‘ilgan' },
        { n: 'TV', l: 'ko‘rsatuvlar tayyorlagan' },
        { n: '«Shuhrat»', l: 'medali sohibi' },
      ],
      steps: [
        { e: '🕯️', t: 'Bolalik', d: 'Kitob topish qiyin bo‘lgan; onasining qorachiroq nurida aytgan ertaklari adabiyotga havas uyg‘otgan.' },
        { e: '🎓', t: 'O‘qish', d: 'Toshkent davlat universitetini (hozirgi O‘zMU) bitirgan.' },
        { e: '📺', t: 'Ish', d: 'Gazeta va televideniyeda ishlab, yurt bo‘ylab sayohat qilgan va hayvonot dunyosini o‘rgangan.' },
      ],
    },
    {
      title: 'Uch kuchukcha — uch fe’l',
      emoji: '🐕',
      compare: {
        plain: true,
        labels: ['Kuchukcha', 'Fe’l-atvori'],
        rows: [
          { bad: '⚪ Oqbo‘yin', good: 'Bardoshli, o‘z qadrini biladi, otasi Olaparga tortgan' },
          { bad: '🟤 Malla', good: 'Tajang, zardasi tez qaynaydi, «mushtga musht bilan» javob beradi' },
          { bad: '🤍 Oqto‘sh', good: 'Yaltoq, ko‘ringanga suykaladi, jur’atsiz' },
        ],
      },
    },
    {
      title: 'Karim podachining savdosi',
      emoji: '🐑',
      text: 'Ferma podachisi Karim bo‘rilar, ayniqsa arloni Yoldor dastidan kuygan. U Oqbo‘yinni tanlab, avval bir, keyin ikki qo‘y taklif qiladi. Sodiq aka rad etadi. Podachi Mallani olib ketayotib, Oqbo‘yinni zarda bilan tepadi — kuchukcha birinchi marta g‘azab bilan akillaydi.',
      sents: {
        items: [
          { s: 'Sodiq aka kuchukni {bermadi|itning nodirligini sezdi}.' },
          { s: 'Podachi Oqbo‘yinni {zarda bilan tepib o‘tdi|rashk, qahr}.' },
          { s: 'Oqbo‘yin {g‘azab bilan akilladi|o‘z qadrini biladi}.' },
        ],
      },
    },
    {
      title: 'It va inson',
      emoji: '🤝',
      text: 'It — inson qo‘lga o‘rgatgan ilk hayvonlardan biri.',
      cards: [
        { e: '🏠', t: 'Qo‘riqchi', d: 'Uy-joyni asraydi.' },
        { e: '🐑', t: 'Cho‘pon yordamchisi', d: 'Podani bo‘ridan qo‘riqlaydi.' },
        { e: '🏹', t: 'Ovchi hamrohi', d: 'Ovda iz oladi.' },
        { e: '❤️', t: 'Sodiq do‘st', d: 'Egasiga vafodor.' },
      ],
    },
  ],

  /* ───────────── 3-dars. «Oqbo‘yin»: matn ───────────── */
  'ad7-oqboyin-matn': [
    {
      title: 'Rasul va Oqbo‘yin',
      emoji: '👦',
      text: 'O‘rtancha o‘g‘il Rasul Oqbo‘yinga alohida mehr qo‘yadi; kuchukcha uni intiq kutadi. Lekin Rasul ba’zan uni Malla va Oqto‘sh bilan o‘chakishtiradi — Oqbo‘yinda intiqom tuyg‘usi shu o‘yinlardan tug‘iladi.',
      memo: { d: 'Bolalarcha o‘yin ham katta oqibatga olib kelishi mumkin: Mallaga adovat keyingi to‘qnashuvlarga zamin bo‘ladi.' },
    },
    {
      title: 'Ikki to‘qnashuv',
      emoji: '⚔️',
      compare: {
        plain: true,
        labels: ['1-to‘qnashuv: mag‘lubiyat', '2-to‘qnashuv: g‘alaba'],
        rows: [
          { bad: 'Oydin tunda Mallani izlab boradi', good: 'Kuzda tuzalib, yana Mallani izlaydi' },
          { bad: 'Malla uni podachi uychasiga chalg‘itadi', good: 'Malla eski firibni takrorlaydi' },
          { bad: 'Podachi o‘q uzadi — Oqbo‘yin yaralanadi', good: 'Oqbo‘yin qochgan bo‘lib, birdan burilib hujum qiladi' },
          { bad: 'Sabab: soddalik, intiqom ehtiyotni unuttirdi', good: 'Sabab: saboq oldi — kuch bilan birga aql' },
        ],
      },
    },
    {
      title: 'Salom do‘xtir',
      emoji: '🩺',
      text: 'Yarasiga qurt tushgan itni odatda otib tashlashardi. Rasul mol do‘xtiri Salom pakanadan yordam so‘raydi, evaziga piyoz o‘tash va sigiriga o‘t yulishni va’da qiladi. Ishyoqmas o‘g‘illaridan kuygan do‘xtirning mehri qo‘ziydi.',
      compare: {
        plain: true,
        labels: ['Rasul', 'Do‘xtirning o‘g‘illari'],
        rows: [{ bad: 'Mehnatsevar, jonivorga fidoyi', good: 'Ishyoqmas, befarq' }],
      },
      memo: { e: '☯️', d: 'Bu lavhada zidlantirish bor: mehr va befarqlik, mehnat va dangasalik.' },
    },
    {
      title: 'Yangi «hukmdor»',
      emoji: '🌙',
      text: 'G‘alabadan so‘ng Oqbo‘yin Sariqtepada uvlaydi. Qishloq itlari avval jim qoladi, keyin go‘yo yangi hukmdorni olqishlagandek javob qaytaradi.',
      sents: {
        items: [
          { s: 'Oqbo‘yin {sodda kuchukcha|boshida}dan {qishloq hukmdori|oxirida}ga aylanadi.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. «Oqbo‘yin»: syujet ───────────── */
  'ad7-oqboyin-syujet': [
    {
      title: 'Syujet',
      emoji: '🧵',
      rule: 'Badiiy asarda bayon qilingan voqealar syujet deyiladi. Syujet qahramonlar xarakterini, ularning xatti-harakatlari sabablari va oqibatlarini, muallif aytmoqchi bo‘lgan fikrlarni tushunishga yordam beradi.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['Oqbo‘yin xususiyati', 'Uni ochgan voqea'],
        rows: [
          { bad: 'O‘z qadrini biladi', good: 'Podachi tepganda g‘azab bilan akillaydi' },
          { bad: 'Sodda, qasoskor', good: 'Malla firibini sezmay o‘qqa duch keladi' },
          { bad: 'Sodiq', good: 'Rasulni eshik oldida intiq kutadi' },
          { bad: 'Saboq oladi', good: 'Ikkinchi to‘qnashuvda hiyla ishlatadi' },
        ],
      },
    },
    {
      title: 'Retrospektiva',
      emoji: '⏪',
      rule: 'Ba’zan muallif voqealarning xronologik (vaqt bo‘yicha) tartibini buzib, oldinroq bo‘lib o‘tgan hodisalarga qaytadi. Bu usul retrospektiva deyiladi.',
      compare: {
        plain: true,
        labels: ['Xronologik tartib', 'Asardagi tartib'],
        rows: [
          { bad: '1. Oqbo‘yin Malla bilan o‘ynaydi', good: '1. Karim podachi Mallani olib ketadi' },
          { bad: '2. Karim podachi Mallani olib ketadi', good: '2. Oqbo‘yin Malla bilan o‘ynaganini eslaydi' },
        ],
      },
      memo: { d: 'Yana misollar: podachining Yoldor va oldingi itlari haqidagi hikoyasi; Olaparning ogohlantirishi esga olinishi.' },
    },
    {
      title: 'Birinchi qor va sirli ovoz',
      emoji: '❄️',
      text: 'Birinchi qor tushgan kechasi Oqbo‘yin itnikiga o‘xshamaydigan uzun uvlashni eshitadi. Qiziqish uni tepalikka boshlaydi, lekin do‘nglikdan narisi Olaparning hududi ekanini eslab to‘xtaydi. Davomini o‘quvchi mustaqil o‘qiydi.',
      memo: { e: '🐺', d: 'Ovoz egasi bo‘ri bo‘lishi mumkin: qishloq itlarining bezovtaligi va Yoldor haqidagi hikoya shunga ishora qiladi (taxmin).' },
    },
    {
      title: 'Muhokama',
      emoji: '💬',
      quote: { text: 'Tabiatga ozor beruvchi yolg‘iz jon — odam bolasi.', by: 'Normurod Norqobilov (maqoladan, mazmunan)' },
      cards: [
        { e: '🔫', t: 'Karim podachi', d: 'O‘zi ololmagan itni boshqalarga ham ravo ko‘rmaydi — rashk va nafrat.' },
        { e: '🤔', t: 'Agar berilsa?', d: 'Sodiq aka itni bersa, fojia bo‘lmasmidi? Dalil bilan javob bering.' },
        { e: '📚', t: 'Mustaqil o‘qish', d: 'N. Norqobilov, «Kapalak» hikoyasi.' },
      ],
    },
  ],

  /* ───────────── 5-dars. Zulfiya va Asqad Muxtor. Zidlantirish ───────────── */
  'ad7-zulfiya-asqad': [
    {
      title: 'Ikki shoir',
      emoji: '🌷',
      compare: {
        plain: true,
        labels: ['🌷 Zulfiya (1915–1996)', '🌿 Asqad Muxtor (1920–1997)'],
        rows: [
          { bad: 'Toshkentda temirchi oilasida tug‘ilgan', good: 'Farg‘onada tug‘ilgan; 11 yoshida otasidan ayrilib, bolalar uyida tarbiyalangan' },
          { bad: 'Shoira, jurnalist, noshir, tarjimon', good: 'Shoir, yozuvchi, dramaturg, tarjimon' },
          { bad: 'Uning nomida iqtidorli qizlarga davlat mukofoti beriladi', good: 'Inson va tabiat haqida falsafiy she’rlar' },
        ],
      },
    },
    {
      title: '«Sog‘inib»',
      emoji: '🍂',
      text: 'Lirik qahramon har band boshida bahorga zorligini takrorlaydi. U o‘zini mevasi uzilgan shoxga, kuzdek za’faron yuzga o‘xshatadi. Lekin yolg‘iz emas — qalami yori, dilidagini so‘zlab turadi. Oxirida «o‘z bahori» qaytmasligini anglaydi.',
      quote: { text: 'Shu kunlarda bahorga zorman', by: 'Zulfiya, «Sog‘inib»' },
      memo: { d: '«O‘z bahori» — yoshlik, navqironlik va sevgi yillari: qaytmas umr bahori.' },
    },
    {
      title: '«Oliy butunlik»',
      emoji: '🌍',
      text: 'Shoir ona tabiatga murojaat qilib, u bilan bir butunligini aytadi: tabiat ham erki, ham «qafasi»; tirikligi, nafasi, rizqi undan. Inson tabiatning zarrasi ekan, u abadiy hayotning bir qismi.',
      sents: {
        items: [
          { s: 'Tabiat — ham {erk|hayot va kenglik beradi}, ham {qafas|qonunlaridan chiqib bo‘lmaydi}.' },
          { s: 'Gullar va kamalak — {tabiatning hislari|jonlantirish}.' },
        ],
      },
    },
    {
      title: 'Zidlantirish',
      emoji: '☯️',
      rule: 'Badiiy asarda bir-biriga zid obraz yoki tushunchalarning qarama-qarshi qo‘yilishi zidlantirish (antiteza, tazod) deyiladi.',
      ruleLabel: 'Ta’rif',
      poem: { author: 'Muhammad Yusuf, «Onajon»dan', lines: ['Topmoq — yo‘qotmoqdir,', 'Yo‘qotmoq — topmoq.'] },
      compare: {
        plain: true,
        labels: ['«Sog‘inib»: tushkunlik', 'Unga zid tasvir'],
        rows: [
          { bad: 'kuz, za’far yuz, uzilgan meva', good: 'bahor, navjuvonlik' },
          { bad: 'tanxastalik', good: 'qalam — yor, so‘zlab turar' },
        ],
      },
      memo: { e: '💡', d: 'Zidlantirish sog‘inch kuchini oshiradi va umidni ko‘rsatadi: ijod — qahramonning tayanchi.' },
    },
  ],

  /* ───────────── 6-dars. Lirikani solishtirish ───────────── */
  'ad7-lirika-qiyos': [
    {
      title: '«Bahor keldi seni so‘roqlab»',
      emoji: '🌸',
      text: 'Zulfiya she’rida bahor jonli obrazga aylanadi: u shoiraning vafot etgan turmush o‘rtog‘ini izlab bog‘larni kezadi, topolmay bo‘ronga aylanadi, bolalar yuzidan o‘padi. Oxirida shoira yorining qo‘shig‘i elda yashayotganini his qiladi.',
      sents: {
        items: [
          { s: 'Bahor {izlaydi|jonlantirish}, {so‘roqlaydi|jonlantirish}, {bo‘ronga aylanadi|jonlantirish}.' },
          { s: 'Yor qoldirgan {qo‘shiq|xotira} elda yashaydi — u {o‘lmagan|hijron yengiladi}.' },
        ],
      },
    },
    {
      title: 'Daraxt obrazi',
      emoji: '🌳',
      compare: {
        plain: true,
        labels: ['🍂 «Daraxt» (Zulfiya)', '🌱 «Nihol» (Asqad Muxtor)'],
        rows: [
          { bad: 'Shamol uradi, daraxt qurib yiqiladi', good: 'Yiqilgan keksa qayrag‘ochni zaif nihol suyab turadi' },
          { bad: 'Lirik qahramon o‘zini daraxtga qiyoslaydi', good: 'Yoshlar keksalarga suyanch' },
          { bad: 'Qiyinchilikka yolg‘iz qarshilik', good: 'Avlodlar davomiyligi' },
        ],
      },
    },
    {
      title: '«Sog‘inish» (Asqad Muxtor)',
      emoji: '🌿',
      text: 'Lirik qahramon bolalik hovlisidagi anhor bo‘yidagi yolg‘iz tolni sog‘inadi: u tug‘ishgan singildek mehribon. Tol soyasi, barglar shivirlashi, unga o‘yib yozilgan ism — hammasi xotirada jonli.',
      memo: { d: 'Sog‘inch narsaga emas, o‘tgan kunlarga: tol — bolalik, uy va vatan xotirasi.' },
    },
    {
      title: 'Qiyosiy xarita',
      emoji: '🗺️',
      table: {
        head: ['Zulfiya', 'Ikkalasiga xos', 'Asqad Muxtor'],
        rows: [
          ['hijron, mahzun kayfiyat', 'tabiat orqali kechinma', 'tabiat bilan birlikdan shukronalik'],
          ['bahor — yo‘qotilgan yor va yoshlik', 'bahor va daraxt obrazlari', 'daraxt — avlodlar davomiyligi'],
          ['jonlantirish, zidlantirish', 'samimiy lirik qahramon', 'murojaat, falsafiy xulosa'],
        ],
      },
    },
  ],

  /* ───────────── 7-dars. «Lobo»: muallif ───────────── */
  'ad7-lobo-muallif': [
    {
      title: 'Ernest Seton-Tompson',
      emoji: '🐾',
      facts: [
        { n: '1860', l: 'Angliyada tug‘ilgan' },
        { n: '6 yosh', l: 'Kanadaga ko‘chgan' },
        { n: '1946', l: 'vafot etgan' },
      ],
      cards: [
        { e: '✍️', t: 'Yozuvchi', d: 'Hayvonlar haqidagi hikoyalar muallifi.' },
        { e: '🎨', t: 'Rassom', d: 'Asarlariga rasmlarni o‘zi chizgan.' },
        { e: '🔬', t: 'Tabiatshunos', d: 'Bolaligidan hayvonlarni kuzatib o‘rgangan.' },
        { e: '🏕️', t: 'Skautlar', d: 'Skautlar harakatining asoschilaridan.' },
      ],
    },
    {
      title: 'Bo‘ri — zararlimi, foydalimi?',
      emoji: '🐺',
      compare: {
        plain: true,
        labels: ['Zarari', 'Foydasi'],
        rows: [{ bad: 'Uy hayvonlariga hujum qiladi', good: 'Kasal va nimjon hayvonlarni ovlaydi — «o‘rmon sanitari»' }],
      },
      cards: [
        { e: '🧠', t: 'Aqlli va ayyor', d: 'Ta’qibni darhol sezadi.' },
        { e: '🫥', t: 'Yashirinishga usta', d: 'Ovchi ham uyasini topolmasligi mumkin.' },
        { e: '❄️', t: 'Qishda to‘da bo‘lib', d: 'Qopqonli joylarni aylanib o‘tadi.' },
      ],
    },
    {
      title: 'Kurrumpo va Lobo galasi',
      emoji: '🏜️',
      text: 'Yangi Meksika shimolidagi Kurrumpo yaylovida qari arloni Lobo hukm suradi. Podachilar uning uvlashini ovozidan taniydi.',
      compare: {
        plain: true,
        labels: ['Bo‘ri', 'Tavsifi'],
        rows: [
          { bad: '👑 Lobo', good: 'Bahaybat, ayyor, kuchli arloni' },
          { bad: '🤍 Blanka', good: 'Oppoq, go‘zal; Loboning jufti' },
          { bad: '💨 Sariq bo‘ri', good: 'Juda uchqur, jayronni ham quvib yetadi' },
        ],
      },
      memo: { d: 'Lobo (ispancha) — bo‘ri; arloni — yetakchi, sardor. Blanka — oq.' },
    },
  ],

  /* ───────────── 8-dars. «Lobo»: matn ───────────── */
  'ad7-lobo-matn': [
    {
      title: 'Yengilmas arloni',
      emoji: '👑',
      text: 'Besh yil davomida Lobo galasi har kuni bittadan sara molni yo‘q qiladi. Bo‘rilar zaharlangan go‘shtni ajratib tashlaydi. Lobo terisi uchun mukofot ming dollarga yetadi; ovchilar hafsalasi pir bo‘lib ketadi.',
    },
    {
      title: 'Ovchi va bo‘ri bellashuvi',
      emoji: '🪤',
      steps: [
        { e: '🧀', t: 'Pishloq hiylasi', d: 'Hikoyachi zaharli pishloq qo‘yadi. Lobo ularni yemay, bir joyga to‘plab, ustini iflos qilib ketadi.' },
        { e: '👣', t: 'Izlar', d: 'Lobo izlari oldida kichik izlar — demak, Blanka uning jufti.' },
        { e: '💔', t: 'Blanka', d: 'Blanka qopqonga tushib o‘ldiriladi; Lobo tun bo‘yi mungli uvlaydi.' },
        { e: '⛓️', t: '130 qopqon', d: 'Qopqonlar Blanka izlari bilan niqoblanadi; Lobo qayg‘u ichida tuzoqqa tushadi.' },
        { e: '🌅', t: 'Oxiri', d: 'Lobo ovqat va suvga qaramay, dashtlarga termilib yotadi; ertalab jonsiz topiladi va Blankaning yoniga qo‘yiladi.' },
      ],
    },
    {
      title: 'Loboning o‘limi',
      emoji: '🕯️',
      morph: {
        items: [{ parts: [{ t: 'kuch-quvvat', c: 'slate' }, { t: 'erk', c: 'slate' }, { t: 'juft', c: 'slate' }], eq: 'uch yo‘qotish — yurak ko‘tarmadi' }],
      },
    },
    {
      title: 'Hikoyachi qanday o‘zgaradi?',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Boshida', 'Oxirida'],
        rows: [
          { bad: 'Loboni qaroqchi deb ovlaydi', good: 'Uning ulug‘ligini tan oladi' },
          { bad: 'Sovuq hisob: Blanka orqali tutish', good: 'O‘z ishidan afsus va achinish' },
        ],
      },
    },
  ],

  /* ───────────── 9-dars. «Lobo»: peyzaj ───────────── */
  'ad7-lobo-peyzaj': [
    {
      title: 'Peyzaj',
      emoji: '🏞️',
      rule: 'Badiiy asarda tabiat tasviri peyzaj deyiladi. Peyzaj asar voqealari sodir bo‘layotgan joyni tasavvur qilish imkonini beradi. Shu bilan birga, u o‘quvchida ma’lum kayfiyat uyg‘otishi yoki qahramonlar ruhiy holatini tushunishga yordam berishi mumkin.',
      ruleLabel: 'Ta’rif',
      tree: {
        root: 'Peyzaj vazifalari',
        branches: [
          { e: '🌄', t: 'Joy', d: 'Voqea qayerda bo‘lyapti?' },
          { e: '🎭', t: 'Kayfiyat', d: 'Qanday his uyg‘otadi?' },
          { e: '💭', t: 'Ruhiy holat', d: 'Qahramon kechinmasi bilan bog‘liqmi?' },
        ],
      },
    },
    {
      title: '«Lobo»dagi peyzaj',
      emoji: '🌾',
      compare: {
        plain: true,
        labels: ['Tasvir', 'Vazifasi'],
        rows: [
          { bad: 'Boshida: o‘rkach-o‘rkach adirlar, sero‘t o‘tloqlar, zilol soylar', good: 'Kenglik va osudalik — keyingi qonli voqealarga zid' },
          { bad: 'Oxirida: Lobo olis dashtlarga termilib yotadi', good: 'Erk sog‘inchi tabiat orqali ochiladi' },
        ],
      },
    },
    {
      title: 'Muhokama',
      emoji: '💬',
      quote: { text: 'Har bir jonli mavjudot bebaho xazina; uni yo‘q qilishga haqqimiz yo‘q.', by: 'E. Seton-Tompson (mazmunan)' },
      cards: [
        { e: '⚔️', t: 'Inson va tabiat', d: 'To‘qnashuvga qanday yechim bor?' },
        { e: '👑', t: 'Sarlavha', d: 'Asliyatda: «Lobo — Kurrumpo qiroli». G‘oyaga mosmi?' },
        { e: '🐾', t: 'Sadoqat', d: 'Hayvonlardagi sadoqat va erk.' },
      ],
    },
  ],

  /* ───────────── 10-dars. «Lobo»: loyiha ───────────── */
  'ad7-lobo-loyiha': [
    {
      title: 'Ikki muallif — ikki Lobo',
      emoji: '🐺',
      text: 'Muhammad Ochilning «Bo‘ri haqida ballada yoxud Loboning muhabbati» asarida Lobo va Oqsiyna o‘ynab ehtiyotni unutadi. Oqsiyna tuzoqqa tushadi; Lobo uni qutqarish uchun qopqonni parchalaydi. Otilgan o‘q yaralangan Oqsiynaga tegadi va Lobo uning poyiga cho‘kadi.',
    },
    {
      title: 'Qiyosiy jadval',
      emoji: '⚖️',
      table: {
        head: ['', 'Seton-Tompson', 'Muhammad Ochil'],
        rows: [
          ['Janr', 'hikoya (nasr)', 'ballada (lirik ohang)'],
          ['Jufti', 'Blanka', 'Oqsiyna'],
          ['Qopqon', 'Blanka tushadi, o‘ldiriladi', 'Lobo qopqonni parchalaydi'],
          ['G‘oya', 'erk, kuch va juftdan ayrilish fojiasi', 'sevgi uchun jon fido qilish'],
          ['Lobo obrazi', 'ziyrak, mag‘rur arloni', 'oshiq, fidoyi qahramon'],
        ],
      },
      memo: { d: 'Farq sababi (taxmin): Seton-Tompson — tabiatshunos, hayotiy kuzatishni yozgan; Muhammad Ochil voqeani muhabbat haqidagi lirik afsonaga aylantirgan.' },
    },
    {
      title: 'Loyiha rejasi',
      emoji: '🗂️',
      steps: [
        { e: '1', t: 'Jadval', d: 'Har talqinda Loboning 2 xususiyati va uni ochgan voqea.' },
        { e: '2', t: 'Farq', d: 'Ikki muallif nimani birinchi o‘ringa qo‘ygan?' },
        { e: '3', t: 'Fikr', d: 'Qaysi talqin sizga yaqin va nega?' },
        { e: '4', t: 'Taqdimot', d: 'A3 varaqda 2 daqiqalik taqdimot.' },
      ],
      memo: { e: '📚', t: 'Mustaqil o‘qish', d: 'Seton-Tompson, «Yovvoyi yo‘rg‘a».' },
    },
  ],

  /* ───────────── 11-dars. 1-BSB ───────────── */
  'ad7-bsb-1': [
    {
      title: '1-BSB: asar tahlili',
      emoji: '📝',
      rule: 'Asar tahlili — asarning mavzusi, g‘oyasi, obrazlari va badiiy vositalarini matndan dalillar keltirib ochib beradigan yozma ish. Unda voqeani qayta aytib berish emas, «Nega?» va «Qanday?» savollariga javob muhim.',
      ruleLabel: 'Ta’rif',
      facts: [
        { n: '50', l: 'ball' },
        { n: '200–250', l: 'so‘z (tavsiya)' },
      ],
    },
    {
      title: 'Mavzu variantlari (taxminiy)',
      emoji: '🎲',
      cards: [
        { e: '🐕', t: '«Oqbo‘yin»', d: 'Voqealar Oqbo‘yin xarakterini qanday ochadi?' },
        { e: '🐺', t: '«Lobo»', d: 'Hikoyachining bo‘riga munosabati qanday o‘zgaradi?' },
        { e: '🌸', t: 'Lirika', d: '«Sog‘inib» yoki «Oliy butunlik»: lirik qahramon kechinmalari.' },
        { e: '🌳', t: '«Hovlidagi daraxt»', d: 'Daraxt nimaning ramzi?' },
      ],
    },
    {
      title: 'Tahlil rejasi va baholash',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Asar, muallif va asosiy fikringiz.' },
        { e: '📌', t: '2 ta dalil', d: 'Matndan lavha va uning izohi.' },
        { e: '🎨', t: 'Adabiy tushuncha', d: 'Syujet, retrospektiva, peyzaj yoki zidlantirish.' },
        { e: '🏁', t: 'Xulosa', d: 'Asar sizga nimani o‘rgatdi?' },
      ],
      table: {
        head: ['Mezon (taxminiy)', 'Ball'],
        rows: [
          ['Asosiy fikr va mavzu', '10'],
          ['Matndan dalil va izoh', '15'],
          ['Adabiy tushunchani qo‘llash', '10'],
          ['Tuzilish va mantiq', '5'],
          ['Imlo va tinish belgilari', '10'],
        ],
      },
    },
  ],

  /* ───────────── 12-dars. «Chol va dengiz»: muallif ───────────── */
  'ad7-chol-muallif': [
    {
      title: 'Ernest Heminguey',
      emoji: '🎣',
      facts: [
        { n: '1899', l: 'AQSHda tug‘ilgan' },
        { n: '18 yosh', l: 'jurnalist bo‘lgan' },
        { n: '1954', l: 'Nobel mukofoti' },
      ],
      steps: [
        { e: '🏠', t: 'Oila', d: 'Illinoys shtatida shifokor oilasida tug‘ilgan.' },
        { e: '🎣', t: 'Baliq ovi', d: 'Otasi bilan ovga borgan; Kubada ham o‘z kemasida ovga chiqqan.' },
        { e: '📚', t: 'Asarlar', d: '«Alvido, qurol», «Chol va dengiz» o‘zbek tiliga o‘girilgan.' },
      ],
      memo: { e: '🔎', t: 'Aniqlik', d: '1954-yilgi Nobel mukofoti Hemingueyga berilgan va unda «Chol va dengiz» alohida tilga olingan.' },
    },
    {
      title: 'Oddiy narsalar haqida',
      emoji: '🌊',
      quote: { text: 'Men oddiy baliq, oddiy dengiz, oddiy baliqchi va oddiy bola haqida yozdim.', by: 'Ernest Heminguey' },
      text: 'Asar asosida Heminguey jurnalistligida eshitgan voqea — dengizda yolg‘iz baliq ovlagan Gregorio Fuentes hikoyasi yotadi.',
    },
    {
      title: 'Qissa boshlanishi',
      emoji: '⛵',
      text: 'Chol Golfstrimda yolg‘iz ov qiladi: 84 kundan beri birorta baliq tutmagan. Bola ota-onasi buyrug‘i bilan boshqa qayiqqa o‘tgan, lekin cholga yordamga kelaveradi.',
      compare: {
        plain: true,
        labels: ['Cholda hamma narsa eski', 'Faqat ko‘zlari...'],
        rows: [{ bad: 'Yamoq yelkan, oriq gavda, qo‘llarida eski chandiqlar', good: 'Dengiz rangidagi quvnoq, mardona ko‘zlar' }],
      },
      memo: { e: '☯️', d: 'Portretdagi zidlantirish: tashqi ojizlik ortida yengilmas ruh.' },
    },
  ],

  /* ───────────── 13-dars. «Chol va dengiz»: matn ───────────── */
  'ad7-chol-matn': [
    {
      title: '«La mar» va «el mar»',
      emoji: '🌊',
      compare: {
        plain: true,
        labels: ['Santyago: «la mar»', 'Yosh baliqchilar: «el mar»'],
        rows: [{ bad: 'Dengiz — ayol kabi: saxiy, go‘zal, ba’zan shafqatsiz', good: 'Dengiz — raqib, hatto dushman' }],
      },
      memo: { d: 'Tabiatga ikki xil munosabat: mehr va hurmat yoki raqobat va manfaat.' },
    },
    {
      title: 'Katta baliq bilan kurash',
      emoji: '🐟',
      steps: [
        { e: '🪝', t: '85-kun', d: 'Chuqurlikda katta baliq xo‘rakni oladi.' },
        { e: '⛵', t: 'Sudrash', d: 'Baliq qayiqni ochiq dengizga tortadi; chol chilvirni yelkasida ushlaydi.' },
        { e: '🤝', t: 'Hurmat', d: 'Chol baliqni birodar deb biladi, lekin kurashni davom ettiradi.' },
        { e: '🔱', t: 'G‘alaba', d: 'Qo‘llari tilingan chol baliqni yengib, qayiqqa bog‘laydi.' },
      ],
    },
    {
      title: 'Akulalar',
      emoji: '🦈',
      text: 'Qon hidiga akulalar keladi. Chol tun bo‘yi kurashadi, lekin sohilga faqat ulkan suyak bilan yetib keladi.',
      compare: {
        plain: true,
        labels: ['Tashqaridan', 'Ichdan'],
        rows: [{ bad: 'Yutqazdi — go‘sht yo‘q', good: 'Yutdi — baliqni yengdi, ruhi sinmadi' }],
      },
    },
    {
      title: 'Qaytish',
      emoji: '🦁',
      text: 'Chol machtani yelkalab, kulbasiga yetib uxlab qoladi. Bola uning qo‘llarini ko‘rib yig‘laydi. Baliqchilar suyakni o‘lchaydi: 18 fut. Bola endi yana birga ov qilishlarini aytadi. Chol tushida arslonlarni ko‘radi.',
      quote: { text: 'Ammo uning o‘zi seni yengolmabdi-ku, axir', by: 'Manolin (I. G‘afurov tarjimasi)' },
    },
  ],

  /* ───────────── 14-dars. «Chol va dengiz»: ramz ───────────── */
  'ad7-chol-ramz': [
    {
      title: 'Ramz',
      emoji: '🔮',
      rule: 'Bir obraz (tushuncha) orqali boshqa bir tushunchaning ifodalanishi ramz deyiladi. Ramzning o‘ziga xos xususiyati — matndagi so‘zni ham o‘z ma’nosida, ham ko‘chma ma’noda tushunish mumkin.',
      ruleLabel: 'Ta’rif',
      poem: { author: 'Cho‘lpon', lines: ['Binafsha senmisan, binafsha — senmi,', 'Ko‘chada aqchaga sotilgan?', 'Binafsha menmanmi, binafsha menmi,', 'Sevgingga, qayg‘ungga tutilgan?'] },
      memo: { d: '«Binafsha» — ham gul, ham shoir davrida erki toptalgan o‘zbek qizlari ramzi.' },
    },
    {
      title: 'Qissadagi ramzlar',
      emoji: '🗝️',
      morph: {
        items: [
          { parts: [{ t: 'dengiz', c: 'blue' }], eq: 'hayot: saxiy va shafqatsiz' },
          { parts: [{ t: 'katta baliq', c: 'firuza' }], eq: 'orzu, buyuk maqsad' },
          { parts: [{ t: 'akulalar', c: 'rose' }], eq: 'hayot zarbalari' },
          { parts: [{ t: 'suyak', c: 'slate' }], eq: 'ma’naviy g‘alaba isboti' },
          { parts: [{ t: 'arslonlar', c: 'amber' }], eq: 'yoshlik kuchi, yengilmas ruh' },
          { parts: [{ t: 'bola', c: 'violet' }], eq: 'kelajak, umid' },
        ],
      },
      memo: { d: 'Bu talqinlar yagona to‘g‘ri javob emas — o‘z talqiningizni matn bilan asoslang.' },
    },
    {
      title: 'Muallif uslubi',
      emoji: '✒️',
      rule: 'Har bir ijodkorning yozish uslubi bo‘ladi. Har bir detalning aniq ifodasi, voqealar bayonidagi sovuqqonlik, keraksiz tafsilotlarni asarga kiritmaslik Heminguey uslubiga xos eng muhim xususiyat edi.',
      cards: [
        { e: '🎯', t: 'Aniq detal', d: 'Chilvir, xo‘rak, qo‘llar — har narsa aniq.' },
        { e: '🧊', t: 'Sovuqqonlik', d: 'Voqea xotirjam bayon qilinadi.' },
        { e: '✂️', t: 'Ortiqchasiz', d: 'Asosiy ma’no «yozilmagan qism»da.' },
      ],
    },
    {
      title: 'Muhokama',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Savol', 'Fikr'],
        rows: [
          { bad: 'Nega qahramon ko‘pincha «chol» deb ataladi?', good: 'U har qanday insonning umumlashgan timsoliga aylanadi' },
          { bad: 'Folkner: «mag‘lubiyatlardan paydo bo‘lgan adib»', good: 'Qahramon mag‘lubiyatda ham sinmaydi' },
        ],
      },
      memo: { e: '📚', t: 'Mustaqil o‘qish', d: 'Heminguey, «Yomg‘irda qolgan mushuk».' },
    },
  ],

  /* ───────────── 15-dars. Adabiyot va tabiatshunoslik ───────────── */
  'ad7-tabiatshunoslik': [
    {
      title: 'Hayvon — inson ko‘zgusi',
      emoji: '🦊',
      morph: {
        items: [
          { parts: [{ t: 'tulki', c: 'orange' }], eq: 'ayyorlik' },
          { parts: [{ t: 'chumoli', c: 'amber' }], eq: 'mehnatsevarlik' },
          { parts: [{ t: 'bo‘ri', c: 'slate' }], eq: 'kuch va erk' },
          { parts: [{ t: 'asalari', c: 'amber' }], eq: 'tartib' },
        ],
      },
    },
    {
      title: '«Ninachi va chumoli»',
      emoji: '🐜',
      text: 'Ivan Krilov masalida (Mirtemir tarjimasi) ninachi butun yoz kuylab, qishni o‘ylamaydi. Qishda chumolidan yordam so‘raydi. Chumoli yozda nima qilganini so‘raydi va «qo‘shiq aytdim» degan javobni eshitib, kinoya bilan «endi o‘yinga tush» deydi.',
      compare: {
        plain: true,
        labels: ['Ninachi', 'Chumoli'],
        rows: [{ bad: 'Beg‘amlik, kelajakni o‘ylamaslik', good: 'Mehnatsevarlik, tejamkorlik' }],
      },
      memo: { e: '🤔', d: 'Chumolining javobi adolatlimi? Mehnatsizlikni tanqid qiladi, lekin muhtojga shafqat yo‘q — munozara qiling.' },
    },
    {
      title: 'Fan nima deydi?',
      emoji: '🔬',
      text: 'Ensiklopediyaga ko‘ra, eng mechkay jonivor — ninachi-so‘zanak.',
      facts: [
        { n: '~20', l: 'chivin — bir soatda' },
        { n: '~100', l: 'chaqirim — bir soatda uchadi' },
        { n: '1600', l: 'marta qanot qoqadi' },
      ],
      memo: { d: 'Masalda «sho‘x kuylab yuradi» deyilgan ninachi aslida tinimsiz ov qilmoqda!' },
    },
    {
      title: 'San’atda ninachi',
      emoji: '🖼️',
      text: 'O‘rta asrlar xitoy rassomi Syan Syuan yurtiga bostirib kirgan mo‘g‘ul istilochilarini o‘tloqni egallagan ninachilar tarzida tasvirlagan.',
      memo: { e: '💡', d: 'Mechkay, hamma joyni egallaydigan jonivor — bosqinchilar ochko‘zligi ramzi.' },
    },
  ],

  /* ───────────── 16-dars. Takrorlash ───────────── */
  'ad7-takrorlash-1': [
    {
      title: 'Chorak xaritasi',
      emoji: '🗺️',
      table: {
        head: ['Asar', 'Muallif', 'Tushuncha'],
        rows: [
          ['«Hovlidagi daraxt»', 'Shodiqul Hamro', 'tagma’no'],
          ['«Oqbo‘yin»', 'Normurod Norqobilov', 'syujet, retrospektiva'],
          ['«Sog‘inib», «Oliy butunlik»', 'Zulfiya, Asqad Muxtor', 'zidlantirish'],
          ['«Lobo»', 'E. Seton-Tompson', 'peyzaj'],
          ['«Chol va dengiz»', 'E. Heminguey', 'ramz, muallif uslubi'],
        ],
      },
    },
    {
      title: 'Tushunchalar',
      emoji: '📚',
      tree: {
        root: 'Badiiy tahlil asoslari',
        branches: [
          { e: '🧵', t: 'Syujet', d: 'Asarda bayon qilingan voqealar.' },
          { e: '⏪', t: 'Retrospektiva', d: 'Oldinroq bo‘lib o‘tgan voqeaga qaytish.' },
          { e: '☯️', t: 'Zidlantirish', d: 'Zid obraz va tushunchalarni qarama-qarshi qo‘yish.' },
          { e: '🏞️', t: 'Peyzaj', d: 'Tabiat tasviri.' },
          { e: '🔮', t: 'Ramz', d: 'Obraz orqali boshqa tushunchani ifodalash.' },
        ],
      },
    },
    {
      title: 'Darslikdagi mashq',
      emoji: '📝',
      text: 'Birinchi matn — Bahodir Murod Ali hikoyasidan: Oqto‘sh ismli it ayvondagi poyabzallarni kuzatadi; kuchukligida katta etik ichida bekinib yurgani eslanadi. Ikkinchisi — Asqad Muxtor she’ri: kuzning ma’yus kunida bobo yosh ko‘chat ko‘tarib boradi.',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Itning kuchuklik davri qaysi usulda tasvirlangan?', good: 'Retrospektiva' },
          { bad: 'She’rning birinchi bandidagi kayfiyat?', good: 'Tushkunlik: namgarchilik, xazon' },
          { bad: 'Yosh ko‘chat nimaning ramzi?', good: 'Umid, kelajak' },
        ],
      },
    },
  ],

  /* ───────────── 17-dars. 1-CHSB ───────────── */
  'ad7-chsb-1': [
    {
      title: '1-CHSB: chorak yakuni',
      emoji: '📋',
      facts: [
        { n: '40', l: 'ball' },
        { n: '5', l: 'asosiy asar' },
        { n: '5', l: 'adabiy tushuncha' },
      ],
    },
    {
      title: 'Tez takrorlash',
      emoji: '⚡',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Oqbo‘yin qanday yo‘l bosadi?', good: 'Sodda kuchukchadan qishloq «hukmdori»ga' },
          { bad: 'Lobo nega qo‘lga tushdi?', good: 'Blankaga sadoqati sabab' },
          { bad: 'Santyagoning g‘alabasi nimada?', good: 'Baliqni yengdi, ruhi sinmadi' },
          { bad: 'Peyzaj va ramz farqi?', good: 'Peyzaj — tabiat tasviri; ramz — ko‘chma ma’noli obraz' },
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
          ['2', 'Matn bilan ishlash', '10'],
          ['3', 'Qisqa yozma javob', '10'],
        ],
      },
      cards: [
        { e: '📖', t: 'Savolni oxirigacha o‘qing', d: '«Nega?» savoliga dalil bilan javob.' },
        { e: '⏱️', t: 'Vaqt', d: 'Test 15, matn 10, yozma 15 daqiqa.' },
        { e: '🔍', t: 'Tekshiring', d: 'Oxirgi 3 daqiqa.' },
      ],
    },
  ],

  /* ───────────── 18-dars. CHSB tahlili ───────────── */
  'ad7-chsb-1-tahlil': [
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Peyzaj — ko‘chma ma’noli obraz', good: 'Peyzaj — tabiat tasviri; ramz — ko‘chma ma’noli obraz' },
          { bad: '«Nega?» savoliga voqeani qayta aytish', good: 'Sababni yozish' },
          { bad: 'Manolin — chol, Blanka — Loboning raqibi', good: 'Santyago — chol, Manolin — bola; Blanka — Loboning jufti' },
          { bad: 'Dalilsiz javob', good: 'Fikrni matndan lavha bilan isbotlash' },
        ],
      },
    },
    {
      title: 'Xato ustida ishlash',
      emoji: '🌱',
      steps: [
        { e: '1', t: 'Toping', d: 'Xato qilingan savolni belgilang.' },
        { e: '2', t: 'Sababini aniqlang', d: 'Bilmadimmi, shoshildimmi?' },
        { e: '3', t: 'Tuzating', d: 'To‘g‘ri javobni dalil bilan yozing.' },
        { e: '4', t: 'Mustahkamlang', d: 'Shu turdagi savolni o‘zingiz tuzing.' },
      ],
    },
    {
      title: 'II chorak oldidan',
      emoji: '🔜',
      compare: {
        plain: true,
        labels: ['I chorak', 'II chorak'],
        rows: [
          { bad: 'Hayvon va tabiat obrazlari', good: 'Vatan mavzusi' },
          { bad: 'Syujet, peyzaj, ramz', good: 'Doston, barmoq tizimi' },
        ],
      },
    },
  ],
};
