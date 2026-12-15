/* 9-sinf Ona tili — I bo‘lim «Ona yurt» (darslik, 2025: 7–28-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D1 = {
  /* ───────────── 1-dars. «O‘lkamizning asl farzandlari». Sinonimlar ───────────── */
  'ot9-1': [
    {
      title: '«O‘lkamizning asl farzandlari»',
      emoji: '📜',
      text: 'XX asr boshlarida yurtimizda millat yukini yelkasiga olgan ziyolilar — jadidlar maydonga chiqdi. Ular xalqini ma’rifatli, ozod va taraqqiy etgan holda ko‘rishni istadi.',
      quote: { text: 'Vatanni sevish unga xizmat qilishdir.', by: 'Hikmat' },
      cards: [
        { e: '🏫', t: 'Yangi usul maktablari', d: 'Bepul ta’lim, yangi darsliklar, kutubxonalar.' },
        { e: '🎓', t: 'Xorijda o‘qish', d: 'Yuzlab yoshlar Germaniya, Turkiya, Rossiya dorilfununlariga yuborildi.' },
        { e: '🎭', t: 'Teatr va matbuot', d: 'Gazeta, jurnal va sahna orqali xalq dunyoqarashini o‘zgartirish.' },
      ],
    },
    {
      title: 'Jadidlar kimlar edi?',
      emoji: '🕯️',
      steps: [
        { e: '💰', t: 'Boylikni millatga', d: 'Ko‘pi badavlat oilalar farzandlari edi, lekin boyligini xalq ma’rifatiga sarfladi.' },
        { e: '📚', t: 'Ma’rifat yo‘li', d: 'Taraqqiyotning kaliti — ilm va ma’rifat ekanini angladi.' },
        { e: '⛓️', t: 'Qatag‘on', d: 'Mustamlakachilik tuzumi ularni «qatag‘on mashinasi»da nobud qildi.' },
      ],
      examples: ['Mahmudxo‘ja Behbudiy', 'Munavvarqori Abdurashidxonov', 'Abdulla Avloniy', 'Abdurauf Fitrat', 'Cho‘lpon', 'Abdulla Qodiriy', 'Elbek', 'Botu'],
      memo: { e: '🔑', t: 'Matn g‘oyasi', d: 'Millatning bilimsizlik botqog‘idan qutulishining yagona yo‘li — ma’rifat bayrog‘ini mahkam tutish.' },
    },
    {
      title: 'Sinonimlar va sinonimik qator',
      emoji: '👯',
      rule: 'Sinonimlar — shakli har xil, ma’nosi bir xil yoki yaqin bo‘lgan so‘zlar. Bir nechta sinonimdan tuzilgan qator sinonimik qator deyiladi.',
      morph: {
        title: 'Sinonimik qator',
        items: [
          { parts: [{ t: 'yuz', l: 'betaraf', c: 'blue' }, { t: 'bet', l: 'so‘zlashuv', c: 'firuza' }, { t: 'chehra', l: 'badiiy', c: 'violet' }, { t: 'aft', l: 'salbiy', c: 'rose' }] },
          { parts: [{ t: 'universitet', l: 'hozirgi', c: 'blue' }, { t: 'dorilfunun', l: 'eskirgan', c: 'amber' }] },
        ],
      },
      memo: { d: 'Qatordagi umumiy, betaraf so‘z — dominanta (bosh so‘z). Boshqalari unga ma’no nozikligi, uslubi yoki bahosi bilan farq qiladi.' },
    },
    {
      title: 'Matndagi so‘zlar va sinonimlari',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Ular xalqini ma’rifatli ko‘rishni {istadi|xohladi}.' },
          { s: 'Jadidlar millat yukini {yelkasiga oldi|zimmasiga oldi}.' },
          { s: 'Yoshlar xorijiy {dorilfununlarga|universitetlarga} yuborildi.' },
          { s: 'Ular xalqni ilmga {undadi|da’vat qildi}.' },
          { s: 'Ular {astoydil|sidqidildan} xizmat qildi — yurtning {asl|chinakam} farzandlari.' },
        ],
      },
      memo: { e: '⚠️', d: 'Sinonimni so‘zning aynan shu gapdagi ma’nosiga qarab tanlang: «asl farzand» — chinakam farzand, lekin «asl nusxa» — original nusxa.' },
    },
    {
      title: 'Javobga savol tuzish (1.2)',
      emoji: '❓',
      text: 'Savol so‘zi javobdagi qaysi qismga qaratilganini aniqlaymiz:',
      sents: {
        items: [
          { s: 'XX asr boshlarida {ma’rifatli ziyolilar avlodi|qanday avlod?} maydonga chiqdi.' },
          { s: 'Jadidlar boyligini {xalq ma’rifati uchun|nima uchun?} sarflagan.' },
          { s: 'Jadidlar {xalqning asl holini ko‘rsatish uchun|nima maqsadda?} teatr ochgan.' },
        ],
      },
    },
    {
      title: 'Imlo (1.5)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'turmish, tuzim', good: 'turmush, tuzum' },
          { bad: 'aksaryat', good: 'aksariyat' },
          { bad: 'hohlamoq', good: 'xohlamoq' },
          { bad: 'kutibxona', good: 'kutubxona' },
          { bad: 'zexnli', good: 'zehnli' },
          { bad: 'tiatr, faolyat', good: 'teatr, faoliyat' },
          { bad: 'Germanya, Turkeya, Rassiya', good: 'Germaniya, Turkiya, Rossiya' },
          { bad: 'sa’yi harakat', good: 'sa’y-harakat' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Undoshlarning talaffuzi va imlosi ───────────── */
  'ot9-2': [
    {
      title: 'Undosh tovushlarning talaffuzi va imlosi',
      emoji: '👂',
      text: '«Iptido» deymiz, lekin «ibtido» yozamiz. «Maza» deymizmi yoki «mazza»? Talaffuz va yozuv har doim bir xil emas.',
      rule: 'So‘z tarkibida kelgan ayrim undosh tovushlar talaffuzi va imlosi bir-biridan farq qiladi. Bunday so‘zlar talaffuziga qarab emas, asliga muvofiq yoziladi.',
      tree: {
        root: 'Uchta qoida',
        branches: [
          { e: '🔉', t: '1. Jarangli → jarangsiz eshitiladi', d: 'Asliga muvofiq jarangli yoziladi.', ex: ['ibtido', 'barg', 'rizq'] },
          { e: '✌️', t: '2. Ikkilanib eshitiladi', d: 'Bitta yoziladi.', ex: ['ovora', 'maza'] },
          { e: '☝️', t: '3. Bitta eshitiladi', d: 'Ikkita yoziladi.', ex: ['muassasa', 'grammatika'] },
        ],
      },
    },
    {
      title: '1-qoida: jarangli undosh jarangsizlashadi',
      emoji: '🔉',
      text: 'So‘z oxirida va ba’zan o‘rtasida kelgan jarangli undosh jarangsiz eshitilsa ham, jarangli yoziladi:',
      compare: {
        labels: ['Shunday eshitiladi', 'Shunday yoziladi'],
        rows: [
          { bad: 'iptido (b → p)', good: 'ibtido, mubtalo, oftob' },
          { bad: 'aftobus (v → f)', good: 'avtobus, avtomat, avtor' },
          { bad: 'estalik (d → t)', good: 'esdalik, band, tadqiqot' },
          { bad: 'risq (z → s)', good: 'rizq, iztirob, tuzsiz' },
          { bad: 'bark (g → k)', good: 'barg, pedagog, tug‘gan' },
        ],
      },
      memo: { e: '🔑', t: 'Tekshirish usuli', d: 'So‘zga unli bilan boshlanuvchi qo‘shimcha qo‘shing: barg → bargi, kitob → kitobi, rizq → rizqi. Endi asl tovush aniq eshitiladi.' },
    },
    {
      title: '2- va 3-qoida',
      emoji: '✌️',
      compare: {
        plain: true,
        labels: ['Ikkilanib eshitiladi → bitta yoziladi', 'Bitta eshitiladi → ikkita yoziladi'],
        rows: [
          { bad: 'ovora (ovvora emas)', good: 'muassasa (muasasa emas)' },
          { bad: 'maza (mazza emas)', good: 'ssenariy, stress' },
          { bad: 'melodrama', good: 'grammatika, kilovatt' },
          { bad: 'tanovul', good: 'mutaxassis, muvaffaq, kommunal' },
        ],
      },
      memo: { d: 'Ruscha-baynalmilal so‘zlarda qo‘sh harf ko‘p uchraydi: klass, metall, kommunal. Ammo: diler, drama, tajovuz — bitta harf bilan.' },
    },
    {
      title: 'Tushirib qoldirilgan harf (1.6)',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'fransu', c: 'slate' }, { t: 'z', l: 's eshitiladi', c: 'rose' }, { t: 'lar', c: 'slate' }] },
          { parts: [{ t: 'shogir', c: 'slate' }, { t: 'd', l: 't eshitiladi', c: 'rose' }, { t: 'lar', c: 'slate' }] },
          { parts: [{ t: 'mansa', c: 'slate' }, { t: 'b', l: 'p eshitiladi', c: 'rose' }, { t: 'parast', c: 'slate' }] },
          { parts: [{ t: 'ijo', c: 'slate' }, { t: 'd', c: 'rose' }, { t: 'korlik', c: 'slate' }] },
          { parts: [{ t: 'ba', c: 'slate' }, { t: 'd', c: 'rose' }, { t: 'xulq', c: 'slate' }] },
          { parts: [{ t: 'qas', c: 'slate' }, { t: 'd', c: 'rose' }, { t: 'dan', c: 'slate' }] },
          { parts: [{ t: 'ta', c: 'slate' }, { t: 'd', c: 'rose' }, { t: 'qiqot', c: 'slate' }] },
          { parts: [{ t: 'ta', c: 'slate' }, { t: 'q', c: 'rose' }, { t: 'simot', c: 'slate' }] },
        ],
      },
      memo: { d: 'Yana: ajabtovur, nadomat, iskabtopar, bunyodkor, tatbiq.' },
    },
    {
      title: 'Gaplarda tekshiramiz',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Kuzda {barglar|g yoziladi} sarg‘ayadi.' },
          { s: 'Ustozimga {esdalik|d yoziladi} sovg‘a qildim.' },
          { s: 'Bu ishga {mutaxassis|ss yoziladi} kerak.' },
          { s: 'Hamma narsa {ibtido|b yoziladi}dan boshlanadi.' },
          { s: 'Ovqatning {mazasi|bitta z} juda yaxshi.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Izohlar matni ───────────── */
  'ot9-3': [
    {
      title: 'Izohlar matni: munosabat va hissiyot',
      emoji: '💬',
      text: 'Telegram kanalida xabar: O‘zbekiston o‘smirlar terma jamoasi 9 kishi bo‘lib o‘ynab, Osiyo chempioni bo‘ldi! Xabar ostida muxlislar izoh yozdi.',
      chat: [
        { who: 'Muxlis 1', e: '😃', text: 'Qoyil, yigitlar!' },
        { who: 'Muxlis 2', e: '🏅', text: 'O‘zbegimning bukilmas irodasini ko‘rsatdingiz!', side: 'r' },
        { who: 'Muxlis 3', e: '🙏', text: 'Murabbiy va yigitlarga rahmat!' },
        { who: 'Reklama', e: '📢', text: 'Futbolni bepul ko‘rish uchun falon ilovadan foydalaning!', side: 'r' },
      ],
    },
    {
      title: 'Izohni qanday tahlil qilamiz?',
      emoji: '🔬',
      text: 'Matndan ma’lumot olishda uch narsaga qarang:',
      tree: {
        root: 'Izoh tahlili',
        branches: [
          { e: '📄', t: 'Mazmun', d: 'Muallif nima demoqchi?' },
          { e: '❤️', t: 'Munosabat', d: 'Qanday hissiyot bilan yozgan? (g‘urur, faxr, tashakkur)' },
          { e: '🎯', t: 'Maqsad', d: 'Nima uchun yozgan? (tabrik, tashakkur, reklama)' },
        ],
      },
    },
    {
      title: 'Hissiyot belgilari',
      emoji: '🧭',
      sents: {
        items: [
          { s: '{Qoyil|tan berish}, yigitlar{!|kuchli hissiyot}' },
          { s: '{Chempiooon|cho‘zib yozish = og‘zaki ohang}!' },
          { s: 'Murabbiy va yigitlarga {rahmat|tashakkur}.' },
          { s: 'Yerda {sher|obrazli ifoda}, samoda {burgutlar|obrazli ifoda}!' },
          { s: '{Farzandlarimiz|kattaroq yoshdagi muallif} bilan faxrlanamiz.' },
        ],
      },
    },
    {
      title: 'Ijtimoiy tarmoqda yozish odobi',
      emoji: '📏',
      compare: {
        labels: ['Odobsiz', 'Odobli'],
        rows: [
          { bad: 'Raqiblar hech nima emas!!!', good: 'Yigitlarimiz zo‘r o‘ynadi, raqib ham munosib edi.', why: 'Boshqalarni kamsitmang.' },
          { bad: 'ZO‘RRR!!! CHEMPIONLAR!!!', good: 'Tabriklaymiz! Siz bilan faxrlanamiz!', why: 'Faqat katta harf — baqirishdek.' },
          { bad: 'Faxr izohi ostida reklama', good: 'Mavzuga doir fikr', why: 'Reklama — odobsizlik.' },
        ],
      },
    },
    {
      title: 'Muhokama essesi rejasi',
      emoji: '⚖️',
      text: 'Mavzu: «Sport — yoshlarda vatanparvarlikni shakllantiruvchi eng ta’sirchan vosita» degan fikrga qo‘shilasizmi?',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Mavzuni tanishtiring, muammoni qo‘ying.' },
        { e: '⚽', t: '1-qarash', d: 'Sport tarafdorlari: bayroq ko‘tarilgan lahza, madhiya, faxr.' },
        { e: '📚', t: '2-qarash', d: 'Boshqa vositalar ham bor: ilm, san’at, mehnat.' },
        { e: '🎯', t: 'Xulosa', d: 'O‘z pozitsiyangiz va dalilingiz.' },
      ],
      memo: { e: '🧩', t: 'Topishmoq', d: 'Meni hammangiz eshitgansiz, lekin ko‘rmagansiz. Siz gapirmaguncha men gapirmayman. (Javob: aks-sado)' },
    },
  ],

  /* ───────────── 4-dars. «Bayroq». So‘z birikmalari ───────────── */
  'ot9-4': [
    {
      title: '«Bayroq» hikoyasi',
      emoji: '🚩',
      text: 'Bayram Ali Qo‘ldoshevning hikoyasi. Bolalar qo‘shni qishloq tengdoshlariga futbolda yutqazadi. G‘oliblar maktab hovlisidagi bayroqni «kubok» qilib olib ketmoqchi bo‘ladi...',
      art: 'bayroq',
      steps: [
        { e: '⚽', t: 'Mag‘lubiyat', d: 'Bolalar o‘yinda yutqazadi.' },
        { e: '😠', t: 'Xavf', d: 'Raqiblar bayroqni yechib olmoqchi bo‘ladi.' },
        { e: '💪', t: 'Birdamlik', d: 'Yutqazganlar bir zumda kuch-g‘ayratga to‘lib, bayroqni qaytarib oladi.' },
        { e: '🎖️', t: 'Yillar o‘tib', d: 'Ofitser bo‘lgan Rustam: bayroq — Vatan, uni baland ko‘targan qo‘llarni yengib bo‘lmaydi.' },
      ],
    },
    {
      title: 'Ruhiy holat tasviri',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['Muallif tasviri', 'Ruhiy holat'],
        rows: [
          { bad: 'Dami chiqqan pufakday shalvirab qolishdi; osmon enkayib qolgandek.', good: '😞 Tushkunlik, uyat' },
          { bad: 'Tok urganday sakrab turdik; palaxmon toshiday otildik.', good: '😠 G‘azab, g‘ayrat' },
          { bad: 'Ich-ichimizdan zavq va g‘urur toshib kelardi.', good: '😊 Faxr, birdamlik' },
        ],
      },
      memo: { d: 'Muallif holatni to‘g‘ridan to‘g‘ri aytmaydi («xafa bo‘ldik»), balki o‘xshatish bilan ko‘rsatadi: «dami chiqqan pufakday». Bu — badiiy tasvirning kuchi.' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['ofitser', 'harbiy unvonli komandir'],
          ['birdamlik', 'jipslik, bir maqsad yo‘lida birlashish'],
          ['sopqon', 'tosh otadigan rezinali qurol'],
          ['palaxmon', 'tosh otish uchun qadimiy moslama'],
          ['vazmin', 'og‘ir-bosiq, shoshilmaydigan'],
          ['mavj', 'to‘lqin, tebranish'],
        ],
      },
    },
    {
      title: 'So‘z birikmasining to‘g‘ri tuzilishi',
      emoji: '🧷',
      rule: 'Birikmada tobe so‘z hokim so‘zga to‘g‘ri qo‘shimcha bilan bog‘lanishi kerak. Ko‘p uchraydigan xato — qaratqich (-ning) o‘rniga tushum (-ni) qo‘shimchasini ishlatish.',
      morph: {
        items: [
          { parts: [{ t: 'millat-ning', l: 'tobe: kimning?', c: 'amber' }, { t: 'erk-i', l: 'hokim: nimasi?', c: 'blue' }] },
          { parts: [{ t: 'e’tiqod-iga', l: 'tobe: nimaga?', c: 'amber' }, { t: 'putur yetmoq', l: 'hokim', c: 'blue' }] },
          { parts: [{ t: 'sha’n-ini', l: 'tobe: nimani?', c: 'amber' }, { t: 'baland tutmoq', l: 'hokim', c: 'blue' }] },
        ],
      },
    },
    {
      title: 'Birikmadagi xatolar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'millatni erki', good: 'millatning erki', why: 'Kimning erki? → -ning.' },
          { bad: 'bayrog‘imizni mavjlanishiga', good: 'bayrog‘imizning mavjlanishiga', why: 'Nimaning mavjlanishi? → -ning.' },
          { bad: 'e’tiqodida putur yetmoq', good: 'e’tiqodiga putur yetmoq', why: 'Nimaga putur yetadi? → -ga.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri birikmalar: sha’nini baland tutmoq, hayotini baxshida etmoq, yo‘qlikka mahkum bo‘lmoq, hilpirab turishini ta’minlamoq.' },
    },
    {
      title: 'Sarlavha tanlash',
      emoji: '🏷️',
      text: 'Sarlavha matnning asosiy g‘oyasini yoki eng muhim voqeasini ifodalashi kerak:',
      cards: [
        { e: '🚩', t: '«Bayroq — Vatan»', d: 'G‘oyani ochiq aytadi.' },
        { e: '✊', t: '«Yengilmas qo‘llar»', d: 'Hikoya oxiridagi kalit jumladan.' },
        { e: '🤝', t: '«Birdamlik»', d: 'Bir so‘zda asosiy fazilat.' },
        { e: '⭐', t: '«Eng shirin xotira»', d: 'Rustamning nuqtai nazaridan.' },
      ],
    },
  ],

  /* ───────────── 5-dars. Kuchaytiruv-ta’kid qo‘shimchalari ───────────── */
  'ot9-5': [
    {
      title: 'Kuchaytiruv-ta’kid qo‘shimchalari',
      emoji: '💪',
      text: '«Onam keldilar» va «Onaginam keldilar» — farqni sezdingizmi? Ikkinchi gapda mehr, erkalash bor. Uni kichkina qo‘shimcha berdi.',
      rule: 'So‘z tarkibida kelgan ayrim qo‘shimchalar kuchaytiruv-ta’kid ma’nosini yuklaydi.',
      compare: {
        plain: true,
        labels: ['Oddiy gap', 'Qo‘shimchali gap'],
        rows: [
          { bad: 'Onam keldilar.', good: 'Onaginam keldilar. (erkalash)' },
          { bad: 'Bu sening ishing!', good: 'Bu sening ishing-ku! (ta’kid)' },
          { bad: 'Bu xona sovuq ekan.', good: 'Bu xona sovuqroq ekan. (daraja)' },
        ],
      },
    },
    {
      title: 'Qo‘shimchalar',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'do‘mboq' }, { t: 'qina', l: 'erkalash', c: 'rose' }], d: 'Bu bolakay do‘mboqqina — o‘ziga yarashadigan do‘mboq.' },
          { parts: [{ t: 'tez' }, { t: 'roq', l: 'daraja', c: 'amber' }], d: 'Tezroq yugur — yanada tez.' },
          { parts: [{ t: 'ko‘z yosh' }, { t: 'lar', l: 'davomiylik', c: 'firuza' }, { t: 'ini' }], d: 'Unsin ko‘z yoshlarini artdi — anchadan beri yig‘lagan.' },
        ],
      },
    },
    {
      title: 'Ta’kid yuklamalari',
      emoji: '✨',
      compare: {
        plain: true,
        labels: ['Yuklamasiz', 'Yuklama bilan'],
        rows: [
          { bad: 'Temurbek aqlli. (aqlliligi ma’lum bo‘ldi)', good: 'Temurbek aqlli-da. (oldindan hammaga ma’lum)' },
          { bad: 'Bu juda yaxshi! (kutilgandek)', good: 'Bu juda yaxshi-ku! (kutilganidan ham yaxshi)' },
          { bad: 'U kelib ketdi.', good: 'U keliboq ketdi. (juda qisqa fursatga)' },
        ],
      },
    },
    {
      title: 'Imlo qoidalari',
      emoji: '✏️',
      tree: {
        root: 'Qanday yoziladi?',
        branches: [
          { e: '🔗', t: '-gina / -kina / -qina', d: 'Qo‘shib. k dan keyin -kina; q dan keyin -qina; qolganlarida -gina.', ex: ['ozgina', 'kichikkina', 'do‘mboqqina', 'bog‘gina'] },
          { e: '➖', t: '-da, -ku', d: 'Chiziqcha bilan.', ex: ['aqlli-da', 'yaxshi-ku'] },
          { e: '🔗', t: '-oq / -yoq', d: 'Qo‘shib.', ex: ['keliboq', 'ertayoq', 'tundayoq'] },
        ],
      },
      memo: { e: '⚠️', d: '-da yuklamasini -da kelishik qo‘shimchasi bilan adashtirmang: uyda (qayerda?) — chiziqchasiz; bilasan-da — chiziqcha bilan.' },
    },
    {
      title: 'Mashq: ma’noni kuchaytiramiz',
      emoji: '🧪',
      sents: {
        items: [
          { s: 'U {sekingina|-gina} xonaga kirib oldi.', d: 'Hech kimga sezdirmay.' },
          { s: 'Ular {tundayoq|-yoq} yo‘lga chiqib ketishdi.' },
          { s: 'Do‘stim, bundan {ranjimang-da|-da}.' },
          { s: 'Shu {birgina|-gina} so‘z ko‘nglimni ko‘tardi.' },
        ],
      },
    },
    {
      title: '«Bayroq» so‘zining kelib chiqishi',
      emoji: '🚩',
      steps: [
        { e: '🪵', t: 'botruq', d: '«Botirmoq» ma’nosi: tuproqqa botirilgan tirgovuch.' },
        { e: '🧵', t: 'Qabila ramzi', d: 'Qadimgi turkiylar uning uchiga mato yoki ip osgan.' },
        { e: '🏳️', t: 'Davlat ramzi', d: '«Tuproqqa botirilgan yog‘och» — to‘lqinlangan davlat ramziga aylangan.' },
      ],
      memo: { d: 'Bayroqning sinonimlari: tug‘, alam, yalov.' },
    },
  ],

  /* ───────────── 6-dars. Tarixiy shaharlar. Fakt va fikr ───────────── */
  'ot9-6': [
    {
      title: '«O‘zbekistonning tarixiy shaharlari»',
      emoji: '🕌',
      video: A9['ot9-6'].video,
      text: 'Matnni o‘qishdan oldin sarlavhaga qarab uning turini taxmin qilamiz. Bu — tanishtirish mazmunidagi matn.',
      tree: {
        root: 'Matn turlari',
        branches: [
          { e: '📰', t: 'Xabar', d: 'Yangilikni yetkazadi.' },
          { e: '📣', t: 'Reklama', d: 'Mahsulotni targ‘ib qiladi.' },
          { e: '📋', t: 'Ko‘rsatma', d: 'Ishni qanday qilishni tushuntiradi.' },
          { e: 'ℹ️', t: 'Tanishtirish', d: 'Biror narsa haqida ma’lumot beradi.' },
          { e: '✊', t: 'Tashviqot', d: 'G‘oyaga chorlaydi.' },
        ],
      },
    },
    {
      title: 'To‘rt shahar',
      emoji: '🗺️',
      cards: [
        { e: '🏛️', t: 'Samarqand', d: 'Rim bilan tengdosh, 2750 yildan katta. Registon, Go‘ri Amir, Bibixonim, Ulug‘bek rasadxonasi.' },
        { e: '🧱', t: 'Xiva', d: '2500 yildan katta. Dishan qal’a va Ichan qal’a. 2024-yilda islom olamining turistik poytaxti.' },
        { e: '🕌', t: 'Buxoro', d: '140 dan ortiq me’moriy yodgorlik: Ark, Labihovuz, Ismoil Somoniy maqbarasi, Poyi Kalon.' },
        { e: '👑', t: 'Qo‘qon', d: 'Xudoyorxon saroyi — «Qo‘qon o‘rdasi»; XX asr boshida 67 ta madrasa.' },
      ],
      quote: { text: 'Samarqand sayqali ro‘yi zamin ast.', by: '«Samarqand — yer yuzining sayqali»' },
    },
    {
      title: 'So‘zlarning matndagi ma’nosi',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Shaharda tarixiy obidalar {bisyor|ko‘p}.' },
          { s: 'Bu {nodir|betakror} me’moriy yodgorlik.' },
          { s: '{Azim|buyuk} shahar sayyohlarni {rom etadi|o‘ziga tortadi}.' },
          { s: 'Xudoyorxonning {muhtasham|hashamatli} saroyi.' },
          { s: 'Buxoro — {muzey shahar|obidasi ko‘p shahar}.' },
        ],
      },
    },
    {
      title: 'Fakt va fikr',
      emoji: '⚖️',
      rule: 'Fakt — isbotlangan, hamma tomonidan tan olingan hukm. Fikr — shaxsiy qarash, sub’ektiv mulohaza.',
      compare: {
        plain: true,
        labels: ['Fakt', 'Fikr'],
        rows: [
          { bad: 'Xiva Dishan qal’a va Ichan qal’adan iborat.', good: 'Samarqand — dunyodagi eng chiroyli shahar.' },
          { bad: 'Buxoro amirlikning poytaxti bo‘lgan.', good: 'Qo‘qon — Sharqning durdonasi.' },
          { bad: 'Ismoil Somoniy maqbarasi Buxoroda joylashgan.', good: 'Bu yerga bir marta borgan odam qayta kelmay qolmaydi.' },
        ],
      },
    },
    {
      title: 'Faktcheking — faktni tekshirish',
      emoji: '🕵️',
      rule: 'Fakt tekshiruvi (faktcheking) — shubhali ma’lumotning ishonchliligini, hayotiy mantiqqa mosligini tekshirish.',
      steps: [
        { e: '👤', t: 'Manba', d: 'Kim, qachon aytgan?' },
        { e: '📚', t: 'Solishtirish', d: 'Ensiklopediya, darslik, rasmiy manbalar bilan.' },
        { e: '🧠', t: 'Mantiq', d: 'Hayotiy mantiqqa mosmi?' },
        { e: '✅', t: 'Xulosa', d: 'Ishonchli yoki ishonchsiz.' },
      ],
      compare: {
        labels: ['Tekshirsak — noto‘g‘ri', 'To‘g‘risi'],
        rows: [{ bad: 'Poyi Kalon ansambli Samarqandda joylashgan.', good: 'Poyi Kalon — Buxoroda.' }],
      },
    },
  ],

  /* ───────────── 7-dars. Ochiq va yashirin mazmun ───────────── */
  'ot9-7': [
    {
      title: 'Ochiq va yashirin ifodalangan mazmun',
      emoji: '🔍',
      rule: 'Fikr ochiq yoki yashirin ifodalanishi mumkin. Bu esa mazmunni tushunishga ta’sir qiladi. Shuning uchun ochiq va yashirin ifodalangan mazmunni anglash va farqlash kerak.',
      tree: {
        root: 'Mazmun',
        branches: [
          { e: '📢', t: 'Ochiq mazmun', d: 'Gapda bevosita, aniq ifodalangan oshkora ma’no.', ex: ['Otabek — Kamoliddin bilan savdo boshlagan yigit.'] },
          { e: '🕵️', t: 'Yashirin mazmun', d: 'Ochiq aytilmagan, o‘quvchi kontekstdan o‘zi chiqaradigan ma’no.', ex: ['Otabek — mustaqil fikrli, zamonaviy, qaysar yigit.'] },
        ],
      },
    },
    {
      title: 'Bir gap — ikki qatlam',
      emoji: '🧅',
      text: '«Otabek Yusufbek hojining qarshiligiga qaramay, o‘z orzusini amalga oshirish maqsadida Kamoliddin bilan savdo ishlarini boshladi.»',
      compare: {
        plain: true,
        labels: ['Ochiq mazmun', 'Yashirin mazmun'],
        rows: [
          { bad: 'Kamoliddin bilan savdo boshladi.', good: 'Tadbirkor, tavakkalchi.' },
          { bad: 'Otasi qarshi edi.', good: 'Mustaqil fikrli, qaysar.' },
          { bad: 'Orzusini amalga oshirmoqchi.', good: 'Maqsadli, zamonaviy dunyoqarashli.' },
        ],
      },
    },
    {
      title: 'Qiyoslang',
      emoji: '⚖️',
      table: {
        head: ['Xususiyat', 'Ochiq mazmun', 'Yashirin mazmun'],
        rows: [
          ['Ifodalanishi', 'To‘g‘ridan to‘g‘ri', 'Bilvosita'],
          ['Tushunish', 'Darhol tushuniladi', 'Taxmin qilib fahmlanadi'],
          ['Misol', 'Men maktabga bordim.', 'Maktabga ertaroq yetib bordim. (sababi bor)'],
          ['Izohga ehtiyoj', 'Yo‘q', 'Bor'],
          ['Kontekst ahamiyati', 'Kam', 'Juda muhim'],
        ],
      },
    },
    {
      title: 'Yashirin mazmunni topamiz',
      emoji: '🕵️',
      compare: {
        plain: true,
        labels: ['Gap', 'Yashirin mazmun'],
        rows: [
          { bad: 'Qarz olgan eding, mana, bahor ham keldi.', good: 'Qarzni qaytarish vaqti o‘tdi.' },
          { bad: 'Men ham bog‘ga ketdim.', good: 'Boshqalar ham bog‘ga ketgan.' },
          { bad: 'Kampirning dodiga odam tez to‘plandi.', good: 'Qo‘ni-qo‘shnilar mehribon, hamjihat.' },
          { bad: '— Yana yutibsizmi? — Sizning ukangizman-da!', good: 'Men ham siz kabi kuchliman.' },
          { bad: 'Samarqandning yoshi 2750 yildan ortiq.', good: 'Samarqand qadimiy, boy tarixga ega.' },
        ],
      },
      memo: { e: '🔑', d: 'Yashirin mazmunni ko‘pincha «ham», «-da», «hatto», «mana» kabi kichik so‘zlar ochib beradi.' },
    },
    {
      title: 'FSMU texnologiyasi',
      emoji: '🧱',
      text: 'Fikrni izchil aytish uchun to‘rt qadam:',
      steps: [
        { e: 'F', t: 'Fikr', d: 'Samarqand — ko‘plab tarixiy maskanlarni jo qilgan shahar.' },
        { e: 'S', t: 'Sabab', d: 'Chunki unda tarixiy obidalar bisyor.' },
        { e: 'M', t: 'Misol', d: 'Afrosiyob qoldiqlari, Ulug‘bek rasadxonasi.' },
        { e: 'U', t: 'Umumlashtirish', d: 'Samarqand — tarixiy obidalarga boy afsonaviy shahar.' },
      ],
    },
  ],

  /* ───────────── 8-dars. Sayohat taassurotlari ───────────── */
  'ot9-8': [
    {
      title: '«Sayohat taassurotlari»',
      emoji: '🧳',
      text: 'Abbos Alimov sinfdoshlari bilan «Zangi ota» majmuasiga borganini hikoya qiladi: masjid peshtoqlaridagi yozuvlar, jimjimador naqshlar, shifobaxsh buloq, rang-barang baliqlar...',
      art: 'madrasa',
      memo: { e: '🌟', t: 'G‘oya', d: 'Sayohat insonni tiniqtiradi, yuksaltiradi; ajdodlar merosini ko‘rgan inson o‘z millatidan g‘ururlanadi.' },
    },
    {
      title: 'Taassurot matnining tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '🚪', t: 'Kirish', d: 'Sayohat sababi, maqsadi: «Ajdodlar qadamjosini ziyorat qilishni rejalashtirgandik».' },
        { e: '👀', t: 'Tasvir', d: 'Ko‘rgan narsalar, detallar: peshtoqlar, naqshlar, buloq.' },
        { e: '❤️', t: 'His-tuyg‘u', d: 'Ichki kechinmalar: «sirli harorat», «lol qolasiz».' },
        { e: '🎯', t: 'Xulosa', d: 'Umumiy taassurot: «Vatanimni yaxshi ko‘raman».' },
      ],
    },
    {
      title: 'Taassurot matnining so‘zlari',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Ko‘klam {tarovati|so‘lim holat} insonni sarxush qiladi.' },
          { s: 'Peshtoqlar imoratga {shukuh|ulug‘vorlik} berib turardi.' },
          { s: '{Jimjimador|nozik bezakli} naqshlar ko‘zni quvontiradi.' },
          { s: 'Bog‘ni ko‘rib {bahri dilim ochildi|ko‘nglim yayradi}.' },
          { s: '{Hayratomuz|hayratga soluvchi} o‘yinchoqlar sotilardi.' },
        ],
      },
    },
    {
      title: 'Quruq bayon va taassurot',
      emoji: '🎨',
      compare: {
        labels: ['Quruq bayon', 'Taassurot'],
        rows: [
          { bad: 'Masjidda naqshlar bor ekan.', good: 'Peshtoqdagi jimjimador naqshlarga qarab lol qoldim.' },
          { bad: 'Buloq suvi sovuq ekan.', good: 'Buloq suvini ichganimda butun vujudim tiniqqandek bo‘ldi.' },
          { bad: 'Yaxshi joy ekan.', good: 'Bu maskan menga ajdodlarim merosi bilan faxrlanishni o‘rgatdi.' },
        ],
      },
    },
    {
      title: 'Yozish rejasi',
      emoji: '📝',
      cards: [
        { e: '🎯', t: 'Maqsad', d: 'Sayohatdan maqsadingiz nima edi?' },
        { e: '👥', t: 'Hamroh', d: 'Kimlar bilan bordingiz?' },
        { e: '😄', t: 'Voqea', d: 'Qiziq voqea bo‘ldimi?' },
        { e: '🍽️', t: 'Ta’m', d: 'Yangi taom tatib ko‘rdingizmi?' },
        { e: '👍', t: 'Tavsiya', d: 'U joyga borishni tavsiya qilasizmi, nega?' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      facts: [
        { n: '0–3', l: 'Mavzuning ochilishi' },
        { n: '0–3', l: 'Tuzilish: kirish, asosiy, xulosa' },
        { n: '0–3', l: 'Imlo va tinish belgilari' },
        { n: '0–3', l: 'Nutq izchilligi' },
        { n: '0–3', l: 'So‘z boyligi' },
      ],
      memo: { d: '6–9 ta xato — 1 ball, 10 tadan ortiq — 0 ball. So‘zlashuv uslubida jo‘n yozilgan matn yuqori baholanmaydi.' },
    },
  ],
};
