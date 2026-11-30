/* 8-sinf Ona tili — I bob «Ona yurt» (darslik, 2025: 7–24-betlar). Yangi ko‘rgazmali darslar.
   Slayd maydonlari: page.jsx dagi SlideBody + ona-tili/grammar.jsx (tree, morph, sents, compare, memo). */

import { A8 } from './ot8-audio';

export const OT8_D1 = {
  /* ───────────── 1-dars. Fikrni dalillash ───────────── */
  dalillash: [
    {
      title: 'Fikrni dalillash',
      emoji: '🧭',
      text: 'Bugun Sanjar Tursunovning «Sangardak qo‘shig‘i» matnini o‘qiymiz va muallif o‘z fikrini qanday isbotlaganini kuzatamiz. Shundan keyin o‘zimiz ham fikrimizni dalil bilan aytishni o‘rganamiz.',
      quote: { text: 'Buloq bo‘lmasa, irmoq, irmoq bo‘lmasa, daryo yo‘q.', by: 'Xalq hikmati' },
      cards: [
        { e: '📖', t: 'O‘qiymiz', d: '«Sangardak qo‘shig‘i» — qishloq va uning odamlari haqida.' },
        { e: '🔍', t: 'Kuzatamiz', d: 'Muallif fikrini qaysi voqealar bilan isbotlagan?' },
        { e: '🗣️', t: 'Gapiramiz', d: 'O‘z fikrimizni dalil bilan aytamiz.' },
      ],
    },
    {
      title: 'Matn: bola va qush voqeasi',
      emoji: '🐦',
      text: 'Bola maktabdan kela solib, qo‘lbola o‘q-yoy bilan tutzorga chopardi, qush otib, o‘rtoqlariga maqtanardi. Bir kuni chiroyli qushni nishonga olganda, sinfdoshining otasi kelib qoldi.',
      steps: [
        { e: '🏹', t: 'Xato', d: 'Bola qushlarni ermak uchun otadi va bundan faxrlanadi.' },
        { e: '😠', t: 'Tanbeh', d: 'Sinfdoshining otasi: «Otangga ayt, otalik qo‘lidan kelmabdi...»' },
        { e: '😢', t: 'Kutilmagan javob', d: 'Bola otasiga shikoyat qiladi, ammo otasi ham uni qattiq koyiydi.' },
        { e: '🌱', t: 'Natija', d: 'Bola chumoliga ham ozor bermaydigan inson bo‘lib ulg‘ayadi. Sababini esa 25 yildan keyin tushunadi.' },
      ],
      memo: { e: '🏡', t: 'Muallif fikri', d: 'Sangardakda «bu — sening bolang», «bu — mening bolam» degan tushuncha yo‘q: bolani butun qishloq birgalikda tarbiyalaydi.' },
    },
    {
      title: 'Matn: qishloq odamlari',
      emoji: '🏡',
      text: 'Muallif Sangardak odamlarining xarakterini bir-ikki so‘z bilan emas, aniq voqealar bilan ochib beradi.',
      cards: [
        { e: '💪', t: 'Mehnatkash', d: 'Toshloq joydan ham ko‘z ochib yumguncha bog‘ barpo eta oladi.' },
        { e: '😄', t: 'Hazilkash va farosatli', d: 'Oshpaz to‘y egasining hazilini sezsa ham, uni izza qilmaslik uchun sir tutdi.' },
        { e: '🤝', t: 'Oqibatli', d: 'Bir-biriga qadrdon, xizmatni ham, hazilni ham qotiradi.' },
        { e: '🌦️', t: 'Qishloqqa mehr', d: '«Saratondayam bir kunda uch mahal yomg‘ir yog‘ib, quyosh chiqadigan qishloq».' },
      ],
    },
    {
      title: 'Asosiy g‘oya: buloqdan ummongacha',
      emoji: '🌊',
      text: 'Muallif kichik qishlog‘iga bo‘lgan mehri orqali butun Vatanni sevishini aytadi. Odam bu mehrni ko‘pincha o‘zi sezmaydi.',
      steps: [
        { e: '💧', t: 'Buloq', d: 'Kindik qoni to‘kilgan qishloq, mahalla, ko‘cha.' },
        { e: '🏞️', t: 'Irmoq', d: 'Tuman, viloyat — buloqlar qo‘shilib oqadi.' },
        { e: '🌊', t: 'Daryo', d: 'Bir xalq, bir yurt bo‘lib birlashamiz.' },
        { e: '🌐', t: 'Ummon', d: 'O‘zbekiston. Buloq qancha tiniq bo‘lsa, ummon ham shuncha tiniq bo‘ladi.' },
      ],
    },
    {
      title: 'Dalillash nima?',
      emoji: '⚖️',
      text: '«Vatanimni sevaman» deyish oson. Lekin tinglovchi ishonishi uchun fikr asoslanishi kerak. Fikr — da’vo, dalil esa uning isboti.',
      rule: 'Yozuvchi yoki so‘zlovchi biror mavzuda fikrini ifodalar ekan, uni dalillashi (tushuntirishi, izohlashi, isbotlashi) muhim. Buning uchun iqtibos, kichik hikoya, rivoyat, she’riy misralar, maqol va shu kabilardan foydalanadi.',
      morph: {
        title: 'Dalilli fikr formulasi',
        items: [
          { parts: [{ t: 'Fikr', l: 'nimani aytmoqchiman?', c: 'blue' }, { t: 'Chunki...', l: 'sabab', c: 'amber' }, { t: 'Dalil', l: 'voqea, maqol, iqtibos', c: 'rose' }], eq: 'Ishonarli nutq' },
        ],
      },
    },
    {
      title: 'Dalil turlari',
      emoji: '🧰',
      tree: {
        root: 'Fikrni dalillash vositalari',
        branches: [
          { e: '❝', t: 'Iqtibos', d: 'Mashhur shaxs yoki manba so‘zini aynan keltirish.', ex: ['hadis', 'olim so‘zi'] },
          { e: '📝', t: 'Kichik hikoya', d: 'Hayotda bo‘lgan voqeani qisqa so‘zlash.', ex: ['qush voqeasi'] },
          { e: '📜', t: 'Rivoyat', d: 'Xalq orasida yuradigan ibratli voqea.', ex: ['allomalar haqida'] },
          { e: '🎼', t: 'She’riy misra', d: 'Fikrga mos she’r parchasi.', ex: ['Qori Niyoziy'] },
          { e: '💬', t: 'Maqol', d: 'Xalq hikmati — eng qisqa dalil.', ex: ['Toza havo — tanga davo'] },
        ],
      },
    },
    {
      title: 'Gaplarda: fikr va uning dalili',
      emoji: '🗣️',
      sents: {
        title: 'Fikr qanday asoslanadi',
        items: [
          { s: '{Qishloqda har bir bola umumiy farzand|fikr}, {chunki bolaligimda menga begona odam ham tanbeh bergan|kichik hikoya}.' },
          { s: '{Til o‘rganish kerak|fikr}, {xalqimizda «Til bilgan el biladi» degan maqol bor|maqol}.' },
          { s: '{Salomlashish odamlarni yaqinlashtiradi|fikr}: {«Salom berishni keng yoyinglar — muhabbatingiz ziyoda bo‘ladi»|iqtibos}.' },
          { s: '{Matematika hamma fanga kerak|fikr}: {«Matematika — fanlar ichra shoh»|she’riy misra}, — degan Qori Niyoziy.' },
        ],
      },
    },
    {
      title: 'Muallif keltirgan dalillar',
      emoji: '🔎',
      text: 'Muallif har bir fikrini hayotiy voqea bilan mustahkamlagan:',
      compare: {
        plain: true,
        labels: ['Quruq fikr', 'Muallif dalili'],
        rows: [
          { bad: 'Qishloqda bola hammaniki.', good: 'Qush otgan bolaga begona kishi ham, otasi ham tanbeh beradi.' },
          { bad: 'Odamlari mehnatkash.', good: 'Toshloq joydan ham bog‘ barpo eta oladi.' },
          { bad: 'Ular bir-biriga qadrdon.', good: 'Oshpaz to‘y egasining hazilini bilsa ham, uni izza qilmaydi.' },
          { bad: 'Qishloq menga saboq bergan.', good: 'Muallim «qarzga» besh qo‘yib, ishonchni oqlashni o‘rgatgan.' },
        ],
      },
      memo: { d: 'Fikrni quruq aytish — e’lon. Fikrni voqea bilan aytish — isbot.' },
    },
    {
      title: 'Ko‘p ma’noli so‘zlar (1.1)',
      emoji: '🔤',
      text: 'Matndagi ayrim so‘zlar ikki ma’noga ega. Qaysi ma’noda kelgani gapdan bilinadi.',
      table: {
        head: ['So‘z', '1-ma’nosi', '2-ma’nosi'],
        rows: [
          ['saraton', 'o‘n ikki burjning biri', 'shamsiy yil hisobida 4-oy (22-iyun–21-iyul)'],
          ['go‘sha', 'joy, maskan', 'odamlar nazaridan uzoq, ovloq joy'],
          ['siymo', 'shaxs, zot', 'qiyofa, ko‘rinish'],
          ['saboq', 'dars, mashg‘ulot, bilim', 'ibrat, o‘rnak'],
        ],
      },
      sents: {
        title: 'Matndagi ma’nosi',
        items: [
          { s: '{Saratonda|4-oy} ham bir kunda uch mahal yomg‘ir yog‘adi.' },
          { s: 'Kindik qoni to‘kilgan {go‘sha|maskan} hech qachon unutilmaydi.' },
          { s: 'Kichik qishloq {siymosida|qiyofasida} buyuk Vatanni ko‘raman.' },
          { s: 'Birinchi muallimim menga bir umrlik {saboq|ibrat} berdi.' },
        ],
      },
    },
    {
      title: 'Sinfda bajaramiz',
      emoji: '✍️',
      text: '«Men qishlog‘im (shahrim)ni yaxshi ko‘raman. Chunki...» jumlasini og‘zaki davom ettiring. Fikringizni kamida bitta dalil bilan asoslang.',
      steps: [
        { e: '1', t: 'Fikr', d: 'Men shahrimni yaxshi ko‘raman.' },
        { e: '2', t: 'Sabab', d: 'Chunki u yerda har bir ko‘cha menga tanish...' },
        { e: '3', t: 'Dalil', d: 'Bir kuni yo‘qolib qolganimda, notanish qo‘shni meni uyga olib keldi.' },
        { e: '4', t: 'Xulosa', d: 'Demak, shahrim — mening ikkinchi oilam.' },
      ],
      memo: { e: '💡', t: 'Maslahat', d: 'Bitta yaxshi voqea o‘nta umumiy gapdan ko‘ra ishonarliroq.' },
    },
  ],

  /* ───────────── 2-dars. So‘z tarkibi ───────────── */
  'soz-tarkibi': [
    {
      title: 'So‘z tarkibi: asos va qo‘shimcha',
      emoji: '🧩',
      text: 'Har bir so‘z — xuddi konstruktor: asosiy detal (asos) va unga ulanadigan qismlar (qo‘shimchalar). Bugun so‘zni qismlarga ajratishni, qo‘shimchalarning vazifasini va ularning imlosini o‘rganamiz.',
      morph: {
        items: [
          { parts: [{ t: 'qishloq', l: 'asos' }, { t: 'lar', l: 'ko‘plik', c: 'rose' }, { t: 'imiz', l: 'egalik', c: 'firuza' }, { t: 'ni', l: 'kelishik', c: 'amber' }] },
        ],
      },
    },
    {
      title: 'Asos qanday bo‘ladi?',
      emoji: '🧱',
      text: 'So‘zning eng asosiy, ma’no tashiydigan qismi — asos.',
      rule: 'So‘z tarkibi asos va qo‘shimcha(lar)dan iborat. Asos: a) so‘zning o‘zak ma’nosini ifodalaydi; b) mustaqil qo‘llana oladi; d) yasalish uchun asos vazifasini bajaradi.',
      morph: {
        title: 'Asosni topamiz',
        items: [
          { parts: [{ t: 'yaxshi', l: 'asos' }, { t: 'lik', l: 'so‘z yasovchi', c: 'violet' }], eq: 'yaxshilik' },
          { parts: [{ t: 'gul', l: 'asos' }, { t: 'zor', l: 'so‘z yasovchi', c: 'violet' }], eq: 'gulzor' },
          { parts: [{ t: 'tosh', l: 'asos' }, { t: 'loq', l: 'so‘z yasovchi', c: 'violet' }], eq: 'toshloq' },
        ],
      },
    },
    {
      title: 'Qo‘shimcha qanday bo‘ladi?',
      emoji: '🔗',
      rule: 'Qo‘shimchalar: a) mustaqil qo‘llana olmaydi; b) asosga qo‘shilib, unga yangi yoki qo‘shimcha ma’no beradi; d) so‘zlarni bog‘lashga xizmat qiladi.',
      tree: {
        root: 'Qo‘shimcha nima qiladi?',
        branches: [
          { e: '✨', t: 'Yangi so‘z yasaydi', d: 'Butunlay yangi ma’noli so‘z hosil bo‘ladi.', ex: ['gul → gulzor', 'el → elparvar'] },
          { e: '➕', t: 'Qo‘shimcha ma’no beradi', d: 'So‘z ma’nosi saqlanadi, ustiga ma’no qo‘shiladi.', ex: ['odam → odamlar', 'uy → uycha'] },
          { e: '🔗', t: 'So‘zlarni bog‘laydi', d: 'Egalik, kelishik, shaxs-son qo‘shimchalari.', ex: ['mening yurtim', 'uyga qaytmoq', 'biz boramiz'] },
        ],
      },
    },
    {
      title: 'So‘z yasovchi qo‘shimchalar (1.7)',
      emoji: '🏭',
      text: '«Sangardak qo‘shig‘i» matnida shunday yasama so‘zlar bor. Har bir qo‘shimcha o‘z «mahsulot»ini yasaydi:',
      morph: {
        items: [
          { parts: [{ t: 'halol', l: 'asos' }, { t: 'lik', l: 'mavhum ot', c: 'violet' }], d: 'yaxshilik, shirinlik, attorlik' },
          { parts: [{ t: 'tut', l: 'asos' }, { t: 'zor', l: 'o‘simlik ko‘p joy', c: 'firuza' }], d: 'gulzor, olmazor, paxtazor' },
          { parts: [{ t: 'g‘ayrat', l: 'asos' }, { t: 'li', l: 'belgi', c: 'rose' }], d: 'mehrli, kuchli, aqlli' },
          { parts: [{ t: 'qum', l: 'asos' }, { t: 'loq', l: 'joy', c: 'amber' }], d: 'toshloq, o‘tloq' },
          { parts: [{ t: 'dehqon', l: 'asos' }, { t: 'chilik', l: 'kasb, holat', c: 'orange' }], d: 'xursandchilik, mehmondorchilik' },
          { parts: [{ t: 'Gul', l: 'asos' }, { t: 'iston', l: 'yurt, makon', c: 'sky' }], d: 'O‘zbekiston, Turkiston' },
        ],
      },
    },
    {
      title: 'Kelishiklar — bog‘lovchi qo‘shimchalar (1.6)',
      emoji: '🧷',
      text: 'Kelishik qo‘shimchalari otni gapdagi boshqa so‘zga bog‘laydi. O‘zbek tilida oltita kelishik bor:',
      table: {
        head: ['Kelishik', 'Qo‘shimcha', 'So‘rog‘i'],
        rows: [
          ['Bosh', '—', 'kim? nima? qayer?'],
          ['Qaratqich', '-ning', 'kimning? nimaning?'],
          ['Tushum', '-ni', 'kimni? nimani?'],
          ['Jo‘nalish', '-ga (-ka, -qa)', 'kimga? qayerga?'],
          ['O‘rin-payt', '-da', 'qayerda? qachon?'],
          ['Chiqish', '-dan', 'kimdan? qayerdan?'],
        ],
      },
      sents: {
        title: 'Matndan misollar',
        items: [
          { s: '{Qishloq|bosh} odamlari mehnatkash.' },
          { s: '{Odamlarning|qaratqich} dilida g‘ayrat bor.' },
          { s: 'Men {mamlakatni|tushum} sevaman.' },
          { s: 'Bola {tutzorga|jo‘nalish} oshiqardi.' },
          { s: '{To‘yda|o‘rin-payt} oshpazga guruch yoqmabdi.' },
          { s: 'Bola {maktabdan|chiqish} kela solib o‘ynardi.' },
        ],
      },
    },
    {
      title: 'Qo‘shimcha qo‘shilganda: tovush o‘zgaradi (1.9)',
      emoji: '🔄',
      text: 'K yoki q bilan tugagan so‘zga unli bilan boshlanuvchi qo‘shimcha qo‘shilsa, k → g, q → g‘ bo‘ladi. -ga qo‘shimchasi esa k dan keyin -ka, q dan keyin -qa bo‘ladi.',
      morph: {
        title: 'Qanday yoziladi?',
        items: [
          { parts: [{ t: 'taroq', l: 'q → g‘' }, { t: 'im', c: 'firuza' }], eq: 'tarog‘im' },
          { parts: [{ t: 'o‘rtoq', l: 'q → g‘' }, { t: 'ing', c: 'firuza' }], eq: 'o‘rtog‘ing' },
          { parts: [{ t: 'yo‘lak' }, { t: 'ga', l: 'g → k', c: 'amber' }], eq: 'yo‘lakka' },
          { parts: [{ t: 'tayoq' }, { t: 'ga', l: 'g → q', c: 'amber' }], eq: 'tayoqqa' },
          { parts: [{ t: 'chiq' }, { t: 'gan', l: 'g → q', c: 'rose' }], eq: 'chiqqan' },
        ],
      },
    },
    {
      title: 'Tovush tushadi yoki orttiriladi (1.9)',
      emoji: '✂️',
      morph: {
        items: [
          { parts: [{ t: 'o‘g‘il', l: 'i tushadi' }, { t: 'i', c: 'firuza' }], eq: 'o‘g‘li' },
          { parts: [{ t: 'bag‘ir', l: 'i tushadi' }, { t: 'im', c: 'firuza' }], eq: 'bag‘rim' },
          { parts: [{ t: 'mavzu' }, { t: 'si', l: 'unlidan keyin -si', c: 'firuza' }], eq: 'mavzusi' },
          { parts: [{ t: 'obro‘' }, { t: 'ying', l: 'y orttiriladi', c: 'firuza' }], eq: 'obro‘ying' },
          { parts: [{ t: 'o‘sha' }, { t: 'nga', l: 'n orttiriladi', c: 'amber' }], eq: 'o‘shanga' },
          { parts: [{ t: 'uzay' }, { t: 'tir', l: '-dir emas, -tir', c: 'violet' }], eq: 'uzaytir' },
        ],
      },
      memo: { d: 'og‘iz, burun, bo‘yin, qorin, ko‘ngil, singil kabi so‘zlarda ham ikkinchi bo‘g‘indagi unli tushadi: og‘zi, burni, bo‘yni, qorni, ko‘ngli, singlim.' },
    },
    {
      title: 'Qo‘shimchadagi xatolar (1.10)',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'mahallani guzari', good: 'mahallaning guzari', why: 'Qarashlilikni -ning bildiradi.' },
          { bad: 'uyni tomi', good: 'uyning tomi', why: '-ni (tushum) bilan -ning (qaratqich)ni adashtirmang.' },
          { bad: 'so‘ngi qaror', good: 'so‘nggi qaror', why: 'so‘ng + gi → so‘nggi.' },
          { bad: 'ko‘chat ekgani', good: 'ko‘chat ekkani', why: 'k dan keyin -gani emas, -kani.' },
          { bad: 'quyosh chiqgach', good: 'quyosh chiqqach', why: 'q dan keyin -gach emas, -qach.' },
          { bad: 'o‘n nafar bolalar', good: 'o‘n nafar bola', why: 'Sondan keyin ko‘plik qo‘shimchasi qo‘shilmaydi.' },
          { bad: 'ko‘pchilik qatnashdilar', good: 'ko‘pchilik qatnashdi', why: '«Ko‘pchilik» birlik shaklidagi kesim bilan keladi.' },
        ],
      },
    },
    {
      title: 'Qo‘shib, ajratib yoki chiziqcha bilan? (1.11)',
      emoji: '✒️',
      tree: {
        root: 'Qo‘shma so‘zlar imlosi',
        branches: [
          { e: '🔗', t: 'Qo‘shib yoziladi', d: 'Bir butun tushuncha, joy nomi, oldi qo‘shimchali so‘z.', ex: ['ko‘zoynak', 'jigarrang', 'allaqachon', 'o‘rinbosar', 'umumdavlat', 'Oltiariq', 'radiomarkaz'] },
          { e: '↔️', t: 'Ajratib yoziladi', d: 'Ko‘makchi fe’lli, ot + qilmoq, rang darajasi.', ex: ['sotib olmoq', 'ayta oladi', 'g‘ayrat qilmoq', 'to‘q qizil', 'osma ko‘prik'] },
          { e: '➖', t: 'Chiziqcha bilan', d: 'Juft va takroriy so‘zlar.', ex: ['ich-ichidan', 'kuppa-kunduzi', 'dam-badam', 'yangidan-yangi', 'uy-uyiga', 'don-dun'] },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Ma’nodosh so‘zlar va matn ───────────── */
  manodosh: [
    {
      title: '«Bu uyda O‘zbekiston yashayapti»',
      emoji: '🏛️',
      text: 'Qo‘chqor Norqobilning matni Minskdagi bir uy haqida. U yerda deyarli har kuni O‘zbekiston va o‘zbek xalqi ulug‘lanadi. Nega? Shuni bilib olamiz va matndagi ma’nodosh so‘zlarni o‘rganamiz.',
      cards: [
        { e: '📍', t: 'Joy', d: 'Belarus poytaxti Minsk. Shoir Yakub Kolasning uy-muzeyi.' },
        { e: '👩', t: 'Mezbon', d: 'Vasilisa — shoirning chevarasi.' },
        { e: '🕰️', t: 'Tarix', d: 'Ikkinchi jahon urushi yillarida shoir 2 yil Toshkentda yashagan.' },
      ],
    },
    {
      title: 'Matn mazmuni',
      emoji: '📖',
      steps: [
        { e: '🫖', t: 'Mehmondo‘stlik', d: 'Muzeyda mehmonlarni ko‘k choy bilan kutib olishadi.' },
        { e: '🗣️', t: 'Hikoya', d: 'Vasilisa bir soatdan ortiq har ikki gapining birida O‘zbekiston haqida to‘lqinlanib gapiradi.' },
        { e: '🤔', t: 'Shubha', d: 'Muallif: «Ataylab urg‘u beryaptimikan?» — deb o‘ylaydi, ammo ko‘zidagi yoshni ko‘rib uyaladi.' },
        { e: '❤️', t: 'Sabab', d: 'Toshkent shoirga boshpana bo‘lgan; «Chimyon», «Salor» she’rlarini shu yerda yozgan.' },
        { e: '🙏', t: 'Xulosa', d: '«Bu yer sizning ham uyingizdir». Muallif bu uyni Vatanga qo‘yilgan mangu haykal deb his qiladi.' },
      ],
    },
    {
      title: 'Ikki xalq — bir hikmat',
      emoji: '🤝',
      text: 'Matn oxirida muallif ikki xalqning hikmatli so‘zini qiyoslaydi:',
      cards: [
        { e: '🫖', t: 'O‘zbeklarda', d: '«Bir kun tuz totgan yeringga qirq kun salom ber».' },
        { e: '🌾', t: 'Beloruslarda', d: '«Birovdan yaxshilik ko‘rsang, bir umr unutma».' },
      ],
      memo: { e: '🧂', d: 'Ikkala hikmatning mazmuni bitta: yaxshilikni unutmaslik — insoniylik belgisi.' },
    },
    {
      title: 'So‘z ma’nosini aniqlaymiz (1.12)',
      emoji: '🔍',
      text: 'Avval taxmin qilamiz, keyin lug‘atdan tekshiramiz:',
      table: {
        head: ['So‘z', 'Ma’nosi', 'Matnda'],
        rows: [
          ['mavj', 'to‘lqin, jilva', 'ko‘zlari tubidagi yosh mavjlari'],
          ['chevara', 'nevaraning farzandi', 'shoirning chevarasi Vasilisa'],
          ['eksponat', 'muzeyda ko‘rsatiladigan buyum', 'uydagi eksponatlar'],
          ['shopiyola', 'katta piyola, kosa', 'kosaga o‘xshash shopiyola'],
        ],
      },
      memo: { d: 'Qarindoshlik zinapoyasi: farzand → nevara → chevara → evara.' },
    },
    {
      title: 'Ma’nodosh so‘zlar',
      emoji: '👯',
      text: 'Bir xil narsani turli so‘zlar bilan aytish mumkin. Bunday so‘zlar ma’nodosh (sinonim) deyiladi.',
      rule: 'Sinonimlar bir umumiy ma’noni ifodalaydi, lekin ma’no darajasi, ijobiy yoki salbiy bahosi, qaysi uslubga xosligi bilan farq qiladi.',
      morph: {
        title: 'Matndagi juftlar (1.13)',
        items: [
          { parts: [{ t: 'birov', c: 'blue' }, { t: 'allakim', c: 'blue' }] },
          { parts: [{ t: 'iltijo', c: 'rose' }, { t: 'yolvorish', c: 'rose' }] },
          { parts: [{ t: 'gumon', c: 'firuza' }, { t: 'shubha', c: 'firuza' }] },
          { parts: [{ t: 'mangu', c: 'amber' }, { t: 'abadiy', c: 'amber' }] },
          { parts: [{ t: 'qalb', c: 'violet' }, { t: 'ko‘ngil', c: 'violet' }] },
          { parts: [{ t: 'sherik', c: 'orange' }, { t: 'hamkor', c: 'orange' }] },
        ],
      },
    },
    {
      title: 'Sinonimlar gapda',
      emoji: '🎨',
      text: 'Sinonim almashtirilsa, gap ma’nosi saqlanadi, ammo ohangi va bo‘yog‘i o‘zgaradi:',
      sents: {
        items: [
          { s: 'Mezbonimiz bizni {ochiq|neytral} chehra bilan kutib oldi.', d: '→ «yoniq chehra» — ta’sirliroq, badiiy.' },
          { s: 'Muallif uning so‘zlari samimiy ekaniga {gumon|kitobiy} qildi.', d: '→ «shubha qildi» — umumiy qo‘llanadi.' },
          { s: 'Uy go‘yo «yana kelinglar» deb {iltijo|kuchli} qilardi.', d: '→ «so‘rardi» — kuchsizroq.' },
          { s: 'Bu uy xalqimizga {mangu|badiiy} haykaldir.', d: '→ «abadiy», «doimiy» — boshqa uslub.' },
        ],
      },
    },
    {
      title: 'Axborot beruvchi va dalillovchi jumla (1.14)',
      emoji: '🧾',
      text: 'Matndagi har bir jumla ham bir xil vazifa bajarmaydi:',
      tree: {
        root: 'Jumlaning vazifasi',
        branches: [
          { e: 'ℹ️', t: 'Axborot beradi', d: 'Kim, qayerda, nima — faktlar.', ex: ['Vasilisa — Yakub Kolasning chevarasi. Uy muzeyga aylantirilgan.'] },
          { e: '⚖️', t: 'Fikrni dalillaydi', d: 'Nega shunday? — sabab ko‘rsatadi.', ex: ['Chunki uyning qaysi xonasiga kirmaylik, O‘zbekiston bilan bog‘liq voqea tilga olinadi.'] },
          { e: '💗', t: 'His-tuyg‘u bildiradi', d: 'Muallifning kechinmasi.', ex: ['Men g‘ururlanib ketdim. Ko‘zimga yosh qalqdi.'] },
        ],
      },
      memo: { d: '«Chunki», «sababi», «shuning uchun» so‘zlari ko‘pincha dalil boshlanganidan darak beradi.' },
    },
    {
      title: 'Yakub Kolas O‘zbekistonni nega sevgan? (1.16)',
      emoji: '💚',
      facts: [
        { n: '2 yil', l: 'urush yillari Toshkentda yashagan' },
        { n: '3+', l: 'she’rini shu yerda yozgan: «Chimyon», «Salor»...' },
        { n: '∞', l: 'o‘zbeklarning mehrini umrbod unutmagan' },
      ],
      cards: [
        { e: '🏠', t: 'Boshpana', d: 'Og‘ir kunlarda Toshkent uni bag‘riga oldi.' },
        { e: '📚', t: 'Ijod', d: 'Kitoblari shu yerda chop etildi.' },
        { e: '🫶', t: 'Mehr', d: 'Yaxshiligini minnat qilmaydigan oqibatli odamlarni ko‘rdi.' },
        { e: '🕊️', t: 'Xotira', d: 'Qaytgach ham qalbi Toshkentda qoldi.' },
      ],
    },
  ],

  /* ───────────── 4-dars. So‘zlarning birikish vositalari ───────────── */
  'birikish-vositalari': [
    {
      title: 'So‘zlar qanday birikadi?',
      emoji: '🧲',
      text: 'Gapdagi so‘zlar alohida-alohida turmaydi — ular bir-biriga «ulanadi». Ulanish uchun uchta vosita bor. Bugun ularni farqlashni va fikrni iqtibos bilan boyitishni o‘rganamiz.',
      rule: 'So‘zlar quyidagi vositalar yordamida birikadi: a) ohang; b) kelishik qo‘shimchalari; d) ko‘makchilar.',
      tree: {
        root: 'Birikish vositalari',
        branches: [
          { e: '🎵', t: 'Ohang', d: 'Hech qanday qo‘shimchasiz, faqat tartib va ohang bilan.', ex: ['kichkina qishloq', 'issiqroq joy'] },
          { e: '🧷', t: 'Kelishik qo‘shimchasi', d: '-ning, -ni, -ga, -da, -dan.', ex: ['odamlarning mardligi', 'daryoga qo‘shilmoq'] },
          { e: '🌉', t: 'Ko‘makchi', d: 'haqida, tomon, uchun, bilan, orqali, kabi...', ex: ['O‘zbekiston haqida gapirmoq', 'uyi tomon chopmoq'] },
        ],
      },
    },
    {
      title: '1. Ohang orqali',
      emoji: '🎵',
      text: 'Belgi bildiruvchi so‘z otdan oldin keladi va unga hech qanday qo‘shimchasiz bog‘lanadi. O‘rnini almashtirsangiz, birikma buziladi.',
      sents: {
        items: [
          { s: 'Minskda {sokin|ohang} uy bor.' },
          { s: 'Mehmonlarga {ko‘k|ohang} choy damlashdi.' },
          { s: '{Ulug‘|ohang} shoir Toshkentda yashagan.' },
          { s: 'Biz {kichkina|ohang} qishloqda o‘sganmiz.' },
        ],
      },
      compare: {
        labels: ['Birikma buziladi', 'To‘g‘ri tartib'],
        rows: [{ bad: 'uy sokin (gap bo‘lib qoladi)', good: 'sokin uy' }, { bad: 'choy ko‘k', good: 'ko‘k choy' }],
      },
    },
    {
      title: '2. Kelishik qo‘shimchalari orqali',
      emoji: '🧷',
      text: 'Kelishik qo‘shimchasi olgan so‘z ikkinchi so‘zga bog‘lanadi.',
      sents: {
        items: [
          { s: '{Shoirning|qaratqich} chevarasi bizni kutib oldi.' },
          { s: 'Oshiq {yurtni|tushum} kuylaydi.' },
          { s: 'Shoirning qalbi {Toshkentga|jo‘nalish} ko‘chgandi.' },
          { s: 'Shoir ikki yil {Toshkentda|o‘rin-payt} yashagan.' },
          { s: 'Muallif xayolidagi {o‘ydan|chiqish} uyalib ketdi.' },
        ],
      },
    },
    {
      title: '3. Ko‘makchilar orqali',
      emoji: '🌉',
      text: 'Ko‘makchi — mustaqil ma’nosi yo‘q yordamchi so‘z. U xuddi ko‘prikdek ikki so‘zni ulaydi.',
      sents: {
        items: [
          { s: 'Vasilisa O‘zbekiston {haqida|ko‘makchi} to‘lqinlanib gapirdi.' },
          { s: 'Bola uyi {tomon|ko‘makchi} chopdi.' },
          { s: 'U bizni o‘z yaqinlari {kabi|ko‘makchi} kutib oldi.' },
          { s: 'Mezbon minnatdorlik {ila|ko‘makchi} so‘zladi.' },
          { s: 'Xatni telegram {orqali|ko‘makchi} jo‘natdim.' },
        ],
      },
    },
    {
      title: 'Kelishik ↔ ko‘makchi (1.20)',
      emoji: '🔁',
      text: 'Ba’zan kelishik qo‘shimchasidan anglashilgan ma’no ko‘makchi bilan ham ifodalanadi:',
      morph: {
        items: [
          { parts: [{ t: 'yurt', c: 'blue' }, { t: '-ni', l: 'kelishik', c: 'amber' }], eq: 'yurt haqida kuylamoq' },
          { parts: [{ t: 'singlim', c: 'blue' }, { t: '-ga', l: 'kelishik', c: 'amber' }], eq: 'singlim uchun oldim' },
          { parts: [{ t: 'qalam', c: 'blue' }, { t: '-da', l: 'kelishik', c: 'amber' }], eq: 'qalam bilan yozmoq' },
          { parts: [{ t: 'telefon', c: 'blue' }, { t: '-dan', l: 'kelishik', c: 'amber' }], eq: 'telefon orqali so‘ramoq' },
          { parts: [{ t: 'hovli', c: 'blue' }, { t: '-dan', l: 'kelishik', c: 'amber' }], eq: 'hovli orqali o‘tkazmoq' },
          { parts: [{ t: 'maktab', c: 'blue' }, { t: '-ga', l: 'kelishik', c: 'amber' }], eq: 'maktab tomon ketmoq' },
        ],
      },
    },
    {
      title: 'Kelishikdagi xatolar (1.21)',
      emoji: '🩹',
      text: 'Namuna: «Ko‘chalarning birining nomi o‘zgartirildi» → «Ko‘chalardan birining nomi o‘zgartirildi».',
      compare: {
        rows: [
          { bad: 'O‘quvchilarning birining natijasi yuqori.', good: 'O‘quvchilardan birining natijasi yuqori.', why: '«Ko‘pdan biri» ma’nosi -dan bilan.' },
          { bad: 'G‘oyalarning yozib olishni odat qil.', good: 'G‘oyalarni yozib olishni odat qil.', why: '«Nimani yozib olish?» — tushum kelishigi.' },
          { bad: 'Maqsadni to‘g‘ri qo‘yilishi kerak.', good: 'Maqsad to‘g‘ri qo‘yilishi kerak.', why: 'Majhul nisbatli fe’l bilan -ni ishlatilmaydi.' },
          { bad: 'Kitoblarni tez orada o‘qib chiqiladi.', good: 'Kitoblar tez orada o‘qib chiqiladi.', why: 'Xuddi shu qoida.' },
          { bad: 'Do‘stim bilan bittadan hikoya o‘qidik.', good: 'Do‘stim bilan bittadan hikoya o‘qib chiqdik.', why: 'Tugallik ma’nosi aniqroq chiqadi.' },
        ],
      },
    },
    {
      title: 'Fikrni iqtibos bilan boyitish (1.17)',
      emoji: '❝',
      text: 'Oddiy gapga mos maqol yoki iqtibos qo‘shilsa, fikr kuchayadi:',
      compare: {
        plain: true,
        labels: ['Oddiy fikr', 'Iqtibos bilan boyitilgan'],
        rows: [
          { bad: 'Shahar aholisi toza havoga intiladi.', good: '... Bejiz «Toza havo — tanga davo» deyilmagan.' },
          { bad: 'Salomlashish — go‘zal odatimiz.', good: '... «Salom berishni keng yoyinglar — muhabbatingiz ziyoda bo‘ladi».' },
          { bad: 'Har fanda matematika bor.', good: '... «Matematika — fanlar ichra shoh» (Qori Niyoziy).' },
          { bad: 'Xorijiy tillarni o‘rganing.', good: '... Axir «Til bilgan el biladi».' },
        ],
      },
      memo: { t: 'Ortiqcha iqtibos', d: '«Tug‘ilgan yerdan ko‘ngil uzilmas, yurt qo‘riganning yurti buzilmas» — bunga o‘zingiz Vatan haqida gap tuzing.' },
    },
    {
      title: 'Sinfda bajaramiz (1.19)',
      emoji: '✍️',
      text: 'Gaplardan bir-biriga bog‘langan so‘zlarni topib, vositasini ayting:',
      sents: {
        items: [
          { s: 'Vasilisa bizni o‘z {yaqinlari kabi|ko‘makchi} ochiq va {yoniq chehra|ohang} bilan qarshi oldi.' },
          { s: 'Mezbonimiz {O‘zbekiston haqida|ko‘makchi} to‘lqinlanib gapirdi.' },
          { s: 'Xayolimga kelgan {o‘ydan uyalib|kelishik} ketdim.' },
          { s: 'Uning qalbi, ruhi {Toshkentga ko‘chgandi|kelishik}.' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. She’r tahlili ───────────── */
  'sher-tahlili': [
    {
      title: 'Qo‘shimcha va ko‘makchini o‘rniga qo‘yamiz (1.22)',
      emoji: '🧩',
      text: 'Ibrohim G‘afurov bolaligidagi Toshkentni eslaydi. Bo‘sh o‘rinlarga mos qo‘shimcha yoki ko‘makchi qo‘yilsa, matn jonlanadi:',
      sents: {
        items: [
          { s: 'Uch-to‘rt yasharlik {paytlarimni|-ni} es-es xotirlayman.' },
          { s: 'Dadam {yelkasiga|-ga} o‘tqazib, Chorsu {guzariga|-ga} olib chiqardi.' },
          { s: 'Toshkent {shimolida|-da} yastangan Teshikqopqoqdagi {bog‘imizda|-da} turamiz.' },
          { s: 'Qichqiriq soyi chakalakzorlar {oralab|ko‘makchi} buralib oqadi.' },
          { s: 'Soyning nomi xalq {orasida|ko‘makchi} Qichqiriq bo‘lib ketgan.' },
        ],
      },
      memo: { e: '🗺️', d: 'Joy nomlari (Chorsu, Teshikqopqoq, Qichqiriq) ko‘pincha o‘sha joyning xususiyatidan kelib chiqadi: soy shovqin bilan oqqani uchun «Qichqiriq».' },
    },
    {
      title: 'Abdulla Oripov. «Vatan»',
      emoji: '🎙️',
      audio: A8['sher-tahlili'],
      text: 'She’rni tinglaymiz. U muxammas shaklida — har bandi besh misradan iborat. Asosiy obraz: qafasdagi bulbul va Vatandan ayro ko‘ngil.',
      cards: [
        { e: '🖐️', t: 'Muxammas', d: 'Besh misradan tuzilgan, o‘ziga xos qofiyalanishga ega bir necha banddan iborat she’r.' },
        { e: '🐦', t: 'Bandi bulbul', d: 'Qafasdagi bulbul chamansiz sayramaydi.' },
        { e: '💔', t: 'Ayro ko‘ngil', d: 'Vatandan uzoq inson ham yayrab yashay olmaydi.' },
      ],
    },
    {
      title: 'She’rdagi so‘zlar (1.25)',
      emoji: '📚',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['mor', 'sudralib yuruvchi hayvon, ilon'],
          ['nadomat', 'afsus, pushaymon'],
          ['kas', 'odam, kishi'],
          ['faqir', 'moddiy jihatdan nochor, kambag‘al'],
          ['g‘amguzor', 'g‘am-qayg‘uni yengillatuvchi, mehribon'],
          ['baayni', 'xuddi o‘zi, aynan'],
          ['faromush', 'unutgan holda, parishonxotir'],
          ['ayo', 'xitob so‘zi: ey'],
        ],
      },
      memo: { d: '«Demishlar: mor-u qushni bir qafasda asratib bo‘lmas» — ilon bilan qushni bir qafasda saqlab bo‘lmaydi, ya’ni yovuzlik va ezgulik birga yashamaydi.' },
    },
    {
      title: 'She’rdagi badiiy vositalar (1.26)',
      emoji: '🎨',
      tree: {
        root: 'Badiiy uslub belgilari',
        branches: [
          { e: '🪞', t: 'O‘xshatish', d: '-dek, -day, kabi orqali.', ex: ['Onamdek mehribon, munis Vatan'] },
          { e: '🌗', t: 'Ko‘chma ma’no', d: 'So‘z o‘z ma’nosidan boshqa ma’noda.', ex: ['Haqiqat tongi otganda'] },
          { e: '💬', t: 'Hikmatli so‘z', d: 'Xalq donoligiga tayanish.', ex: ['mor-u qushni bir qafasda asratib bo‘lmas'] },
          { e: '🎭', t: 'Bo‘yoqdor so‘z', d: 'Kuchli his-tuyg‘u.', ex: ['toj-u taxtim', 'g‘amguzorim'] },
          { e: '🏺', t: 'Tarixiy so‘z', d: 'Eskirgan, kitobiy so‘zlar.', ex: ['baayni', 'faromush', 'ayo'] },
        ],
      },
    },
    {
      title: 'Nasriy bayon: misradan gapga (1.27)',
      emoji: '🔄',
      text: 'Nasriy bayon — she’r mazmunini oddiy gaplar bilan aytib berish. Avval yetakchi g‘oya, keyin yordamchi fikrlar ajratiladi.',
      poem: {
        lines: ['Nadomat birla boqg‘ayman vatansizlarga har doim,', 'Egib boshini zor yig‘lar, agarchi davlati qoyim,', 'Faqir bo‘lsam-da, bor yurtim — toj-u taxtim, borar joyim.', 'Vatandan ayri ko‘ngilni, bilingki, yayratib bo‘lmas,', 'Baayni bandi bulbulni chamansiz sayratib bo‘lmas.'],
        author: 'Abdulla Oripov (3-band)',
      },
      steps: [
        { e: '⭐', t: 'Yetakchi g‘oya', d: 'Qafasdagi bulbul chamansiz o‘zini erkin his qilmaganidek, Vatandan yiroq inson ham yayrab yashay olmaydi.' },
        { e: '➕', t: 'Yordamchi fikr', d: 'Vatansiz boy bo‘lsa ham, ko‘ngli ezilgan. Men boy bo‘lmasam-da, Vatanim — mening toj-u taxtim.' },
      ],
    },
    {
      title: 'Asosiy obraz gaplarda',
      emoji: '🐦',
      sents: {
        title: 'She’r g‘oyasini o‘z gapimiz bilan aytamiz',
        items: [
          { s: '{Bandi bulbul|obraz} chamansiz sayramagani kabi, {vatansiz inson|ma’nosi} ham baxtli bo‘lmaydi.' },
          { s: 'Shoir uchun Vatan — {toj-u taxt|o‘xshatish}, ya’ni eng katta boylik.' },
          { s: '«{Bobolar kechmishin|tarix} hargiz faromush aylamang» — ajdodlar tarixini unutmang.' },
          { s: '«Vatan deb jo‘sh urar ersa, {ko‘targum boshima xasni|mubolag‘a}» — Vatanning har bir xasi ham aziz.' },
        ],
      },
    },
    {
      title: 'Erkinlik va xotirjamlik',
      emoji: '🕊️',
      text: 'She’r bizni muhim tushunchalar haqida o‘ylashga chorlaydi:',
      cards: [
        { e: '🧘', t: 'Xotirjamlik', d: 'Ichki osoyishtalik, tashvishsiz holat. Inson uni o‘z uyida, o‘z yurtida his qiladi.' },
        { e: '🕊️', t: 'Erkinlik', d: 'O‘z fikri va tanlovi bilan yashash. Bulbul uchun erkinlik — chaman.' },
        { e: '🏠', t: 'Vatan', d: 'Xotirjamlik ham, erkinlik ham beradigan yagona maskan.' },
      ],
      memo: { d: 'Har bir band oxiridagi «...bo‘lmas» takrori (radif) she’rga qat’iylik va ohang beradi.' },
    },
  ],

  /* ───────────── 6-dars. O‘z va ko‘chma ma’no ───────────── */
  'kochma-mano': [
    {
      title: 'So‘z nega yangi ma’no oladi?',
      emoji: '🌳',
      text: 'Har bir yangi narsa uchun yangi so‘z o‘ylab topsak, so‘zlar shunchalik ko‘payib ketardiki, ularni eslab qolib bo‘lmasdi. Shuning uchun til eski so‘zlarga yangi ma’no yuklaydi.',
      rule: 'So‘zning nutqdan tashqarida, ya’ni erkin holda ifodalagan ma’nosi o‘z (bosh) ma’no hisoblanadi: tog‘ cho‘qqisi. Bosh ma’nodan o‘sib chiqadigan, nutq jarayonida namoyon bo‘ladigan ma’no esa ko‘chma ma’no hisoblanadi: muvaffaqiyat cho‘qqisi.',
      tree: {
        root: 'cho‘qqi',
        d: 'Bitta so‘z — daraxt, ma’nolari — shoxlar',
        branches: [
          { e: '🏔️', t: 'O‘z ma’no', d: 'Tog‘ning eng baland uchi.', ex: ['tog‘ cho‘qqisi'] },
          { e: '🏆', t: 'Ko‘chma ma’no', d: 'Eng yuqori daraja, yutuq.', ex: ['muvaffaqiyat cho‘qqisi', 'shon-shuhrat cho‘qqisi'] },
        ],
      },
    },
    {
      title: 'Bir so‘z — ikki ma’no',
      emoji: '🌗',
      compare: {
        plain: true,
        labels: ['O‘z ma’nosi', 'Ko‘chma ma’nosi'],
        rows: [
          { bad: 'eshik ochmoq', good: 'ko‘ngil ochmoq' },
          { bad: 'tomdan tushmoq', good: 'mansabdan tushmoq' },
          { bad: 'paypoq to‘qimoq', good: 'gap to‘qimoq' },
          { bad: 'lag‘monni cho‘zmoq', good: 'gapni cho‘zmoq' },
          { bad: 'yumshoq non', good: 'yumshoq fe’lli' },
          { bad: 'iliq suv', good: 'iliq suhbat' },
          { bad: 'tarix darsi', good: 'hayot darsi' },
          { bad: 'qo‘shni dala', good: 'qo‘shni odam' },
        ],
      },
    },
    {
      title: 'Gaplarda ko‘chma ma’no (1.31)',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Bu qishloqning dehqonlarining {qo‘li|ko‘chma} barakali ekan.', d: '«qo‘li barakali» — mehnati unumli (G‘afur G‘ulom).' },
          { s: 'Erkinlikning {ildizlari|ko‘chma} ma’rifatdan suv ichadi.', d: 'Erkinlikning asosi — ma’rifat (Eshqobil Shukur).' },
          { s: '{Quyosh|o‘z} ufqqa yonboshladi, daraxtlarning soyasi cho‘zildi.', d: 'Quyosh — o‘z ma’nosida, «yonboshladi» — ko‘chma.' },
          { s: 'Hovlidan kimningdir qattiq {ovozi|o‘z} eshitildi.' },
          { s: 'Tuproq olsang, {oltin|ko‘chma} bo‘lsin.', d: 'Qilgan ishing barakali bo‘lsin.' },
        ],
      },
    },
    {
      title: 'Ma’no qanday ko‘chadi?',
      emoji: '🧭',
      text: 'Ko‘chma ma’no tasodifiy paydo bo‘lmaydi. U narsalar orasidagi bog‘liqlikka tayanadi:',
      tree: {
        root: 'Ma’no ko‘chish yo‘llari',
        branches: [
          { e: '🪞', t: 'O‘xshashlik', d: 'Shakl, vazifa yoki belgi o‘xshash.', ex: ['choynakning burni', 'stolning oyog‘i', 'shirin so‘z'] },
          { e: '🔗', t: 'Bog‘liqlik', d: 'Bir narsa o‘rniga u bilan bog‘liq narsa aytiladi.', ex: ['«Sohibqiron»ni o‘qiyapman', 'Majlis qaror qiladi', 'Bu yil o‘n beshga kiraman'] },
          { e: '🧩', t: 'Qism va butun', d: 'Butun o‘rniga qism yoki aksincha.', ex: ['Dasturxonga quyuq-suyuq tortildi'] },
        ],
      },
    },
    {
      title: 'Bog‘liqlik asosida ko‘chish (1.32)',
      emoji: '🔗',
      text: 'Namuna: «Bo‘ri polvon davradan xursand» → davradagi odamlardan xursand.',
      compare: {
        plain: true,
        labels: ['Ko‘chma ma’noli gap', 'Aslida nima demoqchi?'],
        rows: [
          { bad: 'Bu yil o‘n beshga kiraman.', good: 'Bu yil o‘n besh yoshga to‘laman.' },
          { bad: '«Sohibqiron»ni o‘qiyapman.', good: '«Sohibqiron» asarini o‘qiyapman.' },
          { bad: 'Otdan tushmasdan yo‘l oldi.', good: 'Hech dam olmay darhol yo‘lga chiqdi.' },
          { bad: 'Majlis qaror qiladi.', good: 'Majlisdagi odamlar qaror qiladi.' },
          { bad: 'Dasturxonga quyuq-suyuq tortildi.', good: 'Dasturxonga turli taomlar tortildi.' },
        ],
      },
    },
    {
      title: 'Ko‘chma ma’no nima beradi?',
      emoji: '✨',
      text: 'Ko‘p ma’noli so‘zlarning ma’nosini bilish va ulardan o‘rinli foydalanish nutqning ta’sirchan, ifodali bo‘lishiga yordam beradi.',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Ta’sirchan'],
        rows: [
          { bad: 'U juda mehribon odam.', good: 'Uning qalbi — quyosh.' },
          { bad: 'Bu xabar meni xafa qildi.', good: 'Bu xabar yuragimni tirnadi.' },
          { bad: 'Vaqt tez o‘tdi.', good: 'Vaqt uchib o‘tdi.' },
        ],
      },
      memo: { e: '🎯', d: 'Ko‘chma ma’noli so‘zni topishning oson yo‘li: uni o‘z ma’nosida tasavvur qiling. «Ko‘ngil ochmoq» — ko‘ngilda eshik yo‘q, demak ko‘chma.' },
    },
    {
      title: 'Sinfda bajaramiz (1.30)',
      emoji: '✍️',
      text: 'Quyidagi so‘zlarni ko‘chma ma’noda qo‘llab birikma tuzing. Namunalar:',
      morph: {
        items: [
          { parts: [{ t: 'qadam', c: 'blue' }], eq: 'ilk qadamlar (boshlanish)' },
          { parts: [{ t: 'to‘fon', c: 'rose' }], eq: 'qarsaklar to‘foni' },
          { parts: [{ t: 'ummon', c: 'firuza' }], eq: 'bilim ummoni' },
          { parts: [{ t: 'tug‘ilmoq', c: 'amber' }], eq: 'g‘oya tug‘ildi' },
          { parts: [{ t: 'barra', c: 'violet' }], eq: 'barra orzular' },
          { parts: [{ t: 'ulkan', c: 'orange' }], eq: 'ulkan yurak' },
        ],
      },
    },
  ],

  /* ───────────── 7-dars. Infografika ───────────── */
  infografika: [
    {
      title: 'Imlosi qiyin so‘zlar (1.36)',
      emoji: '✏️',
      text: 'Avval to‘g‘ri yozilishini eslab olamiz — bu so‘zlar keyingi topshiriqlarda ko‘p uchraydi:',
      morph: {
        items: [
          { parts: [{ t: 'respu', c: 'slate' }, { t: 'b', l: 'p emas', c: 'rose' }, { t: 'lika', c: 'slate' }] },
          { parts: [{ t: 'ajdo', c: 'slate' }, { t: 'd', l: 't emas', c: 'rose' }] },
          { parts: [{ t: 'far', c: 'slate' }, { t: 'o', l: 'a emas', c: 'rose' }, { t: 'von', c: 'slate' }] },
          { parts: [{ t: 'dem', c: 'slate' }, { t: 'o', c: 'rose' }, { t: 'kratiya', c: 'slate' }] },
          { parts: [{ t: 'k', c: 'slate' }, { t: 'o', c: 'rose' }, { t: 'nstitutsiya', c: 'slate' }] },
          { parts: [{ t: 'h', l: 'x emas', c: 'rose' }, { t: 'udud', c: 'slate' }] },
          { parts: [{ t: 'fuq', c: 'slate' }, { t: 'a', c: 'rose' }, { t: 'ro', c: 'slate' }] },
          { parts: [{ t: 'isloh', c: 'slate' }, { t: 'o', c: 'rose' }, { t: 't', c: 'slate' }] },
          { parts: [{ t: 'q', c: 'slate' }, { t: 'o', c: 'rose' }, { t: 'mita', c: 'slate' }] },
        ],
      },
    },
    {
      title: 'Infografika nima?',
      emoji: '📊',
      text: 'Infografika — ma’lumotni raqam, belgi, diagramma va qisqa matn yordamida bir qarashda tushunarli qilib ko‘rsatish usuli.',
      art: 'infografika',
      cards: [
        { e: '🔢', t: 'Raqamlar', d: 'Asosiy ko‘rsatkichlar katta yoziladi.' },
        { e: '🧩', t: 'Belgilar', d: 'Odamcha, uy, yurak — ramziy rasmlar.' },
        { e: '📈', t: 'Diagramma', d: 'O‘sish yoki kamayishni ko‘rsatadi.' },
        { e: '🏷️', t: 'Sarlavha va manba', d: 'Nima haqida, qachon, qayerdan olingan.' },
      ],
    },
    {
      title: 'Infografikani qanday o‘qiymiz?',
      emoji: '👀',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'Nima haqida? «O‘zbekiston Respublikasining demografik holati».' },
        { e: '2', t: 'Davr', d: 'Qaysi vaqt? 2023-yil yanvar–dekabr yoki 2024-yil yanvar–sentyabr.' },
        { e: '3', t: 'Birlik', d: 'Ming kishi, foiz — raqamni noto‘g‘ri tushunmaslik uchun.' },
        { e: '4', t: 'Taqqoslash', d: 'Ikki infografika bo‘lsa — davrlar bir xilmi? To‘liq yilmi yoki 9 oymi?' },
        { e: '5', t: 'Manba', d: 'stat.uz — Milliy statistika qo‘mitasi.' },
      ],
    },
    {
      title: 'Demografik holat (1.37)',
      emoji: '👨‍👩‍👧‍👦',
      text: 'Darslikdagi stat.uz infografikalaridan asosiy raqamlar (dastlabki ma’lumotlar):',
      facts: [
        { n: '37,35 mln', l: 'doimiy aholi (01.10.2024)' },
        { n: '693,9 ming', l: 'tug‘ilganlar (2024, 9 oy)' },
        { n: '51 : 49', l: 'shahar va qishloq aholisi ulushi, %' },
        { n: '9 oy', l: '2024-yil ma’lumoti to‘liq yil emas!' },
      ],
      memo: { e: '⚠️', d: 'Ikki yilni solishtirishdan oldin davrga qarang: 2023-yil — 12 oy, 2024-yil — 9 oy. Shuning uchun 2024-yilda «kam» ko‘ringan raqamlar haqiqatan kamaygan bo‘lmasligi mumkin.' },
    },
    {
      title: 'Hukmni tekshirish (1.38)',
      emoji: '✅',
      text: 'Infografikadan xulosa chiqarishda shoshilmang. To‘g‘ri va noto‘g‘ri xulosaga misollar:',
      compare: {
        labels: ['Shoshilinch xulosa', 'To‘g‘ri xulosa'],
        rows: [
          { bad: '2024-yilda tug‘ilish kamaygan.', good: '2024-yil ma’lumoti 9 oylik, uni 12 oy bilan solishtirib bo‘lmaydi.' },
          { bad: 'Ikkala yilda aholi soni bir xil.', good: 'Aholi soni o‘sgan: har yili ko‘paymoqda.' },
          { bad: 'Infografikada hamma statistika bor.', good: 'Infografikada faqat asosiy ko‘rsatkichlar bor.' },
        ],
      },
    },
    {
      title: 'Infografikadan axborot matni (1.39)',
      emoji: '📰',
      text: 'Raqamlarni bog‘lab, axborot matni tuzamiz. Bunday matnda fakt, raqam va xolis ohang bo‘ladi.',
      sents: {
        title: 'Namuna gaplar',
        items: [
          { s: '{2023-yilda|davr} O‘zbekistonda doimiy aholi soni {o‘sishda davom etdi|xulosa}.' },
          { s: 'Aholining {51 foizi|raqam} shaharda, {49 foizi|raqam} qishloqda yashaydi.' },
          { s: '{Milliy statistika qo‘mitasi|manba} ma’lumotiga ko‘ra, tug‘ilganlar orasida o‘g‘il bolalar ko‘proq.' },
        ],
      },
      memo: { d: 'Axborot matnida «menimcha», «juda zo‘r» kabi shaxsiy baholar ishlatilmaydi.' },
    },
    {
      title: 'Tanlov e’loni — infografika (1.40)',
      emoji: '📣',
      text: 'E’lon ham infografika ko‘rinishida bo‘lishi mumkin. Unda asosiy savollarga javob bo‘lishi shart:',
      tree: {
        root: '«Vatanim taraqqiyotida mening hissam»',
        branches: [
          { e: '📅', t: 'Qachon?', ex: ['2025-yil noyabr — dekabr'] },
          { e: '👥', t: 'Kimlar?', ex: ['15 yoshdan 30 yoshgacha'] },
          { e: '🎭', t: 'Yo‘nalishlar', ex: ['Adabiyot va publitsistika', 'Maqom va estrada', 'Tasviriy san’at'] },
          { e: '🌐', t: 'Qayerga?', ex: ['tanlov.uz', '10-noyabrgacha'] },
        ],
      },
    },
  ],

  /* ───────────── 8-dars. Ijodiy ish va taqdimot ───────────── */
  'ijodiy-ish': [
    {
      title: 'Infografikani takomillashtiramiz (1.41)',
      emoji: '🛠️',
      text: 'Yaxshi infografika e’tiborni tortadigan boshlanma, aniq belgilar va qisqa matndan iborat bo‘ladi.',
      cards: [
        { e: '🎯', t: 'Boshlanma', d: 'Savol yoki chaqiriq: «Siz ham Vatan taraqqiyotiga hissa qo‘shmoqchimisiz?»' },
        { e: '🔣', t: 'Ramziy belgilar', d: 'Kalendar — muddat, odamcha — ishtirokchilar, kitob — adabiyot yo‘nalishi.' },
        { e: '✂️', t: 'Qisqalik', d: 'Bir ma’lumot — bir blok. Uzun gaplar o‘rniga kalit so‘zlar.' },
      ],
    },
    {
      title: 'Ijodiy ish: «Ona yurtim — O‘zbekiston!»',
      emoji: '🎬',
      text: 'Vatan haqidagi fikrlaringizni xohlagan shaklda ifodalang. Eng muhimi — unda sizning jonli nutqingiz bo‘lsin.',
      cards: [
        { e: '🎥', t: 'Video', d: 'Mahallangiz, shahringiz haqida qisqa lavha.' },
        { e: '🎧', t: 'Audio', d: 'O‘zingiz o‘qigan she’r yoki hikoya.' },
        { e: '🖼️', t: 'Fotolavha', d: 'Suratlar jamlanmasi va ularga izoh.' },
        { e: '🎨', t: 'Rasm', d: 'O‘zingiz chizgan Vatan manzarasi.' },
      ],
    },
    {
      title: 'Taqdimot qanday o‘tkaziladi?',
      emoji: '🎤',
      steps: [
        { e: '👋', t: 'Kirish', d: 'Salomlashing, mavzuni va nima ko‘rsatishingizni ayting.' },
        { e: '📽️', t: 'Asosiy qism', d: 'Ishingizni ko‘rsating, har bir qismini 1–2 gap bilan izohlang.' },
        { e: '⚖️', t: 'Dalil', d: 'Fikringizni maqol, iqtibos yoki voqea bilan asoslang.' },
        { e: '🎯', t: 'Xulosa', d: 'Bir jumlada asosiy fikrni takrorlang va minnatdorlik bildiring.' },
      ],
      memo: { e: '⏱️', d: 'Taqdimot uchun 2–3 daqiqa yetarli. Matnni yodlamang, rejaga qarab gapiring.' },
    },
    {
      title: 'Sharh yozish (1.44)',
      emoji: '💬',
      text: 'Sinfdoshingiz taqdimotiga qisqa sharh yozing. Yaxshi sharh «zo‘r» degan bir so‘z emas — u aniq va hurmatli bo‘ladi.',
      compare: {
        labels: ['Foydasiz sharh', 'Foydali sharh'],
        rows: [
          { bad: 'Zo‘r bo‘libdi.', good: 'Mahallangiz tarixi haqidagi qismi juda qiziqarli bo‘libdi.' },
          { bad: 'Yoqmadi.', good: 'Suratlarga izoh qo‘shilsa, tushunish osonroq bo‘lardi.' },
          { bad: 'Uzun.', good: 'Xulosani qisqaroq qilsangiz, fikringiz yanada ta’sirli chiqadi.' },
        ],
      },
      memo: { d: 'Sharh formulasi: 1 ta yutuq + 1 ta taklif + 1 ta tilak.' },
    },
    {
      title: 'Vatan haqidagi so‘zlar (1.45)',
      emoji: '🔤',
      text: 'Vatan tushunchasini ifodalovchi so‘zlarni alifbo tartibida yig‘amiz:',
      examples: ['ajdod', 'bayroq', 'bolalik', 'do‘stlik', 'farzand', 'g‘urur', 'iftixor', 'madhiya', 'mustaqillik', 'ona tili', 'sadoqat', 'tarix', 'tinchlik', 'vafo', 'yurt', 'ozodlik'],
      memo: { d: 'Bu so‘zlardan ko‘chma ma’noda ham foydalaning: «yurt ostonasi», «g‘urur bayrog‘i», «bolalik bog‘i».' },
    },
    {
      title: 'Matn yaratish: «Vatan taraqqiyotida mening hissam» (1.46)',
      emoji: '📝',
      text: '200–300 so‘zli matn rejasi. Yuqoridagi so‘zlar va ko‘chma ma’noli birikmalardan foydalaning.',
      steps: [
        { e: '1', t: 'Kirish', d: 'Vatan men uchun nima? (bitta ta’rif yoki maqol)' },
        { e: '2', t: 'Fikr va dalil', d: 'Kichik ishlarim ham hissa: o‘qishim, mehnatim, odobim. Voqea bilan isbotlang.' },
        { e: '3', t: 'Kelajak', d: 'Qanday kasb egasi bo‘lib, yurtimga xizmat qilmoqchiman?' },
        { e: '4', t: 'Xulosa', d: 'Bitta yorqin jumla bilan yakunlang.' },
      ],
      sents: {
        title: 'Namuna gaplar',
        items: [
          { s: 'Vatan men uchun {bolalik bog‘imdan|ko‘chma ma’no} boshlanadi.' },
          { s: 'Har bir a’lo bahom — yurt taraqqiyotiga qo‘shilgan {kichik g‘isht|ko‘chma ma’no}.' },
        ],
      },
    },
  ],
};
