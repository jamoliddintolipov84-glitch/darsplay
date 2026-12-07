/* 6-sinf Ona tili — 11–20-darslar (darslik: «Ona tili 6», RTM, 2022, 25–39-betlar; 11-dars — 1-BSB, darslikda yo‘q).
   Zamonaviy mualliflar matnlari bayon qilingan; qoidalar darslikdan. Tibbiy ko‘rsatmalar berilmaydi. Uyga vazifa yo‘q. */

export const OT6_D2 = {
  /* ───────────── 11-dars. 1-BSB. Topshiriqli diktant ───────────── */
  'ot6-11': [
    {
      title: '1-BSB. Topshiriqli diktant',
      emoji: '📝',
      text: '«Til – muloqot vositasi» va «Qisqacha tarjimayi holim» bo‘limlari bo‘yicha summativ baholash. Ish ikki qismdan iborat: diktant va grammatik topshiriqlar.',
      facts: [
        { n: '25', l: 'ball — jami' },
        { n: '15', l: 'ball — diktant savodxonligi' },
        { n: '10', l: 'ball — grammatik topshiriqlar' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Matn va ballar taqsimoti darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Diktant qanday yoziladi?',
      emoji: '🎧',
      steps: [
        { e: '1', t: 'Tinglash', d: 'Ustoz matnni avval to‘liq o‘qiydi — faqat tinglaymiz.' },
        { e: '2', t: 'Yozish', d: 'Har bir gap bo‘lib-bo‘lib, ikki marta o‘qiladi. Shoshilmay yozamiz.' },
        { e: '3', t: 'Tekshirish', d: 'Matn yana bir marta o‘qiladi — imlo va tinish belgilarini tekshiramiz.' },
      ],
    },
    {
      title: 'Diktant matni (ustoz uchun)',
      emoji: '📄',
      doc: {
        title: 'Bobomning kitoblari',
        text: 'Bobom maktabda qirq yil ona tili va adabiyotdan dars bergan. Uning xonasida kitob javonlari shiftgacha yetadi. Bolaligimda shu javonlar yonida o‘tirib, rasmli kitoblarni varaqlardim. Bobom menga Navoiy, Bobur, G‘afur G‘ulom haqida qiziqarli voqealarni so‘zlab berardi. Bir kuni u: «Til – xalqning qalbi. Uni asrash har birimizning burchimiz», – dedi. O‘shandan beri men kundalik yozaman, unga kun davomida eshitgan chiroyli so‘z va iboralarni qayd etaman. Kelajakda men ham bobomdek ustoz bo‘lsam...',
        from: '78 so‘z • o‘zimiz tuzgan matn',
      },
    },
    {
      title: 'Grammatik topshiriqlar',
      emoji: '🧩',
      table: {
        head: ['№', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Matndan 3 ta atoqli otni topib yozing.', '2'],
          ['2', '«javonlar», «varaqlardim» so‘zlarini asos va qo‘shimchaga ajrating.', '2'],
          ['3', '«kitob», «chiroyli», «qiziqarli» so‘zlarini bo‘g‘inga ajratib ko‘chiring.', '2'],
          ['4', 'Ko‘chirma gap va oxirgi gapdagi tinish belgilarini izohlang.', '2'],
          ['5', 'Matn turini aniqlang va sababini bir gapda yozing.', '2'],
        ],
      },
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Javob'],
        rows: [
          { bad: '1. Atoqli otlar', good: 'Navoiy, Bobur, G‘afur G‘ulom' },
          { bad: '2. Asos va qo‘shimcha', good: 'javon + lar; varaqla + di + m' },
          { bad: '3. Bo‘g‘inlar', good: 'ki-tob; chi-roy-li; qi-zi-qar-li' },
          { bad: '4. Tinish belgilari', good: 'Muallif gapidan keyin ikki nuqta, ko‘chirma qo‘shtirnoqda, so‘ng vergul va tire; oxirgi gapda ko‘p nuqta — fikr tugallanmagan (orzu)' },
          { bad: '5. Matn turi', good: 'Hikoya matni — voqealar birinchi shaxs tilidan ketma-ket bayon qilingan' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Xatolar soni', 'Diktant bali (15)'],
        rows: [
          ['0 xato', '15'],
          ['1–2 xato', '12–14'],
          ['3–4 xato', '9–11'],
          ['5–6 xato', '6–8'],
          ['7 va undan ko‘p', '0–5'],
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: 'Bir so‘zdagi takroriy xato bitta xato hisoblanadi. Tinish belgisi xatolari yarim xato sifatida hisoblanishi mumkin.' },
    },
  ],

  /* ───────────── 12-dars. Shifoxona. Tibbiy atamalar. Diagramma ───────────── */
  'ot6-12': [
    {
      title: 'Shifoxona',
      emoji: '🏥',
      text: 'Shifoxona deganda ko‘z oldingizga birinchi nima keladi? Siz qaysi shifokor qabulida bo‘lgansiz?',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Shifoxona xizmatidan foydalanish tavsiyalari • grafik axborotni o‘qish • tibbiyotga oid so‘zlar • so‘z va uning ma’nodoshlari • undalma.' },
    },
    {
      title: 'Shifokorlar va ularning vazifasi',
      emoji: '🩺',
      table: {
        head: ['Atama', 'O‘zbekcha izohi'],
        rows: [
          ['pediatr', 'bolalar shifokori'],
          ['okulist', 'ko‘z shifokori'],
          ['stomatolog', 'tish shifokori'],
          ['kardiolog', 'yurak shifokori'],
          ['xirurg', 'jarroh'],
          ['dermatolog', 'teri kasalliklari shifokori'],
          ['LOR', 'quloq, tomoq, burun shifokori'],
          ['nevropatolog', 'asab kasalliklari shifokori'],
          ['endokrinolog', 'gormonlar (ichki sekretsiya bezlari) shifokori'],
        ],
      },
    },
    {
      title: 'Atama topish o‘yini',
      emoji: '🎯',
      reveal: [
        { q: 'Tishim og‘riyapti. Qaysi shifokorga boraman?', a: 'Stomatologga (tish shifokori).' },
        { q: 'Ko‘zim yaxshi ko‘rmayapti.', a: 'Okulistga (ko‘z shifokori).' },
        { q: 'Tomog‘im og‘riyapti, qulog‘im bitib qoldi.', a: 'LOR shifokoriga.' },
        { q: 'Terimda toshma chiqdi.', a: 'Dermatologga.' },
      ],
    },
    {
      title: 'Shifoxonaga oid so‘zlar',
      emoji: '📋',
      cards: [
        { e: '📄', t: 'tashxis', d: 'kasallikni aniqlash, diagnoz' },
        { e: '📒', t: 'kasallik varaqasi', d: 'bemor haqidagi tibbiy yozuv' },
        { e: '🧾', t: 'retsept', d: 'shifokor yozib bergan dori ro‘yxati' },
        { e: '🛏️', t: 'palata', d: 'bemorlar yotadigan xona' },
        { e: '🚪', t: 'qabulxona', d: 'bemorlar ro‘yxatga olinadigan joy' },
        { e: '💉', t: 'emlash', d: 'kasallikning oldini olish uchun vaksina qilish' },
      ],
    },
    {
      title: 'Shifokor qabulida',
      emoji: '💬',
      chat: [
        { who: 'Shifokor', e: '🧑‍⚕️', text: 'Assalomu alaykum! Sizni nima bezovta qilyapti?' },
        { who: 'Bemor', e: '🙂', text: 'Vaalaykum assalom! Ikki kundan beri tomog‘im og‘riyapti.', side: 'r' },
        { who: 'Shifokor', e: '🧑‍⚕️', text: 'Haroratingiz ko‘tarildimi? Og‘zingizni oching-chi.' },
        { who: 'Bemor', e: '🙂', text: 'Kecha biroz ko‘tarilgan edi.', side: 'r' },
        { who: 'Shifokor', e: '🧑‍⚕️', text: 'Xavotir olmang. Ko‘proq iliq suyuqlik iching, retseptni oiladagi kattalarga ko‘rsating.' },
        { who: 'Bemor', e: '🙂', text: 'Rahmat, doktor!', side: 'r' },
      ],
      memo: { e: '🗣️', t: 'Qabulda ko‘p ishlatiladigan gaplar', d: '«Sizni nima bezovta qilyapti?» • «Qayeringiz og‘riyapti?» • «Qachondan beri?» • «Tez sog‘ayib keting!»' },
    },
    {
      title: 'Diagrammani o‘qiymiz',
      emoji: '📊',
      text: 'Darslikda (26-bet) «Hududlar bo‘yicha kasalliklar statistikasi» diagrammasi berilgan. Unda uch xil kasallik ulushi foizda ko‘rsatilgan: qon aylanish tizimi, nafas olish a’zolari va ovqat hazm qilish a’zolari kasalliklari.',
      steps: [
        { e: '1', t: 'Nomi', d: 'Diagramma nima haqida? Sarlavhani o‘qing.' },
        { e: '2', t: 'Hududlar', d: 'Pastki chiziqda qaysi viloyatlar guruhlangan?' },
        { e: '3', t: 'Ranglar', d: 'Har bir rang qaysi kasallikni bildiradi?' },
        { e: '4', t: 'Raqamlar', d: 'Chap tomondagi raqamlar nimani — foizni ko‘rsatadi.' },
      ],
      memo: { e: '🔎', t: 'Savol', d: 'Darslikdagi diagrammaga qarab ayting: qaysi hududda qaysi kasallik ulushi eng yuqori?' },
    },
    {
      title: 'Shifokor ko‘rigiga borganda',
      emoji: '🧼',
      text: 'Gigiyena va muomala odobiga oid tavsiyalar:',
      list: [
        'Tanangiz va kiyimingiz toza bo‘lsin.',
        'Navbatni kuting, boshqalarni turtmang.',
        'Xonaga taqillatib, salom berib kiring.',
        'Shifokor savollariga aniq va to‘g‘ri javob bering.',
        'Telefonni ovozsiz qiling.',
        'Xayrlashib, minnatdorchilik bildiring.',
      ],
      vs: {
        q: 'Tabib bilan shifokorning farqi bormi?',
        a: { t: 'Farqi bor', pts: ['Shifokor tibbiyot oliygohida o‘qigan, diplomi bor', 'Tabib — eski so‘z, xalq tabobati bilan davolovchi'] },
        b: { t: 'Farqi yo‘q', pts: ['Ikkalasi ham davolaydi', 'Ibn Sino ham «tabib» deyilgan'] },
      },
    },
  ],

  /* ───────────── 13-dars. «Amir» matni. So‘z va uning ma’nodoshlari ───────────── */
  'ot6-13': [
    {
      title: '«Amir» rivoyati',
      emoji: '👑',
      text: 'Abu Ali ibn Sino haqidagi rivoyat (darslik, 27-bet). Ibn Sino kasal Buxoro amirini ko‘rib, dori berib, uch kun qimirlamay yotishni buyuradi. Ertasi kuni amir bog‘da aylanib yurgan ekan. Ibn Sino unga hech narsa demay, birga kezib, yo‘lni ataylab yotoqxonaga buradi va yana uch kun yotishni qattiqroq tayinlaydi.',
      quote: { text: '– Siz xalqqa amir bo‘lsangiz, tabib tan amiridir.', by: 'Abu Ali ibn Sino haqidagi rivoyatdan' },
    },
    {
      title: 'Rivoyat yakuni',
      emoji: '📜',
      text: 'Ibn Sino tushuntiradi: buyruqqa bo‘ysunmagan amaldorlar bilan yurtni boshqarib bo‘lmaganidek, tabib ham buyruqqa bo‘ysunmagan bemorni davolay olmaydi. Amir kulib: «Amirni yengding, endi amir amirga itoat qiladi», – deydi va tabib aytganini bajarib, tez orada sog‘ayadi.',
      poem: { lines: ['Har bir yurtda bo‘lgan kabi malik-u shoh,', 'Tabib erur tan amiri – darddan ogoh.'], author: 'Rivoyat yakunidagi misralar' },
    },
    {
      title: 'Rivoyat ustida savollar',
      emoji: '💭',
      reveal: [
        { q: 'Ibn Sino nega amirga qimirlamay yotishni buyurdi?', a: 'Sog‘ayishi uchun dam olishi, dorining ta’siri uchun tinch yotishi kerak edi.' },
        { q: 'Ibn Sino ranjisa ham nega hech narsa demadi?', a: 'Amirga odob bilan munosabatda bo‘ldi; gapirmay, ishi bilan (yo‘lni yotoqqa burib) tushuntirdi.' },
        { q: 'Amir nega tabibidan norozi bo‘ldi?', a: 'Yosh tabib unga qattiq, buyruq ohangida gapirgani uchun.' },
        { q: '«Xalq amiri» va «tan amiri» qanday bog‘liq?', a: 'Amir xalqni boshqaradi, tabib esa tanani davolaydi; kasal bo‘lganda amir ham tabibga bo‘ysunadi.' },
      ],
    },
    {
      title: 'Ma’nodosh so‘zlar',
      emoji: '🔗',
      rule: 'Talaffuzi va yozilishi har xil, ma’nosi bir-biriga yaqin so‘zlar ma’nodosh (sinonim) so‘zlar deyiladi. Ular nutqni boy va rang-barang qiladi, takrorning oldini oladi.',
      table: {
        head: ['So‘z', 'Ma’nodoshlari'],
        rows: [
          ['kasal', 'bemor, betob, xasta'],
          ['ranjimoq', 'xafa bo‘lmoq, arazlamoq'],
          ['sog‘aymoq', 'tuzalmoq, shifo topmoq'],
          ['itoat', 'bo‘ysunish, quloq solish'],
          ['amir', 'hukmdor, podshoh, shoh'],
          ['dam olmoq', 'hordiq chiqarmoq, tin olmoq'],
          ['jazm qilmoq', 'qaror qilmoq, ahd qilmoq'],
        ],
      },
    },
    {
      title: 'Maqollarni to‘ldiramiz',
      emoji: '🧩',
      reveal: [
        { q: '... ning boshi – sog‘lik. (ganj, boylik, xazina)', a: 'Boylikning boshi – sog‘lik.' },
        { q: 'Kasal – bitta, ...si – mingta. (shifo, davo, dori)', a: 'Kasal – bitta, davosi – mingta.' },
        { q: 'Kasalga ... ham bemaza tuyular. (bol, asal)', a: 'Kasalga bol ham bemaza tuyular.' },
        { q: 'Chiniqqanga gard yuqmas, tiniqqanga – ... (balo, ofat, dard)', a: 'Chiniqqanga gard yuqmas, tiniqqanga – dard.' },
        { q: 'Qorning ochmasdan ovqat ..., qorning to‘ymasdan qo‘l artgin. (iste’mol qil, ye, tanovul qil)', a: 'Qorning ochmasdan ovqat yema, qorning to‘ymasdan qo‘l artgin.' },
      ],
      memo: { e: '💡', t: 'Ma’nodoshlar farqi', d: '«Ye», «iste’mol qil», «tanovul qil» — ma’nodosh, lekin uslubi farqli: maqolda xalqona «ye» mos.' },
    },
    {
      title: 'So‘z turkumlari',
      emoji: '🗂️',
      text: 'Rivoyatdagi so‘zlarni turkumlarga ajratamiz:',
      table: {
        head: ['Ot', 'Sifat', 'Son', 'Olmosh', 'Fe’l'],
        rows: [
          ['amir, tabib, bog‘', 'yosh, o‘tkir', 'uch, bir', 'u, siz', 'buyuribdi, ranjibdi'],
          ['dori-darmon, yurt', 'dadil, betob', 'necha', 'unga, kim', 'sog‘ayib ketibdi'],
        ],
      },
    },
    {
      title: 'Dori yo‘riqnomasini o‘qish',
      emoji: '💊',
      text: 'Har bir dori qutisida yo‘riqnoma bo‘ladi. Uni o‘qib, quyidagi ma’lumotlarni topish mumkin:',
      list: ['nomi', 'shakli (suyuq, kapsula yoki tabletka)', 'kimlar uchun mo‘ljallangan', 'saqlash sharti', 'yaroqlilik muddati'],
      memo: { e: '⚠️', t: 'Diqqat!', d: 'Har qanday dori, hatto vitamin ham, faqat shifokor maslahati va kattalar nazorati bilan ichiladi. Darsda biz faqat yo‘riqnoma matnining tuzilishini o‘rganamiz.' },
    },
  ],

  /* ───────────── 14-dars. «Zaxira qo‘shinning uyi». Undalma ───────────── */
  'ot6-14': [
    {
      title: '«Boshi berk ko‘cha» — tanamizda',
      emoji: '🦠',
      text: 'Sa’dullo Quronovning ilmiy-ommabop matni (darslik, 30-bet). Yo‘g‘on ichakning boshlanish qismi — ko‘richak. Unga 5–10 cm uzunlikdagi chuvalchangsimon a’zo — appendiks ulangan. Uni «boshi berk ko‘cha»ga o‘xshatish mumkin: kirish joyi bor, chiqishi yo‘q.',
      memo: { e: '❗', t: 'Ko‘p uchraydigan xato', d: '«Ko‘richagimni oldirdim» degan gap noto‘g‘ri. Shifokorlar ko‘richakni emas, unga ulangan appendiksni olib tashlaydi.' },
    },
    {
      title: 'Appendiks — zaxira qo‘shin',
      emoji: '🛡️',
      cards: [
        { e: '🕰️', t: 'Avval', d: 'Olimlar uzoq yillar appendiksni keraksiz a’zo deb hisoblagan.' },
        { e: '🔬', t: '2007-yil', d: 'Amerikalik olimlar uning ichida foydali bakteriyalar «qo‘shini» saqlanishini aniqlagan.' },
        { e: '⚔️', t: 'Vazifasi', d: 'Ichakda zararli bakteriyalar ko‘payib, immun «qo‘shini» yengilsa, zaxira «qo‘shin» yordamga keladi.' },
        { e: '🍟', t: 'Zarari', d: 'Juda ko‘p yog‘li ovqat, pista va yong‘oq iste’mol qilish appendiksni kasallantirishi mumkin.' },
      ],
      memo: { e: '🚑', t: 'Muhim', d: 'Qorin qattiq og‘risa, darhol kattalarga ayting yoki 103 ga qo‘ng‘iroq qiling. Tashxisni faqat shifokor qo‘yadi.' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Ko‘richak va appendiks bitta a’zomi?', a: 'Yo‘q. Ko‘richak — yo‘g‘on ichakning boshlanish qismi, appendiks esa unga ulangan kichik a’zo.' },
        { q: 'Appenditsit nima?', a: 'Appendiksning yallig‘lanishi (og‘rib qolishi) kasalligi.' },
        { q: 'Matn kimlar uchun yozilgan? Nega shunday deysiz?', a: 'Bolalar uchun: oddiy o‘xshatishlar (boshi berk ko‘cha, qazi, qo‘shin) bilan sodda tushuntirilgan.' },
      ],
    },
    {
      title: 'Undalma',
      emoji: '📣',
      rule: 'Undalma so‘zlovchining nutqi qaratilgan shaxs yoki narsani bildiradi. Undalmalar undash, chaqirish ohangi bilan aytiladi; bir so‘z yoki birikma holida bo‘lishi mumkin.',
      ruleLabel: 'Qoida (darslik, 31-bet)',
      sents: {
        items: [
          { s: '{Bolalar|undalma}, salomatligingiz o‘z qo‘lingizda ekanini unutmang!' },
          { s: '{She’rim|narsaga murojaat}, yana o‘zing yaxshisan.' },
          { s: '{Aziz yurtdoshlar|birikma holida}, karantin qoidalariga rioya qiling!' },
        ],
      },
    },
    {
      title: 'Undalmada vergul',
      emoji: '✏️',
      rule: 'Undalma gap boshida kelsa, undan keyin; o‘rtasida kelsa, ikki yonidan; oxirida kelsa, undan oldin vergul qo‘yiladi.',
      sents: {
        items: [
          { s: '{Doktor,|gap boshida} tomog‘im og‘riyapti.' },
          { s: 'O‘sha kuni{, qizim,|gap o‘rtasida} sendan hech kim ranjimagan edi.' },
          { s: 'Tez sog‘ayib keting{, buvijon|gap oxirida}!' },
        ],
      },
      compare: {
        rows: [
          { bad: 'Do‘stim ertaga kel.', good: 'Do‘stim, ertaga kel.', why: 'Undalmadan keyin vergul.' },
          { bad: 'Rahmat ustoz!', good: 'Rahmat, ustoz!', why: 'Undalmadan oldin vergul.' },
        ],
      },
    },
    {
      title: 'Bolalar gazetasiga maqola',
      emoji: '📰',
      text: 'O‘zingiz biladigan kasallik (masalan, gripp, tish chirishi) haqida bolalar gazetasi uchun qisqa maqola tayyorlang. Boshlanmalardan foydalaning:',
      examples: ['Bilasizmi, bolalar, ... – xavfli kasalliklardan biri.', 'Qadrli tengdoshim, dunyoda ko‘p odamlar ... kasalligidan aziyat chekadi.', 'Aziz yurtdoshlar! Bugun men sizga ... haqida so‘zlab bermoqchiman.'],
      mission: { t: 'Undalmali tavsiyalar', d: 'Guruhlar «Kasal bo‘lmaslik uchun» mavzusida 5 ta tavsiya yozadi. Har bir tavsiyada undalma bo‘lsin va vergul to‘g‘ri qo‘yilsin.', sec: 300 },
    },
  ],

  /* ───────────── 15-dars. Munosabat. «Har bir sohada tozalik muhimdir» ───────────── */
  'ot6-15': [
    {
      title: 'Besh narsani toza saqlaymiz',
      emoji: '🧹',
      steps: [
        { e: '1', t: 'Tana a’zolari', d: 'Qo‘l, yuz, tish, soch.' },
        { e: '2', t: 'Kiyimlar', d: 'Toza va dazmollangan.' },
        { e: '3', t: 'Shaxsiy buyumlar', d: 'Sumka, daftar, telefon.' },
        { e: '4', t: 'Uy va xonalar', d: 'Yig‘ishtirilgan, shamollatilgan.' },
        { e: '5', t: 'Atrof-muhit', d: 'Ko‘cha, bog‘, maktab hovlisi.' },
      ],
    },
    {
      title: 'Oltinchi — qalb tozaligi',
      emoji: '💖',
      text: '«Bola odobi bilan aziz» kitobidan olingan matnda tana, uy va kiyim tozaligidan tashqari yana bir a’zo — qalb pokligi muhimligi aytiladi. Bolalar pok qalb bilan tug‘iladi; odob va yaxshi xulq qalbni «kir»lardan asraydi. Yomon ishlardan saqlansak, qalbimizni toza tutgan bo‘lamiz.',
      quote: { text: 'Qalbingizni asrang, bolalar!', by: '«Bola odobi bilan aziz» kitobidan' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Matnning shifoxona mavzusiga qanday aloqasi bor?', a: 'Tozalik — sog‘liqning garovi; ozodalik ko‘p kasalliklarning oldini oladi. Qalb tozaligi esa ma’naviy salomatlik.' },
        { q: 'Muallifning nutqi kimga qaratilgan?', a: 'Bolalarga: «Bolalar», «aziz bolajonlar» undalmalari buni ko‘rsatadi.' },
        { q: 'Qalbni toza saqlash uchun nima qilish mumkin?', a: 'Yolg‘on gapirmaslik, hasad qilmaslik, yaxshilik qilish, kechirimli bo‘lish.' },
      ],
    },
    {
      title: 'Matndagi undalmalar',
      emoji: '📣',
      sents: {
        items: [
          { s: '{Bolalar|undalma}, biz o‘zimizni ham, atrofdagi narsalarni ham doim ozoda saqlashimiz lozim.' },
          { s: 'Shunday ekan{, aziz bolajonlar,|undalma} har qanday yomon ishlardan saqlanaylik.' },
          { s: 'Qalbingizni asrang{, bolalar|undalma}!' },
        ],
      },
    },
    {
      title: 'Ma’nodoshlar',
      emoji: '🔗',
      table: {
        head: ['So‘z', 'Ma’nodoshi'],
        rows: [
          ['ozoda', 'toza, saranjom'],
          ['pok', 'toza, beg‘ubor'],
          ['ma’sum', 'begunoh, aybsiz'],
          ['chirk', 'kir, iflos'],
          ['intilish', 'harakat qilish, talpinish'],
        ],
      },
    },
    {
      title: 'Shifokor davolay olmaydigan «kasalliklar»',
      emoji: '🤒',
      text: 'Dunyoda hatto shifokorlar ham davolay olmaydigan «kasalliklar» bor. Ular kimlar yoki nima bilan davolanadi?',
      table: {
        head: ['«Kasallik»', '«Davosi»'],
        rows: [
          ['dangasalik', 'kun tartibi, mehnat'],
          ['yolg‘onchilik', 'rostgo‘ylik, uyalish hissi'],
          ['maqtanchoqlik', 'kamtarlik'],
          ['hasadgo‘ylik', 'boshqalar yutug‘idan quvonish'],
          ['qo‘pollik', 'odob, shirin so‘z'],
        ],
      },
      mission: { t: 'Hazilomuz matn', d: 'Juftlikda «Shifokor ham davolay olmaydigan «kasalliklar»» mavzusida 5–6 gaplik matn yozing. Keyin boshqa juftlik matniga munosabat bildiring: qaysi «kasallik» va «davo» yoqdi, nega?', sec: 420 },
    },
  ],

  /* ───────────── 16-dars. Global isish. Tasviriy matn ───────────── */
  'ot6-16': [
    {
      title: 'Global isish',
      emoji: '🌍',
      art: 'tabiat',
      text: '«Global» — butun dunyoni qamrab olgan, umumjahon degani. Global isish — Yer sharida o‘rtacha haroratning ko‘tarilishi.',
      cards: [
        { e: '🧊', t: 'Muzliklar eriydi', d: 'Qutblarda va tog‘larda.' },
        { e: '🌪️', t: 'Bo‘ron va toshqinlar', d: 'Ob-havo keskinlashadi.' },
        { e: '🌊', t: 'Suv sathi ko‘tariladi', d: 'Qirg‘oq shaharlariga xavf.' },
        { e: '🐾', t: 'Hayvonlar nobud bo‘ladi', d: 'Yashash joyi yo‘qoladi.' },
        { e: '🌵', t: 'O‘simliklar yo‘qoladi', d: 'Cho‘llar kengayadi.' },
        { e: '🏭', t: 'Zaharli gazlar ko‘payadi', d: 'Havo ifloslanadi.' },
      ],
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Ekologik muammolar • grafik axborot • axborot matni • ko‘rsatish olmoshlari • sifat darajalari • atoqli otlar imlosi.' },
    },
    {
      title: 'Issiqxona effekti',
      emoji: '🏭',
      text: 'Mutaxassislar iqlim o‘zgarishining asosiy omili — issiqxona effekti, deydi (darslik, 34-bet).',
      steps: [
        { e: '☀️', t: 'Ta’rif', d: 'Quyoshdan kelgan issiqlikning Yer sathida jamlanib, dimlanib qolishi.' },
        { e: '🔄', t: 'Jarayon', d: 'Yer quyosh nurini atmosfera orqali qaytaradi, lekin nurning bir qismi zavodlardan chiqqan gazlarga yutiladi.' },
        { e: '🌡️', t: 'Natija', d: 'Yer yuzi me’yoridan ortiq qiziydi, issiqxona qatlami hosil bo‘ladi.' },
        { e: '🥵', t: 'Oqibat', d: 'Kecha va kunduz harorati farqi kamayadi, tunda ham havo dim — keskin isish.' },
      ],
    },
    {
      title: 'Nega «Yer» bosh harf bilan?',
      emoji: '🔠',
      rule: 'Sayyora nomi sifatida kelgan «Yer» atoqli ot bo‘lib, bosh harf bilan yoziladi. «Tuproq, maydon» ma’nosidagi «yer» esa kichik harf bilan yoziladi.',
      compare: {
        plain: true,
        labels: ['Kichik harf', 'Bosh harf'],
        rows: [
          { bad: 'Dalada yer haydaldi.', good: 'Yer Quyosh atrofida aylanadi.' },
          { bad: 'Kitobni yerga qo‘yma.', good: 'Oy — Yerning yo‘ldoshi.' },
        ],
      },
    },
    {
      title: 'Ko‘rsatish olmoshlari',
      emoji: '👉',
      rule: 'Bu, shu, o‘sha, u, ushbu kabi ko‘rsatish olmoshlari oldin aytilgan so‘z yoki fikrga ishora qiladi va takrorning oldini oladi.',
      sents: {
        items: [
          { s: 'Quyoshdan kelgan nurni Yer qaytaradi. {Ushbu|quyoshdan kelgan} nurlarning bir qismi gazlarga yutiladi.' },
          { s: 'Nur koinotga qaytmaydi. {Uning|nurning} qaytmasligi oqibatida Yer qiziydi.' },
          { s: 'Kecha ham kunduzdek issiq bo‘ladi. {Ushbu|sutkalik} issiqlik keskin isishni keltirib chiqaradi.' },
        ],
      },
    },
    {
      title: 'Sifatlarni kuchaytiramiz',
      emoji: '📈',
      table: {
        head: ['Birikma', '-roq bilan', 'juda / eng bilan'],
        rows: [
          ['zaharli gaz', 'zaharliroq gaz', 'eng zaharli gaz'],
          ['nam havo', 'namroq havo', 'juda nam havo'],
          ['sho‘r tuproq', 'sho‘rroq tuproq', 'juda sho‘r tuproq'],
          ['issiq harorat', 'issiqroq harorat', 'eng issiq harorat'],
          ['katta muzlik', 'kattaroq muzlik', 'eng katta muzlik'],
        ],
      },
    },
    {
      title: 'Iqlim so‘zlari',
      emoji: '🌦️',
      mission: { t: 'So‘z zanjiri', d: 'Jamoalar navbat bilan global isish va iqlimga oid so‘z aytadi (tabiat, qurg‘oqchilik, harorat, muzlik, yog‘ingarchilik...). Takrorlagan yoki 5 soniyada topolmagan jamoa chiqadi.', sec: 180 },
    },
  ],

  /* ───────────── 17-dars. Iqlim o‘zgarishining oqibatlari ───────────── */
  'ot6-17': [
    {
      title: 'Iqlim va ko‘chish',
      emoji: '🧳',
      text: 'Siyosiy sharhlovchi Abduvali Soyibnazarov maqolasidan (darslik, 35–36-betlar, bayon): olimlar iqlim o‘zgarishi, ixtiloflar va ommaviy ko‘chishlar (migratsiya) o‘rtasida bog‘liqlik borligini isbotlagan.',
      steps: [
        { e: '1', t: 'Arizalar', d: '2006–2015-yillarda 157 davlatda qochoqlar boshpana so‘rab bergan arizalar soni o‘rganildi.' },
        { e: '2', t: 'Iqlim jadvali', d: 'Qochoqlarning vatanidagi iqlim o‘zgarishi: yog‘ingarchilik kamayishi va parlanish hajmi.' },
        { e: '3', t: 'Ziddiyatlar', d: 'Shvetsiyadagi Uppsala universiteti bazasidan qurolli ziddiyatlar soni olindi.' },
        { e: '4', t: 'Natija', d: 'Iqlim o‘zgarishi migratsiyaga katta ta’sir qilgan; kuchli qurg‘oqchilik ziddiyatlarni kuchaytirgan.' },
      ],
    },
    {
      title: 'Ikki gradus g‘oyasi',
      emoji: '🌡️',
      facts: [
        { n: '1975', l: 'U. Nordhauz 2 gradus chegarasini taklif qilgan' },
        { n: '1990-y.', l: 'Yevropa davlatlari qo‘shma bitimlar imzolagan' },
        { n: '2010', l: 'iqlim muammosi BMT siyosatining asosiy yo‘nalishiga aylangan' },
        { n: '1,5°', l: 'yangi maqsad — juda mushkul vazifa' },
      ],
      memo: { e: '🌱', t: 'Ayrim ekologlar fikri', d: 'Issiqxona gazlarini keskin qisqartirish, buzilgan yerlarni tiklash va go‘shtni kamroq iste’mol qilish ham maqsadga yetishda yordam beradi.' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Iqlim o‘zgarishi va migratsiya qanday bog‘liq?', a: 'Qurg‘oqchilik va suv tanqisligi odamlarni boshqa joyga ko‘chishga majbur qiladi, ziddiyatlarni kuchaytiradi.' },
        { q: '2 gradus g‘oyasini kim ilgari surgan?', a: 'AQShlik iqtisodchi Uilyam Nordhauz, 1975-yilda.' },
        { q: 'Global isishga qarshi kurashning qanday yo‘llari aytilgan?', a: 'Gazlarni qisqartirish, yerlarni tiklash, go‘sht iste’molini kamaytirish, daraxt ekish.' },
      ],
    },
    {
      title: 'So‘zlarning matndagi ma’nosi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Matndagi ma’nosi'],
        rows: [
          ['ixtilof', 'qarama-qarshilik, ziddiyat, kelishmovchilik'],
          ['migratsiya', 'aholining bir mamlakatdan boshqasiga ko‘chishi'],
          ['dinamika', 'harakat yoki hodisaning o‘sishi, o‘zgarishi'],
          ['issiqxona gazlari', 'suv bug‘i, karbonat angidrid, metan kabi gazlarning atmosferaga ta’siri'],
          ['atmosfera', 'Yerni o‘rab turgan gazsimon qobiq'],
        ],
      },
      memo: { e: '💡', t: 'Ko‘p ma’noli so‘zlar', d: '«Atmosfera» bosim o‘lchov birligi, «dinamika» fizika bo‘limi ma’nosida ham keladi. Matnda esa boshqa ma’noda!' },
    },
    {
      title: 'Olmosh nimaga ishora qiladi?',
      emoji: '👉',
      sents: {
        items: [
          { s: 'Yaqinda ilm-fan {bu|oldingi gapdagi fikrga} nazariyaning haqiqatga mos kelishini tasdiqladi.' },
          { s: 'Mualliflar {buning|bog‘liqlikni isbotlash} uchun bir qancha tadqiqotlarni umumlashtirdi.' },
          { s: '{Shuning|gazlarni qisqartirish va yerlarni tiklash} o‘zi maqsadga erishishda yetarli bo‘larkan.' },
        ],
      },
    },
    {
      title: 'Tadqiqot bosqichlarini tartiblang',
      emoji: '🔢',
      mission: { t: 'Tartib bilan yozing', d: 'Guruhlar tadqiqot jarayonini namunadagidek 4 bandda tartib bilan yozadi: 1. 157 davlatdagi arizalar o‘rganildi. 2. ... 3. ... 4. Tadqiqot natijasi ...', sec: 300 },
    },
  ],

  /* ───────────── 18-dars. «Iqlim o‘zgarishi va global isish» axborot matni ───────────── */
  'ot6-18': [
    {
      title: 'Ikki tushuncha',
      emoji: '⚖️',
      table: {
        head: ['', 'Iqlim o‘zgarishi', 'Global isish'],
        rows: [
          ['Nima?', 'Yer shari yoki uning qismida uzoq vaqt davomida iqlim sharoitlarining o‘zgarishi', 'Ma’lum davrda Yer sharida o‘rtacha haroratning ko‘tarilishi'],
        ],
      },
    },
    {
      title: 'Sabablar',
      emoji: '🏭',
      tree: {
        root: 'Sabablar',
        branches: [
          { e: '🧍', t: 'Inson bilan bog‘liq', d: 'Insonning xo‘jalik faoliyati.', ex: ['o‘rmonlarni kesish', 'gaz va neft qazib olish', 'yoqilg‘i yoqib elektr ishlab chiqarish'] },
          { e: '🌋', t: 'Tabiat bilan bog‘liq', d: 'Tabiiy jarayonlar.', ex: ['issiqxona effekti', 'tabiiy o‘zgarishlar'] },
        ],
      },
    },
    {
      title: 'Oqibatlar',
      emoji: '⚠️',
      cards: [
        { e: '🏜️', t: 'Qurg‘oqchilik', d: 'Harorat ko‘tarilib, yerlar quriydi.' },
        { e: '🌊', t: 'Toshqinlar', d: 'Ayrim joylarda yog‘ingarchilik ko‘payadi.' },
        { e: '🦠', t: 'Kasalliklar', d: 'Kasallik tarqalishi ko‘payadi.' },
        { e: '🐻‍❄️', t: 'Hayvonlar', d: 'Ayrim hayvon turlari yo‘qolib ketadi.' },
      ],
    },
    {
      title: 'Axborot matni qanday yoziladi?',
      emoji: '📰',
      rule: 'Axborot matni o‘quvchiga yangi ma’lumot beradi. Unda dalil, raqam va tafsilotlar aniq, xolis keltiriladi; shaxsiy his-tuyg‘u kam bo‘ladi.',
      steps: [
        { e: '1', t: 'Kirish', d: 'Muammo nima? Tushunchaning ta’rifi.' },
        { e: '2', t: 'Sabablar', d: 'Nima sababdan yuzaga kelmoqda?' },
        { e: '3', t: 'Oqibatlar', d: 'Qanday natijalarga olib kelmoqda? Raqam va dalillar.' },
        { e: '4', t: 'Xulosa', d: 'Nima qilish kerak?' },
      ],
      examples: ['Birinchidan,', 'Bundan tashqari,', 'Natijada', 'Mutaxassislar fikricha,', 'Xulosa qilib aytganda,'],
    },
    {
      title: 'Og‘zaki axborot',
      emoji: '🎙️',
      mission: { t: 'Bir daqiqalik axborot', d: 'Guruhlar jadval asosida «Iqlim o‘zgarishi va global isish» mavzusida 1 daqiqalik og‘zaki axborot tayyorlaydi: ta’rif → sabab → oqibat → xulosa. Har guruhdan bir «diktor» gapiradi.', sec: 420 },
    },
    {
      title: 'Axborot matnini yozamiz',
      emoji: '✍️',
      mission: { t: 'Yozma axborot', d: 'Har kim 4 qadam asosida 8–10 gaplik axborot matni yozadi. Kamida 2 ta ko‘rsatish olmoshi va 2 ta bog‘lovchi ibora ishlating.', sec: 600 },
    },
  ],

  /* ───────────── 19-dars. Sifat darajalari ───────────── */
  'ot6-19': [
    {
      title: 'Harorat rekordlari',
      emoji: '🌡️',
      facts: [
        { n: '–89,2 °C', l: 'eng past harorat: «Vostok» stansiyasi, Antarktida, 1983-yil 21-iyul' },
        { n: '+57,8 °C', l: 'darslikda eng yuqori harorat: Liviya, 1922-yil' },
        { n: '+20...+25', l: 'inson uchun eng qulay harorat' },
      ],
      memo: { e: 'ℹ️', t: 'Diqqat', d: 'Liviyadagi 1922-yilgi rekord 2012-yilda Jahon meteorologiya tashkiloti tomonidan bekor qilingan. Hozir rasmiy rekord — AQShdagi O‘lim vodiysi, +56,7 °C (1913-yil).' },
    },
    {
      title: 'Bo‘sh joylarni to‘ldiring',
      emoji: '🧩',
      reveal: [
        { q: 'Yerdagi ... havo harorati Antarktidada qayd etilgan.', a: 'eng past' },
        { q: 'Inson uchun ... harorat +20...+25 daraja.', a: 'eng qulay' },
        { q: 'Ayrim insonlar –50 darajadan ... sharoitda ham yashay oladi.', a: 'pastroq' },
        { q: '... va +50 darajadan ... ko‘rsatkichlarda ham jon saqlay oladi.', a: 'yuqoriroq' },
      ],
    },
    {
      title: 'Sifatning to‘rt darajasi',
      emoji: '📶',
      rule: 'Belgi bildiruvchi so‘zlar darajalanish xususiyatiga ega. Sifatning to‘rt darajasi bor: oddiy, qiyosiy, orttirma va ozaytirma.',
      ruleLabel: 'Qoida (darslik, 38-bet)',
      tree: {
        root: 'Sifat darajalari',
        branches: [
          { e: '1️⃣', t: 'Oddiy', d: 'Belgi qiyoslanmaydi.', ex: ['issiq', 'kuchli'] },
          { e: '2️⃣', t: 'Qiyosiy', d: '-roq yoki «nisbatan», «-dan» bilan.', ex: ['ko‘cha xonadan issiqroq', 'Aziz Tolibga nisbatan kuchli'] },
          { e: '3️⃣', t: 'Orttirma', d: 'Belgi kuchayadi.', ex: ['juda issiq', 'eng kuchli', 'yam-yashil', 'kap-katta', 'to‘ppa-to‘g‘ri'] },
          { e: '4️⃣', t: 'Ozaytirma', d: 'Belgi kuchsizlanadi.', ex: ['sal issiq', 'biroz kuchli', 'och sariq', 'ko‘kimtir', 'nimpushti'] },
        ],
      },
    },
    {
      title: 'Bir sifat — to‘rt daraja',
      emoji: '🧱',
      table: {
        head: ['Oddiy', 'Qiyosiy', 'Orttirma', 'Ozaytirma'],
        rows: [
          ['issiq', 'issiqroq', 'juda issiq', 'iliq, sal issiq'],
          ['toza', 'tozaroq', 'top-toza', 'biroz toza'],
          ['katta', 'kattaroq', 'kap-katta', 'sal katta'],
          ['yashil', 'yashilroq', 'yam-yashil', 'yashilish'],
          ['baland', 'balandroq', 'eng baland', 'sal baland'],
        ],
      },
    },
    {
      title: 'Daraja olmaydigan sifatlar',
      emoji: '🚫',
      rule: 'Ayrim belgi bildiruvchi so‘zlarga -roq qo‘shimchasini qo‘sha olmaymiz — ular daraja ko‘rsata olmaydi.',
      compare: {
        rows: [
          { bad: 'tonggiroq', good: 'tonggi', why: 'Vaqtga oid belgi darajalanmaydi.' },
          { bad: 'samoviyroq', good: 'samoviy', why: 'Daraja olmaydi.' },
          { bad: 'farzandliroq', good: 'farzandli', why: 'Daraja olmaydi.' },
        ],
      },
    },
    {
      title: 'Tabiat hodisasini tasvirlang',
      emoji: '🌈',
      mission: { t: 'Sifatlar bilan tasvir', d: 'Yomg‘ir, tong otishi yoki kamalakni tasvirlab 5–6 gaplik matn yozing. Har to‘rt darajadagi sifatdan kamida bittadan ishlating va ularning tagiga chizing.', sec: 480 },
    },
  ],

  /* ───────────── 20-dars. Global iqlim o‘zgarishining O‘zbekiston iqlimiga ta’siri ───────────── */
  'ot6-20': [
    {
      title: 'O‘zbekistonga ta’siri',
      emoji: '🗺️',
      text: 'kun.uz ma’lumotlari asosida (darslik, 39-bet):',
      cards: [
        { e: '💧', t: 'Suv kamaymoqda', d: 'Harorat oshib, suv ko‘proq bug‘lanmoqda.' },
        { e: '☀️', t: 'Yog‘ingarchiliksiz kunlar', d: 'Yil davomida yomg‘ir yog‘magan kunlar ko‘paymoqda.' },
        { e: '🌾', t: 'Qurg‘oqchilik', d: 'Tuproq namligi kamayib, hosildorlik tushmoqda.' },
        { e: '🏜️', t: 'Orol', d: 'Qurigan dengiz tubida yangi cho‘llar paydo bo‘lmoqda.' },
        { e: '🌫️', t: 'Chang', d: 'Atmosferada changlanish ortmoqda.' },
        { e: '🍎', t: 'Anomal hodisalar', d: 'Haddan ortiq isish va sovish meva va hosilni nobud qilmoqda.' },
      ],
    },
    {
      title: 'Tavsiyalar ishlab chiqamiz',
      emoji: '💡',
      table: {
        head: ['Muammo', 'Tavsiya'],
        rows: [
          ['suv tanqisligi', 'tomchilatib sug‘orish, jo‘mrakni yopib qo‘yish'],
          ['qurg‘oqchilik', 'qurg‘oqchilikka chidamli ekinlar ekish'],
          ['chang bo‘ronlari', 'daraxt va buta ekish (Orol bo‘yida saksovul)'],
          ['havo ifloslanishi', 'piyoda yurish, velosiped, jamoat transporti'],
        ],
      },
      mission: { t: 'Juftlikda taqdimot', d: 'Partadoshingiz bilan bitta muammo tanlab, unga 3 ta tavsiya tayyorlang va navbat bilan og‘zaki aytib bering.', sec: 300 },
    },
    {
      title: 'Matnni tahrir qilamiz',
      emoji: '✏️',
      text: 'Tavsiyalarni avval qoralama nusxada yozamiz, so‘ng tahrir qilib oqqa ko‘chiramiz.',
      list: ['Takrorlangan so‘zlar o‘rniga ko‘rsatish olmoshi qo‘ying (bu, shu, ushbu).', 'Sifat darajalaridan foydalaning (eng muhim, juda xavfli).', 'Imlo va tinish belgilarini tekshiring.', 'Gaplar tartibini mantiqan joylashtiring.'],
    },
    {
      title: 'Radionutq tayyorlaymiz',
      emoji: '📻',
      text: '«Men tabiat bilan birgaman» mavzusida radionutq.',
      steps: [
        { e: '1', t: 'Tinglang', d: 'Radioda biror eshittirishni tinglang, boshlovchi jumlalariga e’tibor bering.' },
        { e: '2', t: 'Yig‘ing', d: 'Mavzularni qayta ko‘rib, kerakli o‘rinlarni belgilang.' },
        { e: '3', t: 'Yozing', d: 'Fikrlarni qog‘ozga tushiring, keyin tartiblang va xatolarni to‘g‘rilang.' },
        { e: '4', t: 'Mashq qiling', d: 'Matnni qayta-qayta ovoz chiqarib o‘qing.' },
        { e: '5', t: 'Fikr so‘rang', d: 'Oila a’zolari yoki do‘stingizdan nutqingiz haqida fikr so‘rang.' },
      ],
    },
    {
      title: 'Sinf radiosi',
      emoji: '🎙️',
      mission: { t: '«Efirdamiz!»', d: '3–4 o‘quvchi navbat bilan 1 daqiqalik radionutq aytadi: «Assalomu alaykum, aziz tinglovchilar! Bugun...» Sinf baholaydi: aniq talaffuz, mavzuga moslik, sifat darajalari va undalmalar ishlatilgani.', sec: 360 },
    },
  ],
};
