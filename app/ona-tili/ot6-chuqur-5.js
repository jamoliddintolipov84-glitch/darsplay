/* 6-sinf Ona tili — 111–136-darslar uchun qo‘shimcha batafsil slaydlar (ot6-chuqur-4.js dan keyin keladi). */

export const OT6_CH5 = {
  'ot6-111': [
    {
      title: 'Batafsil: uslublar bitta voqeada',
      emoji: '🔀',
      table: {
        head: ['Uslub', 'Saroy haqida gap'],
        rows: [
          ['So‘zlashuv', 'Voy, saroy zo‘r ekan-ku!'],
          ['Badiiy', 'Oqsaroy peshtoqi osmon bilan bo‘ylashib, ko‘k koshinlari quyoshda jilolanardi.'],
          ['Ilmiy', 'Oqsaroy XIV asr oxiri — XV asr boshida Shahrisabzda qurilgan saroy majmuasi.'],
          ['Rasmiy', 'Oqsaroy majmuasi davlat muhofazasiga olingan madaniy meros obyekti hisoblanadi.'],
          ['Publitsistik', 'Oqsaroy — ajdodlarimiz qudratining tosh yodgorligi, uni asrash burchimiz!'],
        ],
      },
    },
  ],

  'ot6-112': [
    {
      title: 'Batafsil: badiiy tasvir vositalari misollarda',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Favvoralar {kumushdek|o‘xshatish} jilolanardi.' },
          { s: 'Saroy devorlari {so‘zlardi|jonlantirish}.' },
          { s: 'Peshtoq {osmonga bo‘y cho‘zgan|ko‘chma ma’no}.' },
          { s: 'Suv {shildir-shildir|taqlid so‘z} oqardi.' },
          { s: '{Moviy|sifatlash} gumbazlar quyoshda yonardi.' },
        ],
      },
    },
  ],

  'ot6-113': [
    {
      title: 'Taqlid so‘zdan fe’l: yasalish jadvali',
      emoji: '🛠️',
      morph: {
        items: [
          { parts: [{ t: 'shildir', l: 'taqlid', c: 'blue' }, { t: 'a', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'shildiramoq' },
          { parts: [{ t: 'g‘uv', l: 'taqlid', c: 'blue' }, { t: 'illa', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'g‘uvillamoq' },
          { parts: [{ t: 'taq', l: 'taqlid', c: 'blue' }, { t: 'illa', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'taqillamoq' },
          { parts: [{ t: 'miyov', l: 'taqlid', c: 'blue' }, { t: 'la', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'miyovlamoq' },
          { parts: [{ t: 'yalt', l: 'taqlid', c: 'blue' }, { t: 'ira', l: 'yasovchi', c: 'rose' }, { t: 'moq', c: 'slate' }], eq: 'yaltiramoq' },
        ],
      },
    },
  ],

  'ot6-114': [
    {
      title: 'Taqlid so‘z yoki fe’l? — gapda farqlaymiz',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Taqlid so‘z (ravishdek)', 'Taqlid fe’l (kesim)'],
        rows: [
          { bad: 'Eshik taq-taq etdi.', good: 'Eshik taqilladi.' },
          { bad: 'Suv shildir-shildir oqadi.', good: 'Suv shildiraydi.' },
          { bad: 'Asalari g‘uv-g‘uv uchadi.', good: 'Asalari g‘uvillaydi.' },
        ],
      },
    },
  ],

  'ot6-115': [
    {
      title: 'Batafsil: huquqiy matn so‘zlari',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Kundalik so‘z', 'Huquqiy atama'],
        rows: [
          { bad: 'qoida', good: 'norma, modda' },
          { bad: 'ruxsat', good: 'huquq' },
          { bad: 'qilishi shart', good: 'burch, majburiyat' },
          { bad: 'qonunni buzish', good: 'huquqbuzarlik' },
          { bad: 'xalq', good: 'fuqarolar' },
        ],
      },
      memo: { e: '📖', t: 'Diqqat', d: 'Darslikdagi modda raqamlari eski tahrirdan. Amaldagi Konstitutsiya 2023-yil 30-aprel referendumida qabul qilingan (155 modda).' },
    },
  ],

  'ot6-116': [
    {
      title: 'Moddani o‘z so‘zimiz bilan aytamiz',
      emoji: '🗣️',
      compare: {
        plain: true,
        labels: ['Huquqiy matn', 'Sodda bayon'],
        rows: [
          { bad: 'Har kim bilim olish huquqiga ega.', good: 'Har bir bola va katta o‘qishi mumkin, buni hech kim taqiqlay olmaydi.' },
          { bad: 'Fuqarolar atrof tabiiy muhitga ehtiyotkorona munosabatda bo‘lishga majburdirlar.', good: 'Tabiatni asrash har birimizning burchimiz.' },
        ],
      },
    },
  ],

  'ot6-117': [
    {
      title: 'Batafsil: qonun matnidagi fe’l shakllari',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Qonun loyihasi Qonunchilik palatasiga {kiritiladi|majhul nisbat}.' },
          { s: 'Loyiha uch o‘qishda {muhokama qilinadi|majhul nisbat}.' },
          { s: 'Fuqarolar qonunga rioya qilishi {shart|modal so‘z}.' },
          { s: 'Hech kim qonundan ustun {turishi mumkin emas|taqiq}.' },
        ],
      },
      memo: { e: '💡', d: 'Huquqiy matnda majhul nisbat (-il, -in) va «shart», «mumkin emas», «majbur» so‘zlari ko‘p qo‘llanadi.' },
    },
  ],

  'ot6-118': [
    {
      title: 'Qoida: noto‘g‘ri va to‘g‘ri yozilishi',
      emoji: '🖊️',
      compare: {
        rows: [
          { bad: 'Kechikma!', good: 'O‘quvchi darsga o‘z vaqtida keladi.', why: 'Qoida hurmat bilan, umumiy shaklda.' },
          { bad: 'Telefon o‘ynash yomon.', good: 'Dars vaqtida telefondan foydalanilmaydi.' },
          { bad: 'Hamma tozalikka qarasin-da.', good: 'Har bir o‘quvchi sinf tozaligiga mas’ul.' },
        ],
      },
    },
  ],

  'ot6-119': [
    {
      title: 'Batafsil: buyruq-istak va shart-istak shakllari',
      emoji: '📝',
      table: {
        head: ['Shakl', 'Qo‘shimcha', 'Misol'],
        rows: [
          ['Buyruq-istak', '-ay, -ylik, -sin, -ing', 'O‘qiylik, himoya qilinsin, hurmat qiling'],
          ['Shart-istak', '-sa', 'Agar huquqing buzilsa, kattalarga ayt.'],
          ['Ijro (aniq)', 'zamon + shaxs-son', 'Bola bilim oladi, davlat himoya qiladi.'],
        ],
      },
    },
  ],

  'ot6-120': [
    {
      title: 'Batafsil: davlat organlari nomlari imlosi',
      emoji: '🏛️',
      compare: {
        rows: [
          { bad: 'oliy majlis', good: 'Oliy Majlis' },
          { bad: 'Qonunchilik Palatasi', good: 'Qonunchilik palatasi' },
          { bad: 'senat', good: 'Senat' },
          { bad: 'vazirlar mahkamasi', good: 'Vazirlar Mahkamasi' },
          { bad: 'Oliy Sud', good: 'Oliy sud' },
        ],
      },
      memo: { e: '💡', d: '«Prezident» so‘zi O‘zbekiston Respublikasi Prezidenti lavozimini bildirganda rasmiy matnda bosh harf bilan yoziladi.' },
    },
  ],

  'ot6-121': [
    {
      title: 'Tinglashdan oldin, davomida, keyin',
      emoji: '🎧',
      steps: [
        { e: '1', t: 'Oldin', d: 'Savollarni o‘qing, kalit so‘zlarni belgilang.' },
        { e: '2', t: 'Davomida', d: 'Sana, raqam, nomlarni qisqa yozib boring.' },
        { e: '3', t: 'Keyin', d: 'Javoblarni tekshiring, ikkilanganda mantiqqa tayaning.' },
      ],
    },
  ],

  'ot6-122': [
    {
      title: 'Batafsil: qisqartmaga qo‘shimcha qo‘shish',
      emoji: '🔤',
      rule: 'Bosh harflardan tuzilgan qisqartmalarga qo‘shimcha to‘g‘ridan to‘g‘ri, chiziqchasiz qo‘shiladi. Qo‘shimcha qisqartmaning oxirgi so‘ziga qarab tanlanadi.',
      compare: {
        rows: [
          { bad: 'BMT-ga', good: 'BMTga' },
          { bad: 'AQSH-ning', good: 'AQSHning' },
          { bad: 'ToshDTU-da', good: 'ToshDTUda' },
          { bad: 'O‘zMU-ga', good: 'O‘zMUga' },
        ],
      },
    },
  ],

  'ot6-124': [
    {
      title: 'Tasviriy matnni boyitamiz',
      emoji: '✨',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Boyitilgan'],
        rows: [
          { bad: 'Zalda odam ko‘p edi.', good: 'Keng zal hayajonli yuzlar bilan to‘lib-toshgan edi.' },
          { bad: 'Mehmon gapirdi.', good: 'Mehmon jilmayib, har bir so‘zini o‘ylab gapirardi.' },
          { bad: 'Hamma qarsak chaldi.', good: 'Zal gulduros qarsaklarga to‘ldi.' },
        ],
      },
    },
  ],

  'ot6-125': [
    {
      title: 'Taxmin va taklif iboralari',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Taxmin', 'Taklif'],
        rows: [
          { bad: 'Ehtimol, …', good: 'Taklif qilaman: …' },
          { bad: 'Shekilli, …', good: '… bo‘lsa, yaxshi bo‘lardi.' },
          { bad: 'Balki, …', good: 'Iltimos, … ko‘rib chiqsangiz.' },
          { bad: 'Menimcha, … bo‘lsa kerak.', good: '… qilishni so‘raymiz.' },
        ],
      },
      memo: { e: '✍️', d: '«Ehtimol», «balki», «menimcha» — kirish so‘zlar: ulardan keyin vergul qo‘yiladi.' },
    },
  ],

  'ot6-126': [
    {
      title: 'Batafsil: «deputat» so‘zi bilan birikmalar',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Xalq deputati|ot + ot} saylovchilar bilan uchrashdi.' },
          { s: 'Deputat {murojaatlarni|tushum kelishigi} ko‘rib chiqadi.' },
          { s: 'Saylovchilar {deputatga|jo‘nalish kelishigi} taklif yo‘lladi.' },
          { s: '{Deputatlik|-lik bilan yasalgan ot} vakolati besh yil davom etadi.' },
        ],
      },
    },
  ],

  'ot6-127': [
    {
      title: 'Saylov atamalari: uchastka va okrug',
      emoji: '🗳️',
      compare: {
        plain: true,
        labels: ['Saylov uchastkasi', 'Saylov okrugi'],
        rows: [
          { bad: 'Ovoz beriladigan joy (maktab, madaniyat uyi)', good: 'Deputat saylanadigan hudud' },
          { bad: 'Kichik — bir necha mahalla', good: 'Katta — bir necha uchastka' },
          { bad: '«Biz 15-uchastkada ovoz berdik.»', good: '«Bu okrugdan bitta deputat saylanadi.»' },
        ],
      },
    },
  ],

  'ot6-128': [
    {
      title: 'Batafsil: fikrni asoslash qolipi',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Fikr', d: 'Menimcha, avval kutubxonani ta’mirlash kerak.' },
        { e: '2', t: 'Sabab', d: 'Chunki kitoblar namdan buzilmoqda.' },
        { e: '3', t: 'Misol', d: 'Masalan, o‘tgan oy 50 ta kitob yaroqsiz bo‘ldi.' },
        { e: '4', t: 'Xulosa', d: 'Shuning uchun bu birinchi o‘rinda turadi.' },
      ],
    },
  ],

  'ot6-129': [
    {
      title: 'Adolatli saylov tamoyillari',
      emoji: '⚖️',
      cards: [
        { e: '🙋', t: 'Umumiy', d: 'Hamma teng qatnashadi.' },
        { e: '🟰', t: 'Teng', d: 'Har kimning bitta ovozi bor.' },
        { e: '🤫', t: 'Yashirin', d: 'Kimga ovoz bergani sir saqlanadi.' },
        { e: '🙂', t: 'Erkin', d: 'Hech kim majburlamaydi.' },
      ],
    },
  ],

  'ot6-130': [
    {
      title: 'Batafsil: millat va davlat nomlari imlosi',
      emoji: '🌍',
      compare: {
        rows: [
          { bad: 'O‘zbek xalqi', good: 'o‘zbek xalqi', why: 'Millat nomi kichik harf bilan.' },
          { bad: 'qozog‘iston', good: 'Qozog‘iston', why: 'Davlat nomi bosh harf bilan.' },
          { bad: 'Rus tili', good: 'rus tili' },
          { bad: 'tojikiston Respublikasi', good: 'Tojikiston Respublikasi' },
        ],
      },
    },
  ],

  'ot6-131': [
    {
      title: 'Batafsil: kirish so‘zlarning ma’no guruhlari',
      emoji: '🗂️',
      table: {
        head: ['Ma’no', 'Kirish so‘zlar', 'Misol'],
        rows: [
          ['Ishonch', 'albatta, shubhasiz', 'Albatta, qarzni qaytaraman.'],
          ['Gumon', 'ehtimol, balki, shekilli', 'Ehtimol, u unutgandir.'],
          ['Tartib', 'birinchidan, nihoyat', 'Birinchidan, va’dada turish kerak.'],
          ['Manba', 'menimcha, aytishlaricha', 'Menimcha, u uyalgan.'],
          ['His', 'afsuski, baxtimizga', 'Afsuski, rangi quv o‘chdi.'],
        ],
      },
    },
  ],

  'ot6-132': [
    {
      title: 'Esdalik matni tili',
      emoji: '📔',
      sents: {
        items: [
          { s: '{Bolaligimda|payt} oilamiz kechqurun bir dasturxon atrofida yig‘ilardi.' },
          { s: 'Otam {doim|payt ravishi} kitob haqida gapirib berardi.' },
          { s: 'O‘sha suhbatlar {hali-hanuz|payt} yodimda.' },
          { s: '{Endi tushunamanki,|xulosa} ular hayotimni o‘zgartirgan.' },
        ],
      },
    },
  ],

  'ot6-133': [
    {
      title: 'Mustaqil so‘zlar — so‘roqlari bilan',
      emoji: '❓',
      table: {
        head: ['Turkum', 'So‘roq', 'Misol'],
        rows: [
          ['Ot', 'kim? nima?', 'kitob, Navoiy'],
          ['Sifat', 'qanday? qaysi?', 'qiziqarli, yangi'],
          ['Son', 'nechta? nechanchi?', 'besh, beshinchi'],
          ['Olmosh', 'turkum o‘rnida', 'u, bu, kim'],
          ['Fe’l', 'nima qildi?', 'o‘qidi, yozadi'],
          ['Ravish', 'qanday? qachon? qayerda?', 'tez, bugun, yuqorida'],
        ],
      },
    },
  ],

  'ot6-135': [
    {
      title: 'Ko‘p uchragan imlo xatolari — eslatma',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: 'qishloqga', good: 'qishloqqa' },
          { bad: 'BMT-ga', good: 'BMTga' },
          { bad: 'tez tez', good: 'tez-tez' },
          { bad: 'olibkeldi', good: 'olib keldi' },
          { bad: 'XIX-asr', good: 'XIX asr' },
          { bad: 'Bilasanku', good: 'Bilasan-ku' },
        ],
      },
    },
  ],

  'ot6-136': [
    {
      title: '6-sinf imlo qoidalari — bir sahifada',
      emoji: '🗺️',
      table: {
        head: ['Qoida', 'Misol'],
        rows: [
          ['Qo‘shma so‘z — qo‘shib', 'belbog‘, qimmatbaho, Oqtepa'],
          ['Juft va takroriy — chiziqcha', 'katta-kichik, tez-tez, shildir-shildir'],
          ['-ga / -ka / -qa', 'bankka, qishloqqa, lekin tog‘ga, bargga'],
          ['Qisqartma + qo‘shimcha', 'BMTga, SMSni'],
          ['Sonlar', '1869-yil, XIX asr, 10 kg'],
          ['Ko‘makchi fe’l — ajratib', 'o‘qib chiqdi, ayta oldi'],
          ['Yuklama', 'kelasanmi, bilasan-ku'],
        ],
      },
    },
  ],
};
