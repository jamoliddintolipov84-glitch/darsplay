/* 10-sinf Ona tili — I bob «Muhabbat o‘zi nima?» (darslik: 5–22-betlar). */

export const OT10_D1 = {
  /* ───────────── 1-dars. «Muhabbat nima?» Matn turlari. Nutq uslublari ───────────── */
  'ot10-1': [
    {
      title: '«Muhabbat nima?»',
      emoji: '💞',
      text: 'Ingliz tilida «love», nemischada «Liebe», lotinchada «amor» deb ataladigan tuyg‘u uchun o‘zbek tilida uch so‘z bor: sevgi, muhabbat, ishq. Ular bir narsami?',
      tree: {
        root: 'Bir tuyg‘u — uch so‘z',
        branches: [
          { e: '💗', t: 'Sevgi', d: 'Turkiy so‘z. Pirimqul Qodirov fikricha, bir qalbda ham bo‘ladi: siz sevasiz, u sevmasligi mumkin.' },
          { e: '💞', t: 'Muhabbat', d: 'Arabcha: «hubb» (xum) yoki «habb» (don) so‘zidan. Ikki qalb bir-birini sevganda.' },
          { e: '🔥', t: 'Ishq', d: 'Arabcha «ashaqa» — chirmovuq o‘t. Odamning butun o‘y-xayolini «chirmab» oladi.' },
        ],
      },
    },
    {
      title: 'So‘z tarixi',
      emoji: '🏺',
      morph: {
        items: [
          { parts: [{ t: 'hubb', l: 'xum', c: 'rose' }], eq: 'muhabbat', d: 'Xum to‘lsa, boshqa narsa sig‘maydi — qalbda muhabbat bo‘lsa, boshqaga joy qolmaydi.' },
          { parts: [{ t: 'habbat ul-qalb', l: 'yurak doni', c: 'amber' }], eq: 'muhabbat', d: 'Sevgili yurak «doni»dan o‘tsa — muhabbat.' },
          { parts: [{ t: 'ashaqa', l: 'chirmovuq o‘t', c: 'firuza' }], eq: 'ishq → oshiq, ma’shuqa, ushshoq' },
        ],
      },
      memo: { d: 'Majnun ishqi — sevgi-muhabbatdan yuqori daraja: Layli deb hushidan ketadi, sahroda hayvonlar bilan do‘st tutinadi.' },
    },
    {
      title: 'Shoir nigohida',
      emoji: '📜',
      poem: {
        author: 'Muhammad Yusuf',
        lines: ['Muhabbat, ey go‘zal iztirob,', 'Ey ko‘hna dard, ey ko‘hna tuyg‘u,', 'Ko‘kragimga qo‘lingni tirab,', 'Yuragimni to‘kib qo‘yding-ku.'],
      },
      memo: { e: '🎭', d: '«Go‘zal iztirob» — zid ma’noli so‘zlar yonma-yon: iztirob go‘zal emas, lekin oshiq uchun shirin. Xuddi matndagi «totli azob» kabi.' },
    },
    {
      title: 'Matn bo‘yicha hukmlar (1.1)',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Sevgi, muhabbat, ishq — uchalasi arabcha.', good: '❌ Sevgi — turkiy so‘z.' },
          { bad: 'Muhammad Yusuf parchalarida sevgi va muhabbat butkul boshqa tushuncha.', good: '❌ Ular deyarli farqlanmaydi.' },
          { bad: 'P. Qodirov fikricha, muhabbat ikki tomonlama munosabat.', good: '✅ To‘g‘ri.' },
        ],
      },
    },
    {
      title: 'Matn turlari',
      emoji: '🗂️',
      rule: 'Matn — gaplardan tarkib topgan, mazmun va shakl jihatidan yaxlit murakkab birlik.',
      ruleLabel: 'Ta’rif',
      tree: {
        root: 'Matn turlari',
        branches: [
          { e: '✍️', t: 'Ifoda shakliga ko‘ra', ex: ['yozma', 'og‘zaki'] },
          { e: '🗣️', t: 'Ko‘rinishiga ko‘ra', ex: ['monologik', 'dialogik'] },
          { e: '📏', t: 'Hajmiga ko‘ra', ex: ['mikromatn', 'makromatn'] },
          { e: '🎯', t: 'Ifoda maqsadiga ko‘ra', ex: ['hikoya', 'tasviriy', 'muhokama'] },
        ],
      },
      memo: { e: '🔎', t: '1.2-mashq', d: '«Muhabbat nima?» — yozma, monologik, muhokama matn; uch qismdan iborat makromatn.' },
    },
    {
      title: 'Nutq uslublari',
      emoji: '🎨',
      rule: 'Til nutq sharoiti, qo‘yilgan maqsad, qo‘llanish doirasi, muloqot qiluvchilarning kimligiga qarab turlicha voqelanadi. Tilning bunday ko‘rinishi nutq uslubidir. So‘zlashuv, publitsistik, ilmiy, rasmiy va badiiy uslublar farqlanadi.',
      compare: {
        plain: true,
        labels: ['Uslub', 'Bir fikr — turli ifoda'],
        rows: [
          { bad: '🗣️ So‘zlashuv', good: 'Anavi bola qizni yaxshi ko‘rib qopti.' },
          { bad: '📰 Publitsistik', good: 'Yoshlar qalbidagi ezgu tuyg‘u — kelajak poydevori.' },
          { bad: '🔬 Ilmiy', good: 'Sevgi — kishining boshqa shaxsga nisbatan kuchli emotsional moyilligi.' },
          { bad: '📄 Rasmiy', good: 'Nikoh ixtiyoriylik asosida tuziladi.' },
          { bad: '🎭 Badiiy', good: 'Yurak — muhabbat qushining uyasi.' },
        ],
      },
    },
    {
      title: 'So‘zlashuv, kitobiy, betaraf',
      emoji: '⚖️',
      morph: {
        items: [
          { parts: [{ t: 'anaqa', c: 'amber' }, { t: 'manavi', c: 'amber' }, { t: 'haligi', c: 'amber' }], eq: 'so‘zlashuvga xos' },
          { parts: [{ t: 'o‘shal', c: 'violet' }, { t: 'mazkur', c: 'violet' }, { t: 'ushbu', c: 'violet' }], eq: 'kitobiy' },
          { parts: [{ t: 'bu', c: 'slate' }, { t: 'o‘sha', c: 'slate' }, { t: 'shu', c: 'slate' }], eq: 'betaraf' },
        ],
      },
      memo: { d: 'Betaraf so‘zlar hamma uslubda erkin qo‘llanadi. So‘zlashuv va kitobiy so‘zlar esa faqat o‘z uslubiga mos.' },
    },
    {
      title: 'Til sandig‘i: TAQIM',
      emoji: '🦵',
      text: 'Tizzaning orqa tomonidagi chuqurcha taqim deyiladi. Internetda «bu a’zo hech qaysi tilda nomga ega emas» degan gap yuradi — lekin o‘zbek tilida bor!',
      sents: {
        items: [
          { s: 'Qizning sochi {taqimiga|tizza orqasigacha} tushar ekan.' },
          { s: 'Chavandoz uloqni {taqimiga bosdi|qo‘lga kiritdi}.' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Rasmiy uslub ───────────── */
  'ot10-2': [
    {
      title: 'Zid tushunchalar yonma-yon',
      emoji: '☯️',
      text: 'Fikrni ta’sirli ifodalash uchun bir-biriga zid tushunchalar yonma-yon qo‘llanadi (oksimoron).',
      sents: {
        items: [
          { s: 'Muhabbat oshiq uchun — {totli azob|zid ma’nolar}.' },
          { s: 'Muhabbat, ey {go‘zal iztirob|zid ma’nolar}!' },
          { s: 'Uning {jimjit qichqirig‘i|zid ma’nolar} hammani larzaga soldi.' },
          { s: 'Ayriliq — {achchiq quvonch|zid ma’nolar} ham bo‘lishi mumkin.' },
        ],
      },
      memo: { e: '🔎', d: 'Matnda «Majnun» bosh harf bilan — kishi nomi (Qaysning laqabi); «majnun» kichik harf bilan — belgi (telba, devona).' },
    },
    {
      title: 'Ibora va so‘z (2.3)',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Bobosini tez-tez {yodga oladi|eslaydi}.' },
          { s: 'Bu gaplar {almisoqdan qolgan|ko‘hna}.' },
          { s: 'Uning yori {bag‘ri tosh|berahm} ekan.' },
          { s: 'Bu sevgi {dunyo turguncha|mangu} yashaydi.' },
        ],
      },
      memo: { d: 'Ibora so‘zdan ko‘ra bo‘yoqdor: «eslaydi» betaraf, «yodga oladi» — hurmat bilan.' },
    },
    {
      title: 'Rasmiy uslub',
      emoji: '📄',
      rule: 'Ariza, rezyume, tilxat, dalolatnoma kabilar, shuningdek, qonun, qaror, nizom, xalqaro hujjatlar rasmiy uslubda yoziladi. Har bir hujjat matni o‘ziga xos qolipi va maxsus so‘zlariga ega.',
      cards: [
        { e: '📐', t: 'Qolip', d: 'Har hujjatning qat’iy tuzilishi bor.' },
        { e: '🔤', t: 'Maxsus so‘zlar', d: '«so‘rayman», «ilova», «asosan», «tasdiqlayman».' },
        { e: '🚫', t: 'Bo‘yoqsiz', d: 'Ibora, ko‘chma ma’no, his-hayajon yo‘q.' },
        { e: '📚', t: 'Namuna', d: 'Davlat tilida ish yuritish qo‘llanmalariga murojaat qiling.' },
      ],
    },
    {
      title: 'Ma’lumotnoma (rezyume, obyektivka, CV)',
      emoji: '🪪',
      steps: [
        { e: '👤', t: 'F. I. Sh.', d: 'Hozirgi ish joyi, lavozimi va qachondan.' },
        { e: '🎂', t: 'Shaxsiy ma’lumotlar', d: 'Tug‘ilgan yili va joyi, millati, partiyaviyligi.' },
        { e: '🎓', t: 'Ma’lumoti', d: 'O‘quv yurti, tamomlagan yili, mutaxassisligi, ilmiy darajasi.' },
        { e: '🌍', t: 'Tillar, mukofotlar', d: 'Qaysi tillarni biladi; davlat mukofotlari.' },
        { e: '🏢', t: 'Mehnat faoliyati', d: '1995–1999-y. — ... talabasi; 2001–2010-y. — ... o‘qituvchisi.' },
      ],
    },
    {
      title: 'Rasmiy yoki rasmiy emas?',
      emoji: '🩹',
      compare: {
        labels: ['So‘zlashuvga xos', 'Rasmiy uslubda'],
        rows: [
          { bad: 'Ishga oling, iltimos, juda kerak!', good: 'Meni ... lavozimiga qabul qilishingizni so‘rayman.' },
          { bad: 'Pulni oldim, qaytaraman.', good: 'Men ... dan 500 000 so‘m oldim. Uni ... gacha qaytarishni o‘z zimmamga olaman. (tilxat)' },
          { bad: 'Universitetni bitirganman.', good: 'Ma’lumoti: oliy. 1999-yil, O‘zbekiston Milliy universiteti.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «juda eski»',
      emoji: '🧳',
      tree: {
        root: '«Juda eski» ma’nosidagi iboralar',
        branches: [
          { e: '📜', t: 'Almisoqdan qolgan', d: '«Almisoq» — odamlar dunyoga kelishidan oldingi ahdlashuv: insoniyat hali yaratilmagan zamon.' },
          { e: '🪙', t: 'Daqyonusdan qolgan', d: '300 yil uxlagan «G‘or egalari»dan biri do‘konga Daqyonus davri chaqasini beradi: «Bu pul Daqyonusdan qolgan-ku!»' },
        ],
      },
      memo: { e: '🧩', t: 'Mantiq vaqti', d: 'Inglizlar «Yellow-blue bus» («sariq-ko‘k avtobus») orqali ruscha «Ya lyublyu vas» — «Men sizni sevaman» gapini yodlashadi.' },
    },
  ],

  /* ───────────── 3-dars. Ilmiy va badiiy uslub ───────────── */
  'ot10-3': [
    {
      title: 'Bir mavzu — ikki uslub',
      emoji: '🔬',
      compare: {
        plain: true,
        labels: ['1-matn: ilmiy-ommabop', '2-matn: badiiy'],
        rows: [
          { bad: 'Psixolog Artur Aron tadqiqoti', good: 'Abdulla Qodiriy, «O‘tkan kunlar»' },
          { bad: 'Sevgini 90 soniyadan 4 daqiqagacha aniqlash mumkin', good: 'Hasanali: «Bek oshiq!»' },
          { bad: 'Raqamlar, tadqiqot, signal', good: 'Dialog, ko‘chma ma’no, eski shakllar' },
        ],
      },
    },
    {
      title: '1-matn: fan sevgini o‘lchaydi',
      emoji: '📊',
      facts: [
        { n: '55%', l: 'tana «tili» — harakat, mimika' },
        { n: '38%', l: 'ovoz va ohang' },
        { n: '7%', l: 'so‘zlar' },
      ],
      memo: { d: 'Tajribada notanish juftliklar 36 ta savolni bir-biriga berib, so‘ng 4 daqiqa so‘zsiz qarab turgan va o‘zaro bog‘liqlikni his qilgan.' },
    },
    {
      title: 'Ilmiy uslub',
      emoji: '🧪',
      rule: 'Ilmiy uslub ilm-fanga doir fikrlarni bayon etishga mo‘ljallangan. Bunda: 1) sohaga doir terminlar faol qo‘llanadi; 2) ta’rif-qoidalar keltiriladi; 3) bo‘yoqdor birliklar, ibora va maqollardan foydalanilmaydi; 4) murakkab jumlalar, kirish va kiritmali qurilmalar ko‘p uchraydi.',
      compare: {
        plain: true,
        labels: ['Sof ilmiy', 'Ilmiy-ommabop'],
        rows: [
          { bad: 'Mutaxassislar uchun', good: 'Keng omma uchun' },
          { bad: 'Terminlar izohsiz', good: 'Terminlar izohlanadi' },
          { bad: 'Badiiy vosita yo‘q', good: 'Ba’zan ko‘chma ma’no: «Qizig‘i shundaki...»' },
          { bad: 'maqola, tezis, dissertatsiya, monografiya', good: 'ensiklopediya, darslik, ommabop maqola' },
        ],
      },
    },
    {
      title: 'Badiiy uslub',
      emoji: '🎭',
      rule: 'Badiiy uslub tilning bor imkoniyatini namoyish qila oladigan uslubdir. Unda: 1) ko‘chma ma’nolar, bo‘yoqdor birliklar faol qo‘llanadi; 2) inversiya, parallellik, tavtologiyadan ta’sirchanlik uchun foydalaniladi; 3) ritorik so‘roq va his-hayajon gaplar uchraydi; 4) eskirgan so‘zlar aniq maqsadda ishlatiladi; 5) muallif yangi so‘z va ma’nolar ijod qiladi.',
      sents: {
        items: [
          { s: '{Oy kabi yuzlar|o‘xshatish}, kulib boqishlar, cho‘chib qochishlar... {Uff|his-hayajon}.' },
          { s: 'Otabek bu gapni {onglamadi, shekillik|eskirgan shakl}.' },
        ],
      },
    },
    {
      title: 'Bugungi me’yorda yozamiz (3.2)',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Romanda (1920-yillar)', 'Hozirgi me’yor'],
        rows: [
          { bad: 'onglamadi, shekillik', good: 'anglamadi, shekilli' },
          { bad: 'nuqtag‘a, holatka', good: 'nuqtaga, holatga' },
          { bad: 'o‘lturdi', good: 'o‘tirdi' },
          { bad: 'uyg‘ong‘an', good: 'uyg‘ongan' },
          { bad: 'so‘chib, yeshildi', good: 'cho‘chib, yechildi' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: KUNDOSH',
      emoji: '🧳',
      text: '«O‘tkan kunlar»da Kumush va Zaynab kundosh bo‘lib qoladi. Bu so‘z «bir kunni bo‘lishgan» degani emas!',
      morph: {
        items: [{ parts: [{ t: 'kuni', l: 'qadimgi turkiy: qizg‘anmoq', c: 'amber' }, { t: 'dosh', l: 'sherik', c: 'blue' }], eq: 'kundosh' }],
      },
      sents: { items: [{ s: 'Surxondaryoda hozir ham: «Bola ukasini {kunilayapti|qizg‘anyapti}».' }] },
    },
  ],

  /* ───────────── 4-dars. Argumentli esse ───────────── */
  'ot10-4': [
    {
      title: 'Matndan xulosa (4.1)',
      emoji: '📊',
      compare: {
        plain: true,
        labels: ['Savol', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Yigitdagi qaysi jihat qizga ko‘proq ta’sir qiladi?', good: 'Tana harakati va mimika — 55%.' },
          { bad: 'Tana «tili» nima?', good: 'Miya juftning harakatlaridan javob signallarini izlaydi.' },
        ],
      },
    },
    {
      title: 'Muhabbatning rang-barang ifodalari',
      emoji: '🌈',
      text: 'O‘tkir Hoshimov o‘zbek tilida «muhabbat» tushunchasining juda ko‘p ifodasi borligini ta’kidlaydi:',
      morph: {
        items: [
          { parts: [{ t: 'yoqtirib qolmoq', c: 'sky' }, { t: 'ko‘ngil bermoq', c: 'blue' }, { t: 'moyil bo‘lmoq', c: 'firuza' }, { t: 'xushtor bo‘lmoq', c: 'amber' }, { t: 'maftun bo‘lmoq', c: 'orange' }, { t: 'oshiq bo‘lmoq', c: 'rose' }] },
        ],
      },
      quote: { text: 'Tilimiz naqadar rang-barang! Tilimiz naqadar boy!', by: 'O‘tkir Hoshimov' },
    },
    {
      title: 'Sinonimning o‘z o‘rni bor',
      emoji: '🎯',
      compare: {
        labels: ['G‘alati eshitiladi', 'To‘g‘ri'],
        rows: [
          { bad: 'Vatanga moyil bo‘lmoq', good: 'Vatanni sevmoq' },
          { bad: 'ota sevgisi, ona ishqi', good: 'ota-ona mehri' },
          { bad: 'farzandning ota-onaga oshiqligi', good: 'farzandning ota-onani yaxshi ko‘rishi' },
          { bad: 'Men palovni sevib qoldim.', good: 'Men palovni yaxshi ko‘raman.' },
        ],
      },
      memo: { e: '📜', d: 'Mumtoz adabiyotda: ishqi foniy — mahbubaga sevgi; ishqi boqiy — Tangri diydoriga yetish orzusi.' },
    },
    {
      title: 'Argumentli esse',
      emoji: '⚖️',
      rule: 'Argumentli esseda muallif biror masalada o‘z nuqtayi nazarini fakt va dalillar bilan qo‘llab-quvvatlaydi. Avval har ikki tomon uchun faktlar keltiradi, yakunda kuchli dalillar bilan o‘z pozitsiyasini himoya qiladi.',
      ruleLabel: 'Ta’rif',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Masala qo‘yiladi.' },
        { e: '1️⃣', t: '1-tomon dalillari', d: 'Faktlar, misollar.' },
        { e: '2️⃣', t: '2-tomon dalillari', d: 'Faktlar, misollar.' },
        { e: '🏁', t: 'Xulosa', d: 'Muallif pozitsiyasi eng kuchli dalil bilan.' },
      ],
    },
    {
      title: 'Namuna: oliy ta’limmi yoki ish?',
      emoji: '🎓',
      compare: {
        plain: true,
        labels: ['💼 Ishga kirish', '🏛️ Oliy ta’lim'],
        rows: [
          { bad: 'Moliyaviy barqarorlik tezroq', good: 'Shifokorlik kabi kasblar faqat o‘qib egallanadi' },
          { bad: 'Ko‘p ish beruvchiga diplom emas, malaka muhim (IT)', good: 'Davlat idoralarida diplom talab qilinadi' },
          { bad: 'Oila qurish yoshida mablag‘ bo‘ladi', good: 'Talabalik — oltin davr, xorijga chiqish imkoni' },
        ],
      },
      memo: { e: '🏁', t: 'Muallif pozitsiyasi', d: 'Ham o‘qib, ham ishlash mumkin ekan, faqat ishni tanlashdan naf yo‘q — oliy ta’limda o‘qish kerak.' },
    },
    {
      title: 'Huvaydo bayti. QITMIR',
      emoji: '📜',
      poem: { author: 'Xo‘janazar Huvaydo', lines: ['Muhabbatdan muhabbat bo‘ldi paydo,', 'Muhabbatsiz kishidan qoch, Huvaydo.'] },
      memo: { e: '🧳', t: 'Til sandig‘i', d: '«Qitmir» — arabcha: xurmo danagini qoplagan yupqa parda. «G‘or egalari»ning iti ham Qitmir deb atalgan. Bugun — birovning g‘ashiga tegadigan odam.' },
    },
  ],

  /* ───────────── 5-dars. Ota-onaga muhabbat. Antonimlar ───────────── */
  'ot10-5': [
    {
      title: 'Ota-ona — hayotimizdagi...',
      emoji: '🌦️',
      text: 'Ota-onani biror narsaga qiyoslang va zid so‘zlardan foydalaning.',
      sents: {
        title: 'Namuna',
        items: [{ s: 'Men ota-onani bulutga qiyoslayman: yog‘in bilan o‘simliklar {unadi, ko‘karadi|zid}; yog‘in bo‘lmasa, o‘simliklar {quriydi|zid}, yer qaqraydi.' }],
      },
    },
    {
      title: 'Onaga xotira',
      emoji: '🕊️',
      text: 'Shayx Muhammad Sodiq Muhammad Yusuf onasi vafotidan so‘ng musofirlikda unga xotira yozgan. Har bir qism «Onajonim!!! Volidayi mehribonim!!!» murojaati bilan boshlanadi.',
      steps: [
        { e: '💔', t: 'Musibat', d: 'Ona vafoti oilaga, ayniqsa yarim asrlik umr yo‘ldoshi — otaga og‘ir ta’sir qiladi.' },
        { e: '🤲', t: 'Otaning so‘zi', d: 'Janozada xaloyiqqa marhumadan rozi ekanini aytadi.' },
        { e: '📖', t: 'Hadis', d: 'Inson vafotidan keyin ham uch narsa savobini uzmaydi: sadaqayi joriya, foydali ilm, duo qiluvchi solih farzand.' },
        { e: '✍️', t: 'Ahd', d: 'Muallif onasi haqida yozishni niyat qilgan va ahdiga vafo qiladi.' },
      ],
      memo: { d: '«...yozmoqchi edim» takrori — ortiqcha emas, ta’sirchanlikni oshiruvchi badiiy vosita.' },
    },
    {
      title: 'Antonimlarning qo‘llanishi',
      emoji: '☯️',
      rule: 'Antonimlar, ya’ni o‘zaro zid ma’noli birliklardan fikrni tushunarliroq berish, ta’sirchanlikni oshirish maqsadida ham foydalaniladi.',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Antonim bilan — ta’sirliroq'],
        rows: [{ bad: 'Ilm bilan hayot charog‘on.', good: 'Ilmsiz hayot zulmatdir.' }],
      },
    },
    {
      title: 'Maqollarda antonimlar',
      emoji: '💬',
      sents: {
        items: [
          { s: '{To‘g‘ri|1-juft} bo‘lsang, o‘sib borib {gul|2-juft} bo‘lasan; {egri|1-juft} bo‘lsang, o‘sib borib {kul|2-juft} bo‘lasan.' },
          { s: '{Yaxshidan|1-juft} {bog‘|2-juft} qoladi, {yomondan|1-juft} — {dog‘|2-juft}.' },
          { s: '{Bor|1-juft}ga — baraka, {yo‘q|1-juft}qa — xudo.' },
        ],
      },
      memo: { d: 'Maqolning birinchi qismi mazmun uchun yetarli; ikkinchi, zid qism ta’sirchanlikni oshiradi.' },
    },
    {
      title: 'Matndan antonim (5.3)',
      emoji: '🔁',
      morph: {
        items: [
          { parts: [{ t: 'og‘ir', c: 'slate' }, { t: '↔' }, { t: 'yengil', c: 'sky' }], eq: 'musibat' },
          { parts: [{ t: 'ajrab qolmoq', c: 'slate' }, { t: '↔' }, { t: 'qovushmoq', c: 'sky' }] },
          { parts: [{ t: 'vafot etmoq', c: 'slate' }, { t: '↔' }, { t: 'dunyoga kelmoq', c: 'sky' }] },
          { parts: [{ t: 'yorug‘ yuz', c: 'slate' }, { t: '↔' }, { t: 'qaro yuz', c: 'sky' }] },
          { parts: [{ t: 'rozi', c: 'slate' }, { t: '↔' }, { t: 'norozi', c: 'sky' }] },
        ],
      },
      memo: { e: '🧩', t: 'Mantiq vaqti', d: 'Ikki sinonim: biri turkiy, biri forscha. Maqtashda — «Otangga rahmat!», qarg‘ashda — «Padari la’nat». Javob: ota — padar.' },
    },
  ],
};
