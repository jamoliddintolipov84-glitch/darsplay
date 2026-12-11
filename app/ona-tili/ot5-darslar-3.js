/* 5-sinf Ona tili — 21–30-darslar (darslik: «Ona tili 5», 1-qism, 49–69-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   reveal/vs/mission bloklari ishlatilmaydi (ustoz talabi). Uyga vazifa yo‘q. */

export const OT5_D3 = {
  /* ───────────── 21-dars. A va O unlilari. Ma’nodosh so‘zlar ───────────── */
  'ot5-21': [
    {
      title: 'Aytilishi boshqa, yozilishi boshqa',
      emoji: '🗣️',
      text: 'Quyidagi so‘zlarni ovoz chiqarib ayting: ertak, vaqt, televizor, kompyuter, gnomon, Yevropa. Qaysilari yozilganidek talaffuz qilinmaydi?',
      memo: { e: '💡', t: 'Kuzating', d: '«vaqt» so‘zidagi a ko‘proq o ga, «kompyuter»dagi o esa a ga o‘xshab aytiladi.' },
    },
    {
      title: 'A unlisining imlosi',
      emoji: '🅰️',
      rule: 'Nutqimizda a va o tovushlarining yozilishi va aytilishi doim ham mos kelavermaydi. A tovushi savol, zamon, baho, jahon, navbat, varaq so‘zlarida o kabi aytilsa-da, a yoziladi.',
      ruleLabel: 'Qoida (darslik, 49-bet)',
      compare: {
        labels: ['Aytilishiga qarab (xato)', 'To‘g‘ri yozilishi'],
        rows: [
          { bad: 'sovol', good: 'savol' },
          { bad: 'zomon', good: 'zamon' },
          { bad: 'bohu', good: 'baho' },
          { bad: 'johon', good: 'jahon' },
          { bad: 'novbat', good: 'navbat' },
        ],
      },
    },
    {
      title: 'O unlisining imlosi',
      emoji: '🅾️',
      rule: 'O tovushi kompyuter, okean, monitoring, omonim kabi so‘zlarda a, tonna, Yevropa, tort kabi so‘zlarda o‘ aytilsa-da, o yoziladi. Termos, tormoz, direktor so‘zlarining oxirgi bo‘g‘inidagi o i ga moyil aytilsa ham, o yoziladi.',
      ruleLabel: 'Qoida (darslik, 49-bet)',
      table: {
        head: ['Aytilishi', 'Misollar', 'Yoziladi'],
        rows: [
          ['a ga o‘xshash', 'kompyuter, okean, monitoring, omonim', 'o'],
          ['o‘ ga o‘xshash', 'tonna, Yevropa, tort', 'o'],
          ['i ga moyil', 'termos, tormoz, direktor', 'o'],
        ],
      },
    },
    {
      title: 'Xatolarni tuzatamiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'sovdo', good: 'savdo' },
          { bad: 'zovol', good: 'zavol' },
          { bad: 'hovola', good: 'havola' },
          { bad: 'fanetika', good: 'fonetika' },
          { bad: 'bialogiya', good: 'biologiya' },
          { bad: 'ko‘mpas', good: 'kompas' },
        ],
      },
      memo: { e: '✅', t: 'To‘g‘ri yozilganlar', d: 'ta’rif, novda, tomon, jamol, monitor, beton, innovatsiya.' },
    },
    {
      title: 'Sinonimlar qatori',
      emoji: '🔁',
      rule: 'Sinonim (ma’nodosh)lar bir umumiy ma’noni ifodalaydi. Bir nechta sinonim so‘z sinonimlar qatorini hosil qiladi. Qatordagi hammaga tushunarli va nutqda faol qo‘llanadigan so‘z bosh so‘z hisoblanadi.',
      ruleLabel: 'Qoida (darslik, 50-bet)',
      examples: ['osmon — fazo, samo, ko‘k (bosh so‘z: osmon)'],
      table: {
        head: ['Bosh so‘z', 'Sinonimlari'],
        rows: [
          ['odam', 'kishi, inson, kimsa'],
          ['aqlli', 'esli, oqil, kallali'],
          ['vaqt', 'payt, zamon, fursat, mahal, chog‘'],
          ['soya', 'ko‘lanka'],
          ['buyum', 'narsa, predmet'],
          ['aniq', 'ochiq, yaqqol, ravshan, oydin'],
        ],
      },
    },
    {
      title: 'Yana qanday aytish mumkin?',
      emoji: '🧩',
      cards: [
        { e: '☀️', t: 'oftob', d: 'quyosh, kun' },
        { e: '🛠️', t: 'yaratmoq', d: 'bunyod etmoq, ixtiro qilmoq' },
        { e: '💬', t: 'so‘zlamoq', d: 'gapirmoq, aytmoq' },
        { e: '🔎', t: 'izlamoq', d: 'qidirmoq, axtarmoq' },
      ],
      memo: { e: '👥', t: 'Sinfda', d: 'Har bir qatordan bitta so‘zni tanlab gap tuzing.' },
    },
  ],

  /* ───────────── 22-dars. Sarlavha tanlash va qismlarga ajratish ───────────── */
  'ot5-22': [
    {
      title: 'Sarlavha — matnning yuzi',
      emoji: '🏷️',
      text: 'Sarlavha matn nima haqida ekanini qisqa ifodalaydi va o‘quvchini qiziqtiradi. Katta matn kichik qismlarga ajratilsa, har bir qismga ham kichik sarlavha qo‘yish mumkin.',
      steps: [
        { e: '1', t: 'Mavzuni aniqlang', d: 'Matn nima haqida?' },
        { e: '2', t: 'Asosiy fikrni toping', d: 'Muallif nima demoqchi?' },
        { e: '3', t: 'Qisqa ifodalang', d: '2–5 so‘zli, mazmunga mos sarlavha.' },
      ],
    },
    {
      title: 'Matnni qismlarga ajratamiz',
      emoji: '🧱',
      text: '«Soatning paydo bo‘lish tarixi» matni 6 qismdan iborat. Kichik sarlavhalarni moslang (ikkitasi ortiqcha).',
      table: {
        head: ['Qism', 'Kichik sarlavha'],
        rows: [
          ['1', 'Vaqtni o‘lchash sari ilk qadam'],
          ['2', 'Quyosh soati'],
          ['3', 'Qum soatlarining ishlash tartibi'],
          ['4', 'Mexanik soatlarning paydo bo‘lishi'],
          ['5', 'Cho‘ntak soatlarining ixtiro qilinishi'],
          ['6', 'Qo‘l soatining ommalashishi'],
        ],
      },
      memo: { e: '❌', t: 'Ortiqcha sarlavhalar', d: '«Qo‘l soatlarining afzalliklari» va «Suv soatlarining foydalanishdan chiqib ketishi sabablari» — matnda bunday qism yo‘q.' },
    },
    {
      title: 'Butun matnga boshqa sarlavha',
      emoji: '💡',
      cards: [
        { e: '❓', t: 'Soat qanday paydo bo‘lgan?', d: 'so‘roq shaklida' },
        { e: '⏳', t: 'Quyosh soyasidan aqlli soatgacha', d: 'yo‘lni ko‘rsatadi' },
        { e: '🕰️', t: 'Vaqt o‘lchagichlar tarixi', d: 'qisqa va aniq' },
      ],
    },
    {
      title: 'Sinonimlarni topamiz',
      emoji: '🔁',
      table: {
        head: ['So‘z', 'Sinonimi', 'So‘z', 'Sinonimi'],
        rows: [
          ['ixtiro', 'kashfiyot', 'so‘zlamoq', 'gapirmoq'],
          ['ilm', 'bilim', 'avval', 'oldin'],
          ['o‘qimoq', 'mutolaa qilmoq', 'foydalanmoq', 'ishlatmoq'],
          ['bahs', 'munozara', 'rivoj', 'taraqqiyot'],
          ['barcha', 'hamma', 'buyuk', 'ulug‘'],
          ['ko‘p', 'mo‘l', 'izlamoq', 'qidirmoq'],
        ],
      },
    },
    {
      title: 'Sinonimlar bilan gap tuzamiz',
      emoji: '✏️',
      examples: [
        'Bobolarimiz bir qancha fanlarni mukammal o‘rganib, ulkan kashfiyotlar qilgan. (darslik namunasi)',
        'Ulug‘ olimlarimiz bilimni hammaga ulashgan.',
        'Kutubxonada kitob mutolaa qilib, kerakli ma’lumotni qidirdim.',
      ],
      memo: { e: '📌', t: 'Shart', d: 'Har bir gapda yuqoridagi sinonimlardan kamida ikkitasini qo‘llang.' },
    },
    {
      title: '«Agar soat bo‘lmasa…»',
      emoji: '✍️',
      text: 'Shu mavzuda ijodiy matn tuzing. Fikringizni dalillang: dars qachon boshlanadi, poyezd qachon jo‘naydi, dori qachon ichiladi?',
      memo: { e: '🏷️', t: 'Eslatma', d: 'Matningizga sarlavha qo‘ying va uni 2–3 qismga ajrating.' },
    },
  ],

  /* ───────────── 23-dars. «Ertaklar haqida» ───────────── */
  'ot5-23': [
    {
      title: 'Quvvatni qayerdan olamiz?',
      emoji: '🔋',
      text: 'Daraxt quvvatni ildizidan, telefon elektr tokidan oladi. Inson katta kashfiyotlar uchun quvvatni kimlardan yoki nimalardan olishi mumkin?',
    },
    {
      title: '«Ertaklar haqida» (Bayram Ali)',
      emoji: '🧞',
      text: 'Muallif fikricha, odamlar qadimdan tabiat sirlarini anglashni, adolat va baxtni orzu qilgan — shu orzular ertak janrini yaratgan. «Ertak» so‘zining lug‘aviy ma’nosi — aytib bermoq, hikoya qilmoq. «Ur, to‘qmoq»da zolimlardan qutulish, «Ochil, dasturxon»da to‘kinlik orzusi bor. «Uchar gilam» esa samolyot va vertolyotga, «Oynayi jahonnamo» televizorga turtki bo‘lgan bo‘lishi mumkin.',
      quote: { text: 'Ertaklar – qadimda yashagan ajdodlarimizning umid va armonlari!', by: 'Bayram Ali' },
    },
    {
      title: 'Ertak va ixtiro',
      emoji: '✈️',
      table: {
        head: ['Ertakdagi mo‘jiza', 'Muallif bog‘lagan ixtiro'],
        rows: [
          ['uchar gilam', 'samolyot, vertolyot'],
          ['oynayi jahonnamo', 'televizor (oynayi jahon)'],
          ['ochil, dasturxon', 'to‘kin-sochin hayot orzusi'],
          ['ur, to‘qmoq', 'adolat, zolimdan himoya orzusi'],
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Ixtirolar aynan ertaklardan olingani — muallifning obrazli fikri, isbotlangan fakt emas. Lekin ertaklar orzu qilishga undagani rost.' },
    },
    {
      title: 'So‘zlar va izohlar',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['aziyat chekmoq', 'ruhiy va jismoniy azoblanmoq'],
          ['daf qilmoq', 'yo‘q qilmoq, bartaraf etmoq'],
          ['majoziy', 'ko‘chma ma’noda ishlatilgan'],
          ['mexanizm', 'o‘zaro bog‘liq qismlardan iborat yaxlit tuzilma'],
          ['yov', 'dushman'],
          ['tanovul qilmoq', 'iste’mol qilmoq, yemoq'],
        ],
      },
    },
    {
      title: 'Muallif o‘quvchiga murojaat qiladi',
      emoji: '🗨️',
      compare: {
        plain: true,
        labels: ['O‘quvchiga murojaat bor', 'Murojaat yo‘q'],
        rows: [
          { bad: 'Samolyot nusxasini o‘zim yasab bera olaman desangiz, men ishonaman.', good: 'Qadim-qadimdan insoniyat adolat va baxtni orzu qilgan.' },
          { bad: 'Ularning yaratilish sirini sizga ochsam: …', good: '«Ochil, dasturxon»ni tasvirlab, to‘kinlikni orzulagan.' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: '«siz», «desangiz», «sizga ochsam» — muallif o‘quvchi bilan suhbatlashayotgandek yozgan.' },
    },
    {
      title: 'Matndagi so‘zlar imlosi',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'intrnet', good: 'internet' },
          { bad: 'tushincha', good: 'tushuncha' },
          { bad: 'tanovil', good: 'tanovul' },
          { bad: 'tilivizor', good: 'televizor' },
          { bad: 'uchush moslamasi', good: 'uchish moslamasi' },
        ],
      },
      memo: { e: '🏷️', t: 'Sarlavha tanlang', d: '«Haqiqatga aylangan ertaklar», «Ertaklarda yashirin mo‘jizalar» yoki «Ertaklar – buyuk ixtirolar asosi» — qaysi biri mosroq? Asoslang.' },
    },
  ],

  /* ───────────── 24-dars. E, U, I, O‘ unlilari ───────────── */
  'ot5-24': [
    {
      title: 'E unlisining imlosi',
      emoji: '🔤',
      rule: 'E tovushi kecha, ekran, ne’mat kabi so‘zlarda aniq talaffuz qilinadi. Telefon, teatr, okean, material kabi so‘zlarda i ga o‘xshash aytiladi, lekin e yoziladi.',
      ruleLabel: 'Qoida (darslik, 57-bet)',
      compare: {
        plain: true,
        labels: ['e aniq aytiladi', 'i ga o‘xshash aytiladi'],
        rows: [
          { bad: 'kecha', good: 'telefon' },
          { bad: 'ekran', good: 'teatr' },
          { bad: 'ne’mat', good: 'okean' },
          { bad: 'ertak', good: 'material' },
        ],
      },
    },
    {
      title: 'U unlisining imlosi',
      emoji: '🔤',
      rule: 'U tovushi kunduzi, qovun, tovuq kabi so‘zlarda i kabi aytilsa ham, u yoziladi.',
      ruleLabel: 'Qoida (darslik, 57-bet)',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'kundizi', good: 'kunduzi' },
          { bad: 'qovin', good: 'qovun' },
          { bad: 'toviq', good: 'tovuq' },
          { bad: 'kechqurin', good: 'kechqurun' },
          { bad: 'supirgi', good: 'supurgi' },
        ],
      },
    },
    {
      title: 'I va O‘ unlilarining imlosi',
      emoji: '🔤',
      rule: 'I tovushi bilan, bir, kir, qirg‘oq, zirapcha kabi so‘zlarda qisqa talaffuz etilsa ham, yozuvda saqlanadi. O‘ tovushi ayrim shevalarda u ga o‘xshash aytilsa ham, o‘ yoziladi: to‘y, o‘rdak, xo‘roz.',
      ruleLabel: 'Qoida (darslik, 57-bet)',
      table: {
        head: ['Unli', 'Talaffuzda', 'Misollar'],
        rows: [
          ['i', 'qisqa aytiladi, yoziladi', 'bilan, bir, kir, qirg‘oq, kiyik, biroq'],
          ['o‘', 'shevada u ga o‘xshaydi', 'to‘y, o‘rdak, xo‘roz'],
        ],
      },
    },
    {
      title: 'Tushib qolgan unlini toping',
      emoji: '🧩',
      table: {
        head: ['Topshiriq', 'Javob'],
        rows: [
          ['ur…shmoq', 'urushmoq'],
          ['…rgimchak', 'o‘rgimchak'],
          ['obr…', 'obro‘'],
          ['ust…n', 'ustun'],
          ['mumk…n', 'mumkin'],
          ['t…xtamoq', 'to‘xtamoq'],
          ['tel…vizor', 'televizor'],
        ],
      },
    },
    {
      title: 'Lug‘at loyihasi — 1-bosqich',
      emoji: '📚',
      text: 'Loyiha 5 bosqichdan iborat: har bir guruh o‘z lug‘atini tayyorlaydi. To‘rt guruhga bo‘linib, qaysi lug‘atni yaratishni kelishib oling.',
      cards: [
        { e: '👏', t: 'Olqish so‘zlar', d: 'rahmat, barakalla, ofarin…' },
        { e: '🙋', t: 'Murojaat so‘zlari', d: 'ustoz, aka, opa, do‘stim…' },
        { e: '👪', t: 'Qarindoshlik so‘zlari', d: 'amma, xola, tog‘a, bobo…' },
        { e: '🍲', t: 'Taom nomlari', d: 'palov, somsa, sumalak…' },
        { e: '🏺', t: 'Uy-ro‘zg‘or buyumlari', d: 'choynak, kosa, dasturxon…' },
      ],
    },
    {
      title: 'Qisqa i li so‘zlar',
      emoji: '✍️',
      text: 'Daftaringizga qisqa talaffuz qilinadigan i ishtirok etgan 5 ta so‘z yozing.',
      examples: ['kiyik, biroq (darslik namunasi)', 'bilak, qiziq, tirnoq'],
    },
  ],

  /* ───────────── 25-dars. 2-BSB. Topshiriqli diktant ───────────── */
  'ot5-25': [
    {
      title: '2-BSB. Topshiriqli diktant',
      emoji: '🏁',
      text: '«Fan va texnologiyalar» bobining birinchi qismi bo‘yicha summativ baholash.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '15', l: 'ball — diktant' },
        { n: '10', l: 'ball — 3 ta topshiriq' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda diktant matni berilmagan. Matn va topshiriqlarni o‘zimiz tuzdik.' },
    },
    {
      title: 'Diktant matni (ustoz o‘qiydi)',
      emoji: '📝',
      text: 'Qadimgi soatlar. Odamlar qadimdan vaqtni o‘lchashni orzu qilgan. Avval quyosh soati paydo bo‘ldi. Uning tayoqchasi soyasi vaqtni ko‘rsatardi. Biroq bulutli kunlarda bu soat ishlamas edi. Keyin qum va suv soatlari ixtiro qilindi. Kechqurun ham, kunduzi ham ulardan foydalanish mumkin edi. O‘rta asrlarda Yevropada mexanik soatlar yaratildi. Bugun esa telefon va kompyuter ekranida vaqtni bir zumda bilib olamiz. Olimlarimizning mehnati tufayli hayotimiz tobora qulaylashmoqda.',
      memo: { e: '🔤', t: 'Imlo nuqtalari (63 so‘z)', d: 'vaqt — a; Yevropa, kompyuter, telefon — o va e; kechqurun, kunduzi — u; bir — qisqa i; o‘rta — o‘.' },
    },
    {
      title: 'Diktantni o‘qish tartibi',
      emoji: '📢',
      steps: [
        { e: '1', t: 'Tanishtirish', d: 'Ustoz matnni bir marta to‘liq o‘qiydi, o‘quvchilar tinglaydi.' },
        { e: '2', t: 'Yozdirish', d: 'Har bir gap bo‘laklab, ikki martadan o‘qiladi.' },
        { e: '3', t: 'Tekshirish', d: 'Matn yana bir marta to‘liq o‘qiladi, o‘quvchilar tekshiradi.' },
      ],
    },
    {
      title: 'Topshiriqlar',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['Matndan aytilishi va yozilishi farq qiladigan 4 ta so‘zni topib, tagiga chizing.', '4'],
          ['«paydo bo‘ldi», «ishlamas edi», «yaratildi» fe’llari bo‘lishlimi yoki bo‘lishsizmi? Bittasini teskarisiga aylantiring.', '3'],
          ['Matnga boshqa sarlavha toping va «qadimgi» so‘ziga 2 ta sinonim yozing.', '3'],
        ],
      },
    },
    {
      title: 'Baholash (ustoz uchun)',
      emoji: '🔑',
      table: {
        head: ['Diktant', 'Ball'],
        rows: [
          ['xatosiz yoki 1 ta tinish belgisi xatosi', '15'],
          ['1–2 ta imlo xatosi', '12'],
          ['3–4 ta imlo xatosi', '9'],
          ['5–6 ta imlo xatosi', '6'],
          ['7 tadan ortiq xato', '3'],
        ],
      },
      memo: { e: '🗝️', t: 'Topshiriq javoblari', d: 'Masalan: vaqt, kompyuter, telefon, kechqurun. «Ishlamas edi» — bo‘lishsiz. Sinonimlar: qadimiy, eski. Sarlavha: «Soatlar tarixi».' },
    },
  ],

  /* ───────────── 26-dars. Bo‘lishli va bo‘lishsiz fe’llar ───────────── */
  'ot5-26': [
    {
      title: 'Bajarildimi yoki bajarilmadimi?',
      emoji: '🤔',
      table: {
        head: ['Gap', 'Ish bajarilganmi?'],
        rows: [
          ['So‘z doriga o‘xshaydi — ortiqchasi zarar keltiradi.', 'ha'],
          ['Ayrilmagin elingdan, quvvat ketar belingdan.', 'yo‘q (ayrilmagin)'],
          ['Uzoqdan turib qarasang, ko‘z to‘ymaydi.', 'yo‘q (to‘ymaydi)'],
          ['Xayollaringizga hech kim xalal bermaydi.', 'yo‘q (bermaydi)'],
        ],
      },
    },
    {
      title: 'Bo‘lishli va bo‘lishsiz fe’llar',
      emoji: '📌',
      rule: 'Fe’llar bo‘lishli va bo‘lishsiz turlarga bo‘linadi. Bo‘lishli fe’llar harakat yoki holatning bajarilishini, bo‘lishsiz fe’llar esa bajarilmasligini bildiradi.',
      ruleLabel: 'Qoida (darslik, 59-bet)',
      tree: {
        root: 'Fe’l',
        branches: [
          { e: '✅', t: 'Bo‘lishli', d: 'ish bajariladi', ex: ['ko‘rmoq', 'ko‘rdi', 'ko‘radi'] },
          { e: '🚫', t: 'Bo‘lishsiz', d: 'ish bajarilmaydi', ex: ['ko‘rmadi', 'ko‘rmaydi'] },
        ],
      },
    },
    {
      title: 'Bo‘lishsizlik qo‘shimchasi -ma',
      emoji: '🔧',
      morph: {
        items: [
          { parts: [{ t: 'ko‘r', l: 'o‘zak', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'di', l: 'zamon, shaxs', c: 'amber' }], d: 'ko‘rmadi' },
          { parts: [{ t: 'o‘yna', l: 'o‘zak', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'slik', l: 'harakat nomi', c: 'firuza' }], d: 'o‘ynamaslik' },
          { parts: [{ t: 'qizi', l: 'o‘zak', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'di', l: 'zamon, shaxs', c: 'amber' }], d: 'qizimadi' },
        ],
      },
      memo: { e: '💡', t: 'Yana bir yo‘l', d: '«emas» so‘zi bilan ham bo‘lishsizlik ifodalanadi: tarjima qilmoqchi — tarjima qilmoqchi emas.' },
    },
    {
      title: 'Bo‘lishsizga aylantiramiz',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Bo‘lishli', 'Bo‘lishsiz'],
        rows: [
          { bad: 'ixtiro qilingan', good: 'ixtiro qilinmagan' },
          { bad: 'ko‘rib beramiz', good: 'ko‘rib bermaymiz' },
          { bad: 'so‘zlab beribdi', good: 'so‘zlab bermabdi' },
          { bad: 'uchratyapsiz', good: 'uchratmayapsiz' },
          { bad: 'kashf etilgan edi', good: 'kashf etilmagan edi' },
          { bad: 'bag‘ishladilar', good: 'bag‘ishlamadilar' },
        ],
      },
    },
    {
      title: 'Texnologiya va kasblar',
      emoji: '🤖',
      text: 'Darslikdagi daryo.uz materialida robotlar va sun’iy idrok tufayli ayrim kasblarga ehtiyoj kamayishi bashorat qilingan: haydovchi, hisobchi, yurist yordamchisi, aviadispetcher, avtoturargoh xodimi, turoperator, tarjimon.',
      examples: [
        'Avtomatik yordamchilar hech qachon dam olmaydi. (bo‘lishsiz)',
        '«Jonli» hisobchilar ular bilan raqobatlasha olmaydi. (bo‘lishsiz)',
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu bashoratlar — taxmin, fakt emas. Ayrim yillar (2025, 2026) allaqachon keldi, lekin turoperator va yuristlar hamon ishlayapti. Matnni bo‘lishsiz fe’llarni topish uchun ishlatamiz.' },
    },
    {
      title: 'Lug‘at loyihasi — 2-bosqich',
      emoji: '📚',
      text: 'Yaratmoqchi bo‘lgan lug‘atingizni taqdim etish uchun kitobcha tayyorlashni boshlang.',
      memo: { e: '👥', t: 'Sinfda', d: 'Har guruh bo‘lishli va bo‘lishsiz fe’llar ishtirokida uchtadan gap tuzib, o‘qib beradi.' },
    },
  ],

  /* ───────────── 27-dars. Deraza oynalaridagi naqshlar ───────────── */
  'ot5-27': [
    {
      title: 'Oynadagi sehrli rasmlar',
      emoji: '❄️',
      text: 'Qishda deraza oynasida daraxt yaproqlariga o‘xshash chiroyli naqshlarni ko‘rganmisiz? Ular qanday paydo bo‘ladi? Sizga nimani eslatadi?',
      memo: { e: '📘', t: 'Matn manbai', d: '«Mo‘jiza kitob» bolalar ensiklopediyasidan (darslik, 61-bet).' },
    },
    {
      title: 'Qirov qanday hosil bo‘ladi?',
      emoji: '🔬',
      steps: [
        { e: '1', t: 'Nam havo soviydi', d: 'Namga to‘yingan havo muzlash nuqtasigacha soviydi: Selsiy bo‘yicha 0°, Farengeyt bo‘yicha 32°.' },
        { e: '2', t: 'Kondensatsiya', d: 'Suv bug‘i deraza oynasi kabi sovuq yuzalarda yig‘iladi.' },
        { e: '3', t: 'Kristallanish', d: 'Harorat 0° ga yetgach, tomchilar kristallchaga aylanadi.' },
        { e: '4', t: 'Naqsh', d: 'Kristall tuzilishi, oynadagi tirnalgan joylar va changlar naqsh shaklini belgilaydi.' },
      ],
    },
    {
      title: 'Atamalar',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['qirov', 'ayozli, sokin tunlarda narsalar ustida hosil bo‘ladigan muz kristallari'],
          ['kristall', 'zarrachalari tartib bilan joylashgan qattiq modda'],
          ['kondensatsiyalanish', 'bug‘ning suvga aylanishi'],
          ['Selsiy shkalasi', 'muzlashdan (0°) qaynashgacha (100°) bo‘lgan harorat shkalasi'],
          ['Farengeyt shkalasi', 'nemis olimi Gabriel Farengeyt nomidagi harorat o‘lchovi'],
          ['bulduruq', 'nam havo zarralari muzlashidan hosil bo‘ladigan mayda oq qirov'],
        ],
      },
    },
    {
      title: 'Bulduruq va hosil',
      emoji: '🌳',
      cards: [
        { e: '⚪', t: 'Dona-dona qirov', d: 'muzlagan tuman' },
        { e: '💎', t: 'Kristallangan qirov', d: 'havodagi muzlagan suv bug‘i' },
        { e: '🌸', t: 'Xavfi', d: 'sovuq gul va mevalarni nobud qilishi mumkin — o‘simlikdagi suv muzlaydi' },
        { e: '🔥', t: 'Himoya', d: 'ekin ustini yopish, bog‘da olov yoqib tutun hosil qilish' },
      ],
    },
    {
      title: 'Fakt yoki fikr?',
      emoji: '⚖️',
      rule: 'Fakt — tekshirib, isbotlash mumkin bo‘lgan ma’lumot. Fikr — kishining qarashi, bahosi, taxmini.',
      ruleLabel: 'Esda tuting',
      compare: {
        plain: true,
        labels: ['Gap', 'Fakt yoki fikr'],
        rows: [
          { bad: 'Sovuq mintaqadagi bolalar qirovni tomosha qilishni yoqtiradi.', good: 'fikr' },
          { bad: 'Suv Selsiy bo‘yicha 0°, Farengeyt bo‘yicha 32° da muzlaydi.', good: 'fakt' },
          { bad: 'Havoda muzlagan suv bug‘i kristallari qirovni hosil qiladi.', good: 'fakt' },
          { bad: 'Sovuq daraxt gullarini nobud qilishi mumkin.', good: 'fakt' },
        ],
      },
    },
    {
      title: 'Muallifning maqsadi',
      emoji: '🎯',
      cards: [
        { e: '✅', t: 'Asosiy maqsad', d: 'sovuqda havodagi suv bilan qanday jarayonlar yuz berishini tushuntirish' },
        { e: '➕', t: 'Qo‘shimcha', d: 'o‘simliklarni sovuqdan himoya qilish usullari haqida ma’lumot' },
      ],
      memo: { e: '🗣️', t: 'Nutq', d: 'Daraxtlarni sovuqdan himoyalashning zamonaviy usuli haqida g‘oyangizni ayting: nima kerak, qanday tartibda bajariladi?' },
    },
  ],

  /* ───────────── 28-dars. Matnga sarlavha tanlash ───────────── */
  'ot5-28': [
    {
      title: 'To‘rt sarlavha — bitta matn',
      emoji: '🏷️',
      table: {
        head: ['Sarlavha', 'Shakli'],
        rows: [
          ['Nima uchun qishda deraza oynalarida naqshlar paydo bo‘ladi?', 'so‘roq gap (muallifniki)'],
          ['Deraza oynalarida naqshlarning paydo bo‘lishi sabablari', 'so‘z birikmasi'],
          ['Deraza oynalaridagi naqshlar siri', 'so‘z birikmasi'],
        ],
      },
      memo: { e: '🤔', t: 'Savol', d: 'Nega muallif so‘roq gap shaklidagi sarlavhani tanlagan? — U o‘quvchini qiziqtiradi va javobni matndan izlashga undaydi.' },
    },
    {
      title: 'Sarlavha qanday yoziladi?',
      emoji: '📌',
      rule: 'Matn sarlavhasi satr o‘rtasida bosh harf bilan, qo‘shtirnoqsiz yoziladi. Sarlavhadan keyin nuqta qo‘yilmaydi.',
      ruleLabel: 'Qoida (darslik, 65-bet)',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: '“Ixtirochi bolalar – maktabimiz faxri”', good: 'Ixtirochi bolalar – maktabimiz faxri', why: 'Sarlavha qo‘shtirnoqqa olinmaydi.' },
          { bad: 'Mavzu: Ixtirochi bolalar', good: 'Ixtirochi bolalar', why: '«Mavzu» so‘zi yozilmaydi.' },
          { bad: 'Sevimli fanim.', good: 'Sevimli fanim', why: 'Sarlavhadan keyin nuqta qo‘yilmaydi.' },
        ],
      },
    },
    {
      title: 'Mavzudan sarlavhaga',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Mavzu', 'Sarlavha'],
        rows: [
          { bad: 'Mening eng yaxshi ko‘rgan fanim', good: 'Sevimli fanim' },
          { bad: 'Til o‘rgatuvchi robot ixtiro qilmoqchiman', good: 'Til o‘rgatuvchi robot' },
          { bad: 'Maktabimizda ixtirochi bolalar tanlovi bo‘lib o‘tgani haqida', good: 'Ixtirochilar tanlovi' },
          { bad: 'Mening orzularim haqida', good: 'Orzularim' },
        ],
      },
      memo: { e: '💡', t: 'Maslahat', d: '«haqida», «to‘g‘risida» kabi so‘zlarni olib tashlang, asosiy so‘zni qoldiring.' },
    },
    {
      title: 'Matn qismiga sarlavha',
      emoji: '🌾',
      text: 'Qism mazmuni: sovuq havo qishloq xo‘jaligi uchun xavfli; o‘simlikdagi suv muzlashi zararli; dehqonlar ekin ustini yopadi, bog‘da olov yoqib tutun hosil qiladi.',
      cards: [
        { e: '1', t: 'Hosilni sovuqdan asrash', d: 'mos sarlavha' },
        { e: '2', t: 'Sovuq — dehqonning dushmani', d: 'mos sarlavha' },
        { e: '3', t: 'Qishki o‘yinlar', d: 'mos emas' },
      ],
    },
    {
      title: 'Qisqa mazmundan sarlavha',
      emoji: '✏️',
      table: {
        head: ['Mazmuni', 'Sarlavha'],
        rows: [
          ['Ertaklar buyuk kashfiyotlarga turtki bo‘lgani haqida', 'Ertaklar va buyuk kashfiyotlar (namuna)'],
          ['Kelajak robotlari qanday vazifalarni bajara olishi haqida', 'Kelajak robotlari'],
          ['Egallamoqchi bo‘lgan kasbim to‘g‘risida', 'Orzuimdagi kasb'],
          ['Yoshlikdan hunar egallash zarurligi to‘g‘risida', 'Hunar — baxt kaliti'],
        ],
      },
    },
    {
      title: 'Lug‘at loyihasi — 3–4-bosqichlar',
      emoji: '📚',
      text: 'Lug‘at kitobchangizning muqovasi va sahifalarini bezang. So‘zlar ro‘yxatini alifbo tartibida, izohlari bilan yozing.',
      examples: ['Amma — otaning singlisi yoki opasi.', 'Bobo — otaning yoki onaning otasi.'],
    },
  ],

  /* ───────────── 29-dars. Sarlavhalar imlosi ───────────── */
  'ot5-29': [
    {
      title: 'Sarlavha ham gap bo‘la oladi',
      emoji: '📢',
      table: {
        head: ['Gap turi', 'Sarlavha namunasi'],
        rows: [
          ['Darak gap', 'Tomas Edison – qat’iyatli kashfiyotchi'],
          ['So‘roq gap', 'Tabiiy fanlar nimani o‘rganadi?'],
          ['Buyruq gap', 'Olovdan saqlaning!'],
          ['Istak gap', 'Qani edi ixtirochi bo‘lsam...'],
        ],
      },
    },
    {
      title: 'Sarlavhada tinish belgilari',
      emoji: '📌',
      rule: 'Sarlavha so‘roq gap shaklida bo‘lsa, oxiriga so‘roq belgisi qo‘yiladi. His-hayajon ifodalansa — undov belgisi. Mazmunan tugallanmagan gap shaklida bo‘lsa — ko‘p nuqta qo‘yiladi. Oddiy sarlavhadan keyin nuqta qo‘yilmaydi.',
      ruleLabel: 'Qoida (darslik, 65 va 67-betlar)',
      tree: {
        root: 'Sarlavha oxiri',
        branches: [
          { e: '❓', t: 'So‘roq', d: 'savol bo‘lsa', ex: ['Radioteleskop nima?'] },
          { e: '❗', t: 'Undov', d: 'his-hayajon bo‘lsa', ex: ['Bor bo‘lsin yorug‘lik!'] },
          { e: '…', t: 'Ko‘p nuqta', d: 'fikr tugallanmagan bo‘lsa', ex: ['Vaqtni tejay desangiz...'] },
        ],
      },
    },
    {
      title: 'Tinish belgisini qo‘yamiz',
      emoji: '✏️',
      compare: {
        labels: ['Belgisiz', 'To‘g‘ri yozilishi'],
        rows: [
          { bad: 'Qor ko‘chishiga nima sabab bo‘ladi', good: 'Qor ko‘chishiga nima sabab bo‘ladi?' },
          { bad: 'Xayr, maktabim', good: 'Xayr, maktabim!' },
          { bad: 'Sog‘lom bo‘lay desangiz', good: 'Sog‘lom bo‘lay desangiz...' },
          { bad: 'Dinozavrlar qanday paydo bo‘lgan', good: 'Dinozavrlar qanday paydo bo‘lgan?' },
          { bad: 'Kunlarning birida', good: 'Kunlarning birida...' },
        ],
      },
      memo: { e: '✅', t: 'Belgi kerak emas', d: 'Ko‘rinmas narsalarni ko‘rish • O‘zbek kimyogarlarining ixtirosi • Tabiiy boyliklari behisob o‘lka.' },
    },
    {
      title: 'Darak va so‘roq sarlavha',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Darak gap', 'So‘roq gap'],
        rows: [
          { bad: 'O‘simliklarga tushgan shudring foydali', good: 'O‘simliklarga shudring nima uchun kerak?' },
          { bad: 'Ulkan gaz sayyoralari', good: 'Gaz sayyoralari qanday tuzilgan?' },
          { bad: 'O‘zga sayyoralarda hayot bormi — olimlar fikri', good: 'O‘zga sayyoralarda hayot bormi?' },
        ],
      },
    },
    {
      title: 'Turli manbalarda — turli sarlavha',
      emoji: '📰',
      table: {
        head: ['Ma’lumot', 'Bolalar ensiklopediyasi', 'Gazeta va jurnal'],
        rows: [
          ['Oshqozonning vazifalari', 'Oshqozon', 'Oshqozon qanday ishlaydi?'],
          ['Immun tizimi', 'Immun tizimi', 'Tanamizning qo‘riqchilari'],
          ['Quyosh sistemasi', 'Quyosh sistemasi', 'Quyosh oilasida nechta a’zo bor?'],
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Ensiklopediyada sarlavha qisqa va aniq, gazetada esa qiziqarli, ko‘pincha so‘roq shaklida bo‘ladi.' },
    },
    {
      title: 'Lug‘at loyihasi — 5-bosqich',
      emoji: '📚',
      text: 'Lug‘atingizni taqdim etishga tayyorlaning. Taqdimotda quyidagilar bo‘lsin:',
      list: ['lug‘atning nomi', 'uning vazifasi (nega kerak)', 'kitobchadan so‘zlar namunasi'],
    },
  ],

  /* ───────────── 30-dars. Lug‘at loyihalari taqdimoti ───────────── */
  'ot5-30': [
    {
      title: 'Lug‘at loyihalari taqdimoti',
      emoji: '🎤',
      text: 'Bugun har bir guruh o‘zi tayyorlagan lug‘at kitobchasini taqdim etadi. Taqdimot 5 daqiqadan oshmasin.',
      memo: { e: '📚', t: 'Loyiha bosqichlari', d: '1 — lug‘at turini tanlash • 2 — kitobcha tayyorlash • 3 — bezash • 4 — so‘zlarni alifbo tartibida izohlash • 5 — taqdimotga tayyorlanish.' },
    },
    {
      title: 'Lug‘at qanday tuziladi?',
      emoji: '📖',
      steps: [
        { e: '1', t: 'So‘z tanlash', d: 'Faqat lug‘at turiga mos so‘zlar olinadi.' },
        { e: '2', t: 'Alifbo tartibi', d: 'So‘zlar alifbo tartibida joylashadi: amma, bobo, buvi, xola…' },
        { e: '3', t: 'Izoh', d: 'Har bir so‘zga qisqa va aniq izoh beriladi.' },
        { e: '4', t: 'Imlo', d: 'So‘zlar xatosiz yoziladi.' },
      ],
    },
    {
      title: 'Namuna: qarindoshlik so‘zlari lug‘ati',
      emoji: '👪',
      table: {
        head: ['So‘z', 'Izoh'],
        rows: [
          ['amma', 'otaning singlisi yoki opasi'],
          ['bobo', 'otaning yoki onaning otasi'],
          ['jiyan', 'aka-uka yoki opa-singilning farzandi'],
          ['kelin', 'o‘g‘ilning yoki akaning xotini'],
          ['tog‘a', 'onaning akasi yoki ukasi'],
          ['xola', 'onaning opasi yoki singlisi'],
        ],
      },
    },
    {
      title: 'Taqdimotni kuzatamiz',
      emoji: '👀',
      list: ['Kitob tanlangan lug‘at turiga mosmi?', 'Shakli va bezagi qanday?', 'So‘zlar to‘g‘ri yozilganmi?', 'Taqdimotda adabiy til qoidalariga rioya qilindimi?'],
      memo: { e: '📌', t: 'Manba', d: 'Kuzatish yo‘nalishlari darslikdan (69-bet).' },
    },
    {
      title: 'Lug‘atni boyitamiz',
      emoji: '➕',
      cards: [
        { e: '👏', t: 'Olqish so‘zlar', d: 'ofarin, balli, qoyil, tasanno' },
        { e: '🍲', t: 'Taom nomlari', d: 'chuchvara, norin, halim' },
        { e: '🏺', t: 'Uy-ro‘zg‘or buyumlari', d: 'lagan, kapgir, dasturxon' },
      ],
      memo: { e: '👥', t: 'Sinfda', d: 'Sizga yoqqan guruh lug‘atiga 2–3 ta yangi so‘z va izoh taklif qiling.' },
    },
  ],
};
