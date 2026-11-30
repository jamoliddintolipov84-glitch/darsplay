/* 8-sinf Ona tili — III bob «Til tilsimi» (darslik, 2025: 49–63-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D3 = {
  /* ───────────── 1-dars. «So‘zning tuzi nimada?» ───────────── */
  'soz-tuzi': [
    {
      title: '«So‘zning tuzi nimada?»',
      emoji: '🧂',
      text: 'Taom tuzsiz bemaza bo‘lganidek, so‘z ham o‘z o‘rnida qo‘llanmasa, ta’sirini yo‘qotadi. Anvar Boboyevning maqolasi so‘z qudrati va ommaviy axborot vositalaridagi xatolar haqida.',
      quote: { text: 'So‘z bilan ilon inidan, pichoq qinidan chiqadi.', by: 'Xalq naqli' },
      cards: [
        { e: '⚛️', t: 'So‘z qudrati', d: 'Abdulla Qahhor: «Adabiyot atomdan kuchli».' },
        { e: '🍞', t: 'E’zoz', d: 'Nonni yerdan olib, o‘pib, ko‘zga surtamiz — tilni ham shunday e’zozlash kerak.' },
        { e: '📺', t: 'Muammo', d: 'Matbuot, teleradio va anjumanlarda qo‘pol xatolar ko‘paygan.' },
      ],
    },
    {
      title: '«Har» so‘zi bilan bog‘liq xato',
      emoji: '⚠️',
      text: 'Muallifning aytishicha, eng ko‘p uchraydigan jiddiy xato — «har» va sonlarni noto‘g‘ri joyga qo‘yish. «Har» yoki son qaysi so‘zga tegishli bo‘lsa, o‘sha so‘zning yonida turishi kerak.',
      compare: {
        rows: [
          { bad: 'har bir prezidentning farmoni', good: 'prezidentning har bir farmoni', why: 'Prezident bitta, farmonlar ko‘p.' },
          { bad: 'to‘rtta prezidentning qarori', good: 'prezidentning to‘rtta qarori', why: 'To‘rtta — qarorlar soni.' },
          { bad: 'har ikkisi', good: 'ikkovi / har biri' },
          { bad: 'haftaning har payshanba kuni', good: 'har payshanba' },
        ],
      },
    },
    {
      title: 'Ortiqcha va noto‘g‘ri qo‘shimchalar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'ilm egallashga bo‘lgan intilish', good: 'ilm egallashga intilish', why: 'Ortiqcha «bo‘lgan».' },
          { bad: 'borganliklari, borishlik', good: 'borgani, borish', why: 'Ortiqcha -lik.' },
          { bad: 'bejizga, hozirda', good: 'bejiz, hozir' },
          { bad: 'haqiqatdan', good: 'haqiqatan', why: 'Xuddi ma’nan, jismonan, rasman kabi.' },
          { bad: 'barchalarimiz', good: 'hammamiz', why: '«Barcha»ga -lar qo‘shilmaydi.' },
          { bad: 'o‘qinilgan, aytinilgan', good: 'o‘qilgan, aytilgan', why: 'Majhul nisbat bir marta yasaladi.' },
          { bad: 'ilojisi yo‘q', good: 'iloji yo‘q', why: 'Ortiqcha -si.' },
          { bad: 'O‘nta talaba keldilar.', good: 'O‘nta talaba keldi.' },
        ],
      },
      memo: { e: '🌡️', t: 'Iliq yoki issiq?', d: 'Issiqlik daraja bilan o‘lchanadi: 40 daraja issiq. «Iliq» esa nisbiy tushuncha: iliq suv, iliq so‘z — uni daraja bilan aytib bo‘lmaydi.' },
    },
    {
      title: 'Matndagi iboralar (3.1)',
      emoji: '🎭',
      sents: {
        items: [
          { s: 'Ommaviy axborot vositalarida xato gapirish {rasm bo‘lib|odatga aylanib} qoldi.' },
          { s: 'Bunday gaplar tilni {quyushqondan chiqaradi|me’yordan chiqaradi}.' },
          { s: 'Noto‘g‘ri jumlani eshitib, {ensam qotdi|g‘ashim keldi}.' },
          { s: 'Birovni {yerga urish|qattiq kamsitish} — madaniyatsizlik.' },
          { s: '{Farosati oqsagan|tez fahmlay olmaydigan} odam so‘zni o‘rinsiz ishlatadi.' },
        ],
      },
    },
    {
      title: 'Asosiy va yordamchi fikr (3.2)',
      emoji: '🌳',
      tree: {
        root: 'Matndagi fikrlar',
        branches: [
          { e: '⭐', t: 'Asosiy fikr', d: 'Muallif nimani isbotlamoqchi?', ex: ['Til qoidalariga amal qilmaslik — unga hurmatsizlik.', 'OAVda tilni buzib ishlatish mumkin emas.'] },
          { e: '➕', t: 'Yordamchi fikr', d: 'Asosiy fikrni tushuntiradi, misol beradi.', ex: ['Odamlar nonni tabarruk bilib e’zozlaydi.', 'Fizikada issiqlik va sovuqlik aniq farqlanadi.'] },
        ],
      },
      memo: { d: 'Yordamchi fikrni olib tashlasangiz, matn quruqlashadi. Asosiy fikrni olib tashlasangiz, matn ma’nosiz bo‘lib qoladi.' },
    },
    {
      title: 'So‘zlar tuzilishiga ko‘ra (3.3)',
      emoji: '🧱',
      text: 'Tuzilishiga ko‘ra so‘zlar to‘rt turga bo‘linadi:',
      tree: {
        root: 'So‘zning tuzilishi',
        branches: [
          { e: '1️⃣', t: 'Sodda', d: 'Bitta asosdan iborat (qo‘shimcha olishi mumkin).', ex: ['keltirmoq', 'tinchlantirmoq', 'kishi'] },
          { e: '🔗', t: 'Qo‘shma', d: 'Ikki asos birikib, bitta ma’no bildiradi.', ex: ['shumxabar', 'hech kim', 'har xil', 'qabul qilmoq'] },
          { e: '👥', t: 'Juft', d: 'Ikki so‘z juftlashadi, chiziqcha bilan yoziladi.', ex: ['ob-havo', 'gazeta-jurnal', 'bo‘lar-bo‘lmas'] },
          { e: '🔁', t: 'Takroriy', d: 'Bir so‘z takrorlanadi.', ex: ['kunda-kunora', 'shirin-shirin'] },
        ],
      },
    },
    {
      title: 'Bitta so‘zdan to‘rt xil (3.4)',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'shirin', l: 'sodda' }], eq: 'shirin' },
          { parts: [{ t: 'shirin', c: 'rose' }, { t: 'so‘z', l: 'qo‘shma', c: 'rose' }], eq: 'shirinso‘z' },
          { parts: [{ t: 'shirin', c: 'firuza' }, { t: '-achchiq', l: 'juft', c: 'firuza' }], eq: 'shirin-achchiq' },
          { parts: [{ t: 'shirin', c: 'amber' }, { t: '-shirin', l: 'takroriy', c: 'amber' }], eq: 'shirin-shirin' },
        ],
      },
      sents: {
        title: 'Gapda',
        items: [
          { s: 'Bu kuy sizni bolalikning {shirin|sodda} xotiralariga qaytaradi.' },
          { s: 'Buvim juda {shirinso‘z|qo‘shma} inson.' },
          { s: 'Hayotning {shirin-achchiq|juft} kunlarini birga o‘tkazdik.' },
          { s: 'Bolajon {shirin-shirin|takroriy} gapiradi.' },
          { s: 'Qo‘shnimiz bilan {qo‘ni-qo‘shni|juft} bo‘lib yashaymiz.' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Uslubiy g‘alizlik ───────────── */
  'uslubiy-galizlik': [
    {
      title: 'Uslubiy g‘alizlik nima?',
      emoji: '🧩',
      text: 'Gapdagi har bir so‘zning o‘z o‘rni bor. So‘z noto‘g‘ri joyga qo‘yilsa, gap qo‘pol (g‘aliz) eshitiladi yoki ma’no buziladi.',
      rule: 'Gapda so‘zni o‘z o‘rnida qo‘llay olmaslik uslubiy g‘alizlikni keltirib chiqaradi.',
      compare: {
        labels: ['G‘aliz jumla', 'Ravon jumla'],
        rows: [{ bad: 'Rahbarning qarorlari qanday ichki muhitga ta’sir ko‘rsatmoqda?', good: 'Rahbarning qarorlari ichki muhitga qanday ta’sir ko‘rsatmoqda?' }],
      },
      memo: { e: '🧲', d: 'Oltin qoida: so‘z o‘zi bog‘langan so‘zning yonida tursin. «Qanday» — «ta’sir ko‘rsatmoq»qa tegishli, demak, uning yonida.' },
    },
    {
      title: 'So‘z o‘z «egasi» yonida',
      emoji: '🧲',
      sents: {
        items: [
          { s: 'Parazitlar bilan uy sharoitida {qanday kurashish|so‘roq + fe’l} mumkin?' },
          { s: 'Binoni {hujjatsiz qurish|hol + fe’l} noqonuniy hisoblanadi.' },
          { s: 'Maktabda {diplomsiz dars berish|hol + fe’l} taqiqlangan.' },
          { s: '{Kengashning to‘rtta qarori|son + ot} bajarilmay qolgan edi.' },
        ],
      },
    },
    {
      title: 'Xatoni toping (3.7–3.8)',
      emoji: '🔍',
      compare: {
        rows: [
          { bad: 'Parazitlar bilan qanday uy sharoitida kurashish mumkin?', good: 'Parazitlar bilan uy sharoitida qanday kurashish mumkin?' },
          { bad: 'Hujjatsiz binoni qurish noqonuniy.', good: 'Binoni hujjatsiz qurish noqonuniy.', why: 'Bino hujjatsiz emas, qurish hujjatsiz.' },
          { bad: 'Qanday o‘qitish metodlaridan foydalanmoqdasiz?', good: 'O‘qitishning qanday metodlaridan foydalanmoqdasiz?' },
          { bad: 'Uchta darvozabonning xatosi qimmatga tushdi.', good: 'Darvozabonning uchta xatosi qimmatga tushdi.' },
          { bad: 'O‘zgarishlar jadal iqtisodiyotga ta’sir qiladi.', good: 'O‘zgarishlar iqtisodiyotga jadal ta’sir qiladi.' },
          { bad: 'Jamoaga har bir raisning gapi malol kelmasdi.', good: 'Jamoaga raisning har bir gapi malol kelmasdi.' },
        ],
      },
      memo: { e: '✅', d: '«Mahalla raisi kim nima deganini birma-bir so‘rab chiqdi» — bu gap to‘g‘ri tuzilgan.' },
    },
    {
      title: 'Tahrir qilamiz (3.9)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Diplomsiz maktabda dars berish taqiqlangan.', good: 'Maktabda diplomsiz dars berish taqiqlangan.' },
          { bad: 'Bu yerda ruxsatsiz mahsulotlarni sotish qonunbuzarlik.', good: 'Bu yerda mahsulotlarni ruxsatsiz sotish qonunbuzarlik.' },
          { bad: 'To‘rtta kengashning qarori bajarilmagan.', good: 'Kengashning to‘rtta qarori bajarilmagan.' },
          { bad: 'O‘n beshta mehmonlar keldi.', good: 'O‘n beshta mehmon keldi.' },
          { bad: '...bajarishning ilojisi yo‘q.', good: '...bajarishning iloji yo‘q.' },
        ],
      },
    },
    {
      title: 'Kulgili xatolar',
      emoji: '😄',
      text: 'So‘z tartibi buzilsa, ba’zan gap kulgili ma’no oladi:',
      compare: {
        labels: ['Nima deyildi', 'Nima demoqchi edi'],
        plain: true,
        rows: [
          { bad: 'Issiq bolalarga ovqat tarqatildi.', good: 'Bolalarga issiq ovqat tarqatildi.' },
          { bad: 'Yangi o‘quvchilar uchun parta keltirildi.', good: 'O‘quvchilar uchun yangi parta keltirildi.' },
          { bad: 'Shirin buvimning pishiriqlari.', good: 'Buvimning shirin pishiriqlari.' },
        ],
      },
      memo: { d: 'Gapni yozib bo‘lgach, ovoz chiqarib o‘qing: qulog‘ingiz g‘alizlikni darhol sezadi.' },
    },
    {
      title: '«Til posboni» (3.6)',
      emoji: '🛡️',
      text: 'Ko‘cha yozuvlari, reklama bannerlari, ommaviy axborot vositalarida tilimiz qoidalari buzilgan o‘rinlarni topib, to‘g‘ri shaklini taklif qiling.',
      steps: [
        { e: '👀', t: 'Kuzating', d: 'Do‘kon peshtaxtasi, e’lon, reklama, televizordagi yozuv.' },
        { e: '📝', t: 'Yozib oling', d: 'Xato qanday yozilgan bo‘lsa, shunday.' },
        { e: '✅', t: 'To‘g‘rilang', d: 'Qoidaga tayangan holda to‘g‘ri shaklini yozing.' },
        { e: '💡', t: 'Tavsiya bering', d: 'Bunday xato takrorlanmasligi uchun nima qilish kerak?' },
      ],
    },
    {
      title: 'Muharrir kim? (3.10)',
      emoji: '🧑‍💼',
      text: 'Muharrir — matnni tahrir qiluvchi, uni xatolardan tozalab, ravon qiluvchi mutaxassis.',
      cards: [
        { e: '📚', t: 'Savodli', d: 'Imlo, tinish belgisi, uslubni mukammal biladi.' },
        { e: '🔍', t: 'Diqqatli', d: 'Kichik xatoni ham ko‘radi.' },
        { e: '⚖️', t: 'Xolis', d: 'Muallif fikrini o‘zgartirmay, faqat shaklini yaxshilaydi.' },
      ],
      memo: { d: 'Ona tilini yaxshi bilgan o‘quvchi boshqa fanlarni ham oson o‘zlashtiradi: masala shartini, darslik matnini to‘g‘ri tushunadi.' },
    },
  ],

  /* ───────────── 3-dars. Dunyo tillari va sun’iy tillar ───────────── */
  'suniy-tillar': [
    {
      title: 'Nega dunyoda tillar ko‘p? (3.12)',
      emoji: '🌍',
      text: 'Temur va Oydinoy so‘raydi: «Nima uchun insonlar bitta tilda gaplashishmaydi?» Javob tarix va geografiyada.',
      cards: [
        { e: '🗺️', t: 'Turli hudud', d: 'Xalqlar bir-biridan uzoqda, alohida rivojlangan.' },
        { e: '🏺', t: 'Turli madaniyat', d: 'Har xalqning tarixi va turmush tarzi o‘ziga xos.' },
        { e: '🌱', t: 'Til o‘zgaradi', d: 'Vaqt o‘tishi bilan bir tildan bir necha til paydo bo‘ladi.' },
      ],
      facts: [
        { n: '7000+', l: 'tirik til bor (taxminan)' },
        { n: '300+', l: 'sun’iy til loyihasi' },
      ],
    },
    {
      title: 'Audiomatn: «Sun’iy tillar» (3.13)',
      emoji: '🎧',
      audio: A8['suniy-tillar'],
      text: 'Sun’iy til — tabiiy ravishda shakllanmagan, balki odamlar tomonidan ataylab yaratilgan til. Globallashuv kuchaygan sari hamma uchun umumiy yordamchi til yaratishga intilish ham kuchaygan.',
      steps: [
        { e: '🎵', t: 'Solresol', d: 'Musiqa notalari (do, re, mi, fa, sol, lya, si) asosida yaratilgan.' },
        { e: '📘', t: 'Volapyuk', d: 'XIX asr oxirida nemis ruhoniysi Yoxann Shleyer asos solgan.' },
        { e: '💚', t: 'Esperanto', d: '1887-yilda polshalik shifokor L. Zamenhof yaratgan. Nomi «umidvor» degani.' },
      ],
      memo: { d: 'Bu tillarning umumiy maqsadi bitta: xalqaro yordamchi til yaratish.' },
    },
    {
      title: 'Nega sun’iy tillar keng tarqalmadi?',
      emoji: '🤔',
      text: 'Universal glot, oksidental, noval, interlingva kabi loyihalar ham omma tiliga aylanmadi. Sabablari:',
      compare: {
        plain: true,
        labels: ['Tabiiy til', 'Sun’iy til'],
        rows: [
          { bad: 'Ming yillik tarixi bor', good: 'Bir kishi yoki guruh yaratgan' },
          { bad: 'Madaniyat, adabiyot, qo‘shiqlar bor', good: 'Madaniy merosi deyarli yo‘q' },
          { bad: 'Millionlab ona tili sifatida gapiradi', good: 'Ona tili sifatida deyarli hech kim gapirmaydi' },
          { bad: 'Jonli, tabiiy rivojlanadi', good: 'Ishlatilgan sari sun’iyligi seziladi' },
        ],
      },
    },
    {
      title: 'Til turlari (3.15)',
      emoji: '🗂️',
      tree: {
        root: 'Til jamiyatda qanday vazifa bajaradi?',
        branches: [
          { e: '🏳️', t: 'Milliy til', d: 'Muayyan xalqning umumiy aloqa vositasi.', ex: ['o‘zbek tili — o‘zbeklar uchun'] },
          { e: '🏛️', t: 'Davlat tili', d: 'Mamlakatda ish yuritish uchun rasmiy belgilangan.', ex: ['O‘zbekistonda — o‘zbek tili'] },
          { e: '🌐', t: 'Dunyo tili', d: 'Keng tarqalgan, xalqaro muloqot tili.', ex: ['ingliz', 'ispan', 'arab'] },
          { e: '🧪', t: 'Sun’iy til', d: 'Tabiiy tillar o‘rnida qo‘llanadigan yordamchi til.', ex: ['esperanto'] },
          { e: '✈️', t: 'Chet tili', d: 'Ona tili bo‘lmagan, o‘rganiladigan til.', ex: ['maktabda o‘rganiladigan ingliz tili'] },
        ],
      },
    },
    {
      title: 'Gaplarda til turlari',
      emoji: '🗣️',
      sents: {
        items: [
          { s: 'O‘zbek tili — O‘zbekiston Respublikasining {davlat tili|davlat tili}.' },
          { s: 'Ingliz tili bugun eng keng tarqalgan {dunyo tillaridan|dunyo tili} biri.' },
          { s: 'Men uchun ingliz tili — {chet tili|chet tili}, o‘zbek tili — {ona tilim|milliy til}.' },
          { s: '{Esperanto|sun’iy til} tilida dunyo bo‘ylab bir necha yuz ming kishi gaplasha oladi.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. Umumlashtiruvchi so‘z ───────────── */
  umumlashtiruvchi: [
    {
      title: 'Imlo mashqi (3.17)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'taqazo', good: 'taqozo' },
          { bad: 'unitilib', good: 'unutilib' },
          { bad: 'tatqiqot', good: 'tadqiqot' },
          { bad: 'kulguli', good: 'kulgili' },
          { bad: 'taxalus', good: 'taxallus' },
        ],
      },
    },
    {
      title: 'Uyushiq bo‘laklar (3.19)',
      emoji: '🧺',
      text: 'Bir xil so‘roqqa javob bo‘lib, bitta so‘zga bog‘langan bo‘laklar uyushiq bo‘laklar deyiladi. Ular sanash ohangi, vergul yoki bog‘lovchi bilan bog‘lanadi.',
      sents: {
        items: [
          { s: '{Solresol|uyushiq}, {volapyuk|uyushiq} va {esperanto|uyushiq} tillari umumiy jihatlarga ega.', d: 'Qanday tillar? — uyushiq aniqlovchilar.' },
          { s: 'Bog‘da {olcha|uyushiq}, {gilos|uyushiq}, {olma|uyushiq} pishdi.', d: 'Nima pishdi? — uyushiq egalar.' },
        ],
      },
    },
    {
      title: 'Umumlashtiruvchi so‘z',
      emoji: '🎒',
      text: 'Uyushiq bo‘laklarni bitta «xalta»ga solib, umumiy nom beradigan so‘z bor: hamma, barcha, bari, hech kim, hech narsa, hamma yer...',
      rule: 'Umumlashtiruvchi so‘z uyushiq bo‘laklar ma’nosini jamlab keladi. Bunday so‘zlar uyushiq bo‘laklardan oldin kelsa, ikki nuqta (:), keyin kelsa, tire (—) bilan ajratiladi.',
      morph: {
        title: 'Ikki xil tartib',
        items: [
          { parts: [{ t: 'Barchamiz', l: 'umumlashtiruvchi', c: 'blue' }, { t: ':', l: 'ikki nuqta', c: 'rose' }, { t: 'o‘zbek, qirg‘iz, qozoq...', l: 'uyushiq', c: 'firuza' }] },
          { parts: [{ t: 'O‘zbek, qirg‘iz, qozoq...', l: 'uyushiq', c: 'firuza' }, { t: '—', l: 'tire', c: 'rose' }, { t: 'barchamiz', l: 'umumlashtiruvchi', c: 'blue' }] },
        ],
      },
      memo: { e: '🧠', d: 'Eslab qolish: avval «xalta», keyin narsalar — ikki nuqta (:) xaltani ochadi. Avval narsalar, keyin «xalta» — tire (—) ularni yig‘adi.' },
    },
    {
      title: 'Gaplarda: ikki nuqta yoki tire (3.20)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Issiq bilan sovuq, qor bilan yomg‘ir, suv bilan havo {—|tire} {bularning bari|umumlashtiruvchi} tabiat kuchlaridir.' },
          { s: 'Bog‘da {turli mevalar|umumlashtiruvchi}{:|ikki nuqta} olcha, gilos, olma pishdi.' },
          { s: 'Anorxon, Ergash, Sodiq {—|tire} {uchovi|umumlashtiruvchi} har tomonga jo‘nadi.' },
          { s: '{Hech narsa|umumlashtiruvchi}{:|ikki nuqta} na musiqa, na ashula, na o‘yinlar uni ovuta olmasdi.' },
        ],
      },
    },
    {
      title: 'Umumlashtiruvchi so‘z gap o‘rtasida',
      emoji: '🧷',
      text: 'Agar umumlashtiruvchi so‘z oldin kelib, uyushiq bo‘laklardan keyin gap davom etsa, uyushiq bo‘laklardan keyin tire qo‘yiladi:',
      sents: {
        items: [
          { s: '{Odamlar|umumlashtiruvchi}: erkaklar, ayollar va bolalar — shod-xurram.' },
          { s: '{Hamma narsani|umumlashtiruvchi}: konvertni ham, oq qog‘ozni ham — ko‘zdan kechirdi.' },
        ],
      },
      memo: { d: 'Sxema: Umumlashtiruvchi so‘z : uyushiq, uyushiq, uyushiq — gapning davomi.' },
    },
    {
      title: 'Gap tuzamiz (3.21)',
      emoji: '✍️',
      text: 'Umumlashtiruvchi so‘zlar: go‘zalliklar, mutaxassis-olimlar, hamma yer, bari, hech qachon, bog‘lar.',
      sents: {
        title: 'Namunalar',
        items: [
          { s: '{Hamma yer|umumlashtiruvchi}: ko‘chalar, bog‘lar, maydonlar bayramona bezatildi.' },
          { s: 'Geologlar, gidrologlar, geodezistlar {—|tire} {mutaxassis-olimlar|umumlashtiruvchi} yetib kelishdi.' },
          { s: 'Kitob, daftar, qalam {—|tire} {bari|umumlashtiruvchi} sumkamda.' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. Diagramma. «Tavsif» va «tasvir» ───────────── */
  'tavsif-tasvir': [
    {
      title: 'Munozara: bitta dunyo tili (3.22)',
      emoji: '🎙️',
      text: 'Ikki guruhga bo‘linib, fikrlaringizni dalillang. Tayyorlanish uchun 3 daqiqa.',
      compare: {
        plain: true,
        labels: ['1-guruh', '2-guruh'],
        rows: [
          { bad: 'Hamma bitta tilda gaplashsa, taraqqiyot tezlashadi.', good: 'Bu mumkin emas: tamaddun sekinlashadi, madaniyatlar yo‘qoladi.' },
          { bad: 'Dalil: tarjimaga vaqt va pul ketmaydi.', good: 'Dalil: har bir tilda xalqning tarixi va donoligi saqlanadi.' },
        ],
      },
    },
    {
      title: 'Tinish belgilarini tekshiramiz (3.23)',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'O‘zbeklar orasida {insoniy fazilatlar|umumlashtiruvchi}{:|ikki nuqta} do‘stlik, mehr-oqibat, odamgarchilik ulug‘lanib kelgan.' },
          { s: 'Yig‘ilishda {hech kim|umumlashtiruvchi} {—|tire} na Ulug‘bek, na Muhammadali bu haqda gapirmadi.' },
          { s: 'Na qor, na yomg‘ir, na to‘fon {—|tire} {hech narsa|umumlashtiruvchi} dovyuraklarni qo‘rqitmadi.' },
        ],
      },
      memo: { d: 'Diqqat: darslikdagi «Yig‘ilishda hech kim — na Ulug‘bek, na Muhammadali bu haqda gapirdi» gapida «hech kim» bo‘lgani uchun fe’l inkorda bo‘lishi to‘g‘riroq: «gapirmadi».' },
    },
    {
      title: 'Eng ko‘p so‘zlashiladigan tillar (2025)',
      emoji: '📊',
      text: 'Darslikdagi diagramma (Ethnologue ma’lumoti asosida) tillarni so‘zlashuvchilar soni bo‘yicha tartiblaydi:',
      steps: [
        { e: '1', t: 'Ingliz tili' },
        { e: '2', t: 'Mandarin (xitoy) tili' },
        { e: '3', t: 'Hind tili' },
        { e: '4', t: 'Ispan tili' },
        { e: '5', t: 'Arab tili' },
        { e: '…', t: 'Fransuz, bengal, portugal, rus, indonez tillari' },
      ],
      memo: { e: '🗣️', t: 'O‘zbek tili', d: 'Diagrammada o‘zbek tili 58-o‘rinda ko‘rsatilgan.' },
    },
    {
      title: 'Diagrammadan xulosa (3.24)',
      emoji: '🧮',
      text: 'Har bir xulosani diagrammadagi o‘rin va raqam bilan tekshiramiz. To‘g‘ri xulosa tuzish formulasi:',
      morph: {
        items: [
          { parts: [{ t: 'Manba', l: 'Ethnologue (2025)', c: 'slate' }, { t: 'Raqam', l: 'aniq ko‘rsatkich', c: 'blue' }, { t: 'Taqqoslash', l: 'ko‘proq / kamroq', c: 'amber' }], eq: 'Asosli xulosa' },
        ],
      },
      sents: {
        title: 'Xulosa namunasi',
        items: [
          { s: '{Diagrammaga ko‘ra|manba}, ispan tilida bengal tilidagidan {ko‘proq|taqqoslash} kishi gaplashadi.' },
          { s: 'Hind tilidan {1 milliarddan|raqam} ortiq kishi foydalanadimi — buni diagrammadagi raqam bilan tekshirish kerak.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «tavsif» va «tasvir»',
      emoji: '🧳',
      text: 'Alibek Rustamov bu ikki so‘z ko‘pincha aralashtirilishini, aslida ular orasida ma’no farqi borligini tushuntiradi.',
      compare: {
        plain: true,
        labels: ['Tavsif', 'Tasvir'],
        rows: [
          { bad: 'Narsa belgilarining og‘zaki yoki yozma bayoni', good: 'Surat, shakl, rasm yoki sxema' },
          { bad: 'Natijada tushuncha hosil bo‘ladi', good: 'Natijada tasavvur vujudga keladi' },
          { bad: 'Mashina tuzilishini so‘z bilan bayon qilish', good: 'Shu mashinaning rasmi yoki chizmasi' },
        ],
      },
      rule: '«Tasvir» so‘zi «tavsif» o‘rnida faqat badiiy bayonga nisbatan qo‘llanishi mumkin: «parovoz pishqirib kelmoqda» — bu badiiy tasvir.',
    },
    {
      title: 'Gaplarda: tavsif yoki tasvir?',
      emoji: '🖼️',
      sents: {
        items: [
          { s: 'Kitob oxirida qurilmaning texnik {tavsifi|tavsif} berilgan.' },
          { s: 'Rassom tog‘ manzarasining go‘zal {tasvirini|tasvir} chizdi.' },
          { s: 'Yozuvchi bahor tongini shunday {tasvirlaydiki|badiiy tasvir}, ko‘z oldimizda jonlanadi.' },
          { s: 'Ish e’lonida lavozimning {tavsifi|tavsif} ko‘rsatilgan.' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Fakt va fikr ───────────── */
  'fakt-fikr': [
    {
      title: 'Fakt va fikr',
      emoji: '⚖️',
      text: 'Matnni o‘qiganda qaysi gap isbotlangan haqiqat, qaysi biri muallifning shaxsiy qarashi ekanini ajrata bilish kerak. Bu — tanqidiy o‘qishning asosi.',
      tree: {
        root: 'Hukm turlari',
        branches: [
          { e: '📏', t: 'Fakt', d: 'Isbotlangan, hamma tomonidan tan olingan hukm. Tekshirsa bo‘ladi.', ex: ['Esperantoni polshalik shifokor yaratgan.', 'Sun’iy til loyihalari 300 dan oshgan.'] },
          { e: '💭', t: 'Fikr', d: 'Shaxsiy qarash, subyektiv munosabat. Bahslashsa bo‘ladi.', ex: ['Solresol — eng yoqimli til.', 'Sun’iy tillar tamaddunni yuksaltiradi.'] },
        ],
      },
    },
    {
      title: 'Fikrni qaysi so‘zlar ko‘rsatadi?',
      emoji: '🕵️',
      sents: {
        items: [
          { s: 'Solresol — {eng yoqimli|baho}, insonlarni o‘ziga tortuvchi til.' },
          { s: 'Sun’iy tillar insoniyat tamaddunini {yanada yuksaltiradi|bashorat}.' },
          { s: '{Menimcha|shaxsiy munosabat}, o‘zbek tili eng ohangdor tillardan biri.' },
          { s: 'Rivojlangan davlatlar o‘z tilini butun dunyoga {tarqatmoqchi bo‘ladi|taxmin}.' },
        ],
      },
      memo: { d: 'Fikr belgilari: eng, juda, zo‘r, yomon, menimcha, nazarimda, kerak, bo‘lsa kerak, shubhasiz...' },
    },
    {
      title: 'Fakt yoki fikr? (3.26)',
      emoji: '🧪',
      compare: {
        plain: true,
        labels: ['Fakt', 'Fikr'],
        rows: [
          { bad: 'Sun’iy til loyihalari uch yuzdan oshgan.', good: 'Sun’iy tillar tamaddunni yanada yuksaltiradi.' },
          { bad: 'Esperanto loyihasini polshalik shifokor taklif etgan.', good: 'Solresol — eng yoqimli til loyihasi.' },
          { bad: 'Volapyukka 1880-yili Yoxann Shleyer asos solgan.', good: 'Rivojlangan davlatlar tilini dunyoga tarqatmoqchi.' },
        ],
      },
    },
    {
      title: 'Yanglish qo‘llanadigan juftliklar (3.27)',
      emoji: '👯',
      morph: {
        items: [
          { parts: [{ t: 'tavsif', c: 'blue' }, { t: 'tasvir', c: 'rose' }], d: 'bayon — rasm' },
          { parts: [{ t: 'iliq', c: 'blue' }, { t: 'issiq', c: 'rose' }], d: 'nisbiy — daraja bilan o‘lchanadi' },
          { parts: [{ t: 'asr', c: 'blue' }, { t: 'asir', c: 'rose' }], d: 'yuz yil — tutqun' },
          { parts: [{ t: 'xayol', c: 'blue' }, { t: 'hayol', c: 'rose' }], d: 'fikr, o‘y — hayo, uyat' },
        ],
      },
    },
    {
      title: 'Tilimizdan o‘tgan so‘zlar',
      emoji: '🏺',
      text: 'Eshqobil Shukur rus tilida ishlatiladigan ayrim so‘zlarning asli turkiy ekanini qadimiy manbalar bilan isbotlaydi:',
      cards: [
        { e: '🧱', t: 'kirpich', d: 'Koshg‘ariy «Devonu lug‘otit-turk»: «Kerpich — g‘isht. Bishig‘ kerpich — pishiq g‘isht».' },
        { e: '📦', t: 'tovar', d: 'Yusuf Xos Hojib «Qutadg‘u bilig»: tavar — mol, mahsulot.' },
        { e: '🫒', t: 'jir', d: '«Yog‘, moy» ma’nosida; Koshg‘ariy lug‘atida qayd etilgan.' },
        { e: '📣', t: 'ura', d: 'Koshg‘ariyda «uri» — tovush, baqiriq, faryod.' },
      ],
    },
    {
      title: 'Muallif qanday dalillaydi?',
      emoji: '🔬',
      text: 'Ilmiy-ommabop matnda fikr manba (lug‘at, asar, olim) keltirib dalillanadi.',
      steps: [
        { e: '💭', t: 'Fikr', d: '«Kirpich» so‘zi turkiy.' },
        { e: '📚', t: 'Manba', d: 'Koshg‘ariy lug‘ati (XI asr), Navoiy asarlari.' },
        { e: '❌', t: 'Rad etish', d: '«Kir + bish» degan taxmin asossiz: Koshg‘ariyda «kir» — «iflos» ma’nosida.' },
        { e: '✅', t: 'Xulosa', d: 'So‘zning turkiy ekani quruq gap emas, aniq manbaga asoslangan.' },
      ],
    },
  ],

  /* ───────────── 7-dars. Shaklan inkor, mazmunan tasdiq ───────────── */
  'inkor-tasdiq': [
    {
      title: 'Jir, moy, yog‘ (3.30)',
      emoji: '🫒',
      text: 'Ma’nosi yaqin so‘zlarning har biri o‘z o‘rnida ishlatiladi:',
      sents: {
        items: [
          { s: 'Mol boqqanning barmog‘idan {yog‘|yog‘} tomar.' },
          { s: 'Bobom qo‘y {yog‘ida|yog‘} osh damladilar.' },
          { s: 'Ukajon, do‘stingizga hech {jir|ibora} bitmadi.' },
          { s: 'Qozonga zig‘ir {moyi|moy} quyildi.' },
          { s: 'Zaytun {moyi|moy} ko‘plab kasalliklarga foydali.' },
        ],
      },
      memo: { d: 'Odatda: hayvondan olingani — yog‘, o‘simlikdan olingani — moy. «Jir» esa ko‘proq ibora ichida: «jir bitmadi» — foyda chiqmadi.' },
    },
    {
      title: 'Imlo (3.31)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'universetit', good: 'universitet' },
          { bad: 'namoyonda', good: 'namoyanda' },
          { bad: 'qadiriyat', good: 'qadriyat' },
          { bad: 'uyg‘in', good: 'uyg‘un' },
          { bad: 'zahira', good: 'zaxira' },
        ],
      },
    },
    {
      title: 'O‘zbek tilidan o‘tgan so‘zlar (3.32–3.33)',
      emoji: '✈️',
      cards: [
        { e: '🧺', t: 'utyug', d: '«Dazmol» ma’nosida boshqa tilga o‘tgan.' },
        { e: '🎩', t: 'qalpoq' },
        { e: '🍚', t: 'palov' },
        { e: '🤼', t: 'yonbosh', d: 'Milliy kurash atamasi.' },
      ],
      memo: { d: 'Boshqa tillarda aniq muqobili yo‘q o‘zbekcha so‘zlar ham bor: sovchi, choyxona, hashar, to‘yona...' },
    },
    {
      title: 'Bir gap — olti xil ma’no (3.34)',
      emoji: '🎚️',
      sents: {
        items: [
          { s: 'U «O‘tkan kunlar»ni {o‘qidi|tasdiq}.' },
          { s: 'U «O‘tkan kunlar»ni {bir o‘tirishda o‘qib qo‘ydi|kuchli tasdiq}.' },
          { s: 'U «O‘tkan kunlar»ni {o‘qimay qo‘ymadi|shaklan inkor, mazmunan tasdiq}.' },
          { s: 'U «O‘tkan kunlar»ni {o‘qiy olmadi|imkonsizlik}.' },
          { s: 'U «O‘tkan kunlar»ni {o‘qimadi|inkor}.' },
          { s: 'U «O‘tkan kunlar»ni {o‘qigani yo‘q|inkor}.' },
        ],
      },
    },
    {
      title: 'Shakl boshqa, mazmun boshqa',
      emoji: '🔄',
      rule: 'Ba’zan gapning inkor shakli orqali tasdiq yoki tasdiq shakli orqali inkor ma’nosi ifodalanadi. Bu ifoda ta’sirchanligini oshiradi.',
      tree: {
        root: 'Shakl ≠ mazmun',
        branches: [
          { e: '➖➕', t: 'Shaklan inkor, mazmunan tasdiq', d: 'Ikki inkor yoki ritorik so‘roq.', ex: ['ko‘rmay ketmaydi', 'yo‘q emas', 'Kim hurmat qilmaydi?!'] },
          { e: '➕➖', t: 'Shaklan tasdiq, mazmunan inkor', d: 'Ko‘pincha «kim», «nima» bilan ritorik so‘roq.', ex: ['Kim jur’at qila olardi?!', 'Bunga nima ham derdim?!'] },
        ],
      },
    },
    {
      title: 'Gaplarda: asl ma’nosi',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Gap', 'Asl ma’nosi'],
        rows: [
          { bad: 'U kelsa, do‘stini ko‘rmay ketmaydi.', good: 'Albatta ko‘rib ketadi. (tasdiq)' },
          { bad: 'O‘zbeklarda kim ota-onasini hurmat qilmaydi?!', good: 'Hamma hurmat qiladi. (tasdiq)' },
          { bad: 'Bu yerda kim yolg‘on gapirishga jazm qila olardi?!', good: 'Hech kim gapira olmaydi. (inkor)' },
          { bad: 'Uning qaytib kelish niyati yo‘q emas.', good: 'Qaytib kelish niyati bor. (tasdiq)' },
          { bad: 'Kech bo‘ldi, uyga qaytmaymizmi?', good: 'Uyga qaytaylik. (taklif)' },
          { bad: 'Bu daraxtni kesishga kim jur’at qila olardi?!', good: 'Hech kim kesa olmaydi. (inkor)' },
        ],
      },
      memo: { d: 'Ritorik so‘roq javob kutmaydi — u fikrni kuchaytiradi. Oxirida ko‘pincha «?!» belgisi qo‘yiladi.' },
    },
    {
      title: 'So‘z o‘yinlari (3.37–3.39)',
      emoji: '🎲',
      cards: [
        { e: '🔤', t: 'BANDARGOH', d: 'Harflar o‘rnini almashtirmay so‘zlar toping: band, bandar, dar, gox...' },
        { e: '✋', t: 'BESHQO‘L', d: 'besh, qo‘l, eshq...' },
        { e: '☯️', t: 'Zid ma’no', d: 'yaxshi-yomon, oq-qora, baland-past — antonim. ota-ona esa antonim emas.' },
      ],
    },
  ],

  /* ───────────── Chorak bo‘yicha mustahkamlash ───────────── */
  'mustahkamlash-1': [
    {
      title: 'Chorak xaritasi',
      emoji: '🗺️',
      text: 'Chorak davomida o‘rgangan mavzularimizni bir joyga yig‘amiz:',
      tree: {
        root: 'I chorak',
        branches: [
          { e: '🧩', t: 'So‘z va qo‘shimcha', ex: ['so‘z tarkibi', 'egalik', 'imlo'] },
          { e: '🌗', t: 'So‘z ma’nosi', ex: ['o‘z / ko‘chma', 'sinonim'] },
          { e: '📝', t: 'Matn', ex: ['dalillash', 'asosiy fikr', 'fakt / fikr'] },
          { e: '✒️', t: 'Gap va tinish', ex: ['umumlashtiruvchi so‘z', 'inkor / tasdiq'] },
        ],
      },
    },
    {
      title: '1. Qo‘shimchalardagi xatolar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'daraxtni yaprog‘i', good: 'daraxtning yaprog‘i' },
          { bad: 'xonani eshigi', good: 'xonaning eshigi' },
          { bad: 'so‘ngi daqiqa', good: 'so‘nggi daqiqa' },
          { bad: 'hovlilarni tozalandi', good: 'hovlilar tozalandi' },
          { bad: 'do‘ppi tikgani kelmoq', good: 'do‘ppi tikkani kelmoq' },
          { bad: 'olovni yoqgach', good: 'olovni yoqqach' },
          { bad: 'yumshoqgina yostiq', good: 'yumshoqqina yostiq' },
          { bad: 'to‘rt nafar nomzodlar', good: 'to‘rt nafar nomzod' },
          { bad: 'butun sinf o‘qidilar', good: 'butun sinf o‘qidi' },
          { bad: 'xatni yozilishi', good: 'xatning yozilishi' },
        ],
      },
    },
    {
      title: '2. O‘z va ko‘chma ma’no',
      emoji: '🌗',
      sents: {
        items: [
          { s: 'Kinoning {bosh|ko‘chma} qahramoni o‘z rolini ishonchli ijro etgan.' },
          { s: 'Abduqodirning {tomog‘iga bir narsa tiqildi|ko‘chma}, shekilli, gapira olmadi. (O. Umarbekov)' },
          { s: 'Balki ustoz Oybekdek {to‘lib|ko‘chma}, yozajaksan yangi bir doston... (A. Oripov)' },
          { s: '— Havo {ochilyapti|ko‘chma}-ku! (O. Yoqubov)' },
        ],
      },
    },
    {
      title: '3. Asosiy va yordamchi fikr',
      emoji: '🌳',
      text: '«Sabr-qanoat» haqidagi matndan:',
      tree: {
        root: 'Sabr-qanoat',
        branches: [
          { e: '⭐', t: 'Asosiy fikr', ex: ['Sabr-qanoat oilaviy hayotda muhim axloqiy qadriyat.'] },
          { e: '➕', t: 'Yordamchi fikr', ex: ['U qiyinchiliklarga bardosh berish, shukrona qilishni anglatadi.', 'Oilaning ichki muhitini sog‘lomlashtiradi.'] },
        ],
      },
    },
    {
      title: '4. Kelishikdagi uslubiy xatolar',
      emoji: '🧷',
      compare: {
        rows: [
          { bad: 'Asfalt yo‘lda mashinalar g‘iz-g‘iz o‘tib turardi.', good: 'Asfalt yo‘ldan mashinalar g‘iz-g‘iz o‘tib turardi.', why: '«Qayerdan o‘tadi?» — chiqish kelishigi.' },
          { bad: 'Ustozni yonida yur.', good: 'Ustozning yonida yur.' },
          { bad: 'Musobaqalar bahorga bo‘lib o‘tadi.', good: 'Musobaqalar bahorda bo‘lib o‘tadi.' },
          { bad: 'Dehqonlar erta bahorda to kuzgacha...', good: 'Dehqonlar erta bahordan to kuzgacha...', why: '-dan ... -gacha juftligi.' },
        ],
      },
    },
    {
      title: '5. Umumlashtiruvchi so‘z va tinish belgilari',
      emoji: '✒️',
      sents: {
        items: [
          { s: 'Umrzoq {hamma narsani|umumlashtiruvchi}{:|ikki nuqta} konvertni ham, oq qog‘ozni ham, pushtirang qog‘ozni ham ko‘rdi.' },
          { s: 'Yigit yuzini, bo‘ynini, ko‘kraklarini {—|tire} {barcha|umumlashtiruvchi} qoraygan joylarini yuvardi.' },
          { s: 'Oldin {mutaxassis-olimlar|umumlashtiruvchi}{:|ikki nuqta} geologlar, gidrogeologlar, geodezistlar keldilar.' },
        ],
      },
    },
    {
      title: '6. Inkor va tasdiq',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Shaklan inkor → mazmunan tasdiq', 'Shaklan tasdiq → mazmunan inkor'],
        rows: [
          { bad: 'U darsga kelmay qolmaydi.', good: 'Kim bunday ishni qila olardi?!' },
          { bad: 'Bu gapda jon yo‘q emas.', good: 'Bunga ham gap bo‘ldimi?!' },
          { bad: 'Kim Vatanini sevmaydi?!', good: 'Uni kim ham tushunardi?!' },
        ],
      },
    },
  ],
};
