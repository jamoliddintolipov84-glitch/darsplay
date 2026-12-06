/* 6-sinf Ona tili — 1–10-darslar (darslik: «Ona tili 6», RTM, 2022, 5–24-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan (bitta qisqa iqtibosdan ortiq emas); qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D1 = {
  /* ───────────── 1-dars. Til – muloqot vositasi. Iboralar ───────────── */
  'ot6-1': [
    {
      title: 'Til – muloqot vositasi',
      emoji: '🗣️',
      text: 'Do‘stingizga biror narsani so‘zsiz — faqat imo-ishora bilan tushuntirib ko‘ring. Qiyin, to‘g‘rimi? Til bo‘lmasa, odamlar bir-birini tushunishi ancha mushkul bo‘lardi.',
      mission: { t: 'So‘zsiz tushuntir!', d: 'Bir o‘quvchi ustoz qulog‘iga aytgan harakat yoki narsani (masalan, «soyabon», «tish yuvish», «futbol») faqat imo-ishora bilan ko‘rsatadi. Sinf topadi. Keyin muhokama: nima qiyin bo‘ldi?', sec: 120 },
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Til va uning ijtimoiy ahamiyati • iboralar • og‘zaki va yozma nutq • nutq uslublari • asos va qo‘shimchalar • tinish belgilari.' },
    },
    {
      title: 'Til va nutq',
      emoji: '📌',
      rule: 'Til – kishilar o‘rtasida o‘zaro fikr almashishning muhim vositasi. Nutq – odamlarning til vositasida muloqot qilishi. Nutq og‘zaki va yozma shaklda bo‘ladi.',
      ruleLabel: 'Qoida (darslik, 6-bet)',
      tree: {
        root: 'Nutq',
        branches: [
          { e: '👄', t: 'Og‘zaki nutq', d: 'Gapirish va tinglash orqali. Ohang, imo-ishora, yuz ifodasi yordam beradi.', ex: ['dars javobi', 'telefon suhbati', 'do‘konda gaplashish'] },
          { e: '✍️', t: 'Yozma nutq', d: 'Yozish va o‘qish orqali. Tinish belgilari ohang o‘rnini bosadi, saqlanib qoladi.', ex: ['xat', 'maqola', 'kitob', 'e’lon'] },
        ],
      },
    },
    {
      title: 'Yozuvchi va kitobxon gaplasha oladimi?',
      emoji: '📖',
      vs: {
        q: 'Yozuvchi bilan uning asarini o‘qiyotgan kitobxon o‘rtasida muloqot bo‘ladimi?',
        a: { t: 'Ha, bo‘ladi', pts: ['Yozuvchi fikrini yozma nutq orqali yetkazadi', 'Kitobxon o‘qib, javoban o‘ylaydi, his qiladi', 'Asrlar o‘tsa ham «suhbat» davom etadi'] },
        b: { t: 'Yo‘q, bo‘lmaydi', pts: ['Kitobxon savol bera olmaydi', 'Yozuvchi javob qaytarmaydi', 'Muloqot ikki tomonlama bo‘lishi kerak'] },
      },
      memo: { e: '💡', t: 'Xulosa', d: 'Yozma nutq — vaqt va masofadan o‘tadigan muloqot. Navoiy bilan ham shu yo‘l bilan «gaplashamiz».' },
    },
    {
      title: 'Adabiy va oddiy so‘zlashuv',
      emoji: '🏫',
      text: 'Bir xil fikrni vaziyatga qarab har xil aytamiz. Qaysi holatda qaysi so‘zlashuv mos?',
      table: {
        head: ['Adabiy so‘zlashuv', 'Oddiy so‘zlashuv'],
        rows: [
          ['Dars jarayonida', 'Do‘konda'],
          ['Majlisda, yig‘ilishda', 'Uyda, oila davrasida'],
          ['Teleko‘rsatuvda, radioda', 'Do‘stlar bilan o‘yinda'],
          ['Rasmiy idorada', 'Qo‘shni bilan suhbatda'],
        ],
      },
      compare: {
        title: 'Bir fikr — ikki xil',
        rows: [
          { bad: 'Qayoqqa ketvossan?', good: 'Qayerga ketyapsiz?', why: 'Oddiy so‘zlashuv → adabiy til.' },
          { bad: 'Opkel kitobni', good: 'Kitobni olib keling', why: 'Qisqartirilgan shakl adabiy emas.' },
        ],
      },
    },
    {
      title: '«Til» so‘zi bilan iboralar',
      emoji: '👅',
      rule: 'Ibora — ikki va undan ortiq so‘zdan tashkil topgan, bir butun ma’no anglatadigan, ko‘chma ma’noli birikma. Iboralar nutqni ta’sirchan qiladi.',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['til biriktirmoq', 'kelishmoq'],
          ['tili uzun', 'maqtanchoq'],
          ['tilga tushmoq', 'tanilmoq'],
          ['tilga kirmoq', '(bemalol) gapirmoq'],
          ['tiliga erk bermoq', 'aytmoq (o‘ylamay)'],
          ['tilini tishlamoq', 'afsuslanmoq'],
          ['tili qichimoq', 'aytgisi kelmoq'],
          ['tili bormadi', 'aytolmadi'],
        ],
      },
    },
    {
      title: 'Qaysi biri ta’sirchanroq?',
      emoji: '✨',
      sents: {
        title: 'Iborani oddiy so‘z bilan almashtiring',
        items: [
          { s: 'Akam do‘stlari bilan bayramni birga o‘tkazishga {til biriktirdi|kelishdi}.' },
          { s: 'Shoirning she’ri tez orada {tilga tushdi|tanildi}.' },
          { s: 'Haqiqatni aytishga uning {tili bormadi|aytolmadi}.' },
          { s: 'Yangi kelgan o‘quvchi bir haftada {tilga kirdi|bemalol gapira boshladi}.' },
        ],
      },
      memo: { e: '🤔', t: 'Savol', d: 'Ibora bilan aytilgan gap ta’sirchanroqmi yoki oddiy so‘z bilanmi? Nega?' },
    },
    {
      title: 'Ibora topish bellashuvi',
      emoji: '🏆',
      mission: { t: 'Jamoalar bellashuvi', d: 'Har jamoa «til», «ko‘z», «qo‘l», «bosh» so‘zlaridan biri bilan bog‘liq iboralarni yozadi va ma’nosini tushuntiradi (masalan: ko‘zi to‘ymoq, qo‘li ochiq, boshi qotmoq). Eng ko‘p to‘g‘ri ibora topgan jamoa g‘olib.', sec: 240 },
      reveal: [
        { q: 'Tili bir qarich, dili bir qulochmi yoki aksi?', a: '«Til degan bir qarich» iborasi tilning kichik, ammo ta’siri katta ekanini bildiradi.' },
        { q: '«Tilini tishlamoq» nimani anglatadi?', a: 'Aytgan gapidan afsuslanmoq yoki gapirmay o‘zini tutib qolmoq.' },
      ],
    },
  ],

  /* ───────────── 2-dars. Suhbat. Matn ustida ishlash. So‘zlarni tahlil qilish ───────────── */
  'ot6-2': [
    {
      title: '«Sariq devni minib»dan suhbat',
      emoji: '🏠',
      text: 'Xudoyberdi To‘xtaboyev asaridan parcha. Qahramon (Hoshimjon) bir kunda «quruvchi» bo‘lib, uy qurdiradi. Uyni qabul qilish uchun komissiya keladi. Bosh injener Olimjon Olimjonovich uyni tekshirib, kanalizatsiya yo‘qligini bilib qoladi. Keyin ma’lum bo‘ladiki, xonalar qiyshiq, tepadagi xonalarning birortasiga ham eshik ochilmagan!',
      quote: { text: '– Nega endi qiyshiq bo‘lar ekan? O‘zingiz qiyshiq, – dedim jahlim chiqib.', by: 'Xudoyberdi To‘xtaboyev, «Sariq devni minib»' },
      memo: { e: '😄', t: 'Komissiya kulgidan o‘zini tiya olmaydi', d: 'Uylar «gugurt qutisi»ga o‘xshab qolgan edi.' },
    },
    {
      title: 'Suhbatni tahlil qilamiz',
      emoji: '🔍',
      reveal: [
        { q: 'Muloqotga kirishgan suhbatdoshlar kimlar?', a: 'Hikoya qiluvchi (Hoshimjon), bosh injener Olimjon Olimjonovich, o‘rtoq Malikov va komissiya a’zolari.' },
        { q: 'Qahramon nutqidagi kamchilik nima?', a: 'Jahl bilan, qo‘pol javob beradi: «O‘zingiz qiyshiq». Bu muloqot odobiga zid.' },
        { q: 'Ta’sirchan ifodalarni toping.', a: '«rang-qutim o‘chib», «bo‘ldi kulgi, bo‘ldi qahqaha», «gugurt qutisiga o‘xshaydi».' },
        { q: 'Matndan qanday xulosa chiqarasiz?', a: 'Bilimsiz, shoshma-shosharlik bilan qilingan ish kulgiga qoladi; har bir ish o‘z ustasini talab qiladi.' },
      ],
    },
    {
      title: 'Dialogda tinish belgilari',
      emoji: '✏️',
      rule: 'Dialogda har bir suhbatdoshning gapi yangi qatordan, tire bilan boshlanadi. Muallif gapi ko‘chirma gapdan vergul va tire bilan ajratiladi.',
      sents: {
        items: [
          { s: '{–|yangi gap} Boshladikmi{? –|so‘roq va tire} dedi Olimjon Olimjonovich.' },
          { s: '{–|yangi gap} Rasvo qilibsiz-ku{! –|undov va tire} deb baqirdi bosh injener.' },
          { s: '{–|yangi gap} O‘rtoqlar, yangilik{...|ko‘p nuqta} – dedi oldingisi.' },
        ],
      },
    },
    {
      title: 'Til haqida ikki matn',
      emoji: '📚',
      cards: [
        { e: '1️⃣', t: 'Alibek Rustamov fikri', d: 'Bola bilimni ko‘rib, eshitib va o‘qib o‘rganadi. Eshitish va o‘qish til orqali bo‘ladi. Til tufayli bir kishining bilimi ko‘pchilikka tarqaladi va avloddan avlodga o‘tadi — yangi avlod ishni boshidan emas, davomidan boshlaydi.' },
        { e: '2️⃣', t: 'Nizomiddin Mahmudov fikri', d: 'Til — inson aqliy, ruhiy va amaliy faoliyatining quroli, tajribani jamlovchi va saqlovchi. Til yo‘qolsa, tamaddun tugaydi; u sog‘lom bo‘lmasa, millat tarqalib ketadi.' },
      ],
      memo: { e: '🧠', t: 'Tilning ikki ma’rifiy ahamiyati', d: '1) bilim ommalashadi va ko‘pchilik uni rivojlantiradi; 2) bilim avloddan avlodga o‘tadi.' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Ajdod va avlod o‘rtasidagi «oldi-berdi» nimalar bo‘lishi mumkin?', a: 'Bilim, tajriba, hunar, urf-odat, maqol va ertaklar, kitoblar.' },
        { q: 'Til qanday muhofaza qilinadi?', a: 'Uni to‘g‘ri va sof gapirish, imloga rioya qilish, kitob o‘qish, keraksiz chet so‘zlarni ishlatmaslik orqali.' },
        { q: 'Ikkala matnga umumiy sarlavha qo‘ying.', a: 'Masalan: «Til — bilim ko‘prigi», «Tilsiz taraqqiyot yo‘q».' },
      ],
    },
    {
      title: 'So‘zlarni tahlil qilamiz: asos + qo‘shimcha',
      emoji: '🧩',
      rule: '-iy qo‘shimchasi otdan sifat yasaydi: tarix → tarixiy. Lekin bu qoida hamma so‘zga birday mos kelmaydi — ayrim so‘zlar arab tilidan tayyor holda kirgan.',
      morph: {
        items: [
          { parts: [{ t: 'tarix', l: 'asos', c: 'blue' }, { t: 'iy', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'ruh', l: 'asos', c: 'blue' }, { t: 'iy', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'aql', l: 'asos', c: 'blue' }, { t: 'iy', l: 'sifat yasovchi', c: 'amber' }] },
          { parts: [{ t: 'ma’rifat', l: 'asos', c: 'blue' }, { t: 'iy', l: 'sifat yasovchi', c: 'amber' }] },
        ],
      },
      memo: { e: '⚠️', t: 'E’tibor bering', d: '«Ma’naviy», «amaliy» so‘zlarida asos o‘zgaradi (ma’no → ma’naviy, amal → amaliy). Shuning uchun ular namunaga to‘liq mos emas.' },
    },
    {
      title: 'Ma’nodosh so‘zlarni toping',
      emoji: '🔗',
      text: 'Gaplardagi so‘zlarning ma’nosiga mos so‘zlarni tanlang: madaniyat, ko‘tarilish, rivojlanish, harakatlanish, yuksalish, sivilizatsiya.',
      table: {
        head: ['So‘z', 'Ma’nodoshlari'],
        rows: [
          ['taraqqiyot', 'rivojlanish, yuksalish, ko‘tarilish'],
          ['tamaddun', 'madaniyat, sivilizatsiya'],
        ],
      },
      memo: { e: '❓', t: 'Ortiqcha so‘z', d: '«Harakatlanish» ikkala so‘zga ham ma’nodosh emas.' },
    },
  ],

  /* ───────────── 3-dars. «Ona tilim» she’ri. Grammatik topshiriq ───────────── */
  'ot6-3': [
    {
      title: '«Ona tilim» she’ri',
      emoji: '🎵',
      text: 'Shoira Iroda Umarova she’rida ona tilini yurakdan sochilgan mehrga, go‘daklikdan qulog‘imizga singigan allaga, asrlar kurashida yengib chiqqan polvonga, do‘ppi kiygan So‘zga, asalchoy ta’miga o‘xshatadi.',
      quote: { text: 'Ona tilim – do‘ppi kiygan So‘z, / Doim yangi yo‘lcha-atlasi.', by: 'Iroda Umarova, «Ona tilim»' },
      memo: { e: '📖', t: 'She’rni to‘liq darslikdan o‘qing', d: 'Darslik, 10-bet.' },
    },
    {
      title: 'Shoira tilni nimalarga o‘xshatadi?',
      emoji: '🌸',
      cards: [
        { e: '💓', t: 'Yurakdan sochilgan jarang', d: 'Til — mehr ifodasi.' },
        { e: '🎶', t: 'Alla ohangi', d: 'Tilni go‘daklikdan onamizdan eshitamiz.' },
        { e: '💪', t: 'Polvon', d: 'Asrlar davomida kurashlarda yengib, saqlanib qolgan.' },
        { e: '🧢', t: 'Do‘ppi kiygan So‘z', d: 'Milliy, o‘zbekona; atlasdek yangi va tovlanuvchan.' },
        { e: '🍯', t: 'Asalchoy ta’mli', d: 'Shirin, yoqimli.' },
        { e: '🐦', t: 'Bulbultalqin', d: 'Bulbulnikidek go‘zal, jarangdor.' },
      ],
    },
    {
      title: 'She’r ustida savollar',
      emoji: '💭',
      reveal: [
        { q: 'Ikkinchi to‘rtlikda tilimiz haqida nimaga ishora bor?', a: 'Tilimiz qadimiy (turkiy zabon), ko‘p ajdodlar uni suyib, asrlar davomida asrab kelgani.' },
        { q: '«Do‘ppi kiygan So‘z, doim yangi yo‘lcha-atlasi» satrlarini izohlang.', a: 'Til milliy kiyimdek o‘zbekona; atlas kabi rang-barang va doim yangilanib turadi.' },
        { q: 'To‘rtinchi bandda shoira nima demoqchi?', a: 'Tilning talaffuzi shirin, yoqimli; uni sevib gapirishni xohlaydi.' },
        { q: 'She’rda tire, vergul, ko‘p nuqta nega qo‘llangan?', a: 'Tire — «Ona tilim» va uning ta’rifi orasida; vergul — sanash va ajratish; ko‘p nuqta — fikr davom etayotgani, hislar cheksizligi.' },
      ],
    },
    {
      title: 'Bo‘g‘in ko‘chirish qoidasi',
      emoji: '✂️',
      rule: 'So‘z bo‘g‘inga bo‘lib ko‘chiriladi. Bitta harf satrda qoldirilmaydi va keyingi satrga o‘tkazilmaydi. «ng» bir tovushni bildirsa, ajratilmaydi. Tutuq belgisi (’) oldingi harf bilan qoladi.',
      ruleLabel: 'Imlo qoidasi',
      morph: {
        title: 'Namunalar',
        items: [
          { parts: [{ t: 'sin', c: 'blue' }, { t: 'gi', c: 'amber' }, { t: 'gan', c: 'blue' }] },
          { parts: [{ t: 'yeng', c: 'blue' }, { t: 'gan', c: 'amber' }] },
          { parts: [{ t: 'yan', c: 'blue' }, { t: 'gi', c: 'amber' }] },
          { parts: [{ t: 'ta’m', c: 'blue' }, { t: 'li', c: 'amber' }] },
          { parts: [{ t: 'ta', c: 'blue' }, { t: 'laf', c: 'amber' }, { t: 'fuz', c: 'blue' }] },
          { parts: [{ t: 'sat', c: 'blue' }, { t: 'ri', c: 'amber' }] },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: '«yangi» so‘zida n va g alohida tovush (yan-gi), «yenggan»da esa ng — bitta tovush (yeng-gan).' },
    },
    {
      title: 'Qo‘shma so‘zlar',
      emoji: '🔤',
      rule: 'Ikki so‘zning qo‘shilishidan hosil bo‘lib, bitta yangi ma’no anglatadigan so‘z qo‘shma so‘z deyiladi. Ko‘pchiligi qo‘shib yoziladi.',
      morph: {
        items: [
          { parts: [{ t: 'asal', l: '1-so‘z', c: 'blue' }, { t: 'choy', l: '2-so‘z', c: 'amber' }] },
          { parts: [{ t: 'bulbul', l: '1-so‘z', c: 'blue' }, { t: 'talqin', l: '2-so‘z', c: 'amber' }] },
          { parts: [{ t: 'muhabbat', l: '1-so‘z', c: 'blue' }, { t: 'sheva', l: '2-so‘z', c: 'amber' }] },
        ],
      },
      examples: ['tomorqa', 'kungaboqar', 'olmaxon', 'oshqozon', 'toshbaqa', 'sharshara', 'beshiktervatar', 'gulkaram'],
    },
    {
      title: 'Qo‘shma so‘z ovi',
      emoji: '🎯',
      mission: { t: '10 ta qo‘shma so‘z', d: 'Jamoalar 3 daqiqada namunadagidek 10 ta qo‘shma so‘z topadi: asalchoy – asal+choy. Har to‘g‘ri so‘z — 1 ball, qismlari to‘g‘ri ajratilsa — yana 1 ball.', sec: 180 },
    },
  ],

  /* ───────────── 4-dars. Til va uning ijtimoiy ahamiyati. Maktubga munosabat ───────────── */
  'ot6-4': [
    {
      title: 'Konstitutsiyada til haqida',
      emoji: '📜',
      doc: { title: 'O‘zbekiston Respublikasi Konstitutsiyasi, 4-modda', text: 'O‘zbekiston Respublikasining davlat tili o‘zbek tilidir. O‘zbekiston Respublikasi o‘z hududida istiqomat qiluvchi barcha millat va elatlarning tillari, urf-odatlari va an’analari hurmat qilinishini ta’minlaydi, ularning rivojlanishi uchun sharoit yaratadi.', from: 'Darslik, 11-bet' },
      memo: { e: '📅', t: 'Bilib qo‘ying', d: '21-oktyabr — O‘zbek tili bayrami kuni. 1989-yilning shu kunida o‘zbek tiliga davlat tili maqomi berilgan.' },
    },
    {
      title: 'She’r va qonun matni: farqi nimada?',
      emoji: '⚖️',
      table: {
        head: ['', '«Ona tilim» she’ri', 'Konstitutsiya moddasi'],
        rows: [
          ['Maqsadi', 'his-tuyg‘u uyg‘otish', 'qoidani belgilash'],
          ['Tili', 'o‘xshatish, ko‘chma ma’no', 'aniq, rasmiy so‘zlar'],
          ['Uslubi', 'badiiy', 'rasmiy'],
          ['Kim uchun', 'kitobxon', 'barcha fuqarolar'],
        ],
      },
    },
    {
      title: 'Tilga munosabat',
      emoji: '📺',
      text: 'Televideniye, radio va ko‘cha-ko‘yda tilimizga nisbatan qanday holatlar sizni tashvishlantiradi?',
      compare: {
        title: 'Ko‘cha yozuvlari: xato va to‘g‘ri',
        rows: [
          { bad: 'Magazin «Lola»', good: '«Lola» do‘koni', why: 'O‘zbekcha so‘z bor.' },
          { bad: 'Xozirgi narxlar', good: 'Hozirgi narxlar', why: 'h va x farqi.' },
          { bad: 'Sakidka 20%', good: 'Chegirma 20%', why: 'Ruscha so‘z o‘rniga o‘zbekcha.' },
          { bad: 'Toshkent shaxri', good: 'Toshkent shahri', why: 'Imlo xatosi.' },
        ],
      },
    },
    {
      title: 'Ahmadjon Meliboyev fikri',
      emoji: '💎',
      text: 'Ona tilimiz, undagi noyob so‘z va iboralar, maqol va matallar asrlar davomida katta hayotiy tajriba asosida to‘plangan. Ularda xalqning turmush tarzi, orzulari, mardligi, mehnatsevarligi aks etgan. Shuning uchun tilni milliy boylik sifatida ardoqlash, boyitish va kelajak avlodga yetkazish — ajdodlar oldidagi ma’naviy burchimiz.',
      memo: { e: '🔑', t: 'Asosiy fikr', d: 'Til — ajdodlardan qolgan meros va kelajakka yetkaziladigan boylik.' },
    },
    {
      title: 'Kelajak avlodga maktub',
      emoji: '✉️',
      text: 'Tilning ajdodlardan meros ekani va uni saqlab qolish yo‘llari haqida kelajak avlod uchun maktub qoralamasini tayyorlang.',
      steps: [
        { e: '1', t: 'Murojaat', d: 'Maktubni qanday so‘zlar bilan boshlaysiz? (Aziz avlodlarim!)' },
        { e: '2', t: 'Faxr', d: 'Tilimizning qaysi jihatlari bilan faxrlanasiz?' },
        { e: '3', t: 'Xavotir', d: 'Sizni tilimiz bilan bog‘liq nimalar xavotirga solyapti?' },
        { e: '4', t: 'Tavsiya', d: 'Tilni asrash uchun qanday maslahat berasiz?' },
        { e: '5', t: 'Kitoblar', d: 'Ular ham o‘qishi kerak bo‘lgan sevimli asarlaringiz qaysi?' },
      ],
    },
    {
      title: 'Maktub yozamiz',
      emoji: '📝',
      mission: { t: 'Guruhda maktub', d: 'Har guruh 5 qadam asosida 6–8 gaplik maktub yozadi. Keyin bir vakil o‘qiydi, sinf munosabat bildiradi: qaysi maktub eng ta’sirli bo‘ldi va nega?', sec: 480 },
      reveal: [
        { q: 'Maktubda murojaatdan keyin qanday tinish belgisi qo‘yiladi?', a: 'Undov belgisi yoki vergul: «Aziz avlodlarim!»' },
      ],
    },
  ],

  /* ───────────── 5-dars. Tasviriy matn. O‘zi haqida ma’lumot. Matn xususiyati ───────────── */
  'ot6-5': [
    {
      title: 'Qisqacha tarjimayi holim',
      emoji: '🪪',
      text: 'Tanlovlarda, maktabga yoki to‘garakka yozilganda o‘zingiz haqingizdagi ma’lumotlar so‘raladi. Ularni to‘g‘ri va tartibli yoza olish kerak.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Tarjimayi hol va uning yozilish tartibi • muhim ma’lumotlarni ajratish • matn turlari • ko‘p nuqtani qo‘llash.' },
    },
    {
      title: 'E’lonni o‘qiymiz',
      emoji: '📣',
      doc: { title: '«Mening innovatsion g‘oyam» tanlovi', text: 'Tanlov yo‘nalishlari: 1. «Mening birinchi dasturim» loyihasi. 2. «Men novatorman» mavzusida esse. 3. «Mening innovatsion g‘oyam» mavzusida esse. Tanlov 2 yosh toifasida (8–10, 11–14 yosh) o‘tadi.', from: 'Darslikdagi namuna (13-bet)' },
      memo: { e: 'ℹ️', t: 'Diqqat', d: 'Darslikda tashkilotchi «Innovatsion rivojlanish vazirligi» deb yozilgan. Bu vazirlik hozir yo‘q — uning o‘rnida Innovatsion rivojlanish agentligi ishlaydi.' },
    },
    {
      title: 'E’lon bo‘yicha savollar',
      emoji: '❓',
      reveal: [
        { q: 'Tanlov qanday yo‘nalishlarda o‘tadi?', a: 'Dastur loyihasi, «Men novatorman» essesi, «Mening innovatsion g‘oyam» essesi.' },
        { q: 'Siz qatnasha olasizmi? 9 yoshli ukangiz-chi?', a: '6-sinf o‘quvchisi (11–12 yosh) 11–14 toifasida, 9 yoshli uka 8–10 toifasida qatnasha oladi.' },
        { q: 'Bunday tanlovlarda o‘zingiz haqingizda qanday ma’lumot so‘raladi?', a: 'Ism-familiya, yosh, maktab, manzil, telefon, qiziqishlar.' },
      ],
    },
    {
      title: 'O‘zingiz haqingizda nimalarni bilasiz?',
      emoji: '🧑‍🎓',
      tree: {
        root: 'Men haqimda',
        branches: [
          { e: '👤', t: 'Shaxsiy', d: 'Ism, familiya va otaism, tug‘ilgan vaqt va joy.' },
          { e: '👨‍👩‍👧', t: 'Oila', d: 'Oila a’zolari, ularning kasbi, faoliyati.' },
          { e: '🏫', t: 'Maktab va qiziqish', d: 'Maktab, to‘garaklar, sevimli mashg‘ulotlar.' },
        ],
      },
    },
    {
      title: 'Gaplar to‘plami yoki matn?',
      emoji: '🧐',
      table: {
        head: ['1-ustun', '2-ustun'],
        rows: [
          ['Har qanday holatda kitob o‘qirdim: tanaffusda, ovqat yeyayotganda, mehmonda...', 'Tilni xalq yaratadi, nutqni esa har bir shaxs yaratadi.'],
          ['Hatto yurib ketayotganda ham o‘qiyverardim.', 'Bizning yangi hovlimiz Abdulla Qahhor ko‘chasida.'],
          ['Mol boqishga chiqqanda ham kitob ko‘tarib olardim.', 'Tarjimayi hol hikoya uslubida yoziladi.'],
        ],
      },
      reveal: [
        { q: 'Qaysi ustundagi gaplar o‘zaro bog‘langan?', a: '1-ustundagi: hammasi bitta mavzu — kitobga muhabbat haqida, grammatik jihatdan ham bog‘langan.' },
        { q: 'Qaysi ustunni matn deyish mumkin?', a: '1-ustunni. 2-ustundagi gaplar har xil mavzuda, bir-biriga bog‘lanmagan.' },
      ],
    },
    {
      title: 'Matn nima?',
      emoji: '📄',
      rule: 'Matn mazmun va grammatik jihatdan bog‘langan gaplardan tuziladi. U og‘zaki yoki yozma nutqning parchasi bo‘lishi mumkin.',
      ruleLabel: 'Qoida (darslik, 15-bet)',
      cards: [
        { e: '🎯', t: 'Bir mavzu', d: 'Barcha gaplar bitta mavzuga bog‘liq.' },
        { e: '🔗', t: 'Bog‘lanish', d: 'Gaplar so‘zlar, olmoshlar, bog‘lovchilar orqali ulanadi.' },
        { e: '🏁', t: 'Tugallik', d: 'Boshi, asosiy qismi va yakuni bor.' },
      ],
    },
  ],

  /* ───────────── 6-dars. Bolalar uchun esselar tanlovi. Qatnashchi essesi ───────────── */
  'ot6-6': [
    {
      title: 'Tanlov shartlari',
      emoji: '📋',
      facts: [
        { n: '8–10', l: 'yosh: «Men novatorman», 100–110 so‘z' },
        { n: '11–14', l: 'yosh: «Mening innovatsion g‘oyam», 110–150 so‘z' },
        { n: '15.03–15.04', l: 'ariza topshirish muddati' },
        { n: '2 nafar', l: 'har guruhdan g‘olib' },
      ],
      memo: { e: '📌', t: 'Talablar', d: 'Anketa ilova qilinadi • har kim bittadan ish yuboradi • ishni bir kishi bajaradi • faqat o‘zbek tilida • rasmlar bo‘lishi mumkin, lekin shart emas.' },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '✅',
      steps: [
        { e: '1', t: 'Mavzuga moslik', d: 'Ish ko‘rsatilgan mavzuda bo‘lishi kerak.' },
        { e: '2', t: 'Shaxsiy fikr', d: 'Muallifning o‘z qarashi va ijodiy fikri aks etsin.' },
        { e: '3', t: 'Hajm', d: 'So‘zlar soni talabga mos bo‘lsin.' },
        { e: '4', t: 'Savodxonlik', d: 'Imloviy, ishoraviy va uslubiy xatolar bo‘lmasin.' },
      ],
    },
    {
      title: 'Ish qabul qilinadimi?',
      emoji: '🚦',
      reveal: [
        { q: 'Ishni 15 yoshli o‘quvchi yuborgan.', a: 'Qabul qilinmaydi — yosh toifasi 14 yoshgacha.' },
        { q: 'Ishda fotolavhalar yo‘q.', a: 'Qabul qilinadi — rasm qat’iy talab emas.' },
        { q: 'Bir necha imloviy, ishoraviy xato bor.', a: 'Qabul qilinadi, lekin bali kamayadi — savodxonlik mezoni.' },
        { q: 'Ishni boshqa millat vakili o‘zbek tilida yozgan.', a: 'Qabul qilinadi — asosiy shart o‘zbek tilida yozilishi.' },
        { q: 'Ishni Anvar akasi bilan birga tayyorlagan.', a: 'Qabul qilinmaydi — hamkorlikdagi ishlar qabul qilinmaydi.' },
      ],
    },
    {
      title: 'Matnda javob bormi?',
      emoji: '🔎',
      text: 'E’lon matni yordamida qaysi savollarga javob topa olamiz?',
      compare: {
        title: 'Javob bor / javob yo‘q',
        rows: [
          { bad: 'Tanlov g‘olibi qanday mukofot oladi?', good: 'Anketa to‘ldirish shartmi? — Ha.', why: 'Mukofot haqida matnda ma’lumot yo‘q.' },
          { bad: 'Tanlovni televizorda ko‘rsa bo‘ladimi?', good: 'Ishlar qachongacha topshiriladi? — 15-aprelgacha.', why: 'Matnda televideniye tilga olinmagan.' },
          { bad: 'G‘oliblar qachon aniqlanadi?', good: 'Ishlar qanday baholanadi? — 4 mezon bo‘yicha.', why: 'Natija sanasi aytilmagan.' },
        ],
      },
    },
    {
      title: 'Qatnashchi essesi',
      emoji: '🥔',
      text: '10 yoshli qatnashchi esse yozgan. Uning bobosi — fermer. Har yili piyoz va kartoshkani katta-kichikligiga qarab ajratishga juda ko‘p vaqt va kuch ketadi. Bola mevalarni kattaligi bo‘yicha o‘zi saralaydigan kichik uskuna yasashni rejalashtiryapti. Keyinchalik uskuna mahsulotni qopga yoki yashikka ham joylaydigan bo‘lishi kerak. Bobosi g‘oyani eshitib xursand bo‘ladi.',
      quote: { text: '“Nima yordam kerak bo‘lsa, aytaver, o‘g‘lim!”', by: 'Esse qahramonining bobosi' },
    },
    {
      title: 'Jadvalni to‘ldiramiz',
      emoji: '🗂️',
      reveal: [
        { q: 'Tanlov guruhi (yosh bo‘yicha)?', a: '8–10 yosh (qatnashchi 10 yoshda).' },
        { q: 'Esse mavzusi qanday bo‘lishi kerak edi?', a: '«Men novatorman».' },
        { q: 'Asosiy g‘oya?', a: 'Meva va sabzavotlarni kattaligi bo‘yicha saralaydigan uskuna.' },
        { q: 'Esse qayerga jo‘natiladi?', a: '@innovator_esse «Telegram» guruhiga.' },
      ],
      memo: { e: '🤔', t: 'Muhokama', d: 'Esse tanlov shartlariga to‘liq mosmi? Qaysi joyini yaxshilash mumkin?' },
    },
    {
      title: 'Sizning g‘oyangiz',
      emoji: '💡',
      mission: { t: 'G‘oyalar bozori', d: 'Juftlikda o‘ylab ko‘ring: maktabingiz, oilangiz yoki mahallangizdagi qaysi muammoni qanday qurilma yoki xizmat bilan hal qilish mumkin? 3–4 gapda aytib bering.', sec: 300 },
    },
  ],

  /* ───────────── 7-dars. Matn o‘qish. Ko‘p nuqta ───────────── */
  'ot6-7': [
    {
      title: 'So‘rovnoma',
      emoji: '🧾',
      text: 'Tanlovga qatnashish uchun ishtirokchi haqida ma’lumotnoma (so‘rovnoma) to‘ldiriladi.',
      table: {
        head: ['T/r', 'Ma’lumot'],
        rows: [
          ['1', 'Familiyasi, ismi, otaismi'],
          ['2', 'Yoshi'],
          ['3', 'Yosh guruhi'],
          ['4', 'Ta’lim muassasasi nomi va manzili'],
          ['5', 'Yashash manzili'],
          ['6', 'Telefon raqami'],
          ['7', 'Ota yoki onasining telefon raqami'],
        ],
      },
    },
    {
      title: 'Tarjimayi hol nima?',
      emoji: '📌',
      rule: 'Tarjimayi hol – ma’lum bir shaxs o‘z shaxsiy hayoti va faoliyati haqida bayon qilib yozgan matn. U qisqa yoki to‘liq shaklda yozilishi mumkin. Erkin tuzilsa-da, unda ayrim ma’lumotlar bo‘lishi shart.',
      ruleLabel: 'Qoida (darslik, 17-bet)',
    },
    {
      title: 'Anvar Obidjonning maktab yillari',
      emoji: '🎒',
      text: 'O‘zbekiston xalq shoiri Anvar Obidjon bolaligini eslaydi: qishloq bolalari chit, bo‘z, tirinkadan tikilgan kiyimda, kirza etikcha va do‘ppida yurardi. Sumka yo‘q edi — onalar matodan xalta tikib, siyohli dovot uchun cho‘ntakcha qilib berardi. Ruchka perosini dovot chetiga surtishni unutib, daftar va qo‘llar siyohga belanardi; burun artilsa, labda «rangmo‘ylov» paydo bo‘lardi. Elektr chiroq kam yonardi, shuning uchun shoir darsni kunduzi tayyorlashga urinardi.',
      quote: { text: 'Shu qo‘l bilan beixtiyor burun artsak, ustki labimizda rangmo‘ylov paydo bo‘lib, kulgiga qolardik.', by: 'Anvar Obidjon' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Shoirning bolalik yillari qanday o‘tgan?', a: 'Kamtarona, qiyinchiliklar ichida, lekin quvnoq va qiziqarli.' },
        { q: 'Bolalar tanaffusda nima qilishgan?', a: 'Radio tinglashgan, non kavshashgan, quvlashmachoq o‘ynashgan, ariqdan suv ichishgan.' },
        { q: 'Nima uchun shoir kunduzi dars tayyorlagan?', a: 'Kechqurun kerosin lampa ko‘zni toliqtirar, elektr kam yonar, opa-ukalari chiroqni o‘chirishni so‘rashardi.' },
      ],
    },
    {
      title: 'Eskirgan so‘zlar lug‘ati',
      emoji: '📚',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['chit', 'paxta tolasidan to‘qilgan mato, gazlama'],
          ['bo‘z', 'paxta ipidan qo‘l dastgohida to‘qilgan mato'],
          ['tirinka', 'ust kiyim uchun ip yoki yarim jun gazlama'],
          ['kirza etik', 'suv o‘tkazmaydigan sun’iy materialdan oyoq kiyim'],
          ['dovot', 'siyohdon (jez, loy yoki chinnidan)'],
          ['fufaykacha', 'paxta solib qavilgan kalta kurtka'],
        ],
      },
    },
    {
      title: 'Ko‘p nuqta qachon qo‘yiladi?',
      emoji: '⋯',
      rule: 'Gap mazmunan tugallanmay qolganda ko‘p nuqta qo‘yiladi. Shuningdek, so‘zlovchining cheksiz his-hayajoni ifodalanganda, matnda ayrim qismlar olib tashlanganda hamda dialogda suhbatdoshning gapi javobsiz qolganda ham ko‘p nuqta ishlatiladi.',
      ruleLabel: 'Qoida (darslik, 19-bet)',
      sents: {
        items: [
          { s: 'Hatto mehmonga borganda, to‘y bo‘layotganda{...|fikr davom etadi} kitob o‘qirdim.' },
          { s: '{...|qism olib tashlangan}Men maktabga borgan yillarim qishloq bolalari chit kiyishardi.' },
          { s: 'Ona tilim{...|cheksiz his} Alla bo‘lib singigan ohang.' },
          { s: '– Sen kelasanmi? – {...|javobsiz qolgan}' },
        ],
      },
    },
    {
      title: 'Xatboshiga sarlavha',
      emoji: '🏷️',
      mission: { t: 'Sarlavha top', d: 'Guruhlar matnning uch qismiga (kiyimlar; xalta va siyoh; tanaffus va kechki dars) qisqa sarlavha topadi. Eng topqir sarlavhalar doskaga yoziladi.', sec: 180 },
    },
  ],

  /* ───────────── 8-dars. Matnni tinglash (Anvar Obidjon haqida). Matn turlari ───────────── */
  'ot6-8': [
    {
      title: 'Anvar Obidjon qanday shoir bo‘lgan?',
      emoji: '🎧',
      text: 'Darslikdagi audiomatnda Anvar Obidjonning kitobga mehri va shoirlikka ilk qadamlari haqida hikoya qilinadi: bola do‘kondagi kitoblarga ko‘z tikadi, Farg‘ona safaridan keyin hayoti o‘zgaradi, she’r yoza boshlaydi va «G‘uncha» jurnaliga yuboradi. Jurnal xodimi uning she’rlarini erinmay tahlil qilib, maslahat beradi.',
      memo: { e: '🎙️', t: 'Tinglash', d: 'Audiomatnni ustoz darslik yordamida o‘qib beradi yoki RTM QR-kodi orqali eshittiradi (19-bet).' },
    },
    {
      title: 'Tinglab tushunish',
      emoji: '👂',
      reveal: [
        { q: 'Jurnal xodimi qanday inson?', a: 'Sabrli, mehribon ustoz: bolaning har bir she’riga javob yozib, kamchiliklarini tushuntirgan.' },
        { q: '«Tahrir» deganda nimani tushunasiz?', a: 'Matnni qayta ko‘rib chiqib, xatolarini tuzatish va yaxshilash jarayoni.' },
        { q: 'Shoirning ilk she’ri chiqqach, qanday o‘zgarish bo‘ldi?', a: 'O‘ziga ishonchi ortdi — endi uni shoirlikdan qaytarib bo‘lmas edi.' },
      ],
    },
    {
      title: 'Matn turlari',
      emoji: '🗂️',
      rule: 'Biror voqea-hodisa haqida xabar berish, hikoya qilish, tasvirlash yoki muhokama qilish maqsadida matn tuzamiz. Maqsadiga ko‘ra matnlar uch turga bo‘linadi: hikoya matni, tasviriy matn, muhokama matni.',
      ruleLabel: 'Qoida (darslik, 20-bet)',
      tree: {
        root: 'Matn turlari',
        branches: [
          { e: '📖', t: 'Hikoya matni', d: 'Voqea ketma-ket bayon qilinadi: nima bo‘ldi, keyin nima bo‘ldi?', ex: ['tarjimayi hol', 'xotira', 'ertak'] },
          { e: '🎨', t: 'Tasviriy matn', d: 'Narsa, joy, odamning belgi-xususiyatlari tasvirlanadi: qanday?', ex: ['bahor manzarasi', 'portret'] },
          { e: '⚖️', t: 'Muhokama matni', d: 'Fikr isbotlanadi, sabab-natija ko‘rsatiladi: nima uchun?', ex: ['esse', 'munosabat bildirish'] },
        ],
      },
    },
    {
      title: 'Qaysi sarlavha mos?',
      emoji: '🏷️',
      vs: {
        q: 'Audiomatnga qaysi sarlavha mosroq?',
        a: { t: '«Shoirlik sari qadam»', pts: ['Matn ilk she’rlar haqida', 'Qahramonning o‘sishini ko‘rsatadi'] },
        b: { t: '«Ijoddagi ustozim»', pts: ['Jurnal xodimining o‘rni katta', 'Ustozga minnatdorlik bor'] },
      },
      examples: ['Kitobga muhabbat', 'Bolalik orzulari', 'Kitob – bilim bulog‘i', 'Havaskor shoir'],
    },
    {
      title: 'Vergul va ko‘p nuqta qo‘yamiz',
      emoji: '✏️',
      sents: {
        items: [
          { s: 'Hatto bir safar injiqligim tutib{,|vergul} men har xil she’rlar yuboraman{,|vergul} lekin javoblar deyarli bir xil{...|ko‘p nuqta}' },
          { s: 'Falon she’rlaringiz ancha tuzuk{,|vergul} uning falon-falon joylarini boshqacharoq ifodalab ko‘ring{...|ko‘p nuqta}' },
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: '«lekin» bog‘lovchisi oldidan vergul qo‘yiladi.' },
    },
    {
      title: 'To‘g‘ri yozilishini tanlang',
      emoji: '🔤',
      compare: {
        rows: [
          { bad: 'maxtanchoqlik', good: 'maqtanchoqlik', why: 'maqtamoq so‘zidan.' },
          { bad: 'G‘uncha jurnali', good: '«G‘uncha» jurnali', why: 'Jurnal nomi qo‘shtirnoqda.' },
          { bad: 'shoyir', good: 'shoir', why: 'Ikki unli orasida y yozilmaydi.' },
          { bad: 'hayol', good: 'xayol', why: 'x harfi bilan.' },
          { bad: 'peshma pesh', good: 'peshma-pesh', why: 'Juft so‘z chiziqcha bilan.' },
          { bad: 'anglatsada', good: 'anglatsa-da', why: '-da yuklamasi chiziqcha bilan.' },
          { bad: 'savodim chiqgach', good: 'savodim chiqqach', why: 'q + g → qq.' },
        ],
      },
    },
  ],

  /* ───────────── 9-dars. Matn tuzish. O‘z tarjimayi holini yozish ───────────── */
  'ot6-9': [
    {
      title: 'Hayotimdagi bir voqea',
      emoji: '📅',
      text: 'Hayotingizda bo‘lgan biror voqea asosida qiziqarli hikoya matni tuzamiz.',
      steps: [
        { e: '🕐', t: 'Qachon?', d: 'Bu voqea qachon bo‘lgan?' },
        { e: '🎬', t: 'Qanday?', d: 'U qanday sodir bo‘lgan?' },
        { e: '🎓', t: 'Xulosa', d: 'Voqeadan qanday saboq oldingiz?' },
      ],
    },
    {
      title: 'Tarjimayi hol yo‘riqnomasi',
      emoji: '🧭',
      list: [
        'hujjat nomi (Tarjimayi hol)',
        'familiyasi, ismi va otaismi',
        'tug‘ilgan yili, kuni va oyi, joyi',
        'millati',
        'ijtimoiy kelib chiqishi (shifokor, ishchi kabi)',
        'ota-ona, aka, opa, uka va singil haqida qisqacha',
        'qaysi maktabga qachon qabul qilingani, hozir nechanchi sinfda',
        'jamoat ishlaridagi ishtiroki, qiziqishlari',
        'yashash manzili',
        'sana va imzo',
      ],
    },
    {
      title: 'Tarjimayi hol qanday yoziladi?',
      emoji: '📌',
      rule: 'Tarjimayi hol oddiy oq qog‘ozga yoki bosma ish qog‘ozlariga yoziladi. Matn birinchi shaxs tilidan ifodalanadi, bayon hikoya uslubida bo‘ladi. Ma’lumotlar ketma-ketlikda yozilishi shart.',
      ruleLabel: 'Qoida (darslik, 22-bet)',
      cards: [
        { e: '🙋', t: 'Birinchi shaxs', d: '«Men ... tug‘ilganman», «Men ... o‘qiyman».' },
        { e: '📖', t: 'Hikoya uslubi', d: 'Voqealar tartib bilan bayon qilinadi.' },
        { e: '🔢', t: 'Ketma-ketlik', d: 'Tug‘ilishdan boshlab hozirgi kungacha.' },
      ],
    },
    {
      title: 'Namuna',
      emoji: '📄',
      doc: { title: 'Tarjimayi hol', text: 'Men, Karimov Sardor Aliyevich, 2014-yil 5-mayda Samarqand viloyati Urgut tumanida tug‘ilganman. Millatim — o‘zbek. Otam Karimov Ali — o‘qituvchi, onam Karimova Malika — hamshira. Singlim Zarina 3-sinfda o‘qiydi. 2020-yilda Urgut tumanidagi 12-maktabga o‘qishga kirganman, hozir 6-sinfda o‘qiyman. Maktab kutubxonasi faoli, shaxmat to‘garagiga qatnayman. Manzilim: Urgut tumani, Bog‘ishamol ko‘chasi, 7-uy.', from: '6-dekabr 2026-yil. Imzo: ______ (namuna, ism-familiya o‘ylab topilgan)' },
    },
    {
      title: 'O‘z tarjimayi holingiz',
      emoji: '✍️',
      mission: { t: 'Yozamiz va almashamiz', d: 'Har kim yo‘riqnoma asosida o‘z tarjimayi holini yozadi (8 daqiqa). Keyin partadoshi bilan daftar almashib, xatolarni birga topadi: tartib buzilmaganmi? Sana chiziqcha bilan yozilganmi? Imzo va sana bormi?', sec: 600 },
      memo: { e: '🔒', t: 'Shaxsiy ma’lumot', d: 'Sinfda telefon raqami va to‘liq manzilni yozish shart emas — ularni «...» bilan belgilang.' },
    },
    {
      title: 'Olimlar tarjimayi holi',
      emoji: '🔬',
      reveal: [
        { q: 'Mashhur olimning tarjimayi holidan nimalarni bilib olish mumkin?', a: 'Qayerda tug‘ilgan, qayerda o‘qigan, nimalarni kashf etgan, qanday qiyinchiliklarni yengan.' },
        { q: 'Tarjimayi hol bilan tanishgan kishi nimaga ega bo‘ladi?', a: 'Muallif haqida ma’lum tasavvurga ega bo‘ladi.' },
      ],
    },
  ],

  /* ───────────── 10-dars. Mustahkamlash. Tarjimayi hol ───────────── */
  'ot6-10': [
    {
      title: 'Abdulla Oripov bolaligi',
      emoji: '📚',
      text: 'O‘zbekiston xalq shoiri Abdulla Oripov bolaligini eslaydi: to‘rt-besh yoshidan voqealar xotirasida qolgan — urushdan qaytmaganlarning azasi, qo‘ltiqtayoqli qishloqdoshlar, ocharchilik. Oilada to‘rt o‘g‘il, to‘rt qiz bo‘lgan; akalari oliy o‘quv yurtlarida til-adabiyotni o‘qigan va uyga ko‘p badiiy kitob olib kelishgan. Radio, televizor bo‘lmagani uchun uning ermagi kitob bo‘lgan: xalq dostonlari, Navoiy, Pushkin, G‘afur G‘ulom, Hamid Olimjon asarlarini o‘qigan. So‘zlarni qofiyalashga qiziqib, she’r yoza boshlagan.',
      quote: { text: 'Negadir bolaligimda xotiram nihoyatda kuchli edi.', by: 'Abdulla Oripov' },
    },
    {
      title: 'Matnni tahlil qilamiz',
      emoji: '🔍',
      reveal: [
        { q: 'Shoirning ermagi nima uchun kitob bo‘lgan?', a: 'Radio, televizor va boshqa tomoshalar bo‘lmagan, akalari ko‘p kitob olib kelishgan.' },
        { q: 'Matnning maqsadiga ko‘ra turi qaysi?', a: 'Hikoya matni (tarjimayi hol): voqealar birinchi shaxs tilidan ketma-ket bayon qilingan.' },
        { q: 'Matnni nechta xatboshiga ajratish mumkin?', a: 'Taxminan uchta: bolalik xotiralari; oila va kitoblar; she’r yozishning boshlanishi.' },
        { q: 'Matnga qanday sarlavha qo‘yish mumkin?', a: 'Masalan: «Ermagim — kitob», «She’riyatga ilk qadam».' },
      ],
    },
    {
      title: 'Atoqli otlarni toping',
      emoji: '🔠',
      rule: 'Kishi ismlari, joy, tashkilot, asar nomlari atoqli otlar bo‘lib, bosh harf bilan yoziladi.',
      examples: ['Buxoro', 'Toshkent', 'Navoiy', 'Pushkin', 'G‘afur G‘ulom', 'Hamid Olimjon', 'Nodir'],
      memo: { e: '💡', t: 'Vergul nima uchun?', d: '«ona, maktab, brigadir, Nodir» — uyushiq bo‘laklar orasida vergul qo‘yiladi.' },
    },
    {
      title: 'Xatolarni toping!',
      emoji: '🕵️',
      doc: { title: 'Tarjimai xol', text: 'Men 2009 yilda 10-martda Sirdaryo viloyatida Guliston shaharida tavallud topganman. ... Men matematika adabiyot ona tili va tarbiya fanlariga qiziqaman. ... Dadam Otabekov Jamshid kasalxonada doktorlar, ayam esa uydalar. ... 14 yanvar 2022 yil', from: 'Darslikdagi xato namuna (24-bet), qisqartirilgan' },
    },
    {
      title: 'Xatolar va tuzatishlar',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Tarjimai xol', good: 'Tarjimayi hol', why: 'Imlo: -yi va h harfi.' },
          { bad: '2009 yilda 10-martda', good: '2009-yil 10-martda', why: 'Sana chiziqcha bilan, bir martalik -da.' },
          { bad: 'Guliston shaharida', good: 'Guliston shahrida', why: 'shahar → shahri (unli tushadi).' },
          { bad: 'matematika adabiyot ona tili', good: 'matematika, adabiyot, ona tili', why: 'Uyushiq bo‘laklar orasida vergul.' },
          { bad: '177 maktab', good: '177-maktab', why: 'Tartib son chiziqcha bilan.' },
          { bad: 'doktorlar, uydalar', good: 'shifokor, uy bekasi', why: 'Rasmiy matnda so‘zlashuv shakli emas.' },
          { bad: '14 yanvar 2022 yil', good: '2022-yil 14-yanvar', why: 'Sana tartibi va chiziqcha.' },
        ],
      },
    },
    {
      title: 'Bilimingizni sinang',
      emoji: '🏁',
      reveal: [
        { q: 'Tarjimayi hol kimning tilidan yoziladi?', a: 'Birinchi shaxs — muallifning o‘zi tilidan.' },
        { q: 'Matnning uch turi qaysilar?', a: 'Hikoya, tasviriy, muhokama matni.' },
        { q: 'Ko‘p nuqta qachon qo‘yiladi?', a: 'Fikr tugallanmaganda, cheksiz his-hayajonda, matndan qism tushirilganda, dialogda gap javobsiz qolganda.' },
      ],
      mission: { t: 'Oila a’zosi tarjimayi holi', d: 'Juftlikda: oila a’zolaringizdan biri haqida 5 gaplik tarjimayi hol rejasini tuzing (kim, qachon tug‘ilgan, qayerda o‘qigan, kasbi, qiziqishi). Bir juftlik sinfga o‘qib beradi.', sec: 300 },
    },
  ],
};
