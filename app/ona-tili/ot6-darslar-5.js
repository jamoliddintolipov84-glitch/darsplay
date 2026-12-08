/* 6-sinf Ona tili — 41–50-darslar (darslik: «Ona tili 6», RTM, 2022, 78–95-betlar; 50 — 3-BSB, darslikda yo‘q).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D5 = {
  /* ───────────── 41-dars. Kompyuter grafikasi. Tasviriy matn ───────────── */
  'ot6-41': [
    {
      title: 'Kompyuter grafikasi',
      emoji: '🖥️',
      text: 'Kompyuterda chizilgan surat oddiy suratdan nimasi bilan farq qiladi? Uning qanday ustun tomonlari va kamchiliklari bor?',
      vs: {
        q: 'Qaysi biri yaxshiroq: qo‘lda chizilgan rasmmi yoki kompyuterda chizilgan rasm?',
        a: { t: 'Qo‘lda chizilgan', pts: ['Har biri yagona, takrorlanmas', 'Rassom qo‘lining iliqligi seziladi'] },
        b: { t: 'Kompyuterda chizilgan', pts: ['Tez tuzatiladi, nusxa olinadi', 'Harakatga keltirish, 3D qilish mumkin'] },
      },
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Kompyuter grafikasi va unga oid so‘zlar • olinma so‘zlar • qo‘shma otlar imlosi • e’lon matni.' },
    },
    {
      title: 'Qayerda ishlatiladi?',
      emoji: '🌐',
      cards: [
        { e: '🎬', t: 'Kinematografiya va multiplikatsiya', d: 'kino va multfilm' },
        { e: '🏛️', t: 'Arxitektura va muhandislik', d: 'bino va qurilma loyihasi' },
        { e: '🩺', t: 'Tibbiyot', d: 'a’zolarning 3D tasviri' },
        { e: '🎨', t: 'Rassomlik', d: 'raqamli rasm' },
        { e: '🏫', t: 'Ta’lim', d: 'darslikdagi chizma va diagrammalar' },
        { e: '📚', t: 'Noshirlik', d: 'kitob, jurnal sahifalari' },
      ],
    },
    {
      title: 'So‘zlar va izohlar',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['kompyuter grafikasi', 'kompyuterda hosil qilingan (chizilgan) tasvir'],
          ['muhandislik', 'ilmiy bilim asosida texnik qurilma, tizim yaratish hunari'],
          ['noshirlik', 'kitob, gazeta, jurnal tayyorlash va nashr qilish sohasi'],
          ['virtual olam', 'kompyuter grafikasi asosida yaratilgan, dasturlashgan borliq'],
          ['kinematografiya', 'harakatdagi tasvir — kino yaratish san’ati'],
          ['arxitektura', 'me’morlik — bino va inshootlarni loyihalash san’ati'],
        ],
      },
    },
    {
      title: 'Virtual olamda yashash',
      emoji: '🥽',
      vs: {
        q: 'Kelajakda odamlar uydan chiqmay virtual olamda yashaydimi?',
        a: { t: 'Ha, bunga yaqinmiz', pts: ['Virtual ko‘zoynaklar rivojlanmoqda', 'O‘qish va ish ham onlayn bo‘lmoqda'] },
        b: { t: 'Yo‘q, bunday bo‘lmaydi', pts: ['Inson jonli muloqotga muhtoj', 'Tabiat va harakat sog‘liq uchun zarur'] },
      },
      memo: { e: '💬', t: 'Muhokama', d: 'Virtual olam insonga nima beradi va nimadan mahrum qiladi? Fikringizni dalillang.' },
    },
    {
      title: 'Tasviriy matn',
      emoji: '🖌️',
      rule: 'Tasviriy matnda narsa, joy yoki hodisaning belgi-xususiyatlari tasvirlanadi. Unda sifatlar, o‘xshatishlar ko‘p qo‘llanadi; matn «qanday?» savoliga javob beradi.',
      examples: ['Ekranda yam-yashil o‘rmon paydo bo‘ldi.', 'Virtual shahar ko‘chalari chiroqlar bilan yarqirab turardi.', 'Uch o‘lchamli bino xuddi haqiqiydek ko‘rinardi.'],
    },
    {
      title: 'Kichik matn yozamiz',
      emoji: '✍️',
      mission: { t: 'Bir soha — bir matn', d: 'Har guruh kompyuter grafikasi qo‘llanadigan bitta sohani tanlab, 5–6 gaplik matn yozadi: grafika bu sohada nima uchun kerak, qanday ishlatiladi, qanday foyda beradi.', sec: 420 },
    },
  ],

  /* ───────────── 42-dars. «Kompyuterda yaralgan tasvir». Olinma so‘zlar ───────────── */
  'ot6-42': [
    {
      title: '«Kompyuterda yaralgan tasvir»',
      emoji: '🎞️',
      text: 'Darslikdagi matn asosida (80–81-betlar, bayon). Kompyuter grafikasi — maxsus dasturlar yordamida yaratilgan tasvir. Bu tez rivojlanayotgan va daromadli soha. Reklama roliklari, ekran ostidagi yozuvlar, ko‘rsatuv animatsiyalari, kinolardagi sahnalar — barini grafika ustalari tayyorlaydi.',
      cards: [
        { e: '🟩', t: 'Yashil fon', d: 'Aktyor studiyada o‘ynaydi, keyin u istalgan virtual makonga «ko‘chiriladi».' },
        { e: '🐍', t: 'Xavfli hayvonlar', d: 'O‘qilon, yo‘lbars, tuyaqushni kompyuterda yaratish vaqt va pulni tejaydi.' },
        { e: '🎨', t: 'Animatsiya', d: 'Kompyuterda tayyorlangan harakatlanuvchi tasvir. Deyarli barcha multfilmlarni animatorlar yaratadi.' },
        { e: '🧊', t: '3D modellash', d: 'Bino modeli zilzila va kuchli shamolga sinaladi; 3D printerda chop etiladi.' },
      ],
    },
    {
      title: 'Jamoa ishi',
      emoji: '👥',
      text: 'Kompyuter grafikasini odatda bir kishi emas, katta jamoa tayyorlaydi: dasturchi, rassom, rejissyor va boshqa ijodkorlar.',
      table: {
        head: ['Kasb', 'Soha'],
        rows: [
          ['animator', 'animatsiya'],
          ['me’mor', 'arxitektura'],
          ['muhandis', 'muhandislik'],
          ['rejissyor', 'kinematografiya'],
          ['dasturchi', 'dasturlash'],
          ['noshir', 'noshirlik'],
        ],
      },
    },
    {
      title: 'To‘g‘ri yoki noto‘g‘ri?',
      emoji: '✅',
      reveal: [
        { q: 'Sahro va qum bo‘ronlarini Janubiy Afrikada suratga olish qulay.', a: 'Noto‘g‘ri — matnda bunday borish shart emasligi aytilgan (Sahroyi Kabir, Markaziy Afrika).' },
        { q: 'Kompyuter grafikasi — ko‘p tarmoqli soha.', a: 'To‘g‘ri.' },
        { q: 'Kompyuter grafikasining eng asosiy yo‘nalishi animatsiyadir.', a: 'Noto‘g‘ri — matnda «asosiy yo‘nalishlaridan biri» deyilgan.' },
        { q: 'Zamonaviy multfilmlarning deyarli barchasini animatorlar yaratadi.', a: 'To‘g‘ri.' },
      ],
    },
    {
      title: 'Olinma so‘zlar',
      emoji: '🌍',
      rule: 'Boshqa tillardan kirib kelgan so‘zlar olinma so‘zlar deyiladi. Rus tili orqali kirgan baynalmilal so‘zlar asliga yaqin talaffuz qilinadi va yoziladi.',
      table: {
        head: ['So‘z', 'Diqqat qiling'],
        rows: [
          ['kompyuter', 'k-o-m-p-yu'],
          ['animatsiya', '-tsiya bilan'],
          ['multiplikatsiya', '-tsiya bilan'],
          ['kinematografiya', 'kine-, -grafiya'],
          ['rejissyor', 'ss va yo'],
          ['arxitektura', 'x harfi bilan'],
          ['televideniye', 'oxirida -iye'],
        ],
      },
    },
    {
      title: 'Talaffuz va imlo',
      emoji: '🗣️',
      compare: {
        rows: [
          { bad: 'kampyuter', good: 'kompyuter', why: 'o harfi bilan.' },
          { bad: 'animasiya', good: 'animatsiya', why: '-tsiya.' },
          { bad: 'rejisor', good: 'rejissyor', why: 'ikki s va yo.' },
          { bad: 'arhitektura', good: 'arxitektura', why: 'x harfi.' },
          { bad: 'televidenie', good: 'televideniye', why: '-iye bilan.' },
        ],
      },
    },
    {
      title: 'Kim bo‘lib ishlaysiz?',
      emoji: '🎯',
      mission: { t: 'Grafika jamoasi', d: 'Har kim grafika jamoasida kim bo‘lishni istashini aytadi — dasturchi, rassom yoki rejissyor — va sababini 2–3 gapda tushuntiradi. Gaplarda kamida bitta olinma so‘z to‘g‘ri ishlatilsin.', sec: 300 },
    },
  ],

  /* ───────────── 43-dars. Qo‘shma otlar va ularning imlosi ───────────── */
  'ot6-43': [
    {
      title: 'Asos va qo‘shma ot',
      emoji: '🧩',
      rule: 'So‘zning asosiy ma’nosini ifodalab, mustaqil qo‘llana oladigan qismi asos deyiladi. Birdan ortiq asosdan tarkib topgan otlar qo‘shma otlar sanaladi.',
      ruleLabel: 'Qoida (darslik, 83-bet)',
      morph: {
        items: [
          { parts: [{ t: 'gul', l: 'asos', c: 'blue' }, { t: 'don', l: 'qo‘shimcha', c: 'amber' }] },
          { parts: [{ t: 'qo‘l', l: 'asos', c: 'blue' }, { t: 'qop', l: 'asos', c: 'blue' }] },
          { parts: [{ t: 'tuya', l: 'asos', c: 'blue' }, { t: 'qush', l: 'asos', c: 'blue' }] },
          { parts: [{ t: 'o‘rdak', l: 'asos', c: 'blue' }, { t: 'burun', l: 'asos', c: 'blue' }] },
        ],
      },
      memo: { e: '💡', t: 'Farqlang', d: '«guldon» — asos + qo‘shimcha (yasama ot); «qo‘lqop» — asos + asos (qo‘shma ot).' },
    },
    {
      title: 'Ta’rifga mos qo‘shma ot',
      emoji: '🎯',
      reveal: [
        { q: 'Ko‘rish va ko‘zni himoya qilish uchun taqiladigan asbob', a: 'ko‘zoynak' },
        { q: 'Fotosuratga oladigan qurilma', a: 'fotoapparat' },
        { q: 'Kinofilmlar namoyish qilinadigan bino', a: 'kinoteatr' },
        { q: 'Televideniyeda ko‘rsatuv olib boruvchi', a: 'teleboshlovchi' },
        { q: 'Qora va kulrang patli qarg‘a', a: 'olaqarg‘a' },
        { q: 'Kesib quritilgan olma', a: 'olmaqoqi' },
        { q: 'Tabrik so‘zlari yozilgan maktub', a: 'tabriknoma' },
      ],
    },
    {
      title: 'Turdosh qo‘shma otlar',
      emoji: '✏️',
      rule: 'Ikki va undan ortiq asosdan tarkib topgan turdosh otlar har doim qo‘shib yoziladi: qorbo‘ron, qizilishton, ko‘ksulton.',
      examples: ['tuyaqush', 'o‘rdakburun', 'qo‘ziqorin', 'otquloq', 'so‘zboshi', 'kirsovun', 'tokqaychi'],
    },
    {
      title: 'Atoqli qo‘shma otlar',
      emoji: '🗺️',
      rule: 'Ikkinchi qismi turdosh otdan iborat atoqli otlar qo‘shib yoziladi: Beshariq, Qorqiz, Qashqadaryo. Ikkinchi qismi atoqli otdan iborat qo‘shma otlar ajratib yoziladi: Markaziy Osiyo, Janubiy Amerika, Quyi Chirchiq.',
      ruleLabel: 'Qoida (darslik, 84-bet)',
      compare: {
        plain: true,
        labels: ['Qo‘shib (2-qism turdosh)', 'Ajratib (2-qism atoqli)'],
        rows: [
          { bad: 'Qashqadaryo (daryo)', good: 'Markaziy Afrika (Afrika)' },
          { bad: 'To‘rtko‘l (ko‘l)', good: 'Sahroyi Kabir' },
          { bad: 'Mirzaobod (obod)', good: 'Yangi Zelandiya (Zelandiya)' },
          { bad: 'Uchqo‘rg‘on (qo‘rg‘on)', good: 'Quyi Chirchiq (Chirchiq)' },
        ],
      },
    },
    {
      title: 'Xatoni toping',
      emoji: '🕵️',
      compare: {
        rows: [
          { bad: 'Yangi yo‘l', good: 'Yangiyo‘l', why: '2-qism turdosh — qo‘shib.' },
          { bad: 'Quyi chirchiq', good: 'Quyi Chirchiq', why: '2-qism atoqli — bosh harf.' },
          { bad: 'jigar rang', good: 'jigarrang', why: 'Qo‘shma so‘z — qo‘shib.' },
          { bad: 'tok qaychi', good: 'tokqaychi', why: 'Turdosh qo‘shma ot — qo‘shib.' },
          { bad: 'kir sovun', good: 'kirsovun', why: 'Qo‘shib yoziladi.' },
          { bad: 'Oq tosh', good: 'Oqtosh', why: '2-qism turdosh — qo‘shib.' },
        ],
      },
    },
    {
      title: 'Joy nomlarini yasaymiz',
      emoji: '🧭',
      mission: { t: 'Juftini top', d: 'Jamoalar so‘zlarni moslab joy nomi yasaydi: Uch + qo‘rg‘on, Yuqori + Chirchiq, Olti + ariq, Markaziy + Osiyo, Orol + bo‘yi, Shimoliy + Koreya, To‘rt + ko‘l, Yangi + Zelandiya, Mirza + obod, O‘rta + Amerika. Qo‘shib yoki ajratib yozilishini to‘g‘ri belgilang.', sec: 300 },
    },
  ],

  /* ───────────── 44-dars. E’lonlar matni ───────────── */
  'ot6-44': [
    {
      title: 'Ikki e’lon',
      emoji: '📣',
      compare: {
        plain: true,
        labels: ['1-e’lon', '2-e’lon'],
        rows: [
          { bad: 'Animatorlar uchun ajoyib imkoniyat!', good: 'Yahshi dasturchilarni ishga qabul qilamiz.' },
          { bad: 'Talablar: dasturlarda ishlay olish; ijodkorlik; mas’uliyat', good: 'Nomzot ... dusturlari bilishi kerak.' },
          { bad: 'Oylik maosh — 15 million so‘m', good: '16 million oylik beramiz.' },
          { bad: 'Bepul, mazali tushlik', good: 'Bepul obed beriladi.' },
        ],
      },
      memo: { e: '🔎', t: 'Savol', d: 'Qaysi e’lon yaxshi yozilgan? Ikkinchisida qanday xatolar bor?' },
    },
    {
      title: '2-e’londagi xatolar',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Yahshi', good: 'Yaxshi', why: 'x harfi.' },
          { bad: 'Nomzot', good: 'Nomzod', why: 'd harfi.' },
          { bad: 'dusturlari', good: 'dasturlarini', why: 'Imlo va qo‘shimcha.' },
          { bad: 'obed', good: 'tushlik', why: 'Ruscha so‘z o‘rniga o‘zbekcha.' },
          { bad: '16 million oylik beramiz', good: 'Oylik maosh — 16 million so‘m', why: 'Rasmiyroq va aniq.' },
        ],
      },
    },
    {
      title: 'Yaxshi e’lonning belgilari',
      emoji: '📋',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'Diqqatni tortuvchi qisqa jumla.' },
        { e: '2', t: 'Kim kerak?', d: 'Lavozim aniq yozilsin.' },
        { e: '3', t: 'Talablar', d: 'Bilim, ko‘nikma, sifatlar — ro‘yxat ko‘rinishida.' },
        { e: '4', t: 'Shartlar', d: 'Maosh, ish vaqti, imtiyozlar.' },
        { e: '5', t: 'Aloqa', d: 'Telefon yoki elektron pochta.' },
        { e: '6', t: 'Savodxonlik', d: 'Imlo va tinish belgilari xatosiz.' },
      ],
    },
    {
      title: 'Jalb qiluvchi jumlalar',
      emoji: '✨',
      examples: ['Diqqat, daromadli ish!', 'Bu barchaga foydali!', 'Orzuingizdagi ish sizni kutmoqda!', 'Iqtidorli yoshlar uchun ajoyib imkoniyat!'],
      memo: { e: '⚠️', t: 'Ehtiyot bo‘ling', d: 'E’londa yolg‘on va’da bo‘lmasligi kerak. «Hech qanday tajribasiz katta pul» kabi e’lonlar ko‘pincha aldov bo‘ladi.' },
    },
    {
      title: 'E’lon yozamiz',
      emoji: '✍️',
      mission: { t: 'Animator kerak!', d: 'Siz multiplikatsiya studiyasi rahbarisiz. Yaxshi animator izlab e’lon yozing: sarlavha, talablar, shartlar, aloqa. Keyin guruhlar e’lonlarni almashib, eng yaxshisini tanlaydi.', sec: 480 },
    },
  ],

  /* ───────────── 45-dars. «Teleboshlovchi bo‘lib qolsam...». Rasmiy va norasmiy nutq ───────────── */
  'ot6-45': [
    {
      title: 'Teleboshlovchi bo‘lib qolsam...',
      emoji: '📺',
      text: 'Ekranda yangiliklarni o‘qiyotgan boshlovchi va do‘stlari bilan gaplashayotgan o‘sha boshlovchi — nutqi bir xil bo‘ladimi?',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Teleboshlovchilik kasbi • sohaga oid so‘zlar • o‘z fikrini himoya qilish • rasmiy va norasmiy uslub • sifat • yordamchi so‘zlar.' },
    },
    {
      title: 'Rasmiy va norasmiy nutq',
      emoji: '⚖️',
      tree: {
        root: 'Nutq',
        branches: [
          { e: '👔', t: 'Rasmiy nutq', d: 'Aniq, qat’iy, xolis; his-tuyg‘u kam; kitobiy so‘zlar.', ex: ['Dasturimizni ... davom ettiramiz', 'aniqlandi', 'jinoiy ish qo‘zg‘atilgan'] },
          { e: '😊', t: 'Norasmiy nutq', d: 'Samimiy, erkin; undalma, his bildiruvchi so‘zlar ko‘p.', ex: ['Xayrli kech, azizlar!', 'ajoyib yangilik', 'Aytishlaricha'] },
        ],
      },
    },
    {
      title: 'Ikki xabar',
      emoji: '📰',
      compare: {
        plain: true,
        labels: ['Rasmiy nutq', 'Norasmiy nutq'],
        rows: [
          { bad: '«Zarafshon» davlat qo‘riqxonasida brakonyerlik faoliyatiga chek qo‘yildi.', good: 'Xayrli kech, azizlar! Bizda hayvonot olamiga qiziquvchilar uchun ajoyib yangilik bor.' },
          { bad: 'Noqonuniy ovchilar Qizil kitobga kiritilgan qo‘ng‘ir ayiqlarni ovlagani aniqlandi.', good: 'Aytishlaricha, qo‘riqxonada bir necha juft qor qoploni paydo bo‘lgan.' },
          { bad: 'Tuman ichki ishlar bo‘limi tomonidan jinoiy ish qo‘zg‘atilgan.', good: 'Katta ehtimol bilan, ular qo‘shni davlatlardan mehmon bo‘lib kelgan.' },
        ],
      },
    },
    {
      title: 'Qachon qaysi nutq?',
      emoji: '🧭',
      table: {
        head: ['Vaziyat', 'Nutq'],
        rows: [
          ['yangiliklar dasturi, rasmiy e’lon', 'rasmiy'],
          ['ko‘ngilochar ko‘rsatuv', 'norasmiy'],
          ['majlis, hisobot', 'rasmiy'],
          ['do‘stlar bilan suhbat', 'norasmiy'],
        ],
      },
      reveal: [
        { q: 'Rasmiy nutqning ustunligi?', a: 'Aniq, ishonchli, xolis.' },
        { q: 'Norasmiy nutqning ustunligi?', a: 'Samimiy, tomoshabinga yaqin, qiziqarli.' },
      ],
    },
    {
      title: 'Nutqni o‘zgartiramiz',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Rasmiy', 'Norasmiy'],
        rows: [
          { bad: 'Dasturimizni hayvonot olamiga oid muhim xabar bilan davom ettiramiz.', good: 'Aziz tomoshabinlar, endi hayvonlar haqida qiziqarli yangilik!' },
          { bad: 'Mutaxassislarning aniqlashicha, ular qo‘shni davlatlardan ko‘chib o‘tgan.', good: 'Katta ehtimol bilan, ular qo‘shni davlatlardan mehmon bo‘lib kelgan.' },
        ],
      },
    },
    {
      title: 'Sinf yangiliklari',
      emoji: '🎙️',
      mission: { t: 'Ikki uslubda xabar', d: 'Xabar: «Farg‘ona viloyati O‘zbekiston tumanidagi 50-maktab o‘quvchisi Muhammadfozil Ismoilov «Yosh kitobxon» tanlovining respublika bosqichida 1-o‘rinni oldi». 1-guruh rasmiy, 2-guruh norasmiy nutqda yangilik sifatida o‘qiydi.', sec: 360 },
    },
  ],

  /* ───────────── 46-dars. «Teleboshlovchi kim?». Jurnalistika atamalari ───────────── */
  'ot6-46': [
    {
      title: 'Teleboshlovchi kim?',
      emoji: '🎤',
      text: 'Darslikdagi matn asosida (88–89-betlar, bayon).',
      steps: [
        { e: '📅', t: 'XX asr 40-yillari', d: 'Televizor uylarga kirib keldi, teleboshlovchilik kasbi paydo bo‘ldi. Bitta kanal, efir kuniga bir soatgacha.' },
        { e: '📈', t: 'Kanallar ko‘paydi', d: 'Ko‘rsatuvlar axborot, ko‘ngilochar, shou turlariga ajraldi; har biriga alohida boshlovchi kerak bo‘ldi.' },
        { e: '🎬', t: 'Jamoa', d: 'Kadr ortida rejissyor, prodyuser, ssenarist, grimchi, operator, chiroqchi ishlaydi.' },
        { e: '😓', t: 'Og‘ir kasb', d: 'Dam olish kunlarisiz, tongdan yarim tungacha; tashqi ko‘rinish va sportga e’tibor.' },
      ],
    },
    {
      title: 'Suxandon va teleboshlovchi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Suxandon', 'Teleboshlovchi'],
        rows: [
          { bad: 'Tayyor matnni o‘qib beradi', good: 'Izlanadi, ma’lumot yig‘adi' },
          { bad: 'O‘zi ijod qilmaydi', good: 'Ijodkor, improvizatsiya qila oladi' },
          { bad: 'Asosan informatsion ko‘rsatuvlarda', good: 'Mustaqil intervyu oladi' },
        ],
      },
      memo: { e: '💡', t: 'Teleboshlovchi sifatlari', d: 'topqir, so‘zamol, uddaburon — kutilmagan vaziyatda ham o‘zini yo‘qotmaydi.' },
    },
    {
      title: 'Jurnalistika atamalari',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['efir', 'ko‘rsatuv jonli namoyish qilinayotgan vaqt'],
          ['intervyu', 'savol-javob shaklidagi suhbat'],
          ['shou', 'ko‘ngilochar tomosha'],
          ['studiya', 'ko‘rsatuv suratga olinadigan xona'],
          ['improvizatsiya', 'oldindan tayyorlanmagan, joyida to‘qilgan nutq'],
          ['kadr', 'kamera olgan bitta tasvir'],
          ['prodyuser', 'ko‘rsatuvni moliyaviy va tashkiliy boshqaruvchi'],
          ['ssenarist', 'ssenariy yozuvchi'],
        ],
      },
    },
    {
      title: 'To‘g‘ri yoki noto‘g‘ri?',
      emoji: '✅',
      reveal: [
        { q: 'Teleboshlovchilik kasbi 1940-yilda paydo bo‘lgan.', a: 'Noto‘g‘ri — XX asrning 40-yillarida (aniq yil aytilmagan).' },
        { q: 'Dastlab efir vaqti bir soatdan oshmagan.', a: 'To‘g‘ri.' },
        { q: 'Teleboshlovchi tayyor matnni o‘qib beradi.', a: 'Noto‘g‘ri — bu suxandon.' },
        { q: 'Efir vaqtida tomoshabin butun jamoani ko‘radi.', a: 'Noto‘g‘ri — faqat boshlovchini ko‘radi.' },
        { q: 'Suxandon tez-tez improvizatsiya qiladi.', a: 'Noto‘g‘ri — improvizatsiya teleboshlovchiga xos.' },
      ],
    },
    {
      title: 'Talaffuz mashqi',
      emoji: '🗣️',
      examples: ['telekanal', 'efir', 'intervyu', 'shou', 'studiya', 'informatsion', 'improvizatsiya', 'rejissyor', 'prodyuser', 'ssenarist', 'operator'],
      mission: { t: 'Kasb tanlayman', d: 'Rejissyor, operator, prodyuser, suxandon, ssenarist, grimchi yoki teleboshlovchidan birini tanlab, 5 bandli matn yozing: kasb, sabab, vazifa, kerakli sifatlar, uni egallash uchun nima qilish kerak.', sec: 480 },
    },
  ],

  /* ───────────── 47-dars. Sifat turlari va imlosi. Yordamchi so‘zlar ───────────── */
  'ot6-47': [
    {
      title: 'Sifat',
      emoji: '📌',
      rule: 'Otga bog‘lanib, uning belgisini bildiradigan va «qanday?», «qaysi?» so‘roqlariga javob bo‘ladigan so‘zlar sifat deyiladi.',
      ruleLabel: 'Qoida (darslik, 91-bet)',
      sents: {
        items: [
          { s: '{Topqir|qanday?}, {so‘zamol|qanday?} teleboshlovchilar o‘zini yo‘qotmaydi.' },
          { s: 'Ular {birgina|qanday?} {xato|qanday?} gapi bilan uyalib qolishi mumkin.' },
        ],
      },
    },
    {
      title: 'Sifat nimaning belgisi?',
      emoji: '🗂️',
      table: {
        head: ['Shaxs belgisi', 'Narsa belgisi', 'O‘rin-joy belgisi'],
        rows: [
          ['topqir teleboshlovchi', 'musiqiy ko‘rsatuv', 'keng yo‘l'],
          ['yaxshi mutaxassis', 'ko‘ngilochar ko‘rsatuv', 'obod qishloq'],
          ['dangasa kishi', 'og‘ir kasb', 'qadrdon ko‘cha'],
        ],
      },
    },
    {
      title: 'Qo‘shma, juft va takroriy sifatlar',
      emoji: '✏️',
      rule: 'Ikki va undan ortiq asosdan tarkib topgan sifatlar qo‘shma sifatlar bo‘lib, asosan qo‘shib yoziladi: quyonyurak, devqomat, mehnatsevar. Juft va takror sifat qismlari chiziqcha bilan yoziladi: baxtli-taxtli, yo‘l-yo‘l. Juft sifat qismlari -u/-yu bilan bog‘lansa, ajratib yoziladi: yakka-yu yagona.',
      ruleLabel: 'Qoida (darslik, 92-bet)',
      compare: {
        plain: true,
        labels: ['Qo‘shma (qo‘shib)', 'Juft (chiziqcha bilan)'],
        rows: [
          { bad: 'kamgap', good: 'esli-hushli' },
          { bad: 'shirinsuxan', good: 'boy-badavlat' },
          { bad: 'hozirjavob', good: 'sog‘-salomat' },
          { bad: 'ishyoqmas', good: 'nozik-nihol' },
          { bad: 'kaltafahm', good: 'baxtli-taxtli' },
        ],
      },
    },
    {
      title: 'Yordamchi so‘zlar',
      emoji: '🔗',
      tree: {
        root: 'Yordamchi so‘zlar',
        branches: [
          { e: '🔗', t: 'So‘zni so‘zga bog‘laydi', d: 'Bog‘lovchi va ko‘makchi.', ex: ['va', 'ham... ham', 'uchun', 'kabi'] },
          { e: '✨', t: 'Qo‘shimcha ma’no yuklaydi', d: 'Yuklama.', ex: ['ham', '-da', 'faqat', '-mi'] },
        ],
      },
      sents: {
        items: [
          { s: 'Telekanallar {ham|takroriy bog‘lovchi}, ko‘rsatuvlar {ham|takroriy bog‘lovchi} ko‘paydi.' },
          { s: 'Axborot, ko‘ngilochar {va|bog‘lovchi} shou {kabi|ko‘makchi} turlarga ajraldi.' },
          { s: 'Har bir ko‘rsatuv {uchun|ko‘makchi} alohida boshlovchi kerak edi.' },
          { s: 'Boshlovchilik qilish qiyin edi{-da|yuklama}.' },
        ],
      },
    },
    {
      title: 'Teleboshlovchi sifatlari',
      emoji: '🌟',
      mission: { t: 'Sifatlar bilan matn', d: 'Kamgap, shirinsuxan, hozirjavob, jahldor, chaqqon, madaniyatli, qo‘rqoq sifatlaridan teleboshlovchiga mosini tanlang va 5 gaplik matn yozing: teleboshlovchi qanday bo‘lishi kerak?', sec: 360 },
    },
  ],

  /* ───────────── 48-dars. Monologik nutq. Intervyu. Xabar matni ───────────── */
  'ot6-48': [
    {
      title: 'Monolog va dialog',
      emoji: '🎙️',
      rule: 'Monologik nutq — bir kishining uzluksiz nutqi (ma’ruza, xabar, nutq). Dialogik nutq — ikki va undan ortiq kishining navbatma-navbat suhbati (intervyu ham dialog shakli).',
      compare: {
        plain: true,
        labels: ['Monolog', 'Dialog'],
        rows: [
          { bad: 'Teleboshlovchi yangilikni o‘qiydi', good: 'Teleboshlovchi mehmonga savol beradi' },
          { bad: 'Minbardagi nutq', good: 'Intervyu' },
        ],
      },
    },
    {
      title: 'Nodirbek Abdusattorov',
      emoji: '♟️',
      facts: [
        { n: '2004', l: '18-sentyabrda tug‘ilgan' },
        { n: '13', l: 'yoshida (2017) xalqaro grossmeyster' },
        { n: '2021', l: '29-dekabr — tezkor shaxmat (rapid) bo‘yicha jahon chempioni' },
      ],
      memo: { e: 'ℹ️', t: 'Aniqlik', d: 'Darslikda «shaxmat tarixidagi eng yosh jahon chempioni» deyilgan. Aniqrog‘i — tezkor shaxmat (rapid) bo‘yicha eng yosh jahon chempioni.' },
    },
    {
      title: 'Intervyu savollari',
      emoji: '❓',
      steps: [
        { e: '1', t: 'Tanishtirish', d: '«Shaxmatni necha yoshingizda o‘ynay boshlagansiz?»' },
        { e: '2', t: 'Yo‘l', d: '«Grossmeyster bo‘lishda sizga kim ko‘proq yordam bergan?»' },
        { e: '3', t: 'G‘alaba', d: '«Jahon chempioni bo‘lgan kuni nimani his qildingiz?»' },
        { e: '4', t: 'Maslahat', d: '«Yosh shaxmatchilarga qanday maslahat berasiz?»' },
      ],
      memo: { e: '💡', t: 'Yaxshi savol', d: 'Qisqa, aniq, «ha/yo‘q» bilan emas, batafsil javob talab qiladigan bo‘lsin.' },
    },
    {
      title: 'Xabar matni',
      emoji: '📰',
      rule: 'Xabar matni voqea haqida qisqa va aniq ma’lumot beradi: kim? nima qildi? qachon? qayerda? Muhim ma’lumot birinchi gapda beriladi.',
      doc: { title: 'Namuna (rasmiy)', text: 'Yurtdoshimiz, 17 yoshli Nodirbek Abdusattorov 2021-yil 29-dekabrda tezkor shaxmat bo‘yicha jahon chempioni bo‘ldi. U bu yo‘nalishdagi eng yosh jahon chempioniga aylandi. Nodirbek 2017-yilda, 13 yoshida xalqaro grossmeyster unvonini olgan edi.', from: 'Darslik ma’lumotlari asosida o‘zimiz tuzgan namuna' },
    },
    {
      title: 'Intervyu sahnasi',
      emoji: '🎬',
      mission: { t: 'Studiyada!', d: 'Juftlikda: biri teleboshlovchi, biri mehmon (shaxmatchi). 4 ta savol-javobdan iborat intervyu o‘tkazing. Teleboshlovchi rasmiy salomlashuv va xayrlashuvni unutmasin.', sec: 480 },
    },
    {
      title: 'O‘zimga baho',
      emoji: '🪞',
      reveal: [
        { q: 'Siz qiziqqan kasb qanday sifatlarni talab qiladi?', a: 'Masalan, teleboshlovchi: so‘zamollik, topqirlik, chaqqonlik, sabr.' },
        { q: 'Sizda ulardan qaysilari bor, qaysilari yo‘q?', a: 'Har kim o‘ziga tanqidiy baho beradi va yetishmayotgan sifatni rivojlantirish yo‘lini aytadi.' },
      ],
    },
  ],

  /* ───────────── 49-dars. Mustahkamlash ───────────── */
  'ot6-49': [
    {
      title: 'Kasb-hunar maqollari',
      emoji: '📜',
      table: {
        head: ['Maqol', 'Belgi bildiruvchi so‘z'],
        rows: [
          ['Tikansiz gul bo‘lmas, mashaqqatsiz hunar.', 'tikansiz, mashaqqatsiz'],
          ['Hunarli yigit – mevali daraxt.', 'hunarli, mevali'],
          ['Behunarning hunari – yalqovlik.', '—'],
          ['Ilmsizga ishonch yo‘q, hunarsizga quvonch yo‘q.', '—'],
        ],
      },
    },
    {
      title: 'Kasblarni guruhlaymiz',
      emoji: '🗂️',
      table: {
        head: ['Tibbiyot', 'Qurilish', 'Qishloq xo‘jaligi'],
        rows: [
          ['shifokor', 'arxitektor', 'fermer'],
          ['laborant', 'quruvchi', 'agronom'],
          ['feldsher', 'suvoqchi', 'veterinar'],
          ['', 'montaj ustasi', 'traktorchi'],
        ],
      },
    },
    {
      title: 'Kasblar uchun tasviriy ifodalar',
      emoji: '✨',
      rule: 'Tasviriy ifoda tushunchani bildirishi bilan so‘zga teng, lekin bo‘yoqdorligi bilan undan farq qiladi; nutqni ta’sirchan va ko‘tarinki qiladi.',
      table: {
        head: ['Tasviriy ifoda', 'Kasb'],
        rows: [
          ['salomatligimiz posbonlari', 'shifokorlar'],
          ['samo lochinlari', 'uchuvchilar'],
          ['qalam ahli', 'yozuvchilar, shoirlar'],
          ['yaylov sultoni', 'cho‘pon'],
          ['mo‘yqalam sohibi', 'rassom'],
          ['osoyishtalik posbonlari', 'huquq-tartibot xodimlari'],
        ],
      },
    },
    {
      title: 'Kelishik qo‘shimchalari bilan',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Shifokorning|kimning? — ikkinchi darajali bo‘lak} vazifasi odamlarni davolash.' },
          { s: 'Fermer {dalada|qayerda?} ishlaydi.' },
          { s: 'Biz {agronomdan|kimdan?} maslahat oldik.' },
        ],
      },
    },
    {
      title: 'Takrorlash',
      emoji: '🔁',
      reveal: [
        { q: 'Qo‘shma ot qachon ajratib yoziladi?', a: 'Ikkinchi qismi atoqli ot bo‘lsa: Markaziy Osiyo, Quyi Chirchiq.' },
        { q: 'Rasmiy va norasmiy nutq farqi?', a: 'Rasmiy — aniq, xolis; norasmiy — samimiy, erkin.' },
        { q: 'Juft sifat qanday yoziladi?', a: 'Chiziqcha bilan: esli-hushli; -u/-yu bilan bo‘lsa ajratib: yakka-yu yagona.' },
      ],
    },
    {
      title: 'Ijodiy matn',
      emoji: '✍️',
      mission: { t: '«Mening kasbim – mening kelajagim»', d: '8–10 gaplik ijodiy matn yozing. Kamida 2 ta sifat darajasi, 1 ta qo‘shma yoki juft sifat va 1 ta tasviriy ifoda ishlating.', sec: 900 },
    },
  ],

  /* ───────────── 50-dars. 3-BSB. Tasviriy matn yaratish ───────────── */
  'ot6-50': [
    {
      title: '3-BSB. Tasviriy matn yaratish',
      emoji: '📝',
      text: '«Dehqon yurtni boqadi», «Kompyuter grafikasi» va «Teleboshlovchi bo‘lib qolsam» bo‘limlari bo‘yicha summativ baholash. O‘quvchi berilgan mavzulardan birida tasviriy matn yaratadi.',
      facts: [
        { n: '50', l: 'ball — jami' },
        { n: '40', l: 'daqiqa' },
        { n: '120–150', l: 'so‘z' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Mavzular va mezonlar darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Mavzular',
      emoji: '🗒️',
      list: ['«Kuzgi dala»', '«Kelajakdagi kompyuter studiyasi»', '«Sevimli teleko‘rsatuvim boshlovchisi»', '«Mahallamizdagi eng chiroyli bog‘»'],
    },
    {
      title: 'Matnda bo‘lishi kerak',
      emoji: '✅',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'Mavzuga mos, qiziqarli.' },
        { e: '2', t: 'Tasvir', d: 'Narsa yoki joyning ko‘rinishi, rangi, hidi, ovozi.' },
        { e: '3', t: 'Badiiy vositalar', d: 'O‘xshatish, jonlantirish, tasviriy ifoda.' },
        { e: '4', t: 'Sifatlar', d: 'Har xil darajadagi, qo‘shma va juft sifatlar.' },
        { e: '5', t: 'Xulosa', d: 'Kayfiyat yoki taassurot bilan yakunlash.' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Mavzuga moslik va tasviriylik', '10'],
          ['Tuzilish: sarlavha, boshlanish, yakun', '8'],
          ['Badiiy vositalar (o‘xshatish, jonlantirish, tasviriy ifoda)', '10'],
          ['Sifatlarning o‘rinli qo‘llanishi', '7'],
          ['Imlo (qo‘shma ot va sifatlar ham)', '10'],
          ['Tinish belgilari', '5'],
        ],
      },
    },
    {
      title: 'Namuna boshlanmalar',
      emoji: '💡',
      examples: ['Kuz dalaga sokin qadamlar bilan kirib keldi...', 'Kelajakdagi studiyada devorlar ham ekranga aylangan edi...', 'Sevimli boshlovchim ekranda paydo bo‘lishi bilan...'],
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '45–50 — a’lo; 35–44 — yaxshi; 25–34 — qoniqarli; 0–24 — qayta ishlash kerak.' },
    },
  ],
};
