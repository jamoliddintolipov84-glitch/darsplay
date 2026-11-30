/* 8-sinf Ona tili — II bob «Qadriyatlar» (darslik, 2025: 26–47-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D2 = {
  /* ───────────── 1-dars. Qadriyat nima? ───────────── */
  qadriyat: [
    {
      title: 'Qadriyat nima?',
      emoji: '💎',
      text: 'Umid Obidxo‘jayevning maqolasi olti qismdan iborat. Muallif qadriyat nima ekanini tushuntiradi, milliy qadriyatlar ro‘yxatini taklif qiladi va fikrni jamoatchilik muhokamasiga qo‘yadi.',
      rule: 'Qadriyat — biz uchun qadrli bo‘lgan urf-odat va an’analarimiz, hayotiy prinsiplarimiz.',
      ruleLabel: 'Muallifning sodda ta’rifi',
      cards: [
        { e: '🏠', t: 'Oilada', d: 'Ota-onaga ehtirom, kattaga hurmat, kichikka izzat.' },
        { e: '🏘️', t: 'Mahallada', d: 'Hashar, mehmondo‘stlik, qo‘ni-qo‘shniga oqibat.' },
        { e: '🌍', t: 'Butun dunyoda', d: 'Tinchlik, adolat, inson hayoti va erkinligi.' },
      ],
    },
    {
      title: 'Olimlar qadriyatni qanday ta’riflaydi?',
      emoji: '📚',
      text: 'Maqolaning 1-qismida to‘rtta ilmiy ta’rif bor. Ularning hammasida takrorlanadigan kalit so‘zlarga e’tibor bering:',
      sents: {
        items: [
          { s: 'Insoniyat uchun {ahamiyatli|kalit so‘z}, millat manfaatiga xizmat qiladigan tabiat va jamiyat ne’matlari majmui.' },
          { s: 'Jamiyatda {obro‘, e’tibor, hurmatga|kalit so‘z} ega kishilar, munosabatlar, moddiy va ma’naviy boyliklar.' },
          { s: 'Inson va jamiyat {ma’naviyatining|kalit so‘z} tarkibiy qismi, narsa va hodisalarning qadrini ifodalovchi tushuncha.' },
          { s: 'Hodisalarning {umuminsoniy, axloqiy, madaniy|kalit so‘z} ahamiyatini ko‘rsatuvchi tushuncha.' },
        ],
      },
      memo: { d: 'Ilmiy ta’rif uzun va aniq bo‘ladi. Muallif ularni umumlashtirib, bitta sodda gapga keltirgan — bu yaxshi matnning belgisi.' },
    },
    {
      title: 'Qadriyat turlari',
      emoji: '🗂️',
      tree: {
        root: 'Qadriyatlar',
        branches: [
          { e: '🧿', t: 'Milliy', d: 'Muayyan millat, xalq uchun xos.', ex: ['mehmondo‘stlik', 'hashar', 'lafz'] },
          { e: '🌐', t: 'Umuminsoniy', d: 'Butun bashariyat uchun xos.', ex: ['tinchlik', 'adolat', 'inson hayoti'] },
        ],
      },
      memo: { e: '❤️', t: 'Eng oliy qadriyat', d: 'Ko‘pchilik mutaxassislar insonning o‘zini, hayotini, huquq va erkini, sog‘lom va farovon turmushini qadriyatlarning eng oliysi deb hisoblaydi.' },
    },
    {
      title: 'Milliy qadriyatlar mohiyatiga ko‘ra',
      emoji: '🧭',
      text: 'Maqolaning 3-qismida milliy qadriyatlar oltita turga ajratiladi:',
      cards: [
        { e: '🌿', t: 'Tabiiy', d: 'Yer, suv, tog‘lar, ona tabiat.' },
        { e: '🏺', t: 'Moddiy', d: 'Obidalar, hunarmandchilik buyumlari.' },
        { e: '📜', t: 'Ma’naviy', d: 'Til, adabiyot, urf-odat, e’tiqod.' },
        { e: '🏛️', t: 'Ijtimoiy-siyosiy', d: 'Mustaqillik, qonun ustuvorligi.' },
        { e: '💼', t: 'Iqtisodiy', d: 'Halol mehnat, «harakatda barakat».' },
        { e: '🤲', t: 'Axloqiy', d: 'Halollik, mehr-oqibat, kattaga hurmat.' },
      ],
    },
    {
      title: 'Qadriyatlar nima uchun kerak?',
      emoji: '🌉',
      text: 'Qadriyatlar xuddi ko‘prik: o‘tmishni bugun bilan, bugunni kelajak bilan bog‘laydi.',
      steps: [
        { e: '🏺', t: 'O‘tmish', d: 'Ajdodlardan qolgan urf-odat va tajriba.' },
        { e: '🤝', t: 'Bugun', d: 'Millatidan qat’i nazar, xalqni jipslashtiradi.' },
        { e: '🚀', t: 'Kelajak', d: 'Dadil qadam qo‘yishning muhim omili.' },
      ],
      rule: 'Jamiyatdagi tinchlik, barqarorlik, taraqqiyot va farovonlik bevosita qadriyatlar bilan bog‘liq.',
    },
    {
      title: 'Konstitutsiyadagi qadriyatlar',
      emoji: '⚖️',
      text: 'Maqolaning 5-qismida qadriyatlar Asosiy qonunimizda ham aks etgani aytiladi:',
      examples: ['insonparvarlik', 'milliy totuvlik', 'yuksak mas’uliyat', 'ijtimoiy adolat', 'qonun oldida tenglik', 'vijdon erkinligi', 'adolatli mehnat', 'mafkuralar xilma-xilligi'],
    },
    {
      title: 'Muallif taklif qilgan ro‘yxat',
      emoji: '📋',
      text: 'Xalqimizning tarixi, turmush tarzi va e’tiqodidan kelib chiqib, muallif o‘nta milliy qadriyatni taklif qiladi:',
      cards: [
        { e: '👵', t: 'Ota-onaga ehtirom' },
        { e: '🧹', t: 'Tozalik' },
        { e: '🏃', t: 'Harakatda barakat' },
        { e: '🗣️', t: 'Ona tiliga hurmat' },
        { e: '🕊️', t: 'Diniy bag‘rikenglik' },
        { e: '🎤', t: 'So‘z erkinligi' },
        { e: '🤝', t: 'Lafz', d: 'Qonun, burch va kelishuvga sadoqat.' },
        { e: '💪', t: 'Yelkadoshlik', d: 'Bir maqsad yo‘lida yonma-yon turish.' },
        { e: '🫖', t: 'Mehmondo‘stlik' },
        { e: '😊', t: 'Rozi-rizolik' },
      ],
    },
    {
      title: 'Yangi so‘zlar (2.1)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['bashariyat', 'insoniyat, kishilik, insonlar'],
          ['insonparvar', 'odamlarga g‘amxo‘r, ularni sevuvchi'],
          ['bag‘rikeng', 'masalaga keng qarovchi, ochiq ko‘ngilli'],
          ['mehmondo‘st', 'mehmon kutishni yaxshi ko‘ruvchi'],
          ['yelkadosh', 'ishda yonma-yon turuvchi, birga harakat qiluvchi'],
        ],
      },
      sents: {
        title: 'Gapda qo‘llaymiz',
        items: [
          { s: 'Navoiy butun {bashariyat|so‘z} uchun ezgulik g‘oyalarini kuyladi.' },
          { s: 'Xalqimiz azaldan {bag‘rikeng|so‘z} va {mehmondo‘st|so‘z} bo‘lgan.' },
          { s: 'Hasharda hamma bir-biriga {yelkadosh|so‘z} bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Maqola tuzilishi (2.2–2.4)',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Qadriyat tushunchasi va ta’riflar' },
        { e: '2', t: 'Sodda ta’rif; milliy va umuminsoniy qadriyatlar' },
        { e: '3', t: 'Milliy qadriyatlarning turlari' },
        { e: '4', t: 'Qadriyatlarning hayotdagi o‘rni', d: 'Asosiy fikr: o‘tmishni bugun bilan bog‘lab, kelajakka qadam qo‘yish omili.' },
        { e: '5', t: 'Konstitutsiyada qadriyatlar' },
        { e: '6', t: 'Milliy qadriyatlar ro‘yxati' },
      ],
    },
    {
      title: 'Boshqa davlatlar tajribasi (2.5)',
      emoji: '🌍',
      text: 'Darslikda AQSH, Daniya va Buyuk Britaniyaning qadriyatlar ro‘yxati berilgan. Ba’zilari biznikiga o‘xshaydi, ba’zilari boshqacha:',
      compare: {
        plain: true,
        labels: ['Ularda', 'Bizda ham bor'],
        rows: [
          { bad: 'ona tiliga hurmat', good: 'ona tiliga hurmat' },
          { bad: 'bag‘rikenglik', good: 'diniy bag‘rikenglik' },
          { bad: 'ishonch', good: 'lafz' },
          { bad: 'vaqtdan unumli foydalanish', good: 'harakatda barakat' },
        ],
      },
      memo: { d: 'Har bir xalqning qadriyatlari o‘ziga xos, lekin eng asosiylari — insonga hurmat, halollik, mehnat — hamma uchun umumiy.' },
    },
  ],

  /* ───────────── 2-dars. Izohlar tahlili ───────────── */
  izohlar: [
    {
      title: 'Ijtimoiy tarmoqdagi izohlar',
      emoji: '💬',
      text: 'Qadriyatlar haqidagi maqola ijtimoiy tarmoqqa joylandi va unga ko‘plab izohlar yozildi. Bugun izohning qaysi biri foydali, qaysi biri foydasiz ekanini aniqlaymiz va izoh yozish madaniyatini o‘rganamiz.',
      chat: [
        { who: 'Temur_90', e: '🙂', text: 'Zo‘r maqola bo‘libdi.' },
        { who: 'Oqila Zoirjon qizi', e: '👩', text: 'Ro‘yxat to‘liq emas. Masalan, halollikni ham kiritish kerak.', side: 'r' },
        { who: 'Karomat', e: '📢', text: 'Kanalimda chiroyli statuslar bor, hayotingizni o‘zgartiradi!' },
        { who: 'Nigora_87', e: '👩‍🏫', text: 'Yoshlar o‘rtasida oqibat susaygan. Silayi rahmni ham ro‘yxatga kiritishni tavsiya qilardim.', side: 'r' },
      ],
    },
    {
      title: 'Izohlar mazmuni',
      emoji: '📑',
      table: {
        head: ['Foydalanuvchi', 'Izoh mazmuni'],
        rows: [
          ['Temur_90', 'Maqola zo‘r bo‘libdi.'],
          ['Anvarova Aziza1203', 'Qadriyatlar ro‘yxatini qat’iy belgilab bo‘lmaydi, ular o‘zgaruvchan.'],
          ['DILSHODA85', 'Qadriyatlari qadrlangan yurtning xalqi qadr topadi; maktab va televideniyeda targ‘ib qilinsin.'],
          ['Akmal, Baxtiyor123_45', 'Faqat hisbelgilar.'],
          ['Oqila Zoirjon qizi', 'Ro‘yxat to‘liq emas — halollikni ham kiritish kerak.'],
          ['Karomat', 'O‘z kanalini reklama qiladi.'],
          ['Nigora_87', 'Oqibat susaygan — silayi rahmni ham kiritish kerak.'],
          ['Oqila2004', 'Yoshlarni shu qadriyatlar ruhida tarbiyalash yo‘llari haqida ham yozing.'],
        ],
      },
    },
    {
      title: 'Izoh mavzuga mosmi? (2.7)',
      emoji: '🎯',
      tree: {
        root: 'Izohlarni saralaymiz',
        branches: [
          { e: '✅', t: 'Mos, fikr asosli', d: 'Mavzu haqida, sababi bilan.', ex: ['Nigora_87', 'Oqila Zoirjon qizi', 'DILSHODA85', 'Anvarova Aziza1203'] },
          { e: '🟡', t: 'Mos, lekin yuzaki', d: 'Mavzuga tegishli, ammo fikr yo‘q.', ex: ['Temur_90', 'Oqila2004 (taklif)'] },
          { e: '❌', t: 'Mos emas', d: 'Reklama yoki ma’nosiz.', ex: ['Karomat', 'Akmal', 'Baxtiyor123_45'] },
        ],
      },
      memo: { d: 'Munosabat yaqqol seziladigan izohda muallif fikrini aniq aytadi va asoslaydi. Nigora_87 sababini ko‘rsatib, yangi qadriyat taklif qiladi — bu eng yaxshi izoh namunasi.' },
    },
    {
      title: 'Hisbelgilar (2.8)',
      emoji: '😊',
      text: 'Hisbelgilar (emoji) quvonch, rozilik, hayrat, norozilikni ifodalaydi. Lekin ularning o‘zi fikr emas.',
      compare: {
        labels: ['Faqat hisbelgi', 'Hisbelgi + fikr'],
        rows: [
          { bad: '👍👍👍', good: 'Maqola foydali ekan 👍 Ayniqsa, «lafz» haqidagi qismi yoqdi.' },
          { bad: '😐', good: 'Ro‘yxatga qo‘shilmayman 😐, chunki tozalik — odat, qadriyat emas deb o‘ylayman.' },
        ],
      },
      memo: { d: 'Bir hisbelgini turli odamlar turlicha tushunishi mumkin. Shuning uchun fikrni so‘z bilan ayting, hisbelgi faqat ohang bersin.' },
    },
    {
      title: 'Yaxshi izohning formulasi',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'Munosabat', l: 'qo‘shilaman / qo‘shilmayman', c: 'blue' }, { t: 'Sabab', l: 'chunki...', c: 'amber' }, { t: 'Taklif', l: 'nima qo‘shish mumkin?', c: 'firuza' }], eq: 'Foydali izoh' },
        ],
      },
      sents: {
        title: 'Namuna izohlar',
        items: [
          { s: '{Maqolaga qo‘shilaman|munosabat}, {chunki qadriyatlar haqida kam yoziladi|sabab}. {Ro‘yxatga «kitobxonlik»ni ham qo‘shish kerak|taklif}.' },
          { s: '{Fikringiz qiziq|munosabat}, {lekin ro‘yxat juda uzun|sabab}. {Eng muhim beshtasini ajratsak bo‘lardi|taklif}.' },
        ],
      },
    },
    {
      title: 'Izoh yozish qoidalari (2.10)',
      emoji: '📜',
      steps: [
        { e: '🎯', t: 'Mavzuga doir yozing', d: 'Maqola nima haqida bo‘lsa, shu haqda.' },
        { e: '🤝', t: 'Hurmat qiling', d: 'Haqorat, kinoya, qo‘pol so‘zlarsiz.' },
        { e: '⚖️', t: 'Fikringizni asoslang', d: '«Zo‘r» yoki «yomon» emas — nega?' },
        { e: '✏️', t: 'Savodli yozing', d: 'Imlo va tinish belgilariga e’tibor bering.' },
        { e: '🚫', t: 'Reklama qilmang', d: 'Mavzuga aloqasiz havola va kanal targ‘ibotisiz.' },
        { e: '✂️', t: 'Qisqa va aniq yozing', d: 'Hisbelgidan me’yorida foydalaning.' },
      ],
    },
    {
      title: 'Izohlardagi xatolar (2.11)',
      emoji: '🩺',
      compare: {
        labels: ['Xato izoh', 'Tuzatilgan izoh'],
        rows: [
          { bad: 'Kanalimga obuna bo‘ling!!!', good: '(Reklama — o‘chiriladi. Mavzuga fikr yozing.)', why: 'Mavzudan chetga chiqish, reklama.' },
          { bad: 'Bema’ni gap.', good: 'Men boshqacha fikrdaman, chunki...', why: 'Odobsizlik va asossiz fikr.' },
          { bad: 'qadriyatlr juda muxim', good: 'Qadriyatlar juda muhim.', why: 'Imlo va tinish belgisi xatolari.' },
          { bad: '🤔🤔', good: 'Bu ro‘yxat qanday tanlangan? Mezonini ham yozing.', why: 'Noaniqlik — faqat hisbelgi.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. Egalik qo‘shimchasi ───────────── */
  egalik: [
    {
      title: 'Qo‘shimchalar vazifasi va egalik qo‘shimchasi',
      emoji: '🔑',
      text: '«Mening kitobim», «sening kitobing», «uning kitobi» — narsa kimga tegishli ekanini qo‘shimcha aytib turibdi. Bugun egalik qo‘shimchasining shakllari va uning turli ma’nolarini o‘rganamiz.',
      morph: {
        items: [
          { parts: [{ t: 'qadriyat', l: 'asos' }, { t: 'lar', l: 'ko‘plik', c: 'rose' }, { t: 'imiz', l: 'egalik: I shaxs ko‘plik', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'So‘zni qismlarga ajratamiz (2.12)',
      emoji: '🔬',
      text: 'Gap: «O‘zbekiston Respublikasining Konstitutsiyasida ham bir qancha qadriyatlarimiz o‘z aksini topgan.»',
      morph: {
        items: [
          { parts: [{ t: 'Respublika', l: 'asos' }, { t: 'si', l: 'egalik', c: 'firuza' }, { t: 'ning', l: 'qaratqich k.', c: 'amber' }] },
          { parts: [{ t: 'Konstitutsiya', l: 'asos' }, { t: 'si', l: 'egalik', c: 'firuza' }, { t: 'da', l: 'o‘rin-payt k.', c: 'amber' }] },
          { parts: [{ t: 'qadriyat', l: 'asos' }, { t: 'lar', l: 'ko‘plik', c: 'rose' }, { t: 'imiz', l: 'egalik', c: 'firuza' }] },
          { parts: [{ t: 'aks', l: 'asos' }, { t: 'i', l: 'egalik', c: 'firuza' }, { t: 'ni', l: 'tushum k.', c: 'amber' }] },
          { parts: [{ t: 'top', l: 'asos' }, { t: 'gan', l: 'sifatdosh', c: 'violet' }] },
        ],
      },
      memo: { d: 'Tartib qoidasi: asos → ko‘plik → egalik → kelishik. «Kitob-lar-imiz-ni», lekin hech qachon «kitob-imiz-lar-ni» emas.' },
    },
    {
      title: 'Egalik qo‘shimchalari jadvali',
      emoji: '📊',
      text: 'Egalik qo‘shimchasi narsaning uch shaxsdan biriga qarashli ekanini bildiradi. Undosh va unlidan keyin shakli farq qiladi:',
      table: {
        head: ['Shaxs', 'Undoshdan keyin', 'Unlidan keyin'],
        rows: [
          ['I shaxs birlik (mening)', 'kitob-im', 'ona-m'],
          ['II shaxs birlik (sening)', 'kitob-ing', 'ona-ng'],
          ['III shaxs birlik (uning)', 'kitob-i', 'ona-si'],
          ['I shaxs ko‘plik (bizning)', 'kitob-imiz', 'ona-miz'],
          ['II shaxs ko‘plik (sizning)', 'kitob-ingiz', 'ona-ngiz'],
          ['III shaxs ko‘plik (ularning)', 'kitob-lari', 'ona-lari'],
        ],
      },
    },
    {
      title: 'Egalik qo‘shimchalari so‘zlarni bog‘laydi (2.13)',
      emoji: '🔗',
      text: 'Qaratqich kelishigidagi so‘z bilan egalik qo‘shimchasini olgan so‘z juft bo‘lib keladi — biri «kimning?», ikkinchisi «nimasi?» degan savolga javob beradi.',
      sents: {
        items: [
          { s: 'Har bir millatning {sha’ni|egalik} qadriyatlar bilan ulug‘lanadi.' },
          { s: '{Qadriyatlarning|qaratqich} {o‘rni|egalik} beqiyos.' },
          { s: '{Millatning|qaratqich} {o‘zligi|egalik} tilida namoyon bo‘ladi.' },
          { s: 'Qadriyatlar {jamiyatda|kelishik} {obro‘ga|kelishik} ega.' },
        ],
      },
    },
    {
      title: 'Egalik qo‘shimchasining 4 ma’nosi (2.14)',
      emoji: '🧭',
      tree: {
        root: 'Egalik qo‘shimchasi nimani bildiradi?',
        branches: [
          { e: '👤', t: 'Qarashlilik', d: 'Narsa uch shaxsdan biriga tegishli.', ex: ['uyning tomi', 'bobomning etagi'] },
          { e: '🏃', t: 'Bajaruvchi', d: 'Harakatni kim bajargani.', ex: ['kitobxonning o‘qigani', 'bo‘zchi bilgani'] },
          { e: '⭐', t: 'Xoslik, ajratish', d: 'Umumdan ajratib ko‘rsatish.', ex: ['Toshkent shahri', 'eng qizig‘i'] },
          { e: '🧊', t: 'Yaxlitlangan', d: 'Asos bilan qo‘shilib, vazifasini yo‘qotgan.', ex: ['kunduzi kelmoq', 'kechasi'] },
        ],
      },
    },
    {
      title: 'Gaplarda egalik ma’nolari',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Bobomning {etagidan|qarashlilik} ushlab, orqasidan qolmay yuraverdim.' },
          { s: 'Bo‘zchi {bilganin|bajaruvchi} to‘qir, baxshi bilganin o‘qir.' },
          { s: 'Sport bilan {shug‘ullanishingiz|bajaruvchi} kerak.' },
          { s: 'Jamoamiz Navoiy {viloyati|xoslik} yoshlari bilan uchrashmoqchi.' },
          { s: 'Eng {qizig‘i|xoslik} endi boshlanadi.' },
          { s: '{Kechasi|yaxlitlangan} ishlaydi, {kunduzi|yaxlitlangan} uxlaydi.' },
          { s: 'Bu yerlarning {yozi|qarashlilik} juda salqin o‘tadi.' },
        ],
      },
    },
    {
      title: '-ish + egalik + kerak (2.15)',
      emoji: '📌',
      text: 'Zarurat, majburiyat ma’nosini bildirish uchun harakat nomiga egalik qo‘shimchasi qo‘shiladi va kerak, zarur, darkor, shart so‘zlari keladi.',
      morph: {
        items: [
          { parts: [{ t: 'shug‘ullan', l: 'asos' }, { t: 'ish', l: 'harakat nomi', c: 'violet' }, { t: 'im', l: 'egalik', c: 'firuza' }], eq: 'shug‘ullanishim kerak' },
          { parts: [{ t: 'ol', l: 'asos' }, { t: 'ish', l: 'harakat nomi', c: 'violet' }, { t: 'ingiz', l: 'egalik', c: 'firuza' }], eq: 'ilm olishingiz zarur' },
          { parts: [{ t: 'o‘rgan', l: 'asos' }, { t: 'ish', l: 'harakat nomi', c: 'violet' }, { t: 'imiz', l: 'egalik', c: 'firuza' }], eq: 'o‘rganishimiz darkor' },
        ],
      },
      compare: {
        rows: [
          { bad: 'Men mutolaa bilan shug‘ullanish kerak.', good: 'Men mutolaa bilan shug‘ullanishim kerak.', why: '«Men» bo‘lsa, -im qo‘shiladi.' },
          { bad: 'Hammasiga g‘amxo‘rlik qilish shart.', good: 'Hammasiga g‘amxo‘rlik qilishimiz shart.', why: 'Kim qilishi aniq bo‘lishi kerak.' },
        ],
      },
    },
    {
      title: 'Imlo: egalik qo‘shilganda',
      emoji: '✏️',
      text: 'Egalik qo‘shimchasi qo‘shilganda ham tovush o‘zgarishlari bo‘ladi:',
      morph: {
        items: [
          { parts: [{ t: 'qishloq', l: 'q → g‘' }, { t: 'im', c: 'firuza' }], eq: 'qishlog‘im' },
          { parts: [{ t: 'yurak', l: 'k → g' }, { t: 'im', c: 'firuza' }], eq: 'yuragim' },
          { parts: [{ t: 'og‘iz', l: 'i tushadi' }, { t: 'i', c: 'firuza' }], eq: 'og‘zi' },
          { parts: [{ t: 'parvo' }, { t: 'yi', l: 'y orttiriladi', c: 'firuza' }], eq: 'parvoyi' },
        ],
      },
      memo: { d: 'Bir bo‘g‘inli so‘zlarda k, q ko‘pincha o‘zgarmaydi: ko‘k — ko‘ki, huquq — huquqi, ishq — ishqi.' },
    },
  ],

  /* ───────────── 4-dars. «Bu diyorning ayvonlari nurga talosh...» ───────────── */
  ayvon: [
    {
      title: 'So‘zlar bog‘lovchi va ohang bilan ham bog‘lanadi (2.16–2.18)',
      emoji: '🔗',
      text: 'O‘tgan darslarda kelishik va ko‘makchini ko‘rdik. Uyushiq so‘zlar esa bog‘lovchi yoki faqat ohang bilan bog‘lanadi:',
      sents: {
        items: [
          { s: 'Olim{-u|bog‘lovchi} mutaxassislar turlicha ta’rif berishgan.' },
          { s: 'Talab {va|bog‘lovchi} tartiblarga rioya qiling.' },
          { s: 'Ma’naviy {hamda|bog‘lovchi} moddiy boyliklar.' },
          { s: 'Mening {katta|ohang} akam, {chiroyli|ohang} {va|bog‘lovchi} {kamtar|ohang} do‘stim bor.' },
        ],
      },
      memo: { d: '-u (-yu) bog‘lovchisi chiziqcha bilan yoziladi: olim-u mutaxassis, ota-yu ona, toj-u taxt.' },
    },
    {
      title: 'Faxriddin Hayit. «Bu diyorning ayvonlari nurga talosh...»',
      emoji: '🏡',
      text: 'Muallif bolaligini, momosining uyi va uning ayvonini eslaydi. Sarlavha va matndagi she’riy satrlar Sirojiddin Sayyidning she’ridan olingan.',
      art: 'qishloq',
      cards: [
        { e: '☀️', t: 'Ayvon', d: 'Ikki-uch tomoni berk, oldi ochiq bino. Kun bo‘yi quyosh nuriga to‘la.' },
        { e: '👵', t: 'Momo', d: 'Fe’li ko‘ylagining etagidan keng, mehribon, tanti ayol.' },
        { e: '🏠', t: 'Vatan', d: 'Ayvon — o‘zbekning ostonasi. «Vatan ostonadan boshlanadi».' },
      ],
    },
    {
      title: 'Momoning ayvoni',
      emoji: '🧵',
      steps: [
        { e: '🪡', t: 'Mehnat', d: 'Momo ayvonda nabiralariga chopon, ko‘rpa qaviydi.' },
        { e: '🍞', t: 'Hikmat', d: '«Xamirturush xamirni ko‘pchitganday, quyosh nuri ham paxtani shishiradi».' },
        { e: '🤲', t: 'Duo', d: 'Kichik yumush uchun ham: «Baraka top, savob ish qilding, bolam».' },
        { e: '🧺', t: 'Saxovat', d: 'Yuki og‘ir qo‘shniga nabiralarini yordamga yuboradi: «Hech narsa olib kelmanglar».' },
        { e: '🐦', t: 'Mehr', d: 'Qaldirg‘och in qursa ranjimaydi: «Shu qushga ham Vatan kerak».' },
      ],
    },
    {
      title: 'Ayvondagi hayot saboqlari',
      emoji: '📿',
      text: 'Bir qarashda oddiy nasihatdek tuyulgan bu gaplar zamirida ulkan tarbiya bor:',
      cards: [
        { e: '💧', t: 'Suvga tupurma', d: 'Suv — hayot manbai, uni e’zozla.' },
        { e: '🍞', t: 'Nonni uvol qilma', d: 'Non — rizq, mehnatning hosili.' },
        { e: '🌳', t: 'Daraxt shoxini sindirma', d: '«Joni og‘riydi» — tabiatga mehr.' },
        { e: '🐦', t: 'Qushlarga ozor berma', d: 'Har bir jonzot hayotga haqli.' },
        { e: '🍽️', t: 'Dasturxonga hadeb qo‘l cho‘zma', d: 'Mehmon oldida odob saqla.' },
      ],
      memo: { e: '👴', d: '«Qari bilganni pari bilmas». Keksalar — tajriba xazinasi.' },
    },
    {
      title: 'Yangi so‘zlar (2.19)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['tanti', 'yordamini ayamaydigan, mard, ko‘ngli va qo‘li ochiq'],
          ['tiynat', 'insonga xos xarakter, fe’l-atvor'],
          ['kayvoni', 'yoshi ulug‘, ko‘pni ko‘rgan'],
          ['qumg‘on', 'choy qaynatiladigan dastali, qopqoqli idish'],
          ['oftoba', 'yuz-qo‘l yuvish uchun uzun jo‘mrakli idish'],
          ['hamsoya', 'yonma-yon hovlida yashovchi qo‘shni'],
          ['jigarpora', 'eng yaqin, bir tug‘ishgan qarindosh'],
        ],
      },
    },
    {
      title: 'Oddiy gapdan badiiy gapga (2.20, 2.22)',
      emoji: '🎨',
      text: 'Muallif oddiy fikrni o‘xshatish va ko‘chma ma’noli so‘zlar bilan bezagan:',
      compare: {
        plain: true,
        labels: ['Oddiy gap', 'Matndagi badiiy shakli'],
        rows: [
          { bad: 'Momomning fe’li keng.', good: 'Fe’li ko‘ylagining etagidan keng momomning.', why: 'Mubolag‘a va o‘xshatish.' },
          { bad: 'Shoir juda hayajonli.', good: 'Qalbi olov shoir.', why: 'Qalb olovga o‘xshatilgan.' },
          { bad: 'Ayvon ustunlari mustahkam.', good: 'Arslon ustunlar — jasorat tiynati.', why: 'Ustun arslonga qiyoslangan.' },
          { bad: 'Yalpiz ko‘p o‘sgan.', good: 'Yalpizlar bodroqdek sochilib yotadi.', why: '-dek o‘xshatish qo‘shimchasi.' },
        ],
      },
    },
    {
      title: 'O‘xshatish qanday tuziladi?',
      emoji: '🪞',
      morph: {
        items: [
          { parts: [{ t: 'yalpiz', l: 'o‘xshatilayotgan', c: 'blue' }, { t: 'bodroq', l: 'o‘xshatish obrazi', c: 'rose' }, { t: '-dek', l: 'o‘xshatish vositasi', c: 'amber' }], eq: 'bodroqdek sochilgan' },
          { parts: [{ t: 'momo', l: 'o‘xshatilayotgan', c: 'blue' }, { t: 'quyosh', l: 'o‘xshatish obrazi', c: 'rose' }, { t: 'kabi', l: 'o‘xshatish vositasi', c: 'amber' }], eq: 'quyosh kabi iliq' },
        ],
      },
      memo: { d: 'O‘xshatish vositalari: -dek, -day, -simon, kabi, singari, go‘yo, xuddi, misoli.' },
    },
    {
      title: 'Munozara (2.23–2.24)',
      emoji: '🎙️',
      text: 'Mavzulardan birini tanlab, sinfda munozara o‘tkazing:',
      cards: [
        { e: '🍞', t: 'Nonni uvol qilmaslik' },
        { e: '👴', t: 'Kattalarga hurmat' },
        { e: '🌳', t: 'Jonivor va o‘simliklarga mehr' },
        { e: '🫖', t: 'Mehmondorchilik odobi' },
      ],
      steps: [
        { e: '1', t: 'Fikr', d: 'Aniq va qisqa ayting.' },
        { e: '2', t: 'Dalil', d: 'Voqea, maqol yoki matndan misol keltiring.' },
        { e: '3', t: 'Hurmat', d: 'Sinfdoshingiz fikrini bo‘lmang, oxirigacha tinglang.' },
      ],
    },
  ],

  /* ───────────── 5-dars. Sinonimlar ───────────── */
  sinonimlar: [
    {
      title: 'Ma’nodosh so‘zlar (sinonimlar)',
      emoji: '👯',
      text: '«Kunduz quyosh nuri bilan siylagan ayvonni tunda oy shu’lasi yoritadi.» Bu gapda nur va shu’la bir umumiy ma’noni bildiradi. Muallif bir so‘zni takrorlamaslik uchun sinonimdan foydalangan.',
      morph: {
        title: 'Matndan sinonimlar',
        items: [
          { parts: [{ t: 'nur', c: 'amber' }, { t: 'shu’la', c: 'amber' }, { t: 'ziyo', c: 'amber' }] },
          { parts: [{ t: 'quyosh', c: 'orange' }, { t: 'oftob', c: 'orange' }, { t: 'kun', c: 'orange' }] },
          { parts: [{ t: 'yurt', c: 'blue' }, { t: 'vatan', c: 'blue' }, { t: 'diyor', c: 'blue' }] },
          { parts: [{ t: 'xalq', c: 'firuza' }, { t: 'el', c: 'firuza' }, { t: 'ulus', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'So‘zlarning ma’no va shakl munosabati',
      emoji: '🗺️',
      rule: 'So‘zlar ma’no munosabatiga ko‘ra ma’nodosh (sinonim), zid ma’noli (antonim), shakl munosabatiga ko‘ra shakldosh (omonim) va talaffuzdosh (paronim) so‘zlarga bo‘linadi.',
      tree: {
        root: 'So‘zlar munosabati',
        branches: [
          { e: '👯', t: 'Sinonim', d: 'Ma’nosi yaqin.', ex: ['yurt — vatan — diyor'] },
          { e: '☯️', t: 'Antonim', d: 'Ma’nosi qarama-qarshi.', ex: ['katta — kichik', 'kun — tun'] },
          { e: '🎭', t: 'Omonim', d: 'Shakli bir, ma’nosi boshqa.', ex: ['ot (hayvon) — ot (ism)'] },
          { e: '👂', t: 'Paronim', d: 'Talaffuzi yaqin, ma’nosi boshqa.', ex: ['asr — asir', 'sher — she’r'] },
        ],
      },
    },
    {
      title: 'Sinonimlar bir xil emas!',
      emoji: '🌡️',
      text: 'Sinonimlar bir umumiy ma’noni ifodalovchi birliklardir.',
      rule: 'Ma’nodosh so‘zlar bir umumiy ma’noni bildirsa-da, ularning ma’no darajasi, ijobiy yoki salbiy bahoga egaligi, ma’lum uslubga xoslanishi bir-biridan farq qiladi.',
      tree: {
        root: 'Sinonimlar nimasi bilan farqlanadi?',
        branches: [
          { e: '📶', t: 'Ma’no darajasi', d: 'Kuchsizdan kuchliga.', ex: ['shamol → bo‘ron', 'yomg‘ir → jala', 'kulmoq → qahqaha urmoq'] },
          { e: '➕➖', t: 'Baho', d: 'Ijobiy yoki salbiy.', ex: ['yuz — chehra (ijobiy)', 'bashara (salbiy)'] },
          { e: '🎭', t: 'Uslub', d: 'Qaysi nutqqa mos.', ex: ['ado etmoq (badiiy)', 'do‘ndirmoq (so‘zlashuv)'] },
        ],
      },
    },
    {
      title: '«Bajarmoq» qatori',
      emoji: '🎚️',
      text: 'Darslikdagi sinonimlar qatori: bajarmoq, bitirmoq, ado etmoq, o‘rinlatmoq, do‘ndirmoq, bajo qilmoq.',
      sents: {
        items: [
          { s: 'Topshiriqni o‘z vaqtida {bajardim|betaraf}.' },
          { s: 'Farzandlik burchini {ado etdi|badiiy}.' },
          { s: 'Ustozning amrini {bajo keltirdi|badiiy}.' },
          { s: 'Ishni rosa {do‘ndiribsan|so‘zlashuv}-ku!' },
          { s: 'Uyni ta’mirlashni ertaga {bitiramiz|betaraf}.' },
        ],
      },
      memo: { d: 'Rasmiy xatda «do‘ndirmoq», do‘stona suhbatda «bajo keltirmoq» g‘alati eshitiladi. Sinonimni vaziyatga qarab tanlang.' },
    },
    {
      title: 'Qo‘shimchalarda ham ma’nodoshlik',
      emoji: '🧩',
      text: 'Faqat so‘zlar emas, qo‘shimchalar ham ma’nodosh bo‘ladi:',
      morph: {
        items: [
          { parts: [{ t: 'shira' }, { t: 'li', c: 'rose' }], eq: 'shira + dor = shirador' },
          { parts: [{ t: 'itoat' }, { t: 'li', c: 'rose' }], eq: 'itoat + kor = itoatkor' },
          { parts: [{ t: 'be', c: 'violet' }, { t: 'hayo' }], eq: 'hayo + siz = hayosiz' },
          { parts: [{ t: 'o‘rin' }, { t: 'siz', c: 'rose' }], eq: 'no + o‘rin = noo‘rin' },
          { parts: [{ t: 'adabiyot' }, { t: 'chi', c: 'rose' }], eq: 'adabiyot + shunos = adabiyotshunos' },
        ],
      },
    },
    {
      title: 'Qo‘shimchani almashtiramiz (2.31)',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['So‘z', 'Ma’nodosh qo‘shimcha bilan'],
        rows: [
          { bad: 'suvli', good: 'sersuv' },
          { bad: 'hunarli', good: 'hunarmand' },
          { bad: 'savlatli', good: 'savlatdor' },
          { bad: 'aravachi', good: 'aravakash' },
          { bad: 'tilchi', good: 'tilshunos' },
          { bad: 'xabardor', good: 'boxabar' },
          { bad: 'fikrdosh', good: 'hamfikr' },
          { bad: 'g‘allachi', good: 'g‘allakor' },
          { bad: 'unumli', good: 'serunum' },
          { bad: 'guldor', good: 'gulli' },
        ],
      },
    },
    {
      title: 'Betaraf va rasmiy sinonimlar (2.28)',
      emoji: '🎩',
      compare: {
        plain: true,
        labels: ['Betaraf', 'Rasmiy / badiiy'],
        rows: [
          { bad: 'yemoq', good: 'iste’mol qilmoq, tanovul qilmoq' },
          { bad: 'kasal bo‘lmoq', good: 'tobi qochmoq, xastalanmoq' },
          { bad: 'kelmoq', good: 'tashrif buyurmoq, qadam ranjida qilmoq' },
          { bad: 'o‘lmoq', good: 'vafot etmoq, olamdan o‘tmoq' },
        ],
      },
      memo: { e: '🕊️', d: 'Qo‘pol yoki og‘ir eshitiladigan so‘z o‘rniga yumshoq sinonim ishlatish nutq madaniyatining belgisi.' },
    },
    {
      title: 'Bir so‘z bilan ayting (2.27, 2.29)',
      emoji: '🎯',
      morph: {
        items: [
          { parts: [{ t: 'kuchli shamol', c: 'slate' }], eq: 'bo‘ron' },
          { parts: [{ t: 'kuchli yomg‘ir', c: 'slate' }], eq: 'jala' },
          { parts: [{ t: 'qisqa vaqt', c: 'slate' }], eq: 'lahza' },
          { parts: [{ t: 'kitob o‘qimoq', c: 'slate' }], eq: 'mutolaa qilmoq' },
          { parts: [{ t: 'kunchiqar tomon', c: 'slate' }], eq: 'sharq' },
          { parts: [{ t: 'mashaqqatli, azobli', c: 'slate' }], eq: 'og‘ir (turmush)' },
          { parts: [{ t: 'himmatli, saxovatli', c: 'slate' }], eq: 'tanti' },
        ],
      },
    },
    {
      title: 'Sinonim nutqni boyitadi',
      emoji: '✨',
      rule: 'Sinonimlardan foydalanish nutqning rang-barangligini ta’minlashga, ta’sirchanligini oshirishga, tilning ifoda imkoniyatlarini namoyon etishga yordam beradi.',
      compare: {
        labels: ['Takror — zerikarli', 'Sinonim — jonli'],
        rows: [
          { bad: 'Muallim ilm beradi. Muallim yo‘l ko‘rsatadi. Muallimni hurmat qil.', good: 'Muallim ilm beradi. Ustoz yo‘l ko‘rsatadi. Murabbiyingni hurmat qil.' },
          { bad: 'U chiroyli gapirdi, chiroyli yozdi.', good: 'U go‘zal gapirdi, nafis yozdi.' },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Afisha ───────────── */
  afisha: [
    {
      title: 'Afisha: «Shahrim — faxrim»',
      emoji: '🪧',
      text: 'Afisha — biror joy, tadbir yoki xizmat haqida diqqatni tortadigan qisqa ma’lumot va tasvirlardan iborat e’lon. Uning maqsadi — o‘qiganni qiziqtirish va harakatga chorlash.',
      art: 'registon',
      cards: [
        { e: '📣', t: 'Sarlavha', d: 'Qisqa, ta’sirchan, esda qoladigan.' },
        { e: '🖼️', t: 'Rasm va ramz', d: 'Bir qarashda nima haqida ekani bilinadi.' },
        { e: '⭐', t: 'Eng qiziq ma’lumot', d: 'Faqat eng muhimi — ortiqchasi yo‘q.' },
        { e: '👉', t: 'Chorlov', d: '«Tashrif buyuring!», «Guvohi bo‘ling!»' },
      ],
    },
    {
      title: 'Samarqand afishasi (2.33)',
      emoji: '🕌',
      text: 'Samarqand — Buyuk ipak yo‘li chorrahasida qad rostlagan, Sharqning qadimiy va abadiy durdonasi.',
      cards: [
        { e: '🏛️', t: 'Registon maydoni', d: 'Ulug‘bek, Sherdor va Tillakori madrasalari, koshinkor bezaklar.' },
        { e: '🕌', t: 'Bibixonim masjidi', d: 'Amir Temurning muhabbati va salobati ramzi.' },
        { e: '💠', t: 'Shohi Zinda', d: 'Turfa koshinlar bilan bezatilgan maqbaralar majmuasi.' },
        { e: '👑', t: 'Go‘ri Amir', d: 'Sohibqiron va uning avlodlari orom topgan joy.' },
      ],
      memo: { e: '👉', t: 'Chorlov jumlasi', d: '«Bu yerga tashrif buyurib, ming yillik madaniyatning guvohiga aylaning!»' },
    },
    {
      title: 'Afishaning tili',
      emoji: '🗣️',
      text: 'Afishada so‘zlar ataylab ta’sirli tanlanadi. Belgilangan ifodalarga e’tibor bering:',
      sents: {
        items: [
          { s: 'Samarqand — Sharqning {qadimiy va abadiy durdonasi|obrazli ifoda}.' },
          { s: 'Registon o‘ziga xos ansambli bilan {qalbingizni rom etadi|murojaat}.' },
          { s: 'Ulkan gumbazlar {sizni hayratga soladi|murojaat}.' },
          { s: 'Uning har bir toshi buyuk tarixdan {so‘zlaydi|jonlantirish}.' },
          { s: 'Ming yillik madaniyatning {guvohiga aylaning!|chorlov}' },
        ],
      },
    },
    {
      title: 'Afishaga qaysi ma’lumot mos? (2.34)',
      emoji: '⚖️',
      compare: {
        labels: ['Afishaga mos emas', 'Afishaga mos'],
        rows: [
          { bad: 'Dengiz sathidan 695 m balandlikda.', good: 'UNESCO umumjahon merosi ro‘yxatiga kiritilgan.' },
          { bad: 'Temir yo‘llar va trakt yo‘nalishlari.', good: 'Go‘ri Amir — XV asr me’morchiligining nodir namunasi.' },
          { bad: 'Shovdor, Bog‘ishamol ariqlaridan suv oladi.', good: 'Siyob bozori — Markaziy Osiyodagi eng qadimiy savdo markazlaridan.' },
          { bad: 'Maydoni 120 km², iyuldagi o‘rtacha harorat.', good: 'Ulug‘bek rasadxonasi — noyob obida.' },
        ],
      },
      memo: { d: 'Afisha — ma’lumotnoma emas. Sayyohni qiziqtiradigan narsa qoladi, quruq statistika chiqariladi.' },
    },
    {
      title: 'Ramz (logotip) talablari (2.35–2.36)',
      emoji: '🔰',
      text: 'Ramz shaharning tarixi va o‘ziga xosligini bir qarashda eslatishi kerak. Muhimlik tartibida (taxminiy):',
      steps: [
        { e: '1', t: 'Esda qolarli va sodda', d: 'O‘ta murakkab bo‘lmasin.' },
        { e: '2', t: 'Joyga aloqador', d: 'Tanlangan joy yoki faoliyatni eslatsin.' },
        { e: '3', t: 'Qadriyatni ifodalasin', d: 'Brendning vazifasi va ustunligini ko‘rsatsin.' },
        { e: '4', t: 'Boshqalardan farqli', d: 'Raqobatchilarnikiga o‘xshamasin.' },
        { e: '5', t: 'Zamonaviy dizayn', d: 'Iste’molchi didiga mos bo‘lsin.' },
      ],
    },
    {
      title: 'Diqqatni tortuvchi vositalar (2.37)',
      emoji: '🧲',
      tree: {
        root: 'Afisha diqqatni qanday tortadi?',
        branches: [
          { e: '📣', t: 'Sarlavha', ex: ['«Shahrim — faxrim»'] },
          { e: '🎨', t: 'Obrazli ifoda', ex: ['abadiy durdona'] },
          { e: '👤', t: 'Siz deb murojaat', ex: ['qalbingizni rom etadi'] },
          { e: '❗', t: 'Undov va chorlov', ex: ['guvohiga aylaning!'] },
          { e: '🖼️', t: 'Rasm va ramz', ex: ['obidalar tasviri'] },
        ],
      },
    },
  ],

  /* ───────────── 7-dars. Afisha tayyorlash va taqdim etish ───────────── */
  'afisha-taqdimot': [
    {
      title: 'Afisha tayyorlaymiz (2.38)',
      emoji: '🛠️',
      text: 'O‘zingiz yashayotgan hudud va undagi diqqatga sazovor joylar haqida afisha tayyorlang.',
      steps: [
        { e: '🖼️', t: 'Rasm', d: 'Hududdagi diqqatga sazovor joylar rasmini kiriting.' },
        { e: '🔰', t: 'Ramz', d: 'Hududingiz uchun maxsus logotip o‘ylab toping.' },
        { e: '📝', t: 'Ma’lumot', d: 'Eng muhim, qiziqarli faktlarni yozing.' },
        { e: '👉', t: 'Chorlov', d: 'Undov mazmunidagi jumla bilan yakunlang.' },
      ],
    },
    {
      title: 'Afisha rejasi (namuna)',
      emoji: '🗒️',
      morph: {
        items: [
          { parts: [{ t: 'Sarlavha', l: '«Mening tumanim — g‘ururim»', c: 'blue' }, { t: 'Kirish', l: 'bir obrazli gap', c: 'rose' }, { t: '3–4 joy', l: 'qisqa tavsif', c: 'firuza' }, { t: 'Ramz', l: 'sodda logotip', c: 'amber' }, { t: 'Chorlov', l: '«Keling, ko‘ring!»', c: 'violet' }] },
        ],
      },
      sents: {
        title: 'Chorlov jumlalari namunalari',
        items: [
          { s: '{Keling, ko‘ring, hayratlaning!|chorlov}' },
          { s: 'Qadimiy shahar sizni {kutmoqda!|chorlov}' },
          { s: 'Bir marta ko‘rgan — {bir umr unutmaydi!|chorlov}' },
        ],
      },
    },
    {
      title: 'Taqdimot qoidalari (2.40)',
      emoji: '🎤',
      steps: [
        { e: '🎯', t: 'Maqsad', d: 'Taqdimotni yaratishdan maqsadingizni ayting.' },
        { e: '🔍', t: 'Izchillik', d: 'Har bir detalni tartib bilan izohlang.' },
        { e: '🎵', t: 'Ohang', d: 'Mavzuga mos ovoz va intonatsiya.' },
        { e: '🗣️', t: 'Talaffuz', d: 'Adabiy talaffuz me’yorlariga amal qiling.' },
        { e: '🧍', t: 'Tana tili', d: 'Ko‘z bilan aloqa, yuz ifodasi, imo-ishora, gavdani tik tutish.' },
      ],
    },
    {
      title: 'Tana tili',
      emoji: '🧍',
      compare: {
        labels: ['Bunday qilmang', 'Bunday qiling'],
        rows: [
          { bad: 'Faqat qog‘ozga qarab o‘qish', good: 'Tinglovchilarga qarab gapirish' },
          { bad: 'Qo‘lni cho‘ntakka solish, chayqalish', good: 'Tik va erkin turish' },
          { bad: 'Doskaga orqa o‘girib gapirish', good: 'Yonboshlab turib, afishani ko‘rsatish' },
          { bad: 'Juda tez va past ovozda', good: 'Aniq, tushunarli, mavzuga mos ohangda' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari (2.41)',
      emoji: '📏',
      text: 'Sinfdoshingizning afishasi va nutqini baholang. Har bir mezon — 10 ball, jami 80 ball.',
      facts: [
        { n: '10', l: 'Mavzuni to‘g‘ri tushunish' },
        { n: '10', l: 'Fikrni dalil bilan asoslash' },
        { n: '10', l: 'Adabiy talaffuz' },
        { n: '10', l: 'Ma’lumotning muhimligi' },
        { n: '10', l: 'Tana tili' },
        { n: '10', l: 'Mavzuga mos ohang' },
        { n: '10', l: 'Logotip va uning talabga mosligi' },
        { n: '10', l: 'Diqqatni tortuvchi jumlalar' },
      ],
    },
  ],

  /* ───────────── 8-dars. So‘zlarni ko‘chirish. Navoiy ───────────── */
  'kochirish-navoiy': [
    {
      title: 'So‘zlarni ko‘chirish qoidalari',
      emoji: '↩️',
      text: 'Satrga sig‘magan so‘z keyingi satrga bo‘g‘inlab ko‘chiriladi. Lekin har qanday bo‘linish to‘g‘ri emas!',
      steps: [
        { e: '1', t: 'Bo‘g‘in bo‘yicha', d: 'ki-tob, mad-ra-sa, o‘quv-chi.' },
        { e: '2', t: 'Bitta harf qolmaydi', d: 'Satr oxirida ham, boshida ham bitta harf qoldirilmaydi: a-badiy ✗, imora-t ✗.' },
        { e: '3', t: 'Tutuq belgisi oldingi harf bilan', d: 'va’-da, mash’-al, e’-zoz.' },
        { e: '4', t: 'Harf birikmalari bo‘linmaydi', d: 'o‘, g‘, sh, ch, ng: mash’-al, o‘quv-chi.' },
        { e: '5', t: 'Qo‘shimcha ham bo‘g‘in bo‘yicha', d: 'ozod-lik, uzum-lar.' },
      ],
    },
    {
      title: 'Ko‘chirish namunalari (2.42)',
      emoji: '✂️',
      morph: {
        items: [
          { parts: [{ t: 'va’-', c: 'blue' }, { t: 'da', c: 'firuza' }] },
          { parts: [{ t: 'mas’-', c: 'blue' }, { t: 'ul', c: 'firuza' }] },
          { parts: [{ t: 'ma’-', c: 'blue' }, { t: 'ruza', c: 'firuza' }] },
          { parts: [{ t: 'dia-', c: 'blue' }, { t: 'gramma', c: 'firuza' }] },
          { parts: [{ t: 'mono-', c: 'blue' }, { t: 'grafiya', c: 'firuza' }] },
          { parts: [{ t: 'trak-', c: 'blue' }, { t: 'tor', c: 'firuza' }] },
          { parts: [{ t: 'ozod-', c: 'blue' }, { t: 'lik', c: 'firuza' }] },
        ],
      },
      memo: { d: 'Qo‘sh undoshli so‘zlar ikki undosh o‘rtasidan bo‘linadi: gram-ma, tele-gram-ma, mo-ti-vat-si-ya.' },
    },
    {
      title: 'Qaysi biri to‘g‘ri? (2.43)',
      emoji: '🔍',
      compare: {
        rows: [
          { bad: 'a-badiy, abad-iy', good: 'aba-diy', why: 'Bitta harf qolmasin; bo‘g‘in: a-ba-diy.' },
          { bad: 'o-limdan, olimda-n', good: 'olim-dan' },
          { bad: 'mudofa-a, mudof-aa', good: 'mu-dofaa' },
          { bad: 'matba-a, ma-tbaa', good: 'mat-baa' },
          { bad: 'o‘-quvchi, o‘q-uvchi', good: 'o‘quv-chi' },
          { bad: 'silindr-ik, silind-rik', good: 'silin-drik' },
          { bad: 'i-morat, imora-t', good: 'imo-rat' },
        ],
      },
    },
    {
      title: 'Audiomatn: insonparvarlik',
      emoji: '🎧',
      audio: A8['kochirish-navoiy'],
      text: '«Insonlarning dard-u tashvishlarini o‘ylab yashash — odamiylikning eng oliy mezoni». Audiomatnda Alisher Navoiyning «Hayrat ul-abror» asaridagi komil inson va insonparvarlik g‘oyalari haqida so‘z boradi.',
      cards: [
        { e: '❤️', t: 'Insonparvarlik', d: 'Odamlarning dardini o‘z dardidek his qilish.' },
        { e: '👨‍👩‍👦', t: 'Ota-onaga munosabat', d: 'Insonning iymoni, o‘zligi va axloqiy go‘zalligi shu yerda ko‘rinadi.' },
        { e: '📚', t: 'Ilm', d: 'Boylik yoki amal ilinjida ilm o‘rganish — gumrohlik.' },
      ],
    },
    {
      title: 'Audiomatndagi so‘zlar (2.47)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['tamaddun', 'madaniyat'],
          ['muazzam', 'azim, ulkan, ulug‘vor'],
          ['xalqchil', 'xalq ruhi va madaniyatiga mos'],
          ['maxluqot', 'maxluqlar, jonivorlar'],
          ['shafoat', 'martabasi yuqori kishining qiynalganlarga homiyligi'],
          ['gumrohlik', 'yo‘ldan ozish, adashganlik'],
          ['g‘aflat', 'hushyorlik butunlay yo‘qolgan holat'],
          ['aforizm', 'hikmatli so‘z'],
          ['munavvar', 'nurga to‘la, ravshan, yorqin'],
        ],
      },
    },
    {
      title: 'Navoiy baytlari — fikrning dalili (2.49)',
      emoji: '📜',
      poem: {
        lines: ['Kimki ulug‘roq — anga xizmat kerak,', 'Ulki kichikroq — anga shafqat kerak.', '', 'Boshni fido ayla ato qoshig‘a,', 'Jismni qil sadqa ano boshig‘a.', '', 'Demonkim ko‘ngli pok-u ham ko‘zi pok,', 'Tili pok-u so‘zi pok-u o‘zi pok.'],
        author: 'Alisher Navoiy, «Hayrat ul-abror»',
      },
      sents: {
        title: 'Namuna gaplar',
        items: [
          { s: 'Shoir {kattaga xizmat, kichikka shafqat|mazmun} qilishni o‘rgatadi.' },
          { s: 'Shoirning ushbu misralarida inson {ota-onasiga mehribonlik bilan xizmat qilishi|mazmun} kerakligi ta’kidlangan.' },
          { s: 'Navoiy nazdida komil inson — {ko‘ngli, tili, so‘zi pok|mazmun} inson.' },
        ],
      },
    },
    {
      title: 'Do‘stlik haqida (2.52)',
      emoji: '🤝',
      poem: {
        lines: ['Olam ahli, bilingizkim, ish emas dushmanlig‘,', 'Yor o‘lung bir-biringizgakim, erur yorlig‘ ish.', '', 'Bas, kishiga umr xushi yor emish,', 'Umr degan yori vafodor emish.'],
        author: 'Alisher Navoiy',
      },
      memo: [
        { t: 'Lug‘at', d: 'yorlig‘ ish — mehr bog‘lash, qo‘llab-quvvatlanadigan ish; xush — yaxshi odat.' },
        { e: '✍️', t: 'Matn rejasi', d: 'Do‘st kim? → Do‘stlik nimada sinaladi? → Navoiy baytidan dalil → O‘z hayotimdan misol → Xulosa.' },
      ],
    },
    {
      title: 'Til sandig‘i: «Ertakning o‘tmishi»',
      emoji: '🧳',
      text: 'Eshqobil Shukur «ertak» so‘zining kelib chiqishini tushuntiradi:',
      steps: [
        { e: '🏺', t: 'ert', d: 'Qadimgi tilimizda «o‘tmish, kechmish» degan ma’noni bildirgan.' },
        { e: '📖', t: 'ertak', d: 'O‘tmish haqida og‘izdan og‘izga o‘tib kelgan hikoya.' },
        { e: '🌅', t: 'erta', d: '«Avval, oldin» ma’nosi: erta bahor — bahorning boshi.' },
      ],
      memo: { d: 'Shuning uchun ertaklar ko‘pincha «Bor ekan-da, yo‘q ekan, avval o‘tgan zamonda...» deb boshlanadi. Maqol: «Ekinni erta ekkan hosilini erta o‘rar».' },
    },
  ],
};
