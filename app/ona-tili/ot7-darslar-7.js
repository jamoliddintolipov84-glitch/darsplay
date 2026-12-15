/* 7-sinf Ona tili — 31–35-darslar (darslik: «Ona tili 7», RTM, 2022, 73–82-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D7 = {
  /* ───────────── 31-dars. Veterinar. Tasviriy matn. Atamalar ───────────── */
  'ot7-31': [
    {
      title: 'Veterinar',
      emoji: '🐄',
      text: 'Bu mavzuda qishloq xo‘jaligida veterinarlik kasbining ahamiyati, hayvonlarni va tabiatni asrash, sohaga oid so‘zlar, taqlid so‘zlar va fe’l zamonlarini o‘rganamiz.',
      cards: [
        { e: '🩺', t: 'Davolaydi', d: 'Hayvon kasalliklarini davolaydi va oldini oladi.' },
        { e: '💉', t: 'Emlaydi', d: 'Emlash, mikrochiplash, jarrohlik amaliyoti.' },
        { e: '🧪', t: 'Nazorat qiladi', d: 'Go‘sht-sut mahsulotlari, laboratoriyalar.' },
        { e: '💬', t: 'Maslahat beradi', d: 'Hayvonni qanday parvarish qilishni o‘rgatadi.' },
      ],
    },
    {
      title: 'Veterinariya atamalari',
      emoji: '📚',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['biologik chiqindilar', 'xavfli deb topilgan hayvonlarga tegishli chiqindilar, hayvon jasadi'],
          ['veterinar osoyishtalik', 'hayvonlar sog‘lig‘iga zarar yo‘q, epizootiya mavjud bo‘lmagan qulay sharoit'],
          ['epizootiya', 'biror hududda hayvonlarning o‘ta xavfli, yuqumli kasalliklari tarqalishi'],
          ['ozuqabop qo‘shimchalar', 'yemda yetishmaydigan ozuqa, mineral moddalar va vitaminlar manbai'],
          ['hayvonotga aloqador mahsulot', 'go‘sht, sut, baliq, tuxum va ularning mahsulotlari, asalarichilik mahsulotlari'],
        ],
      },
    },
    {
      title: 'Atamalar bilan gap tuzamiz',
      emoji: '✍️',
      sents: {
        items: [
          { s: 'Veterinar {hayvonotga aloqador mahsulot|atama} ishlab chiqaruvchi korxonalarni nazorat qilishi lozim.' },
          { s: 'Hududda {epizootiya|atama} boshlansa, veterinar darhol choralar ko‘radi.' },
          { s: '{Biologik chiqindilar|atama} maxsus joyda yo‘q qilinadi.' },
          { s: 'Qishda chorvaga {ozuqabop qo‘shimchalar|atama} beriladi.' },
        ],
      },
    },
    {
      title: 'Tana a’zolari nomlari',
      emoji: '🐓',
      compare: {
        plain: true,
        labels: ['Parrandalar', 'Qoramol'],
        rows: [
          { bad: 'tumshuq', good: 'tumshuq (og‘iz-burun qismi)' },
          { bad: 'toj, sirg‘a', good: 'shox' },
          { bad: 'qanot, pat', good: 'yag‘ir, yel (yelin)' },
          { bad: 'panja, tirnoq', good: 'tuyoq' },
          { bad: 'jig‘ildon', good: 'qorin, kavsh' },
        ],
      },
      memo: { e: '💡', d: '«Kavsh qaytarmoq» — sigir, qo‘y yutgan o‘tini qaytarib chaynashi.' },
    },
    {
      title: 'Veterinar qabulida (dialog)',
      emoji: '💬',
      art: 'qishloq',
      chat: [
        { who: 'Ega', e: '👦', text: 'Assalomu alaykum, doktor! Mushugim ikki kundan beri ovqat yemayapti.', side: 'r' },
        { who: 'Veterinar', e: '🩺', text: 'Vaalaykum assalom. Yana qanday belgilar bor? Isitmasi, yo‘tali bormi?' },
        { who: 'Ega', e: '👦', text: 'Ko‘p uxlaydi, burnidan suyuqlik keladi.', side: 'r' },
        { who: 'Veterinar', e: '🩺', text: 'Tekshirib ko‘raylik. Emlangan edimi? Uyda iliq joy qiling, toza suv bering.' },
      ],
      memo: { e: '✏️', d: 'Dialogda har bir so‘zlovchi gapi yangi qatordan, tire bilan yoziladi.' },
    },
  ],

  /* ───────────── 32-dars. «Muhim kasb» ───────────── */
  'ot7-32': [
    {
      title: '«Muhim kasb»',
      emoji: '🐾',
      art: 'kasb',
      text: 'Matn bayoni: shunday kasblar borki, juda muhim bo‘lsa ham, ko‘pchilik ularni pisand qilmaydi. Veterinarlik ana shunday kasb. Xalq orasida «mol doktori» deyiladi, ammo bu nom kasbning qamrovi uchun tor.',
      steps: [
        { e: '🏥', t: 'Qayerda ishlaydi?', d: 'Klinikada, go‘sht-sut nazorati markazlarida, laboratoriyalarda, ilmiy-tadqiqot institutlarida.' },
        { e: '💉', t: 'Vazifalari', d: 'Davolash va oldini olish, emlash, mikrochiplash, jarrohlik, parvarish bo‘yicha maslahat.' },
        { e: '🌾', t: 'Ahamiyati', d: 'Qishloq xo‘jaligi mahsulotlarining hajmi va sifati veterinarlarning malakasiga bog‘liq.' },
        { e: '📚', t: 'Qiziq fakt', d: 'Chingiz Aytmatovning asl kasbi veterinar bo‘lgan: ilk asarlarini qishloqda veterinarlik qilib yurgan paytlari yozgan.' },
      ],
    },
    {
      title: 'Matndagi asosiy fikr',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['Fikr', 'Unga dalil'],
        rows: [
          { bad: 'Ko‘pchilik bu kasbni pisand qilmaydi.', good: 'Aholi uni «mol doktori» deb ataydi.' },
          { bad: 'Kasb qamrovi keng.', good: 'Veterinar laboratoriya va institutlarda ham ishlaydi.' },
          { bad: 'Kasb yurt uchun muhim.', good: 'Malakali veterinar ko‘paysa, chorvachilik daromadi ortadi.' },
        ],
      },
      memo: { e: '🗣️', t: 'Muallif maqsadi', d: 'Yoshlarning veterinarlikka qiziqishini oshirish: «hayvonlarni yaxshi ko‘rsangiz, veterinarlik haqida ham o‘ylab ko‘ring».' },
    },
    {
      title: 'Matndagi atamalar',
      emoji: '🔤',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['emlash', 'kasallikka qarshi vaksina yuborish'],
          ['mikrochiplash', 'hayvon terisi ostiga ma’lumotli kichik chip joylash'],
          ['jarrohlik', 'operatsiya qilib davolash'],
          ['malaka', 'ish tajribasi va mahorat'],
          ['chorvachilik', 'mol, qo‘y, echki va boshqa hayvonlarni boqish sohasi'],
          ['pisand qilmaslik', 'e’tibor bermaslik, mensimaslik'],
        ],
      },
    },
    {
      title: 'Fe’llarni zamon bo‘yicha tuslaymiz',
      emoji: '🕒',
      table: {
        head: ['O‘tgan zamonda', 'Hozirgi zamonda', 'Kelasi zamonda'],
        rows: [
          ['pisand qilmadi', 'pisand qilmayapti', 'pisand qilmoqchi emas'],
          ['qiziqmadi', 'qiziqmayapti', 'qiziqmaydi'],
          ['qiyinlashdi', 'qiyinlashyapti', 'qiyinlashadi'],
          ['kelib chiqdi', 'kelib chiqyapti', 'kelib chiqadi'],
        ],
      },
    },
    {
      title: 'Veterinarga kerak fazilatlar',
      emoji: '💎',
      cards: [
        { e: '❤️', t: 'Hayvonga mehr', d: 'Hayvon og‘rig‘ini ayta olmaydi — uni sezish kerak.' },
        { e: '🧠', t: 'Bilim', d: 'Biologiya, kimyo, hayvonlar anatomiyasi.' },
        { e: '💪', t: 'Chidam', d: 'Qish-yoz dalada, fermada ishlash.' },
        { e: '🤝', t: 'Muloqot', d: 'Egalariga tushunarli maslahat berish.' },
      ],
    },
  ],

  /* ───────────── 33-dars. Fe’l zamonlari ───────────── */
  'ot7-33': [
    {
      title: 'Fe’l zamonlari',
      emoji: '⏳',
      rule: 'Fe’l ifodalagan harakat-holat uch zamondan biriga tegishli bo‘ladi: o‘tgan zamon, hozirgi zamon, kelasi zamon.',
      tree: {
        root: 'Zamonlar',
        branches: [
          { e: '⬅️', t: 'O‘tgan zamon', d: 'Nutq paytidan oldin bajarilgan.', ex: ['keldi', 'kelibdi', 'kelgan', 'kelgan edi'] },
          { e: '⏺️', t: 'Hozirgi zamon', d: 'Nutq paytida bajarilmoqda.', ex: ['kelyapti', 'kelmoqda'] },
          { e: '➡️', t: 'Kelasi zamon', d: 'Nutq paytidan keyin bajariladi.', ex: ['keladi', 'kelmoqchi', 'kelar'] },
        ],
      },
    },
    {
      title: 'O‘tgan zamon shakllari',
      emoji: '⬅️',
      rule: 'O‘tgan zamon shakli -di, -(i)b, -gan (-kan, -qan) qo‘shimchalari va «edi» so‘zi yordamida hosil qilinadi. -(i)b qo‘shimchasidan so‘ng har doim shaxs-son qo‘shimchasi keladi.',
      sents: {
        items: [
          { s: 'Va nihoyat, Manzura ham o‘z orzusiga {yetdi|-di}.', d: 'Ko‘rgan, aniq bilgan harakat.' },
          { s: 'Kechagi musobaqada bizdan faqat 2 kishi ishtirok {etibdi|-(i)b + di}.', d: 'Keyin eshitib bilgan harakat.' },
          { s: 'O‘zi bu tanishingiz nima uchun {kelgan|-gan}?' },
          { s: 'Bu beg‘amxo‘ja uch yil oldin ham til {o‘rganmoqchi edi|edi}.' },
        ],
      },
    },
    {
      title: 'Qo‘shimchalar jadvali',
      emoji: '🧮',
      table: {
        head: ['O‘tgan zamon qo‘shimchasi', 'Keyin keladigan shaxs-son'],
        rows: [
          ['-di', '-m, -k, -ng, -ngiz (keldim, keldik, kelding)'],
          ['-gan (-kan, -qan)', '-man, -miz, -san, -siz (kelganman)'],
          ['-(i)b', '-man, -miz, -san, -siz, -di/-dilar (kelibman, kelibdi)'],
        ],
      },
      morph: {
        items: [
          { parts: [{ t: 'bor', l: 'o‘zak', c: 'blue' }, { t: 'di', l: 'o‘tgan zamon', c: 'amber' }, { t: 'm', l: 'I shaxs', c: 'rose' }] },
          { parts: [{ t: 'ko‘r', l: 'o‘zak', c: 'blue' }, { t: 'ib', l: 'o‘tgan zamon', c: 'amber' }, { t: 'man', l: 'I shaxs', c: 'rose' }] },
          { parts: [{ t: 'yot', l: 'o‘zak', c: 'blue' }, { t: 'gan', l: 'o‘tgan zamon', c: 'amber' }, { t: 'siz', l: 'II shaxs', c: 'rose' }] },
        ],
      },
    },
    {
      title: 'Imlo: -gan, -kan, -qan',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['Qachon?', 'Misol'],
        rows: [
          { bad: '-gan — ko‘pchilik fe’llarda', good: 'bordi → borgan, yozgan' },
          { bad: '-kan — k bilan tugagan fe’llarda', good: 'ek → ekkan, to‘k → to‘kkan' },
          { bad: '-qan — q bilan tugagan fe’llarda', good: 'oq → oqqan, chiq → chiqqan' },
          { bad: 'g, g‘ bilan tugaganda — o‘zgarmaydi', good: 'sog‘ → sog‘gan, sig‘ → sig‘gan' },
        ],
      },
    },
    {
      title: 'Veterinar kuni (gaplar)',
      emoji: '🐕',
      sents: {
        items: [
          { s: 'Veterinar ertalab fermaga {bordi|o‘tgan zamon}.' },
          { s: 'U sigirlarni diqqat bilan {ko‘zdan kechirdi|o‘tgan zamon}.' },
          { s: 'Kasal buzoqqa dori {tavsiya qilibdi|o‘tgan zamon (eshitilgan)}.' },
          { s: 'Hozir u emlash jadvalini {tuzyapti|hozirgi zamon}.' },
          { s: 'Ertaga qo‘shni qishloqqa {boradi|kelasi zamon}.' },
        ],
      },
    },
  ],

  /* ───────────── 34-dars. «Oqbo‘yin» ───────────── */
  'ot7-34': [
    {
      title: '«Oqbo‘yin» qissasidan',
      emoji: '🐕',
      text: 'Normurod Norqobilov qissasidan parcha bayoni: kuchukcha Oqbo‘yin tovuq pati bilan o‘ynab yuribdi. Uy egasi Sodiq aka bilan Karim podachi kelishadi. Oqbo‘yin bunday tashriflarga ko‘nikkan: har keldi-ketdidan keyin og‘a-inilaridan biri yo‘qoladi, onasi esa tun bo‘yi g‘ingshib chiqadi.',
      steps: [
        { e: '🐶', t: 'Oqbo‘yin', d: 'Hali jajji, o‘yinqaroq kuchukcha.' },
        { e: '🧔', t: 'Karim podachi', d: 'Fermada umri o‘tgan, itni zarurat uchun asraydigan sinchi odam.' },
        { e: '🐺', t: 'Yoldor', d: 'Uch yildan beri fermaga hujum qilib kelayotgan ayyor, arlon bo‘ri.' },
        { e: '🐾', t: 'Oqto‘sh', d: 'Oqbo‘yinning inisi; podachiga yoqmadi.' },
      ],
    },
    {
      title: 'Matn asosidagi test',
      emoji: '📝',
      text: 'Darslikdagi testlar. Javoblar matndan aniqlandi (darslikda kalit yo‘q).',
      table: {
        head: ['Savol', 'Javob', 'Nega?'],
        rows: [
          ['1. Birinchi gaplardan qahramon haqida nima bilamiz?', 'b', 'Oqbo‘yin — it, lekin hali jajji, o‘yinqaroq kuchukcha: notanish hidni sezsa ham pat o‘ynashda davom etadi.'],
          ['2. «Har keldi-ketdidan so‘ng og‘a-inilaridan birortasi g‘oyib bo‘ladi» — nimani bildiradi?', 'c', 'Odamlar kelib kuchukchalarni ko‘radi, ma’qul kelsa, olib ketishadi.'],
        ],
      },
    },
    {
      title: 'So‘zlarning matndagi ma’nosi',
      emoji: '🔤',
      compare: {
        plain: true,
        labels: ['So‘z', 'Matndagi ma’nosi'],
        rows: [
          { bad: 'sinchi', good: 'hayvonning ko‘rinishi, o‘zini tutishiga qarab fe’lini aytib bera oladigan odam' },
          { bad: 'qutqu', good: 'yomon ishga undash, gijgijlash' },
          { bad: 'et', good: 'go‘sht (matnda: etni dorilab yo‘lga tashladi)' },
          { bad: 'arlon', good: 'katta, kuchli, qari bo‘ri' },
          { bad: 'jondor', good: 'yirtqich hayvon (bo‘ri)' },
        ],
      },
    },
    {
      title: 'Iboralar',
      emoji: '🗝️',
      table: {
        head: ['Ibora', 'Ma’nosi'],
        rows: [
          ['ko‘zdan kechirmoq', 'diqqat bilan qarab chiqmoq'],
          ['boshi garang bo‘lmoq', 'nima qilishini bilmay qolmoq'],
          ['yetmish yetti tomiri tortishmoq', 'qattiq nafratlanmoq, g‘azablanmoq'],
          ['ichi-tashi baravar yonmoq', 'juda kuyinmoq, alamdan qiynalmoq'],
          ['chap bermoq', 'ilinmay qochib qolmoq'],
        ],
      },
    },
    {
      title: 'Atoqli hayvon nomlari',
      emoji: '🏷️',
      rule: 'Hayvonlarga qo‘yilgan laqablar atoqli ot hisoblanadi va bosh harf bilan yoziladi.',
      cards: [
        { e: '🤍', t: 'Oqbo‘yin', d: 'bo‘yni oq bo‘lgani uchun' },
        { e: '⚪', t: 'Oqto‘sh', d: 'to‘shi oq bo‘lgani uchun' },
        { e: '🐺', t: 'Yoldor', d: 'yoli (bo‘yin juni) qalin bo‘lgani uchun' },
        { e: '🐈', t: 'Mosh, Qoravoy…', d: 'Rangi yoki xususiyatiga qarab nom beriladi.' },
      ],
    },
    {
      title: 'O‘tgan zamon fe’llari',
      emoji: '⬅️',
      text: 'Parchaning birinchi xatboshisidagi fe’llar:',
      sents: {
        items: [
          { s: 'Oqbo‘yin notanish hidni darrov {ilg‘adi|-di}. {Parvo qilmadi|-di, inkor}.' },
          { s: 'Patni ertalab {topgan|-gan}, nimaligiga aqli yetmay boshi garang {edi|edi}.' },
          { s: 'Ona it bezovta {g‘ingshiganidan|-gan} so‘nggina qadam tovushlari tomonga {o‘girildi|-di}.' },
        ],
      },
    },
  ],

  /* ───────────── 35-dars. Tasviriy matn. Hadis ───────────── */
  'ot7-35': [
    {
      title: 'Hayvonlarga mehr',
      emoji: '🕊️',
      art: 'tabiat',
      text: 'Hayvonlar bilan qanday munosabatda bo‘lish kerak? Darslikdagi rasmlar asosida suhbatlashamiz va qoidalar tuzamiz.',
      steps: [
        { e: '🍲', t: 'Boqing', d: 'Uy hayvoniga vaqtida ovqat va toza suv bering.' },
        { e: '🏠', t: 'Boshpana', d: 'Qishda iliq, yozda soya joy qiling.' },
        { e: '🩺', t: 'Davolating', d: 'Kasal bo‘lsa, veterinarga olib boring.' },
        { e: '🚫', t: 'Qiynamang', d: 'Urmang, urishtirmang, toshbo‘ron qilmang.' },
        { e: '🌳', t: 'Tabiatni asrang', d: 'Qush uyalarini buzmang, yovvoyi hayvonni bezovta qilmang.' },
      ],
    },
    {
      title: 'Hadislardan',
      emoji: '📜',
      quote: { text: 'Rasululloh sollallohu alayhi vasallam hayvonlarni bir-biri bilan urishtirishdan qaytardilar.', by: 'Abdulloh ibn Abbos rivoyati, Imom Termiziy' },
      doc: {
        title: 'Yana ikki rivoyat',
        text: 'Abdulloh ibn Umar molning yuziga tamg‘a bosishni rad etib: «Janob Rasululloh molning yuziga tamg‘a bosishdan qaytarganlar», — dedilar (Imom Buxoriy rivoyati).\nAnas bir guruh bolalar tovuqni bog‘lab qo‘yib, toshbo‘ron qilayotganini ko‘rib: «Rasululloh jonivorlarni ushlab olib, qiynashdan qaytarganlar», — dedi (Imom Buxoriy rivoyati).',
        from: 'Darslik, 82-bet',
      },
    },
    {
      title: 'Tasviriy matn',
      emoji: '🖼️',
      rule: 'Tasviriy matnda narsa, joy, hayvon yoki insonning tashqi ko‘rinishi, belgilari sifat, o‘xshatish va taqlid so‘zlar yordamida chizib beriladi — o‘quvchi uni ko‘z oldiga keltiradi.',
      doc: {
        title: 'Namuna: Mosh',
        text: 'Bizning Mosh — kulrang, momiq junli, ko‘zlari yashil mushuk. Uning quloqlari uchli, dumi esa xuddi paxmoq mo‘ynadek. Ertalab quyosh tushgan derazaga chiqib, xurrak otib uxlaydi. Ovqat vaqti bo‘lsa, oyog‘imga suykalib, «miyov-miyov» deb erkalanadi.',
        from: 'Sinf uchun namuna',
      },
    },
    {
      title: 'Tasvirlash vositalari',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Bizning Mosh — {kulrang, momiq junli|sifatlar} mushuk.' },
          { s: 'Dumi {xuddi paxmoq mo‘ynadek|o‘xshatish}.' },
          { s: '{Xurrak|taqlid so‘z} otib uxlaydi, «{miyov-miyov|taqlid so‘z}» deb erkalanadi.' },
        ],
      },
    },
    {
      title: 'Matn yaratamiz',
      emoji: '✍️',
      text: '«Hayvonlarga shafqatsizlarcha munosabatda bo‘lmang!» mavzusida sinfda matn yozamiz.',
      tree: {
        root: 'Matn rejasi',
        branches: [
          { e: '1️⃣', t: 'Kirish', d: 'Hayvonlar ham og‘riqni sezadi, ular himoyaga muhtoj.' },
          { e: '2️⃣', t: 'Qoidalar', d: 'Har bir qoidani misol va hadis bilan dalillang.' },
          { e: '3️⃣', t: 'Xulosa', d: 'Mehr hayvondan boshlanib, insonga ham yetadi.' },
        ],
      },
    },
  ],
};
