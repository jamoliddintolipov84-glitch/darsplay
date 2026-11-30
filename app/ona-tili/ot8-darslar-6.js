/* 8-sinf Ona tili — VI bob «Inson va tabiat» (darslik, 2025: 111–133-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D6 = {
  /* ───────────── 1-dars. Inson va tabiat. Ko‘chirma gap ───────────── */
  'inson-va-tabiat': [
    {
      title: 'Inson va tabiat',
      emoji: '🌿',
      text: 'Yangi bob — «Inson va tabiat». Har yili 5-iyunda Dunyo atrof-muhit kuni nishonlanadi. Ekologik madaniyat esa oiladan boshlanadi.',
      art: 'tabiat',
      cards: [
        { e: '🧘', t: 'Taskin', d: 'Inson tabiat bilan bir butun, uning bag‘rida taskin topadi.' },
        { e: '💡', t: 'Ilhom', d: 'Tabiat mo‘jizalari ruhiyatni boyitadi, yangi g‘oyalarga yetaklaydi.' },
        { e: '🤲', t: 'Burch', d: 'Tabiatni kelajak avlodga butun yetkazish — har birimizning burchimiz.' },
      ],
    },
    {
      title: 'Konstitutsiyada tabiat (6.1)',
      emoji: '⚖️',
      cards: [
        { e: '🏠', t: '66-modda', d: 'Mol-mulkdan foydalanish atrof-muhitga zarar yetkazmasligi, boshqalarning huquqlarini buzmasligi kerak.' },
        { e: '🌍', t: '68-modda', d: 'Yer, yerosti boyliklari, suv, o‘simlik va hayvonot dunyosi — umummilliy boylik; ular davlat muhofazasida.' },
      ],
    },
    {
      title: 'Diagramma «gapiradi» (6.3–6.4)',
      emoji: '📊',
      text: 'Diagrammada 2018–2020-yillarda O‘zbekiston eksportining asosiy guruhlari berilgan. Mahsulotlar «o‘zi haqida» gapirsa:',
      chat: [
        { who: 'To‘qimachilik mahsulotlari', e: '🧵', text: 'Insonlarni sovuqdan asraymiz.' },
        { who: 'Qimmatbaho metall va toshlar', e: '💎', text: 'Yorqin, qimmatlimiz. Eng katta o‘sish bizga tegishli.', side: 'r' },
        { who: 'O‘simlik mahsulotlari', e: '🌾', text: 'Taqdirimiz tabiat hodisalari bilan bog‘liq.' },
      ],
    },
    {
      title: 'Ko‘chirma gap',
      emoji: '💬',
      text: 'Boshqa shaxsning nutqi aynan, o‘zgartirilmasdan berilsa, u ko‘chirma gap bo‘ladi. Kimning gapi ekanini bildiruvchi qism — muallif gapi.',
      rule: 'Ko‘chirma gapli qo‘shma gap ikki qismdan iborat: muallif gapi va ko‘chirma gap. Ko‘chirma gap qo‘shtirnoq ichida yoziladi.',
      sents: {
        items: [
          { s: '{Ustoz dedi|muallif gapi}: «{Tabiatni asrang.|ko‘chirma gap}»' },
          { s: '«{Tabiatni asrang|ko‘chirma gap}», — {dedi ustoz|muallif gapi}.' },
        ],
      },
    },
    {
      title: 'Ko‘chirma gapning 4 qolipi (6.6)',
      emoji: '🧩',
      text: 'M — muallif gapi, K — ko‘chirma gap. Tinish belgilariga diqqat qiling:',
      morph: {
        items: [
          { parts: [{ t: 'M', c: 'blue' }, { t: ': «K»', c: 'rose' }], eq: 'Ustoz dedi: «Tabiatni asrang».' },
          { parts: [{ t: '«K»,', c: 'rose' }, { t: '— m', c: 'blue' }], eq: '«Tabiatni asrang», — dedi ustoz.' },
          { parts: [{ t: '«K,', c: 'rose' }, { t: '— m, —', c: 'blue' }, { t: 'k»', c: 'rose' }], eq: '«Tabiat — ona, — dedi ustoz, — uni asrang».' },
          { parts: [{ t: 'M:', c: 'blue' }, { t: '«K»,', c: 'rose' }, { t: '— m', c: 'blue' }], eq: 'Ustoz: «Tabiatni asrang», — deb takrorladi.' },
        ],
      },
      memo: { e: '🔑', d: 'Muallif gapi ko‘chirma gapdan keyin kelsa, kichik harf bilan boshlanadi va oldiga vergul va tire qo‘yiladi: «...», — dedi.' },
    },
    {
      title: 'Ko‘chirma gapdagi so‘roq va undov',
      emoji: '❓',
      sents: {
        items: [
          { s: '«{Daraxtni kim sindirdi?|ko‘chirma}» — {so‘radi bog‘bon|muallif}.', d: 'So‘roq yoki undov belgisidan keyin vergul qo‘yilmaydi.' },
          { s: '«{Qushlarga ozor bermang!|ko‘chirma}» — {dedi onam|muallif}.' },
          { s: '{Bobom o‘rgatdi|muallif}: «{Suvga tupurma, u — hayot.|ko‘chirma}»' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. «Shaharlarning “yashil o‘pka”si» ───────────── */
  'yashil-opka': [
    {
      title: '«Shaharlarning “yashil o‘pka”si»',
      emoji: '🌳',
      text: 'Matn botanika bog‘lari haqida. Sarlavhadagi «yashil o‘pka» — tasviriy ifoda: o‘pka tanaga havo berganidek, bog‘ ham shaharni nafas oldiradi.',
      compare: {
        plain: true,
        labels: ['Istirohat bog‘i', 'Botanika bog‘i'],
        rows: [
          { bad: 'Sayr, ko‘ngil yozish, o‘yin-kulgi uchun', good: 'O‘simliklarni saqlash, o‘rganish va tanishtirish uchun' },
          { bad: 'Ilmiy tadqiqot o‘tkazilmaydi', good: 'Ilmiy tadqiqot olib boriladi' },
          { bad: 'Noyob o‘simliklar deyarli yo‘q', good: 'Qizil kitobdagi noyob turlar parvarishlanadi' },
        ],
      },
      memo: { e: '🏫', d: 'Botanika bog‘lari — ilm va jamiyat o‘rtasidagi ko‘prik. Ularni bolalar uchun «yashil maktab» desa ham bo‘ladi.' },
    },
    {
      title: 'Uch mamlakat — uch bog‘',
      emoji: '🌏',
      cards: [
        { e: '🌺', t: 'Singapur', d: '1859-yilda tashkil topgan, 82 gektar. YUNESCO ro‘yxatiga olingan, 10 mingdan ortiq o‘simlik turi; orxideyalar bog‘ida O‘zbekiston prezidentlari sharafiga nomlangan gullar bor.' },
        { e: '🏛️', t: 'Germaniya', d: '90 ga yaqin botanika bog‘i. Gyottingen bog‘i atigi 4,5 gektar, lekin 17 ming xil o‘simlik — «Gyottingen durdonasi».' },
        { e: '🕌', t: 'Toshkent', d: '67 gektar, 6000 dan ortiq tur. Dunyoning besh hududi o‘simliklari; Oqqo‘rg‘on kanali suvi o‘zi oqib keladi.' },
      ],
      facts: [
        { n: '56%', l: 'Singapur hududi yashillik bilan qoplangan' },
        { n: '$3500', l: 'Singapurda bargni qasddan uzish jarimasi' },
        { n: '4,5 mln', l: 'Singapur bog‘iga yillik tashrif' },
      ],
    },
    {
      title: 'Yangi birikmalar (6.7)',
      emoji: '🔤',
      table: {
        head: ['Birikma', 'Izohi'],
        rows: [
          ['ignabargli daraxtlar', 'barglari ignasimon, qarag‘ay toifasidagi o‘simliklar'],
          ['rezavor butalar', 'sershira meva beruvchi ko‘p yillik butalar'],
          ['suv havzalari', 'pastqam joyda suv to‘planishidan hosil bo‘lgan manba'],
          ['dorivor o‘simliklar', 'davolash uchun ishlatiladigan giyohlar'],
          ['gibrid o‘simliklar', 'chatishtirish natijasida olingan yangi tur'],
        ],
      },
    },
    {
      title: 'Matnga ko‘ra to‘g‘rimi? (6.8)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Istirohat bog‘larida Qizil kitobdagi o‘simliklar o‘stiriladi.', good: 'Ular botanika bog‘larida parvarishlanadi.' },
          { bad: 'Toshkent botanika bog‘ida Simfonik ko‘l bor.', good: 'Simfonik ko‘l Singapur bog‘ida.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri hukmlar: botanika bog‘lari biologik merosni asrash uchun tashkil etiladi; Germaniyada 90 ga yaqin botanika bog‘i bor.' },
    },
    {
      title: 'Tasviriy ifodalar matnda',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Bog‘lar — shaharlarning {yashil o‘pkasi|tasviriy ifoda}.' },
          { s: 'Gyottingen bog‘i — {Gyottingen durdonasi|tasviriy ifoda}.' },
          { s: 'Botanika bog‘i — bolalar uchun {yashil maktab|tasviriy ifoda}.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Muhokama esse ───────────── */
  'muhokama-esse': [
    {
      title: 'Muhokama esse',
      emoji: '⚖️',
      text: 'Bir masalaga ikki xil qarash bor. Siz ikkalasini tortib ko‘rasiz, dalillaysiz va o‘z xulosangizni aytasiz — bu muhokama esse.',
      rule: 'Muhokama esse — muayyan vaziyat yuzasidan shaxsiy fikr-mulohazalar, fakt va dalillarga tayanib publitsistik uslubda yozma bayon qilinadigan ixcham ijodiy matn.',
    },
    {
      title: 'Esse qolipi (6.13)',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish — 1 xatboshi', d: 'Berilgan vaziyatni o‘z so‘zingiz bilan qayta yozing.' },
        { e: '1️⃣', t: '1-qarash', d: 'Unga munosabat va dalil.' },
        { e: '2️⃣', t: '2-qarash', d: 'Unga munosabat va dalil.' },
        { e: '💡', t: 'Sizning yondashuvingiz', d: 'Muammoni qanday hal qilish mumkin?' },
        { e: '🎯', t: 'Xulosa — 1 xatboshi', d: 'Fikrlarni umumlashtiring.' },
      ],
    },
    {
      title: 'Namuna esse (6.14)',
      emoji: '🏙️',
      text: 'Mavzu: shaharlar infratuzilmasi yangilanmoqda. Bu yashash sharoitini yaxshilaydimi yoki havoni ifloslantiradimi?',
      compare: {
        plain: true,
        labels: ['1-qarash: qulaylik', '2-qarash: ekologiya'],
        rows: [
          { bad: 'Ko‘p qavatli binolar, «aqlli uy»lar', good: '14 ta markazdan 6 tasida havo sifati 50% dan past' },
          { bad: 'Yerusti metro va veloyo‘laklar', good: 'Chang va gazlar kasallik keltiradi' },
        ],
      },
      memo: { e: '💡', t: 'Yondashuv (dunyo tajribasi)', d: 'Yaponiyada qurilish maydonlariga kuniga uch mahal suv sepiladi; Niderlandiyada chang yutuvchi moslama soatiga 30 000 m³ havoni tozalaydi; ekoparklar, tomusti bog‘lari. Xulosa: yangilanish kerak, lekin ekotizim izdan chiqmasin.' },
    },
    {
      title: 'Essening bog‘lovchi so‘zlari',
      emoji: '🔗',
      text: 'Qismlarni bir-biriga ulash uchun kirish so‘z va birikmalardan foydalaning:',
      sents: {
        items: [
          { s: '{Bir tomondan|1-qarash}, yangi binolar qulaylik yaratadi.' },
          { s: '{Ikkinchi tomondan|2-qarash}, qurilish changi havoni ifloslantiradi.' },
          { s: '{Menimcha|yondashuv}, ikkalasini uyg‘unlashtirish mumkin.' },
          { s: '{Masalan|dalil}, Yaponiyada qurilish maydonlariga suv sepiladi.' },
          { s: '{Xullas|xulosa}, taraqqiyot tabiat hisobiga bo‘lmasligi kerak.' },
        ],
      },
    },
    {
      title: 'Esse tili va xatolar (6.15)',
      emoji: '🩺',
      compare: {
        labels: ['Ko‘p uchraydigan xatolar', 'Bunday yozing'],
        rows: [
          { bad: 'Mavzudan chekinish', good: 'Faqat berilgan vaziyat haqida yozing' },
          { bad: 'Mantiqiy izchillik buzilishi', good: 'Kirish → qarashlar → yondashuv → xulosa' },
          { bad: 'O‘z fikriga qarshi chiqish', good: 'Bitta pozitsiyada turing' },
          { bad: 'Fikr va so‘z takrori', good: 'Sinonimlardan foydalaning' },
          { bad: 'Badiiy vositalarni o‘rinsiz ishlatish', good: 'Publitsistik uslub: aniq, dalilli' },
        ],
      },
    },
    {
      title: 'Esse uchun vaziyatlar (6.16)',
      emoji: '📝',
      cards: [
        { e: '🐁', t: 'Hayvonlar ustida tajriba', d: 'Ilm uchun zarurmi yoki shafqatsizlikmi?' },
        { e: '🏕️', t: 'Ekoturizm', d: 'Tabiatga foydami yoki xavfmi?' },
        { e: '⛽', t: 'Yonilg‘i narxi', d: 'Narxni oshirish ekologik muammoni hal qiladimi?' },
      ],
      memo: { d: 'Yozish tartibi: ma’lumot to‘plash → tayanch so‘zlar → qoralama → tekshirish (mazmun, uslub, imlo, tinish) → oqqa ko‘chirish.' },
    },
  ],

  /* ───────────── 4-dars. «Sevinchning qushlari» ───────────── */
  'sevinchning-qushlari': [
    {
      title: '«Sevinchning qushlari»',
      emoji: '🐦',
      text: 'Qo‘chqor Norqobilning hikoyasi. Voqea otaning tilidan hikoya qilinadi. Nega qushlarni «qanotli do‘stlarimiz» deymiz? Hikoya javob beradi.',
      art: 'qushlar',
    },
    {
      title: 'Hikoya voqealari',
      emoji: '📖',
      steps: [
        { e: '❄️', t: 'Qahraton qish', d: 'Sevinchning uyi sovib ketadi, u go‘dagini olib otasinikiga keladi.' },
        { e: '🍞', t: 'Likopcha', d: 'Har kuni deraza tashqarisiga non ushoqlari qo‘yadi: «Bu sovuqda qushlar o‘lib qolishadi».' },
        { e: '🤨', t: 'Shubha', d: 'Ota avval ishonmaydi. Ertasiga likopcha bo‘m-bo‘sh. Keyin o‘zi ham qushlarga ozuqa oladi.' },
        { e: '🔥', t: 'Xavf', d: 'Ota dazmolni o‘chirmay ketadi. Ikki qush jon holatda deraza oynasiga o‘zini uraveradi.' },
        { e: '🙏', t: 'Najot', d: 'Ota qaytib kiradi — yong‘inning oldi olinadi. «Rahmat sizga, Sevinchning qushlari!»' },
      ],
      memo: { e: '💛', t: 'G‘oya', d: 'Yaxshilik qilsang, yaxshilik qaytadi: tabiatga mehr ko‘rsatgan insonga tabiat ham mehr bilan javob beradi.' },
    },
    {
      title: 'Obrazli jumlalar (6.19)',
      emoji: '🎨',
      compare: {
        plain: true,
        labels: ['Muallif jumlasi', 'Oddiy ma’nosi'],
        rows: [
          { bad: 'Qahraton qoningni qatron etadi.', good: 'Sovuq qonni muzlatgudek qattiq.' },
          { bad: 'Qishning qahri qo‘zidi.', good: 'Qish eng qattiq pallaga kirdi.' },
          { bad: 'Eti yupqaning etigi ham yirtiq bo‘ladi.', good: 'Qiyinchilik ojizga ko‘proq tushadi.' },
          { bad: 'Nabiramizning qiliqlari qirni qimirlatadi.', good: 'Go‘dakning sho‘xligi hammani quvontiradi.' },
          { bad: 'Ko‘chada qatnovlar ham muz tortdi.', good: 'Sovuqdan ko‘chalar huvillab qoldi.' },
          { bad: 'Ich-ichimdan qaltiroq turdi.', good: 'Qattiq hayajonlandi.' },
        ],
      },
    },
    {
      title: 'Alliteratsiya — tovush takrori',
      emoji: '🎵',
      text: 'Muallif bir tovush bilan boshlanuvchi so‘zlarni ketma-ket qo‘yib, nutqqa ohang beradi:',
      sents: {
        items: [
          { s: '{Q}ahraton {q}oningni {q}atron etadi.', d: '«q» tovushi sovuqning qattiqligini «eshittiradi».' },
          { s: '{Q}ishning {q}ahri {q}o‘zidi.' },
          { s: 'Nabiramizning {q}iliqlari {q}irni {q}imirlatadi.' },
        ],
      },
    },
    {
      title: 'Hukmlarni tekshiramiz (6.20)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Hikoyaga ko‘ra'],
        rows: [
          { bad: 'Sevinch bolasi shamollagani uchun keldi.', good: 'Uyi sovib ketgani uchun keldi.' },
          { bad: 'Ota Sevinchga rahmat aytdi.', good: 'Ota qushlarga rahmat aytdi.' },
          { bad: 'Sevinch dazmolni o‘chirishni unutgan.', good: 'Otaning o‘zi unutgan edi.' },
        ],
      },
    },
    {
      title: 'Guruhdagi muhokama (6.22–6.24)',
      emoji: '💬',
      chat: [
        { who: 'Nafisa', e: '👧', text: 'Qushlarni himoya qiladigan tashkilot kerak. Keling, loyiha tuzib murojaat qilamiz!' },
        { who: 'Sardor', e: '👦', text: 'Mushugim kecha arazlab qoldi 😿', side: 'r' },
        { who: 'Akram', e: '🧑', text: 'Ekoko‘priklar qurish va ko‘ngillilar guruhini tuzishni qo‘shaylik.' },
      ],
      memo: { d: 'Guruh suhbatida ham mavzudan chetlashmaslik kerak. Sardorning xabari muhokamaga aloqasiz. Loyiha mavzulari: «Tabiatning joni bor», «Yashil makon», «Kichik ekoko‘ngillilar».' },
    },
  ],

  /* ───────────── 5-dars. Tasviriy ifoda va iboralar ───────────── */
  'tasviriy-ifoda-ibora': [
    {
      title: 'Tasviriy ifoda (parafraza)',
      emoji: '🖼️',
      text: 'Narsaning nomini aytmasdan, uni chiroyli tasvirlab anglatish mumkin: o‘rgimchak to‘ri — internet, o‘rmon malikasi — archa.',
      rule: 'Tasviriy ifoda (parafraza) shaxs yoki narsa-buyumning nomini aniq atamay, uni tasvirlab anglatadigan til birliklaridir. Ular turg‘un birikma hisoblanmaydi. Tasviriy ifoda bilan u anglatadigan so‘z orasida ma’noviy o‘xshashlik mavjud.',
    },
    {
      title: 'Hayvonlarning tasviriy nomlari (6.26)',
      emoji: '🦁',
      morph: {
        items: [
          { parts: [{ t: 'o‘rmon shohi', c: 'amber' }], eq: 'sher' },
          { parts: [{ t: 'bahor elchisi', c: 'firuza' }], eq: 'qaldirg‘och' },
          { parts: [{ t: 'sahro kemasi', c: 'orange' }], eq: 'tuya' },
          { parts: [{ t: 'baxt qushi', c: 'violet' }], eq: 'humo' },
          { parts: [{ t: 'o‘rmon sanitari', c: 'slate' }], eq: 'bo‘ri' },
          { parts: [{ t: 'xarobalar sultoni', c: 'blue' }], eq: 'boyqush' },
          { parts: [{ t: 'samo lochini', c: 'sky' }], eq: 'burgut' },
          { parts: [{ t: 'dengiz hokimi', c: 'blue' }], eq: 'kit' },
        ],
      },
    },
    {
      title: 'Ibora',
      emoji: '🧷',
      text: 'Ibora bir necha so‘zdan tuzilsa ham, ma’nosi bitta so‘zga teng bo‘ladi va so‘zlari o‘zgartirilmaydi.',
      rule: 'Iboralar ma’nosi bir so‘zga teng keladigan turg‘un birikmalardir: qovog‘idan qor yog‘moq — xafa bo‘lmoq, og‘zi qulog‘ida — xursand bo‘lmoq.',
      compare: {
        plain: true,
        labels: ['Tasviriy ifoda', 'Ibora'],
        rows: [
          { bad: 'Narsa yoki shaxs nomini almashtiradi (ot)', good: 'Ko‘pincha harakat yoki belgini bildiradi' },
          { bad: 'Turg‘un emas', good: 'Turg‘un, so‘zlarini almashtirib bo‘lmaydi' },
          { bad: 'oq oltin — paxta', good: 'qovog‘idan qor yog‘moq — xafa bo‘lmoq' },
        ],
      },
    },
    {
      title: 'Ibora yoki so‘z birikmasi? (6.30)',
      emoji: '🔍',
      text: 'Ba’zi iboralar shaklan so‘z birikmasiga o‘xshaydi. Ularni gap mazmunidan farqlaymiz:',
      sents: {
        items: [
          { s: 'Anvar {ko‘zi ochilgan|so‘z birikmasi} mushuk bolachalarini parvarishladi.' },
          { s: 'Suhbatdan so‘ng Muxtorning {ko‘zi ochildi|ibora: anglab yetdi}.' },
          { s: 'Kulchalarni savatga solib, {boshiga ko‘tardi|so‘z birikmasi}.' },
          { s: 'Laylo onasini {boshiga ko‘taradi|ibora: ardoqlaydi}.' },
          { s: 'Alisherning {tarvuzi qo‘ltig‘idan tushdi|ibora: hafsalasi pir bo‘ldi}.' },
        ],
      },
    },
    {
      title: 'Sinonim iboralar (6.27)',
      emoji: '👯',
      compare: {
        plain: true,
        labels: ['Ibora', 'Sinonimi va ma’nosi'],
        rows: [
          { bad: 'o‘ziga bino qo‘ygan', good: 'dimog‘i baland — kibrli' },
          { bad: 'do‘ppisini osmonga otmoq', good: 'og‘zi qulog‘ida — xursand' },
          { bad: 'pixini yorgan', good: 'burgani ko‘zini ko‘rgan — tajribali' },
          { bad: 'yuragi tovoniga tushmoq', good: 'kapalagi uchmoq — qo‘rqmoq' },
          { bad: 'qo‘y og‘zidan cho‘p olmagan', good: 'yumshoq supurgi — yuvosh' },
          { bad: 'ta’bi xira', good: 'ko‘ngli g‘ash — xafa' },
        ],
      },
    },
    {
      title: 'Antonim iboralar (6.28)',
      emoji: '☯️',
      compare: {
        plain: true,
        labels: ['Ibora', 'Antonimi'],
        rows: [
          { bad: 'yerga urmoq', good: 'ko‘kka ko‘tarmoq' },
          { bad: 'kalavaning uchini topmoq', good: 'kalavaning uchini yo‘qotmoq' },
          { bad: 'og‘zida qatiq ivitmoq', good: 'labi labiga tegmaslik' },
          { bad: 'qo‘li kalta', good: 'qo‘li uzun' },
          { bad: 'so‘xtasi sovuq', good: 'istarasi issiq' },
        ],
      },
    },
    {
      title: 'Esse: xalq tabobati yoki shifokor? (6.31)',
      emoji: '📝',
      text: 'Muhokama esse uchun vaziyat. Baholash: 10 mezon, har biri 1 ball.',
      examples: ['uslub', 'izchillik', 'qismlar', 'ikki qarash', 'dalil', 'mantiqiy bog‘lanish', 'shaxsiy yondashuv', 'takrorsizlik', 'imlo', 'tinish belgilari'],
      memo: { e: '⚕️', d: 'Esseda xulosa chiqarishda ehtiyot bo‘ling: sog‘liq masalasida asosiy maslahatni shifokor beradi.' },
    },
  ],

  /* ───────────── 6-dars. Fe’lning zamon va shaxs-son shakllari ───────────── */
  'fel-zamon-shaxs': [
    {
      title: 'Muqimiy g‘azalidagi fe’llar (6.33)',
      emoji: '🌸',
      poem: {
        lines: ['Navbahor ochildi gullar, sabza bo‘ldi bog‘lar,', 'Suhbat aylaylik, kelinglar, jo‘ralar, o‘rtoqlar.'],
        author: 'Muhammad Aminxo‘ja Muqimiy',
      },
      morph: {
        items: [
          { parts: [{ t: 'och', l: 'asos' }, { t: 'il', l: 'majhul', c: 'firuza' }, { t: 'di', l: 'o‘tgan zamon', c: 'rose' }], eq: 'ochildi' },
          { parts: [{ t: 'ayla', l: 'asos' }, { t: 'y', l: 'buyruq-istak', c: 'amber' }, { t: 'lik', l: 'I shaxs ko‘plik', c: 'violet' }], eq: 'aylaylik' },
          { parts: [{ t: 'kel', l: 'asos' }, { t: 'ing', l: 'buyruq, II shaxs', c: 'amber' }, { t: 'lar', l: 'ko‘plik', c: 'violet' }], eq: 'kelinglar' },
        ],
      },
    },
    {
      title: 'Fe’lning zamon shakllari',
      emoji: '⏰',
      tree: {
        root: 'Harakat qachon bo‘ladi?',
        branches: [
          { e: '⏪', t: 'O‘tgan zamon', d: '-di, -gan, -(i)b(di)', ex: ['keldi', 'kelgan', 'kelibdi'] },
          { e: '⏺️', t: 'Hozirgi zamon', d: '-yap, -moqda, -yotir', ex: ['o‘qiyapti', 'o‘qimoqda'] },
          { e: '⏩', t: 'Hozirgi-kelasi zamon', d: '-a, -y', ex: ['o‘qiydi', 'boraman'] },
          { e: '🔮', t: 'Kelasi zamon', d: '-(a)r (gumon), -moqchi (maqsad)', ex: ['kelar', 'bormoqchi'] },
        ],
      },
    },
    {
      title: 'Bitta fe’l — turli zamonlar',
      emoji: '🧪',
      sents: {
        items: [
          { s: 'Kecha bog‘da gullar {ochildi|o‘tgan zamon}.' },
          { s: 'Hozir lolalar {ochilyapti|hozirgi zamon}.' },
          { s: 'Har bahorda o‘riklar {ochiladi|hozirgi-kelasi zamon}.' },
          { s: 'Ertaga atirgullar ham {ochilar|kelasi zamon, gumon}.' },
          { s: 'Men gulzor {yaratmoqchiman|maqsad}.' },
        ],
      },
    },
    {
      title: 'Shaxs-son qo‘shimchalari',
      emoji: '👥',
      rule: 'Kesim tarkibida zamon va shaxs-son qo‘shimchalari bo‘lib, ular gapdagi harakatning vaqti va bajaruvchisini bildiradi.',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I shaxs', 'o‘qiy-man', 'o‘qiy-miz'],
          ['II shaxs', 'o‘qiy-san', 'o‘qiy-siz (-lar)'],
          ['III shaxs', 'o‘qiy-di', 'o‘qiy-di(-lar), o‘qi-sh-adi'],
        ],
      },
      morph: {
        items: [
          { parts: [{ t: 'o‘qi', l: 'asos' }, { t: 'y', l: 'zamon', c: 'rose' }, { t: 'man', l: 'I shaxs birlik', c: 'violet' }] },
          { parts: [{ t: 'kel', l: 'asos' }, { t: 'di', l: 'o‘tgan zamon', c: 'rose' }, { t: 'ngiz', l: 'II shaxs ko‘plik', c: 'violet' }] },
        ],
      },
    },
    {
      title: 'Hikoyadagi kesimlar (6.34)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Likopcha yaltirab {turibdi|hozirgi, III sh. birlik}.' },
          { s: 'Qushlarga yem qo‘yib {turaylik|buyruq-istak, I sh. ko‘plik}.' },
          { s: 'Men derazaga {qarayman|hozirgi-kelasi, I sh. birlik}.' },
          { s: 'Qushlar kelib {ketishibdi|o‘tgan, III sh. ko‘plik}.' },
          { s: 'Taxta tutay {boshlagan edi|o‘tgan, III sh. birlik}.' },
        ],
      },
    },
    {
      title: 'Kesim matnga ohang beradi (6.36)',
      emoji: '🎚️',
      text: '«Tabiat zargarga o‘xshaydi...» matnida kesimlar ataylab tanlangan:',
      cards: [
        { e: '🌐', t: 'o‘xshaydi, olamdir', d: 'Hozirgi zamon, III shaxs — umumiy haqiqat.' },
        { e: '🤝', t: 'bo‘laylik, kuchaytiraylik', d: 'Buyruq-istak, I shaxs ko‘plik — hammani birga harakatga chorlaydi.' },
        { e: '🧩', t: 'qayg‘urgan bo‘lamiz', d: 'I shaxs ko‘plik — o‘quvchini ham fikrga sherik qiladi.' },
      ],
    },
  ],

  /* ───────────── 7-dars. «Ona tulki» ───────────── */
  'ona-tulki': [
    {
      title: '«Ona tulki»',
      emoji: '🦊',
      audio: A8['ona-tulki'],
      text: 'Hikoyada Sardor tulki bolasini uyiga olib kelib, katakka qamab qo‘yadi. Keyin uyda kutilmagan narsalar paydo bo‘la boshlaydi...',
      art: 'tulki',
    },
    {
      title: 'Yangi so‘zlar (6.39)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['kungay', 'quyoshga qaragan'],
          ['katak', 'parranda yoki mayda jonivorlar uchun maxsus uycha'],
          ['xijolatpazlik', 'uyatdan o‘zini noqulay sezish'],
          ['o‘lja', 'ovda tutib yoki otib olinadigan narsa'],
          ['ovchi', 'ov bilan shug‘ullanuvchi kishi'],
        ],
      },
    },
    {
      title: 'Hikoya sirlari',
      emoji: '🕵️',
      steps: [
        { e: '🦊', t: 'Tulki bolasi', d: 'Sardor uni tabiatdan olib kelib, katakka qamaydi.' },
        { e: '🐇', t: 'Sirli o‘ljalar', d: 'Uyda yovvoyi quyon, tovuq, o‘rdak o‘ljalari topiladi.' },
        { e: '💡', t: 'Javob', d: 'Ona tulki bolasini boqish uchun har kecha o‘lja tashlab ketgan.' },
        { e: '🧓', t: 'Tog‘a', d: 'Voqea mohiyatini anglab, Sardorga to‘g‘ri yo‘l ko‘rsatadi.' },
      ],
    },
    {
      title: 'Bosh va yordamchi g‘oya (6.41–6.42)',
      emoji: '🌳',
      tree: {
        root: '«Ona tulki»',
        branches: [
          { e: '❤️', t: 'Bosh g‘oya', ex: ['Ona mehri hamma narsadan kuchli: hayvon ham bolasini tashlab qo‘ymaydi.'] },
          { e: '➕', t: 'Yordamchi fikrlar', ex: ['Yovvoyi hayvonni tabiatdan ajratmaslik kerak.', 'Bola xatosini tushunadi.', 'Kattalar maslahatining qadri.'] },
        ],
      },
    },
    {
      title: 'Iboralar ma’nosi (6.44–6.45)',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Asila juda ozg‘in qiz edi, {qulog‘idan kun ko‘rinardi|juda ozg‘in}.' },
          { s: 'Mustafo shaxmatga {boshi bilan sho‘ng‘ib ketgan|butunlay berilgan}.' },
          { s: 'Xatosini bilgach, {sichqonning ini ming tanga bo‘ldi|yashirinishga joy topolmadi}.' },
          { s: 'Bu gapni eshitib, {tepa sochi tikka bo‘ldi|qattiq g‘azablandi}.' },
          { s: 'Hamma {bir yoqadan bosh chiqarib|hamjihat bo‘lib} ishladi.' },
          { s: 'Uning uyi {yog‘ tushsa yalagudek|juda toza}.' },
        ],
      },
    },
    {
      title: 'Yana iboralar',
      emoji: '📚',
      compare: {
        plain: true,
        labels: ['Ibora', 'Ma’nosi'],
        rows: [
          { bad: 'yerga ursa, ko‘kka sapchish', good: 'jizzaki, injiq' },
          { bad: 'do‘ppisi yarimta', good: 'esipast' },
          { bad: 'nafasi ichiga tushmoq', good: 'qo‘rqib jim qolmoq' },
          { bad: 'tirnoq orasidan kir qidirmoq', good: 'arzimas ayb axtarmoq' },
        ],
      },
    },
  ],

  /* ───────────── 8-dars. Tasviriy ifodalar. «Yaproq»ning ildizi ───────────── */
  'tasviriy-ifodalar': [
    {
      title: 'Tasviriy ifodalarni guruhlaymiz (6.46)',
      emoji: '🗂️',
      tree: {
        root: 'Tasviriy ifodalar',
        branches: [
          { e: '🌲', t: 'O‘simliklar', ex: ['o‘rmon malikasi — archa', 'gullar malikasi — atirgul', 'oq oltin — paxta'] },
          { e: '🐦', t: 'Qushlar', ex: ['bahor elchisi — qaldirg‘och', 'baxt qushi — humo'] },
          { e: '🐪', t: 'Hayvonlar', ex: ['sahro kemasi — tuya', 'o‘rmon shohi — sher'] },
          { e: '⛽', t: 'Qazilmalar', ex: ['qora oltin — neft'] },
        ],
      },
    },
    {
      title: 'Ifoda qaysi so‘zni anglatadi? (6.47)',
      emoji: '🎯',
      morph: {
        items: [
          { parts: [{ t: 'aql gimnastikasi', c: 'violet' }], eq: 'shaxmat' },
          { parts: [{ t: 'qora oltin', c: 'slate' }], eq: 'neft' },
          { parts: [{ t: 'fasllar kelinchagi', c: 'rose' }], eq: 'bahor' },
          { parts: [{ t: 'uyg‘onish fasli', c: 'firuza' }], eq: 'bahor' },
          { parts: [{ t: 'oynayi jahon', c: 'blue' }], eq: 'televizor' },
          { parts: [{ t: 'zangori ekran', c: 'sky' }], eq: 'televizor' },
          { parts: [{ t: 'o‘rgimchak to‘ri', c: 'amber' }], eq: 'internet' },
        ],
      },
      rule: 'Tasviriy ifoda nutqni obrazli, ta’sirli qiladi va bir so‘zni takrorlashdan qutqaradi.',
    },
    {
      title: 'Til sandig‘i: «Yaproq»ning ildizi',
      emoji: '🍃',
      text: 'Eshqobil Shukur «yaproq» so‘zining kelib chiqishini tushuntiradi:',
      steps: [
        { e: '🔑', t: 'yop (yap)', d: 'So‘z asosi: yaproqlar shoxlarni yopib turadi. Yaproqsiz daraxt — yalang‘och daraxt.' },
        { e: '📗', t: 'yapurg‘aq', d: 'Mahmud Koshg‘ariyda — «yopib turuvchi» ma’nosida.' },
        { e: '📜', t: 'yafroq', d: 'Alisher Navoiyda: «p» tovushi «f»ga aylangan.' },
      ],
      quote: { text: 'Degaykim, bir quruq shox uzra qolmish bir sorig‘ yafroq.', by: 'Alisher Navoiy, «Munshaot»' },
    },
    {
      title: 'So‘z oilasi',
      emoji: '🌳',
      text: 'So‘z tarixi — etimologiya. Ildizni bilsak, bir ildizdan o‘sgan so‘zlar oilasini topamiz:',
      morph: {
        items: [
          { parts: [{ t: 'yop', l: 'ildiz' }], eq: 'yopiq, yopinchiq, yopqich, yaproq' },
          { parts: [{ t: 'ert', l: 'ildiz' }], eq: 'erta, ertak, ertalab' },
        ],
      },
    },
    {
      title: 'Bob xaritasi',
      emoji: '🗺️',
      tree: {
        root: '«Inson va tabiat»',
        branches: [
          { e: '💬', t: 'Ko‘chirma gap', ex: ['4 qolip', 'tinish belgilari'] },
          { e: '⚖️', t: 'Muhokama esse', ex: ['ikki qarash', 'dalil', 'xulosa'] },
          { e: '🖼️', t: 'Tasviriy ifoda va ibora', ex: ['sinonim / antonim iboralar'] },
          { e: '⏰', t: 'Fe’l', ex: ['zamon', 'shaxs-son'] },
        ],
      },
    },
  ],
};
