/* 7-sinf Ona tili — I chorak (1–27-darslar) uchun batafsil tushuntirish slaydlari.
   Darslik qoidalari to‘liq, ko‘p gap misollari bilan. Har bir dars oxiriga qo‘shiladi. */

export const OT7_CH1 = {
  'ot7-1': [
    {
      title: 'Batafsil: qo‘shtirnoq bilan yoziladigan nomlar',
      emoji: '📌',
      rule: 'Ijtimoiy tarmoq, sayt, gazeta-jurnal, kitob, film, korxona va tashkilot nomlari qo‘shtirnoq ichida yoziladi va birinchi so‘zi bosh harf bilan boshlanadi. Qo‘shimcha qo‘shtirnoqdan keyin yoziladi.',
      compare: {
        rows: [
          { bad: 'telegramda yozishdim', good: '«Telegram»da yozishdim', why: 'Qo‘shimcha qo‘shtirnoqdan tashqarida.' },
          { bad: '«Telegramda» yozishdim', good: '«Telegram»da yozishdim', why: 'Qo‘shimcha nom ichiga kirmaydi.' },
          { bad: 'o‘tkan kunlar romanini o‘qidim', good: '«O‘tkan kunlar» romanini o‘qidim', why: 'Asar nomi — bosh harf va qo‘shtirnoq.' },
          { bad: '«Yangi O‘zbekiston» Gazetasi', good: '«Yangi O‘zbekiston» gazetasi', why: 'Turdosh so‘z (gazeta) kichik harf bilan.' },
        ],
      },
    },
    {
      title: 'Yozishmada tinish belgilari',
      emoji: '💬',
      text: 'Qisqa xabarda ham gap tinish belgisi bilan tugaydi. Murojaat (undalma) vergul bilan ajratiladi.',
      sents: {
        items: [
          { s: '{Assalomu alaykum,|salomlashuv + vergul} {Dilnoza opa|undalma}!', d: 'Undalma gap boshida yoki oxirida bo‘lsa, vergul yoki undov bilan ajratiladi.' },
          { s: 'Kitobingiz bormi{?|so‘roq gap}', d: 'So‘roq gap oxirida — so‘roq belgisi.' },
          { s: '{Rahmat|minnatdorlik}, ertaga olib boraman{.|darak gap}' },
          { s: 'Uzr, {Sardor|undalma}, kechikib javob yozyapman.' },
        ],
      },
      memo: { e: '💡', t: 'Esda tuting', d: '«Slm», «rmt», «ok» kabi qisqartmalar rasmiy yozishmada ishlatilmaydi: salom, rahmat, xo‘p.' },
    },
  ],

  'ot7-2': [
    {
      title: 'Batafsil: ko‘p nuqta qayerda qo‘yiladi?',
      emoji: '⋯',
      rule: 'Ko‘p nuqta (…) fikr tugallanmaganda, so‘zlovchi to‘xtalib qolganda, hayajon yoki o‘ylanib qolishni ko‘rsatishda hamda ko‘chirmaning bir qismi tushirib qoldirilganda qo‘yiladi.',
      tree: {
        root: 'Ko‘p nuqta',
        branches: [
          { e: '🤔', t: 'Fikr tugallanmagan', ex: ['Aytmoqchi edim-u…', 'Agar vaqtida kelganingda edi…'] },
          { e: '😮', t: 'Hayajon, ikkilanish', ex: ['Men… men bilmabman.', 'Bu… haqiqatmi?'] },
          { e: '✂️', t: 'Parcha tushirilgan', ex: ['«…so‘zning ham uvoli bor»', 'Ro‘yxat: olma, nok, uzum…'] },
        ],
      },
    },
    {
      title: 'So‘zning ko‘chma ma’nosi',
      emoji: '🔀',
      text: '«Tilning suyagi yo‘q» degani — til o‘ylamay har qanday so‘zni aytib yuborishi mumkin. Ko‘chma ma’noda so‘z o‘z ma’nosidan boshqa narsaga nisbatan qo‘llanadi.',
      compare: {
        plain: true,
        labels: ['O‘z ma’nosi', 'Ko‘chma ma’nosi'],
        rows: [
          { bad: 'Nonning uvoli — isrof qilingan non.', good: 'So‘z uvoli — behuda aytilgan so‘z.' },
          { bad: 'Achchiq qalampir.', good: 'Achchiq gap (og‘ir botadigan so‘z).' },
          { bad: 'Shirin qovun.', good: 'Shirin so‘z (yoqimli gap).' },
          { bad: 'Qattiq tosh.', good: 'Qattiq odam (ko‘ngli qattiq).' },
        ],
      },
    },
  ],

  'ot7-3': [
    {
      title: 'Batafsil: olinma so‘zlarni to‘g‘ri yozamiz',
      emoji: '🌍',
      rule: 'Rus tili va u orqali Yevropa tillaridan kirgan so‘zlar odatda asliga yaqin yoziladi: texnologiya, informatsiya, algoritm. Ularda ts, ye, yo kabi harf birikmalari saqlanadi.',
      compare: {
        rows: [
          { bad: 'texnalogiya', good: 'texnologiya' },
          { bad: 'algaritm', good: 'algoritm' },
          { bad: 'informasiya', good: 'informatsiya', why: 'ts harf birikmasi.' },
          { bad: 'robat', good: 'robot' },
          { bad: 'internit', good: 'internet' },
          { bad: 'inteliktual', good: 'intellektual', why: 'Ikkita l saqlanadi.' },
        ],
      },
    },
    {
      title: 'Sun’iy intellekt haqida gaplar',
      emoji: '🤖',
      text: 'Matn mavzusiga oid gaplarda olinma so‘zlarni topamiz:',
      sents: {
        items: [
          { s: '{Sun’iy intellekt|arabcha + lotincha} murakkab {masala|arabcha}larni yecha oladi.' },
          { s: '{Kompyuter|inglizcha} {dastur|forscha}lari tobora aqlli bo‘lib bormoqda.' },
          { s: 'Kelajakda {robot|olinma}lar ko‘p ishni bajaradi, ammo insonning {ijodi|arabcha} o‘rnini bosa olmaydi.' },
        ],
      },
      memo: { e: '💡', d: 'Tilimizda arab, fors, rus va Yevropa tillaridan kirgan so‘zlar ko‘p. Ular tilimizni boyitadi, lekin o‘zbekcha muqobili bor bo‘lsa, o‘shani tanlagan ma’qul.' },
    },
  ],

  'ot7-4': [
    {
      title: 'Batafsil: mustaqil va yordamchi so‘zlar',
      emoji: '🗂️',
      text: '6-sinfda so‘z turkumlarini o‘rgangansiz. Ular ikki katta guruhga bo‘linadi.',
      tree: {
        root: 'So‘z turkumlari',
        branches: [
          { e: '🧱', t: 'Mustaqil so‘zlar', d: 'Lug‘aviy ma’noga ega, so‘roqqa javob beradi, gap bo‘lagi bo‘ladi.', ex: ['ot — kim? nima?', 'sifat — qanday?', 'son — nechta? nechanchi?', 'olmosh', 'fe’l — nima qildi?', 'ravish — qanday? qachon?'] },
          { e: '🔧', t: 'Yordamchi so‘zlar', d: 'Mustaqil ma’nosi yo‘q, so‘z va gaplarni bog‘laydi yoki qo‘shimcha ma’no beradi.', ex: ['ko‘makchi: uchun, bilan', 'bog‘lovchi: va, ammo', 'yuklama: faqat, -mi'] },
          { e: '🎭', t: 'Alohida guruh', ex: ['undov: voy, obbo', 'taqlid: taq-tuq, g‘arch', 'modal: albatta, balki'] },
        ],
      },
    },
    {
      title: 'Gapda turkumni aniqlaymiz',
      emoji: '🎯',
      sents: {
        items: [
          { s: '{Ijtimoiy|sifat} {tarmoq|ot} {bizga|olmosh} {ko‘p|ravish} {foyda|ot} {keltiradi|fe’l}.' },
          { s: '{Uch|son} {do‘st|ot} {«Facebook»da|ot} {guruh|ot} {ochdi|fe’l}.' },
          { s: '{Lekin|bog‘lovchi} {vaqt|ot} {uchun|ko‘makchi} {ehtiyot|ot} {bo‘lish|fe’l} {kerak|modal}.' },
        ],
      },
    },
  ],

  'ot7-5': [
    {
      title: 'Batafsil: munosabat shakllari jadvali',
      emoji: '📊',
      text: 'Kesim vazifasidagi fe’l so‘zlovchining munosabatini quyidagi shakllar orqali bildiradi:',
      table: {
        head: ['Shakl', 'Qo‘shimcha', 'Misol', 'Ma’nosi'],
        rows: [
          ['Buyruq-istak', '-ay, -ylik, -sin, -ing', 'boray, boraylik, borsin, boring', 'buyruq, istak, iltimos'],
          ['Shart-istak', '-sa', 'borsa, borsam', 'shart yoki orzu'],
          ['O‘tgan zamon', '-di, -gan, -(i)b', 'bordi, borgan, boribdi', 'bajarilgan ish'],
          ['Hozirgi zamon', '-yap, -moqda', 'boryapti, bormoqda', 'hozir bajarilayotgan'],
          ['Kelasi zamon', '-a, -y, -moqchi', 'boradi, bormoqchi', 'bajariladigan, niyat'],
        ],
      },
    },
    {
      title: 'Bir fe’l — besh xil munosabat',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Sportchi Vatan dovrug‘ini dunyoga {yoydi|o‘tgan zamon}.' },
          { s: 'Sportchi Vatan dovrug‘ini dunyoga {yoymoqda|hozirgi zamon}.' },
          { s: 'Sportchi Vatan dovrug‘ini dunyoga {yoyadi|kelasi zamon}.' },
          { s: 'Sportchi Vatan dovrug‘ini dunyoga {yoysin|buyruq-istak}.' },
          { s: 'Qani edi, sportchi Vatan dovrug‘ini dunyoga {yoysa|shart-istak}.' },
        ],
      },
      memo: { e: '💡', d: 'Ko‘rsatkichsiz shakl (yugur, tanla) — II shaxs birlikdagi buyruq: «Tezroq yugur!»' },
    },
  ],

  'ot7-6': [
    {
      title: 'Batafsil: shakldosh so‘zlar',
      emoji: '👯',
      rule: 'Talaffuzi va yozilishi bir xil, ammo ma’nolari o‘zaro bog‘liq bo‘lmagan so‘zlar shakldosh (omonim) so‘zlar deyiladi.',
      compare: {
        plain: true,
        labels: ['1-ma’no', '2-ma’no'],
        rows: [
          { bad: 'Yosh bola (ot/sifat: yoshi kichik)', good: 'Ko‘zidan yosh oqdi (ot: ko‘z suvi)' },
          { bad: 'Til — og‘izdagi a’zo', good: 'Ona tili — muloqot vositasi (ko‘p ma’noli)' },
          { bad: 'O‘ch — qasos', good: 'O‘ch — sevimli, ishqiboz (o‘chi kitobga)' },
          { bad: 'Ort — orqa tomon', good: 'Ort — ko‘paymoq (narx ortdi)' },
          { bad: 'Dunyo — olam', good: 'Dunyo — boylik (dunyo yig‘moq)' },
        ],
      },
    },
    {
      title: 'Ko‘p ma’nolilik va shakldoshlik farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ko‘p ma’noli so‘z', 'Shakldosh so‘zlar'],
        rows: [
          { bad: 'Ma’nolar o‘zaro bog‘liq: qo‘l (a’zo) — qo‘l (yozuv: qo‘li chiroyli)', good: 'Ma’nolar bog‘liq emas: o‘t (olov) — o‘t (maysa) — o‘t (o‘tmoq fe’li)' },
          { bad: 'Lug‘atda bitta so‘z, raqamli ma’nolar', good: 'Lug‘atda alohida so‘zlar: o‘t I, o‘t II' },
        ],
      },
    },
  ],

  'ot7-7': [
    {
      title: 'Batafsil: qachon tovush almashadi?',
      emoji: '🔁',
      text: 'Ko‘p hollarda so‘z oxiridagi unli qo‘shimcha ta’sirida o‘zgaradi. Bu o‘zgarish yozuvda ham aks etadi.',
      morph: {
        items: [
          { parts: [{ t: 'qayna', c: 'blue' }, { t: '+ q', c: 'rose' }], eq: 'qaynoq', d: 'a → o' },
          { parts: [{ t: 'o‘qi', c: 'blue' }, { t: '+ uvchi', c: 'rose' }], eq: 'o‘quvchi', d: 'i tushdi' },
          { parts: [{ t: 'ach', c: 'blue' }, { t: '+ iq', c: 'rose' }], eq: 'achchiq', d: 'ch ortdi' },
          { parts: [{ t: 'tara', c: 'blue' }, { t: '+ q', c: 'rose' }], eq: 'taroq', d: 'a → o' },
        ],
      },
    },
    {
      title: 'Tovush tushishi: og‘zaki va yozma nutq',
      emoji: '➖',
      rule: 'Ba’zi so‘zlarda egalik yoki fe’l yasovchi qo‘shimcha qo‘shilganda o‘zakdagi ikkinchi bo‘g‘in unlisi tushadi va bu yozuvda ham aks etadi: og‘iz — og‘zi, burun — burni, singil — singlisi, o‘g‘il — o‘g‘li.',
      compare: {
        rows: [
          { bad: 'og‘izi', good: 'og‘zi' },
          { bad: 'buruni', good: 'burni' },
          { bad: 'o‘g‘ili', good: 'o‘g‘li' },
          { bad: 'qayirildi', good: 'qayrildi' },
          { bad: 'ikki alasi', good: 'ikkalasi' },
        ],
      },
      memo: { e: '🗣️', d: 'Faqat og‘zaki nutqdagi qisqarish yozuvda aks etmaydi: «kelvoman» emas — «kelyapman», «boraman-da» emas — «boraman».' },
    },
  ],

  'ot7-8': [
    {
      title: 'Batafsil: olinma so‘zlar qayerdan kelgan?',
      emoji: '🧭',
      tree: {
        root: 'O‘zbek tilidagi olinma so‘zlar',
        branches: [
          { e: '🕌', t: 'Arab tilidan', ex: ['kitob', 'maktab', 'ilm', 'qalam', 'adabiyot', 'tarix'] },
          { e: '🌷', t: 'Fors-tojik tilidan', ex: ['daraxt', 'shahar', 'dasturxon', 'gul', 'oftob', 'non'] },
          { e: '🏛️', t: 'Rus va Yevropa tillaridan', ex: ['avtobus', 'kompyuter', 'televizor', 'futbol', 'sport', 'muzey'] },
        ],
      },
    },
    {
      title: 'Olinma so‘z qanday tanilsa bo‘ladi?',
      emoji: '🔍',
      cards: [
        { e: '’', t: 'Tutuq belgisi', d: 'Arabcha so‘zlarda ko‘p: ta’lim, san’at, mo‘’jiza.' },
        { e: '🔤', t: 'ts, ye, yo harflari', d: 'Ruscha-yevropacha: sirk, aktsiya, yolka.' },
        { e: '👂', t: 'Bir so‘zda ikki undosh boshlanishi', d: 'sport, stol, plan — o‘zbekcha so‘zlar bunday boshlanmaydi.' },
        { e: '🎵', t: 'f, h tovushlari', d: 'fan, hayot — ko‘pincha arab-fors so‘zlari.' },
      ],
    },
  ],

  'ot7-9': [
    {
      title: 'Diktantdan oldin takrorlaymiz',
      emoji: '🧠',
      tree: {
        root: '1-BSB uchun qoidalar',
        branches: [
          { e: '📌', t: 'Qo‘shtirnoq', d: 'Tarmoq, asar, tashkilot nomlari: «Telegram»da.' },
          { e: '🧭', t: 'Munosabat shakli', d: 'Zamon, shaxs-son, -sa: keldi, kelsin, kelsa.' },
          { e: '🔊', t: 'Tovush hodisalari', d: 'qaynoq, o‘g‘li, shunday.' },
          { e: '🌍', t: 'Olinma so‘z', d: 'texnologiya, informatsiya, ta’lim.' },
        ],
      },
    },
  ],

  'ot7-10': [
    {
      title: 'Batafsil: sabab va oqibatni bog‘lovchi vositalar',
      emoji: '⛓️',
      text: 'Audiomatndagi voqealar zanjirini to‘g‘ri bayon qilish uchun sabab-natija vositalaridan foydalanamiz.',
      sents: {
        items: [
          { s: 'Chumchuqlar qirildi, {shuning uchun|natija} hasharotlar ko‘payib ketdi.' },
          { s: 'Hosil nobud bo‘ldi, {chunki|sabab} chigirtkalarni yeydigan qush qolmagan edi.' },
          { s: 'Tabiat muvozanati buzilgani {sababli|ko‘makchi: sabab} ocharchilik boshlandi.' },
          { s: 'Xato qaror {tufayli|ko‘makchi: sabab} millionlab odamlar azob chekdi.' },
          { s: '{Natijada|kirish so‘z} hukumat chumchuqlarni boshqa davlatlardan olib kelishga majbur bo‘ldi.' },
        ],
      },
    },
  ],

  'ot7-11': [
    {
      title: 'Batafsil: olmoshning ma’no turlari',
      emoji: '🌳',
      text: 'Belgilash olmoshidan tashqari olmoshlarning boshqa turlari ham bor. Ularni farqlash gapni tushunishga yordam beradi.',
      tree: {
        root: 'Olmosh turlari',
        branches: [
          { e: '🙋', t: 'Kishilik', ex: ['men, sen, u', 'biz, siz, ular'] },
          { e: '👉', t: 'Ko‘rsatish', ex: ['bu, shu, o‘sha', 'u, ana, mana'] },
          { e: '❓', t: 'So‘roq', ex: ['kim? nima?', 'qanday? qancha?', 'qayer? qachon?'] },
          { e: '🪞', t: 'O‘zlik', ex: ['o‘z: o‘zim, o‘zing, o‘zi'] },
          { e: '🫂', t: 'Belgilash', ex: ['hamma, barcha', 'har bir, ba’zi'] },
          { e: '🚫', t: 'Bo‘lishsizlik', ex: ['hech kim, hech nima', 'hech qachon'] },
          { e: '🌫️', t: 'Gumon', ex: ['allakim, kimdir', 'nimadir, allaqayer'] },
        ],
      },
    },
    {
      title: 'Olmoshlar imlosi',
      emoji: '✍️',
      rule: '«Har» va «hech» so‘zlari keyingi so‘zdan ajratib yoziladi: har kim, har bir, hech narsa. «Alla-» va «-dir» qo‘shib yoziladi: allakim, kimdir. «Hamma» qo‘shimchasi bilan qo‘shib yoziladi: hammamiz.',
      compare: {
        rows: [
          { bad: 'harkim, harbir', good: 'har kim, har bir' },
          { bad: 'hechkim, hechnarsa', good: 'hech kim, hech narsa' },
          { bad: 'alla kim, kim dir', good: 'allakim, kimdir' },
          { bad: 'barchamiz ham', good: 'barchamiz (yoki: hammamiz)', why: 'Qo‘shimcha olmoshga qo‘shib yoziladi.' },
        ],
      },
    },
  ],

  'ot7-12': [
    {
      title: 'Batafsil: olmosh matnni bog‘laydi',
      emoji: '🔗',
      text: 'Olmosh oldingi gapdagi so‘zni takrorlamaslik va gaplarni bir-biriga bog‘lash uchun ishlatiladi.',
      compare: {
        plain: true,
        labels: ['Takror bilan', 'Olmosh bilan'],
        rows: [
          { bad: 'Turon yo‘lbarsi Amudaryo bo‘yida yashagan. Turon yo‘lbarsi qamishzorlarni yaxshi ko‘rgan.', good: 'Turon yo‘lbarsi Amudaryo bo‘yida yashagan. U qamishzorlarni yaxshi ko‘rgan.' },
          { bad: 'Ovchilar yo‘lbarslarni ovlashdi. Ovchilar yo‘lbarslarning terisini sotishdi.', good: 'Ovchilar yo‘lbarslarni ovlashdi va ularning terisini sotishdi.' },
          { bad: 'Qamishzorlar quritildi. Qamishzorlar quritilgani yo‘lbarsni och qoldirdi.', good: 'Qamishzorlar quritildi. Bu yo‘lbarsni och qoldirdi.' },
        ],
      },
    },
  ],

  'ot7-13': [
    {
      title: 'Batafsil: muammo-yechim matnining tili',
      emoji: '🧩',
      text: 'Har bir qismda o‘ziga xos bog‘lovchi iboralar ishlatiladi:',
      table: {
        head: ['Qism', 'Foydali iboralar'],
        rows: [
          ['Muammo', 'Bugungi kunda … muammosi dolzarb. • Afsuski, … • Bunga … sabab bo‘lmoqda.'],
          ['Oqibat', 'Natijada … • Buning oqibatida … • Agar choralar ko‘rilmasa, …'],
          ['Yechim', 'Birinchidan, … • Ikkinchidan, … • Buning uchun … zarur.'],
          ['Xulosa', 'Xulosa qilib aytganda, … • Menimcha, eng muhimi …'],
        ],
      },
    },
    {
      title: 'Namuna gaplar',
      emoji: '🌿',
      sents: {
        items: [
          { s: '{Bugungi kunda|muammo boshi} Orol dengizining qurishi eng og‘ir ekologik muammolardan biri.' },
          { s: '{Buning oqibatida|oqibat} havoga tuz va chang ko‘tarilmoqda.' },
          { s: '{Birinchidan,|yechim} saksovul ekib, qumlarni mustahkamlash kerak.' },
          { s: '{Ikkinchidan,|yechim} suvni tejaydigan sug‘orish usullariga o‘tish zarur.' },
          { s: '{Xulosa qilib aytganda,|xulosa} tabiatni asrash har birimizning burchimiz.' },
        ],
      },
    },
  ],

  'ot7-14': [
    {
      title: 'Batafsil: atoqli otlar imlosi',
      emoji: '🔠',
      rule: 'Kishi ismi, familiyasi, taxallusi, joy, daryo, tog‘, osmon jismlari, davlat va tashkilot nomlari bosh harf bilan yoziladi. Ko‘p so‘zli geografik nomda turdosh so‘z kichik harf bilan yoziladi: Amudaryo, lekin Sirdaryo daryosi; Chotqol tog‘lari.',
      compare: {
        rows: [
          { bad: 'qutb yulduzi', good: 'Qutb yulduzi', why: 'Yulduz nomi — atoqli ot.' },
          { bad: 'Yer kurrasi, yer sayyorasi', good: 'Yer sayyorasi', why: 'Sayyora nomi bosh harf bilan.' },
          { bad: 'Katta ayiq yulduzlar turkumi', good: 'Katta Ayiq yulduz turkumi', why: 'Nomni tashkil etgan har bir so‘z bosh harf bilan.' },
          { bad: 'Shimoliy qutb (joy sifatida)', good: 'Shimoliy qutb', why: 'Geografik nom: birinchi so‘z bosh harf bilan.' },
          { bad: 'oy (osmon jismi sifatida)', good: 'Oy', why: 'Osmon jismi nomi.' },
        ],
      },
    },
    {
      title: 'Dunyo tomonlari: kichik yoki bosh harf?',
      emoji: '🧭',
      compare: {
        plain: true,
        labels: ['Kichik harf (yo‘nalish)', 'Bosh harf (nomning qismi)'],
        rows: [
          { bad: 'Shamol shimoldan esdi.', good: 'Shimoliy Amerika katta qit’a.' },
          { bad: 'Quyosh sharqdan chiqadi.', good: 'Sharq taronalari festivali.' },
          { bad: 'Uyimiz janubga qaragan.', good: 'Janubiy Koreyaga sayohat.' },
        ],
      },
    },
  ],

  'ot7-15': [
    {
      title: 'Batafsil: uyushiq bo‘laklarning uch belgisi',
      emoji: '✅',
      steps: [
        { e: '1', t: 'Bir xil vazifa', d: 'Hammasi bir xil gap bo‘lagi: hammasi ega yoki hammasi to‘ldiruvchi.' },
        { e: '2', t: 'Bir xil so‘roq', d: 'Bir xil so‘roqqa javob beradi: kimlar? — Nodira, Alimardon.' },
        { e: '3', t: 'Bitta so‘zga bog‘lanadi', d: 'Hammasi bitta umumiy bo‘lakka tobe bo‘ladi.' },
        { e: '4', t: 'Teng bog‘lanadi', d: 'Bog‘lovchi (va, ham, yoki, ammo) yoki sanash ohangi bilan.' },
      ],
    },
    {
      title: 'Uyushiq bo‘laklar bilan gaplar',
      emoji: '🎯',
      sents: {
        items: [
          { s: '{Shimol|uyushiq to‘ldiruvchi}, {janub|uyushiq to‘ldiruvchi}, {sharq|uyushiq to‘ldiruvchi} va {g‘arb|uyushiq to‘ldiruvchi}ni kompas ko‘rsatadi.' },
          { s: 'Sayyohlar Qutb yulduziga qarab {yurishgan|uyushiq kesim} va {adashishmagan|uyushiq kesim}.' },
          { s: '{Tiniq|uyushiq aniqlovchi}, {yorug‘|uyushiq aniqlovchi} yulduz shimolda porlaydi.' },
          { s: 'Kechasi {tez|uyushiq hol}, ammo {ehtiyotkorlik bilan|uyushiq hol} yo‘l oldik.' },
        ],
      },
    },
  ],

  'ot7-16': [
    {
      title: 'Batafsil: uyushiq bo‘laklarda tinish belgilari',
      emoji: '🔣',
      rule: 'Bog‘lovchisiz yoki takrorlangan bog‘lovchi (ham… ham, yo… yo, na… na) bilan bog‘langan uyushiq bo‘laklar orasiga vergul qo‘yiladi. Yakka «va», «yoki», «hamda» oldidan vergul qo‘yilmaydi. Zidlov bog‘lovchisi (ammo, lekin, biroq) oldidan vergul qo‘yiladi.',
      compare: {
        rows: [
          { bad: 'Kitob, va daftar oldim.', good: 'Kitob va daftar oldim.', why: 'Yakka «va» oldidan vergul yo‘q.' },
          { bad: 'Ham kitob ham daftar oldim.', good: 'Ham kitob, ham daftar oldim.', why: 'Takroriy bog‘lovchi — vergul.' },
          { bad: 'U aqlli lekin dangasa.', good: 'U aqlli, lekin dangasa.', why: 'Zidlov oldidan vergul.' },
          { bad: 'Olma nok uzum pishdi.', good: 'Olma, nok, uzum pishdi.', why: 'Bog‘lovchisiz — vergul.' },
        ],
      },
    },
    {
      title: 'Umumlashtiruvchi so‘z',
      emoji: '🧺',
      rule: 'Uyushiq bo‘laklardan oldin umumlashtiruvchi so‘z kelsa, undan keyin ikki nuqta qo‘yiladi. Uyushiq bo‘laklardan keyin kelsa, undan oldin tire qo‘yiladi.',
      sents: {
        items: [
          { s: 'Ikki buyuk insonni yo‘lchi yulduz deb bilaman{:|ikki nuqta} Alisher Navoiy va Mirzo Ulug‘bekni.' },
          { s: 'Kitob, ustoz, ota-ona {—|tire} {hammasi|umumlashtiruvchi so‘z} inson uchun mayoq.' },
        ],
      },
    },
  ],

  'ot7-17': [
    {
      title: 'Batafsil: ijodiy matn tuzilishi',
      emoji: '🖋️',
      tree: {
        root: '«Mening yo‘lchi yulduzim»',
        branches: [
          { e: '1️⃣', t: 'Kirish (2–3 gap)', d: 'Yo‘lchi yulduz nima? Har kimning o‘z mayog‘i bor.', ex: ['Har bir insonning hayotida yo‘l ko‘rsatuvchi shaxs bo‘ladi.'] },
          { e: '2️⃣', t: 'Asosiy qism (6–8 gap)', d: 'Kim? Qanday fazilatlari bor? Sizga qanday ta’sir qilgan? Misol keltiring.', ex: ['Masalan, bir kuni…', 'Uning sabr-toqati menga…'] },
          { e: '3️⃣', t: 'Xulosa (2–3 gap)', d: 'Unga qanday o‘xshamoqchisiz? Maqsadingiz.', ex: ['Men ham kelajakda…'] },
        ],
      },
    },
    {
      title: 'Matnni boyitamiz',
      emoji: '✨',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Boyitilgan'],
        rows: [
          { bad: 'Onam yaxshi odam.', good: 'Onam mehribon, sabrli va har doim ko‘nglimni ko‘taradigan inson.' },
          { bad: 'Ustozim ko‘p biladi.', good: 'Ustozim ilmning har bir sohasidan xabardor, savollarimga erinmay javob beradi.' },
          { bad: 'Men unga o‘xshamoqchiman.', good: 'Men ham uning kabi halol va mehnatkash bo‘lishni orzu qilaman.' },
        ],
      },
    },
  ],

  'ot7-18': [
    {
      title: 'Batafsil: tartib son imlosi',
      emoji: '🔢',
      rule: 'Tartib son -(i)nchi qo‘shimchasi bilan yasaladi: bir — birinchi, olti — oltinchi. Arab raqami bilan yozilganda -(i)nchi o‘rniga chiziqcha qo‘yiladi: 7-sinf, 3-o‘rin. Rim raqamidan keyin chiziqcha qo‘yilmaydi: XXI asr.',
      compare: {
        rows: [
          { bad: '7-inchi sinf', good: '7-sinf yoki yettinchi sinf' },
          { bad: '1 o‘rin', good: '1-o‘rin' },
          { bad: 'XXI-asr', good: 'XXI asr' },
          { bad: 'ikkichi', good: 'ikkinchi' },
        ],
      },
    },
    {
      title: 'Miqdor sonning ma’no turlari',
      emoji: '🧮',
      tree: {
        root: 'Miqdor sonlar',
        branches: [
          { e: '🔟', t: 'Sanoq son', ex: ['bir, besh, yuz', '90 mg'] },
          { e: '📦', t: 'Dona son (-ta)', ex: ['uchta limon', 'beshta olma'] },
          { e: '👥', t: 'Jamlovchi son (-ov, -ala)', ex: ['ikkovi, uchovlon', 'ikkala qo‘l'] },
          { e: '≈', t: 'Taxminiy son (-larcha, -tacha)', ex: ['o‘ntacha', 'yuzlarcha', 'besh-olti'] },
          { e: '½', t: 'Kasr son', ex: ['yarim, chorak', 'uchdan bir'] },
          { e: '📊', t: 'Taqsim son (-tadan)', ex: ['ikkitadan', 'bittadan'] },
        ],
      },
    },
  ],

  'ot7-19': [
    {
      title: 'Batafsil: yo‘riqnoma tili',
      emoji: '📋',
      text: 'Yo‘riqnomada fikr qisqa, aniq va buyruq yoki majhul shaklda beriladi. Ortiqcha bezak, ko‘chma ma’no ishlatilmaydi.',
      sents: {
        items: [
          { s: 'Kuniga 1 tabletkadan ovqatdan keyin {qabul qilinadi|majhul nisbat}.' },
          { s: 'Bolalar yeta olmaydigan joyda {saqlansin|buyruq-istak}.' },
          { s: 'Shifokor bilan maslahatlashmasdan {qo‘llamang|buyruq, inkor}.' },
          { s: 'Yaroqlilik muddati o‘tgandan so‘ng {foydalanish mumkin emas|taqiq}.' },
        ],
      },
      memo: { e: '💡', d: 'Yo‘riqnoma qismlari: tarkibi • qo‘llanishi • qo‘llash usuli va me’yori • nojo‘ya ta’siri • qarshi ko‘rsatmalar • saqlash sharoiti.' },
    },
  ],

  'ot7-20': [
    {
      title: 'Batafsil: sifatlar imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'qimmat baho', good: 'qimmatbaho', why: 'Qo‘shma sifat — qo‘shib.' },
          { bad: 'shifo baxsh', good: 'shifobaxsh', why: 'Qo‘shma sifat — qo‘shib.' },
          { bad: 'katta kichik', good: 'katta-kichik', why: 'Juft sifat — chiziqcha.' },
          { bad: 'mayda mayda', good: 'mayda-mayda', why: 'Takroriy sifat — chiziqcha.' },
          { bad: 'turlituman', good: 'turli-tuman', why: 'Juft sifat — chiziqcha.' },
          { bad: 'yakka yu yagona', good: 'yakka-yu yagona', why: '-u, -yu yuklamasi chiziqcha bilan.' },
        ],
      },
    },
    {
      title: 'Sifat darajalari',
      emoji: '📶',
      tree: {
        root: 'Belgining darajasi',
        branches: [
          { e: '➖', t: 'Oddiy daraja', ex: ['sariq limon', 'nordon olma'] },
          { e: '↘️', t: 'Kuchsiz (ozaytirma)', d: '-roq, -(i)mtir, -imtil, -ish', ex: ['sarg‘ish', 'nordonroq', 'qoramtir'] },
          { e: '↗️', t: 'Kuchli (orttirma)', d: 'juda, eng, g‘oyat; takror; bo‘g‘in qo‘shish', ex: ['juda sariq', 'sap-sariq', 'oppoq', 'qip-qizil'] },
        ],
      },
      memo: { e: '💡', d: 'Oppoq, qop-qora, sap-sariq kabi kuchli daraja shakllarida birinchi qism qo‘shib yoki chiziqcha bilan yoziladi: oppoq (qo‘shib), sap-sariq (chiziqcha).' },
    },
  ],

  'ot7-21': [
    {
      title: '2-BSB oldidan eslatma',
      emoji: '🧠',
      tree: {
        root: 'Takrorlanadigan qoidalar',
        branches: [
          { e: '🫂', t: 'Belgilash olmoshi', d: 'Jam: hamma, barcha. Qism: ba’zi, ayrim. To‘pdan ajratish: har bir.' },
          { e: '🔠', t: 'Atoqli ot', d: 'Qutb yulduzi, Katta Ayiq, Amudaryo.' },
          { e: '🧷', t: 'Uyushiq bo‘lak', d: 'Bog‘lovchisiz — vergul, yakka «va» — vergulsiz.' },
          { e: '🔢', t: 'Son', d: 'Miqdor va tartib; 7-sinf (chiziqcha).' },
          { e: '🧱', t: 'Sifat tuzilishi', d: 'qimmatbaho, katta-kichik, mayda-mayda.' },
        ],
      },
    },
  ],

  'ot7-22': [
    {
      title: 'Batafsil: sifat yasovchi qo‘shimchalar',
      emoji: '🛠️',
      table: {
        head: ['Qo‘shimcha', 'Ma’nosi', 'Misollar'],
        rows: [
          ['-li', 'bor, ega', 'aqlli, kuchli, mazali'],
          ['-siz', 'yo‘q', 'aqlsiz, kuchsiz, mazasiz'],
          ['ser-', 'ko‘p', 'serharakat, sersuv, sergap'],
          ['be-', 'yo‘q', 'beobro‘, betartib, beg‘am'],
          ['ba-', 'bor', 'baobro‘, badavlat, baquvvat'],
          ['no-', 'yo‘q, emas', 'notanish, noto‘g‘ri, nomard'],
          ['-dor', 'ega', 'guldor, davlatdor, obro‘dor'],
          ['-mand', 'ega', 'davlatmand, hunarmand, kasalmand'],
          ['-chan', 'odat, moyillik', 'ishchan, uyatchan, kuyunchan'],
          ['-iy (-viy)', 'oid, xos', 'tarixiy, ilmiy, ma’naviy'],
        ],
      },
    },
    {
      title: 'Qo‘shma sifatlar: so‘z + so‘z',
      emoji: '🔗',
      morph: {
        items: [
          { parts: [{ t: 'quyon', l: 'ot', c: 'blue' }, { t: 'yurak', l: 'ot', c: 'violet' }], eq: 'quyonyurak', d: 'qo‘rqoq' },
          { parts: [{ t: 'dev', l: 'ot', c: 'blue' }, { t: 'qomat', l: 'ot', c: 'violet' }], eq: 'devqomat', d: 'juda baland, katta' },
          { parts: [{ t: 'xom', l: 'sifat', c: 'amber' }, { t: 'semiz', l: 'sifat', c: 'violet' }], eq: 'xomsemiz', d: 'kuchsiz semiz' },
          { parts: [{ t: 'jigar', l: 'ot', c: 'blue' }, { t: 'rang', l: 'ot', c: 'violet' }], eq: 'jigarrang', d: 'rang nomi' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Jigarrang, havorang, siyohrang qo‘shib yoziladi (yangi rang nomi), «oq rang», «qizil rang» esa ajratib (sifat + ot birikmasi).' },
    },
  ],

  'ot7-23': [
    {
      title: 'Batafsil: kurash atamalari',
      emoji: '🥋',
      text: 'Matndagi o‘zbekcha kurash atamalari xalqaro miqyosda ham shu holicha ishlatiladi.',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['halol', 'toza g‘alaba — raqib yelkasi bilan yerga tushadi'],
          ['yonbosh', 'raqib yonboshi bilan yiqiladi — o‘rtacha baho'],
          ['chala', 'raqib to‘liq yiqilmadi — kichik baho'],
          ['g‘irrom', 'qoidabuzarlik uchun jazo'],
          ['tanbeh', 'ogohlantirish (jazo)'],
          ['bakovul', 'hakam'],
          ['tatami', 'kurash gilami'],
        ],
      },
    },
  ],

  'ot7-24': [
    {
      title: 'Batafsil: bog‘lovchilar imlosi va tinish belgilari',
      emoji: '🔣',
      rule: 'Takroriy bog‘lovchilar (ham… ham, yo… yo, na… na, goh… goh) orasiga vergul qo‘yiladi. Zidlov bog‘lovchilari (ammo, lekin, biroq, balki) oldidan vergul qo‘yiladi. «Chunki», «shuning uchun» qo‘shma gap qismlarini bog‘laganda oldidan vergul qo‘yiladi. -u (-yu), -da yuklama-bog‘lovchilari chiziqcha bilan yoziladi.',
      compare: {
        rows: [
          { bad: 'Na medal na kubok oldi.', good: 'Na medal, na kubok oldi.' },
          { bad: 'Kuchli ammo shoshqaloq.', good: 'Kuchli, ammo shoshqaloq.' },
          { bad: 'Yutqazdi chunki tayyorlanmagan edi.', good: 'Yutqazdi, chunki tayyorlanmagan edi.' },
          { bad: 'Ota u ona', good: 'Ota-yu ona', why: '-u, -yu chiziqcha bilan.' },
          { bad: 'Keldi da ketdi', good: 'Keldi-da, ketdi' },
        ],
      },
    },
    {
      title: 'Bog‘lovchi bilan gap tuzamiz',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'Polvon {ham|biriktiruv} kuchli, {ham|biriktiruv} epchil edi.' },
          { s: 'Musobaqa {yo|ayiruv} bugun, {yo|ayiruv} ertaga bo‘ladi.' },
          { s: 'U {na|inkor} qo‘rqdi, {na|inkor} chekindi.' },
          { s: 'Raqib baland bo‘ylik edi, {biroq|zidlov} Bobur uni yengdi.' },
          { s: '{Agar|shart} qoida buzilsa, bakovul tanbeh beradi.' },
        ],
      },
    },
  ],

  'ot7-25': [
    {
      title: 'Batafsil: ko‘makchi qaysi kelishikni talab qiladi?',
      emoji: '🧲',
      text: 'Ko‘makchidan oldingi so‘z ma’lum kelishikda bo‘ladi:',
      table: {
        head: ['Oldingi so‘z', 'Ko‘makchilar', 'Misol'],
        rows: [
          ['Bosh kelishik', 'uchun, bilan, kabi, singari, haqida, sari, bo‘ylab', 'Vatan uchun, do‘st bilan'],
          ['Jo‘nalish (-ga)', 'qadar, ko‘ra, qarab, tomon, qarshi', 'kechga qadar, qoidaga ko‘ra'],
          ['Chiqish (-dan)', 'so‘ng, keyin, buyon, oldin, tashqari', 'darsdan so‘ng, kechadan buyon'],
        ],
      },
      memo: { e: '💡', d: 'Ko‘rsatish olmoshlari «uchun», «bilan», «kabi» oldidan ko‘pincha qaratqich shaklida keladi: buning uchun, shuning bilan, uning kabi.' },
    },
    {
      title: 'Ko‘makchilar imlosi',
      emoji: '✍️',
      rule: 'Ko‘makchilar oldingi so‘zdan ajratib yoziladi. «Bilan» va «uchun» ba’zan qisqarib, qo‘shimchaga aylanadi va qo‘shib yoziladi: bilan → -la, uchun → -chun.',
      compare: {
        rows: [
          { bad: 'Vatanuchun', good: 'Vatan uchun' },
          { bad: 'do‘stbilan', good: 'do‘st bilan / do‘stla (she’riyatda)' },
          { bad: 'darsdanso‘ng', good: 'darsdan so‘ng' },
          { bad: 'sen day, tog‘ dek', good: 'senday, tog‘dek', why: '-day, -dek — qo‘shimcha, ko‘makchi emas: qo‘shib yoziladi.' },
        ],
      },
    },
  ],

  'ot7-26': [
    {
      title: 'I chorak qoidalari — bir sahifada',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Asosiy qoida', 'Misol'],
        rows: [
          ['Munosabat shakllari', 'zamon, shaxs-son, -sa', 'keldi, kelsin, kelsa'],
          ['Tovush hodisalari', 'almashish, tushish, ortish', 'qaynoq, og‘zi, shunday'],
          ['Belgilash olmoshi', 'jam, qism, to‘pdan ajratish', 'barcha, ba’zi, har bir'],
          ['Uyushiq bo‘laklar', 'teng bog‘lanadi, vergul', 'olma, nok va uzum'],
          ['Sonlar', 'miqdor va tartib', 'uchta, 7-sinf'],
          ['Sifat', 'sodda, qo‘shma, juft, takroriy', 'shifobaxsh, katta-kichik'],
          ['Bog‘lovchi', 'biriktiruv, zidlov, ayiruv, inkor', 'va, ammo, yoki, na… na'],
          ['Ko‘makchi', 'yo‘nalish, sabab, maqsad…', 'tomon, tufayli, uchun'],
        ],
      },
    },
  ],

  'ot7-27': [
    {
      title: 'Ko‘p adashtiradigan juftliklar',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ko‘makchi yoki bog‘lovchi?', 'Izoh'],
        rows: [
          { bad: 'Akam bilan ukam keldi.', good: '«bilan» — bog‘lovchi (akam va ukam).' },
          { bad: 'Akam ukasi bilan keldi.', good: '«bilan» — ko‘makchi (birgalik).' },
          { bad: 'Kitob uchun keldim.', good: '«uchun» — ko‘makchi (maqsad).' },
          { bad: 'Kech qoldim, chunki avtobus yo‘q edi.', good: '«chunki» — bog‘lovchi (sabab).' },
        ],
      },
    },
  ],
};
