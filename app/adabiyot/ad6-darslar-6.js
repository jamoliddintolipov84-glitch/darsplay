/* 6-sinf Adabiyot — 51–60-darslar (darslik: «Adabiyot 6», Z. Mirzayeva, K. Jalilov, RTM, 2022, 168–198-betlar).
   R. Fayziy, G‘afur G‘ulom, I. Yusupov (Muhammad Ali, Jonibek Subhon tarjimasi), X. Davron, O. Uayld matnlari o‘z so‘zimiz bilan bayon qilingan;
   har darsda ko‘pi bilan bitta qisqa iqtibos. CHSB matnlari o‘zimiz tuzgan. Uyga vazifa yo‘q. */

import { AD6_MEDIA as M } from './ad6-media';

export const AD6_D6 = {
  /* ───────────── 51-dars. 3-CHSB ───────────── */
  'ad6-chsb-3': [
    {
      title: '3-CHSB: III chorak yakuni',
      emoji: '📝',
      text: 'III chorakda ilmiy fantastika, sarguzasht va detektiv asarlarni, portret va sifatlashni o‘rgandik. Bugun shularni tekshiramiz.',
      memo: { e: '⏱️', d: 'Ish vaqti — 40 daqiqa. Har bir javobni izohlang.' },
    },
    {
      title: '1-topshiriq: janrni aniqlang',
      emoji: '🗂️',
      table: {
        head: ['Annotatsiya', 'Janr', 'Izoh'],
        rows: [
          ['Yosh muhandis yaratgan robot-bola o‘ziga o‘xshagan oddiy bola bilan do‘stlashadi va inson bo‘lishni orzu qiladi.', '…', '…'],
          ['Ingliz janobi pul tikib, sakson kun ichida butun dunyoni aylanib chiqishga yo‘l oladi; yo‘lda poyezd, kema va fil bilan sarguzashtlar boshidan kechiradi.', '…', '…'],
          ['Londonda qimmatbaho marvarid yo‘qoladi; izquvar oyoq izlari va bitta tugmachaga qarab o‘g‘rini topadi.', '…', '…'],
        ],
      },
    },
    {
      title: '2-topshiriq: portretni toping',
      emoji: '🖼️',
      text: 'Matn (o‘zimiz tuzdik): «Eshikdan baland bo‘yli, oriq bir kishi kirdi. Uning yengi tirsagigacha bo‘r changiga belangan, ko‘zoynagi burnining uchiga sirg‘alib tushgan edi. U kulimsirab, qo‘lidagi kitoblar to‘dasini stolga qo‘ydi-da, sinfga mehr bilan ko‘z yugurtirdi.»',
      steps: [
        { e: '1', t: 'Portret', d: 'Matndan tashqi qiyofa va harakatni ko‘rsatuvchi so‘zlarni yozing.' },
        { e: '2', t: 'Kasbi', d: 'Bu odam kim bo‘lishi mumkin? Qaysi detallarga qarab bildingiz?' },
        { e: '3', t: 'Munosabat', d: 'Muallif unga qanday munosabatda? Isbotlang.' },
      ],
    },
    {
      title: '3-topshiriq: sifatlash va xulosa',
      emoji: '🎨',
      text: 'Matn (o‘zimiz tuzdik): «Kichkina qishloqni sokin tun qopladi. Uzoqdan xira chiroq yiltiradi, qorong‘i ko‘chada yolg‘iz it akilladi.»',
      steps: [
        { e: '1', t: 'Sifatlash', d: 'Matndagi barcha sifatlashlarni toping.' },
        { e: '2', t: 'Kayfiyat', d: 'Ular qanday kayfiyat uyg‘otadi?' },
        { e: '3', t: 'Deduksiya', d: 'Izquvar kabi xulosa chiqaring: chiroq yonayotgan uyda nima bo‘layotgan bo‘lishi mumkin? Dalil keltiring.' },
      ],
    },
    {
      title: 'Baholash mezoni',
      emoji: '📊',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['1. Janr va izoh (3 × 4)', '12'],
          ['2. Portret, kasb, munosabat', '12'],
          ['3. Sifatlash va kayfiyat', '8'],
          ['3. Deduktiv xulosa va dalil', '8'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 40 ball.' },
    },
  ],

  /* ───────────── 52-dars. 3-CHSB tahlili ───────────── */
  'ad6-chsb-3-tahlil': [
    {
      title: 'Yozma ishni birga tahlil qilamiz',
      emoji: '🔎',
      steps: [
        { e: '1', t: 'Natija', d: 'Har kim o‘z ballini ko‘radi.' },
        { e: '2', t: 'Namuna', d: 'To‘liq javoblarni birga ko‘rib chiqamiz.' },
        { e: '3', t: 'Xatolar', d: 'Ko‘p uchragan xatolarni tahlil qilamiz.' },
        { e: '4', t: 'Reja', d: 'IV chorakka maqsad qo‘yamiz.' },
      ],
    },
    {
      title: '1-topshiriq: namuna',
      emoji: '✅',
      table: {
        head: ['Annotatsiya', 'Janr', 'Nega?'],
        rows: [
          ['Robot-bola', 'ilmiy fantastika', 'ilm-fan yutug‘i, inson bo‘lish masalasi'],
          ['Sakson kunda dunyo bo‘ylab', 'sarguzasht', 'sayohat, kutilmagan voqealar, tez rivoj'],
          ['Yo‘qolgan marvarid', 'detektiv', 'jinoyat, izquvar, detallar'],
        ],
      },
    },
    {
      title: '2–3-topshiriq: namuna',
      emoji: '🖼️',
      cards: [
        { e: '👤', t: 'Portret', d: 'baland bo‘yli, oriq, yengi bo‘r changida, ko‘zoynagi sirg‘algan, kulimsiraydi' },
        { e: '🧑‍🏫', t: 'Kasbi', d: 'o‘qituvchi: bo‘r, kitoblar, sinf' },
        { e: '❤️', t: 'Munosabat', d: 'iliq: «mehr bilan», «kulimsirab»' },
        { e: '🎨', t: 'Sifatlashlar', d: 'kichkina, sokin, xira, qorong‘i, yolg‘iz' },
      ],
    },
    {
      title: 'Ko‘p uchragan xatolar',
      emoji: '🚧',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Har qanday kosmik hikoyani sarguzasht deyish', good: 'Ilm-fan yutug‘i bo‘lsa — ilmiy fantastika' },
          { bad: 'Portretda faqat kiyimni yozish', good: 'Yuz ifodasi va harakat ham portretga kiradi' },
          { bad: 'Dalilsiz xulosa: «Uyda bayram bor»', good: '«Chiroq kech yonib turibdi — kimdir uxlamagan»' },
        ],
      },
    },
    {
      title: 'O‘zingizga baho bering',
      emoji: '🌟',
      cards: [
        { e: '🏆', t: '35–40 ball', d: 'Juda yaxshi!' },
        { e: '👍', t: '25–34 ball', d: 'Yaxshi, xato qilgan bo‘limni takrorlang.' },
        { e: '📚', t: '25 dan kam', d: 'Janrlar va portret mavzularini qayta o‘qing.' },
      ],
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Chegaralar 40 ballik shkala uchun taklif.' },
    },
  ],

  /* ───────────── 53-dars. Rahmat Fayziy. Prototip ───────────── */
  'ad6-fayziy-muallif': [
    {
      title: 'Rahmat Fayziy (1918–1988)',
      emoji: '✍️',
      facts: [
        { n: '1918', l: 'Toshkentda kosib oilasida tug‘ilgan' },
        { n: 'Kino', l: 'mashhur badiiy filmlar muallifi' },
        { n: 'Ko‘cha', l: 'Toshkentda uning nomi bilan atalgan ko‘cha bor' },
      ],
      text: 'O‘zbek yozuvchisi: hikoya, qissa va romanlar muallifi, davlat mukofotlari bilan taqdirlangan.',
    },
    {
      title: 'Urush yillarining mehri',
      emoji: '🤝',
      text: 'Ikkinchi jahon urushi yillarida ota-onasidan ayrilgan ko‘p bolalar O‘zbekistonga olib kelingan. Toshkentlik temirchi Shoahmad Shomahmudov va rafiqasi Bahri Akramova turli millatlarga mansub o‘n to‘rt nafar bolani o‘z farzandi qilib olishgan.',
      memo: { e: '🗿', d: 'Shomahmudovlar oilasiga Toshkentda haykal o‘rnatilgan. Darslikdagi suratni ko‘ring: unda kimlar tasvirlangan?' },
    },
    {
      title: 'Prototip nima?',
      emoji: '🪞',
      rule: 'Prototip — badiiy asar qahramoniga asos bo‘lgan, haqiqatda yashagan shaxs.',
      ruleLabel: 'Adabiy tushuncha',
      compare: {
        plain: true,
        labels: ['Haqiqiy shaxs (prototip)', 'Romandagi qahramon'],
        rows: [
          { bad: 'Shoahmad Shomahmudov', good: 'Mahkam aka' },
          { bad: 'Temirchi, ko‘p bolani asrab olgan', good: 'Bolalar uyidan yetim bolalarni oilasiga oladi' },
        ],
      },
    },
    {
      title: '«Inson» so‘zi haqida o‘ylaymiz',
      emoji: '💭',
      cards: [
        { e: '🧍', t: 'inson', d: 'aql va qalb egasi bo‘lgan odam' },
        { e: '💗', t: 'insoniylik', d: 'mehr, rahm-shafqat, odamiylik' },
        { e: '🌍', t: 'insonparvarlik', d: 'barcha odamlarni millatidan qat’i nazar sevish va himoya qilish' },
      ],
      memo: { e: '🤔', d: '«Hazrati» — hurmat bilan aytiladigan so‘z. Asar nega «Hazrati inson» deb atalgan bo‘lishi mumkin?' },
    },
    {
      title: 'Radiospektakl bilan tanishamiz',
      audio: M.hazratiRadioZ,
      emoji: '📻',
      video: M.hazratiRadio,
      text: 'Roman asosida 1962-yilda «O‘zbekfilm» «Sen yetim emassan» filmini suratga olgan. Mahkam aka rolini Obid Jalilov ijro etgan. Darslikdagi QR orqali radiospektaklni ham tinglash mumkin.',
    },
  ],

  /* ───────────── 54-dars. «Hazrati inson»: matn ───────────── */
  'ad6-fayziy-matn': [
    {
      title: 'Bolalar uyi darvozasida',
      video: M.fayziyYt,
      emoji: '🚪',
      text: 'Mahkam aka asrab olgan o‘g‘li Vitya bilan bolalar uyiga yaqinlashganda, Vitya to‘xtab yig‘lab yuboradi: uni qaytarib berishyapti deb o‘ylagan. Mahkam aka uni yupatib, yangi kelgan bolalar orasida o‘rtoqlari bo‘lishi mumkinligini aytadi.',
      memo: { e: '🤔', d: 'Vityaning kayfiyati nega birdan o‘zgardi? U nimadan qo‘rqdi?' },
    },
    {
      title: '«Men mol bozoriga kelmadim»',
      emoji: '😠',
      text: 'Yosh xodima Mahkam akadan qanday bola — o‘g‘ilmi, qizmi, qaysi millatdan — olmoqchiligini so‘raydi. Mahkam akaning a’zoyi badani titrab ketadi: barcha millat bolasi bir, hammasi odam bolasi, deydi. Odamlarni oq-qoraga ajratish urushni boshlaganlarga xos ekanini eslatadi.',
      quote: { text: 'Hamma millat bolasi bir!', by: 'Mahkam aka' },
    },
    {
      title: 'Bolalar orasida janjal',
      emoji: '💔',
      steps: [
        { e: '1', t: 'Maqtanish', d: 'Vitya «dadam bor» deb, kiyimlari bilan maqtangan.' },
        { e: '2', t: 'Alam', d: 'Ota-onasiz qolgan bolalar uni o‘rab olib urishadi.' },
        { e: '3', t: 'Ko‘z yosh', d: 'Kichkina sariq sochli qiz: «Dadam bo‘lsa…» deb yig‘lab yuboradi.' },
        { e: '4', t: 'Tarbiyachi', d: 'Nazarova bolalarni yotig‘i bilan tinchitadi.' },
      ],
      memo: { e: '💡', d: 'Vityaning maqtanishi boshqa bolalarning yarasiga tuz sepgandek bo‘ldi. Ular urushdan otasiz qolgan edi.' },
    },
    {
      title: 'Galya va Abram',
      emoji: '👧',
      steps: [
        { e: '1', t: 'Galya', d: 'Mahkam aka sariq sochli Galyaning sochini silab: «Manga qiz bo‘lasanmi?» deydi.' },
        { e: '2', t: 'Abram', d: 'Galyaning do‘sti Abram yolg‘iz qolishdan qo‘rqib, o‘ksinib ketadi.' },
        { e: '3', t: 'Iltimos', d: 'Galya Abramni ham olib ketishni so‘raydi. Mahkam aka o‘ylamay rozi bo‘ladi.' },
        { e: '4', t: 'Dada', d: 'Ikkala bola uni «dada» deb chaqirishga ruxsat so‘raydi.' },
      ],
    },
    {
      title: 'Ikki xodima',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Birinchi juvon (Sanobar)', 'Tarbiyachi Nazarova'],
        rows: [
          { bad: 'Bolani millatiga qarab tanlashni taklif qiladi', good: 'Har bir bolaning dardini tinglaydi' },
          { bad: 'Daftarga yozish bilan band', good: 'Qaytib kelgan bolani ham unutmaydi' },
          { bad: 'Rasmiy, sovuq', good: 'Iliq, xushmuomala, uzr so‘rashni biladi' },
        ],
      },
      memo: { e: '💬', d: 'Mahkam aka: «Odamdan odamning farqi bor». U nimani nazarda tutdi?' },
    },
  ],

  /* ───────────── 55-dars. «Hazrati inson»: muhokama ───────────── */
  'ad6-fayziy-muhokama': [
    {
      title: 'Muhokama savollari',
      emoji: '💬',
      steps: [
        { e: '1', t: 'Sabab', d: 'Urushning og‘ir sharoitida Mahkam aka nega yetim bolalarni oilasiga oldi?' },
        { e: '2', t: 'Bolalar', d: 'Vitya, Galya va Abram xarakterlari qanday farq qiladi?' },
        { e: '3', t: 'Sarlavha', d: '«Hazrati inson» deganda muallif kimni nazarda tutgan?' },
        { e: '4', t: 'Hayot', d: 'Atrofingizda Mahkam akaga o‘xshagan insonlar bormi?' },
      ],
    },
    {
      title: 'Uch bola — uch xarakter',
      emoji: '👦',
      table: {
        head: ['Bola', 'Xarakteri', 'Matndan dalil'],
        rows: [
          ['Vitya', 'rashkchi, xavotirli, otasiga juda bog‘langan', 'bolalar uyida yig‘laydi, Galyaga «dadamni charchatasan» deydi'],
          ['Galya', 'mehribon, sodda, do‘stiga sodiq', 'Abramni ham olib ketishni so‘raydi'],
          ['Abram', 'yolg‘izlikdan qo‘rqadigan, ta’sirchan', 'o‘ksinib ketadi, Galyani quchoqlab oladi'],
        ],
      },
      memo: { e: '🤝', d: 'Ular do‘st bo‘lishi uchun Mahkam aka nima qilishi kerak?' },
    },
    {
      title: 'Mahkam aka qanday inson?',
      emoji: '🧔',
      table: {
        head: ['Xususiyati', 'Asardan misol'],
        rows: [
          ['sezgir, topqir', 'Vityaning gapini hazilga burib, janjalning oldini oladi'],
          ['mehribon', 'Vityaning ko‘z yoshini artadi, Galyaning sochini silaydi'],
          ['adolatli', 'bolalarni millatiga ajratishga qarshi chiqadi'],
          ['saxiy', '«Topganimizni o‘rtaga qo‘yamiz» deydi'],
          ['g‘amxo‘r', 'qaytib kelgan begona bolaning taqdirini ham o‘ylaydi'],
        ],
      },
    },
    {
      title: '«Hazrati inson» — kim?',
      emoji: '🌟',
      cards: [
        { e: '🧔', t: 'Mahkam aka', d: 'yetim bolalarga ota bo‘lgan oddiy temirchi' },
        { e: '👩‍🏫', t: 'Nazarova', d: 'har bir bolaning dardini his qiladigan tarbiyachi' },
        { e: '🏡', t: 'Xalq', d: 'urush yillarida non va mehrini baham ko‘rgan butun el' },
      ],
      memo: { e: '💡', d: 'Muallif uchun haqiqiy inson — boshqa birovning bolasini o‘z bolasidek sevadigan kishi.' },
    },
    {
      title: 'Juft bo‘lib ishlaymiz',
      emoji: '👥',
      steps: [
        { e: '1', t: 'Toping', d: 'Mahkam akaning yana bitta xususiyatini toping.' },
        { e: '2', t: 'Dalillang', d: 'Uni ko‘rsatadigan gap yoki harakatni matndan keltiring.' },
        { e: '3', t: 'Bog‘lang', d: 'Bu xususiyat sarlavha bilan qanday bog‘liq?' },
      ],
    },
  ],

  /* ───────────── 56-dars. Nasr va nazm ───────────── */
  'ad6-nasr-nazm': [
    {
      title: 'Nasr va nazm',
      emoji: '📜',
      rule: 'Nasriy asarlarda (ertak, hikoya, qissa, roman) qahramonlar harakati bilan bog‘liq tugal voqealar tasvirlanadi. Nazmiy asarlarda (she’rlarda) asosan kechinma va his-tuyg‘ularga e’tibor qaratiladi.',
      ruleLabel: 'Badiiy tahlil asoslari',
    },
    {
      title: 'She’rni nasrdan nima ajratadi?',
      emoji: '🎵',
      cards: [
        { e: '🔗', t: 'Qofiya', d: 'qofiyadosh so‘zlar: yoz – soz' },
        { e: '🎶', t: 'Ohang', d: 'musiqiylik, ritm' },
        { e: '🗜️', t: 'Ixchamlik', d: 'fikr qisqa va lo‘nda' },
        { e: '🔢', t: 'Bo‘g‘inlar', d: 'qatorlardagi bo‘g‘inlar soni teng' },
      ],
      memo: { e: '🍇', d: 'Anvar Obidjonning «Uzum» she’rida uzum o‘zi haqida gapiradi: donalari marjonga, boshi jomga o‘xshaydi. Qofiyalar juft-juft: marjoncha – jomcha, mayizman – fayzman.' },
    },
    {
      title: '«Sen yetim emassan»',
      emoji: '🕊️',
      text: 'G‘afur G‘ulomning urush yillarida ota-onasiz qolgan go‘daklarga bag‘ishlangan she’ri. Shoir yetim bolaga murojaat qilib, uni yupatadi: Vatan unga quyoshdek mehribon ona, mehnatkash xalq esa ota. Bu yerda g‘urbat ham, g‘am ham yo‘q, mehr va mehnat noni baham ko‘riladi.',
      quote: { text: 'Sen yetim emassan, tinchlan, jigarim.', by: 'G‘afur G‘ulom' },
    },
    {
      title: 'She’r tahlili',
      emoji: '🔍',
      steps: [
        { e: '1', t: 'Kim nomidan?', d: 'She’r kimning nomidan aytilgan, shoir kimga murojaat qilyapti?' },
        { e: '2', t: 'Takror', d: '«Sen yetim emassan», «jigarim» so‘zlari nega qaytarilgan?' },
        { e: '3', t: 'Ohang', d: 'Qaysi so‘zlar she’rga ohang beradi?' },
        { e: '4', t: 'Qofiya', d: 'She’rda qanday qofiyadosh so‘zlar bor?' },
      ],
    },
    {
      title: 'Roman va she’r: bir mavzu',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['«Hazrati inson» (nasr)', '«Sen yetim emassan» (nazm)'],
        rows: [
          { bad: 'Aniq voqea: bolalar uyi, janjal, Galya va Abram', good: 'Voqea yo‘q — faqat his va murojaat' },
          { bad: 'Qahramonlar suhbati, sheva so‘zlari', good: 'Ixcham, ohangdor misralar' },
          { bad: 'Mehr harakatda ko‘rinadi', good: 'Mehr so‘zda, takrorda ifodalanadi' },
        ],
      },
      memo: { e: '🤝', t: 'Umumiy g‘oya', d: 'Urush yetim qoldirgan bolalarga xalqning mehri va otalik g‘amxo‘rligi.' },
    },
  ],

  /* ───────────── 57-dars. I. Yusupov va X. Davron she’rlari ───────────── */
  'ad6-yusupov-davron': [
    {
      title: 'Mualliflar bilan tanishamiz',
      emoji: '👥',
      compare: {
        plain: true,
        labels: ['Ibroyim Yusupov (1929–2008)', 'Xurshid Davron (1952)'],
        rows: [
          { bad: 'Qoraqalpoq shoiri, tarjimon, adabiyotshunos', good: 'Shoir, yozuvchi, dramaturg, tarjimon' },
          { bad: 'Chimboy tumanida tug‘ilgan', good: 'Samarqand viloyatida tug‘ilgan' },
          { bad: 'Qoraqalpog‘iston davlat madhiyasi muallifi', good: 'Ijodining ildizi — Samarqand taassurotlari' },
          { bad: 'O‘zbek shoirlari bilan yaqin ijodiy aloqada', good: 'Bolaligi ertak va afsonalar ichida o‘tgan' },
        ],
      },
    },
    {
      title: 'Mutolaaga tayyorlanamiz',
      emoji: '🏞️',
      steps: [
        { e: '1', t: 'Ona Vatan', d: 'Nega «Ona Vatan» deymiz? Ona va Vatan o‘rtasida qanday bog‘liqlik bor?' },
        { e: '2', t: 'Ko‘ngilga yaqin', d: 'Siz o‘sgan joyda sizga eng yaqin narsa nima?' },
        { e: '3', t: 'Davom ettiring', d: '«Men uchun Vatan — …, chunki …»' },
      ],
    },
    {
      title: '«Qadrdon so‘qmoqlar»',
      video: M.yusupovDavronYt,
      emoji: '🛤️',
      text: 'Epigraf — xalq maqoli: har kimning tug‘ilgan yeri unga Misr shahridek aziz. Lirik qahramon uzoq yo‘llardan so‘ng bolaligidagi tor so‘qmoqqa qaytadi va yana bola bo‘lib qolgandek his qiladi. Tol bilan qizil kendir shivirlashadi, chumchuqlar yosh shoirlardek chug‘urlaydi. Ammo eski joylar endi paxtazor, qo‘shni qiz ham uzoqda; cholu bola uni tanimaydi.',
      quote: { text: 'Qaytadan men bola bo‘lib ketaman.', by: 'Ibroyim Yusupov (Muhammad Ali tarjimasi)' },
    },
    {
      title: '«Vatan devorlari»',
      emoji: '🏛️',
      text: 'Xurshid Davron uchun Vatan — tarixiy obidalar: Shohizinda, Xivaning Kalta minori, Go‘ri Amir, Registon, Ichanqal’a, Ruhobod. Shoir devorlarni xalqning yelkasi, minoralarni qaddi, sardobalarni ko‘z yoshi deb ataydi. Qal’alardagi o‘q izlari — tarix yaralari. U obidalarni asrashga chaqiradi: ular qulasa, bolalar ustiga qulaydi.',
      memo: { e: '📖', d: 'sardoba — ichimlik suvini saqlash uchun qurilgan inshoot; bitiktosh — yozuvli tosh.' },
    },
    {
      title: 'Muhokama',
      emoji: '💬',
      steps: [
        { e: '1', t: 'Maqol', d: '«Har kimning tug‘ilgan yeri — Misr shahri» maqolini qanday tushundingiz?' },
        { e: '2', t: 'So‘qmoq', d: 'Shoir nega aynan «qiyshiq so‘qmoq»ni dilga yaqin deydi?' },
        { e: '3', t: 'Devor', d: 'Vatanning devorlari bo‘lishi mumkinmi? «Devor» yana nimani anglatadi?' },
        { e: '4', t: 'Zidlik', d: '«Vatan devorlari»ning boshi va oxiridagi zid tushunchalarni toping.' },
      ],
    },
  ],

  /* ───────────── 58-dars. Metafora ───────────── */
  'ad6-metafora': [
    {
      title: 'Metafora nima?',
      emoji: '🪄',
      rule: 'Metafora — ikki narsa o‘rtasidagi o‘xshashlik asosida so‘zni o‘z ma’nosida emas, yangi ma’noda ishlatish. Bunda o‘xshatilgan narsa nomlanmaydi, bevosita boshqa nom bilan ataladi.',
      ruleLabel: 'Badiiy tasvir vositasi',
      quote: { text: 'Bu devorlar — bizning yelkamiz', by: 'Xurshid Davron' },
    },
    {
      title: 'Metafora va o‘xshatish',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['O‘xshatish', 'Metafora'],
        rows: [
          { bad: 'Vatan onadek muqaddas', good: 'Vatan — onam', why: 'metaforada «-dek» yo‘q, Vatan to‘g‘ridan-to‘g‘ri ona deb ataladi' },
          { bad: 'Chumchuqlar yosh shoirlardek chug‘urlaydi', good: 'Minoralar — qaddimiz', why: 'o‘xshatishda ikkala narsa ham nomlanadi' },
        ],
      },
    },
    {
      title: 'Metafora qanday tuziladi?',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'sardobalar', l: 'nima?', c: 'blue' }, { t: 'ko‘z yoshlar', l: 'yangi nom', c: 'violet' }], d: 'Umumiy belgi: ikkalasida ham suv saqlanadi; sardoba — xalqning chidam va qayg‘usi ramzi.' },
          { parts: [{ t: 'qo‘sh terak', l: 'nima?', c: 'blue' }, { t: 'umr', l: 'yangi nom', c: 'violet' }], d: 'Umumiy belgi: terak yillar davomida o‘sgan — uning bo‘yida inson umri ko‘rinadi.' },
        ],
      },
    },
    {
      title: 'Toping: metafora yoki o‘xshatish?',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Chumchuqlar {yosh shoirlarday|o‘xshatish} chug‘urlaydi.' },
          { s: 'Minoralar — {qaddimiz|metafora} bizning.' },
          { s: 'Abramning ko‘zlari {charosdek|o‘xshatish} yonib turardi.' },
          { s: 'Devorda har tosh — {so‘zimiz|metafora}.' },
        ],
      },
    },
    {
      title: 'Ikki shoir, ikki Vatan obrazi',
      emoji: '🎨',
      table: {
        head: ['', '«Qadrdon so‘qmoqlar»', '«Vatan devorlari»'],
        rows: [
          ['Vatan — bu…', 'bolalik so‘qmog‘i, ona qishloq', 'tarixiy obidalar, ajdodlar merosi'],
          ['Asosiy tuyg‘u', 'sog‘inch, qadrdonlik', 'g‘urur va mas’uliyat'],
          ['Obrazlar', 'tol, kendir, chumchuq, qo‘sh terak', 'devor, minora, sardoba, bitiktosh'],
        ],
      },
      memo: { e: '👥', d: 'Guruhlarda: ikkala she’rni ranglarda tasvirlang — qaysi ranglarni tanladingiz va nima uchun?' },
    },
  ],

  /* ───────────── 59-dars. Lirikani solishtirish ───────────── */
  'ad6-lirika-solishtirish': [
    {
      title: 'Mustaqil mutolaa uchun she’rlar',
      emoji: '📚',
      cards: [
        { e: '🔦', t: 'I. Yusupov, «Izlanish»', d: 'Umr — izlanish: shoir kitob varaqlab, yulduzlarga boqib, qo‘shiq yozib, nimanidir izlaydi, ammo u nima ekanini o‘zi ham bilmaydi.' },
        { e: '🌬️', t: 'I. Yusupov, «Jayxun shamollari»', d: 'Qayerda bo‘lmasin, shoirga ona yurtining — Amudaryo bo‘yining shamollari esadi.' },
        { e: '👣', t: 'X. Davron, «O‘g‘lim Temurga»', d: 'Ota o‘g‘liga: bu yer o‘zimizniki, yiqilsang turishni, qad tiklashni o‘rgan.' },
        { e: '🐦', t: 'X. Davron, «Shoir, qush va qish»', d: 'Qorli bog‘da ko‘rinmas qush chirqillaydi; shoir sovuqda titraydi, ammo eshikni yopa olmaydi.' },
      ],
    },
    {
      title: 'Obraz va maqsad',
      emoji: '🗂️',
      table: {
        head: ['Obraz', 'Kimda?', 'Nimaga xizmat qiladi?'],
        rows: [
          ['kunduzi chiroq bilan izlash', 'Yusupov', 'tinimsiz izlanish, bilimga tashnalik'],
          ['Jayxun shamollari', 'Yusupov', 'ona yurt sog‘inchi, el nafasi'],
          ['qattiq tuproq', 'Davron', 'ajdodlar qoni va ko‘z yoshi — Vatan qadri'],
          ['ko‘rinmas qush', 'Davron', 'yolg‘iz tirik jonga hamdardlik'],
        ],
      },
    },
    {
      title: 'Ikki shoir lirikasi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ibroyim Yusupov', 'Xurshid Davron'],
        rows: [
          { bad: 'Tabiat va qishloq manzaralari', good: 'Tarix va obidalar' },
          { bad: 'Mayin, sog‘inchli ohang', good: 'Keskin, chaqiriqli ohang' },
          { bad: 'Qofiyali, an’anaviy band', good: 'Erkin, qisqa misralar ham bor' },
        ],
      },
      memo: { e: '🤝', t: 'Umumiy', d: 'Har ikkisi uchun Vatan — insonning ildizi va yuragi.' },
    },
    {
      title: '«O‘g‘lim Temurga» — otaning vasiyati',
      emoji: '👨‍👦',
      steps: [
        { e: '1', t: 'Ishonch', d: 'Qo‘rqmasdan qadam tashla — bu yer o‘zimizniki.' },
        { e: '2', t: 'Xotira', d: 'Bu tuproqni bobolar qoni, momolar ko‘z yoshi qotirgan.' },
        { e: '3', t: 'Saboq', d: 'Yiqilsang, emaklama — turishni, qad tiklashni o‘rgan.' },
      ],
      quote: { text: 'Turmoqni o‘rgan, o‘g‘lim.', by: 'Xurshid Davron' },
    },
    {
      title: 'Qaysi shoir bilan uchrashardingiz?',
      emoji: '🎤',
      steps: [
        { e: '1', t: 'Tanlov', d: 'Ikki shoirdan birini tanlang.' },
        { e: '2', t: 'Sabab', d: 'Nega aynan u? Qaysi she’ri sizga yaqin?' },
        { e: '3', t: 'Savol', d: 'Unga beradigan bitta savolingizni yozing.' },
      ],
    },
  ],

  /* ───────────── 60-dars. Oskar Uayld. Ertak ───────────── */
  'ad6-uayld-muallif': [
    {
      title: 'Oskar Uayld (1854–1900)',
      emoji: '🎩',
      facts: [
        { n: '1854', l: 'Irlandiyaning Dublin shahrida tug‘ilgan' },
        { n: 'Oksford', l: 'maxsus stipendiya bilan o‘qigan' },
        { n: 'London', l: 'yozuvchilik faoliyatini davom ettirgan' },
      ],
      text: 'Jahon adabiyotining mashhur namoyandasi: she’rlar, nasriy asarlar va o‘ziga xos ertaklar muallifi.',
    },
    {
      title: 'San’at muhitida o‘sgan bola',
      emoji: '🎨',
      steps: [
        { e: '1', t: 'Oila', d: 'Otasi shifokor, onasi shoira bo‘lgan; uyda mashhur san’atkorlar tez-tez mehmon bo‘lgan.' },
        { e: '2', t: 'Dublin', d: 'Maktabni a’lo baholar bilan tugatib, Dublin universitetida qadimgi adabiyotni o‘rgangan.' },
        { e: '3', t: 'Oksford', d: 'Universitet jurnallarida ilk she’rlari bosilgan.' },
        { e: '4', t: 'Ertaklar', d: 'Bolalar va kattalar uchun teran ma’noli ertaklar yozgan.' },
      ],
    },
    {
      title: 'Ertaklarga xos xususiyatlar',
      emoji: '🧚',
      table: {
        head: ['Xususiyat', 'Misol'],
        rows: [
          ['Yaxshi va yomon qahramon qarama-qarshi', '«Zumrad va Qimmat», «Egri va To‘g‘ri»'],
          ['Hayvonlar odamdek gapiradi', '«Susambil», «Qizil qalpoqcha»'],
          ['Sehrli voqealar', '«Uch og‘a-ini botirlar»'],
          ['Yaxshilik g‘alaba qiladi', 'ko‘pchilik xalq ertaklari'],
        ],
      },
    },
    {
      title: 'Asarni o‘qishga tayyorlanamiz',
      emoji: '👑',
      text: '«Baxtli shahzoda» siz o‘qigan ertaklardan farq qiladi. 1992-yilda «O‘zbekfilm» shu ertak asosida multfilm ishlagan. Sarlavhaga qarab o‘ylang: shahzoda haqiqatan ham baxtlimi? Ertakda qanday voqealar bo‘lishi mumkin?',
      memo: { e: '🤔', d: 'Odatda ertakda shahzoda tirik qahramon bo‘ladi. Agar shahzoda haykal bo‘lsa-chi?' },
    },
    {
      title: 'Ertakni tinglang',
      video: M.baxtliYt,
      emoji: '🎧',
      text: 'Keyingi darsda ertak matni bilan ishlaymiz. Darslikdagi QR orqali ertakning audio variantini tinglash mumkin.',
    },
  ],
};
