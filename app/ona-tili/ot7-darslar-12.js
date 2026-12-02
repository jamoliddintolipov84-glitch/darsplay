/* 7-sinf Ona tili — 56–60-darslar (darslik: «Ona tili 7», RTM, 2022, 123–132-betlar).
   Zamonaviy mualliflar matnlari bayon qilingan. Uyga vazifa yo‘q. */

export const OT7_D12 = {
  /* ───────────── 56-dars. Mustahkamlash ───────────── */
  'ot7-56': [
    {
      title: 'Mustahkamlash',
      emoji: '🧱',
      text: '«Fizika» va «Elektromobil» mavzularida o‘rganganlarimizni takrorlaymiz.',
      tree: {
        root: 'Nimalarni o‘rgandik?',
        branches: [
          { e: '➖', t: 'Tire', ex: ['izoh oldidan', 'ta’rifda ega va kesim orasida'] },
          { e: '🔸', t: 'Vergul', ex: ['uyushiq bo‘laklar', 'kirish so‘zlar', 'qo‘shma gap qismlari'] },
          { e: '🔠', t: 'Qisqartmalar', ex: ['BMT', 'AQSh', 'BMTga'] },
          { e: '🏷️', t: 'Kelishiklar', ex: ['belgili', 'belgisiz'] },
        ],
      },
    },
    {
      title: 'Belgili yoki belgisiz?',
      emoji: '🤔',
      text: 'Qaysi gapda tushum kelishigini tushirib qoldirish mumkin?',
      compare: {
        labels: ['Belgili — shart', 'Belgisiz — mumkin'],
        rows: [
          { bad: 'Bozorda Salimani ko‘rdik.', good: 'Bozorda handalak ko‘rdik.', why: 'Kishi nomi — doim belgili.' },
          { bad: 'Jobir ovqatni to‘yib yedi.', good: 'Jobir to‘yib ovqat yedi.', why: 'Orada so‘z bor — belgili.' },
          { bad: 'Biz uni ko‘rishga bordik.', good: 'Biz yo‘lbars ko‘rishga bordik.', why: 'Olmosh — doim belgili.' },
          { bad: 'Uyni bir haftada qurib bo‘ldik.', good: 'Hamma uy qurishga kelyapti.', why: 'Aniq uy — belgili.' },
        ],
      },
    },
    {
      title: 'Vergul qayerda uyushiq bo‘laklar orasida?',
      emoji: '🔸',
      sents: {
        items: [
          { s: 'Kitob{,|uyushiq} qalam{,|uyushiq} ruchka{,|uyushiq} daftar — hammasini oldim.' },
          { s: 'O‘qituvchi sekin{,|uyushiq} ammo vahimali ohangda gapira boshladi.' },
          { s: 'O‘ylab qarasam{,|qo‘shma gap} hamma narsam bor ekan.' },
          { s: 'Fizika{,|uyushiq} kimyo{,|uyushiq} biologiya kabi fanlar qiziq edi.' },
        ],
      },
    },
    {
      title: 'So‘zlar tarixi',
      emoji: '📜',
      text: 'Eshqobil Shukurning «Boboso‘z izidan» kitobidagi kuzatishlar bayoni:',
      cards: [
        { e: '🕊️', t: '«Tayyor» va «tayr»', d: '«Tayr» — qush. Navoiyning «Lison ut-tayr» — «Qush tili» dostoni bor. «Tayyor» so‘zining ildizi ham «uchishga shay» ma’nosiga borib taqaladi.' },
        { e: '🥩', t: '«Surbet»', d: '«Sur» — quritilgan, qotib qolgan go‘sht. Yuzi qattiq, uyalmaydigan odamni shundan «surbet» deyishadi.' },
      ],
      memo: { e: '💡', d: 'So‘zlar ham tarixga ega: ularning ildizini bilish so‘zni chuqurroq tushunishga yordam beradi.' },
    },
    {
      title: '«Karim maktabga otlandi»',
      emoji: '🎒',
      doc: {
        title: 'Namuna (uyushiq bo‘laklar bilan)',
        text: 'Karim erta turdi, yuvindi, nonushta qildi. Sumkasiga kitob, daftar, qalamdon va sport kiyimini soldi. Onasi, singlisi va buvisi bilan xayrlashdi. Ko‘chada salqin, toza, musaffo havo uni quvnoq kayfiyatga soldi.',
        from: 'Sinf uchun namuna',
      },
    },
  ],

  /* ───────────── 57-dars. 4-BSB. Matnni davom ettirish ───────────── */
  'ot7-57': [
    {
      title: '4-BSB. Matnni davom ettirish',
      emoji: '📝',
      text: 'Bo‘lim yakunidagi summativ baholash. Berilgan matn boshlanmasini mantiqan davom ettirasiz.',
      facts: [
        { n: '25', l: 'ball' },
        { n: '40', l: 'daqiqa (taxminiy)' },
        { n: '2', l: 'qism: mazmun va savodxonlik' },
      ],
    },
    {
      title: 'Namuna boshlanma',
      emoji: '🚗',
      doc: {
        title: 'Davom ettiring',
        text: 'Ertalab dadam hovliga kirib: «Bugun yangi mashinamizni olib kelamiz!» — dedi. Hamma quvonib ketdi. Lekin dadam keltirgan mashina odatdagilardan butunlay boshqacha edi: u ovozsiz yurar, benzin quyiladigan joyi ham yo‘q edi...',
        from: 'Ustoz tuzgan namuna — darslikdagi BSB topshirig‘i bilan almashtirish mumkin',
      },
    },
    {
      title: 'Matnni qanday davom ettiramiz?',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Boshlanmani o‘qing', d: 'Kim? Qayerda? Qanday muammo yoki sir bor?' },
        { e: '2', t: 'Reja tuzing', d: 'Rivoj, eng qiziq joy, yakun — uchta qadam.' },
        { e: '3', t: 'Uslubni saqlang', d: 'Qahramon ismlari, vaqt va hikoya ohangi o‘zgarmasin.' },
        { e: '4', t: 'Yozing', d: '8–12 gap: uyushiq bo‘lak, ko‘chirma gap, qisqartma so‘z ishlating.' },
        { e: '5', t: 'Tekshiring', d: 'Imlo, tinish belgilari, kelishik qo‘shimchalari.' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📊',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Boshlanma bilan mantiqiy bog‘liqlik', '5'],
          ['Voqea rivoji va yakuni', '5'],
          ['So‘z boyligi, tasviriy vositalar', '4'],
          ['Imlo', '5'],
          ['Tinish belgilari', '4'],
          ['Husnixat, tartib', '2'],
          ['Jami', '25'],
        ],
      },
    },
  ],

  /* ───────────── 58-dars. «Tutilmay gapiraman». Gap urg‘usi ───────────── */
  'ot7-58': [
    {
      title: 'Tutilmay gapiraman',
      emoji: '🎤',
      text: 'Bu mavzuda ravon nutq, taqdimot, talaffuz, gap urg‘usi va egalik shakllarini o‘rganamiz.',
      cards: [
        { e: '⏩', t: 'Juda tez', d: 'Tinglovchi ulgurmaydi.' },
        { e: '🔉', t: 'Juda past', d: 'Orqa partalar eshitmaydi.' },
        { e: '😶', t: '«Ee... mm...»', d: 'Ortiqcha to‘xtalishlar fikrni bo‘ladi.' },
        { e: '👀', t: 'Yerga qarash', d: 'Tinglovchi bilan aloqa yo‘qoladi.' },
      ],
    },
    {
      title: 'Ko‘pchilik oldida qo‘rqish',
      emoji: '😰',
      text: 'Umida Sadatova maqolasi bayoni: ba’zi bolalar doskaga chiqqanda yoki tabrik so‘zlaganda terlab, gapini unutib qo‘yadi. Muallif bunday qo‘rquvni ilmiy nomlar bilan ataydi va kundalik tutib, fikrlarini yaqin do‘stiga o‘qitishni maslahat beradi.',
      compare: {
        plain: true,
        labels: ['Atama', 'Ma’nosi'],
        rows: [
          { bad: 'Peyrofobiya', good: 'ko‘pchilik oldida so‘zlashdan qo‘rqish' },
          { bad: 'Atixifobiya', good: 'xato qilish, kulgiga qolishdan qo‘rqish' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu — tashxis emas, oddiy hayajon ko‘pchilikda bo‘ladi. Omma oldida so‘zlash qo‘rquvi ko‘proq «glossofobiya» deb ham ataladi. Kuchli qo‘rquv uzoq davom etsa, maktab psixologiga murojaat qiling.' },
    },
    {
      title: 'Gap urg‘usi',
      emoji: '📢',
      rule: 'Gap tarkibidagi bo‘laklardan birining boshqalariga nisbatan kuchliroq, ta’kidlab talaffuz qilinishiga gap urg‘usi yoki mantiqiy urg‘u deyiladi.',
      sents: {
        items: [
          { s: '{Sojida|aynan Sojida, boshqa kishi emas} birinchi o‘rinni oldi.' },
          { s: 'Sojida {birinchi|aynan birinchi o‘rin} o‘rinni oldi.' },
          { s: 'Sojida teatrga {kecha|qachon?} borgan edi.' },
          { s: 'Sojida kecha {teatrga|qayerga?} borgan edi.' },
        ],
      },
      memo: { e: '✍️', t: 'Yozuvda', d: 'Urg‘u olgan bo‘lak kesimdan bitta oldin joylashgani ma’qul.' },
    },
    {
      title: 'Urg‘u ma’noni o‘zgartiradi',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['Gap', 'Savolga javob'],
        rows: [
          { bad: 'Akam bugun Samarqandga ketdi.', good: 'Qayerga? — Samarqandga.' },
          { bad: 'Akam Samarqandga bugun ketdi.', good: 'Qachon? — bugun.' },
          { bad: 'Bugun Samarqandga akam ketdi.', good: 'Kim? — akam.' },
        ],
      },
    },
    {
      title: 'Xat: «Do‘stim Ahmad!»',
      emoji: '✉️',
      text: 'Aziz Nesinning «G‘aroyib bolalar» asaridagi xat bayoni: Zaynab Istanbuldan Anqaraga ko‘chib o‘tgach, va’dasiga ko‘ra do‘stiga xat yozadi — yangi uy, yangi maktab, yangi o‘rtoqlar haqida hikoya qiladi va eski sinfdoshlarini sog‘inganini aytadi.',
      steps: [
        { e: '🎙️', t: 'Ovoz yozing', d: 'Xatni telefoningizga ifodali o‘qib yozib oling.' },
        { e: '👂', t: 'Tinglang', d: 'Urg‘u to‘g‘ri tushdimi? Tez yoki sekin emasmi?' },
        { e: '📒', t: 'Qayd eting', d: 'Kamchiliklarni yondaftarchaga yozing.' },
        { e: '🔁', t: 'Qayta o‘qing', d: 'Kamchiliklarni tuzatib, yana yozib oling.' },
      ],
    },
  ],

  /* ───────────── 59-dars. Omma oldida nutq so‘zlash qoidalari ───────────── */
  'ot7-59': [
    {
      title: 'Hasan doskada',
      emoji: '🧑‍🏫',
      art: 'qalam',
      text: 'Muhabbat Hamidova hikoyasi bayoni: Hasan uyatchan bola — tanaffusda ustozidan darsni yolg‘iz so‘rashni iltimos qiladi. Dildora opa uning eng yaqin ikki do‘stini chaqirtiradi. Hasan ko‘zini yumib she’rni to‘xtamay aytib beradi, do‘stlari qarsak chaladi. Ustoz «besh» qo‘yadi, ammo bir shart bilan: keyingi safar ko‘zini ochib, butun sinf oldida javob beradi.',
    },
    {
      title: 'Ustozning donoligi',
      emoji: '💡',
      steps: [
        { e: '1', t: 'Rad etmadi', d: 'Hasanni sinf oldida sharmanda qilmadi.' },
        { e: '2', t: 'Kichik auditoriya', d: 'Avval faqat ikki yaqin do‘st oldida so‘zlatdi.' },
        { e: '3', t: 'Rag‘batlantirdi', d: 'Qarsak va «besh» — muvaffaqiyat hissi.' },
        { e: '4', t: 'Keyingi qadam', d: 'Endi butun sinf oldida, ko‘zni ochib javob berish.' },
      ],
      memo: { e: '🪜', d: 'Qo‘rquvni kichik qadamlar bilan yengish mumkin.' },
    },
    {
      title: 'Nutq so‘zlashga 5 tavsiya',
      emoji: '🗣️',
      cards: [
        { e: '💪', t: 'Ishonch bilan boshlang', d: 'Birinchi gapni qat’iy ohangda ayting.' },
        { e: '👁️', t: 'Ko‘zga qarang', d: 'Zaldagi turli odamlarga navbat bilan.' },
        { e: '🐢', t: 'Shoshilmang', d: 'Muhim joyda pauza qiling.' },
        { e: '📢', t: 'Urg‘uni to‘g‘ri qo‘ying', d: 'Asosiy fikrni ovoz bilan ajrating.' },
        { e: '🔁', t: 'Mashq qiling', d: 'Oyna oldida, oilangiz oldida takrorlang.' },
      ],
    },
    {
      title: '«Kim ifodali o‘qiy oladi?»',
      emoji: '🏆',
      steps: [
        { e: '1', t: 'Qog‘oz tayyorlang', d: 'Qayd yozish uchun bir necha varaq.' },
        { e: '2', t: 'Rollarga bo‘ling', d: 'Muallif, Hasan, Dildora opa, Zuhra.' },
        { e: '3', t: 'Kuzating', d: 'Yutuq va kamchiliklarni qayd eting.' },
        { e: '4', t: 'Qaydni bering', d: 'Har kim o‘z nutqi haqidagi qaydni oladi.' },
      ],
    },
    {
      title: 'Bosh harf imlosi',
      emoji: '🔤',
      text: 'Hasan she’r aytganda atrofida kimlar bor edi?',
      sents: {
        items: [
          { s: '{Dildora|ism} opa — ustozi.' },
          { s: '{Zuhra|ism} — singlisi.' },
          { s: '{Hojiakbar|ism} va {Iroda|ism} — o‘rtoqlari.' },
          { s: 'She’r: Tolib Yo‘ldoshning {«Mohir qo‘llar qo‘shig‘i»|asar nomi — qo‘shtirnoqda}.' },
        ],
      },
    },
  ],

  /* ───────────── 60-dars. Nutq madaniyati. Egalik shakllari ───────────── */
  'ot7-60': [
    {
      title: 'Egalik qo‘shimchalari',
      emoji: '👤',
      rule: 'Egalik shakli shaxs, narsa, voqea-hodisa, o‘rin-joyning qaysi shaxs va songa tegishli ekanini bildiradi.',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I shaxs', 'ona-m, nutq-im', 'ona-miz, nutq-imiz'],
          ['II shaxs', 'ona-ng, nutq-ing', 'ona-ngiz, nutq-ingiz'],
          ['III shaxs', 'ona-si, nutq-i', 'ona-si, nutq-(lar)i'],
        ],
      },
      memo: { e: '💡', d: 'Fe’lga qo‘shilsa, bajaruvchini bildiradi: o‘qiganim o‘zimga foyda.' },
    },
    {
      title: 'k, q → g, g‘',
      emoji: '🔄',
      rule: 'Tilak, so‘roq, yoshlik singari so‘zlarga egalik qo‘shimchasi qo‘shilganda ko‘p hollarda oxirgi k, q tovushi g va g‘ tarzida talaffuz qilinadi va shunday yoziladi.',
      morph: {
        items: [
          { parts: [{ t: 'tila' }, { t: 'g', c: 'rose' }, { t: 'i', l: 'egalik' }], d: 'tilak' },
          { parts: [{ t: 'so‘ro' }, { t: 'g‘', c: 'rose' }, { t: 'i', l: 'egalik' }], d: 'so‘roq' },
          { parts: [{ t: 'yutu' }, { t: 'g‘', c: 'rose' }, { t: 'i', l: 'egalik' }], d: 'yutuq → yutug‘i' },
          { parts: [{ t: 'yura' }, { t: 'g', c: 'rose' }, { t: 'im', l: 'egalik' }], d: 'yurak' },
        ],
      },
    },
    {
      title: 'i tushadi yoki o‘zgarmaydi',
      emoji: '✂️',
      compare: {
        plain: true,
        labels: ['i unlisi tushadi', 'Hech o‘zgarmaydi'],
        rows: [
          { bad: 'bo‘g‘iz → bo‘g‘zi', good: 'nutq → nutqi' },
          { bad: 'o‘g‘il → o‘g‘li', good: 'huquq → huquqi' },
          { bad: 'og‘iz → og‘zim', good: 'idrok → idroki' },
          { bad: 'ko‘ngil → ko‘nglim', good: 'axloq → axloqi' },
        ],
      },
    },
    {
      title: 'Qaysi biri to‘g‘ri?',
      emoji: '✅',
      compare: {
        rows: [
          { bad: 'o‘rtoqim', good: 'o‘rtog‘im' },
          { bad: 'shaharim', good: 'shahrim' },
          { bad: 'istakim', good: 'istagim' },
          { bad: 'o‘rinim', good: 'o‘rnim' },
          { bad: 'idrogim', good: 'idrokim' },
        ],
      },
    },
    {
      title: 'Qarashlilik emas — xoslik',
      emoji: '🏙️',
      rule: 'Ba’zan III shaxs egalik qo‘shimchasi qarashlilikni emas, xoslik ma’nosini ifodalaydi. Bunda oldingi so‘z bosh kelishikda qo‘llanadi, -ning qo‘yib bo‘lmaydi.',
      sents: {
        items: [
          { s: 'Navoiy {viloyati|Navoiy nomli viloyat}' },
          { s: 'futbol {o‘yini|futbol nomli o‘yin}' },
          { s: '«KIA» {kompaniyasi|«KIA» nomli kompaniya}' },
          { s: 'Toshkent {shahri|xoslik}, «Ashxobod» {bog‘i|xoslik}' },
        ],
      },
    },
  ],
};
