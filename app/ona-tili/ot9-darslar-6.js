/* 9-sinf Ona tili — VI bo‘lim «Inson va tabiat» (darslik, 2025: 113–133-betlar). */
import { A9 } from './ot9-audio';

export const OT9_D6 = {
  /* ───────────── 1-dars. «Tabiat vaqti: halokatga mahkum sayyora» ───────────── */
  'ot9-41': [
    {
      title: '«Tabiat vaqti: halokatga mahkum sayyora»',
      emoji: '🌍',
      text: 'Publitsistik matn global ekologik muammolar haqida. Avval o‘ylab ko‘ring: uyimizdagi suv qayerdan keladi? Agar o‘sha manba qurib qolsa-chi?',
      art: 'tabiat',
      facts: [
        { n: '5-iyun', l: 'Xalqaro atrof-muhitni muhofaza qilish kuni (BMT, 1972)' },
        { n: '20%', l: 'Amazonka o‘rmonlari yo‘qolgan' },
        { n: '60%', l: 'biologik turlar soni kamaygan' },
      ],
    },
    {
      title: 'Beshta global muammo',
      emoji: '⚠️',
      tree: {
        root: 'Sayyora xavf ostida',
        branches: [
          { e: '🌳', t: 'O‘rmonlar kesilishi', d: 'Har soniyada bir futbol maydonicha o‘rmon kesiladi.' },
          { e: '🪸', t: 'Suvosti dunyosi', d: '150 yilda marjon qoyalari ikki baravar qisqargan, okean sho‘rlanmoqda.' },
          { e: '🧊', t: 'Muzliklar erishi', d: 'Antarktida, Grenlandiya; qirg‘oq shaharlari suv ostida qolishi mumkin.' },
          { e: '🦋', t: 'Bioxilma-xillik', d: 'Turlar soni keskin kamaymoqda.' },
          { e: '🌡️', t: 'Global isish', d: 'Iqlim o‘zgarishi barcha muammolarni kuchaytiradi.' },
        ],
      },
    },
    {
      title: '«Titanik» qismati',
      emoji: '🚢',
      rule: 'Insoniyat tabiatga befarq qolsa, «Titanik» kabi halokatga yuz tutadi. Ulkan kema muz qoyasi oldida taslim bo‘lgani kabi, xavfni ko‘rib qolganimizda kech bo‘ladi. Shuning uchun tabiatni hozirdan asrash kerak.',
      ruleLabel: 'Asosiy g‘oya',
      memo: { d: 'Matn qismlarga nom berilib, raqamlar, misollar bilan yozilgan — bu publitsistik matnning ta’sirchanligini oshiradi.' },
    },
    {
      title: 'Ko‘chma ma’no va iboralar',
      emoji: '🎭',
      sents: {
        items: [
          { s: 'Grenlandiya muzliklari okeanga ko‘p muz {«to‘kadi»|jonlantirish: erib qo‘shiladi}.' },
          { s: 'Tabiat {chekinmoqda|ko‘chma: kamaymoqda}.' },
          { s: '{Peshanamiz devorga borib urilmaguncha|ibora: xavf ro‘parasiga chiqmaguncha} hech narsani sezmaymiz.' },
          { s: 'Tabiat {hech narsani unutmaydi|jonlantirish}.' },
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Toponimlar imlosi ───────────── */
  'ot9-42': [
    {
      title: 'Geografik nomlar (toponimlar)',
      emoji: '🗺️',
      rule: 'Geografik nomlar (toponimlar) — joylarga atab qo‘yilgan nomlar: shahar, qishloq, mahalla, dara, yaylov, tog‘, tepa, daryo, kanal, mamlakat nomlari. Joy nomlari bosh harf bilan boshlanadi.',
      ruleLabel: '1-qoida',
      cards: [
        { e: '🏙️', t: 'Shahar', d: 'Andijon, Yangiyo‘l' },
        { e: '🏡', t: 'Qishloq, mahalla', d: 'Naymancha, Bodomzor, Chig‘atoy' },
        { e: '⛰️', t: 'Tog‘, tepa', d: 'Qoratog‘, Pomir, Oqtepa' },
        { e: '🌊', t: 'Daryo, kanal', d: 'Zarafshon, Sirdaryo, Yoyilma' },
      ],
    },
    {
      title: 'Qo‘shib yoki ajratib?',
      emoji: '✂️',
      tree: {
        root: 'Ikkinchi qism nima?',
        branches: [
          { e: '🔗', t: 'Turdosh ot yoki «obod» → qo‘shib', ex: ['Yangiyo‘l', 'To‘rtko‘l', 'Mirzacho‘l', 'Kosonsoy', 'Yangiobod', 'Mingchinor'] },
          { e: '↔️', t: 'Atoqli ot → ajratib, ikkalasi bosh harf bilan', ex: ['Markaziy Osiyo', 'Janubiy Koreya', 'Yuqori Chirchiq'] },
          { e: '👤', t: 'Shaxs nomi → alohida', ex: ['General Uzoqov ko‘chasi', 'Oybek mahallasi', 'Amir Temur xiyoboni'] },
        ],
      },
    },
    {
      title: 'Tuzatamiz',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'Saudiya arabistoni', good: 'Saudiya Arabistoni', why: 'Ikkinchi qism atoqli ot.' },
          { bad: 'shimoliy Muz okeani', good: 'Shimoliy Muz okeani' },
          { bad: 'markaziy Osiyo, yaqin Sharq', good: 'Markaziy Osiyo, Yaqin Sharq' },
          { bad: 'Qizil Dengiz, Madagaskar Oroli', good: 'Qizil dengiz, Madagaskar oroli', why: 'dengiz, orol, okean, ko‘l — kichik harf bilan.' },
          { bad: 'Marjon-buloq, Shoda soy', good: 'Marjonbuloq, Shodasoy', why: 'Ikkinchi qism turdosh ot — qo‘shib.' },
          { bad: 'sahroyi Kabir', good: 'Sahroi Kabir' },
        ],
      },
    },
    {
      title: 'Joylarning tasviriy nomlari',
      emoji: '✨',
      morph: {
        items: [
          { parts: [{ t: 'Dunyo tomi', c: 'violet' }], eq: 'Pomir' },
          { parts: [{ t: 'Olovlar yurti', c: 'orange' }], eq: 'Ozarbayjon' },
          { parts: [{ t: 'Qora qit’a', c: 'slate' }], eq: 'Afrika' },
          { parts: [{ t: 'Yashil qit’a', c: 'firuza' }], eq: 'Avstraliya' },
          { parts: [{ t: 'Lolalar diyori', c: 'rose' }], eq: 'Gollandiya (Niderlandiya)' },
          { parts: [{ t: 'Gullar shahri', c: 'amber' }], eq: 'Namangan' },
        ],
      },
      memo: { e: '📚', d: 'Jyul Vern qahramonlariga xaritadagi joy nomlarini bergan: kapitan Hatteras — AQSHdagi burun nomi.' },
    },
  ],

  /* ───────────── 3-dars. «Tinch okeanmi yoki Tinch okeani?» ───────────── */
  'ot9-43': [
    {
      title: '«Tinch okeanmi yoki Tinch okeani?»',
      emoji: '🌊',
      text: 'Orif Tolib maqolasida yozishicha, ko‘pchilik, hatto ba’zi internet manbalari ham «Tinch okeani» deb yozadi. Milliy ensiklopediyada to‘g‘ri yozilgan: Tinch okean.',
      rule: 'Birinchi so‘z sifat bo‘lsa, keyingi ot egalik qo‘shimchasini olmaydi: yashil daftar (yashil daftari emas). Birinchi so‘z ot bo‘lsa, keyingi so‘z egalik oladi: Muz okeani, Orol dengizi.',
    },
    {
      title: 'Tekshirish usuli',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['«Qanday?» → sifat → egaliksiz', '«Nimaning?» → ot → egalik bilan'],
        rows: [
          { bad: 'Tinch okean', good: 'Shimoliy Muz okeani' },
          { bad: 'Janubiy okean', good: 'Orol dengizi' },
          { bad: 'Qora dengiz', good: 'Hind okeani' },
          { bad: 'Buyuk okean', good: 'Kaspiy dengizi' },
        ],
      },
    },
    {
      title: 'Tuzilish sxemasi',
      emoji: '🧩',
      morph: {
        items: [
          { parts: [{ t: 'Tinch', l: 'sifat', c: 'amber' }, { t: 'okean', l: 'egaliksiz', c: 'blue' }], eq: 'Tinch okean' },
          { parts: [{ t: 'Orol', l: 'ot', c: 'firuza' }, { t: 'dengiz' }, { t: 'i', l: 'egalik', c: 'rose' }], eq: 'Orol dengizi' },
          { parts: [{ t: 'Hind', l: 'ot', c: 'firuza' }, { t: 'okean' }, { t: 'i', l: 'egalik', c: 'rose' }], eq: 'Hind okeani' },
        ],
      },
    },
    {
      title: 'Turli xalqlarning tabiat haqidagi maqollari',
      emoji: '🌿',
      compare: {
        plain: true,
        labels: ['Maqol', 'Xalqi'],
        rows: [
          { bad: 'Yoz mevasi — qish xazinasi.', good: 'o‘zbek' },
          { bad: 'Tabiatning qudrati bilan o‘ynashish xavfli o‘yindir.', good: 'rus' },
          { bad: 'Tabiatning ovozi sokin, lekin qudrati buyuk.', good: 'fin' },
          { bad: 'Tabiatni asragan odam avlodlarga yaxshilik qiladi.', good: 'arab' },
          { bad: 'Tog‘ havosi — dard davosi.', good: 'tojik' },
        ],
      },
      memo: { e: '🖼️', d: 'Ijodiy ish: «Mening qishlog‘im (shahrim) 20 yildan so‘ng» tasviriy matni.' },
    },
  ],

  /* ───────────── 4–5-darslar. «Ona kaklik». Antonimlar ───────────── */
  'ot9-44': [
    {
      title: '«Ona kaklik»',
      emoji: '🐦',
      audio: A9['ot9-44'].audio,
      text: 'Azim Suyun hikoyasida cho‘pon bola tuxum bosib yotgan ona kaklikni tutmoqchi bo‘ladi. Kaklik yarador bo‘lgandek dumalab qochib, bolani uyadan uzoqqa chalg‘itadi. Bola qushni quvib daraga tushib ketadi va uyani unutadi.',
      rule: 'Bola sodda deb o‘ylagan qush uni aldab, bo‘lajak jo‘jalarini asrab qoladi. Bu — onalik jasorati. Bolada jonzotlarga mehr va mas’uliyat uyg‘onadi.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'So‘zlar va kaklik tasviri',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['sayhonlik', 'keng, tekis, ochiq joy'],
          ['shuvoq', 'achchiq hidli dasht o‘simligi'],
          ['kurk', 'tuxum bosib o‘tirgan parranda'],
          ['nar / makiyon', 'erkak / urg‘ochi qush'],
          ['kamar', 'tog‘dagi chuqur, o‘pqon'],
        ],
      },
      compare: {
        plain: true,
        labels: ['Nari', 'Makiyoni'],
        rows: [{ bad: 'Peshonasi qora, oyog‘ida pix bor, kattaroq', good: 'To‘q kulrang, oyog‘i pixsiz, kichikroq' }],
      },
    },
    {
      title: 'Antonimlar',
      emoji: '☯️',
      rule: 'Antonimlar — qarama-qarshi ma’noli so‘zlar. Antonimlik ikki so‘z o‘rtasidagi zid munosabat sanaladi, shu bois bir so‘zning tasdiq va inkor shakllari (uzun — uzun emas, bormoq — bormaslik) antonim hisoblanmaydi.',
      morph: {
        items: [
          { parts: [{ t: 'issiq', c: 'orange' }, { t: '↔' }, { t: 'sovuq', c: 'sky' }], eq: '✅ antonim' },
          { parts: [{ t: 'kamtar', c: 'firuza' }, { t: '↔' }, { t: 'maqtanchoq', c: 'rose' }], eq: '✅ antonim' },
          { parts: [{ t: 'uzun', c: 'slate' }, { t: '↔' }, { t: 'uzun emas', c: 'slate' }], eq: '❌ inkor shakli' },
        ],
      },
    },
    {
      title: 'Antonimlarning vazifalari',
      emoji: '🎯',
      sents: {
        items: [
          { s: 'Yuraging {yumshoq|zid} — irodang {qattiq|kuchaytirish}.' },
          { s: 'Komiljon {kechani kecha, kunduzni kunduz|chegara darajasi} demay ishladi.' },
          { s: 'Ko‘z {qo‘rqoq|zid} — qo‘l {botir|maqolda zidlik}.' },
          { s: 'Eshikni {ochdi|kontekst: ↔ yopdi}. Majlisni {ochdi|kontekst: ↔ tugatdi}.' },
        ],
      },
      memo: { e: '⚠️', d: 'Antonimni o‘ylamay ishlatish fikriy g‘alizlik va chalkashlikka olib keladi.' },
    },
    {
      title: 'She’riyatda antonimlar',
      emoji: '📜',
      poem: {
        author: 'Erkin Vohidov',
        lines: [
          'Bu yorug‘ dunyo nadur? Koshonadur, vayronadur,',
          'Senga mehmonxonadur, mehmon o‘zing, mezbon o‘zing.',
          'Bunda oq birla qaro, zulmat, ziyo, shoh-u gado,',
          'Jang qilurlar doimo, ul yon o‘zing, bul yon o‘zing.',
        ],
      },
      examples: ['koshona — vayrona', 'mehmon — mezbon', 'oq — qaro', 'zulmat — ziyo', 'shoh — gado', 'ul yon — bul yon'],
    },
  ],

  /* ───────────── 6-dars. Variantdosh so‘zlar ───────────── */
  'ot9-45': [
    {
      title: 'Variantdosh so‘zlar',
      emoji: '👯',
      rule: 'Variantdosh so‘zlar — bir so‘zning talaffuzi va yozilishi biroz farq qiladigan, ma’nosi bir xil bo‘lgan shakllari. Ular ko‘pincha nutq uslubi bilan farqlanadi.',
      morph: {
        items: [
          { parts: [{ t: 'machit', l: 'so‘zlashuv', c: 'amber' }, { t: 'masjid', l: 'adabiy', c: 'blue' }] },
          { parts: [{ t: 'shabada', l: 'so‘zlashuv', c: 'amber' }, { t: 'shabboda', l: 'badiiy', c: 'violet' }] },
          { parts: [{ t: 'nevara', l: 'umumiy', c: 'amber' }, { t: 'nabira', l: 'rasmiy', c: 'blue' }] },
          { parts: [{ t: 'kaptar', l: 'umumiy', c: 'amber' }, { t: 'kabutar', l: 'badiiy', c: 'violet' }] },
          { parts: [{ t: 'ajdarho' }, { t: 'ajdaho' }, { t: 'ajdahor' }] },
        ],
      },
      examples: ['adab — odob', 'imon — iymon', 'podsho — podshoh', 'arava — aroba', 'birorta — bironta', 'kennoyi — kelinoyi'],
    },
    {
      title: 'Uch hodisani farqlaymiz',
      emoji: '🔍',
      tree: {
        root: 'O‘xshash so‘zlar',
        branches: [
          { e: '👯', t: 'Variantdosh', d: 'Shakl deyarli bir xil, ma’no bir xil.', ex: ['nevara — nabira'] },
          { e: '👂', t: 'Paronim', d: 'Shakl o‘xshash, ma’no butunlay boshqa.', ex: ['kompaniya — kampaniya', 'afzal — abzal', 'yondosh — yondash'] },
          { e: '🎚️', t: 'Sinonim', d: 'Shakl boshqa, ma’no yaqin, nozik farqli.', ex: ['nam — ho‘l — shalabbo'] },
        ],
      },
    },
    {
      title: 'Uslubga qarab tanlash',
      emoji: '🎭',
      sents: {
        items: [
          { s: '{Nevaram|badiiy} quyunday otilib kirib... (Zulfiya)' },
          { s: 'Davlat bojini {nabiram|rasmiy} Anvar Oripov to‘ladi. (gazetadan)' },
          { s: 'Va {shabboda|badiiy} qurg‘ur ilk sahar... (H. Olimjon)' },
          { s: 'Bog‘da muzdakkina {shabada|so‘zlashuv} biram yoqyapti.' },
        ],
      },
    },
    {
      title: 'Chorak takrori: qaysi guruhga?',
      emoji: '🧺',
      compare: {
        plain: true,
        labels: ['Juftlik', 'Guruh'],
        rows: [
          { bad: 'bolalik — bolali', good: 'paronim' },
          { bad: 'birorta — bironta', good: 'variantdosh' },
          { bad: 'shabada — shabboda', good: 'variantdosh' },
          { bad: 'intizor — intiq', good: 'sinonim' },
          { bad: 'beqadr — qadrsiz', good: 'sinonim' },
          { bad: 'izn — izm', good: 'paronim' },
        ],
      },
    },
  ],

  /* ───────────── 7-dars. Ikkinchi jahon urushidagi hayvonlar ───────────── */
  'ot9-46': [
    {
      title: 'Ikkinchi jahon urushidagi hayvonlar',
      emoji: '🐕',
      text: 'Iqbol Ergasheva (qalampir.uz) maqolasi: urush hayvonlarni ham boshpana va ozuqadan judo qildi, lekin ular g‘alabaga hissa qo‘shdi.',
      cards: [
        { e: '🐕', t: 'Itlar', d: 'Xabarchi, patrul, qidiruv-qutqaruv, mina topish.' },
        { e: '🐴', t: 'Otlar, xachirlar', d: 'O‘q-dori, oziq-ovqat, qurol tashish.' },
        { e: '🕊️', t: 'Kaptarlar', d: 'Radio ishlamaganda xabar yetkazish.' },
        { e: '🐘', t: 'Fillar', d: 'O‘rmonda og‘ir yuk tashish.' },
        { e: '🦌', t: 'Shimol bug‘ulari', d: 'Arktikada qorda yuk tashish.' },
        { e: '🐫', t: 'Tuyalar', d: 'Sahroda ta’minot karvoni.' },
        { e: '🐈', t: 'Mushuklar', d: 'Kema va kazarmalarda kemiruvchilarga qarshi.' },
      ],
    },
    {
      title: 'Asosiy fikr',
      emoji: '💡',
      rule: 'Eng mexanizatsiyalashgan urushda ham hayvonlar texnika bajara olmagan ishlarni uddalagan. Bu inson va hayvon o‘rtasidagi chuqur bog‘liqlikni ko‘rsatadi.',
      ruleLabel: 'G‘oya',
      memo: { d: 'Matn qismlarga nom berilgan: o‘quvchi kerakli ma’lumotni tez topadi va matn rejasi aniq ko‘rinadi.' },
    },
    {
      title: 'Sinonimlar qatori',
      emoji: '🎚️',
      morph: {
        items: [
          { parts: [{ t: 'jangchi', c: 'blue' }, { t: 'askar' }, { t: 'harbiy' }, { t: 'sarboz' }] },
          { parts: [{ t: 'dushman', c: 'rose' }, { t: 'yov' }, { t: 'raqib' }, { t: 'g‘anim' }] },
          { parts: [{ t: 'jonivor', c: 'firuza' }, { t: 'hayvon' }, { t: 'maxluq' }, { t: 'jonzot' }] },
          { parts: [{ t: 'mojaro', c: 'amber' }, { t: 'nizo' }, { t: 'janjal' }, { t: 'to‘qnashuv' }] },
          { parts: [{ t: 'boshpana', c: 'violet' }, { t: 'uy' }, { t: 'makon' }, { t: 'panoh' }] },
        ],
      },
    },
    {
      title: 'Uslubiy xato',
      emoji: '🩹',
      compare: {
        rows: [
          {
            bad: 'Urush davomida it va otdan tortib kaptar va hatto bug‘usigacha qo‘llanib, jang natijasiga ta’sir ko‘rsatdi.',
            good: 'Urush davomida itdan tortib bug‘ugacha turli hayvonlar qo‘llanilgan va ular jang natijasiga ta’sir ko‘rsatgan.',
            why: 'Gapda ega yo‘q: «qo‘llanib» va «ta’sir ko‘rsatdi» kimga tegishli ekani noaniq.',
          },
        ],
      },
    },
  ],

  /* ───────────── 8-dars. Ajratilgan bo‘laklar ───────────── */
  'ot9-47': [
    {
      title: 'Ajratilgan bo‘laklar',
      emoji: '🔦',
      rule: 'Gapdagi biror bo‘lakning ma’nosini ta’kidlab, izohlab keluvchi, boshqa bo‘laklardan to‘xtam va ohang bilan ajralib turuvchi bo‘laklar ajratilgan bo‘laklar deyiladi.',
      ruleLabel: 'Ta’rif',
      tree: {
        root: 'Ikki usul',
        branches: [
          { e: '➕', t: 'Izohlovchi bo‘lak qo‘shish', d: 'Bo‘lakdan keyin uni izohlovchi xuddi shunday bo‘lak keladi.' },
          { e: '🔀', t: 'Tartibni o‘zgartirish', d: 'Aniqlovchi yoki hol bog‘langan so‘zdan keyin, gap oxirida keladi.' },
        ],
      },
    },
    {
      title: '1-usul: izohlovchi bo‘lak',
      emoji: '➕',
      sents: {
        items: [
          { s: 'Senga tadbir boshlangunga qadar {— uch soat|hol} muhlat beramiz.' },
          { s: 'Darveshali {(Navoiyning ukasi)|ega} bir muddat hokim bo‘lgan.' },
          { s: 'Davlat biz {— yoshlarga|to‘ldiruvchi} barcha sharoitni yaratmoqda.' },
          { s: 'Salim akaning, {menejerimizning|qaratqich aniqlovchi}, fikrlarini tinglasak.' },
          { s: 'Otabek, {do‘stingiz|undalma}, bu muvaffaqiyatga qanday erishdi?' },
        ],
      },
      memo: { e: '✒️', d: 'Izohlovchi bo‘lak tire, qavs yoki ikki tomondan vergul bilan ajratiladi.' },
    },
    {
      title: '2-usul: tartibni o‘zgartirish',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['Odatdagi tartib', 'Ajratilgan'],
        rows: [
          { bad: 'Katta, zamonaviy bir uy ko‘rdim.', good: 'Bir uy ko‘rdim — katta, zamonaviy.' },
          { bad: 'Yovga tuyqus, shiddatkor hujum qil.', good: 'Yovga hujum qil — tuyqus, shiddatkor.' },
          { bad: 'Dunyo keng va betimsol bir gulzordir.', good: 'Dunyo bir gulzordir — keng va betimsol. (A. Oripov)' },
        ],
      },
    },
    {
      title: 'Ajratilgan yoki uyushiq?',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ajratilgan bo‘lak', 'Uyushiq bo‘lak'],
        rows: [
          { bad: 'Bir narsani ikki xil ataydi', good: 'Turli narsalarni sanaydi' },
          { bad: 'Oldidan «ya’ni» qo‘yish mumkin', good: '«Ya’ni» qo‘yib bo‘lmaydi' },
          { bad: 'Akam shu atrofdan, shahar markazidan, do‘kon qidirdi.', good: 'Akam bozordan, do‘kondan non qidirdi.' },
        ],
      },
      memo: { e: '🔑', d: '«Shu atrofdan, ya’ni shahar markazidan» — ma’no saqlanadi, demak ajratilgan bo‘lak.' },
    },
  ],

  /* ───────────── 9-dars. Ariza. Tinish belgilari ───────────── */
  'ot9-48': [
    {
      title: 'Ariza yozish',
      emoji: '📄',
      doc: {
        title: 'Ariza',
        text: 'Mirobod tumani 980-maktab direktori R. Y. Ilhomovaga Ziynat ko‘chasi 2-uyda yashovchi M. Toshmatovadan. Farzandim Soliha Toshmatovani 7 yoshga to‘lgani munosabati bilan maktabning birinchi sinfiga qabul qilishingizni so‘rayman. Ilova: 1. Tug‘ilganlik haqidagi guvohnoma nusxasi. 2. Tibbiy ma’lumotnoma. 3. 3x4 o‘lchamli 2 dona surat.',
        from: '(imzo) M. M. Toshmatova, 2024-yil 1-avgust',
      },
      steps: [
        { e: '1', t: 'Kimga', d: 'Lavozimi, F. I. Sh. (jo‘nalish kelishigida).' },
        { e: '2', t: 'Kimdan', d: 'Manzili, F. I. Sh. (chiqish kelishigida).' },
        { e: '3', t: 'Sarlavha', d: '«Ariza».' },
        { e: '4', t: 'Mazmun va ilova', d: 'Iltimos va ilova qilingan hujjatlar.' },
        { e: '5', t: 'Imzo va sana' },
      ],
    },
    {
      title: 'Arizadagi xatolar',
      emoji: '🩹',
      compare: {
        rows: [
          { bad: 'sinifiga', good: 'sinfiga', why: 'Tovush tushishi: sinf + i.' },
          { bad: '...ko‘chasida turuvchi', good: '...ko‘chasida yashovchi', why: 'Rasmiy uslub.' },
          { bad: '2 dona rasm', good: '2 dona surat' },
          { bad: 'Qabul qilishingizni iltimos qilib so‘rayman.', good: 'Qabul qilishingizni so‘rayman.', why: 'Noo‘rin takror.' },
        ],
      },
    },
    {
      title: 'Ajratilgan bo‘laklarda tinish belgilari',
      emoji: '✒️',
      compare: {
        labels: ['Belgisiz', 'To‘g‘ri'],
        rows: [
          { bad: 'Otam Ulug‘bek Akbarovich Markaziy bankda ishlaydilar.', good: 'Otam, Ulug‘bek Akbarovich, Markaziy bankda ishlaydilar.' },
          { bad: 'Bu o‘zbek yigiti tanti mehribon.', good: 'Bu o‘zbek yigiti — tanti, mehribon.' },
          { bad: 'Unsin uchun bechora qiz uchun bu qanday mudhish motam!', good: 'Unsin uchun, bechora qiz uchun, bu qanday mudhish motam!' },
          { bad: 'Sizga o‘rta bo‘yli qizga atlas yarashibdi.', good: 'Sizga, o‘rta bo‘yli qizga, atlas yarashibdi.' },
        ],
      },
    },
    {
      title: 'Elektron ariza: ro‘yxatdan o‘tish',
      emoji: '📲',
      steps: [
        { e: '1', t: 'Telefon raqami', d: 'SMS kodni tasdiqlang.' },
        { e: '2', t: 'Parol', d: 'O‘ylab toping va takrorlang.' },
        { e: '3', t: 'Hujjat', d: 'Pasport, ID karta yoki tug‘ilganlik guvohnomasi; tug‘ilgan sana.' },
        { e: '4', t: 'Ta’lim', d: 'Muassasa, yo‘nalish, ta’lim shakli va tili.' },
        { e: '5', t: 'Shahodatnoma', d: 'Seriyasi, raqami, faylini yuklang.' },
      ],
      memo: { e: '🌐', d: 'Behbudiy «Geografiya inson uchun quyosh kabi zarur» deb hisoblagan va yangi usul maktablari uchun ilk geografiya darsliklarini yaratgan.' },
    },
  ],

  /* ───────────── Hayotiy vaziyatlar ───────────── */
  'ot9-49': [
    {
      title: 'Hayotiy vaziyatlar: kimning gapi to‘g‘ri?',
      emoji: '🤔',
      compare: {
        plain: true,
        labels: ['Birinchi fikr', 'Ikkinchi fikr'],
        rows: [
          { bad: 'Buvim: issiqda daraxtlarni sug‘or.', good: 'Bobom: ichimlik suvini isrof qilma.' },
          { bad: 'Derazani ochsam — hasharot kiradi.', good: 'Yopsam — toza havo yetmaydi.' },
          { bad: 'Oyim: yalangoyoq yurma, shisha kiradi.', good: 'Dadam: yalangoyoq yurish foydali.' },
        ],
      },
      memo: { d: 'Manba: Gulxan.uz. Ikkala fikrning foydali tomonini birlashtirish mumkinmi?' },
    },
    {
      title: 'Bahsli vaziyatda qanday mulohaza qilamiz?',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Dalilni aniqlang', d: 'Har bir tomon nimaga tayanmoqda?' },
        { e: '2', t: 'Tekshiring', d: 'Ishonchli manba yoki mutaxassis fikri.' },
        { e: '3', t: 'Murosa toping', d: 'Xavfsiz va ikkala tomonga mos yechim.' },
        { e: '4', t: 'Asoslab ayting', d: '«Mening fikrimcha..., chunki...»' },
      ],
    },
    {
      title: 'Murosali yechimlar',
      emoji: '💡',
      sents: {
        items: [
          { s: 'Derazaga {to‘r qo‘yilsa|yechim}, havo ham kiradi, hasharot kirmaydi.' },
          { s: 'Daraxtlarni {kechqurun, tomchilatib|yechim} sug‘orish suvni tejaydi.' },
          { s: 'Yalangoyoq {toza o‘t ustida|yechim} yurish xavfsizroq.' },
        ],
      },
      memo: { e: '⚕️', d: 'Qaynamagan suv masalasida tanlov — xavfsizlik: suvni qaynatib ichish to‘g‘ri; sog‘liq bo‘yicha shifokor maslahati muhim.' },
    },
    {
      title: 'Yozma ish',
      emoji: '✍️',
      text: '«Insonning tabiatga ta’siri» mavzusida matn tuzing. Ajratilgan bo‘lakli gaplardan foydalaning.',
      sents: {
        title: 'Namuna',
        items: [{ s: 'Tabiat {— bebaho boylik —|ajratilgan bo‘lak} insondan asrashni kutadi.' }],
      },
    },
  ],
};
