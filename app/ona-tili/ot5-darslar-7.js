/* 5-sinf Ona tili — 61–70-darslar (darslik: «Ona tili 5», 1-qism 136–140-betlar; 2-qism 3–21-betlar).
   Zamonaviy mualliflar (Y. Odilov, M. Usmonova) matnlari bayon qilingan, har darsda ko‘pi bilan bitta qisqa iqtibos. «Alla» — xalq og‘zaki ijodi.
   Imlo: 5-sinf darsligi bo‘yicha (q + ga → -qa: quduqqa; g‘ + ga o‘zgarmaydi: tog‘ga). reveal/vs/mission va musobaqa ruhidagi topshiriqlar yo‘q. */

export const OT5_D7 = {
  /* ───────────── 61-dars. Rasm asosida og‘zaki hikoya ───────────── */
  'ot5-61': [
    {
      title: 'Rasmlar asosida hikoya',
      emoji: '🖼️',
      text: 'Darslikdagi rasmlar asosida og‘zaki hikoya tuzing (1-qism, 136-bet). Qahramonga ism tanlang, voqea lavhalar ketma-ketligi bo‘yicha rivojlansin. Rasm va hikoyaga nom bering.',
    },
    {
      title: 'Hikoya rejasi',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Qahramon', d: 'Ismi, yoshi, qiyofasi, fe’l-atvori.' },
        { e: '2', t: 'Boshlanish', d: 'Voqea qayerda, qachon boshlanadi?' },
        { e: '3', t: 'Rivoj', d: 'Har bir rasmda nima sodir bo‘ladi?' },
        { e: '4', t: 'Yakun', d: 'Voqea qanday tugaydi, qanday xulosa chiqadi?' },
      ],
      memo: { e: '💡', t: 'Eslatma', d: 'Hikoyada turli zamondagi fe’llar, sinonim va antonimlardan foydalaning.' },
    },
    {
      title: 'Rasmni nomlash',
      emoji: '🏷️',
      cards: [
        { e: '🔎', t: 'Mazmunga qarab', d: 'rasmda nima tasvirlangan bo‘lsa, shuni ifodalang' },
        { e: '🎨', t: 'Kayfiyatga qarab', d: 'quvnoq, g‘amgin, hayratli nom' },
        { e: '❓', t: 'Savol shaklida', d: 'o‘quvchini qiziqtiruvchi nom' },
      ],
      memo: { e: '👥', t: 'Sinfda', d: 'Nega shunday nom qo‘yganingizni izohlang.' },
    },
    {
      title: 'Mustaqil o‘qish: «Milliy oshxonaga sayohat»',
      emoji: '🍲',
      text: 'Yorqinjon Odilov matnida taom nomlarining kelib chiqishi tushuntiriladi.',
      table: {
        head: ['Taom', 'So‘z tarixi'],
        rows: [
          ['osh', 'avval har qanday pishirilgan yegulik, suyuq ovqat ham («Oshing halol bo‘lsa, ko‘chada ich»)'],
          ['mastava', 'tojikcha most (qatiq) + ob (suv)'],
          ['do‘lma', 'to‘l- + -ma (to‘ldirilgan); qovurma, dimlama, suzma kabi'],
          ['shashlik', 'asli «shishlik» (shish — six); turkiy so‘z'],
          ['kabob', 'forscha — «qovurilgan go‘sht»'],
          ['manti', 'xitoycha man (xamir) + ti (go‘sht)'],
        ],
      },
    },
    {
      title: '-ma qo‘shimchali taom nomlari',
      emoji: '🥘',
      morph: {
        items: [
          { parts: [{ t: 'qovur', l: 'fe’l', c: 'blue' }, { t: 'ma', l: 'taom nomi', c: 'orange' }], d: 'qovurma' },
          { parts: [{ t: 'diml', l: 'fe’l (dimlamoq)', c: 'blue' }, { t: 'ama', l: 'taom nomi', c: 'orange' }], d: 'dimlama' },
          { parts: [{ t: 'suz', l: 'fe’l', c: 'blue' }, { t: 'ma', l: 'taom nomi', c: 'orange' }], d: 'suzma' },
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Bosma, siltama, damlama ham shu yo‘l bilan yasalgan.' },
    },
  ],

  /* ───────────── 62-dars. Bob yuzasidan takrorlash ───────────── */
  'ot5-62': [
    {
      title: '«So‘zlar tilsimi» bobini takrorlaymiz',
      emoji: '🔁',
      cards: [
        { e: '👤', t: 'Atoqli otlar', d: 'ism, familiya, otaism imlosi' },
        { e: '🔤', t: 'Undoshlar', d: 'G va K, D va T imlosi' },
        { e: '📚', t: 'Lug‘atlar', d: 'izohli, imlo, etimologik…' },
        { e: '🔀', t: 'Shakldosh so‘zlar', d: 'karam, palla, to‘r' },
        { e: '🌠', t: 'Istak gap', d: 'istak + -sa' },
        { e: '🗺️', t: 'Joy nomlari', d: 'kelib chiqishi va imlosi' },
      ],
    },
    {
      title: 'G‘aliz jumlalarni tuzatamiz',
      emoji: '🧹',
      compare: {
        labels: ['G‘aliz', 'Ravon'],
        rows: [
          { bad: 'Ovqatlar tayyor bo‘ldilar, suzaveraymi?', good: 'Ovqat tayyor bo‘ldi, suzaveraymi?', why: 'Jonsiz narsaga -lar hurmat ma’nosida qo‘shilmaydi.' },
          { bad: 'U asta va sekin harakat qilardi.', good: 'U asta harakat qilardi.', why: 'Asta va sekin — bir ma’noda.' },
          { bad: 'Taxminimcha, siz bu o‘yinda aniq g‘alaba qozonasiz.', good: 'Taxminimcha, siz bu o‘yinda g‘alaba qozonasiz.', why: '«Taxmin» va «aniq» bir-biriga zid.' },
          { bad: 'Ahmadjon bilan 2019-yilda ilk bor tanishganmiz.', good: 'Ahmadjon bilan 2019-yilda tanishganmiz.', why: 'Tanishuv bir marta bo‘ladi — «ilk bor» ortiqcha.' },
        ],
      },
    },
    {
      title: 'D, T, G, K — qaysi biri?',
      emoji: '🧩',
      table: {
        head: ['Topshiriq', 'Javob', 'Topshiriq', 'Javob'],
        rows: [
          ['ijo…kor', 'ijodkor', 'ijoba…', 'ijobat'],
          ['ta…qiqot', 'tadqiqot', 'matona…', 'matonat'],
          ['oma…', 'omad', 'hayvono…', 'hayvonot'],
          ['ket…ik', 'ketdik', 'idro…im', 'idrokim'],
          ['go‘sht…an', 'go‘shtdan', 'loqay…', 'loqayd'],
        ],
      },
    },
    {
      title: 'Bobdagi so‘zlarni eslaymiz',
      emoji: '✏️',
      table: {
        head: ['Izoh', 'So‘z'],
        rows: [
          ['«Tegirmon» ma’nosidagi tojikcha so‘z', 'osiyo'],
          ['Sigirning bir yoshga to‘lgan bolasi', 'tana'],
          ['Otning erkagi', 'ayg‘ir'],
          ['Ona ot', 'biya'],
          ['Aslida «qish» ma’nosidagi so‘z', 'zimiston'],
          ['«Daryo» ma’nosidagi arabcha so‘z', 'nahr'],
          ['Mushukning bolasi', 'xumpar'],
          ['«Baxtli» ma’nosidagi ism', 'Komron'],
        ],
      },
    },
    {
      title: 'Yangi so‘zlarim',
      emoji: '📒',
      text: 'Bobda o‘rgangan yangi so‘zlaringizni alifbo tartibida yozing va har biriga qisqa izoh bering.',
      examples: ['adash — ismi bir xil kishi', 'anhor — katta ariq', 'toponim — joy nomi'],
    },
  ],

  /* ───────────── 63-dars. 2-CHSB ───────────── */
  'ot5-63': [
    {
      title: '2-CHSB (40 ball)',
      emoji: '🏁',
      text: '2-chorak bo‘yicha summativ baholash: «Til va dil» va «So‘zlar tilsimi» boblari.',
      facts: [
        { n: '40', l: 'ball — jami' },
        { n: '20', l: 'ball — 10 ta test' },
        { n: '10', l: 'ball — 5 ta topshiriq' },
        { n: '10', l: 'ball — ijodiy ish' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Darslikda faqat ish turi va 40 ball berilgan. Savol va topshiriqlarni o‘zimiz tuzdik.' },
    },
    {
      title: '1-qism. Test (har biri 2 ball)',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Javob'],
        rows: [
          ['1', 'Atoqli otlar qanday harf bilan yoziladi?', 'bosh harf'],
          ['2', '«Ergash» ismidan familiya?', 'Ergashev'],
          ['3', '«etik + ga» qanday yoziladi?', 'etikka'],
          ['4', '«Farhod» so‘zidagi oxirgi harf qanday aytiladi?', '[t], lekin d yoziladi'],
          ['5', 'So‘zning kelib chiqishi qaysi lug‘atda beriladi?', 'etimologik'],
          ['6', 'Yozilishi bir xil, ma’nosi boshqa so‘zlar?', 'shakldosh (omonim)'],
          ['7', 'Istak gap kesimi qaysi qo‘shimchani oladi?', '-sa'],
          ['8', '«Toponim» nima?', 'joy nomi'],
          ['9', '«Norin daryosi»da «daryosi» qanday yoziladi?', 'kichik harf bilan'],
          ['10', '«Ilm — baxt kaliti» qayerda yozilsa epigraf bo‘ladi?', 'sarlavhadan keyin, o‘ngda'],
        ],
      },
    },
    {
      title: '2-qism. Topshiriqlar (har biri 2 ball)',
      emoji: '📄',
      table: {
        head: ['Topshiriq', 'Ball'],
        rows: [
          ['«Bekzot, Xilola, Murot» ismlarini to‘g‘ri yozing.', '2'],
          ['«varrak + im», «idrok + ing» birikmalarini yozing.', '2'],
          ['«palla» so‘zining ikki ma’nosida gap tuzing.', '2'],
          ['«Ukam o‘qimaydi» gapini istak gapga aylantiring.', '2'],
          ['«yangi yer shahri», «Turkiya respublikasi»ni to‘g‘ri yozing.', '2'],
        ],
      },
    },
    {
      title: '3-qism. Ijodiy ish (10 ball)',
      emoji: '✍️',
      text: 'Mavzulardan birini tanlab, 7–8 gapli matn yozing. Matnda kamida bitta istak gap va bitta joy nomi bo‘lsin.',
      list: ['Ismim siri', 'Mening qishlog‘im (shahrim) nomi', 'Sevimli taomim'],
    },
    {
      title: 'Javoblar va mezon (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Javob / mezon'],
        rows: [
          { bad: 'Ismlar', good: 'Bekzod, Hilola, Murod' },
          { bad: 'K + egalik', good: 'varragim, idroking' },
          { bad: 'Istak gap', good: 'Qani edi ukam o‘qisa.' },
          { bad: 'Joy nomlari', good: 'Yangiyer shahri, Turkiya Respublikasi' },
          { bad: 'Ijodiy ish', good: 'mavzu 3, istak gap va joy nomi 2, tuzilish 2, imlo 3' },
        ],
      },
      memo: { e: '⚖️', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Ball taqsimoti tavsiya sifatida berilgan.' },
    },
  ],

  /* ───────────── 64-dars. CHSB tahlili ───────────── */
  'ot5-64': [
    {
      title: '2-CHSB tahlili',
      emoji: '🔍',
      text: 'Natijalarni birgalikda ko‘rib chiqamiz: qaysi qoidalar yaxshi o‘zlashtirilgan, qaysilarini yana mashq qilish kerak?',
      memo: { e: '📌', t: 'Ustozga', d: 'Quyidagi xatolar namunaviy. O‘quvchilar ishidan olingan haqiqiy xatolarni (ismlarsiz) qo‘shing.' },
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Ergashov', good: 'Ergashev', why: 'sh dan keyin -ev qo‘shiladi.' },
          { bad: 'varrakim', good: 'varragim', why: 'Egalik qo‘shilganda k → g.' },
          { bad: 'Farhot', good: 'Farhod', why: '[t] aytilsa ham d yoziladi.' },
          { bad: 'Norin Daryosi', good: 'Norin daryosi', why: 'daryosi, shahri — kichik harf bilan.' },
          { bad: 'Ukam o‘qisin.', good: 'Qani edi ukam o‘qisa.', why: 'Istak gapda -sa bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Qoidalarni eslaymiz',
      emoji: '📌',
      table: {
        head: ['Mavzu', 'Qisqa qoida'],
        rows: [
          ['Familiya', '-ov; sh/ch dan keyin -ev; unlidan keyin -yev'],
          ['K + ga', '-ka: etikka'],
          ['K + egalik', 'k → g: varragim (ayrimlarida saqlanadi: idroking)'],
          ['D [t]', 'doim d: mard, Farhod'],
          ['Istak gap', 'istak mazmuni + -sa, oxirida nuqta'],
          ['Joy nomi', 'viloyati, daryosi — kichik; Respublikasi — bosh harf'],
        ],
      },
    },
    {
      title: 'Ijodiy ishdagi kamchiliklar',
      emoji: '🧠',
      compare: {
        labels: ['Kamchilik', 'Yaxshilangan'],
        rows: [
          { bad: 'Ismimni bobom qo‘ygan. Ismim chiroyli. Ismim yaxshi.', good: 'Ismimni bobom qo‘ygan, u «baxtli» degan ma’noni anglatadi.', why: 'Takrordan qoching, mazmun qo‘shing.' },
          { bad: 'Men qishloqda yashayman.', good: 'Men Toshkent viloyatidagi Bo‘stonliq tumanida yashayman.', why: 'Joy nomini aniq va to‘g‘ri yozing.' },
        ],
      },
    },
    {
      title: 'Mustahkamlash',
      emoji: '🔁',
      text: 'O‘z ishingizdagi ikkita xatoni toping, to‘g‘rilang va qaysi qoidaga tegishli ekanini ayting.',
      memo: { e: '👥', t: 'Sinfda', d: 'Partadoshingiz bilan xatolar xaritasini tuzing: imlo, tinish belgisi, gap turi, uslub.' },
    },
  ],

  /* ───────────── 65-dars. «Sehrli so‘zlar» ───────────── */
  'ot5-65': [
    {
      title: 'Milliy qadriyatlar',
      emoji: '🤝',
      text: 'Yangi bob boshlandi. Hashar, bemor holidan xabar olish, qo‘shnilarga taom ulashish — qanday urf-odatlar? Bunday paytda qanday so‘zlarni ishlatamiz?',
      memo: { e: '✨', t: 'Sehrli so‘zlar', d: 'Salom, rahmat, iltimos, kechirasiz, xayrli kun, hormang — odamlar ko‘nglini ochadigan so‘zlar.' },
    },
    {
      title: 'Uch vaziyat — uch odob',
      emoji: '💬',
      table: {
        head: ['Vaziyat', 'Odobni ko‘rsatuvchi gap'],
        rows: [
          ['bemorni ko‘rgani borish', 'Hali ko‘rasiz, tez orada dardingiz arib, otday bo‘lib ketasiz.'],
          ['qo‘shniga taom ulashish', 'Oyim qo‘shnilarning ham haqqi bor deb sizlarga ilinib berib yubordilar.'],
          ['qo‘shnining qurilishiga hashar', 'Sizga bir yordam qilaylik deb bel bog‘lab keldik.'],
        ],
      },
    },
    {
      title: 'Bir ma’no — ko‘p ifoda',
      emoji: '🔁',
      table: {
        head: ['So‘z', 'O‘rniga aytish mumkin'],
        rows: [
          ['Baxtli bo‘ling!', 'Toleyingiz baland bo‘lsin! Iqbolingiz ziyoda bo‘lsin!'],
          ['Yaxshimisiz?', 'Salomatmisiz? Tuzukmisiz?'],
          ['Baraka toping!', 'Ko‘p yashang! Omon bo‘ling! Rizqingiz butun bo‘lsin!'],
          ['Rahmat!', 'Tashakkur! Minnatdorman!'],
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: '«Hormang!» — mehnat qilayotgan kishiga aytiladi; «Barakalla!» — biror ishni yaxshi bajargan kishiga.' },
    },
    {
      title: '«Alla» — xalq og‘zaki ijodi',
      emoji: '🌙',
      poem: {
        lines: [
          'Ko‘rar ko‘zim, alla-yo,',
          'Suyar so‘zim, alla-yo.',
          'Alla, bolam, alla-yo.',
          'Shirin jonim, alla-yo,',
          'Issiq nonim, alla-yo,',
          'Do‘mboqqinam, alla-yo, alla.',
          'Osmondagi oyim, alla,',
          'Mening shirin choyim, alla.',
        ],
        author: 'Xalq og‘zaki ijodi (darslik, 2-qism, 6-bet)',
      },
    },
    {
      title: 'Ona bolasini qanday erkalaydi?',
      emoji: '👩‍👦',
      cards: [
        { e: '👁️', t: 'Ko‘rar ko‘zim', d: 'ko‘zimning nuri' },
        { e: '🍞', t: 'Issiq nonim', d: 'eng aziz ne’matim' },
        { e: '🌕', t: 'Osmondagi oyim', d: 'nurli, chiroyli' },
        { e: '💓', t: 'Jigarimning porasi', d: 'jonimning bir bo‘lagi' },
      ],
      memo: { e: '👪', t: 'Sinfda', d: 'Onalar farzandlarini yana qanday so‘zlar bilan erkalaydi? Kattalardan so‘rab, yozing.' },
    },
    {
      title: 'Dialog tuzamiz',
      emoji: '🗣️',
      text: 'O‘zbekona urf-odat namoyon bo‘ladigan bir vaziyatni tanlang (mehmon kutish, hashar, bayram tabrigi) va partadoshingiz bilan kichik dialog tuzing.',
      examples: ['— Assalomu alaykum. Hormang, Po‘lat ota!', '— Bor bo‘ling, bo‘tam.'],
    },
  ],

  /* ───────────── 66-dars. «Hayitlik». Gap turlari. Shakldosh so‘zlar ───────────── */
  'ot5-66': [
    {
      title: 'Hayit bayrami',
      emoji: '🎉',
      text: 'Hayit bayrami haqida nimalarni bilasiz? O‘zbek oilalarida bayramga qanday tayyorgarlik ko‘riladi?',
    },
    {
      title: '«Hayitlik» (Munavvara Usmonova)',
      emoji: '👗',
      text: 'Hikoya qahramoni bolaligida Hayitni intizor kutardi. Bayram tongi u onasi tikkan yangi ko‘ylakda ko‘chaga chiqadi. Otasi vafot etgan qo‘shni qiz Komila esa yangi ko‘ylak o‘rniga barmog‘iga qizil ip bog‘lab olgan edi. Qahramon xijolat chekadi. Namozdan qaytgan otasi xaltalardan birini Komilaga tutib, unga ko‘ylakcha olganini aytadi, o‘z qiziga esa keyingi bayramda olib berishni va’da qiladi.',
      quote: { text: 'Rahmat, dadajon, – deya pichirladim.', by: 'M. Usmonova, «Hayitlik»' },
    },
    {
      title: 'So‘zlar izohi',
      emoji: '📖',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['ohorli', 'tutilmagan, yangi, kiyilmagan'],
          ['hayitlik', 'Hayit bayrami munosabati bilan beriladigan sovg‘a'],
          ['iroqi', 'to‘rga ip kesishtirib gul tikish usulidagi bezak'],
          ['o‘sha tobda', 'shu paytda, o‘sha mahalda'],
          ['ma’yuslik', 'tushkun, g‘amgin holat'],
          ['juvon', 'turmush qurgan yosh ayol'],
          ['kori', 'hojat, ehtiyoj'],
          ['mung‘aymoq', 'g‘amgin, tushkun holatda bo‘lmoq'],
        ],
      },
    },
    {
      title: 'Iboralar ma’nosi',
      emoji: '🧠',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['ko‘z-ko‘zlamoq', 'maqtanmoq, namoyish etmoq'],
          ['olamdan o‘tmoq', 'vafot etmoq'],
          ['umri xazon bo‘lmoq', 'yosh vafot etmoq'],
          ['koriga yaramoq', 'kerak paytda yordam bermoq'],
          ['qorasi ko‘rinmoq', 'uzoqdan ko‘rinmoq'],
        ],
      },
    },
    {
      title: 'Matndagi gaplar turi',
      emoji: '📢',
      table: {
        head: ['Matndan gap', 'Turi'],
        rows: [
          ['Tong yorishmay supurilgan ko‘chalardan tuproqning yoqimli isi kelardi.', 'darak gap'],
          ['Nega barmog‘ingga ip boylab olding?', 'so‘roq gap'],
          ['Qizim, buni uyga kirib, ochib qarang.', 'buyruq gap'],
          ['Qani edi dadam ham tezroq kela qolsa!..', 'istak gap'],
        ],
      },
    },
    {
      title: 'Shakldosh so‘zlar va urg‘u',
      emoji: '🔀',
      table: {
        head: ['So‘z', 'I ma’no', 'II ma’no'],
        rows: [
          ['kun', 'oftob, quyosh', 'sutkaning kunduzgi qismi'],
          ['yosh', 'umr yillari', 'ko‘z yoshi'],
          ['tut', 'daraxt, meva', 'ushla (buyruq)'],
          ['sep', 'kelinning sepi', 'suv sep (buyruq)'],
        ],
      },
      compare: {
        plain: true,
        labels: ['Urg‘u oxirgi bo‘g‘inda', 'Urg‘u birinchi bo‘g‘inda'],
        rows: [
          { bad: 'olmá — meva', good: 'ólma — olmagin' },
          { bad: 'ko‘zlár — ko‘z (ko‘plik)', good: 'kó‘zlar — mo‘ljal qiladi' },
          { bad: 'bog‘lár — bog‘ (ko‘plik)', good: 'bóg‘lar — bog‘laydi' },
        ],
      },
    },
  ],

  /* ───────────── 67-dars. Matn ustida topshiriqlar ───────────── */
  'ot5-67': [
    {
      title: '«Hayitlik» bo‘yicha test',
      emoji: '📝',
      table: {
        head: ['Savol', 'To‘g‘ri javob'],
        rows: [
          ['Nima uchun ota qo‘shni qizga ko‘ylak olib berdi?', 'u yangi ko‘ylak kiya olmagani uchun o‘ksinishini istamadi'],
          ['Qahramon buni bilgach o‘zini qanday his qildi?', 'otasi bilan faxrlandi'],
          ['«Zoriqib kutmoq» ma’nosi?', 'sabrsizlik bilan, intizor kutmoq'],
          ['Muallifning asosiy maqsadi?', 'qo‘ni-qo‘shnichilikning go‘zal shakliga e’tibor qaratish'],
        ],
      },
    },
    {
      title: 'Qahramonlarga xos sifatlar',
      emoji: '🎭',
      table: {
        head: ['Qahramon', 'Sifat', 'Matndan dalil'],
        rows: [
          ['qahramonning onasi', 'kuyinchak', 'mahalla ahli bolalari qatorga qo‘shilguncha yordam berishi kerak, deydi'],
          ['Komila', 'sabrli', 'ko‘ylak o‘rniga ip bog‘lab, onasini xafa qilmaydi'],
          ['Komilaning otasi', 'mehribon', 'bolalarga saqich, qurut berib, boshini silardi'],
          ['qahramonning otasi', 'saxovatli', 'qo‘shni qizga ko‘ylak olib keldi'],
        ],
      },
    },
    {
      title: 'Hayit urf-odatlari',
      emoji: '🌙',
      compare: {
        plain: true,
        labels: ['Matnda berilgan', 'Yana qanday urf-odatlar bor?'],
        rows: [
          { bad: 'yangi kiyim kiyish', good: 'qarindoshlar holidan xabar olish' },
          { bad: 'kattalar bolalarga hayitlik beradi', good: 'qo‘shnilarga taom ulashish' },
          { bad: 'tongda ko‘cha-hovlini supurish', good: 'keksalar va beva-bechoralarni yo‘qlash' },
        ],
      },
    },
    {
      title: 'Jumlani yakunlang',
      emoji: '🧩',
      table: {
        head: ['Jumla boshi', 'Namunaviy davomi va tinish belgisi'],
        rows: [
          ['Men ulg‘ayganimda …', 'shifokor bo‘laman. (nuqta)'],
          ['Ota-onasini e’zozlagan inson …', 'hech qachon kam bo‘lmaydi. (nuqta)'],
          ['Non — aziz ne’mat, shuning uchun …', 'uni isrof qilmang! (undov)'],
          ['Qanday qilib otaga nisbatan …', 'hurmatsizlik qilish mumkin? (so‘roq)'],
        ],
      },
    },
    {
      title: 'Gap chegarasini topamiz',
      emoji: '✏️',
      text: 'Qo‘shni haqqi juda muhim. Qo‘shni nochor qo‘shnisiga yeganidan yedirib, kiyganidan kiydirishi kerak. Har xususda qo‘shnining ko‘nglini olishi zarur. Unga duch kelganda salom berib, hol-ahvol so‘rash, xasta bo‘lsa, ziyoratida bo‘lish kerak.',
      memo: { e: '💡', t: 'Kuzating', d: 'Darslikda bu matn tinish belgilarisiz berilgan. Gap chegarasini topib, nuqta va bosh harf qo‘yamiz.' },
    },
  ],

  /* ───────────── 68-dars. Otlarning lug‘aviy shakllari ───────────── */
  'ot5-68': [
    {
      title: 'Bayram — bayramlar',
      emoji: '🔍',
      text: 'So‘zlarni taqqoslang: bayram — bayramlar, bola — bolalar, baliqcha — baliqchalar. Ma’nolarida qanday farq bor?',
    },
    {
      title: '-lar qo‘shimchasining ma’nolari',
      emoji: '📌',
      rule: '-lar qo‘shimchasi asosan ko‘plik ma’nosini, ba’zan hurmat, kuchaytirish va boshqa ma’nolarni ifodalaydi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 12-bet)',
      table: {
        head: ['Ma’no', 'Misol'],
        rows: [
          ['ko‘plik', 'E’lonlar yozildi. Bolalar, olmalar'],
          ['hurmat', 'Dadamlarni sog‘indim. Oyimlar'],
          ['kuchaytirish', 'Boshlarim og‘rib ketdi. Zavqlarim oshib ketdi.'],
          ['oila a’zolari bilan', 'Anvarlar kelishdi (Anvar va oilasi).'],
          ['taxmin-gumon', 'fevrallarda'],
          ['turli navi', 'yog‘lar'],
        ],
      },
    },
    {
      title: 'Kichraytirish va erkalash',
      emoji: '🧸',
      rule: 'Kichraytirish ma’nosi -cha, -choq, -loq kabi qo‘shimchalar orqali, erkalash (iliqlik) ma’nosi esa -gina (-kina, -qina), -jon, -xon, -oy, -bek kabi qo‘shimchalar orqali ifodalanadi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 13-bet)',
      tree: {
        root: 'Qo‘shimchalar',
        branches: [
          { e: '🔽', t: 'Kichraytirish', d: '-cha, -choq, -loq', ex: ['uy — uycha', 'toy — toychoq', 'qiz — qizaloq'] },
          { e: '💗', t: 'Erkalash', d: '-gina, -jon, -xon, -oy, -bek', ex: ['bolaginam', 'Boburjon', 'Go‘zalxon'] },
        ],
      },
    },
    {
      title: 'Qo‘shimcha qo‘shamiz',
      emoji: '🧩',
      table: {
        head: ['So‘z', 'Yangi shakl', 'So‘z', 'Yangi shakl'],
        rows: [
          ['uka', 'ukajon', 'qo‘zi', 'qo‘zichoq'],
          ['Mohira', 'Mohiraxon', 'bola', 'bolakay'],
          ['Rasul', 'Rasulbek', 'kelin', 'kelinchak'],
          ['Gulsum', 'Gulsumoy', 'ko‘za', 'ko‘zacha'],
        ],
      },
      memo: { e: '💡', t: 'Kuzating', d: 'Kichraytirish narsa hajmini, erkalash esa so‘zlovchining mehrini ko‘rsatadi.' },
    },
    {
      title: 'Ma’nosini aniqlaymiz',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['So‘z', 'Ifodalangan ma’no'],
        rows: [
          { bad: 'opaginam, ukaginam', good: 'erkalash' },
          { bad: 'dadamlar, akamlar', good: 'hurmat' },
          { bad: 'toychoq', good: 'kichraytirish' },
          { bad: 'onalar, ukalarim', good: 'ko‘plik' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: '«o‘rgimchak», «qo‘g‘irchoq» — bugun alohida so‘zlar, ularda kichraytirish ma’nosi sezilmaydi.' },
    },
    {
      title: 'Oilam haqida',
      emoji: '👪',
      text: 'Oila a’zolaringizning ismi, familiyasi va tug‘ilgan yilini yozing. Ularning ismlariga qanday erkalash qo‘shimchalarini qo‘shish mumkin?',
      examples: ['Otam Sanjarbek Shuhratov 1990-yil 14-yanvarda tug‘ilgan. (darslik namunasi)'],
    },
  ],

  /* ───────────── 69-dars. E’lon matnlari ───────────── */
  'ot5-69': [
    {
      title: 'E’lonlar qayerda bo‘ladi?',
      emoji: '📣',
      text: 'E’lonlarni qayerlarda uchratish mumkin: maktab devorida, gazetada, internetda, telegram kanalda? Ular qanday maqsadlarda yoziladi?',
    },
    {
      title: 'E’lon nima?',
      emoji: '📌',
      rule: 'E’lonlar kishilarni biror tadbir, ish taklifi va boshqalar haqida xabardor qilish uchun yoziladi. E’lon zaruriy qismlari: 1) sarlavha; 2) matn (maqsadi, vaqti, joyi); 3) e’lon beruvchi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 17-bet)',
      steps: [
        { e: '1', t: 'Sarlavha', d: 'DIQQAT, TANLOV!' },
        { e: '2', t: 'Matn', d: 'Nima, qachon, qayerda bo‘ladi?' },
        { e: '3', t: 'E’lon beruvchi', d: 'Maktab ma’muriyati, jurnal tahririyati…' },
      ],
    },
    {
      title: 'Uch e’lon',
      emoji: '📋',
      table: {
        head: ['E’lon', 'Mavzusi', 'Bog‘lanish'],
        rows: [
          ['1-e’lon', 'futbol guruhi (17-dekabrda ochiladi, Farg‘ona)', 'telegram manzil'],
          ['2-e’lon', 'Bo‘stonliqdagi oromgohda yozgi mavsum', 'telefon raqamlari'],
          ['3-e’lon', '«Gulxan» jurnali tanlovi (uch mavzu)', 'tahririyatga yuborish'],
        ],
      },
    },
    {
      title: 'Qaysi e’longa tegishli?',
      emoji: '🔎',
      table: {
        head: ['Ma’lumot', 'E’lon'],
        rows: [
          ['Bog‘lanish uchun telefon raqamlari bor.', '2'],
          ['Savollarga telegramdagi manzil orqali javob olish mumkin.', '1'],
          ['Ishtirokchilarni sirli sovg‘a kutmoqda.', '3'],
          ['Qabul yozgi mavsum uchun ochiq.', '2'],
          ['Malakali murabbiydan saboq olish imkoni.', '1'],
          ['G‘oliblar yil so‘ngida aniqlanadi.', '3'],
        ],
      },
    },
    {
      title: 'E’londa nima yetishmaydi?',
      emoji: '❓',
      compare: {
        plain: true,
        labels: ['Javobi e’londa yo‘q savol', 'Qo‘shish kerak bo‘lgan ma’lumot'],
        rows: [
          { bad: 'Guruhga nechta bola qabul qilinadi?', good: 'Guruhga 20 nafar bola qabul qilinadi.' },
          { bad: 'Mavsum narxi qancha?', good: 'Yo‘llanma narxi va to‘lov shartlari' },
          { bad: 'Tanlovning nomi qanday?', good: 'Tanlov «Yosh jurnalist» deb nomlanadi. (darslik namunasi)' },
        ],
      },
    },
    {
      title: 'E’londagi imlo xatolari',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'tanlov o‘tqaziladi', good: 'tanlov o‘tkaziladi' },
          { bad: 'murojat qiling', good: 'murojaat qiling' },
          { bad: 'batavsil ma’lumot', good: 'batafsil ma’lumot' },
          { bad: 'na’muna asosida', good: 'namuna asosida' },
          { bad: 'xurmatli tengdoshlar', good: 'hurmatli tengdoshlar' },
          { bad: 'qabul qilish mudati', good: 'qabul qilish muddati' },
          { bad: 'g‘oliblarni taqtirlash', good: 'g‘oliblarni taqdirlash' },
        ],
      },
    },
  ],

  /* ───────────── 70-dars. F va V. Q va G‘ ───────────── */
  'ot5-70': [
    {
      title: 'F va V undoshlari',
      emoji: '🔤',
      rule: 'F undoshi Sharofat, faner kabi so‘zlarda ba’zan p tarzida, afzal, afg‘on kabi so‘zlarda ba’zan v tarzida talaffuz qilinsa ham, f yoziladi. V undoshi avtomat, avtomobil kabi so‘zlarda f tarzida talaffuz qilinsa ham, v yoziladi.',
      ruleLabel: 'Qoida (darslik, 2-qism, 19-bet)',
      compare: {
        plain: true,
        labels: ['Talaffuzda', 'Yozuvda'],
        rows: [
          { bad: '[Sharopat], [paner]', good: 'Sharofat, faner' },
          { bad: '[avzal], [avg‘on]', good: 'afzal, afg‘on' },
          { bad: '[aftomat], [aftobus]', good: 'avtomat, avtobus' },
        ],
      },
    },
    {
      title: 'To‘g‘ri yozilganini tanlang',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'shavqat', good: 'shafqat' },
          { bad: 'aftoturargoh', good: 'avtoturargoh' },
          { bad: 'tavofut', good: 'tafovut' },
          { bad: 'detektif', good: 'detektiv' },
          { bad: 'potografiya', good: 'fotografiya' },
          { bad: 'isropgarchilik', good: 'isrofgarchilik' },
          { bad: 'faylasup', good: 'faylasuf' },
        ],
      },
      memo: { e: '✅', t: 'Yana to‘g‘ri yozilganlar', d: 'fokus, farmon, avtobus, afsona, farosat, Afg‘oniston.' },
    },
    {
      title: 'Q va G‘ undoshlari',
      emoji: '📌',
      rule: 'Q bilan tugagan so‘zlarga -ga qo‘shilsa, -qa aytiladi va shunday yoziladi: quduqqa, toshloqqa. Egalik qo‘shimchalari qo‘shilsa, q aksariyat hollarda g‘ ga aylanadi: bulog‘i, qishlog‘i. G‘ bilan tugagan so‘zlarga -ga qo‘shilsa, o‘zgarmaydi: tog‘ga, Yakkabog‘ga.',
      ruleLabel: 'Qoida (darslik, 2-qism, 20-bet)',
      morph: {
        items: [
          { parts: [{ t: 'quduq', l: 'o‘zak', c: 'blue' }, { t: 'qa', l: '-ga → -qa', c: 'rose' }], d: 'quduqqa' },
          { parts: [{ t: 'bulog‘', l: 'q → g‘', c: 'blue' }, { t: 'i', l: 'egalik', c: 'amber' }], d: 'bulog‘i' },
          { parts: [{ t: 'tog‘', l: 'o‘zak', c: 'blue' }, { t: 'ga', l: 'o‘zgarmaydi', c: 'firuza' }], d: 'tog‘ga' },
        ],
      },
    },
    {
      title: 'Asosda yoki qo‘shimchada o‘zgarish',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['So‘z asosida o‘zgarish (q → g‘)', 'Qo‘shimchada o‘zgarish (-ga → -qa)'],
        rows: [
          { bad: 'bayroq + im — bayrog‘im', good: 'borliq + ga — borliqqa' },
          { bad: 'barmoq + ing — barmog‘ing', good: 'sovuq + ga — sovuqqa' },
          { bad: 'tuzoq + imiz — tuzog‘imiz', good: 'tarmoq + ga — tarmoqqa' },
          { bad: 'tuproq + i — tuprog‘i', good: 'buzoq + ga — buzoqqa' },
        ],
      },
    },
    {
      title: 'Q bilan boshlanib, q bilan tugaydi',
      emoji: '🧩',
      table: {
        head: ['Izoh', 'So‘z', '-ga', 'egalik'],
        rows: [
          ['To‘rtta o‘nlik', 'qirq', 'qirqqa', '—'],
          ['Suv olish uchun qazilgan chuqurlik', 'quduq', 'quduqqa', 'qudug‘i'],
          ['Tuxum va undan yog‘da pishiriladigan taom', 'quymoq', 'quymoqqa', 'quymog‘i'],
          ['Qo‘yning bolasi', 'qo‘zichoq', 'qo‘zichoqqa', 'qo‘zichog‘im'],
          ['Masalliqlari qovurib tayyorlangan taom', 'qovurdoq', 'qovurdoqqa', 'qovurdog‘i'],
        ],
      },
    },
    {
      title: 'Bo‘stonliq, tog‘, buloq',
      emoji: '⛰️',
      table: {
        head: ['So‘z', '+ ga', '+ im'],
        rows: [
          ['Bo‘stonliq', 'Bo‘stonliqqa', 'Bo‘stonlig‘im'],
          ['tog‘', 'tog‘ga', 'tog‘im'],
          ['buloq', 'buloqqa', 'bulog‘im'],
        ],
      },
      memo: { e: '✅', t: 'Imlo qoidasi', d: 'O‘zbek tilining asosiy imlo qoidalari (37-band): faqat k va q bilan tugagan so‘zlarda -ka, -qa yoziladi. G va g‘ bilan tugaganlarga -ga: bargga, tog‘ga, Yakkabog‘ga.' },
    },
  ],
};
