/* 6-sinf Ona tili — 61–70-darslar (darslik: «Ona tili 6», RTM, 2022, 113–128-betlar; 63–64 — 2-CHSB va tahlili, darslikda yo‘q).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D7 = {
  /* ───────────── 61-dars. Tasviriy matn. Sintaktik vazifa. Matn tuzish ───────────── */
  'ot6-61': [
    {
      title: 'Rasm asosida matn',
      emoji: '🖼️',
      text: 'Darslikdagi rasmga qarang (114-bet): soliq to‘lovchilar → soliqlar → davlat g‘aznasi. Rasmda nima tasvirlangan? Uni so‘z bilan chizib bering.',
      memo: { e: '💡', t: 'Tasviriy matn', d: 'Narsa, joy yoki holatning belgilarini «qanday?» so‘rog‘iga javob beruvchi so‘zlar — sifatlar, o‘xshatishlar bilan ko‘rsatadi.' },
    },
    {
      title: 'Eslatma matni rejasi',
      emoji: '🗂️',
      steps: [
        { e: '1', t: 'Soliq bu —', d: 'davlat byudjetiga to‘lanadigan majburiy pul.' },
        { e: '2', t: 'Nima uchun to‘lanadi?', d: 'mol-mulk, daromad, yer uchun.' },
        { e: '3', t: 'Qayerga sarflanadi?', d: 'maktab, shifoxona, yo‘l, armiya, tabiat.' },
        { e: '4', t: 'Vaqtida to‘lanmasa...', d: 'davlat g‘aznasi kamayadi, javobgarlik bor.' },
      ],
    },
    {
      title: 'So‘roq va sintaktik vazifa',
      emoji: '🧩',
      rule: 'So‘zning gapdagi sintaktik vazifasi — uning qaysi gap bo‘lagi ekanligi: ega, kesim yoki ikkinchi darajali bo‘lak (aniqlovchi, to‘ldiruvchi, hol). Vazifani topish uchun so‘zga gapdagi boshqa so‘zdan so‘roq beriladi.',
      sents: {
        items: [
          { s: 'Bojlarni undirib oladigan {idorani|nimani? — to‘ldiruvchi} «bojxona» deyishadi.' },
          { s: '{Bojxonada|qayerda? — hol} har bir molning {hisobi|nima? — ega} yuritiladi.' },
          { s: 'Bojdan tushadigan {daromadlar|nimalar? — ega} mamlakatning o‘zida {qoldiriladi|nima qilinadi? — kesim}.' },
          { s: '{Davlatlar|kimlar? — ega} {o‘zaro|qanday? — hol} kelishgan holda bojni bekor qilishi mumkin.' },
        ],
      },
    },
    {
      title: 'Namuna bo‘yicha tahlil',
      emoji: '📋',
      table: {
        head: ['So‘z', 'So‘roq', 'Vazifasi'],
        rows: [
          ['pul', 'nima?', 'ega'],
          ['puxtaning', 'kimning?', 'ikkinchi darajali bo‘lak (aniqlovchi)'],
          ['maktabda', 'qayerda?', 'ikkinchi darajali bo‘lak (hol)'],
          ['soliqlarni', 'nimalarni?', 'ikkinchi darajali bo‘lak (to‘ldiruvchi)'],
          ['sarflanadi', 'nima qilinadi?', 'kesim'],
        ],
      },
    },
    {
      title: 'Tasviriy gaplar',
      emoji: '🎨',
      compare: {
        plain: true,
        labels: ['Quruq gap', 'Tasviriy gap'],
        rows: [
          { bad: 'Yangi maktab qurildi.', good: 'Soliqlar hisobiga oppoq, keng derazali, yorug‘ maktab qad rostladi.' },
          { bad: 'Yo‘l ta’mirlandi.', good: 'Chuqurlari ko‘p eski yo‘l endi silliq, qop-qora asfaltga burkandi.' },
          { bad: 'Bog‘ ochildi.', good: 'Tuman markazida yam-yashil, salqin bog‘ bunyod etildi.' },
        ],
      },
    },
    {
      title: 'Matn tuzamiz',
      emoji: '✍️',
      mission: { t: '«Soliqlarim — yurtim chiroyi»', d: 'Reja asosida 6–7 gaplik eslatma matni yozing. Kamida 3 ta tasviriy sifat ishlating. Bitta gapni tahlil qilib, har bir so‘zning so‘rog‘i va vazifasini yozing.', sec: 600 },
    },
  ],

  /* ───────────── 62-dars. Mustahkamlash ───────────── */
  'ot6-62': [
    {
      title: 'Mustahkamlash',
      emoji: '🔁',
      text: '«Import yoki eksport?» va «Soliqlarni to‘lab borasizmi?» mavzularida o‘rganganlarimizni takrorlaymiz (115-bet).',
      cards: [
        { e: '🚢', t: 'Eksport va import', d: 'sotish va sotib olish' },
        { e: '🔗', t: 'Kelishiklar', d: '6 ta, -ga/-ka/-qa imlosi' },
        { e: '📶', t: 'Sifat darajalari', d: 'oddiy, qiyosiy, orttirma, ozaytirma' },
        { e: '❓', t: 'Ritorik so‘roq', d: 'javob kutilmaydigan so‘roq' },
      ],
    },
    {
      title: 'Tadbirkorlik yoki tejamkorlik?',
      emoji: '📜',
      compare: {
        plain: true,
        labels: ['Tadbirkorlikka oid', 'Tejamkorlikka oid'],
        rows: [
          { bad: 'Puxtaning ishi besh, shoshmaning ishi bo‘sh.', good: 'To‘qlikda ochlikni o‘yla, boyiganda muhtojlikni.' },
          { bad: 'Daryoga ot solmasdan oldin kechuvini top.', good: 'Hisobini bilgan bir yil yetim, hisobini bilmagan o‘lguncha yetim.' },
          { bad: 'Foydadan foyda chiqmasa, qora sigir qayda?', good: '' },
        ],
      },
      memo: { e: '💬', t: 'Muhokama', d: '«Nimani o‘qiding?» deb so‘rama, «Nimani bilding?» deb so‘ra» maqoli qaysi guruhga ko‘proq mos? Fikringizni asoslang.' },
    },
    {
      title: 'Maqollardan kelishiklar',
      emoji: '🔗',
      table: {
        head: ['Kelishik', 'Misol (maqollardan)'],
        rows: [
          ['Bosh', 'ishi, foyda'],
          ['Tushum', 'kechuvini, ochlikni, hisobini'],
          ['Qaratqich', 'puxtaning, shoshmaning'],
          ['Jo‘nalish', 'daryoga'],
          ['O‘rin-payt', 'to‘qlikda, boyiganda'],
          ['Chiqish', 'foydadan'],
        ],
      },
    },
    {
      title: 'Tadbirkor sifatlari',
      emoji: '💼',
      compare: {
        plain: true,
        labels: ['Sodda sifat', 'Qo‘shma sifat'],
        rows: [
          { bad: 'tashkilotchi (tashkilot + -chi)', good: 'xushmuomala (xush + muomala)' },
          { bad: 'tejamkor (teja + -m + -kor)', good: 'shirinso‘z (shirin + so‘z)' },
          { bad: 'harakatchan (harakat + -chan)', good: 'mehnatsevar (mehnat + sevar)' },
          { bad: 'zamonaviy (zamon + -aviy)', good: 'hozirjavob (hozir + javob)' },
          { bad: 'halol, qat’iy, kreativ', good: '' },
        ],
      },
    },
    {
      title: 'Oilaviy byudjet',
      emoji: '🏠',
      table: {
        head: ['Daromad', 'Xarajat', 'Jamg‘arma'],
        rows: [
          ['maosh', 'oziq-ovqat', 'kitob, kurs'],
          ['boshqa daromad', 'kommunal to‘lovlar', 'sayohat'],
          ['', 'kiyim, yo‘l haqi', 'favqulodda holat uchun'],
        ],
      },
      memo: { e: '🔒', t: 'Odob', d: 'Jadvalni namuna sifatida, raqamsiz to‘ldirish mumkin. Oilangizning aniq daromadini sinfda aytish shart emas.' },
    },
    {
      title: 'Jamoaviy viktorina',
      emoji: '🎮',
      mission: { t: '«Bilimlar bozori»', d: 'Har jamoa o‘zi 5 ta savol tuzadi (eksport-import, kelishik, sifat darajasi, ko‘plik ma’noli so‘z, ritorik so‘roq) va boshqa jamoaga beradi. To‘g‘ri javob — 1 ball, savolni to‘g‘ri tuzgan jamoa — +1 ball.', sec: 600 },
    },
  ],

  /* ───────────── 63-dars. 2-CHSB ───────────── */
  'ot6-63': [
    {
      title: '2-CHSB. II chorak bo‘yicha summativ baholash',
      emoji: '🏁',
      text: 'II chorakda o‘rganilgan mavzular bo‘yicha yakuniy nazorat: dehqonchilik, nutq uslublari, kompyuter grafikasi, teleboshlovchi, import va eksport, soliqlar; kelishiklar, sifat yasash va darajalari, ko‘plik ma’noli so‘zlar, erkalash qo‘shimchalari, ritorik so‘roq gap.',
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
          ['1', 'Eksport nima?', 'mahsulotni chet davlatga sotish'],
          ['2', '«Qishloq + ga» qanday yoziladi?', 'qishloqqa'],
          ['3', 'Qaratqich kelishigi qo‘shimchasi?', '-ning'],
          ['4', '«Xushmuomala» qanday yoziladi?', 'qo‘shib'],
          ['5', '«Serdaromad» qanday yasalgan?', 'ser- + daromad'],
          ['6', '«Eng arzon» qaysi daraja?', 'orttirma'],
          ['7', 'Qaysi so‘zda ko‘plik ma’nosi bor: xalq yoki kitob?', 'xalq'],
          ['8', '«Bobojon» so‘zidagi -jon ma’nosi?', 'erkalash'],
          ['9', 'Ritorik so‘roq gap nima uchun ishlatiladi?', 'fikrni ta’kidlash uchun'],
          ['10', 'Soliq qanday to‘lov?', 'majburiy'],
        ],
      },
    },
    {
      title: '2-qism. Matn bilan ishlash',
      emoji: '📄',
      doc: {
        title: 'Mahallamizning yangi bog‘i',
        text: 'O‘tgan yili mahallamizdagi bo‘sh maydonda yangi bog‘ barpo etildi. Uni qurish uchun yig‘ilgan soliqlardan mablag‘ ajratildi. Endi bog‘da yam-yashil daraxtlar, rang-barang gullar va bolalar maydonchasi bor. Kechqurunlari keksalar o‘rindiqlarda suhbat qurishadi, bolajonlar esa quvnoq o‘ynashadi. Axir, soliqlarimiz o‘zimiz uchun xizmat qilayotganini ko‘rish qanday yoqimli emasmi?',
        from: '55 so‘z • o‘zimiz tuzgan matn',
      },
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['Kelishik qo‘shimchali 4 ta so‘zni topib, kelishigini ayting.', '4'],
          ['Ko‘plik ma’noli so‘z va erkalash qo‘shimchali so‘zni toping.', '2'],
          ['Ritorik so‘roq gapni topib, vazifasini izohlang.', '2'],
          ['Matnning turi va asosiy fikri.', '2'],
        ],
      },
    },
    {
      title: '3-qism. Ijodiy ish',
      emoji: '✍️',
      text: 'Bitta mavzuni tanlab, 8–10 gaplik matn yozing (10 ball):',
      list: ['«Mahalliy mahsulot — mening tanlovim» (maqola: kirish, muammo, xulosa)', '«Soliqlar nimaga kerak?» (ritorik so‘roq gap bilan boshlang)', '«Kelajakdagi kasbim» (sifat darajalari bilan)'],
    },
    {
      title: 'Kalit va mezon (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Qism', 'Javob / mezon'],
        rows: [
          { bad: 'Kelishiklar', good: 'mahallamizdagi, maydonda, bog‘da — o‘rin-payt; soliqlardan — chiqish; uni — tushum; o‘zimiz uchun — ko‘makchi bilan.' },
          { bad: 'Ko‘plik / erkalash', good: 'keksalar, bolalar — -lar bilan; ko‘plik ma’noli so‘z yo‘q bo‘lsa — mahalla; bolajonlar — -jon (erkalash).' },
          { bad: 'Ritorik so‘roq', good: 'Oxirgi gap — javob kutilmaydi, fikrni ta’kidlaydi.' },
          { bad: 'Matn turi', good: 'Tasviriy-hikoya matni; asosiy fikr — soliqlar xalq farovonligiga xizmat qiladi.' },
          { bad: 'Ijodiy ish (10)', good: 'mavzuga moslik — 3, talab bajarilgani — 3, savodxonlik — 4.' },
        ],
      },
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '36–40 — a’lo; 28–35 — yaxshi; 20–27 — qoniqarli; 0–19 — qayta ishlash kerak.' },
    },
  ],

  /* ───────────── 64-dars. CHSB tahlili ───────────── */
  'ot6-64': [
    {
      title: 'CHSB tahlili',
      emoji: '📊',
      text: 'Nazorat ishidagi xatolar ustida ishlaymiz. Maqsad — xatoning sababini tushunish.',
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
          { bad: 'qishloqga', good: 'qishloqqa', why: 'q dan keyin -qa.' },
          { bad: 'toqqa (tog‘ ma’nosida)', good: 'tog‘ga', why: 'g‘ saqlanadi, -ga qo‘shiladi.' },
          { bad: 'mehnat sevar', good: 'mehnatsevar', why: 'Qo‘shma sifat qo‘shib.' },
          { bad: 'majburiyroq', good: 'majburiy', why: 'Nisbiy sifat darajalanmaydi.' },
          { bad: 'Kitobni varag‘i', good: 'Kitobning varag‘i', why: 'Qaratqich -ning.' },
          { bad: 'xalqlar (bir xalq ma’nosida)', good: 'xalq', why: 'So‘zning o‘zida ko‘plik ma’nosi bor.' },
        ],
      },
    },
    {
      title: 'Qoidalar xaritasi',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Asosiy qoida'],
        rows: [
          ['Kelishik', '6 ta; so‘zni so‘zga bog‘laydi; yanglish qo‘llash — uslubiy xato'],
          ['Sifat yasash', '-li, -dor, -bop, -chan, -mand, -gi, ser-, ba-'],
          ['Sifat darajasi', 'qiyosiy -roq; orttirma eng, juda; ozaytirma sal, -ish, -mtir'],
          ['Ko‘plik', '-lar; xalq, poda, jamoa so‘zlarida ko‘plik ma’nosi bor'],
          ['Erkalash', '-cha, -choq, -jon, -xon, -gina, -aloq'],
        ],
      },
    },
    {
      title: 'Natijaga qarab tavsiya',
      emoji: '🧭',
      table: {
        head: ['Natija (taxminiy)', 'Tavsiya'],
        rows: [
          ['36–40', '«Raqamlashgan dunyo» mavzusiga oid qo‘shimcha maqola o‘qish'],
          ['28–35', 'xato qilingan qoidalarga 5 tadan misol tuzish'],
          ['20–27', 'kelishik va sifat darajalarini ustoz bilan takrorlash'],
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

  /* ───────────── 65-dars. Raqamli texnologiyalar. O‘z va o‘zlashma so‘zlar ───────────── */
  'ot6-65': [
    {
      title: 'Raqamlashgan dunyo',
      emoji: '💻',
      text: 'III chorakning birinchi mavzusi — raqamli texnologiyalar va internet.',
      cards: [
        { e: '🎓', t: 'Onlayn ta’lim', d: 'masofadan o‘qish' },
        { e: '🛒', t: 'Onlayn bozor', d: 'internet do‘kon' },
        { e: '💳', t: 'Onlayn to‘lov', d: 'telefon orqali to‘lash' },
        { e: '🪙', t: 'Elektron pullar', d: 'kriptovalyuta, bitkoin' },
        { e: '✒️', t: 'Elektron imzo', d: 'raqamli tasdiq' },
        { e: '🥽', t: 'Virtual sayohat', d: 'uydan turib sayohat' },
      ],
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Raqamli texnologiyalar • internetning jamiyatdagi o‘rni • sohaga oid atamalar • o‘z va o‘zlashma so‘zlar • hisbelgilar • chizma asosida matn yozish.' },
    },
    {
      title: 'Savollar',
      emoji: '💬',
      reveal: [
        { q: 'Onlayn ta’limning afzalligi?', a: 'Uydan o‘qish mumkin, vaqt tejaladi, darsni qayta ko‘rish mumkin.' },
        { q: 'Kamchiligi-chi?', a: 'Jonli muloqot kam, internet va qurilma kerak, ko‘z charchaydi.' },
        { q: 'Onlayn to‘lov nima uchun kerak?', a: 'Navbatsiz, tez to‘lash uchun: kommunal xizmat, xarid, soliq.' },
      ],
    },
    {
      title: 'O‘z va o‘zlashma qatlam',
      emoji: '📚',
      rule: 'Lug‘at ikki yo‘l bilan boyiydi: ichki imkoniyat (shevadan olish, yangi so‘z yasash) va tashqi imkoniyat (chet tillardan o‘zlashtirish). Shuning uchun so‘zlar ikki qatlamga bo‘linadi: o‘z qatlam (umumturkiy va o‘zbekcha so‘zlar) va o‘zlashma qatlam (arab, fors, Yevropa tillaridan).',
      ruleLabel: 'Qoida (darslik, 117-bet)',
      compare: {
        plain: true,
        labels: ['O‘z qatlam', 'O‘zlashma qatlam'],
        rows: [
          { bad: 'quvonch, oyoq', good: 'kitob, she’r (arabcha)' },
          { bad: 'ko‘klam, ikki', good: 'bahor, non, pul' },
          { bad: 'bugun, to‘ng‘ich', good: 'brifing, dizayn, planshet' },
        ],
      },
    },
    {
      title: 'Hisbelgi — yangi o‘zbekcha so‘z',
      emoji: '😊',
      text: 'Telegramdagi bir kanalda «smaylik» so‘ziga o‘zbekcha nom tanlash uchun so‘rovnoma o‘tkazilgan. «Kulgich», «kuldirgich», «kulinchoq» variantlari ichidan ko‘pchilik «hisbelgi»ni tanlagan — chunki u odamning his-tuyg‘usini ifodalaydi.',
      vs: {
        q: '«Smaylik» o‘rniga «hisbelgi» deyish kerakmi?',
        a: { t: 'Ha, hisbelgi', pts: ['Tilimiz boyiydi', 'Ma’nosi tushunarli'] },
        b: { t: 'Smaylik qolsin', pts: ['Hamma biladi', 'Xalqaro so‘z'] },
      },
    },
    {
      title: 'O‘zlashma so‘zlar imlosi',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'internit', good: 'internet', why: 'Asl shakli saqlanadi.' },
          { bad: 'elektiron', good: 'elektron', why: 'Ortiqcha unli qo‘shilmaydi.' },
          { bad: 'onlain', good: 'onlayn', why: 'y bilan yoziladi.' },
          { bad: 'virtuol', good: 'virtual', why: 'Imlo.' },
          { bad: 'kirptovalyuta', good: 'kriptovalyuta', why: 'Harflar tartibi.' },
          { bad: 'bitkayn', good: 'bitkoin', why: 'Lug‘atdagi shakl.' },
        ],
      },
      memo: { e: '🗣️', t: 'Talaffuz', d: 'O‘zlashma so‘zlarni lug‘atdagidek talaffuz qiling: «planshet» (plansheyt emas), «dizayn» (dizay emas).' },
    },
    {
      title: 'O‘zbekcha muqobil',
      emoji: '💡',
      mission: { t: 'Yangi so‘z ijodkori', d: 'Guruhlar «onlayn», «elektron», «internet», «virtual», «bitkoin», «kriptovalyuta» so‘zlaridan biriga o‘zbekcha muqobil topadi va nega shunday nom berganini asoslaydi. Sinf eng yaxshi muqobilga ovoz beradi.', sec: 480 },
    },
  ],

  /* ───────────── 66-dars. Raqamli dunyo. Ma’nodosh so‘zlar ───────────── */
  'ot6-66': [
    {
      title: '«Raqamli dunyo»',
      emoji: '🌐',
      text: 'Sa’dullo Quronov maqolasi (118–119-betlar, bayon). Raqamlashtirish — axborotni kompyuter tiliga o‘girish. Matn, rasm, video, tovush kompyuterda raqamlar (bit) ko‘rinishida saqlanadi. Raqamli texnologiya — raqamlashgan axborot bilan ishlay oladigan har qanday qurilma: kompyuter, smartfon, televizor.',
      quote: { text: 'Obrazli qilib aytganda, internet kaftimizga qo‘ndi.', by: 'Sa’dullo Quronov' },
    },
    {
      title: 'Dunyo qanday raqamlashdi?',
      emoji: '📱',
      steps: [
        { e: '1', t: '2007-yil', d: 'Birinchi «iPhone» smartfoni namoyish etildi.' },
        { e: '2', t: 'Internet qo‘lda', d: 'Pul, hujjat, xizmat, san’at asari, imzo raqamlashdi.' },
        { e: '3', t: 'Uydan turib', d: 'Chipta olish, ovqat buyurish, anjumanda qatnashish oson bo‘ldi.' },
        { e: '4', t: 'Davlat xizmatlari', d: 'Elektron ariza va elektron imzo, kommunal to‘lovlar onlayn.' },
      ],
    },
    {
      title: 'Ijobiy va salbiy tomonlar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ijobiy tomoni', 'Salbiy tomoni'],
        rows: [
          { bad: 'xizmatlar tez va qulay', good: 'odamlar telefondan bosh ko‘tarmaydi' },
          { bad: 'uyda ishlash, o‘qish kamxarj', good: 'o‘zaro oqibat so‘nadi' },
          { bad: 'butun dunyo yangiliklari qo‘l ostida', good: 'tabiatdan uzilib qolish' },
        ],
      },
      memo: { e: '❓', t: 'Muallif savoli', d: 'Muallif maqolani «insoniylikni yo‘qotib qo‘ymasmikanmiz?» degan savol bilan yakunlaydi. Siz qanday javob berasiz?' },
    },
    {
      title: 'Atamalar ta’rifi',
      emoji: '📖',
      reveal: [
        { q: 'Raqamlashtirish bu —', a: 'axborotlarni kompyuter tiliga o‘girish.' },
        { q: 'Axborot bu —', a: 'insonlar sezgi a’zolari orqali qabul qiladigan ma’lumotlar (matn, rasm, tovush...).' },
        { q: 'Raqamli texnologiya bu —', a: 'raqamlashgan axborot bilan ishlay oladigan qurilma.' },
        { q: 'Akkaunt —', a: 'sayt, tarmoq yoki ilovada foydalanuvchining shaxsiy hisobi.' },
        { q: 'Bloger —', a: 'internetda o‘z qarashlarini doimiy e’lon qilib boradigan shaxs.' },
      ],
    },
    {
      title: 'Ma’nodosh so‘zlar',
      emoji: '🔄',
      table: {
        head: ['So‘z', 'Ma’nodoshi'],
        rows: [
          ['sodda', 'oddiy'],
          ['axborot', 'ma’lumot, xabar'],
          ['odamlar', 'insonlar, kishilar'],
          ['kamxarj', 'tejamli, arzon'],
          ['tasvir', 'surat, rasm'],
          ['qurilma', 'moslama, jihoz'],
          ['xarid qilish', 'sotib olish'],
          ['ta’lim', 'o‘qitish, bilim berish'],
        ],
      },
    },
    {
      title: 'Ismga qo‘shimcha',
      emoji: '💌',
      text: 'Ijtimoiy tarmoqdagi do‘stingizga xat yozing. Ismga mos qo‘shimchani qo‘shing: Lolaxon, Azizjon, Go‘zaloy, Akbarxon, dugonaginam.',
      mission: { t: 'Do‘stimga xat', d: '5–6 gaplik xatda raqamli dunyoning bitta foydali va bitta xavfli tomoni haqida yozing. Kamida 2 ta ma’nodosh so‘z juftini ishlating.', sec: 420 },
    },
  ],

  /* ───────────── 67-dars. «Ya’ni». So‘zlarning tuzilishi ───────────── */
  'ot6-67': [
    {
      title: '«Ya’ni» bog‘lovchisi',
      emoji: '🔎',
      rule: '«Ya’ni» bog‘lovchisi gap bo‘laklari va gaplarga aniqlik kiritish, ularni izohlash uchun qo‘llanadi. «Ya’ni» so‘zidan oldin vergul qo‘yiladi.',
      ruleLabel: 'Eslatma (darslik, 121-bet)',
      examples: ['Sarvar, ya’ni kenja ukam endi uchga kirdi.', 'Men aytgandek bo‘ldi, ya’ni kubok qo‘shni mahallaga nasib qildi.'],
    },
    {
      title: 'Obrazli gapni izohlaymiz',
      emoji: '💭',
      doc: { title: 'Namuna', text: 'Obrazli qilib aytganda, internet kaftimizga qo‘ndi. Ya’ni endi biz internet yordamida butun dunyodagi voqealardan hech qiyinchiliksiz xabardor bo‘lib turamiz.', from: 'Darslik namunasi (121-bet)' },
      reveal: [
        { q: '«Ko‘p narsalar „raqamlashib“ ketdi» — nega qo‘shtirnoqda?', a: 'So‘z ko‘chma, obrazli ma’noda ishlatilgan.' },
        { q: '«His-tuyg‘u ham raqamli ko‘rinishda» — ya’ni?', a: 'Ya’ni his-tuyg‘ularni hisbelgilar orqali ifodalaymiz.' },
      ],
    },
    {
      title: 'Vergulni qo‘ying',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'Bu qurilma ya’ni smartfon juda qulay.', good: 'Bu qurilma, ya’ni smartfon juda qulay.', why: '«Ya’ni»dan oldin vergul.' },
          { bad: 'Akam bloger ya’ni internetda yozib boradi.', good: 'Akam bloger, ya’ni internetda muntazam yozib boradi.', why: 'Vergul.' },
          { bad: 'Men onlayn ya’ni uydan o‘qiyman.', good: 'Men onlayn, ya’ni uydan o‘qiyman.', why: 'Vergul.' },
        ],
      },
    },
    {
      title: 'So‘zlarning tuzilishiga ko‘ra turlari',
      emoji: '🧱',
      tree: {
        root: 'So‘z tuzilishi',
        branches: [
          { e: '1️⃣', t: 'Sodda so‘z', d: 'bir asosdan iborat', ex: 'axborot, raqamli, qurilma' },
          { e: '2️⃣', t: 'Qo‘shma so‘z', d: 'ikki asos bir ma’no', ex: 'videotasvir, kamxarj, televizor' },
          { e: '👯', t: 'Juft so‘z', d: 'ikki so‘z chiziqcha bilan', ex: 'his-tuyg‘u, sekin-asta, ota-ona' },
        ],
      },
    },
    {
      title: 'Ajratib yozamiz',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'raqam', l: 'asos', c: 'blue' }, { t: 'li', l: 'qo‘shimcha', c: 'amber' }] },
          { parts: [{ t: 'video', l: '1-asos', c: 'blue' }, { t: 'tasvir', l: '2-asos', c: 'green' }] },
          { parts: [{ t: 'his', l: '1-qism', c: 'blue' }, { t: '-', c: 'amber' }, { t: 'tuyg‘u', l: '2-qism', c: 'green' }] },
          { parts: [{ t: 'kam', l: '1-asos', c: 'blue' }, { t: 'xarj', l: '2-asos', c: 'green' }] },
        ],
      },
    },
    {
      title: 'Ota-ona bilan suhbat',
      emoji: '👨‍👩‍👧',
      mission: { t: 'Xizmatlar haqida matn', d: 'Qaysi onlayn xizmatlardan foydalanasiz (to‘lov, chipta, kutubxona)? 5–6 gaplik matn yozing. Kamida 2 marta «ya’ni» bilan izoh bering va sodda, qo‘shma, juft so‘zdan bittadan ishlating.', sec: 480 },
    },
  ],

  /* ───────────── 68-dars. SMS va onlayn yozishma. Hisbelgi ───────────── */
  'ot6-68': [
    {
      title: 'Ikki yozishma',
      emoji: '💬',
      chat: [
        { who: 'A', e: '🧒', text: 'Asalomalekum yahwimisan. Nma qilyapsan?' },
        { who: 'B', e: '👦', text: 'dars qilyappan matimatikadan. Sen4i?', side: 'r' },
        { who: 'A', e: '🧒', text: 'Seni uy ishini qilib bo‘lishini kutyapman' },
        { who: 'B', e: '👦', text: 'E bekorlani aytibsan. bermiman kochirishga', side: 'r' },
      ],
      memo: { e: '🔍', t: '1-namuna (darslikdan)', d: 'Qanday xatolarni ko‘ryapsiz: imlo, gap tuzish, tinish belgilari, odob?' },
    },
    {
      title: 'Xatolarni tuzatamiz',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Asalomalekum', good: 'Assalomu alaykum!', why: 'Salom to‘g‘ri yoziladi.' },
          { bad: 'yahwimisan', good: 'yaxshimisan?', why: 'w o‘rniga sh, so‘roq belgisi.' },
          { bad: 'Nma qilyapsan', good: 'Nima qilyapsan?', why: 'Harf tushirilmaydi.' },
          { bad: 'matimatikadan', good: 'matematikadan', why: 'Imlo.' },
          { bad: 'Sen4i?', good: 'Sen-chi?', why: 'Raqam harf o‘rnida ishlatilmaydi; -chi chiziqcha bilan.' },
          { bad: 'bermiman kochirishga', good: 'Ko‘chirishga bermayman.', why: 'Imlo va tartib.' },
        ],
      },
    },
    {
      title: 'Odobli yozishma',
      emoji: '🤝',
      chat: [
        { who: 'Dilnoza', e: '👧', text: 'Assalomu alaykum! Dugonajon, yaxshimisan? Bugun maktabga kelmading-ku?' },
        { who: 'Malika', e: '👩', text: 'Vaalaykum assalom! Biroz shamollab qolibman. Buvim o‘rtoqlaringga yuqadi deb ruxsat bermadi.', side: 'r' },
        { who: 'Dilnoza', e: '👧', text: 'Ha, tushunarli. Tezroq sog‘ayib ket, ko‘rishguncha.' },
        { who: 'Malika', e: '👩', text: 'Rahmat!', side: 'r' },
      ],
      examples: ['Assalomu alaykum!', 'Xayrli kun!', 'Yaxshimisiz?', 'Kechirasiz, sizdan bir narsani so‘ramoqchi edim.', 'Rahmat!', 'Ko‘rishguncha!'],
    },
    {
      title: 'Hisbelgi',
      emoji: '😊',
      rule: 'Hisbelgi — his-tuyg‘u, narsa va hodisalarni ifodalovchi belgi. Odatda bitta so‘z yoki gap ma’nosiga teng. Odam, hayvon, predmet shaklida bo‘ladi. Hisbelgi rasmiy bo‘lmagan matnlarda, shaxsiy yozishmalarda qo‘llanadi; tinish belgilarining vazifasiga ta’sir etmaydi.',
      ruleLabel: 'Qoida (darslik, 123-bet)',
      table: {
        head: ['Hisbelgi', 'Ma’nosi'],
        rows: [
          ['😊', 'mamnuniyat, quvonch'],
          ['😢', 'qayg‘u, xafalik'],
          ['😡', 'jahl, g‘azab'],
          ['😮', 'hayrat'],
          ['🤔', 'o‘ylash, ikkilanish'],
          ['👍', 'ma’qullash'],
        ],
      },
    },
    {
      title: 'Qayerda mumkin?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Hisbelgi o‘rinli', 'Hisbelgi o‘rinsiz'],
        rows: [
          { bad: 'do‘stga tabrik', good: 'direktorga ariza' },
          { bad: 'oilaviy guruhdagi xabar', good: 'rasmiy xat, murojaat' },
          { bad: 'sinfdoshga SMS', good: 'insho, diktant' },
        ],
      },
    },
    {
      title: 'Partadosh bilan yozishma',
      emoji: '✍️',
      mission: { t: 'Namunali SMS', d: 'Partadoshingiz bilan daftarda 6–8 qatorli yozishma tuzing: salomlashing, bir narsani so‘rang, minnatdorchilik bildiring, xayrlashing. Imlo va tinish belgilariga e’tibor bering; 2 ta hisbelgi ishlatish mumkin.', sec: 420 },
    },
  ],

  /* ───────────── 69-dars. Internet xavfsizligi. Qisqartma so‘zlar ───────────── */
  'ot6-69': [
    {
      title: 'Internet xavfsizligi',
      emoji: '🛡️',
      cards: [
        { e: '🔑', t: 'Login va parol', d: 'Hech kimga ko‘rsatmang.' },
        { e: '🚫', t: 'Begona odam', d: 'Notanish odam bilan yozishmang.' },
        { e: '📱', t: 'Telefon', d: 'Telefon va undagi ma’lumotlarni asrang, har kimga bermang.' },
        { e: '🖼️', t: 'Rasmlar', d: 'Shaxsiy rasmlarni tarmoqqa joylamang.' },
        { e: '🎮', t: 'O‘yinlar', d: 'Ota-ona telefonida o‘ynaganda hushyor bo‘ling.' },
      ],
      memo: { e: '⚠️', t: 'Firibgarlar', d: 'Ular aldab, ota-onangiz hisobidagi pulni yechib olishi mumkin. SMS-kod, karta raqamini hech kimga aytmang; shubhali xabar kelsa, darhol kattalarga ayting.' },
    },
    {
      title: 'Oqibatini yozamiz',
      emoji: '🔗',
      text: 'Tavsiyaga amal qilmaslik oqibatini sabab-natija so‘zlari bilan yozing: shuning uchun, shu sababli, chunki, axir.',
      doc: { title: 'Namuna', text: 'Kompyuter o‘yini paytida notanish havolaga bosmang, chunki u firibgarlar sahifasi bo‘lishi mumkin. Shu sababli ota-onangizning karta ma’lumotlari o‘g‘irlanishi mumkin. Axir, bir lahzalik ehtiyotsizlik katta zararga olib keladi.', from: 'O‘zimiz tuzgan namuna' },
    },
    {
      title: 'Qisqartma so‘zlar',
      emoji: '🔤',
      table: {
        head: ['Qisqartma', 'To‘liq shakli'],
        rows: [
          ['SMS', 'short message service — qisqa xabar xizmati'],
          ['MMS', 'multimedia message service — rasm, video, audio xabar'],
          ['FB', '«Facebook» ijtimoiy tarmog‘i'],
          ['IG', '«Instagram» ijtimoiy tarmog‘i'],
          ['BMT', 'Birlashgan Millatlar Tashkiloti'],
          ['O‘zMU', 'O‘zbekiston Milliy universiteti'],
        ],
      },
    },
    {
      title: 'Qisqartmalar imlosi',
      emoji: '✏️',
      rule: 'Qisqartmalarning barcha turlari va ularga qo‘shiladigan qo‘shimchalar qo‘shib yoziladi: BMT, YUNESKO, SamDUning, O‘zMUga.',
      ruleLabel: 'Qoida (darslik, 125-bet)',
      compare: {
        rows: [
          { bad: 'BMT ning', good: 'BMTning', why: 'Qo‘shimcha qo‘shib yoziladi.' },
          { bad: 'SMS-ni', good: 'SMSni', why: 'Chiziqcha qo‘yilmaydi.' },
          { bad: 'O‘zMU ga', good: 'O‘zMUga', why: 'Qo‘shib.' },
          { bad: 'Yunesko', good: 'YUNESKO', why: 'Bosh harflar bilan.' },
        ],
      },
    },
    {
      title: 'Izohlarga munosabat',
      emoji: '💬',
      vs: {
        q: 'Internetdagi izohlarda nima muhim?',
        a: { t: 'Odob', pts: ['Haqorat qilmaslik', 'Boshqa fikrni hurmat qilish'] },
        b: { t: 'Dalil', pts: ['Fikrni asoslash', 'Yolg‘on ma’lumot tarqatmaslik'] },
      },
    },
    {
      title: 'Qisqartmali matn',
      emoji: '✍️',
      mission: { t: 'Xavfsiz internet eslatmasi', d: 'Kamida 3 ta qisqartma (SMS, IG, BMT...) ishtirokida 5–6 gaplik eslatma yozing. Partadoshingiz matnidagi qisqartma imlosini tekshiradi.', sec: 420 },
    },
  ],

  /* ───────────── 70-dars. Kimyo. Hisob-o‘lchov so‘zlari. Sonlar imlosi ───────────── */
  'ot6-70': [
    {
      title: 'Mendeleyev elementlari',
      emoji: '⚗️',
      text: '1869-yilda rus kimyogari Dmitriy Mendeleyev kimyoviy elementlarning davriy jadvalini yaratdi. Unda elementlar aniq qonuniyat asosida tartiblangan, xossasi o‘xshash elementlar yonma-yon joylashgan. Bu yangi elementlarni kashf etishni osonlashtirdi.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Kimyo fanining ahamiyati • sohaga oid so‘zlar • o‘z va ko‘chma ma’no • ma’nodosh so‘zlar • sonlar imlosi • hisob-o‘lchov so‘zlari • axborot matni.' },
    },
    {
      title: 'Qiziqarli ma’lumotlar',
      emoji: '🧪',
      facts: [
        { n: 'litiy', l: 'eng yengil metall' },
        { n: '1869', l: 'davriy jadval yaratilgan yil' },
        { n: '≈35 g', l: 'tuz — 1 l dengiz suvida (o‘rtacha)' },
        { n: '≈60%', l: 'katta odam tanasidagi suv' },
      ],
      memo: { e: '📖', t: 'Diqqat', d: 'Darslikda 1 l dengiz suvida 20 g tuz, tanadagi suv 75% deyilgan. Hozirgi ma’lumotlarga ko‘ra okean suvida o‘rtacha 35 g tuz bor; 75% — chaqaloqlarga xos, kattalarda taxminan 60%. Okean suvidagi oltin ham darslikdagi 7 mg/t dan ancha kam deb hisoblanadi; temir esa taxminan 2860 °C da qaynaydi.' },
    },
    {
      title: 'Hisob-o‘lchov qisqartmalari',
      emoji: '📏',
      table: {
        head: ['So‘z', 'Qisqartma', 'So‘z', 'Qisqartma'],
        rows: [
          ['metr', 'm', 'kilogramm', 'kg'],
          ['santimetr', 'cm', 'tonna', 't'],
          ['detsimetr', 'dm', 'sentner', 'q'],
          ['sekund', 's', 'litr', 'l'],
          ['minut', 'min', 'millilitr', 'ml'],
          ['soat', 'h', 'milligramm', 'mg'],
        ],
      },
      memo: { e: '🌍', t: 'Xalqaro qoida', d: 'Qisqartmalar barcha tillar uchun bir xil. 1 soat — 1 h (1 s emas: s — sekund).' },
    },
    {
      title: 'Imlo qoidalari',
      emoji: '✏️',
      rule: 'Qisqartma shaklidagi hisob-o‘lchov birligiga qo‘shilgan qo‘shimcha ajratib yoziladi: 10 kg dan ko‘p, 5 l ga teng. Arab raqami bilan yozilgan tartib son chiziqcha bilan: 1869-yil, 6-sinf. Rim raqamidan keyin chiziqcha qo‘yilmaydi: XVIII asr. Sonlar so‘z bilan ajratib yoziladi: o‘n besh, ikki yuz qirq.',
      compare: {
        rows: [
          { bad: '10 kgdan', good: '10 kg dan', why: 'Qisqartmaga qo‘shimcha ajratib.' },
          { bad: '1869 yilda', good: '1869-yilda', why: 'Tartib son chiziqcha bilan.' },
          { bad: 'XVIII-asr', good: 'XVIII asr', why: 'Rim raqamidan keyin chiziqcha yo‘q.' },
          { bad: 'o‘nbesh', good: 'o‘n besh', why: 'Murakkab son ajratib.' },
          { bad: '1 s (soat)', good: '1 h', why: 's — sekund.' },
        ],
      },
    },
    {
      title: 'O‘lchovlarni guruhlaymiz',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['O‘lchov turi', 'So‘zlar'],
        rows: [
          { bad: 'Og‘irlik', good: 'milligramm, gramm, kilogramm, sentner, tonna' },
          { bad: 'Uzunlik', good: 'millimetr, santimetr, detsimetr, kilometr' },
          { bad: 'Maydon', good: 'sotix, gektar' },
          { bad: 'Tarixiy o‘lchovlar', good: 'misqol, botmon, tanob, chaqirim, qadoq, pud, quloch' },
        ],
      },
    },
    {
      title: 'Hisob so‘zlari — ot',
      emoji: '🧺',
      sents: {
        items: [
          { s: 'Bir {hovuch|nima? — ot} suv, ikki {qop|nima? — ot} kartoshka.' },
          { s: 'Uch {piyola|nima? — ot} sut, to‘rt {qarich|nima? — ot} yer.' },
          { s: 'To‘rt {chelak|nima? — ot} olma, bir {savat|nima? — ot} non.' },
        ],
      },
      mission: { t: 'Qisqartir yoki kengaytir', d: '«Bir tonna okean suvidan 7 mg oltin...», «1 l dengiz suvida 20 g tuz...» gaplarini qisqartmalarni kengaytirib, so‘zlarni qisqartirib ko‘chiring. Keyin o‘zingiz 3 ta hisob so‘zli gap tuzing.', sec: 420 },
    },
  ],
};
