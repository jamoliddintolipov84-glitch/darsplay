/* 7-sinf Ona tili — 11–15-darslar (darslik: «Ona tili 7», RTM, 2022, 26–39-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D3 = {
  /* ───────────── 11-dars. Olmoshlar. Belgilash olmoshlari ───────────── */
  'ot7-11': [
    {
      title: 'Olmosh — «almashtiruvchi» so‘z',
      emoji: '🔄',
      text: '«Almashmoq», «almashtirmoq» so‘zlarini eslang. Olmosh ham boshqa so‘zlar o‘rnida almashib keladi.',
      rule: 'Olmoshlar so‘z, so‘z birikmasi, gaplar va matnlarga ishora qiladi, ularning o‘rnida almashib kela oladi.',
      sents: {
        items: [
          { s: 'Salimning sochlari sariq, ko‘zlari ko‘k. {U|Salim o‘rnida} hecham o‘zbekka o‘xshamaydi.' },
          { s: 'Asrora sahnaga chiqmadi. {Bu|butun gap o‘rnida} Lola opaning jahlini chiqardi.' },
        ],
      },
      memo: { e: '💡', t: 'Nega kerak?', d: 'Olmosh nutqni qisqa va ravon qiladi, o‘rinsiz takrorning oldini oladi.' },
    },
    {
      title: 'O‘xshash, ammo farqli olmoshlar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Juftlik', 'Farqi'],
        rows: [
          { bad: 'men — o‘zim', good: '«O‘zim» ta’kidlaydi: Bu ishni o‘zim qildim (boshqa hech kim emas).' },
          { bad: 'siz — sizlar', good: '«Siz» bir kishiga hurmat bilan ham aytiladi, «sizlar» — faqat ko‘pchilikka.' },
          { bad: 'har birimiz — hammamiz', good: '«Har birimiz» har kishini alohida ajratadi, «hammamiz» birga jamlaydi.' },
          { bad: 'nechta? — qancha?', good: '«Nechta?» sanaladigan narsaga, «qancha?» o‘lchanadigan narsaga ham: qancha suv?' },
          { bad: 'bu — shu', good: '«Bu» yaqindagi narsa, «shu» avval aytilgan yoki ko‘rsatilayotgan narsa.' },
          { bad: 'kimdir — allakim', good: '«Allakim» noma’lumlikni kuchliroq, ba’zan mensimaslik bilan ifodalaydi.' },
          { bad: 'har kim — hech kim', good: '«Har kim» barchani qamraydi, «hech kim» — inkor: hech kim kelmadi.' },
        ],
      },
    },
    {
      title: 'Olmosh nimani almashtiryapti?',
      emoji: '🔍',
      text: 'Audiomatndan olingan parchalar:',
      sents: {
        items: [
          { s: 'Xitoy hukumati oldida islohot o‘tkazish vazifasi turardi. Amalda {shunday|islohot o‘tkazishga ishora} islohotlar o‘tkaziladi.' },
          { s: 'Ammo {ularning|islohotlarning} foydasidan ziyoni ko‘proq bo‘ladi.' },
          { s: 'Dastur mualliflaridan biri biolog Chjou Szyan edi. {U|Chjou Szyan} chumchuqlarni qirib bitirishni taklif qilgandi.' },
          { s: 'Agar {ular|chumchuq va kalamushlar} qirib tashlansa, bug‘doyni asrab qolish mumkin bo‘lardi.' },
        ],
      },
    },
    {
      title: 'Belgilash olmoshlari',
      emoji: '🧮',
      rule: 'Shaxs-narsalarning qancha qismi haqida gap ketayotganini ifodalash uchun belgilash olmoshlaridan foydalanamiz. Hamma, barcha, bari, jamiki, butun, yalpi olmoshlari jamni; ba’zi, ayrim olmoshlari esa qismni ifodalash uchun qo‘llanadi.',
      tree: {
        root: 'Belgilash olmoshlari',
        branches: [
          { e: '🫂', t: 'Jamlash', d: 'Hammasini birga oladi.', ex: ['hamma', 'barcha', 'bari', 'jamiki', 'butun', 'yalpi'] },
          { e: '🧩', t: 'Qism', d: 'Bir qismini oladi.', ex: ['ba’zi', 'ayrim'] },
          { e: '☝️', t: 'To‘pdan ajratish', d: 'Jamni bildiradi, lekin har birini alohida ta’kidlaydi.', ex: ['har', 'har bir', 'har kim', 'har nima', 'har qanday', 'har qaysi'] },
        ],
      },
    },
    {
      title: 'Jamlash yoki to‘pdan ajratish?',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['Jamlash', 'To‘pdan ajratish'],
        rows: [
          { bad: 'Bu xatlarning hammasi sizga kelgan.', good: 'Bu xatlarning ba’zilari sizga kelgan. (qism)' },
          { bad: 'She’rni hammangizdan so‘rayman.', good: 'She’rni har biringizdan so‘rayman.' },
          { bad: 'Hamma ishning o‘z qiyinchiligi bor.', good: 'Har qaysi ishning o‘z qiyinchiligi bor.' },
        ],
      },
      morph: {
        title: '«Har» bilan olmosh yasash',
        items: [
          { parts: [{ t: 'har', c: 'violet' }, { t: '+ so‘roq so‘z', c: 'blue' }, { t: '= har kim, har qanday', c: 'firuza' }] },
          { parts: [{ t: 'har', c: 'violet' }, { t: '+ bir', c: 'amber' }, { t: '= har bir', c: 'firuza' }] },
          { parts: [{ t: 'har', c: 'violet' }, { t: '+ narsa', c: 'rose' }, { t: '= har narsa', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'Gaplarda belgilash olmoshi',
      emoji: '🎯',
      sents: {
        items: [
          { s: 'Mamlakatdagi qariyb {barcha|jamlash} chumchuqlar qirib bitiriladi.' },
          { s: '{Butun|jamlash} Xitoyda chumchuqlarga qiron keltirish boshlanadi.' },
          { s: '{Har bir|to‘pdan ajratish} odamga chumchuq o‘ldirish majburiyati qo‘yiladi.' },
          { s: 'Mamlakatning {ayrim|qism} hududlaridan mo‘l hosil haqida hisobot berishadi.' },
          { s: '{Har kim|to‘pdan ajratish} ekkanini o‘radi.' },
        ],
      },
      memo: { e: '🌿', t: 'Muhokama', d: '«Tabiatdagi muvozanat zanjirida har bir jonzotning o‘z o‘rni bor». «Har bir» o‘rniga «hamma» yoki «ba’zi» qo‘yilsa, ma’no qanday o‘zgaradi?' },
    },
  ],

  /* ───────────── 12-dars. «Och qoldirilgan jonivor» ───────────── */
  'ot7-12': [
    {
      title: '«Och qoldirilgan jonivor»',
      emoji: '🐅',
      text: 'Nargis Qosimovaning maqolasi Turon yo‘lbarsi haqida. Muallif avval o‘quvchini hayratga soladi: ko‘pchilik yo‘lbarsni Afrika savannasida tasavvur qiladi, aslida Afrikada yo‘lbars umuman yo‘q — u Osiyo hayvoni.',
      facts: [
        { n: '9', l: 'yo‘lbars turi bo‘lgan' },
        { n: '6', l: 'turi hozir mavjud' },
        { n: '3', l: 'turi qirilib ketgan' },
        { n: '1970', l: 'Turon yo‘lbarsi yo‘qolgan deb tan olingan' },
      ],
    },
    {
      title: 'Turon yo‘lbarsi qanday edi?',
      emoji: '📏',
      facts: [
        { n: '200 kg', l: 'vazni' },
        { n: '8–10 km²', l: 'har bir oilaning hududi' },
        { n: '18–20 soat', l: 'bir kecha-kunduzda uxlagan' },
        { n: '6–7 m', l: 'uzunlikka sakragan' },
      ],
      cards: [
        { e: '👃', t: 'Sezgilari', d: 'Hid bilishi kuchli, yaxshi eshitgan, qorong‘ida ham yaxshi ko‘rgan.' },
        { e: '🏃', t: 'Ovi', d: 'O‘ljani 80–100 metrgacha tez quvgan, tutolmasa, uzoq quvib o‘tirmagan.' },
        { e: '🌾', t: 'Rangi', d: 'Sarg‘ish mo‘yna va qora-ko‘kimtir chiziqlar uni qamishzorda yashirgan.' },
        { e: '🌊', t: 'Suzuvchi', d: 'Amudaryodan suzib o‘tganini mahalliy aholi ko‘p ko‘rgan.' },
      ],
    },
    {
      title: '«Yo‘lbars» so‘zi qayerdan?',
      emoji: '🔤',
      compare: {
        plain: true,
        labels: ['Taxmin', 'Olimlar xulosasi'],
        rows: [
          { bad: '«yo‘l-yo‘l bars» — terisi chiziqli bo‘lgani uchun', good: 'Nomi fe’l-atvoriga bog‘liq: yo‘lbars yuzlab, hatto minglab kilometr yo‘l bosishga qodir bo‘lgan.' },
        ],
      },
      cards: [
        { e: '🐘', t: 'Hindistonda', d: 'harbiy jasorat timsoli' },
        { e: '⛩️', t: 'Yaponiyada', d: 'mardlik ramzi' },
        { e: '⛰️', t: 'Koreyada', d: '«tog‘lar va g‘orlar sohibi»' },
        { e: '💪', t: 'Xitoyda', d: 'kuch va salomatlik ramzi' },
      ],
      memo: { e: '🕌', t: 'Bizda', d: 'Samarqanddagi Sherdor madrasasi peshtoqida yo‘lbars tasviri bor — u kuch va jasorat timsoli.' },
    },
    {
      title: 'Nega yo‘qolib ketdi?',
      emoji: '⚠️',
      art: 'registon',
      steps: [
        { e: '🎯', t: 'Ov', d: 'Yo‘lbarslar va ularning o‘ljasi bo‘lgan tuyoqli hayvonlar ovlangan.' },
        { e: '🪓', t: 'To‘qaylar kesildi', d: 'To‘qay va tog‘oldi o‘rmonlari kesilgan, yerlar dalaga aylantirilgan.' },
        { e: '🔥', t: 'Qamishzorlarga o‘t qo‘yildi', d: 'Yashash joyi yo‘qolgan.' },
        { e: '📜', t: '1883-yilgi buyruq', d: 'Chor Rossiyasi harbiy okrugi Toshkent va Chinoz orasidagi yo‘lbarslarni yo‘q qilishni buyurgan.' },
        { e: '🕯️', t: '1906 va 1957', d: 'Toshkent yaqinidagi so‘nggi yo‘lbars 1906-yilda otilgan. Oxirgi marta 1957-yilda Amudaryo bo‘yida ko‘rilgan.' },
      ],
    },
    {
      title: 'Olmosh bilan takrorni yo‘qotamiz',
      emoji: '✂️',
      text: 'Matndagi ajratilgan so‘zlar o‘rniga uning, ularning, uni, u olmoshlarini qo‘yamiz:',
      compare: {
        labels: ['Takror bor', 'Olmosh bilan'],
        rows: [
          { bad: 'Yo‘lbars Osiyo hayvonidir. Yo‘lbars mushuksimonlar oilasiga mansub.', good: 'Yo‘lbars Osiyo hayvonidir. U mushuksimonlar oilasiga mansub.' },
          { bad: 'Yo‘lbarsning hid bilishi kuchli. Yo‘lbarsning ko‘zi qorong‘ida ham ko‘rgan.', good: '… Uning ko‘zi qorong‘ida ham ko‘rgan.' },
          { bad: 'Yo‘lbarslarning 9 turi bor. Yo‘lbarslarning 3 turi qirilgan.', good: '… Ularning 3 turi qirilgan.' },
          { bad: 'Mo‘ynasi yo‘lbarsni yashirgan. Yo‘lbarsni payqash qiyin edi.', good: '… Uni payqash qiyin edi.' },
        ],
      },
    },
    {
      title: 'Muvozanat zanjiri',
      emoji: '🔗',
      text: 'Turon yo‘lbarsi yo‘qolgach, u yashagan hududlar ekotizimi buzildi: ba’zi jonivorlar keskin ko‘paydi, boshqalari kamayib ketdi.',
      table: {
        head: ['Qirilib ketishiga sabab', 'Tabiatga zarari'],
        rows: [
          ['Arilar: pestitsidlar, gullarning kamayishi', 'Gullar changlanmay, hosil kamayadi'],
          ['Qushlar: o‘rmon kesilishi, ov', 'Hasharotlar ko‘payadi'],
          ['Yirtqichlar: ov, yashash joyining yo‘qolishi', 'O‘txo‘rlar ko‘payib, o‘tloqlar payhon bo‘ladi'],
          ['Baliqlar: suv ifloslanishi', 'Suv havzalari ekotizimi buziladi'],
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda arilar uchun «aloqa to‘lqinlarining zichlashuvi» sabab sifatida berilgan. Olimlar arilar kamayishining asosiy sababini pestitsidlar, kasalliklar va gulli o‘simliklar kamayishi deb biladi; to‘lqinlar ta’siri isbotlanmagan.' },
    },
  ],

  /* ───────────── 13-dars. Ekologik muammolar ───────────── */
  'ot7-13': [
    {
      title: 'Ekologik muammolar',
      emoji: '🌍',
      art: 'tabiat',
      text: 'Har bir muammoni to‘rt savol bilan tahlil qilamiz:',
      steps: [
        { e: '❗', t: 'Muammo', d: 'Uglerod izi (havoga chiqadigan zararli gazlar).' },
        { e: '🔎', t: 'Sabab', d: 'Avtomobillardan chiqayotgan zararli tutun.' },
        { e: '🌡️', t: 'Ta’sir', d: 'Ob-havoning o‘zgarishi.' },
        { e: '💡', t: 'Yechim', d: 'Jamoat transporti yoki zararsiz yoqilg‘idan foydalanish.' },
      ],
    },
    {
      title: 'Muammolar xaritasi',
      emoji: '🗺️',
      cards: [
        { e: '🏭', t: 'Havo ifloslanishi', d: 'Sabab: zavod va avtomobil tutuni. Yechim: filtrlar, daraxt ekish, piyoda yurish.' },
        { e: '🧴', t: 'Plastik chiqindi', d: 'Sabab: bir martalik idishlar. Yechim: qayta ishlash, matoli sumka.' },
        { e: '🏜️', t: 'Orol fojiasi', d: 'Sabab: daryolar suvini haddan tashqari olish. Yechim: suvni tejash, saksovul ekish.' },
        { e: '🌳', t: 'O‘rmonlar kesilishi', d: 'Sabab: yog‘och, yangi yerlar. Yechim: ko‘chat ekish, qog‘ozni tejash.' },
        { e: '💧', t: 'Suv tanqisligi', d: 'Sabab: isrof, eski sug‘orish usullari. Yechim: tomchilatib sug‘orish.' },
        { e: '🐾', t: 'Turlarning yo‘qolishi', d: 'Sabab: ov va yashash joyining buzilishi. Yechim: qo‘riqxonalar, Qizil kitob.' },
      ],
    },
    {
      title: 'Muammo-yechim matni tuzilishi',
      emoji: '🧱',
      tree: {
        root: 'Yaxshi matn',
        branches: [
          { e: '1️⃣', t: 'Kirish', d: 'Muammo bayon qilinadi: u qanday muammo, qanday kelib chiqqan.' },
          { e: '2️⃣', t: 'Asosiy qism', d: 'Takliflar va ularning natijasi. Har bir taklif yangi xatboshidan.' },
          { e: '3️⃣', t: 'Yakun', d: 'Muammo va yechim haqidagi shaxsiy fikrlar umumlashtiriladi.' },
        ],
      },
    },
    {
      title: 'Bog‘lovchi so‘z va jumlalar',
      emoji: '🔗',
      table: {
        head: ['Maqsad', 'Qo‘llanadigan so‘zlar'],
        rows: [
          ['Taklif kiritish', 'dastlab, usullardan biri shuki, boshqa bir yechim shuki'],
          ['Sababni ko‘rsatish', 'tufayli, sababli, shuning uchun, shu sababdan'],
          ['Natijani ifodalash', 'shunday qilib, demak, natijada, oqibatda'],
          ['Fikrni ta’kidlash', 'ma’lumki, xususan, aynan, shunisi muhimki'],
          ['Xulosa', 'umuman, xulosa qilib aytganda, barchasini hisobga olganda'],
        ],
      },
    },
    {
      title: 'Namuna matn',
      emoji: '📝',
      doc: {
        title: 'Plastik idishlar muammosi',
        text: 'Ma’lumki, bugun do‘kondan qaytgan har bir oila bir nechta plastik xalta olib keladi. Ular yuzlab yil chirimaydi, shu sababli tuproq va suv ifloslanadi. Usullardan biri shuki, xaridga matoli sumka bilan borish kerak. Boshqa bir yechim shuki, maktablarda chiqindini saralash qutilari qo‘yilsin. Natijada axlat kamayadi, plastik qayta ishlanadi. Xulosa qilib aytganda, katta o‘zgarish kichik odatdan boshlanadi.',
        from: 'Sinf uchun namuna',
      },
      sents: {
        title: 'Matndagi bog‘lovchi vositalar',
        items: [
          { s: '{Ma’lumki,|ta’kidlash} har bir oila plastik xalta olib keladi.' },
          { s: 'Ular chirimaydi, {shu sababli|sabab} tuproq ifloslanadi.' },
          { s: '{Natijada|natija} axlat kamayadi.' },
        ],
      },
    },
    {
      title: 'So‘zlar tarixidan',
      emoji: '🪙',
      cards: [
        { e: '🪙', t: '«Aqcha» yoki «oqcha»?', d: 'O‘tmishda Turkistonda pul birligi «aqcha» deyilgan. U ko‘pincha kumushdan zarb qilingan. Kumush oq bo‘lgani uchun nomi «oq» + «-cha» dan hosil bo‘lgan.' },
        { e: '🥣', t: '«Chanoq»', d: 'Asl ma’nosi — idish. Qadimda mol sug‘oriladigan idish shunday atalgan. Paxta chanog‘i, miya chanog‘i — hammasi «idish» ma’nosiga borib taqaladi.' },
      ],
      memo: { e: '📚', d: 'Manba: Eshqobil Shukur, «Boboso‘z izidan» (bayon).' },
    },
  ],

  /* ───────────── 14-dars. Qutb yulduzi. Olinma so‘zlar. Atoqli otlar imlosi ───────────── */
  'ot7-14': [
    {
      title: 'Qutb yulduzi',
      emoji: '⭐',
      art: 'tun',
      text: 'Bu mavzuda osmon jismlari, yulduzlar xaritasi va dunyo tomonlari bilan tanishamiz; atoqli otlar imlosi va uyushiq bo‘laklarni o‘rganamiz.',
      cards: [
        { e: '🧭', t: 'Dunyo tomonlari', d: 'Shimol, janub, sharq, g‘arb.' },
        { e: '↗️', t: 'Oraliq tomonlar', d: 'Shimoli-sharq, shimoli-g‘arb, janubi-sharq, janubi-g‘arb.' },
        { e: '🌅', t: 'Quyosh', d: 'Sharqdan chiqadi, g‘arbga botadi.' },
      ],
    },
    {
      title: 'Dunyo tomonlarini tushuntiramiz',
      emoji: '🧭',
      text: 'Bola shimolga qarab turibdi:',
      sents: {
        items: [
          { s: 'Bolaning {old|joy} tomoni — shimol, {ort|joy} tomoni — janub.' },
          { s: 'Uning {o‘ng|yo‘nalish} tomonida sharq, {chap|yo‘nalish} ({so‘l|sinonim}) tomonida g‘arb.' },
          { s: 'Shimol va sharq {oralig‘ida|oraliq} — shimoli-sharq.' },
          { s: 'Shimolga {qarama-qarshi|zid} tomon — janub.' },
        ],
      },
      memo: { e: '✏️', t: 'Imlo', d: 'Oraliq tomon nomlari chiziqcha bilan yoziladi: shimoli-sharq, janubi-g‘arb.' },
    },
    {
      title: 'Yangi so‘zlar',
      emoji: '📚',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['qutb', 'Yerning aylanish o‘qi bilan sirti kesishgan nuqta'],
          ['kompas', 'dunyo tomonlarini aniqlaydigan asbob'],
          ['globus', 'Yer sharining kichraytirilgan tasviri'],
          ['ufq', 'osmon bilan yer tutashgandek ko‘rinadigan chiziq'],
          ['munajjim', 'yulduzlarni o‘rganib, xaritasini chizgan kishi'],
        ],
      },
    },
    {
      title: 'Olinma so‘zlar',
      emoji: '🌍',
      rule: 'Boshqa tillardan kirgan so‘zlar olinma yoki o‘zlashma so‘zlar deyiladi. Misollar: globus, kompas, shimol, sharq.',
      tree: {
        root: 'Qayerdan kirgan?',
        branches: [
          { e: '🕌', t: 'Arab tilidan', ex: ['shimol', 'sharq', 'g‘arb', 'janub', 'qutb', 'ufq', 'munajjim'] },
          { e: '🏛️', t: 'Rus tili orqali Yevropa tillaridan', ex: ['globus', 'kompas', 'planeta', 'teleskop'] },
        ],
      },
      memo: { e: '🗣️', t: 'Talaffuz', d: '«Ufq» — oxirida q, «qutb» — oxirida b yoziladi, garchi p eshitilsa ham.' },
    },
    {
      title: 'Atoqli otlar imlosi',
      emoji: '🔠',
      rule: 'Kishi ismi, joy, osmon jismi, tashkilot, kitob va jurnal nomlari atoqli otlar bo‘lib, bosh harf bilan yoziladi. Kitob, gazeta, jurnal nomlari qo‘shtirnoqqa olinadi.',
      compare: {
        rows: [
          { bad: 'qutb yulduzi', good: 'Qutb yulduzi', why: 'Muayyan yulduz nomi.' },
          { bad: 'katta ayiq', good: 'Katta Ayiq', why: 'Yulduz turkumi nomi — har bir so‘zi bosh harf bilan.' },
          { bad: 'amudaryo', good: 'Amudaryo' },
          { bad: 'Jajji akademik jurnali', good: '«Jajji akademik» jurnali', why: 'Jurnal nomi qo‘shtirnoqda.' },
          { bad: 'Yer yo‘ldoshi oy', good: 'Yer yo‘ldoshi Oy', why: 'Osmon jismi sifatida bosh harf bilan.' },
        ],
      },
      memo: { e: '⚠️', t: 'E’tibor bering', d: '«Oy», «Quyosh», «Yer» osmon jismi ma’nosida bosh harf bilan, oddiy ma’noda kichik harf bilan yoziladi: «uch oydan keyin», «yer haydadi».' },
    },
    {
      title: 'Ma’nodosh so‘zlar',
      emoji: '👯',
      compare: {
        plain: true,
        labels: ['Sinonimlar', 'Gapda'],
        rows: [
          { bad: 'ataylab — jo‘rttaga — qasddan', good: 'Mushuk to‘pni jo‘rttaga stoldan itarib tushirdi.' },
          { bad: 'noiloj — chor-nochor — ilojsizlikdan', good: 'Yomg‘ir yog‘ib, biz noiloj uyga qaytdik.' },
        ],
      },
    },
  ],

  /* ───────────── 15-dars. «Qutb yulduzi» matni. Uyushiq bo‘laklar ───────────── */
  'ot7-15': [
    {
      title: '«Qutb yulduzi» matni',
      emoji: '🌟',
      text: '«Jajji akademik» jurnalidagi maqola bayoni: yulduzlarning ham «yulduzi» bo‘ladi. Qutb yulduzi asrlar davomida adashganlarga yo‘l ko‘rsatgan.',
      steps: [
        { e: '⛵', t: 'Yo‘l ko‘rsatuvchi', d: 'Dengizchilar va sahrodagi karvonlar yulduzlarga qarab yo‘l topgan.' },
        { e: '🔭', t: 'Munajjimlar', d: 'Yulduzlarni o‘rganib, xaritasini chizgan kishilar.' },
        { e: '📍', t: 'Joyidan jilmaydi', d: 'Boshqa yulduzlar osmonda aylanadi, Qutb yulduzi esa doim shimolda turadi.' },
        { e: '🧭', t: '«Yo‘lchi yulduz»', d: 'Unga qarab shimol, janub, sharq va g‘arb aniqlangan.' },
      ],
    },
    {
      title: 'Darslik va ilm-fan',
      emoji: '🔬',
      compare: {
        labels: ['Darslikda', 'Aslida'],
        rows: [
          { bad: 'Katta Ayiq yulduz turkumiga kiradi.', good: 'Kichik Ayiq turkumiga kiradi. Katta Ayiq «cho‘michi» uni topishga yordam beradi.' },
          { bad: 'Osmondagi eng yorqin yulduzlardan biri.', good: 'Unchalik yorqin emas (taxminan 50-o‘rinda). Uni yorqinligi emas, joyidan jilmasligi mashhur qilgan.' },
          { bad: 'Nuri Yerga 472 yilda yetib keladi.', good: 'Hozirgi o‘lchovlarga ko‘ra taxminan 430–450 yil.' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Matndagi ba’zi ma’lumotlar eskirgan yoki noaniq. Fanda yangi o‘lchovlar bilan raqamlar aniqlashib boradi.' },
    },
    {
      title: 'Ko‘p ma’noli so‘zlar: kun va oy',
      emoji: '🌗',
      compare: {
        plain: true,
        labels: ['So‘z', 'Matndagi ma’nosi'],
        rows: [
          { bad: 'kun', good: 'Sutkaning quyosh chiqqandan botgunicha bo‘lgan qismi («kunlar, oylar o‘tishi bilan»). Boshqa ma’nosi: quyosh, oftob.' },
          { bad: 'oy', good: 'O‘rta hisobda 30 kunlik muddat. Boshqa ma’nosi: Yerning tabiiy yo‘ldoshi.' },
        ],
      },
    },
    {
      title: 'Uyushiq bo‘laklar',
      emoji: '🧷',
      rule: 'Gapda biror bo‘lak bir nechta bo‘lishi va o‘zaro teng bog‘lanishi mumkin. Bunday bo‘laklar uyushiq bo‘laklar deyiladi.',
      sents: {
        items: [
          { s: 'Uyda {Nodira|uyushiq ega} yoki {Alimardon|uyushiq ega} qoladi.', d: '1) ikkalasi ham ega; 2) teng bog‘langan; 3) bitta so‘zga («qoladi») tobe.' },
          { s: 'Sayyohlar shimol, janub, sharq va g‘arbni {aniqlay olishgan|kesim}.', d: 'Uyushiq to‘ldiruvchilar: shimol, janub, sharq, g‘arb.' },
        ],
      },
    },
    {
      title: 'Qaysi bo‘laklar uyushadi?',
      emoji: '🌳',
      tree: {
        root: 'Barcha bo‘laklar uyusha oladi',
        branches: [
          { e: '🅰️', t: 'Egalar', ex: ['Nodira yoki Alimardon qoladi.'] },
          { e: '🅱️', t: 'Kesimlar', ex: ['Kenja qizimiz aqlli, biroq qaysarroq.'] },
          { e: '🅲', t: 'Ikkinchi darajali bo‘laklar', ex: ['Haydarali na bozorga, na maktabga, na uyga bordi.'] },
          { e: '📣', t: 'Undalmalar', ex: ['Abbos, Aziza, bu yoqqa kelinglar.'] },
        ],
      },
    },
    {
      title: 'Uyushiq bo‘laklarda vergul',
      emoji: '✒️',
      compare: {
        plain: true,
        labels: ['Vergul qo‘yiladi', 'Vergul qo‘yilmaydi'],
        rows: [
          { bad: 'Bog‘lovchisiz: olma, nok, uzum', good: 'Yakka «va», «hamda», «yoki» bilan: olma va nok' },
          { bad: 'Zidlov bog‘lovchisidan oldin: aqlli, biroq qaysar', good: 'Ikki bo‘lak bitta «va» bilan: Nodira va Alimardon' },
          { bad: 'Takrorlangan «na… na», «ham… ham» da: na bozorga, na maktabga', good: '—' },
        ],
      },
    },
  ],
};
