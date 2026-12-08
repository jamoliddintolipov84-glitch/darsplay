/* 6-sinf Ona tili — 101–110-darslar (darslik: «Ona tili 6», RTM, 2022, 174–187-betlar; 103–104 — 3-CHSB va tahlili, darslikda yo‘q).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D11 = {
  /* ───────────── 101-dars. Matn tuzish. Ko‘makchi fe’llar ma’nolari ───────────── */
  'ot6-101': [
    {
      title: 'Rasmlar asosida matn',
      emoji: '🐫',
      text: 'Darslikdagi rasmlar (174-bet) va Buyuk ipak yo‘li haqida olgan bilimlaringiz asosida matn yozamiz: karvon, sardoba, karvonsaroy, bozor, savdogarlar.',
      steps: [
        { e: '1', t: 'Kuzating', d: 'Rasmda kimlar, nimalar bor?' },
        { e: '2', t: 'Reja', d: '3 xatboshi: yo‘l, qiyinchilik, shahar.' },
        { e: '3', t: 'Yozing', d: 'Ko‘makchi fe’l va ravishlardan foydalaning.' },
        { e: '4', t: 'Tekshiring', d: 'Imlo va xatboshilar.' },
      ],
    },
    {
      title: 'Ko‘makchi fe’llar ma’nosi',
      emoji: '🤝',
      table: {
        head: ['Birikma', 'Qo‘shimcha ma’no'],
        rows: [
          ['yo‘lga tusha boshladi', 'boshlanish'],
          ['sahrodan o‘tib oldi', 'tugallanish, o‘zi uchun'],
          ['suvni ichib qo‘ydi', 'oldindan, zaxira uchun'],
          ['karvon to‘xtab qoldi', 'to‘satdan'],
          ['bozorni aylanib chiqdi', 'oxirigacha bajarish'],
          ['mollarni sotib yubordi', 'tez, to‘liq bajarish'],
        ],
      },
    },
    {
      title: 'Ma’noni toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Savdogar ipakni bir zumda {sotib yubordi|tez, to‘liq}.' },
          { s: 'Karvon sardoba yonida {to‘xtab qoldi|to‘satdan}.' },
          { s: 'Yo‘lchilar suvni {olib qo‘yishdi|oldindan}.' },
          { s: 'Tuyalar sekin {yura boshladi|boshlanish}.' },
        ],
      },
    },
    {
      title: 'Imlo eslatmasi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'sotibyubordi', good: 'sotib yubordi', why: 'Ko‘makchi fe’l ajratib yoziladi.' },
          { bad: 'yura-boshladi', good: 'yura boshladi', why: 'Chiziqcha qo‘yilmaydi.' },
          { bad: 'sekinasta', good: 'sekin-asta', why: 'Juft ravish chiziqcha bilan.' },
        ],
      },
    },
    {
      title: 'Karvon kundaligi',
      emoji: '✍️',
      mission: { t: 'Savdogar kundaligi', d: 'O‘zingizni Ipak yo‘lidagi savdogar deb tasavvur qilib, bir kunlik kundalik yozing (6–8 gap). Kamida 4 ta ko‘makchi fe’l va 2 ta ravish ishlating, ularning tagiga chizing.', sec: 720 },
    },
  ],

  /* ───────────── 102-dars. Tahlil va tahrir. Mustahkamlash ───────────── */
  'ot6-102': [
    {
      title: 'Matnlar tahlili',
      emoji: '📝',
      text: 'Yozib kelingan matnlarni tahlil qilamiz (175-bet). Ustoz to‘g‘rilagan o‘rinlarga e’tibor bering va matnni qayta ko‘chiring.',
      reveal: [
        { q: 'Qanday mavzuda matn yozdingiz?', a: 'Masalan: «Ipak yo‘lining O‘zbekiston tarmog‘i».' },
        { q: 'Matningiz sarlavhasi qanday?', a: 'Sarlavha qisqa va mazmunga mos bo‘lsin.' },
        { q: 'Qanday ma’lumotlar bor?', a: 'Shaharlar, mahsulotlar, inshootlar, karvonlar.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '⚠️',
      compare: {
        rows: [
          { bad: 'hardoim', good: 'har doim', why: 'Ajratib yoziladi.' },
          { bad: 'birmabir', good: 'birma-bir', why: 'Chiziqcha bilan.' },
          { bad: 'bir oz', good: 'biroz', why: 'Qo‘shib yoziladi.' },
          { bad: 'Karvonsaroyga keldi, karvonsaroyda dam oldi, karvonsaroydan ketdi.', good: 'Karvonsaroyga kelib dam oldi, so‘ng yo‘lga chiqdi.', why: 'Takrordan qochish.' },
        ],
      },
    },
    {
      title: 'Ravishlar jadvali',
      emoji: '📋',
      table: {
        head: ['Tarz, holat', 'Payt', 'O‘rin', 'Daraja-miqdor', 'Maqsad-sabab'],
        rows: [
          ['jim, yayov', 'endi, hozir', 'u yerda, nari', 'sal, picha', 'atayin, noiloj'],
          ['yakkama-yakka', 'dastlab, hamisha', 'tashqariga', 'oz, ko‘p', 'jo‘rttaga'],
          ['to‘satdan, arang', 'erta-indin', 'oldinda, olg‘a', 'bir talay', 'qasddan'],
        ],
      },
    },
    {
      title: '«Ravishni top» o‘yini',
      emoji: '🎮',
      mission: { t: 'Gap — ravish', d: 'Har kim ravish qo‘llash mumkin bo‘lgan 2 ta gap yozadi, lekin ravishni yozmaydi. Gaplar o‘qiladi, qolganlar qaysi ravish mos kelishini va uning turini aytadi.', sec: 480 },
    },
    {
      title: 'Takrorlash',
      emoji: '🔁',
      reveal: [
        { q: 'Ravish nima?', a: 'Harakatning tarzi, payti, o‘rni, daraja-miqdori, maqsad-sababini bildiruvchi so‘z.' },
        { q: 'Mundarija va ko‘rsatkich farqi?', a: 'Mundarija — boblar; ko‘rsatkich — ism, joy, atamalar sahifasi.' },
        { q: 'Sardoba nima?', a: 'Sahrodagi suv saqlash inshooti.' },
      ],
    },
  ],

  /* ───────────── 103-dars. 3-CHSB ───────────── */
  'ot6-103': [
    {
      title: '3-CHSB. III chorak bo‘yicha summativ baholash',
      emoji: '🏁',
      text: 'III chorak mavzulari: raqamli dunyo, kimyo, yong‘in xavfsizligi, hadislar, gidlik, reklama, Minorayi kalon, Ipak yo‘li; o‘zlashma so‘zlar, qisqartmalar, hisob so‘zlari, ko‘makchi fe’llar, ko‘chirma gap, sonlar, ravishlar.',
      facts: [
        { n: '40', l: 'ball — jami' },
        { n: '20', l: 'ball — test (10 savol × 2)' },
        { n: '10', l: 'ball — matn bilan ishlash' },
        { n: '10', l: 'ball — ijodiy yozma ish' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilishi darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: '1-qism. Test (ustoz uchun)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«Smaylik» so‘zining o‘zbekchasi?', 'hisbelgi'],
          ['2', '«BMT + ning» qanday yoziladi?', 'BMTning'],
          ['3', '«Soat» qisqartmasi?', 'h'],
          ['4', '«O‘qib chiqdi» qanday ma’no?', 'tugallanish'],
          ['5', 'Ko‘chirma gap qaysi belgiga olinadi?', 'qo‘shtirnoq'],
          ['6', '«Beshinchi» qanday son?', 'tartib son'],
          ['7', '«Jo‘rttaga» qanday ravish?', 'maqsad'],
          ['8', '«Hozir» qanday ravish?', 'payt'],
          ['9', '«Birma-bir» qanday yoziladi?', 'chiziqcha bilan'],
          ['10', 'Monolog nima?', 'bir kishi nutqi'],
        ],
      },
    },
    {
      title: '2-qism. Matn bilan ishlash',
      emoji: '📄',
      doc: {
        title: 'Karvonsaroyda bir kecha',
        text: 'Karvon kechqurun karvonsaroyga arang yetib keldi. Charchagan tuyalar darhol cho‘kdi. Savdogar Hasan: «Ertaga tongda yo‘lga chiqamiz», – dedi. Yo‘lchilar sardobadan suv olib qo‘yishdi. Tunda shamol sekin-asta tindi, osmonda yulduzlar charaqlab chiqdi. Hasan uzoqdan ko‘rinayotgan minoraga qarab, Buxoroga yetib kelganini angladi.',
        from: '55 so‘z • o‘zimiz tuzgan matn',
      },
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['4 ta ravishni topib, turini ayting.', '4'],
          ['2 ta ko‘makchi fe’lli birikmani topib, ma’nosini ayting.', '2'],
          ['Ko‘chirma gapni topib, qolipini yozing.', '2'],
          ['Matnning turi va asosiy fikri.', '2'],
        ],
      },
    },
    {
      title: '3-qism. Ijodiy ish',
      emoji: '✍️',
      text: 'Bitta mavzuni tanlab, 8–10 gaplik matn yozing (10 ball):',
      list: ['«Mening shahrim — sayyohlar nigohida» (gid nutqi)', '«Internetdan to‘g‘ri foydalanish» (eslatma)', '«Ipak yo‘lidagi bir kun» (hikoya, ravishlar bilan)'],
    },
    {
      title: 'Kalit va mezon (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Qism', 'Javob / mezon'],
        rows: [
          { bad: 'Ravishlar', good: 'kechqurun, tunda — payt; arang, darhol, sekin-asta — tarz; uzoqdan — o‘rin.' },
          { bad: 'Ko‘makchi fe’llar', good: 'yetib keldi — tugallanish; olib qo‘yishdi — oldindan; charaqlab chiqdi — to‘liq yuz berish.' },
          { bad: 'Ko‘chirma gap', good: '«K», – m. (Hasan aytgan gap).' },
          { bad: 'Matn turi', good: 'Hikoya matni; asosiy fikr — karvonning mashaqqatli yo‘li va Buxoroga yetib kelishi.' },
          { bad: 'Ijodiy ish (10)', good: 'mavzuga moslik — 3, talablar — 3, savodxonlik — 4.' },
        ],
      },
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '36–40 — a’lo; 28–35 — yaxshi; 20–27 — qoniqarli; 0–19 — qayta ishlash kerak.' },
    },
  ],

  /* ───────────── 104-dars. CHSB tahlili ───────────── */
  'ot6-104': [
    {
      title: 'CHSB tahlili',
      emoji: '📊',
      text: 'Nazorat ishidagi xatolar ustida ishlaymiz.',
      steps: [
        { e: '1', t: 'Topish', d: 'Xatoni toping va belgilang.' },
        { e: '2', t: 'Sabab', d: 'Qaysi qoidani bilmadim yoki unutdim?' },
        { e: '3', t: 'Tuzatish', d: 'To‘g‘ri shaklini yozing.' },
        { e: '4', t: 'Mustahkamlash', d: 'Shu qoidaga 2 ta yangi misol tuzing.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '⚠️',
      compare: {
        rows: [
          { bad: 'BMT ning', good: 'BMTning', why: 'Qisqartmaga qo‘shimcha qo‘shib yoziladi.' },
          { bad: '10 kgdan', good: '10 kg dan', why: 'O‘lchov qisqartmasiga qo‘shimcha ajratib.' },
          { bad: 'XVIII-asr', good: 'XVIII asr', why: 'Rim raqamidan keyin chiziqcha yo‘q.' },
          { bad: 'o‘qibchiqdi', good: 'o‘qib chiqdi', why: 'Ko‘makchi fe’l ajratib.' },
          { bad: 'Ustoz dedi «Kitob do‘st».', good: 'Ustoz dedi: «Kitob — do‘st».', why: 'Ikki nuqta.' },
          { bad: 'hardoim, birmabir', good: 'har doim, birma-bir', why: 'Ravishlar imlosi.' },
        ],
      },
    },
    {
      title: 'Qoidalar xaritasi',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Asosiy qoida'],
        rows: [
          ['Qisqartma', 'qo‘shimcha qo‘shib: SMSni, BMTning'],
          ['O‘lchov qisqartmasi', 'qo‘shimcha ajratib: 5 l ga'],
          ['Tartib son', 'arab raqamida chiziqcha: 6-sinf'],
          ['Ko‘makchi fe’l', '-a/-y, -(i)b + ko‘makchi; ajratib yoziladi'],
          ['Ko‘chirma gap', 'qo‘shtirnoq; M: «K». / «K», – m.'],
          ['Ravish', 'tarz, payt, o‘rin, miqdor, sabab, maqsad'],
        ],
      },
    },
    {
      title: 'Natijaga qarab tavsiya',
      emoji: '🧭',
      table: {
        head: ['Natija (taxminiy)', 'Tavsiya'],
        rows: [
          ['36–40', '«Miniatyura – mo‘jaz surat» mavzusiga oid qo‘shimcha o‘qish'],
          ['28–35', 'xato qilingan qoidalarga 5 tadan misol tuzish'],
          ['20–27', 'qisqartma, son va ravish imlosini ustoz bilan takrorlash'],
          ['0–19', 'har bir qoidani qayta o‘rganish, o‘yinlar orqali mashq qilish'],
        ],
      },
    },
    {
      title: 'Takrorlash o‘yini',
      emoji: '🎮',
      mission: { t: '«Xatoni top» estafetasi', d: 'Ustoz doskaga 10 ta xato gap yozadi. Jamoalar navbat bilan chiqib bittadan xatoni tuzatadi va qoidasini aytadi. To‘g‘ri tuzatish va to‘g‘ri qoida — 2 ball.', sec: 480 },
    },
  ],

  /* ───────────── 105-dars. Miniatyura – mo‘jaz surat ───────────── */
  'ot6-105': [
    {
      title: 'Miniatyura – mo‘jaz surat',
      emoji: '🎨',
      text: 'Yangi bo‘lim: Sharq mumtoz miniatyurasi va kitobat san’ati.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Miniatyura va kitobat san’ati • fe’llarning tuzilishiga ko‘ra turlari • fe’llarni to‘g‘ri qo‘llash • sarlavha.' },
    },
    {
      title: 'Miniatyura nima?',
      emoji: '🖼️',
      rule: 'Miniatyura — kitob sahifalariga, ba’zan buyumlarga ishlangan kichik, nozik, juda batafsil rangli rasm. Sharqda qo‘lyozma kitoblar miniatyuralar bilan bezatilgan.',
      cards: [
        { e: '📚', t: 'Qayerda?', d: 'Qo‘lyozma kitob sahifalarida, qutichalarda' },
        { e: '🎯', t: 'Nima uchun?', d: 'Asar voqealarini tasvirlash, kitobni bezash' },
        { e: '🖌️', t: 'Nima bilan?', d: 'Nozik mo‘yqalam, tabiiy bo‘yoqlar, oltin suvi' },
      ],
    },
    {
      title: 'Kamoliddin Behzod',
      emoji: '👨‍🎨',
      text: 'Kamoliddin Behzod (XV–XVI asrlar) — Sharq miniatyura san’atining buyuk ustasi. U Hirotda Husayn Boyqaro va Alisher Navoiy homiyligida ijod qilgan.',
      list: ['odamlarni jonli, harakatda, har birini o‘ziga xos qilib tasvirlagan;', 'hayotiy, kundalik manzaralarni (qurilish, ish jarayoni) chizgan;', 'ranglarni uyg‘un va nozik ishlatgan;', 'ko‘plab shogirdlar tayyorlagan.'],
      memo: { e: '🎧', t: 'Audiomatn', d: 'Miniatyura haqidagi audiomatnni ustoz o‘qib beradi yoki QR orqali eshittiradi (177-bet).' },
    },
    {
      title: 'Qo‘lda yoki kompyuterda?',
      emoji: '⚖️',
      vs: {
        q: 'Qaysi biri qimmatliroq: kompyuter rasmi yoki miniatyura?',
        a: { t: 'Miniatyura', pts: ['Yagona, takrorlanmas', 'Usta mehnati va tarixi bor'] },
        b: { t: 'Kompyuter rasmi', pts: ['Tez, oson tuzatiladi', 'Millionlab nusxa olish mumkin'] },
      },
    },
    {
      title: 'Miniatyurani so‘zlab bering',
      emoji: '✍️',
      mission: { t: 'Rasm tasviri', d: 'Guruhlar darslikdagi (177-bet) miniatyuralardan birini tanlab, unda kimlar, nima qilayotgani, qanday ranglar borligini 5–6 gapda so‘zlab beradi. Fe’llarga e’tibor bering.', sec: 600 },
    },
  ],

  /* ───────────── 106-dars. Fe’llarning tuzilishiga ko‘ra turlari ───────────── */
  'ot6-106': [
    {
      title: 'Jarayonni tavsiflash',
      emoji: '📚',
      text: 'Darslik qanday yaratiladi? (178-bet) Jarayon tavsifida bosqichlar to‘g‘ri ketma-ketlikda, har biri yangi qatordan yoziladi.',
      list: ['tartib so‘zlari: birinchidan, avval, keyin, so‘ng, oxirida, ...gacha, ...shi bilan;', 'fe’llar ko‘pincha o‘tgan zamonda;', 'bajaruvchi noma’lum bo‘lsa — majhul shakl: yoziladi, tekshiriladi, chop etiladi.'],
    },
    {
      title: 'Darslik yaratilish bosqichlari',
      emoji: '🔢',
      steps: [
        { e: '1', t: 'Mualliflar', d: 'Matn va topshiriqlar yoziladi.' },
        { e: '2', t: 'Muharrir', d: 'Matn tahrir qilinadi.' },
        { e: '3', t: 'Rassom, dizayner', d: 'Rasmlar chiziladi, sahifalar bezatiladi.' },
        { e: '4', t: 'Musahhih', d: 'Imlo xatolari tekshiriladi.' },
        { e: '5', t: 'Bosmaxona', d: 'Kitob chop etiladi va muqovalanadi.' },
      ],
      memo: { e: 'ℹ️', t: 'Taxminiy', d: 'Bosqichlar umumiy tarzda berilgan — darslikdagi rasm bilan solishtiring.' },
    },
    {
      title: 'Fe’llarning tuzilishiga ko‘ra turlari',
      emoji: '🧱',
      tree: {
        root: 'Fe’l tuzilishi',
        branches: [
          { e: '1️⃣', t: 'Sodda fe’l', d: 'bitta so‘z', ex: 'uxladi, o‘yladi, keldi' },
          { e: '2️⃣', t: 'Qo‘shma fe’l', d: 'ikki so‘z, bir ma’no', ex: 'xizmat qildi, olib keldi' },
          { e: '👯', t: 'Juft fe’l', d: 'chiziqcha bilan', ex: 'yelib-yugurdi, undim-o‘sdim' },
          { e: '🔁', t: 'Takroriy fe’l', d: 'bir fe’l takrorlanadi', ex: 'kuta-kuta, o‘yladi-o‘yladi' },
          { e: '🤝', t: 'Ko‘makchi fe’lli so‘z qo‘shilmasi', d: 'yetakchi + ko‘makchi', ex: 'uxlab qoldi, o‘qiy boshladi' },
        ],
      },
    },
    {
      title: 'Turini aniqlang',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Dadasini {kuta-kuta|takroriy} zerikkan Komila {uxlab qoldi|ko‘makchi fe’lli}.' },
          { s: 'Singlisining to‘yida {yelib-yugurib|juft} {xizmat qildi|qo‘shma}.' },
          { s: 'Abdulla daftarchani {ochdi|sodda} va {o‘qiy boshladi|ko‘makchi fe’lli}.' },
          { s: 'Kabobpaz kabob {olib keldi|qo‘shma}.' },
        ],
      },
    },
    {
      title: 'Imlo',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'yelib yugurdi', good: 'yelib-yugurdi', why: 'Juft fe’l chiziqcha bilan.' },
          { bad: 'kutakuta', good: 'kuta-kuta', why: 'Takroriy fe’l chiziqcha bilan.' },
          { bad: 'xizmatqildi', good: 'xizmat qildi', why: 'Qo‘shma fe’l ajratib.' },
          { bad: 'uxlab-qoldi', good: 'uxlab qoldi', why: 'Ko‘makchi fe’l ajratib.' },
        ],
      },
    },
    {
      title: 'Jarayon matni',
      emoji: '✍️',
      mission: { t: 'Qanday qilinadi?', d: 'O‘zingiz bilgan biror jarayonni (non yopish, daraxt ekish, devoriy gazeta chiqarish) bosqichma-bosqich yozing. Tartib so‘zlari va kamida 3 xil tuzilishdagi fe’l ishlating.', sec: 600 },
    },
  ],

  /* ───────────── 107-dars. «Kitobat san’ati» ───────────── */
  'ot6-107': [
    {
      title: '«Kitobat san’ati»',
      emoji: '📜',
      text: 'Matn (180–181-betlar, Shabnam Azimova, saviya.uz — bayon). Kitob — insonning sirdoshi va ziyo mash’ali. Yurtimizda kitobatchilik qadimdan rivojlangan. Qo‘lyozma kitobni bir jamoa ustalar yaratgan; Samarqand qog‘ozi sifati bilan mashhur bo‘lgan.',
      memo: { e: '📖', t: 'Diqqat', d: 'Matnda Samarqand qog‘ozi miloddan avvalgi davrda tarqalgani va Herodot uni maqtagani aytiladi. Aslida qog‘oz Xitoyda mil. av. II asr atrofida ixtiro qilingan, Samarqandda esa VIII asrdan ishlab chiqarila boshlagan; Herodot (mil. av. V asr) bu haqda yozgan bo‘lishi mumkin emas.' },
    },
    {
      title: 'Kitobat ustalari',
      emoji: '👥',
      table: {
        head: ['Usta', 'Vazifasi'],
        rows: [
          ['qog‘ozrez', 'qog‘oz tayyorlab, qirqib, kitob shakliga moslaydi'],
          ['xattot', 'matnni husnixat bilan ko‘chiradi'],
          ['jadvalkash', 'matn atrofiga rangli chiziqlar tortadi'],
          ['lavvoh', 'sahifalarni naqshinkor lavhalar bilan bezaydi'],
          ['muzahhib', 'oltin suvi va bo‘yoqlar bilan ziynatlaydi'],
          ['musavvir', 'rasm, miniatyura chizadi'],
          ['sahhof', 'sahifalaydi va muqovalaydi'],
        ],
      },
    },
    {
      title: 'Qo‘lyozma qanday tayyorlangan?',
      emoji: '🔢',
      steps: [
        { e: '1', t: 'Qog‘oz', d: 'Sifatli qog‘oz tanlanadi.' },
        { e: '2', t: 'Xattot', d: 'Mistar bilan chiziq izi tushirilib, matn yoziladi.' },
        { e: '3', t: 'Sahhof', d: 'Matn hoshiyali qog‘ozga yelimlanadi.' },
        { e: '4', t: 'Jadvalkash', d: 'Matn rangli jadvalga olinadi.' },
        { e: '5', t: 'Muzahhib', d: 'Oltin suvi bilan bezatiladi (shams, lavha, zarvaraq).' },
        { e: '6', t: 'Musavvir', d: 'Bo‘sh joylarga miniatyura ishlanadi.' },
        { e: '7', t: 'Muqovachi', d: 'Charm muqovaga biriktiriladi.' },
      ],
    },
    {
      title: '«Devoni Alisher Navoiy»',
      emoji: '📕',
      text: 'XIX asrda Qo‘qonda Nodirabegim buyurtmasi bilan xattot Muhammad Yusuf Dabir ko‘chirgan Navoiy devoni bezaklari bilan noyob nusxa hisoblanadi. U Toshkentdagi sharqshunoslik instituti fondida saqlanadi.',
      reveal: [
        { q: '«Qog‘ozrez» so‘zidagi «rez» ma’nosi?', a: 'Kesuvchi, qirquvchi (forscha «kesmoq»).' },
        { q: '«Lavvoh» qaysi so‘zdan?', a: '«Lavha» — naqshli bezak; lavvoh — lavha ishlovchi.' },
        { q: '«Musavvir» qaysi so‘z bilan bog‘liq?', a: '«Tasvir» — musavvir tasvir yaratuvchi.' },
      ],
    },
    {
      title: 'Ziyo mash’ali',
      emoji: '✍️',
      mission: { t: 'Ustalar tartibi', d: 'Kitob tayyorlashdagi ustalarni ishlash ketma-ketligida yozing va har biri uchun bitta gap tuzing. Gaplarda qo‘shma va ko‘makchi fe’llardan foydalaning.', sec: 480 },
    },
  ],

  /* ───────────── 108-dars. Matn asosida topshiriqlar. Sabab va maqsad ravishlari ───────────── */
  'ot6-108': [
    {
      title: 'Test topshiriqlari',
      emoji: '📝',
      reveal: [
        { q: '«Xalqimiz ilmga, kitobga chanqoq» — «chanqoq» ma’nosi?', a: 'Ishtiyoqmand, zor (ko‘chma ma’noda).' },
        { q: 'Kitob tayyorlashda bir necha mutaxassis ishlaydimi?', a: 'To‘g‘ri.' },
        { q: '«Maroqand» va «Samarqand» bir xil tushunchami?', a: 'To‘g‘ri — Maroqand Samarqandning qadimgi nomi.' },
        { q: 'Qaysi biri tarixchi olim: Herodot, Nodirabegim, Firdavsiy, Dabir?', a: 'Herodot.' },
        { q: 'Matnning sahifada joylashishi kimning mahorati?', a: 'Xattotning.' },
        { q: 'Kitob muqovasi odatda nimadan?', a: 'Charmdan (g‘ilofi kumush yoki yog‘ochdan bo‘lishi mumkin).' },
      ],
    },
    {
      title: 'Sodda va qo‘shma fe’llar',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Sodda fe’l', 'Qo‘shma fe’l'],
        rows: [
          { bad: 'yelimlagan', good: 'dong taratgan' },
          { bad: 'ziynatlagan', good: 'yetib borgan' },
          { bad: 'bezatilgan', good: 'jilo bergan' },
          { bad: 'saqlanadi', good: 'nashr qilib' },
        ],
      },
    },
    {
      title: 'Sabab va maqsad ravishlari',
      emoji: '🎯',
      rule: 'Sabab ravishlari harakatning sababini (noiloj, noilojlikdan, ilojsizlikdan, bekordan bekorga), maqsad ravishlari maqsadini (ataylab, atayin, jo‘rttaga, qasddan) bildiradi.',
      sents: {
        items: [
          { s: 'Xattot bir sahifani {noiloj|sabab} qayta yozdi, chunki siyoh to‘kildi.' },
          { s: 'Musavvir bo‘sh joyni {atayin|maqsad} miniatyura uchun qoldirdi.' },
          { s: 'Shogird {bekordan bekorga|sabab} xavotir oldi.' },
          { s: 'Usta oltin suvini {ataylab|maqsad} oxirida surtdi.' },
        ],
      },
    },
    {
      title: 'Sabab yoki maqsad?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Nima sababdan?', 'Nima maqsadda?'],
        rows: [
          { bad: 'noiloj', good: 'ataylab' },
          { bad: 'noilojlikdan', good: 'atayin' },
          { bad: 'ilojsizlikdan', good: 'jo‘rttaga' },
          { bad: 'bekordan bekorga', good: 'qasddan' },
        ],
      },
    },
    {
      title: 'Ravishli gaplar',
      emoji: '✍️',
      mission: { t: 'Kitobat ustaxonasida', d: 'Kitobat ustaxonasidagi bir voqeani 5–6 gapda yozing. Kamida 2 ta sabab va 2 ta maqsad ravishi ishlating, ularning tagiga ikki xil chiziq torting.', sec: 480 },
    },
  ],

  /* ───────────── 109-dars. Matn yaratish. Mustahkamlash ───────────── */
  'ot6-109': [
    {
      title: 'O‘z kitobingizni yasang',
      emoji: '📗',
      text: 'Darslikdagi chizma (184-bet) asosida kichik kitob yasaymiz, uni naqsh va rasmlar bilan bezaymiz, ichiga o‘zimiz istagan mavzuda matn yozamiz.',
      steps: [
        { e: '1', t: 'Qog‘ozrez', d: 'Varaqni buklab, kesib, sahifalarni tayyorlang.' },
        { e: '2', t: 'Xattot', d: 'Matnni chiroyli husnixat bilan yozing.' },
        { e: '3', t: 'Musavvir', d: 'Rasm va naqsh chizing.' },
        { e: '4', t: 'Sahhof', d: 'Muqova yasang, sarlavha yozing.' },
      ],
    },
    {
      title: 'Sarlavha qo‘yish',
      emoji: '🏷️',
      list: ['qisqa bo‘lsin (1–5 so‘z);', 'asosiy fikrni bildirsin;', 'qiziqish uyg‘otsin;', 'bosh harf bilan yoziladi, oxiriga nuqta qo‘yilmaydi.'],
      compare: {
        plain: true,
        labels: ['Zaif sarlavha', 'Yaxshi sarlavha'],
        rows: [
          { bad: 'Bu kitob mening kitobim haqida', good: 'Mening sehrli bog‘im' },
          { bad: 'Hikoya.', good: 'Qor odamning sirlari' },
        ],
      },
    },
    {
      title: 'Takrorlash',
      emoji: '🔁',
      reveal: [
        { q: 'Miniatyura nima?', a: 'Kitob sahifasiga ishlangan kichik, nozik rasm.' },
        { q: 'Fe’llarning tuzilishiga ko‘ra turlari?', a: 'Sodda, qo‘shma, juft, takroriy, ko‘makchi fe’lli so‘z qo‘shilmasi.' },
        { q: 'Sahhof kim?', a: 'Sahifalovchi va muqovalovchi usta.' },
        { q: 'Juft fe’l qanday yoziladi?', a: 'Chiziqcha bilan: yelib-yugurdi.' },
      ],
    },
    {
      title: 'Kitob taqdimoti',
      emoji: '🎤',
      reveal: [
        { q: 'Kitob nima haqida?', a: 'Mavzuni 1–2 gapda ayting.' },
        { q: 'Nega bu rasmlar chizilgan?', a: 'Rasm matn mazmunini qanday to‘ldirishini tushuntiring.' },
        { q: 'Kitob shaklini qanday tayyorladingiz?', a: 'Bosqichlarni tartib so‘zlari bilan ayting.' },
      ],
    },
    {
      title: 'Ish vaqti',
      emoji: '✂️',
      mission: { t: 'Mo‘jaz kitob', d: '4 sahifali kichik kitob yasang: muqova, sarlavha, 6–8 gaplik matn, 2 ta rasm. Matnda juft va takroriy fe’ldan bittadan bo‘lsin. Oxirida 1 daqiqalik taqdimot qiling.', sec: 1200 },
    },
  ],

  /* ───────────── 110-dars. Oqsaroyga bitilgan hikmat. Taqlid so‘zlar ───────────── */
  'ot6-110': [
    {
      title: 'Oqsaroyga bitilgan hikmat',
      emoji: '🏰',
      text: 'Yangi bo‘lim: O‘zbekiston me’morchiligi an’analari, tarixiy obidalar, taqlid so‘zlar, badiiy va badiiy bo‘lmagan uslub.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Me’morchilik an’analari • tarixiy obidalar • me’morchilikka oid so‘zlar • taqlid so‘zlar • badiiy va badiiy bo‘lmagan uslub • tavsifiy matn.' },
    },
    {
      title: 'Taqlid so‘zlar',
      emoji: '🔊',
      rule: 'Jonzotlar va jonsiz narsalarning tovushi va holatiga taqlidni bildirgan so‘zlar taqlid so‘zlar deyiladi.',
      ruleLabel: 'Qoida (darslik, 185-bet)',
      compare: {
        plain: true,
        labels: ['Tovushga taqlid', 'Holatga taqlid'],
        rows: [
          { bad: 'inga (chaqaloq)', good: 'lip-lip (olov)' },
          { bad: 'vov-vov (kuchuk)', good: 'yal-yal (tovlanish)' },
          { bad: 'g‘iyq (eshik)', good: 'yilt-yilt (yaltirash)' },
          { bad: 'qah-qah (kulgi)', good: 'milt-milt (miltillash)' },
          { bad: 'taq, paq-puq', good: 'dir-dir (qaltirash)' },
        ],
      },
    },
    {
      title: '«Oqsaroyning favvoralari» (1-qism)',
      emoji: '📖',
      text: 'Farhod Eshmo‘minov hikoyasi (186–187-betlar, bayon). Kastiliya elchisi Klavixo Amir Temurning Oqsaroyiga olib kiriladi. U yilt-yilt marmarda o‘z aksini ko‘rib hayratlanadi, minora zinalarida mash’alasiz ham yorug‘ ekaniga, tuynuklardan nur yog‘ilishiga qoyil qoladi.',
      memo: { e: 'ℹ️', t: 'Klavixo kim?', d: 'Rui Gonsales de Klavixo — 1403-yilda Kastiliya qiroli Enrike III tomonidan Amir Temur saroyiga yuborilgan elchi. U sayohat kundaligida Samarqand va Keshni tasvirlagan. Hikoya — badiiy asar, unda muallif to‘qimasi ham bor.' },
    },
    {
      title: 'Matndagi taqlid so‘zlar',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Oyog‘i ostidagi {yilt-yilt|holatga taqlid} marmarda o‘z aksini ko‘rdi.' },
          { s: 'Zinalarda {lip-lip|holatga taqlid} yonadigan mash’ala yo‘q edi.' },
          { s: 'Klavixo {qalt-qalt|holatga taqlid} titrog‘ini bosish uchun to‘xtadi.' },
          { s: 'Gulxanda o‘tinlar {chars-churs|tovushga taqlid} yonmoqda.' },
        ],
      },
    },
    {
      title: 'Taqlid so‘zlar imlosi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'vovvov', good: 'vov-vov', why: 'Takroriy taqlid chiziqcha bilan.' },
          { bad: 'lip lip', good: 'lip-lip', why: 'Chiziqcha bilan.' },
          { bad: 'chars churs', good: 'chars-churs', why: 'Juft taqlid chiziqcha bilan.' },
          { bad: 'shildir shildir', good: 'shildir-shildir', why: 'Takror chiziqcha bilan.' },
        ],
      },
      memo: { e: '💡', t: 'Ta’sirchanlik', d: 'Qiyoslang: «O‘tinlar yonmoqda» — «O‘tinlar chars-churs yonmoqda». Taqlid so‘z nutqni jonli qiladi.' },
    },
    {
      title: 'Tovush yozuvda',
      emoji: '✍️',
      mission: { t: 'Taqlid ovchilari', d: 'Jamoalar 2 daqiqada eng ko‘p taqlid so‘z yozadi va ularni «tovush» va «holat» ustunlariga ajratadi. So‘ng 4 ta taqlid so‘z bilan gap tuzadi. Har to‘g‘ri so‘z — 1 ball.', sec: 480 },
    },
  ],
};
