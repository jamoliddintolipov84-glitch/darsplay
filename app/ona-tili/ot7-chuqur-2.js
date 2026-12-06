/* 7-sinf Ona tili — II chorak (28–48-darslar) uchun batafsil tushuntirish slaydlari. */

export const OT7_CH2 = {
  'ot7-28': [
    {
      title: 'Batafsil: yuklamalar imlosi',
      emoji: '✍️',
      rule: '-mi, -chi, -gina (-kina, -qina), -oq (-yoq), -u (-yu) yuklamalari so‘zga qo‘shib yoziladi. -da, -ku yuklamalari chiziqcha bilan yoziladi. So‘z-yuklamalar (axir, hatto, faqat, xuddi, naq) alohida yoziladi.',
      compare: {
        rows: [
          { bad: 'Kelasan mi?', good: 'Kelasanmi?', why: '-mi qo‘shib.' },
          { bad: 'Sen chi?', good: 'Senchi?', why: '-chi qo‘shib.' },
          { bad: 'birgina, oz gina', good: 'birgina, ozgina', why: '-gina qo‘shib.' },
          { bad: 'Bilasanku', good: 'Bilasan-ku', why: '-ku chiziqcha bilan.' },
          { bad: 'Kelda', good: 'Kel-da', why: '-da chiziqcha bilan.' },
          { bad: 'Kelishi bilan oq', good: 'Kelishi bilanoq', why: '-oq qo‘shib.' },
        ],
      },
    },
    {
      title: 'Yuklamaning ma’no turlari',
      emoji: '🌳',
      tree: {
        root: 'Yuklama ma’nolari',
        branches: [
          { e: '❓', t: 'So‘roq', ex: ['-mi, -chi', 'nahotki, axir'] },
          { e: '❗', t: 'Ta’kid, kuchaytirish', ex: ['-ku, -da, -oq', 'hatto, axir, naq'] },
          { e: '✂️', t: 'Ayirish-chegaralash', ex: ['faqat, -gina', 'yolg‘iz'] },
          { e: '🤔', t: 'Gumon', ex: ['-dir', 'shekilli'] },
          { e: '🪞', t: 'O‘xshatish', ex: ['xuddi, go‘yo', 'naq'] },
          { e: '🚫', t: 'Inkor', ex: ['na… na', 'hech, sira'] },
        ],
      },
    },
    {
      title: 'Yuklama gap ma’nosini o‘zgartiradi',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Kelajakda {faqat|chegaralash} dasturchilarga talab bo‘ladi.', d: 'Boshqalarga emas.' },
          { s: 'Kelajakda {hatto|kuchaytirish} shifokorlar ham robotdan foydalanadi.', d: 'Kutilmagan holat ta’kidlanyapti.' },
          { s: 'Kelajakda dasturchilarga talab bo‘ladi{mi|so‘roq}?' },
          { s: 'Kelajakda dasturchilarga talab bo‘ladi{-ku|ta’kid}!' },
          { s: 'Kelajakda dasturchilarga talab bo‘lsa{-chi|so‘roq-taklif}?' },
        ],
      },
    },
  ],

  'ot7-29': [
    {
      title: 'Batafsil: fe’llar imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'yordamberdi', good: 'yordam berdi', why: 'Qo‘shma fe’l — ajratib.' },
          { bad: 'tashkiletmoq', good: 'tashkil etmoq', why: 'Qo‘shma fe’l — ajratib.' },
          { bad: 'qo‘llab quvvatlamoq', good: 'qo‘llab-quvvatlamoq', why: 'Juft fe’l — chiziqcha.' },
          { bad: 'yelib yugurmoq', good: 'yelib-yugurmoq', why: 'Juft fe’l — chiziqcha.' },
          { bad: 'o‘ylay o‘ylay', good: 'o‘ylay-o‘ylay', why: 'Takroriy — chiziqcha.' },
          { bad: 'olib kel moq', good: 'olib kelmoq', why: 'Ko‘makchi fe’lli shakl — ajratib, ikki qism.' },
        ],
      },
    },
    {
      title: 'Qo‘shma fe’l qanday hosil bo‘ladi?',
      emoji: '🔗',
      morph: {
        items: [
          { parts: [{ t: 'yordam', l: 'ot', c: 'blue' }, { t: 'bermoq', l: 'fe’l', c: 'rose' }], eq: 'yordam bermoq' },
          { parts: [{ t: 'tashkil', l: 'ot', c: 'blue' }, { t: 'etmoq', l: 'fe’l', c: 'rose' }], eq: 'tashkil etmoq' },
          { parts: [{ t: 'xursand', l: 'sifat', c: 'amber' }, { t: 'bo‘lmoq', l: 'fe’l', c: 'rose' }], eq: 'xursand bo‘lmoq' },
          { parts: [{ t: 'sotib', l: 'fe’l', c: 'violet' }, { t: 'olmoq', l: 'fe’l', c: 'rose' }], eq: 'sotib olmoq', d: 'ikki fe’l — bitta harakat' },
        ],
      },
      memo: { e: '💡', d: 'Qo‘shma fe’lning ikki qismi bitta harakatni bildiradi va bitta so‘roqqa javob beradi: nima qildi? — yordam berdi.' },
    },
  ],

  'ot7-30': [
    {
      title: 'Batafsil: gap bo‘laklari va so‘roqlar',
      emoji: '❓',
      table: {
        head: ['Bo‘lak', 'So‘roq', 'Misol'],
        rows: [
          ['Kesim', 'nima qildi? qanday? kim?', 'Robotlar ishlaydi.'],
          ['Ega', 'kim? nima?', 'Robotlar ishlaydi.'],
          ['To‘ldiruvchi', 'kimni? nimaga? nimadan? kim bilan?', 'Robot yukni ko‘taradi.'],
          ['Aniqlovchi', 'qanday? qaysi? kimning? nechta?', 'Aqlli robot keldi.'],
          ['Hol', 'qayerda? qachon? qanday? nega?', 'Zavodda tez ishlaydi.'],
        ],
      },
    },
    {
      title: 'To‘liq tahlil',
      emoji: '🔬',
      sents: {
        items: [
          { s: '{Kelajakda|hol} {ko‘plab|aniqlovchi} {kasblar|ega} {robotlarga|to‘ldiruvchi} {o‘tadi|kesim}.' },
          { s: '{Yosh|aniqlovchi} {mutaxassislar|ega} {yangi|aniqlovchi} {bilimlarni|to‘ldiruvchi} {tez|hol} {o‘zlashtiradi|kesim}.' },
          { s: '{Shuning uchun|kirish birikma}, {aziz|aniqlovchi} {do‘stlar|undalma}, kasbni hozirdan tanlang.' },
        ],
      },
    },
  ],

  'ot7-31': [
    {
      title: 'Batafsil: atama nima?',
      emoji: '🏷️',
      rule: 'Fan, texnika, kasb-hunar sohasiga oid tushunchani aniq ifodalovchi so‘z yoki birikma atama (termin) deyiladi. Atama odatda bir ma’noli bo‘ladi.',
      compare: {
        plain: true,
        labels: ['Umumiste’moldagi so‘z', 'Atama (veterinariya)'],
        rows: [
          { bad: 'kasallik tarqaldi', good: 'epizootiya boshlandi' },
          { bad: 'ukol qildi', good: 'emladi (vaksina yubordi)' },
          { bad: 'mol doktori', good: 'veterinar' },
          { bad: 'qo‘shimcha yem', good: 'ozuqabop qo‘shimcha' },
        ],
      },
    },
    {
      title: 'Taqlid so‘zlar',
      emoji: '🔊',
      rule: 'Narsa, hayvon, odamlarning ovozini yoki harakat-holatini aks ettiruvchi so‘zlar taqlid so‘zlar deyiladi. Takroriy taqlid so‘zlar chiziqcha bilan yoziladi: miyov-miyov, lip-lip.',
      tree: {
        root: 'Taqlid so‘zlar',
        branches: [
          { e: '👂', t: 'Tovushga taqlid', ex: ['vov-vov', 'miyov', 'g‘ing‘-g‘ing‘', 'taq-tuq', 'shildir-shildir'] },
          { e: '👀', t: 'Holatga taqlid', ex: ['lip-lip', 'yalt-yult', 'diking-diking', 'g‘ij-g‘ij'] },
        ],
      },
    },
  ],

  'ot7-32': [
    {
      title: 'Batafsil: matnning asosiy fikri',
      emoji: '🎯',
      steps: [
        { e: '1', t: 'Mavzu', d: 'Matn nima haqida? — veterinarlik kasbi haqida.' },
        { e: '2', t: 'Muammo', d: 'Muallif nimadan tashvishlanadi? — kasb qadrlanmayapti.' },
        { e: '3', t: 'Dalillar', d: 'Qanday misollar keltirgan? — vazifalari, ishlash joylari.' },
        { e: '4', t: 'Asosiy fikr', d: 'Muallif nima demoqchi? — veterinarlik muhim va hurmatga loyiq kasb.' },
      ],
    },
  ],

  'ot7-33': [
    {
      title: 'Batafsil: hozirgi va kelasi zamon',
      emoji: '⏱️',
      table: {
        head: ['Zamon', 'Qo‘shimchalar', 'Misollar'],
        rows: [
          ['Hozirgi zamon', '-yap, -yotib, -moqda', 'davolayapti, davolamoqda'],
          ['Hozirgi-kelasi zamon', '-a, -y', 'davolaydi, boradi'],
          ['Kelasi zamon (maqsad)', '-moqchi', 'davolamoqchi'],
          ['Kelasi zamon (gumon)', '-(a)r', 'davolar, borar'],
        ],
      },
    },
    {
      title: 'O‘tgan zamonning uch ma’nosi',
      emoji: '⬅️',
      compare: {
        plain: true,
        labels: ['Shakl', 'Qachon ishlatiladi?'],
        rows: [
          { bad: 'U fermaga bordi. (-di)', good: 'Ko‘rgan, aniq bilgan harakat.' },
          { bad: 'U fermaga boribdi. (-(i)b)', good: 'Eshitib bilgan yoki keyin bilgan harakat.' },
          { bad: 'U fermaga borgan. (-gan)', good: 'Oldin bo‘lgan, natijasi saqlangan harakat.' },
          { bad: 'U fermaga borgan edi. (-gan edi)', good: 'Uzoq o‘tmishda, boshqa harakatdan oldin.' },
        ],
      },
    },
  ],

  'ot7-34': [
    {
      title: 'Batafsil: iboralar',
      emoji: '🗝️',
      rule: 'Ikki va undan ortiq so‘zdan tashkil topib, bir butun ma’noni ko‘chma tarzda ifodalaydigan barqaror birikmalar ibora (frazeologizm) deyiladi. Iboraning ma’nosi uni tashkil etgan so‘zlar ma’nosidan kelib chiqmaydi.',
      sents: {
        items: [
          { s: 'Oqbo‘yin patni ko‘rib, {boshi garang bo‘ldi|nima qilishini bilmadi}.' },
          { s: 'Bo‘rini ko‘rgan Sodiq akaning {yetmish yetti tomiri tortishdi|qattiq g‘azablandi}.' },
          { s: 'Kuchukcha ilonga {chap berdi|qochib qutuldi}.' },
          { s: 'Onasi bolasini yo‘qotib, {ichi-tashi baravar yondi|qattiq kuyindi}.' },
        ],
      },
    },
  ],

  'ot7-35': [
    {
      title: 'Batafsil: tasviriy matn vositalari',
      emoji: '🎨',
      tree: {
        root: 'Tasvirlash vositalari',
        branches: [
          { e: '🌈', t: 'Sifat', d: 'Rang, shakl, hajm, xususiyat.', ex: ['kulrang', 'momiq', 'yashil ko‘zli'] },
          { e: '🪞', t: 'O‘xshatish', d: '-dek, -day, kabi, xuddi, go‘yo.', ex: ['paxmoq mo‘ynadek', 'xuddi koptokdek'] },
          { e: '🔊', t: 'Taqlid so‘z', d: 'Ovoz va harakat.', ex: ['xurrak otib', 'miyov-miyov'] },
          { e: '🧭', t: 'Ravish', d: 'Harakat qanday bajariladi.', ex: ['asta', 'erinib', 'sekin'] },
        ],
      },
    },
  ],

  'ot7-36': [
    {
      title: 'Batafsil: taqlid fe’llar yasalishi',
      emoji: '🛠️',
      rule: 'Taqlid so‘zlarga -la, -illa, -ira qo‘shimchalari qo‘shilib fe’l yasaladi: vov + illa = vovulla, miyov + la = miyovla, yalt + ira = yaltira.',
      morph: {
        items: [
          { parts: [{ t: 'vov', l: 'taqlid', c: 'blue' }, { t: 'ulla', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'vovullamoq' },
          { parts: [{ t: 'miyov', l: 'taqlid', c: 'blue' }, { t: 'la', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'miyovlamoq' },
          { parts: [{ t: 'yalt', l: 'taqlid', c: 'blue' }, { t: 'ira', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'yaltiramoq' },
          { parts: [{ t: 'g‘ing‘', l: 'taqlid', c: 'blue' }, { t: 'shi', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'g‘ingshimoq' },
        ],
      },
    },
  ],

  'ot7-37': [
    {
      title: 'Tasviriy matn: yaxshi va zaif namuna',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Zaif tasvir', 'Yaxshi tasvir'],
        rows: [
          { bad: 'Itim katta. U yaxshi.', good: 'Itim baland bo‘yli, qop-qora, yaltiroq junli. U har kuni meni darvoza oldida kutib oladi.' },
          { bad: 'Fermada ko‘p mol bor.', good: 'Keng fermada sigirlar sekin kavsh qaytaradi, buzoqlar esa onalariga «mo‘‘» deb talpinadi.' },
          { bad: 'Mushuk uxlayapti.', good: 'Momiq mushuk quyoshda koptokdek o‘ralib, xurrak otib uxlayapti.' },
        ],
      },
    },
  ],

  'ot7-38': [
    {
      title: 'Batafsil: hisob so‘zlari va sonlar imlosi',
      emoji: '🔢',
      rule: 'Son bilan kelgan ot ko‘plik qo‘shimchasini olmaydi: uchta kitob (uchta kitoblar emas). Pul miqdori raqam bilan yozilganda so‘m qisqartirilmaydi: 5 000 so‘m. Ko‘p xonali sonlar uch xonadan bo‘sh joy bilan ajratiladi.',
      compare: {
        rows: [
          { bad: 'beshta daftarlar', good: 'beshta daftar' },
          { bad: '5000so‘m, 5.000 so‘m', good: '5 000 so‘m' },
          { bad: '2 kg.', good: '2 kg', why: 'Qisqartma o‘lchov birligidan keyin nuqta qo‘yilmaydi.' },
          { bad: '1,5-litr', good: '1,5 litr', why: 'Kasr son va birlik ajratib.' },
        ],
      },
    },
  ],

  'ot7-39': [
    {
      title: 'Batafsil: hisob so‘zi bilan gap',
      emoji: '🧺',
      sents: {
        items: [
          { s: 'Bozordan {ikki kilogramm|sof hisob so‘zi} go‘sht oldik.' },
          { s: 'Mehmonlarga {bir choynak|vazifadosh} choy damladim.' },
          { s: 'Qishloqda {o‘n bosh|hisob so‘zi: hayvon} qoramol bor.' },
          { s: 'Daftardan {bir varaq|hisob so‘zi} qog‘oz yirtdim.' },
          { s: 'Uyimiz maktabdan {besh yuz metr|sof hisob so‘zi} narida.' },
        ],
      },
      memo: { e: '💡', d: '«Bosh» — hayvonlar, «nafar» — odamlar, «dona» — narsalar, «tup» — daraxtlar, «juft» — juft buyumlar uchun: besh nafar o‘quvchi, uch tup olma, bir juft poyabzal.' },
    },
  ],

  'ot7-40': [
    {
      title: 'Batafsil: shaxs-son qo‘shimchalari',
      emoji: '👥',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I shaxs', 'yozaman, yozdim', 'yozamiz, yozdik'],
          ['II shaxs', 'yozasan, yozding', 'yozasiz, yozdingiz'],
          ['III shaxs', 'yozadi, yozdi', 'yozadi(lar), yozdi(lar)'],
        ],
      },
      memo: { e: '💡', d: 'Hurmat ma’nosida birlikdagi kishiga ko‘plik shakli ishlatiladi: Ustozim keldilar. Siz kitob o‘qidingizmi?' },
    },
  ],

  'ot7-41': [
    {
      title: 'Batafsil: tahrir qilish qoidalari',
      emoji: '🖊️',
      steps: [
        { e: '1', t: 'Mazmun', d: 'Fikr mavzuga mosmi? Har bir xatboshida bitta asosiy fikr bormi?' },
        { e: '2', t: 'Takror', d: 'Bir so‘z ketma-ket takrorlanmayaptimi? Olmosh yoki ma’nodosh bilan almashtiring.' },
        { e: '3', t: 'Uslub', d: 'So‘zlashuv shakllari (ketvoradi, kelyapsla) bormi? Adabiy shaklga keltiring.' },
        { e: '4', t: 'Imlo va tinish', d: 'Har bir gap oxirida belgi bormi? Kirish so‘zlardan keyin vergul bormi?' },
      ],
    },
  ],

  'ot7-42': [
    {
      title: 'Batafsil: qarindoshlik so‘zlari',
      emoji: '👨‍👩‍👧',
      table: {
        head: ['So‘z', 'Kim?'],
        rows: [
          ['amaki', 'otaning aka-ukasi'],
          ['amma', 'otaning opa-singlisi'],
          ['tog‘a', 'onaning aka-ukasi'],
          ['xola', 'onaning opa-singlisi'],
          ['jiyan', 'opa-singil yoki aka-ukaning farzandi'],
          ['nevara', 'farzandning farzandi'],
          ['evara', 'nevaraning farzandi'],
          ['quda', 'farzandlari turmush qurgan oilalar'],
          ['kelin / kuyov', 'o‘g‘ilning xotini / qizning eri'],
        ],
      },
    },
  ],

  'ot7-43': [
    {
      title: 'Batafsil: otlarning lug‘aviy shakllari',
      emoji: '🧱',
      rule: 'Otlarga ko‘plik (-lar), kichraytirish-erkalash (-cha, -jon, -choq, -loq, -gina) va hurmat (-xon, -bek, -oy) ma’nolarini beruvchi qo‘shimchalar otning lug‘aviy shakllari deyiladi.',
      morph: {
        items: [
          { parts: [{ t: 'kitob', l: 'ot', c: 'blue' }, { t: 'cha', l: 'kichraytirish', c: 'rose' }], eq: 'kitobcha' },
          { parts: [{ t: 'qo‘zi', l: 'ot', c: 'blue' }, { t: 'choq', l: 'erkalash', c: 'rose' }], eq: 'qo‘zichoq' },
          { parts: [{ t: 'ota', l: 'ot', c: 'blue' }, { t: 'jon', l: 'erkalash', c: 'rose' }], eq: 'otajon' },
          { parts: [{ t: 'buva', l: 'ot', c: 'blue' }, { t: 'lar', l: 'hurmat', c: 'amber' }], eq: 'buvalar (hurmat)', d: 'Bitta kishiga -lar — hurmat ma’nosi.' },
        ],
      },
    },
    {
      title: '-lar qo‘shimchasining ma’nolari',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Hovlida {bolalar|ko‘plik} o‘ynayapti.' },
          { s: '{Bobomlar|hurmat} pensiyaga chiqdilar.' },
          { s: 'Kechqurun {Karimlar|oila, guruh} bizga mehmonga kelishdi.' },
          { s: 'Bugun {sovuqlar|kuchaytirish} tushdi.' },
        ],
      },
    },
  ],

  'ot7-44': [
    {
      title: 'Batafsil: ravish nima?',
      emoji: '🧭',
      rule: 'Ish-harakatning belgisini, bajarilish holatini, o‘rnini, vaqtini, sababini va maqsadini bildiruvchi so‘zlar ravish deyiladi. Ravish asosan fe’lga bog‘lanadi va gapda hol vazifasida keladi.',
      sents: {
        items: [
          { s: 'Bobom pensiyani {vaqtida|payt ravishi} oladilar.' },
          { s: 'Keksalar {sekin|holat ravishi} yuradi.' },
          { s: 'Mablag‘ni {tejab-tergab|holat ravishi} sarflash kerak.' },
          { s: 'Pochta {yaqinda|o‘rin ravishi} joylashgan.' },
          { s: 'Bobom {ataylab|maqsad ravishi} nevaralari uchun pul yig‘adilar.' },
        ],
      },
    },
  ],

  'ot7-45': [
    {
      title: 'Batafsil: ravishning ma’no turlari',
      emoji: '🌳',
      tree: {
        root: 'Ravish turlari',
        branches: [
          { e: '🚶', t: 'Holat', d: 'qanday? qay tarzda?', ex: ['tez, sekin', 'piyoda, birdan', 'do‘stona'] },
          { e: '📍', t: 'O‘rin', d: 'qayerda? qayerga?', ex: ['olg‘a, orqaga', 'yuqorida, uzoqda'] },
          { e: '⏰', t: 'Payt', d: 'qachon?', ex: ['bugun, kecha', 'hozir, ertalab'] },
          { e: '🔢', t: 'Miqdor-daraja', d: 'qancha? qay darajada?', ex: ['ko‘p, oz', 'juda, sal'] },
          { e: '❓', t: 'Sabab', d: 'nega?', ex: ['noiloj, chorasizlikdan'] },
          { e: '🎯', t: 'Maqsad', d: 'nima maqsadda?', ex: ['ataylab, jo‘rttaga'] },
        ],
      },
    },
    {
      title: 'Ravishlar imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'tez tez', good: 'tez-tez', why: 'Takroriy — chiziqcha.' },
          { bad: 'asta sekin', good: 'asta-sekin', why: 'Juft — chiziqcha.' },
          { bad: 'har doim, harkuni', good: 'har doim, har kuni', why: '«Har» ajratib.' },
          { bad: 'bir daniga, bir pas', good: 'birdaniga, birpas', why: 'Qo‘shma ravish — qo‘shib.' },
          { bad: 'bu kun, shu yil (ravish)', good: 'bugun, shu yil', why: '«Bugun» bir so‘z.' },
        ],
      },
    },
  ],

  'ot7-46': [
    {
      title: 'Batafsil: foiz va kasr sonlar',
      emoji: '％',
      rule: 'Foiz raqam bilan yozilganda % belgisi raqamga qo‘shib yoziladi: 15%. Qo‘shimcha belgidan keyin chiziqcha bilan qo‘shiladi: 15%ga yoki 15 foizga. Kasr son butun qism va vergul bilan yoziladi: 0,5; 2,5.',
      sents: {
        items: [
          { s: 'Pensionerlarga {10 foiz|foiz} chegirma beriladi.' },
          { s: 'Narx {yarim|kasr son} baravar arzonladi.' },
          { s: 'Mahsulotning {to‘rtdan bir|kasr son} qismi sotildi.' },
          { s: 'Bobom pensiyaning {uchdan birini|kasr son} tejaydilar.' },
        ],
      },
    },
  ],

  'ot7-47': [
    {
      title: 'II chorak qoidalari — bir sahifada',
      emoji: '🗺️',
      table: {
        head: ['Mavzu', 'Asosiy qoida', 'Misol'],
        rows: [
          ['Yuklama', '-mi, -chi, -gina qo‘shib; -da, -ku chiziqcha', 'kelasanmi, bilasan-ku'],
          ['Fe’l tuzilishi', 'qo‘shma — ajratib; juft, takroriy — chiziqcha', 'yordam berdi, yelib-yugurdi'],
          ['Gap bo‘laklari', 'bosh va ikkinchi darajali', 'ega, kesim, hol…'],
          ['Fe’l zamoni', 'o‘tgan, hozirgi, kelasi', 'bordi, boryapti, boradi'],
          ['Hisob so‘zi', 'son + o‘lchov + ot (ko‘pliksiz)', 'besh kilogramm olma'],
          ['Ot shakllari', 'kichraytirish, erkalash, hurmat', 'qo‘zichoq, otajon'],
          ['Ravish', 'holat, o‘rin, payt, miqdor', 'tez, yuqorida, bugun, ko‘p'],
        ],
      },
    },
  ],

  'ot7-48': [
    {
      title: 'Xatoni toping va tuzating',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: 'Uchta kitoblar oldim.', good: 'Uchta kitob oldim.' },
          { bad: 'Senham kelasanmi?', good: 'Sen ham kelasanmi?' },
          { bad: 'Asta sekin yurdi.', good: 'Asta-sekin yurdi.' },
          { bad: 'Yordamberdi.', good: 'Yordam berdi.' },
          { bad: 'Bilasanku!', good: 'Bilasan-ku!' },
          { bad: 'Har kuni ertalab tez tez yugurdi.', good: 'Har kuni ertalab tez-tez yugurdi.' },
        ],
      },
    },
  ],
};
