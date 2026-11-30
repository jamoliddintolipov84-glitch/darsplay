/* 9-sinf Ona tili — V bo‘lim «Soha va kasblar» (darslik, 2025: 89–110-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D5 = {
  /* ───────────── 1-dars. Kasblar taraqqiyoti. Fonetik o‘zgarishlar ───────────── */
  'ot9-33': [
    {
      title: '«So‘nggi 50 yilda kasblar taraqqiyoti»',
      emoji: '⏳',
      text: 'Matn (Doston Israfilov tarjimasi) yarim asr ichida ish dunyosi qanday o‘zgarganini ko‘rsatadi.',
      steps: [
        { e: '1970', t: 'Barqarorlik', d: 'Bir umr bitta kasb, ishonchli ish joyi.' },
        { e: '1990', t: 'Raqamli davr', d: 'Kompyuter, raqamli savodxonlik; bir ishda uzoq qolmaslik.' },
        { e: '2000', t: 'Internet', d: 'Yangicha fikrlash, tez moslashish.' },
        { e: '2010', t: 'Frilanserlik', d: 'Erkin faoliyat, masofadan xizmat.' },
        { e: '2020', t: 'Masofaviy ish', d: 'Pandemiya ta’siri; bir umrda bir necha kasb.' },
      ],
    },
    {
      title: 'Frilanser va zamonaviy mutaxassis',
      emoji: '💻',
      rule: 'Frilanser — doimiy ish joyiga ega bo‘lmagan, vaqtini o‘zi belgilab, loyihalar asosida masofadan xizmat ko‘rsatuvchi mutaxassis.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['Afzalligi', 'Kamchiligi'],
        rows: [{ bad: 'Mustaqillik, vaqtni erkin taqsimlash', good: 'Doimiy daromad yo‘q, moliyaviy noaniqlik' }],
      },
      examples: ['moslashuvchanlik', 'yangilikka ochiqlik', 'o‘rganishga tayyorlik', 'raqamli savodxonlik', 'ko‘nikmalarni yangilash'],
    },
    {
      title: 'Fonetik o‘zgarishlar',
      emoji: '🔄',
      text: 'So‘zga qo‘shimcha qo‘shilganda tovush ortishi, tushishi yoki almashishi mumkin. Yozuvda bu o‘zgarish aks etadi.',
      tree: {
        root: 'Tovush o‘zgarishlari',
        branches: [
          { e: '➕', t: 'Ortish', ex: ['obro‘ + i → obro‘yi', 'o‘sha + da → o‘shanda', 'mavqe + i → mavqeyi'] },
          { e: '✂️', t: 'Tushish', ex: ['shahar + im → shahrim', 'qiyin + a → qiyna', 'o‘yin + a → o‘yna'] },
          { e: '🔁', t: 'Almashish', ex: ['yutuq + i → yutug‘i', 'tilak + im → tilagim'] },
        ],
      },
    },
    {
      title: 'k, q qachon almashadi?',
      emoji: '🔑',
      morph: {
        items: [
          { parts: [{ t: 'yurak', l: 'ko‘p bo‘g‘inli' }, { t: 'i', c: 'firuza' }], eq: 'yuragi' },
          { parts: [{ t: 'qishloq', l: 'ko‘p bo‘g‘inli' }, { t: 'i', c: 'firuza' }], eq: 'qishlog‘i' },
          { parts: [{ t: 'yuk', l: 'bir bo‘g‘inli' }, { t: 'i', c: 'firuza' }], eq: 'yuki' },
          { parts: [{ t: 'ko‘k', l: 'bir bo‘g‘inli' }, { t: 'i', c: 'firuza' }], eq: 'ko‘ki' },
        ],
      },
      memo: { d: 'Ko‘p bo‘g‘inli so‘z oxiridagi k, q unli bilan boshlanuvchi qo‘shimchadan oldin g, g‘ ga almashadi. Bir bo‘g‘inlida almashmaydi.' },
    },
  ],

  /* ───────────── 2-dars. Eskirgan so‘zlar ───────────── */
  'ot9-34': [
    {
      title: 'Eskirgan so‘zlar',
      emoji: '🏺',
      rule: 'Eskirgan so‘zlar — tilimizda ma’lum bir davrda qo‘llanib, hozirgi kunda iste’moldan chiqqan so‘zlar. Ular ikki guruhga ajratiladi: tarixiy so‘zlar (istorizmlar) — o‘zi ifodalaydigan tushunchasi bilan birga eskirgan so‘zlar; arxaik so‘zlar (arxaizmlar) — o‘zi eskirgan, ammo u ifodalagan tushuncha eskirmagan so‘zlar.',
      tree: {
        root: 'Eskirgan so‘zlar',
        branches: [
          { e: '🏛️', t: 'Tarixiy so‘zlar', d: 'Narsa ham, so‘z ham yo‘q.', ex: ['kanizak', 'qul', 'jallod', 'jizya', 'palaxmon'] },
          { e: '📜', t: 'Arxaik so‘zlar', d: 'Narsa bor, nomi boshqa.', ex: ['dudoq → lab', 'ulus → xalq', 'bitik → kitob', 'al → qo‘l', 'tilmoch → tarjimon'] },
        ],
      },
      memo: { e: '💬', d: '«Im bilsa, er o‘lmas» maqolida «im» — parol, maxfiy so‘z (arxaik).' },
    },
    {
      title: '«Devonu lug‘otit-turk»dan',
      emoji: '📗',
      morph: {
        items: [
          { parts: [{ t: 'yildirim', c: 'slate' }], eq: 'chaqmoq' },
          { parts: [{ t: 'kerpich', c: 'slate' }], eq: 'g‘isht' },
          { parts: [{ t: 'qoraqush', c: 'slate' }], eq: 'burgut' },
          { parts: [{ t: 'tergi', c: 'slate' }], eq: 'dasturxon' },
          { parts: [{ t: 'to‘nga', c: 'slate' }], eq: 'yo‘lbars' },
          { parts: [{ t: 'yunqush', c: 'slate' }], eq: 'tovus' },
          { parts: [{ t: 'yarmaq', c: 'slate' }], eq: 'pul' },
          { parts: [{ t: 'elkin', c: 'slate' }], eq: 'musofir' },
        ],
      },
    },
    {
      title: 'Qadimiy kasb nomlari',
      emoji: '🧑‍🏭',
      compare: {
        plain: true,
        labels: ['Eski nomi', 'Hozirgi muqobili'],
        rows: [
          { bad: 'chegachi — singan chinnini chegalovchi', good: 'iste’moldan chiqqan (tarixiy)' },
          { bad: 'degrez — cho‘yan buyum quyuvchi', good: 'quyuvchi' },
          { bad: 'sarrof — pul almashtiruvchi', good: 'kassir, valyuta ayirboshlovchi' },
          { bad: 'daftardor — yozuv ishlarini yurituvchi', good: 'kotib, ish yurituvchi' },
          { bad: 'mashshota — kelin-qizlarga oro beruvchi', good: 'stilist, sartarosh' },
          { bad: 'darg‘a — kema boshqaruvchi', good: 'kapitan' },
        ],
      },
    },
    {
      title: 'Behbudiy matnidagi eskirgan so‘zlar',
      emoji: '📜',
      text: 'Mahmudxo‘ja Behbudiy yoshlarga murojaatida bugun kam ishlatiladigan so‘zlardan foydalangan:',
      sents: {
        items: [
          { s: '{Tijoratxona|savdo uyi}, {molfurush|savdogar}, {dallol|vositachi}.' },
          { s: '{Lutfan|marhamat qilib} {arz|iltimos} qilaman.' },
          { s: 'Millatning {rafohiyati|farovonligi} uchun {iltijo|yolvorish} qiladi.' },
        ],
      },
      memo: { d: 'Badiiy va tarixiy matnda eskirgan so‘zlar davr ruhini beradi. Bugungi rasmiy matnda ularning hozirgi muqobillarini ishlating.' },
    },
  ],

  /* ───────────── 3-dars. OAV taraqqiyoti. Ravish ───────────── */
  'ot9-35': [
    {
      title: '«Ommaviy axborot vositalari taraqqiyoti»',
      emoji: '📡',
      text: 'Matnning asosiy g‘oyasi: OAV doimiy rivojlanib, odamlar ehtiyojiga moslashib bormoqda.',
      steps: [
        { e: '📰', t: 'Gazeta va jurnal', d: 'Yangiliklar, e’lonlar, maqolalar; moda, sport, texnologiya.' },
        { e: '📻', t: 'Radio', d: '1900-yillardan; FM to‘lqinlar ovozni tiniq uzatadi.' },
        { e: '📺', t: 'Televideniye', d: 'XX asrning asosiy vositasi: ovoz va tasvir birga.' },
        { e: '🌐', t: 'Internet va ijtimoiy tarmoqlar', d: 'Cheksiz ma’lumot; fikr, surat, videoni baham ko‘rish.' },
        { e: '🥽', t: 'Yangi media', d: 'Virtual reallik, 360° video, sun’iy intellekt.' },
      ],
    },
    {
      title: 'Bir xabar — turli OAV',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['OAV', 'Xabar uslubi'],
        rows: [
          { bad: '📰 Gazeta', good: 'Rasmiy, to‘liq: kim, qayerda, qachon, kimlar ishtirok etdi.' },
          { bad: '📺 Televideniye', good: 'Jonli: «Bugun ... quvonchli voqea ro‘y berdi».' },
          { bad: '📻 Radio', good: 'Murojaat: «Assalomu alaykum, aziz tinglovchilar!»' },
          { bad: '🌐 Internet', good: 'Qisqa: «#Yangisportzal. Batafsil — saytimizda».' },
        ],
      },
    },
    {
      title: 'Ravish',
      emoji: '🏃',
      rule: 'Ravish — harakatning belgisini (payti, o‘rni, holati, darajasi, sababi, maqsadi) bildiruvchi mustaqil so‘z turkumi. U o‘zgarmaydi, ko‘pincha fe’lga bog‘lanadi.',
      tree: {
        root: 'Ravish turlari',
        branches: [
          { e: '⏰', t: 'Payt', d: 'qachon?', ex: ['kecha', 'hozir', 'ertalab'] },
          { e: '📍', t: 'O‘rin', d: 'qayerda?', ex: ['uzoqdan', 'yuqorida', 'olg‘a'] },
          { e: '🧍', t: 'Holat', d: 'qanday?', ex: ['tez', 'piyoda', 'birdan'] },
          { e: '⚖️', t: 'Miqdor-daraja', d: 'qancha?', ex: ['juda', 'ko‘p', 'sal'] },
          { e: '❓', t: 'Sabab', d: 'nega?', ex: ['noiloj', 'ilojsiz'] },
          { e: '🎯', t: 'Maqsad', d: 'nima maqsadda?', ex: ['atayin', 'jo‘rttaga'] },
        ],
      },
    },
    {
      title: 'Bitta gapda olti ravish',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Men {kecha|payt} {uzoqdan|o‘rin} {ataylab|maqsad} {shoshilinch|holat} {juda|daraja} qiziq reportaj tayyorladim.' },
          { s: 'Muxbir {noiloj|sabab} {piyoda|holat} {yuqoriga|o‘rin} ko‘tarildi.' },
        ],
      },
      memo: { d: 'Ravish asosan fe’lga bog‘lanadi, lekin «juda qiziq», «sal katta» kabi birikmalarda sifatga ham bog‘lanadi.' },
    },
  ],

  /* ───────────── 4-dars. Fe’l mayllari ───────────── */
  'ot9-36': [
    {
      title: 'Fe’l mayllari',
      emoji: '🎚️',
      rule: 'So‘zlovchining fe’ldan anglashilgan harakat-holatiga munosabatini (xabar, buyruq-istak, shart ma’nolarini) bildirgan fe’l shakllariga mayl shakllari deyiladi.',
      compare: {
        plain: true,
        labels: ['Shakl', 'Mayl'],
        rows: [
          { bad: 'o‘qidim, o‘qiding, o‘qidi', good: 'xabar' },
          { bad: 'o‘qiy, o‘qigin, o‘qisin', good: 'buyruq-istak' },
          { bad: 'o‘qisam, o‘qisang, o‘qisa', good: 'shart' },
        ],
      },
    },
    {
      title: 'Uchta mayl',
      emoji: '🗂️',
      tree: {
        root: 'Fe’l mayllari',
        branches: [
          { e: '📢', t: 'Xabar mayli', d: 'Maxsus qo‘shimchasi yo‘q. Harakat bajarilgani, bajarilayotgani yoki bajarilishi haqida darak.', ex: ['ko‘rdim', 'ko‘ryapman', 'ko‘raman'] },
          { e: '👉', t: 'Buyruq-istak mayli', d: '-(a)y, -(a)ylik, -(i)ng, -(i)ngiz, -(i)nglar, -sin(lar). Buyurish, da’vat, iltimos, taklif, istak.', ex: ['yozay', 'yozaylik', 'yoz', 'yozing', 'yozsin'] },
          { e: '🔐', t: 'Shart mayli', d: '-sa. Shart, to‘siqsizlik, taxmin, xohish.', ex: ['yozsam', 'yozsang', 'yozsa'] },
        ],
      },
    },
    {
      title: 'Buyruq-istak mayli shaxslar bo‘yicha',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'yoz' }, { t: 'ay', l: 'I shaxs birlik', c: 'amber' }], eq: 'yozay' },
          { parts: [{ t: 'yoz' }, { t: 'aylik', l: 'I shaxs ko‘plik', c: 'amber' }], eq: 'yozaylik' },
          { parts: [{ t: 'yoz', l: 'II shaxs birlik (qo‘shimchasiz)' }], eq: 'yoz' },
          { parts: [{ t: 'yoz' }, { t: 'ing', l: 'II shaxs ko‘plik', c: 'amber' }], eq: 'yozing' },
          { parts: [{ t: 'yoz' }, { t: 'sin', l: 'III shaxs', c: 'amber' }], eq: 'yozsin' },
        ],
      },
    },
    {
      title: 'Mayl qanday ma’no beradi?',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Men yozda volontyor bo‘lib {ishlay|buyruq-istak: niyat}.' },
          { s: '{Aytsam|shart}, tilim kuyadi, {aytmasam|shart}, dilim.' },
          { s: 'Siz ertaga jiyaningizga yordam {bering|buyruq-istak: maslahat}.' },
          { s: 'Misrga sayohatga {borsam|shart: orzu} edi.' },
          { s: 'Sanjar «Qo‘rqma» romanini o‘qib {chiqsin|buyruq-istak: buyruq}.' },
          { s: 'Jamshid kelajakda ota kasbida {ishlasa|shart: taxmin} kerak.' },
        ],
      },
    },
    {
      title: 'Bir gapda ikki mayl',
      emoji: '🔗',
      sents: {
        items: [
          { s: 'Ishing ertaroq bitib {qolsa|shart}, tezda uyga {qayt|buyruq}.' },
          { s: 'Izzat {qilsang|shart}, izzat {topasan|xabar}.' },
          { s: 'Bugun biznikiga {kelsang|shart}, birga dars {tayyorlardik|xabar}.' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. «Kasbim — faxrim!» ───────────── */
  'ot9-37': [
    {
      title: '«Kasbim — faxrim!»',
      emoji: '💧',
      audio: A9['ot9-37'].audio,
      text: 'Muallif bolaligida shifokor bo‘lishni orzu qilgan, lekin keyin suv bilan bog‘liq fanlarga — gidrologiya, meteorologiyaga qiziqib, boshqa yo‘lni tanlagan. U hayotni irmoqdan daryoga, daryodan ummonga oqayotgan suvga o‘xshatadi.',
      rule: 'O‘z kasbingni sevish va unga sadoqatli bo‘lish — muvaffaqiyat kaliti. Sevmagan kasbida ishlaydigan odam o‘z o‘zanini topa olmagan kichik to‘lqinga o‘xshaydi.',
      ruleLabel: 'Asosiy g‘oya',
    },
    {
      title: 'Suv bilan bog‘liq so‘zlar',
      emoji: '🌊',
      steps: [
        { e: '💦', t: 'shalola', d: 'Tog‘dan oqib tushadigan kichik soy.' },
        { e: '🏞️', t: 'soy', d: 'Ikki tog‘ orasidagi kichik daryo.' },
        { e: '〰️', t: 'irmoq', d: 'Birlashib katta daryo hosil qiladigan kichik daryo.' },
        { e: '🌊', t: 'daryo', d: 'Tabiiy o‘zanda doimiy oqadigan katta suv.' },
        { e: '🌐', t: 'ummon', d: 'Dengiz, okean.' },
      ],
      memo: { d: 'Fanlar: gidrologiya — suv havzalari haqida; gidrogeologiya — yerosti suvlari haqida; ekologiya — yashash muhiti haqida.' },
    },
    {
      title: 'Soha va kasb',
      emoji: '🗂️',
      rule: 'Soha — faoliyat yo‘nalishi (ta’lim, tibbiyot). Kasb — shu sohadagi mutaxassislik (o‘qituvchi, shifokor).',
      ruleLabel: 'Farq',
      compare: {
        plain: true,
        labels: ['Soha', 'Kasb'],
        rows: [
          { bad: 'ta’lim', good: 'o‘qituvchi' },
          { bad: 'tibbiyot', good: 'shifokor' },
          { bad: 'konchilik', good: 'shaxtyor, geolog' },
          { bad: 'iqtisodiyot', good: 'iqtisodchi, marketolog' },
          { bad: 'qishloq xo‘jaligi', good: 'agronom' },
          { bad: 'quruvchilik', good: 'quruvchi, duradgor' },
        ],
      },
    },
    {
      title: 'Kasb haqida maqollar',
      emoji: '💬',
      examples: ['Bilim baxt keltirar.', 'Bir yigitga qirq hunar oz.', 'Ilmni mehnatsiz egallab bo‘lmas.', 'Kasbning yomoni yo‘q.', 'Aql ko‘pga yetkazar, hunar — ko‘kka.'],
      memo: { d: '«Kasbidan izzat topganlar» — kasbi tufayli hurmat qozonganlar; «kasbidan baxt topganlar» — ishidan zavq oladiganlar.' },
    },
  ],

  /* ───────────── 6-dars. Qo‘shma gap turlari ───────────── */
  'ot9-38': [
    {
      title: 'Qo‘shma gap',
      emoji: '🔗',
      rule: 'Ikki yoki undan ortiq sodda gapning mazmun, grammatik va ohang jihatidan birikuvidan tuzilgan gap qo‘shma gap deyiladi. Sodda gap tarkibida bitta ega va kesim ishtirok etsa, qo‘shma gap tarkibida ikki va undan ortiq ega va kesim qatnashadi.',
      compare: {
        plain: true,
        labels: ['Sodda gap', 'Qo‘shma gap'],
        rows: [
          { bad: 'Bahorda dalada ish ko‘payadi.', good: 'Bahor keldi va dalada ish ko‘paydi.' },
          { bad: 'Salima kasalligi uchun darsga kelmadi.', good: 'Salima kasal edi, shuning uchun darsga kelmadi.' },
        ],
      },
    },
    {
      title: 'Qo‘shma gapning uch turi',
      emoji: '🌳',
      tree: {
        root: 'Qo‘shma gaplar',
        branches: [
          { e: '⚖️', t: 'Bog‘langan', d: 'Teng huquqli qismlar. va, ammo, yoki, goh...goh, na...na; -u/-yu, -da, bo‘lsa, esa.', ex: ['Ko‘prikni siz qurdingiz, ammo biz foydalandik.'] },
          { e: '⛓️', t: 'Ergashgan', d: 'Bosh gap + ergash gap. agar, garchi, chunki, zero, toki; -sa, -ki, shuning uchun, deb.', ex: ['Agar siz ko‘prik qursangiz, biz ham foydalanamiz.'] },
          { e: '🎵', t: 'Bog‘lovchisiz', d: 'Faqat ohang: vergul, ikki nuqta, tire.', ex: ['Bizning qarorimiz shu: birgalikda ko‘prik quramiz.'] },
        ],
      },
    },
    {
      title: 'Turini aniqlaymiz',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Hunar o‘rgan, {chunki|ergashgan} hunarda ko‘p foyda bor.' },
          { s: '{Kimki|ergashgan} yaxshi inson bo‘lsa, o‘zidan yaxshi nom qoldiradi.' },
          { s: 'Siz yashirdingiz, {ammo|bog‘langan} men yashirmayman.' },
          { s: '{Yo|bog‘langan} urug‘ aynigan, {yo|bog‘langan} agrotexnika buzilgan.' },
          { s: 'Ikki ajib qulog‘i bor{:|bog‘lovchisiz} biri tinglar, biri so‘zlar.' },
          { s: 'Qor yog‘di {—|bog‘lovchisiz} don yog‘di.' },
        ],
      },
    },
    {
      title: 'Sodda yoki qo‘shma?',
      emoji: '⚠️',
      compare: {
        plain: true,
        labels: ['Qo‘shma gap (2 grammatik asos)', 'Sodda gap (1 grammatik asos)'],
        rows: [
          { bad: 'Ish quroling soz bo‘lsa, mashaqqating oz bo‘lar.', good: 'Ko‘p o‘ylab xayolparast bo‘lish zararlidir.' },
          { bad: 'Birlashgan o‘zar, birlashmagan to‘zar.', good: 'Hayot insonga bir marta beriladi, takrorlanmaydi.' },
        ],
      },
      memo: { e: '🔑', d: '«Hayot bir marta beriladi, takrorlanmaydi» — kesim ikkita, lekin ega bitta (hayot): bu uyushiq kesimli sodda gap.' },
    },
  ],

  /* ───────────── 7-dars. Muammo-yechim essesi ───────────── */
  'ot9-39': [
    {
      title: 'Muammo-yechim essesi',
      emoji: '🧩',
      rule: 'Muammo-yechim essesi — muayyan bir muammo haqida fikr yuritish, tahlil qilish va unga yechimlar taklif etishga qaratilgan ijodiy yozma ish. Sarlavhada yechimini kutayotgan ijtimoiy muammo aks etadi, tanqidiy fikrlash va ijodiy yondashuv rag‘batlantiriladi.',
      ruleLabel: 'Ta’rif',
    },
    {
      title: 'Esse tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish — 1 xatboshi', d: 'Muammo umumiy tanishtiriladi, yechim kerakligi ta’kidlanadi.' },
        { e: '🔬', t: 'Asosiy qism — 3–4 xatboshi', d: 'Sabablar va oqibatlar; statistika, hayotiy misol, iqtibos; bir necha yechim va ularning afzalligi.' },
        { e: '🎯', t: 'Xulosa — 1 xatboshi', d: 'Takliflar umumlashtiriladi, shaxsiy nuqtayi nazar, chaqiriq.' },
      ],
    },
    {
      title: 'Tayyor iboralar',
      emoji: '🧰',
      sents: {
        items: [
          { s: '{So‘nggi vaqtlarda|kirish} ... muammosi dolzarb bo‘lib bormoqda.' },
          { s: '{Buning sababi shundaki|sabab}, ...' },
          { s: '{Bu muammoni hal qilish uchun, eng avvalo|yechim}, ...' },
          { s: '{Mening fikrimcha|fikr}, ...' },
          { s: '{Xulosa qilib aytganda|xulosa}, ...' },
        ],
      },
    },
    {
      title: 'Namuna: «Yoshlarning ijtimoiy tarmoqlarga qaramligi»',
      emoji: '📱',
      tree: {
        root: 'Muammo: virtual dunyoga qaramlik',
        branches: [
          { e: '❓', t: 'Sabablar', ex: ['onlayn muloqot', 'qiziqarli videolar', 'o‘yinlar', '«like» yig‘ish'] },
          { e: '⚠️', t: 'Oqibatlar', ex: ['vaqt isrofi', 'yolg‘izlik', 'uyqu buzilishi', 'ko‘rish pasayishi'] },
          { e: '💡', t: 'Yechimlar', ex: ['ota-ona va ustoz nazorati', 'sport, musiqa, ko‘ngilli ishlar', '«raqamli gigiyena» seminarlari'] },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «Millionni kim ixtiro qilgan?»',
      emoji: '🧳',
      morph: {
        items: [
          { parts: [{ t: 'mille', l: 'italyancha: ming', c: 'blue' }, { t: '-on', l: 'kuchaytiruvchi', c: 'amber' }], eq: 'million' },
        ],
      },
      memo: { d: 'Rivoyatga ko‘ra, Marko Polo Xitoy boyliklarini ta’riflash uchun shu so‘zni o‘ylab topgan. Bu — rivoyat, aniq tarixiy fakt emas.' },
    },
  ],

  /* ───────────── 8-dars. Infografika: «Vebdizaynerlik kasbi» ───────────── */
  'ot9-40': [
    {
      title: 'Infografika: «Vebdizaynerlik kasbi»',
      emoji: '🖥️',
      rule: 'Infografika — ma’lumotni rasm, chizma, belgilar va qisqa matn orqali ixcham, tushunarli ko‘rsatish usuli.',
      ruleLabel: 'Ta’rif',
      cards: [
        { e: '🎨', t: 'Vazifalari', d: 'Sayt sxemalari, vebilovalar, qulay interfeys, rasmga ishlov, logotip.' },
        { e: '📚', t: 'Talablar', d: 'Rassomchilik, kompozitsiya, kompyuter texnologiyalari, dasturlash tillari.' },
        { e: '✨', t: 'Shaxsiy xususiyatlar', d: 'Estetik did, ranglarni farqlash, ijodiy fikrlash, fazoviy tasavvur.' },
        { e: '🏢', t: 'Ish joylari', d: 'Reklama kompaniyalari, veb-studiyalar, turizm, ta’lim.' },
      ],
    },
    {
      title: 'Kasbiy o‘sish zinapoyasi',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Sayt ma’muri' },
        { e: '2', t: 'Vebdizayner' },
        { e: '3', t: 'Vebdasturchi' },
        { e: '4', t: 'Loyiha menejeri' },
      ],
      memo: { e: '⚕️', d: 'Infografikada tibbiy monelik ham ko‘rsatilgan (asab, umurtqa, ko‘rish va eshitish muammolari). Aniq xulosa uchun shifokor bilan maslahatlashish kerak.' },
    },
    {
      title: 'Infografikadan xulosa',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Infografikaga ko‘ra'],
        rows: [
          { bad: 'U asosan ta’lim va tibbiyotda ishlaydi.', good: 'Ish joylari: reklama, veb-studiya, turizm, ta’lim.' },
          { bad: 'Ovqat hazm qilish kasalliklari bu kasbga monelik qiladi.', good: 'Bu ro‘yxatda yo‘q.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri: vebdizayner sayt sxemalarini yaratadi, rasmlarga ishlov beradi, yuqori estetik didga ega bo‘lishi lozim.' },
    },
    {
      title: 'O‘z kasbingiz infografikasi',
      emoji: '📝',
      tree: {
        root: 'Infografika rejasi',
        branches: [
          { e: '🏷️', t: 'Sarlavha', ex: ['kasb nomi'] },
          { e: '🎯', t: 'Vazifalar', ex: ['3–4 band'] },
          { e: '📚', t: 'Talablar', ex: ['bilim', 'ko‘nikma'] },
          { e: '🪜', t: 'O‘sish yo‘li', ex: ['qadamlar'] },
          { e: '🖼️', t: 'Belgilar', ex: ['rang', 'piktogramma'] },
        ],
      },
    },
  ],
};
