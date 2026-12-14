/* 5-sinf Ona tili — 121–130-darslar (darslik: «Ona tili 5», 2-qism, 125–151-betlar).
   Zamonaviy matnlar («Gulxan» intervyusi, U. Mustafo «Yangi kitob», M. Usmonov «Kitob „tabib“lari kimlar?») bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   Alisher Navoiy so‘zlari (XV asr) aynan berilgan. reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. 121-dars (6-BSB) — o‘zimiz tuzgan, taxminiy. */

export const OT5_D13 = {
  /* ───────────── 121-dars. 6-BSB ───────────── */
  'ot5-121': [
    {
      title: '6-BSB. Matn ustida ishlash (50 ball)',
      emoji: '🏁',
      text: '«Orzu va imkon» bobi bo‘yicha summativ baholash: matnni o‘qib, savol va topshiriqlarni bajarish.',
      facts: [
        { n: '50', l: 'ball — jami' },
        { n: '20', l: 'ball — 10 ta savol' },
        { n: '20', l: 'ball — 5 ta topshiriq' },
        { n: '10', l: 'ball — kichik matn' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda faqat ish nomi va 50 ball berilgan. Matn, savol va topshiriqlarni o‘zimiz tuzdik.' },
    },
    {
      title: 'Matn: «Ustaning shogirdi»',
      emoji: '📖',
      text: 'Jasur bobosining ustaxonasiga har kuni kelardi. Bobosi unga yog‘ochdan qoshiq yasashni o‘rgatdi. Avvaliga qoshiqlar qiyshiq chiqdi, bola ranjidi. «Temirni qizig‘ida bos, o‘g‘lim, har kuni ozgina mashq qil», – dedi bobo. Jasur yondaftariga reja yozdi: har kuni bitta qoshiq. Bir oydan keyin uning qoshiqlari maktab ko‘rgazmasiga qo‘yildi. O‘sha kuni u bobosiga: «Orzuim — sizdek usta bo‘lish», – dedi.',
      memo: { e: '⚖️', t: 'Taxminiy matn', d: 'Matnni o‘zimiz yozdik. Ustoz darslikdagi yoki boshqa matnni tanlashi mumkin.' },
    },
    {
      title: '1-qism. Savollar (har biri 2 ball)',
      emoji: '❓',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', 'Jasur nimani o‘rgandi?', 'yog‘ochdan qoshiq yasashni'],
          ['2', '«Temirni qizig‘ida bos» iborasi ma’nosi?', 'ishni ayni vaqtida qilmoq'],
          ['3', 'Jasur rejani qayerga yozdi?', 'yondaftariga'],
          ['4', '«U bobosiga dedi» gapida «u» kim?', 'Jasur'],
          ['5', '«ustaxona» qanday ko‘chiriladi?', 'us-taxona yoki usta-xona'],
          ['6', '«Jasur yondaftariga reja yozdi» gapida ega?', 'Jasur'],
          ['7', 'Shu gapda «yondaftariga» qanday bo‘lak?', 'ikkinchi darajali (nimaga?)'],
          ['8', '«ustaxona» qanday so‘z: eskirgan yoki faol?', 'faol'],
          ['9', '«Orzuim — sizdek usta bo‘lish» gapida qanday tinish belgisi bor?', 'tire'],
          ['10', 'Matnning asosiy fikri?', 'sabr va mashq orzuga yetkazadi'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar (har biri 4 ball)',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Namunaviy javob'],
        rows: [
          ['Matndan ikkita ibora topib izohlang.', 'temirni qizig‘ida bosmoq; ishi o‘ngidan kelmoq'],
          ['«ko‘rgazma, ustaxona, ma’lum» so‘zlarini bo‘g‘in ko‘chirish bo‘yicha ajrating.', 'ko‘r-gazma, usta-xona, ma’-lum'],
          ['«cherik, oraz» so‘zlarining hozirgi muqobilini yozing.', 'askar, yuz'],
          ['Matnga mos maqol yozing va ko‘chirma gap shaklida kiriting.', '«Jon koyitmay, ish bitmas», – deydi xalqimiz.'],
          ['«Bobosi unga o‘rgatdi» gapiga ikkita ikkinchi darajali bo‘lak qo‘shing.', 'Bobosi unga ustaxonada sabr bilan o‘rgatdi.'],
        ],
      },
    },
    {
      title: '3-qism. Kichik matn (10 ball)',
      emoji: '✍️',
      text: '«Mening orzuim va imkoniyatlarim» mavzusida 6–8 gapli matn yozing. Matnda bitta ibora va bitta maqol bo‘lsin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Mavzuga moslik', '3'],
          ['Ibora va maqol to‘g‘ri ishlatilgan', '2'],
          ['Tuzilish', '2'],
          ['Imlo va tinish belgilari', '3'],
        ],
      },
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Ball taqsimoti tavsiya sifatida berilgan.' },
    },
  ],

  /* ───────────── 122-dars. So‘zlashuv uslubi ───────────── */
  'ot5-122': [
    {
      title: 'Kitob — bilim bulog‘i',
      emoji: '📚',
      text: 'Yangi bob. Rasmda kitobxonning mutolaa paytidagi holatlari tasvirlangan. Har birini izohlang. Kitob o‘qishga munosabatingiz qanday?',
    },
    {
      title: 'Ikki suhbat',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['1-suhbat', '2-suhbat'],
        rows: [
          { bad: 'Kitob o‘qimaydigan bola kitobxonni masxara qiladi', good: 'Ikki kitobxon sevimli asar haqida gaplashadi' },
          { bad: '«Kitob o‘qishni azaldan yoqtirmayman.»', good: '«Bir paytlar qayta-qayta o‘qiganman.»' },
          { bad: 'Savol beruvchi: mag‘rur, kinoyali', good: 'Savol beruvchi: qiziquvchan, xushmuomala' },
        ],
      },
    },
    {
      title: 'So‘zlashuv uslubi',
      emoji: '📌',
      rule: 'So‘zlashuv uslubidan oilada, ko‘cha-ko‘yda fikr almashishda foydalanamiz. U ikki turga bo‘linadi: adabiy va oddiy so‘zlashuv. Adabiy so‘zlashuvda adabiy til me’yorlariga qat’iy amal qilinadi, oddiy so‘zlashuvda esa bunday emas. Ikki shaxsning o‘zaro so‘zlashuvi dialog deyiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 127-bet)',
      tree: {
        root: 'So‘zlashuv uslubi',
        branches: [
          { e: '🎓', t: 'Adabiy so‘zlashuv', d: 'me’yorga qat’iy amal', ex: ['intervyu', 'rasmiy suhbat'] },
          { e: '🏡', t: 'Oddiy so‘zlashuv', d: 'sheva, erkin so‘zlar', ex: ['bacham', 'man o‘lay', 'bovang'] },
        ],
      },
    },
    {
      title: 'Ikki matn — ikki tur',
      emoji: '🔍',
      table: {
        head: ['Savol', 'I matn', 'II matn'],
        rows: [
          ['Suhbatdoshlar', 'jurnalist va mehmon (taniqli shaxs)', 'buvi va shaharlik nevara'],
          ['Mavzu', 'bolalik va sevimli kitob', '«jodu» va «jodi» so‘zlari'],
          ['Uslub', 'adabiy so‘zlashuv', 'oddiy so‘zlashuv (sheva)'],
          ['O‘ziga xoslik', 'me’yoriy, hurmatli', 'sheva so‘zlari, hazil'],
        ],
      },
    },
    {
      title: 'Sheva so‘zlarini adabiylashtiramiz',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Oddiy so‘zlashuv', 'Adabiy til'],
        rows: [
          { bad: 'man, san, sanga', good: 'men, sen, senga' },
          { bad: 'bovang, bacham', good: 'bobong, bolam' },
          { bad: 'Dam bo‘l-e!', good: 'Jim bo‘l!' },
          { bad: 'jodi (sheva)', good: 'o‘roq' },
        ],
      },
      memo: { e: '🚀', t: '«Zukko kitobxon» loyihasi: 1-bosqich', d: 'Kitob tanlang, o‘qishni boshlang, tushunmagan so‘zlardan lug‘at tuzing, o‘qish tezligi jadvalini to‘ldiring.' },
    },
  ],

  /* ───────────── 123-dars. «Kitob haqida» ───────────── */
  'ot5-123': [
    {
      title: 'Sizga qanday kitoblar yoqadi?',
      emoji: '📖',
      text: '«Kitob haqida» — «Gulxan» jurnalidan qisqartirib olingan intervyu. Suhbatdosh — kitobni hayotining bir qismi deb biladigan kitobxon.',
    },
    {
      title: 'Intervyu mazmuni',
      emoji: '🗞️',
      list: [
        'Kitob o‘qimagan kunini behuda o‘tgan deb hisoblaydi.',
        'Ilk sevimli kitobi — Mark Tvenning «Tom Soyerning boshidan kechirganlari».',
        'Bolalar qalbida kitobga muhabbat uyg‘otadigan kuchlar: samimiyat, beg‘uborlik, o‘ynoqilik, sarguzasht, qahramonlik. Bu sehr X. To‘xtaboyev asarlarida yaqqol bor.',
        'O‘qib ulgurmagan kitoblari ham uning ma’naviy boyligi.',
        'Chordoqdan qaytarib olgan kitobdan «uzr so‘raydi»: har bir kitob bamisoli bir odam.',
      ],
      quote: { text: 'Kitob – boylik. Lekin sotib olingani emas, o‘qilgani.', by: 'Asqad Muxtor (intervyuda keltirilgan)' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📒',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['behuda', 'foydasi yo‘q, befoyda'],
          ['chordoq', 'tom bilan ship oralig‘idagi bo‘sh joy'],
          ['ardoq', 'izzat-hurmat, e’zoz'],
          ['javon', 'narsalar qo‘yiladigan shkaf'],
          ['sarguzasht', 'boshdan o‘tgan voqealar'],
          ['hayiqmoq', 'cho‘chimoq, qo‘rqmoq'],
          ['saodatli', 'baxtli'],
        ],
      },
    },
    {
      title: '«Zukko kitobxon» uchun kitoblar',
      emoji: '📚',
      table: {
        head: ['Kitob', 'Muallif', 'Hajmi'],
        rows: [
          ['«Qaylardasan, bolaligim»', 'Xudoyberdi To‘xtaboyev', '224 bet'],
          ['«Peshonasiga televizor yopishgan bolaning sarguzashtlari»', 'Xudoyberdi To‘xtaboyev', '96 bet'],
          ['«Alamazon va uning piyodalari»', 'Anvar Obidjon', '160 bet'],
          ['«Gulliverning sayohatlari»', 'Jonatan Svift', '156 bet'],
        ],
      },
    },
    {
      title: 'Loyiha: 2-bosqich',
      emoji: '👥',
      steps: [
        { e: '1', t: 'Guruh', d: 'tanlagan kitobingiz bo‘yicha 8–10 kishilik guruh' },
        { e: '2', t: 'Taqqoslang', d: 'o‘qish tezligi jadvalini guruhdoshlar bilan' },
        { e: '3', t: 'So‘rang', d: 'tez o‘qiydigan guruhdoshdan sirini' },
        { e: '4', t: 'Davom eting', d: 'mutolaani' },
      ],
    },
  ],

  /* ───────────── 124-dars. Matnga oid topshiriqlar ───────────── */
  'ot5-124': [
    {
      title: '«Cho‘qilab-cho‘qilab» o‘qish',
      emoji: '🐦',
      text: 'Suhbatdosh ayrim kitoblarni «cho‘qilab-cho‘qilab» o‘qishini aytadi. Bu — ayrim sahifa yoki qismlarini tanlab o‘qish degani.',
      memo: { e: '💡', t: 'Ibora', d: '«Ko‘zlarimga surtguday» — ardoqlamoq, katta hurmat bilan qo‘lga olmoq.' },
    },
    {
      title: 'To‘g‘rimi, noto‘g‘rimi?',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Ma’lumot', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Ilk zavqlangan kitobi — To‘xtaboyev asari.', good: 'Noto‘g‘ri — Mark Tven asari' },
          { bad: 'Qayta-qayta o‘qiydigan kitobi bir nechta.', good: 'To‘g‘ri' },
          { bad: 'Kutubxonasidagi barcha kitoblarni o‘qigan.', good: 'Noto‘g‘ri' },
          { bad: 'Barcha kitoblarini chordoqda saqlaydi.', good: 'Noto‘g‘ri — faqat ayrimlarini' },
          { bad: 'Suhbatda kitob insonga qiyoslangan.', good: 'To‘g‘ri' },
        ],
      },
    },
    {
      title: 'Xulosalarni to‘ldiramiz',
      emoji: '🧩',
      table: {
        head: ['Xulosa', 'Mos so‘z'],
        rows: [
          ['Kitobsiz o‘tgan kun … ga o‘xshaydi.', 'behuda kun'],
          ['Samimiyat, sarguzasht kabilar bolada kitobga … ni paydo qiladi.', 'muhabbat'],
          ['Har qanday kitob … gina chinakam boylikka aylanadi.', 'o‘qilgandagina'],
          ['Har bir inson qalbida … ga mehr bor.', 'kitob'],
          ['… ga mehr qo‘yish eng saodatli tuyg‘u.', 'kitob'],
        ],
      },
    },
    {
      title: 'To‘xtaboyev haqidagi fikr',
      emoji: '🧭',
      text: 'Suhbatdosh X. To‘xtaboyev asarlarini eslab, ular bolalarda kitobga muhabbat uyg‘otishini aytmoqchi.',
      memo: { e: '💡', t: 'Kuzating', d: 'To‘xtaboyev va Tven asarlari mazmuni bir xil emas — ularni bolalarni o‘ziga tortadigan «sehr» birlashtiradi.' },
    },
    {
      title: 'Jurnalist bo‘lamiz',
      emoji: '🎤',
      text: 'Kichik guruhlarda yozuvchiga kitobxonlik haqida savol tayyorlang. Uyda oila a’zolaringizdan qanday kitob o‘qishganini so‘rang va xulosa yozing.',
      list: ['Kimlar bilan suhbatlashdingiz?', 'Qanday savollar berdingiz?', 'Qanday javob oldingiz?', 'Oilangizni kitobxon deya olasizmi?'],
    },
  ],

  /* ───────────── 125-dars. Yangi so‘zlar. Mustaqil va yordamchi so‘zlar ───────────── */
  'ot5-125': [
    {
      title: 'Yangi so‘zlar',
      emoji: '🆕',
      rule: 'Yangi so‘zlar tilimizga yaqinda kirib kelgan so‘zlardir: kaver, podkast, akkaunt, dasturchi. Ma’lum vaqt o‘tgach, ular yangilik xususiyatini yo‘qotib, umumiste’moldagi so‘zlarga aylanadi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 135-bet)',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['logotip', 'kompaniya yoki tashkilot ramzi'],
          ['smartvoch', 'aqlli soat'],
          ['akkaunt', 'internetdagi shaxsiy «xona»'],
          ['elektromobil', 'mustaqil energiya bilan yuradigan avtoulov'],
          ['chellenj', 'videodagi harakatni takrorlashga da’vat'],
          ['kaver', 'qo‘shiqni boshqa uslubda kuylash'],
          ['bloger', 'internetda sahifa yurituvchi'],
        ],
      },
    },
    {
      title: 'Mustaqil va yordamchi so‘zlar',
      emoji: '📌',
      rule: 'Mustaqil so‘zlar atash ma’nosiga ega, so‘roqqa javob bo‘ladi: gul (nima?), yurmoq (nima qilmoq?), qizil (qanday?). Yordamchi so‘zlar atash ma’nosiga ega emas va so‘roqqa javob bo‘lmaydi: va, uchun, ammo, ham.',
      ruleLabel: 'Qoida (darslik, 2-qism, 136-bet)',
      compare: {
        plain: true,
        labels: ['Mustaqil so‘z', 'Yordamchi so‘z'],
        rows: [
          { bad: 'kitobxon, asar (nima?)', good: 'hamda, va' },
          { bad: 'qiziqarli (qanday?), olti (nechta?)', good: 'bilan, kabi' },
          { bad: 'o‘qimoq (nima qilmoq?), biz (kim?)', good: 'axir, chunki' },
        ],
      },
    },
    {
      title: 'Yordamchi so‘zlar vazifasi',
      emoji: '🔗',
      steps: [
        { e: '1', t: 'So‘zlarni bog‘laydi', d: 'she’r va hikoya; ukam uchun olmoq' },
        { e: '2', t: 'Gaplarni bog‘laydi', d: 'Kutubxona kichik, ammo kitoblar ko‘p.' },
        { e: '3', t: 'Qo‘shimcha ma’no yuklaydi', d: 'Bu ertakni men ham o‘qiganman.' },
      ],
    },
    {
      title: 'Bo‘sh joyga yordamchi so‘z',
      emoji: '✏️',
      table: {
        head: ['Gap', 'Mos so‘z'],
        rows: [
          ['Kitob hayotning eng olis … qorong‘i yo‘llariga nur sochadi.', 'va'],
          ['Kitob o‘qiydigan bolalar maktabda … yaxshi o‘qishadi.', 'ham'],
          ['Kitoblar jonsiz, … sodiq do‘stlardir.', 'ammo (lekin)'],
          ['Boy tajribaga ega bo‘lish … ko‘proq kitob o‘qish zarur.', 'uchun'],
        ],
      },
    },
    {
      title: 'Yangi so‘z bilan gap',
      emoji: '💬',
      examples: ['Akam yangi akkaunt ochdi.', 'Bloger kitob haqida podkast yozdi.', 'Otam elektromobil haydaydi.'],
      memo: { e: '🚀', t: 'Loyiha: 3-bosqich', d: 'Guruh bilan kitobingiz haqida suhbatlashing, qiziqarli voqealarni yozib boring.' },
    },
  ],

  /* ───────────── 126-dars. «Yangi kitob» ───────────── */
  'ot5-126': [
    {
      title: 'Kutubxonachi nima deydi?',
      emoji: '🏛️',
      text: 'Maktab kutubxonasidan oxirgi marta qaysi kitobni oldingiz? Kutubxonachi kitob berayotganda asosan nima deb ta’kidlaydi?',
    },
    {
      title: '«Yangi kitob» (Ulug‘bek Mustafo)',
      emoji: '📕',
      list: [
        'Nilufar kitobxonlik tanloviga Muhammad Yusufning «Ulug‘imsan, Vatanim» kitobini kutubxonadan oladi.',
        'Tanaffusdan keyin kitobdan uch varaq yirtib olinganini ko‘rib yig‘laydi.',
        'Ertasi kuni u betob bo‘lib qoladi; Sevinch yangi kitob bilan kelib, varaqlarni o‘zi yirtganini tan oladi.',
        'Sevinch tushlik puliga yangi kitob sotib olgan edi.',
        'Nilufar uni kechiradi: birga kutubxonachidan uzr so‘rab, she’r yodlashga kelishadi.',
      ],
      quote: { text: 'Sen kechirsang, shoir ham kechiradi.', by: 'U. Mustafo, «Yangi kitob»' },
    },
    {
      title: 'So‘zlarning matndagi ma’nosi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Matndagi ma’nosi'],
        rows: [
          ['saylanma', 'tanlab, saralab olingan (asarlar)'],
          ['to‘plam', 'tartib bilan to‘plangan va nashr etilgan asar'],
          ['oqibat', 'oxirgi natija, yakun'],
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Bu so‘zlar ko‘p ma’noli: «oqibat» qadrdonlik ma’nosida ham keladi.' },
    },
    {
      title: 'Savollar',
      emoji: '❓',
      list: ['Nilufar nega yig‘ladi?', 'Sevinch nega ko‘zlarini olib qochdi?', 'Nilufar qaysi xabardan quvondi?', 'Sevinch dugonasining oldiga borib to‘g‘ri qildimi?', 'Tanlovda kim g‘olib bo‘ladi deb o‘ylaysiz?'],
    },
    {
      title: 'Kitobni asraymiz',
      emoji: '🛡️',
      cards: [
        { e: '📄', t: 'Varaqlarni yirtmang', d: 'kitob — umumiy boylik' },
        { e: '🔖', t: 'Xatcho‘p ishlating', d: 'sahifani bukmang' },
        { e: '🧼', t: 'Toza qo‘l bilan', d: 'ovqatlanayotib o‘qimang' },
        { e: '⏰', t: 'Muddatida qaytaring', d: 'boshqalar ham kutmoqda' },
        { e: '📚', t: 'Muqovalang', d: 'kitob uzoq xizmat qiladi' },
      ],
    },
  ],

  /* ───────────── 127-dars. Topshiriqlar. Tovush tushishi ───────────── */
  'ot5-127': [
    {
      title: '«Yangi kitob» bo‘yicha test',
      emoji: '📝',
      table: {
        head: ['Savol', 'To‘g‘ri javob'],
        rows: [
          ['Nilufar nega Muhammad Yusuf kitobini oldi?', 'tanlovda Vatan haqidagi she’rlar bilan qatnashmoqchi edi'],
          ['Sevinch nimadan hayron bo‘ldi?', 'Nilufar voqeani oyisiga aytmaganidan'],
          ['Muallifning maqsadi?', 'yoshlarni kitobni asrab-avaylashga undash'],
        ],
      },
    },
    {
      title: 'Sevinch: to‘g‘ri yoki xato?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Xato qildi', 'To‘g‘ri qildi'],
        rows: [
          { bad: 'Varaqlarni yirtdi — kitob buzildi, dugonasi ranjidi.', good: 'Aybini tan oldi — do‘stligi saqlandi.' },
          { bad: 'Ko‘pchilik oldida tan olmadi — Nilufar kasal bo‘ldi.', good: 'Yangi kitob sotib oldi — zararni qopladi.' },
        ],
      },
    },
    {
      title: 'Tovush tushishi',
      emoji: '📌',
      rule: 'Ayrim so‘zlarga qo‘shimcha qo‘shilganda tovush tushishi yuz beradi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 141-bet)',
      table: {
        head: ['Holat', 'Misol'],
        rows: [
          ['shahar, singil, burun + -im, -ing, -i — 2-bo‘g‘in unlisi tushadi', 'shahrim, singling, burni'],
          ['qayir, ayir + -il — i tushadi', 'qayril, ayril'],
          ['ikki, olti, yetti + -ov, -ala, -ovlon — i tushadi', 'ikkalasi, oltovi, yettovlon'],
          ['men, sen + -ni, -ning, -niki — n tushadi', 'meni, seniki'],
          ['past, sust + -ay — t tushadi', 'pasay, susay'],
        ],
      },
    },
    {
      title: 'Faqat talaffuzda',
      emoji: '🗣️',
      text: 'Ba’zan qo‘shimcha qo‘shilmasa ham talaffuzda tovush tushadi, lekin yozuvda aks etmaydi: go‘sht [go‘sh], sust [sus], Toshkent [Toshken], baland [balan].',
      compare: {
        plain: true,
        labels: ['Talaffuzda', 'Yozuvda'],
        rows: [
          { bad: '[Toshken], [Samarqan]', good: 'Toshkent, Samarqand' },
          { bad: '[xursan], [go‘sh]', good: 'xursand, go‘sht' },
        ],
      },
    },
    {
      title: 'Tahlil qilamiz',
      emoji: '🔎',
      table: {
        head: ['So‘z', 'Tahlili', 'Tushgan tovush'],
        rows: [
          ['o‘ynadi', 'o‘yin + a + di', 'i'],
          ['ko‘ngli', 'ko‘ngil + i', 'i'],
          ['o‘rni', 'o‘rin + i', 'i'],
          ['bag‘ri', 'bag‘ir + i', 'i'],
          ['singlim', 'singil + im', 'i'],
        ],
      },
    },
  ],

  /* ───────────── 128-dars. Ko‘chirma gap ───────────── */
  'ot5-128': [
    {
      title: 'Qahramonlar nutqi',
      emoji: '💬',
      table: {
        head: ['Kim?', 'Gap'],
        rows: [
          ['Nilufar', '– Kitob... kitobimni qara.'],
          ['Sevinch', '– Nilufar, meni kechir…'],
          ['Dildora opa', '– Bu kitobdan atigi ikkita bor.'],
          ['Marhabo opa', '«Yaqinda maktabda kitobxonlik tanlovi o‘tkaziladi».'],
        ],
      },
    },
    {
      title: 'Ko‘chirma gap',
      emoji: '📌',
      rule: 'Ko‘chirma gap o‘zgalarning aynan keltirilgan gapidir. U muallif gapi bilan birga qo‘llanadi va qo‘shtirnoq ichida yoziladi. Dialog shaklida berilsa, qo‘shtirnoqqa olinmaydi va oldidan tire qo‘yiladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 143-bet)',
      quote: { text: 'Kitob – beminnat ustoz. Har daqiqa u bizni donishmandlarning bilim xazinasi bilan oshno eta oladi.', by: 'Alisher Navoiy' },
    },
    {
      title: 'Uch xil o‘rin',
      emoji: '🔀',
      table: {
        head: ['Qolip', 'Misol'],
        rows: [
          ['Muallif gapi: «Ko‘chirma gap».', 'Marhabo opa: «Yaqinda tanlov o‘tkaziladi», – dedi.'],
          ['«Ko‘chirma gap», – muallif gapi.', '«Yaqinda tanlov o‘tkaziladi», – dedi Marhabo opa.'],
          ['«Ko‘chirma, – muallif gapi, – gap».', '«Yaqinda, – dedi Marhabo opa, – tanlov o‘tkaziladi».'],
        ],
      },
    },
    {
      title: 'Hikmatli so‘zlar — ko‘chirma gapda',
      emoji: '📜',
      examples: [
        '«Oz-oz o‘rganib, dono bo‘lur, Qatra-qatra yig‘ilib, daryo bo‘lur», – deb yozgan edi Alisher Navoiy.',
        'Mark Tven shunday yozadi: «Kitob o‘qimaydigan kishining o‘qishni bilmaydigan kishidan ustunligi yo‘q».',
      ],
    },
    {
      title: 'Tinish belgilarini tuzatamiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Kitobni asra dedi kutubxonachi.', good: '«Kitobni asra», – dedi kutubxonachi.' },
          { bad: 'Ustoz «Ertaga tanlov» dedi.', good: 'Ustoz: «Ertaga tanlov», – dedi.' },
          { bad: '«Sizga qanday kitob kerak?» (dialogda)', good: '– Sizga qanday kitob kerak?' },
        ],
      },
      memo: { e: '🚀', t: 'Loyiha: 4-bosqich', d: 'Kitobingizni tengdoshlarga targ‘ib qilish uchun qiziqarli material tayyorlang.' },
    },
  ],

  /* ───────────── 129-dars. «Kitob „tabib“lari kimlar?» ───────────── */
  'ot5-129': [
    {
      title: 'Kitobning ham tabibi bormi?',
      emoji: '🩺',
      text: 'Sarlavhada «tabib» so‘zi ishlatilgan. Matn nima haqida deb o‘ylaysiz?',
    },
    {
      title: 'Matn mazmuni (M. Usmonov)',
      emoji: '📜',
      list: [
        'Qo‘lyozma kitoblar — bugungi taraqqiyotning ilk manbasi; ular ko‘p talafot ko‘rgan.',
        'Kitob «tabib»lari — qo‘lyozmalarni tiklaydigan restavratorlar.',
        'Qadimgi kitob qog‘oz tayyorlovchi, muallif, xattot, kotib, tikuvchi va sahhoflar mehnati bilan yaratilgan.',
        'Ta’mirning 3 usuli: mexanik, issiqlik yordamida va qo‘l mehnati bilan.',
        'Nodir qo‘lyozmalar faqat qo‘lda ta’mirlanadi — bu eng bezarar usul.',
      ],
      quote: { text: 'Ular o‘tmish va kelajak o‘rtasidagi ko‘prik vazifasini bajarishadi.', by: 'M. Usmonov' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['qo‘lyozma', 'qo‘lda yozilgan kitob'],
          ['fond', 'kitob va qo‘lyozmalar xazinasi'],
          ['xattot', 'chiroyli yozuv ustasi, kitob ko‘chiruvchi'],
          ['kotib', 'yozuvchi, ko‘chiruvchi'],
          ['sahhof', 'kitob muqovalovchi'],
          ['restavrator', 'eski asarlarni tiklovchi mutaxassis'],
          ['talafot', 'zarar, shikast'],
          ['muolaja', 'davolash'],
        ],
      },
    },
    {
      title: 'Uch usul',
      emoji: '🛠️',
      table: {
        head: ['Usul', 'Qanday?', 'Qaysi kitoblar uchun?'],
        rows: [
          ['mexanik', 'daraxt po‘stlog‘idan olingan kukunli eritma, teshikli idish', 'toshbosma kitoblar'],
          ['issiqlik', 'tasma, yelimli qog‘oz va yuqori haroratli pech', 'toshbosma kitoblar'],
          ['qo‘l mehnati', 'sahifaga mos qog‘oz, tabiiy yelim, pichoqcha, qumqog‘oz', 'nodir qo‘lyozmalar'],
        ],
      },
    },
    {
      title: 'Restavratorga xos sifatlar',
      emoji: '⭐',
      cards: [
        { e: '❤️', t: 'merosga muhabbatli', d: 'qadimiy kitobni qadrlaydi' },
        { e: '🤲', t: 'omonatdor', d: 'ishonilgan narsani asraydi' },
        { e: '🔍', t: 'diqqat-e’tiborli', d: 'eng mayda zararni ko‘radi' },
        { e: '⏳', t: 'sabrli', d: 'har sahifani alohida tiklaydi' },
      ],
      memo: { e: '💭', t: 'O‘ylab ko‘ring', d: 'Muallif nega restavratorlarni jarrohlarga qiyoslagan?' },
    },
  ],

  /* ───────────── 130-dars. Matn qismlari. Taqlid so‘zlar ───────────── */
  'ot5-130': [
    {
      title: 'Qismlar va kichik sarlavhalar',
      emoji: '🧩',
      table: {
        head: ['Qism', 'Kichik sarlavha'],
        rows: [
          ['1', 'Qo‘lyozma kitobning yuzaga kelishi'],
          ['2', 'Noyob kasb egalari'],
          ['3', 'Tabiiy eritma orqali ta’mirlash usuli'],
          ['4', 'Issiqlik yordamida qayta tiklash usuli'],
          ['5', 'Eng bezarar usul'],
          ['6', 'Qo‘lyozmalarni tiklovchilar — xaloskorlar'],
        ],
      },
      memo: { e: '👩‍🏫', t: 'Ustoz bilan', d: 'Har bir moslik uchun kalit so‘zni toping. Ayrim sarlavhalarni boshqa qismga ham bog‘lash mumkin — fikringizni asoslang.' },
    },
    {
      title: 'Mexanik usul belgilari',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Mexanik usulga xos', 'Boshqa usulga xos'],
        rows: [
          { bad: 'Toshbosma kitoblarni tiklashda qo‘llanadi.', good: 'Keng va uzun tasmalar (issiqlik usuli)' },
          { bad: 'Daraxt po‘stlog‘idan olingan kukun ishlatiladi.', good: 'Yuqori haroratli pech (issiqlik usuli)' },
          { bad: 'Mayda teshikchali maxsus idish kerak.', good: 'Eng qadimiy, nodir qo‘lyozmalar uchun (qo‘l mehnati)' },
        ],
      },
    },
    {
      title: 'Taqlid so‘zlar',
      emoji: '🔊',
      rule: 'Atrofdagi ovoz va holatlarni tilimiz bilan o‘xshatuvchi so‘zlar taqlid so‘zlar deyiladi. Ular tovushga taqlid (chars-churs, taraq-turuq, gurs, tap, miyov, qult-qult) va holatga taqlid (yal-yal, yilt, milt, lip) so‘zlarga bo‘linadi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 150-bet)',
      tree: {
        root: 'Taqlid so‘zlar',
        branches: [
          { e: '🔊', t: 'Tovushga taqlid', d: 'eshitiladi', ex: ['chars-churs', 'taraq-turuq', 'miyov', 'qult-qult'] },
          { e: '✨', t: 'Holatga taqlid', d: 'ko‘rinadi, seziladi', ex: ['yal-yal', 'yilt', 'milt', 'lip-lip'] },
        ],
      },
    },
    {
      title: 'Mos taqlid so‘z',
      emoji: '🧩',
      table: {
        head: ['Gap', 'Taqlid so‘z'],
        rows: [
          ['Olmalar … to‘kildi.', 'duv-duv'],
          ['Boshidagi toj … yonarmish.', 'yal-yal'],
          ['Ko‘chada mashinalar … o‘tadi.', 'viz-viz'],
          ['… qaltiragan bolalar yuk ko‘tarolmas edi.', 'dir-dir'],
          ['Hovlidan bolalarning … i eshitildi.', 'qiy-chuv'],
        ],
      },
    },
    {
      title: 'To‘g‘ri yozilishi',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'miyav', good: 'miyov' },
          { bad: 'g‘iyiq', good: 'g‘iyq' },
          { bad: 'shuvv', good: 'shuv' },
          { bad: 'g‘ovir-g‘uvir', good: 'g‘ovur-g‘uvur' },
          { bad: 'chug‘ir-chug‘ir', good: 'chug‘ur-chug‘ur' },
          { bad: 'gumbir-gumbir', good: 'gumbur-gumbur' },
          { bad: 'qasur-qusur', good: 'qasir-qusur' },
        ],
      },
      memo: { e: '🚀', t: 'Loyiha: 5–6-bosqich', d: '«Mutolaa sharhi» jadvalini to‘ldiring, asar qahramoniga rasm chizing.' },
    },
  ],
};
