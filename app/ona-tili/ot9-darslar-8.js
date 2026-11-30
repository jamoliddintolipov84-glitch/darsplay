/* 9-sinf Ona tili — VIII bo‘lim «Sport va sog‘lik» (darslik, 2025: 155–176-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D8 = {
  /* ───────────── Tog‘ay Murod. «Yulduzlar mangu yonadi» ───────────── */
  'ot9-57': [
    {
      title: 'Tog‘ay Murod. «Yulduzlar mangu yonadi»dan',
      emoji: '🤼',
      text: 'To‘yda kurash boshlanadi. Bo‘ri polvon davraga «halol olishamiz, tarafkashlik va g‘irromlikka yo‘l qo‘ymayman» deb e’lon qiladi va avval kichkina bolalar — rais o‘g‘li Shukur va Ermatni olishtiradi.',
      steps: [
        { e: '1', t: '«It yiqilish»', d: 'Ikkovi baravar yiqiladi — boshqatdan olishadi.' },
        { e: '2', t: 'Davra raisi', d: 'Shukur «yiqitdim» deb o‘tiradi. Bo‘ri polvon: «Otangiz idoraga rais, davraga men raisman!»' },
        { e: '3', t: 'Ermat g‘olib', d: 'Ikkinchi bellashuvda Ermat Shukurni yiqitadi.' },
        { e: '4', t: 'Or-nomus', d: 'Shukurning ori uchun akasi Xolyor chiqadi; kurash o‘smirlarga, keyin kattalarga yetadi.' },
        { e: '5', t: 'Bir tan', d: 'Mehmon polvonlar kelganda qishloqning barcha polvonlari bir taraf bo‘ladi.' },
      ],
    },
    {
      title: 'G‘oya va qahramonlar',
      emoji: '💡',
      rule: 'Or-nomus uchun kurash bolalikdan boshlanadi. Mehmon polvonlar oldida qishloq ahli bir tan bo‘ladi. Davrada mansabga emas, adolatga qaraladi.',
      ruleLabel: 'Asosiy fikr',
      cards: [
        { e: '⚖️', t: 'Bo‘ri polvon', d: 'Adolatli, halol, bir so‘zli, hazilkash.' },
        { e: '😤', t: 'Shukur', d: 'Rais o‘g‘li, otasiga suyanadi, arazchi.' },
        { e: '💪', t: 'Ermat', d: 'Oriyatli, dadil, haqini talab qiladi.' },
        { e: '🛡️', t: 'Xolyor', d: 'Ukasining ori uchun davraga chiqadi.' },
      ],
    },
    {
      title: 'Sheva va adabiy til',
      emoji: '🗺️',
      compare: {
        plain: true,
        labels: ['Shevada (asarda)', 'Adabiy tilda'],
        rows: [
          { bad: 'chappa tarafdan', good: 'teskari tomondan' },
          { bad: 'ikkoviyam', good: 'ikkovi ham' },
          { bad: 'shuytib-shuytib', good: 'shunday qilib' },
          { bad: 'o‘ngirlarini', good: 'etaklarini' },
          { bad: 'qabatiga', good: 'yoniga' },
          { bad: 'yanagi to‘yda', good: 'keyingi to‘yda' },
          { bad: 'hamsoyamiz', good: 'qo‘shnimiz' },
        ],
      },
      memo: { d: 'Yozuvchi sheva so‘zlari orqali voqea joyining ruhini, qahramonlar nutqining tabiiyligini beradi.' },
    },
    {
      title: 'Kurash so‘zlari',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['bakovul', 'to‘yda sovrin taqsimlovchi'],
          ['zot', 'sovrin (to‘n, pul)'],
          ['chil', 'oyoq bilan chalish usuli'],
          ['it yiqilish', 'ikki polvon baravar yiqilishi'],
          ['yotibotar', 'orqaga yotib, raqibni oshirib otish usuli'],
          ['emikdosh', 'bir onani emgan, aka-uka'],
          ['do‘rjiroq', 'yirikroq, qo‘lga ilinadigan'],
        ],
      },
    },
  ],

  /* ───────────── Nutqning yosh va jinsga xosligi ───────────── */
  'ot9-58': [
    {
      title: 'Nutqning yosh va jinsga xosligi',
      emoji: '👥',
      rule: 'Til birliklari yosh va genderga xoslanishi jihatidan ham farqlanadi.',
      sents: {
        title: 'Kim aytdi?',
        items: [
          { s: '{Voy, bolaginam-a!|keksa ayol} Pul yuborib nima qilarkan!' },
          { s: '{E, bo‘ldi-ye|erkak}, charchab qoldinglar!' },
          { s: 'Bobokalonlaringizga munosib bo‘ling, {bo‘tam|keksa kishi}!' },
          { s: '{Voy, tasadduq-ey!|ayol}' },
        ],
      },
    },
    {
      title: 'Gender xususiyatiga ko‘ra',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ayollar nutqi', 'Erkaklar nutqi'],
        rows: [
          { bad: 'Muloyimlik, hissiyot, samimiylik', good: 'Sodda, aniq, lo‘nda ifoda' },
          { bad: 'Mehrli murojaat, tasalli, dalda', good: 'Hukm va buyruq ohangi, mantiq' },
          { bad: 'voy, voy o‘lay, tavba, aylanay, o‘rgilay, asalim, sadag‘ang ketay', good: 'hoy, xo‘sh, ey, barakalla, ha mayli, bas qil, qara-ya' },
        ],
      },
    },
    {
      title: 'Yoshga ko‘ra to‘rt guruh',
      emoji: '🪜',
      tree: {
        root: 'Yosh va nutq',
        branches: [
          { e: '👶', t: 'Bolalar', d: 'Sodda, takroriy, tasavvurga asoslangan.', ex: ['ashsha', 'nanna', 'ninni', 'jish', 'hap-hap'] },
          { e: '🧑', t: 'O‘spirinlar', d: 'Zamonaviy, hissiyotli, norasmiy.', ex: ['dugon', 'repetitor', 'karyera', 'moda', 'ketvorgan'] },
          { e: '🧔', t: 'O‘rta yoshlilar', d: 'Hayotiy tajriba, mas’uliyat.', ex: ['bola-chaqa', 'bozor-o‘char', 'gap-gashtak', 'ulfat'] },
          { e: '👴', t: 'Keksalar', d: 'Pand-nasihat, hikmat.', ex: ['baraka top', 'bo‘tam', 'obbo', 'bizning zamonimizda', 'nevara'] },
        ],
      },
    },
    {
      title: 'Badiiy asarda',
      emoji: '📖',
      text: 'Yozuvchi qahramonning yoshi va jinsini uning nutqi orqali ko‘rsatadi.',
      sents: {
        items: [
          { s: 'Bolalar {«Shukuy»|bola nutqi: chuchuk} deb chaqirishadi.' },
          { s: 'Bo‘ri polvon: {«Aylanayin polvonimdan»|kattalar: erkalash}.' },
        ],
      },
    },
  ],

  /* ───────────── Kurash va tonggi sport ───────────── */
  'ot9-59': [
    {
      title: 'Milliy kurash',
      emoji: '🥋',
      morph: {
        title: '«Kurash» so‘zining sinonimlari',
        items: [{ parts: [{ t: 'kurash', c: 'blue' }, { t: 'olishuv' }, { t: 'bellashuv' }, { t: 'jang', l: 'ko‘chma ma’noda' }] }],
      },
      memo: { d: 'Milliy kurash insonda vatanparvarlik, oriyatlilik, do‘stlik, qo‘rqmaslik sifatlarini shakllantiradi.' },
    },
    {
      title: 'Kurash bo‘yicha jahon chempionlari',
      emoji: '🏆',
      text: 'Darslik jadvaliga ko‘ra (1999–2019):',
      facts: [
        { n: '3', l: 'O‘zbekiston (1999, 2005, 2011)' },
        { n: '3', l: 'Turkiya (2000, 2013, 2017)' },
        { n: '6', l: 'boshqa davlat: Vengriya, Armaniston, Mo‘g‘uliston, Ukraina, Eron, Koreya' },
      ],
      memo: { e: '✍️', d: 'Jadval asosida matn: kim necha marta g‘olib bo‘lgan, kurash qaysi qit’alarda ommalashgan, xulosa.' },
    },
    {
      title: 'Erta tongda sportning foydasi',
      emoji: '🌅',
      audio: A9['ot9-59'].audio,
      cards: [
        { e: '⚡', t: 'Tetiklik', d: 'Kun bo‘yi yaxshi kayfiyat.' },
        { e: '😌', t: 'Stress kamayadi' },
        { e: '😴', t: 'Uyqu yaxshilanadi', d: 'Kechki og‘ir mashq esa uyquga xalal beradi.' },
        { e: '🎯', t: 'Diqqat', d: 'Konsentratsiya oshadi.' },
        { e: '📅', t: 'Intizom', d: 'Kun tartibi tartibga tushadi.' },
      ],
      compare: {
        plain: true,
        labels: ['Fakt', 'Fikr'],
        rows: [{ bad: 'Mutaxassislar tongda mashq qilishni tavsiya etadi.', good: 'Mashg‘ulot juda zavqli.' }],
      },
    },
    {
      title: 'Imlo',
      emoji: '✏️',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'muhum', good: 'muhim' },
          { bad: 'adrinalen', good: 'adrenalin' },
          { bad: 'enirgeya', good: 'energiya' },
          { bad: 'universetet', good: 'universitet' },
          { bad: 'stres', good: 'stress' },
          { bad: 'statestik', good: 'statistik' },
          { bad: 'konsintratsiya', good: 'konsentratsiya' },
        ],
      },
    },
    {
      title: 'Og‘zaki nutqni baholash',
      emoji: '🎤',
      steps: [
        { e: '📦', t: 'Mazmuniy tugallik', d: 'Mavzu to‘liq ochilgan.' },
        { e: '📊', t: 'Asoslanganlik', d: 'Fakt va hayotiy misollar.' },
        { e: '🔤', t: 'To‘g‘rilik', d: 'Orfoepik me’yor saqlangan.' },
        { e: '🌊', t: 'Ravonlik', d: 'Parazit so‘z va uzilishlar kam.' },
        { e: '✨', t: 'Ifodaviylik', d: 'Tana tili, badiiy tasvir vositalari.' },
      ],
      memo: { e: '⚠️', d: 'Mavzudan chetga chiqilsa — 0 ball.' },
    },
  ],

  /* ───────────── Ko‘makchilarning ma’nodoshligi ───────────── */
  'ot9-60': [
    {
      title: 'Ko‘makchilarning ma’nodoshligi',
      emoji: '🤝',
      rule: 'Ko‘makchilar nutqda grammatik birliklar (kelishik qo‘shimchalari) bilan ma’nodoshlik hosil qiladi, lekin ular orasida nozik ma’no farqi bo‘ladi.',
      morph: {
        items: [
          { parts: [{ t: 'telefon' }, { t: 'orqali', l: 'ko‘makchi', c: 'blue' }], eq: 'vosita' },
          { parts: [{ t: 'telefon' }, { t: 'da', l: 'kelishik', c: 'firuza' }], eq: 'vosita' },
          { parts: [{ t: 'akasi' }, { t: 'kabi', l: 'ko‘makchi', c: 'blue' }], eq: 'o‘xshashlik' },
          { parts: [{ t: 'akasi' }, { t: 'day', l: 'qo‘shimcha', c: 'firuza' }], eq: 'o‘xshashlik' },
        ],
      },
    },
    {
      title: 'Ma’nodosh qatorlar',
      emoji: '📋',
      table: {
        head: ['Ma’no', 'Ma’nodoshlar', 'Misol'],
        rows: [
          ['vosita', 'bilan, orqali, -da', 'telefon orqali / telefonda'],
          ['mavzu', 'haqida, to‘g‘risida, -ni, -dan', 'ko‘rganlari haqida / ko‘rganlaridan'],
          ['yo‘nalish', 'tomon, qarab, -ga, bo‘ylab', 'daryo tomon / daryoga'],
          ['sabab', 'uchun, sababli, deb', 'u uchun / uni deb'],
          ['maqsad', 'uchun, maqsadida, -gani', 'o‘qish uchun / o‘qigani'],
          ['qarashlilik', 'qarashli, tegishli, -ning', 'boyga qarashli / boyning'],
          ['o‘xshashlik', 'kabi, singari, -dek', 'akasi kabi / akasiday'],
          ['chegara', 'qadar, -gacha', 'uyga qadar / uygacha'],
        ],
      },
    },
    {
      title: 'Nozik farqni sezamiz',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['1-gap', '2-gap — farqi'],
        rows: [
          { bad: 'Eshitganlari to‘g‘risida gapirdi.', good: 'Eshitganlaridan gapirdi. — faqat bir qismini' },
          { bad: 'Sizni deb keldim.', good: 'Siz uchun keldim. — sabab / atalganlik' },
          { bad: 'Mashina bilan borasan.', good: 'Mashinada borasan. — so‘zlashuvga yaqin' },
          { bad: 'Maktab tomon ketdi.', good: 'Maktabga ketdi. — aniq manzil' },
        ],
      },
    },
    {
      title: 'Matnda ko‘makchilar',
      emoji: '🏃',
      sents: {
        items: [
          { s: 'Sport sog‘liq {uchun|maqsad} foydali.' },
          { s: 'Yuqorida aytilgani{dek|o‘xshashlik}, mashg‘ulot qon aylanishini yaxshilaydi.' },
          { s: 'Och qoringa mashq har kim {uchun|atalganlik} ham to‘g‘ri kelavermaydi.' },
          { s: 'Bu mashq ovqatdan keyingisiga {qaraganda|qiyos} samaraliroq.' },
        ],
      },
    },
  ],

  /* ───────────── Nodirbek Abdusattorov ───────────── */
  'ot9-61': [
    {
      title: 'Nodirbek Abdusattorov: onasi bilan suhbat',
      emoji: '♟️',
      text: 'Shaxmat olimpiadasi chempioni, grossmeyster Nodirbek Abdusattorovning onasi Marziya Ochilova o‘g‘lining yo‘li haqida gapiradi.',
      steps: [
        { e: '🏠', t: 'Oila', d: 'Otasi, akasi Humoyun, opasi Bahora ham shaxmat o‘ynagan.' },
        { e: '👀', t: 'Kuzatib o‘rgandi', d: 'Bog‘chada to‘garakdagilarni kuzatib o‘rgangan; ilk murabbiyi — Ravshan Shukurov.' },
        { e: '🥇', t: 'Besh yoshda', d: 'O‘zbekiston chempioni bo‘lgan.' },
        { e: '❤️', t: 'Vatanparvarlik', d: '«Hech qachon chet davlat foydasiga o‘ynamayman.»' },
      ],
    },
    {
      title: 'Muvaffaqiyat formulasi',
      emoji: '🧪',
      morph: {
        items: [{ parts: [{ t: 'oila qo‘llovi', c: 'rose' }, { t: 'ustoz saboqlari', c: 'blue' }, { t: 'tinimsiz mehnat', c: 'amber' }], eq: 'muvaffaqiyat' }],
      },
      rule: 'Mag‘lubiyat ham saboq: «Bugun yutqazsang, ertaga yutasan».',
      ruleLabel: 'G‘oya',
      memo: { e: '👩', d: 'Onaning maslahati: dastlabki bir-ikki yil natija bo‘lmasa ham to‘xtatmang.' },
    },
    {
      title: 'Shaxmat nimani beradi?',
      emoji: '🧠',
      cards: [
        { e: '💾', t: 'Xotira' },
        { e: '🧩', t: 'Mantiqiy qaror' },
        { e: '⏳', t: 'Sabr-toqat' },
        { e: '💭', t: 'Mustaqil fikrlash' },
      ],
      compare: {
        plain: true,
        labels: ['Jahon shaxmat olimpiadasi 1992', '2022'],
        rows: [
          { bad: '1. Rossiya', good: '1. O‘zbekiston' },
          { bad: '2. O‘zbekiston', good: '2. Armaniston' },
          { bad: '3. Armaniston', good: '3. Hindiston' },
        ],
      },
    },
  ],

  /* ───────────── Ko‘chirma gap → o‘zlashtirma gap ───────────── */
  'ot9-62': [
    {
      title: 'Ko‘chirma gapni o‘zlashtirma gapga aylantirish',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Ko‘chirma gap', 'O‘zlashtirma gap'],
        rows: [{ bad: 'Erkin A’zam aytadi: «Inson mehnati beiz ketmaydi».', good: 'Erkin A’zam inson mehnati beiz ketmasligini aytadi.' }],
      },
      rule: 'Ko‘chirma gapni o‘zlashtirma gapga aylantirganda muallif gapi bo‘laklari o‘zgarmaydi, ko‘chirma gap bo‘laklari esa shakl va vazifasini o‘zgartiradi. Muallif gapi kesimi mazmunga mos fe’l bilan almashadi: aytmoq, so‘ramoq, buyurmoq, tilamoq, iltimos qilmoq.',
    },
    {
      title: 'Bo‘laklar qanday o‘zgaradi?',
      emoji: '🧬',
      table: {
        head: ['Ko‘chirma gapda', 'O‘zlashtirma gapda'],
        rows: [
          ['kesim', 'vositasiz to‘ldiruvchi (-ini, -ishini)'],
          ['ega', 'qaratqich aniqlovchi (ba’zan tushadi)'],
          ['undalma', 'vositali to‘ldiruvchi'],
          ['undov va kirish so‘zlar', 'tushib qoladi'],
          ['so‘roq, buyruq gap', 'darak gapga aylanadi'],
        ],
      },
      morph: {
        items: [
          { parts: [{ t: 'ketma', l: 'kesim' }, { t: 'slig', c: 'firuza' }, { t: 'ini', c: 'rose' }], eq: 'vositasiz to‘ldiruvchi' },
        ],
      },
    },
    {
      title: 'Misollar',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Ko‘chirma', 'O‘zlashtirma'],
        rows: [
          { bad: 'Beruniy aytadi: «Yaxshi xulq yaxshilikning alomatidir».', good: 'Beruniy yaxshi xulq yaxshilikning alomati ekanini ta’kidlaydi.' },
          { bad: '«Homid, sen qachon kelasan?» — dedi Abror.', good: 'Abror Homiddan qachon kelishini so‘radi.' },
          { bad: 'Hamma: «Yashavor, polvon!» — dedi.', good: 'Hamma polvonni olqishladi.' },
          { bad: '«Umring uzoq bo‘lsin», — dedi buvim.', good: 'Buvim umrim uzoq bo‘lishini tiladi.' },
        ],
      },
    },
    {
      title: 'Undalma va so‘roq qayerga ketdi?',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Abror {Homiddan|undalma → vositali to‘ldiruvchi} {qachon kelishini|so‘roq gap → to‘ldiruvchi} {so‘radi|«dedi» → «so‘radi»}.' },
        ],
      },
      memo: { e: '↩️', d: 'Teskarisi: «Bobom shirinso‘zlik har qanday baloni qaytarishini aytdi.» → Bobom: «Shirinso‘zlik har qanday baloni qaytaradi», — dedi.' },
    },
  ],

  /* ───────────── Ijtimoiy tarmoqda izoh yozish ───────────── */
  'ot9-63': [
    {
      title: 'Ijtimoiy tarmoqda izoh yozish odobi',
      emoji: '💬',
      rule: 'Izoh — post, video yoki audiokontentga shaxsiy munosabat bildirish. Unda axloqiy me’yorlarga amal qilish shart.',
      ruleLabel: 'Ta’rif',
      chat: [
        { who: 'Oyshaxon', e: '👩', side: 'r', text: '3 yoshli o‘g‘limni shaxmat to‘garagiga qabul qilishadimi?' },
        { who: 'Manzura', e: '🙂', text: '4 yoshli jiyanim qiynalyapti, keyinroq bering.' },
        { who: 'Baxtiyor', e: '🤔', text: 'Futbol maktabiga 4 yoshdan bersa bo‘ladimi?' },
        { who: 'Obidjon A.', e: '📢', text: 'Kanalimga kiring!' },
        { who: 'Rustamjonov K.', e: '♟️', text: 'Shaxmat ustasi sifatida: 3 yoshdan o‘yin shaklida, oz-ozdan o‘rgatsa bo‘ladi.' },
      ],
    },
    {
      title: 'Qaysi izoh mos?',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['✅ Savolga mos', '❌ Mos emas'],
        rows: [
          { bad: 'Manzura — salbiy tajriba', good: 'Baxtiyor — boshqa savol' },
          { bad: 'Aliyeva M. — ijobiy tajriba', good: 'Obidjon A. — reklama' },
          { bad: 'Rustamjonov K. — mutaxassis fikri, eng ishonchli', good: 'Nodirbek V. — reklama' },
        ],
      },
    },
    {
      title: 'Izoh yozish qoidalari',
      emoji: '📏',
      steps: [
        { e: '🎯', t: 'Mavzuga mos', d: 'Post mazmuniga javob yozing.' },
        { e: '🤝', t: 'Hurmat', d: 'Kamsitish va haqoratdan tiyiling.' },
        { e: '✏️', t: 'Savodli', d: 'Xatosiz yozing.' },
        { e: '📊', t: 'Dalil', d: 'Fikrni tajriba yoki faktga tayaning.' },
        { e: '🚫', t: 'Spam yo‘q', d: 'O‘rinsiz reklama yubormang.' },
      ],
      memo: { e: '⚖️', d: 'Zo‘ravonlik, yolg‘on va axloqsizlikka chaqiruvchi kontentni tarqatish, izohda haqorat qilish qonuniy javobgarlikka olib keladi.' },
    },
  ],
};
