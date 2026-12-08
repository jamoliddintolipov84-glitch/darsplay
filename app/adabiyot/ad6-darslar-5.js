/* 6-sinf Adabiyot — 41–50-darslar (darslik: «Adabiyot 6», Z. Mirzayeva, K. Jalilov, RTM, 2022, 118–171-betlar).
   J. Vern (Malik Rahmon tarjimasi), A. Konan Doyl (Vahob Ro‘zimatov tarjimasi), A. Klark, O. Mo‘min Xo‘ja matnlari o‘z so‘zimiz bilan bayon qilingan.
   Tarjimadagi eskirgan «negr» so‘zi o‘rniga «qora tanli» ishlatildi. Uyga vazifa yo‘q. */

import { AD6_MEDIA as M } from './ad6-media';

export const AD6_D5 = {
  /* ───────────── 41-dars. Jyul Vern. Sarguzasht asar ───────────── */
  'ad6-vern-muallif': [
    {
      title: 'Jyul Vern (1828–1905)',
      emoji: '⚓',
      facts: [
        { n: '1828', l: 'Fransiyaning Nant shahrida tug‘ilgan' },
        { n: '11 yosh', l: 'yashirincha kemaga yordamchi bo‘lmoqchi bo‘lgan' },
        { n: '1905', l: 'vafot etgan' },
      ],
      text: 'Jahon adabiyotining yirik namoyandasi, sarguzasht asarlar muallifi. Asarlari dunyo tillariga eng ko‘p tarjima qilingan adiblardan biri.',
    },
    {
      title: 'Dengizni sevgan bola',
      emoji: '🌊',
      steps: [
        { e: '1', t: 'Ustoz hikoyalari', d: 'O‘qituvchisi Sambin xonim dengiz kapitani bo‘lgan eri haqida ko‘p gapirib berardi.' },
        { e: '2', t: 'Orzu', d: 'O‘n bir yoshida otasidan yashirincha kemaga ishga kirmoqchi bo‘lgan.' },
        { e: '3', t: 'Sayohatlar', d: 'Keyinchalik o‘z kemasida ko‘p joylarga sayohat qilgan.' },
        { e: '4', t: 'Bilim', d: 'Asarlarida geografiya, tabiatshunoslik, astronomiyaga oid faktlar ko‘p — hatto «uni bir jamoa yozsa kerak» deyishgan.' },
      ],
    },
    {
      title: 'Sarguzasht asar nima?',
      emoji: '🧭',
      rule: 'Sarguzasht asar — qahramonlar boshidan kechirgan kutilmagan, qiziqarli voqealar haqidagi asar. Unda qahramonlar noma’lum o‘lkalarga sayohat qiladi, xavf-xatarni yengib, qahramonlik ko‘rsatadi.',
      ruleLabel: 'Adabiy tushuncha',
      cards: [
        { e: '🗺️', t: 'Noma’lum o‘lkalar', d: 'sayohat, dengiz, orol, changalzor' },
        { e: '⚡', t: 'Tez rivojlanish', d: 'voqealar birin-ketin, kutilmaganda' },
        { e: '🦸', t: 'Qahramonlik', d: 'xavfni yengish, jasorat' },
        { e: '🌱', t: 'Xarakter o‘sishi', d: 'sinovlarda qahramon ulg‘ayadi' },
      ],
    },
    {
      title: 'Roman — o‘g‘ilga sovg‘a',
      emoji: '🎁',
      text: 'Aytishlaricha, Jyul Vern «O‘n besh yoshli kapitan» romanini o‘g‘li Mishelning o‘n besh yoshiga sovg‘a sifatida yozgan. U o‘g‘lining Dik Send obrazidan hayotiy xulosa chiqarishini istagan.',
      memo: { e: '🖼️', d: 'Birinchi nashr muqovasini rassom Anri Meyer chizgan. Muqovaga qarab, Dik va do‘stlari qanday sarguzashtlarga duch kelishini taxmin qiling.' },
    },
    {
      title: 'O‘qish davomida kuzatamiz',
      emoji: '📒',
      table: {
        head: ['Sarguzasht asar belgisi', 'Romandan misol (o‘qish davomida yozamiz)'],
        rows: [
          ['noma’lum o‘lkaga sayohat', '…'],
          ['kutilmagan voqea', '…'],
          ['xavf-xatar', '…'],
          ['qahramonlik', '…'],
        ],
      },
    },
  ],

  /* ───────────── 42-dars. «Dik Send» bobi. Portret ───────────── */
  'ad6-vern-dik': [
    {
      title: '«Piligrim» kemasida',
      video: M.vernYt,
      emoji: '⛵',
      text: '«Piligrim» — kit ovlaydigan kichik kema. Kapitan Gul, beshta tajribali matros, yosh matros Dik Send va oshpaz Negoro. Yo‘lovchilar: missis Ueldon, uning besh yashar o‘g‘li Jek, Nan kampir va hasharot ishqibozi Benedikt tog‘a.',
      memo: { e: '📖', d: 'kayuta — kemadagi xona; matros — kema jamoasining oddiy a’zosi; kok — kema oshpazi; kambuz — kema oshxonasi.' },
    },
    {
      title: 'Portret nima?',
      emoji: '🖼️',
      rule: 'Portret — badiiy asarda qahramonning tashqi qiyofasi, kiyimi, yuz ifodasi va xatti-harakatlari tasviri. Portret qahramonni tasavvur qilishga yordam beradi va ko‘pincha muallifning unga munosabatini ham ko‘rsatadi.',
      ruleLabel: 'Badiiy tahlil asoslari',
    },
    {
      title: 'Ikki portret',
      emoji: '👥',
      table: {
        head: ['', 'Dik Send', 'Negoro'],
        rows: [
          ['Tashqi ko‘rinishi', 'o‘rta bo‘yli, baquvvat, qora soch, ko‘m-ko‘k ko‘zli', 'qirq yoshlarda, qotma, chaqqon, qoracha yuzli'],
          ['Xarakteri', 'irodali, dovyurak, maqsadli', 'qovog‘i soliq, kamgap, sirli'],
          ['Odatlari', 'bo‘sh vaqtini Jek bilan o‘tkazadi', 'o‘zini chetga oladi, o‘tmishi haqida gapirmaydi'],
          ['Muallif munosabati', 'iliq, hayrat bilan', 'shubha bilan'],
        ],
      },
    },
    {
      title: 'Dik Sendning hayot yo‘li',
      emoji: '🧒',
      steps: [
        { e: '1', t: 'Topilgan bola', d: 'Chaqaloqligida eshik oldidan topilib, tarbiyaxonada o‘sgan. «Send» — inglizcha «qum»: u Sendi Guk degan joyda topilgan.' },
        { e: '2', t: 'Yunga', d: 'To‘rt yoshida o‘qishni o‘rgangan, sakkiz yoshida kemaga yunga — dengizchilik shogirdi bo‘lgan.' },
        { e: '3', t: 'Homiylar', d: 'Kapitan Gul uni payqagan, Jems Ueldon maktabda o‘qishiga yordam bergan.' },
        { e: '4', t: 'Matros', d: 'Maktabdan so‘ng «Piligrim»da matros bo‘lgan; missis Ueldonni onasidek, Jekni ukasidek ko‘radi.' },
      ],
      memo: { e: '🤔', d: 'Dik «odam bo‘laman» deb ahd qilgan. «Odam bo‘lish» deganda nimani tushunasiz? Buning uchun nima qilish kerak?' },
    },
    {
      title: 'Muallifning munosabatini toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Dikning ko‘zlari uning {hadsiz irodali|ijobiy baho} ekanidan darak berardi.' },
          { s: 'Uning qiyofasi {qahramon bir odamning|ijobiy baho} qiyofasiga o‘xshardi.' },
          { s: 'Negoroning {ko‘zlarini javdiratib|shubha} qarashi kapitanga yoqmasdi.' },
          { s: 'Negoro o‘z o‘tmishi haqida {hech qachon og‘iz ochmasdi|shubha}.' },
        ],
      },
      memo: { e: '🚢', d: 'Bob oxirida Jek ufqda bir kema ko‘rib qoladi. U qanday kema bo‘lishi mumkin?' },
    },
  ],

  /* ───────────── 43-dars. «Kapitan Send» bobi ───────────── */
  'ad6-vern-kapitan': [
    {
      title: 'Oradagi voqealar',
      emoji: '🐋',
      steps: [
        { e: '1', t: '«Valdek»', d: 'Halokatga uchragan kemadan besh qora tanli amerikalik — Tom, uning o‘g‘li Bat, Ostin, Akteon va Gerkules qutqariladi.' },
        { e: '2', t: 'Dingo', d: 'Ular bilan bo‘yinbog‘ida «S.V.» harflari bor bahaybat it ham bor. Hamma uni sevadi, faqat Negoro undan qochadi.' },
        { e: '3', t: 'Ola kit', d: 'Kapitan Gul va matroslar qayiqda kit oviga chiqib, halok bo‘lishadi.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikdagi eski tarjimada qora tanlilar «negr» deb atalgan. Bugun bu so‘z haqoratli hisoblanadi, shuning uchun «qora tanli» deymiz.' },
    },
    {
      title: '«O‘n besh yoshli kapitan»',
      emoji: '🧑‍✈️',
      text: 'Tinch okeanning o‘rtasida, kapitan va matroslarsiz qolgan kema dengiz oqimi va shamol uchun o‘yinchoqqa aylandi. Negoro kelib, endi kim kapitan, deb hayosizlarcha so‘raydi. Dik dadil javob beradi: «Men». Missis Ueldon ham uni qo‘llab-quvvatlaydi.',
      quote: { text: 'Ha, o‘n besh yoshli kapitan!', by: 'Dik Send' },
    },
    {
      title: 'Dik qanday qaror qabul qildi?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Dik nimani biladi?', 'Dik nimani bilmaydi?'],
        rows: [
          { bad: 'Yelkanlarni ko‘tarish va tushirish', good: 'Sekstant bilan kenglikni aniqlash' },
          { bad: 'Kompas va lag bilan yo‘lni taxminan topish', good: 'Xronometr bilan uzunlikni aniqlash' },
          { bad: 'Amerika sharq tomonda ekanini', good: 'Astronomik kuzatishlarni bajarishni' },
        ],
      },
      memo: { e: '💡', d: 'Dik o‘z kuchiga ortiqcha baho bermaydi: «tavakkaliga ish qilmayman» deydi. Bu ham yetuklik belgisi.' },
    },
    {
      title: 'Kapitanning birinchi buyruqlari',
      emoji: '📋',
      steps: [
        { e: '1', t: 'Joyni aniqlash', d: 'Xaritadan kemaning kechagi joyini topadi: 43° 35’ janubiy kenglik, 144° 13’ g‘arbiy uzunlik.' },
        { e: '2', t: 'Maqsad', d: 'Amerikaning eng yaqin portiga borish.' },
        { e: '3', t: 'Jamoa', d: 'Tom va sheriklarini matros qilib o‘rgatadi, Tomga shturvalni ishonadi.' },
        { e: '4', t: 'Ehtiyotkorlik', d: 'Barcha yelkanlarni ko‘tarmaydi: «Biroz kechiksak ham, bexavotir bo‘lamiz».' },
      ],
    },
    {
      title: 'Astronomiya va dengizchilar',
      emoji: '🌟',
      cards: [
        { e: '📐', t: 'Sekstant', d: 'Quyosh yoki yulduz balandligi orqali kenglikni aniqlaydi.' },
        { e: '⏱️', t: 'Xronometr', d: 'Grinvich vaqtini ko‘rsatib, uzunlikni topishga yordam beradi.' },
        { e: '🧭', t: 'Kompas', d: 'Yo‘nalishni ko‘rsatadi.' },
        { e: '🪢', t: 'Lag', d: 'Kema tezligini o‘lchaydi.' },
      ],
      memo: { e: '🗺️', d: 'Missis Ueldon xaritaga qarab quruqlik juda yaqin deb o‘ylaydi. Dik esa masshtabni tushunadi: yer yuzlab mil uzoqda.' },
    },
  ],

  /* ───────────── 44-dars. «Nima qilish kerak?» bobi ───────────── */
  'ad6-vern-nima-qilish': [
    {
      title: 'Qirg‘oqqa chiqish',
      emoji: '🏝️',
      text: 'Negoro yashirincha kompas tagiga temir bo‘lagini qo‘yib, kemani adashtirgan edi. 74 kunlik safardan so‘ng «Piligrim» qirg‘oq yonida suvosti toshlariga urilib parchalandi. Kema halok bo‘ldi, lekin Dik barcha yo‘lovchilarni omon saqlab qoldi.',
    },
    {
      title: 'Biz qayerdamiz?',
      emoji: '❓',
      cards: [
        { e: '🌳', t: 'Tabiat', d: 'Baobab, hind xurmosi, murch daraxti, rizoforlar.' },
        { e: '🐦', t: 'Qushlar', d: 'Odamdan qo‘rqishmaydi — go‘yo hech qachon odam ko‘rmagan.' },
        { e: '🏚️', t: 'Odamlar', d: 'Uy ham, tutun ham, iz ham yo‘q.' },
        { e: '🌑', t: 'Qorong‘ilik', d: 'Kun botishi bilan birdan qorong‘i tushadi.' },
      ],
      memo: { e: '🤔', d: 'Dik bu yerni Peru qirg‘og‘i deb o‘ylaydi. Sizningcha, ular o‘zlari o‘ylagan joyga kelishdimi?' },
    },
    {
      title: 'Yozuvchining ishoralari',
      emoji: '🔎',
      table: {
        head: ['Ishora', 'Asar davomida nima bo‘lishi mumkin?'],
        rows: [
          ['Dingo qirg‘oqni tanigandek uvlaydi', 'It bu joyda avval bo‘lgan'],
          ['Negoro joylarni tanigandek sinchiklab tekshiradi', 'Negoro bu yerlarni biladi, uning yashirin rejasi bor'],
          ['Tinch okeanda bo‘lmaydigan kuchli dengiz toshqini', 'Ular boshqa okean bo‘yida'],
          ['Kemadagi pullar yo‘qolgan', 'Negoro o‘g‘irlagan va qochmoqchi'],
          ['Negoro kechasi qaytib kelmaydi', 'U kimnidir chaqirgani ketgan bo‘lishi mumkin'],
        ],
      },
      memo: { e: '🧑‍🏫', t: 'Ustoz uchun', d: 'Romanda keyin ma’lum bo‘ladiki, kema Amerikaga emas, Afrikaga — Angola qirg‘og‘iga kelgan. O‘quvchilar avval o‘zlari taxmin qilsin.' },
    },
    {
      title: 'Dikning rejasi',
      emoji: '🗺️',
      steps: [
        { e: '1', t: 'Pana joy', d: 'Kichkina Jek topgan g‘orga joylashish.' },
        { e: '2', t: 'Oziq-ovqat va suv', d: 'Qirg‘oqqa chiqqan suxari va konservalar, soydagi chuchuk suv.' },
        { e: '3', t: 'Kuzatuv', d: 'Dik va Tom ikki kunlik razvedkaga boradi, qolganlar g‘orda kutadi.' },
        { e: '4', t: 'Ehtiyot', d: 'Qorong‘ida navbatma-navbat qorovullik, Dingo — sodiq qo‘riqchi.' },
      ],
      memo: { e: '💬', d: 'Dikning ajralib kuzatuvga borish taklifi to‘g‘ri edimi? Siz uning o‘rnida nima qilardingiz?' },
    },
    {
      title: 'Muhokama va mustaqil o‘qish',
      emoji: '📚',
      video: M.vernRoman,
      steps: [
        { e: '1', t: 'Taassurot', d: 'Dik va Negoro haqidagi fikringiz o‘zgardimi yoki mustahkamlandimi?' },
        { e: '2', t: 'Mishel', d: 'Vern o‘g‘lida qaysi xislatlarni ko‘rishni istagan?' },
        { e: '3', t: 'Dengizchi', d: 'Dengizchiga qanday bilim va xislat kerak? Dikdan yaxshi dengizchi chiqadimi?' },
      ],
    },
  ],

  /* ───────────── 45-dars. 3-BSB. Maktub yozish ───────────── */
  'ad6-bsb-3': [
    {
      title: '3-BSB: maktub yozamiz',
      emoji: '✉️',
      text: 'Loyiha ishi: «O‘n besh yoshli kapitan» qahramonlaridan biri nomidan yoki qahramonga maktub yozamiz.',
      memo: { e: '⏱️', d: 'Ish vaqti — 40 daqiqa. Maktub hajmi — 10–15 gap.' },
    },
    {
      title: 'Mavzuni tanlang',
      emoji: '🎯',
      cards: [
        { e: '🧑‍✈️', t: 'Dik Send nomidan', d: 'Kapitan Gulga — «Piligrim»ni qanday boshqarganim haqida.' },
        { e: '👩', t: 'Missis Ueldon nomidan', d: 'Eri Jems Ueldonga — safar va Dikning jasorati haqida.' },
        { e: '🙋', t: 'O‘zingiz nomidan', d: 'Dik Sendga — uning qaysi qarori sizga yoqqani haqida.' },
        { e: '👦', t: 'Mishel Vern nomidan', d: 'Otasiga — roman uchun minnatdorlik va undan olgan saboq.' },
      ],
    },
    {
      title: 'Maktub tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Murojaat', d: '«Hurmatli…», «Aziz…» — kimga yozilayotgani.' },
        { e: '2', t: 'Kirish', d: 'Salom-alik va nima uchun yozayotganingiz.' },
        { e: '3', t: 'Asosiy qism', d: 'Voqealar, his-tuyg‘ular, asardan aniq misollar.' },
        { e: '4', t: 'Yakun', d: 'Tilak, savol yoki va’da.' },
        { e: '5', t: 'Imzo', d: 'Kimdan, joy va sana.' },
      ],
    },
    {
      title: 'Baholash mezoni',
      emoji: '📊',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Maktub shakliga rioya (murojaat, yakun, imzo)', '10'],
          ['Asar voqealariga moslik va aniq misollar', '15'],
          ['Qahramon ovozi va his-tuyg‘ularining ifodasi', '10'],
          ['Fikrning izchilligi', '5'],
          ['Imlo va tinish belgilari', '10'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 50 ball.' },
    },
    {
      title: 'Yozishdan oldin tekshiring',
      emoji: '✅',
      cards: [
        { e: '👤', t: 'Kim?', d: 'Kim nomidan va kimga yozyapman?' },
        { e: '📍', t: 'Qachon?', d: 'Voqealarning qaysi paytida yozilyapti?' },
        { e: '❤️', t: 'His', d: 'Qahramon nimani his qilyapti?' },
        { e: '🔗', t: 'Dalil', d: 'Asardan kamida 2 ta aniq voqea bormi?' },
      ],
    },
  ],

  /* ───────────── 46-dars. A. Konan Doyl. Detektiv ───────────── */
  'ad6-doyl-muallif': [
    {
      title: 'Artur Konan Doyl (1859–1930)',
      emoji: '🔍',
      facts: [
        { n: '1859', l: 'tug‘ilgan yili' },
        { n: 'Shifokor', l: 'tibbiyot oliygohini bitirgan' },
        { n: 'Sherlok Xolms', l: 'dunyodagi eng mashhur izquvarning «otasi»' },
      ],
      text: 'Ingliz yozuvchisi: detektiv, tarixiy, ilmiy-fantastik va sarguzasht asarlar muallifi.',
    },
    {
      title: 'Onasining saboqlari',
      emoji: '👩‍👦',
      steps: [
        { e: '1', t: 'Halollik', d: 'Onasi bolalariga halollik, or-nomus, muhtojga yordam berishni singdirgan.' },
        { e: '2', t: 'Mehnat', d: 'Oilasini boqish, otasini davolash uchun shifokorlik bilan birga asarlar yozgan.' },
        { e: '3', t: 'Haqiqiy izquvar', d: 'Bir necha marta o‘zi ham jinoyatlarni fosh qilib, begunohlarni jazodan qutqargan.' },
        { e: '4', t: 'Xolmsning «tirilishi»', d: 'Xolmsni bir hikoyada «o‘ldirgan», ammo o‘quvchilar talabi bilan uni qaytargan.' },
      ],
    },
    {
      title: 'Detektiv nima?',
      emoji: '🕵️',
      rule: 'Detektiv (inglizcha «detective» — izquvar) — sirli jinoyatning fosh qilinishi haqidagi asar. Unda jinoyat sodir qilinadi yoki unga tayyorgarlik ko‘riladi, izquvar uni fosh etadi. Ahamiyatsiz tuyulgan har bir detal muhim bo‘lib chiqadi.',
      ruleLabel: 'Adabiy tushuncha',
      memo: { e: '❓', d: 'Inglizlar detektivni «whodunit» — «Buni kim qildi?» deb ham atashadi.' },
    },
    {
      title: 'Beyker-strit, 221-B',
      emoji: '🏠',
      text: 'Konan Doyl davrida bunday raqamli uy bo‘lmagan — Xolms ham, doktor Uotson ham o‘ylab topilgan. Ammo Xolms shunchalik mashhur bo‘ldiki, odamlar bu manzilga yordam so‘rab xat yoza boshladi. Keyinchalik shu ko‘chadagi uylardan biriga 221-B raqami berilib, Sherlok Xolms muzeyi ochildi.',
      memo: { e: '🤔', d: 'O‘ylab topilgan qahramon nega bunchalik mashhur bo‘ldi?' },
    },
    {
      title: 'Radiodrama bilan tanishamiz',
      audio: M.holmsRadioZ,
      emoji: '📻',
      video: M.holmsRadio,
      text: 'Biz Sherlok Xolms haqidagi turkumdan «Mallalar uyushmasi» hikoyasini o‘qiymiz. Avval detektivga xos belgilarni eslab olamiz: sir, izquvar, detallar, kutilmagan yechim.',
    },
  ],

  /* ───────────── 47-dars. «Mallalar uyushmasi» (1-qism) ───────────── */
  'ad6-doyl-matn-1': [
    {
      title: 'G‘alati mijoz',
      video: M.doylYt,
      emoji: '👨‍🦰',
      text: 'Kuz kunlarining birida Xolms huzuriga qizg‘ish-malla sochli, semiz, o‘rta yoshli mister Jebez Uilson keladi. Xolms doktor Uotsonni ham suhbatga taklif qiladi: bunday g‘aroyib voqeani umrida eshitmagan ekan.',
      memo: { e: '📖', d: 'Hikoya doktor Uotson tilidan bayon qilinadi.' },
    },
    {
      title: 'Xolmsning birinchi xulosalari',
      emoji: '🧠',
      table: {
        head: ['Xolms xulosasi', 'Nimaga qarab?'],
        rows: [
          ['Bir vaqtlar jismoniy mehnat qilgan', 'o‘ng qo‘l mushaklari chapidan baquvvat'],
          ['Ko‘p yozadi', 'o‘ng yengi yaltirab ketgan, chap tirsagida silliqlangan joy bor'],
          ['Xitoyda bo‘lgan', 'bilagidagi tatuirovka va undagi naqsh'],
        ],
      },
      rule: 'Deduktiv usul — kichik detallarni kuzatib, ulardan mantiqiy xulosa chiqarish.',
      ruleLabel: 'Xolms usuli',
    },
    {
      title: 'Uilsonning hikoyasi',
      emoji: '📰',
      steps: [
        { e: '1', t: 'E’lon', d: 'Gazetada g‘alati e’lon: Mallalar uyushmasi malla sochli erkakka oddiy ish uchun haftasiga to‘rt funt to‘laydi.' },
        { e: '2', t: 'Yordamchi', d: 'E’lonni Uilsonga yordamchisi Vinsent Spolding ko‘rsatgan. U yarim maoshga ishlashga rozi bo‘lgan.' },
        { e: '3', t: 'Ish', d: 'Uilson har kuni bir necha soat idorada «Britaniya qomusi»ni qo‘lda ko‘chirib yozadi.' },
        { e: '4', t: 'Yopilish', d: 'Sakkiz haftadan so‘ng eshikda: «Mallalar uyushmasi tarqatib yuborildi».' },
      ],
    },
    {
      title: 'Yordamchining portreti',
      emoji: '🧔',
      cards: [
        { e: '👤', t: 'Qiyofasi', d: 'Kichik jussali, chaqqon, o‘ttizlarda, soqol-mo‘ylovsiz.' },
        { e: '🧪', t: 'Belgisi', d: 'Peshonasida kislota kuydirgan oq dog‘.' },
        { e: '💍', t: 'Quloqlari', d: 'Zirak taqiladigan teshiklari bor.' },
        { e: '📷', t: 'Ishqibozligi', d: 'Surat olish bahonasida tez-tez yerto‘laga tushadi.' },
      ],
      memo: { e: '🤔', d: 'Yordamchining ta’rifini eshitib, Xolms nega hayajonlandi?' },
    },
    {
      title: 'Xolmsning qoidasi',
      emoji: '💡',
      quote: { text: 'Hodisa qanchalik g‘alati bo‘lsa, uning sirli tomonlari shu qadar kam bo‘ladi.', by: 'Sherlok Xolms' },
      text: 'Xolms «uch trubkalik masala» deb o‘yga toladi, keyin Uotsonni Uilsonning uyi joylashgan Saks-Koburg-skverga olib boradi.',
      memo: { e: '💬', d: 'Siz bu fikrga qo‘shilasizmi? Oddiy jinoyatni topish nega qiyinroq?' },
    },
  ],

  /* ───────────── 48-dars. «Mallalar uyushmasi» (2-qism) ───────────── */
  'ad6-doyl-matn-2': [
    {
      title: 'Saks-Koburg-skverda',
      emoji: '🏘️',
      steps: [
        { e: '1', t: 'Hassa', d: 'Xolms Uilsonning do‘koni oldida hassasi bilan toshko‘chani uch marta uradi.' },
        { e: '2', t: 'Savol', d: 'Eshikni yordamchi ochadi; Xolms undan Strendga yo‘lni so‘raydi.' },
        { e: '3', t: 'Tizzalar', d: 'Xolms yigitning yuziga emas, tizzalariga qaraydi.' },
        { e: '4', t: 'Ko‘cha ortida', d: 'Muyulishdan keyingi ko‘chadagi binolar tartibini yodlaydi: tamaki magazini, gazeta do‘koni, bank bo‘limi…' },
      ],
      memo: { e: '🤔', d: 'Xolms tizzalarda nimani ko‘rdi? Toshko‘chani nega urib ko‘rdi?' },
    },
    {
      title: 'Ikki xil Xolms',
      emoji: '🎻',
      compare: {
        plain: true,
        labels: ['Konsertdagi Xolms', 'Iz quvayotgan Xolms'],
        rows: [
          { bad: 'Musiqaga berilgan, tabassumli', good: 'Puxta, sovuqqon, ayyor' },
          { bad: 'Iste’dodli skripkachi va bastakor', good: 'O‘tkir zehnli izquvar' },
          { bad: 'Shoirona o‘ychan', good: 'O‘g‘ri-muttahamlarning kushandasi' },
        ],
      },
    },
    {
      title: 'Tungi pistirma',
      emoji: '🏦',
      steps: [
        { e: '1', t: 'Jamoa', d: 'Xolms, Uotson, Skotland-Yard agenti Piter Jons va bank direktori mister Merriuezer.' },
        { e: '2', t: 'Dushman', d: 'Jon Kley — mamlakatdagi eng mohir o‘g‘ri: bobosi gersog, o‘zi Iton va Oksfordda o‘qigan.' },
        { e: '3', t: 'Omborxona', d: 'Bank yerto‘lasidagi omborda qorong‘ida kutishadi; u yerda katta oltin zaxirasi saqlanadi.' },
        { e: '4', t: 'Qo‘lga olish', d: 'Poldagi tosh ko‘tarilib, lahimdan Jon Kley chiqadi va qo‘lga olinadi.' },
      ],
    },
    {
      title: 'Xolms sirni qanday yechdi?',
      emoji: '🧩',
      table: {
        head: ['Detal', 'Xolms xulosasi'],
        rows: [
          ['To‘rt funt maosh va qomus ko‘chirish', 'Uilsonni har kuni uydan chiqarish uchun tuzoq'],
          ['Yordamchi yarim maoshga rozi', 'Uning boshqa maqsadi bor'],
          ['Yerto‘laga tez-tez tushadi', 'Lahim qazilmoqda'],
          ['Tizzalari iflos, yeyilgan', 'Ko‘p soat yer qazigan'],
          ['Ko‘cha ortida bank', 'Lahim bankka olib boradi'],
          ['Uyushma yopildi, shanba kuni', 'Lahim tayyor — o‘g‘irlik shu kechasi'],
        ],
      },
    },
    {
      title: 'Hikoya yakuni',
      emoji: '🏁',
      text: 'Bank direktori Xolmsga minnatdorchilik bildiradi. Uotson Xolmsning mulohazalarini har bir bo‘g‘ini mustahkam zanjirga o‘xshatadi. Xolms esa bunday jumboqlar uni zerikishdan qutqarishini aytadi.',
      memo: { e: '💬', d: 'Xolms Floberning «Odam hech narsa emas, hamma gap — ishda» degan so‘zini eslaydi.' },
    },
  ],

  /* ───────────── 49-dars. «Mallalar uyushmasi»: muhokama ───────────── */
  'ad6-doyl-muhokama': [
    {
      title: 'Muhokama savollari',
      emoji: '💬',
      steps: [
        { e: '1', t: 'Mashina', d: '«Xolms inson emas, mashina» degan fikrga qo‘shilasizmi?' },
        { e: '2', t: 'Uotson', d: 'Nega hikoya Uotson tilidan bayon qilinadi? Xolms va Uotsonning farqi nimada?' },
        { e: '3', t: 'Tuzilish', d: 'Hikoyada detektivga xos qanday belgilar bor?' },
        { e: '4', t: 'Janr', d: 'Detektivdan nimalarni o‘rganish mumkin?' },
      ],
    },
    {
      title: 'Nega Uotson hikoya qiladi?',
      emoji: '📝',
      compare: {
        plain: true,
        labels: ['Xolms', 'Uotson'],
        rows: [
          { bad: 'Hammasini oldindan payqaydi', good: 'O‘quvchi kabi hech narsani tushunmaydi' },
          { bad: 'Fikrlarini oxirigacha yashiradi', good: 'Savol berib, sirni ochishga undaydi' },
          { bad: 'Sovuqqon, mantiqiy', good: 'Hayajonli, samimiy' },
        ],
      },
      memo: { e: '💡', d: 'Uotson tilidan aytilganda sir oxirigacha saqlanadi va o‘quvchi Xolmsning zehniga Uotson kabi hayratlanadi.' },
    },
    {
      title: 'Detektiv tuzilishi',
      emoji: '🏗️',
      steps: [
        { e: '1', t: 'Sir', d: 'G‘aroyib voqea: Mallalar uyushmasi.' },
        { e: '2', t: 'Tergov', d: 'Savollar, kuzatish, detallar to‘plash.' },
        { e: '3', t: 'Pistirma', d: 'Jinoyatning oldini olish, keskin lahza.' },
        { e: '4', t: 'Tushuntirish', d: 'Izquvar sirni qanday yechganini aytib beradi.' },
      ],
    },
    {
      title: 'Deduktiv usulni sinab ko‘ramiz',
      emoji: '🕵️',
      table: {
        head: ['Kuzatuv', 'Xulosa'],
        rows: [
          ['Sinfdoshning qo‘lida siyoh dog‘i', 'U hozirgina ruchka bilan ko‘p yozgan'],
          ['Poyabzaliga qizil loy yopishgan', 'U bugun qurilish yonidan o‘tgan'],
          ['Ko‘zlari qizargan, esnayapti', 'U kech uxlagan bo‘lishi mumkin'],
        ],
      },
      memo: { e: '👥', d: 'Guruhlarda atrofingizdagi narsalarni kuzatib, 3 ta xulosa chiqaring. Kimning xulosasi eng ishonarli?' },
    },
    {
      title: 'Detektivdan nimani o‘rganamiz?',
      emoji: '🎓',
      cards: [
        { e: '👀', t: 'Kuzatuvchanlik', d: 'Mayda detallarni payqash' },
        { e: '🔗', t: 'Mantiq', d: 'Fikrni zanjir kabi bog‘lash' },
        { e: '⚖️', t: 'Adolat', d: 'Begunohni himoya, aybdorni fosh qilish' },
        { e: '🧘', t: 'Sabr', d: 'Shoshmay, dalil bilan xulosa chiqarish' },
      ],
    },
  ],

  /* ───────────── 50-dars. Adabiyot va texnologiya. Takrorlash ───────────── */
  'ad6-adabiyot-texnologiya': [
    {
      title: 'Adabiyot texnikani oldindan ko‘radimi?',
      video: M.texnologiyaYt,
      emoji: '🤖',
      text: 'Fantastik va sarguzasht asarlar mualliflari g‘oyalarni ilm-fan yangiliklaridan oladi va ko‘pincha kelajak ixtirolarini oldindan tasavvur qiladi.',
      compare: {
        plain: true,
        labels: ['Ensiklopediya nima deydi?', 'Qanday hikoya yozish mumkin?'],
        rows: [
          { bad: '«Mexanik odam» — robotlar XX asrda dastur bo‘yicha ishlaydigan bo‘ldi', good: 'Insonga o‘xshagan aqlli robot — android haqida hikoya' },
          { bad: 'Oy — havosi, suvi, hayoti yo‘q yo‘ldosh; 1969-yilda Armstrong va Oldrin qadam qo‘ygan', good: 'Oyda ishlayotgan muxbir duch kelgan sir haqida hikoya' },
        ],
      },
    },
    {
      title: 'Davom ettiring',
      emoji: '✍️',
      cards: [
        { e: '🌕', t: 'Artur Klark, «Oydagi sinoat»', d: 'Ilmiy muxbir Genri Kuper Oyda ikki hafta yashaganidan keyin nimadir noto‘g‘ri ekanini sezadi.' },
        { e: '🦾', t: 'Ozod Mo‘min Xo‘ja, «Robot-android»', d: 'Hikoyachi androidlar — odamdan ajratib bo‘lmaydigan aqlli robotlar haqidagi «sir»ni ochmoqchi.' },
      ],
      memo: { e: '👥', d: 'Guruhlarda parchalardan birini davom ettiring. Ensiklopediya ma’lumotlariga va fanlardan olgan bilimlaringizga tayaning.' },
    },
    {
      title: 'Hikoyani ishonarli qilish sirlari',
      emoji: '🔑',
      steps: [
        { e: '1', t: 'Ilmiy fakt', d: 'Haqiqiy ma’lumot qo‘shing: Oyda havo yo‘q, kunduzi issiq, kechasi sovuq.' },
        { e: '2', t: 'Aniq detal', d: 'Asbob, joy, vaqt nomlari.' },
        { e: '3', t: 'Insoniy his', d: 'Qahramon nimani his qiladi?' },
        { e: '4', t: 'Kutilmagan burilish', d: 'O‘quvchini hayron qoldiring.' },
      ],
    },
    {
      title: 'Takrorlash: janrni aniqlang',
      emoji: '🗂️',
      table: {
        head: ['Annotatsiya', 'Janr'],
        rows: [
          ['Olimlar ixtiro yordamida Ulug‘bek davrini «jonlantiradi»', 'ilmiy fantastika'],
          ['Kimsasiz orolga tushib qolgan kishining tabiat bilan kurashi', 'sarguzasht'],
          ['Puaro va miss Marplning jinoyatlarni ochishi', 'detektiv'],
          ['Amazonka bo‘yidagi yassitog‘da yirtqich maxluqlar bilan uchrashuv', 'sarguzasht (fantastik)'],
          ['Jim Xokins va Xazinalar oroli', 'sarguzasht'],
        ],
      },
      memo: { e: '📖', d: 'Annotatsiya — kitob yoki kino haqida qisqacha sharh.' },
    },
    {
      title: 'Takrorlash: portret va sifatlash',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Xonaga {baland bo‘yli, soqol-mo‘ylovi silliq qirilgan|portret} jentlmen kirdi.' },
          { s: 'Uning {chaqmoqdek|o‘xshatish} ko‘zlari porlab turardi.' },
          { s: 'Anhor yoqasida {mo‘jazgina|sifatlash} qo‘rg‘on bor edi.' },
          { s: 'Shahar {ravon|sifatlash} ko‘chalari bilan mashhur edi.' },
        ],
      },
      memo: { e: '🤔', d: '«Mo‘jazgina» so‘ziga sinonim toping: kichkina, ixcham, kichik. Muallif nega aynan shu so‘zni tanlagan?' },
    },
  ],
};
