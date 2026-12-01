/* 7-sinf Ona tili — 6–10-darslar (darslik: «Ona tili 7», RTM, 2022, 17–28-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D2 = {
  /* ───────────── 6-dars. «Qahramonlar nega kerak?» Test ───────────── */
  'ot7-6': [
    {
      title: '«Qahramonlar nega kerak?»',
      emoji: '🗼',
      text: 'Ibrohim Azizning maqolasi to‘rt qismdan iborat. Muallif inson hayotida qahramonning o‘rni haqida mulohaza yuritadi.',
      steps: [
        { e: '1', t: 'Qahramon — mayoq', d: 'Inson oldinga undab turuvchi tayanchsiz yashay olmaydi: oilada ham, mahallada ham, xalqda ham shunday.' },
        { e: '2', t: 'Tengdoshlar bahsi', d: 'Kimdir zamonaviy yoshlarni, kimdir sportchilarni, kimdir dehqon, olim yoki xonandalarni qahramon deydi. Har kim o‘zicha haq.' },
        { e: '3', t: 'O‘lmas qahramonlar', d: 'Amir Temur, Jaloliddin Manguberdi kabi buyuklar bilan faxrlanamiz, ammo ular bilan oramizda katta vaqt masofasi bor.' },
        { e: '4', t: 'O‘z zamonamiz qahramoni', d: 'Biz bilan bir xil imkoniyatga ega bo‘lib, irodasi, aqli, qobiliyati bilan bizdan o‘zib ketgan, ortidan ergashtiradigan inson.' },
      ],
    },
    {
      title: 'Ko‘chma ma’noli so‘zlar',
      emoji: '✨',
      sents: {
        items: [
          { s: 'Inson qahramonsiz, oldinga undab turuvchi {mayoqsiz|yo‘lboshchisiz} yashashi mushkul.', d: 'Mayoq — kemalarga yo‘l ko‘rsatuvchi minora. Matnda: yo‘l ko‘rsatuvchi inson.' },
          { s: 'Buyuklarimiz avlodlar uchun {yo‘lchi yulduz|yo‘l ko‘rsatuvchi} bo‘lib kelmoqda.', d: 'Qadimda yo‘lovchilar yulduzga qarab yo‘l topgan.' },
          { s: 'Ular tarixda {o‘chmas iz|unutilmas nom} qoldirgan.' },
          { s: 'Biz o‘zgarishlar {to‘lqinida|jarayonida} yashayapmiz.' },
        ],
      },
    },
    {
      title: 'Bir so‘z — ikki ma’no',
      emoji: '🔤',
      tree: {
        root: 'Ko‘p ma’noli so‘zlar',
        branches: [
          { e: '📅', t: 'kundalik', ex: ['1) har kungi, odatdagi: kundalik hayot', '2) yozib boriladigan daftar: kundalikka baho qo‘ydi'] },
          { e: '🦸', t: 'qahramon', ex: ['1) jasorati bilan tanilgan shaxs: urush qahramoni', '2) asar yoki voqea ishtirokchisi: hikoya qahramoni'] },
          { e: '⭐', t: 'yulduz', ex: ['1) osmon jismi: tunda yulduz charaqladi', '2) mashhur shaxs: estrada yulduzi'] },
          { e: '⏳', t: 'davr', ex: ['1) tarixiy vaqt: Temuriylar davri', '2) bir avlod yashagan vaqt: bizning davrimiz'] },
        ],
      },
    },
    {
      title: 'Shakldosh o‘zaklar',
      emoji: '🧬',
      text: 'Matndagi ayrim so‘zlarning o‘zagi boshqa so‘z bilan shakldosh:',
      morph: {
        items: [
          { parts: [{ t: 'dunyo', l: 'ot', c: 'blue' }, { t: 'ga', l: 'qo‘shimcha', c: 'rose' }], d: '1) olam, koinot; 2) boylik, davlat.' },
          { parts: [{ t: 'yosh', l: 'o‘zak', c: 'blue' }, { t: 'lar', l: 'qo‘shimcha', c: 'rose' }], d: '1) yoshi kichik inson; 2) ko‘z yoshi.' },
          { parts: [{ t: 'yon', l: 'o‘zak', c: 'blue' }, { t: 'imiz', l: 'qo‘shimcha', c: 'rose' }], d: '1) biror narsaning yonboshi; 2) «yonmoq» fe’li.' },
          { parts: [{ t: 'o‘ch', l: 'o‘zak', c: 'blue' }, { t: 'mas', l: 'qo‘shimcha', c: 'rose' }], d: '1) o‘chmoq (olov); 2) qasos.' },
        ],
      },
    },
    {
      title: 'Matn asosidagi test',
      emoji: '📝',
      text: 'Darslikdagi testlar. Javoblar matn mazmunidan aniqlandi (darslikda kalit berilmagan).',
      table: {
        head: ['Savol', 'Javob', 'Nega?'],
        rows: [
          ['1. Bosh g‘oyaga mos xulosa', 'B', 'Inson qahramonsiz, mayoqsiz yashashi mushkul — butun matn shu fikrni isbotlaydi.'],
          ['2. Tarixiy shaxslarni nega «yonimizda his qilolmaymiz»?', 'C', 'Hayot tarzimiz va fikrlashimiz ular yashagan davrdan keskin farq qiladi.'],
          ['3. «Mayoq» so‘zining ma’nosi', 'C', 'Yo‘lboshchi — qahramon ma’nosida.'],
          ['4. Zamonamiz qahramoni sifatlari qaysi qismda?', 'D', '4-qismda: iroda, aql-zakovat, favqulodda qobiliyat.'],
        ],
      },
    },
    {
      title: 'Tarixdagi qahramonlar',
      emoji: '🏰',
      art: 'jang',
      text: 'Sinfda og‘zaki taqdimot: guruhlar bitta tarixiy shaxsni tanlab, reja asosida gapiradi.',
      steps: [
        { e: '👤', t: 'Qahramonning ismi', d: 'Masalan: Amir Temur, Jaloliddin Manguberdi, Mirzo Ulug‘bek.' },
        { e: '📜', t: 'Tarixdagi o‘rni', d: 'U qaysi davrda yashagan, qanday ishlarni qilgan?' },
        { e: '💎', t: 'Fazilatlari', d: 'Jasorat, adolat, ilmga muhabbat…' },
        { e: '🌱', t: 'Munosib avlod bo‘lish', d: 'Biz bugun nimalar qilishimiz kerak?' },
      ],
    },
  ],

  /* ───────────── 7-dars. Tovush almashishi, tushishi, ortishi ───────────── */
  'ot7-7': [
    {
      title: 'So‘z o‘zgarganda tovush ham o‘zgaradi',
      emoji: '🔊',
      text: 'Qo‘shimcha qo‘shilganda yoki ikki so‘z qo‘shilib aytilganda ba’zan tovush o‘zgaradi: o‘rnini boshqa tovush egallaydi, tushib qoladi yoki yangi tovush paydo bo‘ladi.',
      morph: {
        title: 'Darslikdagi namuna',
        items: [
          { parts: [{ t: 'yosh', c: 'blue' }, { t: '+ a', c: 'rose' }, { t: '= yasha', l: 'o → a almashdi', c: 'amber' }] },
          { parts: [{ t: 'o‘sha', c: 'blue' }, { t: '+ day', c: 'rose' }, { t: '= o‘shanday', l: 'n ortdi', c: 'firuza' }] },
          { parts: [{ t: 'qila olmaymiz', c: 'blue' }, { t: '= qilolmaymiz', l: 'a tushdi', c: 'violet' }] },
        ],
      },
    },
    {
      title: 'Uch xil fonetik hodisa',
      emoji: '🌳',
      tree: {
        root: 'Fonetik hodisalar',
        branches: [
          { e: '🔁', t: 'Tovush almashishi', d: 'Bir tovush o‘rnida boshqasi keladi.', ex: ['qayna + q → qaynoq', 'to‘qi + uvchi → to‘quvchi', 'o‘qi + uvchi → o‘quvchi', 'tara + q → taroq'] },
          { e: '➖', t: 'Tovush tushishi', d: 'So‘zdagi tovush tushib qoladi.', ex: ['qayir + il → qayril', 'ikki + ala → ikkala', 'sust + ay → susay', 'og‘iz + i → og‘zi', 'burun + i → burni'] },
          { e: '➕', t: 'Tovush ortishi', d: 'So‘zga yangi tovush qo‘shiladi.', ex: ['achi + q → achchiq', 'u + da → unda', 'shu + day → shunday', 'bu + ga → bunga'] },
        ],
      },
      memo: { e: '✏️', t: 'Yodda tuting', d: 'Bu so‘zlarda tovush o‘zgarishi yozuvda ham aks etadi: «og‘zi», «burni», «qaynoq» — shunday yoziladi.' },
    },
    {
      title: 'Jadvaldagi so‘zlarni tahlil qilamiz',
      emoji: '🔬',
      compare: {
        plain: true,
        labels: ['So‘z', 'Tahlil'],
        rows: [
          { bad: 'achchiq', good: 'achi + q — ch tovushi ortgan (tovush ortishi)' },
          { bad: 'unda', good: 'u + da — n tovushi ortgan (tovush ortishi)' },
          { bad: 'shunday', good: 'shu + day — n tovushi ortgan (tovush ortishi)' },
          { bad: 'qayril', good: 'qayir + il — i tushgan (tovush tushishi)' },
          { bad: 'ikkala', good: 'ikki + ala — i tushgan (tovush tushishi)' },
          { bad: 'susay', good: 'sust + ay — t tushgan (tovush tushishi)' },
          { bad: 'angla', good: 'ong + la — o → a (tovush almashishi)' },
          { bad: 'qaynoq', good: 'qayna + q — a → o (tovush almashishi)' },
          { bad: 'to‘quvchi', good: 'to‘qi + uvchi — i → u (tovush almashishi)' },
        ],
      },
    },
    {
      title: 'Og‘zaki nutqda tovush tushishi',
      emoji: '🗣️',
      text: 'Ikki so‘z qo‘shilib aytilganda ham tovush tushadi. Bunday shakllar asosan og‘zaki va badiiy nutqda uchraydi:',
      compare: {
        plain: true,
        labels: ['To‘liq shakl', 'Qisqargan shakl'],
        rows: [
          { bad: 'qila olmaymiz', good: 'qilolmaymiz' },
          { bad: 'bora oladi', good: 'boroladi' },
          { bad: 'ayta olmaydi', good: 'aytolmaydi' },
          { bad: 'ko‘ra olmaydi', good: 'ko‘rolmaydi' },
        ],
      },
      memo: { e: '💡', d: 'Rasmiy matnda to‘liq shaklni ishlatgan ma’qul: «bora oladi».' },
    },
    {
      title: 'Matndan topamiz',
      emoji: '🔎',
      text: '«Qahramonlar nega kerak?» matnidagi gaplar:',
      sents: {
        items: [
          { s: 'Inson qahramonsiz {yashashi|almashish: yosh+a} mushkul.' },
          { s: 'Masalan, {o‘sha|ko‘rsatish olmoshi} qahramon bo‘lmasa, tayanch nuqta yo‘qolgan{day|o‘xshatish} bo‘ladi.' },
          { s: 'Ularni zamonamiz qahramoni sifatida yonimizda his {qilolmaymiz|tushish: qila olmaymiz}.' },
          { s: 'Bugungi avlod ularga {yeta olishi|to‘liq shakl} mushkul.' },
        ],
      },
    },
    {
      title: 'Gaplarni bog‘laymiz',
      emoji: '🔗',
      text: 'Matndagi gaplar bir-biriga maxsus so‘zlar orqali bog‘lanadi. Takrorni ham shular yordamida yo‘qotamiz:',
      sents: {
        items: [
          { s: 'Har bir davrning o‘z qahramonlari bor. {Insonlar|takror} o‘z qahramonlariga o‘xshashga harakat qiladi.' },
          { s: 'Har bir davrning o‘z qahramonlari bor. {Odamlar ularga|olmosh bilan bog‘lash} o‘xshashga harakat qiladi.' },
          { s: '{Menimcha,|kirish so‘z} qahramonga intilish orzuni aniqlashtiradi. {Qolaversa,|bog‘lovchi vosita} u maqsad sari undaydi.' },
        ],
      },
      examples: ['buni', 'masalan', 'ularga', 'menimcha', 'qolaversa', 'shu sababli', 'darhaqiqat'],
    },
  ],

  /* ───────────── 8-dars. Zamonamiz qahramonlari. Olinma so‘zlar. Shaxsiy xat ───────────── */
  'ot7-8': [
    {
      title: 'Yurtimizni dunyoga tanitayotganlar',
      emoji: '🌟',
      art: 'sport',
      cards: [
        { e: '🔬', t: 'Dilfuza Egamberdiyeva', d: 'Dunyo tan olgan mikrobiolog olima. Germaniya, Finlandiya, Angliya, Italiya, Xitoy, AQSh universitetlarida ishlagan, xalqaro loyihalarga rahbarlik qilgan. «Ilm-fandagi ayollar» xalqaro mukofoti sovrindori.' },
        { e: '🥊', t: 'Bahodir Jalolov', d: 'O‘ta og‘ir vazndagi bokschi. 2019-yilda jahon chempioni, Tokio Olimpiadasi chempioni bo‘lgan. «O‘zbekiston iftixori» unvoni bilan taqdirlangan.' },
        { e: '💻', t: 'Akmaljon Usvaliyev', d: 'Yura olmasa ham tinim bilmaydigan tadbirkor: kompyuter xizmatini yo‘lga qo‘ygan, 40 ga yaqin shogird yetishtirgan, 15 kishini ish bilan ta’minlagan.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Tokio-2020 Olimpiadasi pandemiya sababli 2021-yilda o‘tgan. Bahodir Jalolov 2024-yilgi Parij Olimpiadasida ham oltin medal olgan — darslikdan keyingi yangilik.' },
    },
    {
      title: 'Qahramon mashhur bo‘lishi shartmi?',
      emoji: '🤔',
      compare: {
        plain: true,
        labels: ['Mashhur qahramon', 'Oddiy qahramon'],
        rows: [
          { bad: 'Olimpiada chempioni', good: 'Kechasi navbatchilik qilgan shifokor' },
          { bad: 'Xalqaro mukofot olgan olim', good: 'Farzandlarini mehnat bilan o‘stirgan ota-ona' },
          { bad: 'Mashhur yozuvchi', good: 'Qishloqda kutubxona ochgan o‘qituvchi' },
        ],
      },
      memo: { e: '💬', t: 'Muhokama', d: 'Sizning atrofingizda ham zamonamiz qahramoni bormi? Nega uni qahramon deysiz?' },
    },
    {
      title: 'Olinma so‘zlar',
      emoji: '🌍',
      rule: 'Boshqa tillardan o‘zlashgan so‘zlar olinma so‘zlar deyiladi. Ruscha va u orqali Yevropa tillaridan kirgan so‘zlar odatda asliga yaqin talaffuz qilinadi va yoziladi.',
      tree: {
        root: 'Matndagi olinma so‘zlar',
        branches: [
          { e: '🔬', t: 'Ilm-fan', ex: ['mikrobiologiya', 'universitet', 'loyiha', 'texnologiya'] },
          { e: '🥊', t: 'Sport', ex: ['boks', 'ring', 'Olimpiada', 'chempion', 'medal'] },
          { e: '🏅', t: 'Mukofot', ex: ['orden', 'medal'] },
          { e: '💻', t: 'Texnika', ex: ['kompyuter', 'internet'] },
        ],
      },
    },
    {
      title: 'Talaffuzi va imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'olimpiyada', good: 'Olimpiada' },
          { bad: 'chempiyon', good: 'chempion' },
          { bad: 'univirsitet', good: 'universitet' },
          { bad: 'mikrobialogiya', good: 'mikrobiologiya' },
          { bad: 'texnalogiya', good: 'texnologiya' },
          { bad: 'Finlyandiya', good: 'Finlandiya' },
          { bad: 'Niderlandya', good: 'Niderlandiya' },
        ],
      },
    },
    {
      title: 'So‘zlar tarixidan',
      emoji: '🏛️',
      cards: [
        { e: '🎵', t: 'musiqa va muzey', d: 'Ikkalasi ham yunon tilidan. Ildizi «muza» — yunon afsonalaridagi she’riyat, san’at va fan homiylarining nomi. Musiqa — «muzalar san’ati», muzey — «muzalar ibodatxonasi».' },
        { e: '👵', t: 'opoqi', d: 'Toshkent shevasida buvilarga hurmat bilan murojaat. Farg‘ona vodiysining ayrim joylarida boboga nisbatan ishlatilgan.' },
        { e: '👨', t: 'aka', d: 'Xorazm shevasida «aka» otani bildiradi, Toshkent shevasida onani «opa» deyish uchraydi.' },
      ],
      memo: { e: '📌', d: 'Shevadagi ma’nosidan qat’i nazar, so‘zning adabiy tildagi ma’nosini bilish kerak — aks holda xato qo‘llaymiz.' },
    },
    {
      title: 'Qahramonga shaxsiy xat',
      emoji: '✉️',
      art: 'maktub',
      text: 'Shaxsiy xat tuzilishi:',
      steps: [
        { e: '👋', t: 'Murojaat', d: 'Hurmatli Bahodir aka! / Aziz ustozim!' },
        { e: '💐', t: 'Salom va hol-ahvol', d: 'Samimiy salom, qisqa so‘rashish.' },
        { e: '📝', t: 'Asosiy qism', d: 'Nega uni qahramon deb bilasiz, undan nimani o‘rgandingiz?' },
        { e: '🌟', t: 'Tilak', d: 'Yangi marralar, sog‘lik, omad tilang.' },
        { e: '✍️', t: 'Imzo va sana', d: 'Hurmat bilan, 7-«A» sinf o‘quvchisi Aziza. 2026-yil 15-sentabr.' },
      ],
      doc: {
        title: 'Namuna',
        text: 'Hurmatli Bahodir aka! Sizga Samarqanddan samimiy salom yo‘llayman. Ringdagi har bir g‘alabangizni oilamiz bilan birga kuzatamiz. Siz menga hech qachon taslim bo‘lmaslikni o‘rgatdingiz: men ham sport to‘garagiga yozildim. Sizga mustahkam sog‘lik va yangi g‘alabalar tilayman!',
        from: 'Hurmat bilan, 7-sinf o‘quvchisi Jasur',
      },
    },
  ],

  /* ───────────── 9-dars. 1-BSB. Topshiriqli diktant ───────────── */
  'ot7-9': [
    {
      title: '1-BSB. Topshiriqli diktant',
      emoji: '📝',
      text: 'Bo‘lim bo‘yicha summativ baholash. Ish ikki qismdan iborat: diktant va grammatik topshiriqlar. Jami — 25 ball.',
      facts: [
        { n: '25', l: 'ball' },
        { n: '15', l: 'ball — diktant savodxonligi' },
        { n: '10', l: 'ball — grammatik topshiriqlar' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ballarning taqsimoti taxminiy — ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Diktant qanday yoziladi?',
      emoji: '🎧',
      steps: [
        { e: '1', t: 'Tinglash', d: 'Ustoz matnni avval to‘liq o‘qiydi — faqat tinglaymiz.' },
        { e: '2', t: 'Yozish', d: 'Har bir gap bo‘lib-bo‘lib, ikki marta o‘qiladi. Shoshilmay yozamiz.' },
        { e: '3', t: 'Tekshirish', d: 'Matn yana bir marta o‘qiladi — tinish belgilari va imloni tekshiramiz.' },
      ],
    },
    {
      title: 'Diktant matni (ustoz uchun)',
      emoji: '📄',
      doc: {
        title: 'Zamonamiz qahramoni',
        text: 'Bugun ijtimoiy tarmoqlarda har kuni minglab yangiliklar tarqaladi. Ularning ba’zilari bizni quvontirsa, ayrimlari o‘ylantiradi. Kecha «Telegram» kanalida qishloqdoshimiz haqida o‘qib qoldim. U yigirma yildan beri maktabda o‘quvchilarga kompyuter sirlarini o‘rgatar ekan. Shogirdlari orasida olimpiada g‘oliblari, dasturchilar, hatto universitet o‘qituvchilari bor. Men bu xabarni do‘stlarimga ham yubordim. Qahramon faqat ekranda ko‘rinadigan mashhur inson emas. Chin qahramon har kuni sidqidildan mehnat qiladi, boshqalarga ibrat bo‘ladi. Men ham shunday inson bo‘lishni istayman.',
        from: '86 so‘z • o‘zimiz tuzgan matn',
      },
    },
    {
      title: 'Grammatik topshiriqlar',
      emoji: '🧩',
      table: {
        head: ['№', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Matndan 3 ta olinma so‘zni topib, imlosini tushuntiring.', '3'],
          ['2', '«o‘rgatar ekan», «yubordim», «istayman» fe’llarining zamon va shaxs-sonini aniqlang.', '3'],
          ['3', 'Matndan tovush o‘zgarishi yuz bergan bitta so‘zni toping va tahlil qiling.', '2'],
          ['4', 'Qo‘shtirnoq va vergulning ishlatilish sababini izohlang.', '2'],
        ],
      },
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Javob'],
        rows: [
          { bad: '1. Olinma so‘zlar', good: 'kompyuter, olimpiada, universitet, kanal — asliga yaqin yoziladi' },
          { bad: '2. Fe’llar', good: 'o‘rgatar ekan — o‘tgan zamon (eshitilganlik), III shaxs; yubordim — o‘tgan zamon, I shaxs, birlik; istayman — hozirgi-kelasi zamon, I shaxs, birlik' },
          { bad: '3. Tovush o‘zgarishi', good: 'shunday — shu + day, n tovushi ortgan (tovush ortishi)' },
          { bad: '4. Tinish belgilari', good: '«Telegram» — kanal nomi qo‘shtirnoqda; vergul — uyushiq bo‘laklar orasida (olimpiada g‘oliblari, dasturchilar…)' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Xatolar soni', 'Diktant bali (15)'],
        rows: [
          ['0 xato', '15'],
          ['1–2 xato', '12–14'],
          ['3–4 xato', '9–11'],
          ['5–6 xato', '6–8'],
          ['7 va undan ko‘p', '0–5'],
        ],
      },
      memo: { e: '💡', d: 'Bir so‘zdagi takroriy xato bitta xato hisoblanadi. Tinish belgisi xatolari yarim xato sifatida hisoblanishi mumkin.' },
    },
  ],

  /* ───────────── 10-dars. Turon yo‘lbarsi. Audiomatn «Chumchuqlarga qiron keltirgan Xitoy» ───────────── */
  'ot7-10': [
    {
      title: 'Turon yo‘lbarsi',
      emoji: '🐅',
      art: 'qushlar',
      text: 'Yangi mavzu: insoniyat oldidagi ekologik muammolar. Avval o‘ylab ko‘ramiz:',
      compare: {
        plain: true,
        labels: ['Birikma', 'Ma’nosi'],
        rows: [
          { bad: 'qirilib ketmoq', good: 'o‘z-o‘zidan, kasallik, ochlik va h.k. sabab yo‘q bo‘lmoq (harakat bajaruvchisi ko‘rsatilmaydi)' },
          { bad: 'qirib tashlamoq', good: 'kimdir ataylab yo‘q qilmoq (bajaruvchi bor)' },
        ],
      },
      memo: { e: '🤔', t: 'Savol', d: 'Foyda keltirmaydigan hayvon bormi? Uni qirib tashlasa bo‘ladimi?' },
    },
    {
      title: 'Audiomatn: «Chumchuqlarga qiron keltirgan Xitoy»',
      emoji: '🐦',
      text: 'Darslikdagi audiomatn RTM saytida hozircha yo‘q. Ustoz quyidagi matnni o‘qib beradi.',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: 'Ikkinchi jahon urushidan keyin Xitoyda ahvol og‘ir, millionlab odamlar och edi. 1958-yilda Mao Szedun boshchiligida «Katta sakrash» deb nomlangan dastur boshlandi. Unga ko‘ra, don hosilini «o‘g‘irlayotgan» chumchuq, kalamush, chivin va pashshaga qarshi urush e’lon qilindi. Odamlar chelak, tog‘ora urib, shovqin solib, chumchuqlarni qo‘ndirmay uchirib yurishdi. Holdan toygan qushlar yerga yiqilib o‘ldi. Bir necha oyda son-sanoqsiz chumchuq yo‘q qilindi. Dastlab hosil yaxshi ko‘rindi, lekin keyin chigirtka va boshqa hasharotlar keskin ko‘payib ketdi — axir ularni chumchuqlar yer edi. Ekinlar nobud bo‘ldi, mamlakatda dahshatli ocharchilik boshlandi. Tabiat o‘z muvozanati buzilganini shu tariqa ko‘rsatdi.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Voqealar zanjiri',
      emoji: '⛓️',
      steps: [
        { e: '🍚', t: 'Ochlik va qoloqlik', d: 'Urushdan keyin oziq-ovqat yetishmaydi.' },
        { e: '📋', t: '«Katta sakrash» dasturi', d: 'Chumchuq va kalamushlarni yo‘q qilish rejasi tasdiqlanadi.' },
        { e: '🥁', t: 'Shovqin usuli', d: 'Odamlar qushlarni charchatib o‘ldiradi.' },
        { e: '🦗', t: 'Hasharotlar ko‘payadi', d: 'Chigirtka va qurtlarni yeydigan qush qolmaydi.' },
        { e: '🌾', t: 'Hosil nobud bo‘ladi', d: 'Bug‘doy keskin kamayadi.' },
        { e: '💔', t: 'Ocharchilik', d: 'Millionlab odamlar halok bo‘ladi.' },
      ],
    },
    {
      title: 'Sarlavha va mazmun',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Sarlavha', 'Qism mazmuni'],
        rows: [
          { bad: 'Tabiatga qarshi chiqish loyihasi', good: '«Katta sakrash» dasturining muhokamasi va Mao Szedunning unga rozi bo‘lishi.' },
          { bad: 'Muhim qaror: hasharot va qushlarga qarshi hujum', good: 'Mao Szedunning nutqi va chumchuqlarni charchatib o‘ldirishning boshlanishi.' },
          { bad: 'Erta quvonish va ocharchilik', good: 'G‘alla yaxshi o‘sa boshladi, ammo hosil kutilganidan kam bo‘ldi, bug‘doy yetishmadi.' },
        ],
      },
    },
    {
      title: 'Sabab va oqibat',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Voqea', 'Sababi'],
        rows: [
          { bad: 'Chumchuqlarni qirib tashlashni o‘ylashdi.', good: 'Ular bug‘doyning katta qismini yeydi, deb hisoblashdi.' },
          { bad: 'Chigirtka va qurtlar ko‘payib ketdi.', good: 'Ularni yeydigan qushlar qolmadi.' },
          { bad: 'Bug‘doy hosili juda kam bo‘ldi.', good: 'Hasharotlar ekinni nobud qildi.' },
          { bad: 'Odamlar qushlarni shovqin bilan qo‘rqitishdi.', good: 'Qush qo‘nolmay, charchab yiqilishi uchun.' },
        ],
      },
    },
    {
      title: 'Fe’llarda munosabat shakllari',
      emoji: '🧭',
      text: 'Audiomatndan olingan gaplarda kesimning shakliga e’tibor beramiz:',
      sents: {
        items: [
          { s: 'Butun Xitoyda chumchuqlarga qiron keltirish {boshlanadi|hozirgi-kelasi zamon, III shaxs}.' },
          { s: 'Mamlakatdagi qariyb barcha chumchuqlar qirib {bitiriladi|bajaruvchisi noma’lum}.' },
          { s: 'Har bir odamga chumchuq o‘ldirish majburiyati {qo‘yiladi|bajaruvchisi noma’lum}.' },
          { s: 'Tabiatga qarshi chiqqanlarni tabiatning o‘zi {jazolaydi|hozirgi-kelasi zamon, III shaxs}.' },
        ],
      },
      memo: { e: '📌', t: 'Maqol', d: '«Har kim ekkanini o‘radi» — qilingan ishning oqibati, albatta, qaytadi.' },
    },
  ],
};
