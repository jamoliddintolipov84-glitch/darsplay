/* 5-sinf Ona tili — 65–136-darslar uchun «Batafsil» slaydlar (dars oxiriga qo‘shiladi).
   Qoidalar darslik («Ona tili 5», 2-qism, Novda Edutainment, 2024) bo‘yicha; misollar ko‘paytirilgan. */

export const OT5_CH2 = {
  'ot5-66': [
    {
      title: 'Batafsil: gapning to‘rt turi — bir jadvalda',
      emoji: '🧭',
      table: {
        head: ['Gap turi', 'Maqsadi', 'Belgisi', 'Misol'],
        rows: [
          ['Darak', 'xabar berish', '. yoki !', 'Hayit kuni qo‘shnilarni ziyorat qildik.'],
          ['So‘roq', 'so‘rash, aniqlash', '?', 'Hayitlik qachondan odat bo‘lgan?'],
          ['Buyruq', 'undash, maslahat, iltimos', '. yoki !', 'Kattalarni bayram bilan qutlang!'],
          ['Istak', 'orzu, xohish (-sa)', '.', 'Qani edi har kun bayram bo‘lsa.'],
        ],
      },
      memo: { e: '💡', d: 'Gap turini oxiridagi belgi emas, maqsadi belgilaydi: undov belgisi darak gapda ham, buyruq gapda ham kelishi mumkin.' },
    },
  ],

  'ot5-68': [
    {
      title: 'Batafsil: -lar ning ma’nolari va erkalash shakllari',
      emoji: '🧸',
      rule: 'Kichraytirish ma’nosi -cha, -choq, -loq qo‘shimchalari orqali, erkalash (iliqlik) ma’nosi -gina (-kina, -qina), -jon, -xon, -oy, -bek qo‘shimchalari orqali ifodalanadi. -lar qo‘shimchasi ko‘plikdan tashqari hurmat, kuchaytirish, taxmin ma’nolarini ham bildiradi.',
      table: {
        head: ['Shakl', 'Ma’no', 'Misol'],
        rows: [
          ['-lar', 'ko‘plik', 'bolalar, olmalar'],
          ['-lar', 'hurmat', 'oyimlar, dadamlar keldilar'],
          ['-lar', 'kuchaytirish', 'zavqlarim oshib ketdi'],
          ['-lar', 'taxmin, gumon', 'fevrallarda qaytaman'],
          ['-lar', 'oila a’zolari bilan', 'Anvarlar kelishdi'],
          ['-cha, -choq, -loq', 'kichraytirish', 'uycha, toychoq, qizaloq, sandiqcha'],
          ['-gina, -jon, -xon, -oy, -bek', 'erkalash', 'bolaginam, Boburjon, Go‘zalxon, Azizbek'],
        ],
      },
    },
  ],

  'ot5-69': [
    {
      title: 'Batafsil: e’lon chizmasi',
      emoji: '📋',
      rule: 'E’lonlar kishilarni biror tadbir, ish taklifi va boshqalar haqida xabardor qilish uchun yoziladi. E’lon uch zaruriy qismdan iborat.',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'E’lon! Diqqat, tanlov! Kulgi shinavandalari diqqatiga!' },
        { e: '2', t: 'Matn', d: 'Nima bo‘ladi (maqsad), qachon (sana, soat), qayerda (joy).' },
        { e: '3', t: 'E’lon beruvchi', d: 'Maktab ma’muriyati, «Gulxan» jurnali tahririyati, telefon yoki manzil.' },
      ],
      memo: { e: '✅', d: 'Tekshiring: o‘qigan odam «Qachon? Qayerda? Kim bilan bog‘lanaman?» degan savolga javob topa oladimi?' },
    },
  ],

  'ot5-70': [
    {
      title: 'Batafsil: f, v, q, g‘ — aytilishi va yozilishi',
      emoji: '🔊',
      table: {
        head: ['Undosh', 'Aytilishi', 'To‘g‘ri yozilishi'],
        rows: [
          ['f', 'Sharopat, paner — p kabi', 'Sharofat, faner'],
          ['f', 'avzal, avg‘on — v kabi', 'afzal, afg‘on'],
          ['v', 'aftomat, aftobus — f kabi', 'avtomat, avtobus'],
          ['q + ga', 'quduq + ga', 'quduqqa, toshloqqa'],
          ['q + egalik', 'buloq + i', 'bulog‘i, qishlog‘i, bayrog‘im'],
          ['g‘ + ga', 'tog‘ + ga', 'tog‘ga, Yakkabog‘ga'],
        ],
      },
      memo: { e: '⚠️', d: 'Ko‘p uchraydigan xatolar: shavqat → shafqat, tavofut → tafovut, faylasup → faylasuf, isropgarchilik → isrofgarchilik.' },
    },
  ],

  'ot5-71': [
    {
      title: 'Batafsil: j harfining ikki xil talaffuzi',
      emoji: '🎙️',
      rule: 'J harfi o‘zbekcha so‘zlarda [dj] (jahon, javob, ajdar) kabi, boshqa tillardan kirgan ayrim so‘zlarda [zh] (jurnal, garaj, tiraj) kabi aytiladi. Yozuvda ikkalasi ham j bilan yoziladi.',
      compare: {
        plain: true,
        labels: ['[dj] kabi', '[zh] kabi'],
        rows: [
          { bad: 'jahon, javob, juda', good: 'jurnal, garaj, tiraj' },
          { bad: 'ajdar, vijdon, g‘ijjak', good: 'jurnalist, reportaj, montaj' },
          { bad: 'jajji, avj, ijod', good: 'abajur, plyaj, etaj' },
        ],
      },
    },
  ],

  'ot5-73': [
    {
      title: 'Batafsil: rasmiy va norasmiy so‘zlar',
      emoji: '👔',
      rule: 'Rasmiy uslubda (tarjimayi hol, ariza, e’lon, o‘zini tanishtirish) adabiy, betaraf so‘zlar ishlatiladi; erkalash qo‘shimchalari va sheva so‘zlari qo‘llanmaydi.',
      compare: {
        rows: [
          { bad: 'man', good: 'men', why: 'adabiy shakl' },
          { bad: 'dadam, ayam', good: 'otam, onam', why: 'betaraf so‘z' },
          { bad: 'opacham, akajonim', good: 'opam, akam', why: 'erkalash qo‘shimchasiz' },
          { bad: 'singilginam, ukajonim', good: 'singlim, ukam', why: 'erkalash qo‘shimchasiz' },
        ],
      },
    },
  ],

  'ot5-75': [
    {
      title: 'Batafsil: tarjimayi hol tartibi',
      emoji: '📝',
      steps: [
        { e: '1', t: 'Kirish', d: 'Ism, familiya, otaism; tug‘ilgan sana va joy: «Men, Karim Salimov Olim o‘g‘li, 2013-yil 15-sentyabrda…»' },
        { e: '2', t: 'Oila', d: 'Ota-ona, aka-uka haqida qisqacha: kim, qayerda ishlaydi yoki o‘qiydi.' },
        { e: '3', t: 'O‘qish', d: 'Qaysi maktabda, nechanchi sinfda o‘qiyotgani.' },
        { e: '4', t: 'Qiziqish va yutuqlar', d: 'To‘garaklar, sport, tanlovlarda olingan o‘rinlar.' },
        { e: '5', t: 'Manzil, sana, imzo', d: 'Yashash manzili; sana (2024.12.03.) va imzo.' },
      ],
      memo: { e: '💡', d: 'Tarjimayi hol birinchi shaxsda (men) va rasmiy uslubda yoziladi.' },
    },
  ],

  'ot5-80': [
    {
      title: 'Batafsil: x yoki h — qanday farqlaymiz?',
      emoji: '🔎',
      rule: 'X tovushi og‘izda (kichik tilda), h esa bo‘g‘izda hosil bo‘ladi. Bir bo‘g‘inda e unlisidan keyin ko‘pincha h keladi; i unlisidan keyin ko‘pincha x keladi.',
      compare: {
        plain: true,
        labels: ['e + h', 'i + x'],
        rows: [
          { bad: 'meh-mon, deh-qon, mehr', good: 'ixtiyor, ixlos, ixtiro' },
          { bad: 'eh-tirom, eh-son, eh-tiyot', good: 'ixcham, mix, six' },
          { bad: 'meh-ribon, sehr, cheh-ra', good: 'pix, ixtisos' },
        ],
      },
      memo: { e: '⚠️', d: 'To‘g‘ri: hodisa, harakat, har xil, sahna, mehnat, texnika, xizmat, maxsus, xilma-xil.' },
    },
  ],

  'ot5-82': [
    {
      title: 'Batafsil: paronimlarni adashtirmang',
      emoji: '👯',
      rule: 'Paronimlar — talaffuzi bir xil yoki bir-biriga yaqin, ammo har xil ma’no anglatadigan so‘zlar. Bitta harf yoki tutuq belgisi ma’noni butunlay o‘zgartiradi.',
      table: {
        head: ['So‘z', 'Ma’nosi', 'Juftida', 'Ma’nosi'],
        rows: [
          ['asir', 'tutqun', 'asr', 'yuz yil'],
          ['shoh', 'podshoh', 'shox', 'daraxt qismi'],
          ['sher', 'yirtqich hayvon', 'she’r', 'qofiyali asar'],
          ['yod', 'es, xotira', 'yot', 'begona'],
          ['surat', 'rasm', 'sur’at', 'tezlik'],
          ['qars', 'qarsak ovozi', 'qarz', 'qaytarilishi kerak bo‘lgan narsa'],
          ['yonilg‘i', 'benzin, neft', 'yoqilg‘i', 'ko‘mir, o‘tin'],
        ],
      },
    },
  ],

  'ot5-83': [
    {
      title: 'Batafsil: z/s, sh/ch va tutuq belgisi',
      emoji: '✒️',
      rule: 'Z tovushi ayrim so‘zlarda s deb aytilsa ham, z yoziladi. Sh, ch va ng — harflar birikmasi. S va h yonma-yon kelib alohida tovushlarni bildirsa, orasiga tutuq belgisi qo‘yiladi.',
      compare: {
        rows: [
          { bad: 'ischil, yussiz', good: 'izchil, yuzsiz', why: 'z yoziladi' },
          { bad: 'tussiz', good: 'tuzsiz', why: 'z yoziladi' },
          { bad: 'Ishoq, ashob', good: 'Is’hoq, as’hob', why: 's va h alohida — tutuq belgisi' },
        ],
      },
    },
  ],

  'ot5-85': [
    {
      title: 'Batafsil: sifatlar nimani bildiradi?',
      emoji: '🎨',
      rule: 'Sifat turkumidagi so‘zlar shaxs, narsa va joyning belgisini bildiradi, qanday?, qaysi? so‘roqlariga javob bo‘ladi.',
      table: {
        head: ['Belgi', 'Sifatlar'],
        rows: [
          ['Rang', 'sariq, oq, jigarrang, bug‘doyrang, malla'],
          ['Ta’m', 'sho‘r, nordon, shirin, taxir'],
          ['Hajm-o‘lcham', 'baland, uzun, past, kichik'],
          ['Xususiyat (xarakter)', 'aqlli, ziyrak, nodon, kamtar, mohir'],
        ],
      },
      sents: {
        items: [
          { s: '{Mohir|qanday?} rassom {yoqimli|qanday?} musiqa tinglaydi.' },
          { s: '{Qadimiy|qanday?} Buxoro ko‘chalari {tor|qanday?}.' },
        ],
      },
    },
  ],

  'ot5-87': [
    {
      title: 'Batafsil: yasama sifatlar qanday hosil bo‘ladi?',
      emoji: '🧱',
      rule: 'Sifatlar tub (yasalmagan) va yasama bo‘ladi. Yasama sifatlar so‘zga qo‘shimcha yoki so‘zga so‘z qo‘shib hosil qilinadi va asosan qo‘shib yoziladi.',
      morph: {
        items: [
          { parts: [{ t: 'meva', l: 'ot', c: 'blue' }, { t: 'li', l: 'qo‘shimcha', c: 'rose' }], eq: 'mevali' },
          { parts: [{ t: 'meva', l: 'ot', c: 'blue' }, { t: 'siz', l: 'qo‘shimcha', c: 'rose' }], eq: 'mevasiz' },
          { parts: [{ t: 'ser', l: 'qo‘shimcha', c: 'rose' }, { t: 'suv', l: 'ot', c: 'blue' }], eq: 'sersuv' },
          { parts: [{ t: 'oz', l: 'asos', c: 'blue' }, { t: 'g‘in', l: 'qo‘shimcha', c: 'rose' }], eq: 'ozg‘in' },
          { parts: [{ t: 'ko‘ngil', l: 'so‘z', c: 'blue' }, { t: 'ochar', l: 'so‘z', c: 'firuza' }], eq: 'ko‘ngilochar' },
          { parts: [{ t: 'bug‘doy', l: 'so‘z', c: 'blue' }, { t: 'rang', l: 'so‘z', c: 'firuza' }], eq: 'bug‘doyrang' },
        ],
      },
      memo: { e: '🔍', d: 'Tub sifatlar: yashil, qizil, sariq, mayin. Yasama: iqtidorli, jozibali, qontalash.' },
    },
  ],

  'ot5-91': [
    {
      title: 'Batafsil: o‘yin nomlari qanday yoziladi?',
      emoji: '🪁',
      rule: 'Xalq o‘yinlari nomi qo‘shtirnoqsiz, kichik harf bilan yoziladi. O‘yin uni o‘ynash chog‘ida aytiladigan so‘z va jumlalar bilan nomlangan bo‘lsa, qo‘shtirnoq ichida, birinchi so‘zi bosh harf bilan yoziladi.',
      compare: {
        rows: [
          { bad: '«Bekinmachoq» o‘ynadik.', good: 'Bekinmachoq o‘ynadik.', why: 'oddiy o‘yin nomi' },
          { bad: 'O‘g‘il bolalar Chillak o‘ynashdi.', good: 'O‘g‘il bolalar chillak o‘ynashdi.', why: 'gap ichida kichik harf' },
          { bad: 'kim oladi-ya shuginani-ya o‘yini', good: '«Kim oladi-ya shuginani-ya?» o‘yini', why: 'jumladan iborat nom' },
          { bad: '«Oq Terakmi, Ko‘k Terak» o‘yini', good: '«Oq terakmi, ko‘k terak?» o‘yini', why: 'faqat 1-so‘z bosh harf' },
        ],
      },
    },
  ],

  'ot5-93': [
    {
      title: 'Batafsil: adabiy til va shevalar',
      emoji: '🗺️',
      rule: 'Sheva so‘zlari ma’lum bir hududga xos so‘zlardir. Shevalarda so‘z butunlay boshqa bo‘lishi, biroz o‘zgarishi yoki qo‘shimchalar farq qilishi mumkin.',
      table: {
        head: ['Adabiy tilda', 'Shevada'],
        rows: [
          ['narvon', 'shoti (Farg‘ona vodiysi), zangi (Xorazm)'],
          ['chelak', 'satil (Buxoro), paqir (Farg‘ona vodiysi)'],
          ['baliq', 'boliq (Xorazm), balu (Toshkent)'],
          ['beryapti', 'bervotti (Toshkent), beropti (Buxoro), berutti (Namangan)'],
        ],
      },
      memo: { e: '✍️', d: 'Rasmiy matn, insho va diktantda adabiy shakl yoziladi. Sheva so‘zlari badiiy asarda qahramon nutqini jonli qilish uchun ishlatiladi.' },
    },
  ],

  'ot5-95': [
    {
      title: 'Batafsil: sana, soat va oraliq yozilishi',
      emoji: '📅',
      table: {
        head: ['Nima?', 'Qoida', 'Misol'],
        rows: [
          ['Qisqa sana', 'yil.oy.kun. — nuqta bilan; bir xonali songa 0', '2024.12.03. (2024-yil 3-dekabr)'],
          ['To‘liq sana', 'tartib son chiziqcha bilan', '2024-yil 3-dekabr'],
          ['Soat', 'ikki nuqta', '20:15 da'],
          ['O‘yin hisobi', 'ikki nuqta', '3:1 hisobida'],
          ['Oraliq', 'tire (…dan …gacha)', '5–9-sinflar, 1441–1501-yillar'],
        ],
      },
      memo: { e: '⚠️', d: 'Darslikdagi «2012.09.11.» misoli yil.oy.kun tartibida 2012-yil 11-sentyabrni bildiradi.' },
    },
  ],

  'ot5-96': [
    {
      title: 'Batafsil: avval kesim, keyin ega',
      emoji: '🔍',
      rule: 'Kesim va ega gapning bosh bo‘laklari, chunki asosiy ma’lumot ular orqali beriladi. Kesim ko‘pincha gap oxirida keladi. Kesimga kim?, nima?, qayer? so‘roqlarini berib, ega topiladi. Ba’zan gapda ega qatnashmaydi.',
      sents: {
        items: [
          { s: '{Tohirjon|ega} kecha ukasi bilan teatrga {bordi|kesim}.' },
          { s: '{Yaxshilik|ega} bir kuni albatta {qaytadi|kesim}.' },
          { s: 'Lagorini kamida ikki {ishtirokchi|ega} {o‘ynaydi|kesim}.' },
          { s: 'Har qanday {o‘yin|ega} qoidalar asosida {o‘ynaladi|kesim}.' },
          { s: 'Ertaga {jo‘naymiz|kesim, ega yo‘q}.' },
        ],
      },
    },
  ],

  'ot5-97': [
    {
      title: 'Batafsil: qo‘sh undosh va qator undosh',
      emoji: '🔠',
      rule: 'Qo‘sh undosh — yonma-yon kelgan bir xil undoshlar. So‘z boshida yoki oxirida kelgan qo‘sh undoshdan biri o‘qilmaydi, lekin yoziladi. Qator undoshlar — bir bo‘g‘inda yonma-yon kelgan har xil undoshlar.',
      compare: {
        plain: true,
        labels: ['Qo‘sh undosh', 'Qator undosh'],
        rows: [
          { bad: 'tayyor, achchiq, jiddiy', good: 'go‘sht, do‘st, baxt' },
          { bad: 'katta, ikki, qattiq', good: 'qarz-ga, trak-tor' },
          { bad: 'ssenariy, metall, kilogramm (biri o‘qilmaydi)', good: 'bad-jahl, Toshkent, sport' },
        ],
      },
    },
  ],

  'ot5-98': [
    {
      title: 'Batafsil: son turlari',
      emoji: '🔢',
      rule: 'Son so‘z turkumi miqdor (beshta, o‘ntacha, yuzlab) va tartibni (birinchi, yigirmanchi) bildiradi. Miqdor sonlar aniq yoki noaniq miqdorni, jamni, taqsimni va kasrni ifodalaydi.',
      tree: {
        root: 'Son',
        branches: [
          { e: '🔟', t: 'Aniq miqdor', d: 'Necha? Nechta?', ex: ['uchta uzuk', 'o‘n dona quti'] },
          { e: '🤏', t: 'Chama', d: 'Taxminiy miqdor', ex: ['beshtacha bola', 'o‘nlab she’rlar'] },
          { e: '👥', t: 'Jam', d: 'Birgalik', ex: ['uchalasi', 'beshovi', 'oltovlon'] },
          { e: '🍎', t: 'Taqsim', d: 'Bo‘lib berish', ex: ['o‘ntadan olma'] },
          { e: '½', t: 'Kasr', d: 'Bo‘lak', ex: ['uchdan bir', 'yarim', 'chorak'] },
          { e: '🥇', t: 'Tartib', d: 'Nechanchi?', ex: ['birinchi', '5-sinf', 'XXI asr'] },
        ],
      },
      memo: { e: '✍️', d: 'Raqam bilan: 5 ta (-ta ajratib), 5 taga; tartib son: 5-sinf (chiziqcha bilan).' },
    },
  ],

  'ot5-99': [
    {
      title: 'Batafsil: foiz qanday yoziladi?',
      emoji: '📊',
      rule: 'Foizni ifodalashda % belgisidan yoki foiz so‘zidan foydalaniladi. % belgisi o‘zidan oldingi songa qo‘shib yoziladi, keyingi qo‘shimchadan esa ajratiladi.',
      compare: {
        rows: [
          { bad: '25 %', good: '25%', why: 'belgi songa qo‘shib' },
          { bad: '25%iga', good: '25% iga', why: 'qo‘shimcha ajratib' },
          { bad: '25%dan', good: '25% dan', why: 'qo‘shimcha ajratib' },
          { bad: 'yigirma besh %', good: 'yigirma besh foiz', why: 'so‘z bilan yozilsa — foiz' },
        ],
      },
    },
  ],

  'ot5-100': [
    {
      title: 'Batafsil: aniq va noaniq o‘lchov so‘zlari',
      emoji: '⚖️',
      rule: 'O‘lchov (hisob) so‘zlari vazn, hajm, uzunlik kabi miqdorlarni o‘lchashga xizmat qiladi. Ba’zi so‘zlarning asl vazifasi o‘lchash emas, lekin sonlar bilan kelib shu vazifani bajaradi — ular doim bir xil miqdorni bildirmaydi.',
      compare: {
        plain: true,
        labels: ['Aniq o‘lchov', 'Noaniq (xalqona) o‘lchov'],
        rows: [
          { bad: 'uch gramm tuz', good: 'uch qoshiq tuz' },
          { bad: 'to‘rt litr sut', good: 'bir kosa sut, bir qultum suv' },
          { bad: '3 metr masofa', good: 'o‘n qadam masofa, ikki quloch' },
          { bad: '4 soat muhlat', good: 'bir choy qaynatim vaqt' },
          { bad: '10 kishi', good: 'bir uy odam, bir siqim tuproq' },
        ],
      },
    },
  ],

  'ot5-107': [
    {
      title: 'Batafsil: ikkinchi darajali bo‘lakni so‘roq bilan topamiz',
      emoji: '🧩',
      rule: 'Ikkinchi darajali bo‘laklar bosh bo‘laklar ifodalagan fikrni to‘ldiradi, aniqlaydi va izohlaydi. Ular bog‘langan so‘zdan so‘roq berib topiladi.',
      table: {
        head: ['Gap', 'So‘roq', 'Bo‘lak'],
        rows: [
          ['Kutubxonamizda qiziqarli kitoblar ko‘p.', 'qanday kitoblar?', 'qiziqarli'],
          ['Akamning rejalari ish bera boshladi.', 'kimning rejalari?', 'akamning'],
          ['Kitobingizni bir kechada o‘qib chiqdim.', 'nimani o‘qib chiqdim?', 'kitobingizni'],
          ['Orzusi bugun amalga oshdi.', 'qachon amalga oshdi?', 'bugun'],
          ['Sizga tushuntirib beraman.', 'kimga?', 'sizga'],
          ['Xayolot dunyosida uchib yuradilar.', 'qayerda?', 'xayolot dunyosida'],
        ],
      },
    },
  ],

  'ot5-110': [
    {
      title: 'Batafsil: tarixiy va arxaik so‘zlar',
      emoji: '🏺',
      rule: 'Eskirgan so‘zlar hozir faol ishlatilmaydi. Tarixiy so‘zlar o‘zi ifodalagan tushuncha bilan birga eskirgan. Arxaik so‘zlar esa o‘z o‘rnini boshqa so‘zga bo‘shatib bergan — tushuncha bor, nomi yangilangan.',
      compare: {
        plain: true,
        labels: ['Tarixiy (tushuncha ham yo‘q)', 'Arxaik (yangi nomi bor)'],
        rows: [
          { bad: 'mingboshi, qozi (eski sud)', good: 'cherik → askar' },
          { bad: 'sovut, dubulg‘a', good: 'oraz → yuz' },
          { bad: 'botmon (o‘lchov)', good: 'tilmoch → tarjimon' },
          { bad: 'o‘lpon (soliq turi)', good: 'ziroat → dehqonchilik' },
          { bad: 'suvoriy (otliq askar)', good: 'ulus → el, xalq' },
        ],
      },
    },
  ],

  'ot5-112': [
    {
      title: 'Batafsil: iborani to‘g‘ridan to‘g‘ri tushunmang',
      emoji: '🗝️',
      rule: 'Ibora — ikki va undan ortiq so‘zdan tuzilgan, bir butun ko‘chma ma’no bildiradigan barqaror birikma. Uning ma’nosi so‘zlarning alohida ma’nosidan kelib chiqmaydi.',
      sents: {
        items: [
          { s: 'Tanlov yaqinlashgani sari {halovatini yo‘qotdi|tinchi yo‘qoldi}.' },
          { s: 'Ismini eshitib, {yuragi qalqib ketdi|hayajonlandi}.' },
          { s: 'Bu ishni {ko‘z ochib yumguncha|juda tez} bajardi.' },
          { s: 'Ustozning gapi {qulog‘iga kirmadi|e’tibor bermadi}.' },
          { s: 'Yutuqdan {boshi osmonga yetdi|juda xursand bo‘ldi}.' },
        ],
      },
    },
  ],

  'ot5-114': [
    {
      title: 'Batafsil: bo‘g‘in ko‘chirishning olti qoidasi',
      emoji: '✂️',
      compare: {
        rows: [
          { bad: 'o-lima', good: 'oli-ma', why: 'so‘z boshidagi yolg‘iz unli qoldirilmaydi' },
          { bad: 'mutola-a', good: 'muto-laa', why: 'oxiridagi yolg‘iz unli ko‘chirilmaydi' },
          { bad: 'ma-’lum', good: 'ma’-lum', why: 'tutuq belgisi yuqori satrda qoladi' },
          { bad: 'kos-hona, den-giz', good: 'ko-shona, de-ngiz', why: 'sh, ch, ng ajratilmaydi' },
          { bad: '5- / “A” sinf', good: '5-“A” sinf', why: 'son va unga bog‘liq birlik ajratilmaydi' },
          { bad: 'A. J. / Jabborov', good: 'A. J. Jabborov', why: 'qisqartma ism familiyadan ajratilmaydi' },
        ],
      },
      memo: { e: '🚫', d: 'Umuman ko‘chirilmaydi: omad, baxt, mard, go‘sht, oila, eshik (bir bo‘g‘inli yoki yolg‘iz unli qoladigan so‘zlar).' },
    },
  ],

  'ot5-115': [
    {
      title: 'Batafsil: olmosh nimaning o‘rnida?',
      emoji: '👉',
      rule: 'Olmoshlar boshqa so‘z yoki gap o‘rnida almashib keladi, unga ishora qiladi. Kishilik olmoshlari (men, sen, u, biz, siz, ular) shaxslarga ishora qiladi. So‘roq olmoshlari: kim?, nima?, qachon?, qayer?, qaysi?, qanday?, nega?, qancha?',
      table: {
        head: ['Gap', 'Olmosh', 'Kimga/nimaga ishora?'],
        rows: [
          ['Alisherning orzulari ko‘p. U fazogir bo‘lmoqchi.', 'u', 'Alisherga'],
          ['Bolalarning niyati shu: dunyoda tinchlik bo‘lsin.', 'shu', 'butun gapga'],
          ['Bobom yutug‘imni ko‘rmoqchilar. Ularga nima deyman?', 'ular', 'bobomga (hurmat)'],
          ['Men shu yili 12 yoshga to‘laman.', 'men', 'so‘zlovchiga'],
        ],
      },
      memo: { e: '✍️', d: 'Bir ismni qayta-qayta takrorlamaslik uchun olmosh ishlating: «To‘lqin musiqaga qiziqadi. U ulg‘aygach, san’atkor bo‘lmoqchi.»' },
    },
  ],

  'ot5-122': [
    {
      title: 'Batafsil: adabiy va oddiy so‘zlashuv',
      emoji: '💬',
      rule: 'So‘zlashuv uslubidan oilada, ko‘cha-ko‘yda foydalanamiz. U ikki turga bo‘linadi: adabiy so‘zlashuvda adabiy til me’yorlariga qat’iy amal qilinadi, oddiy so‘zlashuvda esa bunday emas. Ikki shaxsning o‘zaro so‘zlashuvi dialog deyiladi.',
      compare: {
        plain: true,
        labels: ['Adabiy so‘zlashuv', 'Oddiy so‘zlashuv'],
        rows: [
          { bad: 'Qayerga ketyapsiz?', good: 'Qayoqqa ketvossiz?' },
          { bad: 'Kitobni o‘qib bo‘ldingmi?', good: 'Kitobni o‘qivordingmi?' },
          { bad: 'Hozir kelaman.', good: 'Hozir kevotman.' },
          { bad: 'O‘roqni olib kel.', good: 'Jodini olib kel. (sheva)' },
        ],
      },
    },
  ],

  'ot5-125': [
    {
      title: 'Batafsil: yordamchi so‘zlarning uch vazifasi',
      emoji: '🔗',
      rule: 'Mustaqil so‘zlar atash ma’nosiga ega, so‘roqqa javob bo‘ladi. Yordamchi so‘zlar atash ma’nosiga ega emas, so‘roqqa javob bo‘lmaydi, lekin muhim vazifa bajaradi.',
      sents: {
        items: [
          { s: 'she’r {va|so‘zlarni bog‘laydi} hikoya' },
          { s: 'ukam {uchun|so‘zlarni bog‘laydi} olmoq' },
          { s: 'Kutubxona kichik, {ammo|gaplarni bog‘laydi} kitoblar juda ko‘p.' },
          { s: 'Bu ertakni men {ham|qo‘shimcha ma’no} o‘qiganman.' },
          { s: 'Kitob — jonsiz, {lekin|gaplarni bog‘laydi} sodiq do‘st.' },
        ],
      },
      memo: { e: '🔍', d: 'Mustaqil: gul (nima?), yurmoq (nima qilmoq?), qizil (qanday?), uchinchi (nechanchi?), sen (kim?).' },
    },
  ],

  'ot5-127': [
    {
      title: 'Batafsil: tovush tushishi hodisasi',
      emoji: '🫥',
      rule: 'Ayrim so‘zlarga qo‘shimcha qo‘shilganda tovush tushadi va bu yozuvda aks etadi. Ba’zan qo‘shimchasiz ham talaffuzda tovush tushadi, lekin yozuvda saqlanadi (go‘sht, Toshkent, baland).',
      morph: {
        items: [
          { parts: [{ t: 'shah(a)r', l: 'a tushadi', c: 'blue' }, { t: 'im', l: 'egalik', c: 'amber' }], eq: 'shahrim' },
          { parts: [{ t: 'sing(i)l', l: 'i tushadi', c: 'blue' }, { t: 'ing', l: 'egalik', c: 'amber' }], eq: 'singling' },
          { parts: [{ t: 'bur(u)n', l: 'u tushadi', c: 'blue' }, { t: 'i', l: 'egalik', c: 'amber' }], eq: 'burni' },
          { parts: [{ t: 'ikk(i)', l: 'i tushadi', c: 'blue' }, { t: 'ala', l: 'jam', c: 'rose' }], eq: 'ikkala' },
          { parts: [{ t: 'me(n)', l: 'n tushadi', c: 'blue' }, { t: 'ni', l: 'kelishik', c: 'violet' }], eq: 'meni' },
          { parts: [{ t: 'pas(t)', l: 't tushadi', c: 'blue' }, { t: 'ay', l: 'fe’l yasovchi', c: 'rose' }], eq: 'pasay' },
        ],
      },
    },
  ],

  'ot5-128': [
    {
      title: 'Batafsil: ko‘chirma gapning uch tartibi',
      emoji: '❝',
      rule: 'Ko‘chirma gap o‘zgalarning aynan keltirilgan gapidir; qo‘shtirnoq ichida yoziladi. Muallif gapi oldin, keyin yoki o‘rtada kelishi mumkin — shunga qarab tinish belgilari o‘zgaradi. Dialogda qo‘shtirnoq qo‘yilmaydi, har bir gap oldidan tire qo‘yiladi.',
      table: {
        head: ['Muallif gapi', 'Namuna'],
        rows: [
          ['oldin', 'Marhabo opa: «Yaqinda kitobxonlik tanlovi o‘tkaziladi», – dedi.'],
          ['keyin', '«Yaqinda kitobxonlik tanlovi o‘tkaziladi», – dedi Marhabo opa.'],
          ['o‘rtada', '«Yaqinda, – dedi Marhabo opa, – kitobxonlik tanlovi o‘tkaziladi».'],
          ['dialog', '– Sizga qanday kitob kerak edi? / – Fantastik hikoya o‘qimoqchi edim.'],
        ],
      },
    },
  ],

  'ot5-130': [
    {
      title: 'Batafsil: tovushga va holatga taqlid',
      emoji: '🔔',
      rule: 'Atrofdagi ovoz va holatlarni o‘xshatib ifodalovchi so‘zlar taqlid so‘zlar deyiladi. Ular tovushga taqlid va holatga taqlid so‘zlarga bo‘linadi; juft holda chiziqcha bilan yoziladi.',
      compare: {
        plain: true,
        labels: ['Tovushga taqlid', 'Holatga taqlid'],
        rows: [
          { bad: 'chars-churs, taraq-turuq', good: 'yal-yal, yalt-yult' },
          { bad: 'gurs, tap, qars', good: 'yilt, milt, lip-lip' },
          { bad: 'miyov, vish, qult-qult', good: 'jimir-jimir, dir-dir' },
          { bad: 'viz-viz, g‘iyq', good: 'duv-duv, g‘ir-g‘ir' },
        ],
      },
    },
  ],

  'ot5-132': [
    {
      title: 'Batafsil: xabar matnining savollari',
      emoji: '📰',
      rule: 'Xabar matni biror voqea haqida qisqa, aniq ma’lumot beradi. Yaxshi xabar besh savolga javob beradi va eng muhim ma’lumot birinchi gapda aytiladi.',
      table: {
        head: ['Savol', 'Javob (namuna)'],
        rows: [
          ['Nima bo‘ldi?', 'Kitob bayrami o‘tkazildi'],
          ['Qachon?', '2025-yil 20-may kuni'],
          ['Qayerda?', 'maktab kutubxonasida'],
          ['Kim ishtirok etdi?', '5–7-sinf o‘quvchilari, yozuvchi mehmon'],
          ['Natija qanday?', 'eng faol kitobxonlar taqdirlandi'],
        ],
      },
    },
  ],
};
