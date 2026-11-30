/* 8-sinf Ona tili — V bob «Soha va kasblar» (darslik, 2025: 87–110-betlar). */
import { A8 } from './ot8-audio';

export const OT8_D5 = {
  /* ───────────── 1-dars. «Kelajak kasblari» ───────────── */
  'kelajak-kasblari': [
    {
      title: '«Kelajak kasblari»',
      emoji: '🚀',
      text: 'Yangi bob — «Soha va kasblar». Maqola (gazeta.uz) uchta savol bilan boshlanadi: kelajak uchun eng yaxshi kasb qaysi? Qaysi sohada katta daromad topish mumkin? Qanday mutaxassislarga talab yuqori?',
      art: 'kasb',
      memo: { e: '🤖', t: 'Muallif ogohlantiradi', d: 'Avtomatlashtirish yoki sun’iy idrok bajara oladigan kasblar texnologiya rivojlangan sari ahamiyatini yo‘qotishi mumkin.' },
    },
    {
      title: 'Yaqin 5 yilda talab yuqori kasblar',
      emoji: '📈',
      cards: [
        { e: '📋', t: 'Loyiha menejeri', d: 'Loyiha maqsadi va rejasini belgilaydi, jamoani boshqaradi.' },
        { e: '💻', t: 'Dasturchi', d: 'Dasturiy ta’minot yaratadi; malakali dasturchiga yuqori haq to‘lanadi.' },
        { e: '🥽', t: 'Virtual olam dizayneri', d: 'VR qurilmalar uchun virtual muhit yaratadi.' },
        { e: '📣', t: 'Marketing mutaxassisi', d: 'Tovarni targ‘ib qiladi, brend imiji va obro‘sini oshiradi.' },
      ],
    },
    {
      title: 'Muallifning asosiy fikri',
      emoji: '⭐',
      rule: 'Jamiyat uchun keraksiz kasbning o‘zi yo‘q. Istalgan soha obro‘yini oshirish unda ishlayotgan shaxslarga bog‘liq.',
      ruleLabel: 'Asosiy g‘oya',
      compare: {
        plain: true,
        labels: ['Kasb tanlashda kam ahamiyatli', 'Ko‘proq hisobga oling'],
        rows: [
          { bad: 'Kasbning «obro‘li» sanalishi', good: 'O‘z qobiliyatingiz' },
          { bad: 'Do‘stlar tanlovi', good: 'O‘z qiziqishingiz' },
          { bad: 'Faqat hozirgi moda', good: 'Kasbning kelajakdagi istiqboli' },
        ],
      },
    },
    {
      title: 'Yangi so‘zlar (5.1)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['menejer', 'maxsus tayyorgarlikka ega malakali ish boshqaruvchi'],
          ['investor', 'mablag‘ kirituvchi shaxs yoki tashkilot'],
          ['moliya', 'pul mablag‘larini shakllantirish va sarflash tizimi'],
          ['virtual', 'dasturiy muhitda yaratilgan, noreal'],
          ['marketing', 'mahsulotni ishlab chiqarish va sotish bilan shug‘ullanuvchi soha'],
        ],
      },
      sents: {
        title: 'Gapda',
        items: [
          { s: 'Loyiha {menejeri|so‘z} jamoaga vazifa taqsimladi.' },
          { s: '{Virtual|so‘z} muzeyda dunyo obidalarini ko‘rish mumkin.' },
          { s: 'Kompaniya yangi {investor|so‘z} topdi.' },
        ],
      },
    },
    {
      title: 'Hunar haqida maqollar (5.4)',
      emoji: '🛠️',
      compare: {
        plain: true,
        labels: ['Maqolning boshi', 'Davomi'],
        rows: [
          { bad: 'Hunar bo‘lsa qo‘lingda,', good: 'non topilar yo‘lingda.' },
          { bad: 'Hunar — oqar buloq,', good: 'ilm — yonar chiroq.' },
          { bad: 'Hunar oshatar,', good: 'mehnat yashnatar.' },
          { bad: 'Hunarsizning qirqimi uzun,', good: 'hunarlining — bichimi.' },
          { bad: 'Har hunarning o‘z siri bor,', good: 'har ishning o‘z yeri bor.' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Tovush ortishi. Variantdosh so‘zlar ───────────── */
  'tovush-ortishi': [
    {
      title: 'Tovush ortishi',
      emoji: '➕',
      text: '«Istalgan sohaning obro‘yini» — obro‘ + i qo‘shilganda o‘rtaga «y» tovushi orttirildi. Bunday hodisa tovush ortishi deyiladi.',
      rule: 'Nutqda tovush ortishi hodisasi kuzatiladi. Talaffuzda ba’zan tovush ortsa-da, u yozuvda har doim ham aks etavermaydi. Yozma nutqdagi tovush ortishi imloda aks etadi.',
      tree: {
        root: 'Tovush ortishi',
        branches: [
          { e: '🗣️', t: 'Faqat talaffuzda', d: 'Yozilmaydi!', ex: ['oyila → oila', 'tabiyat → tabiat', 'doyim → doim', 'kelayapti → kelyapti'] },
          { e: '✍️', t: 'Yozuvda ham', d: 'Imloda aks etadi.', ex: ['u + ga → unga', 'shu + dan → shundan', 'isi + q → issiq', 'ye + il → yeyilmoq'] },
        ],
      },
    },
    {
      title: 'Yozuvda aks etadigan tovush ortishi',
      emoji: '✍️',
      morph: {
        items: [
          { parts: [{ t: 'u' }, { t: 'n', l: 'orttirildi', c: 'rose' }, { t: 'ga', c: 'amber' }], eq: 'unga' },
          { parts: [{ t: 'bu' }, { t: 'n', l: 'orttirildi', c: 'rose' }, { t: 'dan', c: 'amber' }], eq: 'bundan' },
          { parts: [{ t: 'tib' }, { t: 'b', l: 'orttirildi', c: 'rose' }, { t: 'iy', c: 'violet' }], eq: 'tibbiy' },
          { parts: [{ t: 'his' }, { t: 's', l: 'orttirildi', c: 'rose' }, { t: 'iy', c: 'violet' }], eq: 'hissiy' },
          { parts: [{ t: 'mavqe' }, { t: 'y', l: 'orttirildi', c: 'rose' }, { t: 'i', c: 'firuza' }], eq: 'mavqeyi' },
          { parts: [{ t: 'de' }, { t: 'y', l: 'orttirildi', c: 'rose' }, { t: 'ish', c: 'violet' }], eq: 'deyish' },
        ],
      },
    },
    {
      title: 'Talaffuz va yozuv farqi',
      emoji: '👂',
      compare: {
        labels: ['Shunday aytiladi, lekin yozilmaydi', 'Shunday yoziladi'],
        rows: [
          { bad: 'oyila', good: 'oila' },
          { bad: 'tabiyat', good: 'tabiat' },
          { bad: 'doyim', good: 'doim' },
          { bad: 'shoyir', good: 'shoir' },
          { bad: 'kelayapti', good: 'kelyapti' },
          { bad: 'orzuyim', good: 'orzum' },
        ],
      },
    },
    {
      title: 'Tovush o‘zgarishlari jadvali (5.8)',
      emoji: '🧭',
      sents: {
        items: [
          { s: '{Undan|ortish} bu xabarni eshitish og‘ir edi.' },
          { s: '{Unga|ortish} havasim keladi.' },
          { s: 'Uning {avzoyi|ortish} buzilgan edi.' },
          { s: '{Issiq|ortish} joyingni sovitma.' },
          { s: 'Bu mening {o‘g‘lim|tushish}.' },
          { s: '{Qulog‘idan|almashish} kun ko‘rinadi.' },
        ],
      },
    },
    {
      title: 'Variantdosh so‘zlar',
      emoji: '🔀',
      text: 'Bir so‘z ikki xil yozilishi mumkin — va ikkalasi ham to‘g‘ri!',
      rule: 'Variantdosh so‘zlar bir so‘zning turli imlo ko‘rinishlaridir. Ularning har biri imloviy jihatdan to‘g‘ri sanaladi: sog‘lik/sog‘liq, nevara/nabira.',
      morph: {
        items: [
          { parts: [{ t: 'podsho', c: 'blue' }, { t: 'podshoh', c: 'blue' }] },
          { parts: [{ t: 'kabutar', c: 'rose' }, { t: 'kaptar', c: 'rose' }] },
          { parts: [{ t: 'imon', c: 'firuza' }, { t: 'iymon', c: 'firuza' }] },
          { parts: [{ t: 'arava', c: 'amber' }, { t: 'arba', c: 'amber' }] },
          { parts: [{ t: 'igna', c: 'violet' }, { t: 'nina', c: 'violet' }] },
          { parts: [{ t: 'shabboda', c: 'orange' }, { t: 'shabada', c: 'orange' }] },
        ],
      },
      memo: { e: '⚠️', d: 'Bir matnda variantdosh so‘zning bitta shaklini qo‘llang. Bir o‘rinda «sog‘lik» yozgan bo‘lsangiz, keyingi o‘rinda «sog‘liq» yozmang.' },
    },
    {
      title: 'Variantdoshmi yoki paronim? (5.11–5.12)',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Variantdosh (ma’no bir)', 'Paronim (ma’no boshqa)'],
        rows: [
          { bad: 'arava — arba', good: 'raso (yetuk) — rosa (juda)' },
          { bad: 'adab — odob', good: 'xalos (qutulish) — xolos (faqat)' },
          { bad: 'beg — bek', good: 'abzal — afzal' },
          { bad: 'baravar — barobar', good: 'servis — serviz' },
          { bad: 'jinday — jindak', good: 'bolalik — bolali' },
        ],
      },
    },
    {
      title: 'Antonimlar maqollarda (5.9)',
      emoji: '☯️',
      sents: {
        items: [
          { s: 'Ilm {ko‘p|antonim}, umr {oz|antonim}.' },
          { s: '{Avval|antonim} o‘rgan, {keyin|antonim} o‘rgat.' },
          { s: 'Bilimliga dunyo {yorug‘|antonim}, bilimsizga — {qorong‘i|antonim}.' },
          { s: 'Ilm — {yorug‘lik|antonim}, jaholat — {zulmat|antonim}.' },
          { s: 'Hunarning avvali {achchiq|antonim}, so‘ngi — {shirin|antonim}.' },
        ],
      },
    },
  ],

  /* ───────────── 3-dars. «Ko‘ngil shamchirog‘i» ───────────── */
  'kongil-shamchirogi': [
    {
      title: '«Ko‘ngil shamchirog‘i»',
      emoji: '🕯️',
      text: '«Yoshlik» jurnalidan olingan matnda adabiyotshunos olima, professor Suyima G‘aniyeva o‘z hayoti va ilm yo‘li haqida hikoya qiladi.',
      quote: { text: 'Dunyoda ilmdan o‘zga najot yo‘q va bo‘lmagay.', by: 'Imom al-Buxoriy' },
    },
    {
      title: 'Ilm yo‘li',
      emoji: '🧗',
      steps: [
        { e: '🎓', t: 'Talabalik', d: 'Ustozlar tavsiyasi bilan she’r yodlash va ifodali o‘qish mumtoz adabiyotga mehr uyg‘otgan.' },
        { e: '1956', t: 'Dissertatsiya', d: 'Leningrad davlat universitetida nomzodlik dissertatsiyasini yoqlagan.' },
        { e: '🎁', t: 'Navoiyga sovg‘a', d: 'Ustozi muhokamani Navoiy tavallud kuniga belgilagan: «Hazratga go‘zal sovg‘a bo‘ladi».' },
        { e: '1961', t: '«Majolis un-nafois»', d: 'Navoiy asarining ilmiy-tanqidiy matni nashr etilgan.' },
      ],
    },
    {
      title: 'Qiyinchiliklar va xulosa',
      emoji: '❄️',
      text: 'Olima urushdan keyingi og‘ir yillarda o‘qiganini eslaydi:',
      cards: [
        { e: '🪑', t: 'Sharoit', d: 'Darsxona va stol-stul yetishmagan.' },
        { e: '🥶', t: 'Sovuq', d: 'Qishda auditoriyalar sovuq bo‘lgan.' },
        { e: '🌾', t: 'Paxta', d: 'Kuzda uch oylab paxtaga safarbar qilingan.' },
      ],
      memo: [
        { e: '🕯️', t: 'Asosiy fikr', d: 'Ilm, kitob — ko‘ngil shamchirog‘i.' },
        { e: '👨‍👩‍👧', t: 'Ikkinchi fikr', d: 'Farzand tarbiyasi faqat davlat ishi emas, oilaning ham uhdasi.' },
      ],
    },
    {
      title: 'Yangi so‘zlar (5.13)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['mubolag‘a', 'narsa yoki hodisani bo‘rttirib ko‘rsatish'],
          ['mumtoz', 'klassik, millat faxri hisoblangan'],
          ['auditoriya', 'ma’ruza o‘tkaziladigan xona'],
          ['dissertatsiya', 'ilmiy daraja uchun yoziladigan tadqiqot'],
          ['uhda', 'biror ishni bajara olish, eplash'],
          ['voris', 'merosxo‘r'],
        ],
      },
    },
    {
      title: 'Matn turlari (5.16)',
      emoji: '🗂️',
      tree: {
        root: 'Matn turlari',
        branches: [
          { e: '📖', t: 'Hikoya', d: 'Voqealar ketma-ket bayon qilinadi; qahramon va uning kechinmalari bor.', ex: ['«Ko‘ngil shamchirog‘i»'] },
          { e: '🖼️', t: 'Tasvir', d: 'Joy, shaxs yoki narsaning ko‘rinishi, o‘ziga xosligi chiziladi.', ex: ['momoning ayvoni'] },
          { e: '⚖️', t: 'Muhokama', d: 'Munozarali masala, fikr va uni isbotlovchi dalillar.', ex: ['«Kelajak kasblari»'] },
        ],
      },
      memo: { d: 'Aniqlash usuli: matn «nima bo‘ldi?» desa — hikoya, «qanday?» desa — tasvir, «nega?» desa — muhokama.' },
    },
    {
      title: 'Matnga oid hukmlar (5.15)',
      emoji: '✅',
      compare: {
        labels: ['Noto‘g‘ri hukm', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Adabiyotga qiziqishi bolaligidan boshlangan.', good: 'Qiziqish talabalik yillarida paydo bo‘lgan.' },
          { bad: 'Farzandlari uning yo‘lini tanlamaganidan norozi.', good: '«Ilmda hamjihatmiz» — u farzandlaridan mamnun.' },
        ],
      },
      memo: { e: '✔️', d: 'To‘g‘ri hukm: olimaning yutuqlarida ustozlarining katta hissasi bor.' },
    },
  ],

  /* ───────────── 4-dars. Fe’l nisbatlari ───────────── */
  'fel-nisbatlari': [
    {
      title: 'Fe’l nisbatlari',
      emoji: '🎬',
      text: '«O‘qidi» va «o‘qitdi», «yuvdi» va «yuvindi» — farq nimada? Harakatni kim bajaryapti va kimga ta’sir qilyapti — buni nisbat qo‘shimchalari aytib beradi.',
      rule: 'Nisbat qo‘shimchalari ish-harakat va uning bajaruvchisi orasidagi munosabatni ifodalaydi.',
      compare: {
        plain: true,
        labels: ['Fe’l', 'Juftining farqi (5.19)'],
        rows: [
          { bad: 'o‘qidi', good: 'o‘qitdi — boshqaga o‘qitdi' },
          { bad: 'yuvdi', good: 'yuvindi — o‘zini yuvdi' },
          { bad: 'bajardi', good: 'bajarildi — bajaruvchi noma’lum' },
          { bad: 'tozaladim', good: 'tozalashdi — bir necha kishi' },
        ],
      },
    },
    {
      title: 'Beshta nisbat',
      emoji: '🖐️',
      tree: {
        root: 'Fe’l nisbatlari',
        branches: [
          { e: '🎯', t: 'Aniq', d: 'Bajaruvchi ma’lum. Qo‘shimchasiz.', ex: ['o‘qidi', 'yozdi'] },
          { e: '🪞', t: 'O‘zlik', d: 'Harakat bajaruvchining o‘zi ustida. -(i)n, -(i)l', ex: ['yuvindi', 'qiynaldi'] },
          { e: '❓', t: 'Majhul', d: 'Bajaruvchi noma’lum. -(i)l, -(i)n', ex: ['yozildi', 'ko‘rindi'] },
          { e: '👉', t: 'Orttirma', d: 'Boshqa birov ta’sirida. -t, -dir, -giz, -ir, -ar, -iz', ex: ['o‘qitdi', 'yozdirdi'] },
          { e: '🤝', t: 'Birgalik', d: 'Bir necha kishi bajaradi. -(i)sh', ex: ['ko‘rishdi', 'yozishdi'] },
        ],
      },
    },
    {
      title: 'Bitta fe’l — besh nisbat',
      emoji: '🧪',
      morph: {
        items: [
          { parts: [{ t: 'yuv', l: 'aniq' }], eq: 'Ona idishni yuvdi.' },
          { parts: [{ t: 'yuv', l: 'asos' }, { t: 'in', l: 'o‘zlik', c: 'rose' }], eq: 'Bola yuvindi.' },
          { parts: [{ t: 'yuv', l: 'asos' }, { t: 'il', l: 'majhul', c: 'firuza' }], eq: 'Idishlar yuvildi.' },
          { parts: [{ t: 'yuv', l: 'asos' }, { t: 'dir', l: 'orttirma', c: 'amber' }], eq: 'Ona qiziga idish yuvdirdi.' },
          { parts: [{ t: 'yuv', l: 'asos' }, { t: 'ish', l: 'birgalik', c: 'violet' }], eq: 'Opa-singillar idish yuvishdi.' },
        ],
      },
    },
    {
      title: 'Darslikdagi misollar',
      emoji: '📚',
      sents: {
        items: [
          { s: 'Anvar Navoiyning «Xamsa» asarini {o‘qidi|aniq}.' },
          { s: 'Anvar ba’zi so‘zlar ma’nosini tushuna olmay {qiynaldi|o‘zlik}.' },
          { s: 'Tadbirda qiziqarli sahna ko‘rinishlari namoyish {etildi|majhul}.' },
          { s: 'Ustoz o‘quvchilarga Navoiy g‘azallarini tahlil {qildirdi|orttirma}.' },
          { s: 'O‘quvchilar filmni katta qiziqish bilan tomosha {qilishdi|birgalik}.' },
        ],
      },
    },
    {
      title: 'Ikki nisbat qo‘shimchasi bir fe’lda',
      emoji: '🔗',
      text: 'Nisbat qo‘shimchalari bir fe’lga birdan ortiq qo‘shilishi mumkin.',
      morph: {
        items: [
          { parts: [{ t: 'tashkillash', l: 'asos' }, { t: 'tir', l: 'orttirma', c: 'amber' }, { t: 'il', l: 'majhul', c: 'firuza' }, { t: 'adi', c: 'slate' }], eq: 'majhul nisbat' },
          { parts: [{ t: 'yoz', l: 'asos' }, { t: 'dir', l: 'orttirma', c: 'amber' }, { t: 'il', l: 'majhul', c: 'firuza' }, { t: 'di', c: 'slate' }], eq: 'majhul nisbat' },
        ],
      },
      memo: { e: '🔑', d: 'Fe’lning nisbati oxirgi nisbat qo‘shimchasiga ko‘ra belgilanadi.' },
    },
    {
      title: 'Nisbatdagi xatolar (5.22)',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'Bu ibora ko‘p xato qo‘llaniladi.', good: 'Bu ibora ko‘p xato qo‘llanadi.', why: 'Majhul nisbat ikki marta qo‘shilmaydi.' },
          { bad: 'Aytilingan ishni bajaringlar.', good: 'Aytilgan ishni bajaringlar.' },
          { bad: 'O‘tqazilishi kutilayotgan tadbir', good: 'O‘tkazilishi kutilayotgan tadbir', why: 'Tadbir o‘tkaziladi, ko‘chat o‘tqaziladi.' },
          { bad: 'She’r o‘qitgizib ko‘rdi.', good: 'She’r o‘qittirib ko‘rdi.' },
          { bad: 'Kitoblarni tez orada o‘qib chiqiladi.', good: 'Kitoblar tez orada o‘qib chiqiladi.' },
        ],
      },
    },
    {
      title: 'Hujjatlarda nisbat',
      emoji: '📄',
      text: 'Rasmiy hujjatlarda ko‘pincha majhul nisbat ishlatiladi — muhimi harakat, kim bajargani emas:',
      sents: {
        items: [
          { s: 'Majlisda yangi reja {tasdiqlandi|majhul}.' },
          { s: 'Ushbu ma’lumotnoma talab qilingan joyga taqdim etish uchun {berildi|majhul}.' },
          { s: 'Men tanlovda ishtirok etish uchun darsdan ozod qilishingizni {so‘rayman|aniq}.' },
        ],
      },
    },
  ],

  /* ───────────── 5-dars. Kasb tanlash ───────────── */
  'kasb-tanlash': [
    {
      title: '«Kasb tanlashda nimalarga e’tibor qaratish kerak?»',
      emoji: '🧭',
      audio: A8['kasb-tanlash'],
      text: 'Audiomatnda kasb tanlash inson hayotidagi eng muhim tanlovlardan biri deyiladi. Tinglab, muallif tavsiyalarini aniqlaymiz.',
    },
    {
      title: 'Audiomatndagi so‘zlar (5.26)',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['mutaxassis', 'biror sohada maxsus bilim va tajribaga ega kishi'],
          ['zaxira', 'kelajak uchun g‘amlab qo‘yilgan narsa'],
          ['malaka', 'ish natijasidagi tajriba, mahorat'],
          ['platforma', 'onlayn xizmat ko‘rsatuvchi internet maydoni'],
          ['optimal', 'eng muvofiq, eng qulay'],
          ['istiqbol', 'kelgusi zamon, kelajak'],
        ],
      },
    },
    {
      title: 'Kasb tanlash: 6 qadam',
      emoji: '🪜',
      steps: [
        { e: '🧠', t: 'O‘zingizni biling', d: 'Psixologik testlar bilan qaysi kasbga moyilligingizni aniqlang.' },
        { e: '📚', t: 'Kasblarni o‘rganing', d: 'Turli kasblar va istiqbolli sohalar haqida bilim oling.' },
        { e: '🏫', t: '«Ochiq eshiklar»', d: 'Oliy o‘quv yurtlaridagi ochiq eshiklar kunlariga boring.' },
        { e: '🧪', t: 'Sinab ko‘ring', d: 'Tanlagan yo‘nalishda o‘zingizni amalda sinang.' },
        { e: '🛟', t: 'Zaxira tanlov', d: 'Asosiy tanlovdan tashqari ikkinchi variantingiz ham bo‘lsin.' },
        { e: '✅', t: 'Mustaqil qaror', d: 'Imkoniyat va bilimingizni hisobga olib, o‘zingiz qaror qiling.' },
      ],
    },
    {
      title: 'Zaxira aerodromi',
      emoji: '🛬',
      text: 'Samolyot asosiy aerodromga qo‘na olmasa, zaxira aerodromga qo‘nadi. Kasb tanlashda ham shunday.',
      rule: '«Zaxira aerodromi» — asosiy tanlovdan tashqari qo‘shimcha ikkinchi kasb yoki yo‘nalish.',
      ruleLabel: 'Muallif obrazi',
      memo: { d: 'Tanlangan yo‘nalishga kira olmasangiz, tushkunlikka tushmaslik uchun boshqa optimal variantlarni oldindan ko‘rib chiqing.' },
    },
    {
      title: 'Ota-onaning o‘rni',
      emoji: '👨‍👩‍👦',
      compare: {
        labels: ['Muallif tavsiyasi emas', 'Muallif tavsiyasi'],
        rows: [
          { bad: 'Ota-ona kasbini albatta davom ettirish', good: 'Ota-ona maslahatini tinglash' },
          { bad: 'Qarorni boshqalarga topshirish', good: 'Yakuniy qarorni o‘zi qabul qilish' },
        ],
      },
    },
    {
      title: 'Guruh ishi (5.28)',
      emoji: '👥',
      text: 'Guruhda bitta kasbni tanlab, uning 3 ta afzalligi va zarur 3 ta ko‘nikmasini yozing. Namuna:',
      tree: {
        root: 'Dasturchi',
        branches: [
          { e: '👍', t: 'Afzalliklari', ex: ['talab yuqori', 'masofadan ishlash mumkin', 'yaxshi daromad'] },
          { e: '🧰', t: 'Ko‘nikmalar', ex: ['mantiqiy fikrlash', 'ingliz tili', 'sabr va diqqat'] },
        ],
      },
    },
  ],

  /* ───────────── 6-dars. Sodda va qo‘shma gaplar ma’nodoshligi ───────────── */
  'sodda-qoshma-gap': [
    {
      title: 'Sodda va qo‘shma gaplar ma’nodoshligi',
      emoji: '🔁',
      text: 'Bitta fikrni ikki xil tuzilishda aytish mumkin. Bir gapda ikkita kesim bor (qo‘shma gap), ikkinchisida bitta (sodda gap) — lekin mazmun bir xil.',
      rule: 'Ma’nodoshlik sodda va qo‘shma gaplar orasida ham kuzatiladi. Ba’zan fikrni ixchamroq ifodalash uchun qo‘shma gaplar mazmuni saqlangan holda sodda gaplarga aylantiriladi.',
      compare: {
        plain: true,
        labels: ['Qo‘shma gap', 'Sodda gap'],
        rows: [
          { bad: 'Shuni xohlaymanki, yurtimizdagi barcha yoshlar o‘z yo‘lini topib olsin.', good: 'Yurtimizdagi barcha yoshlar o‘z yo‘lini topib olishini xohlayman.' },
          { bad: 'Shuni unutmangki, har ishni o‘z ustasi qilishi kerak.', good: 'Har ishni o‘z ustasi qilishi kerakligini unutmang.' },
        ],
      },
    },
    {
      title: 'Kesimni sanaymiz',
      emoji: '🔢',
      sents: {
        items: [
          { s: 'Kim o‘z kasbiga sodiq {bo‘lsa|1-kesim}, uning ishida baraka {bo‘ladi|2-kesim}.', d: 'Ikki kesim — qo‘shma gap.' },
          { s: 'O‘z kasbiga sodiq kishining ishida baraka {bo‘ladi|kesim}.', d: 'Bitta kesim — sodda gap.' },
        ],
      },
      memo: { e: '🔑', d: 'Qanday o‘zgartiriladi? Ikkinchi kesimni sifatdosh (-gan), harakat nomi (-ish) yoki -lik qo‘shimchali so‘zga aylantiramiz: bo‘lsa → bo‘lgan, topib olsin → topib olishini.' },
    },
    {
      title: 'Qo‘shma gapdan sodda gapga (5.31)',
      emoji: '➡️',
      compare: {
        plain: true,
        labels: ['Qo‘shma gap', 'Sodda gap'],
        rows: [
          { bad: 'Shuni unutmang: mashaqqat bor joyda rivojlanish bo‘ladi.', good: 'Mashaqqat bor joyda rivojlanish bo‘lishini unutmang.' },
          { bad: 'Shunday kasblar borki, uydan chiqmasdan daromad qilish mumkin.', good: 'Uydan chiqmasdan daromad qilish mumkin bo‘lgan kasblar bor.' },
          { bad: 'Kim halol mehnat qilsa, u o‘z ishidan unum topadi.', good: 'Halol mehnat qilgan kishi o‘z ishidan unum topadi.' },
          { bad: 'Qayerda intizom bo‘lsa, shu yerda yuksalish bo‘ladi.', good: 'Intizom bor joyda yuksalish bo‘ladi.' },
        ],
      },
    },
    {
      title: 'Sodda gapdan qo‘shma gapga (5.32)',
      emoji: '⬅️',
      compare: {
        plain: true,
        labels: ['Sodda gap', 'Qo‘shma gap'],
        rows: [
          { bad: 'Mehnat insonni ulug‘laydi.', good: 'Shunga aminmanki, mehnat insonni ulug‘laydi.' },
          { bad: 'Dunyoda ilmdan o‘zga najot yo‘q.', good: 'Shuni bilingki, dunyoda ilmdan o‘zga najot yo‘q.' },
          { bad: 'Ustoz otadan ulug‘.', good: 'Shunga ishonamanki, ustoz otadan ulug‘.' },
          { bad: 'Ishlagan kishi xato qiladi.', good: 'Kim ishlasa, u xato qiladi.' },
        ],
      },
      memo: { d: 'Qo‘shma gapda ta’kid kuchliroq, sodda gap esa ixchamroq. Rasmiy matnda — sodda, nutqda ta’kid kerak bo‘lsa — qo‘shma gap.' },
    },
    {
      title: 'Yosh bosqichlari (5.33)',
      emoji: '👶',
      steps: [
        { e: '👶', t: 'chaqaloqlik, go‘daklik' },
        { e: '🧒', t: 'bolalik' },
        { e: '🧑', t: 'o‘smirlik' },
        { e: '💪', t: 'yoshlik, yigitlik' },
        { e: '👴', t: 'keksalik, qarilik' },
      ],
    },
    {
      title: 'Jinsni bildiruvchi so‘zlar (5.34)',
      emoji: '👩‍🏫',
      text: 'Arabcha o‘zlashmalarda -a qo‘shimchasi ayol jinsini bildiradi:',
      morph: {
        items: [
          { parts: [{ t: 'shoir' }, { t: 'a', l: 'ayol', c: 'rose' }], eq: 'shoira' },
          { parts: [{ t: 'olim' }, { t: 'a', l: 'ayol', c: 'rose' }], eq: 'olima' },
          { parts: [{ t: 'muallim' }, { t: 'a', l: 'ayol', c: 'rose' }], eq: 'muallima' },
          { parts: [{ t: 'raqqos' }, { t: 'a', l: 'ayol', c: 'rose' }], eq: 'raqqosa' },
        ],
      },
      memo: { d: 'Ikkala jinsga ham: o‘qituvchi, talaba, kitobxon, tilshunos, oshpaz, yozuvchi, pedagog.' },
    },
  ],

  /* ───────────── 7-dars. Hunar haqida hikmatlar ───────────── */
  'hunar-hikmatlari': [
    {
      title: 'Donishmandlar hunar haqida (5.35)',
      emoji: '📿',
      cards: [
        { e: '🖋️', t: 'Alisher Navoiy', d: '«Hunarni asrabon netgumdur oxir, olib tufroqqamu ketgumdur oxir?!» — hunarni boshqalarga o‘rgat.' },
        { e: '📗', t: 'Mahmud Koshg‘ariy', d: 'Hunari va odobi yo‘q kishidan baxt va davlat ketadi.' },
        { e: '📘', t: 'Husayn Voiz Koshifiy', d: 'Yoshlikda zahmat chekib hunar o‘rgansang, qariganda rohat topasan.' },
        { e: '📙', t: 'Nizomiy Ganjaviy', d: '«Hunar o‘rgan, chunki hunarda ko‘p sir, yopiq eshiklarni ochar birma-bir».' },
      ],
    },
    {
      title: 'Ijodiy matn: «Zamonamiz qahramonlari kimlar?» (5.36)',
      emoji: '🦸',
      steps: [
        { e: '🔍', t: 'O‘rganing', d: 'Mavzuni tushunib oling: qahramon faqat kinoda emas.' },
        { e: '📥', t: 'To‘plang', d: 'Shifokor, o‘qituvchi, dehqon, qutqaruvchi haqida ma’lumot.' },
        { e: '🗂️', t: 'Saralang', d: 'Eng ta’sirli 2–3 misolni tanlang.' },
        { e: '🔑', t: 'Tayanch so‘zlar', d: 'fidoyilik, mehnat, halollik, jasorat.' },
        { e: '💬', t: 'Hikmat qo‘shing', d: 'Mavzuga mos maqol yoki iqtibos.' },
      ],
    },
    {
      title: 'Kasbiy sifatlar va antonimlar (5.39)',
      emoji: '☯️',
      compare: {
        plain: true,
        labels: ['Ijobiy sifat', 'Antonimi'],
        rows: [
          { bad: 'xushfe’l', good: 'badfe’l' },
          { bad: 'tirishqoq', good: 'erinchoq' },
          { bad: 'mehnatsevar', good: 'dangasa' },
          { bad: 'intizomli', good: 'intizomsiz' },
          { bad: 'ishchan', good: 'yalqov' },
          { bad: 'to‘g‘riso‘z', good: 'yolg‘onchi' },
          { bad: 'halol', good: 'nopok' },
        ],
      },
    },
    {
      title: 'Fe’llarni nisbatga ajratamiz (5.40)',
      emoji: '🗂️',
      tree: {
        root: 'Fe’llar',
        branches: [
          { e: '🎯', t: 'Aniq', ex: ['kuzatmoq', 'sarflamoq', 'to‘plamoq'] },
          { e: '❓', t: 'Majhul', ex: ['atalmoq'] },
          { e: '👉', t: 'Orttirma', ex: ['ta’mirlattirmoq', 'kuchaytirmoq', 'yangilattirmoq'] },
          { e: '🤝', t: 'Birgalik', ex: ['kuzatishmoq', 'chizishmoq', 'to‘plashmoq'] },
        ],
      },
    },
    {
      title: 'Ijodiy matnni baholash (5.38)',
      emoji: '📏',
      facts: [
        { n: '10', l: 'Mazmun talabga javob beradi' },
        { n: '10', l: 'Uslubiy xato yo‘q' },
        { n: '10', l: 'Qismlar to‘g‘ri ketma-ketlikda' },
        { n: '10', l: 'Imlo xatosi yo‘q' },
        { n: '10', l: 'Tinish belgisi xatosi yo‘q' },
      ],
    },
  ],

  /* ───────────── 8-dars. Ariza ───────────── */
  ariza: [
    {
      title: 'Rasmiy hujjat: ariza',
      emoji: '📄',
      text: '«Ariza» so‘zi «arz» (iltimos, shikoyatni bildirish) so‘zi bilan bog‘liq.',
      rule: 'Ariza — muayyan muassasa yoki mansabdor shaxs nomiga biror iltimos, taklif yoki shikoyat mazmunida yoziladigan rasmiy hujjat.',
      tree: {
        root: 'Ariza mazmuni',
        branches: [
          { e: '🙏', t: 'Iltimos', ex: ['darsdan ozod qilish'] },
          { e: '💡', t: 'Taklif', ex: ['to‘garak ochish'] },
          { e: '⚠️', t: 'Shikoyat', ex: ['xizmat sifati'] },
        ],
      },
    },
    {
      title: 'Ariza namunasi (5.41)',
      emoji: '📝',
      doc: {
        title: 'Ariza',
        text: 'Bo‘stonliq tumanidagi 41-maktab direktori A. T. Rahimovga 9-sinf o‘quvchisi O. B. Salimovdan. «Yosh suxandon» tanlovida ishtirok etayotganim uchun meni 27-mart kunidagi darslardan ozod qilishingizni so‘rayman.',
        from: 'O. Salimov, 2025-yil 18-fevral',
      },
    },
    {
      title: 'Arizaning zaruriy qismlari',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Kimga', d: 'Muassasa yoki mansabdor shaxs nomi (jo‘nalish kelishigida: direktori A. T. Rahimovga).' },
        { e: '2', t: 'Kimdan', d: 'Ariza yozuvchining turar joyi, vazifasi, ism-sharifi (chiqish kelishigida: O. B. Salimovdan).' },
        { e: '3', t: 'Hujjat nomi', d: 'ARIZA' },
        { e: '4', t: 'Asosiy matn', d: 'Iltimos, taklif yoki shikoyat.' },
        { e: '5', t: 'Ilova', d: 'Ilova qilinadigan hujjatlar nomi (zarur bo‘lsa).' },
        { e: '6', t: 'Imzo', d: 'Imzo, ism va otaismining bosh harflari, familiya.' },
        { e: '7', t: 'Sana', d: 'Yil, kun va oy: 2025-yil 18-fevral.' },
      ],
    },
    {
      title: 'Arizaning tili',
      emoji: '🎩',
      sents: {
        items: [
          { s: '... meni 18-may sanasidagi darslardan {ozod etishingizni so‘rayman|iltimos}.' },
          { s: 'Arizamga tanlovdagi ishtirokim haqida ma’lumotnomani {ilova qilaman|ilova}.' },
          { s: '{Zarafshon shahridagi 24-maktab direktori A. G. Zokirovga|kimga}' },
          { s: '{8-«A» sinf o‘quvchisi O. K. Xudoyberdiyevadan|kimdan}' },
        ],
      },
      memo: { d: 'Arizada «talab qilaman», «tezda bajaring» kabi buyruq ohangi ishlatilmaydi — faqat hurmatli iltimos.' },
    },
    {
      title: 'To‘g‘ri yozish (5.43)',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: '19-aprel 2025-yil', good: '2025-yil 19-aprel yoki 19.04.2025' },
          { bad: 'Kamolov K. M.dan', good: 'K. M. Kamolovdan' },
          { bad: 'ilova qilinadi', good: 'ilova qilaman' },
          { bad: 'ozod etishingizni talab qilaman', good: 'ozod etishingizni so‘rayman' },
        ],
      },
    },
    {
      title: 'Ariza haqida o‘ylaymiz',
      emoji: '🤔',
      cards: [
        { e: '🗣️', t: 'Arz — ariza', d: 'Ikkala so‘z ham «o‘z holini, iltimosini bildirish» ma’nosiga bog‘liq.' },
        { e: '🧑‍🎓', t: 'O‘quvchi kimga yozadi?', d: 'Direktorga, sinf rahbariga — darsdan ozod qilish, to‘garakka qabul.' },
        { e: '📎', t: 'Ilova', d: 'Arizaga qo‘shib beriladigan hujjat: ma’lumotnoma, nusxa.' },
        { e: '👥', t: 'Jamoaviy ariza', d: 'Sinf bo‘lib muzeyga sayohat so‘rash — guruh nomidan.' },
      ],
    },
  ],

  /* ───────────── 9-dars. Ariza xatolari. Bobni takrorlash ───────────── */
  'ariza-xatolari': [
    {
      title: 'Manzil qanday yoziladi? (5.44)',
      emoji: '🏠',
      compare: {
        rows: [
          { bad: 'Amir Temur ko‘chasi 70b-uy', good: 'Amir Temur ko‘chasi, 70-“B” uy' },
          { bad: 'Totuvlik ko‘chasi, 54-uy', good: '“Totuvlik” ko‘chasi, 54-uy', why: 'Shartli nom qo‘shtirnoqda.' },
          { bad: 'Yangihayot 5-2 dahasi 19 uy 25 xonadon', good: 'Yangihayot 5/2 dahasi, 19-uy, 25-xonadon' },
        ],
      },
      rule: 'Ko‘cha nomidan keyin vergul qo‘yiladi; tartib raqami chiziqcha bilan yoziladi: 54-uy, 25-xonadon.',
    },
    {
      title: 'Arizadagi xatolar (5.45)',
      emoji: '🩺',
      compare: {
        rows: [
          { bad: 'qabul qilishingizni talab qilaman', good: 'qabul qilishingizni so‘rayman', why: 'Arizada talab emas, iltimos bildiriladi.' },
          { bad: 'Direktorning ism-sharifi yo‘q', good: 'maktab direktori F. I. Sh.ga' },
          { bad: 'Chimboy ko‘chasi 42 uyda', good: 'Chimboy ko‘chasi, 42-uyda' },
          { bad: 'Sana yo‘q yoki «25-avgust 2025-yil»', good: '2025-yil 25-avgust' },
          { bad: 'Kerakli hujjatlar ilova qilinadi.', good: 'Ilova: pasport nusxasi, diplom nusxasi.', why: 'Hujjatlar sanab ko‘rsatiladi.' },
        ],
      },
    },
    {
      title: 'Hujjatlardagi fe’llar (5.49)',
      emoji: '📑',
      compare: {
        plain: true,
        labels: ['Hujjat', 'Fe’llar va nisbati'],
        rows: [
          { bad: 'Ariza', good: 'so‘rayman, ilova qilaman — aniq' },
          { bad: 'Tavsiyanoma', good: 'berildi, tavsiya etiladi — majhul' },
          { bad: 'Tarjimayi hol', good: 'tug‘ildim, bitirdim, ishladim — aniq' },
        ],
      },
    },
    {
      title: 'Variantdosh, paronim, juft so‘z (5.50)',
      emoji: '🗂️',
      tree: {
        root: 'So‘zlarni guruhlaymiz',
        branches: [
          { e: '🔀', t: 'Variantdosh', ex: ['andoza — andaza', 'arobachi — aravachi', 'bironta — birorta', 'gado — gadoy'] },
          { e: '👂', t: 'Paronim', ex: ['adib — adip', 'afzal — abzal', 'shoh — shox', 'abadiy — adabiy'] },
          { e: '👥', t: 'Juft so‘z', ex: ['savol-javob', 'sayr-u sayohat', 'izzat-ikrom', 'odob-axloq'] },
        ],
      },
    },
    {
      title: 'Ijodiy matn: «Men sevgan kasb» (5.52)',
      emoji: '✍️',
      steps: [
        { e: '1', t: '1-xatboshi', d: 'Barcha kasblarning jamiyat rivojidagi ahamiyati.' },
        { e: '2', t: '2-xatboshi', d: 'Tanlagan kasbingiz va uni tanlash sabablari.' },
        { e: '3', t: '3-xatboshi', d: 'Bu kasbni egallash uchun rejalaringiz.' },
        { e: '4', t: '4-xatboshi', d: 'Kasbingiz orqali jamiyatga qo‘shmoqchi bo‘lgan hissangiz.' },
      ],
    },
  ],

  /* ───────────── Chorak bo‘yicha mustahkamlash ───────────── */
  'chorak-takror-3': [
    {
      title: 'Sinonimlar qatori (1-topshiriq)',
      emoji: '👯',
      morph: {
        items: [
          { parts: [{ t: 'nur', c: 'amber' }, { t: 'shu’la', c: 'amber' }, { t: 'ziyo', c: 'amber' }, { t: 'yog‘du', c: 'amber' }] },
          { parts: [{ t: 'ovoz', c: 'blue' }, { t: 'tovush', c: 'blue' }, { t: 'sado', c: 'blue' }, { t: 'un', c: 'blue' }, { t: 'sas', c: 'blue' }, { t: 'nido', c: 'blue' }] },
          { parts: [{ t: 'rahmsiz', c: 'rose' }, { t: 'shafqatsiz', c: 'rose' }, { t: 'berahm', c: 'rose' }, { t: 'bag‘ritosh', c: 'rose' }] },
          { parts: [{ t: 'sevinmoq', c: 'firuza' }, { t: 'quvonmoq', c: 'firuza' }, { t: 'shodlanmoq', c: 'firuza' }, { t: 'suyunmoq', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'Aniqlovchi qaysi turkumdan? (2-topshiriq)',
      emoji: '🏷️',
      sents: {
        items: [
          { s: '{Beshinchi|son} sinf' },
          { s: '{Qiziqarli|sifat} kitob' },
          { s: '{O‘qigan|sifatdosh} kitobim' },
          { s: '{Zumrad|ot} dala' },
          { s: '{Gurs-gurs|taqlid} qadam' },
          { s: '{Bizning|olmosh} maktab' },
        ],
      },
    },
    {
      title: 'Rang nomlari imlosi (3-topshiriq)',
      emoji: '🎨',
      rule: 'Asl rang nomi bilan «rang» so‘zi ajratib yoziladi: qizil rang, ko‘k rang. Biror narsa nomi orqali rang ifodalansa, qo‘shib yoziladi: kulrang, jigarrang.',
      compare: {
        plain: true,
        labels: ['Ajratib (asl rang)', 'Qo‘shib (narsa nomidan)'],
        rows: [
          { bad: 'qizil rang', good: 'kulrang' },
          { bad: 'ko‘k rang', good: 'jigarrang' },
          { bad: 'sariq rang', good: 'havorang' },
          { bad: 'yashil rang', good: 'pushtirang' },
          { bad: 'oq rang', good: 'novvotrang, sabzirang, bug‘doyrang' },
        ],
      },
    },
    {
      title: 'Mavhum ot yasash (4-topshiriq)',
      emoji: '🏭',
      morph: {
        items: [
          { parts: [{ t: 'quvon' }, { t: 'ch', c: 'violet' }], eq: 'quvonch' },
          { parts: [{ t: 'dehqon' }, { t: 'chilik', c: 'violet' }], eq: 'dehqonchilik' },
          { parts: [{ t: 'odam' }, { t: 'iylik', c: 'violet' }], eq: 'odamiylik' },
          { parts: [{ t: 'bor' }, { t: 'liq', c: 'violet' }], eq: 'borliq' },
          { parts: [{ t: 'sev' }, { t: 'gi', c: 'violet' }], eq: 'sevgi' },
          { parts: [{ t: 'tayan' }, { t: 'ch', c: 'violet' }], eq: 'tayanch' },
        ],
      },
    },
    {
      title: 'Chorak xaritasi',
      emoji: '🗺️',
      tree: {
        root: 'II chorak mavzulari',
        branches: [
          { e: '🎭', t: 'So‘z ma’nosi', ex: ['omonim', 'paronim', 'variantdosh'] },
          { e: '🔤', t: 'So‘z turkumlari', ex: ['aniq / mavhum ot', 'fe’l nisbatlari'] },
          { e: '🔄', t: 'Fonetika', ex: ['tovush ortishi', 'tushishi', 'almashishi'] },
          { e: '📄', t: 'Gap va hujjat', ex: ['aniqlovchi', 'sodda / qo‘shma gap', 'ariza'] },
        ],
      },
    },
  ],
};
