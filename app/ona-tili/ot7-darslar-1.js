/* 7-sinf Ona tili — 1–5-darslar (darslik: «Ona tili 7», RTM, 2022, 5–16-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D1 = {
  /* ───────────── 1-dars. Ijtimoiy tarmoqlar. Diagramma. Telegramda muloqot odobi ───────────── */
  'ot7-1': [
    {
      title: 'Ijtimoiy tarmoqlar',
      emoji: '📱',
      text: 'Smartfon, planshet va noutbuk hayotimizning ajralmas qismiga aylandi. Ular bilan birga ijtimoiy tarmoqlar ham kundalik turmushimizga kirib keldi: yozishamiz, yangilik o‘qiymiz, video ko‘ramiz.',
      cards: [
        { e: '✈️', t: '«Telegram»', d: 'Xabar almashish, kanallar va guruhlar.' },
        { e: '▶️', t: '«YouTube»', d: 'Videolar: darslar, yangiliklar, ko‘ngilochar lavhalar.' },
        { e: '📸', t: '«Instagram»', d: 'Rasm va qisqa videolar bilan bo‘lishish.' },
        { e: '👥', t: '«Facebook»', d: 'Do‘stlar sahifasi, guruhlar, fikr almashish.' },
      ],
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Ijtimoiy tarmoqlardan foydalanish odobi • axborot xavfsizligi • olinma so‘zlar imlosi • diagrammani tushunish • fikrni dalil bilan asoslash.' },
    },
    {
      title: 'Tarmoq nomlari qanday yoziladi?',
      emoji: '✍️',
      rule: 'Ijtimoiy tarmoq, sayt, kanal, korxona va tashkilot nomlari qo‘shtirnoq ichida, bosh harf bilan yoziladi. Chet tilidagi nomlar asl yozilishida qoldiriladi.',
      compare: {
        rows: [
          { bad: 'telegram', good: '«Telegram»', why: 'Qo‘shtirnoq + bosh harf.' },
          { bad: '«Yutub»', good: '«YouTube»', why: 'Nom asl yozilishida.' },
          { bad: '«instagramm»', good: '«Instagram»', why: 'Bitta m, bosh harf.' },
          { bad: '«Feysbuk»', good: '«Facebook»', why: 'Asl yozilishi saqlanadi.' },
        ],
      },
      morph: {
        title: 'Yozilishi va talaffuzi',
        items: [
          { parts: [{ t: '«YouTube»', l: 'yoziladi', c: 'blue' }, { t: '[yutub]', l: 'aytiladi', c: 'amber' }] },
          { parts: [{ t: '«Facebook»', l: 'yoziladi', c: 'blue' }, { t: '[feysbuk]', l: 'aytiladi', c: 'amber' }] },
        ],
      },
    },
    {
      title: 'Diagrammani o‘qiymiz',
      emoji: '📊',
      text: 'O‘zbekistonda ijtimoiy tarmoq foydalanuvchilarining yangiliklarga qiziqish ko‘rsatkichlari (darslik, 6-bet):',
      facts: [
        { n: '87%', l: 'Muntazam ravishda yangilik kuzatadi' },
        { n: '83%', l: 'Yangilik saytlarining ayrim sahifalarini ko‘radi' },
        { n: '72%', l: 'Tasodifan kelgan xabarni ochadi' },
        { n: '66%', l: 'Do‘stidan kelgan xabarni ochadi' },
        { n: '52%', l: 'Biror mavzuga oid yangilik izlaydi' },
      ],
      memo: { e: '🔎', t: 'Savol', d: 'Nega «tasodifan kelgan xabar»ni ochadiganlar (72%) mavzu izlaydiganlardan (52%) ko‘p? Bu axborot xavfsizligi uchun nimani anglatadi?' },
    },
    {
      title: 'Diagrammadan matnga',
      emoji: '🧩',
      text: 'Diagrammani so‘z bilan ifodalashning 4 qadami:',
      steps: [
        { e: '1', t: 'Nima haqida?', d: 'Diagramma O‘zbekistondagi tarmoq foydalanuvchilarining yangiliklarga qiziqishini ko‘rsatadi.' },
        { e: '2', t: 'Eng yuqori ko‘rsatkich', d: 'Foydalanuvchilarning eng ko‘pi — 87 foizi yangiliklarni muntazam kuzatib boradi.' },
        { e: '3', t: 'Taqqoslash', d: 'Undan keyin yangilik saytlaridan foydalanuvchilar (83%) turadi; tasodifiy xabarni ochuvchilar esa 72 foiz.' },
        { e: '4', t: 'Xulosa', d: 'Mavzu bo‘yicha yangilik izlovchilar atigi 52 foiz. Demak, ko‘pchilik axborotni o‘zi tanlamaydi — unga kelganini o‘qiydi.' },
      ],
      examples: ['eng ko‘p', 'undan keyin', 'atigi', 'yarmidan ko‘pi', 'qariyb', 'demak'],
    },
    {
      title: 'Kitob do‘konidagi yozishma',
      emoji: '💬',
      text: 'Xaridor «Telegram»da kitob do‘koniga yozdi. Xatolarni toping!',
      chat: [
        { who: 'Xaridor', e: '🧑', text: 'Assalomu aleykum!', side: 'r' },
        { who: 'Sotuvchi', e: '📚', text: 'Vaalaykum assalom!' },
        { who: 'Xaridor', e: '🧑', text: 'Kitob zakas qmoqchiydim', side: 'r' },
        { who: 'Sotuvchi', e: '📚', text: 'Qaysi kitobga buyurtma bermoqchisiz?' },
        { who: 'Xaridor', e: '🧑', text: 'alkimyogarga', side: 'r' },
        { who: 'Sotuvchi', e: '📚', text: 'Uzr, bu kitob sotuvda qolmadi.' },
        { who: 'Xaridor', e: '🧑', text: 'Qachon opkelasila', side: 'r' },
        { who: 'Sotuvchi', e: '📚', text: 'Do‘konga kelishi bilan xabar beramiz. Raqamingizni qoldiring.' },
        { who: 'Xaridor', e: '🧑', text: 'hop raxmat', side: 'r' },
      ],
    },
    {
      title: 'Xatolarni to‘g‘rilaymiz',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Assalomu aleykum', good: 'Assalomu alaykum', why: 'Imlo xatosi.' },
          { bad: 'zakas qmoqchiydim', good: 'buyurtma qilmoqchi edim', why: 'Ruscha so‘z o‘rniga o‘zbekcha; so‘z qisqartirilmaydi.' },
          { bad: 'alkimyogarga', good: '«Alkimyogar» kitobiga', why: 'Asar nomi qo‘shtirnoqda, bosh harf bilan.' },
          { bad: 'Qachon opkelasila', good: 'Qachon olib kelasiz?', why: 'Sheva so‘zi va so‘roq belgisi.' },
          { bad: 'hop raxmat', good: 'Xo‘p, rahmat!', why: 'x/h farqi, vergul va undov.' },
        ],
      },
    },
    {
      title: 'Yozishmalarda muloqot odobi',
      emoji: '🤝',
      tree: {
        root: 'Tarmoqdagi odob',
        branches: [
          { e: '👋', t: 'Salom va xayr', d: 'Suhbatni salom bilan boshlab, minnatdorchilik bilan yakunlang.', ex: ['Assalomu alaykum!', 'Rahmat, salomat bo‘ling!'] },
          { e: '✏️', t: 'Imlo va tinish belgilari', d: 'So‘zni qisqartirmang, gapni nuqta yoki so‘roq bilan tugating.', ex: ['rahmat — «rmt» emas'] },
          { e: '🎯', t: 'Qisqa va aniq', d: 'Maqsadni birinchi xabardayoq ayting.' },
          { e: '🌙', t: 'Vaqtni hisobga oling', d: 'Kechasi va erta tongda yozmang, ketma-ket ko‘p xabar yubormang.' },
          { e: '🔒', t: 'Xavfsizlik', d: 'Parol, kod va manzilni hech kimga yozmang; birovning rasmini ruxsatsiz tarqatmang.' },
        ],
      },
    },
    {
      title: 'Kerakli qo‘shimchani tanlang',
      emoji: '🔗',
      text: 'Darslikdagi matn: gap chegarasini aniqlab, bo‘sh o‘ringa mos qo‘shimcha yoki so‘zni qo‘yamiz.',
      sents: {
        items: [
          { s: 'Smartfon, planshet va noutbuklar hayotimiz{ning|qaratqich kelishigi} ajralmas qismi{ga|jo‘nalish kelishigi} aylanib ulgurdi.' },
          { s: 'Ular {bilan|ko‘makchi} odamlar hayoti{ga|jo‘nalish kelishigi} ijtimoiy tarmoqlar tushunchasi {ham|yuklama} kirib keldi.' },
          { s: 'Bugungi kun odamlari{ning|qaratqich kelishigi} ish faoliyati {ham|yuklama}, shaxsiy hayotlari {ham|yuklama} ijtimoiy tarmoqlar {bilan|ko‘makchi} bevosita bog‘liq.' },
          { s: 'Olimlar zamonaviy gadjetlar {hamda|bog‘lovchi} ijtimoiy tarmoqlar{ning|qaratqich kelishigi} ruhiy salomatlikka ta’sirini o‘rganish {uchun|ko‘makchi} tadqiqotlar o‘tkazishgan.' },
        ],
      },
      memo: { e: '💡', d: 'Bitta uzun «gap»da aslida to‘rtta gap bor. Har bir gap oxiriga nuqta qo‘yildi.' },
    },
  ],

  /* ───────────── 2-dars. Matn o‘qish: «So‘z uvoli» ───────────── */
  'ot7-2': [
    {
      title: 'Tilning suyagi bormi?',
      emoji: '🦴',
      text: '«Tilning suyagi yo‘q deb, gapiraverasanmi?» — bu tanbehni ko‘p eshitamiz. Durdona Alimovaning maqolasi shu savoldan boshlanadi: til suyaksiz, ammo qo‘lda suyak bor-ku — nega yozganlarimizni hech narsa to‘xtatmaydi?',
      cards: [
        { e: '👅', t: 'Til', d: 'Og‘zaki nutq — aytilgan so‘z.' },
        { e: '✋', t: 'Qo‘l', d: 'Yozma nutq — tarmoqqa yozilgan izoh.' },
        { e: '🧠', t: 'Aql va qalb', d: 'Aslida har bir harakatimizni aql va qalb boshqaradi.' },
      ],
      memo: { e: '🤔', d: 'Muallif fikri: so‘zni suyak emas, aql va qalb nazorat qilishi kerak.' },
    },
    {
      title: 'Matn mazmuni',
      emoji: '📖',
      steps: [
        { e: '1', t: 'Fikr bildirish huquqi', d: 'Har kim o‘z fikrini yozishi mumkin. Biroq bir izohga boshqasi qarshi chiqadi, unga yana javob qaytadi — «dahanaki jang» boshlanadi.' },
        { e: '2', t: 'Notanishlar janjali', d: 'Hayotda bir-birini ko‘rmagan odamlar ekran qarshisida qirpichoq bo‘ladi va vijdoni qiynalmaydi.' },
        { e: '3', t: 'Bahsda g‘olib bo‘lish istagi', d: 'Avval fakt va misol keltiriladi, bular kor qilmasa — haqorat.' },
        { e: '4', t: 'Tayyor tabriklar', d: 'Chin dildan aytiladigan tilak o‘rnini tayyor stiker, rasm va emojilar egalladi.' },
        { e: '5', t: 'So‘z uvoli', d: 'Ma’nosiz, g‘iybat va ig‘voga to‘la izohlar — so‘zning isrofi.' },
      ],
      quote: { text: 'Munozarada ustun kelgan inson emas, balki befoyda tortishuvga kirishmagan odam g‘olibdir.', by: 'Durdona Alimova' },
    },
    {
      title: 'Yangi so‘zlar va ma’nosi',
      emoji: '📚',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['izn', 'biror ishni qilish uchun berilgan rozilik, ruxsat'],
          ['reallik', 'aniq mavjud bo‘lgan voqea-hodisa, haqiqat'],
          ['haqorat', 'kishining or-nomusini yerga uradigan so‘z, gap'],
          ['mot qilish', 'bahsda raqibini yengish'],
          ['fakt', 'xulosa chiqarishga asos bo‘ladigan dalil'],
          ['dahanaki jang', 'faqat so‘z bilan bo‘ladigan janjal, tortishuv'],
          ['qirpichoq bo‘lmoq', 'qattiq urishmoq, o‘chakishmoq'],
        ],
      },
    },
    {
      title: 'Ko‘chma ma’noli birikmalar',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Ba’zilar bir og‘iz mehrli kalomni {taroziga soladi|qizg‘anadi, ayaydi}.' },
          { s: 'Notanish odamlar monitor qarshisida {qirpichoq bo‘ladi|qattiq janjallashadi}.' },
          { s: 'Har kim sherigini {mot qilishga|bahsda yengishga} chiranadi.' },
          { s: 'Bunday izohlar — chinakamiga {so‘z uvoli|so‘zning isrofi}.' },
          { s: 'Fikr bildirish uchun munosib {minbar|joy, maydon} izlang.' },
        ],
      },
    },
    {
      title: 'Matnga qaysi sarlavha mos?',
      emoji: '🏷️',
      text: 'Matnning asosiy fikrini aks ettiruvchi sarlavhani tanlaymiz:',
      compare: {
        labels: ['Mos emas', 'Mos'],
        rows: [
          { bad: 'Raqibni mot qilish usullari', good: 'So‘z uvoli', why: 'Matn bahsda yutishni o‘rgatmaydi, aksincha, so‘zni isrof qilmaslikka chaqiradi.' },
          { bad: 'Fikr bildirish huquqi', good: 'Muloqot madaniyati', why: 'Huquq faqat boshlanishda tilga olinadi.' },
          { bad: 'Haqorat qilmang!', good: 'Virtual bahsda kim g‘olib?', why: 'Haqorat — matndagi masalalardan faqat biri.' },
        ],
      },
      memo: { e: '🧭', t: 'Matn turi', d: 'Bu — muhokama matni: muallif muammoni ko‘taradi, sababini tahlil qiladi va o‘z fikrini dalillaydi.' },
    },
    {
      title: 'Ko‘pnuqta nima uchun kerak?',
      emoji: '…',
      rule: 'Ko‘pnuqta fikr tugallanmaganini, matndan bir qism tushirib qoldirilganini yoki so‘zlovchi o‘ylanib qolganini bildiradi.',
      sents: {
        items: [
          { s: '{…|matndan parcha tushirildi} Har kim o‘z fikrini ifoda etish huquqiga ega.' },
          { s: 'Ammo nechun aqlimiz va qalbimiz har gapni bitishga izn berdi?{..|o‘ylanib qolish}' },
          { s: 'Qarabsizki, dahanaki jang{!|undov — hayrat}' },
        ],
      },
    },
    {
      title: 'Fikrni davom ettiramiz',
      emoji: '🧱',
      text: '«Muloqot imkoniyati — bizga berilgan ne’matlardan biri, chunki…» Gapni bog‘lovchilar yordamida davom ettiring.',
      sents: {
        items: [
          { s: 'Muloqot imkoniyati — bizga berilgan ne’matlardan biri, {chunki|sabab} u odamlarni yaqinlashtiradi.' },
          { s: 'Tarmoqda fikr bildirish oson, {biroq|zidlik} har bir so‘z uchun javob beramiz.' },
          { s: 'Haqoratli izoh yozmaymiz, {shuning uchun|natija} bahs janjalga aylanmaydi.' },
          { s: 'Tabrikni o‘z so‘zimiz {bilan|ko‘makchi} yozsak, u samimiyroq chiqadi.' },
        ],
      },
      examples: ['ammo', 'lekin', 'biroq', 'chunki', 'shuning uchun', 'va', 'hamda', 'yoki', 'bilan', 'uchun', 'kabi'],
    },
  ],

  /* ───────────── 3-dars. Audiomatn «Sun’iy intellekt» ───────────── */
  'ot7-3': [
    {
      title: 'Audiomatn: «Sun’iy intellekt»',
      emoji: '🤖',
      art: 'robot',
      text: 'Darslikdagi audiomatn RTM saytida hozircha yo‘q. Ustoz quyidagi matnni ovoz chiqarib o‘qiydi, o‘quvchilar tinglaydi.',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: '«YouTube»ni ochsangiz, sizga yoqadigan videolar o‘zi chiqib keladi. Buni biror xodim tanlamaydi — sizni «aqlli dastur», ya’ni sun’iy intellekt tanib oladi. U nimalarni izlaganingiz, qaysi videoni oxirigacha ko‘rganingizni eslab qoladi va shunga qarab yangisini taklif qiladi. Telefon yuzingizdan egasini taniydi, tarjimon dastur gapni boshqa tilga o‘giradi, ba’zi mamlakatlarda avtomobillar haydovchisiz yura boshladi. Ammo sun’iy intellekt odamdek o‘ylamaydi, his qilmaydi: u faqat juda ko‘p ma’lumotdan qonuniyat topadi. Kelajakda ayrim kasblar o‘zgaradi, ba’zilari kamayadi, lekin yangi kasblar ham paydo bo‘ladi.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Tinglab tushundingizmi?',
      emoji: '👂',
      cards: [
        { e: '🔍', t: 'Qanday taniydi?', d: 'Izlagan, ko‘rgan narsalaringizga qarab qiziqishingizni aniqlaydi.' },
        { e: '🧠', t: 'Ongi bormi?', d: 'Yo‘q. U o‘ylamaydi va his qilmaydi — ma’lumotdan qonuniyat topadi.' },
        { e: '📱', t: 'Qayerda bor?', d: 'Telefon, tarjimon dastur, ovozli yordamchi, navigator, «aqlli» avtomobil.' },
        { e: '👷', t: 'Kasblarga ta’siri', d: 'Bir xil, takroriy ishlar avtomatlashadi; yangi kasblar paydo bo‘ladi.' },
      ],
    },
    {
      title: 'To‘g‘ri fikrni aniqlang',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: '«YouTube»ning bir xodimi doim sizning qiziqishlaringiz bilan band bo‘ladi.', good: '«YouTube» sizni qiziqtirgan mavzudagi videolarni ko‘rsatadi.', why: 'Videolarni odam emas, dastur tanlaydi.' },
          { bad: 'Sun’iy intellekt odamdek haqiqiy ongga ega.', good: 'Sun’iy intellekt izlagan, ko‘rgan narsalaringizga qarab qiziqishingizni aniqlaydi.', why: 'U ma’lumot asosida ishlaydi.' },
          { bad: 'Sun’iy intellekt tufayli barcha kasblar yo‘qoladi.', good: 'Avtomobillar haydovchisiz, sun’iy intellekt orqali boshqarilishi mumkin.', why: '«Ayrim kasblar yo‘qolishi aniq» — bu taxmin, muhokama qilinadi.' },
        ],
      },
    },
    {
      title: 'Olinma so‘zlar imlosi',
      emoji: '✍️',
      rule: 'Boshqa tillardan o‘zlashgan so‘zlar talaffuziga qarab emas, adabiy imlo qoidasiga muvofiq yoziladi.',
      compare: {
        rows: [
          { bad: 'vidiyo', good: 'video' },
          { bad: 'kampyuter', good: 'kompyuter' },
          { bad: 'intelekt', good: 'intellekt', why: 'Ikkita l.' },
          { bad: 'aftomobil', good: 'avtomobil', why: '«f» eshitilsa ham «v» yoziladi.' },
          { bad: 'suhandon', good: 'suxandon' },
          { bad: 'xaydovchi', good: 'haydovchi' },
          { bad: 'tamirlovchi', good: 'ta’mirlovchi', why: 'Tutuq belgisi tushirilmaydi.' },
          { bad: 'xisobchi', good: 'hisobchi' },
          { bad: 'muzlatkich', good: 'muzlatgich', why: '-gich qo‘shimchasi.' },
        ],
      },
    },
    {
      title: 'Sun’iy intellekt: ijobiy va salbiy',
      emoji: '⚖️',
      table: {
        head: ['IJOBIY', 'SALBIY'],
        rows: [
          ['Ma’lumotni tez topadi va tarjima qiladi', 'Odam o‘zi o‘ylashga dangasa bo‘lib qolishi mumkin'],
          ['Shifokorga kasallikni erta aniqlashda yordam beradi', 'Noto‘g‘ri yoki soxta ma’lumot ham yaratishi mumkin'],
          ['Og‘ir va xavfli ishlarni bajaradi', 'Ayrim takroriy ishlar avtomatlashadi'],
          ['Ko‘zi ojiz odamlarga matnni o‘qib beradi', 'Shaxsiy ma’lumotlar xavfsizligi muammosi'],
        ],
      },
      memo: { e: '🗣️', t: 'Fikrni asoslang', d: '«Sun’iy intellekt insonlar kabi fikrlay olmaydi, chunki…» gapini misol bilan davom ettiring.' },
    },
    {
      title: 'Jumlani davom ettiramiz',
      emoji: '🧩',
      sents: {
        items: [
          { s: '«YouTube»da aqlli kompyuter bor, {chunki|sabab} u menga yoqadigan videolarni o‘zi topib beradi.' },
          { s: 'Sun’iy intellekt insonlar kabi fikrlay olmaydi, {chunki|sabab} uning his-tuyg‘usi yo‘q.' },
          { s: 'Sun’iy intellekt rivojlanishi bilan ayrim kasblar o‘zgarishi mumkin, {masalan|misol}, kassir yoki tarjimon kasbi.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. Ijtimoiy tarmoqlar (Facebook). 6-sinfni takrorlash ───────────── */
  'ot7-4': [
    {
      title: 'Ijtimoiy tarmoq: foyda va zarar',
      emoji: '⚖️',
      text: 'Darslikda ijtimoiy tarmoqlarning hayotimizdagi o‘rni ikki ustunda berilgan. Har biriga hayotdan misol keltiramiz.',
      table: {
        head: ['FOYDASI', 'XAVFI'],
        rows: [
          ['Izlash va muloqotda qulaylik', 'Tarmoqqa bog‘lanib qolish xavfi'],
          ['Axborotni oson topish va almashish', 'Ijtimoiy yakkalanish, baxtsizlik hissi'],
          ['O‘z-o‘zini rivojlantirish vositasi', 'O‘z hayotini boshqalarniki bilan taqqoslash, tushkunlik'],
          ['Biznes yuritishda beminnat yordamchi', 'Hasad tuyg‘usini uyg‘otadi'],
          ['Turli ijtimoiy aksiyalar o‘tkaziladi', 'Yomon his qilsak ham, yana unga qaytamiz'],
          ['Ijodkorlar uchun keng maydon', 'Virtual muloqot jonli muloqot o‘rnini bosmaydi'],
        ],
      },
    },
    {
      title: '«Facebook» haqida',
      emoji: '👥',
      facts: [
        { n: '2004', l: 'yilda talabalar uchun sayt sifatida ochilgan' },
        { n: '13+', l: 'yoshdan ro‘yxatdan o‘tish mumkin (sayt qoidasi)' },
        { n: '3 mlrd', l: 'dan ortiq oylik foydalanuvchi (taxminan)' },
      ],
      cards: [
        { e: '🎓', t: 'Qanday boshlangan?', d: 'AQShdagi Garvard universiteti talabasi Mark Sukerberg do‘stlari bilan birga yaratgan.' },
        { e: '🌍', t: 'Nega mashhur?', d: 'Do‘stlar sahifasi, guruhlar, yangiliklar tasmasi bir joyda.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Foydalanuvchilar soni har yili o‘zgaradi — aniq raqamni rasmiy manbadan tekshiring.' },
    },
    {
      title: 'Fikrni tartib bilan bayon qilamiz',
      emoji: '🪜',
      text: 'Ijtimoiy tarmoqdan foydalanish qoidalarini «birinchidan, ikkinchidan…» so‘zlari bilan tartiblaymiz:',
      sents: {
        items: [
          { s: '{Birinchidan,|kirish so‘z} tarmoqda kuniga ma’lum vaqtgina o‘tirish kerak.' },
          { s: '{Ikkinchidan,|kirish so‘z} shaxsiy ma’lumotlarni hech kimga bermaslik lozim.' },
          { s: '{Uchinchidan,|kirish so‘z} har qanday xabarni tekshirmasdan tarqatmaslik zarur.' },
          { s: '{Xullas,|xulosa} tarmoq yaxshi yordamchi, lekin hayotimiz xo‘jayini emas.' },
        ],
      },
      memo: { e: '✏️', d: 'Kirish so‘zlardan keyin vergul qo‘yiladi.' },
    },
    {
      title: '6-sinfdan eslaymiz: so‘z turkumlari',
      emoji: '🗂️',
      tree: {
        root: 'So‘z turkumlari',
        branches: [
          { e: '📦', t: 'Mustaqil so‘zlar', d: 'Lug‘aviy ma’noga ega, gap bo‘lagi bo‘ladi.', ex: ['ot: tarmoq', 'sifat: qulay', 'son: uch', 'olmosh: biz', 'fe’l: yozmoq', 'ravish: tez'] },
          { e: '🔩', t: 'Yordamchi so‘zlar', d: 'So‘z va gaplarni bog‘laydi, qo‘shimcha ma’no beradi.', ex: ['ko‘makchi: uchun', 'bog‘lovchi: va', 'yuklama: ham'] },
          { e: '✨', t: 'Alohida guruh', d: 'His-hayajon, munosabat, tovush-tasvir.', ex: ['undov: voy', 'modal: albatta', 'taqlid: taq-taq'] },
        ],
      },
    },
    {
      title: 'Gapdagi so‘zlarni aniqlaymiz',
      emoji: '🏷️',
      sents: {
        items: [
          { s: '{Biz|olmosh} {qiziqarli|sifat} {videolarni|ot} {tez|ravish} {topamiz|fe’l}.' },
          { s: 'Sinfimizda {uchta|son} kanal {va|bog‘lovchi} {bitta|son} guruh bor.' },
          { s: 'Do‘stim {uchun|ko‘makchi} tabrikni {albatta|modal} o‘zim yozaman.' },
          { s: '{Voy|undov}, telefon {jiring-jiring|taqlid} qilib qoldi!' },
        ],
      },
    },
    {
      title: 'Tilimiz qanchalar boy!',
      emoji: '☀️',
      poem: { lines: ['Oftob chiqdi, quyosh chiqdi, kun chiqdi,', 'Mehr-u shams-u xurshidi gardun chiqdi.'], author: 'Xalq og‘zaki ijodi' },
      morph: {
        title: 'Ikki satrda quyoshning 6 ta nomi',
        items: [
          { parts: [{ t: 'oftob', c: 'amber' }, { t: 'quyosh', c: 'orange' }, { t: 'kun', c: 'rose' }, { t: 'mehr', c: 'violet' }, { t: 'shams', c: 'blue' }, { t: 'xurshid', c: 'firuza' }] },
        ],
      },
      examples: ['osmon', 'falak', 'samo', 'charx', 'gardun', 'fazo', 'ko‘k'],
      memo: { e: '🌊', t: 'Nega sinonim ko‘p?', d: 'O‘zbek tiliga arab tilidan diniy va ilmiy atamalar, fors tilidan hunarmandlikka oid so‘zlar (dazmol, qog‘oz, jomadon) kirgan. Shu tufayli ma’nodosh so‘zlar ko‘paygan.' },
    },
    {
      title: '«Qoyil» so‘zining tarixi',
      emoji: '👏',
      text: 'Erkin Vohidov «So‘z latofati» kitobida yozishicha, «qoyil» aslida «so‘zlovchi», ya’ni gapga usta odam degani. Gapga ustani qoyil, ishga ustani omil deyishgan. Keyinchalik «qoyil» so‘zi «omil»ning o‘rnini ham egallagan.',
      morph: {
        items: [
          { parts: [{ t: 'qoyil', l: 'so‘zamol', c: 'blue' }, { t: '→', c: 'slate' }, { t: 'qoyil', l: 'har qanday usta', c: 'firuza' }] },
          { parts: [{ t: 'qoyil', c: 'blue' }, { t: 'maqom', c: 'amber' }, { t: '= qoyilmaqom', l: 'juda chiroyli bajarilgan', c: 'violet' }] },
        ],
      },
      examples: ['gapni qoyil qilmoq', 'birovga qoyil qolmoq', 'ishni qoyillatmoq'],
    },
  ],

  /* ───────────── 5-dars. Sohalarga oid so‘zlar. Fe’lning munosabat shakllari ───────────── */
  'ot7-5': [
    {
      title: 'Zamonamiz qahramonlari',
      emoji: '🏅',
      art: 'kasb',
      text: 'Har bir sohaning o‘z qahramoni bor. Ularning har biri bilan bog‘liq so‘zlar ham alohida.',
      cards: [
        { e: '🔬', t: 'Olim', d: 'tadqiqot, ixtiro, laboratoriya, tajriba, kashfiyot' },
        { e: '🥊', t: 'Sportchi', d: 'marra, medal, chempion, musobaqa, ring' },
        { e: '🌾', t: 'Dehqon', d: 'hosil, ekin, yer, suv, xirmon' },
        { e: '🛡️', t: 'Harbiy', d: 'sarhad, qasamyod, posbon, mudofaa' },
        { e: '🎙️', t: 'Jurnalist', d: 'xabar, intervyu, maqola, efir, muxbir' },
        { e: '🏛️', t: 'Siyosatchi', d: 'qonun, saylov, islohot, xalq vakili' },
      ],
    },
    {
      title: 'Qahramonni nima belgilaydi?',
      emoji: '🤔',
      steps: [
        { e: '💪', t: 'Fazilati', d: 'Mehnatsevarlik, halollik, jasorat, mehr.' },
        { e: '🏆', t: 'Ishi va natijasi', d: 'Yurtga, odamlarga keltirgan foydasi.' },
        { e: '🌱', t: 'Ibrati', d: 'Boshqalarni ortidan ergashtira olishi.' },
      ],
      doc: {
        title: 'Namuna: shifokor',
        text: 'Shifokorlar — salomatligimiz posbonlari. Ular bemorni bilimi bilan ham, mehri bilan ham davolaydi. Kasbiga sidqidildan yondashgan, mahoratini doim oshirib boradigan, kerak bo‘lsa, kasallikka qarshi kurashda o‘zini ayamaydigan shifokorni zamonamiz qahramoni deyish mumkin.',
        from: 'Darslikdagi namuna asosida',
      },
    },
    {
      title: 'Fe’lning munosabat shakllari',
      emoji: '🧭',
      rule: 'Fe’lning munosabat shakllari uning boshqa so‘zlar bilan bog‘lanishiga, so‘zlovchining maqsadini ifodalashga xizmat qiladi. Zamon, shaxs-son va -sa qo‘shimchalari munosabat shakllari sanaladi. Bu shakllarni olgan fe’l odatda gap oxirida (kesim vazifasida) keladi.',
      sents: {
        items: [
          { s: 'Asqar yana o‘z ishiga {qaytmoqchi|-moqchi: maqsad}.', d: 'So‘zlovchi Asqarning qaytish niyatida ekanini aytyapti.' },
          { s: 'Ukangga ayt: tezroq {kelsin|-sin: buyruq}.', d: 'So‘zlovchining buyrug‘i.' },
          { s: 'Qani edi, qizim ham baxtini {topsa|-sa: istak}.', d: '«Qani edi» istak ma’nosini kuchaytiradi.' },
        ],
      },
    },
    {
      title: 'Qo‘shimchalar ketma-ket keladi',
      emoji: '🧱',
      rule: 'Munosabat shakllari bir so‘zda ketma-ket kelishi ham, ko‘rsatkichsiz bo‘lishi ham mumkin.',
      morph: {
        items: [
          { parts: [{ t: 'chaqir', l: 'o‘zak', c: 'blue' }, { t: 'di', l: 'o‘tgan zamon', c: 'amber' }, { t: 'm', l: 'I shaxs, birlik', c: 'rose' }] },
          { parts: [{ t: 'ista', l: 'o‘zak', c: 'blue' }, { t: 'sa', l: 'shart-istak', c: 'violet' }, { t: 'm', l: 'I shaxs, birlik', c: 'rose' }] },
          { parts: [{ t: 'yoz', l: 'o‘zak', c: 'blue' }, { t: 'a', l: 'hozirgi-kelasi', c: 'firuza' }, { t: 'miz', l: 'I shaxs, ko‘plik', c: 'rose' }] },
          { parts: [{ t: 'yugur', l: 'buyruq, ko‘rsatkichsiz', c: 'orange' }] },
          { parts: [{ t: 'tanla', l: 'buyruq, ko‘rsatkichsiz', c: 'orange' }] },
        ],
      },
    },
    {
      title: 'Bitta fe’l — har xil ma’no',
      emoji: '🔀',
      text: '«Sportchi vatanimiz dovrug‘ini dunyoga …» gapiga turli shakllarni qo‘yib ko‘ramiz:',
      compare: {
        plain: true,
        labels: ['Shakl', 'Ma’nosi'],
        rows: [
          { bad: 'yoyadi', good: 'doimiy ish-harakat, III shaxs, birlik' },
          { bad: 'yoysin', good: 'buyruq-istak, III shaxs, birlik' },
          { bad: 'yoydi', good: 'o‘tgan zamon, III shaxs, birlik' },
          { bad: 'yoymoqda', good: 'hozirgi zamon, ayni paytda bo‘layotgan' },
          { bad: 'yoymoqchi', good: 'maqsad, niyat' },
          { bad: 'yoysa', good: 'shart yoki istak' },
        ],
      },
    },
    {
      title: 'Kesimni topamiz',
      emoji: '🎯',
      text: 'Har bir gapga kesim qo‘yib, uning shaklini aytamiz:',
      sents: {
        items: [
          { s: 'Olim katta ixtirolar qilib, odamlarning turmushini {yengillashtiradi|hozirgi-kelasi zamon}.' },
          { s: 'Dehqon dasturxonimizni to‘kin-sochin, yurtni boy {qilsin|buyruq-istak}.' },
          { s: 'Jurnalist odamlarga dunyodagi yangiliklarni {yetkazdi|o‘tgan zamon}.' },
          { s: 'Siyosatchi xalqni yagona maqsad sari olg‘a {boshlamoqda|hozirgi zamon}.' },
          { s: 'Harbiy Vatan sarhadlarini yovuz kuchlardan {qo‘riqlaydi|hozirgi-kelasi zamon}.' },
        ],
      },
    },
  ],
};
