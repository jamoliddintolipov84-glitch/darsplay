/* 7-sinf Ona tili — 96–100-darslar (darslik: «Ona tili 7», RTM, 2022, 195–219-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan (bitta qisqa iqtibos). Uyga vazifa yo‘q. */

export const OT7_D20 = {
  /* ───────────── 96-dars. «Ko‘chirmachilik taraqqiyotimiz ildiziga urilgan boltadir» ───────────── */
  'ot7-96': [
    {
      title: 'Ko‘chirmachilik — taraqqiyot ildiziga bolta',
      emoji: '🪓',
      text: 'Doniyor Ro‘zmetov xotirasi bayoni (xabar.uz): Parijda o‘qiyotgan muallif nemis kursdoshi bilan birga kurs ishi yozishi kerak edi. U o‘z qismini internetdan tayyor matn ko‘chirib «yozdi».',
      steps: [
        { e: '1', t: 'Ko‘chirish', d: 'Bir tashkilot saytidagi mukammal matnni Word’ga ko‘chirib oldi.' },
        { e: '2', t: 'Bibliografiya', d: 'Nemis do‘sti adabiyotlar ro‘yxati yo‘qligini sezdi.' },
        { e: '3', t: 'Fosh bo‘lish', d: 'Matnni qidiruvga qo‘yganda o‘sha sayt birinchi chiqdi.' },
        { e: '4', t: 'Ko‘z yoshi', d: 'Do‘sti ikkalasi ham o‘qishdan haydalishidan qo‘rqib yig‘ladi.' },
        { e: '5', t: 'Uyalish va mehnat', d: 'Muallif kechgacha o‘z qismini o‘zi yozib tugatdi.' },
        { e: '6', t: 'Saboq', d: 'Ikkalasi ham yaxshi baho oldi; muallif ko‘chirmachilik dushmaniga aylandi.' },
      ],
    },
    {
      title: 'Nega ko‘chirmachilik xavfli?',
      emoji: '⚠️',
      cards: [
        { e: '🕵️', t: 'O‘g‘rilik', d: 'Birovning mehnatini o‘ziniki qilib ko‘rsatish.' },
        { e: '🧠', t: 'Bilim yo‘q', d: 'Ko‘chirgan odam hech narsa o‘rganmaydi.' },
        { e: '👥', t: 'Boshqalarga zarar', d: 'Muallif begunoh do‘stining kelajagini ham xavf ostiga qo‘ydi.' },
        { e: '🌍', t: 'Taraqqiyotga to‘siq', d: 'Hamma ko‘chirsa, yangi g‘oya va mahsulot yaratilmaydi.' },
      ],
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '❓',
      table: {
        head: ['Savol', 'Javob'],
        rows: [
          ['Muallif qayerda o‘qigan?', 'Parijdagi universitetda'],
          ['Qanday vazifa bor edi?', '15 varaqcha kurs ishi va uni og‘zaki gapirish'],
          ['Ko‘chirish qanday bilindi?', 'matn qidiruv tizimiga qo‘yilganda'],
          ['Nemis talaba nega yig‘ladi?', 'ikkalasi ham haydalishi mumkin edi'],
          ['Muallifga nima turtki berdi?', 'uyat, mas’uliyat, millat sha’ni, yaxshi baho istagi'],
        ],
      },
    },
    {
      title: 'Undov va qo‘shtirnoq',
      emoji: '‼️',
      sents: {
        items: [
          { s: 'Men ko‘chirgan sayt birinchi bo‘lib chiqib kelsa {bo‘ladimi?!|hayajonli so‘roq}' },
          { s: '«Sen {ko‘chiribsan-ku!|undov — ayblov}», – dedi.' },
          { s: 'Men {«yozgan»|kinoya — aslida yozmagan} matn' },
          { s: 'Vijdoni {«oddiy»|kinoya — aslida jiddiy} ko‘chirmachilikni qabul qilmadi.' },
        ],
      },
      memo: { e: '💡', d: 'Qo‘shtirnoq kinoya (teskari ma’no) uchun ham qo‘yiladi. «Google» — nom bo‘lgani uchun qo‘shtirnoqda.' },
    },
    {
      title: 'Sahnalashtiramiz',
      emoji: '🎬',
      text: 'Uch guruhga bo‘linib, voqeani sahna ko‘rinishiga aylantiring. Avval ssenariy:',
      compare: {
        plain: true,
        labels: ['Qahramon', 'Harakat va gap'],
        rows: [
          { bad: 'Muallif', good: 'matnni ko‘chiradi; «Hamma ko‘chiradi-ku» deydi' },
          { bad: 'Nemis do‘st', good: 'matnni qidiradi; ko‘zi yoshlanadi' },
          { bad: 'Domla', good: 'og‘zaki himoyani tinglaydi, baho qo‘yadi' },
        ],
      },
    },
  ],

  /* ───────────── 97-dars. Fe’llarni tahlil qilish. «Inson va odam» ───────────── */
  'ot7-97': [
    {
      title: 'Ko‘makchi fe’lli so‘z qo‘shilmalari',
      emoji: '🔗',
      rule: 'Yetakchi fe’l (-(i)b, -a, -y shaklida) va ko‘makchi fe’l birikib, bir harakatni bildiradi. Ko‘makchi fe’l harakatga qo‘shimcha ma’no beradi.',
      morph: {
        items: [
          { parts: [{ t: 'ishlab', l: 'yetakchi' }, { t: ' bo‘lgan', c: 'rose', l: 'tugallanish' }] },
          { parts: [{ t: 'chiqib', l: 'yetakchi' }, { t: ' qoldi', c: 'rose', l: 'kutilmaganlik' }] },
          { parts: [{ t: 'yoza', l: 'yetakchi' }, { t: ' olmas edim', c: 'rose', l: 'imkoniyat' }] },
          { parts: [{ t: 'gapirib', l: 'yetakchi' }, { t: ' berish', c: 'rose', l: 'boshqa uchun' }] },
        ],
      },
    },
    {
      title: 'Matndagi fe’llar',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Fe’l', 'Ko‘makchi fe’l ma’nosi'],
        rows: [
          { bad: 'xursand bo‘lib ketdim', good: 'ketmoq — kuchli, to‘satdan holat' },
          { bad: 'tushunib yetdim', good: 'yetmoq — oxiriga yetish' },
          { bad: 'jo‘nata olmaymiz', good: 'olmoq — imkoniyat yo‘qligi' },
          { bad: 'turib oldi', good: 'olmoq — qat’iylik' },
          { bad: 'yozib tugatdim', good: 'tugatmoq — tugallash' },
        ],
      },
    },
    {
      title: 'Sodda, qo‘shma, juft fe’l?',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Fe’l', 'Tuzilishi'],
        rows: [
          { bad: 'his qildim', good: 'qo‘shma fe’l (ot + fe’l)' },
          { bad: 'qabul qila olmay', good: 'qo‘shma fe’l + ko‘makchi fe’l' },
          { bad: 'borib-kelib turdi', good: 'juft fe’l + ko‘makchi fe’l' },
          { bad: 'yozdim', good: 'sodda fe’l' },
        ],
      },
    },
    {
      title: '«Inson» va «odam»',
      emoji: '🧑‍🤝‍🧑',
      text: 'Orif Tolib maqolasi bayoni: inson, odam, kishi, shaxs, kimsa — ma’nodosh, ammo har birining o‘z o‘rni bor.',
      compare: {
        plain: true,
        labels: ['O‘rinsiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Bir insonimiz qo‘ng‘iroq qildi.', good: 'Bir tinglovchimiz qo‘ng‘iroq qildi.' },
          { bad: 'Tadbirga juda ko‘p insonlar keldi.', good: 'Tadbirga juda ko‘p kishi keldi.' },
          { bad: 'Qadrli insonim!', good: 'Qadrdonim! Azizam!' },
          { bad: 'Alp Er To‘nga — tarixiy inson.', good: 'Alp Er To‘nga — tarixiy shaxs.' },
        ],
      },
      memo: { e: '💡', d: '«Inson hech kimniki bo‘lmaydi» — «insonim, insonimiz» deyish xato. «Ko‘p» so‘zidan keyin -lar ortiqcha.' },
    },
    {
      title: 'Qaysi so‘z mos?',
      emoji: '✏️',
      sents: {
        items: [
          { s: '{Inson|ulug‘vorlik} — aziz, inson — mukarram.' },
          { s: 'Daraxtlarni kesib sotgan {kimsalar|salbiy ma’no} jazolandi.' },
          { s: 'Har bir {kishi|umumiy} ta’limga e’tibor berishi kerak.' },
          { s: 'Navoiy — buyuk tarixiy {shaxs|jamiyat bilan bog‘liq}.' },
        ],
      },
    },
  ],

  /* ───────────── 98-dars. Takrorlash. Matn yozish ───────────── */
  'ot7-98': [
    {
      title: 'Mutolaa — eng yaxshi do‘st',
      emoji: '📰',
      art: 'kitob',
      text: 'O‘quv yili oxirida takrorlaymiz. Bo‘sh vaqtda nimalarni o‘qiysiz? Gazeta, jurnal, badiiy kitob, ensiklopediya...',
      table: {
        head: ['Gazeta', 'Jurnal', 'Badiiy kitob', 'Ensiklopediya'],
        rows: [
          ['«Ma’rifat»', '«Jajji akademik»', '«Bolaligim — poshsholigim»', '«Yer sayyorasi»'],
        ],
      },
    },
    {
      title: 'O‘z jurnalimizni yaratamiz',
      emoji: '🗞️',
      steps: [
        { e: '1', t: 'Nomi', d: 'Qisqa, esda qoladigan nom — qo‘shtirnoqda.' },
        { e: '2', t: 'Sahifalar', d: 'Ruknlar: fan, sport, ijod, hazil, jumboq.' },
        { e: '3', t: 'Shior', d: 'Birinchi muqovadagi chorlov so‘zi.' },
        { e: '4', t: 'Dizayn', d: 'Rang, rasm, shrift.' },
        { e: '5', t: 'Qiziqarli bo‘lishi uchun', d: 'O‘quvchilar savoli, tanlovlar.' },
        { e: '6', t: 'Xulosa', d: 'Nega aynan shunday jurnal kerak?' },
      ],
    },
    {
      title: 'Haqiqiy qalamkash',
      emoji: '🖋️',
      text: 'O‘tkir Hoshimov maqolasi bayoni: qalamkash so‘zlar ummonida dengizchidek erkin «suzishi» kerak. O‘nta muqobil so‘zdan eng keraklisini tanlash — iste’dod belgisi.',
      quote: { text: 'So‘z – qudratli, ta’sirchan va mas’uliyatli qurol.', by: 'O‘tkir Hoshimov' },
    },
    {
      title: 'Bir manzara — ikki kayfiyat',
      emoji: '🌗',
      compare: {
        plain: true,
        labels: ['Quvnoq', 'Mungli'],
        rows: [
          { bad: 'Yulduzlar yorqin porlab, hilol tillaqoshdek yaraqlaydi.', good: 'Xira bulut ortida oy ma’yus mung‘ayib turibdi.' },
          { bad: 'Qor uchqunladi.', good: 'Gupillatib qor yog‘di.' },
          { bad: 'Terak yaproqlari erkalanib raqsga tushdi.', good: 'Terak yaproqlari jonsarak qaltiradi.' },
        ],
      },
      memo: { e: '📚', d: 'So‘z boyligi manbalari: kitob, xalq tili, askiya, hatto bozor!' },
    },
  ],

  /* ───────────── 99-dars. Matn o‘qish. Test topshiriqlari ───────────── */
  'ot7-99': [
    {
      title: '«Unutish yoyi»',
      emoji: '🧠',
      text: 'Shohrux-Mirzo Rahmonov maqolasi bayoni: nemis psixologi Herman Ebbinhaus xotirani laboratoriyada o‘rgangan va unutish tezligini chizma — «unutish yoyi» bilan ko‘rsatgan.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda «1850-yilda» deyilgan — Ebbinhaus shu yili tug‘ilgan; tajribalari 1880-yillarda e’lon qilingan. Foizlar taxminiy, tajribaga qarab farq qiladi.' },
    },
    {
      title: 'Raqamlarda unutish',
      emoji: '📉',
      facts: [
        { n: '50%', l: '1 soatda unutiladi' },
        { n: '+10%', l: '1 kunda' },
        { n: '90%', l: '31 kunda' },
      ],
      memo: { e: '💡', d: 'Imtihondan bir kun oldin «tiqishtirish» (inglizcha cramming) befoyda.' },
    },
    {
      title: 'Oralatib takrorlash',
      emoji: '🔁',
      steps: [
        { e: '1', t: '10 daqiqadan keyin', d: 'Bir sutka esda qoladi.' },
        { e: '2', t: '24 soatdan keyin', d: '1 haftagacha saqlanadi.' },
        { e: '3', t: '1 haftadan keyin', d: '1 oygacha unutilmaydi.' },
        { e: '4', t: '1 oydan keyin', d: 'Uzoq muddatli xotiraga o‘tadi.' },
        { e: '5', t: '6 oydan keyin', d: 'Kerak bo‘lsa yana takror.' },
      ],
      memo: { e: '🌿', d: '«Yuz martada yod bo‘ladi, ming martada — muhr». Xotira — chakalakzordagi so‘qmoq: yurilsa ochiladi.' },
    },
    {
      title: 'Test namunasi (PISA uslubida)',
      emoji: '📝',
      table: {
        head: ['Savol', 'Javob'],
        rows: [
          ['Necha kunda ma’lumotning 90 foizi unutiladi?', '30–31 kunda'],
          ['Unutish ko‘rsatkichlari kimlarga tegishli emas?', 'favqulodda xotira egalariga'],
          ['Kerfut usuli nimaga asoslangan?', 'ma’lumotni doimiy qaytarib turishga'],
          ['Xotira nimaga o‘xshatilgan?', 'chakalakzorga'],
        ],
      },
    },
  ],

  /* ───────────── 100-dars. 4-CHSB ───────────── */
  'ot7-100': [
    {
      title: '4-CHSB',
      emoji: '🎓',
      text: 'Yil yakunidagi summativ baholash. Imlo va grammatika bo‘yicha «Ha / Yo‘q» savollar bilan tayyorlanamiz.',
      facts: [
        { n: '40', l: 'ball' },
        { n: '79–99', l: 'darslar' },
        { n: '20', l: 'Ha/Yo‘q savol' },
      ],
    },
    {
      title: '«Ha» yoki «Yo‘q»?',
      emoji: '✅',
      table: {
        head: ['Savol', 'Javob'],
        rows: [
          ['«tuyg‘u, cholg‘u, iste’mol, e’lon, in’om» — hammasi tutuq belgisi bilanmi?', 'Yo‘q (tuyg‘u, cholg‘u — ’ siz)'],
          ['«qand-qurs, murod-maqsad, kasb-hunar» — chiziqcha bilanmi?', 'Ha'],
          ['«badiy, taasurot, tamon» — to‘g‘ri yozilganmi?', 'Yo‘q (badiiy, taassurot, tomon)'],
          ['«Har» va «hech» bilan hosil qilingan birikmalar qo‘shib yoziladimi?', 'Yo‘q — ajratib: har kim, hech narsa'],
          ['«qo‘y og‘zidan cho‘p olmagan» — «yuvosh» ma’nosidami?', 'Ha'],
        ],
      },
      memo: { e: '💡', d: 'O‘, g‘ harflaridagi belgi tutuq belgisi emas: tuyg‘u, cholg‘u. Tutuq belgisi: e’lon, in’om, ma’rifat.' },
    },
    {
      title: 'Imlo takrori',
      emoji: '🔤',
      compare: {
        rows: [
          { bad: 'badiy', good: 'badiiy' },
          { bad: 'taasurot', good: 'taassurot' },
          { bad: 'tamon', good: 'tomon' },
          { bad: 'litsenzia', good: 'litsenziya' },
          { bad: 'okeyan', good: 'okean' },
          { bad: 'tuxfa', good: 'tuhfa' },
        ],
      },
    },
    {
      title: 'Qo‘shib yoki ajratib?',
      emoji: '✂️',
      compare: {
        plain: true,
        labels: ['Qo‘shib yoziladi', 'Ajratib yoziladi'],
        rows: [
          { bad: 'oqsaroy, otquloq', good: 'olib kelmoq' },
          { bad: 'devqomat, havorang', good: 'bayon etmoq' },
          { bad: 'sherdil, yeryong‘oq', good: 'har kim, hech narsa' },
          { bad: 'erksevar', good: 'ko‘p vaqt, liq to‘la' },
        ],
      },
      memo: { e: '💡', d: 'Ko‘makchi fe’lli birikmalar (olib kelmoq) va «ot + etmoq» birikmalari ajratib yoziladi.' },
    },
  ],
};
