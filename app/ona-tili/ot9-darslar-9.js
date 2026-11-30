/* 9-sinf Ona tili — IX bo‘lim «Inson va jamiyat» (darslik, 2025: 181–196-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D9 = {
  /* ───────────── «Hech qachon kech emas». «Ehtiyoji millat» ───────────── */
  'ot9-64': [
    {
      title: '«Hech qachon kech emas»',
      emoji: '🎒',
      audio: A9['ot9-64'].audio,
      text: 'Keniyalik Kimani Maruge 84 yoshida birinchi sinfga bordi. Yoshligida qashshoqlik sabab o‘qiy olmagan. Keniya hukumati bepul boshlang‘ich ta’lim e’lon qilgach, u Eldoret shahridagi maktabga keldi.',
      facts: [
        { n: '84', l: 'yoshida birinchi sinfga borgan' },
        { n: '📕', l: 'Ginnes kitobi: «Dunyodagi eng keksa o‘quvchi»' },
        { n: '🎬', l: '«Birinchi sinf o‘quvchisi» filmi' },
      ],
      rule: 'Maruge uchun o‘qish — ozodlik kaliti edi. U BMT minbarida ta’lim har kimning, yoshidan qat’i nazar, ajralmas huquqi ekanini aytgan.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'Mos maqollar',
      emoji: '💬',
      examples: ['Intilganga tole yor.', 'Sabr etgan — murodga yetgan.', 'Qadam qo‘y asta-asta, qadam yetguncha ilm ista.', 'Tikansiz gul bo‘lmas, mashaqqatsiz — hunar.'],
    },
    {
      title: 'Behbudiy. «Ehtiyoji millat» (1913)',
      emoji: '📰',
      text: '«Samarqand» gazetasidagi maqolada Behbudiy dunyoda turmoq uchun dunyoviy fan va ilm lozimligini, zamona ilmidan bebahra millat boshqalarga poymol bo‘lishini yozadi.',
      compare: {
        plain: true,
        labels: ['Boshqa millatlarning boylari', 'Bizning boylar (Behbudiy tanqidi)'],
        rows: [{ bad: 'Maktab, dorilfunun, stipendiya bilan faxrlanadi', good: 'To‘y va arava bilan faxrlanadi' }],
      },
      quote: { text: 'O‘qimoq, o‘qitmoq kerakdur. Bolalarga otalardan ilmi diniy va ilmi zamoniy meros qolsun.', by: 'Mahmudxo‘ja Behbudiy' },
    },
    {
      title: 'Eskirgan shakllar',
      emoji: '🏺',
      compare: {
        plain: true,
        labels: ['Behbudiy matnida', 'Hozirgi shakli'],
        rows: [
          { bad: 'lozimdur, yamondur', good: 'lozimdir, yomondir' },
          { bad: 'sana (50 sana)', good: 'yil' },
          { bad: 'zamoni sobiqda', good: 'o‘tgan zamonda' },
          { bad: 'dorilfunun', good: 'universitet' },
          { bad: 'majalla', good: 'jurnal' },
        ],
      },
    },
  ],

  /* ───────────── O‘zlashma so‘zlar va neologizmlar ───────────── */
  'ot9-65': [
    {
      title: 'O‘zlashma so‘zlar',
      emoji: '🌐',
      rule: 'O‘zlashma so‘z — tarixiy voqealar, savdo va madaniy aloqalar tufayli bir tildan ikkinchisiga o‘tgan so‘z. Vaqt o‘tib u qabul qiluvchi til qonuniyatlariga bo‘ysunadi va begonaligi sezilmay qoladi.',
      tree: {
        root: 'Qayerdan kelgan?',
        branches: [
          { e: '🕌', t: 'Arab tili', ex: ['adabiyot', 'axloq', 'kitob', 'muallim'] },
          { e: '🌹', t: 'Fors tili', ex: ['barg', 'tilla', 'shabnam'] },
          { e: '🏛️', t: 'Rus va Yevropa tillari', ex: ['parta', 'gazeta', 'reklama', 'bank'] },
        ],
      },
    },
    {
      title: 'Neologizmlar',
      emoji: '🆕',
      rule: 'Fan-texnika yangiliklari, turmushdagi o‘zgarishlar sababli tilga yangi kirib kelayotgan, hali keng yoyilmagan so‘zlar neologizmlar deyiladi.',
      morph: { items: [{ parts: [{ t: 'tyutor', c: 'violet' }, { t: 'heshteg', c: 'violet' }, { t: 'podkast', c: 'violet' }, { t: 'keshbek', c: 'violet' }] }] },
      compare: {
        plain: true,
        labels: ['O‘zlashma so‘z', 'Neologizm'],
        rows: [
          { bad: 'Tilga singib ketgan', good: 'Hali yangi, keng yoyilmagan' },
          { bad: 'Lug‘atlardan joy olgan', good: 'Asosan yoshlar nutqida' },
          { bad: 'kitob, gazeta, parta', good: 'podkast, heshteg, tyutor' },
        ],
      },
    },
    {
      title: 'O‘zlashma so‘zlar izohi',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['veterinariya', 'hayvon kasalliklarini davolash sohasi'],
          ['rekord', 'eng yuqori natija'],
          ['pensiya', 'davlat to‘laydigan muntazam ijtimoiy to‘lov'],
          ['motivatsiya', 'maqsad sari undovchi sabab'],
          ['biografiya', 'tarjimayi hol'],
        ],
      },
    },
    {
      title: 'Yozilishi va aytilishi',
      emoji: '👂',
      compare: {
        plain: true,
        labels: ['Bir xil yoziladi va aytiladi', 'Talaffuzi farq qiladi'],
        rows: [
          { bad: 'divan, import, rekord', good: 'metro, kofe' },
          { bad: 'radar, final, sport', good: 'menejer, jemper' },
        ],
      },
    },
  ],

  /* ───────────── «O‘zbekchasi bor!» ───────────── */
  'ot9-66': [
    {
      title: '«O‘zbekchasi bor!»',
      emoji: '🗣️',
      compare: {
        labels: ['Chet so‘z', 'O‘zbekcha muqobili'],
        rows: [
          { bad: 'feyk', good: 'yolg‘on' },
          { bad: 'zona', good: 'hudud' },
          { bad: 'investitsiya', good: 'sarmoya' },
          { bad: 'chellenj', good: 'chorlov' },
          { bad: 'skidka', good: 'chegirma' },
          { bad: 'link', good: 'havola' },
          { bad: 'otvyortka', good: 'buragich' },
          { bad: 'polik', good: 'to‘shama' },
        ],
      },
      memo: { d: 'O‘zbekcha muqobili bor so‘zni chet tilida ishlatish nutq sofligini buzadi.' },
    },
    {
      title: 'Yangi so‘zlarning yozilishi',
      emoji: '✏️',
      rule: 'Chet tildan kirgan yangi so‘zlar o‘zbek yozuvida talaffuzga moslab yoziladi.',
      morph: {
        items: [
          { parts: [{ t: 'startup', c: 'slate' }], eq: 'startap' },
          { parts: [{ t: 'blogger', c: 'slate' }], eq: 'bloger' },
          { parts: [{ t: 'smartphone', c: 'slate' }], eq: 'smartfon' },
          { parts: [{ t: 'podcast', c: 'slate' }], eq: 'podkast' },
          { parts: [{ t: 'brand', c: 'slate' }], eq: 'brend' },
        ],
      },
      memo: { e: '⚠️', d: 'Tashkilot va xizmat nomlari (YouTube, WhatsApp) odatda asl holida yoziladi.' },
    },
    {
      title: 'Neologizmlar lug‘ati',
      emoji: '📒',
      table: {
        head: ['Atama', 'Ma’nosi', 'Soha'],
        rows: [
          ['blekaut', 'elektr o‘chishi', 'energetika'],
          ['kriptovalyuta', 'raqamli pul', 'moliya'],
          ['promokod', 'chegirma kodi', 'savdo'],
          ['rieltor', 'ko‘chmas mulk vositachisi', 'savdo'],
          ['kibersport', 'kompyuter o‘yinlari musobaqasi', 'sport'],
          ['keshbek', 'xariddan qaytgan pul', 'moliya'],
        ],
      },
    },
    {
      title: 'Mantiqiy savol',
      emoji: '🧩',
      text: 'Tilshunos Zuhriddin Isomiddinov inglizcha bir so‘z o‘rniga «chaqchaq» so‘zini taklif qilgan; ikkalasi bir xil tovush bilan boshlanadi. Yoshlar tilidagi bu qisqa so‘z qaysi?',
      memo: { e: '💡', t: 'Javob', d: 'chat' },
    },
  ],

  /* ───────────── «Yaponcha usul»: kayzen ───────────── */
  'ot9-67': [
    {
      title: '«Yaponcha usul»: kayzen',
      emoji: '🏯',
      rule: 'Kayzen — yaponlarning doimiy rivojlanish usuli: kuch va vosita yetadigan, uzoq vaqt talab qilmaydigan kichik maqsadlar qo‘yib, ularga harakat qilish. Har kim ishiga shaxsiy burch deb qaraydi.',
      ruleLabel: 'Ta’rif',
      memo: { d: 'Yaponlar bu usulni Ikkinchi jahon urushidan keyin vayron bo‘lgan mamlakatni tiklashda qo‘llagan.' },
    },
    {
      title: 'So‘lib qolgan gullar',
      emoji: '🥀',
      text: 'Muhammadali Obid o‘g‘li (Gulxan.uz) bolaligini eslaydi. Otasi ikki opa-singilga gullarni parvarish qilishni topshiradi. Har biri ikkinchisining boshlashini kutadi — gullar so‘lib qoladi.',
      chat: [
        { who: 'Ota', e: '👨', text: 'Bu kimning vazifasi edi?' },
        { who: 'Qizlar', e: '👧', text: 'Bizning.', side: 'r' },
        { who: 'Ota', e: '👨', text: 'Ikkingiz ham «bizning» emas, «mening» deyishingiz kerak edi.' },
      ],
    },
    {
      title: '«Bizning» emas, «mening»',
      emoji: '🙋',
      rule: 'Odamlar ko‘chaga axlat tashlaydi, chunki tozalashni farroshning vazifasi deb o‘ylaydi. Har ishni shaxsiy burch deb bilsangiz, harakatga tushasiz va boshqalar sizga ergashadi.',
      ruleLabel: 'Otaning saboqi',
      steps: [
        { e: '1', t: 'Kayzen nima?' },
        { e: '2', t: 'Kayzen tarixi' },
        { e: '3', t: 'Bolalik xotirasi' },
        { e: '4', t: 'Gullar va otaning saboqi' },
        { e: '5', t: 'Burch bilan yashash' },
        { e: '6', t: 'Do‘stga chorlov' },
      ],
    },
    {
      title: '«Ko‘pdan quyon qochib qutulmas»',
      emoji: '🐇',
      compare: {
        plain: true,
        labels: ['To‘g‘ri ma’nosi', 'Majoziy ma’nosi'],
        rows: [{ bad: 'Yolg‘iz odam quyonni tutolmaydi, ko‘pchilik tutadi.', good: 'Hamjihat bo‘lsa, har qanday mushkul ish bitadi.' }],
      },
      examples: ['Ko‘pchilik tikilsa, tog‘ qulaydi.', 'Ko‘pning qo‘li ko‘kka yetar.'],
      memo: { e: '🤔', d: 'Kayzen «mening burchim» deydi, maqol «ko‘pchilik kuchi» deydi. Ular bir-biriga ziddmi yoki bir-birini to‘ldiradimi?' },
    },
  ],

  /* ───────────── Lug‘aviy shakllar. Qo‘shma gaplar ma’nodoshligi ───────────── */
  'ot9-68': [
    {
      title: 'Lug‘aviy shakllar',
      emoji: '🎀',
      rule: 'So‘zga qo‘shilib, unga kichraytirish, erkalash, hurmat, hazil, piching kabi qo‘shimcha ma’no beruvchi shakllar lug‘aviy shakllar deyiladi: -cha, -chak, -gina, -jon, -xon, -oy, -bek.',
      morph: {
        items: [
          { parts: [{ t: 'kelin' }, { t: 'chak', l: 'kichraytirish', c: 'sky' }] },
          { parts: [{ t: 'so‘z' }, { t: 'gina', l: 'erkalash', c: 'rose' }] },
          { parts: [{ t: 'Guli' }, { t: 'jon', l: 'erkalash, iltimos', c: 'rose' }] },
          { parts: [{ t: 'Tamara' }, { t: 'xon', l: 'hurmat', c: 'blue' }, { t: 'im' }] },
          { parts: [{ t: 'Akmal' }, { t: 'cha', l: 'hazil', c: 'amber' }] },
        ],
      },
    },
    {
      title: 'Bir qo‘shimcha — turli ma’no',
      emoji: '🎭',
      sents: {
        items: [
          { s: '{So‘zginangdan|erkalash} aylanay.' },
          { s: 'Jon {Gulijon|yalinish}, mehmonlarga qara.' },
          { s: 'Yangi {ayacha|piching} bo‘lmasin?!' },
          { s: '{Akmalcha|hazil} der ekanmiz-da?' },
        ],
      },
      memo: { e: '🔑', d: '-cha qo‘shimchasi kichraytirish, hazil va piching bildira oladi — aniq ma’noni ohang va vaziyat belgilaydi.' },
    },
    {
      title: 'Bir fikr — uch xil qo‘shma gap',
      emoji: '🔀',
      rule: 'Nutqda bog‘langan, ergashgan hamda bog‘lovchisiz qo‘shma gaplar o‘zaro ma’nodosh bo‘ladi. Fikr ergash gapli qo‘shma gaplar bilan ifodalanganda esa mazmun yanada ta’sirli, bo‘yoqdor bo‘ladi.',
      sents: {
        items: [
          { s: 'Bir kishi ariq ochadi{,|bog‘lovchisiz} ming kishi suv ichadi.' },
          { s: 'Bir kishi ariq ochadi {va|bog‘langan} ming kishi suv ichadi.' },
          { s: 'Bir kishi ariq {ochsa|ergashgan}, ming kishi suv ichadi.' },
        ],
      },
    },
    {
      title: 'Qo‘shma gapni sodda gapga',
      emoji: '🗜️',
      compare: {
        plain: true,
        labels: ['Qo‘shma gap', 'Sodda gap'],
        rows: [
          { bad: 'Otam gullar olib keldi va ularni parvarish qilish zimmamizga tushdi.', good: 'Otam olib kelgan gullarni parvarish qilish zimmamizga tushdi.' },
          { bad: 'Agar ekologik muammoni hal qilmoqchi bo‘lsangiz, atrof-muhitga e’tiborli bo‘ling.', good: 'Ekologik muammoni hal qilish uchun atrof-muhitga e’tiborli bo‘ling.' },
        ],
      },
      memo: { d: 'Sodda gapga aylantirganda bog‘lovchi tushadi, fe’l sifatdosh (olib kelgan) yoki harakat nomiga (hal qilish) aylanadi.' },
    },
  ],

  /* ───────────── Kayzen yo‘l xaritasi. «Fikrlar jangi» ───────────── */
  'ot9-69': [
    {
      title: 'Kayzen yo‘l xaritasi',
      emoji: '🗺️',
      steps: [
        { e: '🎯', t: 'Maqsad', d: 'Asosiy maqsad va muddatni belgilang.' },
        { e: '🪜', t: 'Kichik qadamlar', d: 'Kichik maqsadlar ro‘yxatini tuzing.' },
        { e: '📁', t: 'Yig‘majild', d: 'Yutuqlaringizni to‘plab boring.' },
        { e: '📚', t: 'Ibrat', d: 'Sohangizdagi mashhur shaxslar hayotini o‘rganing.' },
        { e: '🤝', t: 'Ergashtirish', d: 'Yaqinlaringizni ortingizdan ergashtiring.' },
        { e: '🔁', t: 'Sarhisob', d: 'Bosib o‘tgan yo‘lni tahlil qiling, xatodan xulosa chiqaring.' },
      ],
    },
    {
      title: 'Qo‘shma gapni davom ettiring',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'Ey inson, har bir so‘zni o‘ylab gapir{: tiling seni saodatga yoki halokatga boshlaydi|izoh — ikki nuqta}.' },
          { s: 'Hamma ishlaringizda to‘g‘ri bo‘ling{, odamlarga muomalangiz chiroyli bo‘lsin|vergul}.' },
          { s: 'Xalqqa beg‘araz ehson qilmoqchi {bo‘lsang|ergashgan}, maktab qur.' },
        ],
      },
    },
    {
      title: '«Fikrlar jangi»',
      emoji: '⚔️',
      compare: {
        plain: true,
        labels: ['Inson → jamiyatga', 'Jamiyat → insonga'],
        rows: [
          { bad: 'Birgina odamning intilishi o‘zgalarni ham harakatga keltiradi.', good: 'Maqsadlar birlashganda yakdil harakat yuzaga keladi.' },
          { bad: 'Ba’zan mas’uliyatni birgina odam yelkasiga oladi.', good: 'Yashil sayyora kelajagi uchun har bir inson javobgar.' },
        ],
      },
      quote: { text: 'Kim ekaningiz ishni qanday tugatganingizda emas, balki qanday boshlaganingizda bilinadi.', by: 'Hikmat' },
    },
  ],

  /* ───────────── «Orzular sinovlarga yengilmaydi» ───────────── */
  'ot9-70': [
    {
      title: '«Orzular sinovlarga yengilmaydi»',
      emoji: '✈️',
      text: 'Muallif — xorijda o‘qiyotgan o‘zbek talaba qiz. U 11-sinfda do‘stlarining xalqaro universitetlarga kirganini ko‘rib, o‘zi ham harakat qilishga qaror qiladi.',
      steps: [
        { e: '📚', t: 'A’lo o‘qish', d: 'Volontyorlik va loyihalar: grant uchun ijtimoiy faollik kerak.' },
        { e: '📨', t: 'Hujjat', d: 'Orzu qilgan universitetga yubordi.' },
        { e: '📝', t: 'Tanlov', d: '«El-yurt umidi» jamg‘armasining 3 bosqichli imtihoni.' },
        { e: '🎓', t: 'Natija', d: 'Raqamli media, madaniyat va kommunikatsiya yo‘nalishida o‘qiydi; O‘zbekiston madaniyati haqida yozadi.' },
      ],
    },
    {
      title: 'G‘oya',
      emoji: '💡',
      rule: 'Qiyin ko‘ringan narsalar orzularimizdan ustun emas. «Xorijda o‘qish qiz bolaga to‘g‘ri kelmaydi» degan qarashga qaramay, jur’at bilan intilgan yoshlar Vatan va ota-ona umidini oqlaydi.',
      ruleLabel: 'Asosiy fikr',
    },
    {
      title: 'Fakt yoki fikr?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Fakt', 'Fikr'],
        rows: [
          { bad: 'Turkiy davlatlardan kelgan talabalar bilan Navro‘zni nishonladik.', good: 'Chet ellik professorlardan dars olish juda qiziq.' },
          { bad: 'Do‘stlarimning universitetga kirganiga guvoh bo‘ldim.', good: 'Rivojlangan mamlakatlarda o‘qish, tabiiyki, qimmat.' },
        ],
      },
    },
    {
      title: 'Esseni baholash mezoni',
      emoji: '📏',
      table: {
        head: ['Mezon', '3 ball uchun'],
        rows: [
          ['Muammo bayoni va tahlili', 'sabab va oqibatlarning aksariyati bayon etilgan'],
          ['Yechim kreativligi', 'innovatsion yechim'],
          ['Yaxlitlik', 'kirish, asosiy qism, xulosa'],
          ['Til va uslub', 'xatosiz, ravon'],
          ['Imlo / punktuatsiya', '1–2 / 1–3 xato'],
        ],
      },
      facts: [
        { n: '15–18', l: '«5»' },
        { n: '12–14', l: '«4»' },
        { n: '8–11', l: '«3»' },
      ],
    },
  ],

  /* ───────────── Esseni tahlil qilish ───────────── */
  'ot9-71': [
    {
      title: 'Muammo-yechim essesini tahlil qilish',
      emoji: '🔬',
      video: A9['ot9-71'].video,
      text: 'Darslikdagi «Shahar ko‘chalarida tirbandlikning ortishi» essesida ataylab xatolar qoldirilgan. Mezon asosida baholang.',
      compare: {
        rows: [
          { bad: 'aksaryat', good: 'aksariyat' },
          { bad: 'velasaped', good: 'velosiped' },
          { bad: 'atrof-muxit', good: 'atrof-muhit' },
          { bad: 'ustivorlik', good: 'ustuvorlik' },
          { bad: 'texnalogik', good: 'texnologik' },
          { bad: 'Yechimlar sabablardan oldin berilgan', good: 'Avval sabab va oqibat, keyin yechim', why: 'Tuzilish xatosi.' },
        ],
      },
    },
    {
      title: 'Esse tili',
      emoji: '🖋️',
      cards: [
        { e: '📰', t: 'Uslub', d: 'Publitsistik va ilmiy-ommabop.' },
        { e: '📊', t: 'Faktlar', d: 'Statistika, misol, iqtibos.' },
        { e: '🔗', t: 'Gaplar', d: 'Murakkab sodda va qo‘shma gaplar.' },
        { e: '🎨', t: 'Ifoda', d: 'Sinonimlar, tasviriy vositalar.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      tree: {
        root: 'Esse xatolari',
        branches: [
          { e: '😐', t: 'Mazmun', ex: ['an’anaviy, oddiy yechimlar', 'mavzuni noto‘g‘ri tushunish'] },
          { e: '🧱', t: 'Tuzilish', ex: ['qismlarga amal qilmaslik', 'mantiqiy izchillik buzilishi'] },
          { e: '🔤', t: 'Til', ex: ['uslubga amal qilmaslik', 'fikr va so‘z takrori'] },
        ],
      },
    },
    {
      title: 'Esse mavzulari',
      emoji: '📝',
      cards: [
        { e: '💳', t: 'Raqamli firibgarlik', d: 'Qurbonlar sonining ortishi' },
        { e: '🌱', t: 'Ekologik madaniyat', d: 'Yetishmasligi' },
        { e: '😶', t: 'Loqaydlik', d: 'Beparvolikning ortishi' },
        { e: '📋', t: 'Ko‘chirmakashlik', d: 'Odatga aylanishi' },
      ],
    },
  ],
};
