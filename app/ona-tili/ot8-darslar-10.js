/* 8-sinf Ona tili — X bob «Orzu va imkon» va chorak takrori (darslik, 2025: 197–222-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D10 = {
  /* ───────────── 1-dars. «O‘zlikni anglash zavqi» ───────────── */
  'ozlikni-anglash': [
    {
      title: '«O‘zlikni anglash zavqi»',
      emoji: '🤖',
      text: 'Yangi bob — «Orzu va imkon». Shavkat Razzoqovning asarida qahramon robot bilan suhbatlashib, o‘zining kimligini anglashga harakat qiladi.',
      art: 'robot',
      cards: [
        { e: '🌠', t: 'Orzu', d: 'Ko‘ngildagi istak. Hali reja yo‘q.' },
        { e: '🎯', t: 'Maqsad', d: 'Muddat va reja qo‘yilgan orzu.' },
      ],
    },
    {
      title: 'Robot bilan suhbat',
      emoji: '💬',
      chat: [
        { who: 'Qahramon', e: '🧑', text: 'O‘zining kimligini biladigan odamlar bormi?' },
        { who: 'Robot', e: '🤖', text: 'Beruniy, Ibn Sino, Navoiy, Forobiy, Umar Xayyom, Motsart, Eynshteyn, Edison...', side: 'r' },
        { who: 'Robot', e: '🤖', text: 'Har bir odam dahoga aylanishi mumkin. Shunchaki birovga buning uchun o‘ttiz yil kerak, boshqa birovga — uch yuz yil.', side: 'r' },
      ],
    },
    {
      title: 'Daho sirri — tirishqoqlik',
      emoji: '💪',
      text: 'Qahramon bolaligida futbol, rubob, rasm chizishga qiziqqan, lekin har safar to‘siqqa duch kelib, voz kechgan.',
      rule: 'Daho bilan oddiy odam farqi iste’dodda emas, tirishqoqlikda. Tirishqoqlik esa o‘z ishini yaxshi ko‘rishdan, unga ixlosdan paydo bo‘ladi.',
      ruleLabel: 'Asosiy fikr',
    },
    {
      title: 'Sharoit hal qiluvchi emas',
      emoji: '🧗',
      cards: [
        { e: '🚀', t: 'K. Siolkovskiy', d: 'Qishloq o‘qituvchisi; yog‘ochdan kosmik kema maketlari yasagan.' },
        { e: '⚕️', t: 'Ibn Sino', d: 'Tanani o‘rganish uchun sharoit yo‘q, xavf katta edi.' },
        { e: '⚗️', t: 'D. Mendeleyev', d: 'Avval jomadon yasaydigan usta sifatida tanilgan.' },
        { e: '🤼', t: 'Pahlavon Mahmud', d: 'Bir umr Xivada po‘stindo‘zlik qilgan.' },
        { e: '🌌', t: 'Umar Xayyom', d: 'Aslida matematik va astronom.' },
      ],
      memo: { d: 'Xulosa: odam tarixda qoladigan biror ish qilmagunicha o‘zining kimligini to‘liq bila olmaydi.' },
    },
    {
      title: 'Matndagi iboralar (10.1)',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Hamma uning iste’dodini {tan oldi|e’tirof etdi}.' },
          { s: 'Yomg‘ir tufayli {rejasi chippakka chiqdi|amalga oshmadi}.' },
          { s: 'Mag‘lubiyatdan {hafsalasi pir bo‘ldi|ko‘ngli qoldi}.' },
          { s: 'Ikkovining bilimi o‘rtasida {osmon bilan yercha farq|juda katta farq} bor.' },
          { s: 'Ustozning so‘zi menga {turtki berdi|undadi}.' },
          { s: 'Nihoyat masalaning {kalavasining uchini topdi|yechimini topdi}.' },
        ],
      },
    },
    {
      title: 'Maqsad jadvali (10.5)',
      emoji: '🗺️',
      text: 'Orzuni maqsadga aylantirish uchun uni bosqichlarga ajratamiz. Namuna:',
      steps: [
        { e: '🎯', t: 'Maqsad', d: 'Dasturchi bo‘lish.' },
        { e: '❓', t: 'Nega muhim?', d: 'Zamonaviy kasb, yaxshi daromad.' },
        { e: '🧰', t: 'Imkoniyat', d: 'Kompyuter, internet platformalari.' },
        { e: '🧱', t: 'To‘siq', d: 'Murakkab kodlar.' },
        { e: '💡', t: 'Yechim', d: 'Avval oson darslardan boshlash, har kuni 30 daqiqa mashq.' },
      ],
    },
  ],

  /* ───────────── 2-dars. Undov, taqlid va modal so‘zlar ───────────── */
  'undov-taqlid-modal': [
    {
      title: 'Alohida guruh so‘zlari',
      emoji: '🎭',
      text: 'Ba’zi so‘zlar narsa, belgi yoki harakatni emas, his-tuyg‘u, tovush yoki so‘zlovchining munosabatini bildiradi.',
      tree: {
        root: 'Alohida guruh so‘zlari',
        branches: [
          { e: '😮', t: 'Undov', d: 'His-hayajon yoki buyruq-xitob.', ex: ['iye', 'voy', 'uf', 'hey', 'xo‘sh'] },
          { e: '🔊', t: 'Taqlid', d: 'Tovush yoki holatga taqlid.', ex: ['taq-taq', 'qiy-chuv', 'yalt-yult', 'milt-milt'] },
          { e: '🧠', t: 'Modal', d: 'So‘zlovchining fikrga munosabati.', ex: ['albatta', 'ehtimol', 'afsus', 'xullas'] },
        ],
      },
    },
    {
      title: 'Undov so‘zlar',
      emoji: '😮',
      rule: 'Undov so‘zlar his-hayajon (iye, voy, uf, bay-bay, o, urree) va buyruq-xitob (hey, hoy, xo‘sh, beh-beh, pish-pish)ni ifodalaydi. Bunday so‘zlar boshqa bo‘laklardan vergul bilan ajratiladi.',
      sents: {
        items: [
          { s: '{Ehhe|his-hayajon}, orzularingiz juda ko‘p-ku!' },
          { s: '{Voy|his-hayajon}, qanday chiroyli!' },
          { s: '{Hoy|buyruq-xitob}, bu yoqqa qara!' },
          { s: '{Urree|his-hayajon}, biz yutdik!' },
        ],
      },
    },
    {
      title: 'Taqlid so‘zlar',
      emoji: '🔊',
      rule: 'Taqlid so‘zlar narsalarning tovushi va holatiga taqlidni bildiradi. Ular takror va juft holda kelganda chiziqcha bilan yoziladi.',
      compare: {
        plain: true,
        labels: ['Tovushga taqlid 🔊', 'Holatga taqlid 👁️'],
        rows: [
          { bad: 'qiy-chuv', good: 'yalt-yult' },
          { bad: 'qars-qurs', good: 'duv-duv' },
          { bad: 'taq-taq', good: 'milt-milt' },
          { bad: 'g‘a-g‘a, gurs-gurs', good: 'jimir-jimir, lip-lip' },
        ],
      },
      sents: {
        items: [
          { s: 'Eshik {taq-taq|tovush} taqilladi.' },
          { s: 'Uzoqda chiroq {milt-milt|holat} yonardi.' },
          { s: 'Hovlida bolalarning {qiy-chuvi|tovush} eshitildi.' },
        ],
      },
    },
    {
      title: 'Modal so‘zlar',
      emoji: '🧠',
      rule: 'Modal so‘zlar so‘zlovchining o‘z fikriga ishonch, gumon, quvonch, afsuslanish munosabatini ifodalaydi. Shuningdek, fikr tartibi va xulosasini bildiradi. Modal so‘zlar boshqa so‘zlardan vergul bilan ajratiladi.',
      table: {
        head: ['Ma’nosi', 'Modal so‘zlar'],
        rows: [
          ['ishonch', 'albatta, shaksiz'],
          ['gumon', 'ehtimol, chamasi, shekilli'],
          ['tasdiq', 'darhaqiqat, haqiqatan'],
          ['xulosa', 'xullas, demak, umuman'],
          ['tartib', 'avvalo, avvalambor'],
          ['dalillash', 'masalan, jumladan'],
          ['achinish / quvonch', 'attang, afsus / xayriyat'],
        ],
      },
    },
    {
      title: 'Modal so‘zlar gapda',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Biz g‘olib chiqamiz, {albatta|ishonch}.' },
          { s: '{Ehtimol|gumon}, bu vazifani siz uddalaysiz.' },
          { s: '{Afsuski|achinish}, poyezdga kechikdik.' },
          { s: '{Xayriyat|quvonch}, hamma sog‘-omon.' },
          { s: '{Demak|xulosa}, mehnat — muvaffaqiyat kaliti.' },
        ],
      },
    },
    {
      title: 'Modal so‘zmi yoki gap bo‘lagi?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Modal so‘z (vergul bilan, bo‘lak emas)', 'Boshqa vazifada (gap bo‘lagi)'],
        rows: [
          { bad: 'Ehtimol, bu vazifani siz uddalaysiz.', good: 'Bo‘ron bo‘lishi ehtimol, qizim.' },
          { bad: 'Chamasi, sayohat qoldiriladi.', good: 'Salimaning chamasi to‘g‘ri chiqdi.' },
          { bad: 'Aftidan, uning aloqasi yo‘q.', good: 'Uning kimligini aftidan bilish qiyin emas.' },
        ],
      },
      memo: { e: '🔑', d: 'Tekshirish: so‘zni olib tashlasangiz, gap buzilmasa — modal so‘z. Buzilsa — gap bo‘lagi.' },
    },
  ],

  /* ───────────── 3-dars. «Muvaffaqiyatli shaxslarning 6 siri» ───────────── */
  'muvaffaqiyat-sirlari': [
    {
      title: '«Muvaffaqiyatli shaxslarning 6 siri»',
      emoji: '🏆',
      text: 'Muvaffaqiyat nima va unga qanday erishiladi? Maqolada mashhur insonlarning odatlari misolida oltita tavsiya beriladi.',
      art: 'orzu',
    },
    {
      title: 'Oltita sir',
      emoji: '🔑',
      steps: [
        { e: '📓', t: 'Kundalik tuting', d: 'E’tiborli bo‘lish, to‘g‘ri qaror qabul qilish. Jon Adams 50 ta kundalik to‘ldirgan.' },
        { e: '☕', t: 'Tanaffus qiling', d: 'Samaradorlik va ijodiy fikrlash oshadi.' },
        { e: '🚶', t: 'Kuniga 15 daqiqa piyoda yuring', d: 'Charlz Dikkens kuniga 10 km dan ortiq yurgan; Bethoven sayrga qalam-qog‘oz bilan chiqqan.' },
        { e: '📚', t: 'Ko‘proq kitob o‘qing', d: 'Xotira va empatiya kuchayadi, stress kamayadi.' },
        { e: '🗣️', t: 'Suhbatdosh toping', d: 'Vaziyatga boshqa tomondan qarashga yordam beradi.' },
        { e: '🧪', t: 'Tajribadan qo‘rqmang', d: 'Edisonning minglab tajribasi muvaffaqiyatsiz bo‘lgan, lekin u 1000 dan ortiq patent egasi.' },
      ],
    },
    {
      title: 'Asosiy fikr',
      emoji: '⭐',
      rule: 'Muvaffaqiyat o‘tkazilgan tajribalar soniga bog‘liq: bitta yutuq barcha muvaffaqiyatsiz urinishlarni «yuvib ketadi».',
      ruleLabel: 'Muallif xulosasi',
      quote: { text: 'Bugun qanday yaxshi ish qilishim kerak?', by: 'Benjamin Franklin (har tong o‘ziga bergan savoli)' },
    },
    {
      title: 'Yangi so‘zlar (10.13)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['patent', 'ixtiro mualliflikini tasdiqlovchi hujjat'],
          ['resurs', 'mavjud zaxira, boylik'],
          ['istiqbol', 'kelajak'],
          ['empatiya', 'boshqalar tuyg‘usini tushunish'],
          ['stress', 'o‘ta hayajon, asabiylik holati'],
          ['duet', 'ikki ijrochi yaratgan asar'],
        ],
      },
    },
    {
      title: 'Imlo qoidalari (10.17)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'sotibolmoq, qarorqabul qilmoq', good: 'sotib olmoq, qaror qabul qilmoq', why: 'Qo‘shma fe’l qismlari ajratib yoziladi.' },
          { bad: 'aytaolmoq, o‘qibchiqmoq', good: 'ayta olmoq, o‘qib chiqmoq', why: 'Ko‘makchi fe’l ajratib yoziladi.' },
          { bad: 'yildan-yilga, kundan-kunga', good: 'yildan yilga, kundan kunga' },
          { bad: 'hechqaysi, harkuni', good: 'hech qaysi, har kuni', why: 'har, hech, shu, hamma — ajratib.' },
          { bad: 'ertayu kech', good: 'erta-yu kech', why: '-u, -yu, -da, -ku, -chi — chiziqcha bilan.' },
          { bad: 'oldi sotdi, sa’y harakat', good: 'oldi-sotdi, sa’y-harakat', why: 'Juft so‘zlar chiziqcha bilan.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. O‘zlashma so‘zlar ───────────── */
  'ozlashma-sozlar': [
    {
      title: 'O‘zlashma so‘zlar',
      emoji: '🌐',
      text: 'Boshqa tillardan kirib kelgan so‘zlar o‘zlashma so‘zlar deyiladi. Tilimizda arabcha, forscha, ruscha va inglizcha o‘zlashmalar ko‘p.',
      rule: 'O‘zlashma so‘z o‘rnida tushunarli o‘zbekcha muqobil bo‘lsa, uni qo‘llash tilni boyitadi va sofligini saqlaydi. Ba’zi atamalarning muqobili yo‘q, ular xalqaro so‘z sifatida qo‘llanadi.',
      tree: {
        root: 'O‘zlashmalar qayerdan?',
        branches: [
          { e: '📜', t: 'Arabcha', ex: ['kitob', 'ilm', 'maktab', 'adabiyot'] },
          { e: '🌹', t: 'Forscha', ex: ['bahor', 'do‘st', 'gul', 'shahar'] },
          { e: '🏙️', t: 'Ruscha va u orqali', ex: ['avtomobil', 'samolyot', 'familiya'] },
          { e: '💻', t: 'Inglizcha', ex: ['bloger', 'podkast', 'heshteg', 'feyk'] },
        ],
      },
    },
    {
      title: 'Ijtimoiy tarmoq so‘zlari (10.19)',
      emoji: '📱',
      compare: {
        plain: true,
        labels: ['O‘zlashma', 'O‘zbekcha muqobil'],
        rows: [
          { bad: 'heshteg — # belgili kalit so‘z', good: 'qulavuz, yo‘lchi' },
          { bad: 'kurator', good: 'murabbiy' },
          { bad: 'chellenj', good: 'chaqiruv' },
          { bad: 'negativ', good: 'salbiy munosabat' },
          { bad: 'parol', good: 'ochgich' },
          { bad: 'feyk', good: 'yolg‘on, soxta' },
          { bad: 'imij', good: 'ko‘rinish, obro‘' },
          { bad: 'skrinshot, bot', good: 'muqobili hali yo‘q' },
        ],
      },
    },
    {
      title: 'Texnika so‘zlari (10.20)',
      emoji: '🚗',
      compare: {
        plain: true,
        labels: ['O‘zlashma', 'Taklif'],
        rows: [
          { bad: 'airbag', good: 'havo yostiqchasi' },
          { bad: 'hayp', good: 'shov-shuv' },
          { bad: 'turniket', good: 'nazorat uskunasi' },
          { bad: 'lokatsiya', good: 'joylashuv, qo‘nim' },
          { bad: 'radar', good: 'xalqaro atama — o‘zgarmaydi' },
        ],
      },
    },
    {
      title: 'Gaplarda: o‘zlashma o‘rniga muqobil',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Bu xabar {soxta|feyk o‘rniga} ekan, ishonmang.' },
          { s: 'Telefonga yangi {ochgich|parol o‘rniga} qo‘ydim.' },
          { s: 'Maktabimizda kitobxonlik {chaqiruvi|chellenj o‘rniga} boshlandi.' },
          { s: 'Xaritada {joylashuvingizni|lokatsiya o‘rniga} yuboring.' },
        ],
      },
    },
    {
      title: 'O‘zlashmalar imlosi (10.22)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'padkast, podkas', good: 'podkast' },
          { bad: 'demakratiya', good: 'demokratiya' },
          { bad: 'avtamobil', good: 'avtomobil' },
          { bad: 'familya', good: 'familiya' },
          { bad: 'kantrakt', good: 'kontrakt' },
          { bad: 'samalyot', good: 'samolyot' },
          { bad: 'psiholog', good: 'psixolog' },
        ],
      },
      examples: ['kongress', 'deklaratsiya', 'kompaniya', 'kosmonavt', 'parhez', 'monitor', 'pedagog', 'transport', 'laborant'],
    },
    {
      title: 'Muhokama (10.21)',
      emoji: '🎙️',
      compare: {
        plain: true,
        labels: ['O‘zlashmalar tilni boyitadi', 'O‘zlashmalar tilga zarar'],
        rows: [
          { bad: 'Yangi tushunchalar uchun tayyor nom beradi', good: 'Muqobili bor so‘zni siqib chiqaradi' },
          { bad: 'Xalqaro muloqotni osonlashtiradi', good: 'Nutqni tushunarsiz qiladi' },
        ],
      },
      memo: { e: '⚖️', d: 'Oltin o‘rtalik: muqobili bor bo‘lsa — o‘zbekchasini ishlating; muqobili yo‘q xalqaro atamani esa to‘g‘ri yozing.' },
    },
  ],

  /* ───────────── 5-dars. «Parvoz qilgan orzular» ───────────── */
  'parvoz-qilgan-orzular': [
    {
      title: '«Parvoz qilgan orzular»',
      emoji: '🕊️',
      audio: A8['parvoz-qilgan-orzular'],
      text: 'Audiomatn — «Ibrat farzandlari» loyihasi rahbari Rustam Qoriyev bilan suhbat.',
      rule: '«Ibrat farzandlari» loyihasining maqsadi — xorijiy tillarni bepul, sodda, tizimli va kreativ usulda o‘rgatish.',
      ruleLabel: 'Loyiha maqsadi',
    },
    {
      title: 'Suhbatdan',
      emoji: '💬',
      chat: [
        { who: 'Rustam Qoriyev', e: '🧑', text: 'Yoshligimdan ingliz tilini o‘rganib, chet elda o‘qishni orzu qilardim, lekin xohishning o‘zi bilan ish bitmas ekan.' },
        { who: 'Rustam (ustoziga)', e: '🧑', text: 'Hozircha bepul o‘qib tursam maylimi, kelgusida barchasini sizga qaytaraman.' },
        { who: 'Ustoz', e: '👨‍🏫', text: 'Faqat bitta shart bilan roziman. Kelajakda o‘zing kabi bolalarga til o‘rgatasan.', side: 'r' },
      ],
      memo: { e: '📜', d: 'Is’hoqxon Ibrat o‘ndan ortiq xorijiy tilni bilgan va ularni bepul o‘rgatgan. Loyiha nomi shundan.' },
    },
    {
      title: 'O‘zlashmalar va muqobillar (10.25)',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['O‘zlashma', 'Muqobili'],
        rows: [
          { bad: 'kontrakt', good: 'shartnoma' },
          { bad: 'biznes', good: 'tadbirkorlik' },
          { bad: 'doska', good: 'yozuv taxtasi, xattaxta' },
          { bad: 'kreativ', good: 'ijodiy' },
          { bad: 'grant', good: 'homiylik mablag‘i' },
        ],
      },
    },
    {
      title: 'Tavakkal va maqsad',
      emoji: '🎯',
      text: 'Suhbatdosh maqsad oliy bo‘lsa, tavakkal qilishdan qo‘rqmaslikni tavsiya qiladi. U til bilish tufayli bir odamning hayotini saqlab qolganini aytib, xorijiy tilning ahamiyatini uqtiradi.',
      cards: [
        { e: '📖', t: '«Mutolaa»', d: 'Kitobxonlik platformasi.' },
        { e: '🎓', t: '«Xon akademiyasi»', d: 'Bepul onlayn darslar.' },
        { e: '🚀', t: '«Yoshlar akademiyasi»', d: 'Yoshlar uchun loyiha.' },
      ],
    },
    {
      title: 'Loyiha taqdimoti (10.30–10.32)',
      emoji: '🎤',
      text: 'Grant uchun o‘z loyihangizni taqdim eting. Har mezon — 3 ball:',
      facts: [
        { n: '3', l: 'Maqsadga mos nom' },
        { n: '3', l: 'Ramz (logotip)' },
        { n: '3', l: 'Maqsad tushunarli va foydali' },
        { n: '3', l: 'Adabiy talaffuz' },
        { n: '3', l: 'Tana tili' },
        { n: '3', l: 'Ovoz va intonatsiya' },
        { n: '3', l: 'Diqqatni tortuvchi jumlalar' },
      ],
    },
  ],

  /* ───────────── 6-dars. Rasmiy xat ───────────── */
  'rasmiy-xat': [
    {
      title: 'Rasmiy xat: iltimos va so‘rov xati',
      emoji: '✉️',
      text: 'Rasmiy xat shaxsiy xatdan rasmiy uslubi va aniq tuzilishi bilan farq qiladi.',
      rule: 'Iltimos/so‘rov xati so‘rash, ma’lumot olish, iltimos mazmunida yoziladi. Bunday xatlar muassasaning ish qog‘oziga yozilganda jo‘natilish sanasi, jo‘natma raqami ko‘rsatiladi.',
      steps: [
        { e: '1', t: 'Xat oluvchi', d: 'Tashkilot va mansabdor shaxsning nomi.' },
        { e: '2', t: 'Matn', d: 'Murojaat, iltimos, sabab, minnatdorlik.' },
        { e: '3', t: 'Ilova', d: 'Zarur bo‘lgan hollarda.' },
      ],
    },
    {
      title: 'Xat namunasi (10.35)',
      emoji: '📝',
      doc: {
        title: 'Iltimos xati',
        text: 'Yunusobod tumanidagi 8-maktab direktori O. T. Tursunovga. Hurmatli Otabek Tohirovich! «Zukko kitobxon» musobaqasida ishtirok etishi uchun D. Turg‘unovani darslardan ozod etishingizni so‘raymiz. Hamkorlik uchun minnatdorchilik bildiramiz.',
        from: 'Hurmat bilan, musobaqa koordinatori Sh. Imomqulov, 2025-yil 18-may',
      },
    },
    {
      title: 'Ariza va rasmiy xat farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ariza', 'Iltimos / so‘rov xati'],
        rows: [
          { bad: 'Shaxs o‘z nomidan yozadi', good: 'Ko‘pincha tashkilot nomidan yoziladi' },
          { bad: 'Kimdan: «...dan» qismi yuqorida', good: 'Imzo qismida lavozim ko‘rsatiladi' },
          { bad: '«so‘rayman»', good: '«so‘raymiz», «murojaat qilmoqdamiz»' },
          { bad: 'Murojaat so‘zi shart emas', good: '«Hurmatli ...!» murojaati bilan boshlanadi' },
        ],
      },
    },
    {
      title: 'Rasmiy xatning tili (10.37)',
      emoji: '🎩',
      compare: {
        rows: [
          { bad: 'murojat qilmoqchimiz', good: 'murojaat qilmoqchimiz' },
          { bad: 'minatdorlik bildiramiz', good: 'minnatdorchilik bildiramiz' },
          { bad: 'xurmat bilan, hurmat blan', good: 'hurmat bilan' },
          { bad: '2025.22.05', good: '2025-yil 22-may yoki 22.05.2025' },
          { bad: 'Azizov A.D.ga', good: 'A. D. Azizovga' },
        ],
      },
    },
    {
      title: 'Uslubiy xatolar (10.39)',
      emoji: '🩺',
      compare: {
        rows: [
          { bad: 'murojaat qilyapmiz', good: 'murojaat qilmoqdamiz', why: '-yap so‘zlashuvga xos; rasmiy uslubda -moqda.' },
          { bad: 'yordam ko‘rsatishingizni istaymiz', good: 'yordam ko‘rsatishingizni so‘raymiz' },
          { bad: 'anjomlar yomon bo‘lib ketgani sababli', good: 'anjomlar eskirgani sababli' },
          { bad: 'zudlik bilan ajratishingizni talab qilamiz', good: 'ajratishingizni so‘raymiz', why: 'Talab va buyruq ohangi yo‘q.' },
        ],
      },
    },
    {
      title: 'Xat qismlarini tartiblaymiz (10.36)',
      emoji: '🧩',
      steps: [
        { e: '1', t: 'Kimga', d: 'Toshkent shahri Axborot-kutubxona markazi direktori U. S. Hasanovga' },
        { e: '2', t: 'Murojaat', d: 'Maktab kutubxonasini yangi badiiy adabiyotlar bilan ta’minlash bo‘yicha yordam so‘rab murojaat qilmoqdamiz.' },
        { e: '3', t: 'Aniqlashtirish', d: 'Xususan, 5–11-sinf o‘quvchilari uchun zamonaviy bolalar adabiyoti, mumtoz va jahon adabiyoti namunalari kerak.' },
        { e: '4', t: 'Iltimos va minnatdorlik', d: 'Amaliy yordam ko‘rsatishingizni so‘raymiz. Hamkorligingiz uchun oldindan minnatdorchilik bildiramiz.' },
        { e: '5', t: 'Imzo va sana', d: 'Hurmat bilan, maktab direktori O. K. Azizov; 2025-yil 18-mart' },
      ],
    },
  ],

  /* ───────────── 7-dars. «Imkoniyatni o‘zing yarat!» va chorak takrori ───────────── */
  'imkoniyat-yarat': [
    {
      title: '«Imkoniyat berilishini kutma, uni o‘zing yarat!»',
      emoji: '🚪',
      quote: { text: 'Har ne istarsen, o‘zingdin istagil.', by: 'Alisher Navoiy' },
      text: 'Bu maqollar «imkoniyatdan foydalanish» mavzusida birlashadi (10.41):',
      examples: ['Temirni qizig‘ida bos.', 'Izlagan imkon topar.', 'Tishing borida tishlab qol, kuching borida ishlab qol.', 'Holi yetmagan bo‘yrasida qolar.', 'Qush qanoti bilan.'],
    },
    {
      title: 'Vaziyatlar (10.42)',
      emoji: '🧭',
      compare: {
        plain: true,
        labels: ['Muammo', 'Imkoniyat yaratish'],
        rows: [
          { bad: 'Jurnalist bo‘lmoqchi, lekin to‘garak va ustoz yo‘q', good: 'Maktab gazetasi, blog orqali o‘zini sinab ko‘rish' },
          { bad: 'IT ga qiziqadi, lekin oyog‘i lat yegan', good: 'Uyda onlayn darslar orqali o‘rganish' },
          { bad: 'Robot sensori ishlamayapti', good: 'Muqobil yechim izlash, do‘stlardan yordam so‘rash' },
        ],
      },
      rule: 'Har kim o‘z hayotining boshqaruvchisi: imkoniyatni kutmasdan, uni yaratishi va har qanday vaziyatda oqilona yo‘l tuta olishi kerak.',
      ruleLabel: 'Asosiy fikr',
    },
    {
      title: 'Maqola rejasi (10.44–10.45)',
      emoji: '📝',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Imkoniyat nima va qanday paydo bo‘ladi?' },
        { e: '💪', t: 'Asosiy qism', d: 'Iroda va tirishqoqlik; muvaffaqiyatli shaxslar misoli; kutib o‘tirishning zarari.' },
        { e: '🎯', t: 'Xulosa', d: 'Har kim imkoniyatni o‘zi yaratishi kerak.' },
      ],
      memo: { e: '❝', d: 'Iqtibos: «Agar imkoniyat taqillatmayotgan bo‘lsa, eshik quring» (Milton Berl).' },
    },
    {
      title: 'Til sandig‘i: «qozondi»',
      emoji: '🧳',
      text: 'Nega «g‘alaba qozondi» deymiz? Eshqobil Shukur tushuntiradi:',
      steps: [
        { e: '📗', t: 'qazg‘anch', d: '«Devonu lug‘otit-turk»da — ishlab topish, kasb, daromad.' },
        { e: '🏆', t: 'qozonmoq', d: 'G‘alaba ham, hurmat ham ishlab topiladi.' },
        { e: '🪨', t: 'To‘nyuquq bitiktoshi', d: 'Qadimda so‘z yolg‘iz kelgan: «Eltarish xoqon qozonmasa...»' },
        { e: '🗺️', t: 'Nomlar', d: 'Amir Qazag‘an, Qazanjik — shu ildizdan.' },
      ],
    },
    {
      title: 'Chorak takrori: imlo',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'doyir', good: 'doir' },
          { bad: 'mutoala', good: 'mutolaa' },
          { bad: 'shakil', good: 'shakl' },
          { bad: 'har doyim', good: 'har doim' },
          { bad: 'kundan-kun', good: 'kundan kunga' },
          { bad: 'hayir', good: 'xayr' },
          { bad: 'Oq qo‘rg‘on', good: 'Oqqo‘rg‘on' },
          { bad: 'asvalt', good: 'asfalt' },
        ],
      },
      memo: { d: 'To‘g‘ri yozilganlar: ta’m, mutoyiba, afv.' },
    },
    {
      title: 'Yil xaritasi',
      emoji: '🗺️',
      tree: {
        root: '8-sinf Ona tili',
        branches: [
          { e: '🔤', t: 'Leksika', ex: ['sinonim', 'omonim', 'paronim', 'ibora', 'neologizm', 'o‘zlashma'] },
          { e: '🧩', t: 'Morfologiya', ex: ['egalik', 'fe’l nisbati', 'olmosh', 'yordamchi so‘zlar', 'modal'] },
          { e: '✒️', t: 'Sintaksis', ex: ['aniqlovchi', 'ko‘chirma / o‘zlashtirma', 'umumlashtiruvchi so‘z'] },
          { e: '📄', t: 'Nutq', ex: ['esse', 'ariza', 'rasmiy xat', 'intervyu', 'reklama'] },
        ],
      },
    },
  ],
};
