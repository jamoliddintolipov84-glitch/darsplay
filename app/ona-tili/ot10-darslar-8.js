/* 10-sinf Ona tili — IX bob «Kino sanoati» (darslik: 149–169-betlar). */

export const OT10_D8 = {
  /* ───────────── 45-dars. Kino san’ati. Tire. Og‘zaki xulosa ───────────── */
  'ot10-45': [
    {
      title: 'Buyuklar so‘zlaganda',
      emoji: '🎬',
      cards: [
        { e: '🎥', t: 'Luis Bunuel', d: 'Kino — tuyg‘u, orzu va fikrni izohlashning eng yaxshi vositasi.' },
        { e: '🚪', t: 'Jak Tati', d: 'Film tomoshabin zalni tark etgandan keyin boshlansin.' },
        { e: '🕯️', t: 'Andrey Tarkovskiy', d: 'San’at insonning botiniy olamini eng nozik joyidan ushlaydi.' },
        { e: '🎭', t: 'Bahodir Yo‘ldoshev', d: 'Muhimi — olqish emas, tomoshabinning hamdardligi.' },
      ],
    },
    {
      title: 'Kino so‘zlari imlosi',
      emoji: '✏️',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'multifilm, multefilm', good: 'multfilm' },
          { bad: 'fotoaparat', good: 'fotoapparat' },
          { bad: 'senariy, sinariy', good: 'ssenariy' },
          { bad: 'proyektir, proektor', good: 'proyektor' },
        ],
      },
      memo: { d: '«Tushunmoq»ning ma’nodoshlari: anglamoq, fahmlamoq, idrok qilmoq, uqmoq, ilg‘amoq, farqiga bormoq.' },
    },
    {
      title: 'Kinodan hayotga',
      emoji: '🎞️',
      sents: {
        items: [
          { s: '«O‘g‘lim, ovqatingni ichmaysanmi?» {(«Mahallada duv-duv gap»)|film}' },
          { s: '«Birovning ustidan tuhmat qilish gunoh, tag‘in bilmadim!» {(«Shum bola»)|film}' },
          { s: '«Ishlamagan — tishlamaydi. O‘rgan, student!» {(L. Gayday)|film}' },
        ],
      },
      memo: { e: '🏆', d: 'Darslikdagi eng kassabop filmlar ro‘yxatida «Avatar» va «Titanik» (Jeyms Kemeron) bor. Reyting yillar o‘tib o‘zgaradi — so‘nggisini tekshiring.' },
    },
    {
      title: 'Og‘zaki nutqning xulosa qismi',
      emoji: '🏁',
      rule: 'Xulosa lo‘nda, ta’sirli hamda mazmundor bo‘lishi kerak. U fikr avvalida keltirilgan dalillar, faktlar, shaxsiy mulohazalar asosida hosil qilinadi va hukm mazmunida bo‘ladi.',
      sents: {
        items: [
          { s: '{Bir so‘z bilan aytganda|xulosa ochuvchi}, kino — zamonning ko‘zgusi.' },
          { s: '{Demak|xulosa ochuvchi}, yaxshi film tomoshabinni o‘ylantiradi.' },
          { s: '{Qissadan hissa shuki|xulosa ochuvchi}, ekran oldida vaqtni o‘lchab o‘tkazish kerak.' },
        ],
      },
    },
    {
      title: 'Tire (—)',
      emoji: '➖',
      tree: {
        root: 'Tire qayerda?',
        branches: [
          { e: '💬', t: 'Dialogda', ex: ['— Ertaga qaytasizmi, do‘stim? — Ha!'] },
          { e: '🗨️', t: 'Ko‘chirma gapdan keyin', ex: ['«Oddiylik — buyuklik belgisi», — deydi xalqimiz.'] },
          { e: '📋', t: 'Sanalgan har bir band boshida', ex: ['— «Sohibqiron» dramasi;'] },
          { e: '✂️', t: 'Kesim tushganda', ex: ['Mard bir o‘lar, nomard — ming.'] },
          { e: '⚖️', t: 'Tenglik, taqqoslashda', ex: ['O‘zbekiston — Qozog‘iston korxonasi'] },
        ],
      },
    },
  ],

  /* ───────────── 46-dars. «25-kadr». Muallif nuqtayi nazari ───────────── */
  'ot10-46': [
    {
      title: '«25-kadr» o‘zi nima?',
      emoji: '🎞️',
      text: 'Matnga ko‘ra, 1957-yilda amerikalik tadbirkor Jeyms Vikari film orasida ko‘zga ilg‘anmas tezlikda «Coca-cola iching», «Popkorn yeng» yozuvlarini ko‘rsatganini va savdo oshganini e’lon qilgan.',
      memo: { e: '🔎', t: 'Diqqat', d: 'Keyinchalik Vikarining o‘zi bu «tajriba» uydirma ekanini tan olgan. Olimlar «25-kadr»ning kuchli ta’siri isbotlanmagan, deb hisoblaydi.' },
    },
    {
      title: 'Yangi so‘zlar',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Bugun biz axborot {xurujlari|hujumlari} davrida yashayapmiz.' },
          { s: 'Yashirin reklama {ongosti|ong ilg‘amaydigan} jarayonlarga ta’sir qiladi.' },
          { s: 'Odam {g‘ayriixtiyoriy|beixtiyor} ravishda mahsulotni sotib oladi.' },
          { s: '{Proyektor|tasvirni ekranga uzatuvchi asbob} soniyasiga 24 {kadr|kinotasmadagi bitta tasvir} ko‘rsatadi.' },
        ],
      },
    },
    {
      title: 'Muallif nuqtayi nazariga baho berish',
      emoji: '⚖️',
      rule: 'Xulosaga kelishdan avval fikrning xolis yoki noxolis, ko‘p tomonlama yoki biryoqlama, obyektiv yoki subyektiv ekanini aniqlash lozim. Fikr faqat salbiy yoki faqat ijobiy bo‘lsa, u biryoqlama, noxolis bo‘lib qoladi. Tanganing ikki tomoni bor.',
      compare: {
        plain: true,
        labels: ['✅ Xolis matn', '⚠️ Biryoqlama matn'],
        rows: [
          { bad: 'Dalil va manba ko‘rsatiladi', good: 'Manbasiz da’volar' },
          { bad: 'Qarshi fikr ham tilga olinadi', good: 'Faqat bir tomon' },
          { bad: 'Vazmin, aniq so‘zlar', good: '«Hammasi», «aksariyati», kuchli his-hayajon' },
        ],
      },
    },
    {
      title: 'Adashtiruvchi so‘zlar',
      emoji: '👂',
      sents: {
        items: [
          { s: 'Qiyinchiliklarda {toblangan|chiniqqan} yigit. Quyoshda {tovlangan|yaltiragan} ipak.' },
          { s: '{Asil|eng sifatli} kiyimlardan oling. Hujjatning {asl|dastlabki, haqiqiy} nusxasi.' },
        ],
      },
    },
  ],

  /* ───────────── 47-dars. Seriallar. Qo‘shtirnoq. Yozma xulosa ───────────── */
  'ot10-47': [
    {
      title: '«Seriallar va biz»',
      emoji: '📺',
      text: 'Kinoshunos Otabek Tillayev maqolasidan:',
      steps: [
        { e: '📄', t: 'Oppoq qog‘oz', d: 'Bolalar ekranda ko‘rganini hayotiga ko‘chiradi.' },
        { e: '⏸️', t: 'Eng qiziq joyda', d: 'Qism to‘xtaydi — tomoshabin keyingisini intiq kutadi.' },
        { e: '🌙', t: 'Uyqusiz tunlar', d: 'Ketma-ket qismlarni tunlari ko‘ruvchilar ko‘paygan.' },
        { e: '🎭', t: 'Yashirin g‘oyalar', d: 'Ba’zi seriallar mafkuraviy g‘oyalarni targ‘ib qiladi.' },
      ],
    },
    {
      title: 'Faktlar va baho',
      emoji: '📊',
      facts: [
        { n: '~45', l: 'sutka yiliga — kuniga 3 soat TV' },
        { n: '9 yil', l: '75 yillik umrdan ekran oldida' },
      ],
      memo: { e: '🧮', d: 'Tekshiramiz: 3 soat × 365 = 1095 soat ≈ 45,6 sutka. Muallif fikri xolismi? Fakt bor, lekin faqat salbiy tomon ko‘rsatilgan.' },
    },
    {
      title: 'Qo‘shtirnoq « »',
      emoji: '❝',
      tree: {
        root: 'Qo‘shtirnoq qayerda?',
        branches: [
          { e: '🗨️', t: 'Ko‘chirma gap', ex: ['«Apil-tapil qilingan ishning umri qisqa», — degan Sa’diy.'] },
          { e: '😏', t: 'Ko‘chma ma’no, kesatiq', ex: ['qamoq bilan «taqdirlandi»', 'g‘oyalar «eksport» qilinadi'] },
          { e: '📚', t: 'Asar, gazeta, jurnal nomi', ex: ['«Ma’rifat» gazetasi', '«Lison ut-tayr»'] },
          { e: '📜', t: 'Qonun, farmon nomi', ex: ['«Ta’lim to‘g‘risida»gi Qonun'] },
        ],
      },
    },
    {
      title: 'Qo‘shtirnoqni tiklaymiz',
      emoji: '🩹',
      compare: {
        labels: ['Qo‘shtirnoqsiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Gyote shunday degan: Donishmandlik faqat haqiqatdadir.', good: 'Gyote shunday degan: «Donishmandlik faqat haqiqatdadir».' },
          { bad: 'Jajji akademik jurnali ko‘p mushtariyga ega.', good: '«Jajji akademik» jurnali ko‘p mushtariyga ega.' },
          { bad: 'Ta’lim to‘g‘risidagi qonun', good: '«Ta’lim to‘g‘risida»gi Qonun' },
        ],
      },
    },
    {
      title: 'Yozma matnning xulosa qismi',
      emoji: '🏁',
      rule: 'Matnning eng muhim qismi xulosasidir. Xulosa kirish qismidagi mavzu zarurati, asosiy qismdagi dalil va mulohazalar asosida chiqariladi. Odatda umumlashma, taklif, tavsiya yoki yechim sifatida bayon etiladi.',
      compare: {
        plain: true,
        labels: ['Xulosa shakli', 'Namuna'],
        rows: [
          { bad: 'Umumlashma', good: 'Seriallar — vaqt o‘g‘risi bo‘lishi mumkin.' },
          { bad: 'Tavsiya', good: 'Kuniga bir qismdan ortiq ko‘rmaslik kerak.' },
          { bad: 'Yechim', good: 'Oilaviy tomosha vaqtini belgilash foydali.' },
        ],
      },
      memo: { e: '🧩', t: 'Mantiq vaqti', d: 'Deyl Karnegi: «U bir lahza davom etadi, lekin xotirada abadiy qoladi; hadya qilgan kambag‘allashmaydi...» Javob: tabassum.' },
    },
  ],

  /* ───────────── 48-dars. Bahs odobi. Nuqtali vergul ───────────── */
  'ot10-48': [
    {
      title: 'Bahslashish odobi',
      emoji: '🗣️',
      rule: 'Bahs — muayyan mavzu yuzasidan shaxsiy mulohazalar, qarashlarni himoya qilish, dalillash, ochib berish jarayoni. Bahsni tortishuvga, dahanaki janjalga aylantirib yubormaslik kerak.',
      steps: [
        { e: '🙏', t: 'Hurmat', d: 'Raqib tarafni hurmat qiling.' },
        { e: '🧘', t: 'Hissiyot', d: 'Ovozni ko‘tarmang, nim tabassum bilan gapiring.' },
        { e: '✂️', t: 'Qisqa', d: 'Qisqa va mazmundor fikr.' },
        { e: '👂', t: 'Tinglash', d: 'Raqibni bo‘lmang, oxirigacha eshiting.' },
        { e: '🔄', t: 'Dalildan foydalanish', d: 'Raqib dalilini unga qarshi ishlating.' },
      ],
    },
    {
      title: 'Bahs: seriallar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['1-guruh: salbiy ta’sir', '2-guruh: ijobiy ta’sir'],
        rows: [
          { bad: 'Vaqtni o‘g‘irlaydi, uyquni buzadi', good: 'Tarix va madaniyat bilan tanishtiradi' },
          { bad: 'Yot g‘oyalarni singdiradi', good: 'Oila bilan birga dam olish imkoni' },
          { bad: 'Bolalar zo‘ravonlikni takrorlaydi', good: 'Til o‘rganishga yordam beradi' },
        ],
      },
    },
    {
      title: 'Nuqtali vergul (;)',
      emoji: '⁏',
      tree: {
        root: 'Nuqtali vergul qayerda?',
        branches: [
          { e: '📋', t: 'Reja, qaror, qonun bandlarida', d: 'Oxirgi banddan tashqari.', ex: ['— fuqarolarning teng huquqliligi;', '— inson huquqlarining ustuvorligi.'] },
          { e: '🧺', t: 'Uyushiq bo‘lak guruhlari orasida', ex: ['qovun, handalak; olma, o‘rik, shaftoli'] },
          { e: '⚖️', t: 'Qiyoslangan sodda gaplar orasida', ex: ['Yaxshini yomon dema, olishing bo‘lsa ham; yomonni yaxshi dema, yaqining bo‘lsa ham.'] },
        ],
      },
    },
    {
      title: 'Adashtiruvchi so‘zlar',
      emoji: '👂',
      sents: {
        items: [
          { s: '{Yondosh|yonma-yon turgan} uylar. Masalaga ilmiy {yondashuv|nuqtayi nazar}.' },
          { s: 'Buqa {naq|xuddi} arslondek o‘kirdi. Biz faqat {naqd|pul bilan} savdo qilamiz.' },
        ],
      },
    },
  ],

  /* ───────────── 49-dars. Film va badiiy asar. Ikki nuqta ───────────── */
  'ot10-49': [
    {
      title: 'Film va badiiy asar',
      emoji: '📖',
      compare: {
        plain: true,
        labels: ['📚 Kitob', '🎬 Film'],
        rows: [
          { bad: 'Tasavvur o‘quvchining o‘zida', good: 'Tayyor tasvir, musiqa, aktyor' },
          { bad: 'Qahramon ichki dunyosi batafsil', good: 'Voqealar qisqartiriladi' },
          { bad: 'Asta, o‘ylab o‘qiladi', good: '1,5–2 soatda ko‘riladi' },
        ],
      },
      steps: [
        { e: '📌', t: 'Ikki tushuncha', d: '«Film» va «badiiy asar»ni izohlang.' },
        { e: '💡', t: 'Misol', d: 'Masalan, «O‘tkan kunlar» kitobi va filmi.' },
        { e: '📏', t: 'Hajm', d: 'Esse: 120–150 so‘z.' },
      ],
    },
    {
      title: 'Ikki nuqta (:)',
      emoji: '➗',
      tree: {
        root: 'Ikki nuqta qayerda?',
        branches: [
          { e: '📋', t: 'Reja, mavzu so‘zlaridan keyin', ex: ['Mavzu: Inson va tabiat'] },
          { e: '🗨️', t: 'Ko‘chirma gapdan oldin', ex: ['Imom Buxoriy degan: «Ilmdan o‘zga najot yo‘q».'] },
          { e: '⚽', t: 'Sport hisobida', ex: ['«Nasaf» — «Paxtakor» 2 : 2'] },
          { e: '💬', t: 'Izohli bog‘lovchisiz qo‘shma gapda', ex: ['Abror qizni tanidi: u qo‘shni do‘konda ishlardi.'] },
        ],
      },
    },
    {
      title: 'Ikki nuqtani qo‘yamiz (48.2)',
      emoji: '✏️',
      compare: {
        labels: ['Belgisiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Kurashda bir qonun bor polvon mag‘lub bo‘lsa, taqdirga tan beradi.', good: 'Kurashda bir qonun bor: polvon mag‘lub bo‘lsa, taqdirga tan beradi.' },
          { bad: 'Abror qizni darrov tanidi u qo‘shni do‘konda ishlar edi.', good: 'Abror qizni darrov tanidi: u qo‘shni do‘konda ishlar edi.' },
          { bad: '«Neftchi» va «Navbahor» o‘rtasida hisob ochilmadi — 0 0.', good: '... hisob ochilmadi — 0 : 0.' },
        ],
      },
      memo: { e: '🧳', t: 'So‘zlar safari: TOBAKI', d: 'Tobada (tovada) pishgan taom — tobaki. So‘z Rossiyaga borib «tabaka» bo‘lib qaytdi, biz esa o‘z so‘zimizni tanimay qoldik. (E. Vohidov)' },
    },
  ],

  /* ───────────── 50-dars. Mustahkamlash ───────────── */
  'ot10-50': [
    {
      title: 'Qaysi belgi?',
      emoji: '✒️',
      sents: {
        items: [
          { s: 'Mavzu{:|ikki nuqta} Inson va kino' },
          { s: 'Bozordan olma, anor{;|nuqtali vergul} piyoz, sabzi{;|nuqtali vergul} guruch, mosh olib kel.' },
          { s: '{—|tire} Ertaga kinoga boramizmi? {—|tire} Albatta!' },
          { s: '{«O‘tkan kunlar»|qo‘shtirnoq} romani ekranlashtirilgan.' },
          { s: 'Mard bir o‘lar, nomard {—|tire} ming.' },
          { s: 'Qanday ajoyib film{!|undov}' },
        ],
      },
    },
    {
      title: 'Matn qismlari',
      emoji: '🧱',
      compare: {
        plain: true,
        labels: ['Qism', 'Nima bo‘ladi?'],
        rows: [
          { bad: '🚪 Kirish (1–2 xatboshi)', good: 'Mavzu, ahamiyati, zarurati' },
          { bad: '🧱 Asosiy qism (~beshdan uch)', good: 'Faktlar, dalillar, mulohazalar' },
          { bad: '🏁 Xulosa (lo‘nda)', good: 'Umumlashma, taklif, tavsiya, yechim' },
        ],
      },
    },
    {
      title: 'Tavsiya yozing',
      emoji: '📈',
      text: 'Sanjarbek filmlar do‘konini ijaraga oldi va sentabrda ish boshlamoqchi. Do‘konda o‘tgan yilgi savdo statistikasi (darslikdagi diagrammalar) bor. Unga qanday filmlarni sotishni tavsiya qilasiz?',
      steps: [
        { e: '📊', t: 'Diagrammani o‘qing', d: 'Qaysi janr va qaysi oylarda ko‘p sotilgan?' },
        { e: '💡', t: 'Tavsiya', d: '«Sizga ... tavsiya qilaman, chunki ...»' },
        { e: '✍️', t: 'Shakl', d: 'Izchil, savodli, tavsiya shaklida.' },
      ],
      memo: { e: '🎥', t: 'Loyiha', d: 'Ta’tilda telefon bilan qisqa film oling va sinfdoshlarga ko‘rsating.' },
    },
  ],

  /* ───────────── 3-CHSB ───────────── */
  'ot10-chsb3': [
    {
      title: '3-CHSB: III chorak yakuni',
      emoji: '📋',
      text: 'Zamon va nisbat qo‘shimchalari, imlo, ma’no ko‘chishi va tinish belgilari bo‘yicha summativ baholash (40 ball).',
      steps: [
        { e: '🔬', t: 'VII bob', d: 'Zamon va nisbat uslubiyati; qo‘shib, ajratib, chiziqcha bilan yozish.' },
        { e: '💰', t: 'VIII bob', d: 'Ma’no ko‘chishi, varvarizm, subyektiv shakllar, matn qismlari; nuqta, so‘roq, undov.' },
        { e: '🎬', t: 'IX bob', d: 'Tire, qo‘shtirnoq, nuqtali vergul, ikki nuqta; muallif nuqtayi nazari, bahs.' },
      ],
    },
    {
      title: 'Tez takrorlash',
      emoji: '⚡',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: '«Kitobni o‘tirib o‘qiladi» — xatosi?', good: 'Majhul nisbat -ni bilan bog‘lanmaydi' },
          { bad: '«To‘qson beshdan quying» — ko‘chish turi?', good: 'Metonimiya' },
          { bad: 'qip + qizil', good: 'qip-qizil' },
          { bad: '«Nasaf» — «Paxtakor» 2 ? 2', good: 'Ikki nuqta: 2 : 2' },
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
          ['2', 'Tinish belgilarini qo‘yish', '8'],
          ['3', 'Qo‘shib, ajratib, chiziqcha bilan yozish', '8'],
          ['4', 'Varvarizmni almashtirish', '6'],
          ['5', 'Qisqa matn: kirish, asosiy qism, xulosa', '8'],
        ],
      },
      memo: { d: 'Ustoz topshiriqlarni o‘zgartirishi mumkin.' },
    },
  ],

  /* ───────────── 3-CHSB tahlili ───────────── */
  'ot10-chsb3-tahlil': [
    {
      title: 'Xatolar ustida ishlash',
      emoji: '🌱',
      quote: { text: 'Har bir bugungi xato ertangi kunning foydasidir.', by: 'Jek Ma' },
      steps: [
        { e: '1', t: 'Xatoni toping' },
        { e: '2', t: 'Sababini aniqlang' },
        { e: '3', t: 'To‘g‘risini yozing' },
        { e: '4', t: 'Xulosa: «Keyingi safar...»' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'harkuni, hechkim', good: 'har kuni, hech kim' },
          { bad: 'qip qizil, kundan-kun', good: 'qip-qizil, kundan kun' },
          { bad: 'qo‘llaniladi, aytilinadi', good: 'qo‘llanadi, aytiladi' },
          { bad: 'Ma’rifat gazetasi', good: '«Ma’rifat» gazetasi' },
          { bad: 'vorota, uspet qilmoq', good: 'darvoza, ulgurmoq' },
        ],
      },
    },
  ],
};
