/* 5-sinf Ona tili — 1–64-darslar uchun «Batafsil» slaydlar (dars oxiriga qo‘shiladi).
   Qoidalar darslik («Ona tili 5», 1-qism, Novda Edutainment, 2024) bo‘yicha; misollar ko‘paytirilgan. */

export const OT5_CH1 = {
  'ot5-1': [
    {
      title: 'Batafsil: alifbo tartibida joylashtirish',
      emoji: '🔤',
      rule: 'Harflarning ma’lum bir tartibda joylashuvi alifbo deyiladi. So‘zlarni alifbo tartibida yozishda avval birinchi harfga qaraladi; birinchi harflar bir xil bo‘lsa — ikkinchi harfga, u ham bir xil bo‘lsa — uchinchisiga. O‘zbek alifbosida o‘, g‘, sh, ch, ng z harfidan keyin keladi.',
      table: {
        head: ['So‘zlar', 'Alifbo tartibida', 'Nimaga qaraldi?'],
        rows: [
          ['Termiz, Andijon, Navoiy', 'Andijon, Navoiy, Termiz', '1-harf: a – n – t'],
          ['Buxoro, Baliqchi, Beshariq', 'Baliqchi, Beshariq, Buxoro', '2-harf: a – e – u'],
          ['Qashqadaryo, Qarshi', 'Qarshi, Qashqadaryo', '3-harf: r – sh'],
          ['Chust, G‘uzor, Zomin, Shahrisabz, O‘zbekiston', 'Zomin, O‘zbekiston, G‘uzor, Shahrisabz, Chust', 'z → o‘ → g‘ → sh → ch'],
        ],
      },
      memo: { e: '💡', d: 'Lotin yozuviga asoslangan o‘zbek alifbosi: A B D E F G H I J K L M N O P Q R S T U V X Y Z O‘ G‘ Sh Ch ng.' },
    },
  ],

  'ot5-4': [
    {
      title: 'Batafsil: darak gap ohangi va belgisi',
      emoji: '📢',
      rule: 'Darak gaplar xabar ma’nosini bildiradi, oxiriga nuqta qo‘yiladi. Darak gap his-hayajon bilan aytilsa, oxiriga undov belgisi qo‘yiladi. So‘roq gapni darak gapga aylantirish mumkin: -mi yuklamasi yoki so‘roq so‘z olib tashlanadi.',
      compare: {
        plain: true,
        labels: ['So‘roq gap', 'Darak gap'],
        rows: [
          { bad: 'Vatan ostonadan boshlanadimi?', good: 'Vatan ostonadan boshlanadi.' },
          { bad: 'Mahallada bilimdon yoshlar ko‘pmi?', good: 'Mahallada bilimdon yoshlar ko‘p.' },
          { bad: 'Bog‘imizda olma pishdimi?', good: 'Bog‘imizda olma pishdi.' },
          { bad: 'Sen ertaga ekskursiyaga borasanmi?', good: 'Men ertaga ekskursiyaga boraman!' },
        ],
      },
      memo: { e: '🎯', d: 'Bir gapning o‘zi har xil ohangda aytilsa, gap turi ham o‘zgaradi: «Bahor keldi.» — «Bahor keldi!» — «Bahor keldimi?»' },
    },
  ],

  'ot5-5': [
    {
      title: 'Batafsil: ma’nodosh so‘zlar qatori',
      emoji: '🪢',
      rule: 'Ma’nosi bir-biriga yaqin, lekin talaffuzi har xil bo‘lgan so‘zlar ma’nodosh so‘zlar (sinonimlar) deyiladi. Ular bir qatorga tiziladi; qatordagi eng umumiy, hamma joyda ishlatiladigan so‘z bosh so‘z bo‘ladi.',
      table: {
        head: ['Bosh so‘z', 'Ma’nodoshlari', 'Nozik farq'],
        rows: [
          ['yuz', 'bet, chehra, aft, oraz', 'chehra — ko‘tarinki, aft — qo‘pol'],
          ['kichik', 'mo‘jaz, mitti, jajji', 'mo‘jaz — ixcham va chiroyli'],
          ['taom', 'ovqat, yegulik', 'taom — rasmiyroq'],
          ['ohang', 'kuy, navo', 'navo — she’riy'],
          ['tabriklamoq', 'qutlamoq, muborakbod etmoq', 'muborakbod etmoq — tantanali'],
          ['tayyorlamoq', 'hozirlamoq, shaylamoq', 'shaylamoq — yo‘lga, safarga'],
        ],
      },
      memo: { e: '✍️', d: 'Ma’nodosh so‘zlar nutqda takrorni yo‘qotadi va fikrni aniq, chiroyli ifodalashga yordam beradi.' },
    },
  ],

  'ot5-6': [
    {
      title: 'Batafsil: bosh ma’nodan ko‘chma ma’noga',
      emoji: '🔀',
      rule: 'So‘zni yakka holda ko‘rganda anglanadigan birinchi ma’no — bosh ma’no. So‘z boshqa so‘zlar bilan bog‘lanib kelganda ko‘chma ma’no hosil bo‘lishi mumkin. Ko‘chma ma’no ko‘pincha shakl, o‘rin yoki vazifadagi o‘xshashlikka asoslanadi.',
      table: {
        head: ['So‘z', 'Bosh ma’no', 'Ko‘chma ma’no', 'O‘xshashlik'],
        rows: [
          ['etak', 'ko‘ylakning etagi', 'tog‘ning etagi', 'pastki qism'],
          ['quloq', 'odamning qulog‘i', 'qozonning qulog‘i', 'yon tomondagi tutqich'],
          ['ko‘z', 'odamning ko‘zi', 'buloqning ko‘zi', 'teshik, chiqish joyi'],
          ['toza', 'toza kiyim', 'toza qalb', 'beg‘ubor'],
          ['qaynamoq', 'sho‘rva qaynayapti', 'dalalarda ish qaynaydi', 'shiddatli harakat'],
          ['sovuq', 'sovuq suv', 'sovuq qarash', 'yoqimsiz his'],
        ],
      },
    },
  ],

  'ot5-9': [
    {
      title: 'Batafsil: fe’l va bajaruvchi',
      emoji: '🏃',
      rule: 'Fe’llar harakat va holatni ifodalaydi, nima qilmoq?, nima qildi?, nima qilyapti? so‘roqlariga javob bo‘ladi. Harakat yoki holatni bajaradigan shaxs yoki narsa bajaruvchi deyiladi.',
      sents: {
        items: [
          { s: '{Mevalar|bajaruvchi} {pishdi|fe’l}.' },
          { s: '{Bog‘bon|bajaruvchi} ularni qushlardan himoya {qilmoqda|fe’l}.' },
          { s: 'Hasharda {yigitlar|bajaruvchi} meva {uzdi|harakat}.' },
          { s: '{Keksalar|bajaruvchi} yoshlarni ko‘rib {quvondi|holat}.' },
          { s: 'Kabutar osmonga {ko‘tarildi|harakat}, gir-gir {aylandi|harakat}.' },
        ],
      },
    },
  ],

  'ot5-10': [
    {
      title: 'Batafsil: harakat fe’llari va holat fe’llari',
      emoji: '⚖️',
      rule: 'Harakat fe’llari jismoniy faoliyat natijasida ro‘y bergan harakatni bildiradi. Holat fe’llari shaxsning ichki kechinmalarini va narsalarning bir holatdan ikkinchisiga o‘tishini ifodalaydi.',
      compare: {
        plain: true,
        labels: ['Harakat fe’llari', 'Holat fe’llari'],
        rows: [
          { bad: 'sakramoq, ekmoq, solmoq', good: 'qizarmoq, quvonmoq, bilmoq' },
          { bad: 'ulashmoq, quymoq, aylanmoq', good: 'hayron qolmoq, hayratlanmoq' },
          { bad: 'parvarishlamoq, boshlamoq', good: 'xursand bo‘lmoq, ochilmoq' },
          { bad: 'o‘stirmoq, yugurmoq', good: 'isimoq, sovumoq, so‘lmoq' },
        ],
      },
      memo: { e: '🔍', d: 'Tekshirish: «Bu ishni qo‘l-oyoq bilan bajarish mumkinmi?» — ha bo‘lsa harakat, ichki his yoki o‘z-o‘zidan o‘zgarish bo‘lsa holat fe’li.' },
    },
  ],

  'ot5-18': [
    {
      title: 'Batafsil: atama va oddiy so‘z',
      emoji: '🔬',
      rule: 'Fan, texnika yoki biror kasbga oid tushunchani aniq ifodalaydigan so‘z atama (termin) deyiladi. Atama bir ma’noli bo‘ladi; oddiy so‘z esa ko‘p ma’noli bo‘lishi mumkin.',
      table: {
        head: ['Soha', 'Atamalar'],
        rows: [
          ['Astronomiya', 'teleskop, sayyora, orbita, rasadxona'],
          ['Matematika', 'kvadrat, yig‘indi, kasr, perimetr'],
          ['Tibbiyot', 'tashxis, vaksina, jarroh, retsept'],
          ['Informatika', 'algoritm, dastur, fayl, brauzer'],
          ['Tilshunoslik', 'fe’l, sinonim, bo‘g‘in, kesim'],
        ],
      },
      memo: { e: '💡', d: '«Algoritm» atamasi buyuk olim al-Xorazmiy nomidan kelib chiqqan.' },
    },
  ],

  'ot5-21': [
    {
      title: 'Batafsil: a va o — aytilishi va yozilishi',
      emoji: '🗣️',
      rule: 'A tovushi savol, zamon, baho, jahon, navbat, varaq so‘zlarida o kabi aytilsa ham, a yoziladi. O tovushi kompyuter, okean, monitoring so‘zlarida a, tonna, Yevropa, tort so‘zlarida o‘ kabi aytilsa ham, o yoziladi. Termos, tormoz, direktor so‘zlarining oxirgi bo‘g‘inidagi o i ga moyil aytilsa ham, o yoziladi.',
      compare: {
        rows: [
          { bad: 'sovol, zomon', good: 'savol, zamon', why: 'a o kabi aytiladi, a yoziladi' },
          { bad: 'kampyuter, akean', good: 'kompyuter, okean', why: 'o a kabi aytiladi, o yoziladi' },
          { bad: 'to‘nna, Yevro‘pa', good: 'tonna, Yevropa', why: 'o o‘ kabi aytiladi, o yoziladi' },
          { bad: 'direktir, termis', good: 'direktor, termos', why: 'oxirgi bo‘g‘indagi o yoziladi' },
        ],
      },
    },
  ],

  'ot5-24': [
    {
      title: 'Batafsil: e, u, i, o‘ unlilari',
      emoji: '🎯',
      table: {
        head: ['Unli', 'Qanday aytiladi?', 'Qanday yoziladi?'],
        rows: [
          ['e', 'telefon, teatr, material — i ga o‘xshash', 'e: telefon, teatr, material'],
          ['u', 'kunduzi, qovun, tovuq — i kabi', 'u: kunduzi, qovun, tovuq'],
          ['i', 'bilan, bir, kir, qirg‘oq — qisqa', 'i saqlanadi: bilan, bir, qirg‘oq'],
          ['o‘', 'to‘y, o‘rdak, xo‘roz — shevada u ga o‘xshash', 'o‘: to‘y, o‘rdak, xo‘roz'],
        ],
      },
      memo: { e: '📖', d: 'Imlosida ikkilanganda imlo lug‘atiga qarang: so‘z qanday aytilishidan qat’i nazar, adabiy yozilishi bitta.' },
    },
  ],

  'ot5-26': [
    {
      title: 'Batafsil: bo‘lishsizlik qo‘shimchasi -ma',
      emoji: '🚫',
      rule: 'Bo‘lishli fe’llar harakat yoki holatning bajarilishini, bo‘lishsiz fe’llar esa bajarilmasligini bildiradi. Bo‘lishsizlik fe’l asosiga -ma qo‘shimchasini qo‘shish bilan hosil qilinadi.',
      morph: {
        items: [
          { parts: [{ t: 'ko‘r', l: 'asos', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'di', l: 'zamon', c: 'amber' }], eq: 'ko‘rmadi' },
          { parts: [{ t: 'kel', l: 'asos', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'ydi', l: 'zamon', c: 'amber' }], eq: 'kelmaydi' },
          { parts: [{ t: 'yoz', l: 'asos', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'ng', l: 'buyruq', c: 'violet' }], eq: 'yozmang' },
          { parts: [{ t: 'to‘y', l: 'asos', c: 'blue' }, { t: 'ma', l: 'bo‘lishsizlik', c: 'rose' }, { t: 'ydi', l: 'zamon', c: 'amber' }], eq: 'to‘ymaydi', d: 'Uzoqdan qarasang, ko‘z to‘ymaydi.' },
        ],
      },
      memo: { e: '⚠️', d: '«Kelmaydi» — bo‘lishsiz fe’l. «Keraksiz», «bilimsiz» esa fe’l emas: -siz boshqa so‘z turkumi yasaydi.' },
    },
  ],

  'ot5-29': [
    {
      title: 'Batafsil: sarlavhada tinish belgilari',
      emoji: '🏷️',
      rule: 'Matn sarlavhasi satr o‘rtasida bosh harf bilan, qo‘shtirnoqsiz yoziladi. Darak gap shaklidagi sarlavha oxiriga nuqta qo‘yilmaydi. So‘roq gap shaklida bo‘lsa — so‘roq belgisi, his-hayajon bo‘lsa — undov belgisi, tugallanmagan gap bo‘lsa — ko‘p nuqta qo‘yiladi.',
      table: {
        head: ['Sarlavha turi', 'Namuna'],
        rows: [
          ['Darak', 'O‘zbek kimyogarlarining ixtirosi'],
          ['So‘roq', 'Qor ko‘chishiga nima sabab bo‘ladi?'],
          ['His-hayajon', 'Xayr, maktabim!'],
          ['Tugallanmagan', 'Sog‘lom bo‘lay desangiz...'],
          ['Buyruq', 'Olovdan saqlaning!'],
          ['Istak', 'Qani edi ixtirochi bo‘lsam...'],
        ],
      },
    },
  ],

  'ot5-31': [
    {
      title: 'Batafsil: buyruq gapning ma’nolari',
      emoji: '📣',
      rule: 'Buyruq gaplar biror ishni bajarish yoki bajarmaslikka da’vat etadi. Ular buyurishdan tashqari maslahat, iltimos, ogohlantirish, tilak ma’nolarini ham bildiradi. Oxiriga nuqta, ba’zan undov belgisi qo‘yiladi.',
      sents: {
        items: [
          { s: '{She’rni yod oling.|buyruq}' },
          { s: '{Har kuni jismoniy tarbiya bilan shug‘ullaning.|maslahat}' },
          { s: '{Kitobingni berib tur.|iltimos}' },
          { s: '{Elektr hisoblagichga tegmang!|ogohlantirish}' },
          { s: '{Niyatlaringga yet.|tilak}' },
          { s: '{Yetti o‘lchab, bir kes.|maqol-nasihat}' },
        ],
      },
    },
  ],

  'ot5-39': [
    {
      title: 'Batafsil: yonma-yon kelgan unlilar',
      emoji: '👯',
      rule: 'Ayrim so‘zlarda unlilar yonma-yon keladi. Talaffuzda ular qisqarishi yoki orasiga y qo‘shilishi mumkin, lekin yozuvda ikkala unli ham saqlanadi.',
      compare: {
        rows: [
          { bad: 'momila', good: 'muomala', why: 'u-o yonma-yon' },
          { bad: 'mallim', good: 'muallim', why: 'u-a yonma-yon' },
          { bad: 'doyimo', good: 'doimo', why: 'orasiga y yozilmaydi' },
          { bad: 'mediya', good: 'media', why: 'i-a yonma-yon' },
          { bad: 'badiy', good: 'badiiy', why: 'ikki i yoziladi' },
          { bad: 'mutola', good: 'mutolaa', why: 'ikki a yoziladi' },
        ],
      },
    },
  ],

  'ot5-40': [
    {
      title: 'Batafsil: epigraf qayerda turadi?',
      emoji: '📜',
      rule: 'Epigraf — matn mazmunini ifodalaydigan maqol, hikmatli so‘z, she’r yoki biror manbadan olingan parcha. U sarlavhadan keyin, o‘ng tomonda yoziladi; ostida manbasi (muallif, «Maqol») ko‘rsatiladi.',
      steps: [
        { e: '1', t: 'Muallif', d: 'Abdulla Qahhor' },
        { e: '2', t: 'Sarlavha', d: 'BEMOR' },
        { e: '3', t: 'Epigraf', d: 'Osmon yiroq, yer qattiq.' },
        { e: '4', t: 'Manba', d: 'Maqol' },
        { e: '5', t: 'Matn', d: 'Hikoyaning o‘zi' },
      ],
      memo: { e: '💡', d: 'Epigraf tanlashda maqol yoki hikmatli so‘z matnning asosiy fikriga mos kelishi kerak.' },
    },
  ],

  'ot5-42': [
    {
      title: 'Batafsil: zid ma’noli so‘zlar (antonimlar)',
      emoji: '☯️',
      rule: 'Qarama-qarshi ma’noni bildiruvchi so‘zlar zid ma’noli so‘zlar (antonimlar) deyiladi. Ular bir so‘z turkumiga mansub bo‘ladi: sifat — sifat bilan, fe’l — fe’l bilan.',
      table: {
        head: ['So‘z turkumi', 'Juftlar'],
        rows: [
          ['Sifat', 'yaxshi – yomon, katta – kichik, issiq – sovuq, dangasa – mehnatkash'],
          ['Ot', 'do‘st – dushman, kun – tun, yoz – qish, baxt – g‘am'],
          ['Fe’l', 'kirmoq – chiqmoq, kulmoq – yig‘lamoq, bermoq – olmoq'],
          ['Ravish', 'erta – kech, tez – sekin, oz – ko‘p'],
        ],
      },
      memo: { e: '📌', d: 'Maqollarda: «Yaxshi topib gapirar, yomon – qopib». «Do‘st achitib gapirar, dushman – kuldirib».' },
    },
  ],

  'ot5-45': [
    {
      title: 'Batafsil: so‘roq gap qanday hosil bo‘ladi?',
      emoji: '❓',
      rule: 'So‘roq gaplardan biror narsani so‘rash, bilish, surishtirish, fikrga aniqlik kiritish maqsadida foydalaniladi. Ular -mi, -chi, -a (-ya) yuklamalari yoki so‘roq so‘zlar yordamida hosil qilinadi. Oxiriga so‘roq belgisi qo‘yiladi.',
      sents: {
        items: [
          { s: 'Uy ishini bajarding{mi|-mi yuklamasi}?' },
          { s: 'O‘zing{-chi|-chi yuklamasi}?' },
          { s: 'Bugun havo yaxshi{-a|-a yuklamasi}?' },
          { s: 'Mehmonlar {qachon|so‘roq so‘z} keladi?' },
          { s: '{Nega|so‘roq so‘z} buvijoningizning gapiga kirmadingiz?' },
        ],
      },
    },
  ],

  'ot5-47': [
    {
      title: 'Batafsil: uch zamon — bir fe’l',
      emoji: '⏳',
      rule: 'Harakat nutq so‘zlanayotgan paytdan oldin, shu paytda yoki keyin sodir bo‘lishi mumkin. Shunga ko‘ra o‘tgan, hozirgi va kelasi zamon fe’llari farqlanadi. Ba’zan bir zamon shakli boshqa zamonni bildiradi: «Ertaga buvimnikiga ketyapman» (-yap — kelasi zamon ma’nosida).',
      table: {
        head: ['Fe’l', 'O‘tgan zamon', 'Hozirgi zamon', 'Kelasi zamon'],
        rows: [
          ['kelmoq', 'keldim, kelgan', 'kelyapman', 'kelaman, kelmoqchiman'],
          ['o‘qimoq', 'o‘qidim, o‘qibsan', 'o‘qiyapman, o‘qimoqda', 'o‘qiyman'],
          ['aytmoq', 'aytdi, aytibsan', 'aytmoqda', 'aytadi'],
          ['uxlamoq', 'uxladi', 'uxlayotir', 'uxlaydi'],
        ],
      },
    },
  ],

  'ot5-52': [
    {
      title: 'Batafsil: familiya, ism, otaism yozilishi',
      emoji: '🪪',
      rule: 'Kishi nomlari — familiya, ism, otaism — doim bosh harf bilan yoziladi; hujjatlarda F. I. O. deb qisqartiriladi. Familiyada odatda -ov(a), -ev(a)/-yev(a) bo‘ladi. Otaism qo‘shimchasi (-ovich, -ovna) qo‘shib, «o‘g‘li», «qizi» esa ajratib, kichik harf bilan yoziladi.',
      table: {
        head: ['Ism oxiri', 'Familiya qo‘shimchasi', 'Misol'],
        rows: [
          ['undosh (sh, ch, j)', '-ev(a)', 'Ergashev, Yo‘ldosheva, Qilicheva'],
          ['unli yoki y', '-yev(a)', 'Aliyev, Ro‘ziyev, Hamroyeva'],
          ['boshqa undosh', '-ov(a)', 'Hasanov, Sobirov, Sultonova'],
          ['qo‘shimchasiz', '—', 'Sevinch Omon'],
        ],
      },
      memo: { e: '✍️', d: 'Ulug‘bekovich / Ulug‘bek o‘g‘li, Ulug‘bekovna / Ulug‘bek qizi.' },
    },
  ],

  'ot5-54': [
    {
      title: 'Batafsil: k bilan tugagan so‘zlar',
      emoji: '🔁',
      rule: 'K bilan tugagan so‘zga -ga qo‘shilsa, -ka aytiladi va yoziladi. Egalik qo‘shimchasi (-im, -ing, -i) qo‘shilsa, k ko‘pincha g ga aylanadi, lekin ayrim so‘zlarda k saqlanadi. G (ng) bilan tugagan so‘zlarga -ga qo‘shilsa, hech narsa o‘zgarmaydi.',
      morph: {
        items: [
          { parts: [{ t: 'etik', l: 'asos', c: 'blue' }, { t: 'ka', l: '-ga → -ka', c: 'rose' }], eq: 'etikka' },
          { parts: [{ t: 'varrag', l: 'k → g', c: 'blue' }, { t: 'im', l: 'egalik', c: 'amber' }], eq: 'varragim' },
          { parts: [{ t: 'ermag', l: 'k → g', c: 'blue' }, { t: 'i', l: 'egalik', c: 'amber' }], eq: 'ermagi' },
          { parts: [{ t: 'idrok', l: 'k saqlanadi', c: 'blue' }, { t: 'ing', l: 'egalik', c: 'amber' }], eq: 'idroking' },
          { parts: [{ t: 'barg', l: 'asos', c: 'blue' }, { t: 'ga', l: 'o‘zgarmaydi', c: 'firuza' }], eq: 'bargga' },
          { parts: [{ t: 'ohang', l: 'asos', c: 'blue' }, { t: 'ga', l: 'o‘zgarmaydi', c: 'firuza' }], eq: 'ohangga' },
        ],
      },
    },
  ],

  'ot5-55': [
    {
      title: 'Batafsil: d — [t] bo‘lib eshitilsa ham',
      emoji: '👂',
      rule: 'D tovushi ba’zan t tarzida talaffuz qilinsa ham, doim d yoziladi. Ayniqsa jarangsiz undoshdan keyin va so‘z oxirida [t] eshitiladi.',
      compare: {
        rows: [
          { bad: 'ketti, yurttan', good: 'ketdi, yurtdan', why: 'jarangsiz t dan keyin [t] eshitiladi' },
          { bad: 'mart, ozot', good: 'mard, ozod', why: 'so‘z oxirida [t] eshitiladi' },
          { bad: 'Abdusamat, Farhot', good: 'Abdusamad, Farhod', why: 'Azamat, Po‘lat, Risolat esa t bilan — ismni lug‘atdan tekshiring' },
          { bad: 'bunyotkor, ijot', good: 'bunyodkor, ijod', why: 'asosdagi d saqlanadi' },
        ],
      },
      memo: { e: '🔍', d: 'Tekshirish usuli: so‘zga unli bilan boshlanuvchi qo‘shimcha qo‘shing — ijod + i = ijodi, ozod + a = ozoda. D aniq eshitiladi.' },
    },
  ],

  'ot5-56': [
    {
      title: 'Batafsil: shakldosh so‘zlar (omonimlar)',
      emoji: '🎭',
      rule: 'Talaffuzi va yozilishi bir xil, lekin ma’nolari butunlay boshqa-boshqa bo‘lgan so‘zlar shakldosh so‘zlar (omonimlar) deyiladi. Lug‘atlarda ular rim raqamlari bilan ajratiladi: karam I, karam II.',
      table: {
        head: ['So‘z', 'I ma’no', 'II ma’no'],
        rows: [
          ['karam', 'sabzavot', 'saxovat, himmat'],
          ['xayr', 'yaxshilik, ehson', 'xayrlashuv so‘zi'],
          ['palla', 'tarozi pallasi', 'payt, vaqt («bolalik pallasi»)'],
          ['o‘t', 'olov', 'ko‘kat, maysa'],
          ['yoz', 'yil fasli', 'yozmoq fe’lining buyrug‘i'],
        ],
      },
      memo: { e: '⚖️', d: 'Ko‘p ma’noli so‘z ma’nolari bir-biriga bog‘liq (ko‘z — buloqning ko‘zi). Shakldoshlarning ma’nolari o‘zaro bog‘liq emas.' },
    },
  ],

  'ot5-57': [
    {
      title: 'Batafsil: lug‘at turlari',
      emoji: '📚',
      table: {
        head: ['Lug‘at', 'Nima beradi?', 'Misol (oydin)'],
        rows: [
          ['Imlo lug‘ati', 'so‘zning to‘g‘ri yozilishi', 'oydin'],
          ['Izohli lug‘at', 'ma’nosi, misol, manba', 'Oy nuri bilan yoritilgan, yorug‘.'],
          ['Sinonimlar lug‘ati', 'ma’nodoshlari', 'nurli, yorug‘, charog‘on'],
          ['Ko‘p tilli lug‘at', 'boshqa tillardagi muqobili', 'lunar, moon'],
          ['Etimologik lug‘at', 'so‘zning kelib chiqishi', '«oy» + «tun» → oytun → oydin'],
          ['Frazeologik lug‘at', 'iboralar ma’nosi', '«oydinda oyog‘im qiladi»'],
        ],
      },
      memo: { e: '🔤', d: 'Lug‘atlarda so‘zlar alifbo tartibida joylashadi — shunda istalgan so‘zni tez topish mumkin.' },
    },
  ],

  'ot5-58': [
    {
      title: 'Batafsil: istak gapning ikki sharti',
      emoji: '🌠',
      rule: 'Istak gap ikki muhim belgiga ega: 1) istak-xohishni bildiradi; 2) kesimi -sa qo‘shimchasini oladi. Ikkalasi ham bajarilsagina gap istak gap bo‘ladi. Istak gaplar oxiriga nuqta qo‘yiladi.',
      compare: {
        plain: true,
        labels: ['Istak gap', 'Istak gap emas'],
        rows: [
          { bad: 'Qani edi katta kutubxonam bo‘lsa.', good: 'Uyga qaytishni istayman. (-sa yo‘q)' },
          { bad: 'Hamma sog‘-salomat bo‘lsa.', good: 'Kelsa, meni chaqiringlar. (istak yo‘q)' },
          { bad: 'Tezroq bahor kelsa.', good: 'Bahor kelishini kutyapman. (-sa yo‘q)' },
        ],
      },
    },
  ],

  'ot5-60': [
    {
      title: 'Batafsil: ko‘p so‘zli joy nomlari',
      emoji: '🗺️',
      rule: 'Viloyati, shahri, tumani, daryosi, okeani so‘zlari kichik harfda; davlat nomi yonidagi Respublikasi, Qirolligi bosh harfda yoziladi. Ikkinchi qismi atoqli ot bo‘lsa — ajratib, har biri bosh harf bilan; turdosh ot bo‘lsa — qo‘shib yoziladi. Materik, davlat, mintaqa nomlari ajratib, har bir qismi bosh harf bilan yoziladi.',
      compare: {
        rows: [
          { bad: 'Zomin Shahri', good: 'Zomin shahri', why: '«shahri» kichik harfda' },
          { bad: 'Turkiya respublikasi', good: 'Turkiya Respublikasi', why: 'davlat nomi yonida — bosh harf' },
          { bad: 'Katta farg‘ona', good: 'Katta Farg‘ona', why: '2-qism atoqli ot — ajratib, bosh harf' },
          { bad: 'Surxon daryo', good: 'Surxondaryo', why: '2-qism turdosh ot — qo‘shib' },
          { bad: 'Yaqin sharq', good: 'Yaqin Sharq', why: 'mintaqa — har bir qism bosh harf' },
          { bad: 'Hind Okeani', good: 'Hind okeani', why: '«okeani» kichik harfda' },
        ],
      },
    },
  ],
};
