/* 10-sinf Ona tili — VII bob «Fan va texnologiyalar» (darslik: 109–130-betlar). */

export const OT10_D6 = {
  /* ───────────── 33-dars. Nobel mukofoti ───────────── */
  'ot10-33': [
    {
      title: 'Nobel mukofoti',
      emoji: '🏅',
      text: 'Mahmadiyor Asadov maqolasiga ko‘ra, adabiyot bo‘yicha ilk Nobel mukofoti 1901-yilda fransuz shoiri Arman Syulli-Pryudomga berilgan.',
      steps: [
        { e: '😮', t: 'Hayrat', d: 'Dunyo mukofot Lev Tolstoyga berilishini kutgan edi.' },
        { e: '🤔', t: 'Muallif fikri', d: 'Zamondoshlari orasida undan ham munosibroq adib bor edi.' },
        { e: '😔', t: 'Afsus', d: 'Bugun Syulli-Pryudom nomi juda kam yodga olinadi.' },
      ],
    },
    {
      title: '«Puankare» hikoyasi',
      emoji: '🧮',
      text: 'Abduqayum Yo‘ldoshev hikoyasida o‘zbek olimi yillar davomida Puankare gipotezasi ustida ishlaydi. Bir kuni rossiyalik matematik Grigoriy Perelman gipotezani isbotlaganini o‘qiydi: yechim deyarli uniki bilan bir xil, unga ozgina qolgan ekan.',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Olim maishiy tashvishlar sabab kech qoldi.', good: '❔ Matnda aytilmagan' },
          { bad: 'Olimni eng ko‘p iztirobga solgani — biroz kech qolgani.', good: '✅ To‘g‘ri' },
        ],
      },
      memo: { d: '«Ehtimol adabiyotda shundaydir, ammo aniq fanlarda emas» — olimning kasbi shu gapdan bilinadi: u matematik.' },
    },
    {
      title: 'Yordamchi so‘zlar',
      emoji: '🔗',
      tree: {
        root: 'Yordamchi so‘zlar',
        branches: [
          { e: '➡️', t: 'Ko‘makchilar', d: 'So‘zni so‘zga bog‘laydi.', ex: ['uchun', 'bilan', 'kabi', 'sari'] },
          { e: '🔀', t: 'Bog‘lovchilar', d: 'Bo‘lak va gaplarni bog‘laydi.', ex: ['va', 'biroq', 'ammo', 'lekin'] },
          { e: '✨', t: 'Yuklamalar', d: 'Qo‘shimcha ma’no beradi.', ex: ['-ku', '-da', 'hatto', 'faqat'] },
        ],
      },
      sents: {
        items: [
          { s: 'Mukofot yosh shoirlar {uchun|ko‘makchi} ilhom manbayi.' },
          { s: 'U munosib edi, {biroq|bog‘lovchi} mukofot boshqaga berildi.' },
          { s: 'Shoirni {hatto|yuklama: kuchaytirish} vatanida ham unutishdi.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «Yil so‘zi»',
      emoji: '🗓️',
      text: 'Britaniyaning «Kollinz» lug‘ati har yili eng ommabop so‘zni e’lon qiladi:',
      morph: {
        items: [
          { parts: [{ t: '2016', c: 'slate' }], eq: 'Breksit' },
          { parts: [{ t: '2017', c: 'slate' }], eq: 'feyk xabar' },
          { parts: [{ t: '2020', c: 'slate' }], eq: 'lokdaun' },
          { parts: [{ t: '2021', c: 'slate' }], eq: 'NFT' },
        ],
      },
      memo: { e: '💬', d: 'Sizningcha, o‘tgan yili o‘zbek tilida qaysi so‘z eng ko‘p ishlatildi?' },
    },
  ],

  /* ───────────── 34-dars. Laureatlar nutqi. Minbarda nutq ───────────── */
  'ot10-34': [
    {
      title: 'Ikki laureat — ikki nutq',
      emoji: '🎙️',
      compare: {
        plain: true,
        labels: ['🕊️ Nelson Mandela (Tinchlik, 1993)', '✍️ Ernest Xeminguey (Adabiyot, 1954)'],
        rows: [
          { bad: '27 yil qamoqda o‘tirgan inson huquqlari kurashchisi', good: 'Marosimga kelmagan — nutqini elchi o‘qigan' },
          { bad: 'Mukofot qadri — bolalarning kulgusi va sog‘ligi bilan o‘lchanadi', good: 'Haqiqiy yozuvchi yolg‘izlikda, mustaqil ijod qiladi' },
          { bad: 'Hamma teng, hech kimning haqi poymol bo‘lmasin', good: 'Har yangi kitob — zabt etilmagan cho‘qqi sari safar' },
        ],
      },
      quote: { text: 'Yozuvchining xalqqa aytadigan gapi bo‘lsa, va’zxonlik qilmay, muqim o‘tirib ijod qilishi kerak.', by: 'Ernest Xeminguey' },
    },
    {
      title: 'Minbarda nutq so‘zlash',
      emoji: '🎤',
      rule: 'Nutq so‘zlash og‘zaki matnni shunchaki yodaki aytib berish yoki o‘qib berish emas. Avvalo, nutq mazmuniga mos kiyinish lozim. Ilmiy, xalqaro davralarda matnni qog‘ozdan o‘qib berish mas’uliyat belgisi sanaladi.',
      tree: {
        root: 'Noverbal vositalar',
        branches: [
          { e: '👔', t: 'Kiyinish', d: 'Nutq mazmuni va davraga mos.' },
          { e: '🙌', t: 'Yuz va qo‘l ishorasi', d: 'Mazmunga mos imo-ishora.' },
          { e: '🔊', t: 'Ovoz', d: 'Ko‘tarish, pasaytirish, to‘xtam.' },
          { e: '👀', t: 'Nigoh', d: 'Tinglovchilar bilan ko‘z aloqasi.' },
        ],
      },
    },
    {
      title: 'Taqdirlash nutqi tuzilishi',
      emoji: '🏆',
      steps: [
        { e: '👋', t: 'Murojaat', d: '«Hurmatli qo‘mita a’zolari, xonimlar va janoblar!»' },
        { e: '🙏', t: 'Minnatdorlik', d: 'Mukofotga loyiq ko‘rganlarga tashakkur.' },
        { e: '💡', t: 'Asosiy fikr', d: 'Sohangiz, maqsadingiz, insoniyatga xabaringiz.' },
        { e: '🌅', t: 'Yakun', d: 'Orzu yoki chaqiriq va «Tashakkur».' },
      ],
      memo: { e: '🎭', d: 'Tasavvur qiling: Stokgolmdasiz, Nobel mukofoti bilan taqdirlandingiz. 1 daqiqalik nutq so‘zlang.' },
    },
  ],

  /* ───────────── 35-dars. «Silikon vodiysi» ───────────── */
  'ot10-35': [
    {
      title: 'Silikon vodiysi',
      emoji: '💻',
      text: '«Ma’rifat» gazetasi maqolasiga ko‘ra, Silikon vodiysi — AQSHning Kaliforniya shtatidagi elektron va kompyuter sanoati, ilmiy markazlar va yirik kompaniyalar jamlangan hudud.',
      cards: [
        { e: '🏷️', t: 'Nomi', d: 'Jurnalist Don Xofler 1971-yilda muomalaga kiritgan.' },
        { e: '🔬', t: 'Nega «silikon»?', d: 'Yarimo‘tkazgich ishlab chiqarishdagi asosiy material — kremniy.' },
        { e: '🎓', t: 'Asoschisi', d: 'Stenford professori Frederik Terman.' },
      ],
    },
    {
      title: 'Vodiy qanday paydo bo‘ldi?',
      emoji: '🪜',
      steps: [
        { e: '💰', t: 'Mablag‘ tanqisligi', d: 'Urushdan keyin Stenford universitetida pul yetishmaydi.' },
        { e: '🗺️', t: 'Ijara', d: 'Universitet yerini sotmay, texnologik kompaniyalarga 51 yilga ijaraga beradi.' },
        { e: '👨‍🏫', t: 'Shogirdlar', d: 'Terman shogirdlarini o‘z kompaniyasini ochishga undaydi.' },
        { e: '🚀', t: 'Bugun', d: 'Minglab kompaniya, «Millionerlar vodiysi».' },
      ],
    },
    {
      title: 'Matnni to‘g‘ri tushunish',
      emoji: '✅',
      compare: {
        labels: ['Matnga zid', 'Matnga ko‘ra'],
        rows: [
          { bad: 'Stenford hududni 51 yilga ijaraga oldi.', good: 'Stenford o‘z yerini kompaniyalarga ijaraga berdi.' },
          { bad: '«Silikon» — shahar nomi.', good: '«Silikon» — kremniy, yarimo‘tkazgich materiali.' },
        ],
      },
      memo: { d: 'Muallif fikricha, vodiy siri — tafakkur va sarmoya raqobati, tavakkaldan qo‘rqmaslik va mutaxassisga millatidan qat’i nazar ishonch.' },
    },
    {
      title: 'Matndagi so‘zlar',
      emoji: '🔤',
      sents: {
        items: [
          { s: 'Universitet iste’dodli tadqiqotchilarni {saqlab qolish|boshqa joyga ketishining oldini olish} uchun harakat qildi.' },
          { s: 'Vodiyda {tavakkal|xatarga qo‘l urish} qilishdan qo‘rqishmaydi.' },
          { s: 'Kompaniyalar o‘rtasida {raqobat|bellashuv} kuchli.' },
        ],
      },
    },
  ],

  /* ───────────── 36-dars. Kelajak kasblari. Zamon qo‘shimchalari ───────────── */
  'ot10-36': [
    {
      title: 'Kelajak kasblari',
      emoji: '🔮',
      cards: [
        { e: '🕶️', t: 'Virtual dunyo dizayneri', d: 'Raqamli olamlar yaratadi.' },
        { e: '🪐', t: 'Koinot gidi', d: 'Kosmik sayyohlarga yo‘l ko‘rsatadi.' },
        { e: '🧬', t: 'Odam tanasi dizayneri', d: 'Protez va sun’iy a’zolarni loyihalaydi.' },
        { e: '⏱️', t: 'Taym-menejer', d: 'Vaqtni boshqarishga o‘rgatadi.' },
      ],
    },
    {
      title: 'Sun’iy aql: foydami, xavfmi?',
      emoji: '🤖',
      compare: {
        plain: true,
        labels: ['Foydasi', 'Xavotirlar (matnga ko‘ra)'],
        rows: [
          { bad: 'Og‘ir va xavfli ishni bajaradi', good: 'Ilon Mask: aqlli robotlar xavfi juda yuqori bo‘lishi mumkin' },
          { bad: 'Tibbiyot va ta’limda yordamchi', good: 'Stiven Hoking: o‘zini takomillashtirsa, insondan o‘zib ketadi' },
          { bad: 'Vaqtni tejaydi', good: 'Odamlar nazoratni yo‘qotishi mumkin' },
        ],
      },
    },
    {
      title: 'Zamon qo‘shimchalarining qo‘llanishi',
      emoji: '⏳',
      rule: 'Fe’l zamonlarining alohida-alohida qo‘shimchalari bo‘lsa-da, ularning qaysi zamonni ifodalab kelgani faqat matndan anglashiladi.',
      sents: {
        items: [
          { s: 'Endi nima {qildik|-di → kelasi zamon ma’nosi}?' },
          { s: 'Indinga qishloqqa {ketyapmiz|-yap → kelasi zamon ma’nosi}.' },
          { s: 'Yur, {ketdik|-di → darhol harakat}, bu yerda qolishdan naf yo‘q.' },
          { s: 'U bekor uyda {o‘tiribdi|-ib → hozirgi holat}.' },
          { s: 'Olim maqolada robotlar haqida {to‘xtaladi|-a → umumiy hozirgi}.' },
        ],
      },
    },
    {
      title: 'Uslubiy farqlar',
      emoji: '🎚️',
      compare: {
        plain: true,
        labels: ['Zamon', 'Shakllar va uslub'],
        rows: [
          { bad: '⬅️ O‘tgan', good: '-di, -gan, -ib — ma’nosiga ko‘ra farqlanadi' },
          { bad: '⏺️ Hozirgi', good: '-yap — eng faol; -moqda, -yotir — badiiy nutqqa xos (faqat uslubiy farq)' },
          { bad: '➡️ Kelasi', good: '-a/-y, -(a)r, -moqchi; -gay, -ajak, -gu, -ur — faqat badiiy uslubda' },
        ],
      },
      sents: {
        items: [
          { s: 'Bahor {kelmoqda|badiiy}. Bahor {kelyapti|so‘zlashuv}.' },
          { s: 'Yurt ozod {bo‘lajak|badiiy, eskirgan}.' },
        ],
      },
    },
  ],

  /* ───────────── 37-dars. Tabiat va ixtirolar. Nisbat ───────────── */
  'ot10-37': [
    {
      title: 'Tabiat — buyuk ustaxona',
      emoji: '🌿',
      text: 'Matn muallifi fikricha, jonli tabiat — ajoyib muhandis, dizayner va me’mor. Insoniyat qanday ixtiro qilmasin, uning o‘xshashi tabiatda bor.',
      morph: {
        items: [
          { parts: [{ t: 'ari uyasi', c: 'firuza' }], eq: 'qog‘oz' },
          { parts: [{ t: 'boldir suyagi', c: 'firuza' }], eq: 'Eyfel minorasi' },
          { parts: [{ t: 'nilufar bargi', c: 'firuza' }], eq: 'iflos yuqmaydigan bo‘yoq' },
          { parts: [{ t: 'qon kapillyarlari', c: 'firuza' }], eq: 'protsessorni sovitish' },
          { parts: [{ t: 'jimyurar', c: 'firuza' }], eq: 'vaksinani quritib saqlash g‘oyasi' },
        ],
      },
    },
    {
      title: 'Jimyurar — o‘lmas mavjudot',
      emoji: '🐻',
      text: 'Yarim millimetrlik «suv ayiqchasi» tog‘ cho‘qqisida ham, okean tubida ham, Antarktida muzligida ham yashaydi. Noqulay sharoitda qurib qoladi va o‘nlab yillardan keyin ham qayta tiriladi.',
      memo: { d: 'Matnga ko‘ra, bu tadqiqot amalga oshsa, inson uzoq sayyoralarda ham jon saqlab qolishi mumkin.' },
    },
    {
      title: 'Nisbat qo‘shimchalari qo‘llanishi',
      emoji: '⚠️',
      rule: 'Nisbat qo‘shimchalari qo‘llanishida ko‘pincha ikki holatda xatoga yo‘l qo‘yiladi: majhul nisbat shaklidagi fe’l -ni qo‘shimchali so‘zlar bilan bog‘lana olmaydi; «qo‘llaniladi», «aytilinadi» kabi shakllarda ham uslubiy xato bor.',
      compare: {
        rows: [
          { bad: 'Kitobni o‘tirib o‘qiladi.', good: 'Kitob o‘tirib o‘qiladi.', why: 'Majhul nisbat -ni bilan bog‘lanmaydi.' },
          { bad: 'qo‘llaniladi', good: 'qo‘llanadi', why: 'Ortiqcha -il-.' },
          { bad: 'aytilinadi', good: 'aytiladi', why: 'Ortiqcha -in-.' },
          { bad: 'Bu so‘zni ko‘p ishlatiladi.', good: 'Bu so‘z ko‘p ishlatiladi.' },
        ],
      },
    },
    {
      title: 'Nisbatni aniqlaymiz (37.3)',
      emoji: '🔎',
      sents: {
        items: [
          { s: 'Ari yog‘och tolasidan {foydalanadi|aniq nisbat}.' },
          { s: 'Qog‘oz ham shu usulda {tayyorlanadi|majhul nisbat}.' },
          { s: 'Jonivor dushmanini {dumalatib|orttirma nisbat} yuboradi.' },
          { s: 'Olimlar buni {ta’kidlashadi|birgalik nisbat}.' },
        ],
      },
    },
  ],

  /* ───────────── 38-dars. Innovatsiya. Qo‘shib, ajratib, chiziqcha bilan yozish ───────────── */
  'ot10-38': [
    {
      title: 'Innovatsiya',
      emoji: '💡',
      text: 'Darslikdagi matnda Innovatsion rivojlanish vazirligi haqida so‘z boradi: u yangi g‘oya va texnologiyalarni iqtisodiyotga joriy etish uchun tuzilgan.',
      memo: { e: '📅', t: 'Diqqat', d: 'Bu darslik nashr etilgan davrdagi ma’lumot: keyinchalik vazirlik qayta tashkil etilgan.' },
      rule: 'Murakkab tashkilot nomlarida faqat birinchi so‘z va atoqli otlar bosh harf bilan yoziladi: O‘zbekiston Respublikasi Innovatsion rivojlanish vazirligi; Ta’lim va ilm-fan vazirligi.',
      ruleLabel: 'Bosh harf',
    },
    {
      title: 'Qo‘shib yozish',
      emoji: '🔗',
      tree: {
        root: 'Qo‘shib yoziladi',
        branches: [
          { e: '🌼', t: 'Qo‘shma ot va sifat', ex: ['karnaygul', 'ochko‘z'] },
          { e: '⏱️', t: 'Ravishlar', ex: ['birpas', 'birmuncha', 'ozmuncha', 'biroz'] },
          { e: '💦', t: 'Taqliddan yasalgan', ex: ['sharshara', 'pirpira'] },
          { e: '🏷️', t: 'Qisqartmaga qo‘shimcha', ex: ['O‘zMUga', 'BMTda'] },
        ],
      },
    },
    {
      title: 'Ajratib va chiziqcha bilan',
      emoji: '✂️',
      compare: {
        plain: true,
        labels: ['Ajratib', 'Chiziqcha bilan'],
        rows: [
          { bad: 'Qo‘shma ravish, son, fe’l, olmosh: har kuni, o‘n olti, olib keldi, hech kim', good: 'Juft, takror, yarim takror: hali-beri, xola-xola, qip-qizil' },
          { bad: '-u/-yu bilan juft: yosh-u keksa, ota-yu ona', good: 'Yuklamalar: aytdim-ku, sen-chi, meni-ya' },
          { bad: 'O‘rtasida -dan: kundan kun, qizigandan qizidi', good: '-la, -chun: sen-la, sen-chun' },
          { bad: 'Sondan keyin qo‘shimcha: 8 ga, 2025-yilda', good: 'Juft fe’l: gullab-yashnamoq, qo‘llab-quvvatlamoq' },
        ],
      },
    },
    {
      title: 'Qanday yoziladi? (38.3)',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'umum', c: 'blue' }, { t: 'insoniy', c: 'blue' }], eq: 'umuminsoniy' },
          { parts: [{ t: 'baxt', c: 'blue' }, { t: '-' }, { t: 'saodat', c: 'blue' }, { t: 'li', c: 'firuza' }], eq: 'baxt-saodatli' },
          { parts: [{ t: 'ketsang', c: 'blue' }, { t: '-chi', c: 'amber' }], eq: 'ketsang-chi' },
          { parts: [{ t: 'ketamiz', c: 'blue' }, { t: 'mi', c: 'amber' }], eq: 'ketamizmi' },
          { parts: [{ t: 'so‘z', c: 'blue' }, { t: '-ma-', c: 'amber' }, { t: 'so‘z', c: 'blue' }], eq: 'so‘zma-so‘z' },
          { parts: [{ t: 'shu', c: 'blue' }, { t: ' ' }, { t: 'yoqqa', c: 'blue' }], eq: 'shu yoqqa' },
        ],
      },
      memo: { e: '🧳', t: 'Til sandig‘i: BIRPAS', d: '«Pas» — tarixda kechaning sakkizdan bir qismi. «Boburnoma»: «Kechaning uch pasig‘acha yo‘l yurdik».' },
    },
  ],
};
