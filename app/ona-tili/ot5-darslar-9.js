/* 5-sinf Ona tili — 81–90-darslar (darslik: «Ona tili 5», 2-qism, 43–60-betlar).
   Zamonaviy matnlar (intervyu, P. Mo‘min «Bastakor», Oybek, Sh. Xolmirzayev) bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. 90-dars (5-BSB) mezonlari — o‘zimiz tuzgan, taxminiy. */

export const OT5_D9 = {
  /* ───────────── 81-dars. «Sehrli qalpoqcham bo‘lsaydi…» ───────────── */
  'ot5-81': [
    {
      title: 'Kelajakda kim bo‘lmoqchisiz?',
      emoji: '🎬',
      text: '«Sehrli qalpoqcham bo‘lsaydi…» — «Tong yulduzi» gazetasida chiqqan intervyu. Suhbatdosh X. To‘xtaboyevning «Sehrli qalpoqcha» asari asosidagi filmda rol ijro etgan, keyinchalik rejissyor bo‘lgan san’atkor.',
      memo: { e: '💡', t: 'Intervyu', d: 'Savol-javob shaklidagi suhbat: muxbir savol beradi, suhbatdosh javob beradi.' },
    },
    {
      title: 'Intervyu mazmuni',
      emoji: '🗞️',
      list: [
        'Bolalikni hech narsaga qiyoslab bo‘lmaydi — u umrning eng katta baxt yashiringan davri.',
        'Bolaligida sehrli qalpoqcha orzu qilgan, yillar o‘tib shu filmda rol o‘ynagan.',
        'Hoshimjon kabi bolaligida uydan qochib qishloqqa ketgan.',
        'Maktabda tirishqoq va puxta bo‘lgan, tarixni yaxshi ko‘rgan.',
        'Avval aktyor bo‘lishni orzu qilgan, rejissyorlikka keyin qiziqqan.',
      ],
      quote: { text: 'Men bolalikni bolalikning o‘ziga qiyoslayman.', by: '«Sehrli qalpoqcham bo‘lsaydi…» (intervyu)' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['tuyg‘u', 'sezgi, ruhiy va jismoniy kechinma'],
          ['palla', 'muayyan vaqt'],
          ['ravona bo‘lmoq', 'biror tomonga yo‘l olmoq'],
          ['hamon', 'anchadan beri, hozirgacha'],
          ['xulq', 'kishining fe’l-atvori'],
          ['ijod', 'yaratuvchilik faoliyati'],
          ['havas', 'rag‘bat, qiziqish'],
          ['tahsil olmoq', 'o‘qish, bilim olish'],
        ],
      },
    },
    {
      title: 'To‘g‘rimi, noto‘g‘rimi?',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Fikr', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Sehrli qalpoqchani faqat yoshligida orzu qilgan.', good: 'Noto‘g‘ri — hamon orzu qiladi' },
          { bad: 'Juda og‘ir, indamas bola edi.', good: 'Noto‘g‘ri — o‘zini tirishqoq, puxta deydi' },
          { bad: 'Aktyordan oldin rejissyor bo‘lishni orzu qilgan.', good: 'Noto‘g‘ri — avval aktyor bo‘lishni orzu qilgan' },
          { bad: 'Yoshligidan ijod bilan shug‘ullangan.', good: 'To‘g‘ri — ssenariy, hikoyalar yozgan' },
          { bad: 'Ustozlar sabog‘i rejissyorlikka mehr uyg‘otgan.', good: 'To‘g‘ri' },
        ],
      },
    },
    {
      title: 'Iboralar ma’nosi',
      emoji: '🧠',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['kesakdan ham o‘t chiqarmoq', 'kutilmagan joydan iste’dod chiqishi'],
          ['el koriga yaramoq', 'xalqqa foyda keltirmoq'],
          ['shaxdam qadam bilan', 'dadil, ishonch bilan'],
          ['vaziyat taqozosi', 'sharoit talabi bilan'],
        ],
      },
    },
    {
      title: 'Intervyu tayyorlaymiz',
      emoji: '🎤',
      steps: [
        { e: '1', t: 'Shaxsni aniqlang', d: 'havas qiladigan insoningiz' },
        { e: '2', t: 'Mavzu tanlang', d: 'kasbi, bolaligi, orzulari' },
        { e: '3', t: 'Savollar yozing', d: 'ochiq savollar: Nima uchun? Qanday?' },
      ],
      memo: { e: '💭', t: 'O‘ylab ko‘ring', d: 'Sehrli qalpoqchangiz bo‘lganida nima qilar edingiz?' },
    },
  ],

  /* ───────────── 82-dars. Paronimlar ───────────── */
  'ot5-82': [
    {
      title: 'Talaffuzi yaqin, ma’nosi boshqa',
      emoji: '👂',
      table: {
        head: ['So‘z', 'Ma’no', 'So‘z', 'Ma’no'],
        rows: [
          ['amr', 'buyruq', 'amir', 'hukmdor'],
          ['ganch', 'qurilish materiali', 'ganj', 'boylik'],
          ['adib', 'yozuvchi', 'adip', 'to‘n mag‘zi'],
          ['azim', 'ulkan', 'azm', 'qaror qilmoq'],
          ['burj', '12 ta yulduz turkumi', 'burch', 'mas’uliyat'],
          ['tanbur', 'cholg‘u asbobi', 'tambur', 'vagon bo‘lmasi'],
        ],
      },
    },
    {
      title: 'Paronimlar',
      emoji: '📌',
      rule: 'Paronimlar — talaffuzi bir xil yoki bir-biriga yaqin, ammo har xil ma’no anglatadigan so‘zlar.',
      ruleLabel: 'Qoida (darslik, 2-qism, 47-bet)',
      compare: {
        plain: true,
        labels: ['1-so‘z', '2-so‘z'],
        rows: [
          { bad: 'asir — tutqun', good: 'asr — yuz yil' },
          { bad: 'yonilg‘i — benzin, neft', good: 'yoqilg‘i — ko‘mir, o‘tin' },
        ],
      },
    },
    {
      title: 'Izoh qaysi so‘zga tegishli?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Juftlik', 'Izohlangan so‘z'],
        rows: [
          { bad: 'shoh — shox: «daraxt qismi»', good: 'shox' },
          { bad: 'sher — she’r: «qofiyali asar»', good: 'she’r' },
          { bad: 'ravon — rovon: «bir tekisda, to‘g‘ri»', good: 'ravon' },
          { bad: 'yod — yot: «es, xotira»', good: 'yod' },
        ],
      },
      memo: { e: '👩‍🏫', t: 'Ustoz bilan', d: 'Izohlanmagan so‘zlarning (shoh, sher, rovon, yot) ma’nosini ustozingiz yordamida aniqlang.' },
    },
    {
      title: 'Tutuq belgisi ma’noni o‘zgartiradi',
      emoji: '✏️',
      table: {
        head: ['Juftlik', '1-ma’no', '2-ma’no'],
        rows: [
          ['surat — sur’at', 'rasm', 'tezlik'],
          ['sava — sa’va', 'kaltaklamoq', 'sayroqi qush'],
          ['qars — qarz', 'qarsillagan ovoz', 'olingan pul yoki narsa'],
        ],
      },
      memo: { e: '✍️', t: 'Topshiriq', d: 'Har bir juftlikning ikkala ma’nosida gap tuzing.' },
    },
    {
      title: 'Paronimlar lug‘ati',
      emoji: '📒',
      examples: ['qism — butunning tarkibi, bo‘lagi', 'qisim — kaft orasiga olingan narsa miqdori', 'asr — yuz yil', 'asir — tutqun'],
      memo: { e: '💡', t: 'Eslatma', d: 'Paronimlarni adashtirmaslik uchun talaffuzga e’tibor bering: bir tovush ma’noni o‘zgartiradi.' },
    },
  ],

  /* ───────────── 83-dars. Z va S, Sh va Ch ───────────── */
  'ot5-83': [
    {
      title: 'Z yoki S?',
      emoji: '🔤',
      rule: 'Z tovushi ayrim so‘zlarda s deb aytilsa ham, z yoziladi. Masalan: ischil emas, izchil; yussiz emas, yuzsiz.',
      ruleLabel: 'Qoida (darslik, 2-qism, 48-bet)',
      compare: {
        labels: ['Talaffuz bo‘yicha (xato)', 'To‘g‘ri yozuv'],
        rows: [
          { bad: 'ischil', good: 'izchil' },
          { bad: 'yussiz', good: 'yuzsiz' },
          { bad: 'tussiz', good: 'tuzsiz' },
          { bad: 'issiz', good: 'izsiz' },
        ],
      },
    },
    {
      title: 'Harfni qo‘yamiz',
      emoji: '🧩',
      table: {
        head: ['Topshiriq', 'Javob', 'Topshiriq', 'Javob'],
        rows: [
          ['i…tirob', 'iztirob', 'yo…sa', 'yozsa'],
          ['…ohib', 'sohib', 'i…chil', 'izchil'],
          ['i…hor', 'izhor', 'mu…qaymoq', 'muzqaymoq'],
          ['…uiiste’mol', 'suiiste’mol', 'hava…', 'havas'],
          ['i…quvar', 'izquvar', 'imtiyo…', 'imtiyoz'],
        ],
      },
    },
    {
      title: 'Sh, ch va tutuq belgisi',
      emoji: '📌',
      rule: 'Sh, ch va ng harflar birikmasidir. S va h yonma-yon kelib, alohida tovushlarni ifodalaganda ular orasiga tutuq belgisi qo‘yiladi: Is’hoq, as’hob.',
      ruleLabel: 'Qoida (darslik, 2-qism, 48-bet)',
      compare: {
        plain: true,
        labels: ['Bitta tovush (sh)', 'Ikki tovush (s + h)'],
        rows: [
          { bad: 'shahar, ish', good: 'Is’hoq' },
          { bad: 'shoir, tosh', good: 'as’hob (suhbatdoshlar)' },
        ],
      },
    },
    {
      title: 'Tez aytishlar',
      emoji: '🗣️',
      examples: ['Non yasashasizmi, sholi sanashasizmi?', 'Sobirning sozi sozdir, sahnada jo‘r ovozdir.'],
      memo: { e: '💡', t: 'Mashq', d: 'Bir nafasda 7–8 marta ayting. S va sh tovushlariga e’tibor bering.' },
    },
    {
      title: 'Maqollar',
      emoji: '📜',
      list: ['Zehn qo‘ysang bilimga, ilm tomar dilingga.', 'Chechanning tili — chevarning qo‘li.', 'Ota kasbi — davlat kasbi.', 'Uchishga qanot kerak, o‘qishga — toqat.'],
      memo: { e: '✍️', t: 'Topshiriq', d: 'Maqollarni yodlang. Z, s, sh, ch tovushlarining aytilishi va yozilishiga diqqat qiling.' },
    },
  ],

  /* ───────────── 84-dars. «Bastakor» ───────────── */
  'ot5-84': [
    {
      title: 'Qaysi qo‘shiqlarni yoddan bilasiz?',
      emoji: '🎼',
      text: 'Po‘lat Mo‘minning «Bastakor» she’rida qo‘shiq qanday yaratilishi bastakor tilidan hikoya qilinadi.',
    },
    {
      title: 'She’r mazmuni',
      emoji: '🎹',
      list: [
        'Qo‘shiq birdaniga yaratilmaydi: shoir so‘z yozadi, bastakor unga kuy izlaydi.',
        'Bastakor she’rni chuqur o‘qib, ilhom bilan kuy qidiradi, notaga yozadi, qayta-qayta tinglaydi.',
        'Iste’dodning o‘zi yetmaydi: o‘qish, o‘rganish, charchash kerak.',
        'Ustozlar qo‘shiqni ko‘ngil uchun ozuqa deb bilgan.',
        'Bastakor bolalarga sho‘x qo‘shiqlar yozib, ularni tilingizdan eshitishni orzu qiladi.',
      ],
      quote: { text: 'Har bir qo‘shiq – ashula / Yaratilmas biryo‘la.', by: 'Po‘lat Mo‘min, «Bastakor»' },
    },
    {
      title: 'So‘z va iboralar',
      emoji: '📖',
      table: {
        head: ['So‘z / ibora', 'Ma’nosi'],
        rows: [
          ['nota', 'kuyni yozib olish belgilari'],
          ['ilhom', 'ijodga undovchi ruhiy ko‘tarinkilik'],
          ['gasht', 'zavq, huzur'],
          ['mag‘zini chaqmoq', 'mohiyatini chuqur tushunmoq'],
          ['ijod gashtini surmoq', 'ijoddan zavq olmoq'],
          ['cho‘qqiga intilmoq', 'yuksak natijaga erishishga harakat qilmoq'],
          ['ko‘ngilga oziq bo‘lmoq', 'ruhga quvvat bermoq'],
        ],
      },
    },
    {
      title: 'Bastakorga xos sifatlar',
      emoji: '⭐',
      cards: [
        { e: '💪', t: 'mehnatsevar', d: 'charchash, o‘rtanish kerak' },
        { e: '🔍', t: 'izlanuvchan', d: 'izlayman yoqimli kuy' },
        { e: '📚', t: 'bilimdon', d: 'o‘qish, o‘rganish kerak' },
        { e: '🚀', t: 'intiluvchan', d: 'cho‘qqiga intilganlar' },
      ],
      memo: { e: '👥', t: 'Sinfda', d: 'Har bir sifatga she’rdan dalil toping.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      list: ['«Ilhom bilan o‘y surmoq» deganda nimani tushundingiz?', 'Bastakordan nimalar talab qilinadi?', '«El dilini bilish» deganda shoir nimani nazarda tutgan?', 'Qaysi bastakorlarni bilasiz?'],
      memo: { e: '🎙️', t: 'Radionutq', d: 'Yoqtirgan san’at turingiz haqida ma’lumot to‘plang, matn yozing va ovoz chiqarib o‘qib, audio shaklida yozib oling.' },
    },
  ],

  /* ───────────── 85-dars. Sifat ───────────── */
  'ot5-85': [
    {
      title: 'Sifat so‘z turkumi',
      emoji: '🎨',
      rule: 'Sifat turkumidagi so‘zlar shaxs, narsa va joyning belgisini bildiradi. Qanday?, qaysi? kabi so‘roqlardan biriga javob bo‘ladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 52-bet)',
      examples: ['mohir rassom', 'yoqimli musiqa', 'qadimiy Buxoro'],
    },
    {
      title: 'Sifatlar ma’nosiga ko‘ra',
      emoji: '🗂️',
      table: {
        head: ['Rang', 'Ta’m', 'Hajm-o‘lchov', 'Xususiyat'],
        rows: [
          ['sariq', 'sho‘r', 'baland', 'aqlli'],
          ['jigarrang', 'nordon', 'uzun', 'ziyrak'],
          ['oq', 'shirin', 'past', 'nodon'],
          ['bug‘doyrang, malla', 'taxir', 'kichik', 'kamtar'],
        ],
      },
    },
    {
      title: 'Olma qanday?',
      emoji: '🍎',
      morph: {
        items: [
          { parts: [{ t: 'shirin', l: 'ta’m', c: 'rose' }, { t: ' olma', l: 'narsa', c: 'blue' }], d: 'shirin olma' },
          { parts: [{ t: 'qizil', l: 'rang', c: 'orange' }, { t: ' olma', l: 'narsa', c: 'blue' }], d: 'qizil olma' },
          { parts: [{ t: 'katta', l: 'hajm', c: 'violet' }, { t: ' olma', l: 'narsa', c: 'blue' }], d: 'katta olma' },
        ],
      },
      memo: { e: '✍️', t: 'Davom ettiring', d: 'yumaloq olma, sersuv olma, xushbo‘y olma…' },
    },
    {
      title: 'Matnni sifatlar bilan to‘ldiramiz',
      emoji: '🏜️',
      text: 'Oybek matnida cho‘l va kuz manzarasi tasvirlanadi. Bo‘sh o‘rinlarga mos sifatlarni qo‘yamiz: keng sahrolar, mayin shamollar, tiniq osmon, yengil bulutlar, yuksak tog‘lar, rang-barang bulutlar.',
      examples: ['yuksak', 'mayin', 'tiniq', 'keng', 'chuqur', 'ko‘m-ko‘k', 'yoqimli', 'ulug‘vor', 'yengil', 'rang-barang'],
      memo: { e: '💡', t: 'Kuzating', d: 'Sifatlar tasvirni jonli va rangli qiladi.' },
    },
    {
      title: 'Rasmlar asosida matn',
      emoji: '🦁',
      text: 'Berilgan birikmalar yordamida sher va sichqon haqida matn tuzing, sarlavha qo‘ying.',
      examples: ['ko‘m-ko‘k o‘rmon', 'azim chinor', 'bahaybat sher', 'o‘tkir tishli', 'kichkina sichqon', 'yashirin tuzoq', 'iltijoli qarash'],
    },
  ],

  /* ───────────── 86-dars. Kulolchilik ───────────── */
  'ot5-86': [
    {
      title: 'Kulolchilik san’ati',
      emoji: '🏺',
      text: 'Uyingizda qaysi sopol idishlardan foydalaniladi? Kulolchilik — loydan idish va buyumlar yasash hunari.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Videolavha bu yerda berilmagan. Darsda darslikdagi so‘zlar va savollardan foydalanamiz.' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['qormoq', 'suyuq, mayda narsalarni aralashtirish'],
          ['shakl', 'narsalarning tashqi ko‘rinishi'],
          ['mo‘jiza', 'hayratga soladigan narsa'],
          ['naqshinkor', 'naqsh bilan bezatilgan'],
          ['meros', 'vorisga qoladigan mulk'],
          ['sopol', 'loydan yasab, olovda qizdirilgan mahsulot'],
          ['sulola', 'bir avloddan tarqalganlar'],
          ['hunarmand', 'kasb-hunar egasi'],
        ],
      },
    },
    {
      title: 'Idish qanday yasaladi?',
      emoji: '🔥',
      steps: [
        { e: '1', t: 'Loy qoriladi', d: 'maxsus loy suv bilan aralashtiriladi' },
        { e: '2', t: 'Shakl beriladi', d: 'charxda idish shakli chiqariladi' },
        { e: '3', t: 'Quritiladi', d: 'idish soyada qotiriladi' },
        { e: '4', t: 'Bezatiladi', d: 'naqsh solinadi, sir beriladi' },
        { e: '5', t: 'Pishiriladi', d: 'xumdonda olovda qizdiriladi' },
      ],
      memo: { e: '📌', t: 'Eslatma', d: 'Bu umumiy tartib. Videolavhadagi bosqichlarni o‘zingiz qiyoslang.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      list: ['Kulol qanday buyumlarni yasaydi?', 'Idishga shakl berishdan oldin va keyin qanday ishlar bajariladi?', 'Otakasb deganda nimani tushunasiz?', 'Qo‘l mehnati nima?'],
    },
    {
      title: 'Matn yozamiz va baholaymiz',
      emoji: '✍️',
      text: 'Videolavhaga sarlavha toping, uni qismlarga ajrating, mos epigraf tanlab matn yozing.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Matn qismlarga to‘g‘ri ajratilgan', '1'],
          ['Sarlavha to‘g‘ri tanlangan', '1'],
          ['Epigraf mazmunga mos', '1'],
          ['Imlo xatolari 3 tagacha', '1'],
          ['Tinish belgisi xatolari 3 tagacha', '1'],
        ],
      },
    },
  ],

  /* ───────────── 87-dars. Tub va yasama sifatlar ───────────── */
  'ot5-87': [
    {
      title: 'Tub va yasama sifatlar',
      emoji: '🌱',
      rule: 'Sifatlar tub (yasalmagan) va yasama turlarga bo‘linadi. Yasama sifatlar so‘zga qo‘shimcha qo‘shib (oz + g‘in = ozg‘in; ser + suv = sersuv) yoki so‘zga so‘z qo‘shib (ko‘ngil + ochar = ko‘ngilochar) hosil qilinadi va asosan qo‘shib yoziladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 56-bet)',
    },
    {
      title: 'Yasalish yo‘llari',
      emoji: '🧩',
      tree: {
        root: 'Yasama sifat',
        branches: [
          { e: '➕', t: 'So‘z + qo‘shimcha', d: '-li, -siz, -g‘in, ser-, be-, -chan', ex: ['mevali', 'mevasiz', 'ozg‘in', 'sersuv', 'ishchan'] },
          { e: '🔗', t: 'So‘z + so‘z', d: 'ikki so‘z qo‘shilib', ex: ['ko‘ngilochar', 'bug‘doyrang', 'ertapishar', 'tezoqar'] },
        ],
      },
    },
    {
      title: 'Matndan topamiz',
      emoji: '🍂',
      text: 'Shukur Xolmirzayev matnida kuzgi o‘rmon tasvirlangan: mevali va mevasiz daraxtlar, serob archa, qizil o‘rik yaproqlari, sariq ipakday mayin barglar.',
      compare: {
        plain: true,
        labels: ['Tub sifat', 'Yasama sifat'],
        rows: [
          { bad: 'qizil', good: 'mevali (meva + li)' },
          { bad: 'sariq', good: 'mevasiz (meva + siz)' },
          { bad: 'mayin', good: 'jozibali (joziba + li)' },
        ],
      },
    },
    {
      title: 'Guruhlaymiz',
      emoji: '🗂️',
      table: {
        head: ['Tub sifat', 'So‘z + qo‘shimcha', 'So‘z + so‘z'],
        rows: [
          ['ko‘k', 'aqlli', 'sofdil'],
          ['mayin', 'foydali', 'shifobaxsh'],
          ['go‘zal', 'ishchan', 'ertapishar'],
          ['baland', 'harakatchan', 'tezoqar'],
          ['past, katta', 'kuzgi', 'havorang, ishyoqmas'],
        ],
      },
    },
    {
      title: 'Imlo xatolarini tuzatamiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'samarqand', good: 'Samarqand' },
          { bad: 'hunarmant', good: 'hunarmand' },
          { bad: 'shakil', good: 'shakl' },
          { bad: 'jigar rang', good: 'jigarrang' },
          { bad: 'ustos', good: 'ustoz' },
          { bad: 'naqish', good: 'naqsh' },
          { bad: 'ishlav', good: 'ishlov' },
          { bad: 'muhum', good: 'muhim' },
          { bad: 'sapol', good: 'sopol' },
        ],
      },
    },
  ],

  /* ───────────── 88-dars. «Bizning teatr» loyihasi ───────────── */
  'ot5-88': [
    {
      title: '«Bizning teatr» loyihasi',
      emoji: '🎭',
      text: 'Loyiha uch bosqichdan iborat va sinfdagi barcha o‘quvchilar ishtirok etadi. Yakunda spektakl namoyish etiladi.',
      steps: [
        { e: '1', t: '1-bosqich', d: 'guruhlarga bo‘linish, ertak yoki hikoya tanlash, vazifalarni taqsimlash' },
        { e: '2', t: '2-bosqich', d: 'spektaklga nom, rolni yodlash va mashq qilish' },
        { e: '3', t: '3-bosqich', d: 'spektaklni namoyish qilish' },
      ],
    },
    {
      title: 'Jamoadagi vazifalar',
      emoji: '👥',
      table: {
        head: ['Kim?', 'Nima qiladi?'],
        rows: [
          ['ssenariy yozuvchi', 'asarni sahnaga moslab yozadi'],
          ['rejissyor', 'rollarni taqsimlab, mashqlarni boshqaradi'],
          ['bezakchi', 'sahna bezaklari va liboslarni tayyorlaydi'],
          ['bastakor', 'musiqa tanlaydi'],
          ['aktyorlar', 'rollarni ijro etadi'],
        ],
      },
    },
    {
      title: 'Spektakl oldidan',
      emoji: '📋',
      cards: [
        { e: '🏷️', t: 'Nom', d: 'spektaklga mos nom tanlang' },
        { e: '🧠', t: 'Nutq', d: 'rolingizdagi gaplarni yodlang' },
        { e: '🔁', t: 'Mashq', d: 'rol ijrosini mashq qiling' },
        { e: '⏱️', t: 'Vaqt', d: 'belgilangan vaqtga rioya qiling' },
      ],
    },
    {
      title: 'Taqdimotni kuzatamiz',
      emoji: '👀',
      list: ['Nutq aniq va ravonmi?', 'Qahramon fe’l-atvori ochib berildimi?', 'Libos va bezak asarga mosmi?', 'Jamoa ahil ishladimi?'],
      memo: { e: '🤝', t: 'Eslatma', d: 'Har bir guruhga xayrixoh fikr va bitta maslahat bering.' },
    },
    {
      title: 'Taassurot yozamiz',
      emoji: '✍️',
      text: 'Spektakllardan olgan taassurotingizni yozing va sinfda o‘qib bering: qaysi sahna yoqdi, kim rolini yaxshi ijro etdi, nimani o‘rgandingiz?',
    },
  ],

  /* ───────────── 89-dars. Bob yuzasidan takrorlash ───────────── */
  'ot5-89': [
    {
      title: '«San’at» bobini takrorlaymiz',
      emoji: '🔁',
      cards: [
        { e: '🎭', t: 'San’at turlari', d: 'teatr, sirk, musiqa, kulolchilik' },
        { e: '🔤', t: 'X va H, Z va S', d: 'hayrat, xabar, izchil' },
        { e: '👂', t: 'Paronimlar', d: 'asir — asr, shox — shoh' },
        { e: '🎨', t: 'Sifat', d: 'qanday? qaysi?' },
        { e: '🌱', t: 'Tub va yasama sifat', d: 'yashil — mevali' },
      ],
    },
    {
      title: 'Paronimni tanlaymiz',
      emoji: '✏️',
      table: {
        head: ['Gap', 'Mos so‘z'],
        rows: [
          ['Burilishdagi mana shu … teraklarni sog‘ingan edim.', 'adl (tik, to‘g‘ri)'],
          ['Qorni … och bo‘lsa-da, akasining ra’yini qaytara olmadi.', 'xiyla (ancha)'],
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'adil — odil, adolatli; hiyla — makr, aldov.' },
    },
    {
      title: 'San’at turlari',
      emoji: '🖼️',
      compare: {
        plain: true,
        labels: ['San’at turi', 'Nima orqali ifodalaydi?'],
        rows: [
          { bad: 'adabiyot', good: 'so‘z orqali (masalan, fil haqidagi topishmoq-she’r)' },
          { bad: 'rassomchilik', good: 'rang va chiziq orqali' },
          { bad: 'haykaltaroshlik', good: 'tosh, metall, loydan hajmli shakl orqali' },
        ],
      },
    },
    {
      title: 'Sifatlarni guruhlaymiz',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['Tub sifat', 'Yasama sifat'],
        rows: [
          { bad: 'ko‘k, mayin, go‘zal', good: 'aqlli, foydali, ishchan' },
          { bad: 'baland, past, katta', good: 'sofdil, shifobaxsh, havorang' },
        ],
      },
      memo: { e: '✍️', t: 'Topshiriq', d: '4 ta sifat ishtirokida 4 ta gap tuzing.' },
    },
    {
      title: 'Bobdagi yangi so‘zlar',
      emoji: '📒',
      examples: ['bastakor', 'dirijyor', 'jonglyor', 'grimchi', 'rejissyor', 'paronim', 'sopol', 'hunarmand', 'ilhom', 'nota'],
    },
  ],

  /* ───────────── 90-dars. 5-BSB. Lug‘at yaratish ───────────── */
  'ot5-90': [
    {
      title: '5-BSB. Loyiha ishi: lug‘at yaratish (25 ball)',
      emoji: '📚',
      text: '«San’at» bobi bo‘yicha loyiha: o‘zingiz tanlagan san’at sohasiga oid kichik atamalar lug‘atini yarating va taqdim eting.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '12+', l: 'atama' },
        { n: '3', l: 'daqiqa — taqdimot' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda faqat ish nomi va 25 ball berilgan. Talab va mezonlarni o‘zimiz tuzdik.' },
    },
    {
      title: 'Ish tartibi',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Soha tanlang', d: 'musiqa, teatr, kulolchilik, rassomchilik, sirk…' },
        { e: '2', t: 'Atamalarni to‘plang', d: 'kamida 12 ta' },
        { e: '3', t: 'Izoh yozing', d: 'qisqa, aniq, o‘z so‘zingiz bilan' },
        { e: '4', t: 'Tartiblang', d: 'alifbo tartibida' },
        { e: '5', t: 'Bezang', d: 'muqova, rasm yoki belgi' },
        { e: '6', t: 'Taqdim eting', d: '3 daqiqada' },
      ],
    },
    {
      title: 'Lug‘at maqolasi namunasi',
      emoji: '📝',
      table: {
        head: ['Atama', 'Izoh', 'Misol'],
        rows: [
          ['charx', 'kulol idishga shakl beradigan aylanma moslama', 'Usta charxda ko‘za yasadi.'],
          ['xumdon', 'sopol buyumlar pishiriladigan o‘choq', 'Idishlar xumdonda pishirildi.'],
          ['sir', 'sopolga beriladigan yaltiroq qoplama', 'Lagan ko‘k sir bilan qoplandi.'],
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '✅',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Kamida 12 ta atama, soha mavzusiga mos', '5'],
          ['Izohlar to‘g‘ri va tushunarli', '6'],
          ['Alifbo tartibi saqlangan', '3'],
          ['Imlo va tinish belgilari', '5'],
          ['Bezash va taqdimot', '6'],
        ],
      },
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Ball taqsimoti tavsiya sifatida berilgan.' },
    },
    {
      title: 'Taqdimotdan keyin',
      emoji: '🤝',
      text: 'Lug‘atlarni sinf burchagiga qo‘ying. Sinfdoshlar lug‘atidan bittadan yangi so‘z o‘rganib, izohini aytib bering.',
    },
  ],
};
