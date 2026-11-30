/* 8-sinf Ona tili — IX bob «Inson va jamiyat» (darslik, 2025: 180–195-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D9 = {
  /* ───────────── 1-dars. «Yaxshilikni o‘z vaqtida qil» ───────────── */
  'yaxshilik-vaqtida': [
    {
      title: '«Yaxshilikni o‘z vaqtida qil»',
      emoji: '🤝',
      text: 'Yangi bob — «Inson va jamiyat». Kavsar Turdiyevaning hikoyasi oromgohdagi musobaqa haqida. Bu oromgohda bolalar ota-onasi bergan pulni ishlata olmas edi — pulni musobaqada g‘olib bo‘lib topish kerak edi!',
      art: 'sport',
    },
    {
      title: 'Hikoya voqealari',
      emoji: '🚴',
      steps: [
        { e: '🏃', t: 'Jamoa', d: 'Ahror — yuguruvchi, Shamshod — balandlikka, Botir — uzunlikka sakrovchi, Akbar — velosipedchi.' },
        { e: '🥇', t: 'Yutuqlar', d: 'Ahror yugurishda birinchi; Shamshod va Botir ham yaxshi natija ko‘rsatdi.' },
        { e: '🦔', t: 'Poyga', d: 'Oxirgi musobaqa — velosiped poygasi. Akbar oldinda; yo‘ldan chiqqan tipratikanni chetlab o‘tadi.' },
        { e: '💥', t: 'Sinov', d: 'Orqada Odilning velosipedi ag‘dariladi. Akbar onasining gapini eslaydi.' },
        { e: '❤️', t: 'Tanlov', d: 'Akbar to‘xtab Odilga yordam beradi. Baxtiyor o‘zib ketib birinchi keladi.' },
        { e: '🏆', t: 'Hay’at qarori', d: '«Akbar g‘alabasidan o‘rtog‘ining sog‘lig‘ini ustun qo‘ydi!» — 1-o‘rin Akbarning jamoasiga.' },
      ],
    },
    {
      title: 'Hikoya g‘oyasi',
      emoji: '💡',
      quote: { text: 'Yaxshilikni kechiktirmay, vaqtida qilish kerak.', by: 'Akbarning onasi' },
      memo: { e: '🌟', t: 'G‘oya', d: 'G‘alabadan ham insoniylik ustun. Yaxshilik qilish uchun qulay vaqtni kutmaslik kerak — u ko‘pincha aynan noqulay paytda kerak bo‘ladi.' },
    },
    {
      title: 'Yangi so‘zlar (9.1)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['o‘zgacha', 'boshqacha, alohida'],
          ['qizg‘in', 'jo‘shqin, faol'],
          ['raqib', 'bellashuvdagi qarshi tomon'],
          ['hay’at', 'qaror chiqaruvchi guruh, komissiya'],
          ['nashida', 'zavq, huzur'],
        ],
      },
    },
    {
      title: 'Hukmlarni tekshiramiz (9.2)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Hikoyaga ko‘ra'],
        rows: [
          { bad: 'Pul jamoa a’zolariga turlicha taqsimlanardi.', good: 'Har bir a’zoga teng taqsimlanardi.' },
          { bad: 'Shamshod uzunlikka sakradi.', good: 'Shamshod balandlikka sakradi.' },
          { bad: 'Baxtiyorning jamoasi g‘olib bo‘ldi.', good: 'G‘olib — Akbarning jamoasi.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri: bolalar faqat musobaqada topgan pulni ishlata olardi; velosiped poygasi oxirgi musobaqa edi va 3 aylanishdan iborat edi.' },
    },
    {
      title: 'Qahramon tavsifi (9.6)',
      emoji: '🧑',
      text: 'Qahramonga tavsif yozganda uning xatti-harakatidan xulosa chiqaramiz:',
      sents: {
        items: [
          { s: 'Akbar — {mehribon|sifat} va {mard|sifat} bola: u g‘alabadan {o‘rtog‘ining sog‘lig‘ini ustun qo‘ydi|dalil}.' },
          { s: 'U hatto {tipratikanni ham ayadi|dalil} — demak, jonivorlarga ham {mehrli|sifat}.' },
          { s: 'Akbar {onasining nasihatini unutmagan|dalil} — u {tarbiyali|sifat} farzand.' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Bosh harflar imlosi. Piktogrammalar ───────────── */
  'bosh-harf-imlosi': [
    {
      title: 'Bosh harflar imlosi',
      emoji: '🔠',
      text: 'Manzil, mahalla, ism, OTM, gazeta, bayram — bularning hammasi atoqli otlar va bosh harf bilan yoziladi.',
      rule: 'Kishi ismlari, joy nomlari, tashkilot, korxona, nashriyot, gazeta-jurnal, bayram, orden-medal va unvon nomlari bosh harf bilan yoziladi. Ko‘p so‘zli nomlarda odatda birinchi so‘z bosh harf bilan yoziladi; tarkibidagi atoqli ot o‘z holicha qoladi.',
      tree: {
        root: 'Bosh harf bilan',
        branches: [
          { e: '👤', t: 'Kishi ismlari', ex: ['Alisher Navoiy', 'To‘lqin bobo'] },
          { e: '📍', t: 'Joy nomlari', ex: ['Bektemir tumani', 'Markaziy Osiyo'] },
          { e: '🏛️', t: 'Tashkilotlar', ex: ['Toshkent davlat sharqshunoslik universiteti'] },
          { e: '🎉', t: 'Bayramlar', ex: ['Navro‘z bayrami', 'Xotira va qadrlash kuni'] },
          { e: '📰', t: 'Shartli nomlar', ex: ['«Saodat» jurnali', '«Oltin yulduz» medali'] },
        ],
      },
    },
    {
      title: 'To‘g‘ri yozamiz (9.9)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'toshkent davlat sharqshunoslik universiteti', good: 'Toshkent davlat sharqshunoslik universiteti', why: 'Faqat birinchi so‘z bosh harf bilan.' },
          { bad: 'muqimiy nomidagi musiqali drama teatri', good: 'Muqimiy nomidagi musiqali drama teatri' },
          { bad: 'oltin yulduz medali', good: '«Oltin yulduz» medali', why: 'Shartli nom qo‘shtirnoqda, bosh harf bilan.' },
          { bad: 'navro‘z bayrami', good: 'Navro‘z bayrami' },
          { bad: 'sharq darmoni firmasi', good: '«Sharq darmoni» firmasi' },
        ],
      },
      memo: { e: '🔑', d: 'Qoida: nom shartli (o‘z ma’nosida emas) bo‘lsa, qo‘shtirnoqqa olinadi — «Sharq darmoni», «Saodat». Turdosh so‘z (firma, jurnal, medal) qo‘shtirnoqdan tashqarida va kichik harf bilan.' },
    },
    {
      title: 'Imlo qoidalari xaritasi (9.10)',
      emoji: '🗺️',
      tree: {
        root: 'Imlo qoidalari',
        branches: [
          { e: '🔗', t: 'Qo‘shib yozish', ex: ['To‘rtko‘l', 'millatlararo', 'sakkizoyoq', 'sherdil', 'o‘shancha'] },
          { e: '↔️', t: 'Ajratib yozish', ex: ['bu yerda', 'har vaqt', 'bir zum'] },
          { e: '➖', t: 'Chiziqcha bilan', ex: ['kecha-yu kunduz', 'to‘ppa-to‘g‘ri', 'biz-a'] },
          { e: '🧩', t: 'Asos + qo‘shimcha', ex: ['obro‘yim', 'qishlog‘im', 'huquqi'] },
        ],
      },
    },
    {
      title: 'Taqiq piktogrammalari (9.12–9.13)',
      emoji: '🚫',
      text: 'Piktogramma — so‘zsiz tushuniladigan belgi. Har bir taqiq belgisining o‘z joyi bor:',
      cards: [
        { e: '🏊', t: 'Cho‘milish mumkin emas!', d: 'Xavfli suv havzalari, suv omborlari.' },
        { e: '🍔', t: 'Ovqatlanmang!', d: 'Kutubxona, kompyuter xonasi, muzey.' },
        { e: '🗑️', t: 'Chiqindi tashlamang!', d: 'Park, ko‘cha, jamoat joylari.' },
        { e: '📵', t: 'Qurilmadan foydalanmang!', d: 'Shifoxona, laboratoriya, parvoz payti.' },
        { e: '🔥', t: 'Gugurt chaqmang!', d: 'Yonilg‘i ombori, kimyo laboratoriyasi.' },
        { e: '📸', t: 'Chaqnoq bilan suratga olmang!', d: 'Muzey, ko‘rgazma, konsert.' },
      ],
    },
    {
      title: 'Ko‘chirmadan o‘zlashtirmaga (9.14)',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Ko‘chirma gapli qo‘shma gap', 'O‘zlashtirma gap'],
        rows: [{ bad: 'Bobom: «Bu yerda cho‘milish mumkin emasligini bildiruvchi belgi o‘rnatilgan, Azamat», — dedi.', good: 'Bobom Azamatga bu yerda cho‘milish mumkin emasligini bildiruvchi belgi o‘rnatilganini aytdi.' }],
      },
      steps: [
        { e: '1', t: 'Muallif gapining egasi', d: 'O‘zlashtirma gapning egasi bo‘ladi: bobom.' },
        { e: '2', t: 'Kesim o‘zgaradi', d: 'dedi → aytdi.' },
        { e: '3', t: 'Ko‘chirma kesimi', d: '-ganini shaklini oladi: o‘rnatilgan → o‘rnatilganini.' },
        { e: '4', t: 'Undalma', d: 'To‘ldiruvchiga aylanadi: Azamat → Azamatga.' },
      ],
    },
  ],

  /* ───────────── 3-dars. Yordamchi so‘zlar. Ko‘makchilar ───────────── */
  komakchilar: [
    {
      title: 'Yordamchi so‘zlar',
      emoji: '🧰',
      text: 'Ba’zi so‘zlar o‘zicha mustaqil ma’noga ega emas, lekin gapda juda muhim ish bajaradi: so‘zlarni ulaydi yoki gapga qo‘shimcha ma’no beradi.',
      rule: 'Yordamchi so‘zlar mustaqil ma’noga ega emas: ko‘makchi so‘zlarni tobelantirib bog‘laydi, bog‘lovchi bo‘lak va gaplarni bog‘laydi, yuklama qo‘shimcha ma’no yuklaydi.',
      tree: {
        root: 'Yordamchi so‘zlar',
        branches: [
          { e: '🌉', t: 'Ko‘makchi', d: 'Ikki so‘zni tobelantirib bog‘laydi.', ex: ['orqali', 'uchun', 'bilan', 'haqida'] },
          { e: '🔗', t: 'Bog‘lovchi', d: 'Teng bo‘lak va gaplarni bog‘laydi.', ex: ['va', 'ya’ni', 'lekin', 'chunki'] },
          { e: '✨', t: 'Yuklama', d: 'Qo‘shimcha ma’no yuklaydi.', ex: ['ham', '-mi', 'faqat', '-ku'] },
        ],
      },
    },
    {
      title: 'Uchalasi bitta gapda (9.18)',
      emoji: '🔎',
      sents: {
        items: [
          { s: '... {ya’ni|bog‘lovchi} umuminsoniy {va|bog‘lovchi} milliy qadriyatlar asosidagi ta’lim-tarbiya {orqali|ko‘makchi} farzandlarimiz ongida sog‘lom hayot tarzini {ham|yuklama} shakllantirish lozim.' },
        ],
      },
    },
    {
      title: 'Ko‘makchi yoki mustaqil so‘z? (9.19)',
      emoji: '⚖️',
      text: 'Ba’zi so‘zlar ham ko‘makchi, ham mustaqil so‘z bo‘lib kela oladi. Farqi — ma’nosida:',
      compare: {
        plain: true,
        labels: ['Ko‘makchi (ma’nosi xiralashgan)', 'Mustaqil so‘z (o‘z ma’nosida)'],
        rows: [
          { bad: 'Gap kitob ustida borardi. (haqida)', good: 'Kitoblar stol ustida turibdi. (ust qismi)' },
          { bad: 'Oylikka qarab yashashadi. (muvofiq)', good: 'U menga qarab xo‘rsindi. (ko‘zini tikib)' },
          { bad: 'Maktab tomon ketdi. (sari)', good: 'Kvadratning tomonlari teng. (yon chiziq)' },
          { bad: 'To‘ydan ilgari borishdi. (oldin)', good: 'Ilgari qumg‘onda choy damlashgan. (avvallari)' },
          { bad: 'U xalq orasida edi. (ichida)', good: 'Xat kitob orasida edi. (varaqlar oralig‘i)' },
        ],
      },
    },
    {
      title: 'Sof va vazifadosh ko‘makchilar',
      emoji: '🧩',
      tree: {
        root: 'Ko‘makchilar',
        branches: [
          { e: '💎', t: 'Sof ko‘makchilar', d: 'Faqat ko‘makchi vazifasida keladi, boshqa ma’nosi yo‘q.', ex: ['bilan', 'uchun', 'kabi', 'singari', 'sari', 'sayin', 'uzra'] },
          { e: '🔄', t: 'Vazifadosh ko‘makchilar', d: 'Aslida ot, ravish yoki fe’l bo‘lib, ko‘makchi vazifasiga o‘tgan.', ex: ['ustida', 'orasida', 'tomon', 'ilgari', 'qarab', 'keyin'] },
        ],
      },
    },
    {
      title: 'Ko‘makchi qaysi kelishikdan keyin keladi? (9.20)',
      emoji: '🧷',
      morph: {
        items: [
          { parts: [{ t: 'do‘st', l: 'bosh kelishik', c: 'blue' }, { t: 'bilan', l: 'ko‘makchi', c: 'amber' }], d: 'uchun, kabi, singari, orqali, bo‘ylab, bo‘yicha, sayin' },
          { parts: [{ t: 'uy-ning', l: 'qaratqich', c: 'blue' }, { t: 'oldida', l: 'ko‘makchi', c: 'amber' }], d: 'ustida, ostida, ichida, orqasida' },
          { parts: [{ t: 'qoida-ga', l: 'jo‘nalish', c: 'blue' }, { t: 'muvofiq', l: 'ko‘makchi', c: 'amber' }], d: 'yarasha, sari, qaramay, doir, binoan, qarata' },
          { parts: [{ t: 'dars-dan', l: 'chiqish', c: 'blue' }, { t: 'keyin', l: 'ko‘makchi', c: 'amber' }], d: 'so‘ng, tashqari, boshqa, ilgari, buyon, oshib' },
        ],
      },
    },
    {
      title: 'Ko‘makchilar gapda (9.21)',
      emoji: '✍️',
      sents: {
        title: '«Kechagi kunim» — namuna',
        items: [
          { s: 'Darsdan {keyin|ko‘makchi} kutubxona {tomon|ko‘makchi} yo‘l oldim.' },
          { s: 'Yomg‘irga {qaramay|ko‘makchi} do‘stlarim {bilan|ko‘makchi} uchrashdim.' },
          { s: 'Kechgacha {qadar|ko‘makchi} kitob o‘qidim, ukam {uchun|ko‘makchi} ertak tanladim.' },
          { s: 'Kitoblar {orasida|ko‘makchi} eski maktub topdim.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. «Millionlarga yo‘ldosh platforma» ───────────── */
  'mutolaa-platforma': [
    {
      title: '«Millionlarga yo‘ldosh platforma»',
      emoji: '📱',
      text: 'Sa’dulla Quronovning maqolasi «Mutolaa» loyihasi haqida. Elektron kitoblarni qaysi ilovadan izlaysiz? Bu loyiha kitobxonlikni yangi bosqichga olib chiqdi.',
      art: 'kitob',
    },
    {
      title: '«Ildiz» to‘plami',
      emoji: '🌱',
      cards: [
        { e: '💡', t: 'G‘oya', d: 'Ulug‘ ajdodlarimizning bolaligi aks etgan sodda tildagi kitoblar kerak edi.' },
        { e: '🌳', t: 'Nomi', d: 'Navoiy, Bobur, Ulug‘bek, Ibn Sino, Beruniy — qadriyatlarimiz ildizi.' },
        { e: '📚', t: 'Tarkibi', d: '10 ta rasmli kitob — elektron va animatsion shaklda.' },
        { e: '🤖', t: 'Texnologiya', d: 'Sun’iy idrok yordamida kitob suratlari asosida multfilmlar.' },
      ],
    },
    {
      title: 'Loyiha raqamlarda',
      emoji: '📊',
      facts: [
        { n: '740', l: 'asar sifatli ovozlashtirildi' },
        { n: '30+', l: 'dublyaj aktyori ishtirok etdi' },
        { n: '~10', l: 'nashriyot bilan shartnoma' },
        { n: 'har oy', l: '«She’riyat kechasi»' },
      ],
      memo: { e: '🎬', t: 'Yangi janr — kitobkino', d: 'Kitob asosida hujjatli film: «Qo‘rqma», «Unsin», «Kichkina shahzoda», «Chol va dengiz».' },
    },
    {
      title: 'Muallif xulosasi',
      emoji: '⚖️',
      compare: {
        labels: ['Keng tarqalgan fikr', 'Muallif dalili'],
        rows: [{ bad: 'Yoshlar kitob o‘qimay qo‘ydi.', good: 'Ilovadagi raqamlar buning aksini isbotlaydi: kitobxonlar ko‘p.' }],
      },
      rule: '«Mutolaa» — kitobxonlikni ommalashtiruvchi platforma.',
      ruleLabel: 'Asosiy fikr',
    },
    {
      title: 'Yangi so‘zlar (9.22)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['renessans', 'uyg‘onish davri'],
          ['platforma', 'onlayn xizmatlar maydoni'],
          ['sun’iy idrok', 'kompyuterning inson kabi fikrlash qobiliyati'],
          ['noshirlik', 'kitob nashr etish faoliyati'],
          ['audiokitob', 'ovozlashtirilgan kitob'],
          ['illyustrator', 'kitobga rasm chizuvchi rassom'],
        ],
      },
    },
    {
      title: 'Imloviy tekshirish (9.26)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Xar bohor', good: 'Har bahor' },
          { bad: 'sumalag', good: 'sumalak' },
          { bad: 'Marxamat', good: 'Marhamat' },
          { bad: 'honadon, hovich', good: 'xonadon, hovuch' },
          { bad: 'tabasum, hushbo‘y xidi', good: 'tabassum, xushbo‘y hidi' },
          { bad: 'mehir, muxabbat', good: 'mehr, muhabbat' },
        ],
      },
      memo: { e: '🔑', d: 'Eng ko‘p adashtiriladigan juftlik — h va x: har, hid, hovuch, muhabbat, marhamat — h; xayr, xonadon, xushbo‘y — x. Shubha bo‘lsa, imlo lug‘atidan tekshiring.' },
    },
  ],

  /* ───────────── 5-dars. Evfemizmlar. Bog‘lovchilar ───────────── */
  'evfemizm-boglovchi': [
    {
      title: 'Evfemizm',
      emoji: '🕊️',
      text: 'Ba’zi so‘zlarni to‘g‘ridan to‘g‘ri aytish noqulay yoki qo‘pol tuyuladi. Shunda yumshoqroq, odobli ifoda ishlatamiz.',
      rule: 'Evfemizm — so‘zlovchiga aytish noqulay, noo‘rin yoki qo‘pol tuyulgan so‘zlarning sinonimi sifatida paydo bo‘lgan so‘z va iboralar: o‘lmoq — vafot etmoq, dunyodan ko‘z yummoq.',
      compare: {
        plain: true,
        labels: ['Qo‘pol / noqulay', 'Evfemizm'],
        rows: [
          { bad: 'o‘lmoq', good: 'vafot etmoq, dunyodan ko‘z yummoq' },
          { bad: 'kar', good: 'qulog‘i og‘ir' },
          { bad: 'ko‘r', good: 'ko‘zi ojiz' },
          { bad: 'qo‘rqoq', good: 'yuraksiz (A. Qodiriy)' },
          { bad: 'qamoq', good: 'yopiqliq (Shukrullo)' },
          { bad: 'xotin', good: 'ahliyat, rafiqa (Cho‘lpon)' },
        ],
      },
      memo: { d: 'Evfemizm nutqni madaniyatli, odobli qiladi va suhbatdoshning ko‘nglini og‘ritmaydi.' },
    },
    {
      title: 'So‘z va ibora ma’nodoshligi (9.27)',
      emoji: '👯',
      morph: {
        items: [
          { parts: [{ t: 'o‘ta ochko‘z', c: 'slate' }], eq: 'nafsi hakalak otgan' },
          { parts: [{ t: 'betayin', c: 'slate' }], eq: 'vasiqasi yo‘q' },
          { parts: [{ t: 'turqi sovuq', c: 'slate' }], eq: 'diydori nomuborak' },
          { parts: [{ t: 'ziqna, xasis', c: 'slate' }], eq: 'mirquruq' },
          { parts: [{ t: 'olifta', c: 'slate' }], eq: 'tamtam' },
        ],
      },
    },
    {
      title: 'Bog‘lovchilar',
      emoji: '🔗',
      rule: 'Bog‘lovchilar so‘z va gaplarni bog‘laydigan yordamchi so‘zlardir.',
      tree: {
        root: 'Teng bog‘lovchilar',
        d: 'Teng huquqli bo‘lak va gaplarni bog‘laydi',
        branches: [
          { e: '➕', t: 'Biriktiruv', ex: ['va', 'hamda', 'bilan', '-u (-yu)', '-da', 'ham'] },
          { e: '↔️', t: 'Zidlov', ex: ['ammo', 'lekin', 'biroq', 'balki'] },
          { e: '🔀', t: 'Ayiruv', ex: ['yo...yo', 'yoki', 'goh...goh', 'dam...dam'] },
          { e: '🚫', t: 'Inkor', ex: ['na...na'] },
        ],
      },
    },
    {
      title: 'Ergashtiruvchi bog‘lovchilar',
      emoji: '⛓️',
      tree: {
        root: 'Ergashtiruvchi bog‘lovchilar',
        d: 'Bir gapni ikkinchisiga tobe qilib bog‘laydi',
        branches: [
          { e: '🔍', t: 'Aniqlov', ex: ['ya’ni', '-ki'] },
          { e: '❓', t: 'Sabab', ex: ['chunki', 'negaki'] },
          { e: '🪞', t: 'O‘xshatish', ex: ['go‘yo', 'go‘yoki'] },
          { e: '🔐', t: 'Shart', ex: ['agar', 'mabodo', 'basharti', 'garchi'] },
          { e: '🎯', t: 'Maqsad', ex: ['toki'] },
        ],
      },
    },
    {
      title: 'Bog‘lovchilar badiiy matnda (9.30)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Buxoroga qarindoshlarimizni ko‘rgani bordik {va|biriktiruv} obidalarni tomosha qildik.' },
          { s: 'Men nima uchun qilayotganimni bilaman, {lekin|zidlov} sizlar bilmaysizlar. (A. Qahhor)' },
          { s: 'Bir hiyla o‘ylab chiqdim{-da|biriktiruv}, eski maktab sari jo‘nadim. (A. Qodiriy)' },
          { s: 'Oy {goh|ayiruv} eshik tirqishidan mo‘ralar, {goh|ayiruv} bulutlar orasida g‘oyib bo‘lardi. (Ch. Aytmatov)' },
          { s: 'Xalq yolvorishlarga quloq solmadi, {chunki|sabab} g‘isht qolipdan ko‘chgan edi.' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Yuklamalar ───────────── */
  yuklamalar: [
    {
      title: 'Bir gap — besh ma’no (9.32)',
      emoji: '🎚️',
      text: 'Kichkina yuklama gapning ohangini butunlay o‘zgartiradi:',
      sents: {
        items: [
          { s: 'Dalalarda ish {boshlandimi|so‘roq}?' },
          { s: 'Dalalarda ish {boshlandi-ku|ta’kid}.' },
          { s: '{Axir|kuchaytirish} dalalarda ish boshlandi.' },
          { s: 'Dalalarda ish {boshlandi-da|tasdiq}.' },
          { s: 'Dalalarda ish {boshlangandir|gumon}.' },
        ],
      },
      rule: 'Yuklamalar so‘z va gaplarga qo‘shimcha ma’no yuklaydi.',
    },
    {
      title: 'Yuklama turlari',
      emoji: '🗂️',
      tree: {
        root: 'Yuklamalar',
        branches: [
          { e: '❓', t: 'So‘roq-taajjub', ex: ['-mi', '-chi', '-a (-ya)'] },
          { e: '💪', t: 'Kuchaytiruv-ta’kid', ex: ['hatto', 'axir', 'nahotki', 'ham', '-ku', '-oq (-yoq)'] },
          { e: '✂️', t: 'Ayiruv-chegaralov', ex: ['faqat', 'xolos', 'atigi', '-gina (-kina, -qina)'] },
          { e: '🌫️', t: 'Gumon', ex: ['-dir'] },
          { e: '🪞', t: 'O‘xshatish', ex: ['go‘yo', 'xuddi', 'naq', 'misoli'] },
          { e: '🚫', t: 'Inkor', ex: ['hech', 'sira', 'na...na'] },
        ],
      },
    },
    {
      title: 'Yuklamalar badiiy matnda (9.33)',
      emoji: '📖',
      sents: {
        items: [
          { s: 'Bu manzara {ham|ta’kid} bizning ko‘ngilga yaqin{-da|ta’kid}, qadrdon! (Sh. Xolmirzayev)' },
          { s: '{Na|inkor} martaba, {na|inkor} boyligi bor edi uning. (E. Vohidov)' },
          { s: 'Donishmandning soch-soqoli{gina|chegaralov} emas, qosh-kipriklari {ham|ta’kid} oppoq edi. (O. Yoqubov)' },
        ],
      },
      memo: { e: '⚠️', d: '-u (-yu), -da yuklama ham, bog‘lovchi ham bo‘ladi. Ikki gapni bog‘lasa — bog‘lovchi: keldi-yu ketdi. Ta’kid bersa — yuklama: yaqin-da!' },
    },
    {
      title: 'Yuklama qo‘yamiz (9.34)',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'Bugungi darsda {faqat|chegaralov} Gulchehra qatnashmadi.' },
          { s: 'Sharifa {xuddi|o‘xshatish} ammasining o‘zi.' },
          { s: 'Umid {ham|kuchaytiruv} bu gapdan xabardor edi.' },
          { s: 'Keksalarni yo‘qlab {kelgandir|gumon}.' },
          { s: 'G‘olib bo‘lganimga {hech|inkor} ishona olmasdim.' },
        ],
      },
    },
    {
      title: 'Imlo: yuklama qanday yoziladi?',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'keldiku, bordimi?', good: 'keldi-ku, bordimi?', why: '-ku, -chi, -a, -yu, -da chiziqcha bilan; -mi, -gina, -dir qo‘shib.' },
          { bad: 'sen chi?', good: 'sen-chi?' },
          { bad: 'oz gina, oz-gina', good: 'ozgina' },
          { bad: 'kelgan dir', good: 'kelgandir' },
        ],
      },
    },
  ],

  /* ───────────── 7-dars. «Vijdon kerakdir insonga». Bobni takrorlash ───────────── */
  vijdon: [
    {
      title: '«Vijdon kerakdir insonga»',
      emoji: '⚖️',
      audio: A8['vijdon'],
      text: 'Vijdon deganda nimani tushunasiz? Audiomatnni tinglab, muallif fikrlarini muhokama qilamiz.',
      rule: 'Vijdon — insonning o‘z xatti-harakatiga ichki axloqiy baho berishi, yaxshi-yomonni ajratish tuyg‘usi.',
      ruleLabel: 'Ta’rif',
      memo: { d: 'Muallif fikricha, vijdonsiz qilingan ish odamning qalbini «zaxmdan xavfliroq va sovuqroq dard»ga duchor qiladi.' },
    },
    {
      title: 'Audiomatndagi so‘zlar (9.37, 9.39)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['xislat', 'fazilat, atvor'],
          ['kodeks', 'qonun va qoidalar to‘plami'],
          ['chaqirim', 'masofa o‘lchovi (taxminan 1 km)'],
          ['qudrat', 'kuch, quvvat'],
          ['qiyofa', 'siymo, surat, timsol'],
          ['odamiylik', 'insonlik, insof, muruvvat'],
        ],
      },
    },
    {
      title: 'Vijdonli inson',
      emoji: '💎',
      cards: [
        { e: '🤲', t: 'Halol', d: 'Hech kim ko‘rmasa ham to‘g‘ri ish qiladi.' },
        { e: '🗣️', t: 'Rostgo‘y', d: 'Xatosini tan oladi.' },
        { e: '🤝', t: 'Adolatli', d: 'Boshqaning haqqini o‘z haqqidek hurmat qiladi.' },
        { e: '❤️', t: 'Mehrli', d: 'Birovning dardini his qiladi.' },
      ],
    },
    {
      title: 'Atamalarni takrorlaymiz (9.45)',
      emoji: '🧠',
      compare: {
        plain: true,
        labels: ['Ta’rif', 'Atama'],
        rows: [
          { bad: 'So‘z va gapga qo‘shimcha ma’no yuklaydi', good: 'yuklama' },
          { bad: 'Bo‘lak yoki gaplarni teng bog‘laydi', good: 'teng bog‘lovchi' },
          { bad: 'Ikki so‘zni tobelantirib bog‘laydi', good: 'ko‘makchi' },
          { bad: 'Qo‘pol so‘z o‘rnida ishlatiladi', good: 'evfemizm' },
          { bad: 'Tobe gapni bosh gapga bog‘laydi', good: 'ergashtiruvchi bog‘lovchi' },
        ],
      },
    },
    {
      title: 'Mos bog‘lovchi (9.46)',
      emoji: '🔗',
      sents: {
        items: [
          { s: 'Xalq yolvorishlarga quloq solmadi, {chunki|sabab} g‘isht qolipdan ko‘chgan edi.' },
          { s: 'Sport insonni {nafaqat|zidlov} jismonan, {balki|zidlov} ma’nan ham chiniqtiradi.' },
          { s: 'Iste’dod hamma sohada bir xil bo‘lmaydi, {ya’ni|aniqlov} qobiliyatga mos ish tanlash kerak.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «so‘qmoq»',
      emoji: '🧳',
      steps: [
        { e: '🛤️', t: 'so‘qmoq (ot)', d: 'Odamlar qatnovidan o‘z-o‘zidan paydo bo‘lgan yolg‘izoyoq yo‘l.' },
        { e: '🔨', t: 'so‘q- (fe’l)', d: '«Urmoq» ma’nosi: «So‘qolmagan so‘yil ko‘tarar», «gap so‘qib yurmoq».' },
        { e: '🔁', t: '-moq', d: 'Takror ma’nosini beradi: qayta-qayta bosilgan joy.' },
        { e: '📜', t: 'Navoiyda', d: 'so‘qmoq — kirdi-chiqdi yo‘l, so‘qulmoq — urilmoq, bosilmoq.' },
      ],
    },
  ],
};
