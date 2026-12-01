/* 10-sinf Ona tili — III bob «Huquqdan burchgacha» (darslik: 44–65-betlar). */

export const OT10_D3 = {
  /* ───────────── 12-dars. Mas’uliyat. Atamalar ───────────── */
  'ot10-12': [
    {
      title: 'Sut to‘la hovuz',
      emoji: '🥛',
      text: 'Podshoh katta hovuz qurdirib, har kim kechasi bir kosadan sut quysin, deb buyuradi. Bir kishi: «Hamma sut quyganda, mening bir kosa suvim bilinmaydi», deb suv quyadi. Ertalab hovuz... to‘la suv bo‘lib chiqadi.',
      rule: 'Biz ko‘pincha huquqimizni talab qilamiz-u, majburiyatlarimizni unutamiz. Har kim «mendan nima ketdi?» desa, umumiy ish barbod bo‘ladi.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'Atamalar',
      emoji: '🏷️',
      rule: 'Atama (termin, istiloh) — fan-texnika, qishloq xo‘jaligi, san’at va madaniyat sohasiga xos so‘z. Atama ko‘pincha umumiste’mol so‘zidan ma’lum bir ma’noning maxsuslashuvi asosida hosil bo‘ladi.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['Kundalik nutqda', 'Fanda — atama'],
        rows: [
          { bad: 'Uyimizda fojia ro‘y berdi.', good: 'Fojia — dramatik tur (adabiyotshunoslik).' },
          { bad: 'Uyning egasi keldi.', good: 'Ega — gapning bosh bo‘lagi (tilshunoslik).' },
          { bad: 'Ot chopdi.', good: 'Ot — so‘z turkumi (tilshunoslik).' },
          { bad: 'Pulni qo‘shib qo‘ydim.', good: 'Qo‘shish — arifmetik amal (matematika).' },
        ],
      },
    },
    {
      title: 'Atamaning ikki turi',
      emoji: '🌳',
      tree: {
        root: 'Atamalar',
        branches: [
          { e: '🎓', t: 'Ilmiy atamalar', d: 'Muayyan fan, texnika, san’at, madaniyatga tegishli.', ex: ['huquq', 'kodeks', 'molekula', 'syujet'] },
          { e: '🛠️', t: 'Kasb-hunar atamalari', d: 'Turli kasb egasi nutqida qo‘llanadi.', ex: ['randa', 'iskana', 'bigiz', 'qolip'] },
        ],
      },
      memo: { d: 'Atamaning qo‘llanishi chegaralangan, lekin bu boshqalarga tushunarsiz degani emas: «to‘g‘ri chiziq», «gap», «tezlik» hammaga tushunarli.' },
    },
    {
      title: 'Huquqshunoslik atamalari',
      emoji: '⚖️',
      sents: {
        items: [
          { s: 'Har bir {fuqaro|atama} {huquq|atama} va {majburiyat|atama}ga ega.' },
          { s: 'Tomonlar {shartnoma|atama} tuzdi, nizo {sud|atama}da ko‘rildi.' },
          { s: '1887-yilda 300 nafar adib va musavvir Eyfel minorasiga qarshi {protest|norozilik bayonoti} yo‘llagan.' },
        ],
      },
    },
    {
      title: 'Tenglik va adolat',
      emoji: '🤝',
      compare: {
        plain: true,
        labels: ['Tenglik', 'Adolat'],
        rows: [{ bad: 'Hammaga bir xil yordam beriladi.', good: 'Har kimga ehtiyojiga yarasha yordam beriladi.' }],
      },
      memo: { e: '🧳', t: 'Til sandig‘i: NAFSI HAKALAK OTMOQ', d: 'Hakalak — bir oyoqlab sakrab o‘ynaladigan bolalar o‘yini. Iboraning ma’nosi: 1) ishtahasi ochilib, o‘zini to‘xtatolmaslik; 2) o‘zlashtirishga ishtahasi karnay bo‘lmoq.' },
    },
  ],

  /* ───────────── 13-dars. Mualliflik huquqi. Undoshlar ───────────── */
  'ot10-13': [
    {
      title: 'Mualliflik huquqi',
      emoji: '©️',
      rule: 'Mualliflik huquqi — fan, adabiyot va san’at asarlarini yaratish, ulardan foydalanish va ularni himoya qilishdagi munosabatlarni tartibga soluvchi huquqiy normalar yig‘indisi.',
      ruleLabel: 'Ta’rif',
      cards: [
        { e: '🙋', t: 'E’tirof', d: 'Muallif sifatida tan olinish.' },
        { e: '🎭', t: 'Nom', d: 'Ismi, taxallusi yoki anonim e’lon qilish.' },
        { e: '🔒', t: 'Daxlsizlik', d: 'Asarni ruxsatsiz o‘zgartirmaslik.' },
        { e: '💰', t: 'Haq olish', d: 'Asardan foydalanilgani uchun.' },
      ],
      memo: { d: 'Kompyuter dasturlari va ma’lumotlar bazalari ham mualliflik huquqi obyekti. Muallif ismi va manba ko‘rsatilsa, ta’lim va ilmiy ishda iqtibos olish mumkin.' },
    },
    {
      title: 'Ko‘chirmakashlik — illat',
      emoji: '🚫',
      steps: [
        { e: '❓', t: 'Sababi', d: 'Dangasalik, vaqt yetishmasligi, baho uchun qo‘rquv.' },
        { e: '💥', t: 'Oqibati', d: 'Bilim yo‘q, ishonch yo‘qoladi, muallif haqi poymol bo‘ladi.' },
        { e: '🛡️', t: 'Yechim', d: 'O‘z fikrini yozish, manba ko‘rsatish, iqtibosni to‘g‘ri olish.' },
      ],
    },
    {
      title: 'Imlo va orfoepiya',
      emoji: '🔤',
      rule: 'So‘z va qo‘shimchalarni yozish qoidalari yig‘indisi imlo (orfografiya) deb yuritiladi. Undosh tovushlarni adabiy tilda to‘g‘ri talaffuz qilish qoidalari esa orfoepik me’yorlar sanaladi.',
      compare: {
        plain: true,
        labels: ['Aytiladi', 'Yoziladi'],
        rows: [
          { bad: '[kitop], [borip], [savot]', good: 'kitob, borib, savod' },
          { bad: '[iptidoiy], [batqovoq], [ketti]', good: 'ibtidoiy, badqovoq, ketdi' },
          { bad: '[qivla]', good: 'qibla, tobla' },
          { bad: '[ishtimoiy], [istirob]', good: 'ijtimoiy, iztirob' },
        ],
      },
    },
    {
      title: 'Yana to‘rt qoida',
      emoji: '📏',
      compare: {
        plain: true,
        labels: ['Aytiladi', 'Yoziladi'],
        rows: [
          { bad: 'm: [shamba], [yombosh]', good: 'n: shanba, yonbosh, jonbozlik' },
          { bad: 'x: [maxsad], [to‘xson]', good: 'q: maqsad, to‘qson, iqtisod' },
          { bad: 'f: [aftobus], [Petrof]', good: 'v: avtobus, avtomat, Petrov' },
          { bad: 'p: [pakt], [aspalt]', good: 'f: fakt, asfalt, futbol' },
        ],
      },
      memo: { e: '🔑', d: 'b, d ning so‘z oxirida p, t aytilishi — adabiy talaffuz me’yori. Lekin yozuvda doim b, d.' },
    },
    {
      title: 'Aytilishi va yozilishi',
      emoji: '🔎',
      sents: {
        items: [
          { s: '{Ijtimoiy|[ishtimoiy]} tarmoqda {kitob|[kitop]} haqida {maqsad|[maxsad]}li suhbat bo‘ldi.' },
          { s: '{Shanba|[shamba]} kuni {avtobus|[aftobus]}da {futbol|[putbol]}ga bordik.' },
          { s: 'Ustoz {ketdi|[ketti]}, biz esa darsni {o‘qib|[o‘qip]} chiqdik.' },
        ],
      },
      memo: { e: '🧳', t: 'Til sandig‘i: SAPCHA', d: 'Sapcha — pishib yetilmagan kichkina qovun. «Boshingni sapchadek uzib tashlayman» — bosh kattaligida, bandi oson uziladi. «Shum bola»da ham bor.' },
    },
  ],

  /* ───────────── 14-dars. Gender tengligi. Yonma-yon undoshlar ───────────── */
  'ot10-14': [
    {
      title: 'Gender tengligi',
      emoji: '🤝',
      rule: 'Gender tengligi — oilaviy va boshqa huquqiy munosabatlarda erkaklar va ayollar huquqlari tengligiga erishishni nazarda tutadigan tushuncha.',
      ruleLabel: 'Ta’rif',
      cards: [
        { e: '🧑‍⚖️', t: 'Inson huquqlari', d: 'Ularning ajralmas qismi.' },
        { e: '🕊️', t: 'Tinchlik', d: 'Jamiyatda hamkorlik omili.' },
        { e: '📈', t: 'Taraqqiyot', d: 'Ma’naviy va iqtisodiy rivoj kafolati.' },
      ],
    },
    {
      title: 'Sharqda ayolga munosabat',
      emoji: '🌙',
      steps: [
        { e: '🌾', t: 'Qadimgi tasavvurlar', d: 'Umay ona, Ayoz momo, Chir ine (ona yer) — ayol yaratuvchi sifatida ulug‘langan.' },
        { e: '📚', t: 'Beruniy', d: 'Oila tinchi oqila, farosatli ayollar qo‘lida.' },
        { e: '👑', t: 'Amir Temur', d: 'Kelin tanlashni davlat yumushlari bilan teng ko‘rgan.' },
        { e: '📜', t: 'Navoiy', d: '«Yaxshi xotin — oilaning davlati va baxti.» («Mahbub ul-qulub»)' },
      ],
      memo: { d: 'Matnga ko‘ra, notenglik faqat erkak va ayol orasida emas: qaynona va kelin, ishlaydigan va ishlamaydigan, kuchli va kuchsiz o‘rtasida ham bo‘ladi.' },
    },
    {
      title: 'Yonma-yon keladigan undoshlar imlosi',
      emoji: '🔗',
      tree: {
        root: 'Ikki qoida',
        branches: [
          { e: '🔇', t: 'd, t aytilmasa ham yoziladi', ex: ['baland', 'Samarqand', 'poyezd', 'do‘st', 'artist', 'g‘isht'] },
          { e: '✌️', t: 'O‘zlashma so‘z oxirida ikki harf', ex: ['metall', 'kilogramm', 'kilovatt', 'kongress'] },
        ],
      },
    },
    {
      title: 'Qo‘sh harf qachon bittaga tushadi?',
      emoji: '✂️',
      morph: {
        items: [
          { parts: [{ t: 'metal', c: 'blue' }, { t: 'l', l: 'tushadi', c: 'rose' }, { t: 'lar', c: 'firuza' }], eq: 'metallar' },
          { parts: [{ t: 'kilogram', c: 'blue' }, { t: 'm', l: 'tushadi', c: 'rose' }, { t: 'mi', c: 'firuza' }], eq: 'kilogrammi' },
          { parts: [{ t: 'metall', c: 'blue' }, { t: 'ga', c: 'firuza' }], eq: 'metallga (tushmaydi)' },
        ],
      },
      memo: { e: '🔑', d: 'Qo‘shimcha xuddi shu tovush bilan boshlansa, so‘z oxiridagi bir harf yozilmaydi.' },
    },
    {
      title: 'Amir Temur davridan voqea (13.2)',
      emoji: '🏺',
      text: 'Chet ellik mehmonlar har darvoza tagida bo‘sh idish ko‘rib hayron bo‘ladi. Javob: «Ayollarning og‘ir yuk ko‘tarishi erkaklar uchun uyat. Har bir o‘tgan erkak idishni suvga to‘ldirib qo‘yishni burchi deb biladi».',
      compare: {
        plain: true,
        labels: ['Juft (qo‘sh) undosh', 'Qator kelgan undosh'],
        rows: [
          { bad: 'sayyohlar', good: 'hukmronlik' },
          { bad: 'Movarounnahr', good: 'darvoza, erkak' },
          { bad: 'ellar', good: 'to‘ldirib, burchi' },
        ],
      },
    },
    {
      title: 'Avloniy: «Tarbiya»',
      emoji: '📖',
      text: 'Abdulla Avloniy tarbiya tug‘ilgan kundan boshlanishini, avval uyda — ona, so‘ng maktabda — ota, muallim va hukumat zimmasida ekanini yozadi.',
      quote: { text: 'Tarbiya bizlar uchun yo hayot — yo mamot, yo najot — yo halokat, yo saodat — yo falokat masalasidur.', by: 'Abdulla Avloniy' },
      memo: { e: '💬', t: 'Maqol', d: '«Yog‘ bo‘lmasa, chalpak qil, un bo‘lmasa, patir qil» — quruq maqtanchoqlarga istehzo.' },
    },
  ],

  /* ───────────── 15-dars. Mas’uliyat. Unlilar imlosi ───────────── */
  'ot10-15': [
    {
      title: 'Mas’uliyat',
      emoji: '🔩',
      rule: 'Mas’ul — javobgar. Mas’uliyat — biror ish yoki xatti-harakat oqibati, natijasi uchun javobgarlik.',
      ruleLabel: 'Ta’rif',
      text: 'Matnda aviahalokat tasvirlanadi: qo‘nishga 1 km qolganda dvigatel ishdan chiqadi. Sabab — ishchi parrakni mahkamlayotib murvatni oxirigacha burab qo‘ymagan.',
      facts: [
        { n: '1', l: 'chala buralgan murvat' },
        { n: '47', l: 'yo‘lovchi halok bo‘ldi' },
      ],
    },
    {
      title: 'Unlilar: a va o',
      emoji: '🅰️',
      compare: {
        plain: true,
        labels: ['Talaffuz', 'Yoziladi'],
        rows: [
          { bad: 'o ga moyil', good: 'a: varaq, tamom, hasharot, palov, navbat, vafo' },
          { bad: 'cho‘ziq a', good: 'aa: mutolaa, mudofaa, manfaat, taajjub, murojaat' },
          { bad: 'oxirida a qo‘shib', good: 'yozilmaydi: disk, tank, stol' },
          { bad: 'o‘ ga moyil', good: 'o: tort, opera, tonna, kubok, nota' },
          { bad: 'i kabi', good: 'o: traktor, direktor, kartoshka' },
          { bad: 'a kabi', good: 'o: tomon, taqozo, farovon, axborot, inshoot, motor' },
        ],
      },
    },
    {
      title: 'Unlilar: i, e, u',
      emoji: '🔤',
      compare: {
        plain: true,
        labels: ['Talaffuz', 'Yoziladi'],
        rows: [
          { bad: 'i aytiladi', good: 'yozilmaydi: sinf, aql, fikr, ilm, matn, litr' },
          { bad: 'cho‘ziq i', good: 'ii: badiiy, tabiiy, suiiste’mol' },
          { bad: 'u aytiladi', good: 'i: mumkin, mudir, muhim, kulgi, tulki' },
          { bad: 'e ga yaqin', good: 'i: mashina, fojia, andisha' },
          { bad: 'i ga moyil', good: 'e: telefon, teatr, okean, ehtimol, eshik' },
        ],
      },
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🩹',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'mutola, mudofa', good: 'mutolaa, mudofaa' },
          { bad: 'tabiy, badiy', good: 'tabiiy, badiiy' },
          { bad: 'sinif, fikir, aqil', good: 'sinf, fikr, aql' },
          { bad: 'mumkun, muhum', good: 'mumkin, muhim' },
          { bad: 'tilifon, okian', good: 'telefon, okean' },
          { bad: 'tamam, palav', good: 'tamom, palov' },
        ],
      },
    },
    {
      title: 'Fikrni davom ettiring',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'Qachonki inson oilasi oldidagi burchni anglab yetsa, {...|davom ettiring}' },
          { s: 'Agar biror kishi muhim ish mas’uliyatini zimmasiga olsa, {...|davom ettiring}' },
        ],
      },
      memo: { e: '🌽', t: 'Hayot darsi', d: 'Eng sifatli makkajo‘xori yetishtirgan qariya eng yaxshi donlarini qo‘shnilariga ulashgan: uning jo‘xorilari qo‘shnilarnikidan changlanadi! Qo‘shnichilik ham mas’uliyat.' },
    },
    {
      title: 'Maqol va rivoyat',
      emoji: '🦅',
      cards: [
        { e: '🪤', t: '«Mendan ketguncha, egasiga yetguncha»', d: 'Naridan-beri ish qilib, «usti yaltiroq, ichi qaltiroq» narsa topshiradiganlarga kinoya.' },
        { e: '🦅', t: 'Burgut ota tanlaydi', d: 'Ona burgut tashlagan shoxchani qayta-qayta tutib kelgan nar burgutni tanlaydi — u polaponni ham jarlikdan tutib qoladi.' },
      ],
    },
  ],

  /* ───────────── 16-dars. Mustahkamlash ───────────── */
  'ot10-16': [
    {
      title: 'Ixtirochi avtogigantlarga qarshi',
      emoji: '🚗',
      text: 'Mansur Siddiqov matnida avtomobil oynaartkichining ixtirochisi Robert Kyornsning mualliflik huquqi uchun kurashi hikoya qilinadi.',
      steps: [
        { e: '🍾', t: '1953', d: 'To‘yda shampan tiqini ko‘ziga tegib, ko‘zi shikastlanadi.' },
        { e: '👁️', t: 'G‘oya', d: 'Oynaartkich ham kiprik kabi to‘xtab-to‘xtab ishlashi kerak.' },
        { e: '📜', t: 'Patent', d: 'Yangi oynaartkichga patent oladi; kompaniyalar g‘oyani ruxsatsiz ishlatadi.' },
        { e: '⚖️', t: 'Sud', d: 'Yillar davomida avtogigantlar bilan sudlashib, haqqini isbotlaydi.' },
      ],
      rule: 'Ixtiro va asar — muallifning mulki. Haqiqat uchun kurash ko‘p yil talab qilsa ham, huquqni himoya qilish mumkin.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'Sinonim bilan almashtiring (15.3)',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'U haqqini isbotlash uchun {yelib-yugurdi|harakat qildi}.' },
          { s: 'Shishani ochish {chog‘ida|paytida} ko‘zini {shikastlab oladi|jarohatlab oladi}.' },
          { s: 'Oynaartkich {to‘xtovsiz|uzluksiz} ishlaydi — bu {noqulaylik|qiyinchilik} tug‘diradi.' },
          { s: '{Aksar|ko‘pchilik} kompaniyalar to‘lashdan {bosh tortishdi|rad etishdi}.' },
        ],
      },
    },
    {
      title: 'Imlo takrori',
      emoji: '✏️',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'kitop, ishtimoiy', good: 'kitob, ijtimoiy' },
          { bad: 'shamba, maxsad', good: 'shanba, maqsad' },
          { bad: 'metal, kilogram', good: 'metall, kilogramm' },
          { bad: 'metalllar', good: 'metallar' },
          { bad: 'Samarqan, do‘s', good: 'Samarqand, do‘st' },
          { bad: 'taasurot, tabiy', good: 'taassurot, tabiiy' },
        ],
      },
    },
    {
      title: 'III bob xaritasi',
      emoji: '🗺️',
      tree: {
        root: 'Huquqdan burchgacha',
        branches: [
          { e: '🥛', t: 'Mas’uliyat', ex: ['atamalar: ilmiy va kasb-hunar'] },
          { e: '©️', t: 'Mualliflik huquqi', ex: ['undoshlar talaffuzi va imlosi'] },
          { e: '🤝', t: 'Gender tengligi', ex: ['yonma-yon undoshlar'] },
          { e: '🔩', t: 'Mas’uliyat', ex: ['unlilar talaffuzi va imlosi'] },
        ],
      },
    },
  ],

  /* ───────────── 1-CHSB ───────────── */
  'ot10-chsb1': [
    {
      title: '1-CHSB: chorak yakuni',
      emoji: '📋',
      text: 'I chorakda o‘rganilgan nutq uslublari, so‘z uslubiyati va imlo qoidalari bo‘yicha summativ baholash (40 ball).',
      steps: [
        { e: '❤️', t: 'I bob', d: 'Matn turlari, nutq uslublari, argumentli esse, sinonim va antonimlar.' },
        { e: '👥', t: 'II bob', d: 'Uslubiy xatolar, paronimlar, eskirgan so‘zlar, bosh harflar, olmoshlar.' },
        { e: '⚖️', t: 'III bob', d: 'Atamalar, undosh va unlilar imlosi, yonma-yon undoshlar.' },
      ],
    },
    {
      title: 'Tez takrorlash',
      emoji: '⚡',
      compare: {
        plain: true,
        labels: ['Savol', 'Javob'],
        rows: [
          { bad: 'Kitobiy, so‘zlashuv, betaraf birlikka misol?', good: 'ushbu / anaqa / bu' },
          { bad: 'Tarixiy va arxaik so‘z farqi?', good: 'Tushuncha yo‘q / tushuncha bor, nomi boshqa' },
          { bad: '«Ijtimoiy» qanday aytiladi?', good: '[ishtimoiy], yoziladi — ijtimoiy' },
          { bad: '«Metall» + «lar»?', good: 'metallar' },
        ],
      },
    },
    {
      title: 'Ish tuzilmasi (taxminiy)',
      emoji: '🧮',
      table: {
        head: ['Qism', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Test: 10 savol', '10'],
          ['2', 'Matn: uslub va turini aniqlash', '8'],
          ['3', 'Uslubiy xatolarni tuzatish', '8'],
          ['4', 'Imlo: talaffuzi farqli so‘zlar', '8'],
          ['5', 'Qisqa argumentli matn', '6'],
        ],
      },
      memo: { d: 'Ustoz topshiriqlarni o‘zgartirishi mumkin.' },
    },
    {
      title: 'Muvaffaqiyat sirlari',
      emoji: '🗝️',
      cards: [
        { e: '👀', t: 'Diqqat', d: 'Savolni oxirigacha o‘qing, kalit so‘zni belgilang.' },
        { e: '⏰', t: 'Vaqt', d: 'Qiyin savolga osilib qolmang.' },
        { e: '🔤', t: 'Imlo', d: 'O‘, g‘, tutuq belgisi, qo‘sh harflar.' },
        { e: '✅', t: 'Tekshirish', d: 'Oxirgi daqiqalarni tekshirishga qoldiring.' },
      ],
    },
  ],

  /* ───────────── CHSB tahlili ───────────── */
  'ot10-chsb1-tahlil': [
    {
      title: 'Xato — o‘sish nuqtasi',
      emoji: '🌱',
      quote: { text: 'Xato qilmaydigan odam — hech narsa qilmaydigan odam.', by: 'Xalq hikmati' },
      steps: [
        { e: '1', t: 'Xatoni toping', d: 'Har bir xatoni belgilang.' },
        { e: '2', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni tushunmadimmi?' },
        { e: '3', t: 'To‘g‘risini yozing', d: 'Darslikdan qoidani topib, yoniga yozing.' },
        { e: '4', t: 'Xulosa', d: '«Keyingi safar ... qilaman.»' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚩',
      tree: {
        root: 'Xato turlari',
        branches: [
          { e: '🎨', t: 'Uslub', ex: ['ilmiy-ommabopni badiiy deb bilish', 'publitsistik va rasmiyni adashtirish'] },
          { e: '👂', t: 'Paronim', ex: ['shoh — shox', 'yo‘qlamoq — yoqlamoq'] },
          { e: '🔤', t: 'Imlo', ex: ['kitop, ishtimoiy', 'mutola, tabiy', 'metalllar'] },
          { e: '📚', t: 'Esse', ex: ['dalilsiz fikr', 'faqat bir tomon'] },
        ],
      },
    },
    {
      title: 'Qayta mashq',
      emoji: '🔁',
      compare: {
        rows: [
          { bad: 'Uchta kitoblarni oldim.', good: 'Uchta kitob oldim.' },
          { bad: 'Bu shox asar.', good: 'Bu shoh asar.' },
          { bad: 'Iptidoiy jamoa.', good: 'Ibtidoiy jamoa.' },
          { bad: 'Mudofa vazirligi.', good: 'Mudofaa vazirligi.' },
        ],
      },
    },
  ],
};
