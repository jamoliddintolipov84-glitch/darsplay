/* 6-sinf Ona tili — 91–100-darslar (darslik: «Ona tili 6», RTM, 2022, 161–173-betlar; 94 — 5-BSB, darslikda yo‘q).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D10 = {
  /* ───────────── 91-dars. Reklama, e’lon matni. Sabab va maqsad ravishlari ───────────── */
  'ot6-91': [
    {
      title: 'Reklama va e’lon matni',
      emoji: '📣',
      text: 'Reklama mahsulot yoki xizmatni tanitadi, xaridorni chorlaydi. E’lon esa biror voqea, tadbir yoki ehtiyoj haqida xabar beradi. Ikkalasi ham qisqa, aniq va xatosiz bo‘lishi kerak.',
      compare: {
        plain: true,
        labels: ['Reklama', 'E’lon'],
        rows: [
          { bad: 'mahsulotni maqtaydi', good: 'xabar beradi' },
          { bad: 'bo‘rttiruvchi so‘zlar, shior', good: 'aniq sana, joy, vaqt' },
          { bad: '«Tatib ko‘ring!»', good: '«Majlis 15-dekabr soat 15:00 da»' },
        ],
      },
    },
    {
      title: 'E’lon tuzilishi',
      emoji: '🗂️',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'E’LON, DIQQAT!, TAKLIFNOMA' },
        { e: '2', t: 'Nima?', d: 'Tadbir yoki xabar mazmuni' },
        { e: '3', t: 'Qachon? Qayerda?', d: 'Sana, vaqt, joy' },
        { e: '4', t: 'Kimga?', d: 'Kimlar uchun mo‘ljallangan' },
        { e: '5', t: 'Murojaat', d: 'Telefon yoki mas’ul shaxs (rasmiy raqam)' },
      ],
      memo: { e: '🔒', t: 'Ehtiyot', d: 'O‘quvchilar e’lonida shaxsiy telefon raqami va uy manzilini yozmang — maktab yoki ustoz ma’lumotini bering.' },
    },
    {
      title: 'Sabab va maqsad ravishlari',
      emoji: '🎯',
      rule: 'Harakatning nima sababdan bajarilganini bildiruvchi ravishlar sabab ravishlari (noiloj, noilojlikdan, bekordan bekorga, ilojsizlikdan), nima maqsadda bajarilganini bildiruvchilar maqsad ravishlari (ataylab, atayin, jo‘rttaga, qasddan) deyiladi.',
      compare: {
        plain: true,
        labels: ['Sabab ravishi — nima sababdan?', 'Maqsad ravishi — nima maqsadda?'],
        rows: [
          { bad: 'noiloj qaytdi', good: 'ataylab kechikdi' },
          { bad: 'bekordan bekorga xafa bo‘ldi', good: 'jo‘rttaga yashirdi' },
          { bad: 'ilojsizlikdan rozi bo‘ldi', good: 'qasddan aytmadi' },
        ],
      },
    },
    {
      title: 'Ravishni toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Yomg‘ir yog‘gani uchun sayohat {noiloj|sabab ravishi} qoldirildi.' },
          { s: 'Do‘konchi narxni {ataylab|maqsad ravishi} yirik harflarda yozdi.' },
          { s: 'U {bekordan bekorga|sabab ravishi} xavotir oldi.' },
          { s: 'Banner {jo‘rttaga|maqsad ravishi} yo‘l chetiga ilindi.' },
        ],
      },
    },
    {
      title: 'Reklama va e’lon yozamiz',
      emoji: '✍️',
      mission: { t: 'Ikki matn', d: 'Sinf tadbiri (kitob ko‘rgazmasi yoki hashar) uchun e’lon va maktab bufeti uchun qisqa reklama yozing. Reklamada bitta maqsad ravishi, e’londa sana va joy bo‘lsin. Imloni tekshiring.', sec: 600 },
    },
  ],

  /* ───────────── 92-dars. Tahlil va tahrir soati ───────────── */
  'ot6-92': [
    {
      title: '«Reklamalardagi xatolar»',
      emoji: '📝',
      text: 'Shu paytgacha o‘rganganlaringiz asosida «Reklamalardagi xatolar» mavzusida matn yozamiz, so‘ng uni tahlil va tahrir qilamiz (162-bet).',
      steps: [
        { e: '1', t: 'Kirish', d: 'Nima uchun bu mavzuda gapirish kerak?' },
        { e: '2', t: 'Asosiy qism (a)', d: 'Reklamalardagi xatolar va misollar.' },
        { e: '3', t: 'Asosiy qism (b)', d: 'Davlat tiliga e’tibor holati, misollar.' },
        { e: '4', t: 'Xulosa', d: 'Umumlashma va shaxsiy fikr.' },
      ],
    },
    {
      title: 'Tahrir belgilari',
      emoji: '✏️',
      table: {
        head: ['Belgi', 'Ma’nosi'],
        rows: [
          ['—— (ustidan chizish)', 'ortiqcha so‘zni olib tashlash'],
          ['∧', 'so‘z yoki harf qo‘shish'],
          ['¶ yoki //', 'yangi xatboshi'],
          ['to‘lqinli chiziq', 'uslubiy xato'],
          ['to‘g‘ri chiziq', 'imlo xatosi'],
        ],
      },
      memo: { e: 'ℹ️', t: 'Taxminiy', d: 'Tahrir belgilari ustozga qarab farq qilishi mumkin — sinfda kelishib oling.' },
    },
    {
      title: 'Xatoni toping',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Remont telefonov', good: 'Telefon ta’miri', why: 'Davlat tilida yozish.' },
          { bad: 'Somsalar issig‘', good: 'Issiq somsalar', why: 'Imlo va so‘z tartibi.' },
          { bad: 'Arzon narxda sotiladi!!!', good: 'Arzon narxda!', why: 'Ortiqcha belgi va takror.' },
          { bad: 'Kiyimla 50% chegirmada', good: 'Kiyimlarga 50% chegirma', why: 'Harf tushishi, kelishik.' },
        ],
      },
    },
    {
      title: 'Tahrir tartibi',
      emoji: '🔁',
      list: ['matnni ovoz chiqarib o‘qing;', 'imlo xatolarini belgilang;', 'tinish belgilarini tekshiring;', 'takror so‘zlarni ma’nodosh bilan almashtiring;', 'xatboshilar to‘g‘ri ajratilganini tekshiring;', 'matnni toza holda qayta ko‘chiring.'],
    },
    {
      title: 'Juftlikda tahrir',
      emoji: '🤝',
      mission: { t: 'Partadosh muharrir', d: 'Matnlaringizni almashing. Partadoshingiz matnidan 3 ta xatoni belgilang va bitta yaxshi jihatini yozing. So‘ng o‘z matningizni ustoz va partadosh tavsiyasi asosida qayta ko‘chiring.', sec: 900 },
    },
  ],

  /* ───────────── 93-dars. Mustahkamlash ───────────── */
  'ot6-93': [
    {
      title: 'Mustahkamlash',
      emoji: '🔁',
      cards: [
        { e: '🪧', t: 'Peshlavha', d: 'davlat tilida, xatosiz' },
        { e: '📣', t: 'Reklama tili', d: 'bo‘rttirish, da’vat, shior' },
        { e: '📋', t: 'E’lon', d: 'nima, qachon, qayerda, kimga' },
        { e: '🎯', t: 'Ravishlar', d: 'sabab va maqsad ravishlari' },
      ],
    },
    {
      title: '«Birikma yasaymiz» o‘yini',
      emoji: '🧩',
      text: 'Bir kishi bo‘rttiruvchi sifat aytadi, partadoshi unga mos ot topadi.',
      table: {
        head: ['Sifat', 'Mos ot'],
        rows: [
          ['lazzatli', 'sharbat'],
          ['yumshoq', 'non'],
          ['qulay', 'mebel'],
          ['tezkor', 'yetkazib berish'],
          ['shinam', 'oshxona'],
        ],
      },
    },
    {
      title: 'Takrorlash',
      emoji: '❓',
      reveal: [
        { q: 'Peshlavhadagi 3 xil xato?', a: 'Talaffuz bo‘yicha yozish, lotin harfida ruscha so‘z, sheva so‘zi.' },
        { q: 'Yaxshi banner talablari?', a: 'Jalb qiluvchi sarlavha, ajralib turuvchi so‘zlar, qisqa va yetarli ma’lumot, kamida bitta taklif.' },
        { q: 'Maqsad ravishiga misol?', a: 'ataylab, atayin, jo‘rttaga, qasddan.' },
        { q: 'Reklama nimadan paydo bo‘lgan?', a: 'Savdodagi raqobatdan.' },
      ],
    },
    {
      title: 'Xatoni tuzating',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Dukon', good: 'Do‘kon', why: 'Talaffuz bo‘yicha yozilgan.' },
          { bad: 'Produkti', good: 'Oziq-ovqat', why: 'Lotin harfida ruscha so‘z.' },
          { bad: 'Kelila!', good: 'Marhamat, keling!', why: 'Sheva so‘zi.' },
          { bad: 'Jo‘rtaga', good: 'jo‘rttaga', why: 'Imlo: ikki t.' },
        ],
      },
    },
    {
      title: 'Oziq-ovqat do‘koni banneri',
      emoji: '🛒',
      mission: { t: 'Guruh banneri', d: 'Oziq-ovqat do‘koni uchun qog‘ozda banner tayyorlang: nom, shior, 2 ta bo‘rttiruvchi so‘z, 1 ta da’vat, 1 ta taklif. Boshqa guruh imlo va davlat tiliga rioyani tekshiradi.', sec: 900 },
    },
  ],

  /* ───────────── 94-dars. 5-BSB ───────────── */
  'ot6-94': [
    {
      title: '5-BSB. «Mana endi ayting-chi?!»',
      emoji: '🏁',
      text: '«Mendeleyev elementlari», «Yong‘in xavfsizligi», «Hadislar hikmati», «Sayyohlarga gidlik», «Peshtoqdagi bitiklar» bo‘limlari bo‘yicha savol va topshiriqlar.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '10', l: 'ball — 10 ta savol' },
        { n: '8', l: 'ball — 4 ta topshiriq' },
        { n: '7', l: 'ball — reklama yoki e’lon matni' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilishi darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: '1-qism. Savollar (ustoz uchun)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«Soat» so‘zining xalqaro qisqartmasi?', 'h'],
          ['2', '«10 kg + dan» qanday yoziladi?', '10 kg dan'],
          ['3', 'Yong‘in xizmati raqami?', '101'],
          ['4', '«Aytib yubordi»da ko‘makchi fe’l?', 'yubordi'],
          ['5', 'Ko‘chirma gap qanday belgiga olinadi?', 'qo‘shtirnoq'],
          ['6', '«Abu» so‘zining ma’nosi?', 'falonchining otasi'],
          ['7', '«To‘rtinchi» qanday son?', 'tartib son'],
          ['8', 'Rasadxonani kim qurdirgan?', 'Mirzo Ulug‘bek'],
          ['9', '«Produkti» o‘rniga nima yoziladi?', 'Oziq-ovqat'],
          ['10', '«Jo‘rttaga» qanday ravish?', 'maqsad ravishi'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['«Ustoz dedi Kitob do‘st» gapini ikki qolipda to‘g‘ri yozing.', '2'],
          ['«o‘qimoq» fe’lini 2 xil ko‘makchi fe’l bilan qo‘llab, ma’nosini ayting.', '2'],
          ['3 ta ma’nodosh juftlik yozing (olim, tarix, g‘alati).', '2'],
          ['«Dukon», «Remont obuvi» yozuvlarini tuzating.', '2'],
        ],
      },
    },
    {
      title: '3-qism. Ijodiy ish',
      emoji: '✍️',
      text: 'Bittasini tanlang (7 ball):',
      list: ['Maktab kutubxonasi uchun reklama banneri matni (shior, da’vat, taklif)', 'Sinf ekskursiyasi haqida e’lon (sana, joy, vaqt, kimlar uchun)', 'Sayyohlar uchun Samarqand haqida 6–8 gaplik gid matni'],
    },
    {
      title: 'Mezon (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Qism', 'Javob / mezon'],
        rows: [
          { bad: 'Ko‘chirma gap', good: 'Ustoz dedi: «Kitob — do‘st». / «Kitob — do‘st», – dedi ustoz.' },
          { bad: '«O‘qimoq»', good: 'o‘qib chiqdi — tugallanish; o‘qib berdi — birov uchun.' },
          { bad: 'Ma’nodoshlar', good: 'olim — alloma; tarix — o‘tmish; g‘alati — g‘aroyib.' },
          { bad: 'Tuzatish', good: 'Do‘kon; Poyabzal ta’miri.' },
          { bad: 'Ijodiy ish (7)', good: 'talablar — 3, savodxonlik — 3, ijodkorlik — 1.' },
        ],
      },
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '23–25 — a’lo; 18–22 — yaxshi; 13–17 — qoniqarli; 0–12 — qayta ishlash kerak.' },
    },
  ],

  /* ───────────── 95-dars. Minorayi kalon. Mundarija ───────────── */
  'ot6-95': [
    {
      title: 'Minorayi kalon',
      emoji: '🗼',
      text: 'Yangi bo‘lim: Buxoro tarixi, milliy-madaniy yodgorliklar va kitob bilan ishlash.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Buxoro tarixi • yodgorliklar • mundarijadan foydalanish • kitob tanlash • mutolaa ko‘nikmalari • ravish.' },
    },
    {
      title: 'Mundarija va ko‘rsatkich',
      emoji: '📑',
      compare: {
        plain: true,
        labels: ['Mundarija', 'Ko‘rsatkich'],
        rows: [
          { bad: 'boblar va mavzular ro‘yxati', good: 'ism, joy, atamalar ro‘yxati' },
          { bad: 'mavzu qaysi sahifadan boshlanadi', good: 'so‘z qaysi sahifalarda tilga olingan' },
          { bad: 'kitob boshida yoki oxirida', good: 'kitob oxirida, alifbo tartibida' },
        ],
      },
    },
    {
      title: 'Buxoro haqidagi kitob mundarijasi',
      emoji: '📖',
      table: {
        head: ['Mavzu', 'Sahifa'],
        rows: [
          ['Buxoro qayerda joylashgan?', '4'],
          ['Shaharning yoshi haqida', '6'],
          ['Somoniylar davrida', '16'],
          ['Temuriylar davrida', '48'],
          ['Tarixiy arxitektura yodgorliklari', '109'],
          ['Manbalar', '121'],
        ],
      },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      reveal: [
        { q: 'Bidun haqida qaysi sahifada o‘qish mumkin?', a: '9-sahifada (ko‘rsatkichdan).' },
        { q: 'Minorayi Kalon qaysi sahifalarda?', a: '109 va 114-sahifalarda.' },
        { q: 'Arab tili haqida qaysi mavzularda o‘qiymiz?', a: '12, 37, 90-sahifalar: Arablar fathidan so‘ng, Mo‘g‘ullar davrida, Hozirgi kunda.' },
        { q: '121-sahifada nima bor?', a: 'Manbalar — foydalanilgan kitoblar ro‘yxati.' },
      ],
    },
    {
      title: 'Kitobni ko‘rib chiqish',
      emoji: '👀',
      steps: [
        { e: '1', t: 'Muqova', d: 'Nomini o‘qing, rasmga qarang, mazmunini taxmin qiling.' },
        { e: '2', t: 'Mundarija', d: 'Qanday boblar borligini ko‘ring.' },
        { e: '3', t: 'Varaqlash', d: 'Rasm, infografika, sarlavhalarga ko‘z yugurting.' },
        { e: '4', t: 'Qaror', d: 'O‘qish yoki olish kerakmi?' },
      ],
      memo: { e: '💡', t: 'Ko‘rib chiqish', d: 'Barcha matnni o‘qimasdan, kitobni tezda ko‘zdan kechirish. Kutubxonada kerakli kitobni tez topishga yordam beradi.' },
    },
    {
      title: 'Kitob tanlash',
      emoji: '✍️',
      mission: { t: 'Ommabop kitob', d: 'Guruhlar sinf kutubxonasidan bitta ommabop kitobni ko‘rib chiqadi: nomi, mundarijadagi 3 bob, ko‘rsatkich bormi, bitta qiziq ma’lumot. 1 daqiqada sinfga «sotib oling» taqdimoti qiladi.', sec: 600 },
    },
  ],

  /* ───────────── 96-dars. «Minorayi Kalon» matni. Ravish ───────────── */
  'ot6-96': [
    {
      title: '«Minorayi Kalon»',
      emoji: '🗼',
      text: 'Matn (166-bet, damda.uz ma’lumotlari asosida — bayon). Buxoroning hukmdori Arslonxon Qoraxoniy sahrodagi karvonlar adashmasligi uchun baland inshoot qurishni rejalashtirib, Usta Baqo loyihasini ma’qullagan. Minora 1127-yilda qurib bitkazilgan. Qorishmaga tuya suti, tuxum, uzum shirasi kabi narsalar qo‘shilgani uni mustahkam qilgan.',
      facts: [
        { n: '1127', l: 'qurib bitkazilgan yil' },
        { n: '47,5 m', l: 'balandligi (10 m yer ostida, darslik ma’lumoti)' },
        { n: '105', l: 'pog‘onali zina' },
        { n: '16', l: 'darcha — eng yuqorida' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Minoraning balandligi manbalarda turlicha (taxminan 46–48 m) beriladi.' },
    },
    {
      title: 'Minoraning vazifalari',
      emoji: '🧭',
      cards: [
        { e: '🕌', t: 'Azon', d: 'Odamlarni namozga chorlash.' },
        { e: '🏮', t: 'Mayoq', d: 'Kechasi tepada sham yoqilib, karvonlarga yo‘l ko‘rsatilgan.' },
        { e: '👁️', t: 'Kuzatish', d: 'Darchalardan shahar atrofi kuzatilgan.' },
      ],
      memo: { e: '💡', t: 'So‘z tarixi', d: '«Minora» so‘zi arabchada «mayoq» ma’nosini bildiradi; «kalon» — forscha «katta».' },
    },
    {
      title: 'Ravish nima?',
      emoji: '📌',
      rule: 'Harakat-holatning bajarilish tarzi, payti, o‘rni, daraja-miqdori yoki maqsad-sababini ko‘rsatuvchi so‘zlar ravish deyiladi.',
      ruleLabel: 'Qoida (darslik, 167-bet)',
      table: {
        head: ['Turi', 'So‘roq', 'Misol'],
        rows: [
          ['tarz', 'qanday?', 'tez, astoydil, yayov'],
          ['payt', 'qachon?', 'yaqinda, hozir, dastlab'],
          ['o‘rin', 'qayerga/qayerda/qayerdan?', 'u yoqqa, shu yerda, uzoqdan'],
          ['miqdor-daraja', 'qancha? qay darajada?', 'ko‘p, ozgina, juda, sal'],
          ['sabab', 'nima sababdan?', 'noiloj, bekordan bekorga'],
          ['maqsad', 'nima maqsadda?', 'ataylab, jo‘rttaga'],
        ],
      },
    },
    {
      title: 'Ravish imlosi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'bir-oz', good: 'biroz', why: 'Qo‘shib yoziladi.' },
          { bad: 'birmabir', good: 'birma-bir', why: 'Juft/takror ravish chiziqcha bilan.' },
          { bad: 'qishinyozin', good: 'qishin-yozin', why: 'Chiziqcha bilan.' },
          { bad: 'hechvaqt', good: 'hech vaqt', why: '«hech» ajratib yoziladi.' },
          { bad: 'har-doim', good: 'har doim', why: '«har» ajratib yoziladi.' },
        ],
      },
    },
    {
      title: 'Fe’l + ravish jadvali',
      emoji: '📋',
      table: {
        head: ['Fe’l', 'Tarz', 'Payt', 'O‘rin', 'Miqdor', 'Maqsad-sabab'],
        rows: [
          ['yugurmoq', 'tez', 'hozir', 'olg‘a', 'sal', 'atayin'],
          ['uxlamoq', 'jim', 'hamisha', 'ichkarida', 'oz', 'noiloj'],
          ['kelmoq', 'piyoda', 'yaqinda', 'uzoqdan', 'arang', 'tasodifan'],
          ['aytmoq', 'birma-bir', 'to‘satdan', 'u yerda', 'biroz', 'jo‘rttaga'],
        ],
      },
    },
    {
      title: 'Minora haqida',
      emoji: '✍️',
      mission: { t: 'Ravishli tasvir', d: 'Minorayi Kalon haqida 5–6 gap yozing: qachon qurilgan, qanday ko‘rinadi, kechasi nima vazifani bajargan. Har gapda bitta ravish ishlating va uning turini qavsda yozing.', sec: 480 },
    },
  ],

  /* ───────────── 97-dars. Matn tinglash ───────────── */
  'ot6-97': [
    {
      title: 'Minorayi Kalon haqida audiomatn',
      emoji: '🎧',
      text: 'Audiomatnni ikki marta tinglaymiz (168-bet). Birinchisida umumiy mazmunni, ikkinchisida aniq javoblarni yozib olamiz.',
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz darslikdan o‘qib beradi yoki QR orqali eshittiradi.' },
    },
    {
      title: 'Tinglash savollari',
      emoji: '❓',
      list: ['Minorayi Kalonga nechta bomba (snaryad) tekkan?', 'Minora qaysi masjidga odamlarni chorlash uchun ishlatilgan?', 'Minoraning muhandisi kim?', 'Minoraning yer ostidagi qismi necha metr?', 'Eng yuqorisiga chiqish uchun nechta zina bosib o‘tiladi?', '1960-yilda minorani kim ta’mirlagan?', 'Qaysi yillarda ta’mirlash ishlari olib borilgan?'],
      memo: { e: '📝', t: 'Eslatma', d: 'Javoblarni audiomatndan oling. Matndan ma’lum javoblar: muhandis — Usta Baqo; yer osti — 10 m; zina — 105 pog‘ona.' },
    },
    {
      title: 'Ravish qo‘shib o‘qiymiz',
      emoji: '🧩',
      text: 'So‘zlar: ko‘plab, yuqoridan, birdan, bemalol.',
      sents: {
        items: [
          { s: 'Bu ulug‘ inshoot bilan bog‘liq {ko‘plab|miqdor} afsonalar keltirilgan.' },
          { s: 'Poydevorni tiklagan usta {birdan|tarz} g‘oyib bo‘lgan.' },
          { s: 'Darchalar orqali atrofni {bemalol|tarz} kuzatish mumkin.' },
          { s: 'Minora {yuqoridan|o‘rin} kuzatish uchun xizmat qilgan.' },
        ],
      },
    },
    {
      title: 'Ma’lumot ro‘yxati',
      emoji: '🗒️',
      table: {
        head: ['Nima?', 'Ma’lumot'],
        rows: [
          ['Qayerda?', 'Buxoro'],
          ['Kim qurdirgan?', 'Arslonxon Qoraxoniy'],
          ['Me’mori', 'Usta Baqo'],
          ['Qachon?', '1124–1127-yillar'],
          ['Vazifasi', 'azon, mayoq, kuzatish'],
          ['Hozir', 'sayyohlar ziyorat qiladigan me’moriy obida'],
        ],
      },
    },
    {
      title: 'Xattaxtaga',
      emoji: '✍️',
      mission: { t: 'Qisqa faktlar', d: 'Har bir o‘quvchi audiomatndan bitta yangi ma’lumotni qisqa shaklda (5–7 so‘z) xattaxtaga yozadi. Sinf birgalikda takroriy faktlarni o‘chirib, «Minora pasporti»ni tuzadi.', sec: 480 },
    },
  ],

  /* ───────────── 98-dars. Nutq so‘zlash. Monologik nutq ───────────── */
  'ot6-98': [
    {
      title: 'Monologik nutq',
      emoji: '🎤',
      rule: 'Monologik nutq — bir kishining tinglovchilarga qaratilgan izchil nutqi (ma’ruza, taqdimot, gid nutqi). Dialogdan farqli, unda bir kishi so‘zlaydi, boshqalar tinglaydi.',
      compare: {
        plain: true,
        labels: ['Monolog', 'Dialog'],
        rows: [
          { bad: 'bir kishi so‘zlaydi', good: 'ikki va undan ortiq kishi' },
          { bad: 'oldindan tayyorlanadi', good: 'ko‘pincha jonli suhbat' },
          { bad: 'izchil reja asosida', good: 'savol-javob tarzida' },
        ],
      },
    },
    {
      title: 'Nutq rejasi',
      emoji: '🗂️',
      table: {
        head: ['Qism va savol', 'Javob'],
        rows: [
          ['1. Joylashuvi — qayerda?', 'Buxoro shahrida'],
          ['2. Tarixi — kim, qachon qurdirgan?', 'Arslonxon Qoraxoniy, 1124–1127'],
          ['3. Me’morchiligi — balandligi, bezaklari?', '47,5 m; naqshinkor halqalar, kufiy yozuvlar'],
          ['4. Hozir — nima vazifada?', 'sayyohlar tomosha qiladigan obida'],
        ],
      },
    },
    {
      title: 'Nutq qoidalari',
      emoji: '📋',
      list: ['nutq nima haqida ekanini qisqa va lo‘nda ayting;', 'har bir qismni alohida ta’kid bilan boshlang;', 'zamonni to‘g‘ri ishlating;', 'qiziqarli (kulgili emas) ma’lumot bering;', 'shiftga, polga emas — tinglovchilarga qarang.'],
    },
    {
      title: 'Tinglovchi odobi',
      emoji: '👂',
      cards: [
        { e: '🤫', t: 'Shovqin qilmang', d: 'Nutqni hurmat bilan tinglang.' },
        { e: '✋', t: 'Bo‘lmang', d: 'So‘zlovchining gapini kesmang.' },
        { e: '📝', t: 'Yozib oling', d: 'Nutqdagi ravishlarni qayd qiling.' },
      ],
    },
    {
      title: 'Guruh nutqi',
      emoji: '✍️',
      mission: { t: '«Minorayi Kalon» nutqi', d: 'Guruh mavzuni 4 qismga bo‘ladi, har kim bir qismni 30–40 soniyada so‘zlaydi. Oldin guruhda mashq qiling. Tinglovchilar har nutqdan 2 ta ravishni yozib, o‘qib beradi.', sec: 900 },
    },
  ],

  /* ───────────── 99-dars. Buyuk ipak yo‘li. Xarita ───────────── */
  'ot6-99': [
    {
      title: 'Buyuk ipak yo‘li',
      emoji: '🐫',
      text: 'Yangi bo‘lim. Buyuk ipak yo‘li — Xitoyni Markaziy Osiyo orqali O‘rta dengiz mamlakatlari bilan bog‘lagan qadimiy savdo yo‘llari tarmog‘i.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Yo‘lning tarixiy, ijtimoiy-madaniy ahamiyati • ravishlarni aniqlash • matnlarni qiyoslash • matn uslubi • imlo.' },
    },
    {
      title: 'Yo‘l qaysi hududlardan o‘tgan?',
      emoji: '🗺️',
      steps: [
        { e: '1', t: 'Xitoy', d: 'ipak vatani' },
        { e: '2', t: 'Markaziy Osiyo', d: 'Farg‘ona, Samarqand, Buxoro, Xiva' },
        { e: '3', t: 'Eron', d: 'Fors hududlari' },
        { e: '4', t: 'Yaqin Sharq', d: 'Bag‘dod, Damashq' },
        { e: '5', t: 'O‘rta dengiz', d: 'Konstantinopol, Yevropa' },
      ],
      memo: { e: '📖', t: 'Xarita', d: 'Darslikdagi xaritaga (170–171-betlar) qarab, yo‘l O‘zbekistonga qaysi 3 yo‘nalishdan kirganini toping.' },
    },
    {
      title: 'Nega «ipak» yo‘li?',
      emoji: '🧵',
      reveal: [
        { q: 'Nega yo‘l shunday atalgan?', a: 'Eng qimmatli va keng tarqalgan mahsulot — xitoy ipagi bo‘lgan.' },
        { q: 'Yo‘l yana nimaga ta’sir qilgan?', a: 'Fan, din, san’at, tillar, texnologiyalar almashinuviga.' },
        { q: 'Nega savdogarlar tuyani tanlagan?', a: 'Tuya issiq qumda yura oladi, uzoq vaqt suvsiz chidaydi, ko‘p yuk ko‘taradi.' },
      ],
    },
    {
      title: 'Audiomatn savollari',
      emoji: '🎧',
      list: ['Savdoning to‘xtashiga qanday voqea sabab bo‘lgan?', 'Nega Gobi sahrosi va Pomir tog‘lari eng qiyin nuqtalar?', 'Qora o‘lat qanday tarqalgan?', 'Samarqandning mashhurligi nimada?', 'Nega eng ko‘p tarqalgan mahsulot ipak bo‘lgan?'],
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz o‘qib beradi yoki QR orqali eshittiradi.' },
    },
    {
      title: 'Ravishlar bilan',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Karvonlar {sekin-asta|tarz} sahrodan o‘tgan.' },
          { s: 'Savdogarlar {uzoqdan|o‘rin} ipak olib kelgan.' },
          { s: 'Yo‘l {ko‘p|miqdor} asrlar davomida ishlagan.' },
          { s: '{Keyinroq|payt} u Sharq va G‘arbni bog‘ladi.' },
        ],
      },
    },
    {
      title: 'Karvon yo‘li',
      emoji: '✍️',
      mission: { t: 'Gaplarni davom ettiring', d: 'Xaritadan foydalanib yozing: «Savdo karvonlari O‘zbekiston hududiga 3 ta yo‘nalish orqali kirib kelgan. Birinchisi — …». Har gapda bitta ravish bo‘lsin.', sec: 480 },
    },
  ],

  /* ───────────── 100-dars. Sardobalar. Matn o‘qish ───────────── */
  'ot6-100': [
    {
      title: 'Sahrodagi suv sirlari',
      emoji: '💧',
      text: 'Matn (172–173-betlar, daryo.uz — bayon). Buyuk ipak yo‘lining katta qismi cho‘ldan o‘tgan. Eng katta muammo — suv yo‘qligi. Savdogarlar ko‘p suv olmagan, chunki idishlar yukning o‘rnini egallardi. Ular yo‘l bo‘yidagi sardobalardan suv olgan.',
      facts: [
        { n: '12–15 km', l: 'har shu masofada sardoba (darslik)' },
        { n: '150–200', l: 'tuyali karvonni suv bilan ta’minlagan' },
        { n: 'mil. av. II asr', l: 'yo‘l paydo bo‘lgan davr' },
      ],
    },
    {
      title: 'Sardoba qanday tuzilgan?',
      emoji: '🏛️',
      cards: [
        { e: '⛺', t: 'Tashqi ko‘rinish', d: 'Toshdan ishlangan kichik chodirga o‘xshash gumbaz, tuynuklari bor.' },
        { e: '⬇️', t: 'Yer osti', d: 'Yarmidan ko‘pi yerga ko‘milgan, suvgacha zinadan tushilgan.' },
        { e: '🌬️', t: 'Tuynuklar', d: 'Ichkarida havo aylanib turgan, salqinlik saqlangan.' },
        { e: '💧', t: 'Suv', d: 'Salqin, musaffo suv quduq tubiga yig‘ilgan.' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Matnda suv havodagi namlikdan yig‘ilgani aytiladi. Ko‘pchilik tarixchilar sardobalar asosan yomg‘ir, qor va sizot suvlarini to‘plaganini ta’kidlaydi; havodan suv olish haqidagi fikr bahsli.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      reveal: [
        { q: 'Sayyohlarning asosiy muammosi?', a: 'Yo‘lning katta qismida suv yo‘qligi.' },
        { q: 'Nega ko‘p suv olib yurishmagan?', a: 'Katta suv idishlari boshqa yuklarning o‘rnini egallardi.' },
        { q: 'Nega sardoba «noyob muhandislik inshooti»?', a: 'Cho‘lning o‘rtasida doimo salqin suv saqlay olgan.' },
        { q: 'Matnga qanday sarlavha qo‘yish mumkin?', a: 'Masalan: «Sahro qudug‘i», «Karvonlarning hayot manbai».' },
      ],
    },
    {
      title: 'Matnlarni qiyoslash',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['«Adabiyot» darsligidagi matnlar', 'Minorayi Kalon, Ipak yo‘li matnlari'],
        rows: [
          { bad: 'badiiy uslub', good: 'ilmiy-ommabop uslub' },
          { bad: 'his-tuyg‘u, obraz', good: 'fakt, raqam, ma’lumot' },
          { bad: 'ko‘chma ma’noli so‘zlar ko‘p', good: 'atamalar ko‘p' },
        ],
      },
    },
    {
      title: 'Matn yozish talablari',
      emoji: '✍️',
      list: ['jadvaldan foydalaning;', 'har bir xatboshida yangi fikr bering;', 'xatboshilarga sarlavha qo‘ying;', 'fe’llarga mos ravishlardan foydalaning.'],
      mission: { t: 'Ipak yo‘lining O‘zbekiston tarmog‘i', d: '3 xatboshili matn yozing (shaharlar, mahsulotlar, sardoba va karvonsaroylar). So‘ng partadosh imlo xatolarini, ravishlarni va xatboshilarni tekshiradi.', sec: 900 },
    },
  ],
};
