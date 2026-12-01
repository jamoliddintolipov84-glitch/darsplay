/* 10-sinf Ona tili — VIII bob «Boy bo‘lsam!» (darslik: 131–148-betlar). */

export const OT10_D7 = {
  /* ───────────── 39-dars. Boylik. Asosiy va yordamchi ma’lumot. Ma’no ko‘chishi ───────────── */
  'ot10-39': [
    {
      title: 'Boylik nima?',
      emoji: '💰',
      text: 'Darslikdagi «Boylik» matnida bu masalaga ikki xil qarash qiyoslanadi:',
      compare: {
        plain: true,
        labels: ['1-qarash', '2-qarash'],
        rows: [{ bad: 'Boylik zararli, inson iloji boricha kambag‘al bo‘lgani yaxshi.', good: 'Tarixda ko‘p badavlat solih kishilar o‘tgan; boylik qancha ko‘p bo‘lsa, shuncha yaxshi.' }],
      },
      rule: 'Boylik qoralanmaydi, lekin u insonni ma’naviy jihatdan buzsa, undan xatarliroq narsa yo‘q.',
      ruleLabel: 'O‘rta yo‘l',
    },
    {
      title: '«Boylik» so‘zining ma’nolari',
      emoji: '📖',
      sents: {
        items: [
          { s: 'Ota {boyligi|mol-mulk} yerga singar, mehnat boyligi — elga.' },
          { s: 'Muhabbat {boylikka|dunyo, davlat} boqmas.' },
          { s: 'Yer osti {boyliklari|tabiiy resurslar} bebaho.' },
          { s: 'Aqldan ortiq {boylik|ma’naviy boylik} yo‘q.' },
        ],
      },
    },
    {
      title: 'Asosiy va yordamchi ma’lumot',
      emoji: '🎯',
      rule: 'Matn tuzuvchi mulohazalarini ifodalashda asosiy va yordamchi detallar, tasvirlar, ma’lumotlardan foydalanadi. Maqsad — asosiy g‘oyani to‘ldirish, izohlash, batafsil ochib berish. O‘quvchi ularni ajrata olishi lozim.',
      compare: {
        plain: true,
        labels: ['Asosiy ma’lumot', 'Yordamchi ma’lumot'],
        rows: [
          { bad: 'Serialning ruhiy, mafkuraviy ta’siri haqidagi faktlar', good: 'Matnda keltirilgan ovchilar haqidagi hikoya' },
          { bad: 'Haqiqiy boylik — qalb xotirjamligi', good: 'Karvon, xizmatkor, shogirdlar, dars vaziyati' },
        ],
      },
    },
    {
      title: 'Rivoyat: «Alhamdulillah»',
      emoji: '🐫',
      text: 'Xoja Ahror Valiy dars berayotganda xizmatkor «karvoningizga zarar yetibdi» deydi — u «Alhamdulillah» deb darsini davom ettiradi. Keyin karvon katta foyda bilan kelayotgani aytiladi — u yana «Alhamdulillah» deydi.',
      quote: { text: 'Qalbimga qaradim: u bezovta bo‘lmadi, shodlanib ham ketmadi. Shu bois «Alhamdulillah» dedim.', by: 'Rivoyatdan' },
    },
    {
      title: 'Ma’no ko‘chishi',
      emoji: '🔀',
      tree: {
        root: 'Ma’no ko‘chishi',
        branches: [
          { e: '💍', t: 'Metafora', d: 'Shakl, belgi, mazmundagi o‘xshashlik asosida.', ex: ['uzukning ko‘zi', 'aybini yuvmoq', 'qalbimga qaradim'] },
          { e: '⛽', t: 'Metonimiya', d: 'Aloqadorlik asosida nomlash.', ex: ['To‘qson beshdan quying (benzin)', 'Ulug‘bek Hamdamni o‘qidim (asarini)', 'Butun sinf kuldi'] },
        ],
      },
      sents: {
        items: [
          { s: 'Yangi uzugining {ko‘zi|metafora} tushib qolibdi.' },
          { s: 'U {aybini yuvish|metafora} uchun hammaga yaxshilik qildi.' },
          { s: '— {To‘qson beshdan|metonimiya} yigirmata quying.' },
          { s: '{Ulug‘bek Hamdamni|metonimiya} zavq bilan o‘qidim.' },
        ],
      },
    },
    {
      title: '«Lafz» — so‘zning boyligi',
      emoji: '🎶',
      text: 'O‘tkir Hoshimov hikoyasida xalq hofizi Muhammadjon Karimov (Mamat aka) haqida yoziladi. Kimgadir to‘yiga borishga va’da bersa, keyin katta mansabdor yoki boy ko‘p pul taklif qilsa ham, so‘zidan qaytmagan.',
      memo: { d: 'Moddiyatdan ustun turuvchi boylik — lafz, ya’ni berilgan so‘zga sodiqlik.' },
    },
  ],

  /* ───────────── 40-dars. Qashshoqlik. Matn maqsadi. Varvarizm va vulgarizm ───────────── */
  'ot10-40': [
    {
      title: 'Qashshoqlikning sabablari',
      emoji: '📉',
      steps: [
        { e: '📒', t: 'Shaxsiy byudjet yo‘q', d: 'Pul nimaga ketayotganini bilmaslik.' },
        { e: '📚', t: 'Iqtisodiy savodsizlik', d: 'Narx, kurs, pul qayerdan kelishini tushunmaslik.' },
        { e: '🤷', t: '«Pul muhim emas»', d: 'Pulning farovonlikdagi o‘rnini tan olmaslik.' },
        { e: '😌', t: '«Kimdir bundan ham og‘ir»', d: 'Yupanib, qotib qolish.' },
        { e: '😴', t: 'Dangasalik', d: 'Vaqtni behuda o‘tkazish.' },
        { e: '👉', t: 'Boshqalarni ayblash', d: 'Javobgarlikni boshqaga yuklash.' },
      ],
    },
    {
      title: 'Matnning maqsadini aniqlash',
      emoji: '🎯',
      rule: 'Muallif nazarda tutgan muhim g‘oyani idrok etish — matn, uning qismlari, unda qo‘llangan birliklarning mazmun-mohiyatini, ramzlarni to‘g‘ri tushunish bilan bog‘liq. Matn tuzuvchining yashash makoni va vaqti ham muhim.',
      compare: {
        plain: true,
        labels: ['Hukm', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Matnning asosiy maqsadi?', good: 'Insonlarni qashshoq bo‘lib qolmaslikka o‘rgatish.' },
          { bad: 'Pulni boshqarishni bilish badavlat qilmaydi.', good: '❌ Byudjet tuzish — farovonlik asosi.' },
          { bad: 'Nochor yashashimizga boshqalar aybdor emas.', good: '✅ To‘g‘ri.' },
        ],
      },
    },
    {
      title: '«Kambag‘al»ning sinonimlari',
      emoji: '🎚️',
      morph: {
        items: [
          { parts: [{ t: 'kambag‘al', l: 'betaraf', c: 'slate' }, { t: 'qashshoq', l: 'kuchliroq', c: 'rose' }, { t: 'yo‘qsil', l: 'kitobiy', c: 'violet' }] },
          { parts: [{ t: 'faqir', l: 'kamtarlik bilan o‘zi haqida ham', c: 'blue' }, { t: 'bechora', l: 'achinish', c: 'amber' }] },
          { parts: [{ t: 'nochor', l: 'ilojsiz', c: 'slate' }, { t: 'qo‘li kalta', l: 'ibora, yumshoq', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'Varvarizm va vulgarizm',
      emoji: '🚫',
      rule: 'Varvarizmlar — biror tilda tarjimasi bo‘la turib, o‘rinsiz ishlatiladigan so‘zlar guruhi. Tilda so‘kish, qarg‘ash ma’nolarini ifodalaydigan so‘zlar vulgarizmlar deb ataladi.',
      compare: {
        plain: true,
        labels: ['🌍 Varvarizm', '🚫 Vulgarizm'],
        rows: [
          { bad: 'znachit, tak (demak), ostanovka (bekat), svet (chiroq)', good: 'yer yutkur, oqpadar' },
          { bad: 'yes (ha), vau (qoyil)', good: 'so‘kish va haqoratlar' },
        ],
      },
    },
    {
      title: 'O‘zbekchasi bor!',
      emoji: '🗣️',
      compare: {
        labels: ['Varvarizm', 'O‘zbekchasi'],
        rows: [
          { bad: 'bogatiy, shedriy', good: 'boy-badavlat, saxiy' },
          { bad: 'meshayt qilmoq', good: 'halal bermoq' },
          { bad: 'umniy, naoborot, uje', good: 'aqlli, teskarisi, allaqachon' },
          { bad: 'Vazifalarga uspet qilmadim.', good: 'Vazifalarga ulgurmadim.' },
          { bad: 'Maktab qoshida «Education center» ochildi.', good: 'Maktab qoshida ta’lim markazi ochildi.' },
          { bad: 'Messi vorotaga gol urdi.', good: 'Messi darvozaga gol urdi.' },
        ],
      },
    },
  ],

  /* ───────────── 41-dars. Boylar: kecha va bugun. Mustaqil nutq ───────────── */
  'ot10-41': [
    {
      title: 'Boylar: kecha va bugun',
      emoji: '🏛️',
      compare: {
        plain: true,
        labels: ['Jadid boylari', 'Bugungi boylar (o‘z hududingizdan)'],
        rows: [
          { bad: 'Maktablar ochishdi', good: '?' },
          { bad: 'Kutubxonalar qurishdi', good: '?' },
          { bad: 'Gazetalar, teatrlar tashkil etishdi', good: '?' },
          { bad: 'Yoshlarni xorijga o‘qishga yuborishdi', good: '?' },
        ],
      },
      memo: { d: 'Jadidlar millatni yuksaltirishni umummilliy harakatga aylantirgan.' },
    },
    {
      title: 'Mustaqil nutq',
      emoji: '🎤',
      rule: 'So‘zlovchi muayyan mavzu yuzasidan o‘zining shaxsiy fikr-mulohazalarini bayon etishi mustaqil nutq hisoblanadi.',
      ruleLabel: 'Ta’rif',
      steps: [
        { e: '🗂️', t: 'Reja', d: 'Fikrlarni oldindan rejalashtiring.' },
        { e: '📌', t: 'Dalil', d: 'Fakt va dalilga tayaning; tasdiqlanmagan gapni aytmang.' },
        { e: '🧘', t: 'Hissiyot', d: 'Hissiyotni boshqaring.' },
        { e: '👥', t: 'Tinglovchi', d: 'Yoshi, kasbi va boshqa xususiyatlarini hisobga oling.' },
        { e: '💭', t: 'Shaxsiy fikr', d: '«Menimcha», «bizningcha», «tushunishimizcha».' },
        { e: '📏', t: 'Me’yor', d: 'Til me’yorlariga amal qiling.' },
      ],
    },
    {
      title: 'Pulning kuchi: ikki tomon',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ijobiy tomoni', 'Salbiy tomoni'],
        rows: [
          { bad: 'Ta’lim, davolanish imkoni', good: 'Kibr va ochko‘zlik' },
          { bad: 'Xayriya va homiylik', good: 'Do‘stlikni buzishi' },
          { bad: 'Ish o‘rinlari yaratish', good: 'Hamma narsani pul bilan o‘lchash' },
        ],
      },
      memo: { e: '🎤', d: '«Boy bo‘lsam...» — mustaqil nutq tartibiga amal qilib, 1 daqiqa gapiring.' },
    },
    {
      title: 'Mutoyiba vaqti',
      emoji: '😄',
      sents: {
        items: [
          { s: '— «O‘g‘irladi» o‘tgan zamonda qanday bo‘ladi? — {«O‘g‘irlagan edi»|grammatik javob}. — Kelasi zamonda-chi? — {«Qamoqda»|hayotiy mantiq}, ustoz!' },
          { s: '— Shekspir nechanchi yilda tug‘ilgan? — 1564-yilda. — 1565-yilda-chi? — {Shekspir 1 yoshga to‘lgan|savolni so‘zma-so‘z tushunish}.' },
        ],
      },
    },
    {
      title: 'Kelishiklar: «Qutadg‘u bilig»dan',
      emoji: '📜',
      sents: {
        items: [
          { s: 'Mamlakat {ishiga|jo‘nalish} nafi eng ko‘p tegadigan toifa uch xildir.' },
          { s: 'Ular bo‘ri — {yovga|jo‘nalish} qarshi kurash paytida asqatadi.' },
          { s: 'Dono kishilar qiyin {muammolarni|tushum} hal etishda yordamga keladi.' },
          { s: 'Botirlar {qo‘lida|o‘rin-payt} qilich bo‘lsa, yov {titroqqa|jo‘nalish} tushadi.' },
        ],
      },
    },
  ],

  /* ───────────── 42-dars. Milliarderlar. Subyektiv munosabat. Kirish qismi ───────────── */
  'ot10-42': [
    {
      title: 'Jek Ma: yiqilsang, tur!',
      emoji: '🧗',
      text: '«Alibaba» asoschisi Jek Maning yoshlarga murojaatidan:',
      steps: [
        { e: '📝', t: 'Imtihonlar', d: 'Universitetga bir necha marta kira olmagan.' },
        { e: '🚪', t: 'Ish izlash', d: 'O‘ttizta idora ishga olmagan; 24 nomzoddan 23 tasi olingan joyda u olinmagan.' },
        { e: '🎓', t: 'Garvard', d: '10 marta hujjat topshirib, har gal rad etilganini hazil bilan eslaydi.' },
        { e: '💡', t: 'Xulosa', d: 'Kelajak ijodkor, noodatiy fikrlaydiganlar qo‘lida; shikoyat bor joyda imkoniyat bor.' },
      ],
      quote: { text: 'Har bir bugungi xato ertangi kunning foydasidir.', by: 'Jek Ma' },
    },
    {
      title: 'Yoshga qarab maslahat',
      emoji: '🗓️',
      compare: {
        plain: true,
        labels: ['Yosh', 'Maslahat'],
        rows: [
          { bad: '20–25', good: 'Xato qilishdan qo‘rqmang.' },
          { bad: '30–40', good: 'Ishingizda sermahsul bo‘ling.' },
          { bad: '40–50', good: 'O‘zingiz mohir bo‘lgan ish bilan shug‘ullaning.' },
          { bad: '50–60', good: 'Yoshlarni qo‘llab-quvvatlang.' },
        ],
      },
      memo: { d: 'Matnga eng mos maqol: «Yetti marta yiqilib, sakkiz marta tur».' },
    },
    {
      title: 'Subyektiv munosabat shakllari',
      emoji: '🎀',
      rule: 'Tilimizda -jon, -xon, -oy, -bek, -toy, -cha, -gina kabi subyektiv munosabatni ifodalovchi qo‘shimchalar bo‘lib, ular nutqimizda hurmat, ta’kid, kesatiq kabi turli ma’nolarni yuklaydi.',
      sents: {
        items: [
          { s: '{Ukaxon|hurmat}, menga to‘g‘ri yo‘nalishni ko‘rsatib yuboring.' },
          { s: '{Ukaginam|kesatiq}, qachon odam bo‘lasan!' },
          { s: 'Meni doim {onajonim|mehr, erkalash} qo‘llab-quvvatladi.' },
          { s: '{Yigitcha|kamsitish}, sen bizga to‘g‘ri kelmaysan.' },
        ],
      },
    },
    {
      title: 'Sinonimlar (42.3)',
      emoji: '🔁',
      morph: {
        items: [
          { parts: [{ t: 'samarali', c: 'blue' }], eq: 'natijali, foydali' },
          { parts: [{ t: 'kreativ', c: 'blue' }], eq: 'ijodkor, yaratuvchan' },
          { parts: [{ t: 'aql bovar qilmas', c: 'blue' }], eq: 'g‘aroyib' },
          { parts: [{ t: 'amin bo‘lmoq', c: 'blue' }], eq: 'ishonch hosil qilmoq' },
          { parts: [{ t: 'uddalay olmoq', c: 'blue' }], eq: 'eplamoq' },
        ],
      },
    },
    {
      title: 'Yozma matnning kirish qismi',
      emoji: '🚪',
      rule: 'Yozma matn odatda uch qismga ajratiladi: kirish, asosiy qism, xulosa. Kirish qismida mavzuga aloqador, qiyoslangan holatlar, uning ahamiyati, zarurati bayon etiladi. Odatda, hajman bir yoki ikki xatboshidan oshmaydi.',
      sents: {
        title: 'Namuna: «Boy bo‘lsam!» matni uchun kirish',
        items: [{ s: '{Har bir inson|umumiy holat} farovon hayotni orzu qiladi. {Biroq boylik nima|savol}? {Bu savolga javob yoshlar uchun ayniqsa muhim|ahamiyati}, chunki bugun tanlagan yo‘limiz ertangi kunimizni belgilaydi.' }],
      },
      memo: { e: '🧳', t: 'Til sandig‘i', d: '«Burgaga achchiq qilib, ko‘rpaga o‘t qo‘yma» — arzimas narsaga jahl qilib, katta, muhim narsadan ajralib qolma.' },
    },
  ],

  /* ───────────── 3-BSB. Intervyu ───────────── */
  'ot10-bsb3': [
    {
      title: '3-BSB: intervyu tayyorlash',
      emoji: '🎙️',
      rule: 'Intervyu — jurnalistning biror shaxs bilan suhbati: savol-javob orqali shaxsning fikri, tajribasi va hayot yo‘li ochiladi.',
      ruleLabel: 'Ta’rif',
      compare: {
        plain: true,
        labels: ['✅ Ochiq savol', '❌ Yopiq savol'],
        rows: [
          { bad: '«Muvaffaqiyat yo‘lingiz qanday boshlangan?»', good: '«Siz boymisiz?»' },
          { bad: 'Batafsil javob olinadi', good: 'Faqat «ha» yoki «yo‘q»' },
        ],
      },
    },
    {
      title: 'Intervyu bosqichlari',
      emoji: '🪜',
      steps: [
        { e: '🎯', t: 'Mavzu va qahramon', d: '«Muvaffaqiyat siri», «Boylik va halollik».' },
        { e: '📝', t: 'Savollar', d: 'Oddiydan murakkabga 8–10 ochiq savol.' },
        { e: '🤝', t: 'Odob', d: 'Salom, tanishtirish, gapni bo‘lmaslik, minnatdorlik.' },
        { e: '📄', t: 'Matn', d: 'Kirish, savol-javob, xulosa; ko‘chirma gap imlosi.' },
      ],
    },
    {
      title: 'Loyiha mavzulari',
      emoji: '🎲',
      cards: [
        { e: '💼', t: 'Yosh tadbirkor', d: 'Biznesini qanday boshlagan?' },
        { e: '🏛️', t: 'Jadid boyi', d: 'Rolli o‘yin: maktab nega ochilgan?' },
        { e: '🏃', t: 'Halol sportchi', d: 'G‘alabadan sha’nni afzal ko‘rgan sportchi.' },
      ],
      table: {
        head: ['Mezon (taxminiy)', 'Ball'],
        rows: [
          ['Savollar mazmuni va izchilligi', '15'],
          ['Suhbat odobi, nutq madaniyati', '10'],
          ['Matn tuzilishi', '10'],
          ['Imlo va tinish belgilari', '10'],
          ['Ijodkorlik', '5'],
        ],
      },
    },
  ],

  /* ───────────── 44-dars. Asosiy qism. Nuqta, so‘roq, undov ───────────── */
  'ot10-44': [
    {
      title: '«Halollik yo‘li»',
      emoji: '🏃',
      text: '2012-yil dekabr, Ispaniya. Keniyalik yuguruvchi poygada hammadan o‘zib ketadi, lekin marraga 10 metrcha qolganda allaqachon yetib keldim, deb to‘xtab qoladi. Ortidan kelgan ispaniyalik uni osongina quvib o‘tishi mumkin edi. Ammo u raqibini marragacha olib boradi.',
      rule: 'Sovrindan ko‘ra sha’nni saqlash afzal: raqib xato qilmaganida g‘alaba unga tegishli edi.',
      ruleLabel: 'G‘oya',
      memo: { e: '🧳', t: 'Til sandig‘i', d: '«Karnaychidan bir puf» — «bu ish siz uchun hech narsa emas» ma’nosida iltimos qilinganda aytiladi.' },
    },
    {
      title: 'Yozma matnning asosiy qismi',
      emoji: '🧱',
      rule: 'Asosiy qismda muhim ma’lumotlar, fikrlar, faktlar, mulohazalar tartibli bayon etiladi; u matnning taxminan beshdan uch qismini tashkil etadi. Mavzuga aloqasiz ma’lumot berilmaydi.',
      steps: [
        { e: '🗂️', t: 'Reja', d: 'Nimadan boshlab, nima bilan tugashini aniqlang.' },
        { e: '📌', t: 'Material', d: 'Faktlar, iqtiboslar, maqollar, iboralar.' },
        { e: '🔗', t: 'Izchillik', d: 'Har xatboshi bitta fikrga bag‘ishlansin.' },
      ],
    },
    {
      title: 'Nuqta, so‘roq, undov',
      emoji: '❗',
      rule: 'Darak va buyruq mazmunli gaplardan so‘ng nuqta, so‘roq mazmunli gaplardan so‘ng so‘roq, his-hayajon bilan aytilgan gaplardan so‘ng undov belgisi qo‘yiladi.',
      sents: {
        items: [
          { s: 'Vazifani bajarib bo‘ldim{.|darak}' },
          { s: 'Vazifani bajarib bo‘ldingmi{?|so‘roq}' },
          { s: 'Nihoyat, vazifani bajarib bo‘ldim{!|his-hayajon}' },
          { s: 'Eng muhimi, yiqilganingizda qayta tura oling{.|buyruq}' },
        ],
      },
    },
    {
      title: 'Yana qayerda qo‘yiladi?',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Belgi', 'Qayerda'],
        rows: [
          { bad: '. nuqta', good: 'Ism qisqartmasida (A. Qodiriy), sh.k., s.t. kabi shartli qisqartmalarda, sanada' },
          { bad: '(?) qavsda so‘roq', good: 'Mujmal, shubhali so‘zdan keyin' },
          { bad: '(!) qavsda undov', good: 'Alohida ta’kidlangan so‘zdan keyin' },
          { bad: '?! so‘roq + undov', good: 'His-hayajonli so‘roq gapdan keyin' },
        ],
      },
    },
  ],
};
