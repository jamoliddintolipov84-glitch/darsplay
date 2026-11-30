/* 9-sinf Ona tili — IV bo‘lim «Fan va texnologiyalar» (darslik, 2025: 69–87-betlar). */

export const OT9_D4 = {
  /* ───────────── 1-dars. «Sun’iy intellekt» ───────────── */
  'ot9-24': [
    {
      title: '«Sun’iy intellekt». Ilmiy-ommabop matn',
      emoji: '🤖',
      text: 'Darslikdagi bu matnni sun’iy idrokning o‘zi yozgan! Uni o‘qib, SI nima ekanini va ilmiy-ommabop matn qanday tuzilishini o‘rganamiz.',
      rule: 'Sun’iy intellekt (SI) — kompyuter va maxsus dasturlar yordamida inson aqliga xos vazifalarni bajaruvchi texnologiya: katta ma’lumotni tahlil qilish, muloqot, masala yechish, ijod.',
      ruleLabel: 'Ta’rif',
      art: 'robot',
    },
    {
      title: 'Matn tuzilishi',
      emoji: '🧱',
      steps: [
        { e: 'I', t: 'SI nima?', d: 'Ta’rif va asosiy tushuncha.' },
        { e: 'II', t: 'Imkoniyatlari', d: 'Tahlil, tibbiyot, virtual yordamchilar, ijod va dizayn.' },
        { e: 'III', t: 'Mashhur texnologiyalar', d: 'Suhbatdosh tizimlar, rasm chizuvchi tizimlar, avtopilot.' },
        { e: 'IV', t: 'Kelajagi', d: 'Inson omilini unutmaslik kerak.' },
      ],
    },
    {
      title: 'SI sohalari — terminlar',
      emoji: '🧠',
      tree: {
        root: 'Sun’iy intellekt yo‘nalishlari',
        branches: [
          { e: '📈', t: 'Mashinali o‘rganish', d: 'Tizim ma’lumotdan o‘zi o‘rganib, natijani yaxshilaydi.', ex: ['tarjima tobora aniqlashadi', 'mos tavsiyalar'] },
          { e: '💬', t: 'Tabiiy tilni qayta ishlash', d: 'Inson tilini tushunadi va unda javob beradi.', ex: ['chatbot', 'hujjat tahlili'] },
          { e: '👁️', t: 'Kompyuterda ko‘rish', d: 'Tasvirdagi obyektlarni taniydi.', ex: ['yuzni tanish', 'haydovchisiz avtomobil'] },
        ],
      },
    },
    {
      title: 'SI yozgan matnni qanday tanish mumkin?',
      emoji: '🕵️',
      cards: [
        { e: '📐', t: 'Bir xil qolip', d: 'Har qism bir xil tuzilishda.' },
        { e: '🌫️', t: 'Umumiy jumlalar', d: 'Aniq misol va shaxsiy fikr kam.' },
        { e: '🔁', t: 'Takror iboralar', d: '«...kabi», «shular jumlasidandir» qayta-qayta.' },
        { e: '😐', t: 'His yo‘q', d: 'Muallifning o‘z tajribasi va munosabati sezilmaydi.' },
      ],
    },
    {
      title: 'Termin tanlash',
      emoji: '🏷️',
      text: 'Inglizcha AI (Artificial Intelligence) uchun o‘zbek manbalarida bir necha nom ishlatilmoqda:',
      morph: {
        items: [
          { parts: [{ t: 'sun’iy intellekt', c: 'blue' }, { t: 'sun’iy idrok', c: 'firuza' }, { t: 'sun’iy ong', c: 'amber' }, { t: 'sun’iy aql', c: 'rose' }] },
        ],
      },
      memo: { d: 'Ilmiy matnda bitta terminni tanlab, oxirigacha shuni ishlating. Bir matnda to‘rt xil nom o‘quvchini chalg‘itadi.' },
    },
  ],

  /* ───────────── 2-dars. G‘aliz jumlalar ───────────── */
  'ot9-25': [
    {
      title: 'G‘aliz jumlalar',
      emoji: '🧩',
      rule: 'G‘alizlik jumla tuzishda til birliklari (qo‘shimcha, so‘z, ibora, so‘z birikmasi)ni xato qo‘llashdan kelib chiqadi. Shuningdek, so‘zlarni xato tartiblash, noo‘rin takror, og‘zaki nutqda urg‘uni noto‘g‘ri qo‘yish ham g‘alizlikka sabab bo‘ladi.',
      tree: {
        root: 'G‘alizlik sabablari',
        branches: [
          { e: '🧷', t: 'Qo‘shimcha xatosi', ex: ['ishlatilinadi', 'bejizga'] },
          { e: '🔀', t: 'So‘z tartibi', ex: ['eski barcha kiyimlar'] },
          { e: '🎯', t: 'So‘zni noto‘g‘ri tanlash', ex: ['toshga qoqilib quladi'] },
          { e: '🔁', t: 'Noo‘rin takror', ex: ['tavtologiya'] },
        ],
      },
    },
    {
      title: 'Misollar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'Shevamizda bu so‘z faol ishlatilinadi.', good: 'Shevamizda bu so‘z faol ishlatiladi.', why: 'Bir so‘zda majhul nisbatning ikki qo‘shimchasi kelmaydi.' },
          { bad: 'qo‘llaniladi', good: 'qo‘llanadi', why: 'Ortiqcha -il-.' },
          { bad: 'Eski barcha kiyimlarimni berib yubordim.', good: 'Barcha eski kiyimlarimni berib yubordim.', why: 'So‘z tartibi.' },
          { bad: 'Sobir toshga qoqilib quladi.', good: 'Sobir toshga qoqilib yiqildi.', why: 'Qulash — devor, daraxt, binoga nisbatan.' },
          { bad: 'Men ilova orqali ovqat buyurtmasini tashkil qildim.', good: 'Men ilova orqali taomga buyurtma berdim.', why: 'Ortiqcha murakkab birikma.' },
        ],
      },
    },
    {
      title: 'Sinonimlarning nozik farqi',
      emoji: '🎚️',
      rule: 'Sinonimlar umumiy ma’no atrofida birlashadi, lekin nozik ma’no qirralari va qo‘llanish o‘rni bilan farq qiladi. Sinonimni xato qo‘llash g‘alizlikka olib keladi.',
      morph: {
        items: [
          { parts: [{ t: 'katta', c: 'blue' }, { t: 'yirik', c: 'blue' }, { t: 'ulkan', c: 'firuza' }, { t: 'bahaybat', l: 'juda ham katta', c: 'rose' }, { t: 'gigant', c: 'rose' }] },
        ],
      },
      memo: { e: '⚠️', d: '«Gapni katta gapirma» — bu yerda «katta» o‘rniga hech bir sinonimni qo‘yib bo‘lmaydi: «ulkan gapirma» deyilmaydi.' },
    },
    {
      title: 'Noto‘g‘ri tanlangan sinonim',
      emoji: '🔍',
      compare: {
        rows: [
          { bad: 'O‘rtoqlarim uyimizga tashrif buyurishar ekan.', good: 'O‘rtoqlarim uyimizga kelishar ekan.', why: '«Tashrif buyurmoq» — rasmiy uslub.' },
          { bad: 'Majlisda sohibjamol gaplar aytildi.', good: 'Majlisda chiroyli gaplar aytildi.', why: '«Sohibjamol» — faqat inson haqida.' },
          { bad: 'Elbek gunohsiz deb topildi.', good: 'Elbek aybsiz deb topildi.', why: 'Sud tilida «aybsiz».' },
          { bad: 'Qo‘ylarning taomiga vosita qo‘shishyapti.', good: 'Qo‘ylarning yemiga dori qo‘shishyapti.', why: '«Taom» — inson uchun.' },
          { bad: 'Uzr etishingizni so‘rayman.', good: 'Kechirishingizni so‘rayman.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Munozara qoidalari. Undalma ───────────── */
  'ot9-26': [
    {
      title: 'Munozara qoidalari',
      emoji: '🎙️',
      steps: [
        { e: '🤝', t: 'O‘zaro hurmat', d: 'Boshqalar fikrini kamsitish, kulish, so‘zini bo‘lish taqiqlanadi. Murojaatda ham madaniyatdan chekinmaslik kerak.' },
        { e: '⏱️', t: 'Vaqtga rioya', d: 'Har kim ajratilgan vaqtga qat’iy amal qiladi.' },
        { e: '📊', t: 'Dalil bilan', d: 'Shunchaki fikr emas — misol, raqam, real voqea.' },
        { e: '❓', t: 'Savol-javob madaniyati', d: 'Savol aniq, qisqa va mavzu doirasida.' },
      ],
      memo: { d: '«Murojaatda madaniyatdan chekinmaslik» — suhbatdoshga to‘g‘ri undalma tanlash demakdir: «Hurmatli raqiblarimiz», «Aziz do‘stim».' },
    },
    {
      title: 'Undalma',
      emoji: '📣',
      rule: 'Undalma — murojaat uchun qo‘llangan so‘z yoki birikma. So‘zlovchi o‘zga kishilarga, jonli va jonsiz narsalarga, hatto o‘ziga ham murojaat qilishi mumkin.',
      sents: {
        items: [
          { s: '{Do‘ppili yigit|kishiga}, bir daqiqaga qarab yubora olasizmi?' },
          { s: 'Iltimos, {og‘riq o‘lgur|jonsiz narsaga}, bugun bezovta qilmay tur.' },
          { s: '«Ana endi tamomsan, {Abduroziq|o‘ziga}», — dedim o‘zimga o‘zim.' },
        ],
      },
      memo: { e: '✒️', d: 'Undalma gap bo‘lagi bo‘lmaydi va vergul bilan ajratiladi. Gap boshida his bilan aytilsa — undov belgisi: Hurmatli Jo‘ra Odilovich!' },
    },
    {
      title: 'Undalmaning vazifasi',
      emoji: '🎯',
      sents: {
        items: [
          { s: '{Ustoz|diqqatni tortish}, bir savol bersam maylimi?' },
          { s: 'Kel, {qizim|iliqlik}, ko‘rpachaga o‘tir.' },
          { s: 'Odam ham shunaqa bo‘ladimi, {Sobir|salbiy munosabat}!' },
        ],
      },
    },
    {
      title: 'Undalma va uslub',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['Uslub', 'Misol'],
        rows: [
          { bad: 'So‘zlashuv', good: 'Qayerda yuribsan, yer yutkur?!' },
          { bad: 'Badiiy', good: 'She’rim, yana o‘zing yaxshisan.' },
          { bad: 'Rasmiy', good: 'Hurmatli Jo‘ra Odilovich! Noqulaylik uchun uzr so‘raymiz.' },
          { bad: 'Publitsistik', good: 'Hurmatli teletomoshabinlar, dasturimiz davom etadi.' },
        ],
      },
    },
    {
      title: 'Munozara: «SI — taraqqiyotmi yoki xavf?»',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['A guruh: foydalari', 'B guruh: xavflari'],
        rows: [
          { bad: 'Tibbiyotda kasallikni erta aniqlaydi.', good: 'Ba’zi kasblarni siqib chiqarishi mumkin.' },
          { bad: 'Og‘ir va xavfli ishni bajaradi.', good: 'Soxta ma’lumot tarqatish oson bo‘ladi.' },
          { bad: 'Ta’limni har kimga moslashtiradi.', good: 'Odam o‘zi fikrlashga erinchoq bo‘lib qoladi.' },
        ],
      },
      memo: { d: 'Tartib: har guruhdan 3 vakil → avval A, keyin B chiqish qiladi → savol-javob → o‘qituvchi xulosasi.' },
    },
  ],

  /* ───────────── 4-dars. Prompt ───────────── */
  'ot9-27': [
    {
      title: 'Prompt nima?',
      emoji: '⌨️',
      rule: 'Sun’iy idrokka yo‘llangan savol yoki ko‘rsatma «prompt» (topshiriq) deyiladi. U natijani qanday olishimizni belgilaydi: topshiriq chalkash bo‘lsa, javob ham tushunarsiz chiqadi.',
      ruleLabel: 'Ta’rif',
      memo: { d: 'Topshiriq yozish ham til madaniyati, ham fikrni to‘g‘ri ifodalash san’ati.' },
    },
    {
      title: 'Umumiydan aniqqa',
      emoji: '🎯',
      steps: [
        { e: '😕', t: 'Umumiy', d: '«Kitob tavsiya qil.» — janr ham, kim uchunligi ham noma’lum.' },
        { e: '🙂', t: 'Aniq', d: '«9-sinf o‘quvchisi uchun 8 ta badiiy kitob tavsiya qil.»' },
        { e: '🤩', t: 'Rol berilgan', d: '«Tasavvur qil: sen adabiyotshunossan. 9-sinf uchun 3 ta badiiy kitob tavsiya qil.»' },
      ],
    },
    {
      title: 'Yaxshi topshiriq formulasi',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'Rol', l: 'sen kimsan?', c: 'violet' }, { t: 'Vazifa', l: 'nima qilish kerak?', c: 'blue' }, { t: 'Kim uchun', l: 'auditoriya', c: 'firuza' }, { t: 'Shakl', l: 'nechta, qanday hajmda', c: 'amber' }], eq: 'Aniq javob' },
        ],
      },
      sents: {
        title: 'Namuna',
        items: [
          { s: '{Sen tajribali o‘qituvchisan.|rol} {Ko‘chirma gap mavzusini tushuntir|vazifa} {9-sinf o‘quvchisiga|kim uchun}, {5 ta misol bilan, 100 so‘zda.|shakl}' },
        ],
      },
    },
    {
      title: 'Bitta so‘z javobni o‘zgartiradi',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Natija'],
        rows: [
          { bad: 'Oyga sayohat haqida 2–3 gapli ma’lumot ber.', good: 'Umumiy ma’lumot: o‘tmish va kelajak rejalari.' },
          { bad: 'Oyga birinchi sayohat haqida...', good: 'Aniq sana: 1969-yil 20-iyul, «Apollon-11».' },
          { bad: 'Oyga sayohat haqida qiziqarli ma’lumot ber.', good: 'Qiziq faktlar: masofa, qo‘nish moduli.' },
        ],
      },
    },
    {
      title: 'Iborani so‘zma-so‘z tushunish xavfi',
      emoji: '⚠️',
      text: 'Rasm chizuvchi SI iborani so‘zma-so‘z tushunadi. Shuning uchun topshiriqda iborani emas, ma’nosini yozing:',
      compare: {
        labels: ['SI noto‘g‘ri tushunadi', 'Ma’nosini yozing'],
        rows: [
          { bad: 'Sochi supurgi, qo‘li kosov odamni chiz.', good: 'Sochlari tartibsiz, juda ozg‘in odamni chiz.' },
          { bad: 'Tarvuzi qo‘ltig‘idan tushgan bolani chiz.', good: 'Hafsalasi pir bo‘lgan, xafa bolani chiz.' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. «NazarX» ───────────── */
  'ot9-28': [
    {
      title: '«NazarX»: kosmosga mitti yo‘ldosh uchirgan yigit',
      emoji: '🚀',
      text: 'Kun.uz muxbiri yosh ixtirochi Ziyodulla Bo‘taxonov bilan suhbatlashgan. U O‘zbekistonda ilk marta stratosferaga mitti sun’iy yo‘ldosh — stratostat uchirgan.',
      art: 'kosmos',
      facts: [
        { n: '6', l: 'marta uchirgan' },
        { n: '42 671 m', l: 'balandlikdan Yerni suratga olgan' },
        { n: '30 mln+', l: 'so‘m umumiy xarajat' },
      ],
    },
    {
      title: 'Orzudan natijagacha',
      emoji: '🪜',
      steps: [
        { e: '😏', t: 'Ishonchsizlik', d: 'Ko‘pchilik kulib, «noreal» deydi. U loyihani o‘zi boshlab, «NazarX» deb nomlaydi.' },
        { e: '📚', t: 'O‘qish', d: 'Matematika, geometriya, kimyo, fizikadan qo‘shimcha o‘qiydi.' },
        { e: '💸', t: 'Qiyinchilik', d: 'Geliy kutilganidan ancha qimmat chiqadi.' },
        { e: '🥶', t: 'Xatolar', d: 'Har muvaffaqiyatsiz parvoz bir xatoni ko‘rsatadi: masalan, kamera muzlab qoladi.' },
        { e: '🏆', t: 'Natija', d: 'Oltinchi parvozda maqsadga erishadi; Turin politexnika universitetiga grant asosida qabul qilinadi.' },
      ],
      memo: { e: '⭐', t: 'G‘oya', d: 'Muvaffaqiyat birinchi urinishda kelmaydi: har xato keyingi qadam uchun saboq. Odamlarning ishonchsizligi ham kuch berishi mumkin.' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['robototexnika', 'robotlar yaratish va boshqarish sohasi'],
          ['noreal', 'amalga oshmaydigan, xayoliy'],
          ['apparat, moslama', 'texnik qurilma'],
          ['signal', 'masofadan keladigan belgi, xabar'],
          ['ta’na', 'kamsitib aytilgan gap, malomat'],
          ['grant', 'o‘qish yoki tadqiqot uchun beriladigan mablag‘'],
        ],
      },
    },
    {
      title: 'Iboralar',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Avvaliga {chuchvarani xom sanagan|oson deb o‘ylab adashgan} ekanman.' },
          { s: 'Ta’nalardan keyin {qo‘lim ishga bormay qoldi|ishlashga ko‘nglim bo‘lmadi}.' },
          { s: 'Ustozimga loyiham haqida {gap ochdim|so‘z boshladim}.' },
          { s: 'Qurilma yo‘qolganda meni {qo‘rquv bosdi|qo‘rqib ketdim}.' },
        ],
      },
    },
    {
      title: 'Hukmlarni tekshiramiz',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Birinchi parvozga 30 million so‘mlik geliy sarflandi.', good: 'Geliyga 20 mln; umumiy xarajat 30 mln dan ortiq.' },
          { bad: 'Ziyodulla natijasini juda ulkan deb biladi.', good: 'Ulkan emas, lekin katta yutuq deydi.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri: ixtirochi ilk maqsadiga oltinchi parvozda erishdi. Orzusi — xususiy kosmos agentligi ochish.' },
    },
  ],

  /* ───────────── 6-dars. Fe’lning vazifa shakllari ───────────── */
  'ot9-29': [
    {
      title: 'Fe’lning vazifa shakllari',
      emoji: '🎭',
      rule: 'Fe’lning vazifa shakllari — sof fe’l, harakat nomi, sifatdosh va ravishdosh. Bu shakllarning hammasi harakat yoki holatni, nisbatni bildira olsa-da, zamon, shaxs-son va mayl faqat sof fe’lga xos. Sof fe’l odatda gap oxirida keladi.',
      tree: {
        root: 'Fe’l «niqob» kiyadi',
        branches: [
          { e: '🎬', t: 'Sof fe’l', d: 'Nima qildi? Kesim bo‘ladi.', ex: ['uchirdi', 'gap ochdim'] },
          { e: '📦', t: 'Harakat nomi', d: 'Nima? — otga o‘xshaydi.', ex: ['aytish', 'o‘qimoq'] },
          { e: '🏷️', t: 'Sifatdosh', d: 'Qanday? qaysi? — sifatga o‘xshaydi.', ex: ['kuylayotgan', 'qaytmas'] },
          { e: '🏃', t: 'Ravishdosh', d: 'Qachon? qay holatda? — ravishga o‘xshaydi.', ex: ['borib', 'yugurgancha'] },
        ],
      },
    },
    {
      title: 'Bitta fe’l — to‘rt shakl',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'o‘qi', l: 'asos' }, { t: 'di', l: 'sof fe’l', c: 'blue' }], eq: 'Aziza kitobni o‘qidi.' },
          { parts: [{ t: 'o‘qi', l: 'asos' }, { t: 'sh', l: 'harakat nomi', c: 'firuza' }], eq: 'O‘qish — eng yaxshi odat.' },
          { parts: [{ t: 'o‘qi', l: 'asos' }, { t: 'gan', l: 'sifatdosh', c: 'amber' }], eq: 'O‘qigan kitobim qiziq edi.' },
          { parts: [{ t: 'o‘qi', l: 'asos' }, { t: 'b', l: 'ravishdosh', c: 'rose' }], eq: 'Kitobni o‘qib, xulosa yozdim.' },
        ],
      },
    },
    {
      title: 'Harakat nomi va sifatdosh',
      emoji: '📦',
      rule: 'Harakat nomi — otning so‘rog‘iga (nima?) javob bo‘la oladigan, otga xos ko‘plik, egalik, kelishik qo‘shimchalarini qabul qila oladigan fe’l: aytishga, aytmog‘i, aytmasligi. Sifatdosh — sifatning so‘rog‘iga (qanday, qaysi?) javob bo‘la oladigan, shaxs, narsa va joyning belgisini bildiradigan fe’l.',
      sents: {
        items: [
          { s: 'U gap {boshlashga|harakat nomi: nimaga?} qiynaldi.' },
          { s: 'Uning {aytmasligi|harakat nomi: nimasi?} bizni xafa qildi.' },
          { s: '{Chanqagan|sifatdosh: qanday?} ot buloqqa yugurdi.' },
          { s: '{Kuylayotgan|sifatdosh} ayol, {gapiradigan|sifatdosh} to‘ti, {qaytmas|sifatdosh} bola.' },
        ],
      },
    },
    {
      title: 'Ravishdosh',
      emoji: '🏃',
      rule: 'Ravishdosh — ravishning ma’nosi va so‘roqlariga ega fe’l. U harakatning holatini, paytini, sababini va maqsadini bildiradi. U fe’lga -(i)b, -a/-y, -gancha, -gach, -guncha, -gani qo‘shimchalarini qo‘shish orqali yasaladi.',
      sents: {
        items: [
          { s: 'Uyga {borib|payt: qachon?} dars qildim.' },
          { s: 'Bola {yugurgancha|holat: qay holatda?} kirib keldi.' },
          { s: 'Kitob {o‘qigani|maqsad: nima maqsadda?} kutubxonaga bordi.' },
          { s: 'Javob {kelavermagach|sabab: nega?} o‘zi qo‘ng‘iroq qildi.' },
          { s: 'Loyihani {yaratguncha|payt: qachongacha?} ko‘p mehnat qildi.' },
        ],
      },
    },
    {
      title: 'Adashtirmang!',
      emoji: '⚠️',
      compare: {
        plain: true,
        labels: ['Harakat nomi (-ish)', 'Birgalik nisbati + sof fe’l (-ish)'],
        rows: [
          { bad: 'Hammani aytishni so‘radi. (nimani?)', good: 'Ular qo‘shiq aytishdi. (nima qilishdi?)' },
          { bad: 'Yozish oson emas.', good: 'Ular xat yozishdi.' },
        ],
      },
      memo: { e: '🧩', t: 'Mantiqiy savol', d: 'Avtomobil o‘ngga burilganda qaysi g‘ildirak aylanmaydi? (Zaxira g‘ildirak.)' },
    },
  ],

  /* ───────────── 7-dars. «Dronlar davri». Terminlar va paronimlar ───────────── */
  'ot9-30': [
    {
      title: '«Dronlar davri»',
      emoji: '🛸',
      text: 'Saidmurod Rahimov (O‘zA) maqolasida uchuvchisiz uchar qurilma — dronlarning turli sohalarda qo‘llanishi haqida yozadi.',
      art: 'dron',
      cards: [
        { e: '🔍', t: 'Fuqarolik', d: 'Hududni kuzatish, yo‘qolganlarni izlash, havodan suratga olish, yuk yetkazish.' },
        { e: '🌾', t: 'Qishloq xo‘jaligi', d: 'Agrodronlar: dala kuzatuvi, o‘g‘itlash, dori purkash.' },
        { e: '🏗️', t: 'Sanoat', d: 'Qurilish maydoni, elektr stansiyasi, kon qidirish.' },
        { e: '🏥', t: 'Tibbiyot', d: 'Ofat hududiga dori, transplantatsiya uchun a’zo tashish.' },
        { e: '🔬', t: 'Ilm-fan', d: 'Geologiya, ekologiya, meteorologiya ma’lumotlari.' },
      ],
    },
    {
      title: 'Muallif pozitsiyasi',
      emoji: '🕊️',
      rule: 'Muallif dronlardan asosan harbiy maqsadda foydalanilayotganini afsus bilan qayd etadi va bunday texnika insoniyatning tinch, yaratuvchanlik maqsadiga xizmat qilishiga umid bildiradi.',
      ruleLabel: 'Asosiy fikr',
      compare: {
        plain: true,
        labels: ['Qulaylik', 'Kamchilik'],
        rows: [
          { bad: 'Xavfli hududda odam o‘rniga ishlaydi', good: 'Shaxsiy hududni tasvirga olib, daxlsizlikni buzadi' },
          { bad: 'Yetkazish vaqti va xarajati kamayadi', good: 'Urushda zarba quroli sifatida ishlatiladi' },
        ],
      },
    },
    {
      title: 'Terminlar',
      emoji: '🔤',
      table: {
        head: ['Termin', 'Izohi'],
        rows: [
          ['meteorologiya', 'atmosfera va undagi jarayonlarni o‘rganadigan fan'],
          ['transplantatsiya', 'shikastlangan a’zo o‘rniga sog‘lomini ko‘chirib o‘tkazish'],
          ['monitoring', 'jarayonni kuzatish va baholash'],
          ['logistika', 'yuk tashish va yetkazishni tashkil etish'],
          ['agrodron', 'qishloq xo‘jaligida ishlatiladigan dron'],
          ['razvedka', 'joy va vaziyat haqida ma’lumot to‘plash'],
        ],
      },
      memo: { d: 'Termin — bitta sohada aniq bir ma’noda ishlatiladigan so‘z. Ilmiy-ommabop matnda terminlar izohlanadi.' },
    },
    {
      title: 'Paronimlar',
      emoji: '👂',
      rule: 'Paronimlar — talaffuzi va yozilishi o‘xshash, lekin ma’nosi har xil so‘zlar. Ularni adashtirish nutqiy xatoga olib keladi.',
      sents: {
        items: [
          { s: '{So‘nggi|oxirgi} yillarda dronlar ko‘paydi. Filmning {so‘ngi|yakuni} kutilmagan bo‘ldi.' },
          { s: 'XXI {asr|yuz yil} — texnologiyalar davri. Jangda {asir|tutqun} olindi.' },
          { s: 'Ota {amri|buyrug‘i} — farzand uchun qonun. Uzoq {umr|hayot} ko‘ring.' },
          { s: 'Daraxtning {shoxi|novdasi} sindi. Qadimda {shoh|podshoh} hukmron edi.' },
          { s: 'Kasalning {holi|ahvoli} yaxshilandi. Yuzida kichkina {xol|dog‘} bor.' },
        ],
      },
    },
  ],

  /* ───────────── 8-dars. Gap bo‘laklari ───────────── */
  'ot9-31': [
    {
      title: 'Bosh va ikkinchi darajali bo‘laklar',
      emoji: '🏗️',
      rule: 'Bosh bo‘laklar gapdagi asosiy ma’lumotni tashiydi. Ahamiyati jihatidan quyi darajadagi ma’lumotlar esa ikkinchi darajali bo‘laklar vositasida beriladi.',
      sents: {
        items: [
          { s: '{Aziza|ega} {dronlar haqidagi|aniqlovchi} {matnni|to‘ldiruvchi} {ikki bor|hol} {o‘qib chiqdi|kesim}.' },
        ],
      },
      memo: { e: '🔑', d: 'Asosiy fikr: «Aziza o‘qib chiqdi» — ega va kesim. Nimani, qanday matnni, necha marta — ikkinchi darajali ma’lumot.' },
    },
    {
      title: 'Gap bo‘laklari jadvali',
      emoji: '📋',
      table: {
        head: ['Bo‘lak', 'So‘rog‘i', 'Chizilishi'],
        rows: [
          ['Ega', 'kim? nima?', 'bir to‘g‘ri chiziq'],
          ['Kesim', 'nima qildi? qanday?', 'ikki to‘g‘ri chiziq'],
          ['To‘ldiruvchi', 'kimni? nimani? kimga? nimadan?', 'uzuq chiziq'],
          ['Aniqlovchi', 'qanday? qaysi? kimning?', 'to‘lqinli chiziq'],
          ['Hol', 'qachon? qayerda? qanday? necha marta?', 'nuqta-tire'],
        ],
      },
    },
    {
      title: 'Kim kimga tobe?',
      emoji: '🧲',
      tree: {
        root: 'Kesim — hech kimga tobe emas',
        branches: [
          { e: '👤', t: 'Ega', d: 'Faqat kesimga tobe. Kesim u bilan shaxs-sonda moslashadi.', ex: ['Men shu yerdaman.', 'Sen ham kelasanmi?'] },
          { e: '🎯', t: 'To‘ldiruvchi va hol', d: 'Faqat kesimga tobe.', ex: ['matnni o‘qidi', 'ikki bor o‘qidi'] },
          { e: '🏷️', t: 'Aniqlovchi va miqdor-daraja holi', d: 'Boshqa bo‘laklarga ham tobe bo‘la oladi.', ex: ['nihoyatda odil hukmdor'] },
        ],
      },
    },
    {
      title: 'Murakkab bo‘lak',
      emoji: '🧩',
      text: 'Agar ega yoki to‘ldiruvchi kesimdan boshqa so‘zga bog‘lansa, u o‘z hokimi bilan bitta murakkab bo‘lak hosil qiladi:',
      sents: {
        items: [
          { s: '{Menga yordam bergan|murakkab aniqlovchi} kishi {sen ta’riflagan|murakkab aniqlovchi} sotuvchiga juda o‘xshar ekan.' },
        ],
      },
      memo: { d: 'Bu gapdagi «menga» to‘ldiruvchi emas, «sen» ega emas — ular murakkab aniqlovchilar ichida qolib ketgan.' },
    },
    {
      title: 'Bevosita va bilvosita bog‘lanish',
      emoji: '🔗',
      rule: 'Gap bo‘laklari (undalma, kirishlar va kiritma gapdan tashqari) kesimga bevosita (to‘g‘ridan to‘g‘ri) yoki bilvosita (kesimdan boshqa bo‘lakka tobelangan holda) bog‘lanadi.',
      sents: {
        items: [
          { s: '{Biror|bilvosita} {kishi|bevosita} {bu|bilvosita} {savolning|bilvosita} {javobini|bevosita} {biladimi|kesim}?' },
        ],
      },
      memo: { d: 'Bevosita: kishi biladimi, javobini biladimi. Bilvosita: biror → kishi, savolning → javobini, bu → savolning.' },
    },
  ],

  /* ───────────── 9-dars. Diagramma asosida matn ───────────── */
  'ot9-32': [
    {
      title: 'Diagramma asosida matn',
      emoji: '📊',
      rule: 'Diagramma — sonli ma’lumotni ustun, chiziq yoki doira ko‘rinishida tasvirlovchi chizma. Uni o‘qishda sarlavha, o‘qlardagi birliklar (foiz, °C) va shartli belgilarga qarash kerak.',
      ruleLabel: 'Ta’rif',
      tree: {
        root: 'Diagramma turlari',
        branches: [
          { e: '📊', t: 'Ustunli', d: 'Miqdorlarni taqqoslash.', ex: ['dron sohalari'] },
          { e: '📈', t: 'Chiziqli', d: 'Vaqt bo‘yicha o‘zgarish.', ex: ['oylik harorat'] },
          { e: '🥧', t: 'Doiraviy', d: 'Butunning qismlari, foiz.', ex: ['ulushlar'] },
        ],
      },
    },
    {
      title: 'Dronlardan foydalanish sohalari',
      emoji: '🛸',
      facts: [
        { n: '48%', l: 'harbiy soha' },
        { n: '30%', l: 'qishloq xo‘jaligi' },
        { n: '<22%', l: 'media, yetkazish, transport' },
      ],
      sents: {
        items: [
          { s: 'Bu borada {harbiy|soha} sanoat 48 foiz bilan {peshqadamlik qilyapti|yetakchi}.' },
          { s: 'Keyingi o‘rinni 30 foiz bilan {qishloq xo‘jaligi|soha} egallagan.' },
        ],
      },
    },
    {
      title: 'Toshkentda yillik harorat',
      emoji: '🌡️',
      text: 'Chiziqli diagrammada uch chiziq bor: maksimal, o‘rtacha va minimal harorat, oylar bo‘yicha.',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Toshkentda eng sovuq oy — yanvar.', good: '✅ To‘g‘ri' },
          { bad: 'Harorat jihatidan martga eng o‘xshash oy — noyabr.', good: '✅ To‘g‘ri' },
          { bad: 'Diagramma 2024-yil ma’lumotlari asosida tuzilgan.', good: '❔ Berilmagan' },
        ],
      },
      memo: { e: '⚠️', d: '«Berilmagan» — diagrammada bu haqda ma’lumot yo‘q. Uni «noto‘g‘ri» bilan adashtirmang.' },
    },
    {
      title: 'Diagramma matnining so‘zlari',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Harbiy soha {peshqadam|yetakchi o‘rin}, media sohasi esa {ortda qolmoqda|past o‘rin}.' },
          { s: 'Martdan boshlab harorat tez {ko‘tarila boshlaydi|o‘sish}.' },
          { s: 'Kuzda harorat asta-sekin {pasayadi|kamayish}.' },
          { s: 'Qishloq xo‘jaligi umumiy ulushning 30 {foizini tashkil etadi|ulush}.' },
          { s: 'Iyul va avgust ko‘rsatkichlari {deyarli bir xil|tenglik}.' },
        ],
      },
    },
    {
      title: 'Diagramma bo‘yicha matn rejasi',
      emoji: '📝',
      steps: [
        { e: '1', t: 'Nima haqida?', d: 'Diagramma qaysi ma’lumotni ko‘rsatadi.' },
        { e: '2', t: 'Eng katta va eng kichik', d: 'Peshqadam va eng past ko‘rsatkich.' },
        { e: '3', t: 'Taqqoslash', d: 'Qaysilari yaqin, qaysilari keskin farq qiladi.' },
        { e: '4', t: 'Xulosa', d: 'Bundan nima degan fikr chiqadi?' },
      ],
    },
  ],
};
