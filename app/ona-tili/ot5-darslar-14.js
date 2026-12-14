/* 5-sinf Ona tili — 131–136-darslar (darslik: «Ona tili 5», 2-qism, 151–157-betlar). Kursning yakuni.
   Zamonaviy matnlar (S. Qahhorov maqolasi, «Gulxan» xabarlari, P. Mo‘min «Korrektor so‘zi») bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos.
   reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. 135-dars (4-CHSB) va 136-dars xatolari — o‘zimiz tuzgan, taxminiy. */

export const OT5_D14 = {
  /* ───────────── 131-dars. Videolavha ───────────── */
  'ot5-131': [
    {
      title: 'Ko‘chaga chiqqan kitob',
      emoji: '🎬',
      text: 'Videolavhada kitob kutubxonadan ko‘chaga chiqadi. Nega shunday qilgan bo‘lishi mumkin? U nimani kutgan edi-yu, nimalarga duch keldi?',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Videolavha bu yerda berilmagan. Darslikdagi savollar asosida ishlaymiz.' },
    },
    {
      title: 'Kitob nega ko‘chaga chiqdi?',
      emoji: '❓',
      list: [
        'Kutubxonada uzoq yillar turaverib zerikkani uchun',
        'Odamlar uni olib o‘qishlarini xohlagani uchun',
        'Katta kitoblar orasida bir o‘zi qolib ketgani uchun',
        'Odamlar uning yirtilgan sahifalarini butlab qo‘yishlari uchun',
      ],
      memo: { e: '👩‍🏫', t: 'Ustoz bilan', d: 'Videoni ko‘rib, to‘g‘ri javobni birga aniqlang.' },
    },
    {
      title: 'Hikoya qolipi',
      emoji: '🧩',
      text: 'Videolavha mazmunini shu qolip bo‘yicha gapiring: «Kitob ko‘chaga chiqdi. Chunki u …, ammo …»',
      examples: ['Kitob ko‘chaga chiqdi. Chunki u odamlar uni o‘qishini xohlardi, ammo hamma telefoniga tikilib o‘tib ketaverdi.'],
      memo: { e: '💡', t: 'Eslatma', d: 'Bu namuna — videodagi voqealarga qarab o‘zingiz davom ettiring.' },
    },
    {
      title: 'Hikoya matni tayyorlaymiz',
      emoji: '✍️',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'videolavha uchun nom tanlang' },
        { e: '2', t: 'Kim? Nima qildi?', d: 'videolavha nima haqida' },
        { e: '3', t: 'Qayerda? Qachon?', d: 'nima sodir bo‘ldi' },
        { e: '4', t: 'Natija', d: 'voqea nima bilan tugadi, oqibati' },
      ],
    },
    {
      title: 'Loyiha: 7–8-bosqich',
      emoji: '🚀',
      table: {
        head: ['Kitob haqida ma’lumot', 'Mutolaa sharhi'],
        rows: [
          ['nomi, muallifi', 'asar qahramonlari'],
          ['muqovasida nima aks etgan', 'eng hayajonli lavhalar'],
          ['rassomi, muharriri', 'hayotiy saboq'],
          ['nashriyoti, yili, sahifasi', 'taassurotlar, tushunarsiz so‘zlar lug‘ati'],
          ['nima haqida', 'qahramonga maktub'],
        ],
      },
    },
  ],

  /* ───────────── 132-dars. Xabar matni ───────────── */
  'ot5-132': [
    {
      title: 'Kitob o‘qishdan nima foyda?',
      emoji: '📚',
      text: 'Salohiddin Qahhorov maqolasida kitob o‘qishning foydalari sanaladi: ma’naviy olamni boyitadi, dunyoqarashni kengaytiradi, so‘z boyligini oshiradi, xotirani mustahkamlaydi. Muallif kitobxonlik tanlovlarida g‘olib bo‘lib, kompyuter va planshet bilan taqdirlangan.',
      quote: { text: 'Kitobga do‘st, oshno tutining, kam bo‘lmaysiz!', by: 'S. Qahhorov' },
    },
    {
      title: 'Xabar matni namunasi',
      emoji: '📰',
      text: '«Gulxan» xabarlari: Toshkent shahri Yashnobod tumanidagi 227-maktabda «Zakovatli kitobxon» tanlovi o‘tkazildi. 9–11-sinf jamoalari «Tanishtiruv», «Asarlar tahlili», «Ijodkorni top», «Erkin mavzu» yo‘nalishlarida qatnashdi. Navoiy viloyati Karmana tumanida «Yosh kitobxon» tanlovining tuman bosqichida 28-maktab o‘quvchisi Nozima Hamroyeva eng zukko kitobxon deb tan olindi.',
    },
    {
      title: 'Xabar matnining qismlari',
      emoji: '📌',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'qisqa va aniq' },
        { e: '2', t: 'Qachon? Qayerda?', d: 'sana, joy' },
        { e: '3', t: 'Nima bo‘ldi?', d: 'tadbir nomi, maqsadi' },
        { e: '4', t: 'Kimlar?', d: 'ishtirokchilar' },
        { e: '5', t: 'Natija', d: 'g‘oliblar, taqdirlash' },
        { e: '6', t: 'Xulosa', d: 'tadbirning ahamiyati' },
      ],
    },
    {
      title: 'Xabarni to‘ldiramiz',
      emoji: '✏️',
      text: '… kuni …da … nomli tadbir o‘tkazildi. Tadbirda …lar ishtirok etdi. Unda …lar namoyish etildi. Tadbir so‘ngida g‘oliblarga …lar topshirildi. Bunday tadbirlar …ni yanada ko‘proq …ga …di.',
      examples: ['15-may kuni 34-maktabda «Kitob bayrami» o‘tkazildi. Unda 5–7-sinf o‘quvchilari ishtirok etdi…'],
    },
    {
      title: 'Xabar va hikoya',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Xabar matni', 'Hikoya'],
        rows: [
          { bad: 'aniq sana, joy, raqamlar', good: 'badiiy tasvir, his-tuyg‘u' },
          { bad: 'qisqa, rasmiy', good: 'kengroq, obrazli' },
          { bad: 'gazeta, sayt, kanal uchun', good: 'kitob, jurnal uchun' },
        ],
      },
    },
  ],

  /* ───────────── 133-dars. «Zukko kitobxon» taqdimoti ───────────── */
  'ot5-133': [
    {
      title: '«Zukko kitobxon» loyihasi',
      emoji: '🏆',
      text: 'Loyiha 10 bosqichda tayyorlandi. Bugun — taqdimot (10-bosqich).',
      table: {
        head: ['Bosqich', 'Nima qilindi?'],
        rows: [
          ['1', 'kitob tanlash, o‘qish tezligi jadvali, lug‘at'],
          ['2', 'guruhlarga bo‘linish'],
          ['3–4', 'guruh suhbati, targ‘ib materiali'],
          ['5–7', '«Mutolaa sharhi», rasm, qahramonga maktub'],
          ['8–9', 'kitob haqida ma’lumot, taqdimotni mashq qilish'],
          ['10', 'taqdimot'],
        ],
      },
    },
    {
      title: 'Taqdimot tartibi',
      emoji: '🎤',
      list: ['Jadval asosida asar haqida qisqa ma’lumot', '«Mutolaa sharhi» jadvali', 'Asar uchun chizilgan rasmlar', 'Qahramonga yozilgan maktub'],
    },
    {
      title: 'Tinglovchi uchun',
      emoji: '👂',
      cards: [
        { e: '👍', t: 'Yutuq', d: 'taqdimotning yoqqan jihati' },
        { e: '📋', t: 'To‘liqlik', d: 'hamma qism bormi?' },
        { e: '❓', t: 'Savol', d: 'asar haqida bitta savol' },
        { e: '📚', t: 'Tavsiya', d: 'kitobni o‘qigingiz keldimi?' },
      ],
    },
    {
      title: 'Xabar matni yozamiz',
      emoji: '📰',
      text: 'Sinfda o‘tkazilgan «Zukko kitobxon» loyihasi haqida tuman yoki viloyat gazetasi uchun xabar yozing.',
      list: ['sarlavha', 'kirish: loyiha nomi va maqsadi', 'vaqt, joy, sinf', 'ishtirokchilar va rahbar', 'taqdim etilgan kitoblar', 'har bir jamoaning o‘ziga xosligi', 'xulosa'],
    },
    {
      title: '«Korrektor so‘zi» (P. Mo‘min)',
      emoji: '🔍',
      text: 'Mustaqil o‘qish uchun she’r. Korrektor — kitobdagi xatolarni tuzatuvchi. Shoir uni so‘zlarga komandir, harflarni esa saf tortgan askarlarga o‘xshatadi: bitta vergul o‘rnida turmasa, gap ma’nosi buziladi.',
      memo: { e: '💭', t: 'O‘ylab ko‘ring', d: 'Kitobdagi xato oshdagi toshga o‘xshatilgan. Nega?' },
    },
  ],

  /* ───────────── 134-dars. Bob yuzasidan takrorlash ───────────── */
  'ot5-134': [
    {
      title: '«Kitob — bilim bulog‘i» bobini takrorlaymiz',
      emoji: '🔁',
      cards: [
        { e: '💬', t: 'So‘zlashuv uslubi', d: 'adabiy va oddiy' },
        { e: '🆕', t: 'Yangi so‘zlar', d: 'akkaunt, bloger, kaver' },
        { e: '🔗', t: 'Mustaqil va yordamchi', d: 'kitob — va, ammo' },
        { e: '✂️', t: 'Tovush tushishi', d: 'shahrim, ikkalasi' },
        { e: '❝', t: 'Ko‘chirma gap', d: '«…», – dedi u.' },
        { e: '🔊', t: 'Taqlid so‘zlar', d: 'miyov, yal-yal' },
      ],
    },
    {
      title: 'Xabar matnini tahlil qilamiz',
      emoji: '📰',
      list: [
        'Sarlavha bor va to‘g‘ri tanlanganmi?',
        'Kirish qismida loyiha nomi va maqsadi bormi?',
        'Vaqt, joy, sinf ko‘rsatilganmi?',
        'Ishtirokchilar va rahbar aytilganmi?',
        'Jamoalar va kitoblar sanalganmi?',
        'Xulosa bormi?',
        'Imloviy, ishoraviy, mazmuniy xatolar yo‘qmi?',
      ],
    },
    {
      title: 'Turkumlarni ajratamiz',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['Mustaqil so‘z', 'Yordamchi so‘z'],
        rows: [
          { bad: 'kitob, mutolaa, o‘qimoq', good: 'va, hamda, bilan' },
          { bad: 'qiziqarli, beshinchi, biz', good: 'ammo, chunki, uchun' },
        ],
      },
    },
    {
      title: 'Tovush tushishi va ko‘chirma gap',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'shaharim, burunim', good: 'shahrim, burnim' },
          { bad: 'ikkialasi, oltiovi', good: 'ikkalasi, oltovi' },
          { bad: 'menni, senniki', good: 'meni, seniki' },
          { bad: 'Ertaga keling dedi ustoz.', good: '«Ertaga keling», – dedi ustoz.' },
        ],
      },
    },
    {
      title: 'Yil davomida o‘rganganlarimiz',
      emoji: '🎓',
      table: {
        head: ['Bob', 'Asosiy mavzular'],
        rows: [
          ['O‘zbekiston – Vatanim manim!', 'darak gap, fe’l, ma’nodosh'],
          ['Fan va texnologiyalar', 'atamalar, unlilar imlosi, buyruq gap'],
          ['Til va dil', 'antonim, so‘roq gap, fe’l zamonlari'],
          ['So‘zlar tilsimi', 'atoqli otlar, lug‘atlar, istak gap'],
          ['Milliy qadriyatlar', 'gap turlari, e’lon, undoshlar imlosi'],
          ['San’at', 'sifat, paronim, X/H'],
          ['Bolalar o‘yinlari', 'sheva, bosh bo‘laklar, son'],
          ['Orzu va imkon', 'ibora, olmosh, bo‘g‘in ko‘chirish'],
          ['Kitob — bilim bulog‘i', 'ko‘chirma gap, taqlid so‘zlar'],
        ],
      },
    },
  ],

  /* ───────────── 135-dars. 4-CHSB ───────────── */
  'ot5-135': [
    {
      title: '4-CHSB (40 ball)',
      emoji: '🏁',
      text: '4-chorak summativ baholash: «Orzu va imkon» va «Kitob — bilim bulog‘i» boblari.',
      facts: [
        { n: '40', l: 'ball — jami' },
        { n: '20', l: 'ball — 10 ta test' },
        { n: '10', l: 'ball — 5 ta topshiriq' },
        { n: '10', l: 'ball — xabar matni' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda faqat ish turi va 40 ball berilgan. Savol va topshiriqlarni o‘zimiz tuzdik.' },
    },
    {
      title: '1-qism. Test (har biri 2 ball)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«bel bog‘lamoq» iborasi ma’nosi?', 'ishga kirishmoq'],
          ['2', '«cherik» so‘zining muqobili?', 'askar'],
          ['3', '«ta’lim» qanday ko‘chiriladi?', 'ta’-lim'],
          ['4', '«men, sen, u» qanday olmoshlar?', 'kishilik olmoshlari'],
          ['5', 'So‘zlashuv uslubi necha turli?', 'ikki: adabiy va oddiy'],
          ['6', '«bloger» qanday so‘z?', 'yangi so‘z'],
          ['7', '«ammo» qanday so‘z?', 'yordamchi so‘z'],
          ['8', '«shahar + im»', 'shahrim'],
          ['9', 'Ko‘chirma gap qanday belgiga olinadi?', 'qo‘shtirnoqqa'],
          ['10', '«yal-yal» qanday taqlid so‘z?', 'holatga taqlid'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar (har biri 2 ball)',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Namunaviy javob'],
        rows: [
          ['«Kitobni asra» degan gapni ko‘chirma gap shaklida yozing.', '«Kitobni asra», – dedi kutubxonachi.'],
          ['«Kitob o‘qiydigan bola yaxshi o‘qiydi» gapiga ikkinchi darajali bo‘lak qo‘shing.', 'Kitob o‘qiydigan bola maktabda ham yaxshi o‘qiydi.'],
          ['Tovushga taqlid so‘z bilan gap tuzing.', 'Mushuk «miyov» dedi.'],
          ['«singil, burun» so‘zlariga -i qo‘shing.', 'singlisi, burni'],
          ['Ikkita yordamchi so‘z ishtirokida gap tuzing.', 'Men she’r va hikoya o‘qidim, ammo ertak o‘qimadim.'],
        ],
      },
    },
    {
      title: '3-qism. Xabar matni (10 ball)',
      emoji: '📰',
      text: '«Maktabimizda kitob bayrami» mavzusida 6–8 gapli xabar matni yozing.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Sarlavha va kirish', '2'],
          ['Vaqt, joy, ishtirokchilar aniq', '3'],
          ['Natija va xulosa', '2'],
          ['Imlo va tinish belgilari', '3'],
        ],
      },
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Ball taqsimoti tavsiya sifatida berilgan.' },
    },
    {
      title: 'Ish yakunida',
      emoji: '🔍',
      text: 'Javoblarni tekshiring: ko‘chirma gaplarda qo‘shtirnoq, vergul va tire bormi? Tovush tushishi qoidalariga amal qildingizmi?',
    },
  ],

  /* ───────────── 136-dars. CHSB tahlili ───────────── */
  'ot5-136': [
    {
      title: '4-CHSB tahlili. Yil yakuni',
      emoji: '🎓',
      text: 'Natijalarni birgalikda ko‘rib chiqamiz va o‘quv yilini yakunlaymiz.',
      memo: { e: '📌', t: 'Ustozga', d: 'Quyidagi xatolar namunaviy. O‘quvchilar ishidan olingan haqiqiy xatolarni (ismlarsiz) qo‘shing.' },
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Kitobni asra dedi u.', good: '«Kitobni asra», – dedi u.', why: 'Ko‘chirma gap qo‘shtirnoqda, keyin vergul va tire.' },
          { bad: 'shaharim', good: 'shahrim', why: 'Ikkinchi bo‘g‘in unlisi tushadi.' },
          { bad: 'ta-’lim', good: 'ta’-lim', why: 'Tutuq yuqori satrda qoladi.' },
          { bad: 'miyav', good: 'miyov', why: 'Taqlid so‘z imlosi.' },
          { bad: '«ammo» — mustaqil so‘z', good: '«ammo» — yordamchi so‘z', why: 'So‘roqqa javob bo‘lmaydi.' },
        ],
      },
    },
    {
      title: 'Xabar matnidagi kamchiliklar',
      emoji: '📰',
      compare: {
        labels: ['Kamchilik', 'Yaxshilangan'],
        rows: [
          { bad: 'Bizda bayram bo‘ldi.', good: '20-may kuni 34-maktabda «Kitob bayrami» o‘tkazildi.', why: 'Vaqt va joy aniq bo‘lsin.' },
          { bad: 'Hammaga yoqdi.', good: 'Bunday tadbirlar o‘quvchilarni kitob o‘qishga ruhlantiradi.', why: 'Xulosa aniq fikr bo‘lsin.' },
        ],
      },
    },
    {
      title: 'Yozgi kitob ro‘yxati',
      emoji: '☀️',
      text: 'Yozgi ta’tilda kamida uchta kitob o‘qing. «Zukko kitobxon» loyihasidagi kitoblardan birini yoki o‘zingiz tanlaganini.',
      list: ['Xudoyberdi To‘xtaboyev asarlari', 'Anvar Obidjon «Alamazon va uning piyodalari»', 'Jonatan Svift «Gulliverning sayohatlari»'],
    },
    {
      title: 'O‘zimni baholayman',
      emoji: '🌟',
      list: ['Bu yil eng yaxshi o‘rgangan mavzuim …', 'Hali mashq qilishim kerak bo‘lgan mavzu …', 'Eng yoqqan matn …', 'Kelasi yil o‘rganmoqchi bo‘lganim …'],
      memo: { e: '👏', t: 'Tabriklaymiz!', d: '5-sinf ona tili kursi yakunlandi.' },
    },
  ],
};
