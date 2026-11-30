/* 8-sinf Ona tili — VII bob «San’at» (darslik, 2025: 135–156-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D7 = {
  /* ───────────── 1-dars. «Suratlarning o‘zi gapirsa...» ───────────── */
  'suratlar-gapirsa': [
    {
      title: '«Suratlarning o‘zi gapirsa...»',
      emoji: '🖼️',
      text: 'Yangi bob — «San’at». Komil Jontoyevning matni karikatura janri va rassom Husan Sodiqov ijodi haqida.',
      art: 'rassom',
      cards: [
        { e: '🎨', t: 'Tasviriy san’at', d: 'Rangtasvir, grafika, haykaltaroshlik.' },
        { e: '🎭', t: 'Sahna san’ati', d: 'Teatr, raqs, sirk.' },
        { e: '🎼', t: 'Musiqa', d: 'Maqom, kuy, qo‘shiq.' },
        { e: '🧵', t: 'Amaliy san’at', d: 'Gilamdo‘zlik, kulolchilik, kashtachilik.' },
      ],
    },
    {
      title: 'Karikatura nima?',
      emoji: '✏️',
      text: 'Karikatura atamasi italyancha «caricare» — «bo‘rttirish» so‘zidan olingan.',
      rule: 'Karikatura — tasviriy san’at janri, grafika turlaridan biri. Unda qahramonlar satirik yoki hazil shaklida chiziladi. Karikatura — tanqidning eng qisqa va keskin usuli.',
      ruleLabel: 'Ta’rif',
      steps: [
        { e: '🔍', t: 'Hayotdan oladi', d: 'Aniq ijtimoiy ma’no tashiydi.' },
        { e: '😏', t: 'Illat ustidan kuladi', d: 'Kamchilikni bo‘rttirib ko‘rsatadi.' },
        { e: '🌐', t: 'Umumlashtiradi', d: 'Ko‘pincha aniq shaxs emas, davr muammosi tasvirlanadi.' },
        { e: '🧹', t: 'Maqsad', d: 'Jamiyatni illatlardan tozalash.' },
      ],
      memo: { d: 'Ehtimol, ilk karikaturachi Leonardo da Vinchi bo‘lgan.' },
    },
    {
      title: 'Husan Sodiqov ijodi',
      emoji: '👨‍🎨',
      text: 'O‘zbekistonning yetakchi karikaturachilaridan biri, «Mushtum» jurnali bosh rassomi.',
      cards: [
        { e: '🖌️', t: 'Serqirra', d: 'Akvarel va moybo‘yoqda etyud, manzara, portretlar.' },
        { e: '🏆', t: 'Xalqaro g‘olib', d: 'Janubiy Koreya, Yaponiya, Eron, Xitoy, Turkiya, Italiya, Fransiya tanlovlari.' },
        { e: '📚', t: 'Kitob bezagi', d: 'O‘nlab ertaklarga illyustratsiya, yuzdan ziyod kitobga grafik bezak.' },
        { e: '🖼️', t: 'Portretlar', d: '«Amir Temur», «Alisher Navoiy», «Ibn Sino».' },
      ],
    },
    {
      title: 'San’at atamalari (7.2)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['kompozitsiya', 'asar qismlarining joylashishi, yaxlitligi'],
          ['portret', 'kishining chizilgan yoki suratga olingan tasviri'],
          ['grotesk', 'voqeani bo‘rttirib, kulgili tarzda ko‘rsatish'],
          ['satirik', 'hajviy, kinoyali'],
          ['illyustratsiya', 'kitob mazmunini tushunishga yordam beruvchi rasm'],
          ['yumor', 'kamchilikni hazilomuz tasvirlash'],
          ['akvarel', 'suvda eritib ishlatiladigan bo‘yoq'],
        ],
      },
    },
    {
      title: 'Yaxshi sarlavha (7.4–7.6)',
      emoji: '🏷️',
      steps: [
        { e: '✂️', t: 'Ixcham va jarangdor' },
        { e: '🎯', t: 'Mazmundan kelib chiqqan' },
        { e: '✨', t: 'O‘ziga xos' },
        { e: '🧲', t: 'Diqqatni tortadi' },
        { e: '📌', t: 'Maqsadga mos', d: 'xabar, muhokama, tashviqot, reklama, ko‘rsatma, murojaat.' },
      ],
      compare: {
        labels: ['Zaif sarlavha', 'Kuchli sarlavha'],
        rows: [
          { bad: 'Suvni tejash haqida', good: 'Suv kimniki? Hammaniki!' },
          { bad: 'Karikatura janri', good: 'Kulgi bilan tanqid' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Sifat va ravishning ma’no turlari ───────────── */
  'sifat-ravish-turlari': [
    {
      title: 'Narsa belgisi va harakat belgisi (7.7)',
      emoji: '🎨',
      text: 'Belgi bildiruvchi so‘zlar ikki xil: biri narsaning belgisini (sifat), ikkinchisi harakatning belgisini (ravish) bildiradi.',
      sents: {
        items: [
          { s: '{Barhayot|sifat} an’analar, {tarixiy|sifat} qadamjolar, {a’lo|sifat} kayfiyat.' },
          { s: '{Saharlab|ravish} turmoq, {xiyol|ravish} egilmoq, {sekin|ravish} yurmoq.' },
        ],
      },
      memo: { e: '🔑', d: 'Sifat — qanday? qaysi? (otga bog‘lanadi). Ravish — qachon? qayerda? qanday? qancha? nega? (fe’lga bog‘lanadi).' },
    },
    {
      title: 'Sifatning ma’no turlari',
      emoji: '🌈',
      tree: {
        root: 'Sifat',
        branches: [
          { e: '🎨', t: 'Rang-tus', ex: ['qizil', 'kulrang', 'moviy', 'qirmizi'] },
          { e: '😊', t: 'Xususiyat', ex: ['yangi', 'tiyrak', 'kamtar', 'sho‘x'] },
          { e: '📏', t: 'Hajm-o‘lchov', ex: ['cho‘ziq', 'tor', 'semiz'] },
          { e: '🕰️', t: 'Makon-zamon', ex: ['qadimiy', 'kechki', 'qishki', 'bulturgi'] },
          { e: '🍋', t: 'Maza-ta’m', ex: ['shirin', 'nordon', 'achchiq', 'sho‘r'] },
          { e: '🌸', t: 'Hid', ex: ['xushbo‘y', 'muattar', 'qo‘lansa'] },
        ],
      },
    },
    {
      title: 'Ravishning ma’no turlari',
      emoji: '🏃',
      tree: {
        root: 'Ravish',
        branches: [
          { e: '🎯', t: 'Maqsad-sabab', d: 'Nega? nima maqsadda?', ex: ['ataylab', 'jo‘rttaga', 'qasddan', 'ilojsizlikdan'] },
          { e: '🧍', t: 'Holat', d: 'Qanday?', ex: ['jim', 'yayov', 'tasodifan', 'bafurja'] },
          { e: '⏰', t: 'Payt', d: 'Qachon?', ex: ['hamon', 'dastlab', 'endi', 'erta-indin'] },
          { e: '📍', t: 'O‘rin', d: 'Qayerda?', ex: ['yaqindan', 'olisda', 'pastda'] },
          { e: '⚖️', t: 'Miqdor-daraja', d: 'Qancha?', ex: ['picha', 'oz-moz', 'birtalay', 'jinday'] },
        ],
      },
    },
    {
      title: 'Gaplarda sifat va ravish',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Bog‘dan {xushbo‘y|sifat: hid} hid taraldi.' },
          { s: 'Bola {ataylab|ravish: sabab} kechikdi.' },
          { s: 'Biz {dastlab|ravish: payt} muzeyga bordik.' },
          { s: '{Qadimiy|sifat: zamon} shaharda {yayov|ravish: holat} sayr qildik.' },
          { s: 'U {olisda|ravish: o‘rin} turib {picha|ravish: miqdor} kutdi.' },
        ],
      },
    },
    {
      title: 'Turkum bog‘lanishga qarab aniqlanadi',
      emoji: '⚠️',
      rule: 'Sifatlar asosan otga bog‘lanadi, ba’zan harakat belgisini ham bildiradi: chiroyli yozmoq, sergak o‘tirmoq. Ravishlar asosan fe’lga bog‘lanadi, ba’zan narsa belgisini ham bildiradi: kam vaqt, ko‘p odam.',
      compare: {
        plain: true,
        labels: ['Sifat otga bog‘langan', 'Shu sifat fe’lga bog‘langan'],
        rows: [
          { bad: 'chiroyli xat', good: 'chiroyli yozmoq' },
          { bad: 'sergak bola', good: 'sergak o‘tirmoq' },
          { bad: 'tez poyezd', good: 'tez yurmoq' },
        ],
      },
    },
    {
      title: 'Sinkveyn (7.12)',
      emoji: '🖐️',
      text: 'Sinkveyn — besh qatorli she’rsimon topshiriq. U mavzuni qisqa va aniq ifodalashga o‘rgatadi.',
      steps: [
        { e: '1', t: 'Kalit so‘z (ot)', d: 'san’at' },
        { e: '2', t: 'Ikkita sifat', d: 'go‘zal, abadiy' },
        { e: '3', t: 'Uchta fe’l', d: 'quvontiradi, tarbiyalaydi, birlashtiradi' },
        { e: '4', t: 'To‘rt-besh so‘zli gap', d: 'San’at inson qalbini ezgulikka yetaklaydi.' },
        { e: '5', t: 'Ma’nodosh / xulosa', d: 'mo‘jiza' },
      ],
    },
  ],

  /* ───────────── 3-dars. «Hayot va sahna ko‘zgusi» ───────────── */
  'sahna-kozgusi': [
    {
      title: '«Hayot va sahna ko‘zgusi»',
      emoji: '🎭',
      text: 'Gulchehra Durdiyevaning maqolasida teatr arboblarining fikrlari keltirilgan. Teatr shunchaki tomoshaxona emas — tarbiya, ma’naviyat va ma’rifat maskani.',
      art: 'teatr',
    },
    {
      title: 'Teatr haqida iqtiboslar',
      emoji: '💬',
      chat: [
        { who: 'Mahmudxo‘ja Behbudiy', e: '📜', text: 'Teatr ibratxonadir.' },
        { who: 'Rixsi Ibrohimova, xalq artisti', e: '🎭', text: 'Hech bir san’at turi teatr o‘rnini bosa olmaydi.', side: 'r' },
        { who: 'Uilyam Shekspir', e: '🖋️', text: 'Butun olam — teatr, unda har bir odam — aktyor.' },
        { who: 'Mirza Azizov', e: '🎬', text: 'Teatr san’ati hech qachon eskirmaydi.', side: 'r' },
      ],
      memo: { d: 'Behbudiy «Padarkush» dramasini yozgan va sahnalashtirgan — o‘zbek teatrining boshlanishi shu asar bilan bog‘lanadi.' },
    },
    {
      title: 'Teatr — jonli san’at',
      emoji: '❤️',
      rule: 'Teatrda tomoshabin aktyorning nigohi, nafasi, har bir so‘zi va harakatini jonli his qiladi. Aktyor va tomoshabin o‘rtasidagi «jonli» aloqani boshqa vosita bilan hosil qilib bo‘lmaydi.',
      ruleLabel: 'Maqolaning asosiy fikri',
      compare: {
        plain: true,
        labels: ['Kino, televizor', 'Teatr'],
        rows: [
          { bad: 'Yozib olingan, ekran orqali', good: 'Jonli, shu daqiqada' },
          { bad: 'Har safar bir xil', good: 'Har spektakl o‘ziga xos' },
          { bad: 'Tomoshabin ta’sir qilmaydi', good: 'Zal aktyorga quvvat beradi' },
        ],
      },
    },
    {
      title: 'Teatr so‘zlari (7.13)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['dekoratsiya', 'sahna bezagi'],
          ['monolog', 'bir kishining uzun nutqi'],
          ['iqtibos', 'boshqa manbadan aynan keltirilgan parcha'],
          ['teranlashtirish', 'chuqurlashtirish'],
          ['yo‘g‘rilmoq', 'singib ketmoq, qorishmoq'],
          ['qalb muhandisi', 'inson qalbini «quruvchi» ijodkor'],
        ],
      },
    },
    {
      title: 'Maqola qismlari (7.14)',
      emoji: '🧱',
      steps: [
        { e: '1', t: '«Teatr bor ekan, hayot maroqli va go‘zal»', d: 'Teatrning o‘rnini hech narsa bosa olmaydi.' },
        { e: '2', t: '«Ijod ahli — inson qalbining muhandislari»', d: 'Teatr ibratxona, u eskirmaydi.' },
        { e: '3', t: '«Sahna bilan yuzma-yuz»', d: 'Jonli aloqa va dekoratsiyaning ahamiyati.' },
      ],
    },
    {
      title: 'Matndan sifat va ravishlar (7.17)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Teatr insonning {ma’naviy|sifat} olamini boyitadi.' },
          { s: 'Tomoshabin aktyor nafasini {jonli|sifat → ravish vazifasida} his qiladi.' },
          { s: 'Teatr san’ati {hech qachon|ravish: payt} eskirmaydi.' },
          { s: 'Dekoratsiya spektaklni {yanada|ravish: daraja} ta’sirli qiladi.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. Ko‘chirma va o‘zlashtirma gap ───────────── */
  'ozlashtirma-gap': [
    {
      title: 'O‘zganing gapi ikki yo‘l bilan',
      emoji: '🔁',
      text: 'Birovning gapini aynan, qo‘shtirnoq ichida berish mumkin (ko‘chirma gap) yoki o‘z so‘zimiz bilan aytib berish mumkin (o‘zlashtirma gap).',
      rule: 'O‘zganing gapi ko‘chirma gapli qo‘shma gap yoki o‘zlashtirma gap orqali ifodalanadi. Bunda ko‘chirma gapli qo‘shma gap o‘zlashtirma gap bilan ma’nodosh bo‘ladi.',
      compare: {
        plain: true,
        labels: ['Ko‘chirma gapli qo‘shma gap', 'O‘zlashtirma gap'],
        rows: [
          { bad: '«Teatr tarbiya va ma’naviyat maskani», — dedi ustozimiz.', good: 'Ustozimiz teatr tarbiya va ma’naviyat maskani ekanini aytdi.' },
          { bad: '«Teatrning boshqa san’at turlaridan qanday farqi bor?» — deb so‘radi jurnalist.', good: 'Jurnalist teatrning boshqa san’at turlaridan qanday farqi borligini so‘radi.' },
        ],
      },
    },
    {
      title: 'Qanday aylantiriladi?',
      emoji: '🛠️',
      steps: [
        { e: '✂️', t: 'Belgilar tushadi', d: 'Qo‘shtirnoq, tire va vergul olib tashlanadi.' },
        { e: '🧩', t: 'Kesim o‘zgaradi', d: 'ekanini, -ligini, -ganini qo‘shimchalari qo‘shiladi: maskan → maskani ekanini; bor → borligini.' },
        { e: '🗣️', t: 'Fe’l almashadi', d: '«dedi» o‘rniga aytdi, so‘radi, ta’kidladi, iltimos qildi.' },
        { e: '👤', t: 'Shaxs o‘zgaradi', d: '«Men kelaman», — dedi u → U o‘zi kelishini aytdi.' },
      ],
    },
    {
      title: 'Kesim qanday o‘zgaradi',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: '«...maskan»', c: 'rose' }, { t: 'ekanini', l: 'qo‘shiladi', c: 'firuza' }], eq: 'maskani ekanini aytdi' },
          { parts: [{ t: '«...farqi bor?»', c: 'rose' }, { t: '-ligini', l: 'qo‘shiladi', c: 'firuza' }], eq: 'farqi borligini so‘radi' },
          { parts: [{ t: '«...kelaman»', c: 'rose' }, { t: '-ishini', l: 'qo‘shiladi', c: 'firuza' }], eq: 'kelishini aytdi' },
          { parts: [{ t: '«Kitob o‘qing»', c: 'rose' }, { t: '-ishni', l: 'qo‘shiladi', c: 'firuza' }], eq: 'kitob o‘qishni maslahat berdi' },
        ],
      },
    },
    {
      title: 'Aylantiramiz (7.19, 7.21)',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Ko‘chirma', 'O‘zlashtirma'],
        rows: [
          { bad: 'Shekspir: «Butun olam — teatr», — degan edi.', good: 'Shekspir butun olam teatr ekanini aytgan edi.' },
          { bad: '«Teatr ibratxonadir», — degan edi Behbudiy.', good: 'Behbudiy teatr ibratxona ekanini aytgan edi.' },
          { bad: 'Ibn Sino: «San’at — mo‘jizadir».', good: 'Ibn Sino san’at mo‘jiza ekanini aytgan.' },
          { bad: '«Vaqtliroq kel», — dedi Adiba qiziga.', good: 'Adiba qiziga vaqtliroq kelishini aytdi.' },
        ],
      },
    },
    {
      title: 'Qaysi biri qaysi? (7.20)',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Donolar deydilarki: «{Vaqt — eng qimmatbaho boylik|ko‘chirma}».' },
          { s: '«{Orastalikka|ko‘chirma}, — dedi momom, — {doim e’tibor berish kerak|ko‘chirma}».' },
          { s: 'Tog‘ay Murod {or-nomus uchun kurash bolalikdan boshlanishini|o‘zlashtirma} ta’kidlaydi.' },
          { s: 'Ozod Sharafiddinov {shoirni kamdan kam tug‘iladigan iste’dod egasi deb|o‘zlashtirma} yodga oladi.' },
        ],
      },
      memo: { e: '👀', d: 'Tez farqlash: qo‘shtirnoq bor — ko‘chirma. Qo‘shtirnoq yo‘q, gap ichida «...ekanini», «...ligini» bor — o‘zlashtirma.' },
    },
  ],

  /* ───────────── 5-dars. «Gilamdo‘zlik tarixidan» ───────────── */
  gilamdozlik: [
    {
      title: '«Gilamdo‘zlik tarixidan»',
      emoji: '🧶',
      audio: A8['gilamdozlik'],
      text: 'Audiomatnda gilam va kigiz tayyorlash tarixi hikoya qilinadi.',
      art: 'gilam',
      steps: [
        { e: 'XI', t: 'XI–XII asrlar', d: 'Markaziy Osiyoda gilamdo‘zlik yuzaga kelgan.' },
        { e: 'XIV', t: 'XIV asr 2-yarmi', d: 'Jadal rivoji; Temuriylar davrida keng tarqalgan.' },
        { e: 'XVIII', t: 'XVIII–XIX asrlar', d: 'Shohona gilamlar oddiy xalq orasida ham tarqalgan.' },
      ],
    },
    {
      title: 'Hunarmandchilik so‘zlari (7.24)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['kigiz', 'yungdan bosib tayyorlanadigan qalin palos, namat'],
          ['bo‘yra', 'qamish cho‘pidan to‘qilgan to‘shama'],
          ['piyma', 'jundan bosilgan uzun qo‘njli qishki oyoq kiyim'],
          ['savag‘ich', 'paxta, junni savash uchun tayoqlar dastasi'],
          ['to‘qima / tikma', 'to‘qib yasalgan / ip bilan tikilgan'],
          ['shuur', 'ong, tushuncha'],
        ],
      },
    },
    {
      title: 'Gilam turlari',
      emoji: '🗺️',
      cards: [
        { e: '🐫', t: 'Turkman gilamlari', d: 'yovmut, tekin, beshir.' },
        { e: '🌸', t: 'Kavkaz gilamlari', d: 'shirvoni, axti, darbandi — barg, gul, qush tasvirlari.' },
        { e: '⛺', t: 'Kigiz', d: 'Bo‘yra ustidan solingan, o‘tovlarni o‘rashda ishlatilgan.' },
      ],
    },
    {
      title: 'Kigiz qanday tayyorlanadi? (7.25)',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Tozalash', d: 'Jun titib tozalanadi, yuvib quritiladi.' },
        { e: '2', t: 'Saralash', d: 'Rangi va sifatiga ko‘ra yuzlik va oraliqqa ajratiladi.' },
        { e: '3', t: 'Savash', d: 'Savag‘ichlar bilan savalab titiladi.' },
        { e: '4', t: 'Qolip', d: 'Kigiz hajmiga moslab qamish qolip tayyorlanadi.' },
        { e: '5', t: 'Bosish', d: 'Chiy sholchaga o‘ralib, qaynoq suv sepib dumalatiladi.' },
        { e: '6', t: 'Tekislash', d: 'Qotgach, ikki yoniga taxta qo‘yib ishqalab tekislanadi.' },
      ],
      memo: { d: 'Naqsh uchun romb, yulduz, bulut va geometrik shakllar ishlatiladi. Qo‘lda kigiz tayyorlash unutilish arafasida — uni asrash kerak.' },
    },
    {
      title: 'Imlo: qo‘shimcha qo‘shilganda (7.26)',
      emoji: '✏️',
      morph: {
        items: [
          { parts: [{ t: 'tilak' }, { t: 'ka', l: 'g → k', c: 'amber' }], eq: 'tilakka' },
          { parts: [{ t: 'qarmoq', l: 'q → g‘' }, { t: 'im', c: 'firuza' }], eq: 'qarmog‘im' },
          { parts: [{ t: 'bezak', l: 'k → g' }, { t: 'ing', c: 'firuza' }], eq: 'bezaging' },
          { parts: [{ t: 'ko‘ngil', l: 'i tushadi' }, { t: 'i', c: 'firuza' }], eq: 'ko‘ngli' },
          { parts: [{ t: 'isi' }, { t: 'q', l: 's ortadi', c: 'violet' }], eq: 'issiq' },
          { parts: [{ t: 'obro‘' }, { t: 'yim', l: 'y ortadi', c: 'firuza' }], eq: 'obro‘yim' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Eskirgan va yangi so‘zlar ───────────── */
  'eskirgan-yangi-sozlar': [
    {
      title: 'Eskirgan va yangi so‘zlar',
      emoji: '⏳',
      text: 'Til tirik organizmdek o‘zgarib turadi: ba’zi so‘zlar iste’moldan chiqadi, yangilari paydo bo‘ladi. Kigiz, bo‘yra, piyma — bugun kam ishlatiladi; bloger, motivatsiya — yangi so‘zlar.',
      tree: {
        root: 'So‘zlarning «yoshi»',
        branches: [
          { e: '🏺', t: 'Tarixiy so‘zlar', d: 'Anglatgan narsa yoki tushuncha hozir yo‘q.', ex: ['sulton', 'abjad', 'botmon'] },
          { e: '📜', t: 'Arxaik so‘zlar', d: 'Tushuncha bor, lekin boshqa so‘z bilan ataladi.', ex: ['tilmoch → tarjimon', 'dudoq → lab', 'handasa → geometriya', 'oraz → yuz'] },
          { e: '🆕', t: 'Yangi so‘zlar', d: 'Yangi tushuncha bilan birga paydo bo‘lgan.', ex: ['bloger', 'motivatsiya', 'dayjest'] },
        ],
      },
    },
    {
      title: 'Tarixiy yoki arxaik?',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Tarixiy (narsa yo‘q)', 'Arxaik (narsa bor, nomi boshqa)'],
        rows: [
          { bad: 'sulton — amir, xon unvoni', good: 'tilmoch — tarjimon' },
          { bad: 'abjad — eski maktab alifbosi', good: 'dudoq — lab' },
          { bad: 'botmon — taxminan 1 gektarlik o‘lchov', good: 'handasa — geometriya' },
          { bad: 'paranji', good: 'oraz — yuz, chehra' },
        ],
      },
      memo: { e: '🔑', d: 'Savol bering: «Bu narsa bugun bormi?» Yo‘q — tarixiy. Bor, lekin boshqacha ataymiz — arxaik.' },
    },
    {
      title: 'Badiiy matnda eskirgan so‘zlar (7.29)',
      emoji: '🔭',
      text: 'Odil Yoqubov Mirzo Ulug‘bek haqidagi asarida davr ruhini berish uchun eskirgan so‘zlardan foydalangan. Shu so‘zlar bilan tuzilgan namuna gaplar:',
      sents: {
        items: [
          { s: 'Ulug‘bek {rasadxona|kuzatish joyi}ning yuqori {oshyon|qavat}iga ko‘tarildi.' },
          { s: 'Qo‘lida {usturlob|astronomik asbob} bor edi.' },
          { s: '— {Alohazrat|hukmdorga murojaat}, — dedi xizmatkor.' },
          { s: 'Boshida oq {dastor|salla}, egnida {kimxob|zarbof mato} {chakmon|ustki kiyim}.' },
        ],
      },
      rule: 'Badiiy asarda eskirgan so‘zlar tarixiy davrni, muhitni va qahramonlar nutqini haqqoniy aks ettirish uchun qo‘llanadi.',
    },
    {
      title: 'Yangi so‘zlar (7.30)',
      emoji: '🧠',
      text: '«Bastakorning miyasi o‘limdan keyin kuy “yaratish”da davom etmoqda» maqolasidan yangi so‘zlar (alifbo tartibida):',
      examples: ['avangard', 'fragment', 'impuls', 'installyatsiya', 'neyrobiolog', 'organoid', 'simfoniya'],
      memo: { d: 'Avstraliyadagi «Revivification» loyihasida bastakor Elvin Lyusiye hujayralaridan o‘stirilgan «mini miya» 20 ta jez plastinka orqali tovush chiqaradi.' },
    },
    {
      title: 'Ijodiy ish (7.31–7.32)',
      emoji: '✍️',
      compare: {
        plain: true,
        labels: ['1-guruh: o‘tmish', '2-guruh: bugun'],
        rows: [
          { bad: 'chachvon, paranji', good: 'Telegram, TikTok' },
          { bad: 'kashta, mursak', good: 'Instagram, Pinterest' },
          { bad: 'kaltacha, banoras, beqasam', good: 'Snapchat, bloger' },
        ],
      },
      memo: { d: 'Har bir guruh o‘z so‘zlari bilan matn tuzadi, keyin IT va hunarmandchilik so‘zlaridan kichik izohli lug‘at tayyorlaydi.' },
    },
  ],

  /* ───────────── 7-dars. Intervyu ssenariysi ───────────── */
  'intervyu-ssenariy': [
    {
      title: 'Intervyu ssenariysi (7.33)',
      emoji: '🎙️',
      text: 'Mavzu: «Kulolchilik — sabr va go‘zallik uyg‘unligidan paydo bo‘lgan san’at».',
      facts: [
        { n: '🧑‍🎨', l: 'Suhbatdosh: kulol Madumar Polvonov' },
        { n: '🏚️', l: 'Joy: ustaxona' },
        { n: '10–15', l: 'daqiqa davom etadi' },
        { n: '🎓', l: 'Auditoriya: o‘quvchilar, yoshlar' },
      ],
    },
    {
      title: 'Ssenariyning uch qismi',
      emoji: '🧱',
      steps: [
        { e: '👋', t: 'Kirish (1–2 daqiqa)', d: 'Salomlashish, mavzu va suhbatdoshni tanishtirish.' },
        { e: '💬', t: 'Asosiy qism (10 daqiqa)', d: 'Savol-javob.' },
        { e: '🙏', t: 'Yakun (1–2 daqiqa)', d: 'Minnatdorlik, xulosa, tomoshabinlarga tilak.' },
      ],
    },
    {
      title: 'Savollar zinapoyasi',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Tanishuv', d: 'Necha yildan beri kulolchilik bilan shug‘ullanasiz?' },
        { e: '2', t: 'Boshlanish', d: 'Bu hunarga qanday kirib kelgansiz?' },
        { e: '3', t: 'Hunar sirlari', d: 'Qanday bosqichlar, asboblar, xislatlar kerak?' },
        { e: '4', t: 'Tajriba', d: 'Eng esda qolgan asaringiz qaysi?' },
        { e: '5', t: 'Reja', d: 'Kelajakda nima qilmoqchisiz?' },
        { e: '6', t: 'Tavsiya', d: 'Yoshlarga qanday maslahat berasiz?' },
      ],
      rule: 'Yaxshi intervyuda savollar tanishuv → faoliyat → tajriba → tavsiya tartibida beriladi; shaxsiy hayotga oid, mavzuga aloqasiz savollar berilmaydi.',
    },
    {
      title: 'Savolni qanday tuzamiz?',
      emoji: '❓',
      compare: {
        labels: ['Yomon savol', 'Yaxshi savol'],
        rows: [
          { bad: 'Kulolchilik qiyinmi?', good: 'Kulolchilikning eng qiyin bosqichi qaysi va nega?', why: '«Ha/yo‘q» savoli suhbatni o‘ldiradi.' },
          { bad: 'Qancha pul topasiz?', good: 'Hunaringiz sizga nima beradi?', why: 'Shaxsiy, noqulay savol.' },
          { bad: 'Loy, charx, o‘choq, naqsh haqida aytib bering.', good: 'Ish qaysi asbobdan boshlanadi?', why: 'Bir savolda bitta mavzu.' },
        ],
      },
    },
    {
      title: 'Intervyuga tayyorgarlik (7.35)',
      emoji: '🎯',
      cards: [
        { e: '🧲', t: 'Birinchi gap', d: 'Tinglovchini darhol o‘ziga tortsin.' },
        { e: '🔊', t: 'Mashq', d: 'Matnni ovoz chiqarib o‘qing, urg‘u va nafasni belgilang.' },
        { e: '👂', t: 'Tinglash', d: 'Suhbatdoshni bo‘lmang, javobiga qarab keyingi savolni bering.' },
        { e: '🔍', t: 'Aniqlashtirish', d: '«Buni batafsilroq aytib bera olasizmi?»' },
      ],
    },
    {
      title: 'Ssenariyni baholash (7.37)',
      emoji: '📏',
      facts: [
        { n: '3', l: 'Barcha qismlar bor' },
        { n: '3', l: 'Savollar izchil' },
        { n: '3', l: 'Aloqasiz shaxsiy savol yo‘q' },
        { n: '3', l: 'Savollar soni vaqtga mos' },
        { n: '3', l: 'Imlo, tinish, uslub xatosi yo‘q' },
      ],
      memo: { d: '7.38: intervyudagi savol-javoblarni avval ko‘chirma, keyin o‘zlashtirma gap shaklida yozing: «Qachondan beri ishlaysiz?» — deb so‘radi jurnalist. → Jurnalist qachondan beri ishlashini so‘radi.' },
    },
  ],

  /* ───────────── 8-dars. San’atning inson hayotidagi o‘rni. «G‘arib» ───────────── */
  'sanat-inson-hayotida': [
    {
      title: 'San’atning inson hayotidagi o‘rni',
      emoji: '🎨',
      text: 'Bobni yakunlab, ijodiy matn yozamiz. Avval mos sarlavha tanlaymiz (7.41):',
      steps: [
        { e: '📚', t: 'San’at turlari va ularning tarbiyaviy ahamiyati', d: 'Ilmiy-ommabop matnga mos.' },
        { e: '🧭', t: 'San’atning inson hayotidagi o‘rni', d: 'Umumiy, betaraf.' },
        { e: '❤️', t: 'San’at — inson qalbi tarjimoni', d: 'Obrazli, diqqatni tortadi.' },
        { e: '🌅', t: 'San’atsiz hayotni tasavvur etib bo‘lmaydi', d: 'Muhokamaga chorlaydi.' },
      ],
    },
    {
      title: 'Fikrni dalillaydigan iqtiboslar (7.42)',
      emoji: '❝',
      chat: [
        { who: 'Botir Zokirov', e: '🎤', text: 'San’at — ichki dunyoni tashqi olamga aks ettirishning eng samarali yo‘li.' },
        { who: 'Fyodor Dostoyevskiy', e: '📖', text: 'Go‘zallik dunyoni qutqaradi.', side: 'r' },
        { who: 'Albert Eynshteyn', e: '🔬', text: 'San’at — ilm tushuntira olmaydigan narsalarni ifodalash vositasi.' },
        { who: 'Lev Tolstoy', e: '✒️', text: 'San’at — boshdan kechirilgan tuyg‘ularni boshqalar bilan bo‘lishish usuli.', side: 'r' },
      ],
    },
    {
      title: 'Jumlani davom ettiramiz (7.43)',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'San’at bor joyda {hayot go‘zal, qalblar ezgu|davomi}.' },
          { s: 'Qo‘li hunarli {hech qachon kam bo‘lmas|davomi}.' },
          { s: 'San’at qalbni uyg‘otadi, aqlni {charxlaydi|davomi}.' },
        ],
      },
      memo: { d: 'Matnni yozgach, imlo, tinish belgisi va uslub xatolarini tekshiring, kerak bo‘lsa qayta yozing.' },
    },
    {
      title: 'Til sandig‘i: g‘arib va g‘aroyib',
      emoji: '🧳',
      text: 'Eshqobil Shukur «g‘arib» so‘zining ma’nolari tarixi haqida yozadi:',
      tree: {
        root: 'g‘arib',
        d: 'arabcha «g‘araba» — «notanish bo‘ldi»',
        branches: [
          { e: '🧳', t: 'Asl ma’nosi', ex: ['o‘zga ellik', 'musofir', 'notanish'] },
          { e: '😔', t: 'Bugungi ma’nosi', ex: ['kimsasiz', 'bechora', 'mazlum'] },
          { e: '✨', t: 'Navoiyda', ex: ['g‘aroyib', 'ajoyib', 'g‘ayrioddiy'] },
        ],
      },
      quote: { text: 'Senki borsen zamon elida g‘arib, Sanga bo‘lg‘on jahon ichinda ajib.', by: 'Alisher Navoiy, «Sab’ayi sayyor»' },
    },
    {
      title: 'Bob xaritasi',
      emoji: '🗺️',
      tree: {
        root: '«San’at»',
        branches: [
          { e: '🎨', t: 'Sifat va ravish', ex: ['ma’no turlari', 'sinkveyn'] },
          { e: '🔁', t: 'O‘zganing gapi', ex: ['ko‘chirma', 'o‘zlashtirma'] },
          { e: '⏳', t: 'Leksika', ex: ['tarixiy', 'arxaik', 'yangi so‘zlar'] },
          { e: '🎙️', t: 'Nutq', ex: ['sarlavha', 'intervyu ssenariysi'] },
        ],
      },
    },
  ],
};
