/* 9-sinf Ona tili — II bo‘lim «Qadriyatlar» (darslik, 2025: 30–45-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D2 = {
  /* ───────────── 1-dars. «Hashar» hikoyasi ───────────── */
  'ot9-9': [
    {
      title: '«Hashar» hikoyasi. Milliy qadriyatlar',
      emoji: '🤝',
      text: 'Avtobusda yoshlar kattalarga joy beradi — bu bizning qadriyat. Nasiba Abdullayevaning «Hashar» hikoyasida qishloq hayotidagi ana shunday qadriyatlar ko‘rinadi.',
      rule: 'Qadriyat — jamiyatda hamma amal qiladigan, avloddan avlodga o‘tib kelayotgan qadrli odat va tushunchalar: hashar, mehmondo‘stlik, kattalarga hurmat, qo‘shnichilik.',
      ruleLabel: 'Tushuncha',
      art: 'hashar',
    },
    {
      title: 'Hikoya voqealari',
      emoji: '📖',
      steps: [
        { e: '📣', t: 'Yodgor jarchi', d: 'To‘y, hashar, yo‘qolgan mol — hammasini eshak ustida qishloq bo‘ylab e’lon qiladi; cho‘ntagi bolalar uchun turshak, mayizga to‘la.' },
        { e: '🐎', t: 'Yo‘qolgan ot', d: 'Fayzi chopag‘onning uloqchi oti yo‘qoladi. Yodgor tomog‘i og‘rib tursa ham ikki kun qidiradi.' },
        { e: '🤲', t: 'Halollik', d: 'Qorabo‘yinlik tojik yigit: «Ot o‘zi biznikiga kelibdi, egasi olib ketsin».' },
        { e: '🐑', t: 'Va’daga vafo', d: 'Fayzi va’da qilgan qo‘zini keltiradi; undan endi o‘nta qo‘y bo‘lgan.' },
        { e: '🌳', t: 'Hashar', d: 'Hovuz tozalanadi, nihol ekiladi. Yodgor chol yiqilgan tutga qarab, hayot ham birpaslik hashardek ekanini o‘ylaydi.' },
      ],
    },
    {
      title: 'Qahramonlar',
      emoji: '👥',
      cards: [
        { e: '📣', t: 'Yodgor jarchi', d: 'Ixcham, chaqqon, mehribon; birovning dardiga befarq emas.' },
        { e: '🧓', t: 'Boboqul oqsoqol', d: 'Hazilkash, ishbilarmon, tashkilotchi.' },
        { e: '🧑', t: 'Tojik yigit', d: 'Novcha, qorachadan kelgan, halol.' },
        { e: '👦', t: 'Kenja', d: 'Bobo-momosi qo‘lida o‘sgan nevara.' },
      ],
    },
    {
      title: 'Hikoyadagi qadriyatlar',
      emoji: '💎',
      tree: {
        root: 'Hikoyadagi qadriyatlar',
        branches: [
          { e: '🤝', t: 'Hashar', d: 'El bilan birga savob ish.' },
          { e: '🤲', t: 'Halollik', d: 'Topilgan otni egasiga qaytarish.' },
          { e: '🐑', t: 'Va’daga vafo', d: 'Fayzining qo‘zini keltirishi.' },
          { e: '🍬', t: 'Bolalarga mehr', d: 'Kattalarning shirinlik ulashishi.' },
          { e: '🌱', t: 'Urf-odat', d: 'Ko‘klamda sumalak, turmush o‘rtog‘ini farzand ismi bilan chaqirish.' },
        ],
      },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Yodgor {jarchi|xabar e’lon qiluvchi} qishloqni aylanib chiqdi.' },
          { s: 'Fayzi {chopag‘on|chavandoz}ning {uloqchi oti|ko‘pkari oti} yo‘qoldi.' },
          { s: 'Xushxabar keltirganga {suyunchi|sovg‘a} berildi.' },
          { s: 'Oqsoqol bilan cholning {jo‘ra|tengdosh o‘rtoq} bo‘lganiga ellik yil.' },
          { s: 'Chol otning qayerdaligini {tusmolladi|taxmin qildi}.' },
        ],
      },
    },
    {
      title: '«Hayot — birpaslik hashar»',
      emoji: '🌳',
      quote: { text: 'Hayot ham bir hashar ekan: odamlar yig‘iladi, ish qiladi va tarqaladi.', by: 'Hikoya g‘oyasidan (bayon)' },
      memo: { e: '💡', t: 'G‘oya', d: 'Yodgor otni yo‘qotishni «nomus masalasi» deb bildi. Yaxshilik, halollik va hamjihatlik — qishloqni bir oilaga aylantiradigan qadriyatlar.' },
    },
  ],

  /* ───────────── 2-dars. So‘zlashuv va adabiy shakl ───────────── */
  'ot9-10': [
    {
      title: 'So‘zlashuv shakli va adabiy shakl',
      emoji: '🗣️',
      rule: 'Badiiy matnda qahramon nutqini jonli ko‘rsatish uchun so‘zlashuv shakllari ishlatiladi. Rasmiy va ilmiy matnda, insho va bayonda esa adabiy shakl qo‘llanadi.',
      compare: {
        plain: true,
        labels: ['So‘zlashuv shakli', 'Adabiy shakl'],
        rows: [
          { bad: 'ulim', good: 'o‘g‘lim' },
          { bad: 'bo‘ma', good: 'bo‘lma' },
          { bad: 'kepti', good: 'kelibdi' },
          { bad: 'opchiq', good: 'olib chiq' },
          { bad: 'qarayin', good: 'qaray' },
          { bad: 'ketmon-petmon', good: 'ketmon va boshqa asboblar' },
        ],
      },
      memo: { e: '⚠️', d: 'O‘zingiz insho yoki bayon yozganda so‘zlashuv shakllaridan foydalanmang — ular faqat qahramon nutqida o‘rinli.' },
    },
    {
      title: 'Muallif nega so‘zlashuv shaklini ishlatgan?',
      emoji: '🎭',
      cards: [
        { e: '👤', t: 'Jonli qahramon', d: 'Qahramon hayotiy, «tirik» ko‘rinadi.' },
        { e: '🏡', t: 'Qishloq muhiti', d: 'Sheva ohangi joy va davrni his qildiradi.' },
        { e: '🤗', t: 'Samimiylik', d: 'Qahramonlar orasidagi yaqinlik seziladi.' },
        { e: '📣', t: 'Xalqona ohang', d: '«Ko‘rgan bormi, hooo!» — jarchining e’loni.' },
      ],
    },
    {
      title: 'Imlo',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'maraka', good: 'ma’raka' },
          { bad: 'oqsaqol', good: 'oqsoqol' },
          { bad: 'suyinchi', good: 'suyunchi' },
          { bad: 'kiyov', good: 'kuyov' },
          { bad: 'tanxo', good: 'tanho' },
        ],
      },
    },
    {
      title: 'Sinonimlar ma’no nozikligi bilan farqlanadi',
      emoji: '🎚️',
      rule: 'Sinonimlar umumiy ma’nosi bilan bir xil bo‘lsa ham, ma’no nozikligi, kuchi va uslubi bilan farqlanadi. To‘g‘ri sinonimni tanlash nutqni aniq va boy qiladi.',
      morph: {
        title: 'Aldash darajalari',
        items: [
          { parts: [{ t: 'aldamoq', l: 'odatiy aldov', c: 'blue' }, { t: 'laqillatmoq', l: 'soddani aldash', c: 'amber' }, { t: 'avramoq', l: 'ustalik bilan chuv tushirish', c: 'rose' }] },
        ],
      },
      sents: {
        items: [
          { s: 'Bola onasini {aldadi|odatiy}.' },
          { s: 'Ayyor tulki qishloq xo‘rozini {laqillatdi|soddani}.' },
          { s: 'Firibgar ishonuvchan odamni shirin so‘z bilan {avradi|ustomonlik}.' },
        ],
      },
    },
    {
      title: 'Hikoyadan sinonimlar',
      emoji: '👯',
      morph: {
        items: [
          { parts: [{ t: 'boqib o‘tirmoq', c: 'blue' }, { t: 'qarab turmoq', c: 'blue' }] },
          { parts: [{ t: 'chopag‘on', c: 'rose' }, { t: 'chopqir', c: 'rose' }, { t: 'chavandoz', c: 'rose' }] },
          { parts: [{ t: 'momo', c: 'firuza' }, { t: 'buvi', c: 'firuza' }] },
          { parts: [{ t: 'kallapo‘sh', c: 'amber' }, { t: 'do‘ppi', c: 'amber' }] },
          { parts: [{ t: 'oshna', c: 'violet' }, { t: 'o‘rtoq', c: 'violet' }, { t: 'jo‘ra', c: 'violet' }] },
          { parts: [{ t: 'sahar', c: 'orange' }, { t: 'subhidam', c: 'orange' }, { t: 'tong', c: 'orange' }] },
        ],
      },
    },
    {
      title: 'Fakt yoki fikr?',
      emoji: '⚖️',
      compare: {
        labels: ['Matnga zid yoki asossiz fikr', 'Fakt'],
        rows: [
          { bad: 'Tojik yigit otni o‘g‘irlab ketmoqchi edi.', good: 'Yodgorboy ota qishloqning jarchisi edi.' },
          { bad: 'Mahalla ahli oqsoqolni ko‘p xushlamas edi.', good: 'Fayzi uloqchi otini yo‘qotib qo‘yadi.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Nutqiy sinonimlar. Tavtologiya ───────────── */
  'ot9-11': [
    {
      title: 'Nutqiy sinonimlar',
      emoji: '🔁',
      text: 'Lug‘aviy sinonimlar lug‘atda ham ma’nodosh: yuz — bet — chehra. Ba’zi so‘zlar esa faqat bitta matn ichida bir narsani bildirib, ma’nodosh bo‘lib qoladi.',
      rule: 'Ba’zan birliklar nutq tarkibidagina ma’nodoshlik hosil qiladi va ular nutqiy sinonimlar hisoblanadi. Nutqiy sinonimlar tavtologiya — ortiqcha qaytariqlarning oldini oladi.',
      morph: {
        title: 'Bir shaxs — besh nom',
        items: [
          { parts: [{ t: 'Abdulla Qodiriy', c: 'blue' }, { t: 'adib', c: 'rose' }, { t: 'yozuvchi', c: 'firuza' }, { t: 'muallif', c: 'amber' }, { t: 'romannavis', c: 'violet' }] },
        ],
      },
      memo: { d: 'Lug‘atda «adib» va «Abdulla Qodiriy» sinonim emas. Ular faqat Qodiriy haqidagi matnda bir shaxsni bildiradi.' },
    },
    {
      title: 'Tavtologiya',
      emoji: '🔂',
      text: 'Tavtologiya — bir so‘zning yaqin masofada ortiqcha takrorlanishi. U uslubiy g‘alizlik keltirib chiqaradi.',
      compare: {
        labels: ['Takror bor (tavtologiya)', 'Nutqiy sinonim bilan'],
        rows: [
          { bad: 'Qodiriy romanni yozish uchun tayyorgarlik ko‘rdi.', good: 'Adib romanni yozish uchun tayyorgarlik ko‘rdi.' },
          { bad: 'Romanda Qodiriy muhabbat qissasini tasvirladi.', good: 'Romanda yozuvchi muhabbat qissasini tasvirladi.' },
          { bad: 'Qodiriy bu asar orqali adabiyotni yangi bosqichga olib chiqdi.', good: 'Muallif bu asar orqali adabiyotni yangi bosqichga olib chiqdi.' },
        ],
      },
    },
    {
      title: 'Takrorni tuzatamiz',
      emoji: '🛠️',
      text: 'Darslikdagi matnda «hashar» besh marta, «Bobomurod aka» to‘rt marta takrorlangan. Nutqiy sinonimlar:',
      tree: {
        root: 'Takrorlangan so‘zlar',
        branches: [
          { e: '🧓', t: 'Bobomurod aka', ex: ['oqsoqol', 'mahalla oqsoqoli', 'nuroniy', 'u'] },
          { e: '🤝', t: 'hashar', ex: ['umumiy ish', 'obodonlashtirish', 'savob ish'] },
          { e: '👥', t: 'hasharchilar', ex: ['mahalla ahli', 'ishtirokchilar', 'yordamchilar'] },
        ],
      },
    },
    {
      title: '«Hashar» hikoyasida nutqiy sinonimlar',
      emoji: '📖',
      sents: {
        items: [
          { s: '{Yodgor jarchi|1-nom} ertalab yo‘lga chiqdi. {Chol|2-nom} qishloqni aylandi. {Yodgor bobo|3-nom} charchamadi.' },
          { s: '{Boboqul|1-nom} kulib qo‘ydi. {Oqsoqol|2-nom} hasharni boshladi. {Jo‘rasi|3-nom} yonida edi.' },
        ],
      },
      memo: { e: '🔑', d: 'Olmosh (u, ular) ham takrordan qutqaradi, lekin uni ham ketma-ket ishlatmang — kim haqida gap borayotgani chalkashib ketadi.' },
    },
  ],

  /* ───────────── 4-dars. Ma’no kengayishi va torayishi ───────────── */
  'ot9-12': [
    {
      title: 'So‘z ma’nosi qanday o‘sadi?',
      emoji: '🌱',
      text: '«Uchmoq» avval faqat qushlar harakatini bildirgan. Endi varrak, samolyot, sun’iy yo‘ldosh ham uchadi. Yangi tushunchalarga yangi so‘z yaratilmaydi — eski so‘z yangi ma’no oladi.',
      rule: 'Tildagi mavjud so‘zlar ma’nolarining o‘sishi ma’no ko‘chishi, ma’noning kengayishi va torayishi tarzida ro‘y beradi.',
      tree: {
        root: 'Ma’no o‘sishi',
        branches: [
          { e: '🌗', t: 'Ko‘chish', d: 'Yangi, o‘xshash ma’no.', ex: ['stolning oyog‘i'] },
          { e: '↔️', t: 'Kengayish', d: 'Bitta tushunchadan ko‘pga.', ex: ['kun (kunduz → sutka)'] },
          { e: '↘️', t: 'Torayish', d: 'Ko‘p tushunchadan bittaga.', ex: ['osh (ovqat → palov)'] },
        ],
      },
    },
    {
      title: 'Ma’no kengayishi',
      emoji: '↔️',
      text: 'Ma’no kengayishi — aslida bir tushunchani anglatuvchi so‘zning matnda ko‘p tushunchalarni umumlashtirishi.',
      sents: {
        items: [
          { s: 'Kechqurun {kun|kunduz} botdi.', d: 'Asl ma’no: sutkaning yorug‘ qismi.' },
          { s: 'Oradan besh {kun|sutka} o‘tdi.', d: 'Kengaygan: kun ham, tun ham.' },
          { s: '{Amakim|otaning ukasi} bilan bir hovlida yashaymiz.' },
          { s: '{Amaki|har qanday katta kishi}, joyimga o‘tiring.' },
        ],
      },
    },
    {
      title: 'Ma’no torayishi',
      emoji: '↘️',
      text: 'Ma’no torayishi — aslida birdan ortiq tushunchani umumlashtiruvchi so‘zning matnda shulardan bittasini anglatib kelishi.',
      sents: {
        items: [
          { s: '{Oshing|har qanday ovqat} halol bo‘lsa, ko‘chada ich.', d: 'Asl: suyuq osh, oshxona, oshqozon.' },
          { s: 'Mehmon keldi, do‘ppidek {osh|palov} qil.', d: 'Toraygan: faqat palov.' },
          { s: 'Boyning to‘qson to‘qay {yilqisi|otlar podasi} bor.' },
        ],
      },
    },
    {
      title: 'Qiyoslab ko‘ramiz',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Asl ma’no', 'O‘sgan ma’no'],
        rows: [
          { bad: 'Zar qog‘oz bilan bezatilgan archa (oltin rang)', good: 'Yo zaring bo‘lsin, yo zo‘ring (boylik) — kengayish' },
          { bad: 'Qal’a darvozasi ochildi', good: 'Raqib darvozasiga 4 ta gol — kengayish' },
          { bad: 'Bolaning oyog‘iga tikan kirdi', good: 'Stolning oyog‘i sindi — ko‘chish' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «Og‘am va tog‘am»',
      emoji: '🧳',
      steps: [
        { e: '👑', t: 'og‘a = «katta»', d: 'Qadimda otani ham, tog‘ani ham og‘a deyishgan; malikalar ismiga qo‘shilgan.' },
        { e: '👩', t: 'tay = ona', d: 'Qadimgi turkiy tilda onani «tay» deyishgan.' },
        { e: '➕', t: 'tay + og‘a = tog‘a', d: 'Onaning akasi.' },
      ],
      memo: { e: '↘️', d: '«Og‘a» so‘zida ma’no torayishi bor: «katta» degan umumiy ma’nodan faqat «aka» ma’nosiga.' },
    },
    {
      title: 'Qadriyatlar o‘zgaradimi?',
      emoji: '🔄',
      text: 'Guruhlarda muhokama qiling: bu qadriyat bugun qanday o‘zgardi va nega?',
      cards: [
        { e: '🪙', t: '1-guruh', d: 'Bayramda kattalarning bolalarga sayil xarji berishi.' },
        { e: '💧', t: '2-guruh', d: 'Yoshlarning kattalar qo‘liga suv quyishi.' },
        { e: '🧺', t: '3-guruh', d: 'Keksalarning yukini ko‘tarishga yordam berish.' },
        { e: '🍽️', t: '4-guruh', d: 'Taomni kattalar boshlab berishi.' },
      ],
    },
  ],

  /* ───────────── 5-dars. «Qo‘shnilar haqida ikki voqea». Iboralar ───────────── */
  'ot9-13': [
    {
      title: '«Qo‘shnilar haqida ikki voqea»',
      emoji: '🏘️',
      audio: A9['ot9-13'].audio,
      quote: { text: 'Hovli olma, qo‘shni ol.', by: 'Xalq maqoli' },
      compare: {
        plain: true,
        labels: ['1-voqea', '2-voqea'],
        rows: [
          { bad: 'Janjalkash, tajang qo‘shni', good: 'Zokir aka va Botir aka' },
          { bad: 'Mehnatkash Shodmonqulga hasad qiladi', good: 'Bir-birini hurmat qiladi' },
          { bad: 'Har bahonada janjal chiqaradi', good: 'Qo‘shni noqulay bo‘lmasin deb molxonasini buzishga tayyor' },
          { bad: 'Oxiri o‘zi kasallikka yo‘liqadi', good: 'Elning tayanchi bo‘ladi' },
        ],
      },
    },
    {
      title: 'Asosiy fikr',
      emoji: '⭐',
      rule: 'Muallif ikki voqeani qiyoslash orqali yomon qo‘shni o‘ziga ham, atrofiga ham zarar keltirishini, yaxshi qo‘shnichilik esa elning tayanchi ekanini ko‘rsatadi.',
      ruleLabel: 'Matn g‘oyasi',
      memo: { d: '«“Siz” tilimiz “sen”ga borgani yo‘q» — qo‘shnilar yillar davomida o‘zaro hurmatni saqlagan.' },
    },
    {
      title: 'Iboralar va ma’nosi',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Qo‘shnining yutug‘ini ko‘rib, {ichini it tirnadi|hasad qildi}.' },
          { s: 'Arzimagan gap bilan {asabini o‘ynatdi|jig‘iga tegdi}.' },
          { s: 'U bu ishning {uddasidan chiqdi|eplay oldi}.' },
          { s: 'Shodmonqul hovlisini {jannatga aylantirdi|obod qildi}.' },
          { s: 'Qo‘shnisining so‘zidan {ko‘ngli tog‘dek ko‘tarildi|juda xursand bo‘ldi}.' },
          { s: 'Noo‘rin gapdan {ko‘ngli xufton bo‘ldi|xafa bo‘ldi}.' },
        ],
      },
    },
    {
      title: 'Ibora so‘zdan nimasi bilan kuchli?',
      emoji: '🎨',
      rule: 'Ibora so‘zga nisbatan obrazli, ta’sirchan bo‘ladi. Iborani oddiy so‘z bilan almashtirsak, ma’no saqlanadi, lekin nutqning bo‘yog‘i, ta’sir kuchi yo‘qoladi.',
      compare: {
        plain: true,
        labels: ['Oddiy so‘z', 'Ibora — obrazli'],
        rows: [
          { bad: 'juda xursand bo‘ldi', good: 'ko‘ngli tog‘dek ko‘tarildi' },
          { bad: 'hasad qiladi', good: 'ichini it tirnaydi' },
          { bad: 'achchiqlantirdi', good: 'asabini o‘ynatdi' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Shaxs-son qo‘shimchalarining ma’nodoshligi ───────────── */
  'ot9-14': [
    {
      title: 'Shaxs-son qo‘shimchalari',
      emoji: '👥',
      rule: 'Ish-harakat bajaruvchisining shaxsi va sonini bildiradigan qo‘shimchalar shaxs-son qo‘shimchalari hisoblanadi. Ular gapning egasi va kesimini bog‘lab keladi: Men kecha tog‘dan keldim.',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['1-shaxs', 'keldi-m', 'keldi-k'],
          ['2-shaxs', 'keldi-ng', 'keldi-ngiz'],
          ['3-shaxs', 'keldi', 'keldi(-lar)'],
        ],
      },
    },
    {
      title: 'Bir shakl o‘rnida boshqasi — uslubiy ma’no',
      emoji: '🎭',
      text: 'Ba’zan bir shaxs-son qo‘shimchasi o‘rnida boshqasi qo‘llanadi. Bunday paytda ular uslubiy ma’no ifodalaydi:',
      compare: {
        plain: true,
        labels: ['Odatiy shakl', 'Almashgan shakl → ma’nosi'],
        rows: [
          { bad: 'Musobaqada g‘alaba qozondim.', good: 'Musobaqada g‘alaba qozondik. → kamtarlik' },
          { bad: 'Uncha-muncha ma’rakalarga bormayman.', good: '...bormaymiz. → manmanlik' },
          { bad: 'Sen ertaga kel.', good: 'Siz ertaga keling. → hurmat' },
          { bad: 'Dadam ertaga keladi.', good: 'Dadamlar ertaga keladilar. → hurmat' },
        ],
      },
    },
    {
      title: 'Ko‘plik shakli nimani bildiradi?',
      emoji: '🧭',
      tree: {
        root: 'Birlik o‘rnida ko‘plik',
        branches: [
          { e: '🙇', t: 'Kamtarlik', d: '«Men» o‘rnida «biz».', ex: ['G‘alaba qozondik.'] },
          { e: '😤', t: 'Manmanlik', d: 'O‘zini ulug‘ tutish.', ex: ['Biz uncha-muncha joyga bormaymiz.'] },
          { e: '🙏', t: 'Hurmat', d: '«Sen» o‘rnida «siz», «u» o‘rnida «ular».', ex: ['Siz keling.', 'Tog‘am keldilar.'] },
          { e: '😏', t: 'Kinoya', d: 'Masxara ohangi.', ex: ['Diplomni ham oldilar!'] },
        ],
      },
    },
    {
      title: 'Matndan misollar',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Zap {o‘ylabsiz|hurmat}-da, Zokirboy.' },
          { s: 'Yo‘q, hozir {olasan|yaqinlik, qat’iyat}.' },
          { s: 'Xush {kelibsiz|hurmat}!' },
          { s: 'Tog‘am bu gal ham barvaqt {keldilar|hurmat}.' },
          { s: 'Bu gaplarni eshitib hayron {bo‘lasan|umumlashtirish} kishi.' },
          { s: 'Yigitlar, ishni {boshladik|ruhlantirish}!' },
        ],
      },
      memo: { d: '«Bo‘lasan kishi» — 1-shaxs o‘rnida 2-shaxs: gapiruvchi o‘z holatini hammaga xos qilib ko‘rsatadi.' },
    },
  ],

  /* ───────────── 7-dars. Rasmiy taklif xati. Maqollar ───────────── */
  'ot9-15': [
    {
      title: 'Rasmiy taklif xati',
      emoji: '✉️',
      text: 'Qo‘shni davolanib qaytgan qo‘shnisidan hol so‘raydi: «Bilmay qolibmiz-da, ortingizdan yo‘qlab borardik». Qo‘shnini yo‘qlash — go‘zal qadriyat. Mahallada shunday tadbir o‘tkazish uchun rasmiy taklif yoziladi.',
      rule: 'Taklif xati — rasmiy shaxs yoki tashkilotga biror ish yuzasidan taklif kiritish uchun yoziladigan rasmiy matn. U rasmiy uslubda, aniq va lo‘nda yoziladi.',
      ruleLabel: 'Ta’rif',
    },
    {
      title: 'Taklif xatining tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Boshlanma', d: 'Hurmatli mahalla fuqarolar yig‘ini raisi!' },
        { e: '2', t: 'Kirish', d: 'Sizga hashar tashkil etish taklifini kiritmoqchiman.' },
        { e: '3', t: 'Asosiy qism', d: 'Bahor boshlandi, ariq va yo‘llarni tozalash, nihol ekish kerak...' },
        { e: '4', t: 'Xulosa', d: 'Taklifimni qo‘llab-quvvatlashingizni so‘rayman.' },
        { e: '5', t: 'Tugallanma', d: 'Hurmat bilan, U. Abdurahimov. 2024-yil 25-fevral.' },
      ],
      memo: { d: 'Tugallanma iboralari: «Hurmat bilan», «Ehtirom ila», «Javobingiz uchun tashakkur».' },
    },
    {
      title: 'Taklif xati namunasi',
      emoji: '📝',
      doc: {
        title: 'Taklif xati',
        text: 'Hurmatli mahalla fuqarolar yig‘ini raisi! Mahallamizda «Qo‘shnilar kuni» tadbirini o‘tkazishni taklif qilaman. Tadbirda keksa va yolg‘iz qo‘shnilarimizni yo‘qlash, hovlilarni obodonlashtirish mumkin. Taklifimni qo‘llab-quvvatlashingizni so‘rayman.',
        from: 'Hurmat bilan, 9-«A» sinf o‘quvchisi (namuna)',
      },
    },
    {
      title: 'Qo‘shnichilik haqida maqollar',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Maqol', 'Sharhi'],
        rows: [
          { bad: 'Qo‘shnisi yaxshi qarimas.', good: 'Yaxshi qo‘shni g‘amxo‘rlik qiladi, ko‘ngil tetik bo‘ladi.' },
          { bad: 'Yon qo‘shni — jon qo‘shni.', good: 'Eng yaqin qo‘shni jondek aziz.' },
          { bad: 'Qo‘shnida pishar, bizga ham tushar.', good: 'Qo‘shnilar ne’matni baham ko‘radi.' },
          { bad: 'Uzoqdagi qarindoshdan yoningdagi qo‘shni afzal.', good: 'Kerak paytda qo‘shni birinchi yetib keladi.' },
          { bad: 'Yaxshi qo‘shni — ota-ona, yomon qo‘shni — boshga balo.', good: 'Qo‘shnining fe’li hayotimizga katta ta’sir qiladi.' },
        ],
      },
    },
    {
      title: '«Andishaning oti — qo‘rqoq»',
      emoji: '🤐',
      text: '«Hikmatnoma» kitobiga ko‘ra, ba’zi odamlar haqoratga javob berish o‘rni kelsa ham, oqibatini o‘ylab indamaydi — andisha qiladi. Ba’zilar buni qo‘rquv deb o‘ylab, haddidan oshadi. Shunda kinoya bilan «Andishaning oti qo‘rqoq bo‘pti-da!» deyiladi.',
      memo: { e: '⚖️', d: 'Andisha — fazilat, lekin u boshqalarning haddidan oshishiga yo‘l qo‘ymasligi kerak.' },
    },
  ],
};
