/* 7-sinf Ona tili — III chorak (49–78-darslar) uchun batafsil tushuntirish slaydlari. */

export const OT7_CH3 = {
  'ot7-49': [
    {
      title: 'Batafsil: vergul qayerlarda qo‘yiladi?',
      emoji: '🔣',
      tree: {
        root: 'Vergul qo‘yiladigan o‘rinlar',
        branches: [
          { e: '🧷', t: 'Uyushiq bo‘laklar orasida', ex: ['Issiqlik, yorug‘lik, tovush — fizika hodisalari.'] },
          { e: '📣', t: 'Undalmadan keyin yoki oldin', ex: ['Bolalar, tajribani boshlaymiz.'] },
          { e: '💬', t: 'Kirish so‘zdan keyin', ex: ['Masalan, suv 100 darajada qaynaydi.'] },
          { e: '🔗', t: 'Qo‘shma gap qismlari orasida', ex: ['Havo isidi, muz eriy boshladi.'] },
          { e: '↔️', t: 'Zidlov bog‘lovchisi oldidan', ex: ['Temir og‘ir, ammo suvda kema suzadi.'] },
        ],
      },
    },
    {
      title: 'Kirish so‘zlar va vergul',
      emoji: '💬',
      sents: {
        items: [
          { s: '{Masalan,|misol keltirish} qora kiyim quyosh nurini ko‘proq yutadi.' },
          { s: '{Shubhasiz,|ishonch} fizika hayotimizni yengillashtiradi.' },
          { s: '{Birinchidan,|tartib} ishqalanish bo‘lmasa, yura olmas edik.' },
          { s: 'Oq kiyim, {aksincha,|qarshi qo‘yish} nurni qaytaradi.' },
          { s: '{Menimcha,|fikr manbai} eng qiziq fan — fizika.' },
        ],
      },
    },
  ],

  'ot7-50': [
    {
      title: 'Batafsil: ega va kesim orasida tire',
      emoji: '➖',
      rule: 'Ega va kesim ot yoki son bilan ifodalanib, kesimda bog‘lama (-dir) bo‘lmasa, ular orasiga tire qo‘yiladi. Kesim oldidan «bu», «mana» so‘zlari kelsa ham tire qo‘yiladi.',
      sents: {
        items: [
          { s: 'Fizika {—|ega ot, kesim ot} tabiat haqidagi fan.' },
          { s: 'Yorug‘lik tezligi {—|kesim son} sekundiga 300 ming kilometr.' },
          { s: 'Ishqalanish kuchi {—|tire} harakatga qarshilik.' },
          { s: 'Bilim olish {—|ega harakat nomi} kelajakka qadam.' },
        ],
      },
      memo: { e: '⚠️', t: 'Tire qo‘yilmaydi', d: 'Ega kishilik olmoshi bo‘lsa yoki kesimda «emas» kelsa: «Men o‘quvchiman.» «Fizika qiyin fan emas.»' },
    },
    {
      title: 'Ensiklopedik va izohli lug‘at farqi',
      emoji: '📚',
      compare: {
        plain: true,
        labels: ['Izohli lug‘at', 'Ensiklopedik lug‘at'],
        rows: [
          { bad: 'So‘zning ma’nosini izohlaydi.', good: 'Tushuncha, voqea, shaxs haqida keng ma’lumot beradi.' },
          { bad: 'Turkum, ko‘p ma’nolilik ko‘rsatiladi.', good: 'Sana, raqam, tarix, rasm bo‘ladi.' },
          { bad: 'Misol: «O‘zbek tilining izohli lug‘ati».', good: 'Misol: «O‘zbekiston milliy ensiklopediyasi».' },
        ],
      },
    },
  ],

  'ot7-51': [
    {
      title: 'Batafsil: umumlashtiruvchi so‘zdan keyin tire va ikki nuqta',
      emoji: '🧺',
      compare: {
        plain: true,
        labels: ['Umumlashtiruvchi so‘z oldin', 'Umumlashtiruvchi so‘z keyin'],
        rows: [
          { bad: 'Fizikada uch xil holat bor: qattiq, suyuq, gaz.', good: 'Qattiq, suyuq, gaz — moddaning uch holati.' },
          { bad: 'Everestda hamma narsa kerak: kislorod, kiyim, oziq.', good: 'Kislorod, kiyim, oziq — hammasi kerak.' },
        ],
      },
      memo: { e: '💡', d: 'Oldin kelsa — ikki nuqta (:). Keyin kelsa — tire (—).' },
    },
  ],

  'ot7-52': [
    {
      title: 'Batafsil: qisqartma so‘zlar turlari',
      emoji: '🔤',
      tree: {
        root: 'Qisqartma so‘zlar',
        branches: [
          { e: '🅰️', t: 'Bosh harflardan', d: 'Bosh harf bilan, nuqtasiz yoziladi.', ex: ['BMT', 'AQSH', 'O‘zR', 'YHXB'] },
          { e: '✂️', t: 'Bo‘g‘inlardan', d: 'Kichik harf bilan, bitta so‘z kabi.', ex: ['univermag', 'kolxoz'] },
          { e: '🧩', t: 'Aralash', ex: ['ToshDTU', 'SamDU'] },
          { e: '📏', t: 'Shartli qisqartma', d: 'Nuqta bilan yoki nuqtasiz.', ex: ['km, kg, sm', 'm-n (masalan)', 'y. (yil)'] },
        ],
      },
    },
    {
      title: 'Qisqartmaga qo‘shimcha qo‘shish',
      emoji: '✍️',
      rule: 'Bosh harflardan tuzilgan qisqartmaga qo‘shimcha chiziqcha bilan emas, to‘g‘ridan to‘g‘ri qo‘shib yoziladi: BMTga, AQSHda. Rusum nomlari qo‘shtirnoqsiz, bosh harf bilan yoziladi: Tesla, Chevrolet, BYD.',
      compare: {
        rows: [
          { bad: 'BMT-ga, AQSH-da', good: 'BMTga, AQSHda' },
          { bad: 'b.m.t.', good: 'BMT' },
          { bad: '«Tesla» rusumli', good: 'Tesla rusumli' },
          { bad: '100 km. yurdi', good: '100 km yurdi' },
        ],
      },
    },
  ],

  'ot7-53': [
    {
      title: 'Batafsil: belgili va belgisiz kelishik',
      emoji: '🏷️',
      rule: 'Qaratqich va tushum kelishiklari ba’zan qo‘shimchasiz (belgisiz) qo‘llanadi. Belgisiz shakl umumiy, noaniq narsani; belgili shakl aniq, ma’lum narsani bildiradi.',
      compare: {
        plain: true,
        labels: ['Belgisiz (umumiy)', 'Belgili (aniq)'],
        rows: [
          { bad: 'Akam mashina oldi.', good: 'Akam o‘sha mashinani oldi.' },
          { bad: 'Elektromobil akkumulyatori qimmat.', good: 'Bu elektromobilning akkumulyatori qimmat.' },
          { bad: 'Kitob o‘qiyapman.', good: 'Siz bergan kitobni o‘qiyapman.' },
        ],
      },
    },
    {
      title: 'Qachon albatta belgili bo‘ladi?',
      emoji: '❗',
      steps: [
        { e: '1', t: 'Atoqli ot', d: 'Toshkentni ko‘rdim (Toshkent ko‘rdim emas).' },
        { e: '2', t: 'Olmosh', d: 'Uni ko‘rdim, buning narxi.' },
        { e: '3', t: 'Egalik qo‘shimchali so‘z', d: 'Mashinamni yuvdim.' },
        { e: '4', t: 'Ko‘rsatish olmoshi bilan', d: 'Shu mashinani ol.' },
      ],
    },
  ],

  'ot7-54': [
    {
      title: 'Batafsil: kelishiklar jadvali',
      emoji: '📊',
      table: {
        head: ['Kelishik', 'Qo‘shimcha', 'So‘roq', 'Misol'],
        rows: [
          ['Bosh', '—', 'kim? nima?', 'mashina'],
          ['Qaratqich', '-ning', 'kimning? nimaning?', 'mashinaning'],
          ['Tushum', '-ni', 'kimni? nimani?', 'mashinani'],
          ['Jo‘nalish', '-ga (-ka, -qa)', 'kimga? nimaga? qayerga?', 'mashinaga'],
          ['O‘rin-payt', '-da', 'kimda? qayerda? qachon?', 'mashinada'],
          ['Chiqish', '-dan', 'kimdan? qayerdan?', 'mashinadan'],
        ],
      },
    },
    {
      title: 'Jo‘nalish kelishigi: -ga, -ka, -qa',
      emoji: '✍️',
      rule: 'K bilan tugagan so‘zga -ka, q bilan tugagan so‘zga -qa qo‘shiladi. G bilan tugagan so‘zga -ka, g‘ bilan tugagan so‘zga -qa qo‘shiladi, o‘zakdagi undosh yozuvda saqlanadi: tog‘ — tog‘qa, barg — bargka.',
      compare: {
        rows: [
          { bad: 'yurakga', good: 'yurakka' },
          { bad: 'qishloqga', good: 'qishloqqa' },
          { bad: 'tog‘ga', good: 'tog‘qa' },
          { bad: 'bargga', good: 'bargka' },
          { bad: 'chekga', good: 'chekka' },
        ],
      },
    },
  ],

  'ot7-55': [
    {
      title: 'Batafsil: grafikni tasvirlovchi so‘zlar',
      emoji: '📈',
      compare: {
        plain: true,
        labels: ['O‘sish', 'Kamayish'],
        rows: [
          { bad: 'oshdi, ko‘paydi, o‘sdi', good: 'kamaydi, pasaydi, qisqardi' },
          { bad: 'keskin oshdi', good: 'keskin tushib ketdi' },
          { bad: 'asta-sekin ko‘tarildi', good: 'asta-sekin pasaydi' },
          { bad: 'eng yuqori nuqtaga yetdi', good: 'eng past darajaga tushdi' },
        ],
      },
      memo: { e: '💡', d: 'O‘zgarmagan holat uchun: barqaror qoldi, o‘zgarmadi, bir xil darajada saqlandi.' },
    },
  ],

  'ot7-56': [
    {
      title: 'Kelishik xatolarini tuzatamiz',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: 'Mashina garajga turibdi.', good: 'Mashina garajda turibdi.', why: 'Qayerda? — o‘rin-payt.' },
          { bad: 'Men senga qo‘rqmayman.', good: 'Men sendan qo‘rqmayman.', why: 'Qo‘rqmoq — chiqish kelishigi bilan.' },
          { bad: 'Ukam mashinaning yuvdi.', good: 'Ukam mashinani yuvdi.', why: 'Nimani? — tushum.' },
          { bad: 'Toshkent keldik.', good: 'Toshkentga keldik.', why: 'Qayerga? — jo‘nalish.' },
        ],
      },
    },
  ],

  'ot7-57': [
    {
      title: 'Matnni davom ettirish sirlari',
      emoji: '🖋️',
      steps: [
        { e: '1', t: 'Qahramonni saqlang', d: 'Ism, xarakter, joy o‘zgarmasin.' },
        { e: '2', t: 'Zamonni saqlang', d: 'Boshlanma o‘tgan zamonda bo‘lsa, davomi ham o‘tgan zamonda.' },
        { e: '3', t: 'Voqea rivoji', d: 'Muammo — harakat — yechim.' },
        { e: '4', t: 'Yakun', d: 'Xulosa yoki kutilmagan tugash.' },
      ],
    },
  ],

  'ot7-58': [
    {
      title: 'Batafsil: so‘z urg‘usi va gap urg‘usi',
      emoji: '🎤',
      compare: {
        plain: true,
        labels: ['So‘z urg‘usi', 'Gap (mantiqiy) urg‘usi'],
        rows: [
          { bad: 'Bitta bo‘g‘inning kuchli aytilishi.', good: 'Gapdagi eng muhim so‘zning ajratib aytilishi.' },
          { bad: 'O‘zbekchada ko‘pincha oxirgi bo‘g‘inda: kitob, maktab.', good: 'Odatda kesim oldidagi so‘zga tushadi.' },
          { bad: 'Ma’noni farqlaydi: olma (meva, urg‘u oxirida) — olma (olmang, urg‘u boshida).', good: 'Fikr ma’nosini o‘zgartiradi.' },
        ],
      },
    },
    {
      title: 'Bitta gap — to‘rt xil ma’no',
      emoji: '🔁',
      sents: {
        items: [
          { s: '{Hasan|kim? — Hasan, boshqa emas} ertaga doskaga chiqadi.' },
          { s: 'Hasan {ertaga|qachon? — ertaga, bugun emas} doskaga chiqadi.' },
          { s: 'Hasan ertaga {doskaga|qayerga? — doskaga} chiqadi.' },
          { s: 'Hasan ertaga doskaga {chiqadi|albatta chiqadi}.' },
        ],
      },
    },
  ],

  'ot7-59': [
    {
      title: 'Batafsil: nutq tuzilishi',
      emoji: '🗣️',
      tree: {
        root: 'Omma oldida nutq',
        branches: [
          { e: '👋', t: 'Kirish', d: 'Salom, murojaat, mavzuni e’lon qilish.', ex: ['Hurmatli ustozlar, aziz do‘stlar!'] },
          { e: '🧱', t: 'Asosiy qism', d: '2–3 ta asosiy fikr va dalil.', ex: ['Birinchidan…', 'Masalan…'] },
          { e: '🎯', t: 'Xulosa', d: 'Fikrni yakunlash, minnatdorchilik.', ex: ['E’tiboringiz uchun rahmat!'] },
        ],
      },
    },
  ],

  'ot7-60': [
    {
      title: 'Batafsil: egalik qo‘shimchalari jadvali',
      emoji: '📊',
      table: {
        head: ['Shaxs', 'Unli bilan tugagan', 'Undosh bilan tugagan'],
        rows: [
          ['I shaxs birlik', 'ona-m', 'kitob-im'],
          ['II shaxs birlik', 'ona-ng', 'kitob-ing'],
          ['III shaxs birlik', 'ona-si', 'kitob-i'],
          ['I shaxs ko‘plik', 'ona-miz', 'kitob-imiz'],
          ['II shaxs ko‘plik', 'ona-ngiz', 'kitob-ingiz'],
          ['III shaxs ko‘plik', 'ona-lari', 'kitob-lari'],
        ],
      },
    },
    {
      title: 'Egalik qo‘shilganda o‘zgarishlar',
      emoji: '🔁',
      compare: {
        rows: [
          { bad: 'yuraki', good: 'yuragi', why: 'k → g' },
          { bad: 'qishloqi', good: 'qishlog‘i', why: 'q → g‘' },
          { bad: 'og‘izi', good: 'og‘zi', why: 'i tushadi' },
          { bad: 'shahari', good: 'shahri', why: 'a tushadi' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bir bo‘g‘inli so‘zlarda va ko‘pchilik olinma so‘zlarda k, q o‘zgarmaydi: ko‘k — ko‘ki, huquq — huquqi, ishtirok — ishtiroki.' },
    },
  ],

  'ot7-61': [
    {
      title: 'Batafsil: fakt va fikrni farqlash',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Fakt (tekshirsa bo‘ladi)', 'Fikr (shaxsiy qarash)'],
        rows: [
          { bad: 'Sinfimizda 30 o‘quvchi bor.', good: 'Sinfimiz maktabdagi eng ahil sinf.' },
          { bad: 'Nutq 5 daqiqa davom etdi.', good: 'Nutq juda qiziqarli bo‘ldi.' },
          { bad: 'Hasan uch marta to‘xtab qoldi.', good: 'Hasan hayajonlandi, shekilli.' },
        ],
      },
      memo: { e: '💡', d: 'Fikrni fakt bilan asoslang: «Menimcha, …, chunki …». «Masalan, …».' },
    },
  ],

  'ot7-62': [
    {
      title: 'Batafsil: uslublar farqi',
      emoji: '🎨',
      table: {
        head: ['Uslub', 'Qayerda?', 'Belgilari'],
        rows: [
          ['So‘zlashuv', 'kundalik suhbat', 'erkin, qisqa, his-hayajonli'],
          ['Badiiy', 'hikoya, she’r, roman', 'tasvir, o‘xshatish, ko‘chma ma’no'],
          ['Ilmiy', 'darslik, maqola', 'atama, aniqlik, dalil'],
          ['Rasmiy', 'hujjat, qonun, ariza', 'qolip iboralar, aniq, qisqa'],
          ['Publitsistik', 'gazeta, nutq, blog', 'ta’sirchan, chaqiriq'],
        ],
      },
    },
    {
      title: 'Bitta voqea — ikki uslubda',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['Ilmiy', 'Badiiy'],
        rows: [
          { bad: 'Kuz faslida daraxt barglari xlorofill kamayishi sababli sarg‘ayadi.', good: 'Kuz kelib, daraxtlar oltin libos kiydi.' },
          { bad: 'Yomg‘ir — bulutdan tushadigan suv tomchilari.', good: 'Osmon ko‘z yoshlarini to‘kdi.' },
        ],
      },
    },
  ],

  'ot7-63': [
    {
      title: 'Batafsil: o‘xshatish vositalari',
      emoji: '🪞',
      sents: {
        items: [
          { s: 'Xona {xuddi|o‘xshatish so‘zi} kichik muzey{dek|-dek} jimjit edi.' },
          { s: 'Adibning ko‘zlari cho‘g‘{day|-day} yonardi.' },
          { s: 'Qog‘ozlar qor {kabi|ko‘makchi} oppoq.' },
          { s: 'U {go‘yo|o‘xshatish so‘zi} o‘tmishga qaytgandek bo‘ldi.' },
          { s: 'Qalam {singari|ko‘makchi} ingichka barmoqlar.' },
        ],
      },
    },
  ],

  'ot7-64': [
    {
      title: 'Batafsil: shakldosh so‘zlarni farqlash',
      emoji: '👯',
      sents: {
        items: [
          { s: 'Bahorda bog‘da {o‘t|maysa} ko‘kardi.' },
          { s: 'Gulxanda {o‘t|olov} yondi.' },
          { s: 'Ko‘chadan ehtiyot bo‘lib {o‘t|fe’l: kesib o‘tmoq}.' },
          { s: 'Dalada {qo‘y|hayvon} o‘tlayapti.' },
          { s: 'Kitobni stolga {qo‘y|fe’l}.' },
          { s: 'Bog‘da {tut|daraxt} pishdi.' },
          { s: 'Qo‘limni mahkam {tut|fe’l}.' },
        ],
      },
    },
  ],

  'ot7-65': [
    {
      title: 'Batafsil: undalma va tinish belgilari',
      emoji: '📣',
      rule: 'Nutq qaratilgan shaxs yoki narsani bildiruvchi so‘z undalma deyiladi. Gap boshida kelsa, undan keyin vergul yoki undov; o‘rtada kelsa, ikki tomonidan vergul; oxirida kelsa, oldidan vergul qo‘yiladi.',
      sents: {
        items: [
          { s: '{Bolam,|gap boshida} sen nega bunday qilding?' },
          { s: 'Ayt-chi, {o‘g‘lim,|gap o‘rtasida} kimdan o‘rganding?' },
          { s: 'Rostini ayt, {bolajonim|gap oxirida}.' },
          { s: '{Onajon!|undov bilan} Kechiring meni!' },
        ],
      },
      memo: { e: '💡', d: 'Undalma ega emas! «Onam keldi» — ega; «Onajon, keling» — undalma.' },
    },
  ],

  'ot7-66': [
    {
      title: 'Batafsil: ibora va erkin birikma',
      emoji: '🗝️',
      compare: {
        plain: true,
        labels: ['Erkin birikma (o‘z ma’no)', 'Ibora (ko‘chma ma’no)'],
        rows: [
          { bad: 'Qo‘lini yuvdi. (suv bilan)', good: 'Qo‘lini yuvib, qo‘ltiqqa urdi. (umidini uzdi)' },
          { bad: 'Og‘zini ochdi. (tish ko‘rsatdi)', good: 'Og‘zi ochilib qoldi. (hayron bo‘ldi)' },
          { bad: 'Boshini ko‘tardi.', good: 'Boshi osmonga yetdi. (juda xursand bo‘ldi)' },
          { bad: 'Qulog‘ini yopdi.', good: 'Quloq solmadi. (e’tibor bermadi)' },
        ],
      },
    },
  ],

  'ot7-67': [
    {
      title: 'Hikoya qismlari',
      emoji: '📖',
      steps: [
        { e: '🎬', t: 'Ekspozitsiya', d: 'Qahramon, joy, vaqt bilan tanishtirish.' },
        { e: '⚡', t: 'Tugun', d: 'Voqeani boshlab beruvchi muammo.' },
        { e: '📈', t: 'Voqea rivoji', d: 'Qahramon harakatlari.' },
        { e: '🔝', t: 'Kulminatsiya', d: 'Eng keskin nuqta.' },
        { e: '🏁', t: 'Yechim', d: 'Muammo hal bo‘ladi, xulosa.' },
      ],
    },
  ],

  'ot7-68': [
    {
      title: 'Batafsil: nom qo‘yish usullari',
      emoji: '🏷️',
      tree: {
        root: 'Narsa nomi qanday paydo bo‘ladi?',
        branches: [
          { e: '🔊', t: 'Ovoziga qarab', ex: ['dron (ari g‘uvillashi)', 'kakku', 'chigirtka'] },
          { e: '🎨', t: 'Ko‘rinishiga qarab', ex: ['Oqbo‘yin', 'qizilishton', 'ko‘knori'] },
          { e: '🛠️', t: 'Vazifasiga qarab', ex: ['changyutgich', 'sovutgich', 'kirmashina'] },
          { e: '👤', t: 'Shaxs nomidan', ex: ['volt', 'amper', 'Nyuton'] },
        ],
      },
    },
  ],

  'ot7-69': [
    {
      title: 'Batafsil: tarixiy yodgorlik nomlari imlosi',
      emoji: '🏛️',
      rule: 'Me’moriy yodgorlik, masjid, madrasa nomlari bosh harf bilan yoziladi; turdosh so‘z (madrasa, minora, masjid) kichik harf bilan yoziladi: Muhammad Aminxon madrasasi, Kalta minor, Ichan qal’a.',
      compare: {
        rows: [
          { bad: 'Ichan Qal’a', good: 'Ichan qal’a' },
          { bad: 'kalta minor', good: 'Kalta minor' },
          { bad: 'Juma Masjidi', good: 'Juma masjidi' },
          { bad: 'Islomxo‘ja Minorasi', good: 'Islomxo‘ja minorasi' },
        ],
      },
    },
  ],

  'ot7-70': [
    {
      title: 'Batafsil: -lar ning ma’nolari',
      emoji: '🔁',
      table: {
        head: ['Ma’no', 'Misol'],
        rows: [
          ['Ko‘plik', 'Muzeylar ochildi.'],
          ['Hurmat', 'Dadamlar kelyaptilar.'],
          ['Taxmin', 'Soat beshlarda keldi.'],
          ['Kuchaytirish, mubolag‘a', 'Qorlar yog‘di, sovuqlar tushdi.'],
          ['Oila, guruh', 'Saidalar bizga kelishdi.'],
          ['Kinoya', 'Kattalar gapiryaptilar-da!'],
        ],
      },
    },
  ],

  'ot7-71': [
    {
      title: 'Batafsil: so‘rovnoma natijasi tili',
      emoji: '📊',
      sents: {
        items: [
          { s: '{So‘rovnomada|kirish} 30 nafar o‘quvchi qatnashdi.' },
          { s: 'Ularning {yarmidan ko‘pi|miqdor} Xivani ko‘rmagan.' },
          { s: '{Eng ko‘p|ustun ko‘rsatkich} ovoz Samarqandga berildi.' },
          { s: '{Faqat|chegaralash} 5 nafari Ichan qal’ani ko‘rgan.' },
          { s: '{Natijalardan ko‘rinadiki,|xulosa} sayohatga qiziqish katta.' },
        ],
      },
    },
  ],

  'ot7-72': [
    {
      title: 'Batafsil: qo‘shma so‘zlar imlosi',
      emoji: '🔗',
      rule: 'Bir tushunchani ifodalab, yangi ma’no hosil qilgan qo‘shma otlar qo‘shib yoziladi: temiryo‘l, toshbaqa, oshqozon. Ikki so‘zning oddiy birikmasi ajratib yoziladi: temir eshik, tosh yo‘l.',
      compare: {
        rows: [
          { bad: 'temir yo‘l (transport)', good: 'temiryo‘l' },
          { bad: 'yo‘lharakati qoidasi', good: 'yo‘l harakati qoidasi', why: 'Birikma — ajratib.' },
          { bad: 'bel bog‘', good: 'belbog‘' },
          { bad: 'tez yurar poyezd', good: 'tezyurar poyezd' },
        ],
      },
    },
  ],

  'ot7-73': [
    {
      title: 'Batafsil: o‘zlashma so‘zlar imlosi',
      emoji: '🌍',
      compare: {
        rows: [
          { bad: 'vagzal, vokzol', good: 'vokzal' },
          { bad: 'paravoz, poyiz', good: 'parovoz, poyezd' },
          { bad: 'lakomativ', good: 'lokomotiv' },
          { bad: 'chipta / bilet', good: 'chipta', why: 'O‘zbekcha muqobil afzal.' },
          { bad: 'perron, platforma', good: 'perron (platforma)' },
        ],
      },
    },
  ],

  'ot7-74': [
    {
      title: 'Batafsil: murojaat matni',
      emoji: '✉️',
      steps: [
        { e: '1', t: 'Murojaat', d: 'Aziz kitobxon! Hurmatli tengdoshlar!' },
        { e: '2', t: 'O‘zini tanishtirish', d: 'Kim, qayerdan, nima qiladi.' },
        { e: '3', t: 'Asosiy fikr', d: 'Nima demoqchi, nimaga chaqiradi.' },
        { e: '4', t: 'Yakun', d: 'Tilak, chaqiriq, minnatdorlik.' },
      ],
    },
  ],

  'ot7-75': [
    {
      title: 'Batafsil: qo‘shaloq tinish belgilari',
      emoji: '🔣',
      table: {
        head: ['Belgilar', 'Qachon?', 'Misol'],
        rows: [
          ['?!', 'so‘roq + hayajon', 'Poyezd ketib qoldimi?!'],
          ['!..', 'hayajonli, tugallanmagan', 'Ehtiyot bo‘ling!..'],
          ['?..', 'so‘roq, o‘ylanish', 'Endi nima qilamiz?..'],
          ['», —', 'ko‘chirma gapdan keyin', '«Shoshiling», — dedi operator.'],
          ['«…!» —', 'undovli ko‘chirma', '«To‘xtang!» — deb qichqirdi.'],
        ],
      },
    },
  ],

  'ot7-76': [
    {
      title: 'Batafsil: paronimlar',
      emoji: '⚖️',
      rule: 'Talaffuzi o‘xshash, ammo ma’nosi farqli so‘zlar paronimlar deyiladi. Ularni adashtirish nutqda xatoga olib keladi.',
      compare: {
        plain: true,
        labels: ['So‘z', 'Ma’nosi'],
        rows: [
          { bad: 'yonilg‘i', good: 'yonadigan modda (benzin, gaz)' },
          { bad: 'yoqilg‘i', good: 'yoqish uchun ishlatiladigan narsa (o‘tin, ko‘mir)' },
          { bad: 'voha', good: 'cho‘l ichidagi suvli, ko‘kalamzor joy' },
          { bad: 'vodiy', good: 'tog‘lar orasidagi tekislik' },
          { bad: 'asir / asr', good: 'tutqun / yuz yil' },
        ],
      },
    },
  ],

  'ot7-77': [
    {
      title: 'III chorak qoidalari — bir sahifada',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Asosiy qoida', 'Misol'],
        rows: [
          ['Vergul', 'uyushiq, undalma, kirish so‘z', 'Masalan, …'],
          ['Tire', 'ega va kesim ot bilan', 'Fizika — fan.'],
          ['Qisqartma', 'bosh harf, qo‘shimcha qo‘shib', 'BMTga'],
          ['Kelishik', 'belgili va belgisiz', 'kitob o‘qidi / kitobni o‘qidi'],
          ['Egalik', 'k → g, q → g‘, unli tushishi', 'yuragi, og‘zi'],
          ['Uslublar', 'so‘zlashuv, badiiy, ilmiy, rasmiy, publitsistik', '—'],
          ['-lar', 'ko‘plik, hurmat, taxmin', 'beshlarda'],
          ['Qo‘shaloq belgi', '?!  !..  ?..', 'Ketdimi?!'],
        ],
      },
    },
  ],

  'ot7-78': [
    {
      title: 'Xatoni toping va tuzating',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: 'Qishloqga bordik.', good: 'Qishloqqa bordik.' },
          { bad: 'BMT-ga a’zo.', good: 'BMTga a’zo.' },
          { bad: 'Fizika bu fan.', good: 'Fizika — bu fan.' },
          { bad: 'Bolalar keling!', good: 'Bolalar, keling!' },
          { bad: 'Uning yuraki keng.', good: 'Uning yuragi keng.' },
        ],
      },
    },
  ],
};
