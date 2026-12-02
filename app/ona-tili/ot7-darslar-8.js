/* 7-sinf Ona tili — 36–40-darslar (darslik: «Ona tili 7», RTM, 2022, 83–93-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D8 = {
  /* ───────────── 36-dars. Mustahkamlash ───────────── */
  'ot7-36': [
    {
      title: 'Mustahkamlash: taqlid fe’llar',
      emoji: '🐾',
      text: 'Hayvonlarga xos taqlid so‘zlardan hosil bo‘lgan fe’llar ikki xil bo‘ladi:',
      compare: {
        plain: true,
        labels: ['Tovushga taqlid', 'Holatga taqlid'],
        rows: [
          { bad: 'akillamoq, vovullamoq', good: 'lapanglamoq' },
          { bad: 'miyovlamoq, ma’ramoq', good: 'dikanglamoq' },
          { bad: 'uvullamoq, g‘uvullamoq', good: 'dupurlamoq' },
          { bad: 'vizillamoq, chiyillamoq, vishillamoq', good: 'g‘ingshimoq (ovoz va holat)' },
          { bad: 'angillamoq, qurullamoq, vaqillamoq', good: 'pishqirmoq, parillamoq' },
        ],
      },
    },
    {
      title: 'O‘tgan zamonda gap tuzamiz',
      emoji: '⬅️',
      sents: {
        items: [
          { s: 'Kechasi it tinmay {akilladi|tovushga taqlid}.' },
          { s: 'Qo‘zichoq onasini ko‘rib {ma’radi|tovushga taqlid}.' },
          { s: 'Kuchukcha dumini likillatib, {dikangladi|holatga taqlid}.' },
          { s: 'Ot yo‘lda {dupurlab|holatga taqlid} chopib ketdi.' },
        ],
      },
    },
    {
      title: 'Hayvonlar bilan bog‘liq iboralar',
      emoji: '🗝️',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['ilonning yog‘ini yalagan', 'ayyor, mug‘ombir'],
          ['qo‘yi mingga yetmoq', 'ishi yurishmoq, boyimoq'],
          ['otdan tushsa ham, egardan tushmaslik', 'yengilsa ham tan olmaslik'],
          ['eti suyagiga yopishgan', 'juda ozib ketgan'],
          ['sichqonning ini ming tanga', 'qo‘rqib, berkinadigan joy topolmaslik'],
          ['pashshadan fil yasamoq', 'kichik narsani bo‘rttirib ko‘rsatmoq'],
          ['mushugini pisht demoq', 'birovga qattiq gapirmaslik, juda yuvosh'],
          ['qo‘y og‘zidan cho‘p olmagan', 'juda yuvosh, beozor'],
        ],
      },
    },
    {
      title: 'Kasal hayvon belgilari',
      emoji: '🩺',
      cards: [
        { e: '🐑', t: 'Ajralib turadi', d: 'Asosiy to‘dadan uzoqda yuradi.' },
        { e: '🥴', t: 'Tebranib yuradi', d: 'Oyoqda zo‘rg‘a turadi, qattiq hurkadi.' },
        { e: '🤧', t: 'Yo‘taladi', d: 'Burnidan suyuqlik keladi.' },
        { e: '🌡️', t: 'Isitma', d: 'Ich ketishi, isitma ko‘tarilishi.' },
      ],
      memo: { e: '✍️', d: 'Shu belgilar bo‘yicha matn yozing: «har bir», «har kuni», «har qachon», «har kim» kabi belgilash olmoshlarini ishlating.' },
    },
    {
      title: 'So‘zlar tarixidan',
      emoji: '🍇',
      cards: [
        { e: '🍇', t: '«Uzum» — «uzmoq»dan', d: 'Ungan narsa — unum, tuzilgan — tuzum, yutilgan — yutum. Tokdan uzib yeganimiz esa uzum!' },
        { e: '🍽️', t: '«Diyeta»', d: 'Biz uni «parhez» deb tushunamiz, aslida «taom» degani: arslonning diyetasi — kiyik, kiyikniki — giyoh.' },
      ],
      memo: { e: '📚', d: 'Manba: Erkin Vohidov, «So‘z latofati» (bayon).' },
    },
  ],

  /* ───────────── 37-dars. 3-BSB. Tasviriy matn yaratish ───────────── */
  'ot7-37': [
    {
      title: '3-BSB. Tasviriy matn yaratish',
      emoji: '🖼️',
      text: 'Bo‘lim bo‘yicha summativ baholash. O‘quvchi tanlagan mavzuda 10–12 gapli tasviriy matn yozadi. Jami — 50 ball.',
      facts: [
        { n: '50', l: 'ball' },
        { n: '10–12', l: 'gap' },
        { n: '40', l: 'daqiqa (taxminiy)' },
      ],
    },
    {
      title: 'Mavzular (biri tanlanadi)',
      emoji: '📋',
      cards: [
        { e: '🐕', t: 'Mening uy hayvonim', d: 'Tashqi ko‘rinishi, odatlari, sizga munosabati.' },
        { e: '🐄', t: 'Qishloqdagi ferma', d: 'Hayvonlar, ovozlar, ish jarayoni.' },
        { e: '🏥', t: 'Veterinar klinikasida', d: 'Xona, shifokor, hayvonlar holati.' },
        { e: '🌳', t: 'Hayvonot bog‘ida bir kun', d: 'Eng yoqqan hayvon tasviri.' },
      ],
    },
    {
      title: 'Matnda bo‘lishi kerak',
      emoji: '✅',
      steps: [
        { e: '🎨', t: 'Tasvir', d: 'Kamida 5 ta sifat, 1–2 ta o‘xshatish.' },
        { e: '🔊', t: 'Taqlid so‘zlar', d: 'Kamida 2 ta taqlid so‘z yoki taqlid fe’l.' },
        { e: '⏳', t: 'Fe’l zamonlari', d: 'O‘tgan va hozirgi zamon fe’llari.' },
        { e: '🧱', t: 'Tuzilish', d: 'Kirish — tasvir — xulosa (munosabat).' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Mavzuga moslik va tuzilish (kirish, tasvir, xulosa)', '10'],
          ['Tasvir vositalari (sifat, o‘xshatish, taqlid)', '15'],
          ['Grammatika (fe’l zamonlari, gap tuzilishi)', '10'],
          ['Imlo', '10'],
          ['Tinish belgilari', '5'],
        ],
      },
    },
    {
      title: 'Namuna boshlanish',
      emoji: '📝',
      doc: {
        title: 'Hayvonot bog‘ida',
        text: 'Yakshanba kuni oilamiz bilan hayvonot bog‘iga bordik. Eng ko‘p fil yoqdi: ulkan, kulrang, quloqlari xuddi katta yelpig‘ichdek. U xartumi bilan suv olib, o‘ziga sepdi — «shap-shup» degan ovoz eshitildi. …',
        from: 'Namuna',
      },
    },
  ],

  /* ───────────── 38-dars. Maqsadli xarajatlar. Xarajat turlari ───────────── */
  'ot7-38': [
    {
      title: 'Maqsadli xarajatlar',
      emoji: '💰',
      text: 'Bu mavzuda hayotiy iqtisodiy ko‘nikmalar, xarajat turlari, hisob-o‘lchov so‘zlari, sonlar imlosi va munozara matnini o‘rganamiz.',
      tree: {
        root: 'Xarajat turlari',
        branches: [
          { e: '🍞', t: 'Zaruriy', d: 'Yashash uchun juda muhim narsalar. Qilmaslikning iloji deyarli yo‘q.', ex: ['un, yog‘, kartoshka', 'dori-darmon', 'kiyim-kechak'] },
          { e: '🧾', t: 'Majburiy', d: 'To‘lanmasa, ko‘ngilsizlik bo‘ladi.', ex: ['yo‘l haqi', 'gaz, elektr, suv', 'ijara'] },
          { e: '🍿', t: 'Ixtiyoriy', d: 'Kundalik emas; ularsiz yashasa bo‘ladi, lekin zavq beradi.', ex: ['bodroq, muzqaymoq', 'konsert', 'so‘nggi rusumdagi smartfon'] },
        ],
      },
    },
    {
      title: 'Jadvalga joylashtiramiz',
      emoji: '🗂️',
      table: {
        head: ['Zaruriy', 'Majburiy', 'Ixtiyoriy'],
        rows: [
          ['oziq-ovqat', 'elektr energiyasi', 'sayohat'],
          ['dori-darmon', 'gaz, issiq suv', 'konsert'],
          ['ichimlik suv', 'telefon aloqasi', 'restoranda ovqatlanish'],
          ['gigiyenik vositalar', 'yo‘l haqi, ijara', 'muzqaymoq'],
          ['kiyim-kechak', 'bog‘cha', 'yangi smartfon'],
        ],
      },
      memo: { e: '💬', d: 'Ba’zi xarajatlar oilaga qarab boshqa guruhga o‘tishi mumkin: o‘quv kurslari biri uchun ixtiyoriy, boshqasi uchun zaruriy. Fikringizni asoslang.' },
    },
    {
      title: 'O‘lchov birliklari',
      emoji: '📏',
      compare: {
        plain: true,
        labels: ['Nima?', 'Qanday o‘lchanadi?'],
        rows: [
          { bad: 'kartoshka, un', good: 'kilogramm, tonna, qop' },
          { bad: 'sut', good: 'litr' },
          { bad: 'elektr energiyasi', good: 'kilovatt-soat (kVt·soat)' },
          { bad: 'tabiiy gaz', good: 'kub metr (m³)' },
          { bad: 'yer maydoni', good: 'sotix, gektar, kvadrat metr' },
          { bad: 'uzunlik, balandlik', good: 'metr, santimetr, kilometr' },
          { bad: 'vaqt', good: 'soniya, daqiqa, soat' },
          { bad: 'pul', good: 'so‘m, tiyin' },
        ],
      },
    },
    {
      title: 'Maqsadli yoki maqsadsiz?',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['Maqsadli xarajat', 'Maqsadsiz xarajat'],
        rows: [
          { bad: 'Kitob sotib olish — bilim uchun', good: 'Har kuni gazli ichimlik — keraksiz va zararli' },
          { bad: 'Velosiped uchun pul yig‘ish', good: 'Do‘stlarga havas qilib qimmat narsa olish' },
          { bad: 'Sport to‘garagi — sog‘lik uchun', good: 'Ishlatilmaydigan o‘yinchoq' },
        ],
      },
      memo: { e: '✍️', t: 'Sinfda esse', d: '«Xarajatlar maqsadli yoki maqsadsiz bo‘lishi mumkinmi?» Fikringizni misollar bilan isbotlang.' },
    },
  ],

  /* ───────────── 39-dars. Audiomatn (hisob so‘zlari). Test ───────────── */
  'ot7-39': [
    {
      title: 'Audiomatn: hisob so‘zlari',
      emoji: '⚖️',
      text: 'Darslikdagi audiomatn RTM saytida yo‘q. Ustoz quyidagi matnni o‘qiydi, o‘quvchilar avval testni o‘qib oladi va tinglash davomida javob belgilaydi.',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: 'Narsalarning miqdorini aytganda son bilan birga «kilogramm», «metr», «litr», «dona», «bosh» kabi so‘zlarni ishlatamiz. Ular hisob so‘zlari yoki o‘lchov so‘zlari deyiladi, ilmiy tilda — numerativlar. Hisob so‘zlari ot turkumiga mansub. Ular ikki xil bo‘ladi. Sof hisob so‘zlari faqat o‘lchov birligini bildiradi, boshqa ma’nosi yo‘q: kilogramm, gramm, metr, sentner, sotix, daqiqa. Vazifadosh hisob so‘zlari esa aslida narsa nomi, gapda o‘lchov vazifasini bajaradi: bir qop un, bir uy bug‘doy, bir choynak choy, o‘n qadam. So‘zlashuvda «1 kilo shakar» deymiz — bu yerda «kilo» kilogramm o‘rnida. Ba’zi o‘lchov birliklari eskirgan, ya’ni arxaik so‘zlar: chaksa, misqol, botmon, qadoq. Ular bugun ishlatilmaydi, lekin maqollarda saqlanib qolgan.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Hisob so‘zlari turlari',
      emoji: '🌳',
      tree: {
        root: 'Hisob so‘zlari (numerativlar)',
        branches: [
          { e: '📏', t: 'Sof', d: 'Faqat o‘lchov birligi.', ex: ['kilogramm', 'metr', 'litr', 'sentner', 'sotix', 'daqiqa'] },
          { e: '🧺', t: 'Vazifadosh', d: 'Narsa nomi o‘lchov vazifasida.', ex: ['bir qop un', 'bir uy bug‘doy', 'bir choynak choy', 'o‘n qadam'] },
          { e: '🏺', t: 'Eskirgan (arxaik)', d: 'Hozir ishlatilmaydi.', ex: ['chaksa', 'misqol', 'botmon', 'qadoq'] },
        ],
      },
    },
    {
      title: 'Test kaliti',
      emoji: '🔑',
      text: 'Darslikdagi 10 ta test (87–88-betlar). Javoblar audiomatn mazmuniga ko‘ra:',
      table: {
        head: ['1–5', '6–10'],
        rows: [
          ['1 C (son — numerativ emas)', '6 A (hozir ishlatilmaydigan)'],
          ['2 A (to‘g‘ri — ot turkumi)', '7 A (chaksa)'],
          ['3 B (kilogramm)', '8 A (vazifadosh)'],
          ['4 C (faqat o‘lchov birligi)', '9 A (to‘g‘ri)'],
          ['5 B (sentner — og‘irlik)', '10 B (bir daqiqa)'],
        ],
      },
    },
    {
      title: 'Maqollar',
      emoji: '🗝️',
      table: {
        head: ['Maqol', 'Ma’nosi'],
        rows: [
          ['Obro‘ misqollab keladi, botmonlab ketadi.', 'Obro‘ oz-ozdan, qiyin topiladi, lekin bir xato bilan tez yo‘qoladi. (misqol — juda oz, botmon — juda ko‘p)'],
          ['Uyida chaksa uni yo‘q, tom boshida qo‘sh tandir.', 'Imkoniyati yo‘q, ammo maqtanchoq odam haqida.'],
          ['Tentakka Quva bir tosh.', 'Aqlsizga uzoq yo‘l ham yaqin ko‘rinadi — o‘ylamay ish qiladi.'],
        ],
      },
    },
    {
      title: 'Nega xarajat mavzusida hisob so‘zlari?',
      emoji: '🤔',
      sents: {
        items: [
          { s: 'Bozordan {10 kilogramm|sof hisob so‘zi} kartoshka oldik.' },
          { s: 'Oyiga {bir qop|vazifadosh} un ketadi.' },
          { s: 'Elektr uchun {150 kilovatt-soat|sof hisob so‘zi} to‘ladik.' },
        ],
      },
      memo: { e: '💡', d: 'Xarajatni rejalash uchun narsaning miqdorini aniq bilish kerak — hisob so‘zlari shunga xizmat qiladi.' },
    },
  ],

  /* ───────────── 40-dars. «Xarajatlarni farqlash». Zamon, shaxs-son qo‘shimchalari ───────────── */
  'ot7-40': [
    {
      title: '«Xarajatlarni farqlash»',
      emoji: '📊',
      text: 'Iqtisodchi Hoshimjon Ayoziy blogidan olingan matn bayoni: maoshni sarflashdan oldin xarajatlarni farqlash va byudjet hisobini yuritish kerak.',
      steps: [
        { e: '📒', t: 'Byudjet', d: 'Bir oyda topadigan va sarflaydigan barcha pullar miqdori.' },
        { e: '✍️', t: '1-qadam', d: 'Bir oy davomida sarflagan har bir so‘mni yozib borish.' },
        { e: '🔍', t: '2-qadam', d: 'Xarajatlarni kerakli-keraksizga ajratish: «Bu menga kerakmi? Meni qanchalik baxtli qildi?»' },
        { e: '💡', t: '3-qadam', d: 'Taksi o‘rniga avtobus, gazli ichimlik o‘rniga suv — har oy tejash.' },
        { e: '💼', t: '4-qadam', d: 'Maosh kuni avval zaruriy xarajatlarga pul ajratish.' },
      ],
    },
    {
      title: 'Matndagi hisob',
      emoji: '🧮',
      table: {
        head: ['Xarajat', 'Narxi', 'Tejash'],
        rows: [
          ['Taksi', '16 000 so‘m', 'avtobusda: 14 600 so‘m tejaladi'],
          ['Gazli ichimlik 0,5 litr', '5 000 so‘m', 'oddiy suv: 3 000 so‘m tejaladi'],
          ['Internet', '85 000 so‘m', '— (zaruriy)'],
          ['Noutbuk', '5 500 000 so‘m', 'kutilmagan, lekin zaruriy — oldindan yig‘iladi'],
        ],
      },
    },
    {
      title: 'Zamon va shaxs-son qo‘shimchalari',
      emoji: '🧱',
      morph: {
        items: [
          { parts: [{ t: 'yoz', l: 'o‘zak', c: 'blue' }, { t: 'ib', l: 'o‘tgan zamon', c: 'amber' }, { t: 'yur', l: 'ko‘makchi fe’l', c: 'violet' }, { t: 'di', l: 'o‘tgan zamon', c: 'amber' }, { t: 'm', l: 'I shaxs', c: 'rose' }] },
          { parts: [{ t: 'ajrat', l: 'o‘zak', c: 'blue' }, { t: 'a', l: 'hozirgi-kelasi', c: 'firuza' }, { t: 'miz', l: 'I shaxs, ko‘plik', c: 'rose' }] },
          { parts: [{ t: 'taqsimla', l: 'o‘zak', c: 'blue' }, { t: 'b', l: '-(i)b', c: 'amber' }, { t: 'chiq', l: 'ko‘makchi fe’l', c: 'violet' }, { t: 'amiz', l: 'zamon + shaxs', c: 'rose' }] },
        ],
      },
      memo: { e: '🗣️', t: 'Talaffuz va imlo', d: 'Og‘zaki nutqda «boryapman» o‘rniga «boryappan», «kelayapti» deyiladi — yozuvda faqat adabiy shakl: boryapman, kelyapti.' },
    },
    {
      title: 'Tartib son imlosi',
      emoji: '🔢',
      compare: {
        rows: [
          { bad: '7-inchi sinf, 7 sinf', good: '7-sinf', why: 'Raqamdan keyin chiziqcha — tartib son.' },
          { bad: '№ 16-maktab', good: '16-maktab yoki 16-sonli maktab', why: '№ belgisi chiziqcha bilan birga qo‘llanmaydi.' },
          { bad: '2-mart 2022-yil', good: '2022-yil 2-mart' },
        ],
      },
    },
    {
      title: 'Munozara matni: ijobiy va salbiy',
      emoji: '⚖️',
      tree: {
        root: 'Qiyoslovchi munozara matni',
        branches: [
          { e: '1️⃣', t: 'Kirish', d: 'Mavzu bayoni, shaxsiy fikr yo‘q.' },
          { e: '2️⃣', t: 'Asosiy qism', d: '1-xatboshi — ijobiy jihatlar va dalillar; 2-xatboshi — salbiy jihatlar va dalillar.' },
          { e: '3️⃣', t: 'Xulosa', d: 'Muallif o‘z fikrini bildiradi.' },
        ],
      },
      memo: { e: '💡', t: 'Maslahat', d: '«To‘liq ishonamanki», «shuni aniq aytaman» kabi birliklarni ishlatmang; har bir xatboshini mavzusiga ishora qiluvchi gap bilan boshlang.' },
    },
  ],
};
