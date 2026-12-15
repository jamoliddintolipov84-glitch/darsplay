/* 7-sinf Ona tili — 41–45-darslar (darslik: «Ona tili 7», RTM, 2022, 93–101-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D9 = {
  /* ───────────── 41-dars. Esselar tahlili va tahriri ───────────── */
  'ot7-41': [
    {
      title: 'Esselar tahlili va tahriri',
      emoji: '📝',
      text: 'Mavzu: «Ixtiyoriy xarajatlarning ijobiy va salbiy jihatlari». Har bir o‘quvchi o‘z essesini o‘qiydi, sinf aniqlashtiruvchi savol beradi va tuzilishini tekshiradi.',
      steps: [
        { e: '📖', t: 'O‘qish', d: 'Muallif essesini ovoz chiqarib o‘qiydi.' },
        { e: '❓', t: 'Savollar', d: 'Sinfdoshlar 1–2 ta aniqlashtiruvchi savol beradi.' },
        { e: '✅', t: 'Tekshiruv', d: 'Kirish — ijobiy — salbiy — xulosa bormi?' },
        { e: '✏️', t: 'Tahrir', d: 'Xatolarni birga tuzatamiz.' },
      ],
    },
    {
      title: 'Tekshiruv varaqasi',
      emoji: '✅',
      table: {
        head: ['Savol', 'Ha', 'Yo‘q'],
        rows: [
          ['Kirishda mavzu bayon qilinganmi (shaxsiy fikrsiz)?', '✅', '❌'],
          ['Ijobiy jihatlar alohida xatboshida, dalil bilan berilganmi?', '✅', '❌'],
          ['Salbiy jihatlar alohida xatboshida, dalil bilan berilganmi?', '✅', '❌'],
          ['Xulosada muallifning o‘z fikri bormi?', '✅', '❌'],
          ['Har bir xatboshi mavzusiga ishora qiluvchi gap bilan boshlanganmi?', '✅', '❌'],
          ['So‘zlashuv uslubi aralashmaganmi?', '✅', '❌'],
          ['Maqol, ibora yoki fakt keltirilganmi?', '✅', '❌'],
        ],
      },
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🛠️',
      compare: {
        rows: [
          { bad: 'Shuni aniq aytishim mumkinki, restoran yomon.', good: 'Restoranda tez-tez ovqatlanish oila byudjetiga og‘ir keladi.', why: 'Haddan tashqari qat’iy birliklar ishlatilmaydi.' },
          { bad: 'Pul ketvoradi, keyin hech narsa qolmaydi.', good: 'Pul sezilmasdan sarflanadi va zaruriy xarajatlarga yetmay qoladi.', why: 'So‘zlashuv shakli — adabiy tilga.' },
          { bad: 'Ixtiyoriy xarajat yaxshi. Lekin yomon. Lekin kerak.', good: 'Ixtiyoriy xarajat hayotni zavqli qiladi, ammo me’yorda bo‘lishi kerak.', why: 'Fikr bog‘lovchilar bilan ravon bog‘lanadi.' },
          { bad: 'Men ham shunday deb o‘ylayman deb o‘ylayman.', good: 'Menimcha, …', why: 'Takror.' },
        ],
      },
    },
    {
      title: 'Xatboshini boshlovchi gaplar',
      emoji: '🧷',
      sents: {
        items: [
          { s: '{Ixtiyoriy xarajatlarning foydali tomonlari ham bor.|ijobiy xatboshi boshi}' },
          { s: '{Biroq bunday xarajatlarning xavfli jihatlari ham yo‘q emas.|salbiy xatboshi boshi}' },
          { s: '{Xulosa qilib aytganda,|xulosa boshi} har bir xarajat oldidan «Bu menga kerakmi?» deb so‘rash lozim.' },
        ],
      },
      memo: { e: '🗝️', t: 'Mavzuga mos maqol', d: '«Ko‘rpangga qarab oyoq uzat» — imkoniyatingga qarab sarfla.' },
    },
  ],

  /* ───────────── 42-dars. Bobomning pensiyasi. Qavm-qarindoshlik so‘zlari ───────────── */
  'ot7-42': [
    {
      title: 'Bobomning pensiyasi',
      emoji: '👴',
      art: 'oila',
      text: 'Bu mavzuda pensiya tizimining iqtisodiy ahamiyati, qavm-qarindoshlik so‘zlari, ravishlar, otlarning lug‘aviy shakllari va infografika yaratishni o‘rganamiz.',
      tree: {
        root: 'Oila shajarasi',
        branches: [
          { e: '👴', t: 'Bobo, buvi', d: 'Ota-onaning ota-onasi.' },
          { e: '👨‍👩‍👧', t: 'Ota, ona', d: 'Farzandlarning ota-onasi.' },
          { e: '🧒', t: 'Farzand', d: 'O‘g‘il yoki qiz.' },
          { e: '👶', t: 'Nevara (nabira)', d: 'O‘g‘il yoki qizning farzandi (bobo-buviga nisbatan).' },
          { e: '🍼', t: 'Evara, chevara', d: 'Nevaraning bolasi — evara; evaraning bolasi — chevara.' },
        ],
      },
    },
    {
      title: 'Qarindoshlar nomlari',
      emoji: '👨‍👩‍👧‍👦',
      table: {
        head: ['So‘z', 'Kim?'],
        rows: [
          ['amaki', 'otaning aka-ukasi'],
          ['amma', 'otaning opa-singlisi'],
          ['tog‘a', 'onaning aka-ukasi'],
          ['xola', 'onaning opa-singlisi'],
          ['jiyan', 'aka-uka yoki opa-singilning farzandi'],
          ['amakivachcha', 'amakining farzandi'],
          ['kelinoyi (kennoyi)', 'akaning xotini'],
          ['shajara', 'urug‘ vakillari va qarindoshlik darajasini ko‘rsatuvchi ro‘yxat'],
        ],
      },
    },
    {
      title: 'To‘g‘ri yozilishi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'hola', good: 'xola' },
          { bad: 'avara', good: 'evara' },
          { bad: 'amakivacha', good: 'amakivachcha' },
          { bad: 'qarindosh urug‘', good: 'qarindosh-urug‘', why: 'Juft so‘z — chiziqcha bilan.' },
          { bad: 'ota-yu ona', good: 'otayu ona', why: '-yu yuklamasi so‘zga qo‘shib yoziladi.' },
          { bad: 'tog‘a-yu jiyan', good: 'tog‘ayu jiyan' },
        ],
      },
      memo: { e: '💡', d: 'Ikkalasi ham to‘g‘ri: kelinoyi — kennoyi (og‘zaki), nabira — nevara.' },
    },
    {
      title: '«Xesh-aqrabo»',
      emoji: '🤝',
      morph: {
        items: [
          { parts: [{ t: 'xesh', l: 'forscha: qavm-qarindosh', c: 'amber' }, { t: '-', c: 'slate' }, { t: 'aqrabo', l: 'arabcha: yaqinlar', c: 'blue' }] },
        ],
      },
      memo: { e: '📌', d: 'Xesh-aqrabo — qavm-qarindoshlar, urug‘-aymoqlar, do‘st-birodarlar, barcha yaqin kishilar.' },
    },
    {
      title: 'Qarindoshlarimni izohlayman',
      emoji: '🗣️',
      sents: {
        items: [
          { s: '{Xolam|qarindosh} — onamning singlisi.' },
          { s: '{Amakim|qarindosh} — dadamning akasi.' },
          { s: '{Jiyanim|qarindosh} — opamning o‘g‘li.' },
          { s: '{Nevaram|qarindosh} — bobomga nisbatan men.' },
        ],
      },
      memo: { e: '🗺️', t: 'Sheva', d: 'Har bir hududda qarindoshlar boshqacha atalishi mumkin: buvi — momo, ena, katta ona. Adabiy tilda «buvi».' },
    },
  ],

  /* ───────────── 43-dars. Otlarning lug‘aviy shakllari ───────────── */
  'ot7-43': [
    {
      title: 'Otlarning lug‘aviy shakllari',
      emoji: '🧸',
      rule: 'Otlarning -cha, -choq, -chak kabi qo‘shimchalarni olgan shakli kichraytirish shakli; -gina (-kina, -qina), -jon, -xon, -oy kabi qo‘shimchalarni olgan shakli esa erkalash shakli hisoblanadi.',
      tree: {
        root: 'Lug‘aviy shakllar',
        branches: [
          { e: '🔍', t: 'Kichraytirish', ex: ['qopcha', 'qo‘zichoq', 'qizaloq', 'kelinchak', 'tugmacha'] },
          { e: '💗', t: 'Erkalash', ex: ['bolaginam', 'Alijon', 'Nodirabegim', 'Oyshaxon', 'Gulnoroy'] },
          { e: '🙏', t: 'Hurmat (-lar)', ex: ['dadamlar keldilar', 'bobomlarning uyi'] },
        ],
      },
    },
    {
      title: '-lar: ko‘plikmi, hurmatmi?',
      emoji: '🔀',
      sents: {
        items: [
          { s: 'Hadeb {bobomlar|hurmat}ning uyiga ketib qolayotganimizni ko‘rgan dadam bir juft to‘tiqush olib {keldilar|hurmat}.' },
          { s: '{Qushlar|ko‘plik} «to‘-ti» deb sayrar ekan.' },
          { s: 'Ular {qanotlar|ko‘plik}ini yoyib uchishdi.' },
        ],
      },
    },
    {
      title: '-gina: qo‘shimcha yoki yuklama?',
      emoji: '⚖️',
      rule: '-gina (-kina, -qina) erkalashdan tashqari achinish ma’nosini ham beradi. -gina ayiruv-chegaralov yuklamasi erkalash qo‘shimchasidan: 1) «faqat» so‘zi bilan almasha olishi; 2) egalik qo‘shimchasidan keyin kelishi; 3) urg‘usiz bo‘lishi bilan farqlanadi.',
      compare: {
        plain: true,
        labels: ['Erkalash qo‘shimchasi', 'Yuklama («faqat»)'],
        rows: [
          { bad: 'Bolaginam, keldingmi? (bola + gina + m)', good: 'Betobligimda bolamgina tepamda turdi. (faqat bolam)' },
          { bad: 'onaginang (ona + gina + ng)', good: 'Bir ozgina qoldi. (faqat oz)' },
        ],
      },
    },
    {
      title: 'Erkalash shaklini yasaymiz',
      emoji: '🧱',
      morph: {
        items: [
          { parts: [{ t: 'bosh', l: 'ot', c: 'blue' }, { t: 'gina', l: 'erkalash', c: 'rose' }, { t: 'm', l: 'egalik', c: 'violet' }, { t: '= boshginam', c: 'firuza' }] },
          { parts: [{ t: 'oyoq', l: 'ot', c: 'blue' }, { t: 'qina', l: 'erkalash (q dan keyin)', c: 'rose' }, { t: 'ng', l: 'egalik', c: 'violet' }, { t: '= oyoqqinang', c: 'firuza' }] },
          { parts: [{ t: 'uka', l: 'ot', c: 'blue' }, { t: 'gina', l: 'erkalash', c: 'rose' }, { t: 'm', l: 'egalik', c: 'violet' }, { t: '= ukaginam', c: 'firuza' }] },
        ],
      },
      memo: { e: '✏️', t: 'Imlo', d: 'k bilan tugagan so‘zga -kina, q bilan tugaganga -qina qo‘shiladi: yurakkina, oyoqqina. Qolganlarida -gina: ozgina, bog‘gina.' },
    },
    {
      title: 'Ismlardagi qo‘shimchalar',
      emoji: '🏷️',
      cards: [
        { e: '💐', t: '-jon', d: 'Alijon, Saidajon — mehr, erkalash' },
        { e: '👑', t: '-xon, -bek', d: 'Oyshaxon, Sardorbek — hurmat, ulug‘lash' },
        { e: '🌙', t: '-oy', d: 'Gulnoroy, Zebunisoy — nazokat' },
      ],
      memo: { e: '💬', d: 'Oilangizda kimlarning ismida bunday qo‘shimcha bor? Nega qo‘shilgan?' },
    },
  ],

  /* ───────────── 44-dars. «Keksalarning maoshi». Ravish ───────────── */
  'ot7-44': [
    {
      title: '«Keksalarning maoshi»',
      emoji: '👵',
      text: '«Jajji akademik» jurnalidagi matn bayoni: Yodgor bobosi va buvisi ishlamasa ham har oy pul olishiga hayron. Bobo zavodda muhandis, buvi maktabda o‘qituvchi bo‘lgan. Ular yoshlikda soliq to‘lab borishgan — shu soliqlar hisobidan pensiya jamg‘armasi shakllangan.',
      facts: [
        { n: '35', l: 'yil — boboning mehnat faoliyati' },
        { n: '12%', l: 'maoshdan soliq (matndagi misol)' },
        { n: '600 ming', l: 'so‘m — oylik soliq' },
        { n: '252 mln', l: 'so‘m — jami soliq' },
      ],
    },
    {
      title: 'Hisobni tekshiramiz',
      emoji: '🧮',
      morph: {
        items: [
          { parts: [{ t: '35 yil × 12', c: 'blue' }, { t: '= 420 oy', c: 'firuza' }] },
          { parts: [{ t: '5 000 000 × 12%', c: 'blue' }, { t: '= 600 000 so‘m', c: 'firuza' }] },
          { parts: [{ t: '420 × 600 000', c: 'blue' }, { t: '= 252 000 000 so‘m', c: 'firuza' }] },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu — matndagi taxminiy misol. Pensiya yoshi, soliq stavkasi va pensiyani hisoblash tartibi qonun bilan belgilanadi va vaqt o‘tishi bilan o‘zgarishi mumkin.' },
    },
    {
      title: 'Ijtimoiy adolat',
      emoji: '🤝',
      steps: [
        { e: '💼', t: 'Yoshlikda', d: 'Ishlovchilar soliq to‘laydi.' },
        { e: '🏛️', t: 'Davlat', d: 'Soliqdan qariyalar nafaqasi va ijtimoiy ehtiyojlarga sarflaydi.' },
        { e: '👴', t: 'Keksalikda', d: 'Endi boshqalar to‘layotgan soliq hisobidan pensiya oladi.' },
      ],
      memo: { e: '💬', d: 'Nega muallif Yodgor obrazidan foydalangan? — Bolalarga tanish savol orqali murakkab mavzuni oson tushuntirish uchun.' },
    },
    {
      title: 'Ravish',
      emoji: '🏃',
      rule: 'Nutqimizda harakat-holatning bajarilish tarzi, payti, o‘rni, daraja-miqdori kabi belgilarini bildiruvchi so‘zlar bor, ularni ravishlar deymiz. Tuzilishiga ko‘ra ular sodda, qo‘shma, juft va takror bo‘ladi.',
      tree: {
        root: 'Ravishlar tuzilishi',
        branches: [
          { e: '1️⃣', t: 'Sodda', ex: ['hamisha', 'doimo', 'ko‘p', 'oz'] },
          { e: '🔗', t: 'Qo‘shma', ex: ['bir talay', 'shu vaqt', 'biroz', 'har doim'] },
          { e: '👯', t: 'Juft', ex: ['erta-kech', 'eson-omon', 'nari-beri', 'bugun-erta'] },
          { e: '🔁', t: 'Takror', ex: ['oz-oz', 'tez-tez', 'sekin-sekin', 'ustma-ust'] },
        ],
      },
    },
    {
      title: 'Ravish yasaymiz',
      emoji: '🛠️',
      compare: {
        plain: true,
        labels: ['So‘z + qo‘shimcha', 'Ravish'],
        rows: [
          { bad: 'yil + -lab', good: 'yillab' },
          { bad: 'hafta + -lab', good: 'haftalab' },
          { bad: 'do‘st + -ona', good: 'do‘stona' },
          { bad: 'ochiq + -chasiga', good: 'ochiqchasiga' },
          { bad: 'fidokor + -ona', good: 'fidokorona' },
          { bad: 'vijdon + -an', good: 'vijdonan' },
          { bad: 'taxmin + -an', good: 'taxminan' },
          { bad: 'ota + -larcha', good: 'otalarcha' },
        ],
      },
    },
  ],

  /* ───────────── 45-dars. Hikmatlar ───────────── */
  'ot7-45': [
    {
      title: 'Hikmatlar',
      emoji: '🕯️',
      text: 'Yoshlik va keksalik haqidagi hikmatlarni ravishlar bilan to‘ldiramiz:',
      sents: {
        items: [
          { s: 'Yoshlik bilan keksalik orasidagi muddat {naqadar|daraja} qisqa!' },
          { s: 'Keksalik xuddi qorday {to‘satdan|holat} bosadi: ertalab tursangiz — hammayoq oppoq.' },
          { s: 'Qariganingda {nuqul|daraja} yoshliging haqida o‘ylaysan.' },
          { s: 'Biz {uzoq|payt} yashashni orzu qilamiz-u, ammo qarishdan qo‘rqamiz.' },
          { s: '{Hamisha|payt} o‘zimizni yoshimizga munosib tutaylik.' },
        ],
      },
    },
    {
      title: 'Ravishlarning ma’no turlari',
      emoji: '🗂️',
      table: {
        head: ['Holat', 'Payt', 'O‘rin', 'Miqdor-daraja', 'Maqsad-sabab'],
        rows: [
          ['jim', 'hamon', 'ichkarida', 'oz', 'qasddan'],
          ['piyoda, yayov', 'endi, avval', 'tashqarida', 'ko‘p, kam', 'ataylab'],
          ['birma-bir', 'so‘ngra, dastlab', 'olg‘a', 'sal, picha', 'jo‘rttaga'],
          ['yonma-yon', 'hozircha', 'yuqorida', 'ancha, xiyol', 'noiloj'],
          ['to‘satdan, astoydil', 'kecha-kunduz', 'orqada', 'zo‘rg‘a', 'tasodifan'],
        ],
      },
    },
    {
      title: '«Qarisi bor uyning parisi bor»',
      emoji: '🏡',
      doc: {
        title: 'Namuna matn',
        text: 'Bobom har kuni erta tongda turib, hovlini sekin-asta aylanadi. Biz maktabdan kelganimizda u hamisha darvoza oldida kutib turadi. Kechqurunlari oila birga yig‘ilganda, bobom ertaklarni shoshilmay, birma-bir so‘zlab beradi. Shunda uyimizda qandaydir alohida fayz paydo bo‘ladi. Rostdan ham, qarisi bor uyning parisi bor.',
        from: 'Sinf uchun namuna',
      },
      sents: {
        title: 'Namunadagi ravishlar',
        items: [
          { s: 'Bobom {har kuni|payt} {erta tongda|payt} turib, hovlini {sekin-asta|holat} aylanadi.' },
          { s: 'Ertaklarni {shoshilmay|holat}, {birma-bir|holat} so‘zlab beradi.' },
        ],
      },
    },
    {
      title: 'Ravish qaysi so‘zga bog‘lanadi?',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['Ravish', 'Bog‘langan fe’l'],
        rows: [
          { bad: 'oyma-oy', good: 'jamg‘armoq, to‘lamoq, hisoblamoq' },
          { bad: 'asta-sekin', good: 'jamg‘armoq' },
          { bad: 'darrov, kech', good: 'to‘lamoq' },
          { bad: 'bafurja', good: 'hisoblamoq' },
        ],
      },
      memo: { e: '💡', d: 'Ravish odatda fe’lga bog‘lanib, harakatning belgisini bildiradi: «oyma-oy to‘lamoq».' },
    },
  ],
};
