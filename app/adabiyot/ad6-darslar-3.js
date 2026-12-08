/* 6-sinf Adabiyot — 21–30-darslar (darslik: «Adabiyot 6», Z. Mirzayeva, K. Jalilov, RTM, 2022, 68–93-betlar).
   Navoiy ruboiy va hikmatlari, Avaz O‘tar she’rlari, xalq qo‘shiqlari asl holida (1929-yilgacha / xalq ijodi).
   Abay (Mirtemir tarjimasi), L. Hyuz (N. Ibrohimova tarjimasi), A. Oripov, S. Ayniy matnlari o‘z so‘zimiz bilan bayon qilingan. Uyga vazifa yo‘q. */

import { AD6_MEDIA as M } from './ad6-media';

export const AD6_D3 = {
  /* ───────────── 21-dars. Alisher Navoiy hayoti va ijodi ───────────── */
  'ad6-navoiy-hayot': [
    {
      title: 'Alisher Navoiy (1441–1501)',
      emoji: '🖋️',
      facts: [
        { n: '1441', l: '9-fevralda Hirotda tug‘ilgan' },
        { n: '4 yosh', l: 'maktabda ta’lim ola boshlagan' },
        { n: '1501', l: '3-yanvarda Hirotda vafot etgan' },
      ],
      text: 'Buyuk shoir, olim va davlat arbobi. Asl ismi — Nizomiddin Mir Alisher.',
    },
    {
      title: 'Bolalikdagi zehn',
      emoji: '📚',
      cards: [
        { e: '🐦', t: '«Qush tili»', d: 'Yetti yoshida Farididdin Attorning «Mantiq ut-tayr» asarini yod bilgan.' },
        { e: '📜', t: 'Hadislar', d: 'Olti mingdan ortiq hadisni yoddan bilgan.' },
        { e: '✍️', t: 'Ilk g‘azallar', d: 'Shu yoshlardan g‘azal yoza boshlagan.' },
        { e: '🗣️', t: '«Ikki tilli» shoir', d: 'O‘zbek va fors tillarida yuksak asarlar yaratgan.' },
      ],
    },
    {
      title: 'Hirotning homiysi',
      emoji: '🏛️',
      steps: [
        { e: '1', t: 'Kutubxonalar', d: 'O‘z hisobidan kutubxonalar qurdirgan.' },
        { e: '2', t: 'Madrasalar', d: 'Yoshlar ilm oladigan madrasalar bunyod etgan.' },
        { e: '3', t: 'Homiylik', d: 'Iste’dodli yoshlarning o‘qishiga yordam bergan.' },
        { e: '4', t: 'Madaniyat', d: 'Hirotda adabiyot, san’at va madaniyat rivojiga katta hissa qo‘shgan.' },
      ],
      memo: { e: '🤔', d: 'Buyuk inson bo‘lish uchun nimalar qilish kerak deb o‘ylaysiz? Navoiy hayotidan misol keltiring.' },
    },
    {
      title: 'Navoiy davri tili: eskirgan so‘zlar',
      emoji: '🔤',
      table: {
        head: ['Navoiy davrida', 'Bugungi ma’nosi'],
        rows: [
          ['ag‘yor', 'begona, dushman'],
          ['g‘ayr', 'boshqa, begona'],
          ['g‘arib', 'bechora'],
          ['g‘urbat', 'musofirlik, begona yurt'],
          ['shafiq', 'rahmdil, mehribon'],
          ['jahl', 'bilimsizlik, nodonlik'],
          ['tuz', 'to‘g‘ri, rost'],
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: '«Jahl» bugun «g‘azab» ma’nosida ishlatiladi, Navoiyda esa «nodonlik» degani. So‘zning ma’nosi davr bilan o‘zgaradi.' },
    },
    {
      title: 'Qo‘shimchalar qanday o‘zgargan?',
      emoji: '🧩',
      rule: 'Navoiy asarlarini o‘qiganda qo‘shimchalarning eski shakliga e’tibor bering: so‘zning o‘zagini toping, qo‘shimchani hozirgi shaklga almashtiring.',
      ruleLabel: 'O‘qish kaliti',
      table: {
        head: ['Hozir', 'Navoiy davrida', 'Misol'],
        rows: [
          ['-ga', '-g‘a', 'ato qoshig‘a'],
          ['-dan', '-din', 'birovdin'],
          ['-man', '-men', 'sevarmen'],
          ['-ib', '-ubon', 'tutubon'],
          ['-dir', 'durur', 'ag‘yor durur'],
          ['bo‘lgin', 'o‘lg‘il', 'xub o‘lg‘il'],
          ['uni', 'oni', 'bil oni'],
        ],
      },
    },
  ],

  /* ───────────── 22-dars. Alisher Navoiy ruboiylari ───────────── */
  'ad6-navoiy-ruboiy': [
    {
      title: 'Ruboiy nima?',
      emoji: '🎼',
      rule: 'Ruboiy — to‘rt misradan iborat, tugal fikr ifodalangan she’r. Odatda 1-, 2- va 4-misralar (ba’zan to‘rttala misra) qofiyalanadi.',
      ruleLabel: 'Esda tuting',
      memo: { e: '🔁', d: '5-sinfda Bobur ruboiylarini o‘qigan edik. Ulardan birini eslay olasizmi?' },
    },
    {
      title: 'Shirin so‘z haqida',
      emoji: '🍯',
      poem: {
        lines: ['Har kimki suchuk so‘z elga izhor aylar,', 'Har nechaki ag‘yor durur yor aylar.', 'So‘z qattig‘i el ko‘nglini ozor aylar,', 'Yumshog‘i ko‘ngillarni giriftor aylar.'],
        author: 'Alisher Navoiy',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['suchuk', 'shirin'], ['ag‘yor', 'dushman'], ['yor', 'do‘st'], ['giriftor', 'band, asir']],
      },
    },
    {
      title: 'Mazmunini bugungi tilda aytamiz',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Navoiy misrasi', 'Hozirgi tilda'],
        rows: [
          { bad: 'Har kimki suchuk so‘z elga izhor aylar', good: 'Kim odamlarga shirin so‘z aytsa,' },
          { bad: 'Har nechaki ag‘yor durur yor aylar', good: 'dushmanni ham do‘stga aylantiradi.' },
          { bad: 'So‘z qattig‘i el ko‘nglini ozor aylar', good: 'Qattiq so‘z odamlar ko‘nglini ranjitadi,' },
          { bad: 'Yumshog‘i ko‘ngillarni giriftor aylar', good: 'yumshoq so‘z esa ko‘ngillarni rom etadi.' },
        ],
      },
      memo: { e: '🔑', t: 'Kalit so‘zlar', d: 'suchuk so‘z, qattiq so‘z, yumshoq so‘z. G‘oya: shirin so‘z dushmanni ham do‘st qiladi.' },
    },
    {
      title: 'To‘g‘rilik haqida',
      emoji: '📏',
      poem: {
        lines: ['Kim egri erur, tuzluk emas poyasi ham,', 'Bor o‘zudek egri sud-u sarmoyasi ham.', 'Tuzluk ermas shifosi-yu voyasi ham,', 'Kim, egri kishining egridur soyasi ham.'],
        author: 'Alisher Navoiy',
      },
      memo: { e: '📖', d: 'tuzluk — to‘g‘rilik, halollik; poya — asos; sud — foyda; voya — foyda. G‘oya: egri odamning hamma ishi, hatto soyasi ham egri.' },
    },
    {
      title: 'Yaxshilar bilan suhbat',
      emoji: '🤝',
      poem: {
        lines: ['Xub el bila suhbat tutubon xub o‘lg‘il,', 'Yaxshini talab qilg‘il-u matlub o‘lg‘il.', 'Shirin so‘z ila xalqqa marg‘ub o‘lg‘il,', 'Yumshoq de hadisingni-yu, mahbub o‘lg‘il.'],
        author: 'Alisher Navoiy',
      },
      memo: { e: '📖', d: 'xub — yaxshi; matlub — istalgan; marg‘ub — yoqimli; hadis — so‘z; mahbub — sevimli.' },
    },
    {
      title: 'Ruboiylar va asosiy g‘oyalar',
      audio: M.johilAudio,
      emoji: '🗂️',
      table: {
        head: ['Ruboiy boshlanishi', 'Asosiy g‘oya', 'Kalit so‘zlar'],
        rows: [
          ['Ko‘nglungni orit…', 'Yomon xislatlardan qutul', 'yaxshi qiliq, badxo‘ylik'],
          ['El qochsa birovdin…', 'Odamlar qochadigan kishi — eng yomoni', 'el qochsa, yomoni'],
          ['G‘urbatda g‘arib…', 'Vatandek joy yo‘q', 'g‘urbat, oltun qafas'],
          ['Farzand ato qullug‘in…', 'Otaga hurmat o‘g‘ilga qaytadi', 'rioyat, siroyat'],
          ['So‘zdurki nishon berur…', 'So‘z — eng qimmatli gavhar', 'so‘z, guhar'],
          ['Johilki, hasad…', 'Hasad egasini ham kuydiradi', 'johil, hasad'],
        ],
      },
    },
  ],

  /* ───────────── 23-dars. Qofiya va radif. Navoiy hikmatlari ───────────── */
  'ad6-qofiya-radif': [
    {
      title: 'Oltin qafas va bulbul',
      audio: M.gurbatAudio,
      emoji: '🐦',
      poem: {
        lines: ['G‘urbatda g‘arib shodmon bo‘lmas emish,', 'El anga shafiq-u mehribon bo‘lmas emish.', 'Oltun qafas ichra gar qizil gul bitsa,', 'Bulbulg‘a tikandek oshiyon bo‘lmas emish.'],
        author: 'Alisher Navoiy',
      },
      memo: { e: '🏡', d: 'Oltin qafasda gul o‘ssa ham, bulbulga tikanli o‘z ini afzal. Vatan qadri shu tasvir orqali ko‘rsatilgan.' },
    },
    {
      title: 'Qofiya va radif',
      emoji: '🎯',
      rule: 'Qofiya — misralar oxiridagi ohangdosh so‘zlar. Radif — qofiyadan keyin aynan takrorlanadigan so‘z yoki so‘zlar.',
      ruleLabel: 'Adabiy tushuncha',
      morph: {
        items: [
          { parts: [{ t: 'shodmon', l: 'qofiya', c: 'amber' }, { t: 'bo‘lmas emish', l: 'radif', c: 'violet' }], d: '1-misra' },
          { parts: [{ t: 'mehribon', l: 'qofiya', c: 'amber' }, { t: 'bo‘lmas emish', l: 'radif', c: 'violet' }], d: '2-misra' },
          { parts: [{ t: 'oshiyon', l: 'qofiya', c: 'amber' }, { t: 'bo‘lmas emish', l: 'radif', c: 'violet' }], d: '4-misra' },
        ],
      },
    },
    {
      title: 'Qofiyalanish tartibi',
      emoji: '🔠',
      text: 'Qofiyadosh misralar bir xil harf bilan belgilanadi. Tartibni tuzishda radifga emas, qofiyaga qaraymiz.',
      table: {
        head: ['Ruboiy', 'Qofiyalar', 'Radif', 'Tartib'],
        rows: [
          ['Har kimki suchuk so‘z…', 'izhor – yor – ozor – giriftor', 'aylar', 'a-a-a-a'],
          ['Xub el bila suhbat…', 'xub – matlub – marg‘ub – mahbub', 'o‘lg‘il', 'a-a-a-a'],
          ['G‘urbatda g‘arib…', 'shodmon – mehribon – (bitsa) – oshiyon', 'bo‘lmas emish', 'a-a-b-a'],
        ],
      },
      memo: { e: '💡', d: 'Ruboiylar ko‘pincha a-a-b-a yoki a-a-a-a tartibida qofiyalanadi.' },
    },
    {
      title: 'Radifni toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Ko‘nglung istar yorlar birla hamisha {shod|qofiya} {bo‘l|radif},' },
          { s: 'Mendin-u kimdinki, ko‘nglung istamas, {ozod|qofiya} {bo‘l|radif}.' },
          { s: 'Farzand ato qullug‘in chu {odat|qofiya} {qilg‘ay|radif},' },
          { s: 'Har kimki atog‘a ko‘p {rioyat|qofiya} {qilg‘ay|radif}.' },
        ],
      },
    },
    {
      title: 'Navoiy hikmatlari',
      emoji: '💎',
      cards: [
        { e: '🏠', t: 'Vatan haqida', d: 'Vatan tarkini bir nafas aylama, / Yana ranji g‘urbat havas aylama.' },
        { e: '🤝', t: 'Suhbat haqida', d: 'Yaxshi kishilar birla tutar bo‘l suhbat, / To bergay amon sharirdin ul suhbat.' },
        { e: '🗣️', t: 'So‘z haqida', d: 'Ham so‘z ila elga o‘lumdan najot, / Ham so‘z ila topib o‘lik tan hayot.' },
        { e: '❤️', t: 'Samimiyat haqida', d: 'Tiling bilan ko‘nglingni bir tut.' },
      ],
      memo: { e: '🔗', d: 'Har bir hikmat qaysi ruboiyga mos keladi? Masalan, «So‘z haqida» — «So‘zdurki nishon berur…» ruboiysiga.' },
    },
    {
      title: 'Mustaqil o‘qish uchun hikmatlar',
      emoji: '📜',
      cards: [
        { e: '🌱', t: 'Foyda', d: 'Naf’ing agar xalqqa beshakdurur, / Bilki, bu naf’ o‘zungga ko‘prakdurur.' },
        { e: '⚖️', t: 'Adolat', d: 'Xaloyiqqa ko‘rma qilib benavo, / O‘zingga ravo ko‘rmaganni ravo.' },
        { e: '📚', t: 'Ilm', d: 'Yigitlikda yig‘ ilmning mahzani, / Qarilik chog‘i sarf qilg‘il ani.' },
        { e: '🙇', t: 'Adab', d: 'Adab kichik yoshlig‘larni ulug‘lar duosig‘a sazovor etar.' },
      ],
      memo: { e: '🧠', d: 'Bitta hikmatni tanlang va uni hayotiy misol bilan izohlang.' },
    },
  ],

  /* ───────────── 24-dars. Abay va Avaz O‘tar ───────────── */
  'ad6-abay-avaz': [
    {
      title: 'Ma’rifatparvarlik adabiyoti',
      emoji: '🕯️',
      text: 'XIX asr oxiri — XX asr boshida Turkiston taraqqiyotda ortda qolgan, xalq og‘ir turmushda edi. Ijodkorlar millatni savodli qilish orqali uni zulmdan qutqarishni maqsad qildi.',
      rule: 'Ma’rifatparvarlik — xalqni ilm-ma’rifat orqali uyg‘otish, savodxonlik va taraqqiyotga chaqirish g‘oyasi.',
      ruleLabel: 'Adabiy tushuncha',
    },
    {
      title: 'Mualliflar bilan tanishamiz',
      emoji: '👥',
      compare: {
        plain: true,
        labels: ['Abay (1845–1904)', 'Avaz O‘tar (1884–1919)'],
        rows: [
          { bad: 'Asl ismi — Ibrohim Qo‘nonboyev', good: 'Xiva shahrida tug‘ilgan' },
          { bad: 'Qozoq adabiyotining yorqin vakili', good: 'O‘zbek ma’rifatparvarlik adabiyoti vakili' },
          { bad: 'Madrasa va rus maktabida bir vaqtda o‘qigan', good: 'Maktab va Madamin Inoq madrasasida o‘qigan' },
          { bad: 'Shoir, o‘qituvchi, faylasuf, bastakor', good: 'She’rlarining ko‘pi qo‘shiq qilib kuylangan' },
          { bad: 'Navoiy va Jomiy ijodini sevib o‘qigan', good: 'Otasi saroy sartaroshi, san’atsevar inson bo‘lgan' },
        ],
      },
    },
    {
      title: 'Abay: «Yoshlikdan bilim izlab…»',
      video: M.abayAvazYt,
      emoji: '⏳',
      quote: { text: 'Ulg‘ayganda qarasam, qo‘lim quruq…', by: 'Abay (Mirtemir tarjimasi)' },
      steps: [
        { e: '1', t: 'Afsus', d: 'Lirik qahramon yoshligida bilim izlab yugurmaganidan, kech qo‘l cho‘zib ulgurmaganidan afsuslanadi.' },
        { e: '2', t: 'Savol', d: 'Bilimsiz qolganiga kim aybdor, deb so‘raydi va aybni o‘zidan qidiradi.' },
        { e: '3', t: 'Farzand', d: 'Farzandini bilimdan mahrum qilmay, madrasaga beradi — mansab uchun emas, ilm va adab uchun.' },
        { e: '4', t: 'Qadr', d: 'O‘lan aytishda tengi yo‘q bo‘lsa ham, qadr topolmaganidan o‘ksinadi.' },
      ],
      memo: { e: '📖', d: 'O‘lan — qozoqlarda to‘y va yig‘inlarda aytiladigan qo‘shiq. She’r o‘zbek tiliga Mirtemir tomonidan o‘girilgan.' },
    },
    {
      title: 'Avaz O‘tar: «Har tilni biluv emdi…»',
      video: M.avazQoshiqYt,
      emoji: '🌍',
      poem: {
        lines: ['Har tilni biluv emdi bani odama jondur,', 'Til vositayi robitayi olamiyondur.', 'G‘ayri tilini sa’y qiling bilgani, yoshlar,', 'Kim ilm-u hunarlar bilonki ondin ayondur.', 'Lozim siza har tilni biluv ona tilidek,', 'Bilmakka oni g‘ayrat eting foida kondur.', 'Ilm-u fan uyig‘a yuboringlar bolangizni,', 'Onda o‘qug‘onlar bori yaktoyi zamondur.', 'Zor o‘lmasun onlar dog‘i til bilmay Avazdek,', 'Til bilmaganidan oni bag‘ri to‘la qondur.'],
        author: 'Avaz O‘tar',
      },
    },
    {
      title: 'Qiyin so‘zlar',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['bani odam', 'odamlar'],
          ['robita', 'aloqa'],
          ['g‘ayri', 'o‘zga, chet'],
          ['yaktoyi zamon', 'dunyoda yagona'],
          ['kon', 'boylik manbai'],
        ],
      },
      memo: { e: '💬', d: 'Shoir nima uchun o‘zga tillarni yaxshi bilgan insonlarni «yaktoyi zamon» deydi? Til bilish odamni olam bilan qanday bog‘laydi?' },
    },
  ],

  /* ───────────── 25-dars. Abay va Avaz O‘tar she’rlarini solishtirish ───────────── */
  'ad6-abay-avaz-solishtirish': [
    {
      title: 'Ikki she’r — bitta orzu',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Abay she’riga xos', 'Avaz O‘tar she’riga xos'],
        rows: [
          { bad: 'O‘z hayotidan afsus — kechikkan pushaymonlik', good: 'Yoshlarga to‘g‘ridan-to‘g‘ri da’vat — «sa’y qiling!»' },
          { bad: 'Asosiy mavzu — umuman bilim', good: 'Asosiy mavzu — til bilish' },
          { bad: 'Farzandini madrasaga bergani bilan dalillaydi', good: 'Til olamni bog‘lashini aytib dalillaydi' },
          { bad: 'Qozoqchadan tarjima', good: 'O‘zbek mumtoz tilida yozilgan' },
        ],
      },
      memo: { e: '🤝', t: 'Har ikkisiga xos', d: 'Ilm-ma’rifatga chaqiriq, farzandlarni o‘qitish orzusi, bilimsizlikdan chekilgan alam.' },
    },
    {
      title: 'Lirik qahramonning alami',
      emoji: '💔',
      sents: {
        items: [
          { s: 'Abay qahramoni: kech qo‘l cho‘zdi va {ulgurmadi|afsus}.' },
          { s: 'Avaz O‘tar: til bilmaganidan {bag‘ri to‘la qon|alam}.' },
          { s: 'Har ikkisi o‘z alamidan {yoshlarga saboq|xulosa} chiqaradi.' },
        ],
      },
      memo: { e: '🤔', d: 'Tasavvur qiling: Avaz O‘tar ko‘p til bilganida nimalarga erishishi mumkin edi?' },
    },
    {
      title: 'Avaz O‘tar: yaxshilar suhbati',
      emoji: '🌿',
      poem: {
        lines: ['Ayla yaxshi birla suhbat, ey Avaz,', 'Toki topgaysan saodat, ey Avaz.', 'Do‘stlarim bo‘lsin desang ahli jahon,', 'Xulqi xushlukni qil odat, ey Avaz.'],
        author: 'Avaz O‘tar',
      },
      memo: { e: '🔗', d: 'Bu misralar Navoiyning «Xub el bila suhbat tutubon xub o‘lg‘il» ruboiysi bilan qanday hamohang? Radifni toping: «ey Avaz».' },
    },
    {
      title: 'Xalq uchun fidoyilik',
      emoji: '🏫',
      poem: {
        lines: ['Fidoyi xalqim o‘lsun tanda jonim,', 'Bo‘lub qurbon anga ruhi ravonim.', 'Gar o‘lsam darbadar mazlumlar uchun,', 'Budur maqsudi qalbi notavonim.', 'Mani solsa fano yo‘liga davron,', 'Yurur ustimdin avlodi zamonim.', 'Umidim: yashasin maktab bolasi,', 'Alar har biri bir sheri jayonim.'],
        author: 'Avaz O‘tar',
      },
      memo: { e: '📖', d: 'fano — yo‘qlik, o‘lim; jayon — qo‘rqmas. Shoir umidini kimga bog‘laydi?' },
    },
    {
      title: 'Esse yozamiz: uch xatboshi',
      emoji: '📝',
      steps: [
        { e: '1', t: 'Umumiy g‘oya', d: 'Bitta-ikkita gap: «Men kelajak uchun … muhim deb hisoblayman.»' },
        { e: '2', t: 'Birinchi dalil', d: 'G‘oyani isbotlovchi fikr va unga misol.' },
        { e: '3', t: 'Ikkinchi dalil', d: 'Yana bir fikr va misol. Kerak bo‘lsa, qisqa xulosa.' },
      ],
      memo: { e: '💡', d: 'Mavzu: «Qaysi soha yoki fan kelajak uchun muhim?» Abay va Avaz O‘tar fikrlaridan dalil sifatida foydalanish mumkin.' },
    },
  ],

  /* ───────────── 26-dars. 2-BSB. Asar tahlili ───────────── */
  'ad6-bsb-2': [
    {
      title: '2-BSB: asar tahlili',
      emoji: '🧾',
      text: 'Bugun II chorakda o‘rgangan bilimlarimiz asosida she’riy asarni mustaqil tahlil qilamiz: g‘oya, kalit so‘zlar, qofiya va radif, muallifning munosabati.',
      memo: { e: '⏱️', d: 'Ish vaqti — 40 daqiqa. Har bir javobni matndan dalil bilan asoslang.' },
    },
    {
      title: 'Tahlil uchun matn',
      emoji: '📜',
      poem: {
        lines: ['Har kimgaki egrilikka ovoza durur,', 'Tuz jodda ila yo‘lidin oza durur.', 'Tuzlukda tarab behad-u andoza durur,', 'Kim rost durur, yuzi oning toza durur.'],
        author: 'Alisher Navoiy',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['jodda', 'yo‘l'], ['tuz', 'to‘g‘ri, rost'], ['tuzluk', 'to‘g‘rilik'], ['tarab', 'shodlik, xursandlik']],
      },
    },
    {
      title: 'Tahlil rejasi',
      emoji: '🗺️',
      steps: [
        { e: '1', t: 'Mazmun', d: 'Ruboiy mazmunini hozirgi tilda 2–3 gap bilan ayting.' },
        { e: '2', t: 'G‘oya', d: 'Asosiy g‘oyani bitta gap bilan ifodalang.' },
        { e: '3', t: 'Kalit so‘zlar', d: 'G‘oyani tushunishga yordam beradigan 2–3 so‘zni toping.' },
        { e: '4', t: 'Qofiya va radif', d: 'Qofiyalarni, radifni va qofiyalanish tartibini yozing.' },
        { e: '5', t: 'Bog‘lash', d: 'Ruboiyni o‘qigan boshqa asarlaringiz (masalan, «Kim egri erur…») bilan solishtiring.' },
      ],
    },
    {
      title: 'Baholash mezoni',
      emoji: '📊',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Mazmunni to‘g‘ri tushunish', '10'],
          ['Asosiy g‘oya va kalit so‘zlar', '10'],
          ['Qofiya, radif, qofiyalanish tartibi', '10'],
          ['Fikrni matndan dalil bilan asoslash', '10'],
          ['Savodxonlik va izchil bayon', '10'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 50 ball.' },
    },
    {
      title: 'O‘zingizni tekshiring',
      emoji: '✅',
      cards: [
        { e: '🔎', t: 'Qofiya', d: 'ovoza – oza – andoza – toza' },
        { e: '🔁', t: 'Radif', d: 'durur' },
        { e: '🔠', t: 'Tartib', d: 'a-a-a-a' },
        { e: '💡', t: 'G‘oya', d: 'Rostgo‘y, to‘g‘ri odamning yuzi doim yorug‘.' },
      ],
      memo: { e: '🙋', d: 'Bu namuna javoblar ishni topshirgandan keyin ko‘rsatiladi.' },
    },
  ],

  /* ───────────── 27-dars. Lengston Hyuz: muallif, o‘qishga tayyorlanamiz ───────────── */
  'ad6-hyuz-muallif': [
    {
      title: 'Lengston Hyuz (1902–1967)',
      emoji: '🎷',
      facts: [
        { n: '1902', l: 'AQShning Missuri shtatida tug‘ilgan' },
        { n: '1930-yillar', l: 'O‘zbekistonga ham tashrif buyurgan' },
        { n: '1967', l: 'vafot etgan' },
      ],
      text: 'AQSh adabiyotining ko‘zga ko‘ringan vakili: shoir, yozuvchi, dramaturg.',
    },
    {
      title: 'Buvisining saboqlari',
      emoji: '👵',
      text: 'O‘sha davrda AQShda qora tanlilarga nisbatan adolatsizlik hukmron edi. Lengston ko‘p vaqtini buvisi qaramog‘ida o‘tkazdi va undan qora tanlilar hech kimdan kam emasligini, o‘z nasl-nasabi bilan faxrlanishni o‘rgandi.',
      memo: { e: '💡', d: 'Bu tarbiya keyinchalik unga asarlarida o‘zligini uyalmasdan ifodalashga yordam berdi.' },
    },
    {
      title: 'Hayot yo‘li',
      emoji: '🛤️',
      steps: [
        { e: '1', t: 'Maktab', d: 'She’r va hikoyalar yozgan, maktab gazetasida faol ishlagan.' },
        { e: '2', t: 'Kolumbiya universiteti', d: 'Nufuzli oliygohga kirgan, ammo qora tanlilarga munosabat tufayli ketishga majbur bo‘lgan.' },
        { e: '3', t: 'Mehnat va sayohat', d: 'Turli joylarda ishlagan, boshqa davlatlarga sayohat qilgan.' },
        { e: '4', t: 'Linkoln universiteti', d: 'O‘qishni shu yerda tugatgan.' },
        { e: '5', t: 'Ijod', d: 'Oddiy insonlar taqdiri haqida ko‘plab asarlar yaratgan.' },
      ],
    },
    {
      title: 'Asarni o‘qishga tayyorlanamiz',
      emoji: '🗽',
      cards: [
        { e: '🏙️', t: 'Joy', d: 'Harlem — Nyu-York shahrining asosan qora tanlilar yashaydigan qismi.' },
        { e: '🕰️', t: 'Vaqt', d: 'XX asrning o‘rtalari.' },
        { e: '👜', t: 'Voqea', d: 'Bir ayolning sumkasini o‘g‘irlamoqchi bo‘lgan bola haqida.' },
        { e: '🙏', t: 'Sarlavha', d: '«Rahmat sizga, xonim» — kim, kimga va nima uchun rahmat aytadi?' },
      ],
    },
    {
      title: 'Fikrlashga savollar',
      emoji: '💬',
      steps: [
        { e: '1', t: 'Rahmat', d: 'Oxirgi marta kimga va nima uchun rahmat aytgansiz?' },
        { e: '2', t: 'Tanbeh', d: 'Nojo‘ya ish qilganingizda atrofingizdagilar qanday tanbeh berishgan?' },
        { e: '3', t: 'Yo‘l', d: 'Xatoni tushuntirishning qaysi yo‘li sizga ko‘proq ta’sir qilgan: urishishmi yoki tushuntirishmi?' },
      ],
    },
  ],

  /* ───────────── 28-dars. «Rahmat sizga, xonim»: asar matni ───────────── */
  'ad6-hyuz-matn': [
    {
      title: 'Tungi ko‘chada',
      video: M.hyuzYt,
      emoji: '🌃',
      text: 'Tungi soat o‘n birlarda katta sumkasini yelkasiga osgan to‘la bir ayol yolg‘iz ketayotgan edi. Bir bola yugurib kelib sumkani yulqib oldi, lekin sumka og‘irlik qilib, bola muvozanatini yo‘qotdi va yiqildi.',
      memo: { e: '🤔', d: 'Ayolning birinchi harakati sizda qanday taassurot qoldirdi? U bolaning yoqasidan olib, qo‘yib yubormadi.' },
    },
    {
      title: 'Voqealar zanjiri',
      emoji: '🔗',
      steps: [
        { e: '1', t: 'Ushlanish', d: 'Ayol bolani ushlab, sumkasini qaytartiradi va uyiga olib ketadi.' },
        { e: '2', t: 'Yuvinish', d: 'Uyda eshikni ochiq qoldirib, bolaga — Rojerga — yuzini yuvishni buyuradi.' },
        { e: '3', t: 'Tan olish', d: 'Rojer zamsha tufli olish uchun pul kerakligini aytadi.' },
        { e: '4', t: 'Ishonch', d: 'Ayol sumkasini kursida qoldirib, orqasiga qaramaydi. Rojer ko‘rinadigan joyga o‘tirib oladi.' },
        { e: '5', t: 'Dasturxon', d: 'Birga ovqatlanishadi; ayol bolaning o‘tmishini so‘ramay, o‘z ishi haqida gapiradi.' },
        { e: '6', t: 'Saboq', d: 'Ayol unga tufli uchun o‘n dollar berib, yomon yo‘lga kirmaslikni tayinlaydi.' },
      ],
    },
    {
      title: 'Kutilmagan javob',
      emoji: '😮',
      quote: { text: 'Bir og‘iz so‘rasang bo‘ldi edi…', by: 'Luella xonim (N. Ibrohimova tarjimasi)' },
      text: 'Rojer jazo kutayotgan edi — hatto «Meni politsiyaga topshirasizmi?» deb so‘raydi. Ayol esa so‘rasa, o‘zi yordam berishi mumkinligini aytadi. Bola hayratdan «Rostdanmi, xonim?!» deb yuboradi.',
    },
    {
      title: 'Ochiq eshik',
      emoji: '🚪',
      compare: {
        plain: true,
        labels: ['Rojer qila olardi', 'Rojer nima qildi?'],
        rows: [
          { bad: 'Ochiq eshikdan qochib ketish', good: 'Yuvinish uchun rakovina tomonga yurdi' },
          { bad: 'Kursidagi sumkani olib qochish', good: 'Ayol ko‘rib turadigan joyga o‘tirdi' },
          { bad: 'Indamay ovqatlanish', good: 'Do‘kondan biror narsa olib kelishni taklif qildi' },
        ],
      },
      memo: { e: '💡', d: 'Ayol bolaga ishonch bildirdi — bola esa bu ishonchni yo‘qotishni istamadi.' },
    },
    {
      title: 'Hikoya yakuni',
      emoji: '🙏',
      text: 'Ayol bolani eshikkacha kuzatib qo‘yadi. Rojer unga yaxshi so‘z aytmoqchi bo‘ladi, ammo munosib so‘z topolmay, faqat pichirlab rahmat ayta oladi. Shundan keyin ular boshqa uchrashmaydi.',
      memo: { e: '🤔', d: '«Oyoq kiyim orzusi oyoqlaringni yomon yo‘lga boshlamasin» degan maslahatni qanday tushundingiz?' },
    },
  ],

  /* ───────────── 29-dars. «Rahmat sizga, xonim»: muhokama ───────────── */
  'ad6-hyuz-muhokama': [
    {
      title: 'Hikoya g‘oyalari',
      emoji: '💬',
      steps: [
        { e: '1', t: 'G‘oya', d: 'Asarda qanday g‘oyalar ilgari surilgan? Qaysi biri eng muhim?' },
        { e: '2', t: 'Maqsad', d: 'Luella xonim Rojerni nima uchun uyiga olib keldi? Faqat ovqatlantirish uchunmi?' },
        { e: '3', t: 'O‘zgarish', d: 'Ayol va bola haqidagi fikringiz o‘qish davomida qanday o‘zgardi?' },
        { e: '4', t: 'Kelajak', d: 'Bu voqea Rojerning keyingi hayotiga qanday ta’sir qiladi deb o‘ylaysiz?' },
      ],
    },
    {
      title: 'Qahramon qanday tasvirlanadi?',
      emoji: '🎭',
      rule: 'Muallif qahramon xarakterini uning nutqi, xatti-harakatlari, yashash joyi va buyumlari orqali ochib beradi.',
      ruleLabel: 'Badiiy tahlil asoslari',
      cards: [
        { e: '🗣️', t: 'Nutq', d: 'Qahramon nima va qanday gapiradi?' },
        { e: '🏃', t: 'Harakat', d: 'Qiyin vaziyatda o‘zini qanday tutadi?' },
        { e: '🏠', t: 'Joy', d: 'Qayerda, qanday sharoitda yashaydi?' },
        { e: '🎒', t: 'Buyum', d: 'Qanday narsalari bor?' },
      ],
    },
    {
      title: 'Ikki misol',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Nima tasvirlangan?', 'Qahramon haqida nima bilamiz?'],
        rows: [
          { bad: 'Ayniyning «Sudxo‘rning o‘limi» qissasida Qori Ishkamba soch oldirib, pul to‘lamay chiqib ketadi, «Maydam yo‘q» deb bahona qiladi', good: 'U haddan tashqari ziqna, pul sarflashni yoqtirmaydi' },
          { bad: 'X. Husayniyning romanida qahramonning uyi — marmar pol, qimmat gilam, billur qandil, otasining qirol bilan surati', good: 'U badavlat va obro‘li xonadondan' },
        ],
      },
    },
    {
      title: 'Luella xonim va Rojer',
      emoji: '🗂️',
      table: {
        head: ['Qahramon', 'Qanday inson?', 'Qanday bilib olamiz?'],
        rows: [
          ['Luella xonim', 'bosiq, o‘zini yo‘qotmaydigan', 'sumkasi yulqilganda bolani qo‘lidan chiqarmadi'],
          ['Luella xonim', 'mehribon, g‘amxo‘r', 'bolani yuvintirib, ovqatlantirdi'],
          ['Luella xonim', 'dono, kamtar', 'o‘zi ham yoshlikda xato qilganini yashirmadi'],
          ['Rojer', 'zaif, nimjon', 'sumka og‘irligidan yiqilib tushdi'],
          ['Rojer', 'yolg‘iz, qarovsiz', 'uyida yuzini yuv deydigan odam yo‘q'],
          ['Rojer', 'vijdonli', 'sumkani olib qochmay, ayolning ishonchini oqladi'],
        ],
      },
    },
    {
      title: 'Guruhlarda ishlaymiz',
      emoji: '👥',
      steps: [
        { e: '1', t: 'Epizod', d: 'Sizga eng kuchli ta’sir qilgan lavhani tanlang.' },
        { e: '2', t: 'Qahramon tilidan', d: 'Uni Luella xonim yoki Rojer nomidan bayon qiling.' },
        { e: '3', t: 'Solishtirish', d: 'Qahramon tilidan aytilganda nima o‘zgardi? Nima uchun?' },
      ],
      memo: { e: '✍️', d: 'Ijodiy ish: «O‘zgarishimga sabab bo‘lgan inson» mavzusida insho rejasini tuzing — u kim, undan nima o‘rgandingiz, qaysi so‘zi yoki harakati ta’sir qildi?' },
    },
  ],

  /* ───────────── 30-dars. Fanlararo aloqa: Adabiyot va ona tili. Takrorlash ───────────── */
  'ad6-adabiyot-ona-tili': [
    {
      title: 'Bahor: ikki xil tasvir',
      emoji: '🌸',
      text: 'Darslik yoki ensiklopediyani ma’lumot olish uchun o‘qiymiz. Badiiy asarni-chi? Ikki matndagi bahor tasvirini solishtiramiz.',
      compare: {
        plain: true,
        labels: ['Ensiklopediya matni', 'Abdulla Oripov she’ri'],
        rows: [
          { bad: 'Havo isiydi, kunlar uzayadi, tunlar qisqaradi', good: 'Shamollar kaftini ishqalab uyg‘onadi, quyosh tik ko‘tariladi' },
          { bad: 'O‘simliklar uyg‘onadi, gullar ochiladi', good: 'Tog‘lar yukini tashlab, yelkasini ko‘taradi; maysa bosh silkitadi' },
          { bad: 'Faqat fakt — muallif munosabati yo‘q', good: 'Shoir hayotni ulug‘ hamroh deb qutlaydi' },
        ],
      },
    },
    {
      title: 'Ilmiy va badiiy uslub',
      emoji: '📘',
      rule: 'Ilmiy uslubda fikr aniq, his-tuyg‘usiz, faktlar bilan beriladi. Badiiy uslubda esa obrazli so‘zlar, jonlantirish, o‘xshatish orqali muallifning his-tuyg‘usi ifodalanadi.',
      ruleLabel: 'Adabiyot va ona tili',
      quote: { text: 'Yellar ham uyg‘ondi ishqalab kaftin…', by: 'Abdulla Oripov' },
      memo: { e: '🔍', d: 'Bu misrada shamol insonga o‘xshatib jonlantirilgan: u xuddi uyqudan turgan odamdek kaftlarini ishqalaydi.' },
    },
    {
      title: 'Qaysi uslub?',
      emoji: '🧪',
      sents: {
        items: [
          { s: '{Yilning bu faslida kunlar uzayadi.|ilmiy}' },
          { s: '{Maysalar yashil boshini silkitib salom berdi.|badiiy}' },
          { s: '{Suv 100 darajada qaynaydi.|ilmiy}' },
          { s: '{Bulutlar ko‘z yoshini to‘kib yig‘ladi.|badiiy}' },
        ],
      },
      memo: { e: '✍️', d: 'Guruhlarda: tabiatda suvning aylanishini bir necha gapdan iborat badiiy matn qilib tasvirlang.' },
    },
    {
      title: 'Takrorlash: xalq qo‘shiqlari',
      emoji: '🎶',
      cards: [
        { e: '💗', t: 'Lirik', d: 'Bug‘doy soldim tegirmonning do‘liga, / Ikki ko‘zim oshiq yorning yo‘lida.' },
        { e: '⚙️', t: 'Mehnat', d: 'Yorg‘uchoq yalpoqqina, / Un qilar oppoqqina. / Yorg‘uchoq xir-xir etar, / Mushtdakkina xamir etar.' },
        { e: '💗', t: 'Lirik', d: 'Oq ilon, oppoq ilon, / Oydinda yotganing qani?' },
      ],
      memo: { e: '🤔', d: 'Yorg‘uchoq — qo‘l tegirmoni. Qo‘shiq nega mehnat qo‘shiqlariga kiradi? Matndan dalil keltiring.' },
    },
    {
      title: 'Takrorlash: Navoiy ruboiysi',
      emoji: '🖋️',
      poem: {
        lines: ['Til so‘z ila to qizitdi hangomimni,', 'Bir ham tiya olmadim bu xudkomimni.', 'Har necha itikroq ayladi xomimni,', 'Ul xoma qaroroq ayladi nomimni.'],
        author: 'Alisher Navoiy',
      },
      memo: { e: '📖', d: 'hangom — payt; xudkom — faqat o‘z manfaatini ko‘zlovchi; itik — o‘tkir; xoma — qalam. Qofiyalanish tartibini toping (a-a-a-a).' },
    },
  ],
};
