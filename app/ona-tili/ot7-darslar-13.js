/* 7-sinf Ona tili — 61–65-darslar (darslik: «Ona tili 7», RTM, 2022, 132–141-betlar).
   Zamonaviy adiblar matnlari bayon qilingan (bitta qisqa iqtibos). Uyga vazifa yo‘q. */

export const OT7_D13 = {
  /* ───────────── 61-dars. Fakt va dalillar asosida fikr bildirish ───────────── */
  'ot7-61': [
    {
      title: 'Nutqni tahlil qilamiz',
      emoji: '📺',
      text: '«Yosh kitobxon» tanlovi ishtirokchilarining chiqishlarini kuzatamiz va fikrimizni dalil bilan bildiramiz.',
      tree: {
        root: 'Nutq tahlili',
        branches: [
          { e: '🙋', t: 'Kim?', d: 'Ishtirokchi haqida qisqa ma’lumot.' },
          { e: '👍', t: 'Yutuqlar', d: 'Ravonlik, urg‘u, so‘z boyligi, ishonch.' },
          { e: '👎', t: 'Kamchiliklar', d: 'Tutilish, takror so‘zlar, tez gapirish.' },
          { e: '💡', t: 'Taklif va xulosa', d: 'Nimani yaxshilash mumkin?' },
        ],
      },
    },
    {
      title: 'Fakt yoki fikr?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Fakt (tekshirsa bo‘ladi)', 'Fikr (shaxsiy baho)'],
        rows: [
          { bad: 'Ishtirokchi 3 daqiqa gapirdi.', good: 'U juda qiziqarli gapirdi.' },
          { bad: 'U 4 marta «ee» dedi.', good: 'U biroz hayajonlandi shekilli.' },
          { bad: 'U 5 ta kitobdan misol keltirdi.', good: 'Uning kitobxonligi meni hayratga soldi.' },
        ],
      },
      memo: { e: '💡', d: 'Kuchli fikr = fikr + uni tasdiqlaydigan fakt.' },
    },
    {
      title: 'Dalilli fikr qoliplari',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Menimcha|kirish so‘z}, ishtirokchining nutqi ravon edi, {chunki|sabab} u birorta ham to‘xtalmadi.' },
          { s: '{Masalan|misol}, u asar qahramonlari nomini xatosiz aytdi.' },
          { s: '{Biroq|zidlik}, u juda tez gapirgani uchun ba’zi so‘zlar tushunarsiz qoldi.' },
          { s: '{Xulosa qilib aytganda|yakun}, ko‘p kitob o‘qish nutqni boyitadi.' },
        ],
      },
    },
    {
      title: 'Nutq ustida ishlash',
      emoji: '🏋️',
      cards: [
        { e: '📚', t: 'Ko‘p o‘qing', d: 'So‘z boyligi nutqni ravon qiladi.' },
        { e: '📻', t: 'Suxandonni tinglang', d: 'Yoqtirgan boshlovchi nutqini kuzating.' },
        { e: '🎙️', t: 'Yozib eshiting', d: 'O‘z ovozingizni tahlil qiling.' },
        { e: '🔁', t: 'Har kuni mashq', d: 'Ravonlikka tinimsiz mashq bilan erishiladi.' },
      ],
    },
  ],

  /* ───────────── 62-dars. «Yozuvchi bo‘lish osonmi?» Badiiy uslub ───────────── */
  'ot7-62': [
    {
      title: 'Yozuvchi bo‘lish osonmi?',
      emoji: '✒️',
      text: 'Bu mavzuda badiiy uslub, yozuvchilik sirlari, ko‘chma ma’no, iboralar, omonimlar va hikoya yozishni o‘rganamiz.',
      quote: { text: 'Adabiyot atomdan kuchli, lekin uning kuchini o‘tin yorishga sarf qilish kerak emas.', by: 'Abdulla Qahhor' },
    },
    {
      title: 'Adiblar adabiyot haqida',
      emoji: '💬',
      text: 'Darslikdagi fikrlar bayoni:',
      cards: [
        { e: '🌱', t: 'Cho‘lpon', d: 'Adabiyotini rivojlantirmagan millat hissiyot va fikrdan mahrum bo‘lib, inqirozga yuz tutadi.' },
        { e: '🌊', t: 'Asqad Muxtor', d: 'Yozuvchi chuqur emas, sayoz yozsa — «cho‘kadi», ya’ni muvaffaqiyatsizlikka uchraydi.' },
        { e: '🤝', t: 'Odil Yoqubov', d: 'Halollikka chorlagan ijodkorning o‘zi halol bo‘lmasa, yozganiga hech kim ishonmaydi.' },
        { e: '✨', t: 'Erkin A’zam', d: 'Yozuvchi albatta yangi gap aytishi, toza va haqqoniy yozishi kerak.' },
      ],
    },
    {
      title: 'Badiiy uslub',
      emoji: '🎨',
      rule: 'Badiiy asar matni badiiy uslubda yoziladi. Bu uslubda so‘zning tasvir imkoniyatlaridan keng foydalaniladi: o‘xshatish, ramz, ko‘chma ma’no. Badiiy uslubning asosiy belgisi — obrazlilik.',
      compare: {
        plain: true,
        labels: ['Oddiy (ilmiy) gap', 'Badiiy gap'],
        rows: [
          { bad: 'Bahor keldi, havo isidi.', good: 'Bahor sevinchi ko‘ngillarni qitiqlay boshladi.' },
          { bad: 'Qishdan keyin daraxtlar uyg‘ondi.', good: 'Tabiatning dildiragan tanlariga iliq qon yugurdi.' },
          { bad: 'U juda xafa edi.', good: 'Ko‘zlari hovur bosgan oynaga o‘xshardi.' },
        ],
      },
      memo: { e: '📖', d: 'Misollar Cho‘lponning «Kecha va kunduz» romanidagi tasvirlar asosida.' },
    },
    {
      title: 'Ma’nodosh so‘zlar qatori',
      emoji: '🔗',
      tree: {
        root: 'Ma’nodoshlar',
        branches: [
          { e: '📈', t: 'taraqqiyot', ex: ['rivoj', 'ravnaq', 'taraqqiy'] },
          { e: '💪', t: 'kuch', ex: ['quvvat', 'darmon', 'mador', 'majol'] },
          { e: '🏁', t: 'oxir', ex: ['nihoya', 'pirovard', 'intiho', 'adoq'] },
          { e: '↔️', t: 'lekin', ex: ['ammo', 'biroq', 'illo'] },
          { e: '💸', t: 'sarf qilmoq', ex: ['xarajat qilmoq', 'chiqim qilmoq'] },
        ],
      },
    },
    {
      title: 'O‘z ma’no yoki ko‘chma ma’no?',
      emoji: '🔍',
      text: 'X. To‘xtaboyevning «Sariq devni minib» romanidagi parcha asosida:',
      compare: {
        plain: true,
        labels: ['Ko‘chma ma’noda', 'O‘z ma’nosida'],
        rows: [
          { bad: 'o‘z yog‘imda o‘zim qovurildim', good: 'go‘shtni yog‘da qovurdim' },
          { bad: 'ishning boshini tutmoq', good: 'boshini qo‘li bilan tutdi' },
          { bad: 'shoirlik olamidan quvilmoq', good: 'mushukni oshxonadan quvdi' },
          { bad: 'ustasi farang', good: 'ustasi kelib, devorni urdi' },
        ],
      },
    },
  ],

  /* ───────────── 63-dars. «„O‘tkan kunlar“ yozilgan xona» ───────────── */
  'ot7-63': [
    {
      title: '«O‘tkan kunlar» yozilgan xona',
      emoji: '🏠',
      art: 'kitob',
      text: 'Habibulla Qodiriyning «Otam haqida» asaridan parcha bayoni: Abdulla Qodiriyning ijodxonasi — quyoshli, alohida, tinch xona. Tokchalarda idishlar, taxmonda ko‘rpalar, sandal ustida qog‘oz va uchlangan qalamlar. Adib tartibni yaxshi ko‘rgan: qiyshiq turgan buyum ham xalal bergan.',
    },
    {
      title: 'Adib qanday ishlagan?',
      emoji: '✍️',
      steps: [
        { e: '1', t: 'Qiyin boshlanish', d: 'Birinchi kun ba’zan yarim varaq — «qo‘l qalamdan chiqib qolibdi» deb kulgan.' },
        { e: '2', t: 'Qat’iyat', d: 'O‘zini majburlab qayta-qayta o‘tirgan: yarim, bir, ikki, uch varaq...' },
        { e: '3', t: 'Ilhom', d: 'Fikr to‘lqini kelganda stenograf tezligida yozgan.' },
        { e: '4', t: 'Dam', d: 'Charchaganda choy ichib, xayol surib, yana yozuvga qaytgan.' },
      ],
      memo: { e: '💡', d: 'Xulosa: iste’dod + mehnat + tartib = buyuk asar.' },
    },
    {
      title: 'Eski so‘zlar lug‘ati',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['Kungay', 'quyoshga qaragan, quyosh tik tushadigan'],
          ['Taqsimcha', 'yassi, yuza idish; likop'],
          ['Taxmon', 'devordagi ko‘rpa yig‘iladigan tokchasimon joy'],
          ['Bo‘yra', 'qamish cho‘pidan to‘qilgan to‘shama'],
          ['Sandal', 'isinish uchun ko‘rpa yopilgan xontaxta'],
          ['Stenograf', 'og‘zaki nutqni so‘zma-so‘z tez yozib oluvchi'],
          ['Mubolag‘a', 'sifatni orttirib, bo‘rttirib ko‘rsatish'],
        ],
      },
    },
    {
      title: 'O‘xshatish vositalari',
      emoji: '🪞',
      rule: 'Muallif adibning holatini boshqa holatga qiyoslab tasvirlaydi. Bunda go‘yo, -day (-dek), kabi, singari vositalaridan foydalaniladi.',
      sents: {
        items: [
          { s: '{go‘yo|o‘xshatish} tashqaridagi biror sharpaga quloq {solganday|-day}' },
          { s: 'fikrlashga yo‘naltirgan {kabi|o‘xshatish} jiddiy o‘tirar' },
          { s: 'go‘yo kuchli kurashdan charchagan {kabi|o‘xshatish}' },
          { s: 'yozish sur’ati {stenograf tezligida|mubolag‘a} edi' },
        ],
      },
    },
    {
      title: 'Tafsilot nimani «aytadi»?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Tafsilot', 'Adib haqida'],
        rows: [
          { bad: 'alohida tinch uy', good: 'ijod uchun sokinlik kerak' },
          { bad: 'uchlab tayyorlangan o‘nlab qalam', good: 'puxta, oldindan tayyorlanadi' },
          { bad: 'qiyshiq buyum xalal beradi', good: 'tartibni yaxshi ko‘radi' },
          { bad: '«to‘q-to‘q» nuqta urish', good: 'ilhom bilan shiddatli yozadi' },
        ],
      },
    },
  ],

  /* ───────────── 64-dars. Ko‘chma ma’no. Omonimlar. Tinish belgilari ───────────── */
  'ot7-64': [
    {
      title: 'Shakldosh so‘zlar',
      emoji: '👯',
      rule: 'Yozilishi va aytilishi bir xil, ma’nosi har xil so‘zlar shakldosh (omonim) so‘zlar deyiladi.',
      compare: {
        plain: true,
        labels: ['1-ma’no', '2-ma’no'],
        rows: [
          { bad: 'yoz (fasl): o‘tgan yozda', good: 'yoz (fe’l): she’r yozmoq' },
          { bad: 'uy (bino): odamlarning uyida', good: 'uy (fe’l): lug‘at qilib uyishdi' },
          { bad: 'och (fe’l): maktab ochmoq', good: 'och (sifat): ochlarga taom ulashish' },
          { bad: 'ot (hayvon): ot chopdi', good: 'ot (fe’l): tosh otdi' },
        ],
      },
    },
    {
      title: 'Hadisdagi shakldosh',
      emoji: '📿',
      doc: {
        title: 'Hadis',
        text: 'Rasululloh sollallohu alayhi vasallamdan bir kishi so‘radi: «Islomda eng yaxshi xislatlar qaysi?» Dedilar: «Ochlarga taom ulashish, tanigan va tanimaganga salom berish».',
        from: 'Darslikdan',
      },
      memo: { e: '💡', d: '«Och» bu yerda — qorni och, sifat; «Avloniy ochgan maktab» gapida esa — fe’l.' },
    },
    {
      title: 'Iboralar',
      emoji: '🐭',
      text: 'Normurod Norqobilov hikoyasidagi dalasichqon Do‘ngkalla tasviri asosida:',
      cards: [
        { e: '⚡', t: 'yashin tezligida', d: 'juda tez' },
        { e: '😏', t: 'dog‘da qoldirmoq', d: 'aldab, quruq qoldirmoq' },
        { e: '🌑', t: 'qorasi o‘chmoq', d: 'ko‘zdan g‘oyib bo‘lmoq' },
        { e: '🦊', t: 'o‘zicha quv', d: 'ayyor, epchil' },
      ],
    },
    {
      title: 'Vergul qoidalari',
      emoji: '🔸',
      sents: {
        items: [
          { s: 'Tokchalarda kosa{,|uyushiq} piyola{,|uyushiq} taqsimchalar terilgan.' },
          { s: 'Yozish sur’ati stenograf tezligida edi desam{,|kirish birikma} balki{,|kirish so‘z} mubolag‘a bo‘lmas.' },
          { s: 'Birinchi kun yarim qog‘oz yozsalar — yozar{,|qo‘shma gap} bo‘lmasa yo‘q.' },
        ],
      },
    },
    {
      title: 'Tegishlilik bormi?',
      emoji: '👤',
      compare: {
        plain: true,
        labels: ['Shaxsga tegishli', 'Tegishlilik sezilmaydi'],
        rows: [
          { bad: 'dadamning ijodxonalari', good: 'yozuv qog‘ozlari' },
          { bad: 'dadamning ko‘zlari', good: 'fikr to‘lqinlari' },
          { bad: 'dadamning kuchi', good: 'kursi usti' },
          { bad: 'dadamning ijodiy ishlari', good: 'uyning tokchalari' },
        ],
      },
    },
    {
      title: 'Bitta xatboshida — katta voqea',
      emoji: '🍎',
      text: 'Abdulla Qahhorning «Anor» hikoyasi boshlanishi bayoni: Turobjon hovliga shoshib kiradi, yengi eshikka ilinib yirtiladi. Xotini uning qo‘lidagi tugunchani ko‘rib, ishini tashlab yuguradi — keli ag‘anab, jo‘xori yerga to‘kiladi.',
      memo: { e: '🔎', d: 'Shoshilish, yirtilgan yeng, to‘kilgan don — hammasi oilada muhim voqea bo‘layotganidan darak beradi.' },
    },
  ],

  /* ───────────── 65-dars. Hikoyaning qurilishi ───────────── */
  'ot7-65': [
    {
      title: '«Mening o‘g‘rigina bolam»',
      emoji: '📕',
      text: 'G‘afur G‘ulom hikoyasi — ona tilidan hikoya qilinadi va undalmalarga boy. Bugun uning qurilishini tahlil qilamiz va o‘zimiz hikoya yozishga tayyorlanamiz.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Hikoya matni darslikdagi havola orqali o‘qiladi — darsdan oldin ustoz matnni sinf bilan birga o‘qib chiqsin.' },
    },
    {
      title: 'Hikoyaning qurilishi',
      emoji: '🏗️',
      steps: [
        { e: '1', t: 'Kirish', d: 'Qahramonlar, joy, vaqt, ob-havo bilan tanishuv.' },
        { e: '2', t: 'Muammo', d: 'Voqealarni harakatga keltirgan narsa yoki hodisa.' },
        { e: '3', t: 'Rivoj', d: 'Muammo atrofidagi voqealar ketma-ketligi.' },
        { e: '4', t: 'Kulminatsiya', d: 'Eng ta’sirli, eng muhim nuqta.' },
        { e: '5', t: 'Yechim', d: 'Xulosa, voqealar yakuni.' },
      ],
    },
    {
      title: 'Undalmalar',
      emoji: '📣',
      rule: 'Nutq qaratilgan shaxs yoki narsani bildiruvchi so‘z undalma deyiladi. Undalma gap bo‘lagi emas va vergul bilan ajratiladi.',
      sents: {
        title: 'Namunaviy gaplar',
        items: [
          { s: '{Bolam|undalma}, sen qayerga ketyapsan?' },
          { s: 'Sen ham hayotdan o‘z o‘rningni top, {o‘g‘lim|undalma}!' },
          { s: 'Eshityapsanmi, {jigarim|undalma}?' },
        ],
      },
    },
    {
      title: 'Hikoya yozishga tayyorgarlik',
      emoji: '🧠',
      cards: [
        { e: '🎯', t: 'Mavzu va g‘oya', d: 'Nima haqida? Qanday fikrni aytmoqchiman?' },
        { e: '👥', t: 'Qahramonlar', d: 'Ular qanday odamlar?' },
        { e: '❓', t: 'Muammo', d: 'Voqea nima atrofida rivojlanadi?' },
        { e: '🏁', t: 'Xulosa', d: 'Hikoya qanday tugaydi?' },
      ],
    },
  ],
};
