/* 6-sinf Ona tili — 121–130-darslar (darslik: «Ona tili 6», RTM, 2022, 203–215-betlar; 123 — 6-BSB, darslikda yo‘q).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. Siyosiy mavzular betaraf, faqat tushuntirish tarzida. */

export const OT6_D13 = {
  /* ───────────── 121-dars. Test topshiriqlari. Audiomatn tahlili ───────────── */
  'ot6-121': [
    {
      title: 'Parlament haqida audiomatn',
      emoji: '🎧',
      text: 'Audiomatnni ikki marta tinglaymiz (203–204-betlar): birinchisida mazmunni, ikkinchisida test javoblarini belgilaymiz.',
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz darslikdan o‘qib beradi yoki QR orqali eshittiradi.' },
    },
    {
      title: 'Test savollari',
      emoji: '📝',
      reveal: [
        { q: 'Germaniya parlamenti qanday nomlanadi?', a: 'Bundestag.' },
        { q: 'Erkinlikning buyuk xartiyasi (Angliya, 1215) qirolga nimani taqiqlagan?', a: 'Kengash ruxsatisiz yangi soliq joriy qilishni.' },
        { q: '«Parlamentning asosiy vazifasi — qonunni prezidentga tasdiqlatish» — to‘g‘rimi?', a: 'Noto‘g‘ri — asosiy vazifasi qonun chiqarish, xalq manfaatini ifodalash.' },
        { q: 'O‘zbekistonda hokimiyat necha turga ajratiladi?', a: '3 ta: qonun chiqaruvchi, ijro etuvchi, sud.' },
        { q: 'Qonunlar qayerda ishlab chiqiladi?', a: 'Quyi palatada — Qonunchilik palatasida.' },
      ],
    },
    {
      title: 'Kim nima qiladi? (darslik bo‘yicha)',
      emoji: '🗂️',
      table: {
        head: ['Vazifa', 'Organ'],
        rows: [
          ['Qonun chiqaruvchi hokimiyatni amalga oshiradi', 'Oliy Majlis'],
          ['Yuqori va quyi palatalardan iborat', 'Oliy Majlis'],
          ['Ijro etuvchi hokimiyatni amalga oshiradi', 'Vazirlar Mahkamasi'],
          ['Qonunlar va farmonlar ijrosini ta’minlaydi', 'Vazirlar Mahkamasi'],
          ['Saylov natijasiga ko‘ra vazifasiga kirishadi, qasamyod qiladi', 'Prezident'],
          ['Saylanmaydi, tayinlanadi', 'Vazirlar Mahkamasi'],
        ],
      },
      memo: { e: '📖', t: 'Diqqat', d: 'Ayrim vakolat va muddatlar 2023-yilgi Konstitutsiyada o‘zgargan bo‘lishi mumkin — amaldagi matndan tekshiring.' },
    },
    {
      title: 'Bosh harfmi, kichikmi?',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Bosh harf bilan', 'Kichik harf bilan'],
        rows: [
          { bad: 'Bundestag, Seym, Reyxstag', good: 'rais, vazir, oqsoqol' },
          { bad: 'Oliy Majlis', good: 'qonun, hokimiyat' },
          { bad: 'Rim', good: 'hukumat' },
          { bad: 'Prezident (lavozim nomi sifatida)', good: 'parlament (turdosh)' },
        ],
      },
    },
    {
      title: 'Tinglash ko‘nikmasi',
      emoji: '✍️',
      mission: { t: 'Test tuzamiz', d: 'Audiomatn va 202-betdagi infografika asosida juftlikda 3 ta test savoli (4 javobli) tuzing. Boshqa juftlik yechadi. Savollarda davlat organlari nomini to‘g‘ri yozing.', sec: 600 },
    },
  ],

  /* ───────────── 122-dars. Qisqartma otlar. «Davlatning boshlig‘i kim?» ───────────── */
  'ot6-122': [
    {
      title: 'Qisqartma otlar',
      emoji: '🔤',
      rule: 'Tarkibli nomlarning ilk harfidan iborat qisqartmalar bosh harf bilan yoziladi: AQSH, BMT, AES. Qisqartma tarkibida bo‘g‘inga teng qism bo‘lsa, uning birinchi harfigina bosh harf bilan yoziladi: ToshDTU.',
      ruleLabel: 'Qoida (darslik, 205-bet)',
      table: {
        head: ['Qisqartma', 'To‘liq nomi'],
        rows: [
          ['AQSH', 'Amerika Qo‘shma Shtatlari'],
          ['BMT', 'Birlashgan Millatlar Tashkiloti'],
          ['AES', 'atom elektr stansiyasi'],
          ['OTM', 'oliy ta’lim muassasasi'],
          ['VM', 'Vazirlar Mahkamasi'],
          ['FVV', 'Favqulodda vaziyatlar vazirligi'],
          ['ToshDTU', 'Toshkent davlat texnika universiteti'],
        ],
      },
    },
    {
      title: 'Qisqartma imlosi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Aqsh', good: 'AQSH', why: 'Ilk harflardan — hammasi bosh harf.' },
          { bad: 'TOSHDTU', good: 'ToshDTU', why: 'Bo‘g‘in qism — faqat birinchi harfi bosh.' },
          { bad: 'BMT ning', good: 'BMTning', why: 'Qo‘shimcha qo‘shib yoziladi.' },
          { bad: 'aes', good: 'AES', why: 'Bosh harflar bilan.' },
        ],
      },
    },
    {
      title: '«Davlatning boshlig‘i kim?»',
      emoji: '🏛️',
      text: 'Hoshimjon Ayoziy maqolasi (205–206-betlar, bayon). Muallif savol-javob orqali fikr yuritadi: davlat qonunlar orqali boshqariladi; qonunlarni parlament ishlab chiqadi, Prezident imzolaydi; parlament a’zolarini ham, Prezidentni ham xalq saylaydi. Shundan muallif xulosa qiladi: xalq o‘zi saylagan vakillar orqali davlatni boshqaradi — bu demokratik boshqaruv.',
      compare: {
        plain: true,
        labels: ['Demokratik boshqaruv', 'Monarxiya (masalan)'],
        rows: [
          { bad: 'rahbarlarni xalq saylaydi', good: 'hokimiyat meros orqali o‘tadi' },
          { bad: 'xalq boshqaruvda qatnashadi', good: 'xalq bevosita qatnashmaydi' },
        ],
      },
    },
    {
      title: 'Muallif fikrini tahlil qilamiz',
      emoji: '🔍',
      reveal: [
        { q: 'Muallif qanday usuldan foydalangan?', a: 'Savol-javob — o‘quvchini bosqichma-bosqich xulosaga olib boradi.' },
        { q: 'Muallifning asosiy fikri?', a: 'Xalq o‘zi saylagan vakillar orqali davlatni boshqaradi.' },
        { q: 'Uchala organni kim boshqaradi deyilgan?', a: 'Prezident, Oliy Majlis va Vazirlar Mahkamasi birgalikda boshqaradi; ularni xalq saylaydi yoki xalq saylaganlar tayinlaydi.' },
      ],
    },
    {
      title: 'Sinf majlisi',
      emoji: '✍️',
      mission: { t: '«Sinf qoidalari»', d: '«Maktab qoidalari» asosida «Sinf qoidalari»ni yozing va qo‘l ko‘tarib ovoz berish yo‘li bilan tasdiqlang. So‘ng 6 ta xalqaro tashkilot nomini qisqartma shaklida to‘g‘ri yozing.', sec: 720 },
    },
  ],

  /* ───────────── 123-dars. 6-BSB (50 ball) ───────────── */
  'ot6-123': [
    {
      title: '6-BSB. Savol va topshiriqlar (50 ball)',
      emoji: '🏁',
      text: '«Miniatyura», «Oqsaroyga bitilgan hikmat», «Konstitutsiya – bosh qomusimiz», «Davlatni kim boshqaradi?» bo‘limlari bo‘yicha.',
      facts: [
        { n: '50', l: 'ball — jami' },
        { n: '20', l: 'ball — 10 savol × 2' },
        { n: '15', l: 'ball — 5 topshiriq × 3' },
        { n: '15', l: 'ball — murojaat xati' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilishi darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: '1-qism. Savollar (ustoz uchun)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«Sahhof» kim?', 'muqovasoz'],
          ['2', '«Kuta-kuta» qanday fe’l?', 'takroriy'],
          ['3', '«Vov-vov» qanday taqlid?', 'tovushga'],
          ['4', '«Jiringla» qanday yasalgan?', 'jiring + -la'],
          ['5', 'Badiiy uslub belgisi?', 'tasviriy vositalar'],
          ['6', 'Soliq to‘lash — huquqmi, burchmi?', 'burch'],
          ['7', 'Qonun yaratishning birinchi bosqichi?', 'ehtiyojni aniqlash'],
          ['8', '«O‘qiymiz» qaysi shaxs-son?', 'I shaxs ko‘plik'],
          ['9', '«Bosh vazir»da qaysi so‘z bosh harf bilan?', 'birinchisi'],
          ['10', '«ToshDTU»da nega «osh» kichik?', 'bo‘g‘in qism'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['4 ta fe’lni tuzilishiga ko‘ra turini ayting: yelib-yugurdi, xizmat qildi, uxlab qoldi, ochdi.', '3'],
          ['2 ta gapga mos taqlid so‘z qo‘shing.', '3'],
          ['Badiiy gapni oddiy uslubga aylantiring.', '3'],
          ['3 ta huquq va 3 ta burchni yozing.', '3'],
          ['oliy majlis, birlashgan millatlar tashkiloti, bosh vazir, aqsh — to‘g‘ri yozing.', '3'],
        ],
      },
    },
    {
      title: '3-qism. Murojaat xati',
      emoji: '✉️',
      text: 'Hokimga yoki maktab direktoriga rasmiy uslubda murojaat xati yozing (15 ball): muammo, taklif, yakun.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Rasmiy uslub, murojaat va yakun', '4'],
          ['Muammo aniq, taklif asosli', '5'],
          ['Imlo va tinish belgilari', '4'],
          ['Bosh harflar va qisqartmalar to‘g‘ri', '2'],
        ],
      },
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Javob'],
        rows: [
          { bad: 'Fe’l turlari', good: 'juft; qo‘shma; ko‘makchi fe’lli; sodda.' },
          { bad: 'Imlo', good: 'Oliy Majlis; Birlashgan Millatlar Tashkiloti; Bosh vazir; AQSH.' },
          { bad: 'Huquq/burch', good: 'Huquq: yashash, bilim olish, kasb tanlash. Burch: soliq, qonunga rioya, merosni asrash.' },
        ],
      },
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '45–50 — a’lo; 35–44 — yaxshi; 25–34 — qoniqarli; 0–24 — qayta ishlash kerak.' },
    },
  ],

  /* ───────────── 124-dars. Tasviriy matn ustida ishlash ───────────── */
  'ot6-124': [
    {
      title: 'Rasmga qarab taxmin',
      emoji: '🖼️',
      text: 'Darslikdagi rasmga (207-bet) qarang. Unda nima tasvirlangan bo‘lishi mumkin? Taxminlaringizni ayting.',
      list: ['Ehtimol, bu ...', 'Menimcha, rasmda ...', 'Balki, ular ...', 'Rasmdan ko‘rinib turibdiki, ...'],
    },
    {
      title: 'Murojaatda qanday ma’lumot so‘raladi?',
      emoji: '📋',
      table: {
        head: ['Ma’lumot', 'Nima uchun?'],
        rows: [
          ['ism-familiya', 'kim murojaat qilganini bilish'],
          ['manzil', 'javob yuborish, hududni aniqlash'],
          ['telefon yoki elektron pochta', 'bog‘lanish'],
          ['murojaat mazmuni', 'muammoni tushunish'],
        ],
      },
      memo: { e: '🔒', t: 'Xavfsizlik', d: 'Shaxsiy ma’lumotlarni faqat rasmiy davlat saytlari va idoralarga beriladi; notanish saytlar va odamlarga bermang. Rasmiy murojaatni kattalar bilan birga yuboring.' },
    },
    {
      title: 'Tasviriy matn',
      emoji: '🎨',
      rule: 'Tasviriy matnda narsa, joy yoki voqeaning belgilari (rangi, shakli, holati, kayfiyat) sifatlar, o‘xshatishlar va ravishlar bilan ko‘rsatiladi.',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Tasviriy'],
        rows: [
          { bad: 'Maktabga mehmon keldi.', good: 'Chiroyli bezatilgan maktab hovlisiga hurmatli mehmon kirib keldi.' },
          { bad: 'Bolalar xursand.', good: 'Bolalarning ko‘zlari quvonchdan chaqnab turardi.' },
        ],
      },
    },
    {
      title: 'Tasavvur qiling',
      emoji: '🎤',
      text: 'Maktabingizga davlat rahbari tashrif buyurdi va siz u bilan suhbatlashish imkoniyatiga egasiz.',
      steps: [
        { e: '1', t: 'Murojaat', d: 'Hurmat bilan salomlashish, o‘zini tanishtirish.' },
        { e: '2', t: 'Savollar', d: 'Ta’lim, sport, kitob, ekologiya haqida.' },
        { e: '3', t: 'Takliflar', d: 'Aniq va asosli taklif.' },
        { e: '4', t: 'Yakun', d: 'Minnatdorlik bildirish.' },
      ],
    },
    {
      title: 'Matn yaratamiz',
      emoji: '✍️',
      mission: { t: '«Unutilmas uchrashuv»', d: 'Yuqoridagi vaziyat asosida 7–8 gaplik tasviriy matn yozing: joy, odamlar, kayfiyat, savolingiz va taklifingiz. Kamida 3 ta sifat va 2 ta ravish ishlating.', sec: 720 },
    },
  ],

  /* ───────────── 125-dars. Taxmin va takliflar yozish ───────────── */
  'ot6-125': [
    {
      title: 'Taxmin va taklif',
      emoji: '💡',
      compare: {
        plain: true,
        labels: ['Taxmin bildiruvchi', 'Taklif bildiruvchi'],
        rows: [
          { bad: 'ehtimol, balki', good: 'taklif qilaman' },
          { bad: 'menimcha, nazarimda', good: 'maqsadga muvofiq bo‘lardi' },
          { bad: 'shekilli, chamasi', good: '...ni so‘rayman' },
          { bad: 'bo‘lsa kerak', good: '...ni tashkil etish lozim' },
        ],
      },
    },
    {
      title: 'Murojaat xati tuzilishi',
      emoji: '✉️',
      steps: [
        { e: '1', t: 'Murojaat', d: '«Hurmatli ...!»' },
        { e: '2', t: 'O‘zini tanishtirish', d: 'Ism, maktab, sinf.' },
        { e: '3', t: 'Muammo', d: 'Aniq, dalil bilan.' },
        { e: '4', t: 'Taklif', d: 'Yechim yoki qonunchilikka havola.' },
        { e: '5', t: 'Yakun', d: 'Minnatdorlik, sana, imzo.' },
      ],
      memo: { e: '💡', t: 'Uslub', d: 'Rasmiy uslubda, xushmuomala, qisqa va aniq. Hisbelgi va so‘zlashuv so‘zlari ishlatilmaydi.' },
    },
    {
      title: 'Davlat organlariga murojaat yo‘llari',
      emoji: '🌐',
      text: 'Darslikdagi rasmiy veb-sayt rasmiga (207-bet) qarang va savollarga javob bering.',
      list: ['Saytning qanday sahifalari bor?', 'Murojaat yo‘llashning nechta usuli bor?', 'Virtual qabulxonaga murojaat qanday yuboriladi?', 'Bu bo‘limga yana nima qo‘shish kerak?'],
      memo: { e: 'ℹ️', t: 'Eslatma', d: 'Telefon raqamlari va manzillar o‘zgarishi mumkin — ularni faqat rasmiy saytdan oling.' },
    },
    {
      title: 'Xatni tahrir qilamiz',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Salom! Bizda muammo bor 😢', good: 'Hurmatli tuman hokimi! Sizga quyidagi masala yuzasidan murojaat qilmoqdaman.', why: 'Rasmiy murojaat.' },
          { bad: 'Maydoncha yo‘q, quringlar!!!', good: 'Mahallamizda bolalar maydonchasi yo‘q. Uni qurishni so‘rayman.', why: 'Xushmuomala, undovsiz.' },
          { bad: 'oliy majlisga', good: 'Oliy Majlisga', why: 'Bosh harflar.' },
        ],
      },
    },
    {
      title: 'Murojaat xati',
      emoji: '✍️',
      mission: { t: 'Taxmin va taklif bilan', d: 'Maktab yoki mahalladagi bitta muammo haqida rasmiy murojaat xati yozing. Kamida 1 ta taxmin («ehtimol...») va 2 ta taklif bo‘lsin. So‘ng juftlikda bir-biringizning xatini tahrir qiling.', sec: 900 },
    },
  ],

  /* ───────────── 126-dars. O‘z deputatingizni bilasizmi? «Deputat kim?» ───────────── */
  'ot6-126': [
    {
      title: 'O‘z deputatingizni bilasizmi?',
      emoji: '🗳️',
      text: 'Yangi bo‘lim: deputatlarning majburiyatlari, saylovning ahamiyati, muhokama matni, so‘z turkumlarini farqlash.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Deputat va saylov • muhokama matni • tanqidiy fikrlash • fikrni izchil ifodalash • so‘z turkumlari.' },
    },
    {
      title: '«Deputat» so‘zi',
      emoji: '📖',
      doc: { title: 'O‘zbek tilining izohli lug‘atidan', text: 'DEPUTAT 1. Vakolatli davlat organiga saylangan kishi, vakil. 2. Jamoa (guruh), tashkilot biror topshiriqni bajarish uchun vakil qilgan shaxs.', from: 'Darslik, 208-bet' },
      reveal: [
        { q: 'Deputatlar kimning vakili?', a: 'O‘zlarini saylagan xalqning, saylovchilarning.' },
        { q: 'Deputatlar kim uchun ishlashi kerak?', a: 'Saylovchilar va jamiyat manfaati uchun.' },
      ],
    },
    {
      title: 'Audiomatn savollari',
      emoji: '🎧',
      list: ['Hokimiyat nechaga bo‘linadi?', 'Qanday darajadagi deputatlar bor?', 'Qanday deputatlar oylik olib ishlaydi?', 'Jamoatchilik asosida ishlashni qanday tasavvur qilasiz?', 'Deputatlikning asosiy talabi qanday?'],
      memo: { e: '🎧', t: 'Tinglash', d: '«Deputat kim?» nutqini ustoz o‘qib beradi yoki QR orqali eshittiradi; javoblarni audiomatndan oling.' },
    },
    {
      title: '«Deputat» so‘zi atrofida',
      emoji: '🧩',
      table: {
        head: ['Ot', 'Sifat', 'Fe’l'],
        rows: [
          ['saylov, saylovchi, nomzod', 'saylangan, mas’uliyatli', 'saylamoq, vakil qilmoq'],
          ['vakil, dastur', 'halol, faol', 'hisobot bermoq'],
          ['kengash, okrug', 'xalqchil', 'muammoni hal qilmoq'],
        ],
      },
    },
    {
      title: 'So‘rovnoma',
      emoji: '✍️',
      mission: { t: 'Oilaviy so‘rovnoma', d: 'Darslikdagi 5 ta savolni (saylovda qatnashganmisiz, hududingiz deputatini taniysizmi va h.k.) oilada so‘rang, javoblarni umumlashtirib, sinfga 3–4 gapda aytib bering. Kimning qanday ovoz bergani so‘ralmaydi — bu shaxsiy.', sec: 600 },
    },
  ],

  /* ───────────── 127-dars. «Saylov nima?» So‘z turkumlari ───────────── */
  'ot6-127': [
    {
      title: '«Saylov nima?»',
      emoji: '🗳️',
      text: 'Matn (209–210-betlar, kun.uz — bayon). Saylov — shaxsni deputatlikka, a’zolikka yoki mansabga ovoz berish yo‘li bilan saylash. Jamiyat jips bo‘lsa, muvaffaqiyatli bo‘ladi; hayotiy qarorlarni ko‘pchilik bo‘lib qabul qilish uchun kishilar eng salohiyatlilarini saylab, ulardan hisobot so‘rab turishadi.',
    },
    {
      title: 'Saylov qanday o‘tadi?',
      emoji: '🔢',
      steps: [
        { e: '1', t: 'Sana', d: 'Saylov kuni va maqsadi oldindan belgilanadi.' },
        { e: '2', t: 'Saylov joyi', d: 'Saylovchilar pasporti bilan keladi.' },
        { e: '3', t: 'Byulleten', d: 'Alohida xonada nomzod oldiga belgi qo‘yiladi.' },
        { e: '4', t: 'Quti', d: 'Byulleten hammaga ko‘rinadigan qutiga tashlanadi.' },
        { e: '5', t: 'Natija', d: 'Eng ko‘p ovoz olgan nomzod g‘olib bo‘ladi.' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Matnda ovoz beriladigan joy «saylov okrugi» deyilgan. Aslida okrug — saylov hududi; ovoz beriladigan joy «saylov uchastkasi» deyiladi.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      reveal: [
        { q: 'Nega saylov qutisi hammaga ko‘rinadigan joyda?', a: 'Shaffoflik uchun — hech kim byulletenlarni yashirincha o‘zgartira olmasligi uchun.' },
        { q: 'Nomzodni tanimagan saylovchi uchun qanday qulaylik bor?', a: 'Nomzodlar haqidagi ma’lumot maxsus taxtaga ilib qo‘yiladi.' },
        { q: 'Bir kishi necha marta ovoz beradi?', a: 'Faqat bir marta.' },
      ],
    },
    {
      title: 'So‘z turkumlari',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Saylov|ot} — {muhim|sifat} va kerakli hodisa.' },
          { s: '{Bir|son} kishi faqat {bir|son} marta ovoz {beradi|fe’l}.' },
          { s: '{Ular|olmosh} nomzodlar bilan {oldindan|ravish} tanishadi.' },
          { s: 'Eng ko‘p ovoz {olgan|fe’l} nomzod g‘olib bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Saylovoldi dasturi',
      emoji: '📋',
      rule: 'Saylovoldi dasturi — nomzod hududdagi muammolarni va ularga o‘z yechimlarini ko‘rsatadigan hujjat.',
      mission: { t: 'Muammo — yechim', d: 'Guruhlar sinf yoki maktabdagi bitta muammoni aniqlab, unga 2 ta yechim taklif qiladi va «dastur» ko‘rinishida 5–6 gapda yozadi.', sec: 600 },
    },
  ],

  /* ───────────── 128-dars. Muqobillar ichidan maqbulini tanlash ───────────── */
  'ot6-128': [
    {
      title: 'Muqobillar ichidan maqbulini tanlash',
      emoji: '⚖️',
      text: 'Matn (211-bet, bayon). Deputatlarning muhim vazifasi — davlat pulini qayerga sarflashni tanlash. Masalan, maktabda kitob yetishmasa-yu, pul futbol jamoasiga ajratilayotgan bo‘lsa, deputatlar maktab uchun kitob olish maqbulroq ekanini asoslashi mumkin.',
      memo: { e: '📖', t: 'Atamalar', d: 'Muqobil — o‘rniga tanlash mumkin bo‘lgan boshqa variant. Maqbul — ma’qul keladigan, eng foydali.' },
    },
    {
      title: 'Variantlar',
      emoji: '🗂️',
      cards: [
        { e: '💻', t: '1 mlrd so‘m', d: 'maktablarga kompyuter' },
        { e: '🌷', t: '1 mlrd so‘m', d: 'yo‘l chetiga gul ekish' },
        { e: '🗿', t: '1 mlrd so‘m', d: 'haykal o‘rnatish' },
        { e: '🏥', t: '1 mlrd so‘m', d: 'kasalxona qurish' },
        { e: '📚', t: '100 mln so‘m', d: 'kutubxona qurish' },
        { e: '⛲', t: '50 mln so‘m', d: 'favvora qurish' },
      ],
    },
    {
      title: 'Tanlov mezonlari',
      emoji: '📏',
      list: ['Qancha odamga foyda keltiradi?', 'Qanchalik zarur va shoshilinch?', 'Uzoq muddatli foydasi bormi?', 'Pul va natija mutanosibmi?'],
      memo: { e: '💡', t: 'Muhim', d: 'Bu yerda «to‘g‘ri javob» yagona emas — asosiy narsa fikrni dalil bilan asoslash.' },
    },
    {
      title: 'Fikrni asoslash iboralari',
      emoji: '💬',
      table: {
        head: ['Vazifa', 'Iboralar'],
        rows: [
          ['fikr bildirish', 'menimcha, bizning fikrimizcha'],
          ['dalil', 'chunki, sababi, masalan'],
          ['qiyoslash', '...dan ko‘ra ... maqbulroq'],
          ['xulosa', 'demak, shuning uchun taklif qilamiz'],
        ],
      },
    },
    {
      title: 'Deputatlar majlisi',
      emoji: '✍️',
      mission: { t: 'Rolli o‘yin', d: 'Ustoz «hokim» rolida takliflarni o‘rtaga tashlaydi. Har guruh «deputatlar jamoasi» sifatida bitta variantni tanlab, 1 daqiqada asoslaydi. So‘ng «Men deputat bo‘lsam» mavzusida 6–7 gaplik matn yozing: nima qilasiz va nimaga yo‘l qo‘ymaysiz.', sec: 900 },
    },
  ],

  /* ───────────── 129-dars. Sinfda saylov ───────────── */
  'ot6-129': [
    {
      title: 'Sinfda saylov o‘tkazamiz',
      emoji: '🗳️',
      text: 'Darslikdagi topshiriq (213-bet): sinf «deputati»ni saylaymiz. Nomzodlar o‘ylab topilgan jamoalar nomidan ish yuritadi.',
      steps: [
        { e: '1', t: 'Nomzodlar', d: '5 kishi nomzod; har biri bitta jamoa nomidan.' },
        { e: '2', t: 'Dastur', d: 'Nomzodlarga dastur tayyorlash uchun 15 daqiqa.' },
        { e: '3', t: 'Tayyorgarlik', d: 'Qolganlar quti, byulleten va ovoz berish joyini hozirlaydi.' },
        { e: '4', t: 'Taqdimot', d: 'Har nomzodga 2 daqiqa.' },
        { e: '5', t: 'Ovoz berish', d: 'Yashirin ovoz berish.' },
        { e: '6', t: 'Sanash', d: 'Ovozlar ochiq sanaladi.' },
      ],
    },
    {
      title: 'Saylov byulleteni (namuna)',
      emoji: '📄',
      table: {
        head: ['Nomzod', 'Jamoa', 'Belgi'],
        rows: [
          ['1-nomzod', '«Bilimdonlar»', '☐'],
          ['2-nomzod', '«Yashil maktab»', '☐'],
          ['3-nomzod', '«Kitobxonlar»', '☐'],
          ['4-nomzod', '«Sport va salomatlik»', '☐'],
          ['5-nomzod', '«Do‘stlik»', '☐'],
        ],
      },
      memo: { e: 'ℹ️', t: 'Eslatma', d: 'Jamoa nomlari o‘yin uchun o‘ylab topilgan. Bitta byulletenda faqat bitta belgi qo‘yiladi.' },
    },
    {
      title: 'Adolatli saylov qoidalari',
      emoji: '⚖️',
      list: ['har kim faqat bir marta ovoz beradi;', 'ovoz yashirin beriladi — hech kim boshqaning tanlovini ko‘rmaydi;', 'quti hammaga ko‘rinadigan joyda turadi;', 'ovozlar hamma oldida sanaladi;', 'nomzodlar bir-birini haqorat qilmaydi.'],
    },
    {
      title: 'Saylov atamalari',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izoh'],
        rows: [
          ['nomzod', 'saylovga qo‘yilgan shaxs'],
          ['saylovchi', 'ovoz beruvchi'],
          ['byulleten', 'nomzodlar ismi yozilgan qog‘oz'],
          ['saylovoldi dasturi', 'nomzodning muammo va yechimlar rejasi'],
          ['g‘olib', 'eng ko‘p ovoz olgan nomzod'],
        ],
      },
    },
    {
      title: 'Saylov natijasi',
      emoji: '✍️',
      mission: { t: 'Xabar matni', d: 'Sinf saylovi haqida 5–6 gaplik xabar yozing: qachon bo‘ldi, nechta nomzod qatnashdi, kim saylandi va u nimalarni va’da qildi. So‘z turkumlaridan kamida 5 xilini ishlating.', sec: 600 },
    },
  ],

  /* ───────────── 130-dars. Diagramma. Imlo qoidalari ───────────── */
  'ot6-130': [
    {
      title: 'O‘quv yili oxirida takrorlash',
      emoji: '🎓',
      text: 'Yakuniy bo‘lim. Ko‘pmillatli davlat, diagrammani izohlash, imlo qoidalari, yil davomida o‘rganilgan so‘zlar.',
      reveal: [
        { q: 'Ko‘pmillatli davlat nima?', a: 'Hududida ko‘plab millat vakillari yashaydigan davlat.' },
        { q: 'O‘zbekistonda qaysi millat vakillari yashaydi?', a: 'O‘zbek, tojik, qozoq, qoraqalpoq, rus va boshqa ko‘plab millatlar.' },
      ],
    },
    {
      title: 'Diagrammani izohlash',
      emoji: '📊',
      text: 'Darslikdagi diagramma (214-bet): O‘zbekiston doimiy aholisining etnik tarkibi (foizda). Aniq raqamlarni darslikdagi rasmdan oling.',
      steps: [
        { e: '1', t: 'Kirish', d: 'Diagramma nima haqida, qaysi ma’lumot.' },
        { e: '2', t: 'Asosiy qism', d: 'Eng katta ulush, keyingilari, «boshqa millatlar».' },
        { e: '3', t: 'Xulosa', d: 'Bu bizga nimani anglatadi.' },
      ],
      memo: { e: '📖', t: 'Atamalar', d: 'Doimiy aholi — mamlakatda doimiy yashovchilar. Etnik tarkib — aholining millatlar bo‘yicha taqsimoti.' },
    },
    {
      title: 'Millat nomlari imlosi',
      emoji: '✏️',
      rule: 'Millat va xalq nomlari kichik harf bilan yoziladi: o‘zbek, tojik, qozoq, qoraqalpoq, rus. Davlat nomlari esa bosh harf bilan: O‘zbekiston, Qozog‘iston.',
      compare: {
        rows: [
          { bad: 'O‘zbeklar', good: 'o‘zbeklar', why: 'Millat nomi kichik harf bilan.' },
          { bad: 'qozog‘iston', good: 'Qozog‘iston', why: 'Davlat nomi bosh harf bilan.' },
          { bad: 'Qoraqalpoq xalqi', good: 'qoraqalpoq xalqi', why: 'Kichik harf (gap boshida bo‘lmasa).' },
          { bad: 'Qoraqalpog‘iston respublikasi', good: 'Qoraqalpog‘iston Respublikasi', why: 'Davlat tuzilmasi nomi.' },
        ],
      },
    },
    {
      title: 'Olinma so‘zlar lug‘ati',
      emoji: '📕',
      table: {
        head: ['So‘z', 'Izoh (darslik lug‘ati)'],
        rows: [
          ['pediatr', 'bolalar shifokori'],
          ['akkaunt', 'ijtimoiy tarmoqdagi foydalanuvchi hisobi'],
          ['infografika', 'axborotni grafik usulda berish'],
          ['parlament', 'oliy vakillik va qonunchilik organi'],
          ['migratsiya', 'aholining bir joydan boshqa joyga ko‘chishi'],
          ['illyustratsiya', 'matn mazmunini tushuntiruvchi rasm'],
        ],
      },
    },
    {
      title: 'Xabar matni',
      emoji: '✍️',
      mission: { t: 'Diagrammadan xabarga', d: 'Diagrammani 5–6 gaplik xabar matniga aylantiring. Millat va davlat nomlarini to‘g‘ri yozing. So‘ng sinfdoshingiz matnini tahrir qiling.', sec: 600 },
    },
  ],
};
