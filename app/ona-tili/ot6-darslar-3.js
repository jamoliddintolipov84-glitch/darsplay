/* 6-sinf Ona tili — 21–30-darslar (darslik: «Ona tili 6», RTM, 2022, 40–58-betlar; 26-dars — 2-BSB, darslikda yo‘q).
   Zamonaviy mualliflar matnlari bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D3 = {
  /* ───────────── 21-dars. Qayta ishlanadigan chiqindilar. Matn tinglash ───────────── */
  'ot6-21': [
    {
      title: 'Qayta ishlanadigan chiqindilar',
      emoji: '♻️',
      text: 'Qaysi chiqindini qaysi qutiga tashlaymiz? Qog‘oz, shisha, plastik, metall, biologik chiqindi va eski maishiy texnika — har birini qayta ishlab, yangi buyum olish mumkin.',
      cards: [
        { e: '📄', t: 'Qog‘oz', d: 'karton, qadoq, gazeta' },
        { e: '🍾', t: 'Shisha', d: 'idish, butilka' },
        { e: '🧴', t: 'Plastik', d: 'shisha idish, paket' },
        { e: '🥫', t: 'Metall', d: 'banka, sim, temir' },
        { e: '🍂', t: 'Biologik', d: 'meva po‘chog‘i, barg' },
        { e: '📺', t: 'Maishiy texnika', d: 'eski televizor, telefon' },
      ],
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Tabiatni asrash, chiqindini qayta ishlash • fikrni tartiblash va umumlashtirish • taqdimot • fe’llarning munosabat shakli • ko‘p nuqta.' },
    },
    {
      title: 'Resikling nima?',
      emoji: '🔄',
      rule: 'Resikling — maishiy chiqindilarni qayta ishlash. Chiqindi turlarga ajratib yig‘ilsa, uni qayta ishlash oson va arzon bo‘ladi.',
      steps: [
        { e: '1', t: 'Ajratish', d: 'Chiqindi uyda turlarga ajratib to‘planadi.' },
        { e: '2', t: 'Yig‘ish', d: 'Maxsus konteynerlarga tashlanadi.' },
        { e: '3', t: 'Qayta ishlash', d: 'Korxonada eritiladi, maydalanadi, tozalanadi.' },
        { e: '4', t: 'Yangi mahsulot', d: 'Quvur, karton, geotekstil, sintepon va boshqalar.' },
      ],
      memo: { e: '🎧', t: 'Audiomatn', d: 'Darslikdagi audiomatnni ustoz o‘qib beradi yoki QR orqali eshittiradi (41-bet).' },
    },
    {
      title: 'Matnga sarlavha tanlaymiz',
      emoji: '🏷️',
      vs: {
        q: 'Audiomatnga qaysi sarlavha eng mos?',
        a: { t: '«Chiqindilar muammosi – global ekologik muammolardan biri»', pts: ['Muammoning kattaligini ko‘rsatadi', 'Ilmiy-ommabop matnga mos'] },
        b: { t: '«Maishiy chiqindilar – eng arzon xomashyo»', pts: ['Chiqindining foydasini ko‘rsatadi', 'Korxonalar haqidagi qismga mos'] },
      },
      examples: ['Chiqindilarni qayta ishlashning foydali jihatlari', 'O‘zbekistonda chiqindini qayta ishlash sohasining rivojlanishi'],
    },
    {
      title: 'To‘g‘ri yozilishini tanlang',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'energitika', good: 'energetika', why: 'e — e.' },
          { bad: 'mexanizim', good: 'mexanizm', why: 'Oxirida i yo‘q.' },
          { bad: 'metalurgiya', good: 'metallurgiya', why: 'Ikkita l.' },
          { bad: 'ob’ekt', good: 'obyekt', why: 'Hozirgi imlo: y bilan.' },
          { bad: 'palstmassa', good: 'plastmassa', why: 'Harflar tartibi.' },
          { bad: 'selofan', good: 'sellofan', why: 'Ikkita l.' },
          { bad: 'poliyetilen', good: 'polietilen', why: 'Undoshdan keyin e.' },
          { bad: 'kontiyner', good: 'konteyner', why: 'e harfi bilan.' },
          { bad: 'gidro inshoot', good: 'gidroinshoot', why: 'Qo‘shib yoziladi.' },
          { bad: 'Shimoliy yevropa', good: 'Shimoliy Yevropa', why: 'Joy nomi — ikkala so‘z bosh harf bilan.' },
        ],
      },
    },
    {
      title: 'Qaysi soha qanday ifloslantiradi?',
      emoji: '🏭',
      table: {
        head: ['Soha', 'Ifloslantirish usuli'],
        rows: [
          ['Energetika', 'yoqilg‘i yonishidan tutun, kul'],
          ['Rangli va qora metallurgiya', 'zaharli gaz, shlak, chang'],
          ['Kimyo sanoati', 'kimyoviy chiqindilar suvga va havoga'],
          ['O‘rmon xo‘jaligi', 'daraxt kesish, yog‘och qoldiqlari'],
          ['Suv xo‘jaligi', 'oqova suvlar'],
          ['Qurilish industriyasi', 'qurilish qoldiqlari, chang'],
        ],
      },
    },
    {
      title: 'Maqola rejasini tuzamiz',
      emoji: '🗂️',
      tree: {
        root: 'Chiqindilar muammosi',
        branches: [
          { e: '🚪', t: 'Kirish', d: 'Chiqindilar bilan bog‘liq muammolar.' },
          { e: '📚', t: 'Asosiy qism', d: '1) Chiqindining ekologiyaga ta’siri. 2) Muammoning kelib chiqish sabablari.' },
          { e: '🏁', t: 'Xulosa', d: 'Muammoni bartaraf etish bo‘yicha tavsiyalar.' },
        ],
      },
      mission: { t: 'Reja tuzing', d: 'Guruhlar boshqa sarlavhani tanlab («Chiqindini qayta ishlashning foydali jihatlari» kabi), shu namunada kirish, asosiy qism va xulosa rejasini tuzadi.', sec: 300 },
    },
  ],

  /* ───────────── 22-dars. «Ekologik bank». Fe’llarning munosabat shakli ───────────── */
  'ot6-22': [
    {
      title: 'Perulik Xose va «Ekologik bank»',
      emoji: '🏦',
      text: 'Charos Nizomiddinova maqolasidan (bayon, 42–43-betlar). Perulik Xose 7 yoshida bolalar uchun «Ekologik bank» ochadi. U kambag‘al oiladan: ba’zan nonushtasiz maktabga borar, to‘lovlar uchun pul yetmasdi. Bankka qayta ishlanadigan chiqindi olib kelgan bolaga pul beriladi, chiqindini esa maxsus tashkilot sotib oladi.',
      facts: [
        { n: '7', l: 'yoshida bank ochgan' },
        { n: '2500', l: 'bola uning yordamida maktabga qatnayapti' },
        { n: '20 000', l: 'bolaga kelajakda yordam bermoqchi' },
        { n: '14', l: 'yoshda hozir (matn yozilgan paytda)' },
      ],
    },
    {
      title: 'Xosening g‘oyasi',
      emoji: '💡',
      cards: [
        { e: '🌍', t: 'Tabiatga foyda', d: 'Chiqindi qayta ishlanadi.' },
        { e: '🧒', t: 'Bolalarga foyda', d: 'Pul topib, maktabga qatnaydi.' },
        { e: '💰', t: 'Moliyaviy savod', d: 'Pulni to‘g‘ri sarflashni o‘rgatadi, kichik qarz — mikrokredit beradi.' },
      ],
      quote: { text: 'Bolalar kichik g‘oyalari bilan katta o‘zgarish qila oladilar.', by: 'Xose' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Xose bankni qanday maqsadda ochgan?', a: 'Boyib ketish uchun emas, o‘zidek kambag‘al bolalarga o‘qishda yordam berish uchun.' },
        { q: 'Bank nega «ekologik» deb atalgan?', a: 'U chiqindini yig‘ib, tabiatni asraydi.' },
        { q: '«Uddaburon» so‘zining ma’nosi?', a: 'Ishning ko‘zini topadigan, epchil, tadbirkor.' },
        { q: '«Mikrokredit» nima?', a: 'Kichik miqdordagi qarz.' },
      ],
    },
    {
      title: 'Fe’lning munosabat shakllari',
      emoji: '📌',
      rule: 'Fe’llarning zamon va shaxs-son qo‘shimchalari munosabat shakllari sanaladi. Bu shakllarga ega bo‘lgan har qanday fe’l gapda kesim vazifasida keladi.',
      ruleLabel: 'Qoida (darslik, 44-bet)',
      tree: {
        root: 'Zamon',
        branches: [
          { e: '⏪', t: 'O‘tgan zamon', d: '-di, -(i)b, -gan', ex: ['asos solgan', 'o‘rgatdi'] },
          { e: '⏺️', t: 'Hozirgi zamon', d: '-yap, -moqda, -(a)yotir', ex: ['qatnayapti', 'qatnamoqda'] },
          { e: '⏩', t: 'Kelasi zamon', d: '-a, -y, -(a)r, -moqchi', ex: ['beradi', 'bermoqchi'] },
        ],
      },
    },
    {
      title: 'Shaxs-son shakllari',
      emoji: '👥',
      rule: 'Harakatning bajaruvchi shaxsini va bu shaxs bitta yoki ko‘p ekanini bildiruvchi shakllar shaxs-son shakllari sanaladi.',
      table: {
        head: ['', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I shaxs', '(Men) o‘rgatdim', '(Biz) o‘rgatdik'],
          ['II shaxs', '(Sen) o‘rgatding', '(Sizlar) o‘rgatdingiz'],
          ['III shaxs', '(U) o‘rgatdi', '(Ular) o‘rgatdi(lar)'],
        ],
      },
    },
    {
      title: 'Zamonni aniqlang',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Xose 7 yoshida «Ekologik bank»ka asos {solgan|o‘tgan zamon}.' },
          { s: 'Bugun 2500 bola maktabga {qatnayapti|hozirgi zamon}.' },
          { s: 'Xose kelajakda 20 000 bolaga yordam {bermoqchi|kelasi zamon (maqsad)}.' },
          { s: 'Xose tengdoshlariga pulni sarflash yo‘llarini {o‘rgatadi|hozirgi-kelasi zamon}.' },
        ],
      },
      mission: { t: 'Uch zamonda', d: 'Jamoalar «to‘plamoq, saralamoq, yasamoq, yordam bermoq» fe’llarini uch zamonda yozib, mavzu bo‘yicha gap tuzadi. Har to‘g‘ri gap — 1 ball.', sec: 300 },
    },
  ],

  /* ───────────── 23-dars. «BioTexno Eko» korxonasi ───────────── */
  'ot6-23': [
    {
      title: 'Chiqindidan — mahsulot',
      emoji: '🏗️',
      text: 'Darslikdagi matn (45-bet) asosida:',
      cards: [
        { e: '📍', t: '«BioTexno Eko»', d: 'Surxondaryo viloyatida. Yillik quvvati 180 000 tonna, sutkasiga 500 tonna maishiy chiqindini saralab qayta ishlaydi. Sellofan, plastikdan granula va polietilen quvur ishlab chiqaradi.' },
        { e: '🧵', t: '«Sanfa Products»', d: 'Yiliga 2000 tonna plastmassa idishni qayta ishlab, linoleum asosi, geotekstil, geomembrana, sintepon ishlab chiqarmoqda.' },
      ],
    },
    {
      title: 'Yangi so‘zlar',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['granula', 'mayda donacha (qayta ishlashda olinadi)'],
          ['geotekstil', 'yo‘l va inshoot qurilishida ishlatiladigan mato'],
          ['sintepon', 'kiyim va ko‘rpaga solinadigan sun’iy paxta'],
          ['linoleum', 'polga yotqiziladigan qoplama'],
          ['quvvat', 'korxona ma’lum vaqtda ishlay oladigan hajm'],
        ],
      },
    },
    {
      title: 'Matndagi fe’llar zamoni',
      emoji: '⏱️',
      sents: {
        items: [
          { s: 'Korxona Surxondaryo viloyatida {joylashgan|o‘tgan zamon shakli}.' },
          { s: 'Sutkasiga 500 tonna chiqindini saralab, qayta {ishlaydi|hozirgi-kelasi zamon}.' },
          { s: 'Kompaniya sintepon ishlab {chiqarmoqda|hozirgi zamon}.' },
        ],
      },
    },
    {
      title: 'Zamonni o‘zgartiramiz',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Asl gap', 'O‘tgan zamonda'],
        rows: [
          { bad: 'Korxona chiqindini qayta ishlaydi.', good: 'Korxona chiqindini qayta ishladi.' },
          { bad: 'Kompaniya sintepon ishlab chiqarmoqda.', good: 'Kompaniya sintepon ishlab chiqargan edi.' },
          { bad: 'Polietilen quvurlar ishlab chiqariladi.', good: 'Polietilen quvurlar ishlab chiqarildi.' },
        ],
      },
    },
    {
      title: 'Gapni davom ettiring',
      emoji: '🧩',
      reveal: [
        { q: 'Ota-bobolarimiz avlodlarga tabiatni asrash kerakligini ... (III shaxs, ko‘plik, o‘tgan zamon)', a: 'uqtirishgan / o‘rgatishgan' },
        { q: 'Odamlar chiqindilarni qayta ishlash orqali tabiat ne’matlarini ... (III shaxs, ko‘plik, hozirgi zamon)', a: 'asrashyapti / asramoqdalar' },
        { q: 'Plastmassa, metall, qog‘oz va shishadan ... (kelasi zamon)', a: 'yangi mahsulotlar olinadi' },
        { q: 'Ulardan kerakli buyumlar ... (III shaxs, hozirgi zamon)', a: 'yasalmoqda / ishlab chiqarilyapti' },
      ],
    },
    {
      title: 'Savol tuzamiz',
      emoji: '❓',
      mission: { t: 'Savol-javob zanjiri', d: 'Har o‘quvchi Xose yoki «BioTexno Eko» haqidagi matn bo‘yicha bitta so‘roq gap tuzadi va partadoshiga beradi. Partadosh javobni to‘liq gap bilan aytadi.', sec: 240 },
    },
  ],

  /* ───────────── 24-dars. Biznes g‘oya. Loyiha ishi. Ko‘p nuqta ───────────── */
  'ot6-24': [
    {
      title: 'Biznes g‘oya nima?',
      emoji: '💼',
      rule: 'Biznes g‘oya — foyda keltiradigan va odamlarning ehtiyojini qondiradigan ish rejasi. Qattiq maishiy chiqindilarni qayta ishlash sarmoya kiritish uchun eng maqbul biznes turlaridan biri, chunki bu sohada korxonalar hali ko‘p emas.',
      memo: { e: '💡', t: 'Muhim', d: 'Yaxshi g‘oya uchta savolga javob beradi: qanday muammoni hal qiladi? Kimga kerak? Qanday foyda keltiradi?' },
    },
    {
      title: 'Qog‘oz qanday qayta ishlanadi?',
      emoji: '📄',
      steps: [
        { e: '💧', t: 'Ivitish', d: 'Qog‘oz suvga solinadi, yot narsalardan tozalanadi.' },
        { e: '🔥', t: 'Ishlov', d: 'Termomexanik ishlov beriladi.' },
        { e: '🧹', t: 'Tozalash', d: 'Aralashma mayda tozalanadi, elakda filtrlanadi.' },
        { e: '📦', t: 'Mahsulot', d: 'Karton, qadoqlash materiali, paket, MDF, DVP.' },
      ],
    },
    {
      title: 'Mening biznes rejam',
      emoji: '📋',
      table: {
        head: ['Bo‘lim', 'Namuna (plastik idish)'],
        rows: [
          ['Maqsad', 'Plastik idishlardan gul tuvaklari yasash'],
          ['Qanday amalga oshiraman?', 'Maktabda idish yig‘ish aksiyasi'],
          ['Xarajatlar', 'bo‘yoq, qaychi, tuproq, urug‘'],
          ['Zarur resurslar', 'yig‘ilgan idishlar, 5 nafar ko‘ngilli'],
          ['Ish jarayoni', 'yig‘ish → yuvish → kesish → bo‘yash → ekish'],
          ['Foyda', 'tuvaklar sotuvi, toza hovli'],
        ],
      },
    },
    {
      title: 'Loyiha ishi',
      emoji: '🚀',
      mission: { t: 'Biznes g‘oyalar tanlovi', d: 'Guruhlar chiqindining bir turini (qog‘oz, shisha, plastik, metall, biologik, maishiy texnika) tanlab, jadval asosida biznes reja tuzadi va 2 daqiqada taqdim etadi. Sinf eng foydali g‘oyani tanlaydi.', sec: 600 },
    },
    {
      title: 'Ko‘p nuqta — eslaymiz',
      emoji: '⋯',
      rule: 'Ko‘p nuqta gap tugallanmay qolganda, cheksiz his-hayajonda, matndan qism tushirib qoldirilganda va dialogda gap javobsiz qolganda qo‘yiladi.',
      sents: {
        items: [
          { s: 'Qog‘ozdan karton, paket, MDF{...|sanash davom etadi}' },
          { s: 'Chiqindini ajratsak, tabiat ham, hamyon ham{...|fikr tugallanmagan}' },
          { s: '{...|qism tushirilgan}Biznes rejangizni quyidagi ko‘rinishda ifodalang.' },
        ],
      },
    },
    {
      title: 'Munosabat bildiramiz',
      emoji: '🗣️',
      reveal: [
        { q: 'Sinfdosh loyihasiga munosabatni qanday boshlash mumkin?', a: '«Menga ... g‘oyasi yoqdi, chunki...», «Fikrimcha, ... qismini kuchaytirish kerak...»' },
        { q: 'Mavzu bo‘yicha qaysi atamalarni lug‘atga yozasiz?', a: 'resikling, granula, geotekstil, sarmoya, mikrokredit, biznes reja, konteyner.' },
      ],
    },
  ],

  /* ───────────── 25-dars. Mustahkamlash ───────────── */
  'ot6-25': [
    {
      title: 'Ko‘chadagi chiqindi',
      emoji: '🚯',
      reveal: [
        { q: 'Ko‘chada qaysi holat sizni ranjitadi?', a: 'Masalan: chiqindini ariqqa tashlash, oynadan paket otish, konteyner yonida axlat qoldirish.' },
        { q: 'Duch kelgan joyga chiqindi tashlaydigan odamni qanday atash mumkin?', a: 'Beparvo, madaniyatsiz, tabiatga befarq kishi.' },
      ],
    },
    {
      title: 'Tabiat va tadbirkorlik haqidagi maqollar',
      emoji: '📜',
      table: {
        head: ['Maqol', 'Mazmuni'],
        rows: [
          ['Birni kessang, o‘nni ek.', 'Tabiatdan olganingdan ko‘proq qaytar.'],
          ['Rejasiz ish – qolipsiz g‘isht.', 'Har ishni rejalab boshlash kerak.'],
          ['Daraxt bargi bilan ko‘rkam, odam – mehnati bilan.', 'Inson qadri — mehnatida.'],
          ['Suv keltirgan bir, ko‘za sindirgan bir.', 'Mehnat qilgan bilan buzgan teng emas.'],
        ],
      },
    },
    {
      title: 'Greta Tunberg nutqidan',
      emoji: '🌱',
      text: 'Shved ekofaoli Greta Tunberg kichik sinfda okeandagi plastik uyumlari va qutb ayiqlari haqida film ko‘rgani, sinfdoshlari keyin buni tez unutgani, o‘zi esa bu lavhani xayolidan chiqara olmagani haqida gapiradi (darslik, 48-bet, bayon).',
      quote: { text: 'Men esa unday qila olmayman.', by: 'Greta Tunberg' },
    },
    {
      title: 'Nutq ustida savollar',
      emoji: '💬',
      reveal: [
        { q: 'Nutq nechanchi shaxs tilidan aytilgan?', a: 'Birinchi shaxs: «men», «bo‘lsam», «yig‘lagandim».' },
        { q: 'Matndagi ko‘p nuqtalarning vazifasi?', a: 'Boshidagi — oldingi qism tushirilgan; oxiridagi — fikr va his-tuyg‘u davom etayotgani.' },
        { q: '«yig‘lagandim», «qo‘yib bergan», «qila olmayman» fe’llarining zamoni?', a: 'yig‘lagandim, qo‘yib bergan — o‘tgan zamon; qila olmayman — hozirgi-kelasi zamon.' },
      ],
    },
    {
      title: 'Takrorlash: fe’l shakllari',
      emoji: '🔁',
      table: {
        head: ['Fe’l', 'Zamon', 'Shaxs-son'],
        rows: [
          ['yig‘ladik', 'o‘tgan', 'I shaxs, ko‘plik'],
          ['saralayapsan', 'hozirgi', 'II shaxs, birlik'],
          ['ekadilar', 'hozirgi-kelasi', 'III shaxs, ko‘plik'],
          ['yasamoqchiman', 'kelasi (maqsad)', 'I shaxs, birlik'],
        ],
      },
    },
    {
      title: 'Minbardan nutq',
      emoji: '🎤',
      mission: { t: '«Tabiatni asraylik!»', d: 'Har guruh 5–6 gaplik nutq tayyorlaydi: undalma bilan murojaat, muammo, raqam yoki misol, chaqiriq. Bir vakil minbardan o‘qiydi. Sinf eng ta’sirli nutqni tanlaydi.', sec: 480 },
    },
  ],

  /* ───────────── 26-dars. 2-BSB. Matn ustida ishlash ───────────── */
  'ot6-26': [
    {
      title: '2-BSB. Matn ustida ishlash',
      emoji: '📝',
      text: '«Shifoxona», «Global isish» va «Qayta ishlanadigan chiqindilar» bo‘limlari bo‘yicha summativ baholash. O‘quvchi matnni o‘qib, savol va topshiriqlarni yozma bajaradi.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '40', l: 'daqiqa' },
        { n: '6', l: 'topshiriq' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Matn va ballar taqsimoti darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Matn',
      emoji: '📄',
      doc: {
        title: 'Mahalladagi «yashil» hafta',
        text: 'O‘tgan bahorda mahallamizda «Yashil hafta» o‘tkazildi. Bolalar, ota-onalar va qo‘shnilar ko‘chaga chiqib, ariqlarni tozalashdi. Biz, maktab o‘quvchilari, eski qog‘oz va plastik idishlarni alohida-alohida yig‘dik. Bir haftada 300 kilogramm qog‘oz to‘plandi. Uni qayta ishlash korxonasiga topshirib, olingan pulga 40 tup ko‘chat sotib oldik. Hozir ular yam-yashil daraxtchalarga aylanmoqda. Mahalla raisi: «Bolalar, siz tabiatni asrashni hammamizga o‘rgatdingiz!» – dedi. Kelasi yil biz bu ishni yana davom ettiramiz...',
        from: '95 so‘z • o‘zimiz tuzgan matn',
      },
    },
    {
      title: 'Topshiriqlar',
      emoji: '🧩',
      table: {
        head: ['№', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Matnning asosiy fikrini bir gapda yozing.', '4'],
          ['2', 'Matnga boshqa sarlavha qo‘ying va sababini izohlang.', '3'],
          ['3', 'Undalmani toping, vergulning qo‘yilish sababini tushuntiring.', '4'],
          ['4', '«o‘tkazildi», «aylanmoqda», «davom ettiramiz» fe’llarining zamonini aniqlang.', '6'],
          ['5', 'Sifat darajasini bildiruvchi so‘zni toping, darajasini ayting.', '4'],
          ['6', 'Matn oxiridagi ko‘p nuqtaning vazifasini izohlang.', '4'],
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
          { bad: '1. Asosiy fikr', good: 'Chiqindini ajratib yig‘ish orqali tabiatga foyda keltirish mumkin; bolalar kattalarga ibrat bo‘ldi.' },
          { bad: '2. Sarlavha', good: 'Masalan: «Qog‘ozdan — ko‘chat», «Kichik qadam — katta foyda».' },
          { bad: '3. Undalma', good: '«Bolalar» — gap boshida, undan keyin vergul.' },
          { bad: '4. Zamon', good: 'o‘tkazildi — o‘tgan; aylanmoqda — hozirgi; davom ettiramiz — kelasi (I shaxs, ko‘plik).' },
          { bad: '5. Sifat darajasi', good: 'yam-yashil — orttirma daraja.' },
          { bad: '6. Ko‘p nuqta', good: 'Fikr tugallanmagan, ish davom etishiga ishora.' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Ball', 'Daraja'],
        rows: [
          ['22–25', 'a’lo'],
          ['17–21', 'yaxshi'],
          ['12–16', 'qoniqarli'],
          ['0–11', 'qayta ishlash kerak'],
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: 'Javoblar to‘liq gap bilan yozilsa, imlo va tinish belgilari to‘g‘ri bo‘lsa — ball to‘liq beriladi.' },
    },
  ],

  /* ───────────── 27-dars. Ko‘z nurini asraylik. To‘liqsiz fe’llar ───────────── */
  'ot6-27': [
    {
      title: 'Ko‘z nurini asraylik',
      emoji: '👁️',
      text: 'Ko‘zlarimiz bilan ham gapiramiz: hayratlanamiz, quvonamiz, xafa bo‘lamiz. «Ko‘zimning nuri» iborasi esa eng aziz insonga — farzand, nevaraga aytiladi.',
      mission: { t: 'Ko‘z bilan ayt!', d: 'Bir o‘quvchi faqat ko‘z va qosh harakati bilan holatni ko‘rsatadi: hayrat, quvonch, g‘azab, xijolat, shubha. Sinf topadi.', sec: 150 },
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Ko‘z salomatligi • matn qismlarini farqlash • kichik sarlavhalar • iboralar • ko‘rsatish olmoshlari • fe’l zamon va shaxs-soni • kesim.' },
    },
    {
      title: '«Ko‘zlarimiz – eng aziz do‘stlarimiz»',
      emoji: '🔬',
      cards: [
        { e: '⚫', t: 'Qorachiq', d: 'Ko‘zning o‘rtasidagi qora doiracha. Undan yorug‘lik o‘tadi va narsaning kichik tasviri paydo bo‘ladi.' },
        { e: '〰️', t: 'Qosh', d: 'Peshonadan oqqan terni to‘sadi.' },
        { e: '👁️‍🗨️', t: 'Kiprik', d: 'Shamoldagi changni tutib qoladi.' },
        { e: '😌', t: 'Qovoq', d: 'Ko‘zga tushgan changni suyuqlik bilan o‘rab, ochilib-yopilib chiqarib tashlaydi.' },
      ],
    },
    {
      title: 'Qiziq ma’lumotlar',
      emoji: '🤓',
      facts: [
        { n: '2,5 cm', l: 'ko‘z diametri' },
        { n: '8 g', l: 'ko‘z og‘irligi' },
        { n: '1/6', l: 'ko‘z soqqasining ko‘rinib turadigan qismi' },
        { n: '50', l: 'tagacha narsaga soniyasiga diqqat jamlay oladi' },
      ],
      memo: { e: 'ℹ️', t: 'Diqqat', d: '«Jajji akademik» jurnalidagi ayrim ma’lumotlar soddalashtirilgan. Masalan, ko‘z tug‘ilgandan keyin ham bir oz o‘sadi — u «bir umr o‘zgarmaydi» degani aniq emas.' },
    },
    {
      title: 'To‘liqsiz fe’llar',
      emoji: '📌',
      rule: 'Gap kesimi tarkibida edi, emish, ekan kabi to‘liqsiz fe’llar ishlatiladi. Ular -di, -mish, -kan shaklida qo‘shilib ham keladi: ko‘rardi, ko‘rarmish, ko‘rarkan.',
      ruleLabel: 'Qoida (darslik, 51-bet)',
      tree: {
        root: 'To‘liqsiz fe’llar',
        branches: [
          { e: '⏪', t: 'edi', d: 'o‘tgan zamon ma’nosi', ex: ['Salima o‘shanda biroz xafa edi.'] },
          { e: '💡', t: 'ekan', d: 'keyinroq xabardor bo‘lish yoki eshitganlik', ex: ['Bizga yolg‘on gapirishgan ekan.', 'Natijalar ertaga e’lon qilinar ekan.'] },
          { e: '👂', t: 'emish', d: 'birovdan eshitganlik', ex: ['Benzin narxi oshar emish.'] },
        ],
      },
    },
    {
      title: 'Qaysi ma’no?',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Kecha havo juda sovuq {edi|o‘tgan zamon}.' },
          { s: 'Ko‘zimizning diametri 2,5 cm {ekan|keyin bilish}.' },
          { s: 'Qo‘shni sinfga yangi o‘qituvchi kelar{mish|eshitganlik}.' },
          { s: 'Bolaligimda ko‘p kitob o‘qir{dim|o‘tgan zamon (-di)}.' },
        ],
      },
    },
    {
      title: '«Ko‘z» bilan iboralar',
      emoji: '👀',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['ko‘zi to‘rt bo‘lmoq', 'intizor bo‘lib kutmoq'],
          ['ko‘ziga issiq ko‘rinmoq', 'yoqimli, tanish tuyulmoq'],
          ['ko‘z tashlamoq', 'qisqa qarab qo‘ymoq'],
          ['ko‘ziga cho‘p solmoq', 'yashirmay, ochiq aldamoq'],
          ['ko‘zi pishmoq', 'ko‘p ko‘rib, o‘rganib qolmoq'],
          ['ko‘z yummoq', 'vafot etmoq (hurmat bilan)'],
        ],
      },
      examples: ['ko‘zdek ko‘l', 'ko‘zyoshdek tiniq', 'ko‘z qorachig‘idek asramoq', 'ko‘zi ilinmoq', 'ko‘zi ochilmoq'],
    },
  ],

  /* ───────────── 28-dars. «Optikaning otasi». Matn tinglash ───────────── */
  'ot6-28': [
    {
      title: '«Optikaning otasi»',
      emoji: '🔭',
      text: 'Audiomatn (darslik, 52–53-betlar) asosida. Qadimda olimlar ko‘zdan nur chiqib, narsalarga tegib qaytadi deb o‘ylashgan. Basralik olim Hasan ibn al-Haysam birinchi bo‘lib buning xato ekanini aytadi: nur quyoshdan taralib, jismlarga uriladi va ko‘zimizga keladi.',
      facts: [
        { n: '965', l: 'yil — Iroqning Basra shahrida tug‘ilgan' },
        { n: '«Optika»', l: 'kitobi — ko‘zning ichki tuzilishi chizilgan ilk suratlar' },
        { n: 'Alhazen', l: 'G‘arbda shu nom bilan ataladi' },
      ],
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz o‘qib beradi yoki darslikdagi QR orqali eshittiradi.' },
    },
    {
      title: 'Qorong‘i kamera tajribasi',
      emoji: '📷',
      steps: [
        { e: '⛺', t: 'Qorong‘i chodir', d: 'Olim qorong‘i chodir ichiga kiradi.' },
        { e: '🕳️', t: 'Kichik teshik', d: 'Chodir devoridan kichik teshik ochadi.' },
        { e: '🔦', t: 'Nur', d: 'Teshikdan kirgan nurni o‘rganadi.' },
        { e: '🙃', t: 'Teskari tasvir', d: 'Nur tashqaridagi tasvirni ichkariga — teskari holda olib kiradi.' },
        { e: '📸', t: 'Natija', d: 'Bu kashfiyot asosida taxminan 8 asrdan keyin fotokamera ixtiro qilinadi.' },
      ],
    },
    {
      title: 'Reja tuzamiz',
      emoji: '🗂️',
      text: 'Audiomatn rejasini to‘g‘ri tartibda joylashtiring:',
      reveal: [
        { q: '1-band', a: 'Qadimgi odamlarning ko‘rish va yorug‘lik haqidagi tasavvurlari' },
        { q: '2-band', a: 'Hasan ibn al-Haysam – optikaning otasi' },
        { q: '3-band', a: 'Hasan ibn al-Haysamning tajribasi' },
        { q: '4-band', a: 'Olimning ko‘z va uning tuzilishi bilan bog‘liq qarashlari' },
      ],
    },
    {
      title: 'Takrorni olmosh bilan almashtiramiz',
      emoji: '👉',
      compare: {
        plain: true,
        labels: ['Takror bilan', 'Olmosh bilan'],
        rows: [
          { bad: 'Hasan ibn al-Haysam 965-yilda tug‘iladi. Hasan ibn al-Haysam optikaning otasi hisoblanadi.', good: '... U optikaning otasi hisoblanadi.' },
          { bad: 'Olim chodir devoridan ochilgan teshikdan kirgan nurni o‘rganadi.', good: 'Olim shu teshikdan kirgan nurni o‘rganadi.' },
          { bad: 'Ko‘zdagi nerv tolalarining suratlari ilk suratlar edi.', good: 'Bu suratlar ko‘zning ichki tuzilishi chizilgan ilk suratlar edi.' },
        ],
      },
    },
    {
      title: 'Kesimni tahlil qilamiz',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Qadimgi olimlar noto‘g‘ri tasavvurda {bo‘lishgan|III shaxs, ko‘plik}.' },
          { s: 'Emishki, odamning ko‘zi atrofga yorug‘lik {tarqatadi|III shaxs, birlik}.' },
          { s: 'Biz narsalarni ko‘ra {boshlaymiz|I shaxs, ko‘plik}.' },
          { s: 'Ibn al-Haysam bunday qarashning xato ekanini {aytadi|III shaxs, birlik}.' },
        ],
      },
    },
    {
      title: 'Ko‘z nurini asrash rejasi',
      emoji: '📝',
      text: 'Bandlarni mantiqiy tartibda joylashtiring:',
      steps: [
        { e: '1', t: 'Ko‘z – bebaho ne’mat', d: 'kirish' },
        { e: '2', t: 'Ko‘z nurining pasayishiga sabab bo‘luvchi odatlar', d: 'muammo' },
        { e: '3', t: 'Ko‘z uchun foydali mahsulotlar', d: 'yechim' },
        { e: '4', t: 'Ko‘z nurini asrashga oid tavsiyalar', d: 'xulosa' },
      ],
    },
  ],

  /* ───────────── 29-dars. Tasviriy matn. Til birliklari (iboralar) ───────────── */
  'ot6-29': [
    {
      title: 'Rassomning ko‘z yoshlari',
      emoji: '🎨',
      text: 'Darslikdagi masal (54-bet, bayon). Mashhur rassom oxirgi chizgan rasmi oldida yig‘lab turadi. Shogirdlari sababini so‘raganda, u rasmdan hech qanday nuqson topa olmayotganini aytadi. «Bu yaxshi emasmi?» degan savolga rassom: «Yo‘q, bu iste’dodim so‘nayotganidan darak», – deb javob beradi.',
      reveal: [
        { q: '«Ko‘zga ko‘ringan» iborasi nimani bildiradi?', a: 'Mashhur, taniqli.' },
        { q: 'Rassom nega shunday xulosaga keldi?', a: 'Kamchilikni ko‘rmaslik — o‘sishning to‘xtagani; haqiqiy usta doim o‘z ishini yaxshilash yo‘lini izlaydi.' },
        { q: 'Matnga qanday sarlavha mos?', a: 'Masalan: «Nuqsonsiz rasm», «Ustoz saboqi» kabi.' },
      ],
    },
    {
      title: 'Ibora — nutq bezagi',
      emoji: '✨',
      rule: 'Iboralar, tasviriy ifodalar, maqollar nutqni jozibador va ta’sirchan qiladi. Iboralarga ko‘chim va bo‘rttirish xos. Iboralar odatda belgini, holatni yoki harakat-holatni ifodalaydi.',
      ruleLabel: 'Qoida (darslik, 55-bet)',
      tree: {
        root: 'Ibora nimani ifodalaydi?',
        branches: [
          { e: '🏷️', t: 'Belgi', d: '«qulog‘idan kun ko‘rinadi» — juda ozg‘in' },
          { e: '⏳', t: 'Holat', d: '«ko‘zi to‘rt bo‘lmoq» — intizor bo‘lmoq' },
          { e: '🏃', t: 'Harakat', d: '«quloqqa lag‘mon ilmoq» — aldamoq' },
        ],
      },
    },
    {
      title: 'So‘z yoki ibora?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Oddiy so‘z', 'Ibora (ta’sirchanroq)'],
        rows: [
          { bad: 'qo‘rqib ketdi', good: 'yuragi yorildi' },
          { bad: 'intizor kutdi', good: 'ko‘zi to‘rt bo‘ldi' },
          { bad: 'aldama', good: 'quloqqa lag‘mon ilma' },
          { bad: 'o‘ldi', good: 'ko‘z yumdi, dunyodan o‘tdi (hurmat bilan)' },
        ],
      },
      memo: { e: '💡', t: 'Madaniy nutq', d: 'Iboralar qo‘pol so‘zlardan qochishga yordam beradi: «o‘ldi» o‘rniga «ko‘z yumdi».' },
    },
    {
      title: 'Ko‘zga oid iboralar',
      emoji: '👁️',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['ko‘z qorachig‘idek asramoq', 'juda ehtiyot qilmoq'],
          ['ko‘zdan nari bo‘lmoq', 'ketmoq, ko‘rinmay qolmoq'],
          ['ko‘z ochib yumguncha', 'juda tez'],
          ['ko‘z ko‘rib, quloq eshitmagan', 'misli ko‘rilmagan, g‘aroyib'],
          ['ko‘zi tushib qolmoq', 'kutilmaganda ko‘rmoq'],
        ],
      },
      quote: { text: '...qorovullarning boshlig‘i Rahmatullo sarkorga ko‘zim tushib qoldi.', by: 'G‘afur G‘ulom, «Shum bola»' },
    },
    {
      title: 'O‘z va ko‘chma ma’no',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['O‘z ma’nosi', 'Ko‘chma ma’nosi'],
        rows: [
          { bad: 'Shifokor ko‘zimga qaradi.', good: 'Onamning ko‘ziga qarab ish qilaman (ko‘nglini topaman).' },
          { bad: 'Mushukcha ko‘z ochdi.', good: 'Kitob o‘qib, dunyoga ko‘zim ochildi.' },
          { bad: 'Uzoqdan tog‘ ko‘rinmoqda.', good: 'U yangi ishida ko‘zga ko‘rina boshladi.' },
        ],
      },
    },
    {
      title: 'Ibora bellashuvi',
      emoji: '🏆',
      mission: { t: 'Tana a’zolari iboralari', d: 'Jamoalar «ko‘z», «quloq», «qo‘l», «yurak», «bosh» so‘zlari bilan iboralar topib, ma’nosini aytadi va gap tuzadi. Eng ko‘p to‘g‘ri ibora topgan jamoa g‘olib.', sec: 300 },
    },
  ],

  /* ───────────── 30-dars. Televizor matni. Otlarning lug‘aviy shakllari ───────────── */
  'ot6-30': [
    {
      title: 'Bolalar televizorni qancha ko‘rishi mumkin?',
      emoji: '📺',
      text: '«Bola odobi bilan aziz» kitobidan olingan matn (56–57-betlar) asosida:',
      table: {
        head: ['Yosh', 'Tavsiya etilgan vaqt (matn bo‘yicha)'],
        rows: [
          ['4 yosh', '15 daqiqa'],
          ['maktabgacha yosh', 'kuniga yarim soat'],
          ['14 yoshgacha o‘quvchi', 'ko‘pi bilan 1 soat'],
          ['yuqori sinf o‘quvchisi', '2 soat'],
        ],
      },
      memo: { e: '📏', t: 'Masofa', d: 'Ko‘z tez toliqmasligi uchun ekrandan kamida 3 metr uzoqda o‘tirish kerak.' },
    },
    {
      title: 'Akkomodatsiya',
      emoji: '🔎',
      rule: 'Akkomodatsiya — ko‘zning turli masofadagi narsalarni aniq ko‘rishga moslashuvi. Akkomodatsion apparat tasvirning aniqligini ta’minlaydi; televizor ko‘rilganda birinchi navbatda shu qism charchaydi.',
      reveal: [
        { q: 'Televizor zararli ekani qanday aniqlangan?', a: 'Ko‘rsatuvdan oldin va keyin ko‘rish a’zolari tekshirilib, ko‘z tez toliqqani aniqlangan.' },
        { q: '«Stimullaydi» so‘zi matnda qaysi ma’noda?', a: 'Rag‘batlantiradi, faollashtiradi (rangli idrok etish apparatini).' },
        { q: 'Televizor o‘rniga qanday mashg‘ulot foydali?', a: 'Kitob o‘qish, ota-onaga ko‘maklashish, tengqurlar bilan ochiq havoda o‘ynash.' },
      ],
    },
    {
      title: 'Xatboshi va kichik mavzular',
      emoji: '🧩',
      table: {
        head: ['Xatboshi', 'Kichik mavzu', 'Matn qismi'],
        rows: [
          ['A', 'Tasvir aniqligini ta’minlovchi qism', 'kirish'],
          ['B', 'Televizor ko‘rish me’yori', 'asosiy qism'],
          ['D', 'Rangli televizorning afzalliklari', 'asosiy qism'],
          ['E', 'Foydali mashg‘ulotlar', 'xulosa'],
        ],
      },
    },
    {
      title: 'Otlarning lug‘aviy shakllari',
      emoji: '📌',
      rule: 'Otlarga qo‘shilib, so‘zning ma’nosiga kichraytirish, erkalash yoki hurmat ottenkasini qo‘shadigan qo‘shimchalar lug‘aviy shakl yasaydi: -cha, -choq, -jon, -xon, -oy, -gina kabi. Ular so‘zni boshqa turkumga o‘tkazmaydi.',
      morph: {
        items: [
          { parts: [{ t: 'doira', l: 'ot', c: 'blue' }, { t: 'cha', l: 'kichraytirish', c: 'amber' }] },
          { parts: [{ t: 'qo‘zi', l: 'ot', c: 'blue' }, { t: 'choq', l: 'erkalash', c: 'amber' }] },
          { parts: [{ t: 'buvi', l: 'ot', c: 'blue' }, { t: 'jon', l: 'erkalash, hurmat', c: 'amber' }] },
          { parts: [{ t: 'qiz', l: 'ot', c: 'blue' }, { t: 'aloq', l: 'kichraytirish', c: 'amber' }] },
          { parts: [{ t: 'kitob', l: 'ot', c: 'blue' }, { t: 'cha', l: 'kichraytirish', c: 'amber' }] },
        ],
      },
      memo: { e: '💡', t: 'Matndan misol', d: '«kichkina qora doiracha», «jajji yordamchilarimiz» — kichiklik ma’nosi.' },
    },
    {
      title: 'Lug‘aviy shaklni toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Ko‘zning o‘rtasida kichkina qora {doiracha|-cha kichraytirish} bor.' },
          { s: '{Buvijon|-jon erkalash}, ko‘zoynagingizni topib berdim.' },
          { s: 'Ukam {qo‘zichoq|-choq erkalash} bilan o‘ynayapti.' },
          { s: 'Stol ustida bir {daftarcha|-cha kichraytirish} turibdi.' },
        ],
      },
    },
    {
      title: 'Oilaviy jadval',
      emoji: '👨‍👩‍👧',
      mission: { t: 'Ekran vaqti', d: 'Juftlikda jadval chizing: oila a’zosi, yoshi, hozir televizor/telefon ko‘rish vaqti, matndagi me’yor. Keyin ko‘zni asrash uchun 3 ta tavsiya yozing (masalan, har 20 daqiqada uzoqqa qarab dam berish).', sec: 360 },
    },
  ],
};
