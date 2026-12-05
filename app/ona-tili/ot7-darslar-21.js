/* 7-sinf Ona tili — 101–102-darslar (darslik: «Ona tili 7», RTM, 2022, 207–219-betlar). Uyga vazifa yo‘q. */

export const OT7_D21 = {
  /* ───────────── 101-dars. CHSB tahlili ───────────── */
  'ot7-101': [
    {
      title: '4-CHSB tahlili',
      emoji: '🔬',
      text: 'Yil davomida eng ko‘p uchragan xatolarni jamoaviy tahrir orqali tuzatamiz.',
      steps: [
        { e: '1', t: '3 guruh', d: 'Imloviy, ishoraviy va uslubiy xatolar guruhi.' },
        { e: '2', t: 'Tahrir', d: 'Har guruh matndagi o‘z turidagi xatolarni topadi.' },
        { e: '3', t: 'Almashish', d: 'Tahrirlangan matnni boshqa guruh tekshiradi.' },
        { e: '4', t: 'Solishtirish', d: 'Ustoz matni bilan qiyoslab, qolib ketgan xatolarni topamiz.' },
      ],
    },
    {
      title: 'Tahrir qilamiz',
      emoji: '✏️',
      compare: {
        labels: ['Xato', 'To‘g‘ri'],
        rows: [
          { bad: 'Tadbirga ko‘p insonlar keldi.', good: 'Tadbirga ko‘p kishi keldi.', why: 'uslubiy' },
          { bad: 'Biz 2023 yil Xivaga bordik.', good: 'Biz 2023-yilda Xivaga bordik.', why: 'imloviy' },
          { bad: 'Nahotki shunday bo‘lsa', good: 'Nahotki shunday bo‘lsa?!', why: 'ishoraviy' },
          { bad: 'yoqilg‘i quyish shoxobchasi', good: 'yonilg‘i quyish shoxobchasi', why: 'uslubiy' },
          { bad: 'o‘rtoqimga xat yozdim', good: 'o‘rtog‘imga xat yozdim', why: 'imloviy' },
        ],
      },
    },
    {
      title: 'Fikr bildirish odobi',
      emoji: '🗣️',
      text: 'Sinfdoshingiz ishiga baho berganda «Zo‘r», «Yoqmadi» deb qo‘ymang — aynan nimasi yaxshi yoki yomonligini ayting.',
      compare: {
        plain: true,
        labels: ['Umumiy gap', 'Aniq fikr'],
        rows: [
          { bad: 'Juda ajoyib!', good: 'O‘xshatishlaring jonli: «oy ma’yus mung‘ayib» degani yoqdi.' },
          { bad: 'Menga yoqmadi.', good: 'Xulosa yo‘q, matn birdan tugab qolgan.' },
        ],
      },
    },
  ],

  /* ───────────── 102-dars. Yakuniy dars. Ta’til topshiriqlari ───────────── */
  'ot7-102': [
    {
      title: 'Yil yakuni!',
      emoji: '🎉',
      art: 'alloma',
      text: '7-sinf ona tili kursini yakunladik. Bu yil 102 dars, 20 dan ortiq mavzu, 6 ta BSB va 4 ta CHSB bosib o‘tildi.',
      poem: {
        lines: ['Ilmsiz iliksiz so‘ngak kabi bo‘shdir, iliksiz so‘ngakka qo‘l urilmaydi.', 'Bilimli kishi kerakli so‘zni so‘zlaydi, keraksiz so‘zni ko‘mib tashlaydi.'],
        author: 'Ahmad Yugnakiy',
      },
    },
    {
      title: 'Yil davomida o‘rganganlarimiz',
      emoji: '🗺️',
      tree: {
        root: '7-sinf ona tili',
        branches: [
          { e: '🔤', t: 'Imlo', ex: ['tovush o‘zgarishlari', 'qisqartmalar', 'sanalar', 'o‘zlashmalar'] },
          { e: '🧩', t: 'Grammatika', ex: ['olmosh', 'sifat', 'fe’l zamonlari', 'kelishik', 'egalik', '-lar'] },
          { e: '❗', t: 'Tinish belgilari', ex: ['tire', 'qo‘shaloq belgilar', 'ikki nuqta', 'nuqtali vergul'] },
          { e: '📝', t: 'Matn', ex: ['tasviriy', 'tavsifiy', 'e’lon', 'tarjimayi hol', 'esse'] },
          { e: '🎤', t: 'Nutq', ex: ['gap urg‘usi', 'notiqlik', 'dalil va fikr'] },
        ],
      },
    },
    {
      title: 'Yozda unutmaslik uchun',
      emoji: '🔁',
      text: 'Ta’limdagi kuzatishlarga ko‘ra, o‘quvchilar yozda o‘tgan yil bilimini ko‘p unutadi — chunki takrorlamaydi. Oralatib takrorlang!',
      steps: [
        { e: '📅', t: 'Haftada bir marta', d: '15 daqiqa — bitta mavzuni takrorlash.' },
        { e: '📚', t: 'Har kuni o‘qish', d: 'Kamida 10 sahifa badiiy kitob.' },
        { e: '✍️', t: 'Kundalik', d: 'Har kuni 3–4 gap yozing — imlo mustahkamlanadi.' },
        { e: '🎧', t: 'Tinglash', d: 'Audiokitob va suhbatlar — so‘z boyligi uchun.' },
      ],
    },
    {
      title: 'Ta’til topshirig‘i',
      emoji: '📒',
      cards: [
        { e: '🖋️', t: 'Allomalar o‘gitlari', d: 'Yondaftarchaga hikmatli so‘zlarni yozib boring.' },
        { e: '📖', t: 'Kitobcha', d: 'To‘plagan o‘gitlardan bezakli kitobcha yasang.' },
        { e: '🎁', t: 'Bilimlar kuni', d: 'Kitobcha bilan sinfdoshlaringizni 1-sentyabrda tabriklang.' },
      ],
      memo: { e: '📚', d: 'Yozgi mutolaa uchun: O‘tkir Hoshimovning «Dunyoning ishlari» — onaga mehr haqida ta’sirli hikoyalar.' },
    },
  ],
};
