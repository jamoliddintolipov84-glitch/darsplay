/* 7-sinf Ona tili — 26–30-darslar (I chorak yakuni va «Kelajak kasblari», darslik 64–72-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D6 = {
  /* ───────────── 26-dars. 1-CHSB ───────────── */
  'ot7-26': [
    {
      title: '1-CHSB. I chorak bo‘yicha summativ baholash',
      emoji: '🏁',
      text: 'Chorak davomida o‘tilgan mavzular bo‘yicha nazorat ishi. Jami — 40 ball.',
      facts: [
        { n: '40', l: 'ball' },
        { n: '20', l: 'ball — test (20 savol)' },
        { n: '10', l: 'ball — grammatik topshiriq' },
        { n: '10', l: 'ball — yozma ish' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilmasi va ballar taqsimoti taxminiy — ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Test: 1–10',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Variantlar'],
        rows: [
          ['1', 'Ijtimoiy tarmoq nomi qanday yoziladi?', 'A) telegram B) «Telegram» C) TELEGRAM D) (Telegram)'],
          ['2', '«Qaytmoqchi» so‘zidagi -moqchi nimani bildiradi?', 'A) buyruq B) shart C) maqsad D) o‘tgan zamon'],
          ['3', 'Qaysi so‘zda tovush tushgan?', 'A) achchiq B) og‘zi C) qaynoq D) shunday'],
          ['4', 'Qaysi so‘z olinma?', 'A) yurt B) tilak C) kompyuter D) bayroq'],
          ['5', 'Qaysi olmosh jamni bildiradi?', 'A) barcha B) ba’zi C) ayrim D) kim'],
          ['6', '«Har bir» qanday olmosh?', 'A) so‘roq B) to‘pdan ajratuvchi C) kishilik D) inkor'],
          ['7', 'Uyushiq bo‘laklar qanday bog‘lanadi?', 'A) tobe B) teng C) bog‘lanmaydi D) faqat ko‘makchi bilan'],
          ['8', '«Shifobaxsh» qanday sifat?', 'A) sodda B) juft C) takroriy D) qo‘shma'],
          ['9', '«Yettinchi» qanday son?', 'A) tartib B) miqdor C) kasr D) jamlovchi'],
          ['10', '«Serharakat» qanday yasalgan?', 'A) so‘z + so‘z B) ser- + ot C) ot + -li D) yasalmagan'],
        ],
      },
    },
    {
      title: 'Test: 11–20',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Variantlar'],
        rows: [
          ['11', 'Qaysi bog‘lovchi zidlovni bildiradi?', 'A) va B) yoki C) ammo D) na… na'],
          ['12', '«Yo medal, yo kubok» nimani bildiradi?', 'A) har ikkisi B) faqat bittasi C) hech biri D) navbat bilan'],
          ['13', 'Qaysi ko‘makchi sababni bildiradi?', 'A) tufayli B) sari C) bo‘ylab D) kabi'],
          ['14', 'Dialogda so‘zlovchi gapi qanday boshlanadi?', 'A) qavs bilan B) tire bilan C) vergul bilan D) nuqta bilan'],
          ['15', 'Qaysi sifat «yo‘q» ma’nosini beradi?', 'A) aqlli B) guldor C) aqlsiz D) serfarzand'],
          ['16', 'Qaysi biri qo‘shib yoziladi?', 'A) qizil rang B) jigarrang C) oq rang D) sariq rang'],
          ['17', 'Qutb yulduzi aslida qaysi turkumda?', 'A) Katta Ayiq B) Orion C) Kichik Ayiq D) Arslon'],
          ['18', 'Muammo-yechim matnining yakunida nima bo‘ladi?', 'A) muammo bayoni B) takliflar C) umumlashtirish D) sarlavha'],
          ['19', 'Qaysi so‘z to‘g‘ri yozilgan?', 'A) mudofa B) muzlatkich C) intellekt D) olimpiyada'],
          ['20', '«Jo‘yali gap» qanday gap?', 'A) mantiqsiz B) ma’noli C) uzun D) qisqa'],
        ],
      },
    },
    {
      title: 'Grammatik topshiriq va yozma ish',
      emoji: '✍️',
      steps: [
        { e: '🔤', t: 'Grammatik topshiriq (10 ball)', d: 'Gapni tahlil qiling: «Kutubxonada kitob, jurnal va katta globus bor, ammo hammasi eski.» — uyushiq bo‘laklarni, bog‘lovchilarni, olmosh va sifatlarni toping.' },
        { e: '📝', t: 'Yozma ish (10 ball)', d: '6–8 gapdan iborat matn: «Mening sevimli sport turim» yoki «Kelajakda kim bo‘laman?». Kamida 2 ta bog‘lovchi, 1 ta ko‘makchi, 1 ta yasama sifat ishlating.' },
      ],
      memo: { e: '⏱️', d: 'Vaqt: test — 15 daqiqa, grammatik topshiriq — 10 daqiqa, yozma ish — 15 daqiqa (taxminiy).' },
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      table: {
        head: ['1–10', '11–20'],
        rows: [
          ['1 B • 2 C • 3 B • 4 C • 5 A', '11 C • 12 B • 13 A • 14 B • 15 C'],
          ['6 B • 7 B • 8 D • 9 A • 10 B', '16 B • 17 C • 18 C • 19 C • 20 B'],
        ],
      },
      compare: {
        plain: true,
        labels: ['Grammatik topshiriq', 'Javob'],
        rows: [
          { bad: 'Uyushiq bo‘laklar', good: 'kitob, jurnal va globus — uyushiq egalar' },
          { bad: 'Bog‘lovchilar', good: 'va — biriktiruv; ammo — zidlov' },
          { bad: 'Olmosh, sifat', good: 'hammasi — belgilash olmoshi (jamlash); katta, eski — sifat' },
        ],
      },
    },
  ],

  /* ───────────── 27-dars. CHSB tahlili ───────────── */
  'ot7-27': [
    {
      title: 'CHSB tahlili',
      emoji: '🔍',
      text: 'Nazorat ishi natijalarini birga ko‘rib chiqamiz: qaysi mavzular yaxshi o‘zlashtirilgan, qayerda ko‘p xato bo‘lgan.',
      steps: [
        { e: '📊', t: 'Natijalar', d: 'Ustoz umumiy natijani aytadi (ismlarsiz).' },
        { e: '❌', t: 'Ko‘p uchragan xatolar', d: 'Har bir xatoni sinf bilan birga tuzatamiz.' },
        { e: '🔁', t: 'Qayta mashq', d: 'Qiyin mavzular bo‘yicha qisqa mashqlar.' },
        { e: '🎯', t: 'Maqsad', d: 'Har kim o‘zi uchun bitta mavzuni tanlab, yaxshilashga va’da beradi.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan imlo xatolari',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Assalomu aleykum', good: 'Assalomu alaykum' },
          { bad: 'intelekt, olimpiyada', good: 'intellekt, Olimpiada' },
          { bad: 'og‘izi, buruni', good: 'og‘zi, burni', why: 'Tovush tushishi yozuvda ham aks etadi.' },
          { bad: 'jigar rang', good: 'jigarrang', why: 'Narsa nomi + rang — qo‘shib.' },
          { bad: 'shifo baxsh', good: 'shifobaxsh', why: 'Qo‘shma sifat — qo‘shib.' },
          { bad: 'katta kichik', good: 'katta-kichik', why: 'Juft sifat — chiziqcha bilan.' },
        ],
      },
    },
    {
      title: 'Grammatikani takrorlaymiz',
      emoji: '🗂️',
      tree: {
        root: 'I chorakda o‘tilganlar',
        branches: [
          { e: '🧭', t: 'Fe’l', ex: ['munosabat shakllari: zamon, shaxs-son, -sa'] },
          { e: '🔄', t: 'Olmosh', ex: ['belgilash: hamma, ba’zi, har bir'] },
          { e: '🎨', t: 'Sifat', ex: ['sodda, qo‘shma, juft, takroriy', 'yasalishi: -li, ser-, -siz, be-'] },
          { e: '🔢', t: 'Son', ex: ['miqdor va tartib'] },
          { e: '🔗', t: 'Yordamchi so‘zlar', ex: ['bog‘lovchi', 'ko‘makchi'] },
          { e: '🧷', t: 'Sintaksis', ex: ['uyushiq bo‘laklar va vergul'] },
        ],
      },
    },
    {
      title: 'Xatoni toping',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Kutubxonada {kitob, jurnal, va globus|xato: «va»dan oldin vergul} bor.', d: 'To‘g‘risi: kitob, jurnal va globus.' },
          { s: '{U aqlli ammo dangasa.|xato: vergul yo‘q}', d: 'To‘g‘risi: U aqlli, ammo dangasa.' },
          { s: 'Barcha o‘quvchilarning {ba’zilari|mantiqiy xato: barcha + ba’zi} keldi.', d: 'To‘g‘risi: O‘quvchilarning ba’zilari keldi.' },
        ],
      },
      memo: { e: '💡', d: 'Xato ustida ishlash — eng yaxshi o‘rganish usuli. Xatoni topgan o‘quvchiga ball qo‘shish mumkin.' },
    },
    {
      title: 'O‘z-o‘zini baholash',
      emoji: '🪞',
      table: {
        head: ['Mavzu', 'Yaxshi bilaman', 'Takrorlashim kerak'],
        rows: [
          ['Fe’lning munosabat shakllari', '✅', '🔁'],
          ['Tovush o‘zgarishlari', '✅', '🔁'],
          ['Belgilash olmoshlari', '✅', '🔁'],
          ['Uyushiq bo‘laklar', '✅', '🔁'],
          ['Sifatlar tuzilishi va yasalishi', '✅', '🔁'],
          ['Bog‘lovchi va ko‘makchilar', '✅', '🔁'],
        ],
      },
    },
  ],

  /* ───────────── 28-dars. Kelajak kasblari. Audiomatn. Yuklama ───────────── */
  'ot7-28': [
    {
      title: 'Kelajak kasblari',
      emoji: '🚀',
      art: 'kasb',
      text: 'Bu mavzuda kasb tanlashdagi muhim jihatlar, yuklamalar, fe’llarning tuzilishi, gap bo‘laklari va tabriknoma yozishni o‘rganamiz.',
      doc: {
        title: 'Ustoz o‘qiydi (audiomatn o‘rniga)',
        text: 'Darslikdagi audiomatn RTM saytida yo‘q. Mazmuni: rivojlanayotgan mamlakatlarda bir qator soha mutaxassislariga talab tez o‘smoqda. Injiniring mutaxassislari loyihalaydi va qurilishni boshqaradi. IT mutaxassislari dasturlar yaratadi — ular bugun iqtisodiyotning asosiy kuchlaridan biri. Shifokordan yangi texnologiyalarni bilish talab qilinadi. Turizm sohasi yurtimizga mehmon olib keladi. Logist-naqliyotchilar yuklarni tez va arzon yetkazishni rejalaydi. Ekolog tabiatni asraydi, kimyogar va energetik yangi materiallar va toza energiya ustida ishlaydi. Robototexnika va nanotexnologiya mutaxassislari, jurnalist va imijmeykerlarga ham ehtiyoj ortadi.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Kelajakning 10 ta kasbi',
      emoji: '🧭',
      cards: [
        { e: '🏗️', t: 'Injiniring', d: 'loyihalash, qurilish' },
        { e: '💻', t: 'IT mutaxassisi', d: 'dasturlash, raqamli xizmatlar' },
        { e: '🩺', t: 'Shifokor', d: 'yangi tibbiy texnologiyalar' },
        { e: '🧳', t: 'Turizm', d: 'mehmondo‘stlik, gid' },
        { e: '🚚', t: 'Logist-naqliyotchi', d: 'yuk yetkazish rejasi' },
        { e: '🌿', t: 'Ekolog', d: 'tabiatni asrash' },
        { e: '⚡', t: 'Energetik', d: 'quyosh, shamol energiyasi' },
        { e: '🤖', t: 'Robototexnik', d: 'robot va mikrotizimlar' },
      ],
    },
    {
      title: 'Kasb nomlari imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'injenering, injeynering', good: 'injiniring' },
          { bad: 'Ay-ti, I-T mutaxassislari', good: 'IT mutaxassislari' },
          { bad: 'lagist-naqliyotchi', good: 'logist-naqliyotchi' },
          { bad: 'inergetik, energitik', good: 'energetik' },
          { bad: 'nanatexnolog, nanotexnolok', good: 'nanotexnolog' },
          { bad: 'turizim soxasi mutahassisi', good: 'turizm sohasi mutaxassisi' },
          { bad: 'hizmat ko‘rsatish', good: 'xizmat ko‘rsatish' },
          { bad: 'emijmeyker', good: 'imijmeyker' },
        ],
      },
    },
    {
      title: 'Yuklamalar',
      emoji: '🎈',
      rule: 'So‘z yoki gaplarga so‘roq, ta’kid, ayirish-chegaralash, gumon, o‘xshatish, inkor kabi ma’nolarni yuklovchi so‘z yoki qo‘shimchalar yuklamalardir.',
      tree: {
        root: 'Yuklamalar',
        branches: [
          { e: '🔤', t: 'So‘z-yuklamalar', ex: ['axir', 'hatto', 'faqat', 'ham', 'xuddi', 'go‘yo', 'naq', 'hech', 'sira', 'nahotki', 'na… na'] },
          { e: '🔗', t: 'Qo‘shimcha-yuklamalar', ex: ['-mi', '-chi', '-gina (-kina, -qina)', '-dir', '-u, -yu', '-da', '-a'] },
        ],
      },
    },
    {
      title: 'Yuklama qanday ma’no beradi?',
      emoji: '🎯',
      sents: {
        items: [
          { s: 'Raqib bu usuldan xabardor ekan{-da|ta’kid}.' },
          { s: 'Bizni bu azobdan {faqat|ayirish-chegaralash} direktorning qarori qutqara oladi.' },
          { s: 'Ertangi o‘yinga Sobirov kiritilmagan{dir|gumon}.' },
          { s: 'Abduxoliq otasining {naq|ta’kid} o‘zi.' },
          { s: 'Xafa bo‘lma: seni {ham|qo‘shish} olib ketishadi.' },
          { s: 'U {xuddi|o‘xshatish} otasidek gapiradi.' },
        ],
      },
    },
    {
      title: 'Yuklama qo‘yamiz',
      emoji: '🧩',
      text: 'Darslikdagi matn — yuklamalar bilan:',
      sents: {
        items: [
          { s: 'Bu kasb egalariga hamma zamonlarda ehtiyoj katta bo‘lgan. {Axir|ta’kid}, eng qulay sharoitda yashagan odam {ham|qo‘shish} kasal bo‘ladi{-ku|ta’kid}.' },
          { s: 'Yangi texnologiyalar tashxisni yengillashtiribgina {qolmay|ayirish}, aniqligini {ham|qo‘shish} oshiradi.' },
          { s: 'Bunday shifokorga talab yuqori bo‘lishi tabiiy{-da|ta’kid}.' },
        ],
      },
      memo: { e: '💡', d: 'Yuklamani olib tashlasangiz, gapning asosiy ma’nosi saqlanadi, lekin ta’kid, gumon yoki his yo‘qoladi.' },
    },
  ],

  /* ───────────── 29-dars. Diagramma. Fe’llarning tuzilishiga ko‘ra turlari ───────────── */
  'ot7-29': [
    {
      title: 'Kasb tanlashga nima ta’sir qiladi?',
      emoji: '📊',
      text: 'UNICEFning U-Report yoshlar platformasi 2019-yil 13-mayda so‘rovnoma o‘tkazdi. Unda 6300 dan ortiq o‘zbekistonlik yoshlar qatnashdi.',
      facts: [
        { n: '34%', l: 'shaxsiy qobiliyat' },
        { n: '20%', l: 'kasbga muhabbat' },
        { n: '20%', l: 'moliyaviy imkoniyat' },
        { n: '11%', l: 'ota-onalar qarori' },
      ],
      memo: { e: '📌', d: 'Ishtirokchilarning 82 foizi yoshlarni kasbga yo‘naltirish davlat tomonidan tashkil etilishi kerak deb hisoblaydi.' },
    },
    {
      title: 'Diagramma bilan ishlash',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Matnni o‘qing', d: 'Qanday raqamlar berilganini belgilang.' },
        { e: '2', t: 'Diagrammaga nom tanlang', d: 'Masalan: «Kasb tanlashga ta’sir qiluvchi omillar».' },
        { e: '3', t: 'Ranglarga e’tibor bering', d: 'Har bir ustun qaysi omil ekanini aniqlang.' },
        { e: '4', t: 'Solishtiring', d: 'Matndagi raqam va diagramma ko‘rsatkichi mosmi?' },
        { e: '5', t: 'Xulosa qiling', d: 'Yoshlar kasbni ko‘proq qobiliyatiga qarab tanlaydi.' },
      ],
      memo: { e: '✏️', t: 'Imlo', d: '«O‘zbekistonlik» — kichik harf bilan: u atoqli ot emas, -lik qo‘shimchasi bilan yasalgan turdosh so‘z.' },
    },
    {
      title: 'Fe’llarning tuzilishiga ko‘ra turlari',
      emoji: '🌳',
      rule: 'Fe’llar tuzilishiga ko‘ra sodda, qo‘shma, juft va takroriy bo‘ladi. Qo‘shma fe’l qismlari ajratib yoziladi; juft va takroriy fe’llar chiziqcha bilan yoziladi.',
      tree: {
        root: 'Fe’l turlari',
        branches: [
          { e: '1️⃣', t: 'Sodda', d: 'Bitta so‘zdan.', ex: ['tanlamoq', 'suhbatlashmoq', 'o‘qimoq'] },
          { e: '🔗', t: 'Qo‘shma (ajratib)', d: 'Ikki so‘zdan, bitta harakat.', ex: ['baxshida etmoq', 'xarid qilmoq', 'qabul qilmoq'] },
          { e: '👯', t: 'Juft (chiziqcha)', ex: ['yelib-yugurmoq', 'qo‘llab-quvvatlamoq', 'o‘ynab-kulmoq'] },
          { e: '🔁', t: 'Takroriy (chiziqcha)', ex: ['o‘ylay-o‘ylay', 'ishlab-ishlab', 'kula-kula'] },
        ],
      },
    },
    {
      title: 'Ko‘makchi fe’lli so‘z shakli',
      emoji: '🧱',
      text: 'Yetakchi fe’l + ko‘makchi fe’l: harakatga qo‘shimcha ma’no (davomiylik, tugallik, boshlanish) beradi.',
      compare: {
        plain: true,
        labels: ['Sodda fe’l', 'Ko‘makchi fe’lli shakl'],
        rows: [
          { bad: 'aytilmoqda', good: 'aytib kelinmoqda (davomiylik)' },
          { bad: 'qo‘llanyapti', good: 'qo‘llanib kelyapti' },
          { bad: 'ko‘paymoqda', good: 'ko‘payib bormoqda (asta-sekin o‘sish)' },
          { bad: 'ortadi', good: 'ortib boradi' },
          { bad: 'ko‘paydi', good: 'ko‘payib ketdi (tugallik, me’yordan oshish)' },
        ],
      },
    },
    {
      title: 'Matndagi fe’llarni guruhlaymiz',
      emoji: '🗂️',
      sents: {
        items: [
          { s: 'Reytingi baland yo‘nalishlarda ta’lim olganlar bora-bora {ko‘payib ketadi|ko‘makchi fe’lli shakl}.' },
          { s: 'Ishga qabul qilish me’yorlari {o‘zgarib|sodda}, yangi talablar {qo‘shiladi|sodda}.' },
          { s: 'Malakali mutaxassislarga talab kundan kun {ortib boryapti|ko‘makchi fe’lli shakl}.' },
          { s: 'Bu vaziyat yetuk kadrlarga ehtiyoj {paydo qiladi|qo‘shma}.' },
          { s: 'Murabbiylar bolalarga robotlarni ko‘rsatib, {tanishtirishadi|sodda}.' },
        ],
      },
    },
    {
      title: 'Kasbim haqida',
      emoji: '✍️',
      doc: {
        title: 'Namuna: dasturchi',
        text: 'Men kelajakda dasturchi bo‘lishni tanladim. Bu kasb yelib-yugurishni emas, o‘ylay-o‘ylay ishlashni talab qiladi. Dasturchilar odamlarning hayotini yengillashtiradigan ilovalar yaratib beradi. Ota-onam meni qo‘llab-quvvatlaydi, ustozim esa har kuni masala yechishga maslahat beradi.',
        from: 'Namuna',
      },
      sents: {
        title: 'Namunadagi fe’llar',
        items: [
          { s: 'Men dasturchi bo‘lishni {tanladim|sodda}.' },
          { s: '{Yelib-yugurish|juft} emas, {o‘ylay-o‘ylay|takroriy} ishlash.' },
          { s: 'Ota-onam meni {qo‘llab-quvvatlaydi|juft}.' },
        ],
      },
    },
  ],

  /* ───────────── 30-dars. «Kelajakda ishsiz qolmang!» Gap bo‘laklari ───────────── */
  'ot7-30': [
    {
      title: '«Kelajakda ishsiz qolmang!»',
      emoji: '🤖',
      art: 'robot',
      text: 'Matn bayoni: dunyo tez o‘zgarmoqda. Muallif fikricha, hozirgi kasblarning ko‘pi keraksiz bo‘lib, yangilari paydo bo‘ladi. Shuning uchun kasbni hozirdan o‘ylab tanlash kerak.',
      steps: [
        { e: '🏭', t: 'Robotlar', d: 'Ayrim zavodlarda ishlab chiqarish to‘liq avtomatlashtirilgan. 20–30 yilda robotlar ko‘p vazifani bajaradi.' },
        { e: '🔬', t: 'Olimlar va dasturchilar', d: 'Fizika, matematika, kimyo, biologiya mutaxassislariga, dasturchilarga ehtiyoj ortadi.' },
        { e: '🩺', t: 'Shifokor, o‘qituvchi, murabbiy', d: 'Muallifning fikricha, bu kasblarni robot egallay olmaydi.' },
        { e: '🎬', t: 'Aktyorlar', d: 'Kompyuter grafikasi tufayli ehtiyoj kamayishi mumkin.' },
        { e: '🧭', t: 'Maslahat', d: 'O‘zbekistondagi sharoitni hisobga oling va kattalar bilan maslahatlashing.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu — muallifning taxmini. Kelajakni hech kim aniq bilmaydi: sun’iy intellekt bugun ham ko‘p kasbni o‘zgartirmoqda. Muhim narsa — o‘rganishni to‘xtatmaslik.' },
    },
    {
      title: 'Robot o‘rnini oladimi?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Robotga o‘rnini berishi mumkin', 'Robot o‘rnini ololmaydi'],
        rows: [
          { bad: 'Zavoddagi takroriy ish', good: 'Shifokor — bemorga mehr' },
          { bad: 'Kassir', good: 'O‘qituvchi — tarbiya' },
          { bad: 'Ombordagi yuk tashuvchi', good: 'Murabbiy — ruhlantirish' },
          { bad: 'Oddiy tarjima', good: 'Ijodkor, olim — yangi g‘oya' },
        ],
      },
    },
    {
      title: 'Bosh bo‘laklar',
      emoji: '🎯',
      rule: 'Kesim gapni shakllantiruvchi asosiy bo‘lak sanaladi, qolgan bo‘laklar uning atrofida birlashadi. Gapning maqsadi, zamoni va shaxs-soni kesim orqali ifodalanadi. Kesimda ifodalangan harakatning bajaruvchisini ko‘rsatuvchi bo‘lak egadir. Kesim va ega bosh bo‘laklar deyiladi.',
      sents: {
        items: [
          { s: 'Ayrim zavod va fabrikalarda {ishlab chiqarish jarayoni|ega} to‘liq {avtomatlashtirilgan|kesim}.' },
          { s: 'Romanning oxirgi 28 sahifasini bultur {Anvar|ega} {tarjima qilgan edi|kesim}.' },
        ],
      },
    },
    {
      title: 'Ikkinchi darajali bo‘laklar',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Romanning {oxirgi 28|aniqlovchi} {sahifasini|to‘ldiruvchi} {bultur|hol} Anvar tarjima qilgan edi.', d: 'Asosiy mazmun: Anvar tarjima qilgan. Qachon, nimani — ikkinchi darajali ma’lumot.' },
          { s: '{Robot|aniqlovchi} texnologiyalari {tez|hol} rivojlanmoqda.' },
        ],
      },
      tree: {
        root: 'Ikkinchi darajali bo‘laklar',
        branches: [
          { e: '🅰️', t: 'Aniqlovchi', d: 'Otga bog‘lanib, belgisini bildiradi.' },
          { e: '🅱️', t: 'To‘ldiruvchi', d: 'Biror bo‘lakni to‘ldiradi: nimani? kimga?' },
          { e: '🕒', t: 'Hol', d: 'O‘rin, payt, holat, sabab, maqsad, miqdor.' },
        ],
      },
    },
    {
      title: 'Kesim bilan bog‘lanmaydigan bo‘laklar',
      emoji: '✂️',
      rule: 'Kesim bilan munosabatga kirishmaydigan gap bo‘laklari (undalma, kirish va kiritmalar) doim tinish belgilari bilan ajratib yoziladi.',
      sents: {
        items: [
          { s: 'Senga, {do‘stim|undalma}, alohida e’tibor kerak.' },
          { s: '{Darhaqiqat|kirish so‘z}, o‘zlari ham universitetda ishlagan edilar.' },
          { s: '2002-yilda ({o‘shanda men qishloq maktabiga qatnardim|kiritma}) dadam bizni shaharga olib ketdilar.' },
        ],
      },
    },
    {
      title: 'Iboralar va so‘rovnoma',
      emoji: '🗝️',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['peshona teri to‘kilmoq', 'qattiq mehnat qilmoq'],
          ['miridan sirigacha bilmoq', 'har bir jihatini bilmoq'],
          ['tinka-madori qurimoq', 'juda charchamoq'],
          ['uddasidan chiqmoq', 'eplamoq, bajara olmoq'],
          ['fahmi yetmoq', 'tushunmoq'],
          ['xamirdan qil sug‘urganday', 'juda oson, ehtiyotkorlik bilan'],
        ],
      },
      memo: { e: '📋', t: 'Sinfda so‘rovnoma', d: '1) Kelajakda kim bo‘lmoqchisiz? 2) Bu kasbni tanlashingizga nima sabab bo‘lgan? 3) Kasbni egallash uchun nima qilish kerak? — Natijalarni doskaga yozib, tahliliy matn tuzamiz.' },
    },
  ],
};
