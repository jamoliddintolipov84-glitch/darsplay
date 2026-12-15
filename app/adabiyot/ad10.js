/* Avtomatik ko‘chirildi (2026-12-14): avval app/page.jsx ichida edi. */
import { AD8_MEDIA } from './ad8-media';
import { AD9_MEDIA } from './ad9-media';

const ADABIYOT_10 = [
  /* ===================== 1. Badiiy tahlil (1) ===================== */
  {
    id: 'ad10-tahlil-1',
    source: 'I chorak • 1-dars • 3–6-betlar',
    title: 'Kirish: badiiy tahlil asoslari (1). Ijtimoiy metod',
    short: 'Badiiy asarni davr bilan bog‘lab o‘qish: Cho‘lponning «Ko‘saklar»i va Sviftning liliputlar urushi',
    theme: { emoji: '🔍', grad: 'from-stone-800 via-amber-800 to-amber-500', border: 'border-amber-200', tag: 'Kirish • Tahlil metodlari' },
    lesson: [
      {
        title: 'Nega bir asarni qayta o‘qiymiz?',
        emoji: '📖',
        text: 'Darslik muallifiga ko‘ra, buyuk asar har gal qayta o‘qilganda yangi fikr beradi. Chunki uni tushunishimizga bilimimiz, hayotiy tajribamiz va o‘qish paytidagi kayfiyatimiz ta’sir qiladi.',
        reveal: [
          { q: '«O‘zini taftish etish» nima?', a: 'O‘z fikr va xatti-harakatlarini tekshirish, baholash. Asar qahramonlari taqdiri orqali odam o‘zini ham ko‘zguda ko‘rgandek bo‘ladi.' },
          { q: 'Bir asarni ikki marta o‘qib, har xil xulosaga kelganmisiz?', a: 'Erkin javob. Sabablari: yosh, tajriba, yangi bilim, kayfiyat.' },
        ],
      },
      {
        title: 'Ijtimoiy (sotsiologik) metod',
        emoji: '🏛️',
        rule: 'Ijtimoiy metod asarni u yaratilgan davrning ijtimoiy, siyosiy, diniy, falsafiy va estetik qarashlari bilan bog‘lab o‘rganadi. Matn o‘z davri muhitiga «joylashtiriladi».',
        ruleLabel: 'Ta’rif',
        list: [
          'Matn o‘z davri haqida nimalarni ochib bermoqda?',
          'Asarning yozilishiga qanday voqealar sabab bo‘lgan?',
          'Muallif kim uchun va nima maqsadda yozgan?',
          'U o‘quvchidan qanday xulosa kutadi?',
          'G‘oyani ifodalash uchun qanday til vositalaridan foydalangan?',
        ],
      },
      {
        title: 'Cho‘lpon. «Ko‘saklar»',
        emoji: '❄️',
        poem: {
          lines: [
            'Diydirab yotarkan yerda ko‘saklar,',
            'Nomard changaliga tushgan ko‘saklar.',
            'Behisob ko‘saklar butun o‘lkada,',
            'Shu qishga o‘xshagan qora o‘lkada.',
          ],
          author: 'Cho‘lpon',
        },
        reveal: [
          { q: 'Bir qarashda bu qanday she’r?', a: 'Tabiat lirikasi: qish kelib, terilmagan paxta ko‘saklari yerda qolgan.' },
          { q: 'Davr bilan bog‘lab o‘qisak-chi?', a: 'Turkiston mustamlaka qilingan, xalq ikki tomonlama zulmda. «Qora qish» — «qora o‘lka»: ko‘saklarning bevaqt xazon bo‘lishi o‘lkaning qora kunlariga ramz.' },
        ],
      },
      {
        title: 'Jadid adabiyotini tushunish kaliti',
        emoji: '🗝️',
        text: 'Darslik fikricha, XX asr boshidagi jadid adabiyotini ijtimoiy tahlilsiz anglab bo‘lmaydi: u mustamlakachilikka qarshi kurash ruhidagi siyosiy-ijtimoiy g‘oyalarga qurilgan.',
        cards: [
          { e: '🌾', t: 'So‘z', d: 'ko‘sak — xalqning rizqi, mehnati' },
          { e: '🌑', t: 'Obraz', d: 'qora qish — qora o‘lka' },
          { e: '🧭', t: 'Davr', d: 'mustamlaka, milliy ozodlik harakati' },
          { e: '💡', t: 'G‘oya', d: 'o‘lka va xalq taqdiri uchun iztirob' },
        ],
      },
      {
        title: 'Liliputlar urushi',
        emoji: '🥚',
        text: 'Ingliz adibi Jonatan Sviftning «Gulliverning sayohatlari» romanidan (Sotiboldi Yo‘ldoshev tarjimasi; o‘z so‘zimiz bilan): mitti liliputlarning ikki davlati — Liliputiya va Blefusku — tuxumni qaysi tomonidan sindirish kerakligi uchun o‘ttiz olti yildan beri urushadi. Bu bahs uchun qo‘zg‘olonlar ko‘tarilgan, minglab odam qatl etilgan, yuzlab kitob yozilgan.',
        reveal: [
          { q: 'Ijtimoiy metod bilan o‘qisak, muallif nimani masxara qilmoqda?', a: 'O‘z davri (XVIII asr) Angliyasidagi arzimas sabablar uchun boshlangan siyosiy va diniy nizolarni, partiyalar janjalini, urushlarning ma’nisizligini.' },
        ],
        mission: { t: 'Jamoalarda', d: 'Har jamoa bugungi hayotdan «tuxum mojarosi»ga o‘xshash — arzimas narsa uchun katta janjalga aylangan bir vaziyatni aytadi.', sec: 240 },
      },
    ],
    pairs: [
      ['ijtimoiy metod', 'asarni davr bilan bog‘lab o‘rganish'],
      ['«Ko‘saklar»', 'Cho‘lpon'],
      ['qora qish', 'qora o‘lka (ramz)'],
      ['jadid adabiyoti', 'XX asr boshi, ozodlik g‘oyasi'],
      ['«Gulliverning sayohatlari»', 'Jonatan Svift'],
      ['Liliputiya va Blefusku', 'tuxum uchun urushgan davlatlar'],
      ['taftish etish', 'tekshirish, baholash'],
    ],
    quiz: [
      { q: 'Ijtimoiy metod asarni nima bilan bog‘lab o‘rganadi?', options: ['yaratilgan davr hayoti bilan', 'muallif tushlari bilan', 'faqat qofiya bilan', 'kitob muqovasi bilan'], answer: 0 },
      { q: '«Ko‘saklar» she’rining muallifi kim?', options: ['Cho‘lpon', 'Fitrat', 'Oybek', 'Hamza'], answer: 0 },
      { q: 'She’rda qish qanday ataladi?', options: ['nomard', 'mehribon', 'oppoq', 'sokin'], answer: 0 },
      { q: '«Qora qish»ni shoir nimaga o‘xshatadi?', options: ['qora o‘lkaga', 'qora tunga', 'qora bulutga', 'qora ko‘mirga'], answer: 0 },
      { q: 'Liliputlar nima uchun urushadi?', options: ['tuxumni qaysi tomondan sindirish uchun', 'oltin uchun', 'yer uchun', 'malika uchun'], answer: 0 },
      { q: 'Jadid adabiyoti qaysi g‘oya bilan yo‘g‘rilgan?', options: ['mustamlakachilikka qarshi kurash', 'faqat sevgi', 'faqat tabiat', 'sayohat'], answer: 0 },
      { q: 'Buyuk asar qayta o‘qilganda nima beradi?', options: ['yangi fikr va xulosalar', 'hech narsa', 'faqat zerikish', 'eski javobning o‘zini'], answer: 0 },
    ],
    sort: {
      categories: ['Ijtimoiy metod savoli', 'Bu metodga xos emas'],
      items: [
        { text: 'Asar qaysi davrda yozilgan?', cat: 0 }, { text: 'Kitob necha so‘m turadi?', cat: 1 },
        { text: 'Qanday voqealar sabab bo‘lgan?', cat: 0 }, { text: 'Muqovasi qanday rangda?', cat: 1 },
        { text: 'Muallif kim uchun yozgan?', cat: 0 }, { text: 'Necha bet?', cat: 1 },
        { text: 'Davr muammolari qanday aks etgan?', cat: 0 }, { text: 'Shrift kattaligi qanday?', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ijtimoiy metodning asosiy savollari?', a: 'Matn davr haqida nima deydi, yozilishiga nima sabab bo‘lgan, kim uchun yozilgan, qanday xulosa kutiladi, qanday til vositalari ishlatilgan.' },
      { q: '«Ko‘saklar»da qanday ramz bor?', a: '«Qora qish» — «qora o‘lka»: mustamlaka davridagi o‘lka taqdiri.' },
      { q: 'Nega jadid adabiyotini ijtimoiy tahlilsiz tushunib bo‘lmaydi?', a: 'Chunki u davrning siyosiy-ijtimoiy kurashlari asosiga qurilgan.' },
      { q: 'Svift tuxum mojarosi orqali nimani tanqid qiladi?', a: 'Arzimas sabablar uchun boshlangan siyosiy va diniy nizolarni, urushlarning ma’nisizligini.' },
      { q: 'Asarni tushunishga nimalar ta’sir qiladi?', a: 'Bilim, dunyoqarash, hayotiy tajriba, o‘qish paytidagi kayfiyat.' },
    ],
    odd: [
      { items: ['davr', 'siyosat', 'jamiyat', 'shrift'], answer: 3, why: 'Qolganlari ijtimoiy metodda e’tibor beriladigan omillar.' },
      { items: ['Cho‘lpon', 'Fitrat', 'Behbudiy', 'Svift'], answer: 3, why: 'Svift — ingliz adibi; qolganlari jadidlar.' },
      { items: ['ko‘sak', 'qish', 'qora o‘lka', 'liliput'], answer: 3, why: 'Liliput Sviftning romanidan; qolganlari «Ko‘saklar»da.' },
    ],
    debate: [
      { claim: 'Asarni tushunish uchun uning yozilgan davrini bilish shart.', pro: 'Davrni bilmasak, ramz va tagma’nolarni sezmaymiz.', con: 'Buyuk asar har qanday davr o‘quvchisiga o‘zicha ta’sir qiladi.' },
      { claim: 'Svift tasvirlagan «tuxum urushi» bugun ham uchraydi.', pro: 'Odamlar hozir ham arzimas narsa uchun janjallashadi.', con: 'Bugun nizolar ko‘pincha jiddiy iqtisodiy sabablardan chiqadi.' },
    ],
    creative: [
      { task: '«Ko‘saklar» she’riga bugungi kun nuqtayi nazaridan bir gaplik sarlavha o‘ylab toping.', time: 60 },
      { task: 'Liliputlar urushiga o‘xshash, arzimas sabab bilan boshlangan kulgili «urush» haqida 3 gaplik hikoya tuzing.', time: 120 },
      { task: 'O‘zingiz o‘qigan bir asarni ijtimoiy metodning bitta savoli bilan tahlil qiling.', time: 90 },
    ],
  },

  /* ===================== 2. Badiiy tahlil (2) ===================== */
  {
    id: 'ad10-tahlil-2',
    source: 'I chorak • 2-dars • 6–7-betlar',
    title: 'Kirish: badiiy tahlil asoslari (2). Biografik metod va turli talqinlar',
    short: 'Asarni muallif hayoti bilan bog‘lab o‘qish; Cho‘lponning «Aldanish»i ikki xil talqinda; Bobur g‘azali',
    theme: { emoji: '🪞', grad: 'from-indigo-900 via-indigo-700 to-sky-500', border: 'border-sky-200', tag: 'Kirish • Talqinlar' },
    lesson: [
      {
        title: 'Biografik metod',
        emoji: '👤',
        rule: 'Biografik metodda asar ijodkorning hayot yo‘li, shaxsi va tarjimai holi bilan bog‘lab tahlil qilinadi. U asarning yaratilish tarixini va undagi muallif hayotiga daxldor detallarni tushunishga yordam beradi.',
        ruleLabel: 'Ta’rif',
        text: 'Misol: ayrim tadqiqotchilar fikricha, Ekzyuperining «Kichkina shahzoda» asaridagi shahzoda va atirgul munosabatlarida adibning rafiqasi Konsuelo bilan murakkab munosabatlari aks etgan.',
      },
      {
        title: 'Cho‘lpon. «Aldanish» (1922)',
        emoji: '🌫️',
        poem: {
          lines: [
            'Besh yillik yonishim bir yil uchunmi?',
            'Erkalab o‘tkuvchi bir yel uchunmi?',
            'Ko‘zimga ko‘ringan sarobmi edi?',
            'Men shunga aldanib tog‘larmi oshdim?',
            '…',
            'Oh, endi bildimki, barchasi xayol,',
            'Barchasi bir totli, rohat tush ekan.',
          ],
          author: 'Cho‘lpon',
        },
      },
      {
        title: 'Bir she’r — ikki talqin',
        emoji: '⚖️',
        vs: {
          q: 'Qaysi talqin sizga yaqinroq?',
          a: { t: 'Ijtimoiy talqin', pts: ['1917-yildan millat uchun yaxshilik kutgan shoir', 'Besh yil ichida orzular sarobga aylangan', 'Istiqlol orzusining puchga chiqishi'] },
          b: { t: 'Biografik talqin', pts: ['She’rda sevgi mavzusi yetakchi', 'Shoirning ilk muhabbati Obidaga atalgan', 'Shaxsiy aldanish iztirobi'] },
        },
        mission: { t: 'Bahs', d: 'Sinf ikki guruhga bo‘linadi: har biri o‘z talqinini she’rdan 2 ta misra bilan dalillaydi.', sec: 300 },
      },
      {
        title: 'Bobur g‘azali',
        emoji: '🌹',
        poem: {
          lines: [
            'Keltursa yuz baloni o‘shal bevafo manga,',
            'Kelsun agar yuzumni evursam, balo manga.',
            '…',
            'Bobur, bo‘lubturur ikki ko‘zum yo‘lida to‘rt,',
            'Kelsa ne bo‘ldi qoshima bir-bir mango manga.',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
        note: 'Lug‘at: evurish — o‘girish; rafiq — do‘st, sirdosh; za’f — xastalik, holsizlik.',
        reveal: [
          { q: 'Badiiy talqin', a: 'Oshiqning vafosiz yorga sadoqati: yor yuz balo keltirsa ham, oshiq yuz o‘girmaydi.' },
          { q: 'Biografik talqin (taxminiy)', a: 'Vatanidan ayrilgan, yaqinlari vafosizligini ko‘rgan Boburning hijron iztiroblari bilan bog‘lab o‘qish mumkin: «bu ob-u havo manga yarashmas».' },
        ],
      },
      {
        title: 'Xulosa',
        emoji: '🎯',
        rule: 'Badiiy asarni turli yondashuv va metodlar bilan o‘rganish uning turfa talqinlarini yaratadi va asarni chuqurroq anglashga yordam beradi.',
        ruleLabel: 'Darslik xulosasi',
        cards: [
          { e: '🏛️', t: 'Ijtimoiy metod', d: 'Asar — davr ko‘zgusi.' },
          { e: '👤', t: 'Biografik metod', d: 'Asar — muallif hayotining aksi.' },
        ],
      },
    ],
    pairs: [
      ['biografik metod', 'asarni muallif hayoti bilan bog‘lash'],
      ['«Aldanish»', 'Cho‘lpon, 1922'],
      ['«Kichkina shahzoda»', 'Ekzyuperi'],
      ['Konsuelo', 'Ekzyuperining rafiqasi'],
      ['Obida', 'Cho‘lponning ilk muhabbati (talqinda)'],
      ['evurmoq', 'o‘girmoq, burmoq'],
      ['za’f', 'xastalik, holsizlik'],
    ],
    quiz: [
      { q: 'Biografik metod asarni nima bilan bog‘laydi?', options: ['muallif hayoti bilan', 'davr iqtisodi bilan', 'kitob narxi bilan', 'nashriyot bilan'], answer: 0 },
      { q: '«Aldanish» she’ri qachon yozilgan?', options: ['1922', '1914', '1937', '1905'], answer: 0 },
      { q: 'Ijtimoiy talqinda «Aldanish» nima bilan bog‘lanadi?', options: ['istiqlol orzusining puchga chiqishi', 'bahor kelishi', 'safar', 'bolalik'], answer: 0 },
      { q: 'Biografik talqinda she’r kimga atalgan?', options: ['shoirning ilk muhabbatiga', 'onasiga', 'do‘stiga', 'ustoziga'], answer: 0 },
      { q: '«Kichkina shahzoda» muallifi?', options: ['Ekzyuperi', 'Svift', 'Gyugo', 'Servantes'], answer: 0 },
      { q: '«Evursam» so‘zining ma’nosi?', options: ['o‘girsam', 'ko‘rsam', 'yursam', 'sevsam'], answer: 0 },
      { q: 'Turli metodlar bilan o‘qish nimaga olib keladi?', options: ['turfa talqinlarga', 'bitta to‘g‘ri javobga', 'asarni unutishga', 'zerikishga'], answer: 0 },
    ],
    sort: {
      categories: ['Ijtimoiy talqin', 'Biografik talqin'],
      items: [
        { text: '1917-yil voqealari', cat: 0 }, { text: 'ilk muhabbat', cat: 1 },
        { text: 'istiqlol orzusi', cat: 0 }, { text: 'shoirning shaxsiy hayoti', cat: 1 },
        { text: 'millat kelajagi', cat: 0 }, { text: 'Obida', cat: 1 },
        { text: 'mustamlaka', cat: 0 }, { text: 'rafiqa bilan munosabat', cat: 1 },
      ],
    },
    qa: [
      { q: 'Biografik metod nimaga yordam beradi?', a: 'Asarning yaratilish tarixi va muallif hayotiga daxldor detallarni tushunishga.' },
      { q: '«Aldanish»ning ikki talqini qanday?', a: 'Ijtimoiy: istiqlol orzusi sarobga aylangan; biografik: ilk muhabbatdagi aldanish.' },
      { q: 'Nega bir she’r turli talqin qilinadi?', a: 'Turli metodlar asarning turli qatlamlarini ochadi; yuksak asar yagona ma’noga ega bo‘lmaydi.' },
      { q: 'Bobur g‘azalidagi oshiq qanday?', a: 'Vafosiz yordan yuz balo kelsa ham yuz o‘girmaydigan sodiq oshiq.' },
      { q: '«Kichkina shahzoda»dagi atirgul obraziga qanday biografik talqin bor?', a: 'Unda Ekzyuperining rafiqasi Konsuelo bilan munosabatlari aks etgan, deyiladi.' },
    ],
    odd: [
      { items: ['ijtimoiy', 'biografik', 'qiyosiy', 'arifmetik'], answer: 3, why: 'Qolganlari badiiy tahlil yondashuvlari.' },
      { items: ['sarob', 'xayol', 'totli tush', 'haqiqat'], answer: 3, why: 'Qolganlari «Aldanish»da aldanish timsollari.' },
      { items: ['Bobur', 'Cho‘lpon', 'Ekzyuperi', 'Homer'], answer: 3, why: 'Homer bu darsda tahlil qilinmaydi.' },
    ],
    debate: [
      { claim: 'Asarni muallif hayotisiz ham to‘liq tushunsa bo‘ladi.', pro: 'Matnning o‘zi yetarli: o‘quvchi o‘z hayotidan ma’no topadi.', con: 'Muallif hayotini bilsak, ko‘p detallar ochiladi.' },
      { claim: '«Aldanish» — sevgi she’ri.', pro: 'She’rda «sevgimning boqchasi» bor, ilk muhabbat haqida faktlar bor.', con: 'Yozilgan yili (1922) va davr fojiasi uni ijtimoiy she’rga aylantiradi.' },
    ],
    creative: [
      { task: '«Aldanish»ning uchinchi — o‘zingizning talqiningizni bir gapda ayting.', time: 60 },
      { task: 'O‘zingiz yaxshi ko‘rgan qo‘shiq yoki she’rni muallif hayoti bilan bog‘lab 3 gapda izohlang.', time: 120 },
      { task: 'Bobur g‘azalining bir baytini hozirgi tilda nasriy bayon qiling.', time: 90 },
    ],
  },

  /* ===================== 3. Go‘ro‘g‘li turkumi ===================== */
  {
    id: 'ad10-gorogli-turkum',
    source: 'I chorak • 3-dars • 12–13-betlar',
    title: 'O‘zbek xalq dostonlari. «Go‘ro‘g‘li» dostonlari turkumi',
    short: 'Baxshilar va dostonlar; «Go‘ro‘g‘li»ning g‘arbiy va sharqiy turkumlari; o‘zbekcha variantlar',
    theme: { emoji: '🐎', grad: 'from-amber-500 via-orange-600 to-red-700', border: 'border-orange-200', tag: 'Xalq og‘zaki ijodi • Turkum' },
    lesson: [
      {
        title: 'Xalq dostonlari',
        emoji: '🎻',
        text: 'Dostonlarda qahramonlarning hayoti, sarguzashtlari va kechinmalari bayon qilinadi. Ularni baxshilar («shoirlar» deb ham atalgan) do‘mbira jo‘rligida ijro etgan.',
        cards: [
          { e: '📜', t: 'Nasr', d: 'Voqealar bayoni odatda nasrda.' },
          { e: '🎶', t: 'Nazm', d: 'Dialoglar va ruhiy holat she’rda.' },
          { e: '🎤', t: 'Ijro', d: 'Baxshi musiqa bilan kuylaydi.' },
        ],
        reveal: [{ q: 'Xalq og‘zaki ijodi janrlarini eslang', a: 'Ertak, afsona, rivoyat, maqol, topishmoq, qo‘shiq, doston, latifa.' }],
      },
      {
        title: 'Ikki katta turkum',
        emoji: '🗺️',
        text: '«Go‘ro‘g‘li» turkumi Yaqin va O‘rta Sharq, Kavkaz va Markaziy Osiyoning turkiy va boshqa (arman, gruzin, kurd, fors) xalqlari orasida keng tarqalgan.',
        vs: {
          q: 'Qaysi qahramon sizga yaqinroq?',
          a: { t: 'G‘arbiy turkum: Ko‘ro‘g‘li', pts: ['Otasining ko‘zi o‘yilgani uchun qasos oladi', 'Chanlibelda qarorgoh quradi', 'Zolimlarga qarshi isyonkor'] },
          b: { t: 'Sharqiy turkum: Go‘ro‘g‘li', pts: ['«Go‘rda tug‘ilgan»', 'Chambil yurtini bunyod etadi', 'Vatanparvar, botirlarni tarbiyalagan murabbiy'] },
        },
      },
      {
        title: 'Tarix va afsona',
        emoji: '🏺',
        list: [
          'Ayrim manbalarga ko‘ra, g‘arbiy turkum XVII asr boshidagi Usmoniylar imperiyasidagi Jaloliylar qo‘zg‘oloni bilan bog‘liq: qo‘zg‘olonchilar orasida Ko‘ro‘g‘li taxallusli shoirning she’rlari mashhur bo‘lgan.',
          'Boshqa manbalarda Ko‘ro‘g‘li Eron hukmdori Abbos I ning zamondoshi sifatida tasvirlanadi.',
          'Ayrim tadqiqotchilar fikricha, dastlabki dostonlar XI–XII asrlardan XVII asrgacha shakllangan.',
        ],
      },
      {
        title: 'Sharqiy turkum: Go‘ro‘g‘li hayoti',
        emoji: '🌙',
        steps: [
          { e: '⚱️', t: 'Tug‘ilish', d: 'Onasi homilador holda vafot etadi; go‘rda o‘lik onadan farzand tug‘iladi.' },
          { e: '🏰', t: 'Chambil', d: 'Go‘ro‘g‘li Chambil yurtini bunyod etadi, elga xon bo‘ladi.' },
          { e: '🛡️', t: 'Qirq yigit', d: 'Asrandi o‘g‘illari, nevaralari va qirq bahodir yigit sarguzashtlari.' },
          { e: '⛰️', t: 'G‘oyib bo‘lish', d: 'Sulduzi tog‘ida g‘oyib bo‘ladi.' },
        ],
      },
      {
        title: 'O‘zbekcha variantlar',
        emoji: '📍',
        cards: [
          { e: '🏜️', t: 'Xorazm varianti', d: 'Tili, badiiy xususiyatlari va syujeti farq qiladi.' },
          { e: '🏔️', t: 'Boshqa hududlar varianti', d: 'Masalan, Po‘lkan shoir aytgan variant.' },
        ],
        mission: { t: 'Jamoalarda', d: 'Jadvalni to‘ldiring: «O‘zbek xalq dostonlariga xos xususiyatlar» va «Go‘ro‘g‘li turkumiga xos xususiyatlar» — har biriga 3 tadan.', sec: 300 },
      },
    ],
    pairs: [
      ['baxshi', 'doston ijrochisi'],
      ['Ko‘ro‘g‘li', 'g‘arbiy turkum qahramoni'],
      ['Go‘ro‘g‘li', '«go‘rda tug‘ilgan»'],
      ['Chanlibel', 'Ko‘ro‘g‘li qarorgohi'],
      ['Chambil', 'Go‘ro‘g‘li bunyod etgan yurt'],
      ['Sulduzi tog‘i', 'Go‘ro‘g‘li g‘oyib bo‘lgan joy'],
      ['qirq yigit', 'Go‘ro‘g‘li bahodirlari'],
      ['Jaloliylar qo‘zg‘oloni', 'XVII asr, Usmoniylar'],
    ],
    quiz: [
      { q: '«Go‘ro‘g‘li» so‘zining ma’nosi?', options: ['go‘rda tug‘ilgan', 'tog‘da o‘sgan', 'ko‘r o‘g‘li', 'otliq botir'], answer: 0 },
      { q: 'G‘arbiy turkumda Ko‘ro‘g‘li nega qasos oladi?', options: ['otasining ko‘zi o‘yilgani uchun', 'yurti talangani uchun', 'oti o‘g‘irlangani uchun', 'onasi o‘ldirilgani uchun'], answer: 0 },
      { q: 'Sharqiy turkumda Go‘ro‘g‘li qaysi yurtni bunyod etadi?', options: ['Chambil', 'Chanlibel', 'Qo‘ng‘irot', 'Zargar'], answer: 0 },
      { q: 'Dostonlarda voqealar bayoni odatda qanday shaklda?', options: ['nasrda', 'faqat she’rda', 'dramada', 'xatda'], answer: 0 },
      { q: 'Go‘ro‘g‘li qayerda g‘oyib bo‘ladi?', options: ['Sulduzi tog‘ida', 'Asqar tog‘da', 'Kavkazda', 'Orol bo‘yida'], answer: 0 },
      { q: 'Go‘ro‘g‘lining nechta bahodir yigiti bor?', options: ['qirq', 'yetti', 'o‘n', 'yuz'], answer: 0 },
      { q: 'O‘zbekcha variantlar nechta guruhga bo‘linadi?', options: ['ikki', 'bir', 'besh', 'o‘n'], answer: 0 },
    ],
    sort: {
      categories: ['G‘arbiy turkum', 'Sharqiy turkum'],
      items: [
        { text: 'Ko‘ro‘g‘li', cat: 0 }, { text: 'Go‘ro‘g‘li', cat: 1 },
        { text: 'Chanlibel', cat: 0 }, { text: 'Chambil', cat: 1 },
        { text: 'otasi uchun qasos', cat: 0 }, { text: 'go‘rda tug‘ilish', cat: 1 },
        { text: 'Kavkaz, Yaqin Sharq', cat: 0 }, { text: 'Markaziy Osiyo', cat: 1 },
      ],
    },
    qa: [
      { q: 'Doston qanday ijro etilgan?', a: 'Baxshilar do‘mbira jo‘rligida, nasr va nazm aralash aytgan.' },
      { q: 'G‘arbiy va sharqiy turkum qahramonlari farqi?', a: 'Ko‘ro‘g‘li — qasoskor, isyonkor; Go‘ro‘g‘li — go‘rda tug‘ilgan vatanparvar, yurt bunyodkori va murabbiy.' },
      { q: 'Dostonlar qaysi davrda shakllangan (taxminan)?', a: 'XI–XII asrlardan XVII asrgacha.' },
      { q: 'Dostonlar millat tarixini o‘rganishda nega muhim?', a: 'Ularda xalqning turmush tarzi, urf-odatlari, tafakkuri va tarixi aks etadi.' },
      { q: 'O‘zbekcha variantlar qanday guruhlanadi?', a: 'Xorazm varianti va O‘zbekistonning boshqa hududlaridagi variantlar.' },
    ],
    odd: [
      { items: ['Chambil', 'Sulduzi tog‘i', 'qirq yigit', 'Boychibor'], answer: 3, why: 'Boychibor — Alpomishning oti.' },
      { items: ['arman', 'gruzin', 'kurd', 'yapon'], answer: 3, why: 'Qolganlari orasida «Go‘ro‘g‘li» tarqalgan xalqlar.' },
      { items: ['ertak', 'doston', 'maqol', 'roman'], answer: 3, why: 'Roman — yozma adabiyot janri.' },
    ],
    debate: [
      { claim: 'Xalq dostonlari bugungi yoshlar uchun ham kerak.', pro: 'Ularda mardlik, vatanparvarlik, sadoqat saboqlari bor.', con: 'Bugun ularni tushunish qiyin: til eskirgan, voqealar uzun.' },
      { claim: 'Ko‘ro‘g‘li — Go‘ro‘g‘lidan ko‘ra kuchliroq qahramon.', pro: 'U zulmga qarshi ochiq kurashadi.', con: 'Go‘ro‘g‘li yurt quradi va qirq botirni tarbiyalaydi.' },
    ],
    creative: [
      { task: 'Bugungi kunning «baxshisi» kim bo‘lishi mumkin? Bir gapda javob bering.', time: 60 },
      { task: 'Go‘ro‘g‘li haqida 4 misrali «baxshiyona» she’r to‘qing.', time: 150 },
      { task: 'O‘zingiz bilgan boshqa xalq qahramonini Go‘ro‘g‘li bilan 2 belgisi bo‘yicha solishtiring.', time: 90 },
    ],
  },

  /* ===================== 4. Go‘ro‘g‘lining tug‘ilishi ===================== */
  {
    id: 'ad10-gorogli-tugilishi',
    source: 'I chorak • 4-dars • 14–22-betlar',
    title: '«Go‘ro‘g‘lining tug‘ilishi» dostonidan parcha',
    short: 'Po‘lkan shoir varianti: Ravshanbek va Bibi Hilol, go‘rda tug‘ilgan bola, baytal, Rustambek va Xizr',
    theme: { emoji: '🌙', grad: 'from-gray-900 via-indigo-800 to-amber-500', border: 'border-indigo-200', tag: 'Doston • Po‘lkan varianti' },
    lesson: [
      {
        title: 'Variant haqida',
        emoji: '🎙️',
        text: 'Darslikdagi parcha Muhammadqul Jomrot o‘g‘li Po‘lkan aytgan variantdan qisqartirib olingan. Voqealar Yovmit, Taka turkman, Mari va Zargar yurtlarida kechadi.',
        cards: [
          { e: '👑', t: 'Odilxon', d: 'Yovmit podshosi' },
          { e: '🐎', t: 'To‘liboy sinchi', d: 'Otlarni biluvchi, Bibi Oyshaga uylanadi' },
          { e: '👦', t: 'Ravshanbek', d: 'Ularning o‘g‘li, Go‘ro‘g‘lining otasi' },
          { e: '⚔️', t: 'Shohdorxon', d: 'Zargar podshosi' },
          { e: '🌸', t: 'Bibi Hilol', d: 'Gajdumbekning singlisi, Go‘ro‘g‘lining onasi' },
        ],
      },
      {
        title: 'Voqealar ketma-ketligi',
        emoji: '🧭',
        steps: [
          { e: '⚔️', t: 'Urush', d: 'Shohdorxon Yovmitga qo‘shin tortadi; Ravshanbek bolalar bilan Asqar tog‘da asir tushadi.' },
          { e: '📦', t: 'Sandiq', d: 'Hamza Ravshanni sandiqqa yashirib, o‘g‘il qilmoqchi bo‘ladi; Gajdumbek va Bibi Hilol ham asir.' },
          { e: '💬', t: 'Uchrashuv', d: 'Hiloloy sakkiz qavatli imoratdan Ravshanbekni ko‘rib, she’r bilan so‘z qotadi.' },
          { e: '💍', t: 'Nikoh', d: 'Hamza Ravshanni qul bozoriga soladi; Gajdumbek uni sotib olib, singlisini nikohlab beradi.' },
          { e: '⚱️', t: 'Bibi Hilol vafoti', d: 'Shohdorxon uni o‘ldirmoqchi bo‘ladi; Bibi Hilol Xudodan o‘lim tilab, jon beradi.' },
        ],
      },
      {
        title: 'Go‘rda tug‘ilgan bola',
        emoji: '✨',
        text: 'Bibi Hilol o‘lganidan uch oy, to‘qqiz kun, to‘qqiz soat, to‘qqiz daqiqa o‘tib go‘rda o‘g‘il tug‘iladi. Bolaning yuzi nuridan go‘r yorishadi. Azizlar unga «Go‘ro‘g‘li» deb ot qo‘yadi, qirq chiltanlar suyadi, Xizr «farzandim» deydi.',
        poem: {
          lines: [
            'Bachaning yuzining oydinlig‘iga',
            'Barq urib go‘r yop-yorug‘ bo‘ladi.',
          ],
          author: '«Go‘ro‘g‘lining tug‘ilishi»',
        },
        reveal: [{ q: 'Bu tasvirda xalqning qanday orzusi bor?', a: 'O‘limdan ham kuchli hayot, adolat uchun tug‘iladigan qahramon, ilohiy homiylik orzusi.' }],
      },
      {
        title: 'Baytal, yilqichilar va Rustambek',
        emoji: '🐴',
        list: [
          'Go‘rda chiroq o‘chib, ona suti tugagach, Xizr go‘rni teshadi; bola quyosh nuriga qo‘l cho‘zib tashqariga chiqadi.',
          'Xizr bolasi o‘lgan baytalni olib keladi — baytal bolani emizadi.',
          'Yilqichilar bolani «arvoh» deb qo‘rqib, kasal bo‘lib qolishadi.',
          'Rustambek go‘r yoniga egar, oshiq, qo‘g‘irchoq va ro‘mol qo‘yib, bolaning o‘g‘il ekanini bilib oladi.',
          'Bibi Hilol arvohi o‘g‘lini «tutingan tog‘asi» Rustambekka topshiradi.',
        ],
      },
      {
        title: 'Ota yurtiga',
        emoji: '🛤️',
        text: 'Go‘ro‘g‘li yetti yoshga to‘lganda Xizr uning tushiga onasi ovozida kirib, Yovmit yurtiga ketishni buyuradi. Rustambek urug‘-ajdodini aytib, yarim kechada uni yo‘lga kuzatadi.',
        mission: { t: 'Jamoalarda', d: 'Har jamoa dostondagi bitta «ajoyib» (fantastik) epizodni tanlab, u qanday xalq e’tiqodi yoki orzusini aks ettirishini 2 gapda tushuntiradi.', sec: 300 },
      },
    ],
    pairs: [
      ['Odilxon', 'Yovmit podshosi'],
      ['Shohdorxon', 'Zargar podshosi'],
      ['To‘liboy sinchi', 'otlarni biluvchi'],
      ['Ravshanbek', 'Go‘ro‘g‘lining otasi'],
      ['Bibi Hilol', 'Go‘ro‘g‘lining onasi'],
      ['Rustambek', 'tutingan tog‘a'],
      ['Xizr', 'bolaning homiysi'],
      ['baytal', 'urg‘ochi ot'],
    ],
    quiz: [
      { q: 'Darslikdagi parcha kimning variantidan olingan?', options: ['Po‘lkan shoir', 'Fozil Yo‘ldosh o‘g‘li', 'Ergash Jumanbulbul o‘g‘li', 'Islom shoir'], answer: 0 },
      { q: 'Ravshanbekni sandiqqa yashirgan kim?', options: ['Hamza', 'Gajdumbek', 'Rustambek', 'Shohdorxon'], answer: 0 },
      { q: 'Go‘ro‘g‘lini kim emizadi?', options: ['bolasi o‘lgan baytal', 'Xizr', 'Rustambekning xotini', 'bir sigir'], answer: 0 },
      { q: 'Yilqichilar bolani kim deb o‘ylashadi?', options: ['arvoh', 'farishta', 'dev', 'podsho'], answer: 0 },
      { q: 'Rustambek bolaning o‘g‘il ekanini qanday bildi?', options: ['egar va oshiqni tanlagani', 'ovozidan', 'kiyimidan', 'tushidan'], answer: 0 },
      { q: 'Go‘ro‘g‘li necha yoshda ota yurtiga yo‘l oladi?', options: ['yetti', 'uch', 'o‘n besh', 'qirq'], answer: 0 },
      { q: 'Go‘ro‘g‘lining otasining yurti?', options: ['Yovmit', 'Zargar', 'Mari', 'Chambil'], answer: 0 },
    ],
    sort: {
      categories: ['Real hayotiy voqea', 'Fantastik (afsonaviy) voqea'],
      items: [
        { text: 'qo‘shin tortish', cat: 0 }, { text: 'go‘rda tug‘ilish', cat: 1 },
        { text: 'qul bozori', cat: 0 }, { text: 'arvohning gapirishi', cat: 1 },
        { text: 'nikoh to‘yi', cat: 0 }, { text: 'Xizrning sherni urishi', cat: 1 },
        { text: 'yilqichilarning ishi', cat: 0 }, { text: 'qirq chiltanlarning kelishi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Doston voqealarini tartiblang',
        items: [
          'Shohdorxon qo‘shini Asqar tog‘da bolalarni asir oladi',
          'Hamza Ravshanbekni sandiqqa yashiradi',
          'Hiloloy Ravshanbekni ko‘rib, so‘z qotadi',
          'Gajdumbek Ravshanni sotib olib, singlisini nikohlaydi',
          'Bibi Hilol vafot etadi',
          'Go‘rda Go‘ro‘g‘li tug‘iladi',
          'Rustambek Go‘ro‘g‘lini uyiga olib ketadi',
        ],
      },
    ],
    qa: [
      { q: 'Doston nega urush bilan boshlanadi?', a: 'Qahramonning tug‘ilishiga sabab bo‘lgan voqealar — asirlik va ayriliq — urushdan boshlanadi; bu epik ko‘lam beradi.' },
      { q: '«Endi so‘zni ...dan eshiting» jumlalari nimaga xizmat qiladi?', a: 'Baxshi bir voqeadan ikkinchisiga o‘tadi, tinglovchi diqqatini boshqaradi.' },
      { q: 'Bibi Hilol portreti qanday?', a: 'Mubolag‘ali, an’anaviy: hur tal’atli, maloyika kelbatli, shirin so‘zli, jodu ko‘zli.' },
      { q: 'Rustambek nega bolani olishga jur’at qildi?', a: '«Musofir bo‘lib o‘lgandan jiyanimning qo‘lida o‘lganim yaxshi» deb qaror qildi.' },
      { q: 'Go‘ro‘g‘lining tug‘ilishida qanday raqamlar takrorlanadi?', a: '3, 9, 40: uch oy, to‘qqiz kun, qirq chiltan.' },
    ],
    odd: [
      { items: ['Odilxon', 'Shohdorxon', 'Qovishtixon', 'Boysari'], answer: 3, why: 'Boysari — «Alpomish» qahramoni.' },
      { items: ['egar', 'oshiq', 'qo‘g‘irchoq', 'qilich'], answer: 3, why: 'Rustambek go‘r yoniga qilich qo‘ymagan.' },
      { items: ['Xizr', 'qirq chiltan', 'abdallar', 'Hamza'], answer: 3, why: 'Hamza — oddiy odam; qolganlari afsonaviy homiylar.' },
    ],
    debate: [
      { claim: 'Rustambek — dostondagi eng olijanob qahramon.', pro: 'U qo‘rquvni yengib, yetimni bag‘riga oladi va ota yurtiga kuzatadi.', con: 'U avval Gajdumbek mol-mulkiga ega bo‘lib, o‘zini o‘ylagan.' },
      { claim: 'Fantastik epizodlarsiz doston qiziq bo‘lmasdi.', pro: 'Ajoyib voqealar tinglovchini sehrlaydi.', con: 'Asosiy kuch — insoniy tuyg‘ular: mehr, sadoqat, vatan sog‘inchi.' },
    ],
    creative: [
      { task: 'Go‘ro‘g‘lining go‘rdan chiqib quyoshni birinchi ko‘rgan lahzasini 3 gapda tasvirlang.', time: 120 },
      { task: 'Rustambek o‘rnida Go‘ro‘g‘liga yo‘l oldidan qanday nasihat qilardingiz? 2 gap.', time: 90 },
      { task: 'Hiloloyning Ravshanbekka aytgan so‘zlariga javoban 2 misra she’r to‘qing.', time: 120 },
    ],
  },

  /* ===================== 5. Dostonlarga xos xususiyatlar ===================== */
  {
    id: 'ad10-gorogli-xususiyat',
    source: 'I chorak • 5-dars • 12–22-betlar',
    title: '«Go‘ro‘g‘li» turkumi misolida dostonlarga xos xususiyatlarni umumlashtirish',
    short: 'Nasr va nazm, baxshiyona formulalar, mubolag‘a, raqamlar ramzi, homiylar va epik qahramon',
    theme: { emoji: '🎶', grad: 'from-orange-600 via-amber-600 to-yellow-400', border: 'border-amber-200', tag: 'Doston poetikasi' },
    lesson: [
      {
        title: 'Doston poetikasi',
        emoji: '🧩',
        cards: [
          { e: '📜', t: 'Nasr + nazm', d: 'Voqea — nasrda, kechinma va dialog — she’rda.' },
          { e: '🔁', t: 'Formulalar', d: '«Endi so‘zni ...dan eshiting», «bir so‘z dedi», «Alqissa».' },
          { e: '🔭', t: 'Mubolag‘a', d: '«Ajal yomg‘iri yog‘di», «yer tebrandi».' },
          { e: '🔢', t: 'Ramziy sonlar', d: '3, 7, 9, 40: uch oy, to‘qqiz kun, qirq chiltan.' },
          { e: '🕊️', t: 'Homiylar', d: 'Xizr, qirq chiltan, abdallar.' },
          { e: '🦅', t: 'Epik qahramon', d: 'G‘ayrioddiy tug‘ilish, kuch, el uchun kurash.' },
        ],
      },
      {
        title: 'Baxshi formulalari',
        emoji: '🗣️',
        reveal: [
          { q: '«Ana endi gapni Zargar degan shahardan eshiting»', a: 'Voqea joyini almashtirish, parallel syujetlarga o‘tish.' },
          { q: '«Shunda ... bir so‘z dedi»', a: 'Nasrdan she’riy qismga o‘tish belgisi.' },
          { q: '«Bularni bu turishda qo‘yib…»', a: 'Bir qahramondan ikkinchisiga o‘tish, tinglovchini kuttirib qo‘yish.' },
        ],
      },
      {
        title: 'Portret va mubolag‘a',
        emoji: '🎨',
        text: 'Bibi Hilol portreti xalq dostonlariga xos an’anaviy tasvir: hur tal’atli, maloyika kelbatli, shirin so‘zli, jodu ko‘zli, zulfi tol-tol. Ravshanbek uni ko‘rib «og‘zi angrayib, burni tangrayib» qoladi.',
        vs: {
          q: 'Doston portreti zamonaviy hikoyadagi portretdan nimasi bilan farq qiladi?',
          a: { t: 'Doston portreti', pts: ['An’anaviy, takrorlanuvchi iboralar', 'Mubolag‘a va o‘xshatish', 'Ideal go‘zallik'] },
          b: { t: 'Zamonaviy portret', pts: ['Individual belgilar', 'Ruhiy holat bilan bog‘liq', 'Real detallar'] },
        },
      },
      {
        title: 'Epik qahramon belgilari',
        emoji: '🛡️',
        steps: [
          { e: '✨', t: 'G‘ayrioddiy tug‘ilish', d: 'Go‘rda, o‘lik onadan.' },
          { e: '🕊️', t: 'Ilohiy homiylik', d: 'Xizr va qirq chiltan.' },
          { e: '💪', t: 'Erta ulg‘ayish', d: 'Uch yoshida go‘rlar ustida o‘ynaydi.' },
          { e: '🛤️', t: 'Safar', d: 'Yetti yoshida ota yurtiga yo‘l oladi.' },
          { e: '🏰', t: 'El uchun kurash', d: 'Chambil yurtini quradi, elga xon bo‘ladi.' },
        ],
        mission: { t: 'Jamoalarda', d: 'Jamoa «Go‘ro‘g‘li» va «Alpomish» qahramonlarida umumiy bo‘lgan 3 ta epik belgi topadi.', sec: 300 },
      },
    ],
    pairs: [
      ['formula', '«Endi so‘zni ...dan eshiting»'],
      ['mubolag‘a', 'bo‘rttirib tasvirlash'],
      ['ramziy son', '3, 7, 9, 40'],
      ['homiy', 'Xizr'],
      ['nasr', 'voqealar bayoni'],
      ['nazm', 'kechinma va dialog'],
      ['«Alqissa»', 'yakunlovchi formula'],
      ['epik qahramon', 'el uchun kurashuvchi botir'],
    ],
    quiz: [
      { q: 'Dostonlarda kechinmalar qanday ifodalanadi?', options: ['she’rda', 'faqat nasrda', 'sahnada', 'xatda'], answer: 0 },
      { q: '«Endi so‘zni ...dan eshiting» nimaga xizmat qiladi?', options: ['voqeadan voqeaga o‘tish', 'xulosa', 'sarlavha', 'tanishtiruv'], answer: 0 },
      { q: 'Qaysi biri mubolag‘a?', options: ['Ajal yomg‘iri yog‘di', 'Kun botdi', 'U uyga keldi', 'Ot yugurdi'], answer: 0 },
      { q: 'Dostonlarda tez-tez uchraydigan ramziy son?', options: ['40', '12', '5', '100'], answer: 0 },
      { q: 'Go‘ro‘g‘lining homiysi kim?', options: ['Xizr', 'Hamza', 'Shohdorxon', 'Qovishtixon'], answer: 0 },
      { q: 'Epik qahramonning birinchi belgisi?', options: ['g‘ayrioddiy tug‘ilish', 'boylik', 'kasallik', 'qo‘rqoqlik'], answer: 0 },
      { q: 'Doston portreti qanday?', options: ['an’anaviy, mubolag‘ali', 'faqat realistik', 'kulgili', 'yo‘q'], answer: 0 },
    ],
    sort: {
      categories: ['Doston poetikasi', 'Doston uchun xos emas'],
      items: [
        { text: 'nasr va nazm aralash', cat: 0 }, { text: 'faqat ilmiy uslub', cat: 1 },
        { text: 'baxshi formulalari', cat: 0 }, { text: 'izohli lug‘at', cat: 1 },
        { text: 'ramziy sonlar', cat: 0 }, { text: 'statistik jadval', cat: 1 },
        { text: 'ilohiy homiylar', cat: 0 }, { text: 'gazeta sarlavhasi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xalq dostonlarining 3 asosiy xususiyati?', a: 'Nasr va nazm uyg‘unligi, baxshiyona formulalar, mubolag‘a va ramziy sonlar.' },
      { q: 'Nega dostonda Xizr kabi homiylar bor?', a: 'Xalq e’tiqodicha, adolatli qahramonni ilohiy kuchlar asraydi.' },
      { q: 'Ramziy sonlar nimani bildiradi?', a: 'Muqaddaslik, to‘liqlik, sinov muddatini.' },
      { q: 'Doston nega og‘izdan og‘izga o‘tib o‘zgaradi?', a: 'Har bir baxshi o‘z mahorati, hududi tili va tinglovchiga moslab aytadi.' },
      { q: 'Epik qahramonning hayot yo‘li qanday bosqichlardan iborat?', a: 'G‘ayrioddiy tug‘ilish, homiylik, erta ulg‘ayish, safar, el uchun kurash.' },
    ],
    odd: [
      { items: ['3', '9', '40', '13'], answer: 3, why: 'Qolganlari dostondagi ramziy sonlar.' },
      { items: ['Xizr', 'qirq chiltan', 'abdal', 'Gajdumbek'], answer: 3, why: 'Gajdumbek oddiy inson.' },
      { items: ['formula', 'mubolag‘a', 'nazm', 'jadval'], answer: 3, why: 'Jadval doston unsuri emas.' },
    ],
    debate: [
      { claim: 'Baxshi formulalari dostonni zerikarli qiladi.', pro: 'Takrorlar ortiqcha cho‘ziladi.', con: 'Ular tinglovchiga yo‘l ko‘rsatadi va ritm beradi.' },
      { claim: 'Mubolag‘asiz qahramonlik dostoni bo‘lmaydi.', pro: 'Qahramonlik bo‘rttirilgan tasvir talab qiladi.', con: 'Insoniy, real tasvir ham kuchli ta’sir qiladi.' },
    ],
    creative: [
      { task: 'Bugungi bir voqeani baxshi formulasi bilan boshlang: «Endi so‘zni ... dan eshiting».', time: 60 },
      { task: 'Sinfdoshingiz portretini doston uslubida 2 gapda yarating (hurmat bilan!).', time: 120 },
      { task: 'Bir mubolag‘ali gap tuzing: masalan, futbolchi yoki sportchi haqida.', time: 60 },
    ],
  },

  /* ===================== 6. Xorazm varianti ===================== */
  {
    id: 'ad10-gorogli-xorazm',
    source: 'I chorak • 6-dars • 23–25-betlar',
    title: '«Go‘ro‘g‘lining tug‘ilishi» dostonining Xorazm variantidan',
    short: 'Jig‘olibek va uch o‘g‘il, echki emizgan bola, sirishli egar, «Ravshan»mi yoki «Go‘ro‘g‘li»?',
    theme: { emoji: '🏜️', grad: 'from-amber-700 via-orange-500 to-yellow-300', border: 'border-amber-200', tag: 'Doston • Xorazm varianti' },
    lesson: [
      {
        title: 'Xorazm shevasida',
        emoji: '🗣️',
        text: 'Bu variant Urganch davlat universiteti nashridan (2004) olingan va Xorazm shevasida yozib olingan. Notanish so‘zlarni kontekstdan tushunishga harakat qiling.',
        table: {
          head: ['Shevada', 'Adabiy tilda'],
          rows: [
            ['do‘radi', 'tug‘ildi'],
            ['ulli', 'katta'],
            ['od', 'ot (ism)'],
            ['go‘z', 'ko‘z'],
            ['gechi', 'echki'],
            ['dadi', 'dedi'],
            ['galavardi', 'kelaverdi'],
          ],
        },
        note: 'Ma’nolar kontekstdan taxminiy berildi.',
      },
      {
        title: 'Jig‘olibek va uch o‘g‘il',
        emoji: '👴',
        cards: [
          { e: '💰', t: 'Ganjimbek', d: 'Katta o‘g‘il — dunyoparast.' },
          { e: '😶', t: 'Mo‘minbek', d: 'O‘rtancha — beozor, salav (sodda).' },
          { e: '🔥', t: 'Odibek', d: 'Kenja — qiziqqon, chopqir; yurt unga topshiriladi.' },
        ],
        reveal: [{ q: 'Nega Jig‘olibek yurtni kenja o‘g‘liga topshirdi?', a: 'Katta o‘g‘il mol-dunyoga o‘ch, o‘rtanchasi bo‘shang; kenjasining g‘ayrati va chaqqonligi yurt boshqarishga yaraydi, deb o‘yladi. Odibek taxtga o‘tirgach, yoshlikdagi sho‘xliklarini tashladi.' }],
      },
      {
        title: 'Go‘rdagi bola',
        emoji: '🐐',
        steps: [
          { e: '⚱️', t: 'Judolik', d: 'Odibek vafot etadi, ko‘p o‘tmay xotini ham homilador holda vafot etadi.' },
          { e: '🐐', t: 'Echki', d: 'Echkilardan biri kunduzi mozorga borib, go‘rdagi bolani emizadi.' },
          { e: '🦴', t: 'Oshiq va qurjoq', d: 'Bola oshiqni o‘ynaydi — o‘g‘il ekani ma’lum bo‘ladi.' },
          { e: '🐎', t: 'Sirishli egar', d: 'Egarga sirish surtiladi; bola minib yopishib qoladi va qo‘lga olinadi.' },
          { e: '🎉', t: 'To‘y', d: 'Jig‘olibek elga to‘y beradi.' },
        ],
      },
      {
        title: 'Ism: Ravshanmi yoki Go‘ro‘g‘li?',
        emoji: '🏷️',
        text: 'Katxudolar bolaga «qorong‘ilikdan yorug‘likka chiqdi» deb Ravshan ism qo‘yadi. Ammo xalq uni «go‘rda tug‘ilgan» — Go‘ro‘g‘li deb atay boshlaydi va keyin Ravshan desa, hech kim tanimaydigan bo‘ladi.',
        reveal: [{ q: 'Bu epizod nimani ko‘rsatadi?', a: 'Xalq nomini xalq beradi: qahramon taqdiri ism ichiga joylanadi.' }],
      },
      {
        title: 'Sho‘x Go‘ro‘g‘li',
        emoji: '😄',
        text: 'Xorazm variantida Go‘ro‘g‘li juda sho‘x, tinim bilmas bola: ko‘prik ustida ot hurkitadi, eshaklarning dumiga jang‘al bog‘laydi, tengdoshlari bilan kurash tushadi.',
        mission: { t: 'Jamoalarda', d: 'Har jamoa bitta sheva so‘zini adabiy tilga o‘girib, uni gapda ishlatadi; qolganlar topadi.', sec: 240 },
      },
    ],
    pairs: [
      ['Jig‘olibek', 'Chamlibel begi'],
      ['Ganjimbek', 'dunyoparast katta o‘g‘il'],
      ['Mo‘minbek', 'sodda o‘rtancha o‘g‘il'],
      ['Odibek', 'Go‘ro‘g‘lining otasi (Xorazm varianti)'],
      ['gechi', 'echki'],
      ['sirish', 'yopishqoq yelim'],
      ['Ravshan', '«qorong‘ilikdan yorug‘likka»'],
      ['katxudo', 'el kattasi'],
    ],
    quiz: [
      { q: 'Xorazm variantida Go‘ro‘g‘lini kim emizadi?', options: ['echki', 'baytal', 'sigir', 'tuya'], answer: 0 },
      { q: 'Bolani qanday qo‘lga olishadi?', options: ['sirish surtilgan egar bilan', 'tuzoq bilan', 'arqon bilan', 'qafas bilan'], answer: 0 },
      { q: 'Jig‘olibek yurtni kimga topshiradi?', options: ['kenja o‘g‘li Odibekka', 'Ganjimbekka', 'Mo‘minbekka', 'Go‘ro‘g‘liga'], answer: 0 },
      { q: 'Katxudolar bolaga qanday ism qo‘yadi?', options: ['Ravshan', 'Rustam', 'Ahmad', 'Hasan'], answer: 0 },
      { q: '«Gechi» so‘zining ma’nosi?', options: ['echki', 'kecha', 'kechik', 'kechir'], answer: 0 },
      { q: 'Ganjimbek qanday odam?', options: ['dunyoparast', 'qo‘rqoq', 'shoir', 'kasal'], answer: 0 },
      { q: 'Xorazm varianti qanday tilda yozib olingan?', options: ['Xorazm shevasida', 'fors tilida', 'adabiy tilda', 'arab tilida'], answer: 0 },
    ],
    sort: {
      categories: ['Sheva so‘zi', 'Adabiy til'],
      items: [
        { text: 'do‘radi', cat: 0 }, { text: 'tug‘ildi', cat: 1 },
        { text: 'gechi', cat: 0 }, { text: 'echki', cat: 1 },
        { text: 'go‘z', cat: 0 }, { text: 'ko‘z', cat: 1 },
        { text: 'dadi', cat: 0 }, { text: 'dedi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Xorazm varianti voqealari',
        items: [
          'Jig‘olibek yurtni kenja o‘g‘li Odibekka topshiradi',
          'Odibek va xotini vafot etadi',
          'Echki mozordagi bolani emizadi',
          'Bola oshiqni o‘ynab, o‘g‘il ekani bilinadi',
          'Sirishli egar bilan bola qo‘lga olinadi',
          'Elga to‘y berilib, bolaga ism qo‘yiladi',
        ],
      },
    ],
    qa: [
      { q: 'Jig‘olibekning o‘g‘illari qanday farq qiladi?', a: 'Ganjimbek — dunyoparast, Mo‘minbek — sodda, Odibek — qiziqqon va chaqqon.' },
      { q: 'Bolaning o‘g‘il ekani qanday aniqlanadi?', a: 'Mozor yoniga oshiq va qurjoq qo‘yiladi; bola oshiqni o‘ynaydi.' },
      { q: 'Nega xalq bolani Go‘ro‘g‘li deb atadi?', a: 'Chunki u go‘rda tug‘ilgan; ism uning taqdirini bildiradi.' },
      { q: 'Xorazm variantida Go‘ro‘g‘li xarakteri qanday?', a: 'Juda sho‘x, tinim bilmas, ko‘pchilikni bezor qiladigan bola.' },
      { q: 'Sirishli egar epizodida xalqning qanday xususiyati aks etgan?', a: 'Topqirlik, maslahat bilan ish qilish, kattalar donoligi.' },
    ],
    odd: [
      { items: ['Ganjimbek', 'Mo‘minbek', 'Odibek', 'Ravshanbek'], answer: 3, why: 'Qolganlari Jig‘olibekning o‘g‘illari.' },
      { items: ['gechi', 'go‘z', 'dadi', 'echki'], answer: 3, why: 'Echki — adabiy til so‘zi.' },
      { items: ['egar', 'sirish', 'oshiq', 'sandiq'], answer: 3, why: 'Sandiq Po‘lkan variantida (Hamza); qolganlari Xorazm variantida.' },
    ],
    debate: [
      { claim: 'Jig‘olibek yurtni kenja o‘g‘liga to‘g‘ri topshirgan.', pro: 'Odibek g‘ayratli, taxtga o‘tirgach o‘zgardi.', con: 'Katta o‘g‘ilni chetlatish oilada nizo keltiradi.' },
      { claim: 'Sheva so‘zlari dostonni boyitadi.', pro: 'Mahalliy ruh va jonli nutqni beradi.', con: 'Boshqa hudud o‘quvchisiga tushunish qiyin.' },
    ],
    creative: [
      { task: 'Bir gapni Xorazm shevasidagi so‘zlar bilan aytib ko‘ring (darsdagi jadvaldan foydalaning).', time: 90 },
      { task: 'Sho‘x Go‘ro‘g‘lining bitta yangi «qilig‘i»ni o‘ylab toping va 2 gapda tasvirlang.', time: 90 },
      { task: 'Bolaga ism qo‘yish marosimida oqsoqol nutqini 3 gapda yozing.', time: 120 },
    ],
  },

  /* ===================== 7. Variantlarni solishtirish ===================== */
  {
    id: 'ad10-gorogli-qiyos',
    source: 'I chorak • 7-dars • 14–25-betlar',
    title: '«Go‘ro‘g‘lining tug‘ilishi» dostoni variantlarini solishtirish',
    short: 'Po‘lkan va Xorazm variantlarida nasl-nasab, tug‘ilish, xarakter, til va e’tiqodlar',
    theme: { emoji: '⚖️', grad: 'from-red-800 via-orange-600 to-amber-400', border: 'border-orange-200', tag: 'Qiyosiy tahlil' },
    lesson: [
      {
        title: 'Ikki variant — bitta qahramon',
        emoji: '🔀',
        table: {
          head: ['Belgi', 'Po‘lkan varianti', 'Xorazm varianti'],
          rows: [
            ['Otasi', 'Ravshanbek', 'Odibek'],
            ['Onasi', 'Bibi Hilol', 'Odibekning xotini (ismi aytilmaydi)'],
            ['Tarbiyachi', 'tutingan tog‘a Rustambek', 'bobosi Jig‘olibek'],
            ['Emizgan jonivor', 'baytal', 'echki'],
            ['Homiylar', 'Xizr, qirq chiltan, Bibi Hilol arvohi', 'pir va Xudo karomati (umumiy)'],
            ['Qo‘lga olish', 'go‘rga kirish yo‘lini to‘sish', 'sirishli egar'],
            ['Xarakter', 'mehrli, yig‘loqi, ona sog‘inchi', 'sho‘x, tinim bilmas'],
          ],
        },
        note: 'Jadval darslikdagi parchalar asosida; to‘liq dostonda farqlar ko‘proq.',
      },
      {
        title: 'Nega farq bor?',
        emoji: '🤔',
        cards: [
          { e: '🎤', t: 'Ijrochi', d: 'Har baxshi o‘z mahorati va tinglovchisiga moslab aytadi.' },
          { e: '🗺️', t: 'Hudud', d: 'Xorazmning tili, urf-odati, turkmanlar bilan yaqinligi.' },
          { e: '⏳', t: 'Zamon', d: 'Asrlar davomida og‘izdan og‘izga o‘tib o‘zgargan.' },
        ],
      },
      {
        title: 'Umumiylik',
        emoji: '🤝',
        list: [
          'Ikkalasida ham bola go‘rda, o‘lik onadan tug‘iladi.',
          'Ikkalasida ham jonivor bolani emizadi.',
          'Ikkalasida ham bolaning jinsi oshiq va qo‘g‘irchoq bilan aniqlanadi.',
          'Ikkalasida ham egar muhim detal.',
          'Ikkalasida ham ism taqdirni bildiradi: Go‘ro‘g‘li.',
        ],
        reveal: [{ q: 'Bu umumiylik nimani ko‘rsatadi?', a: 'Turli hududlardagi variantlarning asosi — bitta qadimgi afsona va xalqning umumiy e’tiqodlari.' }],
      },
      {
        title: 'Muhokama (darslik savollari)',
        emoji: '💬',
        reveal: [
          { q: 'Xorazm variantida qaysi epizodlar yo‘q?', a: 'Go‘rdagi chiroq, quyosh nuri, Xizrning sherni urishi, Bibi Hilol arvohining gapirishi, Go‘ro‘g‘lining yig‘lab ona bilan xayrlashuvi.' },
          { q: 'Bu epizodlar mazmunga qanday ta’sir qiladi?', a: 'Po‘lkan variantida ilohiy homiylik va ona mehri kuchliroq, voqea fojiaviyroq va sehrliroq.' },
          { q: 'Tili qanday farq qiladi?', a: 'Xorazm varianti shevada, nasriy bayon ko‘proq; Po‘lkan variantida she’riy parchalar ko‘p.' },
        ],
        mission: { t: 'Ovoz berish', d: 'Qaysi variant ko‘proq yoqdi? Har o‘quvchi tanlovini bir dalil bilan aytadi.', sec: 300 },
      },
    ],
    pairs: [
      ['Po‘lkan varianti', 'baytal emizadi'],
      ['Xorazm varianti', 'echki emizadi'],
      ['Ravshanbek', 'Po‘lkan variantidagi ota'],
      ['Odibek', 'Xorazm variantidagi ota'],
      ['Rustambek', 'tutingan tog‘a'],
      ['Jig‘olibek', 'Xorazm variantidagi bobo'],
      ['sirishli egar', 'bolani tutish usuli'],
    ],
    quiz: [
      { q: 'Po‘lkan variantida bolani kim emizadi?', options: ['baytal', 'echki', 'sigir', 'ona bo‘ri'], answer: 0 },
      { q: 'Xorazm variantida Go‘ro‘g‘lining otasi?', options: ['Odibek', 'Ravshanbek', 'Rustambek', 'Gajdumbek'], answer: 0 },
      { q: 'Ikkala variantda umumiy detal?', options: ['oshiq va qo‘g‘irchoq', 'sandiq', 'qul bozori', 'sher'], answer: 0 },
      { q: 'Variantlar farqining bir sababi?', options: ['har baxshining o‘z ijrosi', 'kitob narxi', 'qog‘oz rangi', 'televizor'], answer: 0 },
      { q: 'Xorazm variantida qaysi epizod yo‘q?', options: ['Xizrning sherni urishi', 'egar', 'oshiq', 'to‘y'], answer: 0 },
      { q: 'Qaysi variantda she’riy parchalar ko‘proq?', options: ['Po‘lkan varianti', 'Xorazm varianti', 'teng', 'ikkalasida yo‘q'], answer: 0 },
      { q: 'Xorazm variantida Go‘ro‘g‘li qanday bola?', options: ['sho‘x, tinim bilmas', 'kasalmand', 'jim', 'qo‘rqoq'], answer: 0 },
    ],
    sort: {
      categories: ['Po‘lkan varianti', 'Xorazm varianti'],
      items: [
        { text: 'baytal', cat: 0 }, { text: 'echki', cat: 1 },
        { text: 'Rustambek', cat: 0 }, { text: 'Jig‘olibek', cat: 1 },
        { text: 'Bibi Hilol arvohi', cat: 0 }, { text: 'sirishli egar', cat: 1 },
        { text: 'Zargar shahri', cat: 0 }, { text: 'Chamlibel', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ikki variantdagi asosiy umumiylik?', a: 'Go‘rda tug‘ilish, jonivor emizishi, oshiq-qo‘g‘irchoq sinovi, Go‘ro‘g‘li ismi.' },
      { q: 'Asosiy farqlar?', a: 'Nasl-nasab, tarbiyachi, emizgan jonivor, homiylar, xarakter, til.' },
      { q: 'Nega xalq dostonlari variantlarga ega?', a: 'Ular og‘zaki yashaydi: har baxshi va hudud o‘zgartirish kiritadi.' },
      { q: 'Qaysi variantda ilohiy homiylik kuchli?', a: 'Po‘lkan variantida: Xizr, qirq chiltan, arvoh.' },
      { q: 'Variantlarni solishtirish nima beradi?', a: 'Xalqning umumiy va mahalliy tafakkurini, doston qanday o‘zgarganini ko‘rsatadi.' },
    ],
    odd: [
      { items: ['baytal', 'Rustambek', 'Zargar', 'sirishli egar'], answer: 3, why: 'Sirishli egar — Xorazm variantida.' },
      { items: ['echki', 'Odibek', 'Chamlibel', 'Xizr va sher'], answer: 3, why: 'Xizr va sher — Po‘lkan variantida.' },
      { items: ['ijrochi', 'hudud', 'zamon', 'qog‘oz'], answer: 3, why: 'Qolganlari variantlar farqining sabablari.' },
    ],
    debate: [
      { claim: 'Dostonning «asl» varianti bo‘lishi kerak.', pro: 'Bitta nusxa adashishning oldini oladi.', con: 'Og‘zaki ijodning boyligi — variantlarida.' },
      { claim: 'Po‘lkan varianti Xorazm variantidan badiiyroq.', pro: 'Unda she’r, ramz, fojiaviylik ko‘p.', con: 'Xorazm varianti jonli, sodda va xalqona.' },
    ],
    creative: [
      { task: 'O‘zingizning «uchinchi variant»ingizda Go‘ro‘g‘lini qaysi jonivor emizardi? Nega? 2 gap.', time: 90 },
      { task: 'Ikki variant qahramonlari uchrashib qolsa, nima deyishardi? 4 replikali dialog.', time: 150 },
      { task: 'Variantlar farqini bitta o‘xshatish bilan tushuntiring: «Variantlar — bu …».', time: 60 },
    ],
  },

  /* ===================== 8. 1-BSB ===================== */
  {
    id: 'ad10-bsb-1',
    source: 'I chorak • 8-dars • 1-BSB (50 ball)',
    title: '1-BSB. Taassurot yozish',
    short: '«Go‘ro‘g‘li» dostonidan olgan taassurotni yozish: tuzilma, iboralar va baholash mezoni',
    theme: { emoji: '✍️', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Bo‘lim summativ baholash' },
    lesson: [
      {
        title: 'Taassurot nima?',
        emoji: '💭',
        text: 'Taassurot — asar o‘quvchida qoldirgan his-tuyg‘u va fikrlarning yozma ifodasi. Unda «nima bo‘lgani» emas, «menga qanday ta’sir qilgani» muhim.',
        facts: [
          { n: '50', l: 'ball — maksimal' },
          { n: '150–200', l: 'so‘z (tavsiya)' },
          { n: '30', l: 'daqiqa' },
        ],
      },
      {
        title: 'Taassurot tuzilishi',
        emoji: '🏗️',
        steps: [
          { e: '🚪', t: 'Kirish', d: 'Asar nomi, ijrochi (Po‘lkan yoki Xorazm varianti) va birinchi tuyg‘u.' },
          { e: '🎬', t: 'Eng ta’sirli lavha', d: 'Qaysi epizod va nega? (Go‘rdan chiqish, ona bilan xayrlashuv…)' },
          { e: '🦸', t: 'Qahramonga munosabat', d: 'Go‘ro‘g‘li, Rustambek yoki Bibi Hilol haqida fikringiz.' },
          { e: '💡', t: 'Saboq', d: 'Dostondan o‘zingiz uchun nima oldingiz?' },
          { e: '🏁', t: 'Xulosa', d: 'Bir gaplik umumiy baho.' },
        ],
      },
      {
        title: 'Foydali iboralar',
        emoji: '🧰',
        cards: [
          { e: '❤️', t: 'Tuyg‘u', d: 'meni hayajonga soldi, yuragimni ezdi, beixtiyor jilmaydim' },
          { e: '🔎', t: 'Dalil', d: 'ayniqsa … lavhasi, … degan misralar' },
          { e: '🏁', t: 'Xulosa', d: 'shunday qilib, men uchun bu doston …' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Shaxsiy taassurot va samimiylik', '10'],
            ['Matndan dalil (lavha, misra)', '10'],
            ['Tuzilish: kirish, asosiy qism, xulosa', '10'],
            ['Uslub va so‘z boyligi', '10'],
            ['Imlo va tinish belgilari', '10'],
            ['Jami', '50'],
          ],
        },
        mission: { t: 'Taassurot', d: '«Go‘ro‘g‘lining tug‘ilishi» dostonidan olgan taassurotingizni yozing.', sec: 1800 },
      },
    ],
    pairs: [
      ['taassurot', 'asardan olingan tuyg‘u va fikr'],
      ['kirish', 'asar nomi va ilk tuyg‘u'],
      ['dalil', 'lavha yoki misra'],
      ['saboq', 'o‘zingiz uchun xulosa'],
      ['samimiylik', 'chin dildan yozish'],
      ['uslub', 'so‘z tanlash mahorati'],
      ['50', 'BSB maksimal bali'],
    ],
    quiz: [
      { q: 'Taassurotda eng muhim narsa?', options: ['asarning menga ta’siri', 'voqeani to‘liq qayta aytish', 'muallif tarjimai holi', 'kitob narxi'], answer: 0 },
      { q: 'BSB necha ball?', options: ['50', '40', '100', '20'], answer: 0 },
      { q: 'Taassurot qaysi qism bilan boshlanadi?', options: ['kirish', 'xulosa', 'saboq', 'dalil'], answer: 0 },
      { q: 'Dalil sifatida nima keltiriladi?', options: ['asardan lavha yoki misra', 'gazeta', 'reklama', 'hech narsa'], answer: 0 },
      { q: 'Qaysi ibora tuyg‘uni bildiradi?', options: ['yuragimni ezdi', 'xulosa qilib', 'birinchidan', 'masalan'], answer: 0 },
      { q: 'Taassurotning oxirgi qismi?', options: ['xulosa', 'kirish', 'lavha', 'reja'], answer: 0 },
      { q: 'Tavsiya etilgan hajm?', options: ['150–200 so‘z', '10 so‘z', '1000 so‘z', '1 gap'], answer: 0 },
    ],
    sort: {
      categories: ['Taassurotga mos', 'Mos emas'],
      items: [
        { text: 'menga ta’sir qilgan lavha', cat: 0 }, { text: 'butun syujetni qayta aytish', cat: 1 },
        { text: 'qahramonga munosabat', cat: 0 }, { text: 'dalilsiz «zo‘r» deyish', cat: 1 },
        { text: 'asardan misra', cat: 0 }, { text: 'mavzudan chetga chiqish', cat: 1 },
        { text: 'shaxsiy saboq', cat: 0 }, { text: 'boshqa asarni ko‘chirish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Taassurot qanday tuziladi?', a: 'Kirish, eng ta’sirli lavha, qahramonga munosabat, saboq, xulosa.' },
      { q: 'Taassurot va qayta hikoya qilish farqi?', a: 'Taassurotda asosiy narsa — o‘quvchining tuyg‘u va fikri, qayta hikoyada — voqea.' },
      { q: 'Qanday dalil keltirish mumkin?', a: 'Asardan lavha, misra, qahramon so‘zi.' },
      { q: 'Taassurotda qanday xatodan qochish kerak?', a: 'Butun syujetni ko‘chirish, dalilsiz baho, mavzudan chetga chiqish.' },
      { q: 'Samimiylik nega muhim?', a: 'Taassurot shaxsiy janr: soxta tuyg‘u o‘quvchini ishontirmaydi.' },
    ],
    odd: [
      { items: ['kirish', 'lavha', 'xulosa', 'mundarija'], answer: 3, why: 'Qolganlari taassurot qismlari.' },
      { items: ['hayajon', 'iztirob', 'quvonch', 'jadval'], answer: 3, why: 'Qolganlari tuyg‘ular.' },
      { items: ['Go‘ro‘g‘li', 'Rustambek', 'Bibi Hilol', 'Axilles'], answer: 3, why: 'Axilles «Iliada» qahramoni.' },
    ],
    debate: [
      { claim: 'Taassurotda xatolik bo‘lmaydi — har kim o‘zicha his qiladi.', pro: 'Tuyg‘u shaxsiy, uni noto‘g‘ri deb bo‘lmaydi.', con: 'Asarni noto‘g‘ri tushunish ham bo‘ladi; dalil kerak.' },
      { claim: 'Taassurotni og‘zaki aytish yozishdan oson.', pro: 'Gapirganda tuyg‘u tabiiy chiqadi.', con: 'Yozganda o‘ylab, chiroyli ifoda tanlash mumkin.' },
    ],
    creative: [
      { task: 'Taassurotingizni bitta sarlavhada ifodalang.', time: 60 },
      { task: '«Doston meni … ga o‘rgatdi» deb boshlanadigan 2 gap yozing.', time: 90 },
      { task: 'Dostondagi eng ta’sirli misrani tanlab, nega tanlaganingizni bir gapda ayting.', time: 60 },
    ],
  },

  /* ===================== 9. Qadimgi dunyo adabiyoti ===================== */
  {
    id: 'ad10-qadimgi-dunyo',
    source: 'I chorak • 9-dars • 26–31-betlar',
    title: 'Qadimgi dunyo adabiyoti: umumlashtiruvchi kirish darsi',
    short: 'Gilgamesh, «Marhumlar kitobi», «Vedalar», «Mahabharata», «Qo‘shiqlar kitobi», «Avesto», antik adabiyot',
    theme: { emoji: '🏺', grad: 'from-stone-800 via-amber-700 to-yellow-500', border: 'border-amber-200', tag: 'Qadimgi dunyo • Umumlashtiruvchi' },
    lesson: [
      {
        title: 'Yozma adabiyot qachon paydo bo‘ldi?',
        emoji: '🧱',
        text: 'Yozma adabiyot miloddan avvalgi IV–II mingyilliklarda qadimgi Sharqda — Shumer, Akkad, Bobil (Mesopotamiya, hozirgi Iroq) va Qadimgi Misrda yozuv ixtiro qilinishi bilan paydo bo‘ldi. Dastlabki namunalar — miflar, eposlar, madhiyalar, qo‘shiq va maqollar.',
        rule: 'Mif — qadimgi xalqlarning dunyo paydo bo‘lishi, tabiat hodisalari sababi va ma’budlarning odamlar hayotiga ta’siri haqidagi e’tiqodlari aks etgan asar.',
        ruleLabel: 'Ta’rif',
      },
      {
        title: 'Qadimgi Sharq durdonalari',
        emoji: '🌍',
        cards: [
          { e: '🦁', t: 'Gilgamesh dostoni', d: 'Mesopotamiya, akkad tili. Zolim shoh Gilgamesh va yovvoyi Enkidu do‘stlashib, yovuzlikka qarshi kurashadi; Gilgamesh hayot suvini izlaydi.' },
          { e: '⚱️', t: '«Marhumlar kitobi»', d: 'Misr, mil. avv. XV asr. Narigi dunyo, abadiy hayot; qahramon hakamlar oldida hisob beradi.' },
          { e: '🕉️', t: '«Vedalar»', d: 'Hindiston. Madhiyalar, duolar, hikmatli so‘zlar.' },
          { e: '🏹', t: '«Mahabharata» va «Ramayana»', d: 'Hind eposlari: sulolalar kurashi; Ramaning Sitani qutqarishi.' },
          { e: '🎋', t: '«Qo‘shiqlar kitobi»', d: 'Xitoy, mil. avv. XI–VII asrlar. Tabiat bilan uyg‘unlik falsafasi.' },
          { e: '🔥', t: '«Avesto»', d: 'Zardushtiylikning muqaddas kitobi, O‘rta Osiyo. Ezgulik va yovuzlik kurashi.' },
        ],
      },
      {
        title: 'Qadimgi hikmat',
        emoji: '📜',
        text: 'Qadimgi Misr qabrtoshlaridagi bitiklardan (darslik tarjimasi):',
        quote: { text: 'Olimlik bilan maqtanma. Bir o‘zim hamma narsani bilaman deb o‘ylama.', by: 'Qadimgi Misr bitigi' },
        reveal: [{ q: 'Bu fikr bugun ham to‘g‘rimi?', a: 'Erkin javob: kamtarlik va o‘rganishdan to‘xtamaslik har zamonda qadrli.' }],
      },
      {
        title: 'O‘rta Osiyo: afsona va «Avesto»',
        emoji: '🏔️',
        list: [
          'Qadimgi manbalar orqali bizgacha «To‘maris», «Shiroq» afsonalari yetib kelgan — ularda ajdodlarimizning donoligi, irodasi, yurt ozodligi uchun jasorati aks etgan.',
          '«Avesto»da O‘rta Osiyo, Eron va Ozarbayjon xalqlarining hayoti, tarixi, ezgulik va yovuzlik haqidagi qarashlari bor.',
          'Mitra — zardushtiylikda Quyosh va yorug‘lik ma’budi; Ranxa — Sirdaryo.',
        ],
      },
      {
        title: 'Antik adabiyot',
        emoji: '🏛️',
        rule: 'Antik (lotincha «qadimiy») adabiyot — taxminan mil. avv. I mingyillikdan milodiy V asrgacha (Rim imperiyasi qulashigacha) Yunoniston va Rimda yaratilgan adabiyot.',
        ruleLabel: 'Ta’rif',
        steps: [
          { e: '⚡', t: 'Mifologiya', d: 'Olimp tog‘ida Zevs boshliq ma’budlar; Herakl kabi yarim ma’bud qahramonlar.' },
          { e: '📖', t: 'Epos', d: '«Iliada», «Odisseya» (Homer), «Eneida» (Vergiliy).' },
          { e: '🎭', t: 'Drama', d: 'Esxil («Zanjirband Prometey»), Sofokl («Shoh Edip»), Yevripid; komediyada Aristofan.' },
          { e: '🎼', t: 'Lirika', d: 'Alkey, Sapfo, Anakreont; Rimda Vergiliy, Horatsiy, Ovidiy.' },
          { e: '🌿', t: 'Nasr', d: '«Dafnis va Xloya» — pastoral romanning ilk namunasi.' },
        ],
      },
      {
        title: 'Antik teatr va bugungi kun',
        emoji: '🎭',
        text: 'Yunon teatri ochiq havoda, tepalikka qurilgan; sahnada 3 tagacha aktyor, 12–15 kishilik xor voqealarni sharhlaydi. Antik madaniyatdan bizga Olimpiada o‘yinlari, lotin yozuvi, sayyora nomlari, ilmiy atamalar va adabiy turlar (epos, lirika, drama) qolgan.',
        vs: {
          q: 'Qaysi biri bugun ko‘proq sezilmoqda?',
          a: { t: 'Qadimgi Sharq merosi', pts: ['Hikmat va pand-nasihat', 'Ezgulik va yovuzlik kurashi'] },
          b: { t: 'Antik meros', pts: ['Olimpiada, teatr', 'Lotin yozuvi, ilmiy atamalar'] },
        },
        mission: { t: 'Jamoalarda', d: 'Har jamoa bugungi hayotdan antik madaniyat izini topib aytadi (masalan, so‘z, sport, ramz).', sec: 240 },
      },
    ],
    pairs: [
      ['Gilgamesh', 'Mesopotamiya eposi'],
      ['«Marhumlar kitobi»', 'Qadimgi Misr'],
      ['«Vedalar»', 'Qadimgi Hindiston'],
      ['«Qo‘shiqlar kitobi»', 'Qadimgi Xitoy'],
      ['«Avesto»', 'zardushtiylik kitobi'],
      ['«Zanjirband Prometey»', 'Esxil'],
      ['«Shoh Edip»', 'Sofokl'],
      ['«Eneida»', 'Vergiliy'],
    ],
    quiz: [
      { q: 'Gilgamesh haqidagi doston qaysi tilda?', options: ['akkad', 'yunon', 'lotin', 'sanskrit'], answer: 0 },
      { q: '«Avesto» qaysi dinning muqaddas kitobi?', options: ['zardushtiylik', 'buddizm', 'hinduizm', 'konfutsiylik'], answer: 0 },
      { q: '«Antik» so‘zi lotinchada nimani bildiradi?', options: ['qadimiy', 'yangi', 'go‘zal', 'jasur'], answer: 0 },
      { q: 'Tragediya janrining asoschisi?', options: ['Esxil', 'Aristofan', 'Homer', 'Vergiliy'], answer: 0 },
      { q: '«Ramayana»da Rama kimni qutqaradi?', options: ['rafiqasi Sitani', 'otasini', 'shaharini', 'do‘stini'], answer: 0 },
      { q: 'Yunon teatrida sahnada nechta aktyor bo‘lgan?', options: ['uchtagacha', 'yuzta', 'bitta', 'o‘nta'], answer: 0 },
      { q: 'Ranxa qaysi daryo?', options: ['Sirdaryo', 'Amudaryo', 'Nil', 'Furot'], answer: 0 },
    ],
    sort: {
      categories: ['Qadimgi Sharq', 'Antik (Yunon–Rim)'],
      items: [
        { text: 'Gilgamesh', cat: 0 }, { text: '«Iliada»', cat: 1 },
        { text: '«Vedalar»', cat: 0 }, { text: '«Shoh Edip»', cat: 1 },
        { text: '«Avesto»', cat: 0 }, { text: '«Eneida»', cat: 1 },
        { text: '«Qo‘shiqlar kitobi»', cat: 0 }, { text: 'Sapfo lirikasi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Xronologik tartib (darslik jadvali bo‘yicha)',
        items: [
          'Gilgamesh eposi shakllana boshlaydi (mil. avv. III mingyillik)',
          '«Marhumlar kitobi» (mil. avv. II mingyillik)',
          '«Iliada» va «Odisseya» (mil. avv. VIII–VII asrlar)',
          'Afinaning oltin davri: Esxil, Sofokl, Yevripid (mil. avv. V asr)',
          'Rim adabiyotining oltin davri: Vergiliy, Horatsiy, Ovidiy (mil. avv. I asr – milodiy I asr)',
        ],
      },
    ],
    qa: [
      { q: 'Yozma adabiyot qayerda va qachon paydo bo‘lgan?', a: 'Mil. avv. IV–II mingyilliklarda Mesopotamiya va Qadimgi Misrda.' },
      { q: 'Mif nima?', a: 'Dunyo, tabiat va ma’budlar haqidagi qadimgi e’tiqodlar aks etgan asar.' },
      { q: 'Qadimgi Sharq adabiyotining asosiy mavzulari?', a: 'Ma’budlar, narigi dunyo, abadiy hayot, ezgulik va yovuzlik, pand-nasihat, muhabbat.' },
      { q: 'Antik adabiyot qaysi davrni o‘z ichiga oladi?', a: 'Mil. avv. I mingyillikdan milodiy V asrgacha.' },
      { q: 'Antik madaniyatning bugungi izlari?', a: 'Olimpiada, lotin yozuvi, sayyora nomlari, ilmiy atamalar, epos-lirika-drama.' },
    ],
    odd: [
      { items: ['Esxil', 'Sofokl', 'Yevripid', 'Gilgamesh'], answer: 3, why: 'Qolganlari yunon dramaturglari.' },
      { items: ['Zevs', 'Afina', 'Apollon', 'Mitra'], answer: 3, why: 'Mitra — zardushtiylik ma’budi; qolganlari yunon ma’budlari.' },
      { items: ['To‘maris', 'Shiroq', '«Avesto»', '«Eneida»'], answer: 3, why: '«Eneida» — Rim eposi.' },
    ],
    debate: [
      { claim: 'Qadimgi asarlarni o‘qish bugun kerak emas.', pro: 'Ular juda eski, hayotimizdan uzoq.', con: 'Ularda insoniyatning abadiy savollari bor; zamonaviy madaniyat ularga tayanadi.' },
      { claim: 'Mif va ertak — bir narsa.', pro: 'Ikkalasida ham g‘ayritabiiy voqealar bor.', con: 'Mifga qadimgi odamlar ishongan, ertakni esa uydirma deb bilishgan.' },
    ],
    creative: [
      { task: 'Bugungi bir tabiat hodisasi (masalan, kamalak) uchun qisqa «mif» o‘ylab toping — 3 gap.', time: 150 },
      { task: 'Qadimgi Misr hikmatiga o‘xshash, o‘zingizning bitta hikmatli so‘zingizni yozing.', time: 60 },
      { task: 'Antik teatr xorining o‘rnida bugungi sinf voqeasiga 2 gaplik sharh yozing.', time: 90 },
    ],
  },

  /* ===================== 10. Homer. Iliada ===================== */
  {
    id: 'ad10-iliada-tarix',
    source: 'I chorak • 10-dars • 32–33-betlar',
    title: 'Homer. «Iliada» dostoni. Tarixiy davr. Asarning yaratilish tarixi',
    short: 'Yunon polislari, afsonaviy shoir Homer, oltin olma va Troya urushi, Shliman topilmasi',
    theme: { emoji: '🏛️', grad: 'from-sky-900 via-blue-700 to-amber-400', border: 'border-sky-200', tag: 'Antik epos • Homer' },
    lesson: [
      {
        title: 'Tarixiy davr',
        emoji: '⛵',
        text: 'Mil. avv. VIII–VII asrlarda dehqonchilik, hunarmandchilik va savdo rivojlanib, yunon polislari — shahar-davlatlar paydo bo‘ldi. Tili, dini bir bo‘lgan bu shaharlar tez-tez urushardi, lekin rivojlanib, O‘rta va Qora dengiz sohillarida koloniyalar qurdi. Finikiya yozuvi asosida yunon alifbosi yaratildi.',
      },
      {
        title: 'Muallif: Homer',
        emoji: '🧔',
        facts: [
          { n: 'mil. avv. VIII asr', l: 'yashagan (taxminan)' },
          { n: '2', l: 'doston: «Iliada», «Odisseya»' },
          { n: 'Ioniya', l: 'hozirgi Turkiya' },
        ],
        text: 'Homerning qachon va qayerda tug‘ilgani ma’lum emas. Ayrim manbalarda u shahardan shaharga ko‘chib doston aytgan ko‘zi ojiz shoir sifatida tasvirlanadi. Aflotun uni «yunonlarning ilk tarbiyachisi» deb atagan.',
      },
      {
        title: 'Oltin olma',
        emoji: '🍎',
        steps: [
          { e: '💒', t: 'To‘y', d: 'Shoh Peley va ma’buda Fetida to‘yiga taklif qilinmagan Erida «Eng go‘zal ayolga» deb yozilgan oltin olma tashlaydi.' },
          { e: '👑', t: 'Bahs', d: 'Hera, Afina va Afrodita olma uchun talashadi.' },
          { e: '⚖️', t: 'Hakam', d: 'Troya shohi Priamning o‘g‘li Paris olmani Afroditaga beradi.' },
          { e: '💔', t: 'Va’da', d: 'Afrodita evaziga Parisga Sparta shohi Menelayning xotini Yelenani beradi.' },
          { e: '⚔️', t: 'Urush', d: 'Paris Yelenani olib qochadi; Menelay va Agamemnon Troyaga urush ochadi — urush 10 yil davom etadi.' },
        ],
      },
      {
        title: '«Iliada» nima haqida?',
        emoji: '🛡️',
        text: '«Iliada» (Ilion — Troyaning ikkinchi nomi) urushning o‘ninchi yili voqealari haqida. Troya qahramoni Hektor yunonlarning yengilmas qahramoni Axillesning do‘sti Patroklni o‘ldiradi va uning Axilles sovutini yechib oladi. G‘azablangan Axilles Hektor bilan yakkama-yakka jangga chiqadi.',
        cards: [
          { e: '🏰', t: 'Troyaliklar', d: 'Priam, Hekuba, Hektor, Andromaxa, Paris, Yelena' },
          { e: '⛵', t: 'Yunonlar (axeylar)', d: 'Agamemnon, Menelay, Axilles, Patrokl' },
          { e: '⚡', t: 'Ma’budlar', d: 'Zevs, Afina (Pallada), Apollon (Feb)' },
        ],
      },
      {
        title: 'Afsona va haqiqat',
        emoji: '⛏️',
        text: 'XIX asrda nemis tadbirkori Genrix Shliman hozirgi Turkiya hududida Troya qoldiqlarini topdi. Arxeologlar fikricha, taxminan mil. avv. XII asrda shahar dushman hujumiga uchragan. Troya qoldiqlari YuNESKO butunjahon merosi ro‘yxatida.',
        vs: {
          q: 'Troya urushi bo‘lganmi?',
          a: { t: 'Ha, tarixiy voqea', pts: ['Shahar qoldiqlari topilgan', 'Hujum izlari bor'] },
          b: { t: 'Asosan afsona', pts: ['Ma’budlar, oltin olma — mif', 'Doston voqeadan 400 yil keyin yaratilgan'] },
        },
        mission: { t: 'Jamoalarda', d: 'Oltin olma afsonasini 5 ta rasmli kadr (komiks) qilib chizing yoki og‘zaki aytib bering.', sec: 300 },
      },
    ],
    pairs: [
      ['Homer', '«Iliada» va «Odisseya»'],
      ['Ilion', 'Troya'],
      ['Erida', 'oltin olma tashlagan ma’buda'],
      ['Paris', 'olmani Afroditaga bergan'],
      ['Yelena', 'Menelayning xotini'],
      ['Hektor', 'Troya qahramoni'],
      ['Axilles', 'yunonlarning yengilmas qahramoni'],
      ['Genrix Shliman', 'Troya qoldiqlarini topgan'],
    ],
    quiz: [
      { q: 'Oltin olmada nima yozilgan edi?', options: ['Eng go‘zal ayolga', 'Eng aqllisiga', 'Eng kuchlisiga', 'Zevsga'], answer: 0 },
      { q: 'Paris olmani kimga berdi?', options: ['Afroditaga', 'Heraga', 'Afinaga', 'Eridaga'], answer: 0 },
      { q: 'Troya urushi necha yil davom etgan?', options: ['10', '3', '30', '100'], answer: 0 },
      { q: '«Iliada» urushning qaysi yili haqida?', options: ['o‘ninchi', 'birinchi', 'beshinchi', 'yigirmanchi'], answer: 0 },
      { q: 'Patroklni kim o‘ldiradi?', options: ['Hektor', 'Paris', 'Axilles', 'Priam'], answer: 0 },
      { q: 'Homerni «yunonlarning ilk tarbiyachisi» deb kim atagan?', options: ['Aflotun', 'Arastu', 'Sokrat', 'Gerodot'], answer: 0 },
      { q: 'Troya qoldiqlarini kim topgan?', options: ['Genrix Shliman', 'Kolumb', 'Darvin', 'Nyuton'], answer: 0 },
    ],
    sort: {
      categories: ['Troyaliklar', 'Yunonlar (axeylar)'],
      items: [
        { text: 'Hektor', cat: 0 }, { text: 'Axilles', cat: 1 },
        { text: 'Priam', cat: 0 }, { text: 'Agamemnon', cat: 1 },
        { text: 'Paris', cat: 0 }, { text: 'Menelay', cat: 1 },
        { text: 'Andromaxa', cat: 0 }, { text: 'Patrokl', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Troya urushining boshlanishi',
        items: [
          'Erida to‘yga oltin olma tashlaydi',
          'Uch ma’buda olma uchun talashadi',
          'Paris olmani Afroditaga beradi',
          'Paris Yelenani Spartadan olib qochadi',
          'Menelay va Agamemnon Troyaga urush ochadi',
        ],
      },
    ],
    qa: [
      { q: 'Yunon polislari nima?', a: 'Tili, dini bir bo‘lgan mustaqil shahar-davlatlar.' },
      { q: 'Homer haqida nimalar ma’lum?', a: 'Afsonaviy shoir, taxminan mil. avv. VIII asrda yashagan, ko‘zi ojiz sayyor shoir deyiladi.' },
      { q: 'Troya urushining sababi (afsonaga ko‘ra)?', a: 'Erida tashlagan oltin olma, Parisning hukmi va Yelenaning olib qochilishi.' },
      { q: '«Iliada» nomi qayerdan?', a: 'Troyaning ikkinchi nomi — Ilion.' },
      { q: 'Shliman topilmasi nimani isbotladi?', a: 'Troya haqiqatda bo‘lgan va mil. avv. XII asrda hujumga uchragan.' },
    ],
    odd: [
      { items: ['Hera', 'Afina', 'Afrodita', 'Yelena'], answer: 3, why: 'Yelena — inson; qolganlari olma talashgan ma’budalar.' },
      { items: ['Hektor', 'Paris', 'Priam', 'Axilles'], answer: 3, why: 'Axilles yunonlar tomonida.' },
      { items: ['Ilion', 'Troya', 'Pergam', 'Sparta'], answer: 3, why: 'Qolganlari Troyaning nomlari va qal’asi.' },
    ],
    debate: [
      { claim: 'Troya urushida Paris aybdor.', pro: 'U birovning xotinini olib qochdi.', con: 'Afsonaga ko‘ra hammasini ma’budlar boshlagan.' },
      { claim: 'Afsonani arxeologiya bilan tekshirish kerak.', pro: 'Haqiqatni bilish muhim.', con: 'Adabiyotning qadri tarixiy aniqlikda emas.' },
    ],
    creative: [
      { task: 'Paris o‘rnida olmani kimga bergan bo‘lardingiz? Nega? 2 gap.', time: 90 },
      { task: 'Troya qoldiqlarini topgan Shliman kundaligidan bir sahifa yozing — 3 gap.', time: 120 },
      { task: '«Oltin olma» iborasini bugungi «nizo sababi» ma’nosida gapda ishlating.', time: 60 },
    ],
  },
];

const ADABIYOT_10_P2 = [
  /* ===================== 11. Oltinchi qo‘shiq ===================== */
  {
    id: 'ad10-iliada-6',
    source: 'I chorak • 11-dars • 34–40-betlar',
    title: 'Homer. «Iliada» dostonidan parchalar (Oltinchi qo‘shiq)',
    short: 'Hektor va Paris, Yelenaning pushaymoni, Hektor va Andromaxaning xayrlashuvi',
    theme: { emoji: '🛡️', grad: 'from-blue-900 via-sky-700 to-amber-300', border: 'border-sky-200', tag: '«Iliada» • 6-qo‘shiq' },
    lesson: [
      {
        title: 'Hektor Paris uyida',
        emoji: '🏠',
        text: 'Qodir Mirmuhamedov tarjimasidan (o‘z so‘zimiz bilan): shahar devori ostida qon to‘kilayotgan paytda Hektor ukasi Parisning hashamatli uyiga kirib boradi. Paris sovutini taqib, uyda yasanib o‘tiribdi. Hektor uni koyiydi: bu urush aynan uning tufayli boshlangan-ku!',
        reveal: [
          { q: 'Paris qanday javob beradi?', a: 'Akasining koyishini haqli deb tan oladi, xotini ham jangga undaganini aytadi va orqasidan yetib borishga va’da beradi.' },
          { q: 'Yelena o‘zi haqida nima deydi?', a: 'O‘zini «badbaxt» deb ataydi: tug‘ilgan kuni o‘lib ketganida bu qirg‘inlar bo‘lmasdi; Paris esa hanuz tentak, deydi.' },
        ],
      },
      {
        title: 'Andromaxa kim?',
        emoji: '👩',
        text: 'Andromaxa — kilik eli shohi Etionning qizi, Hektorning rafiqasi. Ularning yakka-yolg‘iz farzandi — Astianaks («shahar hukmdori»): troyaliklar uni shunday atagan, chunki Hektor Troyaning panohi edi.',
        reveal: [{ q: 'Andromaxaning oilasiga nima bo‘lgan?', a: 'Axilles uning otasini va yetti akasini o‘ldirgan; onasi asirlikdan to‘lov bilan ozod bo‘lgach, vafot etgan. Endi Hektor uning uchun ham ota, ham ona, ham aka.' }],
      },
      {
        title: 'Askey darvozasi oldida',
        emoji: '🚪',
        vs: {
          q: 'Hektor qaysi burchni tanlashi kerak?',
          a: { t: 'Andromaxaning iltijosi', pts: ['Qolgin biz bilan', 'O‘g‘lingni yetim, meni tul qilma', 'Qo‘shinni anjir daraxti yonida tut'] },
          b: { t: 'Hektorning javobi', pts: ['Jangdan qochsam, el oldida xijolat', 'Mardlikka odatlanganman', 'Shon — otam va o‘zim uchun'] },
        },
        reveal: [{ q: 'Hektorni eng ko‘p nima qiynaydi?', a: 'Troyaning vayron bo‘lishidan ham ko‘ra Andromaxaning asir bo‘lib, yov yurtida cho‘ri bo‘lishi.' }],
      },
      {
        title: 'Dubulg‘a va o‘g‘ilcha',
        emoji: '⛑️',
        text: 'Hektor o‘g‘lini quchmoqchi bo‘ladi, lekin go‘dak yaraqlagan dubulg‘a va ot yolidan qo‘rqib, enagaga yopishadi. Ota-ona jilmayadi. Hektor dubulg‘ani yerga qo‘yib, o‘g‘lini erkalaydi va ma’budlardan uni o‘zidan ham nomdor qilishni so‘raydi.',
        quote: { text: 'Otasidan o‘tib ketdi, deb aytishsin', by: '«Iliada», Hektorning duosi' },
        note: 'Dubulg‘ani yechish — urush qiyofasini yechib, ota bo‘lib qolish ramzi (taxminiy talqin).',
      },
      {
        title: 'Taqdir va burch',
        emoji: '⚖️',
        text: 'Hektor xotinini ovutadi: taqdir zid bo‘lmasa, hech kim uni o‘ldira olmaydi; ammo hech bir inson taqdirdan qochib qutula olmagan. Andromaxa uyga qaytib, joriyalar bilan tirik Hektorga aza ochadi. Shu payt Paris ham shod-xurram jangga chiqadi.',
        mission: { t: 'Jamoalarda (darslik savoli)', d: 'Hektor–Paris va Andromaxa–Yelena juftliklarini 3 ta belgi bo‘yicha solishtiring.', sec: 300 },
      },
    ],
    pairs: [
      ['Hektor', 'Troya panohi'],
      ['Paris', 'Aleksandr, urush sababchisi'],
      ['Andromaxa', 'Hektorning rafiqasi'],
      ['Astianaks', 'Hektorning o‘g‘li'],
      ['Etion', 'Andromaxaning otasi'],
      ['Askey darvozasi', 'xayrlashuv joyi'],
      ['akropol', 'shahar qal’asi'],
      ['danay, axey', 'yunon'],
    ],
    quiz: [
      { q: 'Hektor Parisni nima uchun koyiydi?', options: ['urush payti uyda o‘tirgani uchun', 'qo‘rqoq bo‘lgani uchun', 'Yelenani tashlab ketgani uchun', 'qal’ani qurmagani uchun'], answer: 0 },
      { q: 'Hektor Andromaxani qayerda uchratadi?', options: ['Askey darvozasi oldida', 'uyda', 'ma’badda', 'dengiz bo‘yida'], answer: 0 },
      { q: 'Andromaxaning otasini kim o‘ldirgan?', options: ['Axilles', 'Paris', 'Agamemnon', 'Menelay'], answer: 0 },
      { q: 'Go‘dak nega qo‘rqib ketadi?', options: ['yaraqlagan dubulg‘adan', 'onasidan', 'shovqindan', 'itdan'], answer: 0 },
      { q: 'Hektorni eng ko‘p nima qayg‘uga soladi?', options: ['Andromaxaning asir bo‘lishi', 'boyligi', 'qasri', 'oti'], answer: 0 },
      { q: 'Hektor o‘g‘li uchun nimani so‘raydi?', options: ['otasidan ham nomdor bo‘lishini', 'boy bo‘lishini', 'shoir bo‘lishini', 'uzoq yashashini'], answer: 0 },
      { q: 'Andromaxa uyga qaytib nima qiladi?', options: ['tirik Hektorga aza ochadi', 'kashta tikadi', 'uxlaydi', 'qasrdan qochadi'], answer: 0 },
    ],
    sort: {
      categories: ['Hektor', 'Paris'],
      items: [
        { text: 'xalq uchun jang qiladi', cat: 0 }, { text: 'uyda yasanib o‘tiradi', cat: 1 },
        { text: 'xijolatdan qo‘rqadi', cat: 0 }, { text: 'sustkash, yalqov', cat: 1 },
        { text: 'xotini bilan vidolashadi', cat: 0 }, { text: 'shod-xurram chiqib boradi', cat: 1 },
        { text: 'Troya panohi', cat: 0 }, { text: 'urush sababchisi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Oltinchi qo‘shiq voqealari',
        items: [
          'Hektor Parisning uyiga kiradi',
          'Yelena Hektorga pushaymonini aytadi',
          'Hektor uyida Andromaxani topolmaydi',
          'Askey darvozasida Andromaxa bilan uchrashadi',
          'Go‘dak dubulg‘adan qo‘rqib ketadi',
          'Hektor o‘g‘li uchun ma’budlarga duo qiladi',
          'Paris Hektorga yetib oladi',
        ],
      },
    ],
    qa: [
      { q: 'Hektor va Paris qanday farqlanadi?', a: 'Hektor — mas’uliyatli, el uchun jang qiladi; Paris — sustkash, shod-xurram, urush sababchisi.' },
      { q: 'Andromaxa va Yelena farqi?', a: 'Andromaxa — sodiq, erini jangdan qaytarmoqchi; Yelena — pushaymon, o‘zini aybdor sanaydi.' },
      { q: 'Andromaxaning ota-onasi haqidagi lavha nega kiritilgan?', a: 'Uning Hektordan boshqa hech kimi qolmaganini ko‘rsatib, xayrlashuv fojiasini kuchaytirish uchun.' },
      { q: 'Nega Hektor jangdan qaytmaydi?', a: 'Vijdoni yo‘l qo‘ymaydi: el oldida xijolat, mardlik va shon uning uchun muhim.' },
      { q: 'Dubulg‘a epizodi nimani ko‘rsatadi?', a: 'Hektorda jangchi va mehribon ota birga yashashini.' },
    ],
    odd: [
      { items: ['Hektor', 'Andromaxa', 'Astianaks', 'Axilles'], answer: 3, why: 'Qolganlari Hektor oilasi.' },
      { items: ['dubulg‘a', 'nayza', 'qalqon', 'kashta'], answer: 3, why: 'Qolganlari jangchi anjomlari.' },
      { items: ['Paris', 'Aleksandr', 'Priam o‘g‘li', 'Peleyzod'], answer: 3, why: 'Peleyzod — Axilles; qolganlari Paris nomlari.' },
    ],
    debate: [
      { claim: 'Hektor oilasini emas, el-yurtni tanlab to‘g‘ri qildi.', pro: 'Uning burchi — shahar va xalqni himoya qilish.', con: 'U o‘lsa, xotini va o‘g‘li baribir asir bo‘ladi.' },
      { claim: 'Yelena urushda aybdor emas.', pro: 'Afsonaga ko‘ra uni Afrodita sehrlagan.', con: 'U o‘zi ham aybini tan oladi.' },
    ],
    creative: [
      { task: 'Andromaxa Hektorga yozgan xatni 3 gapda yozing.', time: 120 },
      { task: 'Astianaks katta bo‘lib, otasini qanday eslardi? 2 gap.', time: 90 },
      { task: 'Xayrlashuv sahnasiga sarlavha qo‘ying va nega tanlaganingizni bir gapda ayting.', time: 60 },
    ],
  },

  /* ===================== 12. Yigirma ikkinchi qo‘shiq ===================== */
  {
    id: 'ad10-iliada-22',
    source: 'I chorak • 12-dars • 41–53-betlar',
    title: 'Homer. «Iliada» dostonidan parchalar (Yigirma ikkinchi qo‘shiq)',
    short: 'Priam va Hekubaning iltijosi, Hektorning ikkilanishi, Troya atrofidagi quvlash, Afinaning nayrangi va Hektor halokati',
    theme: { emoji: '⚔️', grad: 'from-gray-900 via-red-800 to-amber-500', border: 'border-red-200', tag: '«Iliada» • 22-qo‘shiq' },
    lesson: [
      {
        title: 'Yolg‘iz Hektor',
        emoji: '🏹',
        text: 'Troyaliklar shaharga qochib kirgan, faqat Hektor Askey minorasi oldida qolgan. Apollon Axillesni chalg‘itganini oshkor qiladi; Axilles ma’budga g‘azab bilan javob qaytaradi.',
        reveal: [{ q: 'Axillesning ma’bud bilan bunday gaplashishi uni qanday tavsiflaydi?', a: 'Hech kimdan qo‘rqmaydigan, g‘azabi jilovsiz, shon-shuhratga o‘ch qahramon.' }],
      },
      {
        title: 'Ota-onaning iltijosi',
        emoji: '😢',
        cards: [
          { e: '👴', t: 'Priam', d: 'Oppoq sochini yulib, shaharga kirishni so‘raydi: Axilles undan kuchliroq, Troya uningsiz qoladi.' },
          { e: '👵', t: 'Hekuba', d: 'O‘g‘liga emizgan ko‘ksini ko‘rsatib, «qattol er qarshisida yolg‘iz turma» deb yolvoradi.' },
        ],
        note: 'Muallif ota-ona kechinmalarini imo-ishora (soch yulish, ko‘ks ko‘rsatish), nutq va kelajak dahshatlari tasviri orqali beradi.',
      },
      {
        title: 'Hektorning ikkilanishi',
        emoji: '🤔',
        steps: [
          { e: '😔', t: 'Uyat', d: 'Polidamasning maslahatini tinglamagani uchun xalqi halok bo‘ldi — shaharga qochsa, isnodga qoladi.' },
          { e: '🤝', t: 'Sulh xayoli', d: 'Qurolni qo‘yib, Yelenani va boyliklarni qaytarishni o‘ylaydi.' },
          { e: '🛑', t: 'Rad etish', d: 'Axilles rahm qilmaydi, qurolsiz bo‘lsa o‘ldiradi — yaxshisi jang!' },
        ],
      },
      {
        title: 'Uch marta Troya atrofida',
        emoji: '🌀',
        text: 'Axillesni ko‘rib, Hektor qo‘rqib qochadi; Axilles lochin kabi uning ortidan quvadi. Ular issiq va sovuq buloqlar yonidan o‘tib, Troyani uch marta aylanadi. Zevs oltin tarozida ikki o‘lim qur’asini tortadi — Hektorning pallasi og‘ir keladi.',
        quote: { text: 'Biri qochib ketolmay hech, biri quvib yetolmagandek', by: '«Iliada»' },
      },
      {
        title: 'Afinaning nayrangi va so‘nggi jang',
        emoji: '🗡️',
        list: [
          'Afina Hektorning ukasi Deifob qiyofasida kelib, birga jang qilishga ko‘ndiradi.',
          'Hektor Axillesga shart qo‘yadi: g‘olib mag‘lubning jasadini tahqirlamasin. Axilles rad etadi.',
          'Hektorning nayzasi Axilles qalqonidan qaytadi; «Deifob» g‘oyib bo‘ladi — Hektor aldanganini tushunadi.',
          'U qilich bilan hamla qiladi; Axilles uning halqumiga nayza sanchadi.',
          'O‘layotgan Hektor jasadini qaytarishni so‘raydi; Axilles rad etadi va jasadni arobaga bog‘lab sudraydi.',
        ],
        reveal: [{ q: 'Hektor oxirgi lahzada nimani istaydi?', a: '«Bekorga o‘lmam, avlodlarga dovrug‘im yetadigan jasorat ko‘rsatay» deydi.' }],
      },
      {
        title: 'Troya azada',
        emoji: '🕯️',
        text: 'Priam o‘zini darvozaga otadi, Hekuba nola qiladi. Kashta tikayotgan Andromaxa faryodni eshitib minoraga chiqadi va jasadni ko‘rib hushidan ketadi; keyin yetim qolgan Astianaksning kelajagi haqida yig‘laydi.',
        vs: {
          q: 'Priamning Axill oldiga borishidan naf chiqadimi?',
          a: { t: 'Ha', pts: ['Axillesning ham keksa otasi bor', 'Ota qalbi ota qalbini tushunadi'] },
          b: { t: 'Yo‘q', pts: ['Axilles toshbag‘ir', 'G‘azabi hali bosilmagan'] },
        },
        mission: { t: 'Jamoalarda', d: 'Har jamoa bitta qahramon nomidan (Priam, Hekuba, Andromaxa, Axilles) shu kuni haqida 3 gaplik ichki monolog tuzadi.', sec: 360 },
      },
    ],
    pairs: [
      ['Priam', 'Troya shohi, Hektorning otasi'],
      ['Hekuba', 'Hektorning onasi'],
      ['Apollon (Feb)', 'troyaliklar homiysi'],
      ['Afina (Pallada)', 'Deifob qiyofasiga kirgan ma’buda'],
      ['Deifob', 'Hektorning ukasi'],
      ['Polidamas', 'Hektorning do‘sti'],
      ['Zevsning tarozisi', 'o‘lim qur’asi'],
      ['Peleyzod', 'Axilles'],
    ],
    quiz: [
      { q: 'Hektor Axillesni ko‘rib dastlab nima qiladi?', options: ['qochadi', 'hujum qiladi', 'yolvoradi', 'qurolini tashlaydi'], answer: 0 },
      { q: 'Ular Troyani necha marta aylanadi?', options: ['uch', 'bir', 'yetti', 'o‘n'], answer: 0 },
      { q: 'Afina kimning qiyofasiga kiradi?', options: ['Deifob', 'Paris', 'Priam', 'Patrokl'], answer: 0 },
      { q: 'Axilles Hektorning qayeriga nayza sanchadi?', options: ['halqumiga', 'yuragiga', 'tovoniga', 'yelkasiga'], answer: 0 },
      { q: 'Zevs taqdirni qanday aniqlaydi?', options: ['oltin tarozida', 'chaqmoq bilan', 'tush ko‘rib', 'qur’a tashlab tosh bilan'], answer: 0 },
      { q: 'Hektor Axillesga qanday shart qo‘yadi?', options: ['jasadni tahqirlamaslik', 'oltin berish', 'Yelenani qaytarish', 'sulh tuzish'], answer: 0 },
      { q: 'Andromaxa xabar kelganda nima qilayotgan edi?', options: ['qirmizi mato to‘qiyotgan edi', 'uxlayotgan edi', 'ma’badda edi', 'minorada edi'], answer: 0 },
    ],
    sort: {
      categories: ['Hektorga yordam/hamdardlik', 'Hektorga qarshi'],
      items: [
        { text: 'Priamning iltijosi', cat: 0 }, { text: 'Afinaning nayrangi', cat: 1 },
        { text: 'Hekubaning ko‘z yoshi', cat: 0 }, { text: 'Axillesning nayzasi', cat: 1 },
        { text: 'Apollonning madadi', cat: 0 }, { text: 'Zevs tarozisining og‘ir pallasi', cat: 1 },
        { text: 'Zevsning achinishi', cat: 0 }, { text: 'soxta Deifob', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Yigirma ikkinchi qo‘shiq voqealari',
        items: [
          'Priam va Hekuba Hektorga yolvoradi',
          'Hektor o‘z-o‘zi bilan maslahatlashadi',
          'Hektor qochadi, Axilles quvadi',
          'Zevs o‘lim qur’asini tortadi',
          'Afina Deifob qiyofasida Hektorni aldaydi',
          'Axilles Hektorni halok qiladi',
          'Andromaxa jasadni ko‘rib hushidan ketadi',
        ],
      },
    ],
    qa: [
      { q: 'Nega Priam va Hekuba Hektordan shaharga kirishni so‘raydi?', a: 'Axilles kuchliroq, Hektor o‘lsa, Troya himoyasiz qoladi va ularni dahshatli kunlar kutadi.' },
      { q: 'Hektor nega sulh fikridan qaytdi?', a: 'Axilles rahm qilmasligini, qurolsiz bo‘lsa uni o‘ldirishini tushundi.' },
      { q: 'Afinaning nayrangi nima?', a: 'Deifob qiyofasida kelib, Hektorni yolg‘iz jangga undadi, keyin g‘oyib bo‘ldi.' },
      { q: 'Axillesning jasadga munosabati qanday?', a: 'Shafqatsiz: jasadni qaytarmaydi, arobaga bog‘lab sudraydi.' },
      { q: 'Hektor halokati Troya uchun nimani anglatadi?', a: 'Shaharning panohi yo‘qoldi; Troyaning vayron bo‘lishi muqarrar.' },
    ],
    odd: [
      { items: ['Priam', 'Hekuba', 'Andromaxa', 'Afina'], answer: 3, why: 'Afina Hektorga qarshi.' },
      { items: ['lochin', 'kabutar', 'tozi', 'Cho‘lpon yulduzi'], answer: 3, why: 'Qolganlari quvlash sahnasidagi o‘xshatishlar (ov tasviri).' },
      { items: ['nayza', 'qalqon', 'qilich', 'tarozi'], answer: 3, why: 'Tarozi Zevsning taqdir ramzi.' },
    ],
    debate: [
      { claim: 'Hektorning qochishi uni qo‘rqoq qilmaydi.', pro: 'U insoniy qo‘rquvni yengib, oxirida jangga kirdi.', con: 'Qahramon qochmasligi kerak.' },
      { claim: 'Axilles adolatli qasos oldi.', pro: 'Hektor uning do‘sti Patroklni o‘ldirgan.', con: 'Jasadni tahqirlash har qanday qasos chegarasidan chiqadi.' },
    ],
    creative: [
      { task: 'Quvlash sahnasini bitta yangi o‘xshatish bilan tasvirlang (masalan, «Hektor xuddi …»).', time: 60 },
      { task: 'Zevs tarozisi o‘rnida qanday ramz o‘ylab topardingiz? Bir gap.', time: 60 },
      { task: 'Hektorning so‘nggi so‘zlarini o‘g‘liga atab 3 gapda yozing.', time: 120 },
    ],
  },

  /* ===================== 13. Matn bilan ishlash ===================== */
  {
    id: 'ad10-iliada-tahlil',
    source: 'I chorak • 13-dars • 54–55-betlar',
    title: 'Homer. «Iliada» dostonidan parchalar: asar matni bilan ishlash',
    short: 'Asosiy mavzu va g‘oya, urushga munosabat, psixologizm, Hektor va Axill qiyosi, taqdiri azal',
    theme: { emoji: '🧠', grad: 'from-indigo-900 via-violet-700 to-sky-400', border: 'border-violet-200', tag: '«Iliada» • Tahlil' },
    lesson: [
      {
        title: 'Doston boshlanmasi',
        emoji: '📯',
        text: 'Doston ma’budaga murojaat bilan boshlanadi: undan Axillesning g‘azabini kuylash so‘raladi — bu g‘azab ko‘p yunonlarni halok qilgan, va u Agamemnon bilan Axilles nizosidan boshlangan.',
        reveal: [{ q: 'Dostonning asosiy mavzusi nima?', a: 'Axillesning g‘azabi va uning dahshatli oqibatlari; kengroq — urush, shon-shuhrat va inson taqdiri.' }],
      },
      {
        title: 'Muallifning urushga munosabati',
        emoji: '🕊️',
        list: [
          'Andromaxaning yetimlik va asirlik haqidagi nolasi.',
          'Priam va Hekubaning iltijosi.',
          'Tinchlik davrida ayollar kir yuvgan hovuzlar tasviri.',
          'Jasadning tahqirlanishi va shaharning azaga botishi.',
        ],
        reveal: [{ q: 'Bu o‘rinlar nimani ko‘rsatadi?', a: 'Homer qahramonlikni madh etsa ham, urushning dahshati va insoniy fojiasini yashirmaydi (taxminiy talqin).' }],
      },
      {
        title: 'Psixologizm',
        emoji: '💭',
        rule: 'Asarda qahramonning ichki dunyosi, o‘y-kechinmalarining tasvirlanishi psixologizm deyiladi. Kechinmalar bevosita (o‘ylari, hislari bayoni) yoki bilvosita (xatti-harakati, nutqi, boshqalarga munosabati) ochiladi.',
        ruleLabel: 'Ta’rif',
        table: {
          head: ['Usul', 'Hektordan misol'],
          rows: [
            ['Bevosita', 'Hektorning o‘z-o‘zi bilan suhbati: «Jangdan qochib shaharga kirsam, isnodga qolgum!»'],
            ['Bilvosita', 'Dubulg‘ani yechib, o‘g‘lini erkalashi; Axillesni ko‘rib qochishi'],
          ],
        },
      },
      {
        title: 'Hektor va Axill',
        emoji: '⚔️',
        table: {
          head: ['Xususiyat', 'Hektor', 'Axill'],
          rows: [
            ['Maqsad', 'shahar va oilani himoya', 'do‘st qasosi, shon'],
            ['Kuch', 'jasur, lekin insoniy qo‘rquv bor', 'ma’buda farzandi, deyarli yengilmas'],
            ['Munosabat', 'mehribon ota va er', 'g‘azabi jilovsiz'],
            ['Raqibga', 'jasadni tahqirlamaslikni taklif qiladi', 'rad etadi, jasadni sudraydi'],
          ],
        },
        vs: {
          q: 'Muallif kimga ko‘proq xayrixoh?',
          a: { t: 'Hektor', pts: ['Uning oilasi, kechinmalari batafsil', 'Zevs ham unga achinadi'] },
          b: { t: 'Axill', pts: ['Doston uning g‘azabi haqida', 'U g‘olib va yunonlar qahramoni'] },
        },
      },
      {
        title: 'Taqdiri azal',
        emoji: '⚖️',
        text: 'Yunonlar e’tiqodida ma’budlar irodasi va taqdir hamma narsani hal qiladi: Apollon Hektorga madad beradi, Afina aldaydi, Zevs tarozida o‘lim qur’asini tortadi.',
        reveal: [{ q: 'Ma’budlar aralashmasa, voqea qanday kechardi?', a: 'Erkin javob: balki Hektor shaharga qochib qutulardi yoki jang uzoqroq davom etardi.' }],
        mission: { t: 'Guruhlarda (darslik)', d: 'Dostondan sizga eng ta’sir qilgan lavhani tanlab, 3 daqiqalik taqdimot tayyorlang: nega tanladingiz, qanday badiiy vosita bor?', sec: 600 },
      },
    ],
    pairs: [
      ['psixologizm', 'qahramon ichki dunyosi tasviri'],
      ['bevosita tasvir', 'o‘y va hislar bayoni'],
      ['bilvosita tasvir', 'xatti-harakat va nutq orqali'],
      ['taqdiri azal', 'oldindan belgilangan qismat'],
      ['Axillesning g‘azabi', 'dostonning bosh mavzusi'],
      ['Agamemnon', 'Axilles bilan nizolashgan sarkarda'],
      ['muqaddima murojaati', 'ma’budaga iltijo'],
    ],
    quiz: [
      { q: 'Doston nima bilan boshlanadi?', options: ['ma’budaga murojaat', 'urush tasviri', 'Hektor nutqi', 'Troya tavsifi'], answer: 0 },
      { q: 'Dostonning bosh mavzusi?', options: ['Axillesning g‘azabi', 'Odisseyning qaytishi', 'Yelenaning go‘zalligi', 'Troyaning qurilishi'], answer: 0 },
      { q: 'Psixologizm nima?', options: ['qahramon ichki dunyosi tasviri', 'peyzaj', 'qofiya', 'syujet'], answer: 0 },
      { q: 'Dubulg‘ani yechish — qanday tasvir?', options: ['bilvosita', 'bevosita', 'peyzaj', 'portret'], answer: 0 },
      { q: 'Kim jasadni tahqirlamaslikni taklif qiladi?', options: ['Hektor', 'Axilles', 'Afina', 'Zevs'], answer: 0 },
      { q: 'Qaysi ma’bud Hektorga oxirigacha madad beradi?', options: ['Apollon', 'Afina', 'Hera', 'Ares'], answer: 0 },
      { q: 'Axilles nizosi kim bilan boshlangan?', options: ['Agamemnon', 'Menelay', 'Priam', 'Paris'], answer: 0 },
    ],
    sort: {
      categories: ['Bevosita tasvir', 'Bilvosita tasvir'],
      items: [
        { text: 'Hektorning ichki monologi', cat: 0 }, { text: 'Hektorning qochishi', cat: 1 },
        { text: '«isnodga qolgum» degan o‘yi', cat: 0 }, { text: 'dubulg‘ani yechishi', cat: 1 },
        { text: 'qo‘rquvining bayoni', cat: 0 }, { text: 'Parisni koyishi', cat: 1 },
        { text: '«Ne nadomat!» degan o‘yi', cat: 0 }, { text: 'qilich bilan hamlasi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Psixologizmning ikki usuli?', a: 'Bevosita — o‘y va hislar bayoni; bilvosita — xatti-harakat, nutq, munosabat.' },
      { q: 'Hektor qayerda epik qahramon, qayerda oddiy inson?', a: 'Jangda — epik qahramon; xotini va o‘g‘li bilan — mehribon er va ota, qochganda — qo‘rquvni his qiluvchi inson.' },
      { q: 'Homerning urushga munosabati qanday?', a: 'Qahramonlikni ulug‘laydi, lekin urushning fojiasini ham ko‘rsatadi.' },
      { q: 'Taqdiri azal dostonda qanday aks etgan?', a: 'Ma’budlar voqealarga aralashadi, Zevs tarozida qismatni hal qiladi.' },
      { q: '«Iliada» nega jahon durdonasi?', a: 'Abadiy mavzular — burch, sevgi, g‘azab, o‘lim — va ta’sirli tasvir; ko‘plab san’at asarlariga asos bo‘lgan.' },
    ],
    odd: [
      { items: ['g‘azab', 'burch', 'taqdir', 'telefon'], answer: 3, why: 'Qolganlari doston mavzulari.' },
      { items: ['Apollon', 'Afina', 'Zevs', 'Mitra'], answer: 3, why: 'Mitra yunon ma’budi emas.' },
      { items: ['monolog', 'nutq', 'xatti-harakat', 'qofiya'], answer: 3, why: 'Qolganlari psixologizm vositalari.' },
    ],
    debate: [
      { claim: 'Homer Hektorga ko‘proq xayrixoh.', pro: 'Hektorning ichki dunyosi batafsil, uning o‘limi fojiali tasvirlangan.', con: 'Doston yunonlar uchun yaratilgan, uning qahramoni — Axilles.' },
      { claim: 'Odam taqdiridan qochib qutula olmaydi.', pro: 'Doston shuni ko‘rsatadi: Hektor qochsa ham taqdir uni topdi.', con: 'Inson tanlovi va harakati taqdirni o‘zgartira oladi.' },
    ],
    creative: [
      { task: 'Hektorning bir lahzadagi kechinmasini bevosita usulda 2 gapda yozing.', time: 90 },
      { task: 'Xuddi shu kechinmani bilvosita — faqat harakat orqali ko‘rsating.', time: 90 },
      { task: '«Iliada»ga o‘zingizning muqobil yakuningizni 3 gapda yozing.', time: 150 },
    ],
  },

  /* ===================== 14. Odisseya va Alpomish ===================== */
  {
    id: 'ad10-odisseya-alpomish',
    source: 'I chorak • 14-dars • 56–65-betlar',
    title: 'Antik adabiyot va o‘zbek xalq og‘zaki ijodi: «Odisseya» va «Alpomish» dostonlari qiyosiy tahlili',
    short: 'Odisseyning qaytishi, Penelopa va kuyovlar, kamon sinovi; Qultoy qiyofasidagi Alpomish va Ultontozning to‘yi',
    theme: { emoji: '🏹', grad: 'from-sky-800 via-amber-600 to-orange-500', border: 'border-amber-200', tag: 'Qiyosiy tahlil • Epos' },
    lesson: [
      {
        title: '«Odisseya» syujeti',
        emoji: '⛵',
        steps: [
          { e: '🌊', t: 'Adashish', d: 'Troya urushidan keyin Itaka shohi Odissey Poseydon g‘azabi tufayli 10 yil uyiga qaytolmaydi.' },
          { e: '🧶', t: 'Penelopa', d: 'Kuyovlar unga uylanmoqchi; u kafanlik to‘qib bo‘lgach turmushga chiqaman deb, kechasi so‘kib yuboradi.' },
          { e: '👦', t: 'Telemax', d: 'O‘g‘li otasini izlaydi; Odissey Kalipso orolidan ozod bo‘ladi.' },
          { e: '🧓', t: 'Gadoy qiyofasi', d: 'Afina yordamida qiyofasini o‘zgartirib uyiga keladi; enagasi uni chandig‘idan taniydi.' },
          { e: '🏹', t: 'Kamon sinovi', d: 'Odissey kamonidan o‘qni 12 halqadan o‘tkazgan kishiga Penelopa turmushga chiqadi — buni faqat Odissey uddalaydi va kuyovlarni jazolaydi.' },
        ],
      },
      {
        title: '«Odisseya»dan: kamon',
        emoji: '🎯',
        text: 'Qodir Mirmuhamedov tarjimasidan (o‘z so‘zimiz bilan): kuyovlar kamonni ega olmay, xijolatga qolishadi. Gadoy-musofir kamonni sinashga ruxsat so‘raydi, kuyovlar uni mazax qiladi. Penelopa ruxsat beradi, Telemax kamonni otasiga yetkazishni buyuradi. Odissey kamon ipini xuddi soz torini chertgandek tortadi va o‘qni hamma halqalardan o‘tkazadi.',
        quote: { text: 'u ko‘kdagi qaldirg‘ochday vizillab ketdi', by: '«Odisseya», kamon ipi haqida' },
      },
      {
        title: '«Alpomish»dan: Ultontozning to‘yi',
        emoji: '🎉',
        text: 'Yetti yil qalmoq yurtida bandi bo‘lgan Alpomish qul Qultoy qiyofasida Barchinga uylanayotgan Ultontozning to‘yiga keladi.',
        list: [
          'O‘t yoqqich bo‘lib, bir qozon oshni pishmay turib quritib qo‘yadi.',
          'Bakovul Farmonqul Yodgorni kapgir bilan urganda, «Qultoy» uni koyib, Yodgorga ilik beradi.',
          'Barchin o‘g‘lining kulib kelganini ko‘rib, «Qultoy bo‘lib otang kelgan» deb sezadi.',
          'Qullarning yoylari «Qultoy» qo‘lida sinib ketadi.',
          'Yodgor otasining o‘n to‘rt botmonlik yoyini sudrab keladi; «Qultoy» uni tortib, chinor shoxini o‘q bilan yulib tushiradi.',
        ],
      },
      {
        title: 'O‘xshash motivlar',
        emoji: '🔗',
        table: {
          head: ['«Odisseya»', '«Alpomish»'],
          rows: [
            ['gadoy qiyofasidagi Odissey', 'Qultoy qiyofasidagi Alpomish'],
            ['vafodor Penelopa', 'vafodor Barchin'],
            ['o‘g‘li Telemax', 'o‘g‘li Yodgor'],
            ['kuyovlar', 'Ultontoz'],
            ['enaga chandiqdan taniydi', 'Barchin sezadi; Qultoy belgidan taniydi'],
            ['Odissey kamoni', 'o‘n to‘rt botmonlik yoy'],
          ],
        },
      },
      {
        title: 'Nega o‘xshaydi?',
        emoji: '🤔',
        vs: {
          q: 'O‘xshashlik sababi nimada?',
          a: { t: 'Umumiy inson tajribasi', pts: ['Uzoq safar va qaytish har xalqda bor', 'Vafo, sadoqat, adolat — umuminsoniy qadriyat'] },
          b: { t: 'Madaniy aloqalar', pts: ['Qadimdan xalqlar savdo va ko‘chishlar orqali hikoya almashgan', 'Mushtarak qadimiy afsonalar'] },
        },
        mission: { t: 'Guruhlarda (darslik)', d: 'Uch ustunli jadval to‘ldiring: «Odisseya»ga xos, «Alpomish»ga xos, ikkalasiga xos jihatlar — har biriga kamida 3 tadan.', sec: 420 },
      },
    ],
    pairs: [
      ['Odissey', 'Itaka shohi'],
      ['Penelopa', 'Odisseyning vafodor rafiqasi'],
      ['Telemax', 'Odisseyning o‘g‘li'],
      ['Alpomish', 'Qultoy qiyofasida qaytgan botir'],
      ['Barchin', 'Alpomishning vafodor yori'],
      ['Yodgor', 'Alpomishning o‘g‘li'],
      ['Ultontoz', 'Barchinga uylanmoqchi bo‘lgan'],
      ['Poseydon', 'dengiz ma’budi'],
    ],
    quiz: [
      { q: 'Odissey nega uyiga qaytolmaydi?', options: ['Poseydon g‘azabi tufayli', 'urush davom etgani uchun', 'yo‘lni unutgani uchun', 'kasal bo‘lgani uchun'], answer: 0 },
      { q: 'Penelopa kuyovlarni qanday aldaydi?', options: ['kunduz to‘qiganini kechasi so‘kib', 'qochib ketib', 'kasal bo‘lib', 'sehr bilan'], answer: 0 },
      { q: 'Odisseyni chandig‘idan kim taniydi?', options: ['enagasi', 'Penelopa', 'Telemax', 'kuyovlar'], answer: 0 },
      { q: 'Alpomish qaysi qiyofada qaytadi?', options: ['Qultoy', 'gadoy', 'savdogar', 'baxshi'], answer: 0 },
      { q: 'Yodgorni kim urib yig‘latadi?', options: ['bakovul Farmonqul', 'Ultontoz', 'Qultoy', 'Barchin'], answer: 0 },
      { q: 'Alpomish yoyi necha botmon?', options: ['o‘n to‘rt', 'yetti', 'qirq', 'uch'], answer: 0 },
      { q: 'Telemaxga «Alpomish»da kim mos keladi?', options: ['Yodgor', 'Qultoy', 'Ultontoz', 'Boysari'], answer: 0 },
    ],
    sort: {
      categories: ['«Odisseya»', '«Alpomish»'],
      items: [
        { text: 'Penelopa', cat: 0 }, { text: 'Barchin', cat: 1 },
        { text: 'Telemax', cat: 0 }, { text: 'Yodgor', cat: 1 },
        { text: '12 halqa', cat: 0 }, { text: 'chinor shoxi', cat: 1 },
        { text: 'Itaka', cat: 0 }, { text: 'Qo‘ng‘irot', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Ultontozning to‘yidagi voqealar',
        items: [
          '«Qultoy» to‘yga kelib, o‘t yoqqich bo‘ladi',
          'Bakovul Yodgorni kapgir bilan uradi',
          '«Qultoy» Yodgorga ilik beradi',
          'Barchin «Qultoy» — Alpomish ekanini sezadi',
          'Qullarning yoylari «Qultoy» qo‘lida sinadi',
          'Yodgor otasining yoyini olib keladi',
          'O‘q chinor shoxini yulib ketadi',
        ],
      },
    ],
    qa: [
      { q: '«Odisseya» nima haqida?', a: 'Itaka shohi Odisseyning Troya urushidan keyin uyiga qaytish yo‘lidagi sarguzashtlari.' },
      { q: 'Penelopa qanday sinov qo‘yadi?', a: 'Odissey kamonidan o‘qni 12 halqadan o‘tkazgan kishiga turmushga chiqadi.' },
      { q: 'Alpomish to‘yda kuchini qanday ko‘rsatadi?', a: 'Qullarning yoylarini sindiradi, o‘n to‘rt botmonlik yoyni tortib, chinor shoxini o‘q bilan yuladi.' },
      { q: 'Ikki dostondagi o‘xshash motivlar?', a: 'Uzoq ayriliq, qiyofa o‘zgartirib qaytish, vafodor yor, o‘g‘il, raqib kuyovlar, qahramon kamoni.' },
      { q: 'Farqlari nimada?', a: '«Odisseya»da ma’budlar faol; «Alpomish»da xalq turmushi, to‘y urf-odatlari, baxshiyona she’rlar.' },
    ],
    odd: [
      { items: ['Penelopa', 'Telemax', 'Odissey', 'Barchin'], answer: 3, why: 'Barchin «Alpomish»dan.' },
      { items: ['Yodgor', 'Ultontoz', 'Qultoy', 'Evrikleya'], answer: 3, why: 'Evrikleya — Odisseyning enagasi.' },
      { items: ['kamon', 'yoy', 'o‘q', 'tarozi'], answer: 3, why: 'Qolganlari ikkala dostondagi sinov qurollari.' },
    ],
    debate: [
      { claim: 'Barchin Penelopadan ham vafodorroq.', pro: 'U yetti yil kutdi va o‘g‘lini yolg‘iz o‘stirdi.', con: 'Penelopa yigirma yil kutdi va kuyovlarni aql bilan aldadi.' },
      { claim: 'Qahramon kuchini emas, aqlini ko‘rsatishi kerak.', pro: 'Odissey ayyorligi bilan mashhur.', con: 'Xalq dostonlarida kuch — adolat timsoli.' },
    ],
    creative: [
      { task: 'Odissey va Alpomish uchrashib qolsa, bir-biriga nima deyishardi? 4 replikali dialog.', time: 150 },
      { task: 'Yodgor va Telemax uchun umumiy bitta sifat toping va dalillang.', time: 60 },
      { task: 'Ultontozning to‘yi sahnasiga sarlavha o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 15. O‘xshash motivlar ===================== */
  {
    id: 'ad10-motivlar',
    source: 'I chorak • 15-dars • 56–65-betlar',
    title: '«Odisseya» va «Alpomish» dostonlaridagi o‘xshash motivlarni solishtirish',
    short: 'Motiv tushunchasi; qaytish, tanib olish, sinov, vafodor yor motivlari; farqlar sababi',
    theme: { emoji: '🧭', grad: 'from-amber-700 via-orange-600 to-sky-600', border: 'border-orange-200', tag: 'Motivlar • Qiyos' },
    lesson: [
      {
        title: 'Motiv nima?',
        emoji: '🔁',
        rule: 'Motiv — turli asarlarda takrorlanadigan barqaror syujet unsuri yoki holat (masalan, uzoq safardan qaytish, qiyofa o‘zgartirish, tanib olish).',
        ruleLabel: 'Ta’rif (taxminiy, darslikdan tashqari)',
        cards: [
          { e: '🛤️', t: 'Qaytish', d: 'Uzoq ayriliqdan keyin uyga qaytish.' },
          { e: '🎭', t: 'Qiyofa', d: 'Qahramon tanilmay yuradi.' },
          { e: '🔎', t: 'Tanib olish', d: 'Belgi, chandiq yoki ishora orqali.' },
          { e: '🏹', t: 'Sinov', d: 'Faqat qahramon uddalaydigan ish.' },
          { e: '💍', t: 'Vafo', d: 'Yor kutadi, majburiy nikohdan qochadi.' },
          { e: '👦', t: 'O‘g‘il', d: 'Ota ishini davom ettiradigan farzand.' },
        ],
      },
      {
        title: 'Motivlar qiyosi',
        emoji: '📊',
        table: {
          head: ['Motiv', '«Odisseya»', '«Alpomish»'],
          rows: [
            ['Ayriliq muddati', '20 yil (10 yil urush, 10 yil safar)', '7 yil asirlik'],
            ['Kim yordam beradi', 'ma’buda Afina', 'xalq, Qultoy, o‘g‘li Yodgor'],
            ['Qiyofa', 'gadoy chol', 'qul Qultoy'],
            ['Sinov quroli', 'Odissey kamoni, 12 halqa', 'o‘n to‘rt botmonlik yoy, chinor'],
            ['Raqib', 'ko‘p kuyovlar', 'Ultontoz'],
          ],
        },
        note: '«Odisseya» uchun 20 yil — umumiy ma’lumot; darslikda «urush tugaganidan o‘n yil o‘tib» deyilgan.',
      },
      {
        title: 'Farqlar nimani ko‘rsatadi?',
        emoji: '🌍',
        vs: {
          q: 'Farqlarning asosiy sababi?',
          a: { t: 'Yunon dunyoqarashi', pts: ['Ma’budlar irodasi va mifologiya', 'Dengiz va orollar dunyosi'] },
          b: { t: 'O‘zbek (turkiy) dunyoqarashi', pts: ['Xalq turmushi, to‘y, urf-odat', 'Dasht, chorvachilik, el-yurt birligi'] },
        },
      },
      {
        title: 'Tez tahlil',
        emoji: '⚡',
        reveal: [
          { q: 'Odisseyning qiyofasini kim o‘zgartiradi?', a: 'Afina.' },
          { q: 'Alpomish Qultoy qiyofasini qanday oladi?', a: 'Qul Qultoyning kiyimini kiyib, uning qiyofasida keladi (dostonning to‘liq matnida).' },
          { q: 'Ikkalasida ham qahramon nega darhol o‘zini oshkor qilmaydi?', a: 'Avval vaziyatni bilib, yovni ehtiyotsiz qoldirib, adolatli jazo berish uchun.' },
        ],
        mission: { t: 'Motivlar ovi', d: 'Har jamoa o‘zi bilgan boshqa ertak, film yoki asardan «qaytish» yoki «tanib olish» motivini topib aytadi.', sec: 300 },
      },
    ],
    pairs: [
      ['motiv', 'takrorlanuvchi syujet unsuri'],
      ['qaytish motivi', 'ayriliqdan keyin uyga kelish'],
      ['tanib olish', 'belgi yoki chandiq orqali'],
      ['sinov motivi', 'kamon yoki yoy'],
      ['Afina', 'Odisseyga yordam beradi'],
      ['Qultoy', 'Alpomish kiygan qiyofa'],
      ['12 halqa', 'Penelopa sinovi'],
    ],
    quiz: [
      { q: 'Motiv nima?', options: ['takrorlanuvchi syujet unsuri', 'she’r vazni', 'kitob nomi', 'muallif taxallusi'], answer: 0 },
      { q: 'Alpomish necha yil asirlikda bo‘lgan?', options: ['yetti', 'yigirma', 'uch', 'qirq'], answer: 0 },
      { q: 'Odisseyga kim yordam beradi?', options: ['Afina', 'Poseydon', 'Zevsning o‘g‘li', 'Kalipso'], answer: 0 },
      { q: 'Ikkala dostonda umumiy sinov quroli?', options: ['kamon/yoy', 'qilich', 'nayza', 'tarozi'], answer: 0 },
      { q: '«Odisseya»dagi raqiblar?', options: ['kuyovlar', 'qalmoqlar', 'devlar', 'troyaliklar'], answer: 0 },
      { q: 'Farqlarning sababi?', options: ['xalqlar dunyoqarashi', 'qog‘oz sifati', 'kitob hajmi', 'muqova'], answer: 0 },
      { q: 'Qahramon nega darhol o‘zini oshkor qilmaydi?', options: ['vaziyatni bilib, adolatli jazo berish uchun', 'qo‘rqqani uchun', 'unutgani uchun', 'uyalgani uchun'], answer: 0 },
    ],
    sort: {
      categories: ['Motiv', 'Motiv emas'],
      items: [
        { text: 'uzoq safardan qaytish', cat: 0 }, { text: 'kitob muqovasi', cat: 1 },
        { text: 'qiyofa o‘zgartirish', cat: 0 }, { text: 'sahifa raqami', cat: 1 },
        { text: 'tanib olish', cat: 0 }, { text: 'nashriyot nomi', cat: 1 },
        { text: 'qahramon sinovi', cat: 0 }, { text: 'shrift turi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ikki dostondagi asosiy umumiy motivlar?', a: 'Qaytish, qiyofa o‘zgartirish, tanib olish, kamon sinovi, vafodor yor, o‘g‘il.' },
      { q: 'Nega turli xalqlarda o‘xshash motivlar bor?', a: 'Umumiy inson tajribasi va qadimiy madaniy aloqalar tufayli.' },
      { q: 'Farqlar xalqlar haqida nima deydi?', a: 'Yunonlarda ma’budlar va dengiz dunyosi, o‘zbeklarda el-yurt, to‘y va dasht hayoti muhim.' },
      { q: '«Tanib olish» qanday amalga oshadi?', a: '«Odisseya»da enaga chandiqdan taniydi; «Alpomish»da Barchin o‘g‘lining kulib kelishidan sezadi.' },
      { q: 'Sinov motivi nimani ko‘rsatadi?', a: 'Haqiqiy qahramonni soxta raqiblardan ajratadi.' },
    ],
    odd: [
      { items: ['qaytish', 'tanib olish', 'sinov', 'muqova'], answer: 3, why: 'Muqova motiv emas.' },
      { items: ['Afina', 'Poseydon', 'Kalipso', 'Barchin'], answer: 3, why: 'Barchin «Alpomish»dan.' },
      { items: ['gadoy', 'Qultoy', 'cho‘pon', 'shoh'], answer: 3, why: 'Shoh — yashirin qiyofa emas.' },
    ],
    debate: [
      { claim: 'O‘xshash motivlar bir dostondan ikkinchisiga ko‘chgan.', pro: 'Qadimdan xalqlar hikoya almashgan.', con: 'Har xalq o‘z hayotidan mustaqil yaratgan.' },
      { claim: '«Alpomish» «Odisseya»dan qolishmaydi.', pro: 'U ham ming yillik, boy va betakror epos.', con: '«Odisseya» butun jahon adabiyotiga ko‘proq ta’sir qilgan.' },
    ],
    creative: [
      { task: 'Bugungi hayotdan «qaytish» motivi bilan 3 gaplik hikoya tuzing.', time: 150 },
      { task: 'Bir zamonaviy film yoki multfilmdan «tanib olish» motivini toping va bir gapda tushuntiring.', time: 60 },
      { task: 'O‘zingiz yangi motiv o‘ylab toping va nomlang.', time: 60 },
    ],
  },

  /* ===================== 16. Takrorlash ===================== */
  {
    id: 'ad10-takrorlash-1',
    source: 'I chorak • 16-dars • 66–67-betlar',
    title: 'Takrorlash',
    short: 'I chorak: tahlil metodlari, «Go‘ro‘g‘li», qadimgi dunyo, «Iliada», «Odisseya» va «Alpomish»; qadimgi asarlarda mushtarak g‘oyalar',
    theme: { emoji: '🗺️', grad: 'from-gray-800 via-amber-700 to-orange-400', border: 'border-amber-200', tag: 'Takrorlash • I chorak' },
    lesson: [
      {
        title: 'Chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🔍', t: 'Badiiy tahlil', d: 'Ijtimoiy va biografik metodlar; «Ko‘saklar», «Aldanish».' },
          { e: '🐎', t: '«Go‘ro‘g‘li»', d: 'Turkumlar, Po‘lkan va Xorazm variantlari, doston poetikasi.' },
          { e: '🏺', t: 'Qadimgi dunyo', d: 'Gilgamesh, «Avesto», «Mahabharata», antik adabiyot.' },
          { e: '🛡️', t: '«Iliada»', d: 'Hektor va Axill, psixologizm, taqdiri azal.' },
          { e: '🏹', t: '«Odisseya» va «Alpomish»', d: 'O‘xshash motivlar.' },
        ],
      },
      {
        title: 'Epik qahramon belgilari',
        emoji: '🦸',
        reveal: [
          { q: 'Go‘ro‘g‘li, Alpomish, Axill, Odisseyda umumiy 3 xususiyat?', a: 'G‘ayrioddiy kuch yoki tug‘ilish, el va yaqinlar uchun kurash, homiylik (ilohiy yoki xalq).' },
          { q: 'Nega epik qahramon shunday tasvirlangan?', a: 'Xalq ideali — adolat, kuch va sadoqat timsoli.' },
          { q: 'Mif va ertak farqi?', a: 'Mifga qadimgi odamlar chin deb ishongan; ertak uydirma ekani ma’lum bo‘lgan.' },
        ],
      },
      {
        title: 'Mushtarak g‘oyalar',
        emoji: '🌐',
        text: 'Darslikda turli sivilizatsiyalardan parchalar berilgan: Bobil dostonidagi «Hasratchi va dono do‘st» suhbati, «Mahabharata», «Avesto» va Sofoklning «Shoh Edip»i.',
        table: {
          head: ['Asar', 'G‘oya'],
          rows: [
            ['Bobil dostoni', 'G‘amga botma, yaxshi niyat qil — yaxshi kunlar qaytadi'],
            ['«Mahabharata»', 'Gunoh izsiz yo‘qolmaydi — tabiat va qalb hammasini ko‘radi'],
            ['«Avesto»', 'Ezgulik yolg‘on va yovuzlikka qarshi kurashadi'],
            ['«Shoh Edip»', 'Haddidan oshgan, haromdan qaytmagan odam jazodan qutulmas'],
          ],
        },
        reveal: [{ q: 'Bu g‘oyalar nega o‘xshash?', a: 'Hamma xalqlar ezgulik, adolat va axloq haqida bir xil savollarni o‘ylagan.' }],
        note: 'G‘oyalar mazmunan o‘z so‘zimiz bilan berildi.',
      },
      {
        title: 'O‘yin: kim, qayerdan?',
        emoji: '🎲',
        reveal: [
          { q: 'Rustambek', a: '«Go‘ro‘g‘lining tug‘ilishi» (Po‘lkan varianti) — tutingan tog‘a.' },
          { q: 'Andromaxa', a: '«Iliada» — Hektorning rafiqasi.' },
          { q: 'Enkidu', a: 'Gilgamesh dostoni — Gilgameshning do‘sti.' },
          { q: 'Telemax', a: '«Odisseya» — Odisseyning o‘g‘li.' },
          { q: 'Jig‘olibek', a: '«Go‘ro‘g‘li» Xorazm varianti — bobo.' },
        ],
        mission: { t: 'Yozma (darslik)', d: 'Qadimgi dunyo asarlaridan o‘zingiz kashf qilgan 3 yangi ma’lumotni jadvalga yozing: ma’lumot — sivilizatsiya — asar.', sec: 600 },
      },
    ],
    pairs: [
      ['ijtimoiy metod', 'davr bilan bog‘lab o‘qish'],
      ['biografik metod', 'muallif hayoti bilan bog‘lab o‘qish'],
      ['Po‘lkan', '«Go‘ro‘g‘lining tug‘ilishi» varianti'],
      ['Gilgamesh', 'Mesopotamiya eposi'],
      ['Hektor', '«Iliada»'],
      ['Penelopa', '«Odisseya»'],
      ['Yodgor', '«Alpomish»'],
      ['psixologizm', 'ichki dunyo tasviri'],
    ],
    quiz: [
      { q: '«Ko‘saklar»ni qaysi metod bilan tahlil qildik?', options: ['ijtimoiy', 'biografik', 'statistik', 'lingvistik'], answer: 0 },
      { q: 'Go‘ro‘g‘lini Xorazm variantida kim emizadi?', options: ['echki', 'baytal', 'sigir', 'tuya'], answer: 0 },
      { q: '«Avesto» qaysi dinning kitobi?', options: ['zardushtiylik', 'buddizm', 'hinduizm', 'yahudiylik'], answer: 0 },
      { q: 'Hektorni kim halok qiladi?', options: ['Axilles', 'Paris', 'Menelay', 'Odissey'], answer: 0 },
      { q: 'Alpomish qaysi qiyofada qaytadi?', options: ['Qultoy', 'gadoy', 'savdogar', 'cho‘pon'], answer: 0 },
      { q: '«Shoh Edip» muallifi?', options: ['Sofokl', 'Homer', 'Esxil', 'Vergiliy'], answer: 0 },
      { q: 'Mif va ertak farqi?', options: ['mifga chin deb ishonilgan', 'mif uzunroq', 'ertak she’rda', 'farqi yo‘q'], answer: 0 },
    ],
    sort: {
      categories: ['O‘zbek xalq og‘zaki ijodi', 'Jahon adabiyoti'],
      items: [
        { text: '«Go‘ro‘g‘li»', cat: 0 }, { text: '«Iliada»', cat: 1 },
        { text: '«Alpomish»', cat: 0 }, { text: '«Odisseya»', cat: 1 },
        { text: 'Po‘lkan shoir', cat: 0 }, { text: 'Homer', cat: 1 },
        { text: 'To‘maris afsonasi', cat: 0 }, { text: 'Gilgamesh', cat: 1 },
      ],
    },
    qa: [
      { q: 'Badiiy tahlilning qaysi ikki metodini o‘rgandik?', a: 'Ijtimoiy va biografik.' },
      { q: '«Go‘ro‘g‘li»ning ikki turkumi?', a: 'G‘arbiy (Ko‘ro‘g‘li) va sharqiy (Go‘ro‘g‘li).' },
      { q: 'Antik adabiyot qaysi davr?', a: 'Mil. avv. I mingyillikdan milodiy V asrgacha.' },
      { q: '«Iliada»ning asosiy qahramonlari?', a: 'Hektor va Axill; Priam, Andromaxa, Paris, Yelena.' },
      { q: '«Odisseya» va «Alpomish»dagi umumiy motivlar?', a: 'Qaytish, qiyofa, tanib olish, kamon sinovi, vafodor yor.' },
    ],
    odd: [
      { items: ['Go‘ro‘g‘li', 'Alpomish', 'Axilles', 'Cho‘lpon'], answer: 3, why: 'Cho‘lpon — shoir; qolganlari epik qahramonlar.' },
      { items: ['«Iliada»', '«Odisseya»', '«Eneida»', '«Avesto»'], answer: 3, why: '«Avesto» antik epos emas.' },
      { items: ['Rustambek', 'Hamza', 'Bibi Hilol', 'Penelopa'], answer: 3, why: 'Penelopa «Odisseya»dan.' },
    ],
    debate: [
      { claim: 'Qadimgi asarlardagi g‘oyalar bugun ham dolzarb.', pro: 'Adolat, sadoqat, ezgulik — abadiy qadriyatlar.', con: 'Bugungi muammolar boshqacha: texnologiya, ekologiya.' },
      { claim: 'Epik qahramon bugun ham kerak.', pro: 'Yoshlarga ibrat bo‘ladi.', con: 'Bugun qahramon — oddiy halol inson.' },
    ],
    creative: [
      { task: 'Choraqdagi eng yoqqan qahramoningizga bir gaplik «tabrik» yozing.', time: 60 },
      { task: 'Go‘ro‘g‘li va Hektorni bitta sahnada uchrashtiring — 3 gap.', time: 120 },
      { task: 'Chorak mavzulari bo‘yicha 3 ta test savoli tuzing.', time: 120 },
    ],
  },

  /* ===================== 17. 1-CHSB ===================== */
  {
    id: 'ad10-chsb-1',
    source: 'I chorak • 17-dars • 1-CHSB (40 ball)',
    title: '1-CHSB. Test (40 ball)',
    short: 'I chorak asarlari bo‘yicha tez takrorlash, test tuzilmasi va tayyorgarlik o‘yinlari',
    theme: { emoji: '🏁', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'Chorak yakuni — 40 ball',
        emoji: '🏁',
        text: 'Bugun I chorak davomida o‘rganilgan asarlar bo‘yicha test topshiramiz. Avval tez takrorlash.',
        facts: [
          { n: '40', l: 'ball — maksimal' },
          { n: '6', l: 'asosiy asar' },
          { n: '2', l: 'tahlil metodi' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: '«Qora qish» — «qora o‘lka» — qaysi she’r?', a: 'Cho‘lpon, «Ko‘saklar».' },
          { q: '«Aldanish»ning ikki talqini?', a: 'Ijtimoiy (istiqlol orzusi) va biografik (ilk muhabbat).' },
          { q: 'Go‘ro‘g‘lining tutingan tog‘asi?', a: 'Rustambek.' },
          { q: 'Gilgameshning do‘sti?', a: 'Enkidu.' },
          { q: 'Troyani uch marta aylanib quvlagan kim?', a: 'Axilles Hektorni.' },
          { q: 'Penelopa sinovi?', a: 'Odissey kamonidan o‘qni 12 halqadan o‘tkazish.' },
          { q: 'Alpomish yoyining og‘irligi?', a: 'O‘n to‘rt botmon.' },
        ],
      },
      {
        title: 'Test tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 20 ta savol (har biri 1 ball)', '20'],
            ['2', 'Moslashtirish: qahramon — asar (10 juft)', '10'],
            ['3', 'Qisqa javob: 2 ta savolga 3–4 gapdan', '10'],
          ],
        },
      },
      {
        title: 'Muvaffaqiyat sirlari',
        emoji: '🔑',
        cards: [
          { e: '👀', t: 'Diqqat bilan o‘qing', d: 'Savolni oxirigacha o‘qing, kalit so‘zni belgilang.' },
          { e: '⏰', t: 'Vaqtni taqsimlang', d: 'Qiyin savolga osilib qolmang — oxirida qayting.' },
          { e: '📚', t: 'Dalil keltiring', d: 'Qisqa javobda asardan misol yozing.' },
          { e: '✅', t: 'Tekshiring', d: 'Oxirgi 3 daqiqani tekshirishga qoldiring.' },
        ],
        mission: { t: 'Test', d: 'Ish varaqasini oling, vaqt boshlandi! Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Cho‘lpon', '«Ko‘saklar», «Aldanish»'],
      ['Po‘lkan', '«Go‘ro‘g‘lining tug‘ilishi»'],
      ['Homer', '«Iliada», «Odisseya»'],
      ['Esxil', '«Zanjirband Prometey»'],
      ['Sofokl', '«Shoh Edip»'],
      ['Svift', '«Gulliverning sayohatlari»'],
      ['Fozil Yo‘ldosh o‘g‘li', '«Alpomish»'],
      ['Vergiliy', '«Eneida»'],
    ],
    quiz: [
      { q: 'Biografik metod asarni nima bilan bog‘laydi?', options: ['muallif hayoti bilan', 'davr iqtisodi bilan', 'nashriyot bilan', 'qofiya bilan'], answer: 0 },
      { q: 'G‘arbiy turkum qahramoni?', options: ['Ko‘ro‘g‘li', 'Go‘ro‘g‘li', 'Alpomish', 'Rustam'], answer: 0 },
      { q: 'Go‘ro‘g‘li Po‘lkan variantida necha yoshda ota yurtiga ketadi?', options: ['yetti', 'uch', 'o‘n besh', 'qirq'], answer: 0 },
      { q: '«Marhumlar kitobi» qaysi xalqniki?', options: ['Qadimgi Misr', 'Hindiston', 'Xitoy', 'Yunoniston'], answer: 0 },
      { q: 'Oltin olmani Paris kimga beradi?', options: ['Afroditaga', 'Heraga', 'Afinaga', 'Eridaga'], answer: 0 },
      { q: 'Hektorning o‘g‘li?', options: ['Astianaks', 'Telemax', 'Patrokl', 'Deifob'], answer: 0 },
      { q: 'Afina Hektorni aldash uchun kimning qiyofasiga kiradi?', options: ['Deifob', 'Priam', 'Paris', 'Polidamas'], answer: 0 },
      { q: 'Odisseyni chandig‘idan kim taniydi?', options: ['enagasi', 'Penelopa', 'Telemax', 'kuyovlar'], answer: 0 },
      { q: 'Yodgorga ilik bergan kim?', options: ['Qultoy qiyofasidagi Alpomish', 'Ultontoz', 'Barchin', 'bakovul'], answer: 0 },
      { q: 'Psixologizm nima?', options: ['qahramon ichki dunyosi tasviri', 'peyzaj', 'vazn', 'syujet'], answer: 0 },
    ],
    sort: {
      categories: ['I chorakning birinchi yarmi', 'I chorakning ikkinchi yarmi'],
      items: [
        { text: 'ijtimoiy metod', cat: 0 }, { text: '«Iliada»', cat: 1 },
        { text: '«Go‘ro‘g‘li» turkumi', cat: 0 }, { text: '«Odisseya»', cat: 1 },
        { text: 'Xorazm varianti', cat: 0 }, { text: 'Hektor va Axill', cat: 1 },
        { text: 'taassurot (1-BSB)', cat: 0 }, { text: 'o‘xshash motivlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ijtimoiy va biografik metod farqi?', a: 'Ijtimoiy — davr bilan, biografik — muallif hayoti bilan bog‘lab o‘rganadi.' },
      { q: 'Go‘ro‘g‘lining tug‘ilishida qanday fantastik voqealar bor?', a: 'Go‘rda tug‘ilish, jonivor emizishi, Xizr va qirq chiltan homiyligi, arvohning gapirishi.' },
      { q: 'Antik dramada xorning vazifasi?', a: 'Sahnadagi voqealarni sharhlash, ba’zan voqealarda qatnashish.' },
      { q: 'Hektor nega jangdan qaytmadi?', a: 'Vijdoni, el oldidagi or-nomus va mardlik odati yo‘l qo‘ymadi.' },
      { q: '«Odisseya» va «Alpomish»dagi 3 umumiy motiv?', a: 'Qiyofa o‘zgartirib qaytish, vafodor yor, kamon/yoy sinovi.' },
    ],
    odd: [
      { items: ['Hektor', 'Priam', 'Andromaxa', 'Penelopa'], answer: 3, why: 'Penelopa «Odisseya»dan; qolganlari «Iliada» troyaliklari.' },
      { items: ['Esxil', 'Sofokl', 'Yevripid', 'Po‘lkan'], answer: 3, why: 'Po‘lkan — o‘zbek baxshisi.' },
      { items: ['Rustambek', 'Xizr', 'Bibi Hilol', 'Barchin'], answer: 3, why: 'Barchin «Alpomish»dan.' },
    ],
    debate: [
      { claim: 'Test adabiyot bilimini to‘liq tekshira oladi.', pro: 'Ko‘p mavzuni tez va xolis tekshiradi.', con: 'Asarni his qilish va tahlilni test bilan o‘lchab bo‘lmaydi.' },
      { claim: 'I chorakning eng muhim asari — «Iliada».', pro: 'U jahon adabiyotining asosi.', con: '«Go‘ro‘g‘li» bizning milliy merosimiz, u muhimroq.' },
    ],
    creative: [
      { task: 'Chorak asarlaridan biriga bitta test savoli tuzing va sinfdoshingizga bering.', time: 60 },
      { task: 'Eng qiyin bo‘lgan mavzuni bir gapda tushuntirib bering.', time: 60 },
      { task: 'Chorak qahramonlaridan «sevimli»ngizni tanlab, nega tanlaganingizni yozing.', time: 90 },
    ],
  },

  /* ===================== 18. CHSB tahlili ===================== */
  {
    id: 'ad10-chsb-1-tahlil',
    source: 'I chorak • 18-dars • CHSB tahlili',
    title: 'CHSB tahlili',
    short: '1-CHSB natijalari, ko‘p uchragan xatolar, ularni tuzatish va qayta mashq',
    theme: { emoji: '🌱', grad: 'from-gray-800 via-emerald-700 to-sky-500', border: 'border-sky-200', tag: 'Xatolar ustida ishlash' },
    lesson: [
      {
        title: 'Xato — o‘sish nuqtasi',
        emoji: '🌱',
        text: 'Natijalarni ko‘rib chiqamiz. Maqsad — kim yutqazganini emas, qanday qilib yaxshiroq bo‘lishni topish.',
      },
      {
        title: 'Natijalar xaritasi',
        emoji: '📊',
        text: 'Ustoz sinf natijalarini shu jadvalga to‘ldiradi:',
        table: {
          head: ['Qism', 'Eng yaxshi bajarildi', 'Eng ko‘p xato'],
          rows: [
            ['Test', '…', '…'],
            ['Moslashtirish', '…', '…'],
            ['Qisqa javob', '…', '…'],
          ],
        },
        note: 'Maslahat: «Natijalar» bo‘limidagi sinf statistikasidan foydalaning.',
      },
      {
        title: 'Ko‘p uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Qahramonlarni chalkashtirish', d: 'Telemax — Yodgor, Hektor — Axilles, Rustambek — Jig‘olibek.' },
          { e: '🏛️', t: 'Metodlarni adashtirish', d: 'Ijtimoiy va biografik metodlarni farqlamaslik.' },
          { e: '📜', t: 'Variantlarni aralashtirish', d: 'Baytal (Po‘lkan) va echki (Xorazm).' },
          { e: '✏️', t: 'Dalilsiz javob', d: 'Qisqa javobda asardan misol keltirmaslik.' },
        ],
      },
      {
        title: 'Qanday tuzatamiz?',
        emoji: '🛠️',
        steps: [
          { e: '1️⃣', t: 'Xatoni toping', d: 'Ish varaqangizdagi har bir xatoni doiraga oling.' },
          { e: '2️⃣', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni noto‘g‘ri tushundimmi?' },
          { e: '3️⃣', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga to‘g‘ri javobni yozing.' },
          { e: '4️⃣', t: 'Qoida chiqaring', d: '«Keyingi safar … qilaman» deb bir gap yozing.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Daftaringizda «Xatolar ustida ishlash» sahifasini oching va 4 qadamni bajaring.', sec: 600 },
      },
      {
        title: 'II chorakka tayyorlanamiz',
        emoji: '🚀',
        vs: {
          q: 'II chorakda nimaga ko‘proq e’tibor berasiz?',
          a: { t: 'Asar matnini o‘qish', pts: ['Parchalarni to‘liq o‘qish', 'Qahramonlarni yozib borish'] },
          b: { t: 'Tahlil ko‘nikmasi', pts: ['Dalil bilan javob berish', 'Metodlarni qo‘llash'] },
        },
      },
    ],
    pairs: [
      ['Telemax', '«Odisseya»'],
      ['Yodgor', '«Alpomish»'],
      ['baytal', 'Po‘lkan varianti'],
      ['echki', 'Xorazm varianti'],
      ['Rustambek', 'tutingan tog‘a'],
      ['Jig‘olibek', 'Xorazm variantidagi bobo'],
      ['ijtimoiy metod', 'davr bilan'],
      ['biografik metod', 'muallif hayoti bilan'],
    ],
    quiz: [
      { q: 'Telemax qaysi asar qahramoni?', options: ['«Odisseya»', '«Alpomish»', '«Iliada»', '«Go‘ro‘g‘li»'], answer: 0 },
      { q: 'Po‘lkan variantida Go‘ro‘g‘lini kim emizadi?', options: ['baytal', 'echki', 'sigir', 'bo‘ri'], answer: 0 },
      { q: '«Aldanish»ni Obidaga bog‘lagan talqin — qaysi metod?', options: ['biografik', 'ijtimoiy', 'qiyosiy', 'statistik'], answer: 0 },
      { q: 'Xato ustida ishlashning oxirgi qadami?', options: ['qoida chiqarish', 'xatoni topish', 'bahoni so‘rash', 'ishni yashirish'], answer: 0 },
      { q: 'Hektorni kim o‘ldirgan?', options: ['Axilles', 'Paris', 'Odissey', 'Menelay'], answer: 0 },
      { q: 'Jig‘olibek qaysi variantda?', options: ['Xorazm', 'Po‘lkan', '«Iliada»', '«Alpomish»'], answer: 0 },
      { q: 'Qisqa javobdagi ko‘p xato?', options: ['dalil keltirmaslik', 'chiroyli yozish', 'reja tuzish', 'misol berish'], answer: 0 },
    ],
    sort: {
      categories: ['Po‘lkan varianti', 'Xorazm varianti'],
      items: [
        { text: 'baytal', cat: 0 }, { text: 'echki', cat: 1 },
        { text: 'Rustambek', cat: 0 }, { text: 'Jig‘olibek', cat: 1 },
        { text: 'Ravshanbek', cat: 0 }, { text: 'Odibek', cat: 1 },
        { text: 'Zargar', cat: 0 }, { text: 'Chamlibel', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xato ustida ishlashning 4 qadami?', a: 'Xatoni topish, sababini aniqlash, to‘g‘risini yozish, qoida chiqarish.' },
      { q: 'Qahramonlarni chalkashtirmaslik uchun nima qilish kerak?', a: 'Har asar uchun qahramonlar jadvalini yuritish.' },
      { q: 'Ijtimoiy va biografik metodni qanday farqlaymiz?', a: 'Savol berish: davr haqida gapiryapmanmi yoki muallif hayoti haqidami?' },
      { q: 'Qisqa javob qanday bo‘lishi kerak?', a: 'Aniq fikr va asardan bitta dalil.' },
      { q: 'II chorakda nima o‘rganamiz?', a: 'VII–XIV asrlar o‘zbek adabiyoti, «Qutadg‘u bilig», «Saddi Iskandariy», «Don Kixot».' },
    ],
    odd: [
      { items: ['xatoni topish', 'sababini aniqlash', 'qoida chiqarish', 'ishni yashirish'], answer: 3, why: 'Qolganlari xato ustida ishlash qadamlari.' },
      { items: ['Telemax', 'Penelopa', 'Odissey', 'Yodgor'], answer: 3, why: 'Yodgor «Alpomish»dan.' },
      { items: ['baytal', 'Rustambek', 'Zargar', 'echki'], answer: 3, why: 'Echki — Xorazm variantida.' },
    ],
    debate: [
      { claim: 'Xatolarni tahlil qilish yangi mavzudan muhimroq.', pro: 'Xato tuzatilmasa, takrorlanadi.', con: 'Vaqt cheklangan, oldinga yurish kerak.' },
      { claim: 'Baho emas, bilim muhim.', pro: 'Bilim hayotda kerak bo‘ladi.', con: 'Baho bilimning o‘lchovi va rag‘bat.' },
    ],
    creative: [
      { task: '«Mening eng foydali xatom» haqida 2 gap yozing.', time: 90 },
      { task: 'Sinfdoshingiz uchun bitta eslatma-maslahat yozing.', time: 60 },
      { task: 'I chorak qahramonlari jadvalini 5 qatorda tuzing.', time: 120 },
    ],
  },

  /* ===================== 19. VII–XIV asrlar ===================== */
  {
    id: 'ad10-vii-xiv',
    source: 'II chorak • 19-dars • 72–77-betlar',
    title: 'O‘zbek adabiyoti tarixi: VII asrdan XIV asrning birinchi yarmigacha. Umumlashtiruvchi kirish darsi',
    short: 'O‘rxun–Enasoy bitiklari, «Irq bitigi», Islom oltin davri, Koshg‘ariy, Yassaviy, Yugnakiy, mo‘g‘ul bosqini va Rabg‘uziy',
    theme: { emoji: '📜', grad: 'from-stone-800 via-amber-800 to-yellow-500', border: 'border-amber-200', tag: 'Adabiyot tarixi • VII–XIV asrlar' },
    lesson: [
      {
        title: 'Tosh bitiklar',
        emoji: '🪨',
        text: 'Turkiy adabiyot ham og‘zaki ijoddan — miflardan boshlangan. Yozma yodgorliklardan:',
        cards: [
          { e: '🔮', t: '«Irq bitigi» (IX–X asrlar)', d: 'O‘rxun yozuvida; turkiylarning turmushi, yaxshilik va yomonlik haqidagi qarashlari.' },
          { e: '🪨', t: 'O‘rxun–Enasoy yodgorliklari', d: 'Runiy yozuvdagi tosh bitiklar. Eng yiriklari — VIII asr: Bilga xoqon, Kultegin, To‘nyuquq haqida.' },
        ],
        note: 'To‘nyuquq bitiktoshi XIX asr oxirida Shimoliy Mo‘g‘ulistondan topilgan.',
      },
      {
        title: 'Islom oltin davri',
        emoji: '🕌',
        text: 'Islom kirib kelgach, arab yozuvi tarqaldi va XX asrgacha ilmiy-adabiy asarlar shu yozuvda bitildi. «Musulmon Renessansi»da ajdodlarimiz ham dunyoviy va diniy ilm ravnaqiga hissa qo‘shdi.',
        list: [
          'Imom Buxoriy (IX asr): «Al-jomi’ as-sahih» va «Al-adab al-mufrad».',
          'Qoraxoniylar davlati (IX–XII asrlar): Buxoro, Samarqand, Shosh, Qashqar — ilm markazlari.',
        ],
      },
      {
        title: 'Mahmud Koshg‘ariy: munozara',
        emoji: '❄️',
        text: '«Devonu lug‘atit turk» — turkiy tillar haqidagi arabcha qomus. Unda XI asr turkiy xalqlarining tili, tarixi, maqollari va she’riy parchalari bor; munozara janrining ilk namunalari ham shu yerda.',
        table: {
          head: ['Qadimgi turkiy', 'Hozirgi tilda'],
          rows: [
            ['Qish yay bila to‘qushti,', 'Qish yoz bilan to‘qnashdi,'],
            ['Qing‘ir ko‘zun baqishti.', 'Yomon ko‘z bilan qarashdi.'],
            ['Turlug‘ chechak yarildi,', 'Turfa chechak ochildi,'],
            ['Barchin yazim kerildi.', 'Ipak gilam yoyildi.'],
          ],
        },
        reveal: [{ q: 'Nega munozara uchun qish va yoz tanlangan?', a: 'Ular qarama-qarshi hodisalar: ko‘chmanchi turkiylar hayotida fasllar almashuvi juda muhim bo‘lgan.' }],
      },
      {
        title: 'Yassaviy va didaktik adabiyot',
        emoji: '🕯️',
        cards: [
          { e: '🌿', t: 'Ahmad Yassaviy (XII asr)', d: '«Devoni hikmat»: mehr-oqibat, ruhiy kamolot, sabr; mehrsizlik va axloqsizlik tanqidi.' },
          { e: '📖', t: 'Yusuf Xos Hojib', d: '«Qutadg‘u bilig» — davlat boshqaruvi, odob, adolat.' },
          { e: '💎', t: 'Ahmad Yugnakiy', d: '«Hibat ul-haqoyiq» — ilm, saxiylik, kamtarlik, til odobi.' },
        ],
        poem: {
          lines: [
            'Na onoda rahm qoldi, na otoda,',
            'Og‘o, ini bir-birig‘a mojaroda.',
          ],
          author: 'Ahmad Yassaviy',
        },
      },
      {
        title: 'Til yarasi',
        emoji: '🗡️',
        text: 'Ahmad Yugnakiy hikmatining mazmuni (darslik tarjimasi): «Tiling bilan o‘ch hissini qo‘zg‘ama: o‘q yarasi bitib ketadi-yu, til yarasi bitmaydi».',
        vs: {
          q: 'Qaysi yara og‘irroq?',
          a: { t: 'O‘q yarasi', pts: ['Tanani jarohatlaydi', 'Davolash qiyin'] },
          b: { t: 'Til yarasi', pts: ['Qalbni jarohatlaydi', 'Yillar o‘tsa ham unutilmaydi'] },
        },
      },
      {
        title: 'Tanazzul va qayta tiklanish',
        emoji: '🔥',
        steps: [
          { e: '🐎', t: 'XIII asr', d: 'Chingizxon bosqini: kitoblar yo‘q qilindi, ilm ahli halok bo‘ldi yoki xorijga ketdi (Jaloliddin Rumiyning oilasi Rumga ko‘chdi).' },
          { e: '📚', t: 'XIII asr oxiri – XIV asr', d: 'Nosiriddin Rabg‘uziy («Qisasi Rabg‘uziy»), Pahlavon Mahmud adabiy bo‘shliqni to‘ldirdi.' },
        ],
        mission: { t: 'Loyiha (darslik)', d: '1-guruh: VII–XIII asr adabiy hayotidan bir hodisa haqida «tarixchi-kuzatuvchi» essesi. 2-guruh: XIII–XIV asr hodisasi haqida sayt uchun maqola rejasi. Darsda reja va 3 asosiy fikr tayyorlanadi.', sec: 600 },
      },
    ],
    pairs: [
      ['«Irq bitigi»', 'IX–X asrlar, O‘rxun yozuvi'],
      ['To‘nyuquq', 'Turk xoqonligi maslahatchisi'],
      ['«Devonu lug‘atit turk»', 'Mahmud Koshg‘ariy'],
      ['«Devoni hikmat»', 'Ahmad Yassaviy'],
      ['«Hibat ul-haqoyiq»', 'Ahmad Yugnakiy'],
      ['«Qisasi Rabg‘uziy»', 'Nosiriddin Rabg‘uziy'],
      ['«Al-jomi’ as-sahih»', 'Imom Buxoriy'],
      ['munozara', 'qarama-qarshi hodisalar bahsi'],
    ],
    quiz: [
      { q: 'O‘rxun–Enasoy bitiklari qaysi yozuvda?', options: ['runiy', 'arab', 'lotin', 'kirill'], answer: 0 },
      { q: '«Devonu lug‘atit turk» qaysi tilda yozilgan?', options: ['arab', 'turkiy', 'fors', 'yunon'], answer: 0 },
      { q: 'Munozara janrining ilk namunalari qayerda?', options: ['«Devonu lug‘atit turk»da', '«Avesto»da', '«Iliada»da', '«Boburnoma»da'], answer: 0 },
      { q: '«Devoni hikmat» muallifi?', options: ['Ahmad Yassaviy', 'Yusuf Xos Hojib', 'Rabg‘uziy', 'Navoiy'], answer: 0 },
      { q: 'Yugnakiy fikricha qaysi yara bitmaydi?', options: ['til yarasi', 'o‘q yarasi', 'qilich yarasi', 'tosh yarasi'], answer: 0 },
      { q: 'XIII asrda adabiyot nega tanazzulga yuz tutdi?', options: ['mo‘g‘ul bosqini tufayli', 'qurg‘oqchilik tufayli', 'qog‘oz yo‘qligidan', 'zilziladan'], answer: 0 },
      { q: '«Qisasi Rabg‘uziy» qanday asar?', options: ['turkiy nasrning yirik dastlabki namunasi', 'g‘azallar devoni', 'lug‘at', 'doston'], answer: 0 },
    ],
    sort: {
      categories: ['Islomdan oldingi davr', 'Islomdan keyingi davr'],
      items: [
        { text: 'O‘rxun–Enasoy bitiklari', cat: 0 }, { text: '«Devoni hikmat»', cat: 1 },
        { text: 'runiy yozuv', cat: 0 }, { text: 'arab yozuvi', cat: 1 },
        { text: 'Kultegin bitigi', cat: 0 }, { text: '«Qutadg‘u bilig»', cat: 1 },
        { text: '«Irq bitigi»', cat: 0 }, { text: '«Qisasi Rabg‘uziy»', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Xronologik tartib',
        items: [
          'O‘rxun–Enasoy bitiklari (VIII asr)',
          'Imom Buxoriy asarlari (IX asr)',
          '«Devonu lug‘atit turk» va «Qutadg‘u bilig» (XI asr)',
          'Ahmad Yassaviy hikmatlari (XII asr)',
          'Mo‘g‘ul bosqini (XIII asr)',
          '«Qisasi Rabg‘uziy» (XIV asr boshi)',
        ],
      },
    ],
    qa: [
      { q: 'O‘rxun–Enasoy yodgorliklari nimani o‘rganishga yordam beradi?', a: 'Turkiylarning tili, urf-odati, madaniyati, tarixi va islomdan oldingi e’tiqodlarini.' },
      { q: 'Qoraxoniylar davrida qaysi shaharlar ilm markazi bo‘lgan?', a: 'Buxoro, Samarqand, Shosh, Qashqar.' },
      { q: 'Yassaviy hikmatlarida qanday mavzular bor?', a: 'Mehr-oqibat, ruhiy kamolot, iymon, nafs, sabr; mehrsizlik tanqidi.' },
      { q: 'XI–XII asrlarda didaktik asarlarga ehtiyoj nega oshgan?', a: 'Davlat boshqaruvi, axloq va ilm masalalarini tartibga solish, yoshlarni tarbiyalash zarurati (taxminiy).' },
      { q: 'Mo‘g‘ul bosqinining adabiyotga ta’siri?', a: 'Kitoblar yo‘q qilindi, ijodkorlar halok bo‘ldi yoki xorijga ketdi — tanazzul.' },
    ],
    odd: [
      { items: ['Bilga xoqon', 'Kultegin', 'To‘nyuquq', 'Rabg‘uziy'], answer: 3, why: 'Qolganlari O‘rxun bitiklari qahramonlari.' },
      { items: ['Koshg‘ariy', 'Yugnakiy', 'Yassaviy', 'Homer'], answer: 3, why: 'Homer — yunon shoiri.' },
      { items: ['Buxoro', 'Samarqand', 'Qashqar', 'Afina'], answer: 3, why: 'Qolganlari Qoraxoniylar davri ilm markazlari.' },
    ],
    debate: [
      { claim: 'Yassaviy ko‘targan muammolar bugun ham dolzarb.', pro: 'Mehrsizlik va nizo hozir ham bor.', con: 'Bugungi jamiyat ancha o‘zgargan.' },
      { claim: 'Til yarasi o‘q yarasidan og‘ir.', pro: 'Qalbga tekkan so‘z umrbod esda qoladi.', con: 'Jismoniy jarohat hayotga xavf soladi.' },
    ],
    creative: [
      { task: 'Koshg‘ariy uslubida bugungi ikki qarama-qarshi narsa (masalan, telefon va kitob) munozarasini 4 misrada yozing.', time: 150 },
      { task: 'Yugnakiyning «til yarasi» fikriga hayotiy misol keltiring — 2 gap.', time: 90 },
      { task: 'O‘rxun bitigi uslubida o‘zingiz haqida 2 gaplik «tosh bitik» yozing.', time: 90 },
    ],
  },

  /* ===================== 20. Qutadg‘u bilig ===================== */
  {
    id: 'ad10-qutadgu-bilig',
    source: 'II chorak • 20-dars • 78–85-betlar',
    title: 'Yusuf Xos Hojib. «Qutadg‘u bilig» asari. Asar matni bilan ishlash',
    short: 'Muallif va davr; to‘rt ramziy obraz; bahor tasviri; Oyto‘ldining saroyga kelishi va koptok sirri',
    theme: { emoji: '👑', grad: 'from-amber-800 via-yellow-600 to-sky-500', border: 'border-amber-200', tag: 'Didaktik doston • XI asr' },
    lesson: [
      {
        title: 'Muallif va davr',
        emoji: '🧑‍🏫',
        facts: [
          { n: 'XI asr 20-yillari', l: 'Bolasog‘unda tug‘ilgan' },
          { n: '1070-yillar', l: 'asar yakunlangan' },
          { n: '«Xos Hojib»', l: 'eshik og‘asi unvoni' },
        ],
        text: 'XI asrda Qashqardan Amudaryogacha bo‘lgan hudud Qoraxoniylar davlati tarkibida edi; ichki nizolarga qaramay, ilm-fan va hunarmandchilik rivojlandi. Yusuf Xos Hojib arab va fors tillarini bilgan, ko‘p shaharlarni kezgan. Asarini Qashqar hukmdori Tavg‘ach Bug‘roxonga taqdim etib, «Xos Hojib» unvonini olgan.',
      },
      {
        title: '«Saodatga eltuvchi bilim»',
        emoji: '📖',
        rule: '«Qutadg‘u bilig» — turkiy yozma adabiyotdagi ilk badiiy doston; didaktik (pand-nasihat) yo‘nalishda, aruzning mutaqorib bahrida yozilgan.',
        ruleLabel: 'Asar haqida',
        table: {
          head: ['Obraz', 'Kim?', 'Ramzi'],
          rows: [
            ['Kuntug‘di', 'adolatli hukmdor', 'Adolat'],
            ['Oyto‘ldi', 'halolligi va aqli bilan vazir bo‘lgan', 'Qut-baxt (davlat)'],
            ['O‘gdulmish', 'Oyto‘ldining dono o‘g‘li', 'Aql (uquv-idrok)'],
            ['O‘zg‘urmish', 'tarki dunyo qilgan donishmand', 'Qanoat (ofiyat)'],
          ],
        },
        note: 'Asarni Qayum Karimov va Boqijon To‘xliyev hozirgi o‘zbek tiliga o‘girgan.',
      },
      {
        title: 'Asar tili va vazni',
        emoji: '🎼',
        text: 'Mutaqorib bahri: bir qisqa va ikki cho‘ziq hijo (V – –) takrorlanadi. Darslikdagi asl misralar:',
        poem: {
          lines: [
            'Qara bash / yag‘isi / qizil til / turur,',
            'Necha bash / yedi bu / taqi ma / yeyur.',
          ],
          author: 'Yusuf Xos Hojib (asl qadimgi turkiy matn)',
        },
        reveal: [{ q: 'Mazmuni (taxminiy)', a: 'Qora boshning (insonning) dushmani — qizil til: u qancha boshni yedi va yana yeydi.' }],
      },
      {
        title: 'Bahor tasviri',
        emoji: '🌸',
        text: 'Boqijon To‘xliyev tarjimasidan (o‘z so‘zimiz bilan): Sharqdan bahor yeli esib, qor-muz ketadi; daraxtlar sariq, ko‘k, yashil, qizil liboslar kiyadi, yer yuzi Chin karvoni yoygan rang-barang matolarga o‘xshaydi; turnalar tizilib uchadi, kaklik sayraydi, bulbul chechaklar orasida kuylaydi, bug‘ular o‘ynaydi.',
        reveal: [{ q: 'Qanday badiiy vositalar bor?', a: 'O‘xshatish (yer — harir kiyimli qizlar, Chin karvoni), jonlantirish (bahor qishdan g‘olib keldi), ranglar tasviri.' }],
      },
      {
        title: 'Oyto‘ldi saroyga keladi',
        emoji: '🐎',
        steps: [
          { e: '🎒', t: 'Maqsad', d: 'Bilim va hunari zoye ketmasligi uchun adolatli Kuntug‘di xizmatiga yo‘l oladi.' },
          { e: '🤝', t: 'Do‘st', d: 'Kusamish bilan do‘stlashadi; u xos hojib Ersig bilan tanishtiradi.' },
          { e: '👑', t: 'Saroy', d: 'Elig uning bilim va odobini ko‘rib, saroyga oladi.' },
          { e: '📈', t: 'Martaba', d: 'Sadoqati va har ishda bilimga tayanishi tufayli martabasi oshadi.' },
        ],
        quote: { text: 'Uquv qadrini ham uquvli bilar', by: '«Qutadg‘u bilig» (B. To‘xliyev tarjimasi)' },
      },
      {
        title: 'Koptok sirri',
        emoji: '⚽',
        text: 'Elig Oyto‘ldini sinaydi. Oyto‘ldi o‘tirishga koptok qo‘yadi, elig kulib boqqanda ko‘zini yumadi. Elig g‘azablanib, uni shoshib yaqin tutganidan o‘kinadi.',
        reveal: [{ q: 'Oyto‘ldi buni qanday izohlaydi?', a: 'Koptok — davlat (boylik): bir joyda turmay yumalab ketadi. Ko‘z yumishi — davlatning ko‘zi ko‘r: kim qo‘lidan tutsa, yaxshi-yomonni ajratmay ergashadi. Oqar suv, til va baxt ham bir joyda turmaydi.' }],
        mission: { t: 'Loyiha (darslik)', d: 'Guruhlar uch yo‘nalishdan birini tanlaydi: davlat boshqaruvi, ilm-fan yoki odob-axloq. Darsda reja va 3 asosiy fikr tayyorlanadi, keyingi darsda taqdimot.', sec: 600 },
      },
    ],
    pairs: [
      ['Kuntug‘di', 'Adolat'],
      ['Oyto‘ldi', 'Qut-baxt (davlat)'],
      ['O‘gdulmish', 'Aql'],
      ['O‘zg‘urmish', 'Qanoat (ofiyat)'],
      ['Bolasog‘un', 'Yusuf Xos Hojib tug‘ilgan shahar'],
      ['Tavg‘ach Bug‘roxon', 'asar taqdim etilgan hukmdor'],
      ['mutaqorib', 'asar yozilgan aruz bahri'],
      ['koptok', 'davlat ramzi'],
    ],
    quiz: [
      { q: '«Qutadg‘u bilig» nomining ma’nosi?', options: ['Saodatga eltuvchi bilim', 'Haqiqatlar armug‘oni', 'Turkiy so‘zlar devoni', 'Hikmatlar kitobi'], answer: 0 },
      { q: 'Kuntug‘di nimaning ramzi?', options: ['adolat', 'aql', 'qanoat', 'davlat'], answer: 0 },
      { q: 'O‘gdulmish kim?', options: ['Oyto‘ldining o‘g‘li', 'hukmdor', 'darvesh', 'xos hojib'], answer: 0 },
      { q: 'Asar qaysi bahrda yozilgan?', options: ['mutaqorib', 'hazaj', 'ramal', 'rajaz'], answer: 0 },
      { q: 'Yusuf Xos Hojib qayerda tug‘ilgan?', options: ['Bolasog‘un', 'Qashqar', 'Buxoro', 'Samarqand'], answer: 0 },
      { q: 'Oyto‘ldining koptoki nimaning ramzi?', options: ['davlat (boylik)', 'o‘yin', 'yer shari', 'quyosh'], answer: 0 },
      { q: 'Oyto‘ldi nega ko‘zini yumadi?', options: ['davlatning ko‘zi ko‘r ekanini ko‘rsatish uchun', 'uxlagani uchun', 'qo‘rqqani uchun', 'charchagani uchun'], answer: 0 },
    ],
    sort: {
      categories: ['Kuntug‘di va Oyto‘ldi', 'O‘gdulmish va O‘zg‘urmish'],
      items: [
        { text: 'adolat', cat: 0 }, { text: 'aql', cat: 1 },
        { text: 'hukmdor', cat: 0 }, { text: 'donishmand qarindosh', cat: 1 },
        { text: 'qut-baxt', cat: 0 }, { text: 'qanoat', cat: 1 },
        { text: 'koptok sirri', cat: 0 }, { text: 'tarki dunyo', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Oyto‘ldining yo‘li',
        items: [
          'Oyto‘ldi Kuntug‘di shuhratini eshitadi',
          'Poytaxtga yo‘lga chiqadi',
          'Kusamish bilan do‘stlashadi',
          'Xos hojib Ersig bilan uchrashadi',
          'Elig uni saroyga oladi',
          'Koptok sinovi bo‘ladi',
        ],
      },
    ],
    qa: [
      { q: 'Asar asosida qanday to‘rt narsa yotadi?', a: 'Adolat, davlat (qut), aql va qanoat.' },
      { q: 'Muallif asarni nega hukmdorga taqdim etgan bo‘lishi mumkin?', a: 'Adolatli boshqaruv qoidalarini yetkazish, saroyda xizmat qilish uchun (taxminiy).' },
      { q: '«Qutadg‘u bilig»da xaraktonim bormi?', a: 'Ha: obrazlar nomi ularning ramziy mohiyatini bildiradi (Kuntug‘di — kun tug‘di, adolat; O‘gdulmish — aql bilan ziynatlangan).' },
      { q: 'Oyto‘ldining martabasi nega oshdi?', a: 'Xizmatda og‘ishmasligi, sadoqati va har ishda bilimga tayanishi tufayli.' },
      { q: 'Elig koptok voqeasidan qanday saboq chiqaradi?', a: 'Shoshqaloqlik — balo: kishini to‘liq sinamay yaqin tutmaslik kerak.' },
    ],
    odd: [
      { items: ['Kuntug‘di', 'Oyto‘ldi', 'O‘gdulmish', 'Gajdumbek'], answer: 3, why: 'Gajdumbek — «Go‘ro‘g‘li» qahramoni.' },
      { items: ['adolat', 'davlat', 'aql', 'shon'], answer: 3, why: 'Qolganlari asar asosidagi to‘rt narsa (qanoat bilan).' },
      { items: ['Kusamish', 'Ersig', 'Oyto‘ldi', 'Odissey'], answer: 3, why: 'Odissey «Odisseya»dan.' },
    ],
    debate: [
      { claim: 'Davlat (boylik) haqiqatan ham «ko‘zi ko‘r».', pro: 'Boylik ko‘pincha munosib bo‘lmaganga ham nasib etadi.', con: 'Mehnat va aql bilan topilgan boylik adolatli.' },
      { claim: '«Qutadg‘u bilig» maslahatlari bugungi rahbarlar uchun ham foydali.', pro: 'Adolat, bilim va sabr har zamonda kerak.', con: 'Zamonaviy boshqaruv boshqa qonunlarga tayanadi.' },
    ],
    creative: [
      { task: 'Davlat yoki boylikni o‘zingiz nimaga o‘xshatardingiz? Bir gapda dalillang.', time: 60 },
      { task: 'Kuntug‘di o‘rnida yangi vazir tanlash uchun bitta sinov o‘ylab toping.', time: 90 },
      { task: 'Bahor tasvirini o‘z so‘zingiz bilan, bitta yangi o‘xshatish qo‘shib, 2 gapda yozing.', time: 90 },
    ],
  },
];

const ADABIYOT_10_P3 = [
  /* ===================== 21. Qutadg‘u bilig. Loyiha ===================== */
  {
    id: 'ad10-qutadgu-loyiha',
    source: 'II chorak • 21-dars • 85-bet',
    title: 'Yusuf Xos Hojib. «Qutadg‘u bilig». Loyiha',
    short: 'Uch yo‘nalishda guruh loyihasi: davlat boshqaruvi, ilm-fan, odob-axloq — reja, dalil va taqdimot',
    theme: { emoji: '🧭', grad: 'from-amber-900 via-orange-700 to-yellow-500', border: 'border-amber-200', tag: 'Loyiha darsi' },
    lesson: [
      {
        title: 'Bugun — loyiha kuni',
        emoji: '🧭',
        text: 'Sinf uch guruhga bo‘linadi. Har guruh «Qutadg‘u bilig»ni bitta yo‘nalish bo‘yicha o‘rganib, 3 daqiqalik taqdimot qiladi.',
        facts: [
          { n: '3', l: 'yo‘nalish' },
          { n: '3', l: 'daqiqa — taqdimot' },
          { n: '1070-yillar', l: 'asar yaratilgan' },
        ],
      },
      {
        title: 'Uch yo‘nalish',
        emoji: '🗂️',
        cards: [
          { e: '👑', t: 'Davlat boshqaruvi', d: 'Muallif jamiyatni qanday tabaqalarga ajratadi? Qaysi g‘oyalar bugun ham muhim, qaysilari eskirgan?' },
          { e: '🔭', t: 'Ilm-fan', d: 'Asarda ilm va adabiyotning ahamiyati haqida qanday fikrlar bor? Qaysi ilm sohasi alohida ajratiladi va nega?' },
          { e: '🤝', t: 'Odob-axloq', d: 'Farzand tug‘ilganda, ziyofatda o‘zini tutish bo‘yicha qanday maslahatlar bor? Ularni bugun qo‘llash mumkinmi?' },
        ],
      },
      {
        title: 'Taqdimot rejasi',
        emoji: '🛠️',
        steps: [
          { e: '1️⃣', t: 'Savol', d: 'Yo‘nalishingizning asosiy savolini bir gapda yozing.' },
          { e: '2️⃣', t: 'Dalil', d: 'Asardan 2–3 ta lavha yoki fikr toping (darslikdagi parcha va to‘liq nashr).' },
          { e: '3️⃣', t: 'Bugun bilan qiyos', d: 'Bu fikr bugungi hayotda qanday ko‘rinadi?' },
          { e: '4️⃣', t: 'Xulosa', d: 'Guruhning umumiy fikri — 1–2 gap.' },
        ],
        mission: { t: 'Guruh ishi', d: 'Reja, dalillar va xulosani A3 varaqqa yozing. Har guruhdan bitta so‘zlovchi tanlang.', sec: 900 },
      },
      {
        title: 'Esingizda bo‘lsin',
        emoji: '💡',
        reveal: [
          { q: 'Asar asosidagi to‘rt tushuncha?', a: 'Adolat (Kuntug‘di), davlat (Oyto‘ldi), aql (O‘gdulmish), qanoat (O‘zg‘urmish).' },
          { q: 'Koptok sirining saboqi?', a: 'Davlat bir joyda turmaydi va «ko‘zi ko‘r» — uni aql va adolat bilan tutish kerak.' },
          { q: 'Elig o‘z xatosini qanday tan oladi?', a: 'Kishini yaxshilab sinamay, shoshib yaqin tutganidan o‘kinadi: shoshqaloqlik — adashganlar ishi.' },
        ],
      },
      {
        title: 'Baholash (taxminiy)',
        emoji: '📊',
        text: 'Taxminiy — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Savolga aniq javob', '3'],
            ['Asardan dalil', '3'],
            ['Bugun bilan qiyos', '2'],
            ['Taqdimot va jamoaviy ish', '2'],
            ['Jami', '10'],
          ],
        },
        vs: {
          q: 'Qaysi yo‘nalish bugun eng dolzarb?',
          a: { t: 'Davlat boshqaruvi', pts: ['Adolat', 'Mas’uliyat'] },
          b: { t: 'Odob-axloq', pts: ['Oila', 'Muomala'] },
        },
      },
    ],
    pairs: [
      ['davlat boshqaruvi', 'tabaqalar va adolat'],
      ['ilm-fan', 'bilimning qadri'],
      ['odob-axloq', 'o‘zini tutish qoidalari'],
      ['Kuntug‘di', 'adolat'],
      ['Oyto‘ldi', 'davlat (qut)'],
      ['O‘gdulmish', 'aql'],
      ['O‘zg‘urmish', 'qanoat'],
      ['taqdimot', 'guruh xulosasini ko‘rsatish'],
    ],
    quiz: [
      { q: 'Loyihada nechta yo‘nalish bor?', options: ['3', '2', '5', '7'], answer: 0 },
      { q: 'Jamiyat tabaqalari qaysi yo‘nalishda o‘rganiladi?', options: ['davlat boshqaruvi', 'ilm-fan', 'odob-axloq', 'bahor tasviri'], answer: 0 },
      { q: 'Ziyofatda o‘zini tutish qaysi yo‘nalishga kiradi?', options: ['odob-axloq', 'ilm-fan', 'davlat boshqaruvi', 'vazn'], answer: 0 },
      { q: 'Taqdimotning birinchi qadami?', options: ['asosiy savolni aniqlash', 'xulosa', 'baho so‘rash', 'rasm chizish'], answer: 0 },
      { q: 'Adolat ramzi?', options: ['Kuntug‘di', 'Oyto‘ldi', 'O‘zg‘urmish', 'Ersig'], answer: 0 },
      { q: 'Qanoat ramzi?', options: ['O‘zg‘urmish', 'O‘gdulmish', 'Kuntug‘di', 'Kusamish'], answer: 0 },
      { q: 'Elig qanday xatoni tan oladi?', options: ['shoshib yaqin tutganini', 'urush boshlaganini', 'soliq oshirganini', 'kitob yoqqanini'], answer: 0 },
    ],
    sort: {
      categories: ['Davlat boshqaruvi', 'Odob-axloq'],
      items: [
        { text: 'tabaqalar', cat: 0 }, { text: 'ziyofat odobi', cat: 1 },
        { text: 'hukmdor adolati', cat: 0 }, { text: 'farzand tarbiyasi', cat: 1 },
        { text: 'vazir tanlash', cat: 0 }, { text: 'til odobi', cat: 1 },
        { text: 'soliq va xazina', cat: 0 }, { text: 'kamtarlik', cat: 1 },
      ],
    },
    qa: [
      { q: 'Loyihaning uch yo‘nalishi?', a: 'Davlat boshqaruvi, ilm-fan, odob-axloq.' },
      { q: 'Nega asardagi barcha fikrlar bugun ham to‘g‘ri bo‘lmasligi mumkin?', a: 'Asar XI asr jamiyati uchun yozilgan; boshqaruv, huquq va turmush tarzi o‘zgargan.' },
      { q: 'Taqdimotda dalil nima uchun kerak?', a: 'Fikr asarga tayanganini ko‘rsatadi, quruq gap bo‘lmaydi.' },
      { q: 'Koptok voqeasi qaysi yo‘nalishga mos?', a: 'Davlat boshqaruvi: davlatning beqarorligi va uni aql bilan tutish.' },
      { q: 'Yaxshi guruh ishining belgisi?', a: 'Har kim vazifasini biladi, fikrlar birga tinglanadi, xulosa umumiy bo‘ladi.' },
    ],
    odd: [
      { items: ['davlat boshqaruvi', 'ilm-fan', 'odob-axloq', 'kosmos'], answer: 3, why: 'Qolganlari loyiha yo‘nalishlari.' },
      { items: ['adolat', 'aql', 'qanoat', 'shuhrat'], answer: 3, why: 'Qolganlari asar asosidagi tushunchalar (davlat bilan).' },
      { items: ['savol', 'dalil', 'xulosa', 'g‘iybat'], answer: 3, why: 'Qolganlari taqdimot qadamlari.' },
    ],
    debate: [
      { claim: '«Qutadg‘u bilig»dagi boshqaruv maslahatlari bugun ham ishlaydi.', pro: 'Adolat, bilim va sabr har zamonda kerak.', con: 'Zamonaviy davlat qonun va saylovga tayanadi.' },
      { claim: 'Odob qoidalari zamon bilan o‘zgaradi.', pro: 'Ziyofat va kiyinish odatlari o‘zgargan.', con: 'Hurmat va kamtarlik o‘zgarmaydi.' },
    ],
    creative: [
      { task: 'Bugungi maktab direktori uchun «Qutadg‘u bilig» uslubida bitta maslahat yozing.', time: 90 },
      { task: 'Guruh taqdimotiga qisqa va ta’sirli sarlavha o‘ylab toping.', time: 60 },
      { task: 'Asardagi bir fikrni bugungi hayotiy misol bilan izohlang — 2 gap.', time: 90 },
    ],
  },

  /* ===================== 22. XIV–XIX asr mumtoz adabiyot ===================== */
  {
    id: 'ad10-xiv-xix',
    source: 'II chorak • 22-dars • 86–89-betlar',
    title: 'O‘zbek mumtoz adabiyoti: XIV asrdan XIX asrning birinchi yarmigacha. Umumlashtiruvchi kirish darsi',
    short: 'Temuriylar davri yuksalishi, lirik janrlar, memuar va tazkiralar, tasavvuf ramzlari, satira va pandnomalar',
    theme: { emoji: '🕌', grad: 'from-blue-900 via-sky-700 to-amber-400', border: 'border-sky-200', tag: 'Adabiyot tarixi • XIV–XIX asrlar' },
    lesson: [
      {
        title: 'Davr manzarasi',
        emoji: '🗺️',
        text: 'XIV–XVI asrlarda markazlashgan Temuriylar davlati ilm-fan va san’at gullashiga zamin yaratdi. Keyin siyosiy tarqoqlik, sulolalar almashuvi va nizolar madaniyatga salbiy ta’sir qildi, lekin ijod to‘xtab qolmadi.',
        steps: [
          { e: '🏛️', t: 'XIV–XV asrlar', d: 'Temuriylar: Lutfiy, Atoiy, Sakkokiy; Navoiy va Husayn Boyqaro.' },
          { e: '⚔️', t: 'XVI asr', d: 'Hokimiyat shayboniylar, keyin ashtarxoniylar qo‘liga o‘tdi.' },
          { e: '🏰', t: 'XVIII–XIX asrlar', d: 'Xonliklar davri: Buxoro, Xiva, Qo‘qon.' },
        ],
      },
      {
        title: 'Lirika yetakchi',
        emoji: '🎼',
        text: 'Bu davr adabiyotida she’riyat yetakchilik qiladi. Asosiy lirik janrlar:',
        cards: [
          { e: '🌹', t: 'G‘azal', d: 'Ko‘p baytli ishqiy-falsafiy she’r.' },
          { e: '4️⃣', t: 'Ruboiy', d: 'To‘rt misrali falsafiy she’r.' },
          { e: '🔀', t: 'Tuyuq', d: 'Omonim qofiyali to‘rtlik.' },
          { e: '✋', t: 'Muxammas', d: 'Besh misrali bandlardan iborat she’r.' },
          { e: '1️⃣', t: 'Fard', d: 'Bir baytli she’r.' },
          { e: '✂️', t: 'Qit’a', d: 'Matla’siz, odatda pand mazmunli she’r.' },
        ],
      },
      {
        title: 'Yirik asarlar',
        emoji: '📚',
        table: {
          head: ['Asar', 'Muallif'],
          rows: [
            ['«Suhayl va Guldursun»', 'Sayfi Saroyi'],
            ['«Muhabbatnoma»', 'Xorazmiy'],
            ['«Gul va Navro‘z»', 'Lutfiy yoki Haydar Xorazmiyga nisbat beriladi'],
            ['«Yusuf va Zulayho»', 'Durbekka nisbat beriladi'],
            ['«Boburnoma»', 'Zahiriddin Muhammad Bobur'],
            ['«Shayboniynoma»', 'Muhammad Solih'],
            ['«Abdullanoma»', 'Hofiz Tanish Buxoriy'],
            ['«Ubaydullanoma»', 'Muhammad Amin Buxoriy (XVIII asr)'],
          ],
        },
        note: 'Diqqat: darslikda «Abdullanoma» XVI asrning birinchi yarmiga qo‘yilgan; manbalarda u XVI asrning 80-yillarida yozilgani aytiladi — tekshirish kerak.',
      },
      {
        title: 'Tasavvuf kaliti',
        emoji: '🔑',
        rule: 'Tasavvuf — insonni ruhiy va axloqiy komillikka yo‘llovchi ta’limot. Mumtoz she’rdagi yor, may, soqiy ramzlarini tasavvufsiz tushunib bo‘lmaydi.',
        ruleLabel: 'Tushuncha',
        poem: {
          lines: [
            'Qayu til birla, ey jono, sening vasfing bayon aylay,',
            'Tilim lol-u ko‘zum giryon, so‘ngaklarni nihon o‘rtar.',
          ],
          author: 'Mashrab',
        },
        reveal: [{ q: 'Bu baytda «jono» kim?', a: 'Tasavvufiy talqinda — Alloh: oshiq ilohiy ishqni ta’riflashga til topolmaydi.' }],
      },
      {
        title: 'Satira va pand',
        emoji: '🗣️',
        text: 'XVII asrdan siyosiy-ijtimoiy tanqid kuchaydi. Turdi Farog‘iy beklarni birlikka chaqiradi:',
        poem: {
          lines: [
            'Tor ko‘ngulluk beklar man-man demang, kenglik qiling,',
            'To‘qson ikki bovli o‘zbek yurtidir, tenglik qiling.',
          ],
          author: 'Turdi Farog‘iy',
        },
        list: [
          'Didaktik asarlar: Xoja — «Miftoh ul-adl», «Gulzor»; Huvaydo — «Rohati dil»; Gulxaniy — «Zarbulmasal».',
          'Tazkira — ijodkorlar hayoti va ijodi haqidagi asar (Navoiyning «Majolis un-nafois»i an’anasi).',
        ],
        mission: { t: 'Loyiha (darslik)', d: 'Guruhlar XIV–XIX asr taraqqiyotidagi bitta tendensiyani (masalan, homiylik, tarqoqlik, tasavvuf) tanlab, uning adabiyotga ta’sirini 2 misol bilan yozadi.', sec: 600 },
      },
    ],
    pairs: [
      ['«Muhabbatnoma»', 'Xorazmiy'],
      ['«Suhayl va Guldursun»', 'Sayfi Saroyi'],
      ['«Shayboniynoma»', 'Muhammad Solih'],
      ['«Majolis un-nafois»', 'Alisher Navoiy'],
      ['«Rohati dil»', 'Huvaydo'],
      ['«Zarbulmasal»', 'Gulxaniy'],
      ['tazkira', 'ijodkorlar haqidagi asar'],
      ['tasavvuf', 'komillik ta’limoti'],
    ],
    quiz: [
      { q: 'Mumtoz so‘z san’atining eng gullagan davri?', options: ['Temuriylar davri', 'Qoraxoniylar davri', 'mo‘g‘ullar davri', 'XX asr'], answer: 0 },
      { q: 'XIV–XIX asrlarda qaysi tur yetakchi?', options: ['lirika', 'drama', 'roman', 'publitsistika'], answer: 0 },
      { q: '«Muhabbatnoma» muallifi?', options: ['Xorazmiy', 'Lutfiy', 'Atoiy', 'Durbek'], answer: 0 },
      { q: 'Tazkira nima?', options: ['ijodkorlar haqida ma’lumot beruvchi asar', 'g‘azal turi', 'lug‘at', 'doston'], answer: 0 },
      { q: '«To‘qson ikki bovli o‘zbek» misrasi kimniki?', options: ['Turdi Farog‘iy', 'Mashrab', 'Gulxaniy', 'Huvaydo'], answer: 0 },
      { q: '«Zarbulmasal» qanday asar?', options: ['pandnoma', 'tarixiy memuar', 'tazkira', 'devon'], answer: 0 },
      { q: 'XVI asrda hokimiyat kimlarga o‘tdi?', options: ['shayboniylarga', 'qoraxoniylarga', 'somoniylarga', 'g‘aznaviylarga'], answer: 0 },
    ],
    sort: {
      categories: ['Lirik janr', 'Memuar yoki tarixiy asar'],
      items: [
        { text: 'g‘azal', cat: 0 }, { text: '«Boburnoma»', cat: 1 },
        { text: 'ruboiy', cat: 0 }, { text: '«Shayboniynoma»', cat: 1 },
        { text: 'tuyuq', cat: 0 }, { text: '«Abdullanoma»', cat: 1 },
        { text: 'muxammas', cat: 0 }, { text: '«Ubaydullanoma»', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Davrlar tartibi',
        items: [
          'Temuriylar davlati',
          'Navoiy va Husayn Boyqaro davri',
          'Shayboniylar',
          'Ashtarxoniylar',
          'Uch xonlik davri',
        ],
      },
    ],
    qa: [
      { q: 'Nega bu davrda lirika yetakchi bo‘lgan bo‘lishi mumkin?', a: 'Saroy va xalq muhitida she’r ijro etilgan, musiqaga bog‘langan, tasavvuf g‘oyalarini ifodalash uchun qulay bo‘lgan (taxminiy).' },
      { q: 'Memuar va tazkiralar nega qimmatli?', a: 'Davr voqealari, hukmdorlar va ijodkorlar haqida birlamchi ma’lumot beradi.' },
      { q: 'Mumtoz she’rni tushunish uchun nima kerak?', a: 'Tasavvuf ramzlarini bilish: yor, may, soqiy, mayxona.' },
      { q: 'Turdi Farog‘iy nimaga chaqiradi?', a: 'Beklarni manmanlikdan voz kechib, birlik va tenglikka.' },
      { q: 'Davr didaktik asarlariga misol?', a: '«Miftoh ul-adl», «Gulzor», «Rohati dil», «Zarbulmasal».' },
    ],
    odd: [
      { items: ['Lutfiy', 'Atoiy', 'Sakkokiy', 'Homer'], answer: 3, why: 'Qolganlari Temuriylar davri shoirlari.' },
      { items: ['g‘azal', 'ruboiy', 'tuyuq', 'roman'], answer: 3, why: 'Roman lirik janr emas.' },
      { items: ['«Miftoh ul-adl»', '«Rohati dil»', '«Zarbulmasal»', '«Boburnoma»'], answer: 3, why: '«Boburnoma» — memuar, qolganlari pandnoma.' },
    ],
    debate: [
      { claim: 'Temuriylar davridagi yuksalish faqat hukmdorlar homiyligi tufayli bo‘lgan.', pro: 'Homiylik ijodkorlarga sharoit yaratdi.', con: 'Iste’dodlar, savdo va tinchlik ham muhim omil bo‘lgan.' },
      { claim: 'Siyosiy tarqoqlik adabiyotni butunlay to‘xtatgan.', pro: 'Urushlar madaniyatga zarar keltirgan.', con: 'Satira, memuar va pandnomalar aynan shu davrda rivojlangan.' },
    ],
    creative: [
      { task: 'Turdi Farog‘iy baytini bugungi tilda 2 gapda bayon qiling.', time: 90 },
      { task: 'Bitta tazkira «kartochkasi» tuzing: shoir, davr, mashhur asar.', time: 90 },
      { task: '«Birlik» mavzusida bitta fard (bir bayt) yozib ko‘ring.', time: 120 },
    ],
  },

  /* ===================== 23. Navoiy. Xamsa ===================== */
  {
    id: 'ad10-xamsa',
    source: 'II chorak • 23-dars • 90–93-betlar',
    title: 'Alisher Navoiy. «Xamsa»: «Saddi Iskandariy» dostoni. Xamsachilik an’analari',
    short: 'Navoiy merosi, Nizomiydan boshlangan xamsachilik, «Xamsa»ning besh dostoni va Iskandar Zulqarnayn',
    theme: { emoji: '📜', grad: 'from-indigo-900 via-blue-700 to-amber-400', border: 'border-indigo-200', tag: 'Alisher Navoiy (1441–1501)' },
    lesson: [
      {
        title: 'Zamondoshlar nigohida',
        emoji: '🌟',
        poem: {
          lines: [
            'Turk nazmida chu men tortib alam,',
            'Ayladim ul mamlakatni yakqalam.',
          ],
          author: 'Alisher Navoiy',
        },
        quote: { text: 'Mir Alisher turk tilining o‘lgan jasadig‘a Masih anfosi bila ruh kiyurdi.', by: 'Husayn Boyqaro' },
        reveal: [{ q: 'Husayn Boyqaro Navoiyni nega Masihga o‘xshatadi?', a: 'Rivoyatlarda Iso Masih nafasi bilan o‘likni tiriltirgan; Navoiy ham turkiy adabiy tilni «tiriltirib», uni yuksak darajaga olib chiqdi.' }],
      },
      {
        title: 'Navoiy merosi',
        emoji: '📚',
        cards: [
          { e: '💎', t: '«Xazoyin ul-maoniy»', d: '«Ma’nolar xazinasi»: 22 ming baytdan ortiq lirika, inson umri fasllariga mos nomlangan to‘rt devon.' },
          { e: '🖋️', t: '«Devoni Foniy»', d: 'Fors tilidagi she’rlar (Foniy taxallusi bilan).' },
          { e: '🐦', t: '«Lison ut-tayr»', d: '«Qush tili»: tasavvufiy qarashlar qushlar sarguzashti orqali.' },
          { e: '📿', t: '«Arba’in»', d: '«Qirq hadis»ning she’riy sharhi.' },
          { e: '👥', t: '«Majolis un-nafois»', d: 'Zamondosh shoirlar haqidagi tazkira.' },
        ],
      },
      {
        title: 'Xamsachilik an’anasi',
        emoji: '🖐️',
        steps: [
          { e: '🌿', t: 'Nizomiy Ganjaviy (XII asr)', d: 'Fors tilida besh doston — «Panj ganj» («Besh xazina»).' },
          { e: '🌿', t: 'Xusrav Dehlaviy, Jomiy', d: 'An’anani davom ettirib, o‘z «Xamsa»larini yaratdi.' },
          { e: '🌟', t: 'Navoiy (1483–1485)', d: 'Turkiy tilda ilk «Xamsa».' },
        ],
        rule: 'An’ana: 1-doston — falsafiy-axloqiy; 2–3 — Xusrav va Shirin, Layli va Majnun; 4–5 — Bahrom va Iskandar haqida.',
        ruleLabel: 'Qoida',
      },
      {
        title: 'Navoiy «Xamsa»si',
        emoji: '🖐️',
        table: {
          head: ['Doston', 'Mazmuni'],
          rows: [
            ['«Hayrat ul-abror»', 'ta’limiy-axloqiy, falsafiy'],
            ['«Farhod va Shirin»', 'komil inson — Farhod'],
            ['«Layli va Majnun»', 'Qaysning pok muhabbati'],
            ['«Sab’ayi sayyor»', 'shoh Bahrom haqida ishqiy-sarguzasht'],
            ['«Saddi Iskandariy»', 'ma’rifatli shoh Iskandar; eng yirik doston'],
          ],
        },
      },
      {
        title: 'Iskandar kim?',
        emoji: '🛡️',
        text: 'Zulqarnayn («ikki shoxli») — rivoyatlarga ko‘ra, dunyoni Chingacha zabt etib, ya’juj va ma’juj yo‘liga to‘siq qurgan podshoh. Qur’onda uning haqni qaror toptirish uchun qilgan sa’y-harakatlari zikr etilgan. Ba’zi tadqiqotchilar uni Makedoniyalik Aleksandr deb, boshqalar butunlay boshqa shaxs deb talqin qiladi.',
        reveal: [{ q: 'Nega «ikki shoxli»?', a: 'Taxminlarga ko‘ra: ham Sharq, ham G‘arb hukmdori bo‘lgani yoki tojining ikki cheti shoxsimon bo‘lgani uchun.' }],
        mission: { t: 'Guruhlarda', d: 'Har guruh quyi sinflarda o‘qigan bitta Navoiy asarini tanlab, jadvalga yozadi: nomi, janri, ahamiyati.', sec: 420 },
      },
    ],
    pairs: [
      ['«Hayrat ul-abror»', 'falsafiy-axloqiy doston'],
      ['«Farhod va Shirin»', 'komil inson'],
      ['«Layli va Majnun»', 'Qaysning muhabbati'],
      ['«Sab’ayi sayyor»', 'shoh Bahrom'],
      ['«Saddi Iskandariy»', 'Iskandar devori'],
      ['«Panj ganj»', 'Nizomiy Ganjaviy'],
      ['«Lison ut-tayr»', 'Qush tili'],
      ['Foniy', 'Navoiyning forsiy taxallusi'],
    ],
    quiz: [
      { q: 'Xamsachilikni kim boshlagan?', options: ['Nizomiy Ganjaviy', 'Xusrav Dehlaviy', 'Jomiy', 'Firdavsiy'], answer: 0 },
      { q: 'Navoiy «Xamsa»ni qachon yozgan?', options: ['1483–1485', '1441–1445', '1499–1501', '1370–1375'], answer: 0 },
      { q: '«Xamsa»ning eng yirik dostoni?', options: ['«Saddi Iskandariy»', '«Hayrat ul-abror»', '«Layli va Majnun»', '«Sab’ayi sayyor»'], answer: 0 },
      { q: '«Saddi Iskandariy» nomining ma’nosi?', options: ['Iskandar devori', 'Iskandar qilichi', 'Iskandar saroyi', 'Iskandar yo‘li'], answer: 0 },
      { q: '«Xazoyin ul-maoniy» nechta devondan iborat?', options: ['to‘rt', 'besh', 'ikki', 'yetti'], answer: 0 },
      { q: 'Zulqarnayn so‘zining ma’nosi?', options: ['ikki shoxli', 'ikki tojli', 'jahongir', 'adolatli'], answer: 0 },
      { q: 'Navoiy zamondoshlari haqidagi tazkira?', options: ['«Majolis un-nafois»', '«Arba’in»', '«Lison ut-tayr»', '«Devoni Foniy»'], answer: 0 },
    ],
    sort: {
      categories: ['«Xamsa» dostonlari', '«Xamsa»ga kirmaydi'],
      items: [
        { text: '«Hayrat ul-abror»', cat: 0 }, { text: '«Lison ut-tayr»', cat: 1 },
        { text: '«Farhod va Shirin»', cat: 0 }, { text: '«Majolis un-nafois»', cat: 1 },
        { text: '«Sab’ayi sayyor»', cat: 0 }, { text: '«Arba’in»', cat: 1 },
        { text: '«Saddi Iskandariy»', cat: 0 }, { text: '«Devoni Foniy»', cat: 1 },
      ],
    },
    sequences: [
      {
        title: '«Xamsa» tartibi',
        items: ['«Hayrat ul-abror»', '«Farhod va Shirin»', '«Layli va Majnun»', '«Sab’ayi sayyor»', '«Saddi Iskandariy»'],
      },
    ],
    qa: [
      { q: 'Navoiy «Xamsa»sining yangiligi nimada?', a: 'U turkiy tilda yaratilgan ilk «Xamsa».' },
      { q: '«Xazoyin ul-maoniy» devonlari nega shunday nomlangan?', a: 'Har biri inson umrining bir fasliga (bolalik, yigitlik, o‘rta yosh, keksalik) mos.' },
      { q: 'Bobur Navoiyni qanday ta’riflaydi?', a: 'Turkiy tilda undan ko‘p va yaxshi she’r aytgan kishi yo‘q, ilm va hunar ahliga undek homiy bo‘lmagan.' },
      { q: 'Nizomiy dostonlari qanday nom olgan?', a: '«Panj ganj» — «Besh xazina».' },
      { q: 'Iskandar haqida qanday talqinlar bor?', a: 'Makedoniyalik Aleksandr yoki undan ancha oldin yashagan boshqa shaxs.' },
    ],
    odd: [
      { items: ['Nizomiy', 'Dehlaviy', 'Jomiy', 'Servantes'], answer: 3, why: 'Qolganlari «Xamsa» yaratganlar.' },
      { items: ['Farhod', 'Majnun', 'Bahrom', 'Kuntug‘di'], answer: 3, why: 'Kuntug‘di — «Qutadg‘u bilig» qahramoni.' },
      { items: ['g‘azal', 'ruboiy', 'tuyuq', 'doston'], answer: 3, why: 'Doston — epik janr.' },
    ],
    debate: [
      { claim: 'Navoiy «Xamsa»ni turkiy tilda yozib, eng katta ishni qilgan.', pro: 'Turkiy til adabiy til sifatida yuksaldi.', con: 'Uning lirikasi va ilmiy asarlari ham shunchalik muhim.' },
      { claim: 'An’anaga ergashish ijodkorni cheklaydi.', pro: 'Mavzu va tuzilma oldindan belgilangan.', con: 'Navoiy an’ana ichida yangi talqin yaratdi.' },
    ],
    creative: [
      { task: 'Navoiyga zamondosh sifatida bir gaplik ta’rif yozing.', time: 60 },
      { task: '«Xamsa»ning bir dostoniga reklama shiori o‘ylab toping.', time: 90 },
      { task: 'Iskandar haqida bilganlaringizni 3 so‘z bilan ifodalang va izohlang.', time: 90 },
    ],
  },

  /* ===================== 24. Saddi Iskandariy tuzilishi ===================== */
  {
    id: 'ad10-saddi-tuzilish',
    source: 'II chorak • 24-dars • 94–99-betlar',
    title: '«Saddi Iskandariy» dostonining tuzilishi. «Saddi Iskandariy» dostonidan parchalar',
    short: 'Muqaddima, asosiy qism, xotima; qisqacha mazmun; XXV bob — Chingiz va Xorazmshoh, ikki do‘st hikoyati',
    theme: { emoji: '🏰', grad: 'from-slate-900 via-indigo-700 to-amber-400', border: 'border-indigo-200', tag: '«Saddi Iskandariy» • tuzilish' },
    lesson: [
      {
        title: 'Doston tuzilishi',
        emoji: '🏗️',
        table: {
          head: ['Qism', 'Boblar', 'Mazmuni'],
          rows: [
            ['Muqaddima', '1–14', 'hamd, na’t, «Xamsa» tarixi, ustozlar madhi, Husayn Boyqaro ta’rifi'],
            ['Asosiy qism', '15–83', 'Iskandar voqealari'],
            ['Xotima', '84–89', 'hakimlar ta’rifi, ukasi Darveshaliga nasihat, xulosa'],
          ],
        },
        steps: [
          { e: '📖', t: 'Voqea', d: 'Iskandar hayotidan bir voqea.' },
          { e: '💭', t: 'Mulohaza', d: 'Voqeadagi axloqiy muammo haqida fikr.' },
          { e: '🪶', t: 'Hikoyat', d: 'Fikrni tasdiqlovchi kichik hikoya.' },
          { e: '🗣️', t: 'Arastu suhbati', d: 'Iskandar savoliga ustoz javobi.' },
        ],
      },
      {
        title: 'Iskandar yo‘li',
        emoji: '🛤️',
        text: 'Qisqacha mazmun (darslikdagi «Navoiyshunoslik» bayoni asosida):',
        steps: [
          { e: '👶', t: 'Topilgan chaqaloq', d: 'Rum shohi Faylaqus vayronada chaqaloqni topib, o‘g‘il qilib oladi; ustozi — Arastuning otasi.' },
          { e: '👑', t: 'Istamay shoh bo‘ladi', d: 'Xalq talabidan keyin taxtga o‘tiradi, ikki yillik xirojdan ozod qiladi.' },
          { e: '⚔️', t: 'Doro bilan urush', d: 'Doro noiblari xiyonat qiladi; Iskandar Doro vasiyatlarini ado etadi.' },
          { e: '🏙️', t: 'Bunyodkor', d: 'Hirot va Samarqandni bunyod etadi, Kashmir tilsimini yechadi.' },
          { e: '🧱', t: 'Sad', d: 'Ya’juj va ma’jujdan himoya uchun devor quradi.' },
          { e: '🌊', t: 'Oxirgi safar', d: 'Shisha sandiqda ummon tubiga tushadi, qaytishda xastalanib, onasiga maktub yozadi.' },
        ],
      },
      {
        title: 'XXV bob: ikki jahondor nizosi',
        emoji: '🔥',
        text: 'Chingiz va Xorazmshoh dushmanligidan jahon buzildi. Navoiy zulmni shunday tasvirlaydi:',
        poem: {
          lines: [
            'Ato o‘g‘lig‘a yig‘labon: hoy-hoy!',
            'Qizig‘a ano tortibon: voy-voy!',
            'Hayot uyiga marg solib xalal,',
            'Amon raxnasin mahkam aylab ajal.',
          ],
          author: 'Alisher Navoiy',
        },
        reveal: [{ q: 'Qanday tasvir vositalari bor?', a: 'Jonlantirish va metafora: o‘lim hayot uyiga kiradi, ajal omonlik yo‘lini bekitadi; zulm — mavjlangan dengiz.' }],
      },
      {
        title: 'Ikki do‘st hikoyati',
        emoji: '🤝',
        text: 'Shomda ikki do‘st asir tushadi. Qotil qilich ko‘targanda har biri «avval meni o‘ldir!» deb yolvoradi — do‘sti uchun jonini fido qilmoqchi. Bu voqea uxlab yotgan Chingizning tushiga kiradi. Kimdir unga: «Bu ikki do‘stdan vafo o‘rgan; Xorazmshoh dushman bo‘lsa, xalqning gunohi nima?» deydi. Chingiz uyg‘onib, xalqqa omonlik beradi. Bu xabarni eshitgan zolim ham ikki do‘stni ozod qiladi.',
        poem: {
          lines: [
            'Kishi aylasa rifq yumnin havas,',
            'Anga to abad ushbu tamsil bas.',
          ],
          author: 'Alisher Navoiy',
        },
      },
      {
        title: 'Muhokama',
        emoji: '💬',
        reveal: [
          { q: 'Nega lavha Chingiz tushida beriladi?', a: 'Tush — vijdon ovozi: shafqatsiz hukmdor ham ezgulik oldida o‘zgarishi mumkinligini ko‘rsatadi.' },
          { q: 'Nizo haqida Arastu nima deydi?', a: 'Janjalsiz hal qilib bo‘lmasa, g‘alabaga ko‘zing yetsa olish; kuching yetmasa, nasihat bilan kifoyalan (darslik bayoni).' },
          { q: 'Bu bobning Iskandar–Doro munosabatiga aloqasi?', a: 'Ikki shoh adovati xalqqa kulfat keltirishini ko‘rsatadi; Iskandar urushdan keyin ham adolat va vafoni tanlaydi.' },
        ],
        vs: {
          q: 'Jahonni nima qutqardi?',
          a: { t: 'Hukmdor qarori', pts: ['Chingiz omonlik berdi'] },
          b: { t: 'Do‘stlar vafosi', pts: ['Ezgulik namunasi qalbni yumshatdi'] },
        },
      },
    ],
    pairs: [
      ['muqaddima', '1–14-boblar'],
      ['asosiy qism', '15–83-boblar'],
      ['xotima', '84–89-boblar'],
      ['Faylaqus', 'Iskandarni o‘g‘il qilib olgan shoh'],
      ['Doro', 'Eron shohi'],
      ['Ravshanak', 'Doroning qizi'],
      ['Darveshali', 'Navoiyning ukasi'],
      ['ikki do‘st', 'vafo timsoli'],
    ],
    quiz: [
      { q: 'Dostonning asosiy qismi qaysi boblar?', options: ['15–83', '1–14', '84–89', '1–89'], answer: 0 },
      { q: 'Har bobning oxirida kimning suhbati keladi?', options: ['Arastu va Iskandar', 'Doro va Iskandar', 'Navoiy va Boyqaro', 'Chingiz va Xorazmshoh'], answer: 0 },
      { q: 'Iskandar kimning qizi Ravshanakka uylanadi?', options: ['Doro', 'Mallu', 'Faylaqus', 'Chin xoqoni'], answer: 0 },
      { q: 'XXV bobda qaysi ikki hukmdor nizosi tilga olinadi?', options: ['Chingiz va Xorazmshoh', 'Iskandar va Doro', 'Temur va Boyazid', 'Bobur va Shayboniy'], answer: 0 },
      { q: 'Ikki do‘st nima deb yolvoradi?', options: ['avval meni o‘ldir', 'ikkalamizni qo‘yib yubor', 'boylik beramiz', 'qochamiz'], answer: 0 },
      { q: 'Ikki do‘st voqeasi kimning tushiga kiradi?', options: ['Chingizning', 'Iskandarning', 'Xorazmshohning', 'qotilning'], answer: 0 },
      { q: 'Iskandar qaysi shaharlarni bunyod etadi?', options: ['Hirot va Samarqand', 'Rim va Afina', 'Qashqar va Xo‘tan', 'Bag‘dod va Damashq'], answer: 0 },
    ],
    sort: {
      categories: ['Muqaddima', 'Asosiy qism'],
      items: [
        { text: 'Allohga hamd', cat: 0 }, { text: 'Iskandarning tug‘ilishi', cat: 1 },
        { text: 'na’t', cat: 0 }, { text: 'Doro bilan urush', cat: 1 },
        { text: 'ustozlar madhi', cat: 0 }, { text: 'Kashmir tilsimi', cat: 1 },
        { text: '«Xamsa»ning yozilish tarixi', cat: 0 }, { text: 'sad qurilishi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Iskandar hayoti',
        items: [
          'Faylaqus chaqaloqni topadi',
          'Iskandar taxtga o‘tiradi',
          'Doro bilan urush',
          'Kashmir tilsimini yechadi',
          'Sad quradi',
          'Ummon tubiga tushadi',
        ],
      },
    ],
    qa: [
      { q: 'Bob tuzilishining to‘rt qismi?', a: 'Voqea, mulohaza, hikoyat, Arastu va Iskandar suhbati.' },
      { q: 'Iskandar qanday fazilatlar bilan ulg‘ayadi?', a: 'Toj-taxt va boylikka emas, ilm va oliyjanoblikka muhabbat bilan.' },
      { q: 'Doroning uch vasiyati?', a: 'Xiyonatkorlarni jazolash, qarindoshlariga ozor bermaslik, qizi Ravshanakka uylanish.' },
      { q: 'Ikki do‘st hikoyatining xulosasi?', a: 'Do‘stlik va vafo zulmni yengadi; kim do‘stlikni istasa, bu masal unga mangu o‘rnak.' },
      { q: 'Iskandarning onasiga maktubi nimani anglatadi?', a: 'Dunyoni zabt etgan inson ham qo‘li bo‘sh ketadi; onaga xizmat shohlikdan ulug‘.' },
    ],
    odd: [
      { items: ['hamd', 'na’t', 'ustozlar madhi', 'Doro bilan urush'], answer: 3, why: 'Urush — asosiy qismda, qolganlari muqaddimada.' },
      { items: ['Arastu', 'Doro', 'Faylaqus', 'Gilgamesh'], answer: 3, why: 'Gilgamesh — Bobil dostoni qahramoni.' },
      { items: ['Hirot', 'Samarqand', 'Kashmir', 'Troya'], answer: 3, why: 'Troya «Iliada»dan.' },
    ],
    debate: [
      { claim: 'Hukmdorlar adovati uchun xalq javob bermasligi kerak.', pro: 'Oddiy odamlarning gunohi yo‘q.', con: 'Tarixda urush har doim xalqqa tegadi — buni oldini olish kerak.' },
      { claim: 'Arastuning nizo haqidagi maslahati bugun ham to‘g‘ri.', pro: 'Kuchingni bilib harakat qilish oqilona.', con: 'Bugun nizolar muzokara va xalqaro huquq bilan hal qilinishi kerak.' },
    ],
    creative: [
      { task: 'Ikki do‘st hikoyatiga bugungi hayotdan o‘xshash misol keltiring.', time: 90 },
      { task: '«Do‘stlik — …» deb boshlanadigan hikmatli gap yozing.', time: 60 },
      { task: 'Iskandarning onasiga maktubidan bir gapni o‘zingiz yozib ko‘ring.', time: 120 },
    ],
  },

  /* ===================== 25. Saddi Iskandariy — sad ===================== */
  {
    id: 'ad10-saddi-sad',
    source: 'II chorak • 25-dars • 99–115-betlar',
    title: '«Saddi Iskandariy» dostonidan parchalar. Asar matni bilan ishlash',
    short: 'LXVIII bob: Mag‘rib xalqi, oltin-kumush tog‘lar, ya’juj-ma’juj tasviri, sad qurilishi va Iskandar obrazi',
    theme: { emoji: '🧱', grad: 'from-stone-900 via-amber-800 to-orange-400', border: 'border-amber-200', tag: '«Saddi Iskandariy» • LXVIII bob' },
    lesson: [
      {
        title: 'Mag‘rib xalqi',
        emoji: '🐜',
        text: 'Iskandar Mag‘ribda g‘aroyib qavmni ko‘radi va chumolisimonlarni qirishni buyuradi. Vahshiylar yalinadi: «Biz o‘n kecha-kunduz yuguramiz, o‘n kecha-kunduz uxlaymiz. Uxlaganimizda chumolilar bizni qo‘riqlaydi». Shoh barmog‘ini tishlab, buyrug‘ini qaytarib oladi.',
        reveal: [{ q: 'Bu lavha Iskandarning qaysi fazilatini ko‘rsatadi?', a: 'Xatosini tan olish, birovning hayot tarzini tushunishga tayyorlik va shafqat.' }],
      },
      {
        title: 'Oltin-kumush tog‘lar',
        emoji: '⛰️',
        text: 'Iskandar oltin-kumush tog‘larni ko‘rmoqchi bo‘ladi. Yo‘lda suvsiz cho‘l, zaharli o‘tlar, halokatli shamollar va ko‘zi tushgan odamni o‘ldiradigan ilonlar borligini eshitib, safardan voz kechadi: maqsad tomosha edi, oltin uchun jonni xavfga qo‘yish oqil ishi emas.',
        reveal: [{ q: 'Bu qiyinchiliklar nimaga ishora?', a: 'Boylik yo‘li — halokat yo‘li: ochko‘zlik insonni zaharli «ilonlar» orasiga boshlaydi (taxminiy talqin).' }],
      },
      {
        title: 'Ya’juj-ma’juj',
        emoji: '👹',
        text: 'G‘arb bilan Shimol oralig‘idagi xalq shikoyat qiladi: tog‘ ortidagi zulmatdan yiliga ikki marta ya’juj to‘dasi chiqib, shahar-qishloqni talaydi, odamlarni yeydi, zaxiralarni tashib ketadi.',
        poem: {
          lines: [
            'Ne zulmat — jahannam, ne vodiy — saqar',
            'Ki, ya’juj xaylig‘a bo‘ldi maqar.',
          ],
          author: 'Alisher Navoiy',
        },
        list: [
          'Tashqi ko‘rinishi: o‘n quloch soch, maymunnikidek ko‘z, to‘ng‘iznikidek tish, dev tirnog‘i.',
          'Tabiati: yeb to‘ymaydi, qazigan yerida qiyomatgacha giyoh unmaydi.',
        ],
        reveal: [{ q: 'Shoir qanday vositalardan foydalanadi?', a: 'Mubolag‘a, o‘xshatish (maymun ko‘zi, to‘ng‘iz tishi), qarama-qarshi qo‘yish (zulmat — jahannam).' }],
      },
      {
        title: 'Sad qanday qurildi?',
        emoji: '🧱',
        steps: [
          { e: '🛡️', t: 'Himoya', d: 'Xalq ko‘chiriladi, chuqur xandaqlar qaziladi, pistirmaga 5 ming jangchi qo‘yiladi.' },
          { e: '🌍', t: 'Ustalar', d: 'Farang, Rus, Shom, Rumdan me’mor, toshkesar va temirchilar chaqiriladi.' },
          { e: '🪨', t: 'Materiallar', d: 'Mis, qalay, bronza, temir, qo‘rg‘oshin, ko‘mir — yuz minglab tuyada.' },
          { e: '📐', t: 'Ilm', d: 'Yer o‘lchovchilar va munajjimlar reja tuzadi; ganch o‘rniga yetti xil ma’dan qotishmasi quyiladi.' },
          { e: '⏳', t: 'Olti oy', d: 'Butun olam ustalari kecha-kunduz ishlaydi.' },
          { e: '🪃', t: 'G‘alaba', d: 'Ya’juj kelganda sad ustidan toshbo‘ron qilinadi va ular chekinadi.' },
        ],
        reveal: [{ q: 'Sad qurilishida qaysi sohalar tajribasi umumlashgan?', a: 'Me’morchilik, geometriya (handasa), metallurgiya, astronomiya, harbiy ish.' }],
      },
      {
        title: 'Sad — ramz',
        emoji: '💡',
        reveal: [
          { q: 'Sad nimaning ramzi?', a: 'Yovuzlik va jaholatga qarshi aql, ilm va birlik devori (taxminiy talqin).' },
          { q: 'Yovuzlikni yengishdagi asosiy kuch?', a: 'Turli xalq ustalarining hamkorligi, ilm va adolatli rahbar.' },
          { q: 'Bugun qanday «ya’juj»larni aytish mumkin?', a: 'Urush, terrorizm, ochko‘zlik, ekologik halokat — o‘quvchi fikri.' },
        ],
        poem: {
          lines: ['El netib topqay menikim men o‘zumni topmanom,'],
          author: 'Alisher Navoiy, «Navodir ush-shabob» (496-g‘azal matla’idan)',
        },
        mission: { t: 'Guruhlarda', d: '1-guruh: Iskandar obrazini ochuvchi 3 lavha. 2-guruh: ezgulik va yovuzlik obrazlari. 3-guruh: asardagi bugun dolzarb muammolar. Har guruh 3 ta fikr tayyorlaydi.', sec: 600 },
      },
    ],
    pairs: [
      ['sad', 'g‘ov, devor'],
      ['handasa', 'geometriya'],
      ['Atorud', 'Merkuriy'],
      ['Zuhal', 'Saturn'],
      ['Qirvon', 'qadimiy viloyat'],
      ['ya’juj-ma’juj', 'yovuzlik ramzi'],
      ['chumolilar', 'vahshiylar qo‘riqchisi'],
      ['olti oy', 'sad qurilish muddati'],
    ],
    quiz: [
      { q: 'Vahshiylar necha kun uxlaydi?', options: ['o‘n kecha-kunduz', 'bir kun', 'yetti kun', 'qirq kun'], answer: 0 },
      { q: 'Iskandar nega chumolilarni qirishdan qaytadi?', options: ['ular vahshiylarning qo‘riqchisi ekan', 'qo‘shini qo‘rqdi', 'Arastu taqiqladi', 'chumolilar qochdi'], answer: 0 },
      { q: 'Iskandar nega oltin-kumush tog‘ga bormaydi?', options: ['oltin uchun jonni xavfga qo‘yish oqil ishi emas', 'yo‘l yo‘q edi', 'qish keldi', 'kasal bo‘ldi'], answer: 0 },
      { q: 'Ya’juj yiliga necha marta hujum qiladi?', options: ['ikki marta', 'bir marta', 'har kuni', 'o‘n marta'], answer: 0 },
      { q: 'Sad necha oyda qurildi?', options: ['olti oyda', 'bir oyda', 'o‘n ikki oyda', 'uch yilda'], answer: 0 },
      { q: 'Ganch o‘rniga nima quyildi?', options: ['yetti xil ma’dan qotishmasi', 'loy', 'qum', 'yog‘och'], answer: 0 },
      { q: 'Ya’juj sadga kelganda nima qilindi?', options: ['toshbo‘ron qilindi', 'sulh tuzildi', 'darvoza ochildi', 'qochildi'], answer: 0 },
    ],
    sort: {
      categories: ['Iskandarning ezgu ishlari', 'Ya’juj qilmishlari'],
      items: [
        { text: 'buyruqni qaytarib olish', cat: 0 }, { text: 'shaharlarni talash', cat: 1 },
        { text: 'xalqni ko‘chirib himoya qilish', cat: 0 }, { text: 'odamlarni yeyish', cat: 1 },
        { text: 'ustalarni yig‘ish', cat: 0 }, { text: 'zaxiralarni tashib ketish', cat: 1 },
        { text: 'sad qurish', cat: 0 }, { text: 'yerni qaqshatish', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'LXVIII bob voqealari',
        items: [
          'Mag‘rib qavmi bilan uchrashuv',
          'Oltin-kumush tog‘ safaridan voz kechish',
          'Xalq ya’jujdan shikoyat qiladi',
          'Xandaq va pistirma',
          'Ustalar sad quradi',
          'Ya’juj toshbo‘ron bilan qaytariladi',
        ],
      },
    ],
    qa: [
      { q: 'Iskandar qavmga qanday munosabatda bo‘ladi?', a: 'Asirlarni ozod qiladi, inoyat ko‘rsatadi, ularni makoniga qaytaradi.' },
      { q: 'Ya’juj obrazi nimaning timsoli?', a: 'Ochko‘zlik, vahshiylik va yovuzlik.' },
      { q: 'Sad qurilishida nega turli xalq ustalari ishtirok etadi?', a: 'Yovuzlikka qarshi kurash butun insoniyatning umumiy ishi ekani ko‘rsatiladi.' },
      { q: 'Iskandar qanday rahbar?', a: 'Adolatli, shafqatli, ilmga tayanadigan, xalqni himoya qiladigan, xatosini tan oladigan.' },
      { q: 'Sadni qaysi mashhur inshootlarga qiyoslash mumkin?', a: 'Buyuk Xitoy devori, Darbant devori (o‘quvchi fikri).' },
    ],
    odd: [
      { items: ['mis', 'temir', 'qo‘rg‘oshin', 'shisha'], answer: 3, why: 'Qolganlari sad uchun keltirilgan ma’danlar.' },
      { items: ['Farang', 'Rus', 'Shom', 'Troya'], answer: 3, why: 'Qolganlaridan ustalar chaqirilgan.' },
      { items: ['ya’juj', 'ma’juj', 'devsifat to‘da', 'Arastu'], answer: 3, why: 'Arastu — ustoz, yovuzlik obrazi emas.' },
    ],
    debate: [
      { claim: 'Yovuzlikka qarshi eng yaxshi qurol — devor.', pro: 'Himoya urushdan yaxshi.', con: 'Devor muammoni hal qilmaydi, faqat to‘sadi.' },
      { claim: 'Iskandarning chumolilarni qirish buyrug‘i adolatsiz edi.', pro: 'Sababni bilmay buyruq berdi.', con: 'U xatosini darhol tuzatdi — bu adolat belgisi.' },
    ],
    creative: [
      { task: 'Bugungi bir global muammoni «ya’juj» deb tasvirlab, unga qarshi «sad» taklif qiling — 3 gap.', time: 150 },
      { task: 'Sad qurilishini jurnalist sifatida 2 gaplik xabar qilib yozing.', time: 90 },
      { task: 'Iskandarga bitta savol bering va uning javobini o‘ylab toping.', time: 90 },
    ],
  },

  /* ===================== 26. 2-BSB Insho ===================== */
  {
    id: 'ad10-bsb-2',
    source: 'II chorak • 26-dars • 2-BSB (50 ball)',
    title: '2-BSB. Insho (50 ball)',
    short: 'Insho tuzilishi, tezis va dalil, mavzu variantlari va baholash mezoni',
    theme: { emoji: '✍️', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Bo‘lim summativ baholash' },
    lesson: [
      {
        title: 'Insho nima?',
        emoji: '🖋️',
        text: 'Insho — muayyan mavzu bo‘yicha o‘z fikrini asoslab, tartibli bayon qilgan yozma ish. Unda asosiy fikr (tezis) va uni isbotlovchi dalillar bo‘ladi.',
        facts: [
          { n: '50', l: 'ball — maksimal' },
          { n: '250–300', l: 'so‘z (tavsiya)' },
          { n: '40', l: 'daqiqa' },
        ],
      },
      {
        title: 'Mavzu variantlari (taxminiy)',
        emoji: '🎯',
        cards: [
          { e: '🧱', t: '1-variant', d: '«Saddi Iskandariy»da ezgulik va yovuzlik kurashi.' },
          { e: '👑', t: '2-variant', d: 'Iskandar — ideal hukmdor timsoli.' },
          { e: '⚽', t: '3-variant', d: '«Qutadg‘u bilig»: davlat (boylik) nega «ko‘zi ko‘r»?' },
          { e: '🤝', t: '4-variant', d: 'Do‘stlik va vafo — Navoiy hikoyatlari asosida.' },
        ],
        note: 'Mavzularni ustoz o‘zgartirishi mumkin.',
      },
      {
        title: 'Insho tuzilishi',
        emoji: '🏗️',
        steps: [
          { e: '🚪', t: 'Kirish', d: 'Mavzuga olib kiruvchi 2–3 gap va asosiy fikr (tezis).' },
          { e: '📌', t: '1-dalil', d: 'Asardan lavha yoki bayt va uning izohi.' },
          { e: '📌', t: '2-dalil', d: 'Boshqa lavha yoki obraz tahlili.' },
          { e: '🌍', t: 'Bugun bilan bog‘lash', d: 'Fikrning hozirgi hayotdagi ahamiyati.' },
          { e: '🏁', t: 'Xulosa', d: 'Tezisni yangi so‘zlar bilan tasdiqlash.' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Mavzuning ochilishi va tezis', '10'],
            ['Asardan dalil va tahlil', '15'],
            ['Tuzilish va mantiqiy bog‘lanish', '10'],
            ['Uslub va so‘z boyligi', '5'],
            ['Imlo va tinish belgilari', '10'],
            ['Jami', '50'],
          ],
        },
        mission: { t: 'Insho', d: 'Variantlardan birini tanlab, insho yozing. Avval 3 daqiqada reja tuzing.', sec: 2400 },
      },
    ],
    pairs: [
      ['insho', 'asoslangan yozma fikr'],
      ['tezis', 'asosiy fikr'],
      ['dalil', 'asardan lavha yoki bayt'],
      ['kirish', 'mavzuga olib kirish'],
      ['xulosa', 'tezisni tasdiqlash'],
      ['reja', 'yozishdan oldingi tartib'],
      ['50', 'BSB maksimal bali'],
    ],
    quiz: [
      { q: 'Inshoning asosiy fikri nima deyiladi?', options: ['tezis', 'reja', 'epigraf', 'syujet'], answer: 0 },
      { q: 'Dalil sifatida nima keltiriladi?', options: ['asardan lavha yoki bayt', 'reklama', 'shaxsiy taxmin', 'hech narsa'], answer: 0 },
      { q: 'BSB necha ball?', options: ['50', '40', '20', '100'], answer: 0 },
      { q: 'Xulosada nima qilinadi?', options: ['tezis tasdiqlanadi', 'yangi mavzu boshlanadi', 'dalil keltirilmaydi', 'kirish takrorlanadi'], answer: 0 },
      { q: 'Yozishdan oldin nima qilish kerak?', options: ['reja tuzish', 'xulosani yozish', 'imloni tekshirish', 'baho so‘rash'], answer: 0 },
      { q: 'Inshoda eng ko‘p ball nimaga?', options: ['dalil va tahlilga', 'chiroyli husnixatga', 'hajmga', 'sarlavhaga'], answer: 0 },
      { q: 'Tavsiya etilgan hajm?', options: ['250–300 so‘z', '20 so‘z', '1000 so‘z', '1 gap'], answer: 0 },
    ],
    sort: {
      categories: ['Insho uchun foydali', 'Inshoga zarar'],
      items: [
        { text: 'aniq tezis', cat: 0 }, { text: 'syujetni to‘liq qayta aytish', cat: 1 },
        { text: 'bayt va uning izohi', cat: 0 }, { text: 'dalilsiz baho', cat: 1 },
        { text: 'bog‘lovchi so‘zlar', cat: 0 }, { text: 'mavzudan chetga chiqish', cat: 1 },
        { text: 'bugun bilan bog‘lash', cat: 0 }, { text: 'ko‘chirib yozish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Insho qanday tuziladi?', a: 'Kirish va tezis, dalillar, bugun bilan bog‘lash, xulosa.' },
      { q: 'Tezis qanday bo‘lishi kerak?', a: 'Qisqa, aniq va isbotlash mumkin bo‘lgan bitta fikr.' },
      { q: 'Dalilni qanday tahlil qilamiz?', a: 'Lavhani keltirib, uning tezisni qanday tasdiqlashini izohlaymiz.' },
      { q: 'Bog‘lovchi iboralarga misol?', a: 'birinchidan, bundan tashqari, shunday qilib, xulosa qilib aytganda.' },
      { q: 'Inshoni tekshirishda nimaga qaraladi?', a: 'Mavzu ochilgani, dalillar, mantiq, uslub va savodxonlik.' },
    ],
    odd: [
      { items: ['kirish', 'dalil', 'xulosa', 'mundarija'], answer: 3, why: 'Qolganlari insho qismlari.' },
      { items: ['birinchidan', 'bundan tashqari', 'shunday qilib', 'albatta-da'], answer: 3, why: 'Qolganlari mantiqiy bog‘lovchi iboralar.' },
      { items: ['tezis', 'dalil', 'tahlil', 'qofiya'], answer: 3, why: 'Qofiya — she’r unsuri.' },
    ],
    debate: [
      { claim: 'Inshoda shaxsiy fikr asardan muhimroq.', pro: 'Insho — o‘z fikrini bayon qilish.', con: 'Fikr asarga tayanmasa, asossiz bo‘ladi.' },
      { claim: 'Reja tuzish vaqtni behuda sarflaydi.', pro: 'Vaqt cheklangan.', con: 'Reja mantiqni saqlaydi va vaqtni tejaydi.' },
    ],
    creative: [
      { task: 'Tanlagan mavzungiz uchun bitta aniq tezis yozing.', time: 60 },
      { task: 'Tezisingizga asardan bitta dalil toping va 2 gapda izohlang.', time: 120 },
      { task: 'Inshoingiz uchun ta’sirli birinchi gap yozing.', time: 60 },
    ],
  },

  /* ===================== 27. O‘rta asrlar va Uyg‘onish ===================== */
  {
    id: 'ad10-uygonish',
    source: 'II chorak • 27-dars • 116–121-betlar',
    title: 'O‘rta asrlar va Uyg‘onish davri jahon adabiyoti. Umumlashtiruvchi kirish darsi',
    short: 'O‘rta asrlar eposlari va tabaqalar adabiyoti, Sharq mumtoz adabiyoti, Xitoy va Yaponiya she’riyati, Renessans va gumanizm',
    theme: { emoji: '🏰', grad: 'from-rose-900 via-violet-700 to-amber-400', border: 'border-violet-200', tag: 'Jahon adabiyoti • V–XVI asrlar' },
    lesson: [
      {
        title: 'O‘rta asrlar',
        emoji: '⚔️',
        text: 'V asrda Rim imperiyasi qulashi bilan o‘rta asrlar boshlandi: zodagonlar, ruhoniylar va dehqonlarga bo‘lingan feodalizm tuzumi, xristian dinining kuchli ta’siri.',
        table: {
          head: ['Epos', 'Xalq'],
          rows: [
            ['«Beovulf»', 'inglizlar (mifologik ta’sir kuchli)'],
            ['«Roland haqida qo‘shiq»', 'fransuzlar'],
            ['«Nibelunglar haqida qo‘shiq»', 'nemislar'],
            ['«Sid haqida qo‘shiq»', 'ispanlar'],
            ['«Igor qo‘shini haqida so‘z»', 'sharqiy slavyanlar'],
          ],
        },
      },
      {
        title: 'Har tabaqaning adabiyoti',
        emoji: '🏛️',
        cards: [
          { e: '⛪', t: 'Ulamolar', d: 'Lotin tilida diniy adabiyot: sharhlar, avliyolar hayoti, madhiyalar.' },
          { e: '🛡️', t: 'Ritsarlar', d: 'Muhabbat lirikasi va g‘ayrioddiy qahramonliklar (qirol Artur turkumi).' },
          { e: '🏘️', t: 'Shahar', d: 'Hayvonlar haqidagi majoziy eposlar, satira, maydon pyesalari.' },
        ],
      },
      {
        title: 'Sharq adabiyoti',
        emoji: '🌙',
        list: [
          'Rudakiy (IX asr) — fors-tojik adabiyoti asoschisi.',
          'Firdavsiy (X–XI asrlar) — «Shohnoma»: epik doston an’anasi.',
          'Nizomiy Ganjaviy, Xusrav Dehlaviy — xamsachilik.',
          'Umar Xayyom ruboiylari, Sa’diy («Guliston», «Bo‘ston») va Hofiz lirikasi, Rumiyning tasavvufiy asarlari.',
          'Xitoy: Tang sulolasi (VII–X asrlar) — she’riyat oltin davri, Li Bo.',
          'Yaponiya: «Manyosyu» to‘plami (VIII asr); tanka — 5 qator, 31 bo‘g‘in; xokku — 3 qator (Matsuo Basyo, XVII asr).',
        ],
      },
      {
        title: 'Renessans',
        emoji: '🎨',
        rule: 'Gumanizm — inson tafakkuri qudratiga ishonch. XIV asrda Italiyada boshlangan Uyg‘onish davri insonni eng buyuk xilqat sifatida tarannum etdi.',
        ruleLabel: 'Tushuncha',
        cards: [
          { e: '🔥', t: 'Dante', d: '«Ilohiy komediya» — narigi dunyo safari.' },
          { e: '💌', t: 'Petrarka', d: 'Sonetlar.' },
          { e: '📚', t: 'Bokkachcho', d: '«Dekameron» — Renessans novellasi.' },
          { e: '😂', t: 'Rable', d: '«Gargantyua va Pantagryuel».' },
          { e: '🏝️', t: 'Tomas Mor', d: '«Utopiya» — ideal jamiyat.' },
          { e: '🎭', t: 'Shekspir, Lope de Vega, Servantes', d: 'Fojialar, komediyalar, «Don Kixot».' },
        ],
        reveal: [{ q: 'Rable fikri (mazmuni)', a: 'Inson urush uchun emas, tinchlik, quvonch va hayot ne’matlaridan bahramand bo‘lish uchun yaratilgan.' }],
      },
      {
        title: 'Eng yaxshi 100 kitob',
        emoji: '🏆',
        text: '2002-yilda Norvegiya Kitob klubi Norvegiya Nobel instituti bilan barcha davrlarning eng muhim 100 asari ro‘yxatini tuzgan.',
        mission: { t: 'Loyiha (darslik)', d: 'Guruhlar ro‘yxatdagi o‘rta asrlar yoki Uyg‘onish davri asarlaridan birini tanlab, uning ro‘yxatga kirish sababini 3 fikrda asoslaydi.', sec: 600 },
        vs: {
          q: 'O‘zingiz ro‘yxatga nimani qo‘shardingiz?',
          a: { t: 'Sharq asari', pts: ['«Shohnoma»', '«Xamsa»'] },
          b: { t: 'G‘arb asari', pts: ['«Ilohiy komediya»', '«Hamlet»'] },
        },
      },
    ],
    pairs: [
      ['«Beovulf»', 'ingliz eposi'],
      ['«Roland haqida qo‘shiq»', 'fransuz eposi'],
      ['«Shohnoma»', 'Firdavsiy'],
      ['«Guliston»', 'Sa’diy'],
      ['«Ilohiy komediya»', 'Dante'],
      ['«Dekameron»', 'Bokkachcho'],
      ['«Utopiya»', 'Tomas Mor'],
      ['tanka', '5 qator, 31 bo‘g‘in'],
    ],
    quiz: [
      { q: 'O‘rta asrlar qachon boshlangan?', options: ['V asrda', 'X asrda', 'mil. avv. V asrda', 'XV asrda'], answer: 0 },
      { q: 'Renessans qayerda boshlangan?', options: ['Italiyada', 'Ispaniyada', 'Angliyada', 'Fransiyada'], answer: 0 },
      { q: 'Gumanizm nima?', options: ['inson tafakkuri qudratiga ishonch', 'diniy ta’limot', 'harbiy tuzum', 'she’r vazni'], answer: 0 },
      { q: '«Shohnoma» muallifi?', options: ['Firdavsiy', 'Rudakiy', 'Sa’diy', 'Xayyom'], answer: 0 },
      { q: 'Xokku necha qatordan iborat?', options: ['uch', 'besh', 'to‘rt', 'ikki'], answer: 0 },
      { q: '«Ilohiy komediya» muallifi?', options: ['Dante', 'Petrarka', 'Shekspir', 'Rable'], answer: 0 },
      { q: 'Fors-tojik adabiyoti asoschisi?', options: ['Rudakiy', 'Hofiz', 'Jomiy', 'Rumiy'], answer: 0 },
    ],
    sort: {
      categories: ['O‘rta asrlar Yevropa adabiyoti', 'Uyg‘onish davri'],
      items: [
        { text: '«Beovulf»', cat: 0 }, { text: '«Ilohiy komediya»', cat: 1 },
        { text: '«Roland haqida qo‘shiq»', cat: 0 }, { text: '«Dekameron»', cat: 1 },
        { text: 'ritsarlik lirikasi', cat: 0 }, { text: '«Utopiya»', cat: 1 },
        { text: '«Nibelunglar haqida qo‘shiq»', cat: 0 }, { text: '«Hamlet»', cat: 1 },
      ],
    },
    qa: [
      { q: 'O‘rta asrlar jamiyati qanday tabaqalarga bo‘lingan?', a: 'Zodagonlar, ruhoniylar, dehqonlar.' },
      { q: 'Ritsarlik adabiyotining asosi?', a: 'Muhabbat lirikasi va ritsarlarning qahramonliklari haqidagi turkum asarlar.' },
      { q: 'Uyg‘onish davri insonni qanday tasvirlaydi?', a: 'Ojiz mavjudot emas, eng buyuk xilqat; kuchli va ojiz tomonlarini tahlil qiladi.' },
      { q: 'Xitoy va Yaponiya she’riyatida qaysi mavzu yetakchi?', a: 'Tabiat, inson va tabiat, sevgi va do‘stlik.' },
      { q: 'Antik merosga qiziqish nimani bildiradi?', a: 'Uyg‘onish davrining muhim xususiyati: qadimgi yunon-rim madaniyati qayta o‘rganildi.' },
    ],
    odd: [
      { items: ['Dante', 'Petrarka', 'Bokkachcho', 'Firdavsiy'], answer: 3, why: 'Firdavsiy — Sharq shoiri.' },
      { items: ['tanka', 'xokku', '«Manyosyu»', 'sonet'], answer: 3, why: 'Sonet — Yevropa janri.' },
      { items: ['Xayyom', 'Sa’diy', 'Hofiz', 'Shekspir'], answer: 3, why: 'Shekspir — ingliz dramaturgi.' },
    ],
    debate: [
      { claim: 'Uyg‘onish davri insoniyat tarixidagi eng muhim davr.', pro: 'Ilm, san’at, gumanizm yuksaldi.', con: 'Sharqdagi Uyg‘onish undan oldin bo‘lgan.' },
      { claim: 'Tabiat lirikasi eng sof she’riyat.', pro: 'U hammaga tushunarli.', con: 'Ijtimoiy she’r ham muhim.' },
    ],
    creative: [
      { task: 'Sinf derazasidan ko‘ringan manzara haqida xokku (3 qator) yozing.', time: 120 },
      { task: 'Bitta Uyg‘onish davri asariga bir gaplik «afisha» yozing.', time: 60 },
      { task: '«Inson — …» deb boshlanadigan gumanistik shior yozing.', time: 60 },
    ],
  },

  /* ===================== 28. Servantes. Davr va muallif ===================== */
  {
    id: 'ad10-don-kixot-davr',
    source: 'II chorak • 28-dars • 122–123-betlar',
    title: 'Migel Servantes. «Don Kixot sarguzashtlari» romani. Tarixiy davr. Muallif haqida. Asarning yaratilish tarixi',
    short: 'Ispaniyaning «oltin davri», Servantesning og‘ir hayoti, ritsarlik romanlari va ularga parodiya',
    theme: { emoji: '🛡️', grad: 'from-red-900 via-orange-700 to-yellow-400', border: 'border-orange-200', tag: 'Servantes (1547–1616)' },
    lesson: [
      {
        title: 'Ispaniyaning oltin davri',
        emoji: '🌞',
        text: 'XVI–XVII asrlar Ispaniyaning «oltin davri» deb ataladi. Yangi qit’a va dengiz yo‘llari ochildi, Amerikadan kumush, oltin, ziravor keltirildi, savdo va sanoat rivojlandi. Yevropa tillaridan birinchi bo‘lib ispan tili grammatikasi chop etildi.',
        facts: [
          { n: '1547', l: 'Servantes tug‘ilgan' },
          { n: '5 yil', l: 'Jazoirda asirlik' },
          { n: '1616', l: 'vafot etgan' },
        ],
      },
      {
        title: 'Muallif hayoti',
        emoji: '🧭',
        steps: [
          { e: '🏠', t: 'Bolalik', d: 'Madrid yaqinida zodagon, lekin kambag‘al oilada tug‘ilgan; o‘qishni davom ettira olmagan.' },
          { e: '⚔️', t: 'Askar', d: '1570-yillarda usmonli turklarga qarshi urushda qatnashib, yaralangan.' },
          { e: '⛓️', t: 'Asirlik', d: 'Vataniga qaytayotganda kemaga qaroqchilar hujum qilib, besh yil Jazoirda tutqunlikda qolgan.' },
          { e: '🪙', t: 'Muhtojlik', d: 'Xayriya jamoasi to‘lovi bilan ozod bo‘lib, turli ishlarda ishlagan, kambag‘al yashagan.' },
          { e: '📖', t: 'Shuhrat', d: 'She’r, novella, pyesalar yozgan; shuhratni ikki qismli «Don Kixot» keltirgan.' },
        ],
      },
      {
        title: 'Ritsarlik romani',
        emoji: '🏇',
        text: 'O‘rta asrlarda ritsarlik romanlari mashhur edi: jahongashta ritsar yolg‘iz yoki sodiq yaroqbardori bilan dunyo kezib, yovuz kuchlarga qarshi kurashadi va qahramonliklarini mahbubasiga bag‘ishlaydi.',
        rule: 'Parodiya — mashhur asar yoki janrga kulgili taqlid. «Don Kixot» ritsarlik romanlariga parodiya sifatida yozilgan.',
        ruleLabel: 'Tushuncha',
        note: '«Roman» so‘zi dastlab lotin tili asosidagi roman tillarida (italyan, ispan, portugal, fransuz) yozilgan asarlarga nisbatan ishlatilgan.',
      },
      {
        title: 'Muallif maqsadi',
        emoji: '🎯',
        text: 'Muqaddimada Servantes maqsadini ritsarlik romanlarining soxta shavkatini yo‘qqa chiqarish deb bayon qiladi. Asar G‘arb adabiyotidagi dastlabki zamonaviy roman deb e’tirof etiladi.',
        cards: [
          { e: '🛡️', t: 'Don Kixot', d: 'O‘zini jahongashta ritsar deb tasavvur qilgan qishloq zodagoni.' },
          { e: '🫏', t: 'Sancho Pansa', d: 'Uning yaroqbardori — quv dehqon.' },
        ],
        reveal: [{ q: 'Nega asar hozirgacha durdona hisoblanadi? (taxminiy)', a: 'Kulgi ortida jiddiy savol bor: ideal va hayot o‘rtasidagi ziddiyat har davr kishisiga yaqin.' }],
        vs: {
          q: 'Don Kixot haqida ilk taassurot?',
          a: { t: 'Kulgili telba', pts: ['Parodiya qahramoni'] },
          b: { t: 'Fojiali orzumand', pts: ['Ideal uchun yashaydi'] },
        },
      },
    ],
    pairs: [
      ['Servantes', '«Don Kixot sarguzashtlari»'],
      ['oltin davr', 'XVI–XVII asr Ispaniyasi'],
      ['Jazoir', 'besh yillik asirlik'],
      ['parodiya', 'kulgili taqlid'],
      ['ritsarlik romani', 'jahongashta ritsar sarguzashti'],
      ['yaroqbardor', 'ritsar yordamchisi'],
      ['Sancho Pansa', 'quv dehqon'],
      ['Don Kixot', 'o‘zini ritsar deb bilgan zodagon'],
    ],
    quiz: [
      { q: 'Servantes qachon tug‘ilgan?', options: ['1547', '1616', '1441', '1799'], answer: 0 },
      { q: 'Servantes necha yil asirlikda bo‘lgan?', options: ['besh', 'bir', 'o‘n', 'yigirma'], answer: 0 },
      { q: '«Don Kixot» qaysi janrga parodiya?', options: ['ritsarlik romani', 'antik fojia', 'g‘azal', 'doston'], answer: 0 },
      { q: 'Don Kixotning yaroqbardori?', options: ['Sancho Pansa', 'Andres', 'Nikolas', 'Rosinant'], answer: 0 },
      { q: 'XVI–XVII asr Ispaniyasi qanday ataladi?', options: ['oltin davr', 'kumush asr', 'qorong‘u asr', 'temir davr'], answer: 0 },
      { q: '«Don Kixot» necha qismdan iborat?', options: ['ikki', 'bir', 'uch', 'besh'], answer: 0 },
      { q: 'Servantes kimlarga qarshi urushda yaralangan?', options: ['usmonli turklarga', 'inglizlarga', 'fransuzlarga', 'arablarga'], answer: 0 },
    ],
    sort: {
      categories: ['Servantes hayoti', 'Ritsarlik romani belgisi'],
      items: [
        { text: 'urushda yaralanish', cat: 0 }, { text: 'jahongashta ritsar', cat: 1 },
        { text: 'Jazoir asirligi', cat: 0 }, { text: 'sodiq yaroqbardor', cat: 1 },
        { text: 'muhtojlik', cat: 0 }, { text: 'mahbubaga bag‘ishlangan jasorat', cat: 1 },
        { text: 'xayriya to‘lovi bilan ozodlik', cat: 0 }, { text: 'devlar bilan jang', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Servantes hayoti',
        items: ['Madrid yaqinida tug‘iladi', 'Armiyaga qo‘shiladi', 'Urushda yaralanadi', 'Jazoirda asirlikda qoladi', 'Ozod bo‘lib vataniga qaytadi', '«Don Kixot»ni yozadi'],
      },
    ],
    qa: [
      { q: 'Ispaniyaning «oltin davri» belgilari?', a: 'Yangi yerlar ochilishi, boylik oqimi, savdo va sanoat, me’morchilik va adabiyot rivoji.' },
      { q: 'Servantes hayotining qaysi tomonlari asarga ta’sir qilgan bo‘lishi mumkin?', a: 'Urush, asirlik va muhtojlik tajribasi — orzu va hayot ziddiyatini chuqur his qilishi (taxminiy).' },
      { q: 'Ritsarlik romanlarining asosiy belgilari?', a: 'Jahongashta ritsar, sodiq yordamchi, yovuz kuchlarga qarshi kurash, mahbubaga sadoqat.' },
      { q: 'Parodiya nima?', a: 'Mashhur asar yoki janrga kulgili taqlid.' },
      { q: 'Nega «Don Kixot» ilk zamonaviy roman deyiladi?', a: 'Unda real hayot, oddiy odamlar va qahramonning ichki ziddiyati keng tasvirlangan.' },
    ],
    odd: [
      { items: ['Don Kixot', 'Sancho Pansa', 'Dulsineya', 'Iskandar'], answer: 3, why: 'Iskandar — «Saddi Iskandariy» qahramoni.' },
      { items: ['italyan', 'ispan', 'fransuz', 'turkiy'], answer: 3, why: 'Turkiy — roman tillariga kirmaydi.' },
      { items: ['urush', 'asirlik', 'muhtojlik', 'saroy boyligi'], answer: 3, why: 'Servantes saroy boyligida yashamagan.' },
    ],
    debate: [
      { claim: 'Og‘ir hayot buyuk yozuvchi yaratadi.', pro: 'Servantes tajribasi asarga chuqurlik berdi.', con: 'Iste’dod va mehnat asosiy omil.' },
      { claim: 'Parodiya jiddiy adabiyot emas.', pro: 'Uning maqsadi kuldirish.', con: '«Don Kixot» kulgi orqali jiddiy savollar qo‘yadi.' },
    ],
    creative: [
      { task: 'Bugungi bir janrga (masalan, sarguzasht kinosi) parodiya g‘oyasini bir gapda yozing.', time: 90 },
      { task: 'Servantes hayotidan bitta voqeani kino sahnasi sifatida tasvirlang — 2 gap.', time: 120 },
      { task: 'Don Kixotga bir so‘zli «laqab» o‘ylab, uni izohlang.', time: 60 },
    ],
  },

  /* ===================== 29. Don Kixot matni ===================== */
  {
    id: 'ad10-don-kixot-matn',
    source: 'II chorak • 29-dars • 124–141-betlar',
    title: 'Migel Servantes. «Don Kixot» romani. Asar matni bilan ishlash va muhokama qilish',
    short: 'Kexanadan Don Kixotga, mehmonxona «qal’asi», Andres voqeasi, shamol tegirmonlari va «donkixotlik»',
    theme: { emoji: '🌬️', grad: 'from-sky-900 via-amber-600 to-yellow-300', border: 'border-amber-200', tag: '«Don Kixot» • matn bilan ishlash' },
    lesson: [
      {
        title: '1-bob: don Kexana',
        emoji: '📚',
        text: 'Lamanchlik ellik yoshlardagi ozg‘in idalgo don Kexana ritsarlik romanlarini kecha-kunduz o‘qib, kitob olish uchun yerini ham sotadi. Oxiri rostni yolg‘ondan ajratolmay qoladi va jahongashta ritsar bo‘lishga ahd qiladi.',
        table: {
          head: ['Narsa', 'Don Kixot nazarida'],
          rows: [
            ['kartondan dubulg‘a', 'haqiqiy ritsar dubulg‘asi'],
            ['qari qirchang‘i ot', 'Rosinant — «sobiq qirchang‘i»'],
            ['Kexana', 'lamanchlik don Kixot'],
            ['dehqon qizi Aldonsa Lorenso', 'Dulsineya Tobosskaya'],
          ],
        },
        reveal: [{ q: 'Muallifning qahramonga munosabati?', a: 'Kulgili tafsilotlar (karton dubulg‘a, qirchang‘i ot) orqali kinoya qiladi, lekin uning samimiyligiga hamdardlik ham bor.' }],
      },
      {
        title: '3-bob: «qal’a»da ritsarlik',
        emoji: '🏨',
        text: 'Don Kixot oddiy mehmonxonani qal’a, xo‘jayinni qal’a sohibi deb o‘ylaydi. Tunni oxur yonida qurol qo‘riqlab o‘tkazadi, ikki xachir haydovchini yarador qiladi. Xo‘jayin janjaldan qutulish uchun arpa-somon daftarini «duo kitobi» qilib, uni ritsarlikka «o‘tkazadi».',
        reveal: [{ q: 'Ritsarning balandparvoz nutqi va mehmonxona muhiti o‘rtasidagi kontrast nimaga xizmat qiladi?', a: 'Kulgi yaratadi va ritsarlik g‘oyalarining hayotga mos emasligini ko‘rsatadi.' }],
      },
      {
        title: '4-bob: Andres',
        emoji: '🌳',
        steps: [
          { e: '😢', t: 'Zulm', d: 'Dehqon Xuan Aldudo o‘n besh yoshli cho‘poni Andresni daraxtga bog‘lab savalaydi.' },
          { e: '🛡️', t: 'Himoya', d: 'Don Kixot 63 real ish haqini to‘lashni talab qiladi, dehqon qasam ichadi.' },
          { e: '🏇', t: 'Ketish', d: 'Ritsar va’daga ishonib, mamnun holda jo‘nab ketadi.' },
          { e: '💔', t: 'Oqibat', d: 'Dehqon bolani yana bog‘lab, battarroq kaltaklaydi.' },
        ],
        reveal: [{ q: 'Don Kixotning xatosi nimada?', a: 'Hayotni kitobdagi qoidalar bilan o‘lchadi: zolimning qasamiga ishondi va oqibatini o‘ylamadi.' }],
      },
      {
        title: '7–8-boblar: shamol tegirmonlari',
        emoji: '🌬️',
        text: 'Don Kixot uyidagi narsalarni sotib, dehqon Sancho Pansani orolga gubernator qilish va’dasi bilan yaroqbardor qiladi. Dalada o‘ttiz-qirqta shamol tegirmonini devlar deb o‘ylab hujum qiladi. Parrak nayzani sindirib, ritsarni ot-poti bilan uloqtiradi. Don Kixot buni sehrgar Freston devlarni tegirmonga aylantirgani bilan izohlaydi.',
        quote: { text: 'bular dev emas, shamol tegirmoni', by: 'Sancho Pansa (S. Yo‘ldoshev tarjimasi)' },
        reveal: [{ q: '«Shamol tegirmonlariga qarshi kurashish» iborasi nimani anglatadi?', a: 'Xayoliy dushman bilan befoyda kurashish, natijasiz harakat.' }],
      },
      {
        title: 'Donkixotlik',
        emoji: '🤔',
        cards: [
          { e: '🪞', t: 'Ichki ziddiyat', d: 'Reallik va o‘zlik o‘rtasidagi qarama-qarshilik.' },
          { e: '⚖️', t: 'Besamar adolat', d: 'Adolat o‘rnatish yo‘lidagi natijasiz harakat (Andres voqeasi).' },
          { e: '🔥', t: 'Ideal uchun kurash', d: 'Hamma kulsa ham o‘z e’tiqodiga sodiq qolish.' },
        ],
        vs: {
          q: '«Donkixotlik» — ijobiy yoki salbiy?',
          a: { t: 'Ijobiy', pts: ['Ezgulikka samimiy intilish', 'Fidoyilik'] },
          b: { t: 'Salbiy', pts: ['Hayotni ko‘rmaslik', 'Zararli oqibat'] },
        },
        mission: { t: 'Loyiha (darslik)', d: 'Guruhlar Don Kixot va Sancho Pansaning bugungi O‘zbekistondagi bir kunini sahna ko‘rinishi sifatida rejalaydi: nimadan hayratlanishadi, nimadan g‘azablanishadi?', sec: 600 },
      },
    ],
    pairs: [
      ['Kexana', 'Don Kixotning asl ismi'],
      ['Rosinant', 'sobiq qirchang‘i'],
      ['Dulsineya Tobosskaya', 'Aldonsa Lorenso'],
      ['Andres', 'kaltaklangan cho‘pon'],
      ['Xuan Aldudo', 'zolim dehqon'],
      ['Freston', 'xayoliy sehrgar'],
      ['shamol tegirmonlari', 'xayoliy devlar'],
      ['Tolosa', 'qilich bog‘lagan ayol'],
    ],
    quiz: [
      { q: 'Don Kexana nega aqldan ozadi?', options: ['ritsarlik romanlarini haddan ortiq o‘qib', 'kasallikdan', 'urushda yaralanib', 'boyligidan ayrilib'], answer: 0 },
      { q: '«Rosinant» nomining ma’nosi?', options: ['sobiq qirchang‘i', 'chopqir ot', 'oq ot', 'qanotli ot'], answer: 0 },
      { q: 'Dulsineyaning asl ismi?', options: ['Aldonsa Lorenso', 'Tolosa', 'Molinera', 'Andres'], answer: 0 },
      { q: 'Don Kixot mehmonxonani nima deb o‘ylaydi?', options: ['qal’a', 'qamoqxona', 'ibodatxona', 'saroy bog‘i'], answer: 0 },
      { q: 'Andresga qancha qarz bor edi?', options: ['63 real', '7 real', '100 real', '1 real'], answer: 0 },
      { q: 'Don Kixot Sanchoga nima va’da qiladi?', options: ['orolga gubernatorlik', 'qal’a', 'oltin tog‘', 'ritsarlik unvoni'], answer: 0 },
      { q: 'Don Kixot shamol tegirmonlarini nima deb o‘ylaydi?', options: ['devlar', 'qal’alar', 'ritsarlar', 'sehrgarlar'], answer: 0 },
    ],
    sort: {
      categories: ['Don Kixot', 'Sancho Pansa'],
      items: [
        { text: 'xayolparast', cat: 0 }, { text: 'hayotni boricha ko‘radi', cat: 1 },
        { text: 'balandparvoz nutq', cat: 0 }, { text: 'oddiy xalq tili', cat: 1 },
        { text: 'Rosinantga minadi', cat: 0 }, { text: 'eshakka minadi', cat: 1 },
        { text: 'tegirmonni dev deb biladi', cat: 0 }, { text: 'gubernatorlik orzusi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Voqealar tartibi',
        items: [
          'Kexana ritsarlik kitoblarini o‘qib aqldan ozadi',
          'O‘ziga va otiga nom topadi',
          'Mehmonxonada ritsarlikka «o‘tadi»',
          'Andresni «himoya qiladi»',
          'Sancho Pansani yaroqbardor qiladi',
          'Shamol tegirmonlariga hujum qiladi',
        ],
      },
    ],
    qa: [
      { q: 'Don Kixot ritsar bo‘lish uchun qanday tayyorlanadi?', a: 'Eski qurollarni tozalaydi, kartondan dubulg‘a yasaydi, otiga va o‘ziga nom topadi, «ma’shuqa» tanlaydi.' },
      { q: 'Mehmonxona xo‘jayini nega uni ritsarlikka «o‘tkazadi»?', a: 'Yangi janjal chiqmasligi va telba mehmondan tezroq qutulish uchun.' },
      { q: 'Andres voqeasining saboqi?', a: 'Yaxshi niyat o‘zi yetmaydi; vaziyatni tushunmay qilingan yordam zarar keltirishi mumkin.' },
      { q: 'Muallif Sancho Pansani nega olib kirgan bo‘lishi mumkin?', a: 'Xayolparast ritsarga hayotiy aql qarama-qarshiligini ko‘rsatish va kulgi yaratish uchun.' },
      { q: 'Don Kixot nega reallikni qabul qilmaydi?', a: 'Kitoblardagi ideal dunyo unga haqiqatdan go‘zalroq; mag‘lubiyatni ham sehrgarga to‘nkaydi.' },
    ],
    odd: [
      { items: ['Rosinant', 'Dulsineya', 'Sancho Pansa', 'Ravshanak'], answer: 3, why: 'Ravshanak — «Saddi Iskandariy»dan.' },
      { items: ['dubulg‘a', 'nayza', 'qalqon', 'kompyuter'], answer: 3, why: 'Qolganlari ritsar qurollari.' },
      { items: ['Amadis', 'Palmerin', 'Belyanis', 'Andres'], answer: 3, why: 'Andres — roman voqeasidagi bola, qolganlari kitob ritsarlari.' },
    ],
    debate: [
      { claim: 'Don Kixot — telba emas, qahramon.', pro: 'U adolat uchun jonini xavfga qo‘yadi.', con: 'Uning harakatlari odamlarga zarar keltiradi.' },
      { claim: 'Ko‘p kitob o‘qish zararli bo‘lishi mumkin.', pro: 'Don Kixot hayotdan uzilib qoldi.', con: 'Muammo kitobda emas, tanqidiy fikrlamaslikda.' },
    ],
    creative: [
      { task: 'Bugungi «shamol tegirmoni»ga misol keltiring va izohlang — 2 gap.', time: 90 },
      { task: 'Andres voqeasini Don Kixot to‘g‘ri hal qilganda qanday tugashini yozing.', time: 120 },
      { task: 'Sancho tilidan Don Kixotga bitta maslahat yozing.', time: 60 },
    ],
  },

  /* ===================== 30. Takrorlash ===================== */
  {
    id: 'ad10-takrorlash-2',
    source: 'II chorak • 30-dars • 142–143-betlar',
    title: 'Takrorlash',
    short: 'II chorak: «Qutadg‘u bilig», «Saddi Iskandariy», o‘rta asrlar va Uyg‘onish adabiyoti, «Don Kixot»',
    theme: { emoji: '🔁', grad: 'from-gray-800 via-indigo-700 to-amber-400', border: 'border-indigo-200', tag: 'II chorak takrorlash' },
    lesson: [
      {
        title: 'Chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🪨', t: 'VII–XIV asrlar', d: 'O‘rxun bitiklari, Koshg‘ariy, Yassaviy, Yugnakiy, Rabg‘uziy.' },
          { e: '👑', t: '«Qutadg‘u bilig»', d: 'To‘rt ramziy obraz va koptok sirri.' },
          { e: '🕌', t: 'XIV–XIX asrlar', d: 'Temuriylar davri, lirik janrlar, tasavvuf.' },
          { e: '🧱', t: '«Saddi Iskandariy»', d: 'Iskandar, ikki do‘st, sad.' },
          { e: '🏰', t: 'Jahon adabiyoti', d: 'O‘rta asrlar eposlari, Renessans.' },
          { e: '🌬️', t: '«Don Kixot»', d: 'Parodiya va donkixotlik.' },
        ],
      },
      {
        title: 'Sharq va G‘arb',
        emoji: '⚖️',
        table: {
          head: ['', 'G‘arb', 'Sharq'],
          rows: [
            ['G‘oyalar', 'ritsarlik sharafi, gumanizm', 'adolat, komil inson, ilohiy ishq'],
            ['Janrlar', 'epos, ritsarlik romani, sonet, novella', 'doston, xamsa, g‘azal, ruboiy'],
            ['Badiiyat', 'parodiya, realistik tafsil', 'ramz, majoz, she’riy san’atlar'],
          ],
        },
        note: 'Jadval taxminiy — sinfda to‘ldiring va bahslashing.',
      },
      {
        title: 'Parchalarni tahlil qiling',
        emoji: '🔍',
        poem: {
          lines: [
            'Tili yalg‘on ertin yiroq tur teza,',
            'Kechur sen-ma umring ko‘nilik tuza.',
            'Og‘iz til bezagi ko‘ni so‘z turur,',
            'Ko‘ni so‘z-la so‘zni, dilingni beza.',
          ],
          author: 'Ahmad Yugnakiy, «Hibat ul-haqoyiq»',
        },
        reveal: [{ q: 'Mazmuni (taxminiy)?', a: 'Yolg‘onchi kishidan tez uzoqlash, umringni to‘g‘rilik bilan o‘tkaz; og‘iz va tilning bezagi — to‘g‘ri so‘z, so‘zingni ham, dilingni ham to‘g‘ri so‘z bilan beza.' }],
      },
      {
        title: 'Lutfiy radifi',
        emoji: '🌹',
        poem: {
          lines: [
            'Sensan sevarim, xoh inon, xoh inonma,',
            'Qondur jigarim, xoh inon, xoh inonma.',
          ],
          author: 'Lutfiy',
        },
        reveal: [
          { q: 'Radif qaysi?', a: '«xoh inon, xoh inonma».' },
          { q: 'Qaysi tendensiya aks etgan?', a: 'Temuriylar davri ishqiy lirikasining yuksalishi.' },
        ],
        mission: { t: 'Yozma takrorlash', d: 'O‘rta asrlar asarlaridan biridagi bitta muhim g‘oyani tanlab, muallif uni qanday usul va obrazlar bilan ochganini 5–6 gapda yozing.', sec: 900 },
      },
    ],
    pairs: [
      ['«Hibat ul-haqoyiq»', 'Ahmad Yugnakiy'],
      ['«Qutadg‘u bilig»', 'Yusuf Xos Hojib'],
      ['«Saddi Iskandariy»', 'Alisher Navoiy'],
      ['«Don Kixot»', 'Servantes'],
      ['«Ilohiy komediya»', 'Dante'],
      ['«Shohnoma»', 'Firdavsiy'],
      ['«Devonu lug‘atit turk»', 'Mahmud Koshg‘ariy'],
      ['sonet', 'Petrarka'],
    ],
    quiz: [
      { q: '«Saodatga eltuvchi bilim» qaysi asar?', options: ['«Qutadg‘u bilig»', '«Hibat ul-haqoyiq»', '«Devoni hikmat»', '«Xamsa»'], answer: 0 },
      { q: 'Navoiy «Xamsa»sining yakunlovchi dostoni?', options: ['«Saddi Iskandariy»', '«Hayrat ul-abror»', '«Farhod va Shirin»', '«Layli va Majnun»'], answer: 0 },
      { q: 'Ikki do‘st hikoyati kimning tushida?', options: ['Chingiz', 'Iskandar', 'Doro', 'Arastu'], answer: 0 },
      { q: 'Renessansning falsafiy asosi?', options: ['gumanizm', 'feodalizm', 'tasavvuf', 'mifologiya'], answer: 0 },
      { q: 'Don Kixot nimaga hujum qiladi?', options: ['shamol tegirmonlariga', 'qal’aga', 'kemaga', 'shaharga'], answer: 0 },
      { q: 'Yugnakiy nimani bezak deydi?', options: ['to‘g‘ri so‘zni', 'oltinni', 'kiyimni', 'qurolni'], answer: 0 },
      { q: 'Koptok nimaning ramzi?', options: ['davlat (boylik)', 'adolat', 'aql', 'qanoat'], answer: 0 },
      { q: 'Lutfiy g‘azalining radifi?', options: ['xoh inon, xoh inonma', 'o‘rtar', 'sig‘mamdur', 'ohista-ohista'], answer: 0 },
    ],
    sort: {
      categories: ['Sharq adabiyoti', 'G‘arb adabiyoti'],
      items: [
        { text: '«Qutadg‘u bilig»', cat: 0 }, { text: '«Don Kixot»', cat: 1 },
        { text: '«Saddi Iskandariy»', cat: 0 }, { text: '«Beovulf»', cat: 1 },
        { text: '«Shohnoma»', cat: 0 }, { text: '«Dekameron»', cat: 1 },
        { text: '«Hibat ul-haqoyiq»', cat: 0 }, { text: '«Ilohiy komediya»', cat: 1 },
      ],
    },
    qa: [
      { q: '«Qutadg‘u bilig»ning to‘rt obrazi?', a: 'Kuntug‘di — adolat, Oyto‘ldi — davlat, O‘gdulmish — aql, O‘zg‘urmish — qanoat.' },
      { q: 'Iskandar obrazining asosiy fazilatlari?', a: 'Adolat, ilmga tayanish, shafqat, xalqni himoya qilish.' },
      { q: 'Sad nimaning ramzi?', a: 'Yovuzlikka qarshi aql, ilm va birlik.' },
      { q: 'Donkixotlik nima?', a: 'Hayotni hisobga olmay ideal uchun kurash; samimiy, lekin ko‘pincha besamar harakat.' },
      { q: 'Uyg‘onish davri insonni qanday ko‘radi?', a: 'Eng buyuk xilqat, tafakkur qudratiga ega mavjudot.' },
    ],
    odd: [
      { items: ['Kuntug‘di', 'Oyto‘ldi', 'O‘gdulmish', 'Sancho'], answer: 3, why: 'Sancho — «Don Kixot»dan.' },
      { items: ['Dante', 'Petrarka', 'Servantes', 'Navoiy'], answer: 3, why: 'Navoiy — Sharq shoiri.' },
      { items: ['g‘azal', 'ruboiy', 'tuyuq', 'novella'], answer: 3, why: 'Novella — nasriy janr.' },
    ],
    debate: [
      { claim: 'Iskandar va Don Kixot — ikkalasi ham adolat izlovchilar.', pro: 'Ikkalasi zulmga qarshi.', con: 'Iskandar aql bilan, Don Kixot xayol bilan harakat qiladi.' },
      { claim: 'Sharq va G‘arb adabiyoti bir-biriga ta’sir qilgan.', pro: 'Sharq she’riyati G‘arbga ham ta’sir qilgan.', con: 'Ular asosan alohida rivojlangan.' },
    ],
    creative: [
      { task: 'Iskandar va Don Kixot uchrashib qolsa, qanday suhbat bo‘lardi? 3 gap.', time: 150 },
      { task: 'Chorakdagi eng yoqqan asarga bir gaplik tavsiya yozing.', time: 60 },
      { task: 'Yugnakiy hikmatini bugungi ijtimoiy tarmoq uchun shior qilib yozing.', time: 60 },
    ],
  },
];

const ADABIYOT_10_P4 = [
  /* ===================== 31. 2-CHSB ===================== */
  {
    id: 'ad10-chsb-2',
    source: 'II chorak • 31-dars • 2-CHSB (40 ball)',
    title: '2-CHSB (40 ball)',
    short: 'II chorak asarlari bo‘yicha tez takrorlash, ish tuzilmasi va tayyorgarlik o‘yinlari',
    theme: { emoji: '🏁', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'Chorak yakuni — 40 ball',
        emoji: '🏁',
        text: 'Bugun II chorak bo‘yicha yozma ish topshiramiz. Avval tez takrorlash.',
        facts: [
          { n: '40', l: 'ball — maksimal' },
          { n: '4', l: 'asosiy asar' },
          { n: '2', l: 'adabiyot tarixi mavzusi' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: '«Irq bitigi» qaysi yozuvda?', a: 'O‘rxun (runiy) yozuvida.' },
          { q: 'Munozaraning ilk namunalari qayerda?', a: 'Mahmud Koshg‘ariyning «Devonu lug‘atit turk»ida.' },
          { q: 'O‘gdulmish nimaning ramzi?', a: 'Aql (uquv-idrok).' },
          { q: 'Turkiy tilda ilk «Xamsa»?', a: 'Alisher Navoiy, 1483–1485.' },
          { q: 'Sad qurilishi necha oy davom etdi?', a: 'Olti oy.' },
          { q: 'Renessans qayerda boshlangan?', a: 'XIV asrda Italiyada.' },
          { q: 'Rosinant nima degani?', a: '«Sobiq qirchang‘i».' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 20 ta savol (har biri 1 ball)', '20'],
            ['2', 'Moslashtirish: asar — muallif — obraz (10 juft)', '10'],
            ['3', 'Bayt yoki parcha tahlili (3–5 gap)', '10'],
          ],
        },
      },
      {
        title: 'Muvaffaqiyat sirlari',
        emoji: '🔑',
        cards: [
          { e: '👀', t: 'Diqqat bilan o‘qing', d: 'Savoldagi kalit so‘zni belgilang.' },
          { e: '⏰', t: 'Vaqtni taqsimlang', d: 'Testga 15, moslashtirishga 5, tahlilga 10 daqiqa.' },
          { e: '📚', t: 'Dalil keltiring', d: 'Tahlilda baytdagi so‘zlarga tayaning.' },
          { e: '✅', t: 'Tekshiring', d: 'Oxirgi 3 daqiqani tekshirishga qoldiring.' },
        ],
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling, vaqt boshlandi! Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Yusuf Xos Hojib', '«Qutadg‘u bilig»'],
      ['Ahmad Yugnakiy', '«Hibat ul-haqoyiq»'],
      ['Ahmad Yassaviy', '«Devoni hikmat»'],
      ['Alisher Navoiy', '«Saddi Iskandariy»'],
      ['Servantes', '«Don Kixot sarguzashtlari»'],
      ['Dante', '«Ilohiy komediya»'],
      ['Firdavsiy', '«Shohnoma»'],
      ['Rabg‘uziy', '«Qisasi Rabg‘uziy»'],
    ],
    quiz: [
      { q: 'O‘rxun–Enasoy bitiklari qaysi asrga oid?', options: ['VIII asr', 'XII asr', 'XV asr', 'III asr'], answer: 0 },
      { q: 'Yusuf Xos Hojib asarini kimga taqdim etgan?', options: ['Tavg‘ach Bug‘roxonga', 'Husayn Boyqaroga', 'Amir Temurga', 'Chingizxonga'], answer: 0 },
      { q: 'Xamsachilikni boshlagan shoir?', options: ['Nizomiy Ganjaviy', 'Navoiy', 'Jomiy', 'Lutfiy'], answer: 0 },
      { q: 'Iskandarning ustozi?', options: ['Arastu', 'Aflotun', 'Suqrot', 'Doro'], answer: 0 },
      { q: 'Iskandar vahshiylar qo‘riqchisi bo‘lgan kimlarni qirishdan qaytdi?', options: ['chumolilarni', 'ilonlarni', 'bo‘rilarni', 'qushlarni'], answer: 0 },
      { q: 'Gumanizm g‘oyalari qaysi davr asosi?', options: ['Uyg‘onish', 'antik', 'o‘rta asrlar boshi', 'XX asr'], answer: 0 },
      { q: 'Tanka necha qatordan iborat?', options: ['besh', 'uch', 'to‘rt', 'olti'], answer: 0 },
      { q: 'Don Kixot o‘ziga ma’shuqa qilib kimni tanlaydi?', options: ['Aldonsa Lorensoni', 'Tolosani', 'Molinerani', 'jiyanini'], answer: 0 },
      { q: 'Andresning xo‘jayini?', options: ['Xuan Aldudo', 'Nikolas', 'Sancho', 'Freston'], answer: 0 },
      { q: 'Turdi Farog‘iy nimaga chaqiradi?', options: ['birlik va tenglikka', 'urushga', 'tarki dunyoga', 'savdoga'], answer: 0 },
    ],
    sort: {
      categories: ['O‘zbek adabiyoti', 'Jahon adabiyoti'],
      items: [
        { text: '«Qutadg‘u bilig»', cat: 0 }, { text: '«Don Kixot»', cat: 1 },
        { text: '«Saddi Iskandariy»', cat: 0 }, { text: '«Roland haqida qo‘shiq»', cat: 1 },
        { text: '«Devoni hikmat»', cat: 0 }, { text: '«Dekameron»', cat: 1 },
        { text: '«Muhabbatnoma»', cat: 0 }, { text: '«Utopiya»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Islomdan oldingi turkiy yodgorliklarga misol?', a: 'O‘rxun–Enasoy bitiklari, «Irq bitigi».' },
      { q: '«Qutadg‘u bilig»dagi koptok sirining mazmuni?', a: 'Davlat bir joyda turmaydi va ko‘zi ko‘r — yaxshi-yomonni ajratmaydi.' },
      { q: 'Ikki do‘st hikoyatining g‘oyasi?', a: 'Vafo va do‘stlik zulmni yengadi.' },
      { q: 'Ritsarlik romanlariga parodiya qaysi asar?', a: 'Servantesning «Don Kixot sarguzashtlari».' },
      { q: 'Temuriylar davri yirik dostonlariga misol?', a: '«Muhabbatnoma», «Suhayl va Guldursun», «Gul va Navro‘z», «Yusuf va Zulayho».' },
    ],
    odd: [
      { items: ['Koshg‘ariy', 'Yugnakiy', 'Yassaviy', 'Petrarka'], answer: 3, why: 'Petrarka — italyan shoiri.' },
      { items: ['Iskandar', 'Doro', 'Arastu', 'Oyto‘ldi'], answer: 3, why: 'Oyto‘ldi «Qutadg‘u bilig»dan.' },
      { items: ['Rosinant', 'Dulsineya', 'Andres', 'Ravshanak'], answer: 3, why: 'Ravshanak «Saddi Iskandariy»dan.' },
    ],
    debate: [
      { claim: 'Mumtoz adabiyotni o‘qish bugungi yoshlarga qiyin, lekin zarur.', pro: 'Milliy xotira va til boyligi.', con: 'Avval zamonaviy asarlar bilan qiziqtirish kerak.' },
      { claim: 'II chorakning eng muhim asari — «Saddi Iskandariy».', pro: 'Navoiyning eng yirik dostoni.', con: '«Don Kixot» jahon adabiyotiga kattaroq ta’sir qilgan.' },
    ],
    creative: [
      { task: 'Chorak asarlaridan biriga bitta test savoli tuzing.', time: 60 },
      { task: 'Eng qiyin mavzuni bir gapda tushuntiring.', time: 60 },
      { task: 'Iskandar, Kuntug‘di va Don Kixotdan birini «yil qahramoni» qilib tanlang va asoslang.', time: 90 },
    ],
  },

  /* ===================== 32. CHSB tahlili ===================== */
  {
    id: 'ad10-chsb-2-tahlil',
    source: 'II chorak • 32-dars • CHSB tahlili',
    title: 'CHSB tahlili',
    short: '2-CHSB natijalari, ko‘p uchragan xatolar, ularni tuzatish va III chorakka tayyorgarlik',
    theme: { emoji: '🌱', grad: 'from-gray-800 via-emerald-700 to-sky-500', border: 'border-sky-200', tag: 'Xatolar ustida ishlash' },
    lesson: [
      {
        title: 'Xato — o‘sish nuqtasi',
        emoji: '🌱',
        text: 'Natijalarni birga ko‘rib chiqamiz. Maqsad — kim yutqazganini emas, qanday yaxshiroq bo‘lishni topish.',
      },
      {
        title: 'Natijalar xaritasi',
        emoji: '📊',
        text: 'Ustoz sinf natijalarini shu jadvalga to‘ldiradi:',
        table: {
          head: ['Qism', 'Eng yaxshi bajarildi', 'Eng ko‘p xato'],
          rows: [
            ['Test', '…', '…'],
            ['Moslashtirish', '…', '…'],
            ['Bayt tahlili', '…', '…'],
          ],
        },
        note: 'Maslahat: «Natijalar» bo‘limidagi sinf statistikasidan foydalaning.',
      },
      {
        title: 'Ko‘p uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Mualliflarni chalkashtirish', d: 'Yassaviy — «Devoni hikmat», Yugnakiy — «Hibat ul-haqoyiq».' },
          { e: '🎭', t: 'Ramzlarni adashtirish', d: 'Oyto‘ldi — davlat, O‘gdulmish — aql.' },
          { e: '📅', t: 'Davrlarni aralashtirish', d: 'O‘rta asrlar (V–XIV) va Uyg‘onish (XIV–XVI).' },
          { e: '✏️', t: 'Baytni qayta aytish', d: 'Tahlilda mazmunni aytib, badiiy vositani ko‘rsatmaslik.' },
        ],
      },
      {
        title: 'Qanday tuzatamiz?',
        emoji: '🛠️',
        steps: [
          { e: '1️⃣', t: 'Xatoni toping', d: 'Ish varaqangizdagi har bir xatoni doiraga oling.' },
          { e: '2️⃣', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni noto‘g‘ri tushundimmi?' },
          { e: '3️⃣', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga to‘g‘ri javobni yozing.' },
          { e: '4️⃣', t: 'Qoida chiqaring', d: '«Keyingi safar … qilaman» deb bir gap yozing.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Daftaringizda «Xatolar ustida ishlash» sahifasini oching va 4 qadamni bajaring.', sec: 600 },
      },
      {
        title: 'III chorakka tayyorlanamiz',
        emoji: '🚀',
        text: 'Keyingi chorakda: Mashrab, Ogahiy, o‘zbek shoiralari, Anbar Otin, Muqimiy, Pushkin.',
        vs: {
          q: 'III chorakda nimaga ko‘proq e’tibor berasiz?',
          a: { t: 'G‘azal tahlili', pts: ['She’riy san’atlarni topish', 'Ramzlarni tushunish'] },
          b: { t: 'Yod olish', pts: ['Baytlarni yodlash', 'Mualliflar jadvali'] },
        },
      },
    ],
    pairs: [
      ['«Devoni hikmat»', 'Yassaviy'],
      ['«Hibat ul-haqoyiq»', 'Yugnakiy'],
      ['Oyto‘ldi', 'davlat'],
      ['O‘gdulmish', 'aql'],
      ['o‘rta asrlar', 'V–XIV asrlar'],
      ['Uyg‘onish', 'XIV–XVI asrlar'],
      ['bayt tahlili', 'badiiy vositani ko‘rsatish'],
      ['qoida chiqarish', 'xato ustida ishlashning oxirgi qadami'],
    ],
    quiz: [
      { q: '«Hibat ul-haqoyiq» muallifi?', options: ['Ahmad Yugnakiy', 'Ahmad Yassaviy', 'Yusuf Xos Hojib', 'Rabg‘uziy'], answer: 0 },
      { q: 'O‘gdulmish nimaning ramzi?', options: ['aql', 'davlat', 'adolat', 'qanoat'], answer: 0 },
      { q: 'Bayt tahlilidagi ko‘p xato?', options: ['badiiy vositani ko‘rsatmaslik', 'baytni keltirish', 'misol berish', 'xulosa yozish'], answer: 0 },
      { q: 'Uyg‘onish davri qaysi asrlarni qamraydi?', options: ['XIV–XVI', 'V–X', 'XVIII–XIX', 'I–IV'], answer: 0 },
      { q: 'Xato ustida ishlashning birinchi qadami?', options: ['xatoni topish', 'qoida chiqarish', 'ishni yashirish', 'baho so‘rash'], answer: 0 },
      { q: 'Doroning qizi?', options: ['Ravshanak', 'Mehrnoz', 'Dulsineya', 'Shirin'], answer: 0 },
      { q: 'III chorakda qaysi shoir o‘rganiladi?', options: ['Mashrab', 'Homer', 'Firdavsiy', 'Dante'], answer: 0 },
    ],
    sort: {
      categories: ['VII–XIV asrlar', 'XIV–XIX asrlar'],
      items: [
        { text: 'Yugnakiy', cat: 0 }, { text: 'Lutfiy', cat: 1 },
        { text: 'Koshg‘ariy', cat: 0 }, { text: 'Navoiy', cat: 1 },
        { text: 'Rabg‘uziy', cat: 0 }, { text: 'Turdi Farog‘iy', cat: 1 },
        { text: 'Yusuf Xos Hojib', cat: 0 }, { text: 'Gulxaniy', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xato ustida ishlashning 4 qadami?', a: 'Xatoni topish, sababini aniqlash, to‘g‘risini yozish, qoida chiqarish.' },
      { q: 'Mualliflarni chalkashtirmaslik uchun nima qilish kerak?', a: '«Muallif — asar — davr» jadvalini yuritish.' },
      { q: 'Bayt tahlili qanday bo‘lishi kerak?', a: 'Mazmun, badiiy vosita (o‘xshatish, tazod, talmeh…) va uning g‘oyaga xizmati.' },
      { q: 'O‘rta asrlar va Uyg‘onishni qanday farqlaymiz?', a: 'Uyg‘onishda insonga, uning aqli va qudratiga e’tibor (gumanizm) asosiy.' },
      { q: 'III chorakda qaysi asarlar o‘rganiladi?', a: 'Mashrab va Ogahiy g‘azallari, shoiralar ijodi, Anbar Otin risolasi, Muqimiy, Pushkin.' },
    ],
    odd: [
      { items: ['xatoni topish', 'sababini aniqlash', 'qoida chiqarish', 'ishni yashirish'], answer: 3, why: 'Qolganlari xato ustida ishlash qadamlari.' },
      { items: ['Yassaviy', 'Yugnakiy', 'Koshg‘ariy', 'Servantes'], answer: 3, why: 'Servantes — ispan yozuvchisi.' },
      { items: ['Kuntug‘di', 'Oyto‘ldi', 'O‘zg‘urmish', 'Arastu'], answer: 3, why: 'Arastu — «Saddi Iskandariy»da.' },
    ],
    debate: [
      { claim: 'Xatolarni tahlil qilish yangi mavzudan muhimroq.', pro: 'Xato tuzatilmasa, takrorlanadi.', con: 'Vaqt cheklangan, oldinga yurish kerak.' },
      { claim: 'Baho emas, bilim muhim.', pro: 'Bilim hayotda kerak bo‘ladi.', con: 'Baho — rag‘bat va o‘lchov.' },
    ],
    creative: [
      { task: '«Mening eng foydali xatom» haqida 2 gap yozing.', time: 90 },
      { task: 'II chorak mualliflari jadvalini 5 qatorda tuzing.', time: 120 },
      { task: 'Sinfdoshingiz uchun bitta eslatma-maslahat yozing.', time: 60 },
    ],
  },

  /* ===================== 33. Mashrab. Tasavvuf ===================== */
  {
    id: 'ad10-mashrab',
    source: 'III chorak • 33-dars • 148–149-betlar',
    title: 'Boborahim Mashrab: muallif haqida ma’lumot. Tasavvuf haqida tushuncha',
    short: 'Uch xonlik davri, Mashrab hayoti va sarguzashtlari, tasavvufning to‘rt bosqichi va ishq ramzlari',
    theme: { emoji: '🕯️', grad: 'from-purple-900 via-fuchsia-700 to-amber-400', border: 'border-fuchsia-200', tag: 'Mashrab (XVII asr o‘rtalari – 1711)' },
    lesson: [
      {
        title: 'Tarixiy davr',
        emoji: '🏰',
        text: 'XVI asrda Movarounnahrda Shayboniylarning Buxoro xonligi tashkil topdi. Xorazmda Xiva xonligi, keyinroq Buxorodan ajralib Qo‘qon xonligi paydo bo‘ldi. Uch davlat o‘rtasidagi nizolar xalqni toliqtirdi, madaniy hayot zaiflashdi; shunga qaramay bunyodkorlik va ijod davom etdi.',
        cards: [
          { e: '🕌', t: 'Buxoro xonligi', d: 'Shayboniylar davlati.' },
          { e: '🏯', t: 'Xiva xonligi', d: 'Xorazmda.' },
          { e: '🏛️', t: 'Qo‘qon xonligi', d: 'Buxorodan ajralib chiqqan.' },
        ],
      },
      {
        title: 'Muallif haqida',
        emoji: '🧔',
        facts: [
          { n: 'Namangan', l: 'tug‘ilgan joyi' },
          { n: '1640 / 1647 / 1653', l: 'manbalardagi turli yillar' },
          { n: '1711', l: 'Qunduzda qatl etilgan' },
        ],
        steps: [
          { e: '👦', t: 'Bolalik', d: 'Boborahim Mulla Vali o‘g‘li kambag‘al oilada tug‘ilib, otasidan erta yetim qoldi.' },
          { e: '📖', t: 'Tahsil', d: 'Namanganda Mullo Bozor Oxund, Qashqarda Ofoqxo‘ja eshon qo‘lida o‘qidi.' },
          { e: '🚶', t: 'Musofirlik', d: 'Ofoqxo‘ja dargohidan ketib, umrini kezib o‘tkazdi.' },
          { e: '⚖️', t: 'Fojia', d: '1711-yilda Qunduz hokimi buyrug‘i bilan qatl qilindi.' },
        ],
        rule: '«Mashrab» — «ishq sharobini ichgan» degani.',
        ruleLabel: 'Taxallus',
      },
      {
        title: 'Tasavvuf bosqichlari',
        emoji: '🪜',
        rule: 'Tasavvuf — insonni komillikka yetaklovchi ta’limot.',
        ruleLabel: 'Tushuncha',
        steps: [
          { e: '1️⃣', t: 'Shariat', d: 'Barcha musulmonlar uchun majburiy islomiy qoidalarga rioya.' },
          { e: '2️⃣', t: 'Tariqat', d: 'Dunyo tashvishidan voz kechib, pir-murshid ko‘rsatmasi bilan poklanish.' },
          { e: '3️⃣', t: 'Ma’rifat', d: 'Allohni tanish.' },
          { e: '4️⃣', t: 'Haqiqat', d: 'Haqqa yetishish.' },
        ],
      },
      {
        title: 'Ishq va uning ramzlari',
        emoji: '🍷',
        table: {
          head: ['Ramz', 'Ma’nosi'],
          rows: [
            ['may ichish', 'oshiq bo‘lish'],
            ['may idishi', 'ishqqa to‘layotgan ko‘ngil'],
            ['mayxona', 'oshiqlar yig‘iladigan joy'],
            ['soqiy', 'ishq sirlarini o‘rgatuvchi pir'],
            ['yor vasli', 'Alloh jamoli'],
            ['majnunlik', 'ishqning oliy bosqichi — o‘zini unutish'],
          ],
        },
        cards: [
          { e: '🌍', t: 'Majoziy ishq', d: 'Alloh yaratgan narsalar va insonga muhabbat.' },
          { e: '✨', t: 'Haqiqiy (ilohiy) ishq', d: 'Allohga muhabbat.' },
        ],
      },
      {
        title: 'Mashrab va qo‘shiq',
        emoji: '🎶',
        text: 'Mashrab g‘azallari asosida «O‘rtar», «Men nola qilay», «Ko‘rsat jamoling mastonalarga», «Hech kima ma’lum emas» kabi qo‘shiqlar yaratilgan.',
        reveal: [{ q: 'Mashrab she’rlari xalq orasida nega mashhur? (taxminiy)', a: 'Samimiy, ohangdor va xalq tiliga yaqin; ishq va hayot dardini ochiq aytadi; afsonaviy hayoti ham qiziqish uyg‘otgan.' }],
        mission: { t: 'Sinfda', d: 'Juftlikda tasavvuf ramzlaridan 3 tasini tanlab, har biriga bugungi hayotdan o‘xshatish toping.', sec: 300 },
      },
    ],
    pairs: [
      ['Mashrab', 'ishq sharobini ichgan'],
      ['shariat', 'islomiy qoidalarga rioya'],
      ['tariqat', 'pir ko‘rsatmasi bilan poklanish'],
      ['ma’rifat', 'Allohni tanish'],
      ['haqiqat', 'Haqqa yetishish'],
      ['soqiy', 'pir'],
      ['mayxona', 'oshiqlar majlisi'],
      ['Ofoqxo‘ja', 'Mashrabning Qashqardagi piri'],
    ],
    quiz: [
      { q: 'Mashrab qayerda tug‘ilgan?', options: ['Namangan', 'Qashqar', 'Qunduz', 'Buxoro'], answer: 0 },
      { q: '«Mashrab» taxallusining ma’nosi?', options: ['ishq sharobini ichgan', 'darvesh', 'shoir', 'musofir'], answer: 0 },
      { q: 'Mashrab qachon qatl etilgan?', options: ['1711-yilda', '1640-yilda', '1501-yilda', '1874-yilda'], answer: 0 },
      { q: 'Tasavvufning birinchi bosqichi?', options: ['shariat', 'haqiqat', 'ma’rifat', 'tariqat'], answer: 0 },
      { q: 'Soqiy ramzi kimni bildiradi?', options: ['pirni', 'yorni', 'shohni', 'raqibni'], answer: 0 },
      { q: 'Haqiqiy ishq — bu?', options: ['Allohga muhabbat', 'yorga muhabbat', 'vatanga muhabbat', 'boylikka muhabbat'], answer: 0 },
      { q: 'Qo‘qon xonligi qayerdan ajralib chiqqan?', options: ['Buxoro xonligidan', 'Xiva xonligidan', 'Temuriylardan', 'Qoraxoniylardan'], answer: 0 },
    ],
    sort: {
      categories: ['Tasavvuf bosqichi', 'Ishq ramzi'],
      items: [
        { text: 'shariat', cat: 0 }, { text: 'may', cat: 1 },
        { text: 'tariqat', cat: 0 }, { text: 'soqiy', cat: 1 },
        { text: 'ma’rifat', cat: 0 }, { text: 'mayxona', cat: 1 },
        { text: 'haqiqat', cat: 0 }, { text: 'jom', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Tasavvuf yo‘li', items: ['shariat', 'tariqat', 'ma’rifat', 'haqiqat'] },
      { title: 'Mashrab hayoti', items: ['Namanganda tug‘iladi', 'Mullo Bozor Oxundda o‘qiydi', 'Qashqarda Ofoqxo‘jaga shogird tushadi', 'Musofirlikda kezadi', 'Qunduzda qatl etiladi'] },
    ],
    qa: [
      { q: 'Mashrab davrining asosiy siyosiy belgisi?', a: 'Uch xonlik: Buxoro, Xiva, Qo‘qon va ular o‘rtasidagi nizolar.' },
      { q: 'Tasavvufning to‘rt bosqichi?', a: 'Shariat, tariqat, ma’rifat, haqiqat.' },
      { q: 'Majoziy va haqiqiy ishq farqi?', a: 'Majoziy — yaratilgan narsalar va insonga, haqiqiy — Allohga muhabbat.' },
      { q: 'Mumtoz she’rda «may» nima uchun ko‘p uchraydi?', a: 'Tasavvufda may ishq ramzi: may ichish — oshiq bo‘lish.' },
      { q: 'Mashrab tug‘ilgan yili nega aniq emas?', a: 'Manbalarda 1640, 1647, 1653-yillar ko‘rsatiladi.' },
    ],
    odd: [
      { items: ['shariat', 'tariqat', 'haqiqat', 'gumanizm'], answer: 3, why: 'Gumanizm — Uyg‘onish davri g‘oyasi.' },
      { items: ['Buxoro', 'Xiva', 'Qo‘qon', 'Rum'], answer: 3, why: 'Qolganlari xonliklar.' },
      { items: ['may', 'soqiy', 'mayxona', 'qalqon'], answer: 3, why: 'Qolganlari tasavvuf ramzlari.' },
    ],
    debate: [
      { claim: 'Mumtoz she’rni tasavvufsiz ham tushunish mumkin.', pro: 'Ko‘p g‘azallar oddiy ishq haqida.', con: 'Ramzlar ma’nosini bilmasak, chuqur qatlam yo‘qoladi.' },
      { claim: 'Shoirning hayoti she’rlarini tushunishga yordam beradi.', pro: 'Mashrab musofirligi «Bormu?» g‘azalida ko‘rinadi.', con: 'She’r o‘zi alohida badiiy dunyo.' },
    ],
    creative: [
      { task: '«Soqiy», «may», «jom» ramzlarini bugungi ta’lim hayotiga ko‘chiring: ustoz, bilim, ...', time: 120 },
      { task: 'Mashrabga uning musofirligi haqida bitta savol yozing.', time: 60 },
      { task: 'Tasavvuf bosqichlarini 4 so‘zli zinapoya rasmi qilib chizing va izohlang.', time: 120 },
    ],
  },

  /* ===================== 34. «O‘rtar» ===================== */
  {
    id: 'ad10-mashrab-ortar',
    source: 'III chorak • 34-dars • 150–151-betlar',
    title: '«O‘rtar» g‘azali tahlili. She’riy san’atlar',
    short: '«O‘rtar» radifli g‘azal tahlili; tanosub, tazod va talmeh san’atlari',
    theme: { emoji: '🔥', grad: 'from-red-900 via-rose-700 to-amber-400', border: 'border-rose-200', tag: 'Mashrab • «O‘rtar»' },
    lesson: [
      {
        title: '«O‘rtar» g‘azali',
        emoji: '🔥',
        poem: {
          lines: [
            'Agar oshiqlig‘im aytsam, kuyub jon-u jahon o‘rtar,',
            'Bu ishq sirrin bayon etsam, taqi ul xonumon o‘rtar.',
            'Kishiga ishq o‘tidin zarraye tushsa bo‘lur giryon,',
            'Bo‘lur besabr-u betoqat, yurak-bag‘ri hamon o‘rtar.',
            'Nechuk toqat qilay, do‘stlar, bu dard ila bo‘lub hayron,',
            'G‘amim boshqa, alam boshqa, yuragimni nihon o‘rtar.',
            'Meni bexonumon tinmay kuyub har dam firoqingda,',
            '«Nigoro!» deb oting aytsam ki, shavqingdin zabon o‘rtar.',
            'Qayu til birla, ey jono, sening vasfing bayon aylay,',
            'Tilim lol-u ko‘zum giryon, so‘ngaklarni chunon o‘rtar.',
          ],
          author: 'Boborahim Mashrab (g‘azaldan)',
        },
      },
      {
        title: 'Lug‘at',
        emoji: '📖',
        table: {
          head: ['So‘z', 'Ma’nosi'],
          rows: [
            ['taqi', 'tag‘in, yana'],
            ['xonumon', 'bor bisot, boylik'],
            ['giryon', 'yig‘loqi'],
            ['zabon', 'til'],
            ['qayu', 'qaysi'],
            ['so‘ngak', 'suyak'],
            ['jovidon', 'abadiy'],
          ],
        },
      },
      {
        title: 'G‘azal tahlili',
        emoji: '🔍',
        reveal: [
          { q: 'Radif qaysi va u nimani kuchaytiradi?', a: '«o‘rtar» (kuydiradi): ishq o‘ti hamma narsani — jonni, tilni, suyakni, hatto osmon-u yerni kuydirishi takror bilan kuchayadi.' },
          { q: 'Asosiy fikr?', a: 'Ishq siri shunchalik kuchliki, uni aytib bo‘lmaydi: aytilsa, olam kuyadi; oshiq ilohiy ishqda o‘zini unutadi.' },
          { q: 'Qanday badiiy vositalar bor?', a: 'Mubolag‘a (ohim o‘tiga zamin-u osmon o‘rtar), takror, ritorik so‘roq (Qayu til birla…?), murojaat (ey jono, do‘stlar).' },
          { q: 'Maqta’da nima deyiladi?', a: 'Mashrab dardini hech kim boshiga solmasin: mahsharda oh ursa, abadiy jannat ham kuyadi — mubolag‘aning eng yuqori nuqtasi.' },
        ],
      },
      {
        title: 'She’riy san’atlar',
        emoji: '🎨',
        cards: [
          { e: '🌹', t: 'Tanosub', d: 'Ma’nosi bog‘liq tushunchalar: gul — bulbul, bosh — soch. Misol: cherik, mulk, oldi, ittifoq — harb mavzusi.' },
          { e: '⚖️', t: 'Tazod', d: 'Zid tushunchalar: hayot — o‘lim. Navoiy: notavonlig‘ — komronlig‘.' },
          { e: '📜', t: 'Talmeh', d: 'Mashhur voqea yoki qahramonga ishora: Huvaydo baytida Layli va Shiringa ishora.' },
        ],
        poem: {
          lines: [
            'Gahe tobtim falakdan notavonlig‘,',
            'Gahe ko‘rdim zamondan komronlig‘.',
          ],
          author: 'Alisher Navoiy (tazod)',
        },
      },
      {
        title: 'O‘zingiz toping',
        emoji: '🕵️',
        text: '«O‘rtar»da san’atlarni toping:',
        reveal: [
          { q: 'Tanosub?', a: 'jon — tan — yurak — bag‘ir — suyak; til — zabon; zamin — osmon.' },
          { q: 'Tazod?', a: 'zamin — osmon; firoq (ayriliq) — visol.' },
          { q: 'Talmeh?', a: 'Mahshar va behisht — diniy tushunchalarga ishora.' },
        ],
        mission: { t: 'Juftlikda', d: 'G‘azaldan bitta baytni tanlab: 1) mazmuni, 2) san’ati, 3) g‘oyaga xizmati — uch gap yozing.', sec: 420 },
      },
    ],
    pairs: [
      ['tanosub', 'ma’nodosh tushunchalar'],
      ['tazod', 'zid tushunchalar'],
      ['talmeh', 'mashhur voqeaga ishora'],
      ['radif', 'qofiyadan keyin takrorlanuvchi so‘z'],
      ['o‘rtar', 'kuydiradi'],
      ['giryon', 'yig‘loqi'],
      ['xonumon', 'bor bisot'],
      ['so‘ngak', 'suyak'],
    ],
    quiz: [
      { q: 'G‘azalning radifi?', options: ['o‘rtar', 'sig‘mamdur', 'na qilay', 'bormu'], answer: 0 },
      { q: '«O‘rtar» so‘zining ma’nosi?', options: ['kuydiradi', 'o‘rtada', 'o‘tadi', 'ortadi'], answer: 0 },
      { q: 'Zid tushunchalarni qo‘llash san’ati?', options: ['tazod', 'tanosub', 'talmeh', 'tashxis'], answer: 0 },
      { q: 'Mashhur voqeaga ishora san’ati?', options: ['talmeh', 'tazod', 'tanosub', 'kitobat'], answer: 0 },
      { q: '«gul — bulbul» qaysi san’at?', options: ['tanosub', 'tazod', 'talmeh', 'istihroj'], answer: 0 },
      { q: '«Qayu til birla…» misrasi qanday gap?', options: ['ritorik so‘roq', 'buyruq', 'darak', 'undov'], answer: 0 },
      { q: '«so‘ngak» ma’nosi?', options: ['suyak', 'so‘ng', 'tosh', 'qalb'], answer: 0 },
    ],
    sort: {
      categories: ['Tanosub juftligi', 'Tazod juftligi'],
      items: [
        { text: 'gul — bulbul', cat: 0 }, { text: 'hayot — o‘lim', cat: 1 },
        { text: 'bosh — soch', cat: 0 }, { text: 'zamin — osmon', cat: 1 },
        { text: 'til — zabon', cat: 0 }, { text: 'notavonlig‘ — komronlig‘', cat: 1 },
        { text: 'yurak — bag‘ir', cat: 0 }, { text: 'firoq — visol', cat: 1 },
      ],
    },
    qa: [
      { q: 'G‘azalda lirik qahramon qanday holatda?', a: 'Ishq o‘tida yonayotgan, sabri tugagan, ishq sirini aytishga til topolmayotgan oshiq.' },
      { q: 'Nega ishq sirini aytib bo‘lmaydi?', a: 'Aytilsa, uning o‘ti jon-u jahonni kuydiradi: ilohiy ishq so‘zga sig‘maydi.' },
      { q: 'Tanosubga misol?', a: 'Gul — bulbul, bosh — soch, cherik — mulk — ittifoq.' },
      { q: 'Talmehning vazifasi?', a: 'Mashhur voqea yoki qahramon orqali fikrni qisqa va ta’sirli ifodalash.' },
      { q: 'Mubolag‘aga misol?', a: 'Oshiq ohi o‘tiga zamin-u osmon kuyadi.' },
    ],
    odd: [
      { items: ['tanosub', 'tazod', 'talmeh', 'radif'], answer: 3, why: 'Radif — she’r tuzilishi unsuri, qolganlari san’atlar.' },
      { items: ['jon', 'yurak', 'bag‘ir', 'osmon'], answer: 3, why: 'Qolganlari inson tanasiga oid — tanosub.' },
      { items: ['taqi', 'xonumon', 'giryon', 'sukut'], answer: 3, why: 'Qolganlari g‘azal lug‘atidan.' },
    ],
    debate: [
      { claim: '«O‘rtar» — ilohiy ishq haqida.', pro: '«Jono», mahshar, behisht — tasavvufiy ishora.', con: 'Uni yorga atalgan oddiy ishq she’ri sifatida ham o‘qish mumkin.' },
      { claim: 'Mubolag‘a she’rni ishonchsiz qiladi.', pro: 'Real hayotda bunday bo‘lmaydi.', con: 'Mubolag‘a tuyg‘u kuchini ko‘rsatadi.' },
    ],
    creative: [
      { task: 'Tazod san’ati bilan bitta bayt yozing (masalan, kun — tun).', time: 120 },
      { task: '«O‘rtar» g‘azalining bitta baytini hozirgi tilda nasriy bayon qiling.', time: 90 },
      { task: 'G‘azalga mos rang va musiqa tanlab, nega tanlaganingizni yozing.', time: 60 },
    ],
  },

  /* ===================== 35. «Sig‘mamdur», «Na qilay» ===================== */
  {
    id: 'ad10-mashrab-gazallar',
    source: 'III chorak • 35-dars • 151–155-betlar',
    title: '«Sig‘mamdur», «Na qilay» g‘azallari tahlili. Guruhlarda ishlash',
    short: '«Sig‘mamdur» va «Na qilay» g‘azallari, talmehlar izohi, «Bormu?» va «Onam» g‘azallari, guruh jadvali',
    theme: { emoji: '🌌', grad: 'from-indigo-900 via-purple-700 to-fuchsia-400', border: 'border-purple-200', tag: 'Mashrab • g‘azallar' },
    lesson: [
      {
        title: '«Sig‘mamdur»',
        emoji: '🌊',
        poem: {
          lines: [
            'Ajab majnun erurman, dasht ila sahrog‘a sig‘mamdur,',
            'Dilim daryoyi nurdur, mavj urub dunyog‘a sig‘mamdur.',
            'Shariat ham, tariqat ham, haqiqat mendadur mavjud,',
            'Chu sultoni azaldurmanki, arshi a’log‘a sig‘mamdur.',
            'Xalil oso bu yo‘lda otashi Namrud — me’rojim,',
            'Hamon durri haqiqatmanki, har daryoga sig‘mamdur.',
            'Gahi bo‘ldum faqir-u, gohi shoh-u, gah gadodurman,',
            'Ajab devonaman, fardoki mahshargohg‘a sig‘mamdur.',
          ],
          author: 'Boborahim Mashrab (g‘azaldan)',
        },
      },
      {
        title: 'Talmehlar izohi',
        emoji: '📜',
        table: {
          head: ['So‘z', 'Izoh'],
          rows: [
            ['Xalil', 'Ibrohim alayhissalom'],
            ['otashi Namrud', 'Namrud yoqqan olov — Ibrohimga ziyon qilmagan'],
            ['me’roj', 'Payg‘ambarning osmonga ko‘tarilishi'],
            ['Zabehullo', 'Ismoil alayhissalom'],
            ['Baytullo', 'Ka’ba'],
            ['mahshargoh', 'qiyomatda odamlar to‘planadigan joy'],
            ['istig‘no', 'Haqqa yetish yo‘lidagi vodiylardan biri'],
          ],
        },
        reveal: [
          { q: 'Asosiy g‘oya?', a: 'Ilohiy ishqqa to‘lgan ko‘ngil shunchalik kengki, dunyo, dasht, daryo, hatto osmon ham unga sig‘maydi.' },
          { q: 'Qaysi san’atlar bor?', a: 'Tanosub (shariat — tariqat — haqiqat; dasht — sahro), tazod (faqir — shoh, gado — sulton), talmeh (Xalil, Namrud, Zabehullo).' },
        ],
      },
      {
        title: '«Na qilay?!»',
        emoji: '❓',
        poem: {
          lines: [
            'Bu tani xokini-yu ruhi ravonni na qilay?!',
            'Bo‘lmasa qoshimda jonona, bu jonni na qilay?!',
            'Urayinmu boshima sakkiz behisht-u do‘zaxin,',
            'Bo‘lmasa vasli menga, ikki jahonni na qilay?!',
            'Bir Xudodin o‘zgasi barcha g‘alatdur, Mashrabo,',
            'Gul agar bo‘lsa qo‘lumda, ul tikonni na qilay?!',
          ],
          author: 'Boborahim Mashrab (g‘azaldan)',
        },
        reveal: [
          { q: 'Ritorik so‘roq vazifasi?', a: 'Har bayt oxiridagi «na qilay?!» yorsiz hamma narsa — jon, jannat, ikki jahon — ma’nosiz ekanini kuchaytiradi.' },
          { q: 'Maqta’dagi gul va tikon nimaning ramzi?', a: 'Gul — Alloh (haqiqat), tikon — dunyo va undagi o‘tkinchi narsalar.' },
        ],
      },
      {
        title: '«Bormu?» va «Onam»',
        emoji: '💌',
        poem: {
          lines: [
            'Namangondin ketar bo‘lsam, meni yo‘qlar kishim bormu?',
            'G‘ariblik shahrida o‘lsam, meni yo‘qlar kishim bormu?',
          ],
          author: 'Mashrab',
        },
        text: '«Onam» g‘azalida shoir onasini «bihishti jovidon», «Ka’bam» deb ataydi va uning tufayli gunohini kechirishni so‘raydi.',
      },
      {
        title: 'Guruhlarda ishlaymiz',
        emoji: '👥',
        table: {
          head: ['G‘azal', 'Asosiy g‘oya', 'Kalit so‘zlar', 'San’atlar'],
          rows: [
            ['«O‘rtar»', '…', '…', '…'],
            ['«Sig‘mamdur»', '…', '…', '…'],
            ['«Na qilay?»', '…', '…', '…'],
            ['«Bormu?»', '…', '…', '…'],
            ['«Onam»', '…', '…', '…'],
          ],
        },
        mission: { t: 'Guruh ishi', d: 'Har guruh bitta g‘azal qatorini to‘ldiradi va sinfga o‘qib beradi. Oxirida Mashrab lirikasining 3 umumiy xususiyatini birga aniqlaymiz.', sec: 600 },
      },
    ],
    pairs: [
      ['Xalil', 'Ibrohim alayhissalom'],
      ['otashi Namrud', 'Ibrohimga ziyon qilmagan olov'],
      ['Baytullo', 'Ka’ba'],
      ['Zabehullo', 'Ismoil alayhissalom'],
      ['mahshargoh', 'qiyomatda to‘planish joyi'],
      ['lomakon', 'makonsizlik'],
      ['arshi a’lo', 'osmonning yuqori qavati'],
      ['tarso', 'nasroniy'],
    ],
    quiz: [
      { q: '«Sig‘mamdur» g‘azalida oshiq o‘zini nima deydi?', options: ['majnun', 'shoh', 'soqiy', 'bog‘bon'], answer: 0 },
      { q: '«Xalil» kim?', options: ['Ibrohim alayhissalom', 'Ismoil alayhissalom', 'Iso alayhissalom', 'Iskandar'], answer: 0 },
      { q: 'Baytullo nima?', options: ['Ka’ba', 'masjid', 'madrasa', 'mayxona'], answer: 0 },
      { q: '«Na qilay?!» qanday gap?', options: ['ritorik so‘roq', 'buyruq', 'darak', 'shart'], answer: 0 },
      { q: '«Na qilay» maqta’ida gul nimaning ramzi?', options: ['Alloh (haqiqat)', 'yor', 'bahor', 'boylik'], answer: 0 },
      { q: '«Bormu?» g‘azalida qaysi shahar tilga olinadi?', options: ['Namangan', 'Qashqar', 'Buxoro', 'Xiva'], answer: 0 },
      { q: '«gah faqir — gah shoh» qaysi san’at?', options: ['tazod', 'tanosub', 'talmeh', 'kitobat'], answer: 0 },
    ],
    sort: {
      categories: ['«Sig‘mamdur»dan', '«Na qilay»dan'],
      items: [
        { text: 'dasht ila sahro', cat: 0 }, { text: 'sakkiz behisht', cat: 1 },
        { text: 'otashi Namrud', cat: 0 }, { text: 'ikki jahon', cat: 1 },
        { text: 'durri haqiqat', cat: 0 }, { text: 'gul va tikon', cat: 1 },
        { text: 'mahshargoh', cat: 0 }, { text: 'eski do‘kon', cat: 1 },
      ],
    },
    qa: [
      { q: '«Sig‘mamdur»da nimalar oshiqqa sig‘maydi?', a: 'Dasht, sahro, dunyo, osmon, daryo, hatto mahshargoh — ilohiy ishq ko‘ngli juda keng.' },
      { q: '«Na qilay»da «eski do‘kon» nima?', a: 'Ka’ba — Ibrohim alayhissalom tiklagan Baytullo.' },
      { q: '«Bormu?» g‘azalining kayfiyati?', a: 'G‘ariblik, yolg‘izlik va vatan sog‘inchi.' },
      { q: '«Onam» g‘azalida ona qanday ta’riflanadi?', a: 'Mehribon, jon oromi, abadiy jannat, Ka’ba.' },
      { q: 'Mashrab lirikasining umumiy xususiyatlari?', a: 'Ilohiy ishq, samimiylik, talmeh va tazodga boylik, ritorik so‘roqlar, xalq tiliga yaqinlik.' },
    ],
    odd: [
      { items: ['Xalil', 'Namrud', 'Zabehullo', 'Rosinant'], answer: 3, why: 'Rosinant — Don Kixotning oti.' },
      { items: ['«O‘rtar»', '«Sig‘mamdur»', '«Na qilay»', '«Ohista-ohista»'], answer: 3, why: '«Ohista-ohista» — Ogahiy g‘azali.' },
      { items: ['majnun', 'devona', 'oshiq', 'hojib'], answer: 3, why: 'Qolganlari oshiq holatini bildiradi.' },
    ],
    debate: [
      { claim: 'Mashrabning dadil fikrlari uning fojiasiga sabab bo‘lgan.', pro: 'Hukmdorlar erkin fikrni yoqtirmagan.', con: 'Sabablari tarixiy jihatdan aniq emas.' },
      { claim: '«Onam» g‘azali Mashrabning eng ta’sirli she’ri.', pro: 'Ona mavzusi hammaga yaqin.', con: '«O‘rtar» kuchliroq va mashhurroq.' },
    ],
    creative: [
      { task: '«… sig‘mamdur» radifi bilan o‘zingizning bir baytingizni yozing.', time: 150 },
      { task: '«Onam» g‘azalidan ilhomlanib onangizga bir gaplik minnatdorlik yozing.', time: 60 },
      { task: '«Bormu?» g‘azalining kayfiyatini bitta rasm g‘oyasi bilan ifodalang.', time: 90 },
    ],
  },

  /* ===================== 36. Ogahiy. Davr va muallif ===================== */
  {
    id: 'ad10-ogahiy',
    source: 'III chorak • 36-dars • 156–157-betlar',
    title: 'Ogahiy. Lirika. Tarixiy davr. Muallif haqida ma’lumot',
    short: 'XIX asr Xiva xonligi, Xorazm adabiy muhiti, Ogahiy — shoir, tarixchi, tarjimon va mirob',
    theme: { emoji: '🏯', grad: 'from-teal-900 via-cyan-700 to-amber-400', border: 'border-cyan-200', tag: 'Muhammad Rizo Ogahiy (1809–1874)' },
    lesson: [
      {
        title: 'Tarixiy davr',
        emoji: '🏯',
        text: 'XIX asr boshida Xiva taxtiga o‘tirgan Muhammad Rahimxon I islohotlar o‘tkazdi, soliqlarni tartibga soldi, ilm va san’at ahlini qo‘llab-quvvatladi. Xattotlikning o‘ziga xos maktabi shakllandi, jahon adabiyoti namunalari tarjima qilindi. Uning o‘g‘li Olloqulixon davrida ham bunyodkorlik davom etdi; Xivani himoya qilish uchun Dishan qal’a qurildi.',
        facts: [
          { n: '1809', l: 'tug‘ilgan' },
          { n: '1829', l: 'mirob etib tayinlangan' },
          { n: '1874', l: 'vafot etgan' },
        ],
      },
      {
        title: 'Ogahiy kim?',
        emoji: '🧑‍🏫',
        cards: [
          { e: '🖋️', t: 'Shoir', d: '«Ta’viz ul-oshiqin» («Oshiqlar tumori») devoni: o‘zbek va fors tillarida.' },
          { e: '📜', t: 'Tarixchi', d: 'Amakisi Munis Xorazmiy boshlagan «Firdavs ul-iqbol»ni tugatgan, Xorazm tarixiga oid asarlar yozgan.' },
          { e: '🌐', t: 'Tarjimon', d: 'Kaykovus, Sa’diy Sheroziy kabi mumtoz adiblar asarlarini o‘zbekchaga o‘girgan.' },
          { e: '💧', t: 'Mirob', d: 'Olloqulixon tomonidan suv ishlari boshqaruvchisi etib tayinlangan.' },
        ],
        rule: '«Ogahiy» — «ogoh, xabardor» degani.',
        ruleLabel: 'Taxallus',
      },
      {
        title: 'Devon mavzulari',
        emoji: '📚',
        list: [
          'ishqiy lirika',
          'ijtimoiy-siyosiy she’rlar',
          'axloqiy-didaktik she’rlar',
          'tabiat tasviri',
          'tantanali madhiyalar (masalan, Navro‘z tabrigi)',
        ],
        vs: {
          q: 'Davlat ishi va ijodni birga olib borish mumkinmi?',
          a: { t: 'Ha', pts: ['Ogahiy — mirob va shoir', 'Hayot tajribasi ijodni boyitadi'] },
          b: { t: 'Qiyin', pts: ['Vaqt yetmaydi', 'Saroy talablari erkinlikni cheklaydi'] },
        },
      },
      {
        title: '«Ohista-ohista»dan',
        emoji: '🌙',
        poem: {
          lines: [
            'Manga zulm aylab, ul qotil ayon ohista-ohista,',
            'Chekib tig‘ini aylar qasdi jon ohista-ohista.',
          ],
          author: 'Ogahiy',
        },
        reveal: [{ q: 'Yorning «ohista» zulm qilishidan maqsad nima bo‘lishi mumkin?', a: 'Oshiqni uzoq iztirobda sinash; dard sekin-asta kuchayib boradi (taxminiy talqin).' }],
        mission: { t: 'Juftlikda', d: 'Ogahiyning to‘rt kasbini (shoir, tarixchi, tarjimon, mirob) bugungi kasblar bilan qiyoslab, 4 qatorli jadval tuzing.', sec: 300 },
      },
    ],
    pairs: [
      ['Ogahiy', 'Muhammad Rizo'],
      ['«Ta’viz ul-oshiqin»', 'Oshiqlar tumori'],
      ['«Firdavs ul-iqbol»', 'Iqbol bog‘i'],
      ['Munis Xorazmiy', 'Ogahiyning amakisi'],
      ['mirob', 'suv ishlari boshqaruvchisi'],
      ['Olloqulixon', 'Ogahiyni mirob qilgan xon'],
      ['Dishan qal’a', 'Xivaning tashqi qal’asi'],
      ['Muhammad Rahimxon I', 'islohotchi xon'],
    ],
    quiz: [
      { q: 'Ogahiy qachon tug‘ilgan?', options: ['1809', '1711', '1441', '1870'], answer: 0 },
      { q: 'Ogahiy devonining nomi?', options: ['«Ta’viz ul-oshiqin»', '«Xazoyin ul-maoniy»', '«Devoni hikmat»', '«Devoni Foniy»'], answer: 0 },
      { q: 'Ogahiy qanday lavozimda ishlagan?', options: ['mirob', 'qozi', 'vazir', 'xattot'], answer: 0 },
      { q: '«Firdavs ul-iqbol»ni kim boshlagan?', options: ['Munis Xorazmiy', 'Navoiy', 'Bobur', 'Mashrab'], answer: 0 },
      { q: 'Ogahiy qaysi xonlikda yashagan?', options: ['Xiva', 'Qo‘qon', 'Buxoro', 'Qoraxoniylar'], answer: 0 },
      { q: 'Ogahiy kimlarning asarlarini tarjima qilgan?', options: ['Kaykovus va Sa’diy', 'Homer va Dante', 'Pushkin va Gyote', 'Servantes va Shekspir'], answer: 0 },
      { q: '«Ogahiy» taxallusining ma’nosi?', options: ['ogoh, xabardor', 'oshiq', 'musofir', 'darvesh'], answer: 0 },
    ],
    sort: {
      categories: ['Mashrab', 'Ogahiy'],
      items: [
        { text: 'Namangan', cat: 0 }, { text: 'Xiva', cat: 1 },
        { text: 'musofirlik', cat: 0 }, { text: 'mirob', cat: 1 },
        { text: '«Sig‘mamdur»', cat: 0 }, { text: '«Ohista-ohista»', cat: 1 },
        { text: 'Ofoqxo‘ja', cat: 0 }, { text: 'Munis Xorazmiy', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Ogahiy hayoti', items: ['Xiva yaqinida tug‘iladi', 'Maktab va madrasada o‘qiydi', 'Mirob etib tayinlanadi', '«Firdavs ul-iqbol»ni tugatadi', 'Devon tuzadi'] },
    ],
    qa: [
      { q: 'Muhammad Rahimxon I davrining yutuqlari?', a: 'Islohotlar, soliqlarning tartibga solinishi, xattotlik maktabi, tarjimalar.' },
      { q: 'Ogahiy qaysi tillarni bilgan?', a: 'Arab va fors tillarini; o‘zbek va forsiy she’rlar yozgan.' },
      { q: 'Ogahiyning tarixchilik xizmati?', a: '«Firdavs ul-iqbol»ni tugatgan va Xorazm tarixiga oid asarlar yozgan.' },
      { q: 'Devonda qanday mavzular bor?', a: 'Ishqiy, ijtimoiy-siyosiy, axloqiy-didaktik, tabiat tasviri.' },
      { q: 'Xorazm adabiy muhitining belgisi?', a: 'Xonlar homiyligi, xattotlik, tarjimachilik va tarixnavislik rivoji.' },
    ],
    odd: [
      { items: ['shoir', 'tarixchi', 'tarjimon', 'savdogar'], answer: 3, why: 'Qolganlari Ogahiyning faoliyat sohalari.' },
      { items: ['Xiva', 'Dishan qal’a', 'Xorazm', 'Namangan'], answer: 3, why: 'Namangan — Mashrab vatani.' },
      { items: ['Muhammad Rahimxon I', 'Olloqulixon', 'Munis', 'Umarxon'], answer: 3, why: 'Umarxon — Qo‘qon xoni.' },
    ],
    debate: [
      { claim: 'Saroy homiyligi ijod uchun foydali.', pro: 'Ogahiy kabi ijodkorlarga sharoit yaratildi.', con: 'Saroy shoirni madhiyaga majbur qiladi.' },
      { claim: 'Tarjimon ham ijodkor.', pro: 'Tarjima — qayta yaratish.', con: 'Tarjimon faqat boshqa muallif fikrini yetkazadi.' },
    ],
    creative: [
      { task: 'Ogahiyga «tashrif qog‘ozi» (vizitka) yozing: ismi, kasblari, asarlari.', time: 90 },
      { task: '«Mirob» so‘zidan foydalanib bir gaplik she’riy o‘xshatish yozing.', time: 60 },
      { task: 'Xivaga sayohat qilgan sayyoh sifatida Ogahiy davri haqida 2 gap yozing.', time: 120 },
    ],
  },

  /* ===================== 37. «Ohista-ohista», «Ustina» ===================== */
  {
    id: 'ad10-ogahiy-sanat',
    source: 'III chorak • 37-dars • 157–159-betlar',
    title: 'Ogahiy. «Ohista-ohista» va «Ustina» g‘azallari tahlili. She’riy san’atlar',
    short: '«Ohista-ohista» va «Ustina» g‘azallari; kitobat, istihroj va tashxis san’atlari',
    theme: { emoji: '🖋️', grad: 'from-cyan-900 via-teal-700 to-lime-400', border: 'border-teal-200', tag: 'Ogahiy • she’riy san’atlar' },
    lesson: [
      {
        title: '«Ohista-ohista»',
        emoji: '🌙',
        poem: {
          lines: [
            'Manga zulm aylab, ul qotil ayon ohista-ohista,',
            'Chekib tig‘ini aylar qasdi jon ohista-ohista.',
            'Jafosi zo‘ridin ikki ko‘zimdin oqti daryolar',
            'Ki, qolg‘oy ostida oning jahon ohista-ohista.',
            'Vafo yo‘q dahr bog‘ining gulida, berma ko‘nglungni,',
            'Bugun tongda ketar, ey bog‘bon, ohista-ohista.',
            'Emas gardunda ra’d ovozikim hijron tuni ichra,',
            'Erur ul Ogahiy chekkan fig‘on ohista-ohista.',
          ],
          author: 'Ogahiy (g‘azaldan)',
        },
        reveal: [
          { q: 'Ko‘z yoshidan jahonni suv bosishi — qaysi san’at?', a: 'Mubolag‘a.' },
          { q: 'Maqta’dagi tasvir?', a: 'Osmondagi momaqaldiroq — aslida Ogahiyning hijron tunidagi faryodi: husni ta’lil va mubolag‘a.' },
          { q: 'Dunyo bog‘idagi gul nimaning ramzi?', a: 'O‘tkinchi dunyo va vafosizlik: gul tongda so‘lib ketadi.' },
        ],
      },
      {
        title: 'Kitobat va istihroj',
        emoji: '🔤',
        cards: [
          { e: '📏', t: 'Kitobat', d: 'Arab harflarining shakli narsa yoki holatga o‘xshatiladi: «alif» — tik qomat, «dol» — bukilgan qad.' },
          { e: '🧩', t: 'Istihroj', d: 'Harflarni o‘xshatish bilan birga ulardan so‘z hosil qilinadi: ikki «lom» va «alif» → «lol».' },
        ],
        poem: {
          lines: [
            'Ul alifdek qomatining hasrati',
            'Dol yanglig‘ ayladi qaddim duto.',
          ],
          author: 'Furqat (kitobat)',
        },
      },
      {
        title: 'Tashxis',
        emoji: '☀️',
        rule: 'Tashxis (jonlantirish) — insonga xos xususiyatlarni jonsiz narsa, hayvon yoki tabiat hodisasiga ko‘chirish.',
        ruleLabel: 'Ta’rif',
        poem: {
          lines: [
            'Kun pardaga kirib yuzung oyi hayosidin,',
            'Yig‘lar o‘zi-yu, orag‘a tortar sahobni.',
          ],
          author: 'Lutfiy',
        },
        reveal: [{ q: 'Quyoshga qanday insoniy xususiyat berilgan?', a: 'Uyalish va yig‘lash: yor yuzidan uyalib, bulut ortiga yashirinadi.' }],
      },
      {
        title: '«Ustina»',
        emoji: '🗡️',
        poem: {
          lines: [
            'Mushkin qoshining hay’ati ul chashmi jallod ustina,',
            'Qatlim uchun nas keltirur «nun» eltibon «sod» ustina.',
            'Ey shah, karam aylar chog‘i teng tut yamon-u yaxshini',
            'Kim, mehr nuri teng tushar vayron-u obod ustina.',
          ],
          author: 'Ogahiy (g‘azaldan)',
        },
        reveal: [
          { q: 'Birinchi baytdagi san’at?', a: 'Istihroj: qosh — «nun», ko‘z — «sod» harfiga o‘xshatilib, ular birikib «nas» (hukm) so‘zi hosil bo‘ladi.' },
          { q: 'Shohga qanday nasihat?', a: 'Quyosh nuri vayrona va obod joyga teng tushganidek, yaxshi-yomonga teng karam qil.' },
          { q: 'Farhod va Sulaymonni eslatish qaysi san’at?', a: 'Talmeh.' },
        ],
        mission: { t: 'Juftlikda', d: '«Ustina» g‘azalidan tazod, talmeh va tashxis namunalarini toping va daftarga yozing.', sec: 420 },
      },
    ],
    pairs: [
      ['kitobat', 'harf shaklini o‘xshatish'],
      ['istihroj', 'harflardan so‘z yasash'],
      ['tashxis', 'jonlantirish'],
      ['alif', 'tik qomat'],
      ['dol', 'bukilgan qad'],
      ['nas', 'hukm'],
      ['dahr', 'dunyo, zamon'],
      ['gardun', 'osmon, falak'],
    ],
    quiz: [
      { q: 'Harf shaklini narsaga o‘xshatish san’ati?', options: ['kitobat', 'tashxis', 'tazod', 'tanosub'], answer: 0 },
      { q: 'Harflardan so‘z hosil qilish san’ati?', options: ['istihroj', 'kitobat', 'talmeh', 'tazod'], answer: 0 },
      { q: 'Jonlantirish san’atining nomi?', options: ['tashxis', 'istihroj', 'talmeh', 'radif'], answer: 0 },
      { q: '«Alif» qaysi narsaga o‘xshatiladi?', options: ['tik qomatga', 'bukilgan qadga', 'ko‘zga', 'labga'], answer: 0 },
      { q: '«nun» va «sod» birikib qaysi so‘z hosil bo‘ladi?', options: ['nas', 'lol', 'dol', 'gul'], answer: 0 },
      { q: '«Ohista-ohista» g‘azalida jahonni nima bosadi?', options: ['ko‘z yoshi', 'qor', 'qum', 'tutun'], answer: 0 },
      { q: 'Shohga qanday nasihat qilinadi?', options: ['yaxshi-yomonga teng karam qilish', 'urush boshlash', 'soliq oshirish', 'saroy qurish'], answer: 0 },
    ],
    sort: {
      categories: ['Harfga asoslangan san’at', 'Ma’noga asoslangan san’at'],
      items: [
        { text: 'kitobat', cat: 0 }, { text: 'tazod', cat: 1 },
        { text: 'istihroj', cat: 0 }, { text: 'tanosub', cat: 1 },
        { text: '«alif»dek qomat', cat: 0 }, { text: 'talmeh', cat: 1 },
        { text: '«dol»dek qad', cat: 0 }, { text: 'tashxis', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega mumtoz shoirlar harflarga o‘xshatadi?', a: 'Arab harflari to‘g‘ri, egri, yoysimon shakllarda: ular qomat, qosh, ko‘zni eslatadi.' },
      { q: 'Kitobat va istihroj farqi?', a: 'Kitobatda faqat o‘xshatiladi, istihrojda o‘xshatilgan harflardan so‘z ham yasaladi.' },
      { q: '«Ohista-ohista» g‘azalining g‘oyasi?', a: 'Hijron dardi sekin-asta kuchayadi; dunyo vafosiz, ko‘ngilni o‘tkinchi narsaga berma.' },
      { q: 'Tashxisga misol?', a: 'Lutfiy baytida quyosh uyalib yig‘laydi va bulutni parda qiladi.' },
      { q: '«Ustina»da ijtimoiy fikr bormi?', a: 'Ha: shohni barchaga teng karam qilishga chaqiradi.' },
    ],
    odd: [
      { items: ['alif', 'dol', 'lom', 'gul'], answer: 3, why: 'Qolganlari arab harflari nomlari.' },
      { items: ['kitobat', 'istihroj', 'tashxis', 'muxammas'], answer: 3, why: 'Muxammas — janr.' },
      { items: ['Farhod', 'Sulaymon', 'Besutun', 'Don Kixot'], answer: 3, why: 'Qolganlari «Ustina»dagi talmehlar.' },
    ],
    debate: [
      { claim: 'Harf san’atlarini bugun tushunish uchun arab yozuvini bilish kerak.', pro: 'Harf shaklini ko‘rmasdan o‘xshatishni his qilib bo‘lmaydi.', con: 'Izoh bilan ham tushunsa bo‘ladi.' },
      { claim: 'Ogahiy ishqiy g‘azalga ijtimoiy fikr qo‘shib to‘g‘ri qilgan.', pro: 'She’r hayotga yaqinlashadi.', con: 'G‘azal birligi buziladi.' },
    ],
    creative: [
      { task: 'Lotin harflaridan biriga (masalan, «S», «O») kitobat uslubida o‘xshatish yozing.', time: 90 },
      { task: 'Tashxis bilan tabiat haqida bir gap yozing.', time: 60 },
      { task: '«Ohista-ohista» radifi bilan bitta misra yozing.', time: 90 },
    ],
  },

  /* ===================== 38. Ogahiy. Tuyuq ===================== */
  {
    id: 'ad10-ogahiy-tuyuq',
    source: 'III chorak • 38-dars • 160–163-betlar',
    title: 'Ogahiy. «Bo‘lmasa bo‘lmasun netay», «Navro‘z bo‘lsin» va «Choy» g‘azallari tahlili. Tuyuq',
    short: 'Uch g‘azal: oshiq iztirobi, Navro‘z tabrigi, choy madhi; tuyuq janri va omonim qofiya',
    theme: { emoji: '🍵', grad: 'from-emerald-900 via-green-700 to-yellow-300', border: 'border-green-200', tag: 'Ogahiy • g‘azallar va tuyuq' },
    lesson: [
      {
        title: '«Bo‘lmasa bo‘lmasun, netay»',
        emoji: '💧',
        poem: {
          lines: [
            'Ashkima gar kanora yo‘q, bo‘lmasa bo‘lmasun, netay,',
            'Ohima ham shumora yo‘q, bo‘lmasa bo‘lmasun, netay.',
            'Tole’i ravshan o‘zganing lutfi quyoshi nuridin,',
            'Men kibi baxti qora yo‘q, bo‘lmasa bo‘lmasun, netay.',
          ],
          author: 'Ogahiy (g‘azaldan)',
        },
        reveal: [
          { q: 'Radif qanday kayfiyat beradi?', a: '«bo‘lmasa bo‘lmasun, netay» — taqdirga taslim, alamli tan olish ohangi.' },
          { q: 'Maqta’ning o‘ziga xosligi?', a: 'Matla’ yor tilidan takrorlanadi: yor oshiq so‘zini masxara qilib qaytaradi — g‘azal halqa bo‘lib yopiladi.' },
        ],
      },
      {
        title: '«Navro‘z bo‘lsun»',
        emoji: '🌷',
        poem: {
          lines: [
            'Ilohi, har kuning navro‘z bo‘lsun,',
            'Hamisha tole’ing feruz bo‘lsun.',
          ],
          author: 'Ogahiy',
        },
        text: 'G‘azal hukmdorga atalgan tabrik-madhiya: adolati quyoshdek jahonni yoritsin, davlat qushi qo‘lga o‘rgansin, dushmanlari ov bo‘lsin, shodlik quyoshi osmon cho‘qqisida tursin.',
        reveal: [{ q: 'Qaysi san’atlar bor?', a: 'Tashbeh (adli quyosh kabi), tashxis (osmon — kiyim tikuvchi), tanosub (navro‘z — bahor — shodlik).' }],
      },
      {
        title: '«Choy» g‘azali',
        emoji: '🍵',
        poem: {
          lines: [
            'Toki bazm ichra harifi la’li jonon o‘ldi choy,',
            'Jonfizolig‘ ichra rashki obi hayvon o‘ldi choy.',
          ],
          author: 'Ogahiy',
        },
        list: [
          'Choy — ham gado, ham sulton sevgan ichimlik.',
          'Majlisdagi kuz kabi horg‘inlikni bahorga aylantiradi.',
          'Mushkul fikrni oson qiladi.',
          'Maqta’: xon bazmining shodligini oshiruvchi.',
        ],
        note: 'Diqqat: g‘azaldagi «choy hamma dardga davo» degan fikr — she’riy mubolag‘a, tibbiy maslahat emas.',
      },
      {
        title: 'Tuyuq',
        emoji: '🔀',
        rule: 'Tuyuq — to‘rt misrali turkiy lirik janr; omonim so‘zlarning qofiyalanishiga, so‘z o‘yiniga asoslanadi; a-a-b-a, a-b-v-b yoki a-a-a-a shaklida qofiyalanadi.',
        ruleLabel: 'Ta’rif',
        poem: {
          lines: [
            'Tig‘i ishqing yorasidur butmagan,',
            'Dardini har kimga aytib butmagan.',
            'Hajr sahrosidur ohim o‘tidin',
            'Anda gul yoxud giyohe butmagan.',
          ],
          author: 'Alisher Navoiy',
        },
        table: {
          head: ['Misra', '«butmagan» ma’nosi'],
          rows: [
            ['1-misra', 'bitmagan, tuzalmagan'],
            ['2-misra', 'tugamagan, ado bo‘lmagan'],
            ['4-misra', 'o‘smagan'],
          ],
        },
      },
      {
        title: 'Tuyuqlarni tahlil qiling',
        emoji: '🧩',
        poem: {
          lines: [
            'Uch baland aylab qanoatni qanot',
            'Kim, yering hirs aylamish qa’ri qanot.',
            'Ilginga olib riyozat toshini,',
            'Kibr-u naxvat boshin ul toshdin qanot.',
          ],
          author: 'Ogahiy',
        },
        reveal: [{ q: '«qanot» so‘zi qanday ishlatilgan?', a: '1-misrada — qush qanoti (qanoat qanot bo‘lsin). Qolgan misralardagi ma’nolarni guruh izohli lug‘at yordamida aniqlaydi (darslikda kalit berilmagan).' }],
        mission: { t: 'Guruhlarda', d: 'Ogahiy, Lutfiy («yoqila») va Navoiy («yozmadi») tuyuqlaridagi omonim qofiyalar ma’nosini toping va jadvalga yozing: omonim ma’nolari, g‘oyasi, badiiy xususiyati.', sec: 600 },
      },
    ],
    pairs: [
      ['tuyuq', 'omonim qofiyali to‘rtlik'],
      ['omonim', 'shakldosh so‘z'],
      ['ashk', 'ko‘z yoshi'],
      ['kanora', 'qirg‘oq, chegara'],
      ['shumora', 'son-sanoq'],
      ['feruz', 'baxtli'],
      ['obi hayvon', 'tiriklik suvi'],
      ['misqol', 'taxminan 4–5 gramm'],
    ],
    quiz: [
      { q: 'Tuyuq necha misradan iborat?', options: ['to‘rt', 'ikki', 'besh', 'o‘n'], answer: 0 },
      { q: 'Tuyuq nimaga asoslanadi?', options: ['omonim qofiyaga', 'radifga', 'vazn buzilishiga', 'nasrga'], answer: 0 },
      { q: '«Butmagan» Navoiy tuyuqida necha ma’noda?', options: ['uch', 'bir', 'ikki', 'to‘rt'], answer: 0 },
      { q: '«Navro‘z bo‘lsun» g‘azali kimga atalgan?', options: ['hukmdorga', 'yorga', 'onaga', 'do‘stga'], answer: 0 },
      { q: '«Choy» g‘azalida choy nimaga qiyoslanadi?', options: ['tiriklik suviga', 'zaharga', 'sharobga', 'olovga'], answer: 0 },
      { q: '«Bo‘lmasa bo‘lmasun, netay» radifi qanday kayfiyat beradi?', options: ['alamli taslimlik', 'g‘azab', 'quvonch', 'qo‘rquv'], answer: 0 },
      { q: '«kanora» ma’nosi?', options: ['qirg‘oq, chegara', 'yulduz', 'ko‘z yoshi', 'quyosh'], answer: 0 },
    ],
    sort: {
      categories: ['G‘azal', 'Tuyuq'],
      items: [
        { text: 'ko‘p baytli', cat: 0 }, { text: 'to‘rt misra', cat: 1 },
        { text: 'matla’ va maqta’', cat: 0 }, { text: 'omonim qofiya', cat: 1 },
        { text: '«Ohista-ohista»', cat: 0 }, { text: '«butmagan» qofiyasi', cat: 1 },
        { text: 'radif ko‘p uchraydi', cat: 0 }, { text: 'so‘z o‘yini', cat: 1 },
      ],
    },
    qa: [
      { q: 'Tuyuqning qofiyalanish shakllari?', a: 'a-a-b-a, a-b-v-b yoki a-a-a-a.' },
      { q: 'Omonim qofiyaning qiziqligi nimada?', a: 'Bir xil yozilgan so‘z har misrada boshqa ma’no beradi — o‘quvchi topishmoq yechadi.' },
      { q: '«Choy» g‘azalida choyning qaysi xususiyatlari maqtalgan?', a: 'Tetiklantiradi, kayfiyatni ko‘taradi, fikrni ochadi, hammaga birdek yoqadi.' },
      { q: '«Navro‘z bo‘lsun»da qanday tilaklar bor?', a: 'Har kuni bayram bo‘lsin, toleyi baxtli bo‘lsin, adolati jahonni yoritsin.' },
      { q: '«Bo‘lmasa bo‘lmasun, netay»da oshiq holati?', a: 'Yor e’tiborsiz, dardiga chora yo‘q — oshiq alam bilan taqdirni qabul qiladi.' },
    ],
    odd: [
      { items: ['Navoiy', 'Lutfiy', 'Ogahiy', 'Petrarka'], answer: 3, why: 'Qolganlari tuyuq yozgan turkiy shoirlar.' },
      { items: ['ashk', 'kanora', 'shumora', 'Rosinant'], answer: 3, why: 'Qolganlari g‘azal lug‘atidan.' },
      { items: ['butmagan', 'qanot', 'yoqila', 'ohista'], answer: 3, why: 'Qolganlari tuyuq qofiyalari.' },
    ],
    debate: [
      { claim: 'Narsaga (choyga) g‘azal bag‘ishlash g‘azal janrini pasaytiradi.', pro: 'G‘azal ishq va falsafa uchun.', con: 'Ogahiy janr imkoniyatini kengaytirdi.' },
      { claim: 'Tuyuq eng qiyin janr.', pro: 'Omonim topish katta mahorat talab qiladi.', con: 'G‘azal va doston kattaroq mehnat talab qiladi.' },
    ],
    creative: [
      { task: 'Sevimli milliy taomingizga 2 misrali madh yozing.', time: 120 },
      { task: '«ot» yoki «yoz» omonimi bilan tuyuq yozib ko‘ring.', time: 180 },
      { task: 'Sinfdoshingizga «Navro‘z bo‘lsun» uslubida bir misrali tilak yozing.', time: 60 },
    ],
  },

  /* ===================== 39. Ayollar ijodi ===================== */
  {
    id: 'ad10-shoiralar',
    source: 'III chorak • 39-dars • 164–167-betlar',
    title: 'O‘zbek mumtoz adabiyotida ayollar. Qo‘qon adabiy muhiti. O‘zbek shoiralari',
    short: 'Umarxon va Nodira davri, Uvaysiy, Nodira, Dilshodi Barno, Anbar Otin she’rlaridagi asosiy mavzular',
    theme: { emoji: '🌸', grad: 'from-pink-900 via-rose-600 to-amber-300', border: 'border-rose-200', tag: 'Qo‘qon adabiy muhiti • XIX asr' },
    lesson: [
      {
        title: 'Qo‘qon adabiy muhiti',
        emoji: '🏛️',
        text: 'XIX asr boshida Umarxon va uning rafiqasi Nodirabegim davri Qo‘qon adabiy muhitining «oltin davri» bo‘ldi. Islohotlar, madrasa, karvonsaroy va qog‘oz korxonalari, tarjima va xattotlik rivojlandi.',
        cards: [
          { e: '👑', t: 'Umarxon', d: 'Amiriy taxallusi bilan she’r yozgan, shoir va xattotlarga homiylik qilgan.' },
          { e: '🌹', t: 'Nodira', d: 'Shoira va xon rafiqasi; hukmdorni adolat va shafqatga chaqirgan.' },
          { e: '📚', t: 'Muhammad Alixon', d: 'Umarxonning o‘g‘li; ijod ahliga rahnamolik qilgan.' },
          { e: '✍️', t: 'Shoirlar', d: 'Gulxaniy, Maxmur, Fazliy, Amiriy va boshqalar.' },
        ],
      },
      {
        title: 'Nodira: adolat haqida',
        emoji: '⚖️',
        poem: {
          lines: [
            'Fuqaro holig‘a gar boqmasa har shoh, anga',
            'Hashmat-u saltanat-u raf’at-u shon barcha abas.',
            'Shoh uldurki, raiyatga tarahhum qilsa,',
            'Yo‘q esa qoidayi amn-u omon barcha abas.',
          ],
          author: 'Nodira',
        },
        reveal: [{ q: 'Nodira kimni haqiqiy shoh deydi?', a: 'Xalqqa rahm-shafqat qiladigan hukmdorni; aks holda hashamat va shon — behuda («abas»).' }],
      },
      {
        title: 'Uvaysiy va Dilshodi Barno',
        emoji: '💔',
        poem: {
          lines: [
            'Zamona kulfatidin bu ko‘ngil dog‘ o‘ldi, dog‘ o‘ldi,',
            'Bu charxi bemuruvvatdin ko‘ngil dog‘ o‘ldi, dog‘ o‘ldi.',
          ],
          author: 'Jahon otin Uvaysiy',
        },
        text: 'Dilshodi Barno she’rlarida og‘ir ijtimoiy turmush va qonli urushlar aks etadi; u urushni shohlarni vasvasaga solib, qon ichishga ishtaha uyg‘otuvchi kuch sifatida tasvirlaydi.',
      },
      {
        title: 'Ona va ayol qismati',
        emoji: '👩‍👧',
        poem: {
          lines: [
            'Bu kun, ey do‘stlar, farzandi jononimni sog‘indim,',
            'Gado bo‘lsam ne ayb, ul shohi davronimni sog‘indim.',
          ],
          author: 'Uvaysiy, «Sog‘indim»',
        },
        cards: [
          { e: '🍎', t: 'Uvaysiy chistoni', d: '«Anor»: gumbaz ichidagi bag‘ri qon qizlar — erki bo‘g‘ilgan ayollar timsoli.' },
          { e: '🥁', t: 'Dilshodi Barno', d: 'Qizlarni daf chalib, «osoyish zamon»ni chorlashga da’vat etadi.' },
        ],
        reveal: [{ q: 'Chiston nima?', a: 'She’riy topishmoq; Navoiydan keyin bu janrda eng ko‘p va yaxshi yozganlardan biri — Uvaysiy.' }],
      },
      {
        title: 'Shoiralar ijodi mavzulari',
        emoji: '🗂️',
        list: [
          'ishq, sadoqat, vafo, visol va hijron',
          'zamon adolatsizligi va urushlar tanqidi',
          'ona va farzand munosabati',
          'ayolning erki va qismati',
          'e’tiqod va ilohiyot',
        ],
        mission: { t: 'Loyiha (darslik)', d: 'Kichik guruhlarda Sharq va G‘arb ayol ijodkorlaridan birini tanlab, o‘xshash va farqli jihatlar haqida 3 fikrli reja tuzing.', sec: 600 },
      },
    ],
    pairs: [
      ['Amiriy', 'Umarxon taxallusi'],
      ['Nodira', 'Umarxonning rafiqasi'],
      ['Uvaysiy', 'Jahon otin'],
      ['«Sog‘indim»', 'Uvaysiyning farzandiga atalgan g‘azali'],
      ['«Anor»', 'Uvaysiy chistoni'],
      ['chiston', 'she’riy topishmoq'],
      ['abas', 'behuda'],
      ['Dilshodi Barno', '«osoyish zamon»ni chorlagan shoira'],
    ],
    quiz: [
      { q: 'Qo‘qon adabiy muhitining «oltin davri» kim bilan bog‘liq?', options: ['Umarxon va Nodira', 'Olloqulixon', 'Husayn Boyqaro', 'Muhammad Rahimxon'], answer: 0 },
      { q: 'Umarxonning taxallusi?', options: ['Amiriy', 'Foniy', 'Ogahiy', 'Munis'], answer: 0 },
      { q: '«Anor» chistoni muallifi?', options: ['Uvaysiy', 'Nodira', 'Dilshodi Barno', 'Anbar Otin'], answer: 0 },
      { q: 'Chiston nima?', options: ['she’riy topishmoq', 'qasida', 'ruboiy', 'doston'], answer: 0 },
      { q: '«abas» so‘zining ma’nosi?', options: ['behuda', 'adolat', 'baxt', 'xalq'], answer: 0 },
      { q: '«Sog‘indim» g‘azali kimga atalgan?', options: ['farzandiga', 'xonga', 'yorga', 'vataniga'], answer: 0 },
      { q: 'Nodira qanday shohni haqiqiy deydi?', options: ['xalqqa rahm qiladigan', 'boy', 'kuchli qo‘shinli', 'ko‘p yer bosgan'], answer: 0 },
    ],
    sort: {
      categories: ['Uvaysiy', 'Nodira'],
      items: [
        { text: '«Anor» chistoni', cat: 0 }, { text: 'Umarxonning rafiqasi', cat: 1 },
        { text: '«Sog‘indim» g‘azali', cat: 0 }, { text: 'shohni adolatga chaqirish', cat: 1 },
        { text: 'Jahon otin', cat: 0 }, { text: 'saroy malikasi', cat: 1 },
        { text: '«dog‘ o‘ldi» radifi', cat: 0 }, { text: '«abas» radifi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Qo‘qon xonligida adabiyot nega rivojlangan?', a: 'Islohotlar, iqtisodiy yuksalish, xonlarning o‘zi ijodkor bo‘lib homiylik qilgani.' },
      { q: 'Shoiralar ijodidagi ijtimoiy motiv?', a: 'Zamon adolatsizligi, urushlar, xalq kulfati, ayollar erkining bo‘g‘ilishi.' },
      { q: 'Uvaysiy «Anor»da nimani ifodalaydi?', a: 'Hurligidan ayrilgan, bag‘ri qon ayollar qismatini.' },
      { q: 'Dilshodi Barno qizlarni nimaga chaqiradi?', a: 'Osoyishta zamonni chorlashga, yurtni ta’riflashga.' },
      { q: 'Nega bu shoiralar ijodini jasorat deyish mumkin?', a: 'Ayol erki cheklangan davrda zamon va hukmdorlarni tanqid qilganlar.' },
    ],
    odd: [
      { items: ['Nodira', 'Uvaysiy', 'Dilshodi Barno', 'Ogahiy'], answer: 3, why: 'Ogahiy — Xorazm shoiri, erkak ijodkor.' },
      { items: ['Gulxaniy', 'Maxmur', 'Fazliy', 'Munis'], answer: 3, why: 'Munis — Xorazm adabiy muhitidan.' },
      { items: ['chiston', 'g‘azal', 'muxammas', 'roman'], answer: 3, why: 'Roman mumtoz lirik janr emas.' },
    ],
    debate: [
      { claim: 'Og‘ir ijtimoiy muhit shoiralarni mashhur qilgan.', pro: 'Dard samimiy she’r tug‘diradi.', con: 'Iste’dod har qanday sharoitda ham ochiladi.' },
      { claim: 'Saroy shoirasi xalq dardini to‘liq his qila olmaydi.', pro: 'U hashamatda yashagan.', con: 'Nodira she’rlari xalq dardiga befarq emas.' },
    ],
    creative: [
      { task: 'Uvaysiy uslubida bitta narsa (masalan, qalam, olma) haqida 2 misrali chiston yozing.', time: 150 },
      { task: 'Nodira tilidan bugungi rahbarga bir gaplik maslahat yozing.', time: 60 },
      { task: 'Onangizni sog‘inish haqida bir misra yozing.', time: 60 },
    ],
  },

  /* ===================== 40. Anbar Otin ===================== */
  {
    id: 'ad10-anbar-otin',
    source: 'III chorak • 40-dars • 168–175-betlar',
    title: 'Anbar Otin. «Risolayi falsafayi siyohon». Muallif haqida. Asardan parchalar',
    short: 'Anbar Otin hayoti, «Qarolar falsafasi haqida risola» tuzilishi, ikkinchi fasl — onalar va ayollar qismati',
    theme: { emoji: '🖤', grad: 'from-zinc-900 via-stone-700 to-amber-400', border: 'border-stone-200', tag: 'Anbar Otin (1870–1906)' },
    lesson: [
      {
        title: 'Muallif haqida',
        emoji: '👩‍🏫',
        facts: [
          { n: '1870', l: 'tug‘ilgan' },
          { n: 'Qo‘qon', l: 'yashagan shahar' },
          { n: '1906', l: 'vafot etgan' },
        ],
        list: [
          'Anbar Otin Farmonqul qizi; ota tomondan Uvaysiyga qarindosh.',
          'Dilshodi Barno maktabida o‘qigan; sakkiz yoshidan Navoiy g‘azallarini sevib o‘rgangan.',
          'Muqimiy, Furqat, Zavqiy bilan tanish bo‘lgan; o‘zbek va tojik tillarida yozgan.',
          'Umrining so‘nggi yillarida devon tuzgan; 1966-yilda Tojikistonda «xurufi hijo» uslubidagi kichik to‘plami topilgan.',
        ],
        note: '«Otin» — qizlarga ta’lim-tarbiya bergan ziyoli ayollar maqomi. «Xurufi hijo» — arab alifbosining har bir harfiga bir she’r bag‘ishlash.',
      },
      {
        title: '«Qarolar falsafasi haqida risola»',
        emoji: '📜',
        rule: '«Risolayi falsafayi siyohon» — o‘zbek adabiyotidagi falsafiy-publitsistik yo‘nalishdagi ilk asar: mavjud ijtimoiy hayot va kelajak haqidagi mulohazalar.',
        ruleLabel: 'Asar haqida',
        table: {
          head: ['Fasl', 'Mavzusi'],
          rows: [
            ['1-fasl', 'qaro narsalar, qaro tusli xalqlar (qarolar orazi)'],
            ['2-fasl', 'farqi qarolar — onalar va ayollar taqdiri'],
            ['3-fasl', 'baxti qarolar'],
            ['4-fasl', 'qaro zulmat — zamon tasviri'],
          ],
        },
      },
      {
        title: 'Anbar — qora va xushbo‘y',
        emoji: '🖤',
        text: 'Shoira ismini izohlaydi: anbar tashqi ko‘rinishda tim qora, lekin eng xushbo‘y narsa. «Qarolar» ham tashqaridan qora ko‘rinadi, ammo ichida son-sanoqsiz orzular bor — ularni ko‘z bilan emas, tafakkur bilan ko‘rish kerak.',
        reveal: [
          { q: '«Qarolar» kimlar bo‘lishi mumkin?', a: 'Baxti qaro, ezilgan, haq-huquqidan mahrum odamlar — ayniqsa ayollar.' },
          { q: '«Farqi qaro» nima?', a: 'Soch farqi — ayol boshidagi ayriliq chizig‘i; ya’ni ayollar.' },
        ],
      },
      {
        title: 'Ikkinchi fasl: ona',
        emoji: '🤱',
        text: 'Shoira yozadi: Aflotun va Arastu, Iskandar va Doro, Ibn Sino va Ulug‘bek, Navoiy va Bedil, Nodira va Uvaysiy — barchani ona o‘z qornida ko‘tarib, tug‘ib, ko‘z ochishni, sut emishni, yurishni o‘rgatgan. Bola og‘risa, ona dardni o‘ziga tortib olishga tayyor.',
        poem: {
          lines: [
            'Muhabbat birla sevgil, san, hama farqi qarolarki,',
            'Ayol deb yerga urma, xo‘rlama farqi qarolarni.',
          ],
          author: 'Anbar Otin',
        },
        reveal: [{ q: 'Mashhur shaxslar nomi nima uchun keltiriladi?', a: 'Eng buyuk insonlarni ham ona tarbiyalagan — ayolni xo‘rlash ularning onasini xo‘rlash bilan teng ekanini ko‘rsatish uchun.' }],
      },
      {
        title: 'Ayol obraziga yangi nigoh',
        emoji: '🔎',
        cards: [
          { e: '🚫', t: 'Tanqid', d: 'Shoirlar go‘zallarni jon oluvchi, bevafo, zolim qilib tasvirlashi — ularga «beasos tuhmat».' },
          { e: '💞', t: 'Dalil', d: 'Layli Majnunga, Shirin Farhodga ham shunday oshiq va vafodor edi.' },
          { e: '⛓️', t: 'Haqiqat', d: 'Ayollar ichkarida og‘ir xizmatda, ostonadan chiqish huquqi yo‘q, ko‘chaga eski paranjida kampir qiyofasida chiqishga majbur.' },
          { e: '🌅', t: 'Umid', d: 'Bir kun bu zamonlar afsona bo‘ladi, mazlumalar orzu qilgandan ham yaxshi kun ko‘radi.' },
        ],
        note: 'Tarixiy kontekst: XIX asr oxiri — XX asr boshida Yevropa va AQShda sufrajistlar ayollarga teng siyosiy huquq talab qilgan.',
        mission: { t: 'Juftlikda', d: 'Shoira ilgari surgan 3 asosiy g‘oyani yozing va har biriga bugungi hayotdan bitta misol keltiring.', sec: 420 },
      },
    ],
    pairs: [
      ['Anbar Otin', 'Farmonqul qizi'],
      ['siyohon', 'qarolar'],
      ['farqi qaro', 'ayol'],
      ['otin', 'qizlarga ta’lim bergan ayol'],
      ['xurufi hijo', 'har harfga she’r'],
      ['sufrajistlar', 'ayollar huquqi uchun kurashchilar'],
      ['Dilshodi Barno', 'Anbar Otinning ustozi'],
      ['Uvaysiy', 'Anbar Otinning qarindoshi'],
    ],
    quiz: [
      { q: 'Anbar Otin qaysi shaharda yashagan?', options: ['Qo‘qon', 'Xiva', 'Namangan', 'Buxoro'], answer: 0 },
      { q: '«Risolayi falsafayi siyohon» nechta fasldan iborat?', options: ['to‘rt', 'ikki', 'yetti', 'o‘n'], answer: 0 },
      { q: '«Siyohon» so‘zining ma’nosi?', options: ['qarolar', 'oqlar', 'oshiqlar', 'olimlar'], answer: 0 },
      { q: 'Ikkinchi fasl kimlar haqida?', options: ['onalar va ayollar', 'shohlar', 'olimlar', 'qushlar'], answer: 0 },
      { q: 'Anbar Otin kim maktabida o‘qigan?', options: ['Dilshodi Barno', 'Nodira', 'Uvaysiy', 'Muqimiy'], answer: 0 },
      { q: 'Anbar nimaga o‘xshatiladi?', options: ['qora, lekin xushbo‘y narsaga', 'oq gulga', 'oltin tangaga', 'yulduzga'], answer: 0 },
      { q: 'Risola qanday yo‘nalishda yozilgan?', options: ['falsafiy-publitsistik', 'sarguzasht', 'dramatik', 'hajviy'], answer: 0 },
    ],
    sort: {
      categories: ['Anbar Otin hayoti', 'Risola mazmuni'],
      items: [
        { text: 'Qo‘qonda yashagan', cat: 0 }, { text: 'to‘rt fasl', cat: 1 },
        { text: 'Dilshodi Barno shogirdi', cat: 0 }, { text: 'onalar madhi', cat: 1 },
        { text: 'o‘zbek va tojik tilida yozgan', cat: 0 }, { text: 'ayol obraziga tuhmat tanqidi', cat: 1 },
        { text: 'uzoq xastalik', cat: 0 }, { text: 'kelajakka umid', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Risola fasllari', items: ['Qarolar orazi', 'Farqi qarolar', 'Baxti qarolar', 'Qaro zulmat'] },
    ],
    qa: [
      { q: 'Shoira asarni yozish maqsadini qanday bog‘laydi?', a: 'O‘z ismi Anbarga: tashqi qora, ichki xushbo‘y — qarolar ham shunday.' },
      { q: 'Ikkinchi faslda ona qanday ta’riflanadi?', a: 'Buyuk insonlarni tug‘ib tarbiyalagan, bolasining dardini o‘ziga olishga tayyor mehribon zot.' },
      { q: 'Shoira avvalgi adabiyotdagi ayol obraziga nega qarshi?', a: 'Go‘zallarni zolim va bevafo qilib ko‘rsatish ularning yaxshi fazilatlarini inkor etadi.' },
      { q: 'O‘sha davr ayollarining ahvoli?', a: 'Ichkarida og‘ir xizmat, erkin yurish huquqi yo‘q, ko‘chada ozorga duch kelish xavfi.' },
      { q: 'Risolada qanday umid bor?', a: 'Zulm zamonlari afsonaga aylanadi, mazlumalar yaxshi kunlarga yetadi.' },
    ],
    odd: [
      { items: ['qarolar orazi', 'farqi qarolar', 'baxti qarolar', 'Saddi Iskandariy'], answer: 3, why: 'Qolganlari risola fasllari.' },
      { items: ['Muqimiy', 'Furqat', 'Zavqiy', 'Mashrab'], answer: 3, why: 'Qolganlari Anbar Otinning zamondoshlari.' },
      { items: ['Layli', 'Shirin', 'Dulsineya', 'Nodira'], answer: 3, why: 'Nodira — tarixiy shoira, qolganlari adabiy obrazlar.' },
    ],
    debate: [
      { claim: 'Anbar Otin o‘z davridan ancha oldinda edi.', pro: 'Ayollar huquqi haqida ochiq yozgan.', con: 'Bunday g‘oyalar boshqa ma’rifatparvarlarda ham bor edi.' },
      { claim: 'Mumtoz adabiyotdagi «zolim yor» obrazi ayolni kamsitadi.', pro: 'Ayol faqat azob beruvchi sifatida ko‘rsatiladi.', con: 'Bu — tasavvufiy ramz, real ayolga tegishli emas.' },
    ],
    creative: [
      { task: 'O‘z ismingizning ma’nosini Anbar Otin uslubida ijobiy fazilatga bog‘lab izohlang — 2 gap.', time: 120 },
      { task: 'Onangiz yoki buvingiz haqida «farqi qaro»larga hurmat ruhida bir gap yozing.', time: 60 },
      { task: 'Risolaning 5-fasli bo‘lsa, uni «Oq kelajak» deb nomlab, bitta gap yozing.', time: 90 },
    ],
  },
];

const ADABIYOT_10_P5 = [
  /* ===================== 41. Risola matni ===================== */
  {
    id: 'ad10-risola-matn',
    source: 'III chorak • 41-dars • 170–177-betlar',
    title: '«Risolayi falsafayi siyohon». Asar matni bilan ishlash',
    short: 'Risoladagi bashoratlar, «qaro» so‘zining ma’nolari, Layli va Shirin talqini, muhokama va ijodiy ish',
    theme: { emoji: '🔮', grad: 'from-stone-900 via-violet-800 to-amber-400', border: 'border-violet-200', tag: 'Anbar Otin • matn bilan ishlash' },
    lesson: [
      {
        title: 'Kelajak bashorati',
        emoji: '🔮',
        text: 'Risola oxirida Anbar Otin kelajakni bashorat qiladi: mehnat qadrlanadi, ayollar erkin va hurmatda yuradi, ko‘p xotinlik odati tark etiladi, qizlar dunyoviy ilm oladi va el ishida erkaklarga hamfikr, yordamchi bo‘ladi.',
        steps: [
          { e: '🛠️', t: 'Mehnat', d: 'El mehnat ahlini baland rutbada ko‘radi.' },
          { e: '🕊️', t: 'Erkinlik', d: 'Ayollar ozod yuradi, ularga hech kim yomon ko‘z bilan qaramaydi.' },
          { e: '👪', t: 'Oila', d: 'Har er bir xotin bilan farog‘atda yashaydi.' },
          { e: '🎓', t: 'Ilm', d: 'Qizlar dunyoviy ilm olib, obro‘ topadi.' },
        ],
        reveal: [{ q: 'Bu bashoratlar bugun ro‘yobga chiqdimi?', a: 'Ko‘pi ha: qizlar o‘qiydi, ishlaydi, qonun oldida teng. Lekin tenglik uchun harakat hamon davom etmoqda — o‘quvchi fikri.' }],
      },
      {
        title: 'Yangi Layli va Shirinlar',
        emoji: '💞',
        text: 'Shoira yozadi: o‘tmishda Layli ishq yo‘lida jon berdi, Shirin va Farhod g‘animlar jabrida halok bo‘ldi. Kelajak Laylilari el xizmatida obro‘ topadi, yorini majnun qilmay vafodor bo‘ladi; har Farhod mehnati mukofotini olib, visolga yetadi.',
        reveal: [{ q: 'Shoira mashhur obrazlarni nega yangicha talqin qiladi?', a: 'Fojiali ishq o‘rniga mehnat, xizmat va baxtli muhabbatni orzu qiladi: ayol — jamiyatning faol a’zosi.' }],
      },
      {
        title: '«Qaro» so‘zining qatlamlari',
        emoji: '🖤',
        table: {
          head: ['Birikma', 'Ma’nosi'],
          rows: [
            ['qaro baxt', 'baxtsizlik, og‘ir qismat'],
            ['qaro niyat', 'yomon, yovuz niyat'],
            ['farqi qaro', 'qora sochli — ayol'],
            ['qaro zulmat', 'zulm hukmron zamon'],
            ['anbar', 'qora, lekin xushbo‘y — ichki go‘zallik'],
          ],
        },
        note: 'Qora rang ijobiy ma’noda ham kelishi mumkin: darslikka ko‘ra, Qoraxoniylar davlatida qora rang buyuklik ramzi hisoblangan.',
      },
      {
        title: 'Muhokama qilamiz',
        emoji: '💬',
        reveal: [
          { q: 'Anbar Otinning ona haqidagi qarashlari o‘ziga xosligi?', a: 'Ona — buyuk insonlarning tarbiyachisi; uni hurmat qilish butun ayollarni hurmat qilishga aylanadi.' },
          { q: '«Farq» so‘zining yana qanday ma’nosi bor?', a: 'Farqlash, tafovut: ayolni erkakdan «farq»lab kamsitish ham nazarda tutilishi mumkin (taxminiy).' },
          { q: 'Shior qilib olsa bo‘ladigan fikr?', a: 'Masalan: «Ayol deb yerga urma, xo‘rlama» yoki «Onang, singling kabi barcha ayolni hurmat et».' },
        ],
        vs: {
          q: 'Risolaning asosiy kuchi nimada?',
          a: { t: 'Tanqidda', pts: ['Zamon illatlarini ochadi'] },
          b: { t: 'Umidda', pts: ['Yorug‘ kelajakka ishonch'] },
        },
      },
      {
        title: 'Ijodiy ish',
        emoji: '🎨',
        text: 'Anbar Otin og‘ir xastalikda yotgan yillarida ham umidini uzmagan. «Hayot falsafasi»ni ranglar orqali ifodalash — risolaning asosiy usuli.',
        mission: { t: 'Ranglar falsafasi', d: 'O‘z hayotingizdagi uch bosqichni (o‘tmish, bugun, kelajak) uch rang bilan ifodalang va har birini bir gapda izohlang.', sec: 480 },
      },
    ],
    pairs: [
      ['qaro baxt', 'og‘ir qismat'],
      ['farqi qaro', 'ayol'],
      ['qaro zulmat', 'zulm zamoni'],
      ['rutba', 'unvon, martaba'],
      ['yovar', 'yordamchi, do‘st'],
      ['obshor', 'serob'],
      ['g‘oratgar', 'talonchi'],
      ['munodiy', 'nido beruvchi'],
    ],
    quiz: [
      { q: 'Shoira kelajakda kim qadrlanadi deydi?', options: ['mehnat ahli', 'boylar', 'amaldorlar', 'savdogarlar'], answer: 0 },
      { q: 'Kelajakda qizlar nima oladi?', options: ['dunyoviy ilm', 'faqat sep', 'saroy unvoni', 'paranji'], answer: 0 },
      { q: 'Kelajak Laylilari qayerda obro‘ topadi?', options: ['el xizmatida', 'saroyda', 'bozorda', 'cho‘lda'], answer: 0 },
      { q: '«Farqi qaro» kim?', options: ['ayol', 'qul', 'boy', 'shoh'], answer: 0 },
      { q: 'Qoraxoniylarda qora rang nimaning ramzi bo‘lgan?', options: ['buyuklik', 'motam', 'qo‘rquv', 'kambag‘allik'], answer: 0 },
      { q: '«Obshor» so‘zining ma’nosi?', options: ['serob', 'qurg‘oq', 'qorong‘i', 'sovuq'], answer: 0 },
      { q: 'Kelajakda har Farhod nimaga erishadi?', options: ['mehnat mukofoti va visolga', 'taxtga', 'boylikka', 'shon-shuhratga'], answer: 0 },
    ],
    sort: {
      categories: ['O‘tmish (risolada)', 'Kelajak (bashoratda)'],
      items: [
        { text: 'ayol ichkarida qamalgan', cat: 0 }, { text: 'ayol ozod yuradi', cat: 1 },
        { text: 'Layli ishqda jon beradi', cat: 0 }, { text: 'Layli el xizmatida obro‘ topadi', cat: 1 },
        { text: 'ko‘p xotinlik', cat: 0 }, { text: 'bir oila — bir xotin', cat: 1 },
        { text: 'ilmsizlik', cat: 0 }, { text: 'qizlar dunyoviy ilm oladi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Risoladagi bashoratlarning asosiy g‘oyasi?', a: 'Mehnat, ilm va tenglik asosidagi adolatli jamiyat; ayollarning erkinligi.' },
      { q: 'Shoira Layli va Shirin obrazlarini qanday qayta talqin qiladi?', a: 'Fojiali emas, el xizmatida obro‘ topgan, baxtli muhabbat egalari sifatida.' },
      { q: 'Nega risola o‘z davri uchun jasoratli?', a: 'Ayollar erki cheklangan davrda ularning huquqi va ilmi haqida ochiq yozgan.' },
      { q: '«Qaro» so‘zi qanday ma’nolarda keladi?', a: 'Baxtsizlik, yomon niyat, qora soch (ayol), zulm zamoni; ijobiy — buyuklik, ichki go‘zallik.' },
      { q: 'Shoira hayotidan qanday saboq olish mumkin?', a: 'Og‘ir xastalikda ham umidni yo‘qotmaslik va iroda.' },
    ],
    odd: [
      { items: ['mehnat', 'ilm', 'erkinlik', 'paranji'], answer: 3, why: 'Qolganlari shoira orzu qilgan kelajak belgilari.' },
      { items: ['Layli', 'Shirin', 'Farhod', 'Onegin'], answer: 3, why: 'Onegin — Pushkin qahramoni.' },
      { items: ['qaro baxt', 'qaro niyat', 'qaro zulmat', 'oq tong'], answer: 3, why: 'Qolganlari risoladagi «qaro» birikmalari.' },
    ],
    debate: [
      { claim: 'Anbar Otin bashoratlari to‘liq ro‘yobga chiqqan.', pro: 'Qizlar o‘qiydi, ishlaydi, teng huquqli.', con: 'Hayotda tengsizlik holatlari hali ham uchraydi.' },
      { claim: 'Qora rang faqat salbiy ma’no beradi.', pro: 'Qora kun, qora niyat.', con: 'Anbar, qora ko‘z, qora tuproq — ijobiy.' },
    ],
    creative: [
      { task: 'Risolaga «Beshinchi fasl: …» nomli davom yozing — 2 gap.', time: 120 },
      { task: 'Anbar Otinga bugungi qizlar nomidan bir gaplik javob xati yozing.', time: 90 },
      { task: 'Risoladan bitta fikrni shior qilib, plakat matnini tuzing.', time: 60 },
    ],
  },

  /* ===================== 42. 3-BSB. Maktub ===================== */
  {
    id: 'ad10-bsb-3',
    source: 'III chorak • 42-dars • 3-BSB (50 ball)',
    title: '3-BSB. Loyiha ishi. Ijodkorlarga maktub yozish (50 ball)',
    short: 'O‘rganilgan ijodkorlardan biriga maktub: tuzilishi, mazmun talablari va baholash mezoni',
    theme: { emoji: '💌', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Bo‘lim summativ baholash' },
    lesson: [
      {
        title: 'Vazifa',
        emoji: '💌',
        text: 'III chorakda o‘rganilgan ijodkorlardan biriga — Mashrab, Ogahiy, Nodira, Uvaysiy, Dilshodi Barno yoki Anbar Otinga — maktub yozasiz.',
        facts: [
          { n: '50', l: 'ball — maksimal' },
          { n: '200–250', l: 'so‘z (tavsiya)' },
          { n: '35', l: 'daqiqa' },
        ],
      },
      {
        title: 'Maktub tuzilishi',
        emoji: '✉️',
        steps: [
          { e: '🙏', t: 'Murojaat', d: '«Hurmatli Ogahiy bobo!» kabi samimiy murojaat.' },
          { e: '📖', t: 'Tanishuv', d: 'Qaysi asarini o‘qidingiz, qanday taassurot qoldirdi?' },
          { e: '🔍', t: 'Tahlil', d: 'Bir bayt yoki parchani keltirib, uning ma’nosi va san’atini izohlang.' },
          { e: '🌍', t: 'Bugun bilan bog‘lash', d: 'Ijodkor g‘oyasi bugun qanday ahamiyatga ega? Bugungi hayot haqida unga nima aytgan bo‘lardingiz?' },
          { e: '❓', t: 'Savol va tilak', d: 'Ijodkorga bitta savol va minnatdorlik.' },
        ],
      },
      {
        title: 'Foydali iboralar',
        emoji: '🧰',
        cards: [
          { e: '🌸', t: 'Murojaat', d: 'Muhtaram shoira…, Aziz ustoz…' },
          { e: '💭', t: 'Taassurot', d: 'G‘azalingizni o‘qib, …ni his qildim' },
          { e: '🔗', t: 'Bog‘lash', d: 'Sizning davringizda … edi, bugun esa …' },
          { e: '🏁', t: 'Yakun', d: 'Hurmat bilan, … sinf o‘quvchisi …' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Maktub shakli va murojaat odobi', '8'],
            ['Asarni bilish va undan dalil', '12'],
            ['Bayt yoki parcha tahlili', '10'],
            ['Bugun bilan bog‘lash va shaxsiy fikr', '10'],
            ['Imlo, tinish belgilari va uslub', '10'],
            ['Jami', '50'],
          ],
        },
        mission: { t: 'Maktub', d: 'Ijodkorni tanlab, reja tuzing (3 daqiqa) va maktubni yozing.', sec: 2100 },
      },
    ],
    pairs: [
      ['murojaat', 'maktub boshi'],
      ['tahlil', 'bayt ma’nosi va san’ati'],
      ['bog‘lash', 'g‘oyaning bugungi ahamiyati'],
      ['yakun', 'minnatdorlik va imzo'],
      ['Mashrab', '«O‘rtar»'],
      ['Ogahiy', '«Ohista-ohista»'],
      ['Anbar Otin', '«Risolayi falsafayi siyohon»'],
      ['Uvaysiy', '«Sog‘indim»'],
    ],
    quiz: [
      { q: 'Maktub nima bilan boshlanadi?', options: ['murojaat bilan', 'xulosa bilan', 'savol bilan', 'imzo bilan'], answer: 0 },
      { q: '3-BSB necha ball?', options: ['50', '40', '20', '100'], answer: 0 },
      { q: 'Maktubda dalil sifatida nima keltiriladi?', options: ['asardan bayt yoki parcha', 'reklama', 'sanalar ro‘yxati', 'hech narsa'], answer: 0 },
      { q: '«Ohista-ohista» g‘azali kimniki?', options: ['Ogahiy', 'Mashrab', 'Muqimiy', 'Nodira'], answer: 0 },
      { q: 'Maktub qanday tugaydi?', options: ['minnatdorlik va imzo bilan', 'murojaat bilan', 'test bilan', 'jadval bilan'], answer: 0 },
      { q: 'Eng ko‘p ball nimaga beriladi?', options: ['asardan dalilga', 'hajmga', 'qog‘oz rangiga', 'sarlavhaga'], answer: 0 },
      { q: 'Ijodkorga maktubda nima so‘rash mumkin?', options: ['ijodi haqida savol', 'pul', 'baho', 'manzil'], answer: 0 },
    ],
    sort: {
      categories: ['Maktubga mos', 'Mos emas'],
      items: [
        { text: 'samimiy murojaat', cat: 0 }, { text: 'qo‘pol ohang', cat: 1 },
        { text: 'bayt va uning izohi', cat: 0 }, { text: 'tarjimai holni ko‘chirish', cat: 1 },
        { text: 'bugun bilan bog‘lash', cat: 0 }, { text: 'mavzudan chetga chiqish', cat: 1 },
        { text: 'ijodkorga savol', cat: 0 }, { text: 'dalilsiz maqtov', cat: 1 },
      ],
    },
    qa: [
      { q: 'Maktubning besh qismi?', a: 'Murojaat, tanishuv, tahlil, bugun bilan bog‘lash, savol va tilak.' },
      { q: 'Nega ijodkorga «bugun» haqida yozish kerak?', a: 'Asar g‘oyasining hozirgi ahamiyatini ko‘rsatish uchun.' },
      { q: 'Tahlilda nima bo‘lishi kerak?', a: 'Bayt mazmuni, badiiy san’at va uning g‘oyaga xizmati.' },
      { q: 'Maktub ohangi qanday bo‘lishi kerak?', a: 'Samimiy, hurmatli va shaxsiy.' },
      { q: 'Qanday xatodan qochish kerak?', a: 'Darslikdagi tarjimai holni ko‘chirish, dalilsiz maqtov.' },
    ],
    odd: [
      { items: ['murojaat', 'tahlil', 'yakun', 'mundarija'], answer: 3, why: 'Qolganlari maktub qismlari.' },
      { items: ['Mashrab', 'Ogahiy', 'Anbar Otin', 'Servantes'], answer: 3, why: 'Servantes II chorakda o‘rganilgan.' },
      { items: ['samimiy', 'hurmatli', 'shaxsiy', 'qo‘pol'], answer: 3, why: 'Qolganlari maktub ohangiga mos.' },
    ],
    debate: [
      { claim: 'Mumtoz shoirga maktub yozish — eng yaxshi tahlil usuli.', pro: 'O‘quvchi asar bilan shaxsiy suhbatga kirishadi.', con: 'Rasmiy tahlil aniqroq ko‘nikma beradi.' },
      { claim: 'Maktubda tanqidiy fikr ham bo‘lishi kerak.', pro: 'Samimiy fikr baho emas, haqiqat.', con: 'Buyuk ijodkorga hurmat birinchi o‘rinda.' },
    ],
    creative: [
      { task: 'Tanlagan ijodkoringizga bir gaplik murojaat yozing.', time: 60 },
      { task: 'Maktubingiz uchun bitta bayt tanlab, uni bir gapda izohlang.', time: 120 },
      { task: 'Ijodkorga beradigan savolingizni yozing.', time: 60 },
    ],
  },

  /* ===================== 43. XIX–XX asr boshlari ===================== */
  {
    id: 'ad10-xix-xx',
    source: 'III chorak • 43-dars • 178–183-betlar',
    title: 'XIX asr ikkinchi yarmi – XX asr boshlari o‘zbek adabiyoti. Umumlashtiruvchi kirish darsi',
    short: 'Mustamlaka davri, ma’rifatparvarlik, ijtimoiy tanqid, ozodlik g‘oyasi, hajviyot va sayohatnoma janri',
    theme: { emoji: '📰', grad: 'from-slate-900 via-teal-700 to-amber-400', border: 'border-teal-200', tag: 'Adabiyot tarixi • 1850–1910' },
    lesson: [
      {
        title: 'Davr manzarasi',
        emoji: '🗺️',
        text: 'Rossiya imperiyasining Turkistonni bosib olishi, Yevropa madaniyati ta’siri va milliy ozodlik harakatlari adabiyotda yangi yo‘nalishning tug‘ilishiga turtki berdi. Muqimiy, Furqat, Zavqiy, Komil Xorazmiy, Avaz O‘tar kabi xalq orasidan chiqqan ziyolilar bu adabiyotni yaratdilar.',
        cards: [
          { e: '📚', t: 'Ma’rifatparvarlik', d: 'Ilm — taraqqiyot kaliti.' },
          { e: '⚖️', t: 'Ijtimoiy tanqid', d: 'Zulm, adolatsizlik, kambag‘allik.' },
          { e: '🕊️', t: 'Vatan va ozodlik', d: 'Erk, tenglik, hurriyat.' },
          { e: '😄', t: 'Hajviyot', d: 'Satira va yumor.' },
        ],
      },
      {
        title: 'Ma’rifatga chaqiriq',
        emoji: '📚',
        poem: {
          lines: [
            'Jahon bast-u kushodi — ilm birla!',
            'Nadur dilni murodi — ilm birla!',
          ],
          author: 'Furqat',
        },
        reveal: [{ q: 'Avaz O‘tar maktab haqida nima deydi?', a: '«Ochinglar, millati vayronni obod etgusi maktab» — maktab vayron millatni obod qiladi.' }],
        list: [
          'Furqat: «Gimnaziya», «Ilm xosiyati», «Vistavka xususida».',
          'Avaz O‘tar: «Maktab», «Til».',
        ],
      },
      {
        title: 'Zamon dardi',
        emoji: '💔',
        poem: {
          lines: [
            'Zolim falak bisotida ozor muncha ko‘p!',
            'Inson sharafli nomida xor muncha ko‘p!',
          ],
          author: 'Zavqiy',
        },
        list: [
          'Muqimiy: «Hapalak qishlog‘i to‘g‘risinda», «Maskovchi boy ta’rifida», «Tanobchilar».',
          'Avaz O‘tar: «Xalq», «Amaldorlarga», «Ulamolarga xitob».',
          'Zavqiy: «Qahatchilar», «Qarz», «Ajab zamonadur».',
        ],
      },
      {
        title: 'Hurriyat orzusi',
        emoji: '🕊️',
        poem: {
          lines: [
            'Sayding qo‘ya ber, sayyod, sayyora ekan mendek,',
            'Ol domini bo‘ynidin, bechora ekan mendek.',
          ],
          author: 'Furqat',
        },
        reveal: [
          { q: 'Furqat ovchidan nimani so‘raydi?', a: 'Tutgan ohusini qo‘yib yuborishni: u ham o‘zi kabi bechora, sarson — bu erk orzusining ramzi.' },
          { q: 'Avaz O‘tar nimani olqishlaydi?', a: '«Yashasun olamda hurriyat» — hurriyat, birlik va ilm-hunar bilan taraqqiyotni.' },
        ],
      },
      {
        title: 'Yangi janrlar',
        emoji: '🆕',
        cards: [
          { e: '😏', t: 'Hajviyot', d: 'Zavqiy — «Ta’rifi kalish», «Pashshalar»; Muqimiy — «Tanobchilar», «Maskovchi boy ta’rifida».' },
          { e: '🧳', t: 'Sayohatnoma', d: 'Muqimiyning murabba shaklidagi «Sayohatnoma»si — janrning original namunasi.' },
        ],
        rule: 'Bu davr adabiyoti xalqchillik, vatanparvarlik va ma’rifatparvarlik g‘oyalariga tayanib, jadid adabiyotiga zamin yaratdi.',
        ruleLabel: 'Xulosa',
        mission: { t: 'Juftlikda', d: 'Furqat, Zavqiy va Avaz O‘tar baytlaridan qaysi biri mumtoz g‘azaldan eng ko‘p farq qiladi? Ikki dalil bilan asoslang.', sec: 360 },
      },
    ],
    pairs: [
      ['Furqat', '«Ilm xosiyati»'],
      ['Avaz O‘tar', '«Maktab»'],
      ['Zavqiy', '«Pashshalar»'],
      ['Muqimiy', '«Sayohatnoma»'],
      ['ma’rifatparvarlik', 'ilm orqali taraqqiyot'],
      ['hajviyot', 'satira va yumor'],
      ['sayohatnoma', 'sayohat taassurotlari asari'],
      ['sayyod', 'ovchi'],
    ],
    quiz: [
      { q: 'Davrning yetakchi g‘oyaviy yo‘nalishi?', options: ['ma’rifatparvarlik', 'tasavvuf', 'ritsarlik', 'modernizm'], answer: 0 },
      { q: '«Jahon bast-u kushodi — ilm birla!» kimniki?', options: ['Furqat', 'Zavqiy', 'Muqimiy', 'Avaz O‘tar'], answer: 0 },
      { q: '«Maktab» she’ri muallifi?', options: ['Avaz O‘tar', 'Furqat', 'Ogahiy', 'Mashrab'], answer: 0 },
      { q: 'Davrda paydo bo‘lgan yangi janr?', options: ['sayohatnoma', 'g‘azal', 'ruboiy', 'tuyuq'], answer: 0 },
      { q: '«Muncha ko‘p» radifli she’r kimniki?', options: ['Zavqiy', 'Furqat', 'Muqimiy', 'Nodira'], answer: 0 },
      { q: '«Sayding qo‘ya ber, sayyod» qaysi g‘oya ramzi?', options: ['erk orzusi', 'ov zavqi', 'boylik', 'safar'], answer: 0 },
      { q: 'Bu davr adabiyoti qaysi adabiyotga zamin yaratdi?', options: ['jadid adabiyotiga', 'antik adabiyotga', 'romantizmga', 'qadimgi turkiy adabiyotga'], answer: 0 },
    ],
    sort: {
      categories: ['Ma’rifat g‘oyasi', 'Ijtimoiy tanqid'],
      items: [
        { text: '«Ilm xosiyati»', cat: 0 }, { text: '«Tanobchilar»', cat: 1 },
        { text: '«Maktab»', cat: 0 }, { text: '«Qahatchilar»', cat: 1 },
        { text: '«Gimnaziya»', cat: 0 }, { text: '«Amaldorlarga»', cat: 1 },
        { text: '«Til»', cat: 0 }, { text: '«Maskovchi boy ta’rifida»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Yangi adabiyotning tug‘ilishiga nima sabab bo‘ldi?', a: 'Mustamlaka, Yevropa madaniyati ta’siri va milliy ozodlik harakatlari.' },
      { q: 'Ma’rifatparvarlar ilmni nima deb bilgan?', a: 'Taraqqiyot kaliti va ozod turmush asosi.' },
      { q: 'Davr she’rlarining mumtoz she’rdan farqi?', a: 'Aniq ijtimoiy mavzular, real hayot lavhalari, xalq tiliga yaqinlik, publitsistik ohang.' },
      { q: 'Satiraning nishoni kim?', a: 'Amaldorlar, poraxo‘rlar, xasis boylar, nodonlar.' },
      { q: 'Sayohatnomaning o‘ziga xosligi?', a: 'Oddiy xalq hayoti va mustamlaka muammolarining tanqidiy tasviri.' },
    ],
    odd: [
      { items: ['Muqimiy', 'Furqat', 'Zavqiy', 'Mashrab'], answer: 3, why: 'Mashrab XVII asr shoiri.' },
      { items: ['ma’rifat', 'ozodlik', 'vatan', 'ritsarlik'], answer: 3, why: 'Ritsarlik — Yevropa o‘rta asrlari mavzusi.' },
      { items: ['sayohatnoma', 'hajviya', 'muxammas', 'sonet'], answer: 3, why: 'Sonet — Yevropa janri.' },
    ],
    debate: [
      { claim: 'Mustamlaka adabiyotga foyda ham keltirgan.', pro: 'Yangi janr va g‘oyalar paydo bo‘ldi.', con: 'Bu xalq dardi evaziga — zulmni oqlab bo‘lmaydi.' },
      { claim: 'Satira tanqidning eng kuchli shakli.', pro: 'Kulgi illatni fosh qiladi.', con: 'Ochiq publitsistika ta’sirliroq.' },
    ],
    creative: [
      { task: '«Ilm birla» radifi bilan o‘z misrangizni yozing.', time: 90 },
      { task: 'Bugungi bir illat haqida 2 misrali hajviya yozing.', time: 150 },
      { task: 'Avaz O‘tar uslubida maktabga bir gaplik madh yozing.', time: 60 },
    ],
  },

  /* ===================== 44. Muqimiy lirikasi ===================== */
  {
    id: 'ad10-muqimiy',
    source: 'III chorak • 44-dars • 184–186-betlar',
    title: 'Muhammad Aminxo‘ja Muqimiy. Lirika. Hajviyot. «Toleim» va «Navbahor» g‘azallari tahlili',
    short: 'Muqimiy hayoti; «Toleim» — teskari taqdir; «Navbahor» — tabiat tasviridagi ijtimoiy ma’no',
    theme: { emoji: '🌱', grad: 'from-green-900 via-emerald-700 to-lime-300', border: 'border-emerald-200', tag: 'Muqimiy (1850–1903)' },
    lesson: [
      {
        title: 'Muallif haqida',
        emoji: '🧔',
        facts: [
          { n: '1850', l: 'Qo‘qonda tug‘ilgan' },
          { n: '10 yosh', l: 'ilk she’ri' },
          { n: '1903', l: 'vafot etgan' },
        ],
        list: [
          'Novvoy oilasida tug‘ilgan; o‘qimishli onasi aytgan ertak va qo‘shiqlar adabiyotga mehr uyg‘otgan.',
          'Qo‘qon va Buxoro madrasalarida o‘qigan.',
          'Mirzalik, pattachilik kabi ishlarda xalq turmushini yaqindan ko‘rgan.',
          'Muhtojlik va sarsonlikda yashab, og‘ir dardga chalinib, 53 yoshida vafot etgan.',
        ],
        rule: '«Muqimiy» — «muqim», ya’ni «bir joyda doimiy turuvchi» so‘zidan.',
        ruleLabel: 'Taxallus',
      },
      {
        title: '«Toleim»',
        emoji: '🌑',
        poem: {
          lines: [
            'Ohkim, afsus, emas har ishda rahbar toleim,',
            'Vojgundur, imtihon qildimki, aksar toleim.',
            'Ro‘zgorim tiyra, iqbolim zabun, baxtim qaro,',
            'Bo‘lsa ravshan, bormukin tadbiri digar toleim?',
            'Nogahon bersam, Muqimiy, bir musulmong‘a salom,',
            'Daf’atan ikki qulog‘ini qilur kar toleim.',
          ],
          author: 'Muqimiy (g‘azaldan)',
        },
        reveal: [
          { q: 'Lirik qahramon nega toleidan noliydi?', a: 'Taqdiri teskari (vojgun): qancha harakat qilsa ham ishi o‘ngidan kelmaydi.' },
          { q: 'Maqta’dagi achchiq kinoya?', a: 'Salom bersa ham odamlar eshitmaydi — jamiyatda kambag‘al shoirga e’tiborsizlik.' },
        ],
      },
      {
        title: 'Lug‘at',
        emoji: '📖',
        table: {
          head: ['So‘z', 'Ma’nosi'],
          rows: [
            ['vojgun', 'teskari'],
            ['kudurat', 'g‘am, alam'],
            ['mukaddar', 'kirlangan'],
            ['ro‘yigardon', 'yuzi burilgan'],
            ['digar', 'boshqa'],
            ['ahli tamiz', 'aqlli, dono kishilar'],
          ],
        },
      },
      {
        title: '«Navbahor»',
        emoji: '🌷',
        poem: {
          lines: [
            'Navbahor, ochildi gullar, sabza bo‘ldi bog‘lar,',
            'Suhbat aylaylik, kelinglar, jo‘ralar, o‘rtog‘lar.',
            'Hayfkim, ahli tamiz ushbu mahalda xor ekan,',
            'Oldilar har yerda bulbul oshyonin zog‘lar.',
          ],
          author: 'Muqimiy (g‘azaldan)',
        },
        reveal: [
          { q: 'Bulbul va zog‘ kimlarning ramzi?', a: 'Bulbul — dono, iste’dodli kishilar; zog‘ — nodon, munosib bo‘lmagan, lekin hokim bo‘lib olganlar.' },
          { q: 'Tabiat tasviriga nega ijtimoiy ma’no singdirilgan?', a: 'Bahor quvonchi fonida jamiyatdagi adolatsizlik yanada keskin ko‘rinadi — kontrast.' },
        ],
        mission: { t: 'Juftlikda', d: '«Navbahor»dan ikki baytni tanlab, har biridagi tabiat obrazi qanday ijtimoiy ma’no tashishini yozing.', sec: 420 },
      },
    ],
    pairs: [
      ['Muqimiy', 'bir joyda doimiy turuvchi'],
      ['vojgun', 'teskari'],
      ['kudurat', 'g‘am, alam'],
      ['ahli tamiz', 'dono kishilar'],
      ['bulbul', 'iste’dodli inson ramzi'],
      ['zog‘', 'nodon ramzi'],
      ['mirzalik', 'yer o‘lchovchilik'],
      ['ahbob', 'sirdosh do‘stlar'],
    ],
    quiz: [
      { q: 'Muqimiy qayerda tug‘ilgan?', options: ['Qo‘qon', 'Xiva', 'Buxoro', 'Toshkent'], answer: 0 },
      { q: '«Muqim» so‘zining ma’nosi?', options: ['bir joyda doimiy turuvchi', 'sayyoh', 'shoir', 'hajvchi'], answer: 0 },
      { q: '«Vojgun» so‘zining ma’nosi?', options: ['teskari', 'baxtli', 'yorug‘', 'tez'], answer: 0 },
      { q: '«Navbahor»da kim bulbul oshyonini oladi?', options: ['zog‘lar', 'lochinlar', 'kaptarlar', 'tovuslar'], answer: 0 },
      { q: 'Muqimiy qaysi madrasalarda o‘qigan?', options: ['Qo‘qon va Buxoro', 'Xiva va Urganch', 'Samarqand va Toshkent', 'Qashqar'], answer: 0 },
      { q: 'Muqimiy necha yoshida vafot etgan?', options: ['53', '40', '70', '35'], answer: 0 },
      { q: '«Toleim» g‘azalining kayfiyati?', options: ['taqdirdan shikoyat', 'bahor quvonchi', 'madhiya', 'hajv'], answer: 0 },
    ],
    sort: {
      categories: ['«Toleim»', '«Navbahor»'],
      items: [
        { text: 'vojgun tole', cat: 0 }, { text: 'ochilgan gullar', cat: 1 },
        { text: 'baxtim qaro', cat: 0 }, { text: 'jo‘ralar, o‘rtoqlar', cat: 1 },
        { text: 'qulog‘i kar', cat: 0 }, { text: 'bulbul oshyoni', cat: 1 },
        { text: 'zangi g‘am', cat: 0 }, { text: 'zog‘lar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Muqimiyni adabiyotga nima yaqinlashtirgan?', a: 'Onasining ertak, naql va qo‘shiqlari.' },
      { q: 'Mirzalik ishi ijodiga qanday ta’sir qilgan?', a: 'Qishloqlarning ayanchli ahvoli va xalq turmushini yaqindan ko‘rib, asarlarida aks ettirgan.' },
      { q: '«Toleim» g‘azalining asosiy g‘oyasi?', a: 'Jamiyatda halol, iste’dodli kishining ishi o‘ngidan kelmaydi — taqdirdan shikoyat orqali zamon tanqidi.' },
      { q: '«Navbahor»da qanday kontrast bor?', a: 'Go‘zal bahor va dono kishilarning xorligi, zog‘larning bulbul o‘rnini egallashi.' },
      { q: 'Muqimiy qanday janrlarda yozgan?', a: 'G‘azal, murabba, muxammas, hajviya, sayohatnoma.' },
    ],
    odd: [
      { items: ['vojgun', 'kudurat', 'mukaddar', 'feruz'], answer: 3, why: 'Feruz — «baxtli»; qolganlari «Toleim» lug‘atidan.' },
      { items: ['bulbul', 'zog‘', 'gul', 'Rosinant'], answer: 3, why: 'Qolganlari «Navbahor» obrazlari.' },
      { items: ['Qo‘qon', 'Buxoro', 'mirzalik', 'Xiva'], answer: 3, why: 'Xiva Muqimiy hayotida tilga olinmaydi.' },
    ],
    debate: [
      { claim: 'Taqdirdan nolish — zaiflik belgisi.', pro: 'Harakat qilish kerak.', con: 'Muqimiy nolishi orqali zamonni tanqid qiladi.' },
      { claim: 'Tabiat lirikasiga ijtimoiy fikr qo‘shilsa, she’r boyiydi.', pro: 'Ikki qatlamli ma’no paydo bo‘ladi.', con: 'Sof tabiat go‘zalligi yo‘qoladi.' },
    ],
    creative: [
      { task: 'Bugungi hayotdan «bulbul» va «zog‘» obrazlariga misol keltiring.', time: 90 },
      { task: '«Toleim» radifi bilan bitta optimistik misra yozing.', time: 90 },
      { task: 'Bahor manzarasini 2 gapda, bitta ijtimoiy ishora bilan tasvirlang.', time: 120 },
    ],
  },

  /* ===================== 45. Muqimiy satirasi ===================== */
  {
    id: 'ad10-muqimiy-satira',
    source: 'III chorak • 45-dars • 187–191-betlar',
    title: 'Muqimiy satirasi. «Saylov», «Sayohatnoma». Satira',
    short: '«Saylov» hajviyasi (1892), «Sayohatnoma»dagi amaldorlar va manzaralar, satira tushunchasi',
    theme: { emoji: '😏', grad: 'from-orange-900 via-amber-700 to-yellow-300', border: 'border-amber-200', tag: 'Muqimiy • satira' },
    lesson: [
      {
        title: '«Saylov»',
        emoji: '🗳️',
        text: 'Chor Rossiyasi mingboshi, yuzboshi, qozi kabi mansablarga saylov joriy qildi. She’r oxiridagi «1310-hijriy» sanasidan uning 1892-yilgi saylovga bag‘ishlangani ma’lum.',
        poem: {
          lines: [
            'Teraklar bargidek titrab, jamii qozi — mingboshi',
            'Degoylarkim: «Yuzini teskari qil, ey xudo, saylov».',
            'Agar ming xatmi Qur’on etsalar, qo‘ylar so‘yub arzir,',
            'O‘lumdin qoldi qolganlar, bo‘lib erdi vabo saylov.',
          ],
          author: 'Muqimiy (hajviyadan)',
        },
      },
      {
        title: 'Hajv nishoni',
        emoji: '🎯',
        reveal: [
          { q: 'Nega amaldorlar titraydi?', a: 'Mansabni yo‘qotishdan qo‘rqadi; uni olish uchun qarz-qavola qilib pul sochadi.' },
          { q: 'Saylov nega vaboga o‘xshatiladi?', a: 'Ko‘p kishini xonavayron va gado qildi; omon qolganlar «o‘limdan qolgan»dek quvonadi.' },
          { q: '«Duolari ijobat bo‘ldi» deganda nima nazarda tutilgan?', a: 'Ellikboshilar mingboshi va qozidan pora olishdi — «duo»ning asl ma’nosi pora.' },
          { q: 'Muqimiy saylovning o‘zini tanqid qiladimi?', a: 'Yo‘q, poraxo‘rlik va mansabparastlik bilan buzilgan saylovni; uning sababi — mustamlaka tizimi va amaldorlar axloqi.' },
        ],
      },
      {
        title: '«Sayohatnoma»',
        emoji: '🧳',
        text: 'Qo‘qondan Shohimardonga safar: shoir qishloqlarni birma-bir kezib, ko‘rganini murabba shaklida yozadi.',
        poem: {
          lines: [
            '«Oq yer»din o‘tdim, boylari —',
            'Oliy imorat joylari,',
            'Mehmonsiz o‘tkay oylari,',
            'Kelsa birov nochor ekan.',
          ],
          author: 'Muqimiy',
        },
        table: {
          head: ['Joy', 'Ko‘rgani'],
          rows: [
            ['Qo‘shtegirmon', 'mingboshi Xo‘ja Iso — badkor'],
            ['Roshidon', 'jannatdek bog‘, lekin bo‘lus G‘ozidan yurt norozi'],
            ['Oltiariq', 'sel va yomg‘irda ivigan shoir'],
            ['Oq yer', 'mehmonga qo‘li yopiq boylar, so‘finamo ayyor mingboshi'],
            ['Vodil', 'dilni ochuvchi ko‘chalar, tiniq anhorlar'],
          ],
        },
      },
      {
        title: 'Satira nima?',
        emoji: '📕',
        rule: 'Satira — hayotdagi qusur va jamiyatdagi illatlarni ochiq, ayovsiz, achchiq kulgi orqali tanqid qilish. Unda kinoya usuli yetakchi.',
        ruleLabel: 'Ta’rif',
        steps: [
          { e: '🧙', t: 'Xalq og‘zaki ijodi', d: 'Nasriddin Afandi latifalari.' },
          { e: '🖋️', t: 'Mumtoz davr', d: 'Turdi Farog‘iy, Maxmur, Gulxaniy.' },
          { e: '📰', t: 'XIX–XX asr', d: 'Muqimiy, Zavqiy; keyin Hamza, Qodiriy, G‘afur G‘ulom, Abdulla Qahhor, Said Ahmad.' },
        ],
        mission: { t: 'Guruhlarda', d: '1-guruh: «Sayohatnoma»da shoir obrazi. 2-guruh: amaldorlar fosh etilgan o‘rinlar. 3-guruh: joy nomlari va tabiat manzaralari. Har guruh 3 misol topadi.', sec: 600 },
      },
    ],
    pairs: [
      ['«Saylov»', '1892-yilgi saylov'],
      ['satira', 'achchiq kulgi bilan tanqid'],
      ['kinoya', 'teskari ma’noda gapirish'],
      ['sayohatnoma', 'safar taassurotlari'],
      ['murabba', 'to‘rt misrali bandli she’r'],
      ['Xo‘ja Iso', 'Qo‘shtegirmon mingboshisi'],
      ['bo‘lus', 'volost boshlig‘i'],
      ['guft-u go‘y', 'gap-so‘z'],
    ],
    quiz: [
      { q: '«Saylov» qaysi yilgi saylovga bag‘ishlangan?', options: ['1892', '1850', '1917', '1903'], answer: 0 },
      { q: 'Muqimiy saylovni nimaga o‘xshatadi?', options: ['vaboga', 'bayramga', 'to‘yga', 'bahorga'], answer: 0 },
      { q: 'Amaldorlar nimadek titraydi?', options: ['terak bargidek', 'qushdek', 'suvdek', 'olovdek'], answer: 0 },
      { q: '«Sayohatnoma» qaysi shaklda yozilgan?', options: ['murabba', 'g‘azal', 'ruboiy', 'tuyuq'], answer: 0 },
      { q: 'Safar yo‘nalishi?', options: ['Qo‘qondan Shohimardonga', 'Toshkentdan Samarqandga', 'Xivadan Buxoroga', 'Qo‘qondan Qashqarga'], answer: 0 },
      { q: 'Satirada qaysi usul yetakchi?', options: ['kinoya', 'madh', 'talmeh', 'tashxis'], answer: 0 },
      { q: 'O‘zbek satirasining ilk namunalari qayerda?', options: ['Nasriddin Afandi latifalarida', '«Iliada»da', '«Qutadg‘u bilig»da', 'O‘rxun bitiklarida'], answer: 0 },
    ],
    sort: {
      categories: ['«Saylov»', '«Sayohatnoma»'],
      items: [
        { text: 'qozi va mingboshi titraydi', cat: 0 }, { text: 'Oltiariqda sel', cat: 1 },
        { text: 'qarz-qavola, pora', cat: 0 }, { text: 'Roshidon bog‘i', cat: 1 },
        { text: 'saylov — vabo', cat: 0 }, { text: 'Vodil anhorlari', cat: 1 },
        { text: '1310-hijriy', cat: 0 }, { text: 'Oq yer boylari', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Safar yo‘li (parchada)', items: ['Qo‘shtegirmon', 'O‘ltarma', 'Do‘rmancha', 'Roshidon', 'Oltiariq', 'Oq yer', 'Vodil'] },
    ],
    qa: [
      { q: '«Saylov»da asosiy tanqid nishoni?', a: 'Poraxo‘rlik va mansabparastlik bilan buzilgan saylov va amaldorlar.' },
      { q: 'Muqimiy amaldorlar ismini nega keltiradi?', a: 'Tanqid aniq va ishonchli bo‘lishi, illat egasini fosh qilish uchun.' },
      { q: '«Sayohatnoma»da qanday kayfiyat bor?', a: 'Ham mahzunlik (zulm, qashshoqlik), ham hazil va tabiat go‘zalligidan zavq.' },
      { q: 'Sayohatnoma janrining belgilari?', a: 'Joy nomlari, yo‘l taassurotlari, ko‘rilgan odamlar va hodisalarga munosabat.' },
      { q: 'Satirik obraz qanday tuyg‘u uyg‘otadi?', a: 'Salbiy: nafrat, kulgi, norozilik.' },
    ],
    odd: [
      { items: ['Roshidon', 'Oltiariq', 'Vodil', 'Shom'], answer: 3, why: 'Qolganlari «Sayohatnoma»dagi joylar.' },
      { items: ['Muqimiy', 'Zavqiy', 'Gulxaniy', 'Lutfiy'], answer: 3, why: 'Lutfiy satira bilan tanilmagan.' },
      { items: ['kinoya', 'kulgi', 'fosh etish', 'madh'], answer: 3, why: 'Madh — maqtov, satiraga zid.' },
    ],
    debate: [
      { claim: 'Muqimiy saylovga qarshi bo‘lgan.', pro: 'U saylovni vabo deydi.', con: 'U saylovni emas, uni buzgan poraxo‘rlikni tanqid qiladi.' },
      { claim: 'Bugungi travelog — Muqimiy «Sayohatnoma»sining davomchisi.', pro: 'Ikkalasida ham safar taassuroti.', con: 'Muqimiyda ijtimoiy tanqid kuchli, bloglarda ko‘pincha yo‘q.' },
    ],
    creative: [
      { task: 'Maktabdan uyingizgacha bo‘lgan yo‘l haqida murabba shaklida 4 misrali «sayohatnoma» yozing.', time: 180 },
      { task: 'Bugungi bir illatga satirik sarlavha o‘ylab toping.', time: 60 },
      { task: '«Saylov»dagi bir baytni hozirgi tilda nasriy bayon qiling.', time: 90 },
    ],
  },

  /* ===================== 46. Muqimiy. Loyiha ===================== */
  {
    id: 'ad10-muqimiy-loyiha',
    source: 'III chorak • 46-dars • 190–191-betlar',
    title: 'Guruhlarda ishlaymiz. Loyiha',
    short: 'Muqimiy ijodini SWOT usulida tahlil qilish va zamonaviy sayohatnoma (travelog) bilan qiyoslash',
    theme: { emoji: '🧩', grad: 'from-emerald-900 via-teal-700 to-sky-400', border: 'border-teal-200', tag: 'Muqimiy • loyiha darsi' },
    lesson: [
      {
        title: 'Loyiha g‘oyasi',
        emoji: '💡',
        text: 'Adabiyotshunos G‘ulom Karimov fikricha, Muqimiy ijodi kuchli va zaif tomonlari bilan XIX asr ikkinchi yarmi – XX asr boshlari tarixiy davri yetishtirgan katta adabiy va ijtimoiy hodisa. Bugun uni SWOT usulida tahlil qilamiz.',
      },
      {
        title: 'SWOT jadvali',
        emoji: '🧮',
        cards: [
          { e: '💪', t: 'S — kuchli tomonlar', d: 'Ijodning kuchli jihatlari: xalqchillik, hajv, sayohatnoma.' },
          { e: '🩹', t: 'W — zaif tomonlar', d: 'Ijodning cheklangan jihatlari (guruh o‘zi aniqlaydi).' },
          { e: '🌅', t: 'O — imkoniyatlar', d: 'Davr bergan imkoniyatlar: yangi janrlar, matbuot.' },
          { e: '⚠️', t: 'T — tahdidlar', d: 'Davr muammolari: mustamlaka, qashshoqlik, senzura.' },
        ],
        note: 'Jadvaldagi misollar taxminiy — guruhlar o‘z dalillarini topadi.',
      },
      {
        title: 'Yo‘nalishlar',
        emoji: '👥',
        steps: [
          { e: '1️⃣', t: '1-guruh — S va W', d: 'Muqimiy she’rlaridan kuchli va zaif tomonlarga 2 tadan misol.' },
          { e: '2️⃣', t: '2-guruh — O va T', d: 'Davr Muqimiyga nimalar berdi va nimalarni cheklab qo‘ydi?' },
          { e: '3️⃣', t: '3-guruh — Travelog', d: 'Muqimiy «Sayohatnoma»sini zamonaviy sayohat blogi bilan qiyoslash.' },
        ],
        mission: { t: 'Guruh ishi', d: 'Har guruh A3 varaqda o‘z qismini to‘ldiradi va 2 daqiqada taqdim etadi.', sec: 900 },
      },
      {
        title: 'Travelog va sayohatnoma',
        emoji: '🧳',
        vs: {
          q: 'Qaysi biri xalq hayotini ko‘proq ko‘rsatadi?',
          a: { t: 'Muqimiy sayohatnomasi', pts: ['Amaldorlar tanqidi', 'Qishloq turmushi'] },
          b: { t: 'Zamonaviy blog', pts: ['Foto va video', 'Ko‘proq ko‘ngilochar'] },
        },
        reveal: [{ q: 'Blog va travelog so‘zlarining kelib chiqishi?', a: 'Blog — inglizcha «web log» (internet jurnal), travelog — «travel log» (sayohat jurnali).' }],
      },
      {
        title: 'Baholash (taxminiy)',
        emoji: '📊',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Muqimiy asarlaridan dalil', '4'],
            ['Davr bilan bog‘lash', '3'],
            ['Taqdimot va hamkorlik', '3'],
            ['Jami', '10'],
          ],
        },
      },
    ],
    pairs: [
      ['S', 'kuchli tomonlar'],
      ['W', 'zaif tomonlar'],
      ['O', 'imkoniyatlar'],
      ['T', 'tahdidlar'],
      ['travelog', 'sayohat jurnali'],
      ['blog', 'internet jurnal'],
      ['G‘ulom Karimov', 'Muqimiyni katta hodisa degan olim'],
      ['sayohatnoma', 'Muqimiy boshlab bergan janr'],
    ],
    quiz: [
      { q: 'SWOTdagi «S» nimani bildiradi?', options: ['kuchli tomonlar', 'tahdidlar', 'imkoniyatlar', 'zaif tomonlar'], answer: 0 },
      { q: 'SWOTdagi «T» nimani bildiradi?', options: ['tahdidlar', 'kuchli tomonlar', 'maqsad', 'vaqt'], answer: 0 },
      { q: '«Travelog» nima?', options: ['sayohat jurnali', 'darslik', 'lug‘at', 'xarita'], answer: 0 },
      { q: 'Muqimiy uchun davrning tahdidi?', options: ['mustamlaka va qashshoqlik', 'ko‘p kitob', 'tinchlik', 'boylik'], answer: 0 },
      { q: 'Muqimiy qaysi janrni boshlab bergan?', options: ['sayohatnoma', 'roman', 'sonet', 'xokku'], answer: 0 },
      { q: 'SWOTdagi «O» nimani bildiradi?', options: ['imkoniyatlar', 'zaif tomonlar', 'tahdidlar', 'natija'], answer: 0 },
      { q: '«Blog» qaysi birikmadan olingan?', options: ['web log', 'big log', 'book log', 'black log'], answer: 0 },
    ],
    sort: {
      categories: ['Muqimiy ijodining kuchi (taxminiy)', 'Davr tahdidi'],
      items: [
        { text: 'xalqchil til', cat: 0 }, { text: 'mustamlaka zulmi', cat: 1 },
        { text: 'o‘tkir hajv', cat: 0 }, { text: 'muhtojlik', cat: 1 },
        { text: 'yangi janr', cat: 0 }, { text: 'poraxo‘r amaldorlar', cat: 1 },
        { text: 'real hayot lavhalari', cat: 0 }, { text: 'og‘ir xastalik', cat: 1 },
      ],
    },
    qa: [
      { q: 'SWOT usuli nima?', a: 'Kuchli va zaif tomonlar, imkoniyat va tahdidlarni tahlil qilish usuli.' },
      { q: 'Muqimiy ijodiga davr qanday imkoniyat bergan?', a: 'Yangi mavzular, sayohatnoma va hajviyaning rivoji, xalq hayotini ko‘rish imkoni.' },
      { q: 'Davr qanday cheklovlar qo‘ygan?', a: 'Mustamlaka zulmi, qashshoqlik, ochiq fikr aytish xavfi (taxminiy).' },
      { q: 'Sayohatnoma va travelog o‘xshashligi?', a: 'Ikkalasi ham sayohat taassurotlari va ko‘rilgan joylar haqida.' },
      { q: 'Farqi?', a: 'Muqimiyda ijtimoiy tanqid kuchli va she’riy shakl; blogda foto-video, ko‘pincha ko‘ngilochar maqsad.' },
    ],
    odd: [
      { items: ['S', 'W', 'O', 'X'], answer: 3, why: 'SWOT harflari: S, W, O, T.' },
      { items: ['blog', 'travelog', 'vlog', 'g‘azal'], answer: 3, why: 'Qolganlari internetdagi jurnal turlari.' },
      { items: ['Muqimiy', 'Zavqiy', 'Furqat', 'Pushkin'], answer: 3, why: 'Pushkin — rus shoiri.' },
    ],
    debate: [
      { claim: 'Buyuk ijodkorning zaif tomonini izlash noto‘g‘ri.', pro: 'Bu hurmatsizlik.', con: 'Xolis tahlil ijodni chuqurroq tushunishga yordam beradi.' },
      { claim: 'Muqimiy bugun yashasa, bloger bo‘lardi.', pro: 'U sayohat va kuzatishni yaxshi ko‘rgan.', con: 'U shoir — she’riy shaklni tanlardi.' },
    ],
    creative: [
      { task: 'O‘zingiz uchun mini-SWOT tuzing: har bandga bittadan so‘z.', time: 120 },
      { task: 'Muqimiy uslubida bitta joyni tasvirlovchi 2 misrali travelog yozing.', time: 120 },
      { task: 'Muqimiy ijodiga bir so‘zli ta’rif bering va izohlang.', time: 60 },
    ],
  },

  /* ===================== 47. XVII–XIX asrlar jahon adabiyoti ===================== */
  {
    id: 'ad10-xvii-xix-jahon',
    source: 'III chorak • 47-dars • 192–197-betlar',
    title: 'XVII–XIX asrlar jahon adabiyoti. Umumlashtiruvchi kirish darsi',
    short: 'Ma’rifatparvarlik davri, «Faust», romantizm va realizmning xususiyatlari va vakillari',
    theme: { emoji: '🎻', grad: 'from-indigo-900 via-blue-700 to-rose-400', border: 'border-blue-200', tag: 'Jahon adabiyoti • XVII–XIX asrlar' },
    lesson: [
      {
        title: 'Davr manzarasi',
        emoji: '🗺️',
        text: 'XVII asrda feodalizm inqirozga yuz tutdi, kapitalistik munosabatlar shakllandi. Urushlar bilan birga ilm-fan yutuqlari inson tasavvurini o‘zgartirdi. «Ozodlik, tenglik, birodarlik» shiori bilan Buyuk fransuz inqilobi (XVIII asr oxiri) shaxs erkiga yangicha munosabatni shakllantirdi.',
      },
      {
        title: 'Ma’rifat davri (XVII–XVIII asrlar)',
        emoji: '💡',
        rule: 'Bu davr ijodkorlari inson tafakkuriga ishonib, tarbiya va kamolot orqali jamiyatni o‘zgartirish g‘oyasini ilgari surdi.',
        ruleLabel: 'G‘oya',
        table: {
          head: ['Asar', 'Muallif', 'Mazmuni'],
          rows: [
            ['«Robinzon Kruzo»', 'Daniyel Defo', 'kimsasiz oroldagi insonning yaratuvchanligi'],
            ['«Emil, ya’ni tarbiya haqida»', 'Jan Jak Russo', 'tug‘ma fazilatlarni saqlash'],
            ['«Gulliverning sayohatlari»', 'Jonatan Svift', 'satirik-fantastik roman'],
            ['«Dumbul boyvachcha»', 'Denis Fonvizin', 'komediya'],
            ['«Faust»', 'Gyote', 'professor Faust va Mefistofel garovi'],
          ],
        },
      },
      {
        title: 'Romantizm',
        emoji: '🌊',
        list: [
          'inson shaxsi, kechinmasi va erkini oliy qadriyat deb bilish;',
          'o‘tmishni ulug‘lash — real voqelikdan qochish vositasi;',
          'tabiatni erkin va ideal dunyo sifatida ulug‘lash;',
          'murakkab, ziddiyatli, kuchli tuyg‘uli, ko‘pincha yolg‘iz qahramon.',
        ],
        cards: [
          { e: '🎭', t: 'Vakillari', d: 'Bayron, Leopardi, Hayne, Mitskevich, Lermontov, Viktor Gyugo, Vashington Irving.' },
        ],
      },
      {
        title: 'Realizm',
        emoji: '🔎',
        list: [
          'tipik xarakterlarni tipik vaziyatlarda tasvirlash;',
          'hayot har doim go‘zal emas — asar baxtli yakun topmasligi mumkin;',
          'detallar muhim rol o‘ynaydi.',
        ],
        cards: [
          { e: '📚', t: 'Vakillari', d: 'Balzak, Zolya, Dikkens, Tekkerey, Ibsen, Dostoyevskiy, Lev Tolstoy, Chexov, Mark Tven, Jek London.' },
        ],
        reveal: [{ q: 'Tolstoy parchasidagi qaysi detallar voqeani real ko‘rsatadi?', a: 'Kulba hidlari (ter, non, karam), kir ko‘ylak, oriq qo‘llar, loyqa suv, yirtilgan etik.' }],
      },
      {
        title: 'Romantizm va realizm',
        emoji: '⚖️',
        vs: {
          q: 'Sizga qaysi yo‘nalish yaqinroq?',
          a: { t: 'Romantizm', pts: ['Ideal dunyo', 'Kuchli tuyg‘u', 'Yolg‘iz qahramon'] },
          b: { t: 'Realizm', pts: ['Hayot haqiqati', 'Tipik xarakter', 'Detal'] },
        },
        mission: { t: 'Loyiha (darslik)', d: 'Guruhlar XVII–XIX asrlar adabiyotining bitta muhim xususiyatini tanlab, uni shu davr asari misolida 3 fikrda ochib beradi.', sec: 600 },
      },
    ],
    pairs: [
      ['«Robinzon Kruzo»', 'Daniyel Defo'],
      ['«Emil»', 'Jan Jak Russo'],
      ['«Faust»', 'Gyote'],
      ['«Dumbul boyvachcha»', 'Fonvizin'],
      ['romantizm', 'ideal dunyoga intilish'],
      ['realizm', 'hayot haqiqatini tasvirlash'],
      ['tipik xarakter', 'qatlamga xos umumlashma'],
      ['Mefistofel', 'shayton obrazi'],
    ],
    quiz: [
      { q: 'Buyuk fransuz inqilobi shiori?', options: ['Ozodlik, tenglik, birodarlik', 'Ilm — kuch', 'Hammasi vatan uchun', 'Tinchlik va mehnat'], answer: 0 },
      { q: '«Robinzon Kruzo» muallifi?', options: ['Defo', 'Svift', 'Russo', 'Gyote'], answer: 0 },
      { q: 'Faust kim bilan garov o‘ynaydi?', options: ['Mefistofel', 'Gretxen', 'Vagner', 'Prometey'], answer: 0 },
      { q: 'Romantik qahramon ko‘pincha qanday?', options: ['yolg‘iz va isyonkor', 'oddiy va tipik', 'kulgili', 'befarq'], answer: 0 },
      { q: 'Realizmda nima muhim rol o‘ynaydi?', options: ['detallar', 'mo‘jizalar', 'ramzlar', 'qofiya'], answer: 0 },
      { q: 'Realizm vakili?', options: ['Balzak', 'Bayron', 'Mitskevich', 'Leopardi'], answer: 0 },
      { q: 'Romantizm qachon yuzaga keldi?', options: ['XVIII asr oxirida', 'XV asrda', 'XX asrda', 'mil. avv.'], answer: 0 },
    ],
    sort: {
      categories: ['Romantizm', 'Realizm'],
      items: [
        { text: 'ideal dunyo', cat: 0 }, { text: 'tipik xarakter', cat: 1 },
        { text: 'Bayron', cat: 0 }, { text: 'Dikkens', cat: 1 },
        { text: 'o‘tmishni ulug‘lash', cat: 0 }, { text: 'detal', cat: 1 },
        { text: 'Lermontov', cat: 0 }, { text: 'Chexov', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Davrlar tartibi', items: ['Uyg‘onish', 'Ma’rifatparvarlik (XVII–XVIII)', 'Romantizm (XVIII oxiri – XIX boshi)', 'Realizm (XIX o‘rtalari)'] },
    ],
    qa: [
      { q: 'Uyg‘onish va XVII–XVIII asr ijodkorlarining insonga munosabati farqi?', a: 'Uyg‘onish insonni oliy qadriyat deb ulug‘ladi; keyingilar inson va jamiyat ziddiyatiga, tarbiya orqali isloh qilishga e’tibor berdi.' },
      { q: 'Romantizm nega paydo bo‘ldi?', a: 'Inqilob va’dalaridan qoniqmaslik, jamiyatdagi tartibsizlik va taraqqiyot oqibatlaridan norozilik.' },
      { q: 'Realizmning yangi qarashi?', a: 'Hayot har doim baxtli emas — asar fojiali yakun topishi mumkin.' },
      { q: '«Faust»ning mavzusi?', a: 'Yashash mohiyati: bilimidan hafsalasi pir bo‘lgan olimning izlanishi.' },
      { q: 'Svift «Gulliver»da nima qiladi?', a: 'Satira va fantastika orqali davr illatlarini fosh etadi.' },
    ],
    odd: [
      { items: ['Bayron', 'Hayne', 'Lermontov', 'Balzak'], answer: 3, why: 'Balzak — realist.' },
      { items: ['Dikkens', 'Tolstoy', 'Chexov', 'Gyugo'], answer: 3, why: 'Gyugo — romantik.' },
      { items: ['Defo', 'Svift', 'Russo', 'Dante'], answer: 3, why: 'Dante — Uyg‘onish davri boshida.' },
    ],
    debate: [
      { claim: 'Realizm romantizmdan foydaliroq.', pro: 'Hayotni haqqoniy ko‘rsatadi.', con: 'Romantizm orzu va ideal beradi.' },
      { claim: 'Adabiyot jamiyatni o‘zgartira oladi.', pro: 'Ma’rifatparvarlar shunga ishongan.', con: 'Jamiyatni siyosat va iqtisod o‘zgartiradi.' },
    ],
    creative: [
      { task: 'Sinf xonasini romantik uslubda bir gap, realistik uslubda bir gap bilan tasvirlang.', time: 120 },
      { task: 'Robinzon o‘rnida bo‘lsangiz, birinchi kuni nima qilardingiz? 2 gap.', time: 90 },
      { task: 'Bitta realistik detal bilan qahramon portretini chizing.', time: 90 },
    ],
  },

  /* ===================== 48. Pushkin ===================== */
  {
    id: 'ad10-pushkin',
    source: 'III chorak • 48-dars • 198–200-betlar',
    title: 'Aleksandr Pushkin. «Yevgeniy Onegin» she’riy romani. Muallif haqida ma’lumot. Asarning yozilish tarixi',
    short: 'Rus adabiyotining oltin asri, Pushkin hayoti va surgunlari, she’riy roman va uning yaratilishi',
    theme: { emoji: '🪶', grad: 'from-slate-900 via-sky-800 to-amber-300', border: 'border-sky-200', tag: 'Aleksandr Pushkin (1799–1837)' },
    lesson: [
      {
        title: 'Tarixiy davr',
        emoji: '🏛️',
        text: 'Aleksandr I islohotlar boshladi, lekin ularni oxiriga yetkazmadi. Zodagonlar yashirin jamiyatga birlashib, 1825-yilda Nikolay I toj kiyadigan kuni Sankt-Peterburgda qo‘zg‘olon ko‘tardi (dekabristlar). Qo‘zg‘olon bostirildi, Nikolay I qattiq nazorat o‘rnatdi.',
        rule: 'XIX asr — «rus adabiyotining oltin asri»: Pushkin, Lermontov, Gogol, keyin Dostoyevskiy, Tolstoy, Chexov.',
        ruleLabel: 'Bilib oling',
      },
      {
        title: 'Pushkin hayoti',
        emoji: '🧭',
        steps: [
          { e: '👶', t: '1799', d: 'Moskvada zodagon oilada tug‘ildi.' },
          { e: '🏫', t: '1811–1817', d: 'Sarskoye Selo litseyida o‘qidi; ilk she’rlari, umrbod do‘stlar, erkinlik g‘oyalari.' },
          { e: '🚂', t: '1820', d: 'Hajviy she’rlari uchun Rossiya janubiga surgun qilindi.' },
          { e: '🏡', t: '1824', d: 'Xizmatdan bo‘shatilib, Mixaylovskoye qishlog‘iga surgun.' },
          { e: '📰', t: '1826-yildan', d: 'Surgundan qaytdi, «Adabiy gazeta»ga muharrirlik qildi, «Sovremennik» jurnaliga asos soldi.' },
          { e: '🕯️', t: '1837', d: 'Sankt-Peterburgda vafot etdi.' },
        ],
        note: 'Pushkin zamonaviy rus adabiy tilining asoschisi hisoblanadi.',
      },
      {
        title: 'She’riy roman',
        emoji: '📖',
        facts: [
          { n: '1823', l: 'yozila boshlagan' },
          { n: '8 yil', l: 'ustida ishlagan' },
          { n: '1825', l: 'dekabristlar qo‘zg‘oloni' },
        ],
        text: 'Pushkin romanni janubga surgun paytida boshladi. Bu yillarda jamiyat o‘zgardi: Napoleon ustidan g‘alabadan keyingi ko‘tarinkilik o‘rnini qo‘zg‘olondan keyingi taqiq va qatag‘onlar egalladi. Shoir maktubida bu shunchaki roman emas, she’riy roman ekanini va farq kattaligini ta’kidlagan.',
        reveal: [{ q: 'Muqaddimada shoir asarini qanday ta’riflaydi (mazmuni)?', a: 'Kulgi va qayg‘u aralash, xalqona va mukammal, ba’zan dag‘al «alvon daftar»; yoshlik yillari, bedor tunlar va yurak faryodlari mevasi.' }],
      },
      {
        title: 'O‘zbek tilida',
        emoji: '🌐',
        text: 'Asar ikki marta o‘zbekchaga o‘girilgan: 1936-yilda Oybek va 1988-yilda Mirzo Kenjabek tomonidan. Darslikda Mirzo Kenjabek tarjimasi berilgan.',
        vs: {
          q: 'She’riy roman — bu ko‘proq…',
          a: { t: 'She’r', pts: ['Ohang va qofiya', 'Lirik chekinishlar'] },
          b: { t: 'Roman', pts: ['Syujet va qahramonlar', 'Jamiyat manzarasi'] },
        },
        mission: { t: 'Juftlikda', d: 'She’riy roman nasriy romandan nimasi bilan farq qiladi? 3 ta farqni yozing.', sec: 300 },
      },
    ],
    pairs: [
      ['Pushkin', '«Yevgeniy Onegin»'],
      ['Sarskoye Selo', 'Pushkin o‘qigan litsey'],
      ['dekabristlar', '1825-yilgi qo‘zg‘olon ishtirokchilari'],
      ['Mixaylovskoye', 'Pushkin surgun qilingan qishloq'],
      ['«Sovremennik»', 'Pushkin asos solgan jurnal'],
      ['Oybek', '1936-yilgi tarjima'],
      ['Mirzo Kenjabek', '1988-yilgi tarjima'],
      ['oltin asr', 'XIX asr rus adabiyoti'],
    ],
    quiz: [
      { q: 'Pushkin qachon tug‘ilgan?', options: ['1799', '1837', '1825', '1811'], answer: 0 },
      { q: 'Pushkin qayerda o‘qigan?', options: ['Sarskoye Selo litseyida', 'Moskva universitetida', 'Parijda', 'Germaniyada'], answer: 0 },
      { q: 'Dekabristlar qo‘zg‘oloni qachon bo‘lgan?', options: ['1825', '1799', '1837', '1812'], answer: 0 },
      { q: 'Roman qachon yozila boshlagan?', options: ['1823', '1811', '1837', '1850'], answer: 0 },
      { q: 'Pushkin roman ustida necha yil ishlagan?', options: ['sakkiz', 'bir', 'yigirma', 'uch'], answer: 0 },
      { q: 'Romanni birinchi bo‘lib o‘zbekchaga kim tarjima qilgan?', options: ['Oybek', 'Mirzo Kenjabek', 'Cho‘lpon', 'Erkin Vohidov'], answer: 0 },
      { q: 'Pushkin asos solgan jurnal?', options: ['«Sovremennik»', '«Oyina»', '«Tong»', '«Adabiy gazeta»'], answer: 0 },
    ],
    sort: {
      categories: ['Pushkin hayoti', 'Roman tarixi'],
      items: [
        { text: 'litseyda o‘qish', cat: 0 }, { text: '1823-yilda boshlangan', cat: 1 },
        { text: 'janubga surgun', cat: 0 }, { text: '8 yil yozilgan', cat: 1 },
        { text: 'Mixaylovskoye', cat: 0 }, { text: '«alvon daftar»', cat: 1 },
        { text: '«Sovremennik»', cat: 0 }, { text: 'Mirzo Kenjabek tarjimasi', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Pushkin hayoti', items: ['Moskvada tug‘ildi', 'Litseyga kirdi', 'Janubga surgun qilindi', 'Mixaylovskoyega surgun', 'Surgundan qaytdi', 'Sankt-Peterburgda vafot etdi'] },
    ],
    qa: [
      { q: 'Litsey Pushkinga nima berdi?', a: 'Ilk she’riy e’tirof, umrbod do‘stlar va erkinlik g‘oyalari.' },
      { q: 'Pushkin nega surgun qilingan?', a: 'Davlat arboblari va imperatorni hajv qilgan she’rlari, siyosatga zid qarashlari uchun.' },
      { q: 'Jamiyatdagi o‘zgarishlar romanga qanday ta’sir qilgan?', a: 'Ko‘tarinkilikdan taqiq va qatag‘onlarga o‘tish asar ohangida aks etgan.' },
      { q: '«Oltin asr» vakillari?', a: 'Pushkin, Lermontov, Gogol, Dostoyevskiy, Tolstoy, Chexov.' },
      { q: 'Pushkin merosi nimalardan iborat?', a: 'She’rlar, she’riy ertaklar, dostonlar, nasriy va dramatik asarlar.' },
    ],
    odd: [
      { items: ['Pushkin', 'Lermontov', 'Gogol', 'Gyote'], answer: 3, why: 'Gyote — nemis adibi.' },
      { items: ['1799', '1825', '1837', '1547'], answer: 3, why: '1547 — Servantes tug‘ilgan yil.' },
      { items: ['Oybek', 'Mirzo Kenjabek', 'tarjima', 'Rosinant'], answer: 3, why: 'Qolganlari romanning o‘zbekcha tarjimasiga oid.' },
    ],
    debate: [
      { claim: 'Surgun Pushkin ijodiga foyda keltirgan.', pro: 'Yangi taassurot va yolg‘izlikda ijod.', con: 'Erkinlik cheklovi har qanday ijodkorga zarar.' },
      { claim: 'She’riy roman o‘qish nasrdan qiyinroq.', pro: 'She’r zich, tarjimada qiyin.', con: 'Ohang voqeani yodda saqlashga yordam beradi.' },
    ],
    creative: [
      { task: 'Pushkinga litsey do‘sti sifatida 2 gaplik xat yozing.', time: 90 },
      { task: '«Alvon daftar» iborasini o‘z kundaligingizga nom qilib, uni bir gapda izohlang.', time: 60 },
      { task: 'Romanning birinchi sahifasi uchun muqova g‘oyasini tasvirlang.', time: 90 },
    ],
  },

  /* ===================== 49. Onegin. 1–3 fasllar ===================== */
  {
    id: 'ad10-onegin-1',
    source: 'III chorak • 49-dars • 201–212-betlar',
    title: '«Yevgeniy Onegin» she’riy romandan parchalar. Asar matni bilan ishlash. Muhokama qilish',
    short: 'Birinchi–uchinchi fasllar: Oneginning peterburgcha hayoti va «xafaqonlik», Lenskiy, Olga va Tatyana, Tatyana maktubi',
    theme: { emoji: '✉️', grad: 'from-sky-900 via-indigo-700 to-rose-300', border: 'border-indigo-200', tag: '«Yevgeniy Onegin» • 1–3 fasllar' },
    lesson: [
      {
        title: 'Birinchi fasl: Onegin',
        emoji: '🎩',
        text: 'Roman Oneginning kasal amakisi oldiga borayotgandagi kinoyali o‘ylari bilan boshlanadi: bemor yonida o‘tirib, dori tutib, uning qachon o‘lishini kutish — tuban nayrang. Keyin muallif Oneginning Peterburgdagi bir kunini batafsil tasvirlaydi: bal, teatr, restoran, moda, uydagi zeb-ziynat.',
        reveal: [
          { q: 'Muallif nega bir kunni batafsil tasvirlaydi?', a: 'Zodagon yoshning bo‘sh, takrorlanuvchi, ma’nosiz hayotini ko‘rsatish uchun.' },
          { q: 'Epigraf mazmuni?', a: 'Ham yashashga oshiqadi, ham his etishga shoshadi — Oneginning shoshqin, lekin bo‘sh hayoti.' },
        ],
      },
      {
        title: '«Xafaqonlik»',
        emoji: '😶',
        text: 'Asta-sekin Oneginni «rus xafaqoni» — hamma narsadan zerikish, beparvolik chulg‘ab oladi. Amakisidan meros qolgach, qishloqqa ketadi, lekin u yer ham ikki kunda joniga tegadi.',
        quote: { text: 'Baxtlimidi erkin Onegin?', by: 'Pushkin (M. Kenjabek tarjimasi)' },
        reveal: [{ q: 'Nega qishloq ham Oneginni qutqarmaydi?', a: 'Zerikish tashqi muhitda emas, uning ichida: maqsad va mehnatsiz hayot har joyda bo‘sh.' }],
      },
      {
        title: 'Ikkinchi fasl: yangi tanishlar',
        emoji: '👥',
        cards: [
          { e: '📜', t: 'Vladimir Lenskiy', d: 'Germaniyada o‘qib kelgan romantik shoir yigit, Oneginning qishloqdagi do‘sti.' },
          { e: '🌼', t: 'Olga', d: 'Lenskiyning qallig‘i: quvnoq, sodda, oddiy qiz.' },
          { e: '📖', t: 'Tatyana', d: 'Olganing opasi: jiddiy, o‘ychan, kitobsevar, tabiatga yaqin.' },
        ],
        reveal: [{ q: 'Onegin va Lenskiy qanday do‘stlashadi?', a: 'Bir-biriga mutlaqo qarama-qarshi — sovuq skeptik va qaynoq romantik; muallif ularni muz va olovga o‘xshatgan holda tasvirlaydi (mazmunan).' }],
      },
      {
        title: 'Uchinchi fasl: Tatyana maktubi',
        emoji: '💌',
        text: 'Lenskiy Oneginni Larinlar uyiga olib boradi. Tatyana Oneginni sevib qoladi va o‘sha davr odobiga zid ravishda unga birinchi bo‘lib maktub yozadi; maktubni enagasining nabirasi orqali yuboradi.',
        steps: [
          { e: '🙏', t: 'Boshlanish', d: '«Siz» deb, uyalib murojaat qiladi.' },
          { e: '💭', t: 'E’tirof', d: 'Uni oldindan, tushlarida kutganini yozadi.' },
          { e: '🤲', t: 'Taslimlik', d: 'Taqdirini Oneginga topshiradi.' },
        ],
        reveal: [{ q: 'Maktubda Tatyananing qanday xususiyatlari ko‘rinadi?', a: 'Samimiylik, jasorat, ichki boylik, orzumandlik va o‘ziga xos sodda ishonch.' }],
        mission: { t: 'Juftlikda', d: 'Onegin maktubga qanday javob beradi deb o‘ylaysiz? Bashoratingizni 2 gapda yozing — keyingi darsda tekshiramiz.', sec: 300 },
      },
    ],
    pairs: [
      ['Onegin', 'zerikkan zodagon yigit'],
      ['Lenskiy', 'romantik shoir'],
      ['Olga', 'Lenskiyning qallig‘i'],
      ['Tatyana', 'Olganing opasi'],
      ['xafaqonlik', 'hamma narsadan zerikish'],
      ['meros', 'amakidan qolgan mulk'],
      ['Larinlar', 'Tatyana oilasi'],
      ['enaga', 'Tatyananing sirdoshi'],
    ],
    quiz: [
      { q: 'Roman qaysi lavha bilan boshlanadi?', options: ['Oneginning kasal amakisi oldiga borishi', 'duel', 'bal', 'Tatyana maktubi'], answer: 0 },
      { q: 'Oneginni nima chulg‘ab oladi?', options: ['xafaqonlik', 'sevgi', 'qo‘rquv', 'ochko‘zlik'], answer: 0 },
      { q: 'Lenskiy qayerda o‘qib kelgan?', options: ['Germaniyada', 'Fransiyada', 'Angliyada', 'Moskvada'], answer: 0 },
      { q: 'Tatyananing singlisi?', options: ['Olga', 'Dulsineya', 'Margarita', 'Aldonsa'], answer: 0 },
      { q: 'Kim birinchi bo‘lib maktub yozadi?', options: ['Tatyana', 'Onegin', 'Lenskiy', 'Olga'], answer: 0 },
      { q: 'Maktub kim orqali yuboriladi?', options: ['enagasining nabirasi', 'Lenskiy', 'Olga', 'pochtachi'], answer: 0 },
      { q: 'Qishloq Oneginning joniga necha kunda tegadi?', options: ['ikki kunda', 'bir yilda', 'bir oyda', 'hech qachon'], answer: 0 },
    ],
    sort: {
      categories: ['Onegin', 'Tatyana'],
      items: [
        { text: 'zerikish', cat: 0 }, { text: 'orzumandlik', cat: 1 },
        { text: 'Peterburg ballari', cat: 0 }, { text: 'kitob va tabiat', cat: 1 },
        { text: 'sovuq aql', cat: 0 }, { text: 'samimiy maktub', cat: 1 },
        { text: 'amakidan meros', cat: 0 }, { text: 'enaga bilan suhbat', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Voqealar', items: ['Onegin amakisi oldiga boradi', 'Meros oladi, qishloqqa ko‘chadi', 'Lenskiy bilan do‘stlashadi', 'Larinlar uyiga boradi', 'Tatyana maktub yozadi'] },
    ],
    qa: [
      { q: 'Oneginning amakisi haqidagi o‘ylari uni qanday ko‘rsatadi?', a: 'Kinoyali, sovuq, rasmiyatchilikdan bezgan, biroz xudbin yigit.' },
      { q: 'Pushkin Peterburg zodagonlari hayotini qanday tasvirlaydi?', a: 'Dabdabali, ammo bo‘sh, ma’nosiz va bir xil.' },
      { q: 'Tatyana boshqalardan nimasi bilan farq qiladi?', a: 'O‘ychan, kitobsevar, tabiatga yaqin, yolg‘izlikni yaxshi ko‘radi.' },
      { q: 'Tatyananing maktubi nega jasorat?', a: 'O‘sha davrda qizning birinchi bo‘lib sevgi izhor qilishi odobga zid hisoblangan.' },
      { q: 'Onegin va Lenskiyning farqi?', a: 'Onegin — sovuq skeptik, Lenskiy — qaynoq romantik.' },
    ],
    odd: [
      { items: ['Onegin', 'Lenskiy', 'Tatyana', 'Don Kixot'], answer: 3, why: 'Don Kixot — Servantes qahramoni.' },
      { items: ['bal', 'teatr', 'restoran', 'madrasa'], answer: 3, why: 'Qolganlari Oneginning Peterburgdagi kunidan.' },
      { items: ['Tatyana', 'Olga', 'enaga', 'Penelopa'], answer: 3, why: 'Penelopa «Odisseya»dan.' },
    ],
    debate: [
      { claim: 'Oneginning zerikishiga jamiyat aybdor.', pro: 'Zodagonlar muhiti uni bekorchi qilib qo‘ygan.', con: 'U o‘zi maqsad va mehnat tanlamagan.' },
      { claim: 'Tatyana maktub yozib to‘g‘ri qilgan.', pro: 'Samimiylik — jasorat.', con: 'Shoshilib, kishini yaxshi bilmay qilingan qadam.' },
    ],
    creative: [
      { task: 'Oneginning bir kunini bugungi yoshlar hayotiga ko‘chirib, 3 gapda tasvirlang.', time: 120 },
      { task: 'Tatyana tilidan maktubning birinchi gapini o‘zingiz yozing.', time: 60 },
      { task: '«Xafaqonlik»ka qarshi Oneginga 3 ta maslahat bering.', time: 90 },
    ],
  },

  /* ===================== 50. Onegin. 4, 8 fasllar va takrorlash ===================== */
  {
    id: 'ad10-onegin-2',
    source: 'III chorak • 50-dars • 212–223-betlar',
    title: '«Yevgeniy Onegin» romani. Asar matni bilan ishlash. Takrorlash',
    short: 'To‘rtinchi fasl — Oneginning nasihati; duel va Lenskiy o‘limi; sakkizinchi fasl — rollar almashuvi; «ortiqcha odam»; chorak takrorlash',
    theme: { emoji: '🍂', grad: 'from-zinc-900 via-rose-800 to-amber-300', border: 'border-rose-200', tag: '«Yevgeniy Onegin» • 4–8 fasllar' },
    lesson: [
      {
        title: 'To‘rtinchi fasl: bog‘dagi suhbat',
        emoji: '🌳',
        text: 'Onegin Tatyanani aldashni istamaydi va bog‘da unga nasihat qiladi: oila hayoti ular uchun g‘am bo‘lishiga ishonadi, qizni hissiyotini boshqarishga chaqiradi.',
        reveal: [
          { q: '«Etmoq kerak o‘zni idora» — e’tirozmi yoki ayblov?', a: 'Har ikkisi: Onegin halol bo‘lishga urinadi, lekin sovuq va o‘zidan baland ohangda gapiradi.' },
          { q: 'Oneginning bashorati ro‘yobga chiqdimi?', a: 'O‘quvchi fikri: u qo‘rqqan narsa — o‘z erkini yo‘qotish; oxirida aynan shu erk uni baxtsiz qiladi.' },
        ],
      },
      {
        title: 'Duel',
        emoji: '⚔️',
        text: 'Onegin Lenskiyning jahlini chiqarish uchun Olgaga xushomad qiladi. Lenskiy uni duelga chaqiradi va Onegin qo‘lida halok bo‘ladi. Onegin bu joylardan bosh olib ketadi. Tatyanani badavlat xonadonga turmushga berishadi.',
        rule: 'Duel — ikki kishining or-nomus uchun qurol bilan yakkama-yakka olishuvi.',
        ruleLabel: 'Tushuncha',
      },
      {
        title: 'Sakkizinchi fasl: rollar almashadi',
        emoji: '🔄',
        text: 'Yillar o‘tib Onegin poytaxtga qaytadi va oliy jamiyat ayoliga aylangan Tatyanani ko‘rib, sevib qoladi. Unga bir necha maktub yozadi — javob yo‘q. Oxiri uning oldiga borib, oyog‘iga yiqiladi.',
        table: {
          head: ['', 'Boshida', 'Oxirida'],
          rows: [
            ['Kim sevadi?', 'Tatyana', 'Onegin'],
            ['Kim maktub yozadi?', 'Tatyana', 'Onegin'],
            ['Kim nasihat qiladi?', 'Onegin', 'Tatyana'],
          ],
        },
        quote: { text: 'Unga sodiq qolurman abad', by: 'Tatyana (M. Kenjabek tarjimasi)' },
        reveal: [{ q: 'Tatyananing javobi mazmuni?', a: 'U hamon Oneginni sevadi, lekin boshqaga turmushga chiqqan va eriga sodiq qoladi; Oneginni tinch qo‘yishni so‘raydi.' }],
      },
      {
        title: 'Onegin kim?',
        emoji: '🤔',
        cards: [
          { e: '🖋️', t: 'Belinskiy', d: '«O‘z ixtiyoriga qarshi azob chekuvchi xudbin».' },
          { e: '❄️', t: 'Pisarev', d: 'Tabiatan xudbin, hissiyotga qodir bo‘lmagan shaxs.' },
          { e: '🏚️', t: '«Ortiqcha odam»', d: 'Zodagon oiladan chiqqan, aqlli, lekin jamiyatga foydasi tegmaydigan shaxs (atamani Turgenev 1850-yillarda olib kirgan).' },
        ],
        vs: {
          q: 'Oneginning fojiasiga kim aybdor?',
          a: { t: 'O‘zi', pts: ['Xudbinlik', 'Mas’uliyatdan qochish'] },
          b: { t: 'Jamiyat', pts: ['Bo‘sh zodagon muhiti', 'Maqsadsiz tarbiya'] },
        },
      },
      {
        title: 'Takrorlash',
        emoji: '🔁',
        text: 'Darslikdagi takrorlash topshirig‘i: quyidagi mumtoz baytlarda qaysi san’atlar bor?',
        poem: {
          lines: [
            'Jafo tegdi boshimg‘a Layli-yu, Shirin-u Uzrodin,',
            'Bukun Vomiq ila Majnun-u Farhodimni sog‘indim.',
          ],
          author: 'Uvaysiy',
        },
        reveal: [
          { q: 'Uvaysiy baytidagi san’at?', a: 'Talmeh: mashhur oshiq-ma’shuqlar (Layli–Majnun, Shirin–Farhod, Uzro–Vomiq) ga ishora.' },
          { q: 'Ogahiyning «alifdur ‘jon’ aro qomat» misrasidagi san’at?', a: 'Kitobat: yor qomati «jon» so‘zi o‘rtasidagi «alif» harfiga o‘xshatiladi.' },
        ],
        mission: { t: 'Yozma takrorlash', d: 'XVII–XIX asrlar adabiyotining uch muhim xususiyatini jadvalga yozing va har biriga bitta asardan misol keltiring.', sec: 600 },
      },
    ],
    pairs: [
      ['duel', 'or-nomus uchun olishuv'],
      ['Lenskiy', 'duelda halok bo‘lgan shoir'],
      ['Belinskiy', '«o‘z ixtiyoriga qarshi azob chekuvchi xudbin»'],
      ['Pisarev', '«tabiatan xudbin»'],
      ['Turgenev', '«ortiqcha odam» atamasi'],
      ['ortiqcha odam', 'jamiyatga foydasi tegmaydigan aqlli zodagon'],
      ['talmeh', 'mashhur qahramonlarga ishora'],
      ['kitobat', 'harf shakliga o‘xshatish'],
    ],
    quiz: [
      { q: 'Onegin bog‘da Tatyanaga nima qiladi?', options: ['nasihat qiladi', 'uylanishni taklif qiladi', 'maktub beradi', 'kechirim so‘raydi'], answer: 0 },
      { q: 'Lenskiy nega Oneginni duelga chaqiradi?', options: ['Onegin Olgaga xushomad qilgani uchun', 'qarz uchun', 'meros uchun', 'she’r uchun'], answer: 0 },
      { q: 'Duel natijasi?', options: ['Lenskiy halok bo‘ladi', 'Onegin halok bo‘ladi', 'ikkalasi yarashadi', 'duel bo‘lmaydi'], answer: 0 },
      { q: 'Oxirida kim maktub yozadi?', options: ['Onegin', 'Tatyana', 'Olga', 'Lenskiy'], answer: 0 },
      { q: 'Tatyana oxirida nima qiladi?', options: ['eriga sodiq qoladi', 'Onegin bilan ketadi', 'qishloqqa qaytadi', 'monastirga ketadi'], answer: 0 },
      { q: '«Ortiqcha odam» atamasini kim olib kirgan?', options: ['Turgenev', 'Pushkin', 'Belinskiy', 'Tolstoy'], answer: 0 },
      { q: 'Belinskiy Oneginni qanday atagan?', options: ['o‘z ixtiyoriga qarshi azob chekuvchi xudbin', 'qahramon', 'romantik shoir', 'ideal inson'], answer: 0 },
    ],
    sort: {
      categories: ['Romanning boshi', 'Romanning oxiri'],
      items: [
        { text: 'Tatyana sevadi', cat: 0 }, { text: 'Onegin sevadi', cat: 1 },
        { text: 'Tatyana maktub yozadi', cat: 0 }, { text: 'Onegin maktub yozadi', cat: 1 },
        { text: 'Onegin nasihat qiladi', cat: 0 }, { text: 'Tatyana nasihat qiladi', cat: 1 },
        { text: 'qishloq', cat: 0 }, { text: 'poytaxt', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Roman voqealari', items: ['Tatyana maktub yozadi', 'Onegin bog‘da nasihat qiladi', 'Onegin Olgaga xushomad qiladi', 'Duelda Lenskiy halok bo‘ladi', 'Tatyana turmushga chiqadi', 'Onegin Tatyanani sevib qoladi', 'Tatyana uni rad etadi'] },
    ],
    qa: [
      { q: 'Onegin Tatyananing sevgisini nega rad etdi?', a: 'Erkini yo‘qotishdan qo‘rqdi va oila hayoti ikkalasiga g‘am bo‘ladi deb o‘yladi.' },
      { q: '«Qanday xato, qanday jazo bu!» deganda Onegin nimani nazarda tutadi?', a: 'Erk va orom baxt o‘rnini bosadi deb o‘ylagani va Lenskiy o‘limi kabi xatolarini.' },
      { q: 'Romanda baxtli qahramon bormi?', a: 'O‘quvchi fikri: deyarli yo‘q — Onegin, Tatyana, Lenskiy taqdiri fojiali.' },
      { q: 'Romanning bosh g‘oyasi (N. Komilov fikricha)?', a: 'Insonning tabiiy intilish va his-tuyg‘u erkinligi bilan jamiyat tartiblari orasidagi abadiy ziddiyat.' },
      { q: 'Pushkin bu romanda ko‘proq romantikmi yoki realist?', a: 'Har ikkisi: real jamiyat tasviri va detallar bilan birga lirik, romantik chekinishlar ham bor.' },
    ],
    odd: [
      { items: ['Onegin', 'Tatyana', 'Lenskiy', 'Faust'], answer: 3, why: 'Faust — Gyote asari qahramoni.' },
      { items: ['Belinskiy', 'Pisarev', 'Turgenev', 'Servantes'], answer: 3, why: 'Qolganlari «ortiqcha odam» masalasiga oid rus adiblari.' },
      { items: ['talmeh', 'kitobat', 'tashxis', 'duel'], answer: 3, why: 'Duel — she’riy san’at emas.' },
    ],
    debate: [
      { claim: 'Tatyana Oneginni rad etib to‘g‘ri qildi.', pro: 'Sadoqat va or-nomus.', con: 'O‘zini ham, uni ham baxtsiz qildi.' },
      { claim: 'Bugun ham «ortiqcha odam»lar bor.', pro: 'Imkoniyati bor, lekin maqsadsiz yoshlar uchraydi.', con: 'Bugun har kim o‘ziga yo‘l topa oladi.' },
    ],
    creative: [
      { task: 'Romanni boshqacha yakunlang — 3 gap.', time: 150 },
      { task: 'Tatyananing oxirgi so‘zlariga Onegin nomidan bir gaplik javob yozing.', time: 60 },
      { task: '«Ortiqcha odam» bo‘lmaslik uchun 3 ta tavsiya yozing.', time: 90 },
    ],
  },
];

const ADABIYOT_10_P6 = [
  /* ===================== 51. 3-CHSB ===================== */
  {
    id: 'ad10-chsb-3',
    source: 'III chorak • 51-dars • 3-CHSB (40 ball)',
    title: '3-CHSB (40 ball)',
    short: 'III chorak asarlari bo‘yicha tez takrorlash, ish tuzilmasi va tayyorgarlik o‘yinlari',
    theme: { emoji: '🏁', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'Chorak yakuni — 40 ball',
        emoji: '🏁',
        text: 'Bugun III chorak bo‘yicha yozma ish. Avval tez takrorlash.',
        facts: [
          { n: '40', l: 'ball — maksimal' },
          { n: '6', l: 'ijodkor' },
          { n: '1', l: 'jahon romani' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: 'Tasavvufning to‘rt bosqichi?', a: 'Shariat, tariqat, ma’rifat, haqiqat.' },
          { q: 'Zid tushunchalar san’ati?', a: 'Tazod.' },
          { q: 'Ogahiy devoni?', a: '«Ta’viz ul-oshiqin».' },
          { q: 'Omonim qofiyali to‘rtlik?', a: 'Tuyuq.' },
          { q: '«Anor» chistoni muallifi?', a: 'Uvaysiy.' },
          { q: '«Saylov» qaysi yilga bag‘ishlangan?', a: '1892-yilgi saylovga.' },
          { q: 'Lenskiy qanday halok bo‘ladi?', a: 'Onegin bilan duelda.' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 20 ta savol (har biri 1 ball)', '20'],
            ['2', 'Bayt tahlili: san’atni topish va izohlash', '10'],
            ['3', 'Qisqa javob: Onegin yoki Muqimiy haqida 5–6 gap', '10'],
          ],
        },
      },
      {
        title: 'Muvaffaqiyat sirlari',
        emoji: '🔑',
        cards: [
          { e: '👀', t: 'Diqqat bilan o‘qing', d: 'Savoldagi kalit so‘zni belgilang.' },
          { e: '🎨', t: 'San’atni nomlang', d: 'Tazod, talmeh, tanosub, kitobat, tashxis — misol bilan.' },
          { e: '📚', t: 'Dalil keltiring', d: 'Javobda baytdan so‘z keltiring.' },
          { e: '✅', t: 'Tekshiring', d: 'Oxirgi 3 daqiqani tekshirishga qoldiring.' },
        ],
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling, vaqt boshlandi! Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Mashrab', '«Sig‘mamdur»'],
      ['Ogahiy', '«Choy» g‘azali'],
      ['Nodira', 'Umarxonning rafiqasi'],
      ['Uvaysiy', '«Anor» chistoni'],
      ['Anbar Otin', 'qarolar risolasi'],
      ['Muqimiy', '«Saylov»'],
      ['Furqat', '«Ilm xosiyati»'],
      ['Pushkin', '«Yevgeniy Onegin»'],
    ],
    quiz: [
      { q: 'Mashrab qayerda qatl etilgan?', options: ['Qunduzda', 'Namanganda', 'Qashqarda', 'Buxoroda'], answer: 0 },
      { q: 'Harf shaklini o‘xshatish san’ati?', options: ['kitobat', 'tazod', 'talmeh', 'tanosub'], answer: 0 },
      { q: 'Ogahiy qanday lavozimda ishlagan?', options: ['mirob', 'qozi', 'vazir', 'mingboshi'], answer: 0 },
      { q: 'Qo‘qon adabiy muhitining «oltin davri» kim bilan bog‘liq?', options: ['Umarxon va Nodira', 'Olloqulixon', 'Husayn Boyqaro', 'Faylaqus'], answer: 0 },
      { q: 'Anbar Otin risolasi nechta fasldan iborat?', options: ['to‘rt', 'ikki', 'olti', 'sakkiz'], answer: 0 },
      { q: 'Muqimiy «Sayohatnoma»si qaysi shaklda?', options: ['murabba', 'g‘azal', 'ruboiy', 'masnaviy'], answer: 0 },
      { q: 'Romantizmda tabiat qanday dunyo?', options: ['erkin va ideal', 'dushman', 'befarq', 'xunuk'], answer: 0 },
      { q: 'Pushkin qayerda o‘qigan?', options: ['Sarskoye Selo litseyida', 'Oksfordda', 'Sorbonnada', 'Mir Arabda'], answer: 0 },
      { q: 'Oxirida Tatyana nima qiladi?', options: ['eriga sodiq qoladi', 'Onegin bilan qochadi', 'qishloqqa qaytadi', 'Lenskiyga turmushga chiqadi'], answer: 0 },
      { q: '«Ortiqcha odam» atamasini kim olib kirgan?', options: ['Turgenev', 'Pushkin', 'Gogol', 'Chexov'], answer: 0 },
    ],
    sort: {
      categories: ['O‘zbek adabiyoti', 'Jahon adabiyoti'],
      items: [
        { text: '«O‘rtar»', cat: 0 }, { text: '«Yevgeniy Onegin»', cat: 1 },
        { text: '«Ohista-ohista»', cat: 0 }, { text: '«Faust»', cat: 1 },
        { text: '«Sayohatnoma»', cat: 0 }, { text: '«Robinzon Kruzo»', cat: 1 },
        { text: '«Risolayi falsafayi siyohon»', cat: 0 }, { text: '«Gulliverning sayohatlari»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Majoziy va haqiqiy ishq farqi?', a: 'Majoziy — yaratilganlarga, haqiqiy — Allohga muhabbat.' },
      { q: 'Tuyuqning o‘ziga xosligi?', a: 'To‘rt misra, omonim qofiya, so‘z o‘yini.' },
      { q: 'Shoiralar ijodining asosiy mavzulari?', a: 'Ishq va vafo, zamon adolatsizligi, ona va farzand, ayol erki.' },
      { q: 'Muqimiy satirasining nishoni?', a: 'Poraxo‘r va mansabparast amaldorlar, xasis boylar.' },
      { q: 'Onegin nega «ortiqcha odam»?', a: 'Aqlli va o‘qimishli, lekin maqsadsiz, jamiyatga foydasi tegmaydi.' },
    ],
    odd: [
      { items: ['Mashrab', 'Ogahiy', 'Muqimiy', 'Pushkin'], answer: 3, why: 'Pushkin — rus shoiri.' },
      { items: ['tazod', 'talmeh', 'tanosub', 'murabba'], answer: 3, why: 'Murabba — she’r shakli.' },
      { items: ['Tatyana', 'Olga', 'Lenskiy', 'Nodira'], answer: 3, why: 'Nodira — o‘zbek shoirasi.' },
    ],
    debate: [
      { claim: 'III chorakning eng muhim ijodkori — Mashrab.', pro: 'Uning g‘azallari xalq qo‘shig‘iga aylangan.', con: 'Muqimiy yangi adabiyot asoschilaridan.' },
      { claim: 'Mumtoz she’rni yod olish shart.', pro: 'Til va xotira boyiydi.', con: 'Tushunib tahlil qilish muhimroq.' },
    ],
    creative: [
      { task: 'Chorak asarlaridan biriga bitta test savoli tuzing.', time: 60 },
      { task: 'Eng qiyin san’atni o‘z misolingiz bilan tushuntiring.', time: 90 },
      { task: 'Mashrab, Muqimiy va Pushkindan birini «chorak qahramoni» qilib tanlang va asoslang.', time: 90 },
    ],
  },

  /* ===================== 52. CHSB tahlili ===================== */
  {
    id: 'ad10-chsb-3-tahlil',
    source: 'III chorak • 52-dars • CHSB tahlili',
    title: 'CHSB tahlili',
    short: '3-CHSB natijalari, ko‘p uchragan xatolar, ularni tuzatish va IV chorakka tayyorgarlik',
    theme: { emoji: '🌱', grad: 'from-gray-800 via-emerald-700 to-sky-500', border: 'border-sky-200', tag: 'Xatolar ustida ishlash' },
    lesson: [
      {
        title: 'Xato — o‘sish nuqtasi',
        emoji: '🌱',
        text: 'Natijalarni birga ko‘rib chiqamiz. Maqsad — kim yutqazganini emas, qanday yaxshiroq bo‘lishni topish.',
      },
      {
        title: 'Natijalar xaritasi',
        emoji: '📊',
        text: 'Ustoz sinf natijalarini shu jadvalga to‘ldiradi:',
        table: {
          head: ['Qism', 'Eng yaxshi bajarildi', 'Eng ko‘p xato'],
          rows: [
            ['Test', '…', '…'],
            ['Bayt tahlili', '…', '…'],
            ['Qisqa javob', '…', '…'],
          ],
        },
        note: 'Maslahat: «Natijalar» bo‘limidagi sinf statistikasidan foydalaning.',
      },
      {
        title: 'Ko‘p uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🎨', t: 'San’atlarni adashtirish', d: 'Tazod (zid) va tanosub (ma’nodosh); kitobat va istihroj.' },
          { e: '🔀', t: 'Shoirlarni chalkashtirish', d: '«O‘rtar» — Mashrab, «Ohista-ohista» — Ogahiy, «Toleim» — Muqimiy.' },
          { e: '🌊', t: 'Yo‘nalishlarni aralashtirish', d: 'Romantizm (ideal) va realizm (hayot haqiqati).' },
          { e: '✏️', t: 'Dalilsiz javob', d: 'Onegin haqida fikrni matndan misolsiz yozish.' },
        ],
      },
      {
        title: 'Qanday tuzatamiz?',
        emoji: '🛠️',
        steps: [
          { e: '1️⃣', t: 'Xatoni toping', d: 'Ish varaqangizdagi har bir xatoni doiraga oling.' },
          { e: '2️⃣', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni noto‘g‘ri tushundimmi?' },
          { e: '3️⃣', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga to‘g‘ri javobni yozing.' },
          { e: '4️⃣', t: 'Qoida chiqaring', d: '«Keyingi safar … qilaman» deb bir gap yozing.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Daftaringizda «Xatolar ustida ishlash» sahifasini oching va 4 qadamni bajaring.', sec: 600 },
      },
      {
        title: 'IV chorakka tayyorlanamiz',
        emoji: '🚀',
        text: 'Keyingi chorakda: jadid adabiyoti, Fitrat «Abulfayzxon», XX asr jahon adabiyoti, Remark.',
        vs: {
          q: 'IV chorakda nimaga ko‘proq e’tibor berasiz?',
          a: { t: 'Drama tahlili', pts: ['Obrazlar jadvali', 'Monolog va solilokviy'] },
          b: { t: 'Roman o‘qish', pts: ['Matnni to‘liq o‘qish', 'Qahramonlar yo‘li'] },
        },
      },
    ],
    pairs: [
      ['tazod', 'zid tushunchalar'],
      ['tanosub', 'ma’nodosh tushunchalar'],
      ['kitobat', 'harf shakliga o‘xshatish'],
      ['istihroj', 'harflardan so‘z yasash'],
      ['«O‘rtar»', 'Mashrab'],
      ['«Ohista-ohista»', 'Ogahiy'],
      ['«Toleim»', 'Muqimiy'],
      ['realizm', 'hayot haqiqati'],
    ],
    quiz: [
      { q: '«O‘rtar» g‘azali kimniki?', options: ['Mashrab', 'Ogahiy', 'Muqimiy', 'Furqat'], answer: 0 },
      { q: 'Ma’nodosh tushunchalar san’ati?', options: ['tanosub', 'tazod', 'talmeh', 'tashxis'], answer: 0 },
      { q: 'Harflardan so‘z yasash san’ati?', options: ['istihroj', 'kitobat', 'tazod', 'radif'], answer: 0 },
      { q: 'Realizmning asosiy belgisi?', options: ['hayot haqiqati va detal', 'ideal dunyo', 'mo‘jiza', 'yolg‘iz qahramon'], answer: 0 },
      { q: 'Xato ustida ishlashning oxirgi qadami?', options: ['qoida chiqarish', 'xatoni topish', 'ishni yashirish', 'baho so‘rash'], answer: 0 },
      { q: '«Toleim» g‘azali kimniki?', options: ['Muqimiy', 'Ogahiy', 'Mashrab', 'Nodira'], answer: 0 },
      { q: 'IV chorakda qaysi drama o‘rganiladi?', options: ['«Abulfayzxon»', '«Hamlet»', '«Faust»', '«Shoh Edip»'], answer: 0 },
    ],
    sort: {
      categories: ['Ma’noga asoslangan san’at', 'Harfga asoslangan san’at'],
      items: [
        { text: 'tazod', cat: 0 }, { text: 'kitobat', cat: 1 },
        { text: 'tanosub', cat: 0 }, { text: 'istihroj', cat: 1 },
        { text: 'talmeh', cat: 0 }, { text: '«alif»dek qomat', cat: 1 },
        { text: 'tashxis', cat: 0 }, { text: '«nun» va «sod»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xato ustida ishlashning 4 qadami?', a: 'Xatoni topish, sababini aniqlash, to‘g‘risini yozish, qoida chiqarish.' },
      { q: 'Tazod va tanosubni qanday farqlaymiz?', a: 'Tazodda so‘zlar zid (kun — tun), tanosubda bir mavzuga oid (gul — bulbul).' },
      { q: 'Shoirlarni chalkashtirmaslik uchun nima qilish kerak?', a: '«Shoir — g‘azal radifi» jadvalini tuzish.' },
      { q: 'Qisqa javobda nima bo‘lishi shart?', a: 'Aniq fikr va matndan misol.' },
      { q: 'IV chorakda qaysi asarlar o‘rganiladi?', a: 'Jadid adabiyoti, «Abulfayzxon», XX asr jahon adabiyoti, «G‘arbiy frontda o‘zgarish yo‘q».' },
    ],
    odd: [
      { items: ['xatoni topish', 'sababini aniqlash', 'qoida chiqarish', 'ishni yashirish'], answer: 3, why: 'Qolganlari xato ustida ishlash qadamlari.' },
      { items: ['«O‘rtar»', '«Ohista-ohista»', '«Toleim»', '«Odisseya»'], answer: 3, why: '«Odisseya» — doston, qolganlari g‘azallar.' },
      { items: ['tazod', 'tanosub', 'talmeh', 'duel'], answer: 3, why: 'Duel she’riy san’at emas.' },
    ],
    debate: [
      { claim: 'Xatolarni tahlil qilish yangi mavzudan muhimroq.', pro: 'Xato tuzatilmasa, takrorlanadi.', con: 'Vaqt cheklangan, oldinga yurish kerak.' },
      { claim: 'Baho emas, bilim muhim.', pro: 'Bilim hayotda kerak bo‘ladi.', con: 'Baho — rag‘bat va o‘lchov.' },
    ],
    creative: [
      { task: '«Mening eng foydali xatom» haqida 2 gap yozing.', time: 90 },
      { task: '«Shoir — g‘azal — san’at» jadvalini 5 qatorda tuzing.', time: 120 },
      { task: 'Sinfdoshingiz uchun bitta eslatma-maslahat yozing.', time: 60 },
    ],
  },

  /* ===================== 53. Jadid adabiyoti ===================== */
  {
    id: 'ad10-jadid',
    source: 'IV chorak • 53-dars • 226–229-betlar',
    title: 'XX asr o‘zbek adabiyoti (1910–1930). Jadid adabiyoti',
    short: 'Jadidchilik harakati, ma’rifatdan ozodlikka, yangi janrlar, «Padarkush» va «Turon» teatri, ramziy obrazlar',
    theme: { emoji: '📰', grad: 'from-blue-950 via-indigo-800 to-teal-400', border: 'border-indigo-200', tag: 'Jadid adabiyoti • 1910–1930' },
    lesson: [
      {
        title: 'Ikki muhim jihat',
        emoji: '⚖️',
        cards: [
          { e: '⛓️', t: 'Zulm', d: 'Mustamlaka siyosatidagi adolatsizlik va tengsizlik tufayli parokandalik.' },
          { e: '🌅', t: 'Uyg‘onish', d: 'Behbudiy, Qodiriy, Cho‘lpon, Fitrat kabi ma’rifatparvarlar va ular asarlari ta’sirida xalqning uyg‘onishi.' },
        ],
        rule: 'Jadidchilik — XIX asr oxiri – XX asr boshida iqtisodiy, siyosiy va ma’rifiy tanazzulga javoban vujudga kelgan harakat; ma’rifiy maqsaddan boshlanib, mustaqil davlat barpo etishni maqsad qildi.',
        ruleLabel: 'Tushuncha',
      },
      {
        title: 'Ma’rifatdan ozodlikka',
        emoji: '🧭',
        table: {
          head: ['Ma’rifat mavzusi', 'Erk va ozodlik mavzusi'],
          rows: [
            ['«Padarkush» (Behbudiy)', '«Hind ixtilolchilari» (Fitrat)'],
            ['«Munozara», «Hind sayyohi» (Fitrat)', '«O‘tkan kunlar» (Qodiriy)'],
            ['«Baxtsiz kuyov» (Qodiriy)', '«Kecha va kunduz» (Cho‘lpon)'],
            ['«Do‘xtir Muhammadiyor» (Cho‘lpon)', '—'],
          ],
        },
      },
      {
        title: '«Padarkush»dan',
        emoji: '🎭',
        text: 'Behbudiy dramasidagi asosiy fikr: bizni xonavayron, bevatan va asir qilgan narsa — tarbiyasizlik va jaholat; taraqqiy qilgan xalq ilm bilan taraqqiy qiladi; bu baloning yagona davosi — o‘qimoq va o‘qitmoq.',
        quote: { text: 'Dunyoga taraqqiy qilgan xalq ilm vositasi ila taraqqiy qiladi.', by: 'Mahmudxo‘ja Behbudiy, «Padarkush»' },
        reveal: [{ q: 'Jadidlar islohotni nega ma’rifatdan boshladi?', a: 'Ilmsiz xalq o‘z haqini tanimaydi va ozodlikka erisholmaydi: ma’rifat — ozodlik yo‘lining birinchi qadami.' }],
      },
      {
        title: 'Yangi janrlar va teatr',
        emoji: '🆕',
        list: [
          'Jadidlar o‘zbek adabiyotiga hikoya, drama va roman janrlarining ilk namunalarini olib kirdi.',
          '1913-yil Toshkentda Abdulla Avloniy rahbarligida «Turon» teatri ochildi va faoliyatini «Padarkush» spektakli bilan boshladi.',
          'Behbudiyning «Oyina» jurnali chiqdi.',
        ],
      },
      {
        title: 'Ramz tili',
        emoji: '🔴',
        text: 'Hukmron mafkura tanqidchilari nazorati tufayli jadidlar istiqlol g‘oyasini ochiq aytolmas, uni ramzlarga yashirar edi.',
        poem: {
          lines: [
            'Go‘zal yulduz, Yerimizning eng qadrli tug‘g‘ani,',
            'Nega bizdan qochib muncha uzoqlarg‘a tushibsan?',
          ],
          author: 'Fitrat, «Mirrix yulduziga»',
        },
        reveal: [{ q: 'Mirrix (Mars) nimaning ramzi bo‘lishi mumkin?', a: 'Erkin, xo‘rlik va tubanlik bo‘lmagan uzoq orzu dunyosi — ozodlik.' }],
        mission: { t: 'Juftlikda', d: '«Yangi g‘oyalar», «yangi odam», «yangi avlod» tushunchalarini bir gapdan izohlang.', sec: 300 },
      },
    ],
    pairs: [
      ['«Padarkush»', 'Behbudiy'],
      ['«O‘tkan kunlar»', 'Abdulla Qodiriy'],
      ['«Kecha va kunduz»', 'Cho‘lpon'],
      ['«Hind ixtilolchilari»', 'Fitrat'],
      ['«Oyina»', 'Behbudiy jurnali'],
      ['«Turon»', '1913-yilgi teatr'],
      ['Mirrix', 'Mars yulduzi'],
      ['jadidchilik', 'ma’rifat va ozodlik harakati'],
    ],
    quiz: [
      { q: 'Jadid adabiyoti dastlab qaysi g‘oyani yetakchi qildi?', options: ['ma’rifat', 'tasavvuf', 'ritsarlik', 'modernizm'], answer: 0 },
      { q: '«Padarkush» muallifi?', options: ['Behbudiy', 'Fitrat', 'Qodiriy', 'Avloniy'], answer: 0 },
      { q: '«Turon» teatri qachon ochilgan?', options: ['1913', '1924', '1892', '1938'], answer: 0 },
      { q: '«Turon» teatri qaysi spektakl bilan boshlangan?', options: ['«Padarkush»', '«Abulfayzxon»', '«Hamlet»', '«Baxtsiz kuyov»'], answer: 0 },
      { q: '«Mirrix yulduziga» she’ri muallifi?', options: ['Fitrat', 'Cho‘lpon', 'Avaz O‘tar', 'Furqat'], answer: 0 },
      { q: 'Jadidlar qaysi janrlarni olib kirgan?', options: ['hikoya, drama, roman', 'g‘azal, ruboiy', 'doston, tuyuq', 'qasida, fard'], answer: 0 },
      { q: 'Jadidlar g‘oyalarini nega ramzlarga yashirgan?', options: ['mafkuraviy nazorat tufayli', 'qofiya uchun', 'modaga ergashib', 'tushunarsiz bo‘lsin deb'], answer: 0 },
    ],
    sort: {
      categories: ['Ma’rifat mavzusi', 'Ozodlik mavzusi'],
      items: [
        { text: '«Padarkush»', cat: 0 }, { text: '«Hind ixtilolchilari»', cat: 1 },
        { text: '«Munozara»', cat: 0 }, { text: '«O‘tkan kunlar»', cat: 1 },
        { text: '«Baxtsiz kuyov»', cat: 0 }, { text: '«Kecha va kunduz»', cat: 1 },
        { text: '«Do‘xtir Muhammadiyor»', cat: 0 }, { text: '«Mirrix yulduziga»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Jadidchilik qanday harakat?', a: 'Tanazzulga javoban paydo bo‘lgan ma’rifiy va ijtimoiy-siyosiy harakat; keyin mustaqil davlat barpo etishni maqsad qilgan.' },
      { q: 'Jadid adabiyotining asosiy g‘oyalari?', a: 'Ma’rifat, tengsizlik va zulmdan xalos bo‘lish, mustaqillik, turkiy o‘zlikni anglash.' },
      { q: 'Behbudiy fikricha xalq baxtsizligining sababi?', a: 'Tarbiyasizlik va ilmsizlik.' },
      { q: 'Jadidlar qaysi janrlarning ilk namunalarini yaratgan?', a: 'Hikoya, drama, roman.' },
      { q: 'Ramziy obrazlar nega kerak bo‘lgan?', a: 'Senzura sharoitida istiqlol g‘oyasini yashirin ifodalash uchun.' },
    ],
    odd: [
      { items: ['Behbudiy', 'Fitrat', 'Cho‘lpon', 'Mashrab'], answer: 3, why: 'Mashrab — XVII asr shoiri.' },
      { items: ['hikoya', 'drama', 'roman', 'tuyuq'], answer: 3, why: 'Tuyuq — mumtoz janr.' },
      { items: ['«Padarkush»', '«O‘tkan kunlar»', '«Kecha va kunduz»', '«Saddi Iskandariy»'], answer: 3, why: '«Saddi Iskandariy» — Navoiy dostoni.' },
    ],
    debate: [
      { claim: 'Ozodlik ma’rifatdan boshlanadi.', pro: 'Ilmsiz xalq haqini tanimaydi.', con: 'Siyosiy kurashsiz ma’rifat yetarli emas.' },
      { claim: 'Ramziy til ochiq gapdan ta’sirliroq.', pro: 'O‘quvchini o‘ylashga majbur qiladi.', con: 'Hamma ham ramzni tushunavermaydi.' },
    ],
    creative: [
      { task: 'Bugungi yoshlarga Behbudiy uslubida bir gaplik murojaat yozing.', time: 60 },
      { task: 'Ozodlikni bitta ramz bilan ifodalang va izohlang.', time: 90 },
      { task: '«Turon» teatri uchun yangi spektakl afishasi matnini yozing.', time: 90 },
    ],
  },

  /* ===================== 54. Jadidlar. Loyiha ===================== */
  {
    id: 'ad10-jadid-loyiha',
    source: 'IV chorak • 54-dars • 229-bet',
    title: 'XX asr o‘zbek adabiyoti. Tahlil qiling. Loyiha',
    short: 'Behbudiy, Avloniy yoki Is’hoqxon Ibrat haqida guruh taqdimoti: hayoti, hissasi, g‘oyalari, iqtibos',
    theme: { emoji: '🧭', grad: 'from-indigo-950 via-blue-800 to-amber-300', border: 'border-blue-200', tag: 'Jadidlar • loyiha darsi' },
    lesson: [
      {
        title: 'Loyiha vazifasi',
        emoji: '🗂️',
        text: 'Kichik guruhlarda jadid adabiyotining bitta namoyandasini tanlab, taqdimot tayyorlaymiz.',
        cards: [
          { e: '📰', t: 'Mahmudxo‘ja Behbudiy', d: '«Padarkush» dramasi, «Oyina» jurnali.' },
          { e: '🎭', t: 'Abdulla Avloniy', d: '«Turon» teatri rahbari, ma’rifatparvar pedagog.' },
          { e: '🖨️', t: 'Is’hoqxon Ibrat', d: 'Namanganlik ma’rifatparvar, matbaachi va tilshunos.' },
        ],
        note: 'Faktlarni kutubxona va ishonchli manbalardan tekshiring; darslik bu adiblar hayotini batafsil bermaydi.',
      },
      {
        title: 'Taqdimot rejasi',
        emoji: '🛠️',
        steps: [
          { e: '👤', t: 'Hayoti va faoliyati', d: 'Asosiy sanalar va ishlari.' },
          { e: '📚', t: 'Adabiyotga hissasi', d: 'Qaysi janr yoki sohaga yangilik olib kirdi?' },
          { e: '💡', t: 'Asosiy g‘oyalari', d: 'Va ularning bugungi ahamiyati.' },
          { e: '💬', t: 'Iqtibos', d: 'Qarashini aks ettiruvchi bitta qisqa iqtibos.' },
        ],
        mission: { t: 'Guruh ishi', d: 'A3 varaqqa 4 bo‘limni to‘ldiring va 3 daqiqalik taqdimotga tayyorlaning.', sec: 900 },
      },
      {
        title: 'Tahlil qiling',
        emoji: '🔍',
        reveal: [
          { q: 'Jadidlarning umumiy maqsadi?', a: 'Xalqni ma’rifatli qilish, zulm va tengsizlikdan xalos etish, mustaqillik.' },
          { q: 'Nega ko‘p jadidlar ham adib, ham pedagog, ham noshir bo‘lgan?', a: 'Ma’rifatni yoyish uchun maktab, matbuot, teatr va adabiyot birga kerak edi.' },
          { q: 'Jadidlar g‘oyasining bugungi ahamiyati?', a: 'Ilm, til, milliy o‘zlik va mustaqillik qadri (o‘quvchi fikri).' },
        ],
      },
      {
        title: 'Baholash (taxminiy)',
        emoji: '📊',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Ma’lumotning aniqligi va manbasi', '3'],
            ['G‘oyalar tahlili', '3'],
            ['Bugun bilan bog‘lash', '2'],
            ['Taqdimot va hamkorlik', '2'],
            ['Jami', '10'],
          ],
        },
        vs: {
          q: 'Jadidlarning eng katta xizmati?',
          a: { t: 'Maktab va ta’lim', pts: ['Usuli jadid maktablari'] },
          b: { t: 'Adabiyot va teatr', pts: ['Yangi janrlar', 'Milliy teatr'] },
        },
      },
    ],
    pairs: [
      ['Behbudiy', '«Padarkush»'],
      ['Avloniy', '«Turon» teatri'],
      ['Is’hoqxon Ibrat', 'namanganlik ma’rifatparvar'],
      ['«Oyina»', 'Behbudiy jurnali'],
      ['iqtibos', 'muallif so‘zidan parcha'],
      ['taqdimot', 'guruh ishining ko‘rgazmasi'],
      ['manba', 'ma’lumot olingan joy'],
      ['jadid', 'yangi'],
    ],
    quiz: [
      { q: '«Turon» teatriga kim rahbarlik qilgan?', options: ['Abdulla Avloniy', 'Behbudiy', 'Fitrat', 'Qodiriy'], answer: 0 },
      { q: '«Oyina» jurnali kimniki?', options: ['Behbudiy', 'Ibrat', 'Cho‘lpon', 'Avloniy'], answer: 0 },
      { q: 'Is’hoqxon Ibrat qayerlik?', options: ['Namangan', 'Buxoro', 'Samarqand', 'Xiva'], answer: 0 },
      { q: '«Jadid» so‘zining ma’nosi?', options: ['yangi', 'eski', 'buyuk', 'ozod'], answer: 0 },
      { q: 'Taqdimotda nechta bo‘lim bor?', options: ['to‘rt', 'ikki', 'yetti', 'o‘n'], answer: 0 },
      { q: 'Faktlarni qayerdan tekshirish kerak?', options: ['ishonchli manbalardan', 'mish-mishdan', 'taxmindan', 'reklamadan'], answer: 0 },
      { q: '«Padarkush» qanday asar?', options: ['drama', 'roman', 'g‘azal', 'doston'], answer: 0 },
    ],
    sort: {
      categories: ['Taqdimotga kerak', 'Kerak emas'],
      items: [
        { text: 'asosiy sanalar', cat: 0 }, { text: 'tekshirilmagan mish-mish', cat: 1 },
        { text: 'adabiyotga hissasi', cat: 0 }, { text: 'mavzuga aloqasiz rasm', cat: 1 },
        { text: 'bugungi ahamiyat', cat: 0 }, { text: 'manbasiz raqam', cat: 1 },
        { text: 'qisqa iqtibos', cat: 0 }, { text: 'uzun ko‘chirma', cat: 1 },
      ],
    },
    qa: [
      { q: 'Taqdimotning to‘rt bo‘limi?', a: 'Hayoti va faoliyati, adabiyotga hissasi, asosiy g‘oyalari, iqtibos.' },
      { q: 'Avloniy nimasi bilan mashhur?', a: '«Turon» teatriga rahbarlik qilgan ma’rifatparvar pedagog.' },
      { q: 'Behbudiyning asosiy g‘oyasi?', a: 'Ilmsizlik — baxtsizlik sababi; davosi o‘qish va o‘qitish.' },
      { q: 'Nega manbani ko‘rsatish kerak?', a: 'Ma’lumot ishonchli ekanini isbotlash uchun.' },
      { q: 'Jadidlar g‘oyasi bugun qanday ahamiyatga ega?', a: 'Ta’lim, til va mustaqillik qadrini eslatadi.' },
    ],
    odd: [
      { items: ['Behbudiy', 'Avloniy', 'Ibrat', 'Ogahiy'], answer: 3, why: 'Ogahiy — XIX asr Xorazm shoiri.' },
      { items: ['hayoti', 'hissasi', 'g‘oyalari', 'reklama'], answer: 3, why: 'Qolganlari taqdimot bo‘limlari.' },
      { items: ['maktab', 'matbuot', 'teatr', 'saroy'], answer: 3, why: 'Qolganlari jadidlarning ma’rifat vositalari.' },
    ],
    debate: [
      { claim: 'Jadidlarning eng katta xizmati — maktab.', pro: 'Yangi avlodni tarbiyaladi.', con: 'Adabiyot va teatr xalq ongini tezroq uyg‘otdi.' },
      { claim: 'Tarixiy shaxs haqida internetdagi ma’lumotga ishonsa bo‘ladi.', pro: 'Tez va qulay.', con: 'Manbani tekshirmasdan xato tarqalishi mumkin.' },
    ],
    creative: [
      { task: 'Tanlagan adibingizga bir gaplik «tashrif qog‘ozi» yozing.', time: 60 },
      { task: 'Jadidlar uslubida bugungi maktabga bitta shior o‘ylab toping.', time: 60 },
      { task: 'Taqdimotingiz uchun ta’sirli sarlavha yozing.', time: 60 },
    ],
  },

  /* ===================== 55. Fitrat ===================== */
  {
    id: 'ad10-fitrat',
    source: 'IV chorak • 55-dars • 230–234-betlar',
    title: 'Abdurauf Fitrat. «Abulfayzxon» dramasi. Muallif hayoti va ijodi. Asarning yozilish tarixi',
    short: 'Fitrat hayoti va fojiasi, asarlari, «Abulfayzxon»ning tarixiy asosi, dramatik asar xususiyatlari va o‘qish strategiyalari',
    theme: { emoji: '🎭', grad: 'from-red-950 via-rose-800 to-amber-400', border: 'border-rose-200', tag: 'Abdurauf Fitrat (1886–1938)' },
    lesson: [
      {
        title: 'Fitrat kim?',
        emoji: '🧑‍🏫',
        facts: [
          { n: '1886', l: 'Buxoroda tug‘ilgan' },
          { n: '1924', l: '«Abulfayzxon» chop etilgan' },
          { n: '1938', l: 'qatl etilgan' },
        ],
        poem: {
          lines: ['Men sening uchun tirildim,', 'Sening uchun yasharman,', 'Sening uchun o‘lurman!'],
          author: 'Abdurauf Fitrat',
        },
      },
      {
        title: 'Hayot yo‘li',
        emoji: '🧭',
        steps: [
          { e: '📖', t: 'Mir Arab', d: 'Madrasada o‘qib, Qrim, Qozon, Boku, Istanbul gazetalari orqali jadidchilik g‘oyalari bilan tanishdi.' },
          { e: '🌉', t: 'Istanbul (1909–1913)', d: 'Manbalarga ko‘ra, universitetda o‘qidi, «Buxoro ta’mimi maorif» jamiyatini tuzishda qatnashdi.' },
          { e: '🏫', t: 'Buxoro', d: 'O‘qituvchilik, «Yosh buxoroliklar», «Chig‘atoy gurungi»da faollik.' },
          { e: '🏛️', t: 'Davlat arbobi', d: 'Buxoro Xalq Sovet Respublikasida rahbar lavozimlar, yoshlarni Germaniyaga o‘qishga yuborish.' },
          { e: '🎓', t: 'Professor', d: 'Leningrad, Moskva, Toshkent, Samarqand oliygohlarida ishladi; o‘zbek ziyolilaridan birinchi professor.' },
          { e: '⚖️', t: 'Fojia', d: '1937-yilda «xalq dushmani» sifatida qamalib, 1938-yilda qatl etildi; 1960-yillarda oqlandi.' },
        ],
        note: 'Diqqat: Istanbuldagi jamiyat nomi darslikda to‘liq ko‘rinmaydi; manbalarda «Buxoro ta’mimi maorif» deb keltiriladi — tekshirish kerak.',
      },
      {
        title: 'Asarlari',
        emoji: '📚',
        cards: [
          { e: '🖋️', t: 'She’riyat', d: '«Sayha» (forscha), «Uchqun», «Mening tunim».' },
          { e: '📄', t: 'Hikoyalar', d: '«Qiyomat», «Zahroning imoni», «Oq mozor», «Qiyshiq eshon».' },
          { e: '🎭', t: 'Dramalar', d: '«Hind ixtilolchilari», «Abulfayzxon», «Shaytonning Tangriga isyoni», «Arslon».' },
          { e: '🗞️', t: 'Publitsistika', d: '«Munozara», «Hind sayyohi».' },
          { e: '🔬', t: 'Ilmiy asarlar', d: '«Adabiyot qoidalari», «O‘zbek adabiyoti namunalari», «Aruz haqida».' },
        ],
      },
      {
        title: 'Tarixiy asos',
        emoji: '🏰',
        text: 'Drama XVIII asr o‘rtalarida Buxoroda ashtarxoniylar sulolasi tugab, hokimiyat mang‘itlarga o‘tishi haqida. Ubaydullaxon o‘ldirilgach, ukasi Abulfayzxon taxtga o‘tqaziladi, lekin hokimiyat amirlar qo‘liga o‘tadi. 1740-yilda Eron hukmdori Nodirshoh xonlikni bo‘ysundiradi va mang‘it Muhammad Hakim otaliqni vakil qiladi. Abulfayzxon o‘ldiriladi, 1753-yilda Muhammad Rahim o‘zini amir deb e’lon qiladi.',
        rule: 'Mang‘itlar sulolasi Buxoroni 1920-yilgacha boshqargan; so‘nggi amir Said Olimxon Afg‘onistonga qochgan.',
        ruleLabel: 'Bilib oling',
      },
      {
        title: 'Dramatik asar',
        emoji: '🎬',
        list: [
          'sahnada ijro etish uchun yoziladi;',
          'syujet dialog va harakat orqali rivojlanadi;',
          'ichki kechinmalar monolog va solilokviylarda ochiladi.',
        ],
        cards: [
          { e: '🗣️', t: 'Monolog', d: 'Qahramonning boshqalarga yoki tomoshabinga qaratilgan nutqi.' },
          { e: '🤫', t: 'Solilokviy', d: 'Qahramonning o‘z-o‘ziga nutqi; boshqalar uni eshitmaydi.' },
        ],
        mission: { t: 'Tayyorgarlik', d: 'Daftaringizda jadval chizing: Abulfayzxon, Ibrohimbiy, Hakimbiy, Rahimbiy, Ulfat, Qozi Nizom, Nodirshoh — eng muhim gapi, eng muhim harakati, nimani ko‘rsatadi.', sec: 300 },
      },
    ],
    pairs: [
      ['Fitrat', 'Abdurauf Abdurahim o‘g‘li'],
      ['Mir Arab', 'Fitrat o‘qigan madrasa'],
      ['«Abulfayzxon»', 'tarixiy drama'],
      ['mang‘itlar', 'ashtarxoniylardan keyingi sulola'],
      ['Nodirshoh', 'Eron hukmdori'],
      ['monolog', 'boshqalarga qaratilgan nutq'],
      ['solilokviy', 'o‘z-o‘ziga nutq'],
      ['«Uchqun»', 'Fitrat she’rlar kitobi'],
    ],
    quiz: [
      { q: 'Fitrat qayerda tug‘ilgan?', options: ['Buxoro', 'Toshkent', 'Samarqand', 'Qo‘qon'], answer: 0 },
      { q: '«Abulfayzxon» qachon chop etilgan?', options: ['1924', '1913', '1938', '1886'], answer: 0 },
      { q: 'Fitrat qachon qatl etilgan?', options: ['1938', '1924', '1917', '1960'], answer: 0 },
      { q: 'Drama qaysi sulolalar almashuvi haqida?', options: ['ashtarxoniylardan mang‘itlarga', 'temuriylardan shayboniylarga', 'somoniylardan qoraxoniylarga', 'mang‘itlardan sovetlarga'], answer: 0 },
      { q: 'Nodirshoh Buxoroni qachon bo‘ysundirgan?', options: ['1740', '1753', '1920', '1500'], answer: 0 },
      { q: 'O‘z-o‘ziga qaratilgan nutq?', options: ['solilokviy', 'monolog', 'dialog', 'remarka'], answer: 0 },
      { q: 'Fitrat qaysi sohada birinchi o‘zbek ziyolisi bo‘lgan?', options: ['professor unvonini olishda', 'kino olishda', 'uchuvchilikda', 'savdoda'], answer: 0 },
    ],
    sort: {
      categories: ['Fitrat asarlari', 'Boshqa jadidlar asarlari'],
      items: [
        { text: '«Abulfayzxon»', cat: 0 }, { text: '«Padarkush»', cat: 1 },
        { text: '«Hind ixtilolchilari»', cat: 0 }, { text: '«O‘tkan kunlar»', cat: 1 },
        { text: '«Munozara»', cat: 0 }, { text: '«Kecha va kunduz»', cat: 1 },
        { text: '«Uchqun»', cat: 0 }, { text: '«Baxtsiz kuyov»', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Tarixiy voqealar', items: ['Ubaydullaxon o‘ldiriladi', 'Abulfayzxon taxtga o‘tqaziladi', 'Nodirshoh xonlikni bo‘ysundiradi (1740)', 'Abulfayzxon o‘ldiriladi', 'Muhammad Rahim amir bo‘ladi (1753)'] },
    ],
    qa: [
      { q: 'Fitrat dunyoqarashi nimalar ta’sirida shakllangan?', a: 'Qrim, Qozon, Boku, Istanbul gazeta va jurnallaridagi jadidchilik g‘oyalari.' },
      { q: 'Fitrat taqdiri qanday yakunlangan?', a: '1937-yilda qamalib, 1938-yilda qatl etilgan; 1960-yillarda oqlangan.' },
      { q: 'Nega Fitrat Buxoro tarixiga murojaat qilgan bo‘lishi mumkin?', a: 'O‘tmish orqali bugungi muammolar — taxt uchun qonli kurash, xiyonat, millat inqirozini ko‘rsatish (taxminiy).' },
      { q: 'Dramatik asarning xususiyatlari?', a: 'Sahna uchun yoziladi, syujet dialog va harakatda, kechinmalar monolog va solilokviyda.' },
      { q: 'Monolog va solilokviy farqi?', a: 'Monolog boshqalarga qaratilgan, solilokviy — o‘z-o‘ziga, boshqalar eshitmaydi.' },
    ],
    odd: [
      { items: ['Abulfayzxon', 'Hakimbiy', 'Rahimbiy', 'Onegin'], answer: 3, why: 'Onegin — Pushkin qahramoni.' },
      { items: ['monolog', 'solilokviy', 'dialog', 'radif'], answer: 3, why: 'Radif — she’r unsuri.' },
      { items: ['Buxoro', 'Istanbul', 'Samarqand', 'Madrid'], answer: 3, why: 'Qolganlari Fitrat hayotiga oid shaharlar.' },
    ],
    debate: [
      { claim: 'Tarixiy drama bugungi kun haqida gapiradi.', pro: 'O‘tmish orqali hozirgi muammolar ko‘rsatiladi.', con: 'U faqat tarixiy voqeani tiklaydi.' },
      { claim: 'Adib siyosatdan uzoq turishi kerak.', pro: 'Ijod erkinligi saqlanadi.', con: 'Fitrat kabi xalq taqdiriga befarq bo‘lmaslik kerak.' },
    ],
    creative: [
      { task: 'Fitratning «Sening uchun…» misralaridagi «sen» kim bo‘lishi mumkin? 2 gap.', time: 90 },
      { task: 'Fitratga bugungi o‘quvchi nomidan bir gaplik minnatdorlik yozing.', time: 60 },
      { task: '«Abulfayzxon» spektakli uchun afisha matnini yozing.', time: 90 },
    ],
  },

  /* ===================== 56. Abulfayzxon 1–2 pardalar ===================== */
  {
    id: 'ad10-abulfayz-1',
    source: 'IV chorak • 56-dars • 235–251-betlar',
    title: 'Dramatik asar. «Abulfayzxon» dramasi. Asar matni bilan ishlash',
    short: 'Kimsalar; birinchi parda — Farhod otaliqning qatli, «qon bilan sug‘oriladigan og‘och», xonning qo‘rqinchli tushi; ikkinchi parda — Hakimbiy fitnasi',
    theme: { emoji: '👑', grad: 'from-stone-950 via-red-900 to-amber-500', border: 'border-red-200', tag: '«Abulfayzxon» • 1–2 pardalar' },
    lesson: [
      {
        title: 'Kimsalar',
        emoji: '👥',
        table: {
          head: ['Obraz', 'Kim?'],
          rows: [
            ['Abulfayzxon', 'Buxorodagi o‘zbek xonlarining so‘nggisi'],
            ['Ulfat', 'xonning xo‘jasaroyi (haram boshlig‘i)'],
            ['Qozi Nizom', 'Buxoroning qozikaloni'],
            ['Hakimbiy', 'xonning inog‘i, so‘ng otalig‘i'],
            ['Rahimbiy (Rahim qo‘rchi)', 'Hakimbiyning o‘g‘li'],
            ['Ibrohim inoq', 'so‘ng otaliq'],
            ['Nodirshoh', 'Eron shohi'],
            ['Abdumo‘minxon', 'Abulfayzxonning 15 yashar o‘g‘li'],
          ],
        },
        note: 'Fitrat izohi: 1- va 2-pardalar orasida yetti yil, 3- va 4-pardalar orasida bir yil o‘tadi.',
      },
      {
        title: 'Birinchi parda: qon',
        emoji: '🩸',
        text: 'Xonga Farhod otaliq «nomusimizni ham istamasinlar» degani yetkaziladi. Ulfatning maslahati bilan xon uning boshini keltirishni buyuradi. Qozi Nizom ehtiyotkor e’tiroz bildiradi, lekin xon el boshliqlari unga qul bo‘lmasligini, ular bo‘lmasa tinch xonlik qilishini aytadi.',
        quote: { text: 'Podshohliq qon bilan sug‘orilaturg‘an bir og‘ochdir.', by: 'Ulfat, «Abulfayzxon»' },
        reveal: [{ q: 'Bu gap kimning qarashini ifodalaydi?', a: 'Saroydagi zulm mafkurasini: hokimiyat faqat qon to‘kish bilan saqlanadi, degan qarash. Xon ham uni takrorlaydi.' }],
      },
      {
        title: 'Xon yolg‘iz qolganda',
        emoji: '🌘',
        text: 'Solilokviyda xon tan oladi: akasini, ko‘p do‘stlarini, otadek asragan Farhod otaliqni o‘ldirgan; kechalari uxlay olmaydi, ko‘zini yumsa o‘ldirganlari uni aylanib, qo‘rqitadi. Shunga qaramay «dunyoda bitta dushmanim qolmaguncha qon to‘kaman» deydi.',
        steps: [
          { e: '🎶', t: '«Husayniy»', d: 'Xon tanbur va kamonchada «Husayniy» kuyini eshitib uxlaydi.' },
          { e: '👻', t: 'Tush', d: 'O‘ldirilgan akasi, bo‘g‘ilgan ayol, Farhod otaliqning boshi bilan yigit xayoli unga hujum qiladi.' },
          { e: '😱', t: 'Uyg‘onish', d: 'Xon qichqirib uyg‘onadi: ular u dunyoda ham unga qarshi birlashgandek.' },
        ],
        reveal: [{ q: 'Bu lavha qaysi asarga o‘xshaydi?', a: 'Shekspirning «Makbet»iga: u yerda ham qotilni o‘ldirilganning arvohi ta’qib qiladi.' }],
        note: 'Diqqat: darslikda «Makbet taxtni egallash uchun qirol Bankoni o‘ldiradi» deyilgan. Aslida Makbet qirol Dunkanni o‘ldiradi, Banko esa uning do‘sti — arvohi Makbetni ta’qib qiladigan sarkarda. Tekshirib, o‘quvchilarga to‘g‘ri tushuntiring.',
      },
      {
        title: 'Ikkinchi parda: Hakimbiy',
        emoji: '🗝️',
        text: 'Yetti yil o‘tgan. Oydinli kecha, Hakimbiyning hovlisi. U minorga qarab, o‘limdan qo‘rqmasligini aytadi: xonlik Nodirshoh oyog‘i ostida jon berayotganda o‘z ulushini olish kerak. O‘g‘li Rahimni Nodirshohga yuborgan.',
        reveal: [
          { q: 'Hakimbiy xonni qanday ayblaydi?', a: 'Akasini o‘ldirib xon bo‘ldi, yordam bergan beklarni birma-bir yo‘q qildi, Farhod otaliqni o‘ldirib qizini oldi.' },
          { q: 'Hakimbiyning maqsadi?', a: 'Nodirshoh bilan til biriktirib, hokimiyatni o‘z avlodiga olish.' },
        ],
        mission: { t: 'Rejissyor bo‘lib ko‘ring', d: 'Birinchi pardaning bitta sahnasini tanlang: sahna bezagi, kiyimlar, aktyor ovozi va harakatini 3 gapda tasvirlang.', sec: 420 },
      },
    ],
    pairs: [
      ['Abulfayzxon', 'so‘nggi ashtarxoniy xon'],
      ['Ulfat', 'xo‘jasaroy'],
      ['Qozi Nizom', 'qozikalon'],
      ['Hakimbiy', 'inoq, so‘ng otaliq'],
      ['Farhod otaliq', 'xon qatl ettirgan bek'],
      ['«Husayniy»', 'mumtoz kuy'],
      ['Chil duxtaron', 'quduq va zindon'],
      ['otaliq', 'xonning maslahatchisi'],
    ],
    quiz: [
      { q: '«Podshohliq qon bilan sug‘orilaturg‘an bir og‘ochdir» kim aytadi?', options: ['Ulfat', 'Qozi Nizom', 'Hakimbiy', 'Nodirshoh'], answer: 0 },
      { q: 'Xon kimning boshini keltirishni buyuradi?', options: ['Farhod otaliqning', 'Hakimbiyning', 'Ibrohimning', 'Ulfatning'], answer: 0 },
      { q: 'Xon tushida kimlarni ko‘radi?', options: ['o‘zi o‘ldirganlarni', 'Nodirshohni', 'o‘g‘lini', 'Qozi Nizomni'], answer: 0 },
      { q: 'Xon qaysi kuy ostida uxlaydi?', options: ['«Husayniy»', '«Bebokcha»', '«Shohnoz»', '«Segoh»'], answer: 0 },
      { q: '1- va 2-pardalar orasida necha yil o‘tadi?', options: ['yetti', 'bir', 'o‘n', 'uch'], answer: 0 },
      { q: 'Hakimbiy o‘g‘lini kimga yuborgan?', options: ['Nodirshohga', 'Xivaga', 'Istanbulga', 'Hindistonga'], answer: 0 },
      { q: 'Xonning yolg‘iz o‘zi gapirgan nutqi qanday ataladi?', options: ['solilokviy', 'dialog', 'remarka', 'xor'], answer: 0 },
    ],
    sort: {
      categories: ['Birinchi parda', 'Ikkinchi parda'],
      items: [
        { text: 'Farhod otaliqning qatli', cat: 0 }, { text: 'Hakimbiyning hovlisi', cat: 1 },
        { text: '«Husayniy» kuyi', cat: 0 }, { text: 'minorga qarab nutq', cat: 1 },
        { text: 'xonning qo‘rqinchli tushi', cat: 0 }, { text: 'Nodirshoh bilan til biriktirish', cat: 1 },
        { text: 'Qozi Nizomning e’tirozi', cat: 0 }, { text: 'oydinli kecha', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Birinchi parda', items: ['Farhod otaliq gapi xonga yetadi', 'Xon uning boshini keltirishni buyuradi', 'Ulfat qatl haqida xabar beradi', 'Xon solilokviyda tan oladi', 'Tushida o‘ldirganlarini ko‘radi'] },
    ],
    qa: [
      { q: 'Abulfayzxon birinchi pardada qanday taassurot qoldiradi?', a: 'Shubhali, zolim, qo‘rqoq va vijdon azobida qiynalgan hukmdor.' },
      { q: 'Xon nega el boshliqlarini yomon ko‘radi?', a: 'Ular unga qul bo‘lmaydi, o‘z eliga tayanib mustaqil turadi.' },
      { q: 'Qozi Nizom qanday obraz?', a: 'Ehtiyotkor, xon so‘zidan chiqmaydigan, ikkiyuzlama saroy amaldori.' },
      { q: 'Tush sahnasining vazifasi?', a: 'Xonning vijdon azobini ko‘rsatish va zulm jazosiz qolmasligini bashorat qilish.' },
      { q: 'Hakimbiy qanday maqsad bilan harakat qiladi?', a: 'Xonlik zaiflashganda Nodirshoh yordamida hokimiyatni o‘z avlodiga olish.' },
    ],
    odd: [
      { items: ['Ulfat', 'Qozi Nizom', 'Hakimbiy', 'Sancho'], answer: 3, why: 'Sancho — «Don Kixot»dan.' },
      { items: ['qatl', 'fitna', 'xiyonat', 'hashar'], answer: 3, why: 'Qolganlari saroydagi illatlar.' },
      { items: ['inoq', 'otaliq', 'qo‘rchi', 'mirob'], answer: 3, why: 'Mirob dramadagi lavozimlar orasida yo‘q.' },
    ],
    debate: [
      { claim: 'Abulfayzxon — zulm qurboni ham.', pro: 'U akasini o‘ldirmasa, o‘zi o‘ldirilardi.', con: 'U zulmni tanlagan va davom ettirgan.' },
      { claim: 'Ulfat xondan ham xavfliroq.', pro: 'U zulmni nazariya qilib, xonni qonga undaydi.', con: 'Hukmni baribir xon chiqaradi.' },
    ],
    creative: [
      { task: 'Qozi Nizom o‘rnida xonga jasoratli bir gap aytgan bo‘lardingiz — yozing.', time: 60 },
      { task: 'Xonning tushini rassom sifatida 2 gapda tasvirlang.', time: 90 },
      { task: '«Podshohliq — …» deb boshlanadigan o‘z ta’rifingizni yozing.', time: 60 },
    ],
  },

  /* ===================== 57. Abulfayzxon 3–4 pardalar ===================== */
  {
    id: 'ad10-abulfayz-2',
    source: 'IV chorak • 57-dars • 252–265-betlar',
    title: '«Abulfayzxon» dramasi. Asar matni bilan ishlash',
    short: 'Uchinchi parda — Nodirshoh chodirida; to‘rtinchi parda — qamoqdagi xon, Qurbongulning o‘ylari, Ulfatning «qochish» rejasi',
    theme: { emoji: '⛺', grad: 'from-amber-950 via-orange-800 to-yellow-400', border: 'border-orange-200', tag: '«Abulfayzxon» • 3–4 pardalar' },
    lesson: [
      {
        title: 'Uchinchi parda: Nodirshoh chodiri',
        emoji: '⛺',
        text: 'Eron qo‘shini Buxoro yaqinidagi G‘oziobodda. Nodirshoh o‘g‘li Rizoqulixonga siyosat darsini beradi: har o‘lkani urushib olish siyosat emas, urush — eng so‘nggi chora; eng yaxshi yo‘l — o‘sha o‘lkaning ichidan do‘st topib, ularni ishlatish. Hakimbiyni qo‘lga olib, Buxoroni Xivadan uzoqlashtirgan.',
        reveal: [{ q: 'Nodirshoh siyosatining mohiyati?', a: '«Bo‘lib tashla va hukmronlik qil»: ichki xoinlar orqali o‘lkani jangsiz egallash.' }],
      },
      {
        title: 'Shoh va xon uchrashuvi',
        emoji: '🤝',
        text: 'Abulfayzxon, Hakimbiy, Qozi Nizom, Ulfat Nodirshoh huzuriga keladi. Shoh xonni qo‘ltig‘idan olib taxtga o‘tqazadi, qimmatli chopon va qilich hadya qiladi, o‘zini «qarindosh o‘lkaga qo‘noq» deb ataydi. Amaldorlar ham xil’at oladi.',
        reveal: [
          { q: 'Nodirshoh nega «taxt olgani kelmadim» deydi?', a: 'Hokimiyat aslida uning qo‘lida: xon — qo‘g‘irchoq; hurmat ko‘rsatish — siyosiy o‘yin.' },
          { q: 'Buxoro amaldorlari o‘zini qanday tutadi?', a: 'Xushomadgo‘ylik bilan, yurtni bosqinchiga «tortiq» qiladi.' },
        ],
      },
      {
        title: 'To‘rtinchi parda: qamoqda',
        emoji: '🕯️',
        text: 'Bir yil o‘tgan. Xon eski gilam to‘shalgan uyda qamoqda. Xizmatkor Qurbongul o‘ylaydi: bu xon akasini o‘ldirib taxtga chiqdi, Karmina begini bola-chaqasi bilan bo‘g‘dirdi; endi uni Rahimbiy qamab qo‘ygan, ertaga o‘ldiradi va o‘zi «xudoning soyasi» bo‘ladi, bir-ikki yildan so‘ng boshqasi chiqadi…',
        reveal: [{ q: 'Qurbongul monologining g‘oyasi?', a: 'Zulm aylanma: har bir «soyayi xudo» oldingisini o‘ldirib taxtga chiqadi — bu zanjir uziladigan emas.' }],
      },
      {
        title: 'Ulfatning rejasi',
        emoji: '🐍',
        steps: [
          { e: '📰', t: 'Xabar', d: 'Ulfat: Nodirshoh o‘ldirildi, Rahimbiy xonni Eronga yuborish fikridan qaytdi.' },
          { e: '🏃', t: 'Taklif', d: 'Eron sardorlari xonni qutqarmoqchi — hozir yashirin yo‘l bilan qochish kerak.' },
          { e: '👦', t: 'Bolalar', d: 'Xon bolalarini so‘raydi; Ulfat taxtga faqat Chingiz avlodi chiqishini, Rahimbiy katta o‘g‘lini xon qilishini aytadi.' },
          { e: '🚪', t: 'Tuzoq', d: 'Xon Ulfatga ishonib, eshikka kiradi…' },
        ],
        reveal: [{ q: 'Ulfat rost gapiryaptimi?', a: 'Yo‘q: beshinchi pardada ma’lum bo‘ladi — bu tuzoq; xon o‘ldiriladi, Rahimbiy esa «o‘zini pichoqladi» deb e’lon qiladi.' }],
        mission: { t: 'Juftlikda', d: 'Jadvalingizga Nodirshoh va Ulfat qatorlarini to‘ldiring: eng muhim gapi va harakati, ular obrazni qanday ochadi.', sec: 420 },
      },
    ],
    pairs: [
      ['Nodirshoh', 'Eron shohi'],
      ['Rizoqulixon', 'Nodirshohning o‘g‘li'],
      ['G‘oziobod', 'Eron qo‘shini qo‘ngan qishloq'],
      ['Qurbongul', 'xon xizmatkori'],
      ['Karmina begi', 'xon bo‘g‘dirtirgan bek'],
      ['soyayi xudo', 'xonga berilgan unvon'],
      ['xil’at', 'qimmatbaho to‘n'],
      ['Chingiz avlodi', 'taxtga chiqa oladiganlar'],
    ],
    quiz: [
      { q: 'Nodirshoh fikricha eng yaxshi bosqin yo‘li?', options: ['o‘lka ichidan do‘st topib ishlatish', 'ochiq urush', 'savdo', 'qo‘shinni ko‘paytirish'], answer: 0 },
      { q: 'Eron qo‘shini qayerga qo‘ngan?', options: ['G‘oziobod', 'Karmana', 'Chorjo‘y', 'Qarshi'], answer: 0 },
      { q: 'Nodirshoh xonga nima hadya qiladi?', options: ['chopon va qilich', 'toj', 'ot', 'kitob'], answer: 0 },
      { q: '3- va 4-pardalar orasida qancha vaqt o‘tadi?', options: ['bir yil', 'yetti yil', 'bir oy', 'o‘n yil'], answer: 0 },
      { q: 'To‘rtinchi pardada xon qayerda?', options: ['qamoqda', 'Eronda', 'taxtda', 'Xivada'], answer: 0 },
      { q: 'Ulfat qanday yangilik keltiradi?', options: ['Nodirshoh o‘ldirilgani', 'Rahimbiy qochgani', 'Xiva qo‘shini kelgani', 'xon oqlangani'], answer: 0 },
      { q: 'Ulfat xonga nima taklif qiladi?', options: ['qochishni', 'taxtga qaytishni', 'hajga borishni', 'Rahimbiy bilan yarashishni'], answer: 0 },
    ],
    sort: {
      categories: ['Uchinchi parda', 'To‘rtinchi parda'],
      items: [
        { text: 'Nodirshoh chodiri', cat: 0 }, { text: 'eski gilamli xona', cat: 1 },
        { text: 'siyosat darsi', cat: 0 }, { text: 'Qurbongul o‘ylari', cat: 1 },
        { text: 'chopon va qilich', cat: 0 }, { text: 'Nodirshoh o‘limi xabari', cat: 1 },
        { text: 'xonni taxtga o‘tqazish', cat: 0 }, { text: 'qochish rejasi', cat: 1 },
      ],
    },
    sequences: [
      { title: '3–4-pardalar', items: ['Nodirshoh o‘g‘liga siyosat haqida gapiradi', 'Abulfayzxon shoh huzuriga keladi', 'Amaldorlar xil’at oladi', 'Xon qamoqqa olinadi', 'Ulfat Nodirshoh o‘limini aytadi', 'Xon «qochish» uchun eshikka kiradi'] },
    ],
    qa: [
      { q: 'Nodirshoh qanday siyosatchi?', a: 'Ayyor, sabrli, ichki xoinlardan foydalanadigan, jangsiz g‘alabani afzal ko‘radigan.' },
      { q: 'Buxoro amaldorlarining fojiasi nimada?', a: 'Shaxsiy manfaat uchun yurtni bosqinchiga topshirishadi.' },
      { q: 'Qurbongul obrazining vazifasi?', a: 'Xalq ko‘zi bilan saroydagi zulmni baholash, zulmning aylanma ekanini ko‘rsatish.' },
      { q: 'Ulfat qanday odam?', a: 'Xiyonatkor, ayyor; manfaati uchun avvalgi xo‘jasini ham sotadi.' },
      { q: 'Xon nega Ulfatga ishonadi?', a: 'Qo‘rquv va najot umidi uni ko‘r qilgan; yolg‘iz qolgan.' },
    ],
    odd: [
      { items: ['Nodirshoh', 'Rizoqulixon', 'Aliqulixon', 'Hakimbiy'], answer: 3, why: 'Hakimbiy — buxorolik bek.' },
      { items: ['chopon', 'qilich', 'xil’at', 'kamon'], answer: 3, why: 'Kamon hadyalar orasida yo‘q.' },
      { items: ['xiyonat', 'xushomad', 'fitna', 'sadoqat'], answer: 3, why: 'Qolganlari saroy illatlari.' },
    ],
    debate: [
      { claim: 'Buxoroning inqirozi tashqi dushman tufayli bo‘ldi.', pro: 'Nodirshoh xonlikni bo‘ysundirdi.', con: 'Asosiy sabab — ichki xiyonat va zulm.' },
      { claim: 'Qurbongul — asardagi eng dono obraz.', pro: 'U zulm zanjirini aniq ko‘radi.', con: 'U faqat kuzatadi, hech narsani o‘zgartirmaydi.' },
    ],
    creative: [
      { task: 'Nodirshohning siyosat darsiga Rizoqulixon nomidan bitta savol yozing.', time: 60 },
      { task: 'Qurbongul monologini bugungi tilda 2 gapda bayon qiling.', time: 90 },
      { task: 'Xon Ulfatga ishonmaganda nima bo‘lardi? 2 gap.', time: 90 },
    ],
  },

  /* ===================== 58. Abulfayzxon 5-parda va muhokama ===================== */
  {
    id: 'ad10-abulfayz-3',
    source: 'IV chorak • 58-dars • 266–277-betlar',
    title: '«Abulfayzxon» dramasi. Muhokama. Guruhlarda ishlash',
    short: 'Beshinchi parda: zindon va salomxona, Ibrohimbiy la’nati, Abdumo‘minxon zaharlanishi, Siyovush ruhi; fojia janri va Shekspir bilan qiyos',
    theme: { emoji: '⚱️', grad: 'from-black via-red-950 to-amber-600', border: 'border-red-200', tag: '«Abulfayzxon» • 5-parda' },
    lesson: [
      {
        title: 'Beshinchi parda: zindon va taxt',
        emoji: '⛓️',
        text: 'Sahna to‘rida Chil duxtaron zindoni: Ulfat, Davlat to‘qsoba va beklarning jasadlari. So‘ng Buxoro arkining salomxonasi. Rahimbiy taxt zinasiga oyog‘ini qo‘yib, otasining yo‘lini oxiriga yetkazganini aytadi; endi qolgani — «chumchuqdek kichkina xon».',
        reveal: [
          { q: 'Zindon va salomxona kontrasti nimani anglatadi?', a: 'Taxtga yo‘l qon va jasadlar ustidan o‘tadi: hashamat ortida zindon turibdi.' },
          { q: 'Ulfat nega zindonda?', a: 'Xoin o‘zi ham xiyonat qurboni bo‘ldi — zulm o‘z xizmatchilarini ham yutadi.' },
        ],
      },
      {
        title: 'Yolg‘on va zahar',
        emoji: '🧪',
        steps: [
          { e: '🗣️', t: 'Yolg‘on', d: 'Rahimbiy Eron sardorlariga Abulfayzxon «o‘zini pichoqlab o‘ldirdi» deydi va ularga pul berib jo‘natmoqchi bo‘ladi.' },
          { e: '⚠️', t: 'La’nat', d: 'Ibrohimbiy: sen Abdumo‘minni ham o‘ldirasan, lekin bu taxt bolalaringga yuqmaydi.' },
          { e: '🧪', t: 'Zahar', d: 'Rahimbiy sharbatga zahar solib, taxtga o‘tqazilgan 15 yashar Abdumo‘minxonga beradi.' },
          { e: '💔', t: 'O‘lim', d: 'Bola «Jallod! Meni ham o‘ldirdingmi?!» deb jon beradi.' },
        ],
      },
      {
        title: 'Siyovush ruhi',
        emoji: '👻',
        text: 'Momaqaldiroq, shamlar o‘chadi. Boshi kesilgan yigit xayoli — Siyovush paydo bo‘lib, taxtga qarab hayqiradi: bu qora taxt uchun millionlab begunohlar qurbon bo‘ladi; u bilimlarning qanotini qirqdi, ota pichog‘i bilan bolani, bola xanjari bilan otani yiqitdi, Afrosiyobdan Rahimxongacha minglab xoinlarni yaratdi.',
        quote: { text: 'Ey qora kuch, qurub ketgur taxt!', by: 'Siyovush xayoli, «Abulfayzxon»' },
        reveal: [{ q: 'Fitrat nega Siyovush obrazini kiritgan?', a: '«Shohnoma»da Afrosiyob begunoh kuyovi Siyovushni o‘ldirtiradi; u ham Abdumo‘min kabi mazlum. Bu taxt uchun qon to‘kish asrlar davomida takrorlanayotganini ko‘rsatadi.' }],
      },
      {
        title: 'Fojia janri',
        emoji: '🎭',
        rule: 'Tragediya (fojia) — kuchli ziddiyat, qahramonlar halokati va katta g‘oyaviy xulosa bilan tugaydigan dramatik asar.',
        ruleLabel: 'Ta’rif',
        reveal: [
          { q: 'Asar kimning inqirozi bilan tugaydi?', a: 'Abulfayzxon va ashtarxoniylar sulolasining, kengroq ma’noda — zulmga asoslangan hokimiyatning.' },
          { q: 'Inqirozning asosiy sababi?', a: 'Taxt uchun qonli kurash, xiyonat, xushomad va el manfaatining unutilishi.' },
          { q: 'Akademik Mamajon Rahmonov fikri?', a: 'Tarixiy voqealarning haqqoniy tasviri va syujet-obrazlar ishlanishida Fitrat Shekspir uslubiga ergashgan.' },
        ],
      },
      {
        title: 'Guruhlarda ishlaymiz',
        emoji: '👥',
        steps: [
          { e: '1️⃣', t: '1-guruh', d: '«Abulfayzxon» va «Makbet» (yoki boshqa Shekspir dramasi): o‘xshash va farqli jihatlar.' },
          { e: '2️⃣', t: '2-guruh', d: 'Asardagi ijtimoiy-siyosiy muammolar va Fitrat davri bilan bog‘liqlik.' },
          { e: '3️⃣', t: '3-guruh', d: 'Eng ta’sirli epizodni nasrda bayon qilish (loyiha).' },
        ],
        mission: { t: 'Guruh ishi', d: 'Har guruh 3 asosiy fikr va asardan 2 dalil tayyorlab, 3 daqiqada taqdim etadi.', sec: 900 },
      },
    ],
    pairs: [
      ['Rahimbiy', 'taxtni egallagan'],
      ['Abdumo‘minxon', 'zaharlangan bola xon'],
      ['Ibrohimbiy', 'Rahimbiyni la’natlagan'],
      ['Siyovush', 'begunoh o‘ldirilgan shahzoda'],
      ['Afrosiyob', 'Siyovushni o‘ldirtirgan shoh'],
      ['salomxona', 'arzchilar qabul qilinadigan joy'],
      ['tragediya', 'fojia'],
      ['Mamajon Rahmonov', 'Fitratni Shekspirga qiyoslagan olim'],
    ],
    quiz: [
      { q: 'Beshinchi parda qaysi zindon tasviri bilan boshlanadi?', options: ['Chil duxtaron', 'Kallaxona', 'Obxona', 'Ark zindoni'], answer: 0 },
      { q: 'Rahimbiy Eron sardorlariga xon haqida nima deydi?', options: ['o‘zini pichoqlab o‘ldirdi', 'qochib ketdi', 'hajga ketdi', 'kasal'], answer: 0 },
      { q: 'Abdumo‘minxon qanday o‘ladi?', options: ['zaharlanib', 'qilichdan', 'bo‘g‘ilib', 'jangda'], answer: 0 },
      { q: 'Oxirida kimning ruhi paydo bo‘ladi?', options: ['Siyovush', 'Abulfayzxon', 'Farhod otaliq', 'Nodirshoh'], answer: 0 },
      { q: 'Siyovush qaysi asardan olingan obraz?', options: ['«Shohnoma»', '«Xamsa»', '«Iliada»', '«Qutadg‘u bilig»'], answer: 0 },
      { q: 'Ibrohimbiy Rahimbiyga nima deydi?', options: ['bu taxt bolalaringga yuqmaydi', 'seni qo‘llayman', 'Eronga qayt', 'xon bo‘l'], answer: 0 },
      { q: '«Abulfayzxon» qaysi janrda?', options: ['tragediya', 'komediya', 'roman', 'doston'], answer: 0 },
    ],
    sort: {
      categories: ['Zulm qurbonlari', 'Zulm egalari'],
      items: [
        { text: 'Abdumo‘minxon', cat: 0 }, { text: 'Rahimbiy', cat: 1 },
        { text: 'Siyovush', cat: 0 }, { text: 'Afrosiyob', cat: 1 },
        { text: 'Farhod otaliq', cat: 0 }, { text: 'Ulfat', cat: 1 },
        { text: 'Karmina begining oilasi', cat: 0 }, { text: 'Nodirshoh', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Beshinchi parda', items: ['Rahimbiy zindonni aylanadi', 'Taxt zinasiga oyoq qo‘yadi', 'Eron sardorlariga yolg‘on gapiradi', 'Ibrohimbiy uni la’natlaydi', 'Abdumo‘minxon zaharlanadi', 'Siyovush ruhi paydo bo‘ladi'] },
    ],
    qa: [
      { q: 'Asarda qanday ijtimoiy-siyosiy muammolar bor?', a: 'Taxt uchun qonli kurash, xiyonat, xushomad, tashqi bosqinchiga tayanish, el manfaatining unutilishi.' },
      { q: 'Siyovush taxtni nimada ayblaydi?', a: 'Bilim va adiblarni bo‘g‘ishda, ota-bolani urushtirishda, millionlab begunohlarni qurbon qilishda.' },
      { q: 'Fojia janrining belgilari asarda qanday?', a: 'Keskin ziddiyat, ko‘p halokat, vijdon azobi, katta g‘oyaviy xulosa.' },
      { q: 'Asarning bugungi ahamiyati?', a: 'Hokimiyat qon va xiyonat bilan qurilsa, hech kimga baxt keltirmasligini eslatadi (o‘quvchi fikri).' },
      { q: 'Fitrat va Shekspir o‘xshashligi?', a: 'Tarixiy mavzu, arvoh va tush sahnalari, hokimiyat uchun kurash va vijdon azobi.' },
    ],
    odd: [
      { items: ['Rahimbiy', 'Ibrohimbiy', 'Abdumo‘minxon', 'Lenskiy'], answer: 3, why: 'Lenskiy «Yevgeniy Onegin»dan.' },
      { items: ['zindon', 'salomxona', 'taxt', 'mayxona'], answer: 3, why: 'Qolganlari beshinchi parda makonlari.' },
      { items: ['Siyovush', 'Afrosiyob', 'Kayxusrav', 'Iskandar'], answer: 3, why: 'Qolganlari Siyovush haqidagi rivoyat qahramonlari.' },
    ],
    debate: [
      { claim: 'Rahimbiy g‘olib bo‘ldi.', pro: 'U taxtni egalladi.', con: 'Vijdon azobi va la’nat uni yengdi — u ma’naviy mag‘lub.' },
      { claim: 'Taxt — asardagi bosh «qahramon».', pro: 'Hamma unga intiladi va u hammani halok qiladi.', con: 'Asosiy masala — insonlarning tanlovi.' },
    ],
    creative: [
      { task: 'Siyovush nutqidan bitta fikrni bugungi tilda shior qilib yozing.', time: 60 },
      { task: 'Dramaga yangi so‘nggi sahna yozing: Rahimbiy nima qiladi? 3 gap.', time: 150 },
      { task: 'Asarga mos musiqa tanlab, bir gapda asoslang.', time: 60 },
    ],
  },

  /* ===================== 59. 4-BSB. Asar tahlili ===================== */
  {
    id: 'ad10-bsb-4',
    source: 'IV chorak • 59-dars • 4-BSB (50 ball)',
    title: '4-BSB. Asar tahlili (50 ball)',
    short: '«Abulfayzxon» yoki jadid adabiyoti asari tahlili: reja, obraz va g‘oya tahlili, baholash mezoni',
    theme: { emoji: '✍️', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Bo‘lim summativ baholash' },
    lesson: [
      {
        title: 'Asar tahlili nima?',
        emoji: '🔍',
        text: 'Asar tahlili — asarning mavzusi, g‘oyasi, obrazlari va badiiy xususiyatlarini dalillar asosida ochib beruvchi yozma ish.',
        facts: [
          { n: '50', l: 'ball — maksimal' },
          { n: '250–350', l: 'so‘z (tavsiya)' },
          { n: '40', l: 'daqiqa' },
        ],
      },
      {
        title: 'Mavzu variantlari (taxminiy)',
        emoji: '🎯',
        cards: [
          { e: '👑', t: '1-variant', d: 'Abulfayzxon obrazi: zolimmi yoki zulm qurbonimi?' },
          { e: '🪑', t: '2-variant', d: '«Abulfayzxon»da taxt ramzi va Siyovush ruhi.' },
          { e: '🐍', t: '3-variant', d: 'Ulfat va Qozi Nizom: saroy xizmatkorlari qiyofasi.' },
          { e: '📰', t: '4-variant', d: 'Jadid adabiyotida ma’rifat va ozodlik g‘oyasi.' },
        ],
        note: 'Mavzularni ustoz o‘zgartirishi mumkin.',
      },
      {
        title: 'Tahlil rejasi',
        emoji: '🏗️',
        steps: [
          { e: '🚪', t: 'Kirish', d: 'Asar, muallif, davr va tezis.' },
          { e: '🎭', t: 'Obraz yoki g‘oya', d: 'Asosiy obrazning gapi va harakatidan 2 dalil.' },
          { e: '🎨', t: 'Badiiy vositalar', d: 'Solilokviy, kontrast, ramz (tush, taxt, zindon).' },
          { e: '🌍', t: 'Davr va bugun', d: 'Fitrat davri va bugungi ahamiyat.' },
          { e: '🏁', t: 'Xulosa', d: 'Tezisni tasdiqlash.' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Tezis va mavzuning ochilishi', '10'],
            ['Matndan dalil va tahlil', '15'],
            ['Badiiy vositalarni ko‘rsatish', '10'],
            ['Tuzilish va uslub', '5'],
            ['Imlo va tinish belgilari', '10'],
            ['Jami', '50'],
          ],
        },
        mission: { t: 'Asar tahlili', d: 'Variantni tanlab, 3 daqiqada reja tuzing va tahlil yozing.', sec: 2400 },
      },
    ],
    pairs: [
      ['tezis', 'asosiy fikr'],
      ['obraz', 'asar qahramoni'],
      ['g‘oya', 'asarning asosiy fikri'],
      ['solilokviy', 'o‘z-o‘ziga nutq'],
      ['kontrast', 'qarama-qarshi qo‘yish'],
      ['ramz', 'majoziy belgi'],
      ['xulosa', 'tezisni tasdiqlash'],
      ['50', 'BSB maksimal bali'],
    ],
    quiz: [
      { q: 'Tahlilning asosiy fikri nima deyiladi?', options: ['tezis', 'syujet', 'epigraf', 'remarka'], answer: 0 },
      { q: 'Dalil sifatida nima keltiriladi?', options: ['qahramon gapi yoki harakati', 'reklama', 'taxmin', 'hech narsa'], answer: 0 },
      { q: '4-BSB necha ball?', options: ['50', '40', '20', '100'], answer: 0 },
      { q: 'Zindon va salomxona — qaysi badiiy vosita?', options: ['kontrast', 'talmeh', 'qofiya', 'radif'], answer: 0 },
      { q: 'Eng ko‘p ball nimaga?', options: ['matndan dalil va tahlilga', 'hajmga', 'husnixatga', 'sarlavhaga'], answer: 0 },
      { q: 'Tahlil qanday tugaydi?', options: ['xulosa bilan', 'savol bilan', 'reja bilan', 'iqtibos bilan'], answer: 0 },
      { q: 'Xonning tushi qaysi vositaga misol?', options: ['ramziy sahna', 'qofiya', 'tuyuq', 'radif'], answer: 0 },
    ],
    sort: {
      categories: ['Tahlilga foydali', 'Tahlilga zarar'],
      items: [
        { text: 'aniq tezis', cat: 0 }, { text: 'voqeani to‘liq qayta aytish', cat: 1 },
        { text: 'qahramon gapidan dalil', cat: 0 }, { text: 'dalilsiz baho', cat: 1 },
        { text: 'ramzni izohlash', cat: 0 }, { text: 'mavzudan chetga chiqish', cat: 1 },
        { text: 'davr bilan bog‘lash', cat: 0 }, { text: 'ko‘chirib yozish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Tahlil rejasining qismlari?', a: 'Kirish va tezis, obraz yoki g‘oya, badiiy vositalar, davr va bugun, xulosa.' },
      { q: 'Abulfayzxon obrazini qaysi dalillar ochadi?', a: 'Farhod otaliqni qatl ettirishi, solilokviydagi iqrori, qo‘rqinchli tushi.' },
      { q: 'Dramadagi asosiy ramzlar?', a: 'Taxt, zindon, tush, Siyovush ruhi.' },
      { q: 'Tahlil va qayta hikoya farqi?', a: 'Tahlilda «nega» va «qanday» savollariga javob beriladi, hikoyada faqat «nima bo‘ldi».' },
      { q: 'Davr bilan bog‘lash nega kerak?', a: 'Muallif niyatini va asarning ahamiyatini tushunish uchun.' },
    ],
    odd: [
      { items: ['tezis', 'dalil', 'xulosa', 'qofiya'], answer: 3, why: 'Qofiya — she’r unsuri.' },
      { items: ['taxt', 'zindon', 'tush', 'Rosinant'], answer: 3, why: 'Qolganlari «Abulfayzxon» ramzlari.' },
      { items: ['solilokviy', 'monolog', 'dialog', 'tuyuq'], answer: 3, why: 'Tuyuq — lirik janr.' },
    ],
    debate: [
      { claim: 'Tahlilda shaxsiy fikr bo‘lishi shart.', pro: 'Tahlil — o‘quvchining talqini.', con: 'Asosiysi matnga sodiqlik.' },
      { claim: 'Drama tahlili roman tahlilidan qiyin.', pro: 'Muallif ovozi yo‘q, faqat dialog.', con: 'Drama qisqa va ixcham.' },
    ],
    creative: [
      { task: 'Tanlagan variantingiz uchun bir gaplik tezis yozing.', time: 60 },
      { task: 'Tezisingizga dramadan bitta dalil topib, 2 gapda izohlang.', time: 120 },
      { task: 'Tahlilingiz uchun ta’sirli birinchi gap yozing.', time: 60 },
    ],
  },

  /* ===================== 60. XX asr birinchi yarmi jahon adabiyoti ===================== */
  {
    id: 'ad10-xx-jahon',
    source: 'IV chorak • 60-dars • 278–281-betlar',
    title: 'XX asrning birinchi yarmi jahon adabiyoti (1900–1950). Umumlashtiruvchi kirish darsi',
    short: 'Modernizm va uning xususiyatlari, XX asr realizmi, «boy berilgan avlod», qarshilik adabiyoti, antiutopiya',
    theme: { emoji: '🌀', grad: 'from-zinc-950 via-slate-700 to-cyan-400', border: 'border-cyan-200', tag: 'Jahon adabiyoti • 1900–1950' },
    lesson: [
      {
        title: 'Ziddiyatlar asri',
        emoji: '⚡',
        cards: [
          { e: '💣', t: 'Fojialar', d: 'Ikki jahon urushi, totalitar tuzumlar, qurollanish poygasi, texnogen falokatlar.' },
          { e: '🚀', t: 'Taraqqiyot', d: 'Ilm-fan, transport, aloqa rivoji, insonning koinotga chiqishi.' },
        ],
        reveal: [{ q: 'Bu ziddiyat adabiyotga qanday ta’sir qildi?', a: 'Hayotni badiiy idrok etishning yangi yo‘llari izlandi — modernizm paydo bo‘ldi.' }],
      },
      {
        title: 'Modernizm',
        emoji: '🌀',
        rule: 'Modernizm (fransuzcha «modern» — yangi, zamonaviy) — hayot haqiqatiga rioya qilishni muhim sanamay, yangi shakllar orqali yolg‘iz insonning ruhiy kechinmalarini ochishga intilgan yo‘nalish.',
        ruleLabel: 'Ta’rif',
        list: [
          'an’anaviy qonuniyatlarni inkor etish — «eskini to‘la rad qilish» (Ortega-i-Gasset);',
          'yaxlit dunyo va tugal syujet emas, ichki olamning shartli tasviri;',
          'real voqelik va xayolot qorishuvi, ongosti, absurd obrazlar (Kafka, «Evrilish»);',
          'tarqoq fikrlar oqimi (Joys, «Uliss»);',
          'tarbiyaviy xulosa berilmaydi — o‘quvchi o‘zi xulosa chiqaradi.',
        ],
        note: 'Diqqat: darslikda «Qichqiriq» rasmi muallifi Edvard Munk «niderlandiyalik» deyilgan; aslida u norvegiyalik rassom.',
      },
      {
        title: '«Evrilish»',
        emoji: '🪲',
        text: 'Kafka hikoyasi shunday boshlanadi: kommivoyajer Gregor Zamza bir kuni ertalab o‘zini bahaybat hasharotga aylanib qolgan holda ko‘radi — va birinchi o‘ylagani ishga kech qolish bo‘ladi.',
        reveal: [{ q: 'Bu absurd obraz nimaga ishora bo‘lishi mumkin?', a: 'Insonning mehnat va jamiyat mashinasida «hasharotga» aylanishi, yolg‘izlik va begonalashuv (taxminiy talqin).' }],
      },
      {
        title: 'Boshqa yo‘nalishlar',
        emoji: '🗂️',
        table: {
          head: ['Yo‘nalish', 'Vakillar'],
          rows: [
            ['XX asr realizmi', 'Romen Rollan, Golsuorsi, Fitsjerald, Heminguey, Bulgakov, Hamsun'],
            ['«Boy berilgan avlod»', 'Remark, Heminguey, Barbyus, Fitsjerald'],
            ['Qarshilik adabiyoti', 'Pol Elyuar, Sent-Ekzyuperi, Yulius Fuchik'],
            ['Antiutopiya', 'Zamyatin («Biz»), Xaksli («Ajib yangi dunyo»), Oruell («1984»)'],
          ],
        },
        note: 'Sent-Ekzyuperining «Kichkina shahzoda» ertagi XX asr gumanistik adabiyotining nodir namunasi.',
      },
      {
        title: 'Ijodiy ish',
        emoji: '✉️',
        vs: {
          q: 'Qaysi yo‘nalish sizga yaqinroq?',
          a: { t: 'Modernizm', pts: ['Ichki dunyo', 'G‘ayrioddiy shakl'] },
          b: { t: 'Realizm', pts: ['Hayot haqiqati', 'Tushunarli syujet'] },
        },
        mission: { t: 'Maktub (darslik)', d: 'XX asr birinchi yarmi adiblaridan biriga 4–5 gaplik maktub rejasini tuzing: ijodining xususiyati, o‘qigan asaringiz, tanqidiy fikr va taklif.', sec: 480 },
      },
    ],
    pairs: [
      ['modernizm', 'yangi shakllar yo‘nalishi'],
      ['Kafka', '«Evrilish»'],
      ['Joys', '«Uliss»'],
      ['Zamyatin', '«Biz»'],
      ['Oruell', '«1984»'],
      ['Sent-Ekzyuperi', '«Kichkina shahzoda»'],
      ['antiutopiya', 'qo‘rqinchli kelajak jamiyati'],
      ['Edvard Munk', '«Qichqiriq»'],
    ],
    quiz: [
      { q: '«Modern» so‘zining ma’nosi?', options: ['yangi, zamonaviy', 'eski', 'go‘zal', 'qorong‘i'], answer: 0 },
      { q: 'Gregor Zamza kimga aylanadi?', options: ['hasharotga', 'qushga', 'toshga', 'daraxtga'], answer: 0 },
      { q: '«1984» muallifi?', options: ['Oruell', 'Xaksli', 'Zamyatin', 'Remark'], answer: 0 },
      { q: '«Boy berilgan avlod» vakili?', options: ['Remark', 'Kafka', 'Joys', 'Zamyatin'], answer: 0 },
      { q: 'Modern asarlarda nima berilmaydi?', options: ['tarbiyaviy xulosa', 'shakl', 'obraz', 'til'], answer: 0 },
      { q: 'Qarshilik adabiyoti nimaga qarshi?', options: ['fashizmga', 'romantizmga', 'tabiatga', 'ilmga'], answer: 0 },
      { q: '«Qichqiriq» muallifi Edvard Munk qayerlik?', options: ['Norvegiya', 'Niderlandiya', 'Fransiya', 'Italiya'], answer: 0 },
    ],
    sort: {
      categories: ['Modernizm', 'XX asr realizmi'],
      items: [
        { text: 'Kafka', cat: 0 }, { text: 'Heminguey', cat: 1 },
        { text: 'Joys', cat: 0 }, { text: 'Golsuorsi', cat: 1 },
        { text: 'ongosti olami', cat: 0 }, { text: 'hayot haqiqati', cat: 1 },
        { text: 'absurd obraz', cat: 0 }, { text: 'tipik xarakter', cat: 1 },
      ],
    },
    qa: [
      { q: 'XX asr qanday ikki holat bilan ajralib turadi?', a: 'Urush va falokatlar bilan birga ilm-fan va texnikaning tez rivoji.' },
      { q: 'Modernizmning asosiy maqsadi?', a: 'Yolg‘iz inson ruhiy kechinmalarini ochishning yangi shakllarini topish.' },
      { q: '«Boy berilgan avlod» kimlar?', a: 'Birinchi jahon urushini ko‘rib, urushdan keyingi hayotga moslasha olmagan yoshlar.' },
      { q: 'Antiutopiya nima?', a: 'Farovon tuyulsa ham, inson o‘zligidan mahrum bo‘lgan qo‘rqinchli jamiyat tasviri.' },
      { q: 'Romantizm, realizm va modernizm farqi?', a: 'Romantizm ideal dunyoga, realizm hayot haqiqatiga, modernizm ichki olam va yangi shaklga e’tibor beradi.' },
    ],
    odd: [
      { items: ['Kafka', 'Joys', 'Lorka', 'Dikkens'], answer: 3, why: 'Dikkens — XIX asr realisti.' },
      { items: ['«Biz»', '«1984»', '«Ajib yangi dunyo»', '«Robinzon Kruzo»'], answer: 3, why: 'Qolganlari antiutopiyalar.' },
      { items: ['Remark', 'Heminguey', 'Barbyus', 'Pushkin'], answer: 3, why: 'Qolganlari «boy berilgan avlod» adiblari.' },
    ],
    debate: [
      { claim: 'Modern asar tushunarsiz bo‘lsa, demak yomon.', pro: 'Adabiyot o‘quvchiga yetib borishi kerak.', con: 'U o‘quvchini fikrlashga majbur qiladi.' },
      { claim: 'Antiutopiyalar bugun ham dolzarb.', pro: 'Nazorat va texnologiya xavfi bor.', con: 'Ular o‘tgan asr qo‘rquvlari.' },
    ],
    creative: [
      { task: 'Bir kuni ertalab narsaga aylanib qolsangiz, nimaga aylanardingiz? Modernistcha 2 gap yozing.', time: 120 },
      { task: 'Antiutopiya uchun bitta qo‘rqinchli qoida o‘ylab toping.', time: 60 },
      { task: 'Uyqudan uyg‘ongandagi o‘ylaringizni «ong oqimi» uslubida 3 qisqa gapda yozing.', time: 90 },
    ],
  },
];

const ADABIYOT_10_P7 = [
  /* ===================== 61. Remark. Muallif ===================== */
  {
    id: 'ad10-remark',
    source: 'IV chorak • 61-dars • 282–284-betlar',
    title: 'Erix Mariya Remark. «G‘arbiy frontda o‘zgarish yo‘q» romani. Muallif hayoti va ijodi. Asarning yozilish tarixi',
    short: 'Remark hayoti: front, yarador bo‘lish, natsistlar ta’qibi va surgun; romanning yaratilishi, «boy berilgan avlod»',
    theme: { emoji: '🪖', grad: 'from-stone-900 via-zinc-700 to-amber-500', border: 'border-stone-200', tag: 'Erix Mariya Remark (1898–1970)' },
    lesson: [
      {
        title: 'Muallif haqida',
        emoji: '🧑',
        facts: [
          { n: '1898', l: 'Osnabrukda tug‘ilgan' },
          { n: '1929', l: 'roman chop etilgan' },
          { n: '1970', l: 'Shveytsariyada vafot etgan' },
        ],
        steps: [
          { e: '📚', t: 'Yoshlik', d: 'Asl ismi Erix Paul Remark; kitob muqovachisi oilasida tug‘ilib, o‘qituvchilar bilim yurtida o‘qigan, musiqaga qiziqqan.' },
          { e: '🪖', t: 'Front', d: '1916-yilda talabaligida harbiy xizmatga chaqirilib, g‘arbiy frontda yaralangan, uzoq davolangan.' },
          { e: '🔧', t: 'Urushdan keyin', d: 'O‘qituvchi, kutubxonachi, organchi, tijoratchi bo‘lib ishlagan.' },
          { e: '🔥', t: 'Ta’qib', d: 'Natsistlar hokimiyatga kelgach, kitoblari yoqildi, fuqaroligidan mahrum qilindi.' },
          { e: '🌍', t: 'Surgun', d: 'Shveytsariya, keyin AQSh; urushdan keyin Yevropaga qaytgan.' },
        ],
      },
      {
        title: 'Asarlari',
        emoji: '📚',
        cards: [
          { e: '🪖', t: '«G‘arbiy frontda o‘zgarish yo‘q»', d: '1929-yil, Birinchi jahon urushi haqida.' },
          { e: '🚶', t: '«Qaytish»', d: '1931-yil, urushdan qaytganlar haqida.' },
          { e: '🤝', t: '«Uch og‘ayni»', d: '1936-yil, do‘stlik va muhabbat haqida.' },
          { e: '🏛️', t: '«Zafar darvozasi»', d: '1945-yil.' },
          { e: '🌃', t: '«Lissabondagi tun»', d: '1962-yil.' },
        ],
      },
      {
        title: 'Roman qanday tug‘ildi?',
        emoji: '✍️',
        text: 'Remark 1918-yilda urushdan qaytdi: jarohati tufayli pianinochi bo‘lish orzusi puchga chiqdi, urush paytida onasidan ham ayrildi. Jismoniy va ruhiy jarohatlar uni umrbod ta’qib qildi. U urush xotiralarini o‘zini tahlil qilish orqali jonlantirganini, do‘stlarida ham shunday holatni ko‘rganini aytadi: urush soyasi ularni hatto unutishga uringanda ham tark etmasdi.',
        rule: '«Boy berilgan avlod» — Birinchi jahon urushini boshdan kechirib, urushdan keyingi hayotga moslasha olmagan yoshlar avlodi.',
        ruleLabel: 'Tushuncha',
      },
      {
        title: 'Roman haqida',
        emoji: '🪖',
        text: 'Voqealar 20 yashar askar Paul Boymer tilidan hikoya qilinadi. Paul va sinfdoshlari o‘qituvchisi Kantorekning vatanparvarlik haqidagi balandparvoz gaplariga ishonib, ko‘ngilli askarlikka yoziladi va qisqa tayyorgarlikdan so‘ng g‘arbiy frontga jo‘natiladi.',
        reveal: [{ q: 'Muqaddimada muallif kitobni qanday ta’riflaydi (mazmuni)?', a: 'Bu aybnoma ham, oqlov ham emas: o‘qdan omon qolsa ham, urush qurboniga aylangan avlod haqidagi samimiy so‘z.' }],
        mission: { t: 'Juftlikda', d: '«Boy berilgan avlod» deganda nimani tushunasiz? Nega bu avlod «boy berilgan»? 2 gap yozing.', sec: 300 },
      },
    ],
    pairs: [
      ['Remark', '«G‘arbiy frontda o‘zgarish yo‘q»'],
      ['Osnabruk', 'Remark tug‘ilgan shahar'],
      ['Erix Paul Remark', 'yozuvchining asl ismi'],
      ['Paul Boymer', 'roman hikoyachisi'],
      ['Kantorek', 'Paulning o‘qituvchisi'],
      ['boy berilgan avlod', 'urushdan keyin moslasha olmagan yoshlar'],
      ['«Uch og‘ayni»', '1936-yilgi roman'],
      ['natsistlar', 'Remark kitoblarini yoqqanlar'],
    ],
    quiz: [
      { q: 'Remark qachon tug‘ilgan?', options: ['1898', '1929', '1970', '1918'], answer: 0 },
      { q: 'Roman qachon chop etilgan?', options: ['1929', '1918', '1945', '1936'], answer: 0 },
      { q: 'Romanning hikoyachisi kim?', options: ['Paul Boymer', 'Kantorek', 'Kat', 'Ximmelshtos'], answer: 0 },
      { q: 'Paul va sinfdoshlarini askarlikka kim undagan?', options: ['o‘qituvchi Kantorek', 'otasi', 'komandir', 'gazeta'], answer: 0 },
      { q: 'Natsistlar Remarkni nima qildi?', options: ['kitoblarini yoqib, fuqarolikdan mahrum qildi', 'mukofotladi', 'vazir qildi', 'gazeta muharriri qildi'], answer: 0 },
      { q: 'Remark qayerda vafot etgan?', options: ['Shveytsariyada', 'Germaniyada', 'AQShda', 'Fransiyada'], answer: 0 },
      { q: 'Remarkning qaysi orzusi jarohati tufayli ro‘yobga chiqmadi?', options: ['pianinochi bo‘lish', 'uchuvchi bo‘lish', 'shifokor bo‘lish', 'rassom bo‘lish'], answer: 0 },
    ],
    sort: {
      categories: ['Remark hayoti', 'Roman haqida'],
      items: [
        { text: 'Osnabruk', cat: 0 }, { text: 'Paul Boymer', cat: 1 },
        { text: 'frontda yaralanish', cat: 0 }, { text: 'Kantorek nutqi', cat: 1 },
        { text: 'kitoblari yoqilgan', cat: 0 }, { text: 'g‘arbiy front', cat: 1 },
        { text: 'AQShga ko‘chish', cat: 0 }, { text: '20 yashar sinfdoshlar', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Remark hayoti', items: ['Osnabrukda tug‘iladi', 'Frontga jo‘natiladi', 'Yaralanadi', 'Romanni chop etadi', 'Kitoblari yoqiladi', 'Shveytsariya va AQShga ko‘chadi'] },
    ],
    qa: [
      { q: 'Remark urushdan keyin qanday ishlarda ishlagan?', a: 'O‘qituvchi, kutubxonachi, tijoratchi, organchi, shina firmasida.' },
      { q: 'Natsistlar Remarkning kitoblarini nega yoqqan bo‘lishi mumkin?', a: 'Roman urushni ulug‘lamay, uning dahshatini ko‘rsatadi — bu ularning targ‘ibotiga zid edi.' },
      { q: 'Remarkning shaxsiy fojiasi asarga qanday ta’sir qilgan?', a: 'Front tajribasi, jarohat va ruhiy azob romanni haqqoniy qildi.' },
      { q: 'Paul nima uchun askar bo‘ldi?', a: 'O‘qituvchining vatanparvarlik haqidagi balandparvoz gaplariga ishonib.' },
      { q: '«Boy berilgan avlod» adiblari?', a: 'Remark, Heminguey, Barbyus, Fitsjerald.' },
    ],
    odd: [
      { items: ['Remark', 'Heminguey', 'Barbyus', 'Pushkin'], answer: 3, why: 'Qolganlari «boy berilgan avlod» adiblari.' },
      { items: ['«Qaytish»', '«Uch og‘ayni»', '«Zafar darvozasi»', '«Abulfayzxon»'], answer: 3, why: '«Abulfayzxon» — Fitrat dramasi.' },
      { items: ['Osnabruk', 'Shveytsariya', 'AQSh', 'Buxoro'], answer: 3, why: 'Qolganlari Remark hayotiga oid joylar.' },
    ],
    debate: [
      { claim: 'Urush haqida faqat uni ko‘rgan odam yoza oladi.', pro: 'Remark kabi haqqoniy bo‘ladi.', con: 'Iste’dodli adib tadqiqot orqali ham yoza oladi.' },
      { claim: 'O‘qituvchining so‘zi o‘quvchi taqdirini hal qiladi.', pro: 'Kantorek yoshlarni frontga undadi.', con: 'Har kim o‘z tanlovi uchun javobgar.' },
    ],
    creative: [
      { task: 'Remarkka bitta savol yozing.', time: 60 },
      { task: '«Boy berilgan avlod» iborasiga o‘xshash o‘z iborangizni o‘ylab toping va izohlang.', time: 90 },
      { task: 'Kantorek o‘rnida o‘quvchilarga nima degan bo‘lardingiz? 2 gap.', time: 90 },
    ],
  },

  /* ===================== 62. Matn bilan ishlash 1 ===================== */
  {
    id: 'ad10-remark-matn-1',
    source: 'IV chorak • 62-dars • 285–297-betlar',
    title: 'Erix Mariya Remark. «G‘arbiy frontda o‘zgarish yo‘q» romani. Asar matni bilan ishlash (1)',
    short: 'Yigirma yoshlilar fojiasi, Kemmerixning botinkasi, kazarma va Ximmelshtos, Kemmerixning o‘limi, frontdagi birodarlik',
    theme: { emoji: '🥾', grad: 'from-zinc-900 via-stone-700 to-lime-500', border: 'border-lime-200', tag: '«G‘arbiy frontda o‘zgarish yo‘q» • 1' },
    lesson: [
      {
        title: 'Yigirma yoshlilar',
        emoji: '🧑‍🎓',
        text: 'Paul eslaydi: uyida tugallanmagan dramasi va she’rlari yotibdi, endi bu mashg‘ulot unga g‘ayritabiiy tuyuladi. Kattalarning oilasi, kasbi, o‘tmishi bor — urush bu rishtalarni uzolmaydi. Yigirma yoshlilarda esa hali hech narsa yo‘q edi: ildiz otmasdan urush ularni yulib oldi.',
        reveal: [{ q: 'Nega yigirma yoshlilar eng ko‘p jabr ko‘radi?', a: 'Ularning hayoti endi boshlanayotgan edi: tayanch, kasb, oila yo‘q — urushdan keyin qaytadigan joyi ham yo‘q.' }],
      },
      {
        title: 'Kemmerixning botinkasi',
        emoji: '🥾',
        text: 'Sinfdoshlari Kemmerix shifoxonada o‘lim to‘shagida. Myuller uning chiroyli botinkasiga ko‘z tikadi. Bu shafqatsizlik emas: botinka Kemmerixga endi kerak emas, Myullerga esa juda zarur. Paul yozadi: askarlar boshqacha fikrlashni unutgan, faqat bor narsani tan oladi.',
        reveal: [{ q: 'Botinka nimaning ramzi?', a: 'Hayot va o‘limning qo‘ldan-qo‘lga o‘tishi: bir askar o‘lsa, botinkasi boshqasiga o‘tadi — inson qadrining buyum darajasiga tushishi.' }],
      },
      {
        title: 'Kazarma va Ximmelshtos',
        emoji: '🏚️',
        text: 'O‘n haftalik ta’lim ularni o‘n yillik maktabdan ham ko‘proq «tarbiyaladi»: yaltiroq tugma falsafa kitoblaridan afzal, aql emas, buyruq hal qiladi. Sobiq pochtachi, kichik zobit Ximmelshtos yigitlarni tahqirlaydi. Ular bukilmay, moslashdi — toshbag‘ir, qasoskor bo‘ldi, lekin qalbida birodarlik tuyg‘usi uyg‘ondi.',
        quote: { text: 'Biz bukilmadik, biz moslashdik', by: 'Paul Boymer (N. Komil tarjimasi)' },
        reveal: [{ q: 'Urush «hadya» qilgan birdan-bir fazilat?', a: 'Askarlar o‘rtasidagi hamjihatlik, birodarlik.' }],
      },
      {
        title: 'Kemmerixning o‘limi',
        emoji: '🕯️',
        text: 'Paul do‘stining yonida o‘tiradi. Oyog‘i kesilganini bilgan Kemmerix bolaligida o‘rmonchi bo‘lishni orzu qilganini aytadi. Paul uni yupatishga urinadi, lekin do‘sti ko‘z oldida so‘nadi. Sanitarlar karavotni tezda bo‘shatadi; Paul botinkani Myullerga olib boradi.',
        reveal: [{ q: 'Bu lavhada urushning qaysi tomoni ochiladi?', a: 'O‘limning oddiy, kundalik hodisaga aylanishi va yosh orzularning puchga chiqishi.' }],
        mission: { t: 'Juftlikda', d: 'Urushdan oldingi va urushdagi Paulni solishtiring: 3 ta farqni jadvalga yozing.', sec: 420 },
      },
    ],
    pairs: [
      ['Kemmerix', 'o‘lim to‘shagidagi sinfdosh'],
      ['Myuller', 'botinkaga ko‘z tikkan askar'],
      ['Ximmelshtos', 'sobiq pochtachi kichik zobit'],
      ['Kropp', 'Paulning do‘sti Albert'],
      ['botinka', 'hayotning qo‘ldan-qo‘lga o‘tishi'],
      ['kazarma', 'askarlar yotoqxonasi'],
      ['birodarlik', 'urush bergan yagona fazilat'],
      ['o‘rmonchi', 'Kemmerixning bolalik orzusi'],
    ],
    quiz: [
      { q: 'Paul uyida qanday asar yozib qo‘ygan?', options: ['drama va she’rlar', 'roman', 'kundalik', 'maqola'], answer: 0 },
      { q: 'Myuller nimaga ko‘z tikadi?', options: ['Kemmerixning botinkasiga', 'soatiga', 'miltig‘iga', 'xatlariga'], answer: 0 },
      { q: 'Ximmelshtos avval kim bo‘lgan?', options: ['pochtachi', 'o‘qituvchi', 'dehqon', 'shifokor'], answer: 0 },
      { q: 'Harbiy ta’lim necha hafta davom etgan?', options: ['o‘n', 'ikki', 'bir', 'qirq'], answer: 0 },
      { q: 'Kemmerix bolaligida kim bo‘lishni orzu qilgan?', options: ['o‘rmonchi', 'uchuvchi', 'o‘qituvchi', 'askar'], answer: 0 },
      { q: 'Urush askarlarga qanday fazilat bergan?', options: ['birodarlik', 'boylik', 'shon-shuhrat', 'bilim'], answer: 0 },
      { q: 'Askarlar Ximmelshtosdan qanday o‘ch oladi?', options: ['unga chelakni ag‘darib, shikoyat qilish bilan qo‘rqitadi', 'urib', 'qochib', 'unga xat yozib'], answer: 0 },
    ],
    sort: {
      categories: ['Urushdan oldin', 'Urushda'],
      items: [
        { text: 'she’r va drama', cat: 0 }, { text: 'botinka uchun tashvish', cat: 1 },
        { text: 'maktab', cat: 0 }, { text: 'kazarma', cat: 1 },
        { text: 'mubham orzular', cat: 0 }, { text: 'toshbag‘irlik', cat: 1 },
        { text: 'Kantorek darslari', cat: 0 }, { text: 'Ximmelshtos buyruqlari', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Voqealar', items: ['Kantorek yigitlarni askarlikka undaydi', 'O‘n haftalik harbiy ta’lim', 'Ximmelshtosning tahqirlari', 'Frontga jo‘natilish', 'Kemmerix yaralanadi', 'Kemmerix vafot etadi'] },
    ],
    qa: [
      { q: 'Paul nega urushdan oldingi hayotini tushuntirib berolmaydi?', a: 'Urush uni butkul o‘zgartirdi, oldingi qiziqishlar endi g‘ayritabiiy tuyuladi.' },
      { q: 'Myullerning xatti-harakatini qanday baholaysiz?', a: 'Shafqatsiz ko‘rinadi, lekin urush sharoitida amaliy fikrlashning natijasi.' },
      { q: 'Kazarma ta’limi yigitlarga nima o‘rgatdi?', a: 'Aql emas, buyruq va tartib hal qilishini; tahqirga chidash va moslashishni.' },
      { q: 'Ximmelshtos obrazi nimani ko‘rsatadi?', a: 'Kichik hokimiyat ham insonni zolimga aylantirishi mumkin.' },
      { q: 'Kemmerixning o‘rmonchi bo‘lish orzusi nima uchun keltirilgan?', a: 'Urush tufayli so‘ngan yosh orzularni ko‘rsatish uchun.' },
    ],
    odd: [
      { items: ['Kropp', 'Myuller', 'Kemmerix', 'Lenskiy'], answer: 3, why: 'Lenskiy — «Yevgeniy Onegin»dan.' },
      { items: ['kazarma', 'okop', 'shifoxona', 'saroy'], answer: 3, why: 'Qolganlari romandagi makonlar.' },
      { items: ['botinka', 'miltiq', 'kaska', 'toj'], answer: 3, why: 'Toj askar buyumi emas.' },
    ],
    debate: [
      { claim: 'Myuller to‘g‘ri qildi.', pro: 'Botinka tirik askarga kerak.', con: 'O‘layotgan do‘st oldida bu odobsizlik.' },
      { claim: 'Qattiq harbiy tarbiya askarni qutqaradi.', pro: 'Paul: chiniqmaganlar aqldan ozardi.', con: 'Tahqir insonni toshbag‘ir qiladi.' },
    ],
    creative: [
      { task: 'Kemmerix tilidan onasiga 2 gaplik xat yozing.', time: 120 },
      { task: 'Botinkaning «hikoyasi»ni bir gapda yozing.', time: 60 },
      { task: 'Ximmelshtosga Paul nomidan bir gaplik javob yozing.', time: 60 },
    ],
  },

  /* ===================== 63. Matn bilan ishlash 2 ===================== */
  {
    id: 'ad10-remark-matn-2',
    source: 'IV chorak • 63-dars • 297–307-betlar',
    title: 'Erix Mariya Remark. «G‘arbiy frontda o‘zgarish yo‘q» romani. Asar matni bilan ishlash (2)',
    short: 'Ta’tilda uyda: begonalik, kasal ona, kitoblar oldida «sud», Kemmerixning onasi; Paulning halok bo‘lishi va sarlavha sirri',
    theme: { emoji: '🏠', grad: 'from-slate-900 via-indigo-700 to-orange-300', border: 'border-indigo-200', tag: '«G‘arbiy frontda o‘zgarish yo‘q» • 2' },
    lesson: [
      {
        title: 'Uyga qaytish',
        emoji: '🏠',
        text: 'Paul ta’tilga uyiga keladi. Opasi «Oyi, Paul keldi!» deb chaqiradi, lekin Paulning oyoqlari qimirlamaydi. Onasi yotibdi — og‘ir kasal, buni undan yashirishgan. Onasi «Frontda qiynaldingmi?» deb so‘raydi; Paul yo‘q, deydi: onasi buni hech qachon tushunmasligi yaxshi.',
        reveal: [{ q: 'Paul nega onasiga haqiqatni aytmaydi?', a: 'Uni ayaydi va front dahshatini so‘z bilan tushuntirib bo‘lmasligini biladi.' }],
      },
      {
        title: 'O‘z uyida begona',
        emoji: '🚪',
        text: 'Paul o‘z xonasida, kitoblari oldida go‘yo sud qarshisida turgandek his qiladi. Shahardagi odamlar, ularning tashvishlari unga tor va begona; xayoli frontdagi do‘stlari — Kat, Albert, Myuller, Tyadenda.',
        reveal: [
          { q: 'Kitoblar oldida «sud» nimani anglatadi?', a: 'Oldingi Paul — orzuli o‘quvchi — hozirgi askarni ayblayotgandek; u o‘z yoshligiga qaytolmaydi.' },
          { q: 'Paul va oilasi orasidagi «to‘siq» nima?', a: 'Urush tajribasi: front ko‘rgan odam bilan ko‘rmagan odam bir-birini to‘liq tushunolmaydi.' },
        ],
      },
      {
        title: 'Kemmerixning onasi',
        emoji: '💔',
        text: 'Paul Kemmerixning onasiga boradi. Ayol yig‘lab, «U o‘lgan bo‘lsa, sen nega tiriksan?» deydi va o‘g‘li qanday jon berganini so‘raydi. Paul do‘sti og‘riqsiz, uxlab qolgandek o‘lganini aytib, hatto qasam ichadi — garchi bu yolg‘on bo‘lsa ham.',
        reveal: [{ q: 'Paul nega aldaydi? Bu to‘g‘rimi?', a: 'Onaning dardini yengillatish uchun. Rahm-shafqat yolg‘oni haqida fikrlar har xil — muhokama qiling.' }],
      },
      {
        title: 'Yakun',
        emoji: '🍂',
        text: '1918-yilning oktyabrida, butun frontda sokinlik hukm surgan kuni Paul halok bo‘ladi. O‘sha kungi harbiy axborot bitta jumladan iborat edi: «G‘arbiy frontda o‘zgarish yo‘q». Uni ag‘darib qarashganda, yuzi xotirjam edi — go‘yo hammasi shunday tugaganidan mamnundek.',
        reveal: [
          { q: 'Sarlavha nega aynan shu jumla?', a: 'Rasmiy axborot uchun bir askarning o‘limi «o‘zgarish» emas — bu urushning insonga befarqligini ko‘rsatadi.' },
          { q: 'Ilk o‘zbekcha nashr sarlavhasi?', a: '«Esizgina yoshligim» — asarning yosh avlod fojiasi haqidagi mohiyatini ifodalaydi.' },
        ],
        mission: { t: 'Juftlikda', d: 'Paul halok bo‘lmaganida urushdan keyingi hayoti qanday kechardi? 3 gapda yozing.', sec: 360 },
      },
    ],
    pairs: [
      ['ta’til', 'Paulning uyga kelishi'],
      ['Kat', 'Paulning frontdagi tajribali do‘sti'],
      ['Albert Kropp', 'Paulning sinfdoshi'],
      ['Kemmerixning onasi', 'o‘g‘lining o‘limini so‘ragan ayol'],
      ['1918-yil oktyabr', 'Paul halok bo‘lgan vaqt'],
      ['«Esizgina yoshligim»', 'ilk o‘zbekcha nashr nomi'],
      ['to‘siq', 'front ko‘rgan va ko‘rmaganlar orasidagi tafovut'],
      ['kitoblar', 'Paulning eski hayoti'],
    ],
    quiz: [
      { q: 'Paul uyga kelganda onasi qanday ahvolda?', options: ['og‘ir kasal', 'sog‘lom', 'safarda', 'ishda'], answer: 0 },
      { q: 'Paul onasiga frontni qanday tasvirlaydi?', options: ['qiynalmadim, deydi', 'haqiqatni aytadi', 'umuman gapirmaydi', 'kuladi'], answer: 0 },
      { q: 'Paul kitoblari oldida o‘zini qanday his qiladi?', options: ['sud oldida turgandek', 'baxtli', 'g‘olib', 'zerikkan'], answer: 0 },
      { q: 'Kemmerixning onasi Paulga nima deydi?', options: ['U o‘lgan bo‘lsa, sen nega tiriksan?', 'Rahmat senga', 'Ketaver', 'Kel, ovqatlan'], answer: 0 },
      { q: 'Paul Kemmerix qanday o‘ldi deydi?', options: ['og‘riqsiz, uxlagandek', 'uzoq qiynalib', 'qochib', 'asirlikda'], answer: 0 },
      { q: 'Paul qachon halok bo‘ladi?', options: ['1918-yil oktyabrda', '1916-yilda', '1914-yilda', '1929-yilda'], answer: 0 },
      { q: 'Romanning ilk o‘zbekcha nashri nomi?', options: ['«Esizgina yoshligim»', '«Uch og‘ayni»', '«Qaytish»', '«Yoshlik»'], answer: 0 },
    ],
    sort: {
      categories: ['Uyda', 'Frontda'],
      items: [
        { text: 'kasal ona', cat: 0 }, { text: 'Kat va Albert', cat: 1 },
        { text: 'kitoblar «sudi»', cat: 0 }, { text: 'okop', cat: 1 },
        { text: 'brusnika murabbosi', cat: 0 }, { text: 'harbiy axborot', cat: 1 },
        { text: 'Kemmerixning onasi', cat: 0 }, { text: 'sokin front', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Ta’til va yakun', items: ['Paul uyga keladi', 'Onasi kasal ekanini biladi', 'Xonasida o‘zini begona his qiladi', 'Kemmerixning onasiga boradi', 'Frontga qaytadi', '1918-yil oktyabrda halok bo‘ladi'] },
    ],
    qa: [
      { q: 'Paul uyiga kelganidan nega pushaymon bo‘ladi?', a: 'O‘zini begona his qiladi, onasining kasali va xayrlashuv og‘irligi uni battar qiynaydi.' },
      { q: 'Paul nega onasining tizzasiga bosh qo‘yib yig‘lay olmaydi?', a: 'Urush uni toshbag‘ir qilgan; onasini ham qo‘rqitishni istamaydi.' },
      { q: 'Kemmerixning onasi uchun nega og‘riqsiz o‘lim haqidagi xabar muhim?', a: 'O‘g‘lining azob chekmaganiga ishonish onalik dardini yengillatadi.' },
      { q: 'Paulning o‘limi qanday tasvirlanadi?', a: 'Sokin kun, qisqa axborot, xotirjam yuz — bu sokinlik fojiani kuchaytiradi.' },
      { q: 'Sarlavhaning kinoyasi nimada?', a: 'Inson uchun dunyo qulagan kuni rasmiy xabarda «o‘zgarish yo‘q» deyiladi.' },
    ],
    odd: [
      { items: ['Kat', 'Albert', 'Tyaden', 'Ulfat'], answer: 3, why: 'Ulfat — «Abulfayzxon»dan.' },
      { items: ['ona', 'opa', 'Kemmerixning onasi', 'Ximmelshtos'], answer: 3, why: 'Qolganlari ta’til lavhalarida uchraydi.' },
      { items: ['begonalik', 'sog‘inch', 'pushaymonlik', 'zavq'], answer: 3, why: 'Qolganlari Paulning uydagi kechinmalari.' },
    ],
    debate: [
      { claim: 'Paul Kemmerixning onasini aldab to‘g‘ri qildi.', pro: 'Rahm-shafqat yolg‘oni onaning dardini yengillatdi.', con: 'Ona haqiqatni bilishni so‘radi.' },
      { claim: 'Urushdan qaytgan odam avvalgi hayotiga qayta oladi.', pro: 'Vaqt va oila yordam beradi.', con: 'Paul ta’tildayoq qaytolmasligini his qildi.' },
    ],
    creative: [
      { task: 'Paulning onasiga yozmagan xatidan 2 gap yozing.', time: 120 },
      { task: 'Bugun «G‘arbiy frontda o‘zgarish yo‘q» sarlavhasini qanday o‘zgartirardingiz? Asoslang.', time: 90 },
      { task: 'Paulning kitoblari unga nima degan bo‘lardi? Bir gap.', time: 60 },
    ],
  },

  /* ===================== 64. Muhokama ===================== */
  {
    id: 'ad10-remark-muhokama',
    source: 'IV chorak • 64-dars • 308-bet',
    title: 'Erix Mariya Remark. «G‘arbiy frontda o‘zgarish yo‘q». Muhokama',
    short: 'Sarlavha va muqaddima, ramzlar (botinka, kapalaklar), natsistlar taqiqi, eposlardagi urush bilan qiyos',
    theme: { emoji: '🦋', grad: 'from-zinc-900 via-violet-800 to-sky-300', border: 'border-violet-200', tag: '«G‘arbiy frontda o‘zgarish yo‘q» • muhokama' },
    lesson: [
      {
        title: 'Ramzlar',
        emoji: '🦋',
        cards: [
          { e: '🥾', t: 'Botinka', d: 'Askar o‘lgach boshqasiga o‘tadi: hayotning buyumdek qo‘ldan-qo‘lga o‘tishi, inson qadrining yo‘qolishi.' },
          { e: '🦋', t: 'Kapalaklar', d: 'Paul urushdan oldin yig‘gan kapalaklar: nozik, go‘zal, qaytmas bolalik va tinch hayot.' },
        ],
        reveal: [{ q: 'Ikki ramz bir-biriga qanday bog‘lanadi? (taxminiy)', a: 'Kapalaklar — urushdan oldingi go‘zallik, botinka — urushdagi qo‘pol reallik: ular orasidagi masofa Paulning yo‘qotgan yoshligi.' }],
      },
      {
        title: 'Taqiq',
        emoji: '🚫',
        text: 'Natsistlar hokimiyatga kelgach, roman va u asosida suratga olingan film taqiqlandi.',
        reveal: [{ q: 'Sababi nima bo‘lishi mumkin?', a: 'Roman urushni qahramonlik sifatida emas, ma’nosiz qirg‘in sifatida ko‘rsatadi; bu urushga tayyorlanayotgan rejim targ‘ibotiga zid edi.' }],
      },
      {
        title: 'Eposlar va Remark',
        emoji: '⚔️',
        table: {
          head: ['', '«Iliada», «Alpomish»', 'Remark'],
          rows: [
            ['Urush', 'shon-shuhrat, qahramonlik maydoni', 'ma’nosiz qirg‘in, azob'],
            ['Qahramon', 'yengilmas botir', 'oddiy, qo‘rquvli yigit'],
            ['O‘lim', 'sharafli', 'kundalik, ko‘pincha bema’ni'],
          ],
        },
        reveal: [{ q: 'Munosabat nega o‘zgargan?', a: 'Zamonaviy qurollar, ommaviy qirg‘in va oddiy odamlarning urushga tortilishi; insonparvarlik qarashlarining kuchayishi.' }],
      },
      {
        title: 'Muhokama savollari',
        emoji: '💬',
        list: [
          '«Boy berilgan avlod» faqat Birinchi jahon urushiga xosmi?',
          'Paul halok bo‘lmaganida qanday hayot kechirardi?',
          'Muqaddimadagi «o‘qdan omon qolsa ham, urush qurboni» degan fikrni izohlang.',
        ],
        vs: {
          q: 'Romanning asosiy g‘oyasi?',
          a: { t: 'Urushga qarshi so‘z', pts: ['Urush — ma’nosiz qirg‘in'] },
          b: { t: 'Avlod fojiasi', pts: ['Yoshlikning yo‘qolishi'] },
        },
        mission: { t: 'Guruhlarda', d: 'O‘zbek adabiyotidagi urush haqidagi bitta asarni (o‘qiganlaringizdan) Remark romani bilan solishtiring: 2 o‘xshashlik, 2 farq.', sec: 600 },
      },
    ],
    pairs: [
      ['botinka', 'qo‘ldan-qo‘lga o‘tgan hayot'],
      ['kapalaklar', 'yo‘qolgan bolalik'],
      ['natsistlar', 'romanni taqiqlaganlar'],
      ['«Iliada»', 'urushni ulug‘lagan epos'],
      ['Remark', 'urushni qoralagan adib'],
      ['muqaddima', 'aybnoma ham, oqlov ham emas'],
      ['sarlavha', 'rasmiy axborot jumlasi'],
      ['«Esizgina yoshligim»', 'ilk o‘zbekcha sarlavha'],
    ],
    quiz: [
      { q: 'Paul urushdan oldin nima yig‘gan?', options: ['kapalaklar', 'markalar', 'tangalar', 'toshlar'], answer: 0 },
      { q: 'Botinka ramzi nimani bildiradi?', options: ['hayotning qo‘ldan-qo‘lga o‘tishini', 'boylikni', 'safarni', 'bayramni'], answer: 0 },
      { q: 'Romanni kim taqiqlagan?', options: ['natsistlar', 'Remark', 'fransuzlar', 'noshirlar'], answer: 0 },
      { q: 'Eposlarda urush qanday ko‘rsatiladi?', options: ['qahramonlik maydoni', 'ma’nosiz qirg‘in', 'kulgili', 'ko‘rsatilmaydi'], answer: 0 },
      { q: 'Remark qahramoni qanday?', options: ['oddiy, qo‘rquvli yigit', 'yengilmas botir', 'shoh', 'sehrgar'], answer: 0 },
      { q: 'Kapalaklar nimaning ramzi?', options: ['qaytmas bolalik va go‘zallik', 'urush', 'o‘lim', 'boylik'], answer: 0 },
      { q: 'Muqaddimaga ko‘ra kitob nima emas?', options: ['aybnoma ham, oqlov ham', 'roman', 'xotira', 'hikoya'], answer: 0 },
    ],
    sort: {
      categories: ['Eposlardagi urush', 'Remarkdagi urush'],
      items: [
        { text: 'shon-shuhrat', cat: 0 }, { text: 'ma’nosiz qirg‘in', cat: 1 },
        { text: 'yengilmas botir', cat: 0 }, { text: 'qo‘rquvli yigit', cat: 1 },
        { text: 'sharafli o‘lim', cat: 0 }, { text: 'kundalik o‘lim', cat: 1 },
        { text: 'Axilles', cat: 0 }, { text: 'Paul Boymer', cat: 1 },
      ],
    },
    qa: [
      { q: 'Roman nima uchun hozir ham o‘qiladi?', a: 'Urushning insonga ta’siri har davrda dolzarb; asar rostgo‘y va insonparvar.' },
      { q: '«Boy berilgan avlod» tushunchasi boshqa urushlarga ham tegishlimi?', a: 'Ha, har qanday urush yoshlarning hayotini buzadi (o‘quvchi fikri).' },
      { q: 'Muqaddimadagi fikr mazmuni?', a: 'O‘qdan omon qolganlar ham ruhan yarador — ular ham urush qurboni.' },
      { q: 'Ikki ramzning ahamiyati?', a: 'Urushdan oldingi go‘zallik va urushdagi shafqatsiz reallik qarama-qarshiligini ko‘rsatadi.' },
      { q: 'Remark va eposlar farqining sababi?', a: 'Zamonaviy urushning ommaviy qirg‘inga aylanishi va insonparvarlik qarashlari.' },
    ],
    odd: [
      { items: ['botinka', 'kapalaklar', 'kitoblar', 'toj'], answer: 3, why: 'Qolganlari romandagi muhim buyum-ramzlar.' },
      { items: ['Axilles', 'Alpomish', 'Hektor', 'Paul'], answer: 3, why: 'Paul — oddiy askar, qolganlari epos qahramonlari.' },
      { items: ['Remark', 'Heminguey', 'Barbyus', 'Homer'], answer: 3, why: 'Homer urushni ulug‘lagan qadimgi shoir.' },
    ],
    debate: [
      { claim: 'Urush haqidagi asarlar maktabda o‘qitilishi shart.', pro: 'Ular tinchlik qadrini o‘rgatadi.', con: 'Og‘ir mavzu yosh o‘quvchini tushkunlikka soladi.' },
      { claim: 'Remark romani — urushga qarshi eng kuchli asar.', pro: 'U urushni ichidan ko‘rsatadi.', con: 'Boshqa xalqlar adabiyotida ham shunday kuchli asarlar bor.' },
    ],
    creative: [
      { task: 'Kapalak va botinka o‘rtasida qisqa dialog yozing — 3 qator.', time: 150 },
      { task: 'Romanga yangi ramziy buyum taklif qiling va izohlang.', time: 90 },
      { task: '«Tinchlik — …» deb boshlanadigan shior yozing.', time: 60 },
    ],
  },

  /* ===================== 65. Loyiha ===================== */
  {
    id: 'ad10-remark-loyiha',
    source: 'IV chorak • 65-dars • 308-bet',
    title: 'Erix Mariya Remark. «G‘arbiy frontda o‘zgarish yo‘q». Loyiha',
    short: 'Paul yoki uning onasi nomidan siyosatchilarga tinchlik maktubi: dalillar, tuzilish va taqdimot',
    theme: { emoji: '🕊️', grad: 'from-sky-900 via-blue-700 to-emerald-300', border: 'border-sky-200', tag: '«G‘arbiy frontda o‘zgarish yo‘q» • loyiha' },
    lesson: [
      {
        title: 'Loyiha vazifasi',
        emoji: '🕊️',
        text: 'Kichik guruhlarda Paul yoki uning onasi nomidan siyosatchilarga maktub yozamiz. Maqsad — har qanday kelishmovchilikni urushsiz, diplomatiya va muzokaralar yo‘li bilan hal qilish kerakligiga ishontirish.',
      },
      {
        title: 'Maktub tuzilishi',
        emoji: '✉️',
        steps: [
          { e: '🙏', t: 'Murojaat', d: '«Hurmatli davlat rahbarlari!»' },
          { e: '🪖', t: 'Shaxsiy tajriba', d: 'Romandan 2 lavha: Kemmerixning o‘limi, uydagi begonalik yoki boshqa.' },
          { e: '⚖️', t: 'Dalil', d: 'Urush kimga foyda, kimga zarar? Oddiy odamlar nima yo‘qotadi?' },
          { e: '🤝', t: 'Taklif', d: 'Muzokara, diplomatiya, murosa yo‘llari.' },
          { e: '🌅', t: 'Yakun', d: 'Kelajak avlod nomidan iltimos.' },
        ],
        mission: { t: 'Guruh ishi', d: 'Maktubni 8–10 gapda yozing va guruhdan bir kishi ovoz chiqarib o‘qiydi.', sec: 900 },
      },
      {
        title: 'Kim nomidan?',
        emoji: '🎭',
        vs: {
          q: 'Qaysi ovoz ta’sirliroq?',
          a: { t: 'Paul', pts: ['Front haqiqati', 'Yo‘qotilgan yoshlik'] },
          b: { t: 'Ona', pts: ['Farzand dardi', 'Kutish azobi'] },
        },
        reveal: [{ q: 'Maktubni nima kuchli qiladi?', a: 'Aniq lavha va tuyg‘u, ishonarli dalil, hurmatli ohang va amaliy taklif.' }],
      },
      {
        title: 'Baholash (taxminiy)',
        emoji: '📊',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Romandan dalil', '3'],
            ['Ishontirish kuchi', '3'],
            ['Maktub shakli va uslubi', '2'],
            ['Taqdimot va hamkorlik', '2'],
            ['Jami', '10'],
          ],
        },
      },
    ],
    pairs: [
      ['diplomatiya', 'davlatlar orasidagi muzokara san’ati'],
      ['muzokara', 'kelishuv uchun suhbat'],
      ['murosa', 'o‘zaro yon berish'],
      ['murojaat', 'maktub boshi'],
      ['dalil', 'romandan lavha'],
      ['taklif', 'muammoni hal qilish yo‘li'],
      ['Paul', 'askar nomidan maktub'],
      ['ona', 'farzand dardi ovozi'],
    ],
    quiz: [
      { q: 'Maktub kimlarga yoziladi?', options: ['siyosatchilarga', 'askarlarga', 'o‘qituvchilarga', 'noshirlarga'], answer: 0 },
      { q: 'Maktubning maqsadi?', options: ['nizolarni urushsiz hal qilishga ishontirish', 'urushga chaqirish', 'pul so‘rash', 'baho olish'], answer: 0 },
      { q: '«Diplomatiya» nima?', options: ['davlatlar orasidagi muzokara san’ati', 'qurol turi', 'qo‘shin', 'soliq'], answer: 0 },
      { q: 'Maktubda dalil sifatida nima keltiriladi?', options: ['romandan lavha', 'reklama', 'ob-havo', 'sport natijasi'], answer: 0 },
      { q: 'Maktub nima bilan boshlanadi?', options: ['murojaat bilan', 'xulosa bilan', 'imzo bilan', 'jadval bilan'], answer: 0 },
      { q: '«Murosa» nima?', options: ['o‘zaro yon berish', 'urush', 'taslim bo‘lish', 'qochish'], answer: 0 },
      { q: 'Maktub kim nomidan yoziladi?', options: ['Paul yoki uning onasi', 'Ximmelshtos', 'Kantorek', 'muallif'], answer: 0 },
    ],
    sort: {
      categories: ['Ishontiruvchi', 'Ishontirmaydi'],
      items: [
        { text: 'aniq lavha', cat: 0 }, { text: 'umumiy quruq gap', cat: 1 },
        { text: 'hurmatli ohang', cat: 0 }, { text: 'haqorat', cat: 1 },
        { text: 'amaliy taklif', cat: 0 }, { text: 'faqat shikoyat', cat: 1 },
        { text: 'samimiy tuyg‘u', cat: 0 }, { text: 'dalilsiz da’vo', cat: 1 },
      ],
    },
    qa: [
      { q: 'Maktubning besh qismi?', a: 'Murojaat, shaxsiy tajriba, dalil, taklif, yakun.' },
      { q: 'Romandan qaysi lavhalar dalil bo‘la oladi?', a: 'Kemmerixning o‘limi, Kemmerix onasining savoli, Paulning uydagi begonaligi, Paulning halok bo‘lishi.' },
      { q: 'Nega maktub hurmatli ohangda bo‘lishi kerak?', a: 'Haqorat tinglovchini ishontirmaydi, aksincha qarshilik uyg‘otadi.' },
      { q: 'Urushsiz hal qilish yo‘llari?', a: 'Muzokara, vositachilik, xalqaro tashkilotlar, murosa.' },
      { q: 'Loyihaning bugungi ahamiyati?', a: 'Tinchlik qadrini anglash va fikrni dalil bilan himoya qilishni o‘rganish.' },
    ],
    odd: [
      { items: ['muzokara', 'diplomatiya', 'murosa', 'bosqin'], answer: 3, why: 'Qolganlari tinch yo‘llar.' },
      { items: ['murojaat', 'dalil', 'taklif', 'reklama'], answer: 3, why: 'Qolganlari maktub qismlari.' },
      { items: ['Paul', 'ona', 'Kemmerix', 'Rahimbiy'], answer: 3, why: 'Rahimbiy — «Abulfayzxon»dan.' },
    ],
    debate: [
      { claim: 'Adabiyot urushlarni to‘xtata oladi.', pro: 'U odamlar qalbini o‘zgartiradi.', con: 'Urushni siyosiy va iqtisodiy manfaatlar boshlaydi.' },
      { claim: 'Har qanday nizoni muzokara bilan hal qilish mumkin.', pro: 'Tarixda ko‘p urush muzokarada tugagan.', con: 'Ba’zan bir tomon muzokaraga rozi bo‘lmaydi.' },
    ],
    creative: [
      { task: 'Maktubingiz uchun ta’sirli birinchi gap yozing.', time: 60 },
      { task: 'Tinchlik haqida bitta qisqa shior yozing.', time: 60 },
      { task: 'Paulning onasi nomidan bir gaplik iltimos yozing.', time: 60 },
    ],
  },

  /* ===================== 66. Mustaqil o‘qish ===================== */
  {
    id: 'ad10-mustaqil-oqish',
    source: 'IV chorak • 66-dars • mustaqil o‘qish',
    title: 'Mustaqil o‘qilgan asarlar muhokamasi',
    short: 'Yil davomida mustaqil o‘qilgan asarlar haqida taqdimot: kitob kartochkasi, tavsiya, o‘qish rejalari',
    theme: { emoji: '📖', grad: 'from-emerald-900 via-teal-700 to-amber-300', border: 'border-teal-200', tag: 'Mustaqil o‘qish' },
    lesson: [
      {
        title: 'Kitoblar kuni',
        emoji: '📖',
        text: 'Bugun har kim yil davomida mustaqil o‘qigan bitta asari haqida gapiradi. Darslik «G‘arbiy frontda o‘zgarish yo‘q»ni ham to‘liq o‘qishni tavsiya qiladi.',
        facts: [
          { n: '2', l: 'daqiqa — har bir taqdimot' },
          { n: '1', l: 'kitob — 1 kartochka' },
          { n: '3', l: 'savol — tinglovchilardan' },
        ],
      },
      {
        title: 'Kitob kartochkasi',
        emoji: '🗂️',
        steps: [
          { e: '📕', t: 'Asar va muallif', d: 'Nomi, muallifi, janri, yozilgan davri.' },
          { e: '🧩', t: 'Mavzu va g‘oya', d: 'Asar nima haqida va asosiy fikri nima?' },
          { e: '👤', t: 'Sevimli obraz', d: 'Qaysi qahramon yoqdi va nega?' },
          { e: '💬', t: 'Sevimli lavha', d: 'Eng ta’sirli lavhani o‘z so‘zingiz bilan aytib bering.' },
          { e: '⭐', t: 'Tavsiya', d: 'Kimga va nima uchun tavsiya qilasiz? 5 balldan baho.' },
        ],
        mission: { t: 'Tayyorgarlik', d: 'Kartochkani to‘ldiring va 2 daqiqalik chiqishni mashq qiling.', sec: 420 },
      },
      {
        title: 'Yil asarlari bilan bog‘lang',
        emoji: '🔗',
        reveal: [
          { q: 'Kitobingiz qaysi yo‘nalishga yaqin?', a: 'Romantizm, realizm, modernizm yoki mumtoz an’ana — dalil bilan ayting.' },
          { q: 'Yil davomida o‘qigan qaysi asarga o‘xshaydi?', a: 'Mavzu, qahramon yoki g‘oya bo‘yicha bitta o‘xshashlik toping.' },
        ],
        vs: {
          q: 'Kitob tanlashda nima muhim?',
          a: { t: 'Mashhurligi', pts: ['Ko‘pchilik o‘qigan', 'Mukofotlar'] },
          b: { t: 'Shaxsiy qiziqish', pts: ['O‘z mavzuim', 'Do‘st tavsiyasi'] },
        },
      },
      {
        title: 'Yozgi o‘qish rejasi',
        emoji: '☀️',
        list: [
          'Sinfdoshlar tavsiyasidan 3 ta kitobni yozib oling.',
          'Har birini qachon o‘qishingizni belgilang.',
          'Ustozdan qo‘shimcha tavsiya so‘rang.',
        ],
        note: 'Bu reja ixtiyoriy — o‘z qiziqishingizga qarab tuzing.',
      },
    ],
    pairs: [
      ['kartochka', 'kitob haqida qisqa ma’lumot'],
      ['mavzu', 'asar nima haqida'],
      ['g‘oya', 'asarning asosiy fikri'],
      ['obraz', 'asar qahramoni'],
      ['tavsiya', 'kitobni boshqalarga maslahat berish'],
      ['janr', 'asar turi'],
      ['taqdimot', '2 daqiqalik chiqish'],
      ['mustaqil o‘qish', 'darsdan tashqari o‘qish'],
    ],
    quiz: [
      { q: 'Kitob kartochkasi nima bilan boshlanadi?', options: ['asar va muallif bilan', 'baho bilan', 'savol bilan', 'rasm bilan'], answer: 0 },
      { q: 'Asarning asosiy fikri nima deyiladi?', options: ['g‘oya', 'syujet', 'janr', 'kompozitsiya'], answer: 0 },
      { q: 'Har bir taqdimot necha daqiqa?', options: ['2', '10', '30', '1 soat'], answer: 0 },
      { q: 'Darslik qaysi romanni to‘liq o‘qishni tavsiya qiladi?', options: ['«G‘arbiy frontda o‘zgarish yo‘q»', '«Don Kixot»', '«Faust»', '«1984»'], answer: 0 },
      { q: 'Tavsiyada nima aytiladi?', options: ['kimga va nima uchun', 'faqat narxi', 'muallif manzili', 'sahifalar soni'], answer: 0 },
      { q: 'Lavhani qanday aytib berish kerak?', options: ['o‘z so‘zingiz bilan', 'yodlab, to‘liq', 'umuman aytmaslik', 'faqat rasm bilan'], answer: 0 },
      { q: '«Janr» nima?', options: ['asar turi', 'muallif', 'qahramon', 'muqova'], answer: 0 },
    ],
    sort: {
      categories: ['Yaxshi taqdimot', 'Zaif taqdimot'],
      items: [
        { text: 'aniq g‘oya', cat: 0 }, { text: 'butun syujetni aytish', cat: 1 },
        { text: 'sevimli lavha', cat: 0 }, { text: 'qog‘ozdan o‘qib berish', cat: 1 },
        { text: 'asoslangan tavsiya', cat: 0 }, { text: '«zo‘r kitob» — xolos', cat: 1 },
        { text: 'vaqtga rioya', cat: 0 }, { text: '10 daqiqa gapirish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Kitob kartochkasining qismlari?', a: 'Asar va muallif, mavzu va g‘oya, sevimli obraz, sevimli lavha, tavsiya.' },
      { q: 'Nega syujetni to‘liq aytib bermaslik kerak?', a: 'Boshqalarning qiziqishini so‘ndirmaslik va vaqtni tejash uchun.' },
      { q: 'Kitobni qanday tavsiya qilish kerak?', a: 'Kimga mosligini va nima berishini aniq aytish bilan.' },
      { q: 'Mustaqil o‘qish nima beradi?', a: 'So‘z boyligi, fikrlash, dunyoqarash va o‘z didini shakllantirish.' },
      { q: 'Tinglovchi qanday savol berishi mumkin?', a: 'Qahramon nega shunday qildi? Oxiri sizga yoqdimi? Kimga tavsiya qilasiz?' },
    ],
    odd: [
      { items: ['mavzu', 'g‘oya', 'obraz', 'narx'], answer: 3, why: 'Qolganlari asar tahlili tushunchalari.' },
      { items: ['roman', 'qissa', 'hikoya', 'muqova'], answer: 3, why: 'Muqova janr emas.' },
      { items: ['tavsiya', 'baho', 'izoh', 'reklama'], answer: 3, why: 'Reklama — xolis fikr emas.' },
    ],
    debate: [
      { claim: 'Elektron kitob qog‘oz kitobdan qolishmaydi.', pro: 'Qulay va arzon.', con: 'Qog‘oz kitob diqqatni yaxshiroq saqlaydi.' },
      { claim: 'Maktab o‘quvchiga kitob tanlashda erkinlik berishi kerak.', pro: 'Qiziqish o‘qishga undaydi.', con: 'Mumtoz asarlarni ham albatta o‘qish kerak.' },
    ],
    creative: [
      { task: 'O‘qigan kitobingizga bir gaplik «reklama» yozing.', time: 60 },
      { task: 'Kitob qahramoniga bir gaplik xat yozing.', time: 90 },
      { task: 'Sinf uchun «Yozda o‘qiladigan 3 kitob» ro‘yxatini tuzing.', time: 90 },
    ],
  },

  /* ===================== 67. 4-CHSB ===================== */
  {
    id: 'ad10-chsb-4',
    source: 'IV chorak • 67-dars • 4-CHSB (40 ball)',
    title: '4-CHSB (40 ball)',
    short: 'IV chorak asarlari bo‘yicha tez takrorlash, ish tuzilmasi va tayyorgarlik o‘yinlari',
    theme: { emoji: '🏁', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'Yil yakuni — 40 ball',
        emoji: '🏁',
        text: 'Bugun IV chorak bo‘yicha yozma ish. Avval tez takrorlash.',
        facts: [
          { n: '40', l: 'ball — maksimal' },
          { n: '3', l: 'asosiy mavzu' },
          { n: '68', l: 'dars — butun yil' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: 'Jadidchilik dastlab nimani maqsad qilgan?', a: 'Ma’rifat; keyin mustaqil davlat.' },
          { q: '«Padarkush» muallifi?', a: 'Mahmudxo‘ja Behbudiy.' },
          { q: '«Abulfayzxon» qachon chop etilgan?', a: '1924-yilda.' },
          { q: '«Podshohliq qon bilan sug‘orilaturg‘an bir og‘och» kimning gapi?', a: 'Ulfatning.' },
          { q: 'Oxirida kimning ruhi paydo bo‘ladi?', a: 'Siyovushning.' },
          { q: 'Modernizm nimaga e’tibor beradi?', a: 'Yangi shakl va insonning ichki olamiga.' },
          { q: 'Paul qachon halok bo‘ladi?', a: '1918-yil oktyabrda.' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 20 ta savol (har biri 1 ball)', '20'],
            ['2', 'Moslashtirish: asar — muallif — obraz (10 juft)', '10'],
            ['3', 'Qisqa javob: «Abulfayzxon» yoki Remark romani haqida 5–6 gap', '10'],
          ],
        },
      },
      {
        title: 'Muvaffaqiyat sirlari',
        emoji: '🔑',
        cards: [
          { e: '👀', t: 'Diqqat bilan o‘qing', d: 'Savoldagi kalit so‘zni belgilang.' },
          { e: '🎭', t: 'Obrazlarni farqlang', d: 'Hakimbiy — Rahimbiy — Ibrohimbiy; Kat — Kropp — Kemmerix.' },
          { e: '📚', t: 'Dalil keltiring', d: 'Qisqa javobda matndan lavha keltiring.' },
          { e: '✅', t: 'Tekshiring', d: 'Oxirgi 3 daqiqani tekshirishga qoldiring.' },
        ],
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling, vaqt boshlandi! Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Behbudiy', '«Padarkush»'],
      ['Fitrat', '«Abulfayzxon»'],
      ['Qodiriy', '«O‘tkan kunlar»'],
      ['Cho‘lpon', '«Kecha va kunduz»'],
      ['Kafka', '«Evrilish»'],
      ['Oruell', '«1984»'],
      ['Remark', '«G‘arbiy frontda o‘zgarish yo‘q»'],
      ['Avloniy', '«Turon» teatri'],
    ],
    quiz: [
      { q: '«Turon» teatri qachon ochilgan?', options: ['1913', '1924', '1938', '1892'], answer: 0 },
      { q: 'Fitrat qayerda tug‘ilgan?', options: ['Buxoro', 'Samarqand', 'Toshkent', 'Qo‘qon'], answer: 0 },
      { q: 'Farhod otaliqni o‘ldirtirgan kim?', options: ['Abulfayzxon', 'Rahimbiy', 'Nodirshoh', 'Hakimbiy'], answer: 0 },
      { q: 'Nodirshoh qaysi davlat shohi?', options: ['Eron', 'Xiva', 'Turkiya', 'Hindiston'], answer: 0 },
      { q: 'Abdumo‘minxonni kim zaharlaydi?', options: ['Rahimbiy', 'Ulfat', 'Qozi Nizom', 'Ibrohimbiy'], answer: 0 },
      { q: 'O‘z-o‘ziga qaratilgan nutq?', options: ['solilokviy', 'monolog', 'dialog', 'remarka'], answer: 0 },
      { q: 'Antiutopiya «Biz» muallifi?', options: ['Zamyatin', 'Oruell', 'Xaksli', 'Kafka'], answer: 0 },
      { q: 'Remark qaysi avlod vakili?', options: ['boy berilgan avlod', 'oltin asr', 'jadidlar', 'romantiklar'], answer: 0 },
      { q: 'Myuller nimaga ko‘z tikadi?', options: ['Kemmerixning botinkasiga', 'Paulning kitoblariga', 'Katning pishlog‘iga', 'miltiqqa'], answer: 0 },
      { q: 'Paulning urushdan oldingi ramziy kolleksiyasi?', options: ['kapalaklar', 'markalar', 'tangalar', 'medallar'], answer: 0 },
    ],
    sort: {
      categories: ['«Abulfayzxon»', '«G‘arbiy frontda o‘zgarish yo‘q»'],
      items: [
        { text: 'Ulfat', cat: 0 }, { text: 'Paul Boymer', cat: 1 },
        { text: 'Siyovush ruhi', cat: 0 }, { text: 'Kemmerix', cat: 1 },
        { text: 'Chil duxtaron', cat: 0 }, { text: 'kazarma', cat: 1 },
        { text: 'Nodirshoh', cat: 0 }, { text: 'Ximmelshtos', cat: 1 },
      ],
    },
    qa: [
      { q: 'Jadid adabiyotining asosiy g‘oyalari?', a: 'Ma’rifat, zulm va tengsizlikdan xalos bo‘lish, mustaqillik.' },
      { q: '«Abulfayzxon» kimning inqirozi bilan tugaydi?', a: 'Abulfayzxon va ashtarxoniylar sulolasining, zulmga asoslangan hokimiyatning.' },
      { q: 'Modernizmning belgilari?', a: 'An’anani inkor, ichki olam, absurd va ramziy obrazlar, tarbiyaviy xulosasizlik.' },
      { q: '«Boy berilgan avlod» kimlar?', a: 'Urushni ko‘rib, keyingi hayotga moslasha olmagan yoshlar.' },
      { q: 'Remark romani sarlavhasining kinoyasi?', a: 'Paul o‘lgan kuni rasmiy axborotda «o‘zgarish yo‘q» deyiladi.' },
    ],
    odd: [
      { items: ['Behbudiy', 'Fitrat', 'Avloniy', 'Remark'], answer: 3, why: 'Remark — nemis yozuvchisi.' },
      { items: ['Hakimbiy', 'Rahimbiy', 'Ibrohimbiy', 'Kropp'], answer: 3, why: 'Kropp — Remark romanidan.' },
      { items: ['Kafka', 'Joys', 'Lorka', 'Fitrat'], answer: 3, why: 'Qolganlari modernizm vakillari.' },
    ],
    debate: [
      { claim: 'IV chorakning eng kuchli asari — «Abulfayzxon».', pro: 'Milliy fojia va katta g‘oya.', con: 'Remark romani butun insoniyatga tegishli.' },
      { claim: 'Tarixiy drama va urush romani bir g‘oyani aytadi.', pro: 'Ikkalasi ham hokimiyat va urush qurbonlari haqida.', con: 'Biri saroy fitnasi, ikkinchisi oddiy askar fojiasi.' },
    ],
    creative: [
      { task: 'Chorak asarlaridan biriga bitta test savoli tuzing.', time: 60 },
      { task: 'Yil davomida o‘rgangan eng sevimli asaringizni bir gapda tavsiya qiling.', time: 60 },
      { task: 'Abulfayzxon va Paul uchrashsa, nima deb gaplashardi? 2 gap.', time: 120 },
    ],
  },

  /* ===================== 68. CHSB tahlili ===================== */
  {
    id: 'ad10-chsb-4-tahlil',
    source: 'IV chorak • 68-dars • CHSB tahlili',
    title: 'CHSB tahlili',
    short: '4-CHSB natijalari, ko‘p uchragan xatolar va yil yakuni: o‘rganilganlar xaritasi',
    theme: { emoji: '🌱', grad: 'from-gray-800 via-emerald-700 to-sky-500', border: 'border-sky-200', tag: 'Xatolar ustida ishlash • yil yakuni' },
    lesson: [
      {
        title: 'Xato — o‘sish nuqtasi',
        emoji: '🌱',
        text: 'Natijalarni birga ko‘rib chiqamiz va butun yilni yakunlaymiz.',
      },
      {
        title: 'Natijalar xaritasi',
        emoji: '📊',
        text: 'Ustoz sinf natijalarini shu jadvalga to‘ldiradi:',
        table: {
          head: ['Qism', 'Eng yaxshi bajarildi', 'Eng ko‘p xato'],
          rows: [
            ['Test', '…', '…'],
            ['Moslashtirish', '…', '…'],
            ['Qisqa javob', '…', '…'],
          ],
        },
        note: 'Maslahat: «Natijalar» bo‘limidagi sinf statistikasidan foydalaning.',
      },
      {
        title: 'Ko‘p uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Obrazlarni chalkashtirish', d: 'Hakimbiy (ota) va Rahimbiy (o‘g‘il); Kemmerix va Kropp.' },
          { e: '📅', t: 'Sanalarni adashtirish', d: '1913 — «Turon», 1924 — «Abulfayzxon», 1929 — Remark romani.' },
          { e: '🌀', t: 'Yo‘nalishlarni aralashtirish', d: 'Modernizm (ichki olam, yangi shakl) va realizm (hayot haqiqati).' },
          { e: '✏️', t: 'Dalilsiz javob', d: 'Qisqa javobda matndan lavha keltirmaslik.' },
        ],
      },
      {
        title: 'Qanday tuzatamiz?',
        emoji: '🛠️',
        steps: [
          { e: '1️⃣', t: 'Xatoni toping', d: 'Ish varaqangizdagi har bir xatoni doiraga oling.' },
          { e: '2️⃣', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni noto‘g‘ri tushundimmi?' },
          { e: '3️⃣', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga to‘g‘ri javobni yozing.' },
          { e: '4️⃣', t: 'Qoida chiqaring', d: '«Keyingi safar … qilaman» deb bir gap yozing.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Daftaringizda «Xatolar ustida ishlash» sahifasini oching va 4 qadamni bajaring.', sec: 600 },
      },
      {
        title: 'Yil xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🍂', t: 'I chorak', d: '«Go‘ro‘g‘li», «Iliada», «Odisseya» va «Alpomish».' },
          { e: '❄️', t: 'II chorak', d: '«Qutadg‘u bilig», «Saddi Iskandariy», «Don Kixot».' },
          { e: '🌷', t: 'III chorak', d: 'Mashrab, Ogahiy, shoiralar, Muqimiy, «Yevgeniy Onegin».' },
          { e: '☀️', t: 'IV chorak', d: 'Jadidlar, «Abulfayzxon», modernizm, Remark.' },
        ],
        vs: {
          q: 'Yilning eng esda qolgan asari?',
          a: { t: 'O‘zbek adabiyoti', pts: ['«Saddi Iskandariy»', '«Abulfayzxon»'] },
          b: { t: 'Jahon adabiyoti', pts: ['«Don Kixot»', '«G‘arbiy frontda o‘zgarish yo‘q»'] },
        },
      },
    ],
    pairs: [
      ['Hakimbiy', 'Rahimbiyning otasi'],
      ['Rahimbiy', 'taxtni egallagan o‘g‘il'],
      ['1913', '«Turon» teatri'],
      ['1924', '«Abulfayzxon» nashri'],
      ['1929', 'Remark romani'],
      ['modernizm', 'ichki olam va yangi shakl'],
      ['realizm', 'hayot haqiqati'],
      ['Kemmerix', 'botinkasi qolgan askar'],
    ],
    quiz: [
      { q: 'Rahimbiyning otasi?', options: ['Hakimbiy', 'Ibrohimbiy', 'Abulfayzxon', 'Nodirshoh'], answer: 0 },
      { q: '«Abulfayzxon» qachon chop etilgan?', options: ['1924', '1913', '1929', '1938'], answer: 0 },
      { q: 'Remark romani qachon chop etilgan?', options: ['1929', '1924', '1918', '1970'], answer: 0 },
      { q: 'Modernizmning belgisi?', options: ['ichki olam va yangi shakl', 'tipik xarakter', 'epik qahramon', 'aruz vazni'], answer: 0 },
      { q: 'Xato ustida ishlashning oxirgi qadami?', options: ['qoida chiqarish', 'xatoni topish', 'ishni yashirish', 'baho so‘rash'], answer: 0 },
      { q: 'I chorakda qaysi doston o‘rganilgan?', options: ['«Go‘ro‘g‘li»', '«Saddi Iskandariy»', '«Yevgeniy Onegin»', '«Abulfayzxon»'], answer: 0 },
      { q: '«Don Kixot» qaysi chorakda o‘rganilgan?', options: ['II chorak', 'I chorak', 'III chorak', 'IV chorak'], answer: 0 },
    ],
    sort: {
      categories: ['I–II chorak', 'III–IV chorak'],
      items: [
        { text: '«Iliada»', cat: 0 }, { text: '«Yevgeniy Onegin»', cat: 1 },
        { text: '«Qutadg‘u bilig»', cat: 0 }, { text: 'Mashrab', cat: 1 },
        { text: '«Don Kixot»', cat: 0 }, { text: '«Abulfayzxon»', cat: 1 },
        { text: '«Go‘ro‘g‘li»', cat: 0 }, { text: 'Remark', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Yil davomida', items: ['«Go‘ro‘g‘li»', '«Iliada»', '«Qutadg‘u bilig»', '«Saddi Iskandariy»', '«Don Kixot»', 'Mashrab', '«Yevgeniy Onegin»', '«Abulfayzxon»', 'Remark'] },
    ],
    qa: [
      { q: 'Xato ustida ishlashning 4 qadami?', a: 'Xatoni topish, sababini aniqlash, to‘g‘risini yozish, qoida chiqarish.' },
      { q: 'Obrazlarni chalkashtirmaslik uchun nima qilish kerak?', a: 'Har asar uchun obrazlar jadvalini yuritish.' },
      { q: 'Modernizm va realizmni qanday farqlaymiz?', a: 'Realizm hayotni boricha, modernizm ichki olamni shartli va yangi shaklda tasvirlaydi.' },
      { q: 'Yil davomida qaysi davrlar o‘rganildi?', a: 'Qadimgi dunyodan XX asr birinchi yarmigacha: o‘zbek va jahon adabiyoti.' },
      { q: 'Kelasi yilga qanday maslahat?', a: 'Asarlarni to‘liq o‘qish, obrazlar jadvali, dalil bilan javob berish.' },
    ],
    odd: [
      { items: ['xatoni topish', 'sababini aniqlash', 'qoida chiqarish', 'ishni yashirish'], answer: 3, why: 'Qolganlari xato ustida ishlash qadamlari.' },
      { items: ['1913', '1924', '1929', '2029'], answer: 3, why: 'Qolganlari IV chorak sanalari.' },
      { items: ['Hakimbiy', 'Rahimbiy', 'Ulfat', 'Kat'], answer: 3, why: 'Kat — Remark romanidan.' },
    ],
    debate: [
      { claim: 'Xatolarni tahlil qilish yangi mavzudan muhimroq.', pro: 'Xato tuzatilmasa, takrorlanadi.', con: 'Vaqt cheklangan, oldinga yurish kerak.' },
      { claim: 'Adabiyot darsi hayotga tayyorlaydi.', pro: 'Asarlar insonni tushunishga o‘rgatadi.', con: 'Amaliy ko‘nikmalar boshqa fanlarda.' },
    ],
    creative: [
      { task: '«Bu yil adabiyot menga … o‘rgatdi» deb bir gap yozing.', time: 60 },
      { task: 'Yilning eng sevimli qahramoniga bir gaplik xat yozing.', time: 90 },
      { task: 'Kelasi yil 10-sinfga keladiganlarga bitta maslahat yozing.', time: 60 },
    ],
  },
];


export const ADABIYOT_10_BASE = [...ADABIYOT_10, ...ADABIYOT_10_P2, ...ADABIYOT_10_P3, ...ADABIYOT_10_P4, ...ADABIYOT_10_P5, ...ADABIYOT_10_P6, ...ADABIYOT_10_P7];
