/* 6-sinf Ona tili — 111–120-darslar (darslik: «Ona tili 6», RTM, 2022, 186–205-betlar).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q.
   Konstitutsiya moddalari darslikdagi (1992-yilgi tahrir) raqamlar bilan; 2023-yilgi yangi tahrir haqida eslatma bor. */

const KONST_MEMO = { e: '📖', t: 'Diqqat', d: 'Darslikdagi modda raqamlari Konstitutsiyaning 1992-yilgi tahririga tegishli. 2023-yil 30-aprel referendumida yangi tahrir qabul qilindi (1-maydan kuchga kirdi): moddalar 128 tadan 155 taga oshdi, raqamlar o‘zgargan. Aniq raqamni amaldagi Konstitutsiyadan tekshiring.' };

export const OT6_D12 = {
  /* ───────────── 111-dars. «Oqsaroyning favvoralari»-1. Me’morchilik so‘zlari. Nutq uslublari ───────────── */
  'ot6-111': [
    {
      title: '«Oqsaroyning favvoralari» (1-qism)',
      emoji: '🏰',
      text: 'Farhod Eshmo‘minov hikoyasi (186–187-betlar, bayon). Elchi Klavixo Oqsaroyning mahobati, bejirim naqshlari va yilt-yilt marmaridan hayratga tushadi. Minora zinalarida mash’ala yo‘q, ammo tuynuklardan nur yog‘ilib turadi. Tepaga ko‘tarilgach, u Temurning qudrati uning binolarida ko‘rinib turibdi, degan xulosaga keladi.',
      reveal: [
        { q: 'Klavixo kim?', a: 'Kastiliya qiroli Enrike III ning Amir Temur saroyidagi elchisi (1403).' },
        { q: 'Minoraning boshqa minoralardan farqi?', a: 'Mash’alasiz ham yorug‘ — tuynuklardan ko‘p nur tushadi.' },
        { q: 'Mag‘rib va Mashriq qayer?', a: 'Mag‘rib — G‘arb, Mashriq — Sharq.' },
      ],
    },
    {
      title: 'Me’morchilikka oid so‘zlar',
      emoji: '🧱',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['koshona', 'hashamatli bino, saroy'],
          ['ko‘shk', 'baland, ko‘rkam imorat'],
          ['peshtoq', 'binoning old, baland bezakli qismi'],
          ['gumbaz', 'yarim shar shaklidagi tom'],
          ['tarh', 'bino loyihasi, chizmasi'],
          ['tuynuk', 'devor yoki tomdagi teshik'],
          ['marmar', 'silliq, naqshli qurilish toshi'],
          ['ravoq', 'arka shaklidagi ochiq joy'],
        ],
      },
    },
    {
      title: 'Nutq uslublari',
      emoji: '🗣️',
      rule: 'Nutq maqsad va vaziyatga qarab turli uslublarda yaratiladi: so‘zlashuv, rasmiy, ilmiy, publitsistik va badiiy uslub.',
      cards: [
        { e: '💬', t: 'So‘zlashuv', d: 'kundalik suhbat, erkin' },
        { e: '📄', t: 'Rasmiy', d: 'ariza, qonun, buyruq' },
        { e: '🔬', t: 'Ilmiy', d: 'darslik, maqola, atamalar' },
        { e: '📰', t: 'Publitsistik', d: 'gazeta, nutq, chiqish' },
        { e: '🎨', t: 'Badiiy', d: 'hikoya, she’r, tasvir' },
      ],
    },
    {
      title: 'Ajratilgan birliklar vazifasi',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Klavixo saroyning har burchiga {yosh boladek|o‘xshatish} intiq boqardi.' },
          { s: 'Bino sirini anglash ishtiyoqi ko‘nglida {vulqondek|o‘xshatish} toshib borardi.' },
          { s: 'Tevarakni {ulkan yam-yashil gilam|ko‘chma ma’no} qoplab olgan.' },
          { s: 'Oyog‘i ostidagi {yilt-yilt|taqlid so‘z} marmarda aksini ko‘rdi.' },
        ],
      },
      memo: { e: '💡', t: 'Nega?', d: 'Muallif o‘xshatish, taqlid so‘z va ko‘chma ma’noli birikmalar bilan tasvirni jonli, ta’sirchan qiladi — bu badiiy uslub belgisi.' },
    },
    {
      title: 'Uslubni aniqlang',
      emoji: '✍️',
      mission: { t: 'Bir mavzu — ikki uslub', d: 'Maktabingiz binosini avval ilmiy (o‘lcham, qavat, yil), so‘ng badiiy (o‘xshatish, taqlid so‘z) uslubda 3–4 gapdan tasvirlang. Kamida 3 ta me’morchilik so‘zini ishlating.', sec: 600 },
    },
  ],

  /* ───────────── 112-dars. «Oqsaroyning favvoralari»-2. Badiiy uslub ───────────── */
  'ot6-112': [
    {
      title: '«Oqsaroyning favvoralari» (2-qism)',
      emoji: '⛲',
      text: 'Hikoya davomi (188–189-betlar, bayon). Elchi qabulgohga olib kiriladi. Amir Temur oltin taxtda o‘tiradi. Klavixo cho‘g‘ gilamga qadam qo‘yishi bilan hovuzdagi favvoralar otilib chiqadi, ta’zim qilganda esa yanada baland ko‘tariladi. Elchi Oqsaroy peshtoqidagi so‘zlarni eslaydi.',
      quote: { text: 'Kimki bizning qudratimizga shubha qilsa, biz qurgan binolarga boqsin.', by: 'Amir Temur (Oqsaroy peshtoqidagi bitik)' },
      memo: { e: 'ℹ️', t: 'Badiiy asar', d: 'Hikoyadagi favvoralar sahnasi — muallifning badiiy tasviri. Klavixo kundaligida Kesh (Shahrisabz) va Samarqand haqida yozgan.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      reveal: [
        { q: 'Klavixoni nimalar hayratga soldi?', a: 'Shahar va tabiat uyg‘unligi, oltin taxt, raqs tushayotgan favvoralar.' },
        { q: 'Klavixo qaysi so‘zlarning to‘g‘ri ekaniga ishondi?', a: 'Peshtoqdagi «biz qurgan binolarga boqsin» so‘zlariga.' },
        { q: '«Klavixo yutinib qo‘ydi» — ya’ni?', a: 'Hayajonlandi, gap topa olmay qoldi.' },
      ],
    },
    {
      title: 'Badiiy uslub belgilari',
      emoji: '🎨',
      rule: 'Badiiy uslubda voqealar tasviriy vositalar, ta’sirchan so‘zlar orqali yoritiladi. Shuning uchun uning ta’sirchanligi yuqori bo‘ladi.',
      list: ['o‘xshatish: vulqondek, yosh boladek;', 'taqlid so‘zlar: chars-churs, yilt-yilt;', 'ko‘chma ma’no: yam-yashil gilam (maysa);', 'iboralar: ko‘zi qamashdi, yutinib qo‘ydi;', 'his-tuyg‘u ifodasi.'],
    },
    {
      title: 'Badiiy va badiiy bo‘lmagan',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Badiiy bo‘lmagan', 'Badiiy'],
        rows: [
          { bad: 'Elchi atrofga qaradi.', good: 'Elchi atrofni ko‘z qiridan o‘tkazdi.' },
          { bad: 'Favvoralar otildi.', good: 'Favvoralar o‘z jilosini tarata boshladi.' },
          { bad: 'Temur taxtda o‘tirdi.', good: 'Sohibqiron savlat to‘kib taxtda o‘tirardi.' },
          { bad: 'Kechasi sovuq edi, uxlay olmadim.', good: 'Tun sovug‘i suyak-suyagimdan o‘tib, ko‘zimga uyqu kelmadi.' },
        ],
      },
    },
    {
      title: 'Uslubni almashtiramiz',
      emoji: '✍️',
      text: 'Darslikdagi O‘tkir Hoshimovning «Haqqush» novellasidan parchani (189-bet) o‘qing — unda tog‘, qoya va tungi tovushlar badiiy tasvirlangan.',
      mission: { t: 'Badiiydan oddiyga', d: 'Parchani badiiy bo‘lmagan (oddiy axborot) uslubga aylantirib, 4–5 gapda qayta yozing: kim, qayerda, qachon, nima bo‘ldi. Qaysi so‘zlar tushib qolganini ayting.', sec: 600 },
    },
  ],

  /* ───────────── 113-dars. Taqlid so‘zlardan fe’l yasash ───────────── */
  'ot6-113': [
    {
      title: 'Taqlid so‘zdan fe’l',
      emoji: '🔔',
      rule: 'Taqlid so‘zlardan turli qo‘shimchalar orqali fe’l yasash mumkin: shildira, jiringla, ho‘ngra, yarqira, g‘izilla, shovulla. Bunday fe’llar holat yoki tovushga aloqador harakatni ifodalaydi.',
      ruleLabel: 'Qoida (darslik, 190-bet)',
      morph: {
        items: [
          { parts: [{ t: 'jiring', l: 'taqlid', c: 'blue' }, { t: 'la', l: 'fe’l yasovchi', c: 'amber' }] },
          { parts: [{ t: 'yarq', l: 'taqlid', c: 'blue' }, { t: 'ira', l: 'fe’l yasovchi', c: 'amber' }] },
          { parts: [{ t: 'g‘iz', l: 'taqlid', c: 'blue' }, { t: 'illa', l: 'fe’l yasovchi', c: 'amber' }] },
          { parts: [{ t: 'shovul', l: 'taqlid', c: 'blue' }, { t: 'la', l: 'fe’l yasovchi', c: 'amber' }] },
          { parts: [{ t: 'ho‘ng', l: 'taqlid', c: 'blue' }, { t: 'ra', l: 'fe’l yasovchi', c: 'amber' }] },
        ],
      },
    },
    {
      title: 'Taqlid yoki fe’l?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Fe’l bilan', 'Taqlid so‘z bilan (ta’sirliroq)'],
        rows: [
          { bad: 'ho‘ngrab yig‘lamoq', good: 'ho‘ng-ho‘ng yig‘lamoq' },
          { bad: 'lapanglab yura ketdi', good: 'lapang-lapang yura ketdi' },
          { bad: 'yaltirab turdi', good: 'yilt-yilt etib turdi' },
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: 'Bir holatni ta’sirli ifodalashda taqlid so‘zlar fe’llardan biroz ustun sanaladi.' },
    },
    {
      title: 'Kim qanday tovush chiqaradi?',
      emoji: '🐾',
      table: {
        head: ['Kim/nima', 'Fe’l'],
        rows: [
          ['telefon', 'jiringlaydi'],
          ['ariq suvi', 'shildiraydi'],
          ['shamol, daryo', 'shovullaydi'],
          ['it', 'akillaydi, vovullaydi'],
          ['mushuk', 'miyovlaydi'],
          ['chumchuq', 'chirqillaydi'],
          ['olov', 'lovullaydi'],
          ['yulduz', 'miltillaydi'],
        ],
      },
    },
    {
      title: 'Gaplarni boyitamiz',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Karimning jahli chiqib, {dag‘-dag‘|holatga taqlid} qaltiray boshladi.' },
          { s: 'Ko‘ylakdagi toshlar {yal-yal|holatga taqlid} yonardi.' },
          { s: 'Yarim tunda hovlida {tap-tap|tovushga taqlid} ovoz eshitildi.' },
          { s: 'Osmonda yulduzlar {milt-milt|holatga taqlid} yonardi.' },
        ],
      },
    },
    {
      title: '«Hayvonot bog‘iga sayohat»',
      emoji: '✍️',
      mission: { t: 'Tovushli matn', d: 'Badiiy uslubda 7–8 gaplik matn yozing. Kamida 4 ta taqlid so‘z va 3 ta taqlid so‘zdan yasalgan fe’l (shovulladi, chirqilladi...) ishlating. Joyni tasvirlash qoidalariga amal qiling.', sec: 720 },
    },
  ],

  /* ───────────── 114-dars. Topshiriqlar. Matn tahlili ───────────── */
  'ot6-114': [
    {
      title: 'O‘quvchilar matni tahlili',
      emoji: '📝',
      text: '«Hayvonot bog‘iga sayohat» matnlarini tahlil qilamiz: uslub, taqlid so‘zlar, tasvir, imlo.',
      table: {
        head: ['Mezon', 'Savol'],
        rows: [
          ['Uslub', 'Matn badiiy uslubdami?'],
          ['Taqlid so‘zlar', 'Nechta? To‘g‘ri yozilganmi (chiziqcha)?'],
          ['Tasvir', 'Joy ko‘z oldimizga kelyaptimi?'],
          ['Xatboshi', 'Har xatboshida yangi fikr bormi?'],
          ['Imlo', 'Xatolar bormi?'],
        ],
      },
    },
    {
      title: 'Qoida yaratamiz',
      emoji: '📏',
      rule: 'Taqlid so‘zlar takror yoki juft holda chiziqcha bilan yoziladi (vov-vov, chars-churs, yilt-yilt); yakka holda alohida yoziladi (g‘iyq, taq, paq). Ulardan -la, -ra, -illa qo‘shimchalari bilan fe’l yasaladi va qo‘shib yoziladi (jiringladi, shovulladi).',
      memo: { e: 'ℹ️', t: 'Guruh ishi', d: 'Bu qoidani guruhlar o‘zlari kashf qilgandek, misollar asosida tuzib, boshqa guruhga tushuntiradi.' },
    },
    {
      title: 'Xatolarni tuzating',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'shildir shildir', good: 'shildir-shildir', why: 'Takror taqlid chiziqcha bilan.' },
          { bad: 'jiring-ladi', good: 'jiringladi', why: 'Yasama fe’l qo‘shib yoziladi.' },
          { bad: 'yarq-yarq etib-turdi', good: 'yarq-yarq etib turdi', why: 'Ko‘makchi fe’l ajratib.' },
          { bad: 'qahqah urib', good: 'qah-qah urib', why: 'Chiziqcha bilan.' },
        ],
      },
    },
    {
      title: 'Takrorlash',
      emoji: '🔁',
      reveal: [
        { q: 'Taqlid so‘zlar necha turga bo‘linadi?', a: 'Tovushga va holatga taqlid.' },
        { q: 'Badiiy uslubning belgisi?', a: 'Tasviriy vositalar, ta’sirchan so‘zlar, o‘xshatish, taqlid so‘zlar.' },
        { q: '«Koshona» so‘zining ma’nosi?', a: 'Hashamatli bino, saroy.' },
        { q: 'Oqsaroy peshtoqidagi bitik mazmuni?', a: 'Qudratga shubha qilgan biz qurgan binolarga boqsin.' },
      ],
    },
    {
      title: 'Tahrir',
      emoji: '✍️',
      mission: { t: 'Matnni boyiting', d: 'Partadoshingiz matnidan 3 ta gapni tanlab, taqlid so‘z yoki o‘xshatish qo‘shib boyiting. So‘ng o‘z matningizni ustoz va partadosh tavsiyasi asosida qayta ko‘chiring.', sec: 600 },
    },
  ],

  /* ───────────── 115-dars. Konstitutsiya – bosh qomusimiz ───────────── */
  'ot6-115': [
    {
      title: 'Konstitutsiya – bosh qomusimiz',
      emoji: '📘',
      text: 'Yangi bo‘lim: qonunlarning jamiyatdagi o‘rni, insonning huquq va burchlari, huquqiy matnni tushunish.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Qonunlarning o‘rni • huquq va burchlar • huquqiy atamalar • fe’llarning munosabat shakli • huquqiy matnni tushunish.' },
    },
    {
      title: 'Huquqiy atamalar',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['qonun', 'davlat qabul qilgan, hamma uchun majburiy qoidalar'],
          ['huquq', 'davlat belgilagan va qo‘riqlaydigan imkoniyat, erkinlik'],
          ['burch', 'bajarilishi majburiy bo‘lgan vazifa'],
          ['modda', 'qonunning raqamlangan mustaqil bo‘limi'],
          ['sud', 'odil sudlovni amalga oshiruvchi davlat organi'],
          ['hokimiyat', 'davlat boshqaruvi va uning organlari'],
          ['fuqarolik', 'muayyan davlat fuqarosi ekanlik'],
          ['daxlsizlik', 'har qanday tajovuzdan himoyalanganlik'],
        ],
      },
    },
    {
      title: 'Vaziyat',
      emoji: '🏥',
      text: 'Tasavvur qiling: shifoxonaga bordingiz, ammo sizni davolashdan bosh tortishdi.',
      reveal: [
        { q: 'Bu to‘g‘rimi?', a: 'Yo‘q.' },
        { q: 'Qaysi huquq buzilmoqda?', a: 'Malakali tibbiy xizmatdan foydalanish huquqi.' },
        { q: 'Huquqingizni qaysi hujjat himoya qiladi?', a: 'Konstitutsiya va qonunlar.' },
      ],
    },
    {
      title: 'Konstitutsiyaning ustunligi',
      emoji: '⚖️',
      doc: { title: '15-modda (darslik, 1992-yilgi tahrir)', text: 'O‘zbekiston Respublikasida O‘zbekiston Respublikasining Konstitutsiyasi va qonunlarining ustunligi so‘zsiz tan olinadi.', from: 'Darslik, 191-bet' },
      list: ['Davlat, mansabdor shaxslar, fuqarolar Konstitutsiya va qonunlarga muvofiq ish ko‘radi.', 'Hech bir qonun Konstitutsiyaga zid kelishi mumkin emas (16-modda).'],
      memo: KONST_MEMO,
    },
    {
      title: 'Huquq yoki burch?',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['Huquqlarim', 'Burchlarim'],
        rows: [
          { bad: 'yashash', good: 'soliq to‘lash' },
          { bad: 'bilim olish, bepul umumiy ta’lim', good: 'qonunga rioya etish' },
          { bad: 'tibbiy xizmatdan foydalanish', good: 'madaniy merosni asrash' },
          { bad: 'kasb tanlash, mehnat qilish', good: 'atrof-muhitni ifloslantirmaslik' },
          { bad: 'so‘z erkinligi, axborot olish', good: 'boshqalarni hurmat qilish' },
        ],
      },
    },
    {
      title: 'Lug‘at bilan',
      emoji: '✍️',
      mission: { t: 'O‘z izohim va lug‘at izohi', d: 'qonun, burch, huquq, sud, modda so‘zlariga avval o‘zingiz izoh yozing, so‘ng darslik oxiridagi lug‘at bilan solishtiring. Farqlarni sinfda ayting.', sec: 480 },
    },
  ],

  /* ───────────── 116-dars. Konstitutsiya moddalari sharhi ───────────── */
  'ot6-116': [
    {
      title: 'Moddalar sharhi',
      emoji: '📜',
      text: 'Darslikda keltirilgan moddalar (193-bet, 1992-yilgi tahrir raqamlari) mazmunini o‘z so‘zlarimiz bilan sharhlaymiz.',
      memo: KONST_MEMO,
    },
    {
      title: 'Huquqlar haqidagi moddalar',
      emoji: '🛡️',
      table: {
        head: ['Modda (darslik)', 'Mazmuni (qisqa)'],
        rows: [
          ['24', 'yashash huquqi — har bir insonning uzviy huquqi'],
          ['25', 'erkinlik va shaxsiy daxlsizlik'],
          ['27', 'sha’n, obro‘, shaxsiy hayot, turarjoy daxlsizligi'],
          ['37', 'mehnat qilish, erkin kasb tanlash'],
          ['40', 'malakali tibbiy xizmatdan foydalanish'],
          ['41', 'bilim olish; bepul umumiy ta’lim kafolati'],
        ],
      },
    },
    {
      title: 'Burchlar haqidagi moddalar',
      emoji: '🤝',
      table: {
        head: ['Modda (darslik)', 'Mazmuni (qisqa)'],
        rows: [
          ['48', 'Konstitutsiya va qonunlarga rioya, boshqalarni hurmat qilish'],
          ['49', 'tarixiy, ma’naviy, madaniy merosni asrash'],
          ['50', 'atrof tabiiy muhitga ehtiyotkorona munosabat'],
          ['51', 'soliqlar va mahalliy yig‘imlarni to‘lash'],
        ],
      },
    },
    {
      title: 'Muhokama',
      emoji: '💬',
      reveal: [
        { q: 'Soliq nima?', a: 'Davlat byudjetiga to‘lanadigan majburiy pul to‘lovi.' },
        { q: 'Siz hozir soliq to‘layapsizmi? Nega?', a: 'Odatda yo‘q — daromad, mulk egasi bo‘lgan kattalar to‘laydi.' },
        { q: 'Bilim olish huquqmi yoki burchmi?', a: 'Darslikda huquq sifatida berilgan; umumiy ta’lim davlat tomonidan kafolatlanadi.' },
      ],
    },
    {
      title: 'Huquq va burch muvozanati',
      emoji: '⚖️',
      vs: {
        q: 'Qaysi biri muhimroq: huquq yoki burch?',
        a: { t: 'Huquq', pts: ['Inson erkin va himoyalangan bo‘ladi', 'Davlat insonga xizmat qiladi'] },
        b: { t: 'Burch', pts: ['Jamiyat tartibli bo‘ladi', 'Boshqalarning huquqi ham hurmat qilinadi'] },
      },
      mission: { t: 'Bir modda — bir misol', d: 'Har bir guruh bitta moddani tanlab, uning hayotdagi misolini 3–4 gapda yozadi va sinfga tushuntiradi.', sec: 480 },
    },
  ],

  /* ───────────── 117-dars. «Qonun ijodkorligi» ───────────── */
  'ot6-117': [
    {
      title: '«Qonun ijodkorligi»',
      emoji: '🏛️',
      text: 'Matn («Davlat va huquq nazariyasi» kitobidan, 194–195-betlar, bayon). Qonun ijodkorligi — oliy vakillik organining yangi qonun yaratish, amaldagi qonunlarga o‘zgartirish kiritish va eskirganlarini bekor qilish bo‘yicha harakatlari yig‘indisi.',
    },
    {
      title: 'Qonun yaratish bosqichlari',
      emoji: '🔢',
      steps: [
        { e: '1', t: 'Ehtiyojni aniqlash', d: 'Qonun bilan belgilanishi kerak bo‘lgan vaziyat o‘rganiladi.' },
        { e: '2', t: 'Loyiha tayyorlash', d: 'Qonun matni yoziladi.' },
        { e: '3', t: 'Muhokama', d: '1-o‘qish: o‘zgarishlar aniqlanadi; 2-o‘qish: tuzatilgan matn ko‘riladi.' },
        { e: '4', t: 'Qabul qilish', d: '3-o‘qish: ovoz beriladi; tarafdorlar ko‘p bo‘lsa, qabul qilinadi.' },
      ],
    },
    {
      title: 'Ehtiyojsiz qonun',
      emoji: '🧼',
      text: 'Matndagi misol: «Hamma kirni faqat kirsovunda yuvsin!» degan qonun ehtiyojni hisobga olmagan bo‘ladi — u xalqqa foyda ham, zarar ham keltirmaydi, shuning uchun obro‘sizlanadi.',
      reveal: [
        { q: 'Qonun yaratishning boshlang‘ich nuqtasi?', a: 'Qonunga ehtiyojni o‘rganish.' },
        { q: 'Qonunni bekor qilish ham qonun ijodkorligiga kiradimi?', a: 'Ha.' },
        { q: 'Ikkinchi o‘qish nima?', a: 'Tuzatilgan qonun matnini qayta muhokama qilish.' },
      ],
    },
    {
      title: 'Huquqiy matn tili',
      emoji: '📄',
      compare: {
        plain: true,
        labels: ['Qonun matnida', 'Sababi'],
        rows: [
          { bad: 'undov belgisi ishlatilmaydi', good: 'his-hayajon emas, aniq qoida beriladi' },
          { bad: 'so‘roq belgisi ishlatilmaydi', good: 'qonun savol bermaydi, qoida belgilaydi' },
          { bad: 'badiiy uslub yo‘q', good: 'har kim bir xil tushunishi kerak' },
        ],
      },
    },
    {
      title: 'Kichik izohli lug‘at',
      emoji: '✍️',
      mission: { t: '«Qonun yaratish» lug‘ati', d: 'Guruhlar matndagi atamalardan (ehtiyojni o‘rganish, qonun loyihasi, muhokama, birinchi o‘qish, ovoz berish, qabul qilish) alifbo tartibida 6 so‘zli lug‘at tuzadi. Namuna: «Ehtiyojni o‘rganish – qonunning zarur ekanini aniqlash jarayoni».', sec: 600 },
    },
  ],

  /* ───────────── 118-dars. «Maktab qoidalari» loyihasi ───────────── */
  'ot6-118': [
    {
      title: '«Maktab qoidalari» loyihasi',
      emoji: '🏫',
      text: 'Guruhlar o‘quvchilar va o‘qituvchilar uchun maktab qoidalarini ishlab chiqadi va taqdim etadi (196–197-betlar).',
      reveal: [
        { q: 'Qonunlar nima uchun kerak?', a: 'Jamiyatda tartib, adolat va huquqlar himoyasi uchun.' },
        { q: 'Qonunlar bo‘lmasa nima bo‘ladi?', a: 'Tartibsizlik, kuchlilar zaiflar huquqini buzishi mumkin.' },
      ],
    },
    {
      title: 'Qoida uchun to‘rt savol',
      emoji: '❓',
      steps: [
        { e: '1', t: 'Foyda', d: 'Bu qoida bizga nima beradi?' },
        { e: '2', t: 'Zarurat', d: 'Bu qoida keraklimi?' },
        { e: '3', t: 'Imkon', d: 'Unga amal qilishning imkoni bormi?' },
        { e: '4', t: 'Oqibat', d: 'Amal qilinmasa, nima bo‘ladi?' },
      ],
    },
    {
      title: '«Maktab qoidalari» kitobi',
      emoji: '📗',
      list: ['Kirish.', 'O‘quvchilar amal qiladigan qoidalar.', 'O‘qituvchilar amal qiladigan qoidalar.', 'O‘quvchilarning huquqlari.', 'O‘quvchilarning burchlari.', 'O‘qituvchilarning vazifalari.'],
    },
    {
      title: 'Qoida qanday yoziladi?',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Noaniq', 'Aniq qoida'],
        rows: [
          { bad: 'Yaxshi bo‘ling!', good: 'Darsga o‘z vaqtida kelinadi.' },
          { bad: 'Telefon yomon.', good: 'Dars vaqtida telefon ovozsiz rejimda bo‘ladi.' },
          { bad: 'Tozalikka e’tibor!', good: 'Har kim o‘z partasini toza saqlaydi.' },
        ],
      },
      memo: { e: '💡', t: 'Uslub', d: 'Qoidalar rasmiy uslubda, qisqa, aniq, undov belgisisiz yoziladi.' },
    },
    {
      title: 'Taqdimot va muhokama',
      emoji: '✍️',
      mission: { t: 'Qoidalar taqdimoti', d: 'Har guruh 5 ta qoidani taqdim etadi. Tinglovchilar: qaysi qoidalar o‘xshash, qaysilari sizda yo‘q, qaysilari eng kerakli — yozib boradi. Oxirida sinf umumiy ro‘yxatni ovoz berib tasdiqlaydi.', sec: 900 },
    },
  ],

  /* ───────────── 119-dars. Huquq va burchlar. Fe’lning munosabat shakli ───────────── */
  'ot6-119': [
    {
      title: 'Bola huquqlari',
      emoji: '🧒',
      text: 'Darslikdagi tasvirlar (197–198-betlar, bolahuquqlari.uz) bola huquqlarini ko‘rsatadi.',
      cards: [
        { e: '❤️', t: 'Yashash', d: 'har bir bolaning uzviy huquqi' },
        { e: '📰', t: 'Ma’lumot olish', d: 'axborot olish erkinligi' },
        { e: '🛡️', t: 'Himoyalanish', d: 'zo‘ravonlikdan himoya' },
        { e: '🏠', t: 'Turarjoy daxlsizligi', d: 'uyga qonunsiz kirib bo‘lmaydi' },
        { e: '💭', t: 'Fikr erkinligi', d: 'fikrlash, e’tiqod, so‘z erkinligi' },
      ],
      memo: { e: '📞', t: 'Yordam', d: 'Huquqingiz buzilsa yoki xavf sezsangiz, ota-ona, ustoz, maktab psixologiga ayting; favqulodda holatda 102 ga qo‘ng‘iroq qiling.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      reveal: [
        { q: 'Konstitutsiya qachon qabul qilingan?', a: 'Dastlabki tahriri 1992-yil 8-dekabrda; yangi tahriri 2023-yil 30-aprelda referendumda qabul qilingan.' },
        { q: 'Konstitutsiyada nechta modda bor?', a: 'Yangi tahrirda 155 ta (avval 128 ta edi).' },
        { q: 'Tarixiy merosni asrash huquqmi, burchmi?', a: 'Burch.' },
      ],
    },
    {
      title: 'Fe’lning munosabat shakli',
      emoji: '🧩',
      rule: 'Fe’lning zamon (o‘tgan, hozirgi, kelasi) va shaxs-son (I, II, III shaxs; birlik, ko‘plik) shakllari uning munosabat shakllari hisoblanadi.',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I', 'o‘qiyman', 'o‘qiymiz'],
          ['II', 'o‘qiysan', 'o‘qiysiz(lar)'],
          ['III', 'o‘qiydi', 'o‘qiydi(lar)'],
        ],
      },
    },
    {
      title: 'Huquqiy matndagi fe’llar',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Har kim bilim olish huquqiga {ega|kesim}.' },
          { s: 'Fuqarolar soliqlarni to‘lashga {majburdirlar|III shaxs ko‘plik}.' },
          { s: 'Madaniyat yodgorliklari davlat muhofazasida{dir|III shaxs}.' },
          { s: 'Hech kim qonunga asoslanmagan holda hibsga {olinishi mumkin emas|majhul shakl}.' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Qonun matnida fe’llar asosan hozirgi-kelasi zamon va III shaxsda keladi — chunki qoida hamma uchun.' },
    },
    {
      title: 'Tasvirdan matnga',
      emoji: '✍️',
      mission: { t: '«Konstitutsiya – bosh qomusimiz»', d: 'Har guruh darslikdagi bitta tasvirni tanlab, uni 3–4 gaplik matnga aylantiradi. Oxirida matnlar birlashtiriladi. So‘ng matndagi fe’llarni zamon va shaxs-son bo‘yicha jadvalga joylang.', sec: 720 },
    },
  ],

  /* ───────────── 120-dars. Davlatni kim boshqaradi? Bosh harflar imlosi ───────────── */
  'ot6-120': [
    {
      title: 'Davlatni kim boshqaradi?',
      emoji: '🏛️',
      text: 'Yangi bo‘lim: O‘zbekistonning davlat boshqaruvi, sohaga doir atamalar, murojaat xatlari, qisqartmalar imlosi.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Davlat boshqaruvi • atamalar va lug‘at • murojaat xatlari • bosh harflar va qisqartmalar imlosi.' },
    },
    {
      title: 'Hokimiyatning bo‘linishi',
      emoji: '⚖️',
      cards: [
        { e: '📜', t: 'Qonun chiqaruvchi', d: 'Oliy Majlis (Qonunchilik palatasi va Senat)' },
        { e: '⚙️', t: 'Ijro etuvchi', d: 'Vazirlar Mahkamasi (hukumat)' },
        { e: '🧑‍⚖️', t: 'Sud', d: 'sudlar — odil sudlov' },
        { e: '📰', t: '«To‘rtinchi hokimiyat»', d: 'ommaviy axborot vositalari (ko‘chma ma’noda)' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Darslikdagi infografika ma’lumotlari (vakolat muddatlari, talablar) 2023-yilgi Konstitutsiyada o‘zgargan bo‘lishi mumkin — amaldagi matndan tekshiring.' },
    },
    {
      title: 'Bosh harflar imlosi',
      emoji: '✏️',
      rule: 'Davlatlarning, davlat oliy tashkilotlari va mansablarining, xalqaro tashkilotlarning nomidagi har bir so‘z bosh harf bilan boshlanadi: O‘zbekiston Respublikasi, O‘zbekiston Respublikasi Prezidenti, Oliy Majlis, Birlashgan Millatlar Tashkiloti.',
      ruleLabel: 'Qoida (darslik, 202-bet)',
      compare: {
        plain: true,
        labels: ['Har bir so‘zi bosh harf bilan', 'Faqat birinchi so‘zi bosh harf bilan'],
        rows: [
          { bad: 'Oliy Majlis', good: 'Yozuvchilar uyushmasi' },
          { bad: 'Vazirlar Mahkamasi', good: 'Bosh vazir' },
          { bad: 'Birlashgan Millatlar Tashkiloti', good: 'Mudofaa vaziri' },
          { bad: 'Misr Arab Respublikasi', good: 'Mustaqillik kuni (bayram)' },
        ],
      },
    },
    {
      title: 'Kim nima qiladi?',
      emoji: '🗂️',
      table: {
        head: ['Organ', 'Vazifasi (darslikdan)'],
        rows: [
          ['Oliy Majlis', 'oliy vakillik organi, qonun chiqaradi; ikki palatadan iborat'],
          ['Prezident', 'davlat boshlig‘i; saylov natijasiga ko‘ra vazifasiga kirishadi'],
          ['Vazirlar Mahkamasi', 'ijro etuvchi hokimiyat; qonunlar ijrosini ta’minlaydi'],
        ],
      },
    },
    {
      title: 'Bosh harfni tuzating',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'oliy majlis', good: 'Oliy Majlis', why: 'Oliy organ nomi — har so‘z bosh harf bilan.' },
          { bad: 'birlashgan millatlar tashkiloti', good: 'Birlashgan Millatlar Tashkiloti', why: 'Xalqaro tashkilot.' },
          { bad: 'Bosh Vazir', good: 'Bosh vazir', why: 'Faqat birinchi so‘z.' },
          { bad: 'qonun', good: 'qonun', why: 'Turdosh ot — kichik harf bilan.' },
        ],
      },
    },
    {
      title: 'Imlo mashqi',
      emoji: '✍️',
      mission: { t: 'Bosh harfmi, kichikmi?', d: 'bundestag, rais, seym, oliy majlis, vazir, prezident, reyxstag, rim, oqsoqol, qonun, hokimiyat, hukumat — qaysilari bosh harf bilan yozilishini aniqlab, sababini yozing. Kattalar yordamida 6 ta xalqaro tashkilot nomini to‘g‘ri yozing.', sec: 600 },
    },
  ],
};
