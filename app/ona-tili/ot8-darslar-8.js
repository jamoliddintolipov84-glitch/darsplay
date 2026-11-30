/* 8-sinf Ona tili — VIII bob «Sport va sog‘lik» (darslik, 2025: 158–178-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D8 = {
  /* ───────────── 1-dars. «Ko‘pkari — milliy xalq o‘yini» ───────────── */
  kopkari: [
    {
      title: '«Ko‘pkari — milliy xalq o‘yini»',
      emoji: '🐎',
      text: 'Yangi bob — «Sport va sog‘lik». F. Jumaniyozova va M. Nuriddinova matni turkiy xalqlarning qadimiy ot o‘yinlari haqida.',
      art: 'sport',
      quote: { text: 'Ot — yigitning qanoti.', by: 'Xalq maqoli' },
    },
    {
      title: 'O‘zbeklarning ot o‘yinlari',
      emoji: '🏇',
      examples: ['ko‘pkari-uloq', 'poyga', 'qizquvmoq', 'ag‘darish', 'ot ustida qilichbozlik', 'oltin qoboq', 'chavgon', 'sulton shahzoda'],
      memo: { d: 'Qizquvmoq, oltin qoboq, chavgon tarixiy etnosportga aylangan; ko‘pkari esa hozir ham keng o‘ynaladi. Qo‘shni xalqlardagi «bo‘zkashi» o‘yinining o‘zagi ham ko‘pkari.' },
    },
    {
      title: '«Ko‘pkari» so‘zi qayerdan?',
      emoji: '🔍',
      tree: {
        root: 'ko‘pkari',
        branches: [
          { e: '📘', t: 'Ensiklopediya', d: 'Milliy sport turlari ensiklopediyasiga ko‘ra:', ex: ['ko‘p (turkiy) + kor (forscha «ish»)', '= «ko‘pning ishi»'] },
          { e: '🧓', t: 'Folklorshunos M. Jo‘rayev', d: 'O‘yin O‘g‘uzxon davridan:', ex: ['avval «ko‘kbo‘ri»', 'keyin «ko‘pkari»'] },
        ],
      },
      memo: { d: 'Bu ikki ma’lumot bir-birini to‘ldiradi: biri so‘zning tarkibini, ikkinchisi tarixiy shaklini tushuntiradi. «Uloq» esa o‘g‘laq (echki bolasi) so‘zi bilan bog‘liq.' },
    },
    {
      title: 'Ko‘pkari udumlari',
      emoji: '🎉',
      steps: [
        { e: '🤲', t: 'Duo', d: 'O‘yin duoyi fotiha bilan boshlangan.' },
        { e: '🪞', t: 'Oyna', d: 'Ko‘pkarichilarning yuzi yorug‘ bo‘lsin deb oynaga qaratilgan.' },
        { e: '🌊', t: 'Shog‘uloq', d: 'Daryoning sekin oqadigan joyida, suvda o‘tkaziladigan ot o‘yini.' },
        { e: '🏆', t: '«Zot»', d: 'Uloqni bakovul turgan joyga eltgan chavandozga sovrin.' },
      ],
      memo: { d: 'Ko‘pkari asosan sunnat to‘ylarida o‘tkazilgan va «er yigitning ori» sanalgan.' },
    },
    {
      title: 'Yangi so‘zlar (8.1)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['sayil', 'katta va tantanali sayr, tomosha'],
          ['folklorshunos', 'xalq og‘zaki ijodini o‘rganuvchi'],
          ['jilg‘a', 'tog‘dan oqib tushadigan kichik soy'],
          ['kechuv', 'daryoning kechib o‘tiladigan sayoz joyi'],
          ['bakovul', 'kurash, poyga, uloqni boshqaruvchi'],
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Iqtibos tinish belgilari. Olmoshlar ───────────── */
  olmoshlar: [
    {
      title: 'Maqol iqtibos qilinganda (8.3)',
      emoji: '❝',
      rule: 'Agar matnda maqol, matal, hikmatli so‘zlar iqtibos sifatida keltirilsa, ular ko‘chirma gap kabi qo‘shtirnoqqa olinadi. Iqtibos usuli qo‘llanmay, jumla matnning qismi sifatida berilsa, qo‘shtirnoq ishlatilmaydi.',
      compare: {
        plain: true,
        labels: ['Iqtibos — qo‘shtirnoq bilan', 'Matn qismi — qo‘shtirnoqsiz'],
        rows: [
          { bad: '«Til bilgan el biladi», — deydi xalqimiz.', good: 'Tillarni o‘rgan, bu senga yangi eshiklarni ochadi. Til bilgan — el biladi.' },
          { bad: 'Xalqimizda ajoyib maqol bor: «Til bilgan el biladi».', good: 'Toza havo — tanga davo, shuning uchun ko‘proq sayr qiling.' },
        ],
      },
      memo: { d: 'Matn ichida jumla kabi berilgan she’riy parcha ham qo‘shtirnoqqa olinadi: Maxtumqulining «Iqboling uyg‘onsa, davlat yor bo‘lsa...» misralarini bilasizmi?' },
    },
    {
      title: 'Maqollar bilan gap tuzamiz (8.4)',
      emoji: '✍️',
      sents: {
        items: [
          { s: '«{Ot — yigitning yo‘ldoshi|maqol}», — {deydi dono xalqimiz|muallif gapi}.' },
          { s: '«{Tani sog‘ga kunda to‘y|maqol}», — {deydi xalqimiz|muallif gapi}.' },
          { s: '{Bobom doim aytadi|muallif gapi}: «{Salomatlik — tuman boylik|maqol}».' },
          { s: '«{Toza uyda dard qolmas|maqol}», — {deydi onam|muallif gapi}.' },
        ],
      },
    },
    {
      title: 'Olmosh nima?',
      emoji: '👉',
      text: '«Ko‘pkari — qadimiy o‘yin. U O‘zbekistonning deyarli barcha hududlarida o‘ynalgan.» Ikkinchi gapdagi «u» — ko‘pkariga ishora. Olmosh so‘zni takrorlashdan qutqaradi.',
      rule: 'Olmoshlar so‘z, so‘z birikmasi, gap va matnlarga ishora qiladi, ularning o‘rnida almashinib keladi.',
      sents: {
        items: [
          { s: 'Dorbozlik — qadimiy san’at. {U|olmosh = dorbozlik} taxminan 2500 yil ilgari paydo bo‘lgan.' },
          { s: 'Ilm va odob — tagi yo‘q xazina. {Kim|olmosh} {unga|olmosh = xazina} ega bo‘lsa, qadri baland bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Olmoshning 7 turi',
      emoji: '🗂️',
      tree: {
        root: 'Olmoshlar',
        branches: [
          { e: '👤', t: 'Kishilik', ex: ['men', 'sen', 'u', 'biz', 'siz', 'ular'] },
          { e: '🪞', t: 'O‘zlik', ex: ['o‘z', 'o‘zim', 'o‘zingiz'] },
          { e: '👉', t: 'Ko‘rsatish', ex: ['u', 'bu', 'shu', 'o‘sha', 'ana', 'mana', 'ushbu'] },
          { e: '❓', t: 'So‘roq', ex: ['kim?', 'nima?', 'qachon?', 'qaysi?', 'qancha?'] },
          { e: '🧺', t: 'Belgilash', ex: ['hamma', 'barcha', 'har bir', 'har kim', 'ba’zi'] },
          { e: '🚫', t: 'Bo‘lishsizlik', ex: ['hech kim', 'hech narsa', 'hech qachon'] },
          { e: '🌫️', t: 'Gumon', ex: ['kimdir', 'nimadir', 'allakim', 'birov'] },
        ],
      },
    },
    {
      title: 'Olmoshlar gapda',
      emoji: '🔎',
      sents: {
        items: [
          { s: '{Har kim|belgilash} o‘z vazifasini bajarishi kerak.' },
          { s: '{Hech kim|bo‘lishsizlik} o‘z vazifasidan qochmasligi kerak.' },
          { s: 'Baxtsizliging sirini boshqalardan emas, {o‘zingdan|o‘zlik} izla.' },
          { s: '{Kimdir|gumon} eshikni taqillatdi.' },
          { s: '{Ushbu|ko‘rsatish} kitob {sizga|kishilik} sovg‘a.' },
          { s: '{Qachon|so‘roq} musobaqa boshlanadi?' },
        ],
      },
      memo: { e: '⚠️', d: 'Bo‘lishsizlik olmoshi bilan fe’l inkor shaklda keladi: Hech kim kelmadi (kelmadi!), hech narsa ko‘rmadim.' },
    },
    {
      title: 'Ma’nodosh olmoshlar (8.11)',
      emoji: '👯',
      morph: {
        items: [
          { parts: [{ t: 'bu', c: 'blue' }, { t: 'shu', c: 'blue' }, { t: 'ushbu', c: 'blue' }, { t: 'mazkur', c: 'blue' }] },
          { parts: [{ t: 'men', c: 'rose' }, { t: 'kamina', l: 'kamtarlik', c: 'rose' }, { t: 'banda', l: 'kamtarlik', c: 'rose' }] },
          { parts: [{ t: 'hech qaysi', c: 'firuza' }, { t: 'hech bir', c: 'firuza' }] },
          { parts: [{ t: 'qanday?', c: 'amber' }, { t: 'qanaqa?', c: 'amber' }, { t: 'qay tarzda?', c: 'amber' }] },
        ],
      },
      memo: { d: '«Mazkur», «ushbu» — rasmiy uslubga xos: «Mazkur buyruq bugundan kuchga kiradi».' },
    },
  ],

  /* ───────────── 3-dars. Immunitet ───────────── */
  immunitet: [
    {
      title: 'Immunitet: organizmning himoya qatlami',
      emoji: '🛡️',
      text: 'Umida Sadatova ilmiy ma’lumotni o‘xshatishlar orqali tushuntiradi. Organizm — bu mamlakat, uni qo‘riqlaydigan soqchilar esa bor!',
      art: 'immunitet',
      compare: {
        plain: true,
        labels: ['Tushuncha', 'Muallif o‘xshatishi'],
        rows: [
          { bad: 'organizm', good: '🏰 mamlakat' },
          { bad: 'virus va bakteriyalar', good: '⚔️ bosqinchilar, dushman' },
          { bad: 'immunitet', good: '💂 soqchilar, azamat askarlar' },
        ],
      },
      memo: { d: 'Ilmiy-ommabop matnda murakkab tushuncha tanish obraz orqali tushuntiriladi — o‘quvchiga oson bo‘ladi.' },
    },
    {
      title: 'Mikrob va toksin',
      emoji: '🦠',
      cards: [
        { e: '🔬', t: 'Mikrob', d: '«Kichik hayot». Qulay sharoitda yarim soatda 2 barobar, bir soatda 4 barobar ko‘payadi.' },
        { e: '🍎', t: 'Qayerdan kiradi?', d: 'Yuvilmagan meva, kir qo‘l, qaynatilmagan suv, buzilgan ovqat.' },
        { e: '☠️', t: 'Toksin', d: 'Mikrob ishlab chiqargan zaharli modda. Muzlatilsa ham saqlanadi, faqat uzoq qaynatilsa yo‘qoladi.' },
        { e: '🍄', t: 'Intoksikatsiya', d: 'Toksin va immunitet jangining eng yuqori nuqtasi. Misol: zaharli qo‘ziqorin.' },
      ],
    },
    {
      title: 'Bakteriya va virus',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Bakteriya', 'Virus'],
        rows: [
          { bad: 'Hujayraviy tuzilishga ega', good: 'Tirik mavjudot hisoblanmaydi' },
          { bad: 'Foydalilari bor: qatiq, pishloq, antibiotik', good: 'Juda kichik, hujayraga kirib oladi' },
          { bad: 'Nopatogen — foydali, patogen — kasallik chaqiruvchi', good: 'Bir necha soatda milliardlab ko‘payadi' },
          { bad: 'Fitopatogen — o‘simlikni kasallantiradi', good: 'Gripp, gepatit, qizamiq, suvchechak' },
        ],
      },
    },
    {
      title: 'Immunitetni qanday asraymiz?',
      emoji: '💪',
      cards: [
        { e: '🌳', t: 'Toza havo' },
        { e: '🧼', t: 'Ozodalik', d: 'Qo‘lni tez-tez yuvish.' },
        { e: '⏰', t: 'Tartib-intizom', d: 'Vaqtida ovqatlanish va uxlash.' },
        { e: '🥗', t: 'To‘g‘ri ovqatlanish', d: 'Nonushtani tashlamaslik, shirinlikka ruju qo‘ymaslik.' },
        { e: '💉', t: 'Emlash', d: 'Yuqumli kasalliklarning oldini oladi.' },
      ],
      memo: { e: '⚕️', t: 'Diqqat', d: 'Matnda «yiliga 5 martadan ko‘p kasal bo‘lsangiz, immunitet pasaygan» deyiladi. Bu taxminiy mezon: sog‘liq haqida aniq xulosani faqat shifokor beradi.' },
    },
    {
      title: 'Matndagi o‘xshatishlar',
      emoji: '🪞',
      sents: {
        items: [
          { s: 'Organizmimiz — {alohida mamlakat|o‘xshatish}.' },
          { s: 'Viruslar — {bosqinchilar|o‘xshatish}, immunitet esa {jasur soqchilar|o‘xshatish}.' },
          { s: 'Toksin va immunitet o‘rtasida {haqiqiy jang|ko‘chma ma’no} boradi.' },
        ],
      },
    },
    {
      title: 'Atamalar va talaffuz (8.12, 8.15)',
      emoji: '🔤',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['gepatit', 'jigarning yallig‘lanishi'],
          ['toksin', 'zaharli modda («to‘ksin» emas)'],
          ['oqsil', 'tarkibida azot bo‘lgan murakkab modda'],
          ['immunitet', 'organizmning himoyalanish qobiliyati'],
          ['antibiotik', 'bakteriyalarga qarshi dori'],
        ],
      },
    },
  ],

  /* ───────────── 4-dars. Neologizmlar. Lug‘at turlari ───────────── */
  'neologizm-lugatlar': [
    {
      title: 'Neologizmlar',
      emoji: '🆕',
      text: 'Fan va texnika rivojlangani sari tilga yangi so‘zlar kirib keladi. 30 yil oldin «selfi», «onlayn» degan so‘zlar yo‘q edi!',
      rule: 'Neologizm — fan va texnika taraqqiyoti natijasida kirib kelayotgan yangi narsa va tushunchalarni ifodalovchi so‘z yoki so‘z birikmalaridir: fitnes, onlayn, blog, selfi. Neologizmlar ma’lum vaqtdan so‘ng faol so‘zlar qatoriga o‘tadi.',
      examples: ['fitnes', 'onlayn', 'blog', 'selfi', 'smartfon', 'podkast', 'startap'],
    },
    {
      title: 'Neologizm va uning muqobili',
      emoji: '🔁',
      text: 'Neologizmlarni o‘zbek tilidagi muqobiliga almashtirish tilning boyishi va sofligini saqlashda katta ahamiyatga ega.',
      compare: {
        plain: true,
        labels: ['Neologizm', 'O‘zbekcha muqobil'],
        rows: [
          { bad: 'keshbek', good: 'qaytiq, qaytqi' },
          { bad: 'onlayn', good: 'masofaviy, tarmoqda' },
          { bad: 'chellenj', good: 'chaqiriq' },
          { bad: 'feyk', good: 'soxta, yolg‘on' },
        ],
      },
    },
    {
      title: 'Talaffuz va imlo (8.16)',
      emoji: '👂',
      compare: {
        plain: true,
        labels: ['Talaffuzi va imlosi mos', 'Talaffuzda farq bo‘lishi mumkin'],
        rows: [
          { bad: 'virus', good: 'toksin' },
          { bad: 'vitamin', good: 'aminokislota' },
          { bad: 'bakteriya', good: 'antibiotik' },
          { bad: 'intoksikatsiya', good: 'fitopatogen' },
        ],
      },
    },
    {
      title: 'Lug‘at turlari',
      emoji: '📚',
      tree: {
        root: 'Lug‘atlar',
        branches: [
          { e: '🌍', t: 'Ensiklopedik (qomusiy)', d: 'Narsa va hodisa haqida: tarixiy voqealar, shaxslar, ilmiy tushunchalar.', ex: ['O‘zbekiston milliy ensiklopediyasi'] },
          { e: '🔤', t: 'Filologik (lingvistik)', d: 'Tildagi so‘zlar haqida: ma’nosi, yozilishi, tarixi.', ex: ['izohli', 'imlo', 'sinonimlar', 'frazeologik'] },
        ],
      },
    },
    {
      title: 'Bir so‘z — olti lug‘atda (8.19–8.20)',
      emoji: '🔍',
      steps: [
        { e: '📖', t: 'Izohli lug‘at', d: 'xotira — esda saqlash, eslab qolish qobiliyati.' },
        { e: '🧷', t: 'Frazeologik lug‘at', d: 'xotirasidan ko‘tarilmoq — yodidan chiqmoq.' },
        { e: '✏️', t: 'Imlo lug‘ati', d: 'xotira, xotirjam, xoqon.' },
        { e: '👯', t: 'Sinonimlar lug‘ati', d: 'xotira, es, yod, xayol.' },
        { e: '☯️', t: 'Antonimlar lug‘ati', d: 'qorong‘i — yorug‘.' },
        { e: '🌐', t: 'Tarjima lug‘ati', d: 'xotira — memory.' },
      ],
    },
    {
      title: 'Omonimlar (8.21)',
      emoji: '🎭',
      sents: {
        items: [
          { s: 'Bu {yoz|fasl} xatni chiroyli qilib {yoz|yozmoq}.' },
          { s: '{Yosh|bola} bolaning ko‘zidan {yosh|ko‘z yoshi} oqdi.' },
          { s: '{Kecha|o‘tgan kun} {kecha|tun} bo‘yi yomg‘ir yog‘di.' },
          { s: 'Otam {oylik|maosh} oldi, ukam bir {oylik|muddat} kursni bitirdi.' },
          { s: '{To‘y|marosim}da qorning {to‘ydi|to‘ymoq}mi?' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. Sport turlari. Hisob so‘zlar ───────────── */
  'umr-sport-turlari': [
    {
      title: '«Umrni uzaytiradigan 4 ta sport turi»',
      emoji: '🏃',
      audio: A8['umr-sport-turlari'],
      text: 'Daromadi va ijtimoiy holati turlicha odamlar ustida o‘tkazilgan tadqiqot asosida umrni uzaytiradigan sport turlari aniqlangan.',
      cards: [
        { e: '💃', t: 'Aerobika', d: 'Raqs, gimnastika, yengil yugurish: yurak, o‘pka, mushaklar ishlaydi.' },
        { e: '🚴', t: 'Velosiped', d: 'Endorfin — «baxt gormoni» ishlab chiqariladi.' },
        { e: '🏊', t: 'Suzish', d: 'Yoshu qariga mos, jarohat xavfi past.' },
        { e: '🏸', t: 'Raketkali sport', d: 'Muvozanatni yaxshilaydi.' },
      ],
    },
    {
      title: 'Yangi so‘zlar (8.25)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['tadqiqot', 'tadqiq ishi, tekshirish'],
          ['aerobika', 'ritmik gimnastika'],
          ['badminton', 'raketka bilan o‘ynaladigan o‘yin'],
          ['gormon', 'bezlardan qonga qo‘shiladigan modda'],
          ['endorfin', 'og‘riqni kamaytirib, kayfiyat beruvchi modda'],
        ],
      },
    },
    {
      title: 'Sonlar imlosi (8.27)',
      emoji: '🔢',
      compare: {
        rows: [
          { bad: '4-ta sport turi', good: '4 ta sport turi', why: '«ta» ajratib yoziladi, chiziqchasiz.' },
          { bad: '1994 yil, 1994yil', good: '1994-yil', why: 'Tartib ma’nosi — chiziqcha bilan.' },
          { bad: '30-yosh, 30yosh', good: '30 yosh' },
          { bad: '80 000 mingdan ortiq', good: '80 mingdan ortiq', why: '«Ming» so‘zi raqamni takrorlamaydi.' },
          { bad: '41-foiz, 41foiz', good: '41 foiz' },
        ],
      },
      memo: { e: '🔑', d: 'Tartib son (nechanchi?) — chiziqcha bilan: 5-sinf, 2025-yil, 3-uy. Miqdor (nechta?) — chiziqchasiz: 5 ta, 30 yosh, 41 foiz.' },
    },
    {
      title: 'Hisob so‘zlar',
      emoji: '⚖️',
      text: 'Narsani sanashda son bilan ot o‘rtasida maxsus so‘z keladi: bir piyola choy, ikki tovoq manti.',
      rule: 'Hisob so‘zlar sanoq son bilan sanaladigan narsa nomi o‘rtasida qo‘llanadi. Ba’zilari faqat o‘lchov bildiradi: 3 tonna kartoshka, 200 gramm sut. Ayrimlari alohida olinganda narsa nomi, matnda o‘lchov birligi: 2 chelak suv, bir quchoq gul.',
      morph: {
        items: [
          { parts: [{ t: 'bir', l: 'son', c: 'blue' }, { t: 'piyola', l: 'hisob so‘z', c: 'amber' }, { t: 'choy', l: 'narsa', c: 'firuza' }] },
          { parts: [{ t: 'ikki', l: 'son', c: 'blue' }, { t: 'tovoq', l: 'hisob so‘z', c: 'amber' }, { t: 'manti', l: 'narsa', c: 'firuza' }] },
          { parts: [{ t: '5', l: 'son', c: 'blue' }, { t: 'metr', l: 'o‘lchov', c: 'amber' }, { t: 'atlas', l: 'narsa', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'Hisob so‘zlar gapda',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Bir {lahza|hisob so‘z} o‘zimni yo‘qotib qo‘ydim.' },
          { s: 'Bu doridan kuniga uch-to‘rt {tomchi|hisob so‘z} tomizing.' },
          { s: 'Ko‘zlarini artib, bir {qultum|hisob so‘z} suv ichdi.' },
          { s: 'Besh-olti {chelak|hisob so‘z} suv tashib beraman.' },
          { s: 'Onam bir {quchoq|hisob so‘z} gul oldi.' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Infografika «Parij-2024» ───────────── */
  'infografika-parij': [
    {
      title: 'Infografika: «Medallar jamlanmasi — yuksalish»',
      emoji: '🏅',
      text: 'Infografika — ma’lumotni rasm, belgi, jadval va raqamlar orqali qisqa va ko‘rgazmali beruvchi matn turi. Darslikdagi infografika «Parij-2024» olimpiadasida O‘zbekiston sportchilari natijalari haqida.',
      rule: 'Infografika maqolaga qo‘shimcha material bo‘lib, murakkab ma’lumotni bir qarashda tushunarli qiladi.',
    },
    {
      title: 'Sport turlari bo‘yicha',
      emoji: '🥊',
      cards: [
        { e: '🥊', t: 'Boks', d: 'Eng ko‘p medal: L. Mullojonov, A. Mo‘ydinxo‘jayev, A. Xalokov, B. Jalolov va boshqalar.' },
        { e: '🤼', t: 'Erkin kurash', d: 'Razambek Jamalov, G‘ulomjon Abdullayev.' },
        { e: '🥋', t: 'Dzyudo', d: 'Diyora Keldiyorova, Muzaffarbek To‘raboyev, Alisher Yusupov.' },
        { e: '🦶', t: 'Taekvondo', d: 'Ulug‘bek Rashitov, Svetlana Osipova.' },
        { e: '🏋️', t: 'Og‘ir atletika', d: 'Akbar Jo‘rayev.' },
      ],
    },
    {
      title: 'Infografikadan xulosa (8.31)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri xulosa', 'Infografikaga ko‘ra'],
        rows: [
          { bad: 'Erkin kurashda yagona medal G‘ulomjon Abdullayevniki.', good: 'Razambek Jamalov ham medal olgan.' },
        ],
      },
      memo: [
        { e: '✔️', d: 'To‘g‘ri: Xitoy umumiy hisobda ham, Osiyo mamlakatlari orasida ham birinchi.' },
        { e: '✔️', d: 'To‘g‘ri: o‘zbekistonliklar yetakchilik qilgan sport turi — boks.' },
      ],
    },
    {
      title: 'Infografikadan maqolaga (8.34–8.36)',
      emoji: '📰',
      text: 'Infografika bilan birga maqolada yana nimalar bo‘lishi mumkin:',
      steps: [
        { e: '📍', t: 'Joy va vaqt', d: 'Olimpiada qayerda, qachon, nechta mamlakat qatnashdi.' },
        { e: '🏛️', t: 'Tarix', d: 'Olimpiada o‘yinlarining qisqa tarixi.' },
        { e: '📊', t: 'Taqqoslash', d: 'O‘zbekistonning oldingi va bu galgi natijalari.' },
        { e: '🗣️', t: 'Taassurot', d: 'Sportchilarning fikrlari (ko‘chirma gap shaklida).' },
      ],
    },
  ],

  /* ───────────── 7-dars. Reklama matni ───────────── */
  'reklama-matni': [
    {
      title: 'Reklama matni',
      emoji: '📣',
      text: 'Reklama xabardor qiladi, qiziqtiradi va harakatga undaydi.',
      rule: 'Reklama matnining asosiy vazifasi — tinglovchi yoki o‘quvchini mahsulot, xizmat yoki g‘oya haqida xabardor qilish, qiziqtirish va ma’lum bir harakatga undash.',
    },
    {
      title: 'Bir xizmat — uch format (8.37–8.40)',
      emoji: '🏊',
      tree: {
        root: 'Suzish maktabi reklamasi',
        branches: [
          { e: '📱', t: 'Ijtimoiy tarmoq', d: 'Rasm, belgi, axborot.', ex: ['Harakatda hayot bor! Sog‘lom hayot sari birinchi qadamingizni qo‘ying!'] },
          { e: '🪧', t: 'Banner', d: 'Qisqa, 5–10 so‘z.', ex: ['To‘g‘ri tanlov — sog‘lom hayot!'] },
          { e: '📄', t: 'Flayer, broshyura', d: 'Tafsilot: xizmat, narx, manzil.', ex: ['Zamonaviy havzalar, professional murabbiylar. Kattalar — 30 ming, bolalar — 20 ming so‘m.'] },
        ],
      },
    },
    {
      title: 'Reklama yozishning 5 qoidasi',
      emoji: '🧪',
      compare: {
        labels: ['Zaif', 'Kuchli'],
        rows: [
          { bad: 'Hammaga mos internet', good: 'O‘quvchilar uchun maxsus tarif!', why: '1. Auditoriyani aniqlang.' },
          { bad: 'Tezkor internet!', good: 'Sevimli kinongizni qotib qolmasdan tomosha qiling!', why: '2. Foydani ko‘rsating.' },
          { bad: 'Arzon narx', good: 'Atigi 50 ming so‘m!', why: '3. Aniq bo‘ling.' },
          { bad: 'Bizda bor.', good: 'Hoziroq qo‘ng‘iroq qiling!', why: '4. Chaqiriq — buyruq fe’li.' },
          { bad: 'Suzish maktabi', good: 'Belingiz og‘riyaptimi? Suzish — yechim!', why: '5. Sarlavha muammoga yechim taklif qilsin.' },
        ],
      },
      memo: { e: '🏆', t: 'Oltin qoida', d: 'Reklama yolg‘on bo‘lmasligi kerak: mahsulot keng tarqalishi uchun u haqiqatda yaxshi bo‘lishi kerak.' },
    },
    {
      title: 'Reklamaning tili',
      emoji: '🗣️',
      sents: {
        items: [
          { s: '{Harakatda hayot bor!|undov}' },
          { s: 'Sog‘lom hayot sari birinchi qadamingizni {qo‘ying!|buyruq fe’li}' },
          { s: '{Siz|murojaat} ham chempion bo‘lishni xohlaysizmi?' },
          { s: '{Atigi|ta’kid} 20 ming so‘m — {farzandingiz|murojaat} sog‘lig‘i uchun!' },
        ],
      },
    },
    {
      title: 'Reklamani baholash (8.44)',
      emoji: '📏',
      facts: [
        { n: '3', l: 'Formatga mos' },
        { n: '3', l: 'Diqqatni tortuvchi jumlalar' },
        { n: '3', l: 'Rasm, belgi, rang, dizayn' },
        { n: '3', l: 'Auditoriyaga mos' },
        { n: '3', l: 'Imlo, tinish, uslub xatosi yo‘q' },
      ],
    },
  ],

  /* ───────────── Chorak bo‘yicha mustahkamlash ───────────── */
  'chorak-takror-4': [
    {
      title: 'Omonim iboralar (1-topshiriq)',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['Ibora', 'Ikki ma’nosi'],
        rows: [
          { bad: 'damini kesmoq', good: 'jim qildirmoq / ovqat damini kesmoq' },
          { bad: 'ko‘ngli bo‘shamoq', good: 'rahmi kelmoq / ta’sirlanib yig‘lamoq' },
          { bad: 'ko‘zi ochiq', good: 'savodli / ziyrak, hushyor' },
          { bad: 'o‘tib ketmoq', good: 'vafot etmoq / oshib ketmoq' },
        ],
      },
    },
    {
      title: 'Sinonim iboralar (2-topshiriq)',
      emoji: '👯',
      tree: {
        root: 'Iboralar guruhlari',
        branches: [
          { e: '😨', t: 'qo‘rqmoq', ex: ['kapalagi uchmoq', 'yuragi tovoniga tushmoq'] },
          { e: '🧓', t: 'tajribali', ex: ['pixini yorgan', 'ilonning yog‘ini yalagan'] },
          { e: '🏃', t: 'qochmoq', ex: ['tuyog‘ini shiqillatmoq', 'juftakni rostlamoq'] },
          { e: '😮', t: 'hayron qolmoq', ex: ['og‘zi ochilib qolmoq', 'hang-mang bo‘lmoq'] },
          { e: '😞', t: 'xafa bo‘lmoq', ex: ['dimog‘iga qurt tushmoq', 'dili xufton bo‘lmoq'] },
        ],
      },
    },
    {
      title: 'O‘zlashtirma gapga aylantiramiz (3-topshiriq)',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Ko‘chirma', 'O‘zlashtirma'],
        rows: [
          { bad: '«Milliy tilni yo‘qotmoq — millatning ruhini yo‘qotmoqdir», — deydi Avloniy.', good: 'Avloniy milliy tilni yo‘qotish millat ruhini yo‘qotish ekanini aytadi.' },
          { bad: 'Beruniy: «Til — so‘zlovchi istagini tinglovchiga yetkazuvchi tarjimondir».', good: 'Beruniy til so‘zlovchi istagini yetkazuvchi tarjimon ekanini aytgan.' },
        ],
      },
    },
    {
      title: 'Olmoshlar va hisob so‘zlar',
      emoji: '🔗',
      sents: {
        items: [
          { s: '{Hamma|olmosh} bayramga tayyor.' },
          { s: '{Kimdir|olmosh} bir {siqim|hisob so‘z} tuproq olib keldi.' },
          { s: 'Mehmonlar ikki {tovoq|hisob so‘z} mantini ko‘rdim deyishmadi.' },
        ],
      },
      memo: { e: '🎲', t: '«Olmoshlar zanjiri» o‘yini', d: 'Navbatma-navbat olmosh ayting: men → sen → kimdir → hech kim... To‘xtagan o‘yinchi chiqadi.' },
    },
  ],
};
