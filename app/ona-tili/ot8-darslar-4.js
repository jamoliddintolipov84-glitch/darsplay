/* 8-sinf Ona tili — IV bob «Fan va texnologiyalar» (darslik, 2025: 65–85-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D4 = {
  /* ───────────── 1-dars. Buyuk yurt allomalari ───────────── */
  allomalar: [
    {
      title: 'Buyuk yurt allomalari',
      emoji: '🔭',
      text: 'Yangi bob — «Fan va texnologiyalar». «Buyuk yurt allomalari» kitobidan olingan to‘rt qismli matnda to‘rt buyuk olimning kashfiyotlari haqida o‘qiymiz.',
      cards: [
        { e: '🔢', t: 'al-Xorazmiy', d: 'Algebra va o‘nlik sanoq tizimi.' },
        { e: '🌍', t: 'Beruniy', d: 'Globus, Yerning aylanishi, geografiya.' },
        { e: '🌊', t: 'al-Farg‘oniy', d: 'Astronomiya va Nil miqyosi.' },
        { e: '⚕️', t: 'Ibn Sino', d: '«Tib qonunlari» — tibbiyot qomusi.' },
      ],
    },
    {
      title: 'Muhammad al-Xorazmiy',
      emoji: '🔢',
      text: '«Algebra» so‘zi al-Xorazmiy risolasi nomidagi «al-jabr» so‘zidan, «algoritm» esa olim nomidan kelib chiqqan.',
      steps: [
        { e: '📘', t: '20+ asar', d: 'Arifmetika, geografiya, astronomiyaga oid.' },
        { e: '🏛️', t: 'Kembrij', d: '«Qo‘shish va ayirish haqida kitob»ning lotincha tarjimasi Kembrij universiteti kutubxonasida saqlanadi.' },
        { e: '💬', t: '«Diksit Algorizmi»', d: 'Risola «al-Xorazmiy aytdi» degan ibora bilan boshlanadi.' },
        { e: '0️⃣', t: 'O‘nlik tizim', d: 'Rim raqamlarini ishlatgan Yevropaga 0–9 raqamlarining, ayniqsa 0 ning afzalligini isbotlagan.' },
      ],
    },
    {
      title: 'Abu Rayhon Beruniy',
      emoji: '🌍',
      text: 'Beruniy yirik kashfiyotlari bilan jahon tamadduniga salmoqli hissa qo‘shgan.',
      cards: [
        { e: '🌐', t: 'Globus', d: 'Taxminan 1000-yilda Yer shari globusini yasagan.' },
        { e: '🔄', t: 'Yer aylanadi', d: '«Hindiston» asarida yozgan — Galileydan qariyb 600 yil oldin.' },
        { e: '🗺️', t: 'Yangi qit’a', d: 'Okean ortida quruqlik borligini Kolumbdan ancha oldin bashorat qilgan.' },
        { e: '📐', t: 'Kenglik', d: 'Geografik kenglikni hisoblash usulini Tixo Bragedan olti asr oldin qo‘llagan.' },
      ],
      quote: { text: 'Bir daqiqa vaqtni behuda o‘tkazganim — halok bo‘lganim.', by: 'Abu Rayhon Beruniy' },
      memo: { e: '🔎', t: 'Diqqat', d: 'Darslikda «birinchi bo‘lib globus yasagan» deyilgan. Aslida tarixda ilk globus mil. av. II asrda yunon olimi Krates nomi bilan bog‘lanadi; Beruniy globusi O‘rta asr Sharqidagi eng mashhurlaridan.' },
    },
    {
      title: 'Ahmad al-Farg‘oniy va Ibn Sino',
      emoji: '🌊',
      cards: [
        { e: '🌌', t: 'al-Farg‘oniy (Alfraganus)', d: 'Astronom, matematik, muhandis. Kitobi XII–XIII asrlarda Yevropa universitetlarida asosiy darslik bo‘lgan.' },
        { e: '📏', t: 'Nil miqyosi', d: 'Qohirada Ravzo orolida suv sathini o‘lchovchi inshoot (861-yil) — o‘n bir asrdan ortiq xizmat qilgan.' },
        { e: '⚕️', t: 'Ibn Sino (Avitsenna)', d: '450 dan ortiq asari qayd etilgan, yarmiga yaqini bizgacha yetib kelgan.' },
        { e: '🌿', t: '«Tib qonunlari»', d: 'Ikkinchi kitobida o‘simliklardan tayyorlanadigan 760 ta dori haqida yozilgan.' },
      ],
    },
    {
      title: 'Yangi so‘zlar (4.1)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['nodir', 'kam topiladigan, noyob'],
          ['muhandis', 'texnika mutaxassisi, injener'],
          ['usturlob', 'yulduzlar joylashuvini aniqlaydigan asbob'],
          ['to‘g‘on', 'suv oqimini to‘sish va boshqarish inshooti'],
          ['risola', 'biror masalaga bag‘ishlangan ilmiy asar'],
          ['muqaddam', 'burun, ilgari, oldin'],
          ['tamaddun', 'madaniyat, sivilizatsiya'],
          ['qit’a', 'yer yuzidagi quruqlikning katta qismi'],
        ],
      },
    },
    {
      title: 'Fakt yoki fikr? (4.2)',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Fakt', 'Fikr (baho)'],
        rows: [
          { bad: 'Olim Yer shari globusini yasagan.', good: 'Beruniy — jahon tamadduniga salmoqli hissa qo‘shgan olim.' },
          { bad: 'Beruniy geografik kenglikni hisoblash usulini yaratgan.', good: 'Globusdan har bir ziyoli bugun ham foydalanmoqda.' },
          { bad: 'Xorazmiy o‘nlik sanoq tizimining afzalligini isbotlagan.', good: 'Beruniy vaqtni qadrlaydigan shaxs bo‘lgan.' },
        ],
      },
    },
    {
      title: 'Vaqt haqida hikmatlar (4.4)',
      emoji: '⏳',
      text: 'Beruniyning vaqt haqidagi fikriga eng yaqin hikmat qaysi?',
      sents: {
        items: [
          { s: '{Bekor o‘tgan umr barvaqt o‘lim topish demakdir.|eng yaqini} (Gyote)' },
          { s: 'Aslida vaqt emas, biz o‘zimiz o‘tyapmiz. (Asqad Muxtor)' },
          { s: 'Ilm egallashda eng zarur narsa vaqtdir. (Zenon)' },
          { s: 'Vaqtini «esiz», «qaniydi»lar bilan o‘tkazgan kishining umri eng qisqa umr. (Najmiddin Kubro)' },
        ],
      },
      memo: { d: 'Beruniy ham, Gyote ham bekor o‘tgan vaqtni o‘limga tenglashtiradi.' },
    },
  ],

  /* ───────────── 2-dars. Omonimlar ───────────── */
  omonimlar: [
    {
      title: 'Omonimlar va ko‘p ma’noli so‘zlar',
      emoji: '🎭',
      text: 'Ikki so‘z bir xil yoziladi, bir xil o‘qiladi — lekin ular umuman boshqa-boshqa so‘zlar. Bunday so‘zlar omonim (shakldosh) deyiladi.',
      tree: {
        root: 'So‘zlar guruhlari (4.5)',
        branches: [
          { e: '☯️', t: 'Antonim', ex: ['avlod — ajdod', 'zarar — foyda'] },
          { e: '👯', t: 'Sinonim', ex: ['katta — ulkan', 'sovg‘a — hadya'] },
          { e: '🎭', t: 'Omonim', ex: ['band (band bo‘lmoq) — band (gul bandi)', 'davlat'] },
          { e: '👂', t: 'Paronim', ex: ['azim — azm', 'burch — burj'] },
        ],
      },
    },
    {
      title: 'Omonim nima?',
      emoji: '🪞',
      rule: 'Omonimlar talaffuzi va yozilishi bir xil, ammo bir-biriga bog‘liq bo‘lmagan ma’no ifodalovchi birliklardir.',
      sents: {
        items: [
          { s: 'Kechqurun bir {qadoq|o‘lchov} choy oldim.' },
          { s: 'Kafti {qadoq|qavariq} bo‘lgan dehqon.' },
          { s: 'Eski temirni {zang|oksid} bosibdi.' },
          { s: 'Uzoqdan qo‘ng‘iroq {zangi|ovoz} eshitildi.' },
          { s: 'Osmonda {chaqmoq|tabiat hodisasi} chaqnadi.' },
          { s: 'Choyga {chaqmoq|qand turi} qand soldi.' },
        ],
      },
    },
    {
      title: 'Omonim ≠ ko‘p ma’noli so‘z',
      emoji: '⚖️',
      text: 'Omonimlarni ko‘p ma’noli so‘zlardan farqlash kerak.',
      compare: {
        plain: true,
        labels: ['Omonim', 'Ko‘p ma’noli so‘z'],
        rows: [
          { bad: 'Bir xil shaklli turli so‘zlar', good: 'Bitta so‘zning turli ma’nolari' },
          { bad: 'Ma’nolar o‘zaro bog‘liq emas', good: 'Ma’nolar o‘zaro bog‘liq' },
          { bad: 'burun (yuz qismi) — burun (avval)', good: 'burun (yuz qismi) — burun (choynak qismi)' },
          { bad: 'ko‘k (osmon) — ko‘k (rang)? Bog‘liq!', good: 'Shuning uchun bunday holat ko‘pincha ko‘p ma’nolilik hisoblanadi.' },
        ],
      },
      memo: { e: '🔑', d: 'Tekshirish usuli: ikki ma’no o‘rtasida «ko‘prik» topa olasizmi? Choynakning burni yuzdagi burunga o‘xshaydi — ko‘prik bor, demak, ko‘p ma’noli. «Burun» (avval) bilan aloqa yo‘q — omonim.' },
    },
    {
      title: 'Lug‘atda omonimlar',
      emoji: '📕',
      text: 'Izohli lug‘atlarda omonim so‘zlar rim raqamlari bilan alohida-alohida beriladi:',
      cards: [
        { e: 'Ⅰ', t: 'Rasm I', d: 'Qo‘lda chizilgan, bosma yoki fotografik tasvir, surat.' },
        { e: 'Ⅱ', t: 'Rasm II', d: 'Jamiyatda odat hukmiga kirgan tartib-qoida; urf, udum, taomil.' },
      ],
      sents: {
        items: [
          { s: 'Ukam chiroyli {rasm|I} chizdi.' },
          { s: 'Bayramda bir-birini tabriklash {rasm|II} bo‘lgan.' },
        ],
      },
      memo: { d: '4.7: band, dam, erish, kech, luqma, soz, tom, xayr, chek, chog‘ — har birining shakldoshini toping.' },
    },
    {
      title: 'Maqollardagi omonimlar (4.8)',
      emoji: '💬',
      sents: {
        items: [
          { s: '{Yuzga|son} kirsang, {yuz|son} yil o‘qi.', d: 'yuz — chehra degan omonimi ham bor.' },
          { s: 'Aql ko‘pga yetkazar, hunar — {ko‘kka|osmon}.', d: 'ko‘k — rang.' },
          { s: 'Ilmi borni {yosh|yil} dema, ilmi yo‘qni bosh dema.', d: 'yosh — ko‘z yoshi.' },
          { s: 'Oltin {olma|fe’l}, bilim ol, bilim olsang, bilib ol.', d: 'olma — meva.' },
        ],
      },
    },
    {
      title: 'Tuyuq — omonimlar san’ati (4.9)',
      emoji: '🎼',
      text: 'Tuyuq — to‘rt misrali she’r. Uning qofiyasi omonim so‘zlar asosida quriladi, shuning uchun omonimlar tuyuqning asosiy badiiy vositasi hisoblanadi.',
      morph: {
        title: 'Omonim qofiya qanday quriladi (namuna)',
        items: [
          { parts: [{ t: 'yoz', l: 'fasl', c: 'amber' }, { t: 'yoz', l: 'yozmoq', c: 'blue' }, { t: 'yoz', l: 'yoymoq (dasturxon yoz)', c: 'rose' }] },
          { parts: [{ t: 'ot', l: 'hayvon', c: 'amber' }, { t: 'ot', l: 'ism', c: 'blue' }, { t: 'ot', l: 'otmoq', c: 'rose' }] },
        ],
      },
      memo: { d: 'Tuyuqda misralar oxiridagi so‘z bir xil eshitiladi, lekin har safar boshqa ma’noda keladi. O‘quvchi ma’noni topgach, shoirning mahoratiga qoyil qoladi. Tuyuqlarni Alisher Navoiy va Zahiriddin Bobur devonlaridan topib o‘qing.' },
    },
  ],

  /* ───────────── 3-dars. Bioinformatika ───────────── */
  bioinformatika: [
    {
      title: '«Bioinformatika qanday fan?»',
      emoji: '🧬',
      text: 'Baxtiyor Sheraliyevning ilmiy-ommabop maqolasi. Bir necha o‘n yil avval biologiya va informatika alohida fanlar edi. Ularning kesishgan nuqtasida yangi fan paydo bo‘ldi.',
      morph: {
        items: [
          { parts: [{ t: 'bio', l: 'biologiya — hayot', c: 'firuza' }, { t: 'informatika', l: 'axborot, kompyuter', c: 'blue' }], eq: 'bioinformatika' },
        ],
      },
      rule: 'Bioinformatika — biologik ko‘rsatkichlarni ifodalashda foydalaniladigan usullar va dasturlarni ishlab chiquvchi fan.',
      ruleLabel: 'Ta’rif',
    },
    {
      title: 'Nega bu fan kerak bo‘ldi?',
      emoji: '💡',
      steps: [
        { e: '🧪', t: 'Sabab', d: 'Tajribalar ko‘paydi, biologik ma’lumotlar hajmi juda ortdi.' },
        { e: '😓', t: 'Muammo', d: 'Ularni qo‘lda tahlil qilish qiyinlashdi.' },
        { e: '💻', t: 'Yechim', d: 'Kompyuter dastur asosida hisoblaydi, guruhlaydi, tahlil qiladi.' },
        { e: '🏆', t: 'Natija', d: 'Ish aniq va tez bajariladi; dasturlashni biladigan biologga talab katta.' },
      ],
      memo: { d: 'Bu — «sabab → natija» tuzilishli matn. Maqoladagi asosiy g‘oya: fanlar birlashsa (integratsiya), katta natijaga erishiladi.' },
    },
    {
      title: 'Qayerda qo‘llanadi?',
      emoji: '🗺️',
      examples: ['farmatsevtika', 'biotexnologiya', 'tibbiyot', 'biokimyo', 'biofizika', 'ekologiya', 'genetika', 'zoologiya', 'botanika'],
      memo: { d: 'Ayniqsa, turlarni aniqlashda bioinformatika usullari keng qo‘llanmoqda.' },
    },
    {
      title: 'Qisqacha tarixi',
      emoji: '🕰️',
      steps: [
        { e: '1950', t: 'Frederik Senjer', d: 'Insulin oqsilining ketma-ketligini aniqlaydi — kompyuterning ahamiyati orta boshlaydi.' },
        { e: '📗', t: 'Margaret Deyhoff', d: 'Oqsil ketma-ketliklarini to‘plab, kitob qilib chop etadi. NCBI direktori Devid Lipman uni «bioinformatikaning otasi va onasi» deydi.' },
        { e: '1970', t: 'Atama tug‘iladi', d: 'Polina Hogeveg va Ben Hesper «bioinformatika» atamasini qo‘llaydi.' },
      ],
    },
    {
      title: 'Atamalar (4.10)',
      emoji: '🔤',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['integratsiya', 'fanlarning o‘zaro birlashish jarayoni'],
          ['tadqiqotchi', 'tekshirish, o‘rganish bilan shug‘ullanuvchi'],
          ['genetika', 'irsiyat va irsiy o‘zgarishlarni o‘rganadigan fan'],
          ['insulin', 'uglevod almashinuvini tartibga soluvchi gormon'],
          ['nukleotid', 'nuklein kislotalarning tarkibiy qismi'],
          ['aminokislota', 'oqsillarni tashkil etuvchi organik birikma'],
        ],
      },
    },
    {
      title: 'Ilmiy-ommabop uslub belgilari',
      emoji: '🧾',
      text: 'Bu maqola ilmiy-ommabop uslubda yozilgan: ilmiy ma’lumot oddiy o‘quvchiga tushunarli tilda beriladi.',
      sents: {
        items: [
          { s: '{Bioinformatika|atama} — biologik ko‘rsatkichlarni ifodalovchi usullarni ishlab chiquvchi fan.' },
          { s: '{1970-yilda|sana} Polina Hogeveg va Ben Hesper bu atamani qo‘llagan.' },
          { s: '{Oddiy qilib aytganda|tushuntirish}, kompyuter biologning yordamchisiga aylandi.' },
          { s: '{Devid Lipmanning|manba} so‘zlariga ko‘ra, Deyhoff bu fanning asoschisidir.' },
        ],
      },
    },
  ],

  /* ───────────── 4-dars. Aniqlovchi ───────────── */
  aniqlovchi: [
    {
      title: 'Aniqlovchi',
      emoji: '🏷️',
      text: '«Kompyuter unga yuklangan dastur asosida hisoblaydi.» Qanday dastur? — yuklangan. «Yuklangan» so‘zi dasturning belgisini bildirib, unga «yorliq» yopishtiryapti. Bu — aniqlovchi.',
      rule: 'Aniqlovchilar shaxs, narsa-buyum, joyning belgisi hamda qarashliligini bildirib, qanday? qanaqa? qaysi? nechta? nechanchi? kimning? nimaning? qayerning? so‘roqlaridan biriga javob bo‘ladi.',
    },
    {
      title: 'Aniqlovchi turlari',
      emoji: '🌳',
      tree: {
        root: 'Aniqlovchi',
        branches: [
          { e: '🎨', t: 'Sifatlovchi', d: 'Belgi-xususiyatni bildiradi. Qanday? qaysi? nechanchi?', ex: ['ezgu niyat', 'uchinchi qavat', 'mana bu bino', 'oqar daryo', 'g‘ir-g‘ir shabada'] },
          { e: '🔑', t: 'Qaratqich', d: 'Qarashlilikni bildiradi. Kimning? nimaning?', ex: ['mening orzum', 'olimning ixtirosi', 'yurt ravnaqi', 'shahar ko‘chalari'] },
          { e: '🪪', t: 'Izohlovchi', d: 'Shaxs yoki narsani boshqacha nom bilan ifodalaydi.', ex: ['akademik G‘ulomov', 'To‘lqin bobo', 'dasturchi-muhandis'] },
        ],
      },
    },
    {
      title: 'Gaplarda aniqlovchilar',
      emoji: '🔎',
      sents: {
        items: [
          { s: '{Rivojlangan|sifatlovchi} davlatlar ilm-fanga katta e’tibor beradi.' },
          { s: '{Beruniyning|qaratqich} kashfiyoti dunyoni hayratga soldi.' },
          { s: '{Dong‘i ketgan|sifatlovchi} astronom {uchinchi|sifatlovchi} qavatda yashaydi.' },
          { s: '{Akademik|izohlovchi} G‘ulomov ma’ruza qildi.' },
          { s: '{Kompyuterlarning|qaratqich} ahamiyati tobora ortmoqda.' },
          { s: '{G‘ir-g‘ir|sifatlovchi} shabada esdi.' },
        ],
      },
      memo: { d: 'Aniqlovchi gapda asosan ot bilan ifodalangan bo‘laklarga bog‘lanadi va doim ulardan oldin keladi.' },
    },
    {
      title: 'Izohlovchi',
      emoji: '🪪',
      rule: 'Izohlovchi aniqlovchining bir ko‘rinishi bo‘lib, shaxs yoki narsani boshqacha nom bilan ifodalaydi. U unvon, kasb, laqab, qarindoshlik, jins, o‘xshatish, taxallus kabilarni ifodalash uchun xizmat qiladi.',
      morph: {
        items: [
          { parts: [{ t: 'akademik', l: 'unvon', c: 'violet' }, { t: 'G‘ulomov', l: 'nom', c: 'blue' }] },
          { parts: [{ t: 'direktor', l: 'kasb', c: 'violet' }, { t: 'Azizov', l: 'nom', c: 'blue' }] },
          { parts: [{ t: 'To‘lqin', l: 'nom', c: 'blue' }, { t: 'bobo', l: 'qarindoshlik', c: 'violet' }] },
          { parts: [{ t: 'shoir', l: 'kasb', c: 'violet' }, { t: 'Cho‘lpon', l: 'taxallus', c: 'blue' }] },
        ],
      },
    },
    {
      title: 'Aniqlovchi qaysi so‘z turkumi bilan ifodalanadi? (4.16)',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Bektemirning|ot} uyi katta.' },
          { s: '{To‘rt-besh kishilik|son} xona bo‘sh turibdi.' },
          { s: '{Ana shu|olmosh} kitobni o‘qing.' },
          { s: '{Ziyrak|sifat} bola darhol tushundi.' },
          { s: '{Mayin esgan|sifatdosh} shabada yuzni siladi.' },
          { s: '{Gurs-gurs|taqlid} qadam tovushi eshitildi.' },
        ],
      },
    },
    {
      title: 'Hukmlarni tekshiramiz (4.17)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'To‘g‘risi'],
        rows: [
          { bad: '«Ertaga bo‘ladigan olimpiadada» — aniqlovchi bitta so‘z.', good: 'Aniqlovchi so‘z birikmasi bilan ifodalangan: «ertaga bo‘ladigan».' },
          { bad: '«Ko‘rgazmadagi suratlar yoqdi» — aniqlovchi yo‘q.', good: '«Ko‘rgazmadagi» — aniqlovchi.' },
          { bad: '«Tikansiz gul, sadafsiz dur, mashaqqatsiz hunar» — ikkita aniqlovchi.', good: 'Uchta aniqlovchi.' },
          { bad: '«G‘ir-g‘ir shabada» — sifat bilan ifodalangan.', good: 'Taqlid so‘z bilan ifodalangan.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri hukmlar: «direktor Azizov»da izohlovchi bor; «ko‘z ko‘rib, quloq eshitmagan xabar»da aniqlovchi ibora bilan ifodalangan.' },
    },
    {
      title: 'Matndan aniqlovchilar (4.12, 4.15)',
      emoji: '🧬',
      compare: {
        plain: true,
        labels: ['Qarashlilik (qaratqich)', 'Belgi (sifatlovchi)'],
        rows: [
          { bad: 'kompyuterlarning ahamiyati', good: 'rivojlangan davlatlar' },
          { bad: 'biologiyaning sohasi', good: 'biologik ma’lumotlar' },
          { bad: 'hujayraning holati', good: 'integratsiyalashgan fanlar' },
          { bad: 'insulin oqsilining ketma-ketligi', good: 'yuqori daromad' },
        ],
      },
      memo: { d: 'Matndagi omonimlar: tur (biologik tur) — tur (bosqich); bozor (savdo joyi) — mehnat bozori.' },
    },
  ],

  /* ───────────── 5-dars. Tovush o‘zgarishlari. Kartogramma ───────────── */
  'tovush-ozgarishi': [
    {
      title: 'Hikoyat: «Ming yil umr ko‘ring» (4.18)',
      emoji: '📜',
      text: 'Bo‘sh o‘rinlarni aniqlovchilar bilan to‘ldirsak, hikoyat jonlanadi:',
      sents: {
        items: [
          { s: '{Bir|aniqlovchi} {mo‘tabar|aniqlovchi} odam {fozil|aniqlovchi} olimni majlisiga taklif qiladi.' },
          { s: 'Olim unga: «{Ming|aniqlovchi} yil umr ko‘ring», — deydi.' },
          { s: 'Olim tushuntiradi: o‘lgandan keyin qolgan {yaxshi|aniqlovchi} nom — yana bir umr.' },
        ],
      },
      memo: { e: '🌟', d: 'Xulosa: insonning yaxshi nomi va qilgan yaxshiligi uni xalq xotirasida abadiy yashatadi.' },
    },
    {
      title: 'Aniqlovchili birikmalardagi xatolar (4.19)',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'olimlarni fikrlari', good: 'olimlarning fikrlari', why: 'Qaratqich aniqlovchi -ning bilan.' },
          { bad: 'seni savoling', good: 'sening savoling' },
          { bad: 'muammoni oldini olmoq', good: 'muammoning oldini olmoq' },
          { bad: 'kompyuterni ekrani', good: 'kompyuterning ekrani' },
          { bad: 'noyop eksponatlar', good: 'noyob eksponatlar' },
          { bad: 'aqilli robotlar', good: 'aqlli robotlar' },
          { bad: 'qutib yog‘dulari', good: 'qutb yog‘dulari' },
          { bad: 'tarixning muzeyi', good: 'tarix muzeyi', why: 'Bu yerda -ning ortiqcha.' },
          { bad: 'raqamlik platformalar', good: 'raqamli platformalar' },
        ],
      },
    },
    {
      title: 'Tovush o‘zgarishlarining 3 turi',
      emoji: '🔄',
      text: 'So‘zga qo‘shimcha qo‘shilganda asosda yoki qo‘shimchada tovush o‘zgarishi mumkin:',
      tree: {
        root: 'Tovush o‘zgarishi',
        branches: [
          { e: '🔁', t: 'Almashish', d: 'Bir tovush boshqasiga aylanadi.', ex: ['tilak + im → tilagim', 'bir + ta → bitta', 'tara + q → taroq'] },
          { e: '✂️', t: 'Tushish', d: 'Tovush tushib qoladi.', ex: ['shahar + im → shahrim', 'yig‘i + la → yig‘la', 'sust + ay → susay'] },
          { e: '➕', t: 'Orttirilish', d: 'Yangi tovush qo‘shiladi.', ex: ['obro‘ + im → obro‘yim', 'orzu + im → orzuyim'] },
        ],
      },
    },
    {
      title: 'So‘z yasalishida tovush o‘zgarishi (4.21)',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'tara', l: 'a → o' }, { t: 'q', c: 'violet' }], eq: 'taroq' },
          { parts: [{ t: 'sayra', l: 'a → o' }, { t: 'q', c: 'violet' }], eq: 'sayroq' },
          { parts: [{ t: 'ikki', l: 'i tushadi' }, { t: 'ala', c: 'violet' }], eq: 'ikkala' },
          { parts: [{ t: 'buyur', l: 'u tushadi' }, { t: 'q', c: 'violet' }], eq: 'buyruq' },
          { parts: [{ t: 'men', l: 'n tushadi' }, { t: 'ning', c: 'amber' }], eq: 'mening' },
          { parts: [{ t: 'sen', l: 'n tushadi' }, { t: 'ning', c: 'amber' }], eq: 'sening' },
        ],
      },
    },
    {
      title: 'Imlo (4.22)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'soviq, quriq', good: 'sovuq, quruq' },
          { bad: 'yurakga, yo‘lakga', good: 'yurakka, yo‘lakka' },
          { bad: 'tuproqga', good: 'tuproqqa' },
          { bad: 'bargka', good: 'bargga', why: 'g bilan tugagan so‘zga -ga.' },
          { bad: 'tayoqi, ravnag‘i', good: 'tayog‘i, ravnaqi', why: 'Ko‘p bo‘g‘inli so‘zda q → g‘, lekin ravnaq — ravnaqi (o‘zlashma).' },
          { bad: 'o‘qivchi', good: 'o‘quvchi' },
          { bad: 'shovilla', good: 'shovulla' },
        ],
      },
      memo: { d: 'To‘g‘ri yozilganlar: tokka, yaproqqa, bog‘ga, uzoqqa, tog‘ga, tilagim, obro‘yim, orzuyim, gurulla, lovulla.' },
    },
    {
      title: 'Kartogramma (4.23)',
      emoji: '🗺️',
      text: 'Kartogramma — xaritada hududlarni rang bilan bo‘yab, ko‘rsatkichni ifodalash usuli. Darslikda 2023-yildagi internet abonentlari soni ko‘rsatilgan:',
      facts: [
        { n: '6274', l: 'Toshkent shahri — eng ko‘p' },
        { n: '3752', l: 'Farg‘ona' },
        { n: '2706', l: 'Samarqand' },
        { n: '749', l: 'Sirdaryo — eng kam' },
      ],
      memo: { e: '⚠️', d: '«Toshkent viloyatida abonentlar eng ko‘p» degan hukm noto‘g‘ri: eng ko‘p — Toshkent shahrida. Shahar va viloyatni adashtirmang!' },
    },
    {
      title: 'Kartogramma, jadval yoki diagramma? (4.24–4.25)',
      emoji: '📊',
      compare: {
        plain: true,
        labels: ['Shakl va afzalligi', 'Kamchiligi'],
        rows: [
          { bad: '🗺️ Kartogramma — hududlarning joylashuvi ko‘rinadi', good: 'Aniq raqam ko‘rinmaydi' },
          { bad: '📋 Jadval — aniq raqamlar beriladi', good: 'Taqqoslash qiyinroq' },
          { bad: '📊 Diagramma — taqqoslash oson, ko‘rgazmali', good: 'Joylashuv ko‘rinmaydi' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Samolyot tarixi. Aniq va mavhum otlar ───────────── */
  'aniq-mavhum': [
    {
      title: '«Samolyot qachon yaratilgan?»',
      emoji: '✈️',
      audio: A8['aniq-mavhum'],
      text: 'Samolyot, tayyora, uchoq — qaysi biri sizga qulay? Audiomatnni tinglab, samolyot tarixini bilib olamiz.',
      steps: [
        { e: '🎨', t: 'Leonardo da Vinchi', d: 'Qanotlar bilan uchish rejasini birinchilardan bo‘lib o‘ylab topgan.' },
        { e: '1660', t: 'Robert Guk', d: 'Uchish apparatini qurishga urinib ko‘radi.' },
        { e: '⚙️', t: 'Jorj Keyli', d: 'Samolyot qurishga imkon beruvchi parrak ustida ishlagan.' },
        { e: '1882', t: 'Aleksandr Mojayskiy', d: 'Bug‘ dvigatelli samolyotni sinab ko‘rgan.' },
        { e: '1903', t: 'Aka-uka Raytlar', d: '«Flayer-1»ga yengil dvigatel o‘rnatib, uni uchirishadi.' },
      ],
      memo: { e: '🔎', t: 'Diqqat', d: 'Audiomatnda Mojayskiy birinchi parvozga erishgani aytiladi. Lekin ko‘pchilik tarixchilar dvigatelli boshqariladigan birinchi parvozni aka-uka Raytlar (1903) nomi bilan bog‘laydi.' },
    },
    {
      title: 'Atamalar (4.28)',
      emoji: '🔤',
      morph: {
        items: [
          { parts: [{ t: 'asbob, moslama', c: 'slate' }], eq: 'apparat' },
          { parts: [{ t: 'dvigatelsiz uchburchak qanot', c: 'slate' }], eq: 'deltaplan' },
          { parts: [{ t: 'harakatlantiruvchi parrak', c: 'slate' }], eq: 'vint' },
          { parts: [{ t: 'loyiha tuzuvchi', c: 'slate' }], eq: 'konstruktor' },
          { parts: [{ t: 'energiyani harakatga aylantiruvchi', c: 'slate' }], eq: 'dvigatel' },
          { parts: [{ t: 'havo harakati fani', c: 'slate' }], eq: 'aerodinamika' },
        ],
      },
    },
    {
      title: 'Aniq va mavhum otlar',
      emoji: '👁️',
      text: 'Dengiz, gazeta, minorani ko‘rib, ushlab bilamiz. Do‘stlik, odamiylikni-chi? Ularni faqat his qilamiz, tasavvur qilamiz.',
      tree: {
        root: 'Otlar',
        branches: [
          { e: '✋', t: 'Aniq otlar', d: 'Sezgi a’zolarimiz orqali anglaydigan tushunchalar.', ex: ['olim', 'qurilma', 'maktab', 'kitob', 'changyutkich', 'bino'] },
          { e: '💭', t: 'Mavhum otlar', d: 'Tafakkur va tasavvur orqali idrok qilinadigan tushunchalar.', ex: ['fikr', 'tuyg‘u', 'sevgi', 'tilak', 'dadillik', 'o‘kinch', 'odamgarchilik'] },
        ],
      },
      memo: { e: '🧪', d: 'Sinov: bu narsani ko‘rsa, ushlasa, eshitsa, hidlasa yoki tatisa bo‘ladimi? Bo‘lsa — aniq ot. Faqat his qilinsa yoki o‘ylansa — mavhum ot.' },
    },
    {
      title: 'Ko‘plik qo‘shimchasi va ma’no',
      emoji: '➕',
      rule: 'Aniq otlar ko‘plik shaklida qo‘llanganda ko‘plik ma’nosini bildiradi. Mavhum otlar ko‘plik shaklida qo‘llanganda kuchaytirish, ta’kidlash ma’nolarini ifodalaydi.',
      sents: {
        items: [
          { s: 'Javonda {kitoblar|ko‘plik} terilgan.' },
          { s: 'Osmonda {samolyotlar|ko‘plik} uchib o‘tdi.' },
          { s: 'U o‘z qalbida kechayotgan {tuyg‘ularning|kuchaytirish} nomini bilmas edi.' },
          { s: 'Uni turfa {xayollar|kuchaytirish} o‘z og‘ushiga oldi.' },
        ],
      },
    },
    {
      title: 'Matndan otlar (4.30)',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['Aniq otlar', 'Mavhum otlar'],
        rows: [
          { bad: 'havo, apparat, qush', good: 'g‘oya, fikr, quvvat' },
          { bad: 'qanot, samolyot, bug‘', good: 'balandlik, vaqt, tezlik' },
          { bad: 'vint, dvigatel, rul', good: 'parvoz, samolyotsozlik' },
          { bad: 'parrak, model, sxema', good: 'buyurtma' },
        ],
      },
    },
    {
      title: 'Mavhum otlar qanday yasaladi?',
      emoji: '🏭',
      text: 'Ko‘p mavhum otlar -lik, -chilik, -garchilik, -ch, -inch qo‘shimchalari bilan yasaladi:',
      morph: {
        items: [
          { parts: [{ t: 'dadil' }, { t: 'lik', c: 'violet' }], eq: 'dadillik' },
          { parts: [{ t: 'odam' }, { t: 'garchilik', c: 'violet' }], eq: 'odamgarchilik' },
          { parts: [{ t: 'o‘kin' }, { t: 'ch', c: 'violet' }], eq: 'o‘kinch' },
          { parts: [{ t: 'sev' }, { t: 'inch', c: 'violet' }], eq: 'sevinch' },
          { parts: [{ t: 'mehribon' }, { t: 'chilik', c: 'violet' }], eq: 'mehribonchilik' },
        ],
      },
      memo: { d: 'Tub mavhum otlar ham bor: fikr, sevgi, tilak, g‘oya, vaqt.' },
    },
  ],

  /* ───────────── 7-dars. Paronimlar ───────────── */
  paronimlar: [
    {
      title: 'Mavhum otlarni tahlil qilamiz (4.31)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Milliy bayramlarimiz insoniyatni {hamjihatlikka|mavhum ot}, {birodarlikka|mavhum ot} va {samimiyatga|mavhum ot} chorlaydi.' },
          { s: '{Sevinch|mavhum ot} esdan chiqadi-yu, {qayg‘u|mavhum ot} unutilmaydi.' },
          { s: 'U turfa {xayollar|ko‘plikda} og‘ushida qoldi.' },
        ],
      },
      memo: { d: '«Bu mehmonimiz — shaharlik» gapida mavhum ot yo‘q: «shaharlik» — shaxsni bildiradi.' },
    },
    {
      title: 'Paronimlar',
      emoji: '👂',
      text: 'Ba’zi so‘zlar talaffuzda deyarli bir xil eshitiladi, ammo ma’nosi butunlay boshqa. Bitta harf xatosi — butun gap ma’nosini o‘zgartiradi!',
      rule: 'Paronimlar talaffuzi bir xil yoki bir-biriga yaqin, ammo yozilishi va ma’nosi har xil bo‘lgan so‘zlardir.',
      morph: {
        items: [
          { parts: [{ t: 'tussiz', l: 'rangsiz', c: 'blue' }, { t: 'tuzsiz', l: 'sho‘r emas', c: 'rose' }] },
          { parts: [{ t: 'afzal', l: 'ustun', c: 'blue' }, { t: 'abzal', l: 'ot anjomi', c: 'rose' }] },
          { parts: [{ t: 'sher', l: 'hayvon', c: 'blue' }, { t: 'she’r', l: 'nazm', c: 'rose' }] },
          { parts: [{ t: 'adib', l: 'yozuvchi', c: 'blue' }, { t: 'adip', l: 'jiyak, hoshiya', c: 'rose' }] },
          { parts: [{ t: 'surat', l: 'rasm', c: 'blue' }, { t: 'sur’at', l: 'tezlik', c: 'rose' }] },
        ],
      },
    },
    {
      title: 'Paronimlar nega muhim?',
      emoji: '⚠️',
      text: 'Paronim so‘zlar talaffuz jihatidan o‘xshash bo‘lgani uchun badiiy adabiyotda qofiya sifatida ishlatiladi.',
      rule: 'Paronimlarni bilmaslik so‘z qo‘llash bilan bog‘liq xatolarni yuzaga keltiradi.',
      compare: {
        rows: [
          { bad: 'Hiyla tajribasiz ekansiz.', good: 'Xiyla tajribasiz ekansiz.', why: 'xiyla — ancha; hiyla — makr, aldov.' },
          { bad: 'Mashina katta surat bilan ketdi.', good: 'Mashina katta sur’at bilan ketdi.' },
          { bad: 'U asr bo‘lib qoldi.', good: 'U asir bo‘lib qoldi.' },
        ],
      },
    },
    {
      title: 'Paronim juftlar (4.33)',
      emoji: '👯',
      sents: {
        items: [
          { s: 'Devorda chiroyli {surat|rasm} osig‘liq. Ish {sur’ati|tezlik} oshdi.' },
          { s: 'Yangi {asr|yuz yil} boshlandi. Jangda {asir|tutqun} olindi.' },
          { s: 'Daftarga {qayd|yozuv} qildi. Uyiga {qayt|qaytmoq}di.' },
          { s: 'Bir soat qoldi, {xolos|faqat}. Qiyinchilikdan {xalos|qutulish} bo‘ldi.' },
          { s: 'Qorda {iz|oyoq izi} qoldi. Oshxonadan yoqimli {is|hid} keldi.' },
          { s: 'Qadimda {shoh|podshoh} hukmron edi. Daraxt {shoxi|novda} sindi.' },
        ],
      },
    },
    {
      title: 'Mos so‘zni tanlaymiz (4.34, 4.37)',
      emoji: '🎯',
      sents: {
        items: [
          { s: 'Halol non jahon {ganjidan|xazina} afzalroq.', d: 'ganch — suvoq materiali.' },
          { s: 'Qalb {amr|buyruq} etsa, aql unga bo‘ysunar.', d: 'amir — hukmdor.' },
          { s: 'Olim bo‘lishga {azm|qat’iy niyat} qilgan.', d: 'azim — ulkan.' },
          { s: 'Bozorda {lahm|yog‘siz} go‘shtning narxi oshdi.' },
          { s: 'Aqling {raso|yetuk} bo‘lsa, vaqtingni behuda o‘tkazma.' },
          { s: 'Nasiya sariyog‘dan {naqd|darhol} o‘pka yaxshi.' },
        ],
      },
    },
    {
      title: 'Izohga mos paronim (4.36)',
      emoji: '📖',
      compare: {
        plain: true,
        labels: ['So‘z', 'Paronimi'],
        rows: [
          { bad: 'kompas — dunyo tomonlarini aniqlaydigan asbob', good: 'kompost — chiqindidan tayyorlangan o‘g‘it' },
          { bad: 'mahal — vaqt, payt', good: 'mahol — amalga oshishi qiyin' },
          { bad: 'burch — majburiy vazifa', good: 'burj — 12 yulduz turkumidan biri' },
          { bad: 'ganch — suvoq materiali', good: 'ganj — xazina, boylik' },
        ],
      },
    },
    {
      title: 'Loyiha: paronimlar lug‘ati (4.38)',
      emoji: '📒',
      text: 'Izohli lug‘atdan 10 ta paronim juftlik topib, kichik o‘quv lug‘ati tayyorlang. Lug‘at maqolasi namunasi:',
      table: {
        head: ['Juftlik', 'Kelib chiqishi', 'Turkumi', 'Izoh'],
        rows: [
          ['mox', 'ruscha', 'ot', 'zax yerda o‘sadigan mayda o‘simlik'],
          ['moh', 'arabcha', 'ot', 'oy (osmon jismi); 28–31 kunlik muddat'],
        ],
      },
      memo: { d: 'Taqdimot 2–3 daqiqadan oshmasin; nega aynan shu so‘zlarni tanlaganingizni izohlang.' },
    },
  ],

  /* ───────────── 8-dars. Lug‘at taqdimoti. Muqobil so‘zlar ───────────── */
  'muqobil-sozlar': [
    {
      title: 'Lug‘at taqdimoti (4.39–4.40)',
      emoji: '🎤',
      steps: [
        { e: '🗣️', t: 'Taqdim eting', d: 'Ishingiz haqida qisqa nutq; nega bu paronimlarni tanladingiz?' },
        { e: '⏱️', t: '2–3 daqiqa', d: 'Qisqa va aniq.' },
        { e: '💬', t: 'Baho bering', d: 'Sinfdoshingiz ishidagi yutuq va kamchilikni dalil bilan ayting.' },
        { e: '✍️', t: 'Tavsiya yozing', d: 'Xatoni to‘g‘rilash uchun qisqa maslahat.' },
      ],
    },
    {
      title: 'Til sandig‘i: muqobil so‘zlar',
      emoji: '🧳',
      text: 'Isajon Sulton hayotimizga kirib kelgan chet so‘zlar uchun o‘zbekcha muqobillar taklif qiladi:',
      compare: {
        plain: true,
        labels: ['Chet so‘z', 'Taklif etilgan muqobil'],
        rows: [
          { bad: 'poverbank', good: 'kuchluq; quvvatlagich' },
          { bad: 'barsetka (italyancha «borsetta»)', good: 'yonqopchiq, belqopchiq' },
          { bad: 'shtrix-kod', good: '«tamg‘a-chiziq» yoki «paysa»' },
          { bad: 'keshbek', good: 'qaytiq' },
        ],
      },
      memo: { d: 'Tilimiz narsa ifodalovchi so‘zlarga boy: to‘rva, xalta, qop, qopchiq, kissa, cho‘ntak, hamyon...' },
    },
    {
      title: 'Muqobil so‘z qanday yasaladi?',
      emoji: '🏭',
      morph: {
        items: [
          { parts: [{ t: 'quvvat', l: 'asos' }, { t: 'la', c: 'violet' }, { t: 'gich', l: 'asbob', c: 'violet' }], eq: 'quvvatlagich' },
          { parts: [{ t: 'qayt', l: 'asos' }, { t: 'iq', l: 'so‘z yasovchi', c: 'violet' }], eq: 'qaytiq' },
          { parts: [{ t: 'yon', l: 'asos' }, { t: 'qopchiq', l: 'asos', c: 'firuza' }], eq: 'yonqopchiq' },
        ],
      },
      rule: 'Yangi tushunchaga muqobil so‘z tanlashda tilimizdagi eski so‘zlarga yangi ma’no yuklash ham mumkin.',
      memo: { e: '🪙', t: '«Paysa» so‘zi', d: 'Bir vaqtlar mayda pulni bildirgan. Eski turk uluslarida u kishining kimligi va rutbasini ko‘rsatuvchi nishon-yorliq bo‘lgan.' },
    },
    {
      title: 'Yakuniy ijodiy ish (4.42)',
      emoji: '✍️',
      text: '«Ilmli insonlarning jamiyat rivojidagi o‘rni» mavzusida 200–300 so‘zli matn tuzing.',
      steps: [
        { e: '🔭', t: 'Misol', d: 'Buyuk yurt allomalaridan birini keltiring.' },
        { e: '🧩', t: 'Til vositalari', d: 'Omonim, paronim, aniq va mavhum otlardan o‘rinli foydalaning.' },
        { e: '⚖️', t: 'Dalil', d: 'Fikrni fakt va iqtibos bilan asoslang.' },
      ],
      sents: {
        title: 'Namuna boshlanma',
        items: [
          { s: '{Ilm|mavhum ot} — xalqni yuksaltiruvchi {quvvat|mavhum ot}. Buni {al-Xorazmiyning|qaratqich aniqlovchi} kashfiyotlari isbotlaydi.' },
        ],
      },
    },
  ],
};
