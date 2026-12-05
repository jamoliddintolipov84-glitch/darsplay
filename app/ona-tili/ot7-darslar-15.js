/* 7-sinf Ona tili — 71–75-darslar (darslik: «Ona tili 7», RTM, 2022, 148–160-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan. Uyga vazifa yo‘q. */

export const OT7_D15 = {
  /* ───────────── 71-dars. So‘rovnoma natijasi tahlili. Iboralarda shakldoshlik ───────────── */
  'ot7-71': [
    {
      title: 'So‘rovnoma natijasini tahlil qilamiz',
      emoji: '📋',
      text: 'Qo‘shnilar, tanishlar orasida ikki savol bilan so‘rovnoma o‘tkazdik: «O‘zbekistondagi qaysi muzeylarni bilasiz?», «Qaysi muzeylarga borgansiz?»',
      cards: [
        { e: '🤔', t: 'Qiyinchiliklar', d: 'Ba’zilar shoshib turgan bo‘ladi, ba’zilar savolni tushunmaydi.' },
        { e: '🙅', t: 'Javob bermaganlar', d: 'Nega? Vaqti yo‘q, uyalgan yoki notanishga ishonmagan bo‘lishi mumkin.' },
        { e: '🙂', t: 'Muloyimlik', d: 'Salom, o‘zingizni tanishtirish va maqsadni aytish — javob olish kaliti.' },
        { e: '📝', t: 'Qayd', d: 'Javoblarni darhol yozib borish kerak — keyin unutiladi.' },
      ],
    },
    {
      title: 'Natija matni tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Kirish', d: 'Maqsad, kimlar orasida o‘tkazilgani, qanday savollar berilgani — bitta xatboshi.' },
        { e: '2', t: 'Asosiy qism', d: 'Har bir savol natijasi alohida xatboshida.' },
        { e: '3', t: 'Xulosa', d: 'Sizning xulosangiz va holatni yaxshilash uchun taklif.' },
      ],
      memo: { e: '🗣️', t: 'Bog‘lovchi iboralar', d: '«Birinchi navbatda...», «Keyin...», «Oxirida...», «So‘rovnomaga ko‘ra...»' },
    },
    {
      title: 'Namuna natija',
      emoji: '📄',
      doc: {
        title: '«Muzeylar va biz» so‘rovnomasi',
        text: 'So‘rovnoma mahallamizdagi 20 nafar kishi orasida o‘tkazildi. Maqsadimiz — odamlar muzeylarni qanchalik bilishini aniqlash edi. Birinchi savolga ko‘pchilik Temuriylar tarixi davlat muzeyini va Xivadagi Ichan qal’ani aytdi. Uch kishi birorta muzey nomini eslay olmadi. Ikkinchi savolga 20 kishidan faqat 8 nafari muzeyga borganini aytdi. Xulosa: muzeylar haqida bilim bor, lekin ularga borish kam. Taklifimiz — maktabda har chorakda bir marta muzeyga sayohat uyushtirish.',
        from: 'Sinf uchun namuna (raqamlar o‘ylab topilgan)',
      },
    },
    {
      title: 'Iboralarda ham shakldoshlik bor',
      emoji: '🎭',
      rule: 'Shakldoshlik nafaqat so‘zlarda, balki iboralarda ham uchraydi. Ibora hosil bo‘lishi uchun ko‘chma ma’no zarur: barcha so‘zlar o‘z ma’nosida bo‘lsa — bu ibora emas.',
      compare: {
        plain: true,
        labels: ['I ma’no', 'II ma’no'],
        rows: [
          { bad: 'onani boshga ko‘tarmoq — e’zozlamoq', good: 'xonani boshga ko‘tarmoq — to‘polon qilmoq' },
          { bad: 'joni chiqdi — o‘ldi', good: 'joni chiqdi — qattiq achchiqlandi' },
          { bad: 'yelkasiga tushdi — mas’uliyat zimmasiga tushdi', good: 'yelkasiga tushdi — og‘ir ish unga yuklandi' },
        ],
      },
      memo: { e: '⚠️', d: '«Yukni boshga ko‘tarmoq» — ibora emas: hamma so‘z o‘z ma’nosida.' },
    },
    {
      title: 'Kontekstdan topamiz',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Bolalar ustoz kelguncha xonani {boshiga ko‘tarishdi|to‘polon qilishdi}.' },
          { s: 'Farzandlar keksa onasini {boshiga ko‘tarib|e’zozlab} yurishadi.' },
          { s: 'Ukam vazani sindirganini ko‘rib, onamning {joni chiqdi|achchiqlandi}.' },
          { s: 'Otam ketgach, uy ishlari akamning {yelkasiga tushdi|mas’uliyat}.' },
        ],
      },
    },
  ],

  /* ───────────── 72-dars. Temiryo‘llar. Transport. Yo‘l harakati ───────────── */
  'ot7-72': [
    {
      title: 'Temiryo‘llar',
      emoji: '🚆',
      text: 'Bu mavzuda temiryo‘llar tarixi va ahamiyati, jamoat transporti odobi, qo‘shaloq tinish belgilari, matn tuzilishi va maqsadini o‘rganamiz.',
      cards: [
        { e: '🧳', t: 'Yo‘lovchi', d: 'Shaharlararo qulay va xavfsiz safar.' },
        { e: '📦', t: 'Yuk', d: 'Ko‘mir, don, paxta — katta hajmda tashish.' },
        { e: '⚡', t: '«Afrosiyob»', d: 'Tezyurar poyezd: Toshkent — Samarqand — Buxoro.' },
        { e: '🌿', t: 'Ekologiya', d: 'Elektr poyezdlar havoni kam ifloslaydi.' },
      ],
    },
    {
      title: 'Nega tire?',
      emoji: '➖',
      rule: 'Tire so‘zlar orasida «undan bungacha» yoki «u bunga qarshi» ma’nosida qo‘yiladi va ikki tomondan bo‘sh joy bilan ajratib yoziladi.',
      compare: {
        plain: true,
        labels: ['Yozuv', 'Ma’nosi'],
        rows: [
          { bad: 'Toshkent – Samarqand yo‘nalishi', good: 'Toshkentdan Samarqandgacha' },
          { bad: 'Toshkent – Andijon – Toshkent', good: 'borish va qaytish yo‘nalishi' },
          { bad: '«Navbahor» – «Nasaf» o‘yini', good: 'ikki jamoa bir-biriga qarshi' },
        ],
      },
    },
    {
      title: 'Temiryo‘l kesishmasida taqiqlanadi',
      emoji: '🚧',
      text: 'Darslikdagi qoidalar (qisqartirib):',
      steps: [
        { e: '🚦', t: 'Qizil ishora', d: 'Shlagbaum ochiq bo‘lsa ham svetofor taqiqlasa — kirmang.' },
        { e: '🚧', t: 'Shlagbaum', d: 'Yopiq yoki yopilayotgan bo‘lsa — kirish taqiqlanadi.' },
        { e: '🧍', t: 'Navbatchi', d: 'Tayoqcha yoki bayroqchani yuqoriga ko‘tarsa — to‘xtang.' },
        { e: '🚗', t: 'Tirbandlik', d: 'Kesishmadan keyin to‘xtab qolish xavfi bo‘lsa — kirmang.' },
        { e: '↩️', t: 'Aylanib o‘tish', d: 'Kutib turgan mashinalarni qarama-qarshi bo‘lakdan aylanib o‘tmang.' },
        { e: '📏', t: '5 metr', d: 'To‘xtash chizig‘i bo‘lmasa, shlagbaumga kamida 5 metr qolganda to‘xtang.' },
      ],
    },
    {
      title: 'Mashina relsda to‘xtab qolsa?',
      emoji: '🆘',
      text: 'Darslikdagi 5-rasm vaziyati: mashina kutilmaganda temiryo‘l ustida o‘chib qoldi. Muhokama qilamiz:',
      cards: [
        { e: '🏃', t: 'Avval odamlar', d: 'Hamma darhol mashinadan tushib, xavfsiz joyga uzoqlashadi.' },
        { e: '📞', t: 'Xabar berish', d: 'Navbatchi yoki favqulodda xizmatga darhol qo‘ng‘iroq.' },
        { e: '🚫', t: 'Qaytib kirmaslik', d: 'Narsalar uchun mashinaga qaytmaslik — hayot muhimroq.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu — muhokama uchun. Bolalar uchun eng to‘g‘ri yo‘l: temiryo‘ldan uzoqlashib, kattalarga xabar berish.' },
    },
  ],

  /* ───────────── 73-dars. Izohlar, belgilar va atamalar ───────────── */
  'ot7-73': [
    {
      title: 'Temiryo‘l atamalari',
      emoji: '🛤️',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['Bir izli temiryo‘l', 'poyezd qatnovi uchun bitta izga ega yo‘l'],
          ['Ko‘p izli temiryo‘l', 'bir nechta izga ega yo‘l'],
          ['Shlagbaum', 'qatnovni to‘xtatuvchi ko‘tarma g‘ov, to‘siq'],
          ['Temiryo‘l kesishmasi', 'avtomobil va temiryo‘lning bir tekislikda kesishishi'],
          ['Platforma', 'poyezdga chiqiladigan baland maydoncha'],
          ['Tambur', 'vagonlar orasidagi o‘tish joyi'],
        ],
      },
    },
    {
      title: 'O‘zlashma so‘zlar imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'relis', good: 'rels' },
          { bad: 'shlagbaun', good: 'shlagbaum' },
          { bad: 'svetafo‘r', good: 'svetofor' },
          { bad: 'aftobus', good: 'avtobus' },
          { bad: 'trotuvar', good: 'trotuar' },
          { bad: 'metir', good: 'metr' },
          { bad: 'inspektr', good: 'inspektor' },
        ],
      },
      memo: { e: '💡', d: 'Ko‘pchiligi rus tili orqali kirgan Yevropa so‘zlari. O‘zbekcha muqobillari: trotuar — yo‘lka, shlagbaum — g‘ov.' },
    },
    {
      title: '«Bizda maxsus chegirmalar mavjud»',
      emoji: '🎫',
      text: 'Darslikdagi e’lon (2021-yil) xalqaro poyezdlar chiptasi uchun:',
      table: {
        head: ['Qachon xarid qilinsa', 'Kupe', 'Platskart'],
        rows: [
          ['45–31 kun oldin', '45% chegirma', '35% chegirma'],
          ['30–6 kun oldin', '35% chegirma', '25% chegirma'],
          ['5 kun va undan kam', '5% ustama', '5% ustama'],
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Chegirmalar ichki yo‘nalishlar va guruh yo‘lovchilariga tatbiq etilmaydi. Shartlar darslik yozilgan vaqtga tegishli — bugun boshqacha bo‘lishi mumkin.' },
    },
    {
      title: 'To‘g‘ri yozamiz',
      emoji: '🔤',
      compare: {
        rows: [
          { bad: 'poezd', good: 'poyezd' },
          { bad: 'harid', good: 'xarid' },
          { bad: 'kupye', good: 'kupe' },
          { bad: 'vago‘n', good: 'vagon' },
          { bad: 'tadbiq', good: 'tatbiq' },
        ],
      },
      memo: { e: '🗣️', t: 'Talaffuz va imlo', d: 'Poyezd — [poyez], do‘st — [do‘s]: oxirgi undosh aytilmasa ham yoziladi.' },
    },
    {
      title: 'Vaqtni hisoblaymiz',
      emoji: '⏳',
      text: 'Dildora Bozorovaning fikri bayoni: yoshlikda vaqtni behuda sovurish relsdan chiqqan poyezdga o‘xshaydi.',
      facts: [
        { n: '5 soat', l: 'kunlik bo‘sh vaqt' },
        { n: '1800', l: 'soat bir yilda' },
        { n: '75', l: 'sutka bir yilda' },
      ],
    },
  ],

  /* ───────────── 74-dars. «Meni kichik olim deyishadi» ───────────── */
  'ot7-74': [
    {
      title: '«Meni kichik olim deyishadi»',
      emoji: '🧒',
      art: 'karvon',
      text: 'Otabek Quvvatov matni bayoni: 6-sinf o‘quvchisi Olimjon Buxoro tomondagi Qiziltepadan. U kitobxonga murojaat qilib, qishlog‘iga qanday borishni hikoya qiladi: Buyuk ipak yo‘li, Jizzax dovoni, Samarqand, Navoiy, Zarafshon ko‘prigi...',
    },
    {
      title: 'Matndagi ma’lumotlar',
      emoji: '🗺️',
      cards: [
        { e: '🐫', t: 'Buyuk ipak yo‘li', d: 'Qadimda karvonlar o‘tgan; Imom Buxoriy, Imom Termiziy ham ilm izlab shu yo‘ldan yurgan.' },
        { e: '🌊', t: 'Zarafshon', d: 'Afsonaga ko‘ra, daryo ostida qadimiy shaharning oltin darvozasi bor emish.' },
        { e: '⛰️', t: 'Jizzax dovoni', d: 'Bir vaqtlar bitta karvon zo‘rg‘a o‘tgan, endi vagonlar ham bemalol o‘tadi.' },
        { e: '🚄', t: '«Afrosiyob»', d: 'Tezyurar poyezd qoyalar ostidan o‘tib, poytaxtga tez yetkazadi.' },
      ],
    },
    {
      title: 'Olimjon kitobxonga murojaat qiladi',
      emoji: '🗨️',
      sents: {
        items: [
          { s: '{Assalomu alaykum, do‘stim!|undalma + salomlashish}' },
          { s: '{Keling|undash}, tanishib olaylik.' },
          { s: '{Esingizdami|so‘roq bilan murojaat}, Hoshimjon bor-ku...' },
          { s: 'Buni qayerdan bilasan, {deysizmi?!|savol-javob usuli}' },
        ],
      },
      memo: { e: '💡', d: 'Murojaat, so‘roq gaplar va ikkinchi shaxs fe’llari kitobxon bilan «suhbat» quradi.' },
    },
    {
      title: 'Dalil va fikr',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Dalil (matnda bor)', 'Fikr (bizning bahomiz)'],
        rows: [
          { bad: 'Olimjon 6-sinfda o‘qiydi.', good: 'Olimjon mehmondo‘st bola.' },
          { bad: 'Uning qishlog‘i Qiziltepada.', good: 'U ona yurtini juda sevadi.' },
          { bad: 'Dadasi yuk mashinasida yurgan.', good: 'Dadasi mehnatkash, tajribali haydovchi.' },
          { bad: 'Ismini bobosi qo‘ygan.', good: 'Oilada ilmga hurmat katta.' },
        ],
      },
    },
    {
      title: 'Yo‘l xaritasini chizamiz',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Toshkent', d: 'Buyuk ipak yo‘li bo‘ylab janubga.' },
        { e: '2', t: 'Jizzax dovoni', d: 'Cho‘qqidan bulutlar boshingiz tepasida.' },
        { e: '3', t: 'Samarqand', d: 'Yo‘l ikkiga bo‘linadi — Buxoro tomonga.' },
        { e: '4', t: 'Navoiy', d: 'Undan o‘tib — Qiziltepa.' },
        { e: '5', t: 'Zarafshon ko‘prigi', d: 'O‘ngga burilib 20 daqiqa — qishloq ko‘rinadi.' },
      ],
    },
  ],

  /* ───────────── 75-dars. Qo‘shaloq tinish belgilari ───────────── */
  'ot7-75': [
    {
      title: 'Qo‘shaloq tinish belgilari',
      emoji: '‼️',
      table: {
        head: ['Holat', 'Belgi', 'Misol'],
        rows: [
          ['His-hayajonli so‘roq', '?!', 'Nahot shunday joyda ham yomonliging qolmasa?!'],
          ['Kuchli hayajon', '!!! yoki ???', 'Diqqat, diqqat!!!'],
          ['Tugallanmagan so‘roq/undov', '?.. yoki !..', 'Endi nima bo‘ladi?..'],
          ['Ko‘chirma gapdan keyin', '», –', '«Yetib boraman», – dedi boshliq.'],
        ],
      },
    },
    {
      title: 'Matndan topamiz',
      emoji: '🔎',
      text: '«Meni kichik olim deyishadi» matnidagi qo‘shaloq belgilar:',
      sents: {
        items: [
          { s: 'Ahvollaringiz {qalay?!|so‘roq + hayajon}' },
          { s: 'Yaxshi {yuribsizmi?!|so‘roq + hayajon}' },
          { s: 'Buni qayerdan bilasan, {deysizmi?!|so‘roq + hayajon}' },
          { s: 'Qanday {maza!..|undov + tugallanmaganlik}' },
        ],
      },
    },
    {
      title: 'Operator e’loni',
      emoji: '📢',
      doc: {
        title: 'Ifodali o‘qing (operator ohangida)',
        text: 'Diqqat, diqqat!!! Hurmatli yo‘lovchilar, Farg‘ona vodiysidagi noqulay ob-havo va tog‘li hududlardagi kuchli yog‘ingarchilik sababli, yo‘lovchilar xavfsizligini ta’minlash maqsadida Toshkent – Andijon – Toshkent yo‘nalishidagi ayrim poyezdlar harakati vaqtincha, ya’ni bir kunga to‘xtatiladi.',
        from: '«O‘zbekiston temiryo‘llari» e’loni asosida (qisqartirildi)',
      },
    },
    {
      title: 'Do‘stga xat',
      emoji: '✉️',
      text: 'Boshqa viloyatdagi do‘stingizga uyingizga qanday kelishni Olimjondek qiziqarli qilib yozing. Avval reja:',
      steps: [
        { e: '📍', t: 'Qayerdan qayerga?', d: 'Shahar yoki tuman markazidan uyingizgacha.' },
        { e: '🚌', t: 'Transport', d: 'Poyezd, avtobus, taksi — qaysi qulay?' },
        { e: '⏱️', t: 'Vaqt va qoidalar', d: 'Qancha vaqt ketadi? Nimaga e’tibor berish kerak?' },
        { e: '🌄', t: 'Yo‘l manzarasi', d: 'Tabiat, qiziqarli joylar — tasviriy so‘zlar bilan.' },
      ],
    },
  ],
};
