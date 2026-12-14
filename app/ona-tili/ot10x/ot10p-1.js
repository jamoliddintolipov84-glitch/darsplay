/* 10-sinf Ona tili — qo‘shimcha tushuntirish slaydlari: 1–9-darslar.
   Dars oxiridagi slayddan oldin qo‘shiladi (page.jsx → withExtra). */
export const P1 = {
  'ot10-1': [
    {
      title: 'Matn turlari: bitta jadvalda',
      emoji: '🧭',
      text: 'Har qanday matnni to‘rt savol bilan aniqlaymiz: qanday beriladi? necha kishi gapiradi? qancha hajmda? nima maqsadda?',
      table: {
        head: ['Belgi', 'Turlari', 'Qanday aniqlanadi?'],
        rows: [
          ['Ifoda shakli', 'yozma / og‘zaki', 'Qog‘oz-ekranda yozilganmi yoki ovoz bilan aytilganmi?'],
          ['Ko‘rinishi', 'monologik / dialogik', 'Bir kishi gapiradimi yoki suhbatmi?'],
          ['Hajmi', 'mikromatn / makromatn', 'Bir necha gapmi yoki kitob, roman, dissertatsiyami?'],
          ['Ifoda maqsadi', 'hikoya / tasviriy / muhokama', 'Voqea aytiladimi, belgi chiziladimi yoki dalil bilan isbotlanadimi?'],
        ],
      },
      sents: {
        title: 'Uch misol',
        items: [
          { s: '{Ertalab turdim, yuvindim va maktabga jo‘nadim.|hikoya}', d: 'Harakatlar ketma-ket — «keyin nima bo‘ldi?»' },
          { s: '{Bog‘ oppoq gulga burkangan, havoda asal hidi bor.|tasviriy}', d: 'Narsaning belgilari — «qanday?»' },
          { s: '{Kitob o‘qish kerak, chunki u fikrni boyitadi.|muhokama}', d: 'Fikr + dalil — «nega?»' },
        ],
      },
    },
    {
      title: 'Uslublar va uslubiy birliklar',
      emoji: '🎨',
      cards: [
        { e: '💬', t: 'So‘zlashuv', d: 'Kundalik erkin suhbat: anaqa, tuzukkina, binoyidek, -chi, -da.' },
        { e: '📰', t: 'Publitsistik', d: 'Gazeta, televideniye, nutq: dalil + da’vat, ta’sirli so‘zlar.' },
        { e: '🔬', t: 'Ilmiy', d: 'Termin, ta’rif, raqam: «Matn — gaplardan tarkib topgan birlik».' },
        { e: '📄', t: 'Rasmiy', d: 'Hujjat qolipi: ariza, buyruq, qaror, ma’lumotnoma.' },
        { e: '🌸', t: 'Badiiy', d: 'Ko‘chma ma’no, obraz, his: «Muhabbat — go‘zal iztirob».' },
      ],
      compare: {
        plain: true,
        labels: ['Birlik', 'Turi'],
        rows: [
          { bad: 'anaqa, tuzukkina, binoyidek', good: 'so‘zlashuv birligi' },
          { bad: 'o‘shal, ilalabad, ko‘ks, banogoh', good: 'kitobiy birlik' },
          { bad: 'bu, o‘sha, doim, ko‘krak', good: 'betaraf birlik — hamma uslubda ishlaydi' },
        ],
      },
    },
  ],
  'ot10-2': [
    {
      title: 'Rasmiy hujjatlar oilasi',
      emoji: '🗃️',
      table: {
        head: ['Hujjat', 'Nima uchun?', 'Misol jumla'],
        rows: [
          ['Ariza', 'iltimos bildirish', '«… ruxsat berishingizni so‘rayman.»'],
          ['Ma’lumotnoma (rezyume, CV)', 'o‘zi haqida rasmiy ma’lumot', '«Ma’lumoti: oliy. Mutaxassisligi: …»'],
          ['Tilxat', 'narsa yoki pul olganini tasdiqlash', '«… olganimni tasdiqlayman.»'],
          ['Dalolatnoma', 'hodisani qayd etish', '«Komissiya … aniqladi.»'],
          ['Bayonnoma', 'majlis gaplari va qarori', '«Eshitildi… Qaror qilindi…»'],
          ['Tavsifnoma', 'kishining faoliyatiga baho', '«… o‘zini mas’uliyatli xodim sifatida ko‘rsatdi.»'],
        ],
      },
      memo: { e: '📌', d: 'Rasmiy uslubda so‘zlashuv birligi, ibora, ko‘chma ma’no ishlatilmaydi. Har hujjatning o‘z qolipi bor — namunaga qarab yoziladi.' },
    },
    {
      title: 'Ariza qanday tuziladi?',
      emoji: '✍️',
      steps: [
        { e: '1️⃣', t: 'Kimga', d: 'O‘ng tomonda: «Maktab direktori A. Karimovga»' },
        { e: '2️⃣', t: 'Kimdan', d: '«10-«A» sinf o‘quvchisi Sh. Olimovdan»' },
        { e: '3️⃣', t: 'Nomi', d: 'O‘rtada: ARIZA' },
        { e: '4️⃣', t: 'Matn', d: 'Iltimos qisqa va aniq: «… sababli 15-dekabr kuni darsga kela olmasligim uchun ruxsat berishingizni so‘rayman.»' },
        { e: '5️⃣', t: 'Sana va imzo', d: 'Chapda sana, o‘ngda imzo.' },
      ],
      compare: {
        title: 'Rasmiy emas → rasmiy',
        rows: [
          { bad: 'Iltimos, meni bitta kunga qo‘yib yuboring-da.', good: 'Bir kunlik ruxsat berishingizni so‘rayman.', why: '«-da», «qo‘yib yuboring» — so‘zlashuv' },
          { bad: 'Pulni oldim, gap yo‘q.', good: '… so‘m pulni oldim. Tilxat sifatida beraman.', why: 'Tilxat aniq bo‘lishi kerak' },
        ],
      },
    },
  ],
  'ot10-3': [
    {
      title: 'Ilmiy va badiiy uslub yonma-yon',
      emoji: '⚖️',
      table: {
        head: ['Belgi', 'Ilmiy uslub', 'Badiiy uslub'],
        rows: [
          ['Maqsad', 'bilim berish, isbotlash', 'his uyg‘otish, tasvirlash'],
          ['So‘zlar', 'termin, bir ma’noli', 'ko‘chma ma’no, bo‘yoqdor'],
          ['Gap tuzilishi', 'murakkab, kirish va kiritmali', 'inversiya, parallellik, takror'],
          ['Ibora, maqol', 'ishlatilmaydi', 'faol ishlatiladi'],
          ['Gap turi', 'darak gaplar', 'ritorik so‘roq, his-hayajon'],
          ['Janrlar', 'maqola, tezis, dissertatsiya, monografiya', 'hikoya, roman, she’r, insho'],
        ],
      },
    },
    {
      title: 'Bir fikr — uch shakl',
      emoji: '🔁',
      sents: {
        items: [
          { s: '{Yurak qisqarishi daqiqasiga 60–80 marta takrorlanadi.|sof ilmiy}', d: 'Mutaxassis uchun: aniq raqam, termin.' },
          { s: '{Yuragimiz — tinim bilmas «nasos», u bir daqiqada 70 martacha uradi.|ilmiy-ommabop}', d: 'Keng omma uchun: termin izohlangan, o‘xshatish bor.' },
          { s: '{Yuragim hapriqib, ko‘ksimga sig‘may ketdi.|badiiy}', d: 'His-tuyg‘u, ko‘chma ma’no.' },
        ],
      },
      memo: { e: '💡', d: 'Ilmiy-ommabop shakl — maktab darsliklari, bolalar ensiklopediyalari, ommabop jurnallar. Unda termin izohlanadi va ozgina badiiylikka ruxsat bor.' },
    },
  ],
  'ot10-4': [
    {
      title: 'Argumentli esse: qolip',
      emoji: '🧱',
      steps: [
        { e: '❓', t: 'Kirish', d: 'Muammoni qo‘ying: «Maktabdan keyin o‘qishmi yoki ish?» Ikki qarash borligini ayting.' },
        { e: '➕', t: '1-tomon dalillari', d: '«Birinchidan…, ikkinchidan…» — fakt, raqam, misol.' },
        { e: '➖', t: '2-tomon dalillari', d: '«Biroq masalaning boshqa jihati ham bor…»' },
        { e: '🏁', t: 'Xulosa', d: '«Yuqoridagi dalillarga asoslanib, men … deb hisoblayman.» Eng kuchli dalilni takrorlang.' },
      ],
      compare: {
        title: 'Kuchli va kuchsiz dalil',
        labels: ['Kuchsiz', 'Kuchli'],
        rows: [
          { bad: '«Hamma shunday qiladi-da.»', good: 'Rasmiy statistika, tadqiqot natijasi', why: 'Tekshirib bo‘ladigan fakt' },
          { bad: '«Menga yoqmaydi.»', good: 'Aniq misol: shifokor bo‘lish uchun oliy ta’lim shart', why: 'Hammaga tushunarli asos' },
        ],
      },
    },
    {
      title: 'Muhabbat so‘zlari: kuch zinapoyasi',
      emoji: '📶',
      tree: {
        root: 'Bo‘yoq kuchayib boradi',
        branches: [
          { e: '🙂', t: 'yoqtirmoq, moyil bo‘lmoq', d: 'Eng yengil his.' },
          { e: '😊', t: 'ko‘ngil bermoq, dil bermoq', d: 'Ko‘ngil bog‘landi.' },
          { e: '😍', t: 'sevmoq, yaxshi ko‘rmoq', d: 'Barqaror tuyg‘u.' },
          { e: '🔥', t: 'oshiq bo‘lmoq, oshufta, mubtalo bo‘lmoq', d: 'Eng kuchli, butun borliqni egallaydi.' },
        ],
      },
      compare: {
        title: 'Kimga qaysi so‘z?',
        rows: [
          { bad: 'Ona ishqi', good: 'Ona mehri', why: 'Ota-onaga «mehr», «yaxshi ko‘rmoq»' },
          { bad: 'Vatanga moyil bo‘lmoq', good: 'Vatanni sevmoq', why: '«Moyil» — juda yengil, kulgili chiqadi' },
          { bad: 'Olmaga oshiqman', good: 'Olmani yaxshi ko‘raman', why: 'Narsaga «oshiq» deyilmaydi' },
        ],
      },
    },
  ],
  'ot10-5': [
    {
      title: 'Antonim: bir so‘z — bir nechta zid',
      emoji: '🔀',
      text: 'Ko‘p ma’noli so‘z har ma’nosida boshqa so‘zga zid bo‘ladi. Shuning uchun antonimni gapga qarab topamiz.',
      table: {
        head: ['Birikma', 'Antonimi'],
        rows: [
          ['og‘ir yuk', 'yengil yuk'],
          ['og‘ir vazifa', 'oson vazifa'],
          ['shirin olma', 'nordon olma'],
          ['shirin so‘z', 'achchiq so‘z'],
          ['yangi kiyim', 'eski kiyim'],
          ['ochiq eshik', 'yopiq eshik'],
          ['ochiq chehra', 'qovog‘i soliq chehra'],
        ],
      },
    },
    {
      title: 'Antonim ta’sirni kuchaytiradi',
      emoji: '✨',
      sents: {
        items: [
          { s: '{Yaxshi|antonim}dan bog‘ qoladi, {yomon|antonim}dan — dog‘.', d: 'Ikkinchi qism birinchisini zid tomondan tasdiqlaydi.' },
          { s: '{To‘g‘ri|antonim} bo‘lsang, gul bo‘lasan; {egri|antonim} bo‘lsang, kul bo‘lasan.', d: 'Zidlik + qofiya: gul — kul.' },
          { s: 'Ilm bilan hayot {charog‘on|antonim}, ilmsiz — {zulmat|antonim}.', d: 'Bir fikr ikki tomondan.' },
        ],
      },
      memo: [
        { e: '🧩', d: 'Antonimlardan juft so‘zlar ham yasaladi: kecha-kunduz, oldi-berdi, katta-kichik, past-baland.' },
        { e: '🎭', d: 'Badiiy san’at sifatida zid tushunchalarni qarshilantirish «tazod» deyiladi.' },
      ],
    },
  ],
  'ot10-6': [
    {
      title: 'Uslubiy xatolar xaritasi',
      emoji: '🗺️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'uchta do‘stlarim bilan', good: 'uchta do‘stim bilan', why: 'son + ko‘plik qo‘shimchasi — ortiqcha' },
          { bad: 'Kitobni bitta varag‘i yo‘q.', good: 'Kitobning bitta varag‘i yo‘q.', why: 'qaratqich -ning kerak' },
          { bad: 'suluv yigit', good: 'kelishgan yigit', why: '«suluv» — qizlarga' },
          { bad: 'bobomni yoqlashga', good: 'bobomni yo‘qlashga', why: 'paronim: yoqlamoq ≠ yo‘qlamoq' },
          { bad: 'Sen haqingda sendan so‘ray qolay', good: 'Ahvolingni o‘zingdan so‘ray qolay', why: 'keraksiz takror' },
          { bad: 'butkul oyoq uzatgan (ketgan ma’nosida)', good: 'butkul oyog‘ini uzgan', why: '«oyoq uzatmoq» — vafot etmoq' },
          { bad: 'nafaqat kitdan, balki akuladan ham katta', good: 'nafaqat akuladan, balki kitdan ham katta', why: 'mantiq: kichikdan kattaga' },
        ],
      },
    },
    {
      title: 'Paronimlar: bir harf — boshqa ma’no',
      emoji: '🔍',
      table: {
        head: ['Paronim', 'Ma’nosi', 'Misol'],
        rows: [
          ['abadiy / adabiy', 'mangu / adabiyotga oid', 'abadiy do‘stlik — adabiy til'],
          ['shoh / shox', 'eng yaxshi, podshoh / daraxt shoxi', 'shoh asar — olma shoxi'],
          ['hol / xol', 'ahvol / tanadagi dog‘cha', 'holingiz qalay — yuzidagi xol'],
          ['yoqlamoq / yo‘qlamoq', 'qo‘llab-quvvatlamoq / xabar olmoq', 'fikrni yoqladi — bemorni yo‘qladi'],
          ['asl / asil', 'haqiqiy / zotli, oliyjanob', 'asl nusxa — asil ot'],
          ['oid / mos', 'tegishli / muvofiq', 'X asrga oid yodgorlik — yoshga mos kitob'],
        ],
      },
    },
  ],
  'ot10-7': [
    {
      title: 'Sinonimlar nimasi bilan farqlanadi?',
      emoji: '🎚️',
      table: {
        head: ['Farq', 'Misol', 'Izoh'],
        rows: [
          ['Bo‘yoq kuchi', 'kambag‘al — yo‘qsil; bo‘sh — latta', 'ikkinchisi kuchliroq'],
          ['Ijobiy-salbiy', 'jilmaymoq — tirjaymoq', 'tirjaymoq — salbiy'],
          ['Uslubiy xoslanish', 'ruxsat — izn; bermoq — taqdim qilmoq', 'kitobiy, rasmiy'],
          ['Davriy xoslanish', 'osmon — gardun; dushman — yog‘iy', 'ikkinchisi eskirgan'],
          ['Birikuvchanlik', 'bobom vafot etdi — mushuk o‘ldi', '«vafot etmoq» faqat insonga'],
        ],
      },
    },
    {
      title: 'Sinonim gapda aniqlanadi',
      emoji: '🧪',
      sents: {
        items: [
          { s: 'Osmon tiniq. → {Samo|sinonim} tiniq.', d: 'osmon = samo, ko‘k' },
          { s: 'Bozorda narxlar {osmon|baland, qimmat}.', d: 'Bu yerda «samo» bo‘lmaydi!' },
          { s: 'Buncha {osmon|mag‘rur} bo‘lmasa bu bola.', d: 'Ko‘chma ma’noda ot sifatga sinonim bo‘ldi.' },
        ],
      },
      memo: [
        { e: '1️⃣', d: 'Bir so‘z turli ma’nolari bilan har xil so‘zlarga sinonim bo‘ladi.' },
        { e: '2️⃣', d: 'Sinonim nutqda — gap va matn ichida oydinlashadi.' },
        { e: '3️⃣', d: 'Ko‘chma ma’noda so‘z boshqa turkumdagi so‘zga sinonim bo‘lishi mumkin.' },
      ],
    },
  ],
  'ot10-8': [
    {
      title: 'Eskirgan so‘zlarning ikki turi',
      emoji: '⏳',
      tree: {
        root: 'Eskirgan so‘zlar',
        branches: [
          { e: '🏛️', t: 'Tarixiy so‘zlar', d: 'Tushunchaning o‘zi yo‘qolgan — boshqa nomi ham yo‘q.', ex: ['palaxmon', 'kanizak', 'jizya', 'hudaychi', 'jallod', 'qutidor'] },
          { e: '📜', t: 'Arxaizmlar', d: 'Tushuncha bor, lekin boshqa so‘z bilan ataladi.', ex: ['mujgon → kiprik', 'dudoq → lab', 'ilig → qo‘l', 'g‘ani → boy', 'sarvat → boylik', 'gardun → osmon'] },
        ],
      },
      cards: [
        { e: '📖', t: 'Tarixiy asarda', d: 'Davr ruhini berish uchun: Oybek «Navoiy», P. Qodirov «Yulduzli tunlar».' },
        { e: '🔬', t: 'Ilmiy asarda', d: 'Xronologik mantiq talabi bilan.' },
        { e: '🎼', t: 'She’riyatda', d: 'erur, ila, vale, -dur, -chun, -la, -mak — XXI asrda ham.' },
      ],
    },
    {
      title: 'Behbudiy tilidan bugungi tilga',
      emoji: '🔄',
      compare: {
        labels: ['1915-yil', 'Bugun'],
        rows: [
          { bad: 'andan ham yamonroq', good: 'undan ham yomonroq' },
          { bad: 'oylar ila ishdan qolurmiz', good: 'oylab ishdan qolamiz' },
          { bad: 'tez ko‘mub, ishg‘a ketmoq', good: 'tez ko‘mib, ishga ketmoq' },
          { bad: 'Har kun o‘lgon ila-da qutulmas.', good: 'Har kuni o‘lsa ham qutulmaydi.' },
          { bad: 'kelar zamonamizni o‘ylayluk', good: 'kelajagimizni o‘ylaylik' },
          { bad: 'O‘lgan ul, sanga nima?', good: 'O‘lgan u, senga nima?' },
        ],
      },
    },
  ],
  'ot10-9': [
    {
      title: 'Bosh harf: 8 qoida',
      emoji: '🔠',
      table: {
        head: ['Qoida', 'Misol'],
        rows: [
          ['Kishi nomlari', 'Aziza, Olimov, Nosir qizi, Beruniy'],
          ['Joy nomlari', 'Yaqin Sharq, Janubiy Koreya, Andijon'],
          ['Osmon jismlari', 'Quyosh, Oy, Mars, Hulkar, Tinchlik dengizi'],
          ['Qo‘shtirnoqdagi nomlar', '«Paxtakor» (stadion), «Qo‘rqma» (roman)'],
          ['Bayramlar', 'Mustaqillik kuni, Navro‘z bayrami'],
          ['Gap boshi', 'Bir kuni Afandi ovga chiqibdi.'],
          ['She’r satri boshi', 'har bir misraning birinchi so‘zi'],
          ['Bosh harfli qisqartma', 'BMT, DTM, AES'],
        ],
      },
      memo: { e: '🕰️', d: 'Bosh harf tushunchasi tilimizga XX asrning 1-yarmida kirgan. Arab yozuvida katta-kichik harf yo‘q edi.' },
    },
    {
      title: 'Katta harfmi, kichik?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Kichik harf', 'Bosh harf'],
        rows: [
          { bad: 'Bulutlar orasidan quyosh ko‘rindi.', good: 'Yer Quyosh atrofida aylanadi.', why: 'Osmon jismi sifatida — bosh harf' },
          { bad: 'Bir oy kutdim.', good: 'Oy Yer atrofida aylanadi.', why: 'Vaqt o‘lchovi ↔ osmon jismi' },
          { bad: 'sharq tomonga yurdik', good: 'Sharq adabiyoti', why: 'Yo‘nalish ↔ hudud nomi' },
          { bad: 'Bizning respublikada', good: 'O‘zbekiston Respublikasi', why: 'Umumiy ot ↔ rasmiy nom qismi' },
          { bad: 'bir marslik qo‘nibdi', good: '«Marslik» filmi', why: 'Qahramon ↔ asar nomi' },
        ],
      },
    },
  ],
};
