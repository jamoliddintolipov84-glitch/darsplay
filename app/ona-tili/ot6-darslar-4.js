/* 6-sinf Ona tili — 31–40-darslar (darslik: «Ona tili 6», RTM, 2022, 59–77-betlar; 35–36 — 1-CHSB va tahlili, darslikda yo‘q).
   Zamonaviy mualliflar matnlari bayon qilingan; qoidalar darslikdan. Tibbiy ko‘rsatmalar berilmaydi. Uyga vazifa yo‘q. */

export const OT6_D4 = {
  /* ───────────── 31-dars. Jigar — eng mehnatkash a’zo. Bog‘lovchi ───────────── */
  'ot6-31': [
    {
      title: 'Jigar — eng mehnatkash a’zo',
      emoji: '🫀',
      text: 'Ichki a’zolaringiz nomini va qayerda joylashganini bilasizmi? Bugun tanamizdagi «quvurlar» va ularning «ustalari» bilan tanishamiz.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Jigar va uning vazifalari • salomatlikka oid so‘zlar • esse • bog‘lovchi, yuklama, ko‘makchilarni farqlash • iqtibos.' },
    },
    {
      title: 'Qon aylanish tizimi',
      emoji: '🩸',
      steps: [
        { e: '❤️', t: 'Yurak', d: 'Qonni tomirlar bo‘ylab haydab turadi.' },
        { e: '🫁', t: 'O‘pka', d: 'Qonni kislorod bilan boyitadi.' },
        { e: '🚰', t: 'Tomir', d: 'Qon harakatlanadigan «quvur».' },
        { e: '🧪', t: 'Jigar', d: 'Qonni tozalab beradi.' },
        { e: '⚡', t: 'Qon', d: 'Odam tanasiga quvvat beradi.' },
      ],
      memo: { e: '🎧', t: '«Qontomirlar» audiomatni', d: 'Ustoz darslikdan o‘qib beradi yoki QR orqali eshittiradi (59-bet). Qontomirlar devor ichidagi elektr simlariga o‘xshatiladi: ko‘rinmaydi, lekin butun tanani qamrab oladi.' },
    },
    {
      title: 'Gapni davom ettiramiz',
      emoji: '🧩',
      reveal: [
        { q: 'Elektr simlar devor ichidan o‘tgani uchun ko‘rinmaydi, lekin ...', a: '... ular butun binoni elektr bilan ta’minlaydi.' },
        { q: 'Qontomirlarni elektr simlariga o‘xshatish mumkin, chunki ...', a: '... ular ham butun tanaga tarqalgan va ko‘rinmay ishlaydi.' },
        { q: 'Qontomirlar tanamizdagi eng murakkab va ...', a: '... eng uzun tizimlardan biri.' },
      ],
      memo: { e: '🤔', t: 'Savol', d: '«lekin», «chunki», «va» so‘zlarisiz gaplarni bog‘lash mumkinmi? Ular nima uchun kerak?' },
    },
    {
      title: 'Bog‘lovchi',
      emoji: '🔗',
      rule: 'Birdan ortiq so‘z yoki gaplarni o‘zaro bog‘lash uchun xizmat qiluvchi yordamchi so‘zlar bog‘lovchi deyiladi: va, ammo, lekin, chunki, yoki, yo... yo, dam... dam, goh... goh kabilar.',
      ruleLabel: 'Qoida (darslik, 60-bet)',
      sents: {
        items: [
          { s: 'Odam tanasining eng katta {va|so‘zni so‘zga bog‘laydi} eng mehnatkash a’zosi jigardir.' },
          { s: 'Jigar – organizm filtri, {chunki|ikki gapni bog‘laydi} u bizni zararli moddalardan himoya qiladi.' },
        ],
      },
    },
    {
      title: 'Bog‘lovchilar ma’nosi',
      emoji: '🗂️',
      table: {
        head: ['Bog‘lovchi', 'Ma’nosi', 'Misol'],
        rows: [
          ['va, hamda', 'qo‘shish', 'yurak va o‘pka'],
          ['ammo, lekin, biroq', 'zidlik', 'Kichik, lekin muhim a’zo.'],
          ['chunki', 'sabab', 'Jigar — filtr, chunki qonni tozalaydi.'],
          ['shuning uchun', 'natija', 'Yog‘li taom zararli, shuning uchun kam yeymiz.'],
          ['yoki, yo... yo', 'ayiruv', 'Choy yoki suv iching.'],
          ['ya’ni', 'izohlash', 'Gepatit, ya’ni jigar kasalligi.'],
        ],
      },
    },
    {
      title: 'Ikki qismni bog‘lang',
      emoji: '🧩',
      reveal: [
        { q: 'Yog‘li taom va gazli ichimliklarni kamaytirish zarur ... bunday mahsulotlar sog‘liq uchun zararli.', a: 'chunki' },
        { q: 'Jigar kasalliklari ko‘pincha alomatsiz kechadi, ... vaqti-vaqti bilan shifokor ko‘rigidan o‘tish kerak.', a: 'shuning uchun' },
        { q: 'Jigar ovqatni hazm qilishga yordam beradi, ... organizmdan zararli moddalarni chiqaradi.', a: 'hamda / va' },
        { q: 'Dorini shifokor tavsiyasisiz ichmang, ... har bir organizm o‘ziga xos.', a: 'chunki' },
      ],
      mission: { t: 'Qon aylanishi haqida matn', d: 'Jamoalar 5 ta tayanch gapni (yurak, o‘pka, tomir, jigar, qon) va, ammo, lekin, chunki, biroq bog‘lovchilari bilan bog‘lab, 5–6 gaplik matn tuzadi.', sec: 360 },
    },
  ],

  /* ───────────── 32-dars. «Himoyachi jigar». Yuklama ───────────── */
  'ot6-32': [
    {
      title: '«Himoyachi jigar»',
      emoji: '🛡️',
      text: '«Jajji akademik» jurnalidan olingan matn (61-bet) asosida. Odam tanasi — ulkan «zavod», uning eng katta va eng mehnatkash «ishchisi» — jigar.',
      facts: [
        { n: '1,5 kg', l: 'jigar og‘irligi — eng katta ichki organ' },
        { n: '500+', l: 'vazifani bir vaqtda bajaradi' },
        { n: '70%', l: 'i suvdan iborat' },
        { n: '100 l', l: 'qonni bir soatda tozalaydi (jurnal ma’lumoti)' },
      ],
    },
    {
      title: 'Jigar — «kimyoviy laboratoriya»',
      emoji: '🧪',
      text: 'Qon tanani bir marta aylanib, foydali moddalarini sarflab bo‘ladi. Jigar unga quyilgan qonni «tekshiradi», tarkibini aniqlaydi, qaysi moddadan ko‘proq yoki kamroq qo‘shishni «o‘ylab ko‘radi». Shifokorlar uni organizm filtri deb atashadi.',
      cards: [
        { e: '🧄', t: 'sarimsoq', d: 'darslikdagi ro‘yxatdan' },
        { e: '🥑', t: 'avokado', d: 'darslikdagi ro‘yxatdan' },
        { e: '🌰', t: 'funduk', d: 'darslikdagi ro‘yxatdan' },
        { e: '🍵', t: 'ko‘k choy', d: 'darslikdagi ro‘yxatdan' },
        { e: '🫒', t: 'zaytun moyi', d: 'darslikdagi ro‘yxatdan' },
        { e: '🍋', t: 'limon, olma', d: 'darslikdagi ro‘yxatdan' },
      ],
      memo: { e: 'ℹ️', t: 'Eslatma', d: 'Darslikda jigar uchun foydali deb ko‘rsatilgan mahsulotlar. Ovqatlanish bo‘yicha aniq maslahatni shifokor beradi.' },
    },
    {
      title: 'Qo‘shtirnoq nima uchun?',
      emoji: '❝',
      reveal: [
        { q: 'Odam tanasi — ulkan «zavod». Nega qo‘shtirnoqda?', a: 'So‘z ko‘chma ma’noda ishlatilgan — tana haqiqiy zavod emas.' },
        { q: 'Jigar qonni «tekshiradi», «o‘ylab ko‘radi».', a: 'Jonlantirish — jigar odamdek o‘ylamaydi; qo‘shtirnoq ko‘chma ma’noni ko‘rsatadi.' },
        { q: '«Jajji akademik» jurnali.', a: 'Jurnal nomi qo‘shtirnoqda yoziladi.' },
      ],
    },
    {
      title: 'Yuklama',
      emoji: '📌',
      rule: 'Gap yoki gap bo‘lagiga so‘roq, ta’kid, ayirish-chegaralash, gumon, o‘xshatish, inkor kabi ma’nolarni yuklovchi so‘z va qo‘shimchalarga yuklamalar deyiladi.',
      ruleLabel: 'Qoida (darslik, 62-bet)',
      tree: {
        root: 'Yuklamalar',
        branches: [
          { e: '🔤', t: 'So‘z-yuklamalar', d: 'Alohida so‘z sifatida yoziladi.', ex: ['axir', 'hatto', 'faqat', 'ham', 'nahotki', 'xuddi', 'go‘yo', 'naq', 'hech', 'sira', 'na... na'] },
          { e: '🔡', t: 'Qo‘shimcha-yuklamalar', d: 'So‘zga qo‘shiladi.', ex: ['-mi', '-chi', '-gina', '-dir', '-u/-yu', '-ku', '-da', '-a/-ya'] },
        ],
      },
    },
    {
      title: 'Yuklama qanday ma’no beradi?',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Bemorlar {faqat|ayirish-chegaralash} yog‘siz taomlarni iste’mol qilishi kerak.' },
          { s: 'Balki Nodiradan ham so‘rash kerak{dir|gumon}.' },
          { s: 'Jigar {xuddi|o‘xshatish} kimyoviy laboratoriyaga o‘xshaydi.' },
          { s: 'Jigar {hatto|ta’kid} uxlaganimizda ham ishlaydi.' },
          { s: 'Siz jigarning vazifasini bilasiz{mi|so‘roq}?' },
        ],
      },
    },
    {
      title: 'Chiziqcha bilan yoziladigan yuklamalar',
      emoji: '✏️',
      rule: '-ku, -da, -u (-yu), -a (-ya), -chi yuklamalari o‘zi qo‘shilgan so‘zdan chiziqcha bilan ajratib yoziladi.',
      compare: {
        rows: [
          { bad: 'Bizku bexabar edik, lekin senchi?', good: 'Biz-ku bexabar edik, lekin sen-chi?', why: '-ku, -chi chiziqcha bilan.' },
          { bad: 'Kelda!', good: 'Kel-da!', why: '-da yuklamasi.' },
          { bad: 'Qaranga!', good: 'Qarang-a!', why: '-a yuklamasi.' },
        ],
      },
      memo: { e: '💡', t: 'Farqlang', d: '-mi, -gina, -dir qo‘shib yoziladi: bormi, ozgina, kerakdir.' },
    },
  ],

  /* ───────────── 33-dars. Matnga oid topshiriqlar. Ko‘makchi ───────────── */
  'ot6-33': [
    {
      title: 'Ko‘makchi',
      emoji: '🤝',
      rule: 'Ko‘makchilar bir so‘zni ikkinchi so‘zga bog‘laydigan, so‘roq va ohang jihatidan birinchi so‘z bilan butunlik hosil qiladigan yordamchilardir.',
      ruleLabel: 'Qoida (darslik, 63-bet)',
      sents: {
        items: [
          { s: 'Teatrga akam {bilan|kim bilan? — yagona so‘roq} boraman.' },
        ],
      },
      memo: { e: '🔎', t: 'Belgisi', d: '«akam bilan» — bitta so‘roq (kim bilan?) va bitta urg‘u. Ko‘makchi yolg‘iz ishlatilmaydi.' },
    },
    {
      title: 'Ko‘makchilar ma’nosi',
      emoji: '🗂️',
      table: {
        head: ['Ko‘makchi', 'Ma’nosi'],
        rows: [
          ['bilan, orqali', 'vosita'],
          ['sababli, tufayli', 'sabab'],
          ['uchun, deb', 'sabab va maqsad'],
          ['tomon, qarab, sari', 'yo‘nalish'],
          ['kabi, singari', 'o‘xshatish, qiyoslash'],
          ['qadar', 'chegara'],
          ['haqida, to‘g‘risida', 'mavzu'],
        ],
      },
      memo: { e: '✍️', t: 'Badiiy uslubda', d: 'bilan → -la, ila, birla; uchun → -chun. -la va -chun chiziqcha bilan yoziladi: qalam-la, sen-chun.' },
    },
    {
      title: '«Bilan» — har xil ma’noda',
      emoji: '🔀',
      sents: {
        items: [
          { s: 'Tuflini qoshiqcha {bilan|vosita} kiydi.' },
          { s: 'To‘pni zarb {bilan|holat} tepdi.' },
          { s: 'Sinfxonada Jamila {bilan|birgalik} o‘tiraman.' },
        ],
      },
    },
    {
      title: '«Jigarlarim»',
      emoji: '👨‍👩‍👧‍👦',
      text: 'Oydin Abdullayevaning matni (64-bet, bayon). Hikoyachi oiladagi to‘ng‘ich farzand. Ota-onasi unga uka-singillari uchun javobgar ekanini uqtirgan. U singlisi Zulfizarga skripka chalishni, ukasi Sardorga taekvondoda yordam bergan. Bugun e’tibor va birdamlik ularni uzilmas rishta bilan bog‘lagan.',
      reveal: [
        { q: '«To‘ng‘ich farzand» nima degani?', a: 'Oilaning birinchi, eng katta farzandi.' },
        { q: 'Matnda «jigar» deganda kimlar nazarda tutilgan?', a: 'Aka-uka, opa-singillar — tug‘ishganlar.' },
        { q: '«Men, singlim va ukam» birikmasidagi «va»ni nimaga almashtirish mumkin?', a: 'bilan, hamda: «singlim bilan ukam», «singlim hamda ukam».' },
      ],
    },
    {
      title: '«Jigar» so‘zi bilan',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['jigarband', 'eng yaqin, tug‘ishgan qarindosh'],
          ['jigargo‘sha', 'farzand'],
          ['jigarpora', 'jigarimning bir parchasi, yaqinim'],
          ['jigarrang', 'qizg‘ish, jigar rangiga o‘xshash'],
          ['jigarso‘xta', 'og‘ir musibat chekib ezilgan'],
          ['jigarxun', 'qiynalgan, xunob bo‘lgan'],
        ],
      },
    },
    {
      title: 'Ma’lumot izlash va taqdimot',
      emoji: '🔍',
      steps: [
        { e: '❓', t: 'Savol', d: 'Nimani bilmoqchisiz? Savollarni yozing.' },
        { e: '📚', t: 'Saralash', d: 'Bir necha manbadan eng muhim ma’lumotni ajrating.' },
        { e: '🔗', t: 'Manba', d: 'Ma’lumot qayerdan olinganini qayd eting.' },
        { e: '👤', t: 'Muallif', d: 'Ma’lumot muallifini aniqlang — ishonchlimi?' },
        { e: '🎤', t: 'Taqdimot', d: 'Qulay shaklga keltiring va nutq tayyorlang.' },
      ],
      mission: { t: 'Ko‘makchi ovi', d: 'Jamoalar «Himoyachi jigar» va «jigarlarim» matnlaridan uchun, bo‘ylab, bilan, kabi ko‘makchilarini topib, ma’nosini aytadi. Har to‘g‘ri javob — 1 ball.', sec: 240 },
    },
  ],

  /* ───────────── 34-dars. Esse yozish tartibi. Mustahkamlash ───────────── */
  'ot6-34': [
    {
      title: 'Esse yozish tartibi',
      emoji: '✍️',
      steps: [
        { e: '1', t: 'Kirish', d: 'Esse mavzusi tushuntiriladi.' },
        { e: '2', t: 'Fikr berish', d: 'Mavzu bo‘yicha o‘z qarashingiz.' },
        { e: '3', t: 'Solishtirish va farqlash', d: 'Masalaning ikkinchi tomoni, boshqacha fikrlar.' },
        { e: '4', t: 'Natijani ifodalash', d: 'Umumiy to‘xtam — siz tarafdor bo‘lgan fikr.' },
        { e: '5', t: 'Misollar', d: 'Hayotiy misollar bilan boyitish.' },
        { e: '6', t: 'Qo‘shimcha', d: 'Mavzuga aloqador boshqa g‘oyalar, iqtiboslar.' },
        { e: '7', t: 'Yechim', d: 'O‘z taklif va yechimlaringiz.' },
        { e: '8', t: 'Xulosa', d: 'Butun fikr tugal ifodalanadi.' },
      ],
    },
    {
      title: 'Namuna jumlalar',
      emoji: '💬',
      table: {
        head: ['Qism', 'Namuna'],
        rows: [
          ['Fikr berish', 'Mening fikrimcha, sog‘lik – insonga berilgan bebaho ne’mat.'],
          ['Solishtirish', 'Texnika taraqqiyotining afzalliklari bilan birga salbiy ta’siri ham bor.'],
          ['Misol', 'Kam harakatlilik bilan bog‘liq kasalliklar ko‘paymoqda.'],
          ['Yechim', 'Tabiiy taom yeyish, texnikadan me’yorida foydalanish, ko‘proq harakat qilish.'],
          ['Xulosa', 'Har birimiz o‘z sog‘ligimiz uchun mas’ulmiz.'],
        ],
      },
    },
    {
      title: 'Iqtibos qo‘llash',
      emoji: '❝',
      rule: 'Iqtibos — boshqa muallif fikrining aynan keltirilishi. U qo‘shtirnoqqa olinadi va muallifi ko‘rsatiladi. Essega iqtibos fikrni dalillash uchun qo‘shiladi.',
      examples: ['Beruniy aytganidek: «Bir daqiqa vaqtni behuda o‘tkazganim – halok bo‘lganim».', 'Xalqimizda «Sog‘lom tanda – sog‘ aql» degan maqol bor.'],
    },
    {
      title: 'Gap bo‘laklari tahlili',
      emoji: '🧩',
      text: 'Namuna (66-bet): Odamning tanasini ulkan zavodga o‘xshatish mumkin.',
      table: {
        head: ['So‘z', 'So‘roq', 'Turkum', 'Bo‘lak'],
        rows: [
          ['odamning', 'kimning?', 'ot', 'ikkinchi darajali'],
          ['tanasini', 'nimani?', 'ot', 'ikkinchi darajali'],
          ['ulkan', 'qanday?', 'sifat', 'ikkinchi darajali'],
          ['zavodga', 'nimaga?', 'ot', 'ikkinchi darajali'],
          ['o‘xshatish mumkin', 'nima qilish mumkin?', 'fe’l', 'kesim'],
        ],
      },
    },
    {
      title: 'Sabab va alomat',
      emoji: '🗂️',
      text: 'Darslikdagi ma’lumotlarni ikki guruhga ajratamiz (67-bet):',
      compare: {
        plain: true,
        labels: ['Kasallik sabablari', 'Kasallik alomatlari'],
        rows: [
          { bad: 'nosog‘lom turmush tarzi, noto‘g‘ri ovqatlanish', good: 'ko‘ngil aynishi' },
          { bad: 'yuqumli gepatit kasalliklari', good: 'ishtahaning yo‘qolishi' },
          { bad: 'semizlik', good: 'umumiy zaiflik va charchoq' },
        ],
      },
      memo: { e: '🩺', t: 'Muhim', d: 'Tashxisni faqat shifokor qo‘yadi. Darsda biz matnni turlarga ajratishni o‘rganamiz.' },
    },
    {
      title: 'Esse yozamiz',
      emoji: '📝',
      mission: { t: '«Meni hozirdan asra!»', d: 'Yo‘riqnoma asosida jigar (yoki sog‘lig‘imiz) tilidan esse yozing. Kamida 2 ta bog‘lovchi, 1 ta yuklama va 1 ta ko‘makchi ishlating, tagiga chizing.', sec: 900 },
    },
  ],

  /* ───────────── 35-dars. 1-CHSB ───────────── */
  'ot6-35': [
    {
      title: '1-CHSB. I chorak bo‘yicha summativ baholash',
      emoji: '🏁',
      text: 'I chorakda o‘rganilgan mavzular bo‘yicha yakuniy nazorat: til va nutq, matn turlari, tarjimayi hol, undalma, sifat darajalari, fe’l shakllari, to‘liqsiz fe’llar, iboralar, bog‘lovchi, yuklama, ko‘makchi.',
      facts: [
        { n: '40', l: 'ball — jami' },
        { n: '20', l: 'ball — test (10 savol × 2)' },
        { n: '10', l: 'ball — matn bilan ishlash' },
        { n: '10', l: 'ball — ijodiy yozma ish' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilishi darslikda yo‘q — o‘zimiz tuzdik. Ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: '1-qism. Test (ustoz uchun)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', '«Tilini tishlamoq» iborasining ma’nosi?', 'afsuslanmoq'],
          ['2', 'Matnning uch turi?', 'hikoya, tasviriy, muhokama'],
          ['3', 'Tarjimayi hol qaysi shaxs tilidan yoziladi?', 'birinchi shaxs'],
          ['4', 'Undalma gap o‘rtasida kelsa vergul qayerda?', 'ikki yonida'],
          ['5', '«Yam-yashil» qaysi daraja?', 'orttirma'],
          ['6', '«Qatnayapti» qaysi zamon?', 'hozirgi zamon'],
          ['7', '«Narx oshar emish» — emish ma’nosi?', 'birovdan eshitganlik'],
          ['8', '«chunki» qanday so‘z?', 'bog‘lovchi'],
          ['9', '«-chi» yuklamasi qanday yoziladi?', 'chiziqcha bilan'],
          ['10', '«haqida» ko‘makchisi qanday ma’no beradi?', 'mavzu'],
        ],
      },
    },
    {
      title: '2-qism. Matn bilan ishlash',
      emoji: '📄',
      doc: {
        title: 'Bobomning bog‘i',
        text: 'Bobom har kuni tongda bog‘ga chiqadi. U daraxtlarni xuddi farzandlaridek parvarish qiladi. Bir kuni men undan so‘radim: «Bobojon, nega hech charchamaysiz?» Bobom kulib javob berdi: «Bolam, mehnat — eng yaxshi dam olish. Daraxt ham, odam ham e’tibor bilan o‘sadi». O‘sha kundan beri men ham bobom bilan birga bog‘da ishlayman, chunki mehnatning shirin mevasini endi angladim...',
        from: '64 so‘z • o‘zimiz tuzgan matn',
      },
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['Undalmalarni toping va vergulni izohlang.', '3'],
          ['Bog‘lovchi, yuklama va ko‘makchini topib, ma’nosini ayting.', '4'],
          ['Matnning turi va asosiy fikri.', '3'],
        ],
      },
    },
    {
      title: '3-qism. Ijodiy ish',
      emoji: '✍️',
      text: 'Bitta mavzuni tanlab, 8–10 gaplik matn yozing (10 ball):',
      list: ['«Mening sevimli faslim» (tasviriy matn, sifat darajalari bilan)', '«Tabiatni asrash — har birimizning burchimiz» (muhokama matni)', '«Hayotimdagi bir kun» (hikoya matni)'],
    },
    {
      title: 'Kalit va mezon (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Qism', 'Javob / mezon'],
        rows: [
          { bad: 'Undalmalar', good: '«Bobojon» — gap boshida, keyin vergul; «Bolam» — gap boshida, keyin vergul.' },
          { bad: 'Yordamchi so‘zlar', good: 'xuddi — o‘xshatish yuklamasi; hech — inkor yuklamasi; bilan — ko‘makchi (birgalik); chunki — sabab bog‘lovchisi.' },
          { bad: 'Matn turi', good: 'Hikoya matni; asosiy fikr — mehnat insonni ham, tabiatni ham ulg‘aytiradi.' },
          { bad: 'Ijodiy ish (10)', good: 'mavzuga moslik — 3, matn turi talabi — 3, savodxonlik — 4.' },
        ],
      },
      memo: { e: '📊', t: 'Daraja (taxminiy)', d: '36–40 — a’lo; 28–35 — yaxshi; 20–27 — qoniqarli; 0–19 — qayta ishlash kerak.' },
    },
  ],

  /* ───────────── 36-dars. CHSB tahlili ───────────── */
  'ot6-36': [
    {
      title: 'CHSB tahlili',
      emoji: '📊',
      text: 'Bugun nazorat ishidagi xatolar ustida ishlaymiz. Maqsad — ball emas, xatoning sababini tushunish.',
      steps: [
        { e: '1', t: 'Topish', d: 'Xatoni toping va belgilang.' },
        { e: '2', t: 'Sabab', d: 'Qaysi qoidani bilmadim yoki unutdim?' },
        { e: '3', t: 'Tuzatish', d: 'To‘g‘ri shaklini yozing.' },
        { e: '4', t: 'Mustahkamlash', d: 'Shu qoidaga 2 ta yangi misol tuzing.' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '⚠️',
      compare: {
        rows: [
          { bad: 'Rahmat ustoz!', good: 'Rahmat, ustoz!', why: 'Undalmadan oldin vergul.' },
          { bad: 'Senchi?', good: 'Sen-chi?', why: '-chi yuklamasi chiziqcha bilan.' },
          { bad: '2014 yil 5 may', good: '2014-yil 5-may', why: 'Sana chiziqcha bilan.' },
          { bad: 'Tarjimai xol', good: 'Tarjimayi hol', why: 'Imlo.' },
          { bad: 'tonggiroq', good: 'tonggi', why: 'Ayrim sifatlar daraja olmaydi.' },
          { bad: 'shaharida', good: 'shahrida', why: 'Unli tushishi.' },
        ],
      },
    },
    {
      title: 'Yordamchi so‘zlarni farqlang',
      emoji: '🔀',
      table: {
        head: ['Turi', 'Vazifasi', 'Misol'],
        rows: [
          ['Bog‘lovchi', 'so‘z yoki gaplarni teng bog‘laydi', 'va, lekin, chunki'],
          ['Ko‘makchi', 'so‘zni so‘zga tobe bog‘laydi, oldingi so‘z bilan butunlik hosil qiladi', 'bilan, uchun, haqida'],
          ['Yuklama', 'gapga qo‘shimcha ma’no yuklaydi', 'faqat, hatto, -mi, -chi'],
        ],
      },
      memo: { e: '💡', t: 'Qiyin holat', d: '«bilan» ham ko‘makchi (akam bilan bordim), ham bog‘lovchi (singlim bilan ukam keldi — «va» ma’nosida) bo‘lishi mumkin.' },
    },
    {
      title: 'Natijaga qarab tavsiya',
      emoji: '🧭',
      table: {
        head: ['Natija (taxminiy)', 'Tavsiya'],
        rows: [
          ['36–40', 'II chorakdagi «Dehqon yurtni boqadi» mavzusiga oid qo‘shimcha matn o‘qish'],
          ['28–35', 'xato qilingan qoidalarga 5 tadan misol tuzish'],
          ['20–27', 'undalma, fe’l zamonlari va yordamchi so‘zlarni ustoz bilan takrorlash'],
          ['0–19', 'har bir qoidani qayta o‘rganish, o‘yinlar orqali mashq qilish'],
        ],
      },
    },
    {
      title: 'Takrorlash o‘yini',
      emoji: '🎮',
      mission: { t: '«Xatoni top» estafetasi', d: 'Ustoz doskaga 10 ta xato gap yozadi. Jamoalar navbat bilan chiqib bittadan xatoni tuzatadi va qoidasini aytadi. To‘g‘ri tuzatish va to‘g‘ri qoida — 2 ball.', sec: 480 },
    },
  ],

  /* ───────────── 37-dars. Dehqon yurtni boqadi. Infografika ───────────── */
  'ot6-37': [
    {
      title: 'Dehqon yurtni boqadi',
      emoji: '🌾',
      art: 'paxta',
      text: 'II chorakning birinchi mavzusi — dehqonchilik. Dasturxonimizdagi non, meva, sabzavotlar ortida dehqon mehnati turadi.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Dehqonchilikning ahamiyati • milliy qadriyat va an’analar • qishloq xo‘jaligiga oid so‘zlar • publitsistik uslub • badiiy uslub.' },
    },
    {
      title: 'Infografika nima?',
      emoji: '📊',
      rule: 'Infografika — axborot va ma’lumotlarni uzatishning grafik usuli. U matn, rasm va dizaynni birlashtirib, murakkab ma’lumotni qulay yetkazadi.',
      ruleLabel: 'Qoida (darslik, 69-bet)',
      cards: [
        { e: '📰', t: 'Matbuot', d: 'gazeta, jurnal' },
        { e: '📚', t: 'O‘quv adabiyoti', d: 'darslik, qo‘llanma' },
        { e: '🌐', t: 'Veb sahifa', d: 'saytlar' },
        { e: '📱', t: 'Ijtimoiy tarmoq', d: 'post va kanallar' },
      ],
    },
    {
      title: 'Infografikani o‘qiymiz',
      emoji: '🔎',
      text: 'Darslikdagi infografika (68-bet): O‘zbekistonda qishloq, o‘rmon va baliqchilik xo‘jaliklari ko‘rsatkichlari, 2021-yil yanvar–sentyabr.',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'Nima haqida, qaysi davr?' },
        { e: '2', t: 'Qismlar', d: 'Dehqonchilik, chorvachilik, hududlar kesimi.' },
        { e: '3', t: 'Raqamlar', d: 'Hajm (tonna) va o‘sish sur’ati (foiz).' },
        { e: '4', t: 'Xulosa', d: 'Qaysi ko‘rsatkich o‘sgan, qaysi biri kamaygan?' },
      ],
      memo: { e: '📖', t: 'Topshiriq', d: 'To‘g‘ri yoki noto‘g‘ri topshirig‘ini darslikdagi infografikaga qarab bajaring — raqamlar rasmda berilgan.' },
    },
    {
      title: 'O‘sish sur’ati',
      emoji: '📈',
      rule: 'O‘sish sur’ati — ko‘rsatkich oldingi davrga nisbatan necha foiz ekanini bildiradi. 100% dan ko‘p bo‘lsa — o‘sgan, kam bo‘lsa — kamaygan.',
      examples: ['104,2% — 4,2 foizga o‘sgan', '95,4% — 4,6 foizga kamaygan'],
    },
    {
      title: 'Dehqonchilik va chorvachilik',
      emoji: '🐄',
      table: {
        head: ['Dehqonchilik mahsulotlari', 'Chorvachilik mahsulotlari'],
        rows: [
          ['bug‘doy, arpa', 'go‘sht'],
          ['kartoshka, piyoz', 'sut'],
          ['meva, uzum', 'tuxum'],
          ['paxta', 'jun, teri'],
        ],
      },
      mission: { t: 'Uch guruh', d: '1-guruh dehqonchilik, 2-guruh chorvachilik, 3-guruh hududlar ko‘rsatkichlari bo‘yicha infografikaga tayanib 4–5 gaplik matn tuzadi.', sec: 420 },
    },
  ],

  /* ───────────── 38-dars. «Dehqonchilik – bilim va sabr uyg‘unlashgan maydon» ───────────── */
  'ot6-38': [
    {
      title: 'Dehqonchilik — bilim va sabr',
      emoji: '🚜',
      text: 'Rahmatulloh Sayfuddinov maqolasidan (70–71-betlar, bayon):',
      cards: [
        { e: 'A', t: 'Sabr', d: 'Ob-havo har yil har xil: qurg‘oqchilik, sel. Bir-ikki yil zarar ko‘rsa ham, dehqon sabr qiladi — barakali yil xarajatni qoplaydi.' },
        { e: 'B', t: 'Bilim va mehnat', d: 'Yer, urug‘ tanlash, sug‘orish, parvarish, almashlab ekish — hammasining o‘z ilmi bor. Qo‘l mehnati ham kerak.' },
        { e: 'D', t: 'Ajdodlar tajribasi', d: 'Hakim Termiziy ko‘p yillik kuzatish va tajriba asosida ob-havo va hosil haqida ko‘rsatmalar bergan — fol ochib emas.' },
        { e: 'E', t: 'Halol rizq', d: 'Ulamolar bilimni kitoblarga yozib qoldirgan. Mehnat bilan topilgan non shirin bo‘ladi.' },
      ],
    },
    {
      title: 'Kichik sarlavhalar',
      emoji: '🏷️',
      reveal: [
        { q: 'A qism', a: 'Dehqonchilik mashaqqati' },
        { q: 'B qism', a: 'Dehqonchilik ilmi' },
        { q: 'D qism', a: 'Ajdodlar tajribasi' },
        { q: 'E qism', a: 'Halol rizq' },
      ],
      memo: { e: '🤔', t: 'Ortiqcha sarlavhalar', d: '«Mashaqqatli kasblar» va «Tabiat hodisalari» — juda umumiy, matn qismlariga aniq mos emas.' },
    },
    {
      title: 'Matn bo‘yicha savollar',
      emoji: '💬',
      reveal: [
        { q: 'Dehqonchilikda insonning qaysi fazilati sinaladi?', a: 'Tavakkuli va sabri.' },
        { q: 'Yer haqida dehqon nimalarni bilishi kerak?', a: 'Yer va urug‘ tanlash, sug‘orish, parvarish, almashlab ekish, yerdan unumli foydalanish.' },
        { q: 'Sarlavha nega «bilim va sabr uyg‘unlashgan maydon»?', a: 'Dehqonchilik ham ilm, ham sabr talab qiladi; dala — ikkalasi birlashgan joy.' },
      ],
    },
    {
      title: 'Dehqonchilik atamalari',
      emoji: '🌱',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['o‘g‘it', 'tuproqni oziqlantiruvchi modda'],
          ['almashlab ekish', 'har yili ekin turini almashtirish'],
          ['shudgor', 'yerni haydash'],
          ['omoch', 'yer haydaydigan qadimgi asbob'],
          ['qo‘sh', 'yer haydash uchun qo‘shilgan ho‘kizlar'],
          ['paykal', 'ekin maydonining bir bo‘lagi'],
          ['qahatchilik', 'ocharchilik, hosilsizlik'],
        ],
      },
    },
    {
      title: '«Bobodehqonim» she’ri',
      emoji: '🎵',
      text: 'Muhammad Yusuf she’rida shoir dehqonni ulug‘laydi: Yer tinmay aylangani kabi dehqonning yuzidan ham ter tinmay oqadi; uning qo‘li tegmasa, bitta giyoh ham unmaydi. Shoir o‘zini dehqonning tuz-u nonini ichib ulg‘aygan bolasi deb ataydi.',
      quote: { text: 'Tin bilmagan jonim mening, / Bobodehqonim mening.', by: 'Muhammad Yusuf' },
      memo: { e: '📖', t: 'She’rni to‘liq', d: 'Darslikning 72-betidan ifodali o‘qing.' },
    },
    {
      title: 'Maqola va she’r: farqi',
      emoji: '⚖️',
      table: {
        head: ['', 'Maqola', 'She’r'],
        rows: [
          ['Maqsadi', 'fikr bildirish, dalillash', 'his-tuyg‘u uyg‘otish'],
          ['Tili', 'aniq, mulohazali', 'o‘xshatish, jonlantirish'],
          ['Uslubi', 'publitsistik', 'badiiy'],
        ],
      },
      mission: { t: 'Vositalarni toping', d: 'Juftlikda she’rdan qiyoslash («oydek yuzlaring»), jonlantirish («Yer yugurib tinmaydi») va o‘xshatish («qushday qo‘nib») misollarini toping va daftarga yozing.', sec: 240 },
    },
  ],

  /* ───────────── 39-dars. «Beruniyning dam olish kunlari». Badiiy uslub. Tasviriy ifoda ───────────── */
  'ot6-39': [
    {
      title: 'Beruniyning dam olish kunlari',
      emoji: '📜',
      text: 'Rivoyatga ko‘ra, Abu Rayhon Beruniy yiliga ikki marta dam olar ekan: Navro‘z boshlangan kun va bug‘doyga birinchi o‘roq tushgan kun.',
      cards: [
        { e: '🌷', t: 'Navro‘z kuni', d: 'Tongda yuvinib-taranib, yaxshi kiyinib, qarindosh va do‘stlarini ziyorat qilgan, hazil-mutoyiba, askiya qilgan. Keyin qosh qorayguncha qo‘sh qo‘shib, yerga birinchi omoch solishda qatnashgan, nihol ekkan.' },
        { e: '🌾', t: 'O‘roq kuni', d: 'Dehqoncha libos kiyib, qo‘lida o‘roq bilan azondan kechgacha dalada ishlagan.' },
      ],
      quote: { text: '«Bir daqiqa vaqtni behuda o‘tkazganim – halok bo‘lganim».', by: 'Abu Rayhon Beruniy (rivoyatdan)' },
    },
    {
      title: 'Rivoyat ustida savollar',
      emoji: '💬',
      reveal: [
        { q: 'Beruniy uchun dam olish nima edi?', a: 'Mutolaa va ilmdan bo‘lib, dalada jismoniy mehnat qilish.' },
        { q: '«Hormang!» — «Bor bo‘ling!» qanday so‘zlar?', a: 'Mehnat qilayotgan kishiga aytiladigan salom va unga javob — xalq odobi.' },
        { q: '«Behuda» so‘zining ma’nosi?', a: 'Foydasiz, bekorga.' },
      ],
    },
    {
      title: 'Nutq uslubi. Badiiy uslub',
      emoji: '📌',
      rule: 'Adabiy tilning ma’lum soha doirasida (ilmiy, rasmiy, badiiy kabi), biror nutqiy vaziyatda qo‘llanadigan shakli nutq uslubi hisoblanadi. Badiiy uslubning eng muhim belgisi — obrazlilik va estetik ta’sir etish.',
      ruleLabel: 'Qoida (darslik, 74-bet)',
      tree: {
        root: 'Nutq uslublari',
        branches: [
          { e: '🎨', t: 'Badiiy', d: 'she’r, hikoya, rivoyat' },
          { e: '🔬', t: 'Ilmiy', d: 'darslik, ilmiy maqola' },
          { e: '📋', t: 'Rasmiy', d: 'qonun, ariza, tarjimayi hol' },
          { e: '📰', t: 'Publitsistik', d: 'gazeta maqolasi' },
          { e: '🗣️', t: 'So‘zlashuv', d: 'kundalik suhbat' },
        ],
      },
    },
    {
      title: 'Tasviriy ifoda',
      emoji: '✨',
      rule: 'Tasviriy ifoda — shaxs, narsa, o‘rin-joyni o‘z nomi bilan emas, balki muhim xususiyatini tasvirlash orqali ifodalovchi birikma.',
      table: {
        head: ['Tasviriy ifoda', 'Nimani bildiradi'],
        rows: [
          ['samo qushi', 'samolyot'],
          ['qora oltin', 'neft'],
          ['o‘rmon shohi', 'sher'],
          ['g‘azal mulkining sultoni', 'Alisher Navoiy'],
          ['non shahri', 'Toshkent'],
          ['oltin boshoq', 'bug‘doy'],
        ],
      },
    },
    {
      title: 'Moslashtiring',
      emoji: '🧩',
      reveal: [
        { q: 'yer', a: 'zangori gilam' },
        { q: 'chigit', a: 'baraka urug‘i' },
        { q: 'mehnat', a: 'peshona teri' },
        { q: 'suv', a: 'ekinning qoni' },
        { q: 'makkajo‘xori', a: 'dala malikasi' },
      ],
    },
    {
      title: 'Ma’nodosh bilan almashtiramiz',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Qarindosh-urug‘larni {ziyorat qilar ekan|holidan xabar olar ekan}.' },
          { s: '{Oltin boshoqlarga|tasviriy ifoda: bug‘doyga} birinchi o‘roq tushgan kuni dalada ishlar ekan.' },
          { s: '{Oh|undov so‘z — quvonch}, men hayot lazzatini totib ko‘rmoqdaman!' },
        ],
      },
    },
  ],

  /* ───────────── 40-dars. So‘zlashuv nutqi. Tasviriy matn. «Mening dalam» ───────────── */
  'ot6-40': [
    {
      title: 'His-tuyg‘u so‘zlari',
      emoji: '😮',
      text: 'Oila a’zolaringiz hayratlanganda, quvonganda, jahli chiqqanda qanday so‘zlar ishlatadi? Bunday so‘zlar so‘zlashuv nutqida ko‘p uchraydi.',
      table: {
        head: ['Hayrat', 'Quvonch', 'Erkalash', 'Jahl', 'Norozilik'],
        rows: [
          ['iye, o‘h-ho‘', 'ur-ree, oh', 'voy, o', 'hoy, e', 'uf, bay-bay'],
        ],
      },
      memo: { e: '💡', t: 'Eslatma', d: 'Ayrim undov so‘zlar ohangga qarab har xil his bildiradi: «voy» — hayrat ham, achinish ham.' },
    },
    {
      title: 'Ikki matn — bir mavzu',
      emoji: '🍂',
      compare: {
        plain: true,
        labels: ['1-matn (ilmiy)', '2-matn (badiiy)'],
        rows: [
          { bad: 'Kuz — yoz va qish orasidagi fasl. Shimoliy yarimsharda sentyabr–noyabr.', good: 'Qishloqqa og‘ir-vazmin qadamlar bilan kuz kirib keldi.' },
          { bad: 'Kunlar qisqarib, tunlar uzayadi.', good: 'Tuman qo‘ynida jimgina mudragan tonglar boshlandi.' },
          { bad: 'Barglar sarg‘ayib, quriy boshlaydi.', good: 'Chor atrof yaproqlarning mungli shivir-shiviriga to‘ldi.' },
        ],
      },
      memo: { e: '🔎', t: 'Xulosa', d: 'Mavzu bir xil (kuz), mazmun va uslub farqli: biri ma’lumot beradi, ikkinchisi tasvir va kayfiyat uyg‘otadi.' },
    },
    {
      title: 'Badiiy tasvirlar',
      emoji: '🎨',
      reveal: [
        { q: '«Kuz og‘ir-vazmin qadamlar bilan kirib keldi» — qanday vosita?', a: 'Jonlantirish: kuz odamdek yuradi.' },
        { q: '«Ilk sovuq og‘ushida junjikkan oqshomlar»', a: 'Jonlantirish: oqshom sovqotadi.' },
        { q: '«Yelpig‘ichday qat-qat bulutlar»', a: 'O‘xshatish (-day qo‘shimchasi).' },
        { q: '«Yaproqlarning mungli shivir-shiviri» nimani ifodalaydi?', a: 'Barglarning shitirlashi va kuzgi g‘amgin kayfiyat.' },
      ],
    },
    {
      title: '«Mening dalam» — reja',
      emoji: '🗺️',
      tree: {
        root: 'Mening dalam',
        branches: [
          { e: '👀', t: 'Ko‘rinishi', d: 'qanday?', ex: ['keng', 'obod', 'manzarali', 'fayzli', 'tarovatli'] },
          { e: '💧', t: 'U yerda nima bor?', d: 'suv, tuproq, daraxt', ex: ['zilol suv', 'katta ariq', 'unumdor tuproq', 'mevali daraxt'] },
          { e: '🌾', t: 'Ekinlar', d: 'nimalar ekilgan?', ex: ['oltin boshoq', 'kartoshka', 'piyoz', 'dala malikasi'] },
          { e: '🗣️', t: 'Odamlar nima deydi?', d: 'undov va olqishlar', ex: ['Hormang!', 'Oh, buncha chiroyli!', 'O‘h-ho‘, hosil zo‘r-ku!'] },
        ],
      },
    },
    {
      title: 'Matn yozamiz',
      emoji: '✍️',
      mission: { t: '«Mening dalam»', d: 'Reja asosida 8–10 gaplik tasviriy matn yozing. Kamida bitta o‘xshatish, bitta jonlantirish, bitta undov so‘z va bitta tasviriy ifoda ishlating.', sec: 900 },
    },
    {
      title: 'Partadosh matniga munosabat',
      emoji: '🔄',
      list: ['Matn mazmuni yoqdimi? Nima uchun?', 'Qanday his bilan o‘qidingiz?', 'O‘xshatish, jonlantirish, undov va tasviriy ifodalar bormi? Misol keltiring.', 'Xulosangizni bir-ikki gapda yozing.'],
    },
  ],
};
