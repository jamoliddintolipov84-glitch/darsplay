/* 6-sinf Ona tili — 1–36-darslar uchun batafsil tushuntirish slaydlari (dars oxiriga qo‘shiladi). */

export const OT6_CH1 = {
  'ot6-1': [
    {
      title: 'Batafsil: ibora nima?',
      emoji: '🗝️',
      rule: 'Ikki va undan ortiq so‘zdan tuzilib, bir butun ko‘chma ma’no bildiradigan barqaror birikma ibora deyiladi. Iboraning ma’nosi uni tashkil etgan so‘zlar ma’nosidan to‘g‘ridan to‘g‘ri kelib chiqmaydi.',
      sents: {
        items: [
          { s: 'Ukam kechikkani uchun {tilini tishladi|indamay qoldi}.' },
          { s: 'Mehmonlar bilan {tili bir|tushunishadigan} odam kerak.' },
          { s: 'Uning {tili uzun|ko‘p gapiradi, beadab} bo‘lsa ham, yuragi toza.' },
          { s: 'Bu so‘zni aytishga {tilim bormadi|botinolmadim}.' },
          { s: 'Ikki do‘st darhol {til topishdi|kelishdi}.' },
        ],
      },
    },
    {
      title: 'Og‘zaki va yozma nutq farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Og‘zaki nutq', 'Yozma nutq'],
        rows: [
          { bad: 'Tovush orqali — gapirish va tinglash', good: 'Harf orqali — yozish va o‘qish' },
          { bad: 'Ohang, imo-ishora, yuz ifodasi yordam beradi', good: 'Tinish belgilari yordam beradi' },
          { bad: 'Gaplar qisqa, takror ko‘p bo‘lishi mumkin', good: 'Gaplar puxta, o‘ylab tuziladi' },
          { bad: 'Darhol javob olinadi', good: 'Uzoq saqlanadi, qayta o‘qish mumkin' },
        ],
      },
    },
  ],

  'ot6-2': [
    {
      title: 'Batafsil: asos va qo‘shimchalar',
      emoji: '🧱',
      rule: 'So‘zning lug‘aviy ma’no bildiradigan qismi asos deyiladi. Asosga qo‘shiladigan qismlar qo‘shimcha deyiladi. Yangi so‘z hosil qiluvchi qo‘shimcha — so‘z yasovchi, so‘zni gapdagi boshqa so‘zlar bilan bog‘lovchi qo‘shimcha — shakl yasovchi qo‘shimcha.',
      morph: {
        items: [
          { parts: [{ t: 'til', l: 'asos', c: 'blue' }, { t: 'shunos', l: 'so‘z yasovchi', c: 'rose' }, { t: 'lar', l: 'shakl yasovchi', c: 'amber' }], eq: 'tilshunoslar' },
          { parts: [{ t: 'ilm', l: 'asos', c: 'blue' }, { t: 'iy', l: 'so‘z yasovchi', c: 'rose' }], eq: 'ilmiy', d: '-iy — sifat yasaydi' },
          { parts: [{ t: 'kitob', l: 'asos', c: 'blue' }, { t: 'xon', l: 'so‘z yasovchi', c: 'rose' }, { t: 'im', l: 'egalik', c: 'amber' }, { t: 'ga', l: 'kelishik', c: 'violet' }], eq: 'kitobxonimga' },
          { parts: [{ t: 'o‘qi', l: 'asos', c: 'blue' }, { t: 'tuvchi', l: 'so‘z yasovchi', c: 'rose' }], eq: 'o‘qituvchi' },
        ],
      },
    },
  ],

  'ot6-3': [
    {
      title: 'Batafsil: bo‘g‘in ko‘chirishdagi qiyin holatlar',
      emoji: '✂️',
      rule: 'So‘z qatordan qatorga bo‘g‘inlab ko‘chiriladi. Bir harfli bo‘g‘in qatorda qoldirilmaydi va yangi qatorga ko‘chirilmaydi. «Sh», «ch», «ng», «o‘», «g‘» harf birikmalari ajratilmaydi. Tutuq belgisi oldingi harf bilan qoladi.',
      compare: {
        rows: [
          { bad: 'a-na', good: 'ana (ko‘chirilmaydi)', why: 'Bir harfli bo‘g‘in qolmaydi.' },
          { bad: 'mas-hhur', good: 'mash-hur', why: '«sh» harf birikmasi ajratilmaydi.' },
          { bad: 'de-ngiz → den-giz', good: 'de-ngiz', why: '«ng» ajratilmaydi.' },
          { bad: 'ma-’no', good: 'ma’-no', why: 'Tutuq belgisi oldingi bo‘g‘inda qoladi.' },
          { bad: 'o-‘qituvchi', good: 'o‘qi-tuvchi', why: '«o‘» ajratilmaydi.' },
        ],
      },
    },
    {
      title: 'Qo‘shma so‘zlar: qo‘shib yoki ajratib?',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['Qo‘shib yoziladi', 'Ajratib yoziladi'],
        rows: [
          { bad: 'Yangi ma’no hosil bo‘lgan: belbog‘, toshbaqa, oshqozon', good: 'Ikki so‘z ma’nosi saqlangan: tosh yo‘l, temir eshik' },
          { bad: 'Qo‘shma sifat: tezyurar, sershox, qimmatbaho', good: 'Qo‘shma fe’l: yordam bermoq, sotib olmoq' },
          { bad: 'Hayvon-o‘simlik nomi: qo‘ziqorin, kakku', good: 'Ko‘makchi fe’lli shakl: o‘qib chiqmoq' },
        ],
      },
    },
  ],

  'ot6-4': [
    {
      title: 'Batafsil: maktub qanday yoziladi?',
      emoji: '✉️',
      steps: [
        { e: '1', t: 'Murojaat', d: 'Kimga yozilyapti: «Aziz kelajak avlod!», «Qadrli do‘stim!» — oxirida undov yoki vergul.' },
        { e: '2', t: 'Salom va kirish', d: 'Nima uchun yozayotganingizni bir-ikki gapda ayting.' },
        { e: '3', t: 'Asosiy qism', d: 'Fikr, orzu, maslahat — har biri alohida xatboshida.' },
        { e: '4', t: 'Yakun', d: 'Tilak, xayrlashuv: «Hurmat bilan, …».' },
        { e: '5', t: 'Sana va imzo', d: 'Maktub oxirida sana va ism.' },
      ],
    },
  ],

  'ot6-5': [
    {
      title: 'Batafsil: matnning belgilari',
      emoji: '📄',
      rule: 'Matn — mazmunan va grammatik jihatdan o‘zaro bog‘langan, bir mavzuga bag‘ishlangan gaplar yig‘indisi. Matnning mavzusi, asosiy fikri va sarlavhasi bo‘ladi.',
      tree: {
        root: 'Matn belgilari',
        branches: [
          { e: '🎯', t: 'Mavzu', d: 'Matn nima haqida?' },
          { e: '💡', t: 'Asosiy fikr', d: 'Muallif nima demoqchi?' },
          { e: '🔗', t: 'Bog‘liqlik', d: 'Gaplar olmosh, takror, bog‘lovchi bilan bog‘lanadi.' },
          { e: '🏷️', t: 'Sarlavha', d: 'Mavzu yoki asosiy fikrni aks ettiradi.' },
        ],
      },
    },
  ],

  'ot6-6': [
    {
      title: 'Batafsil: esse tuzilishi',
      emoji: '🖋️',
      tree: {
        root: 'Esse',
        branches: [
          { e: '1️⃣', t: 'Kirish', d: 'Mavzuni tanishtirish, savol qo‘yish.', ex: ['Til — millat ko‘zgusi, deyishadi. Nega?'] },
          { e: '2️⃣', t: 'Asosiy qism', d: 'O‘z fikringiz va 2–3 ta dalil.', ex: ['Birinchidan…', 'Masalan…'] },
          { e: '3️⃣', t: 'Xulosa', d: 'Fikrni umumlashtirish.', ex: ['Xulosa qilib aytganda…'] },
        ],
      },
    },
  ],

  'ot6-7': [
    {
      title: 'Batafsil: ko‘p nuqta qo‘yiladigan o‘rinlar',
      emoji: '⋯',
      sents: {
        items: [
          { s: 'Men she’r yozmoqchi edim, lekin{…|fikr tugallanmagan}' },
          { s: 'Bu{…|hayajon} bu men yozgan she’rmi?' },
          { s: 'Sumkamda kitob, daftar, qalam{…|sanash davom etadi}' },
          { s: '— Kim derazani sindirdi? — {…|javobsiz qolgan gap}' },
          { s: '«{…|parcha tushirilgan} Kitob — eng yaxshi do‘st.»' },
        ],
      },
    },
  ],

  'ot6-8': [
    {
      title: 'Batafsil: matn turlari misollarda',
      emoji: '🗂️',
      table: {
        head: ['Matn turi', 'Savol', 'Namuna gap'],
        rows: [
          ['Hikoya', 'Nima bo‘ldi?', 'Bir kuni Anvar jurnalga she’r yubordi.'],
          ['Tasvir', 'Qanday?', 'Bolaning ko‘zlari qiziqishdan chaqnab turardi.'],
          ['Muhokama', 'Nega?', 'Kitob o‘qish kerak, chunki u fikrni boyitadi.'],
          ['Axborot', 'Nima ma’lum?', 'Shoir 1947-yilda tug‘ilgan.'],
        ],
      },
    },
  ],

  'ot6-9': [
    {
      title: 'Tarjimayi holda ko‘p uchraydigan xatolar',
      emoji: '🔎',
      compare: {
        rows: [
          { bad: 'Men 2014 yil tug‘ilganman.', good: 'Men 2014-yilda tug‘ilganman.', why: 'Yil raqamidan keyin chiziqcha.' },
          { bad: 'Men toshkent shahrida yashayman.', good: 'Men Toshkent shahrida yashayman.', why: 'Atoqli ot — bosh harf.' },
          { bad: 'Mening ismim Ali, men 6-sinfda o‘qiyman, men sportni yaxshi ko‘raman.', good: 'Ismim Ali. 6-sinfda o‘qiyman, sportni yaxshi ko‘raman.', why: '«Men» takrorlanmaydi.' },
          { bad: 'Zo‘r futbol o‘ynayman.', good: 'Futbol bilan shug‘ullanaman.', why: 'Rasmiy uslub.' },
        ],
      },
    },
  ],

  'ot6-10': [
    {
      title: 'Batafsil: atoqli otlar imlosi',
      emoji: '🔠',
      rule: 'Kishi ismi, familiyasi, otasining ismi, taxallusi, joy, davlat, ko‘cha, tashkilot nomlari bosh harf bilan yoziladi. Familiyaga qo‘shiladigan -ov, -yev, -ova, -yeva; ota ismiga qo‘shiladigan o‘g‘li, qizi kichik harf bilan yoziladi.',
      compare: {
        rows: [
          { bad: 'Abdulla oripov', good: 'Abdulla Oripov' },
          { bad: 'Karimov Ali Valiyevich O‘g‘li', good: 'Karimov Ali Vali o‘g‘li' },
          { bad: 'qashqadaryo viloyati', good: 'Qashqadaryo viloyati' },
          { bad: 'Navoiy Ko‘chasi', good: 'Navoiy ko‘chasi', why: 'Turdosh so‘z kichik harf bilan.' },
        ],
      },
    },
  ],

  'ot6-11': [
    {
      title: 'Diktantdan oldin takrorlaymiz',
      emoji: '🧠',
      tree: {
        root: '1-BSB qoidalari',
        branches: [
          { e: '✂️', t: 'Bo‘g‘in ko‘chirish', d: 'mash-hur, ma’-no, de-ngiz' },
          { e: '🔗', t: 'Qo‘shma so‘zlar', d: 'belbog‘, qimmatbaho — qo‘shib' },
          { e: '🔠', t: 'Atoqli ot', d: 'Abdulla Oripov, Toshkent shahri' },
          { e: '⋯', t: 'Ko‘p nuqta', d: 'tugallanmagan fikr, hayajon' },
        ],
      },
    },
  ],

  'ot6-12': [
    {
      title: 'Batafsil: tibbiy atamalar',
      emoji: '🩺',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['tashxis', 'kasallikni aniqlash'],
          ['retsept', 'shifokor yozib bergan dori ro‘yxati'],
          ['jarroh', 'operatsiya qiluvchi shifokor'],
          ['pediatr', 'bolalar shifokori'],
          ['oftalmolog', 'ko‘z shifokori'],
          ['kardiolog', 'yurak shifokori'],
          ['profilaktika', 'kasallikning oldini olish'],
        ],
      },
    },
  ],

  'ot6-13': [
    {
      title: 'Batafsil: ma’nodosh so‘zlar',
      emoji: '🔁',
      rule: 'Talaffuzi va yozilishi har xil, ammo ma’nosi bir-biriga yaqin so‘zlar ma’nodosh (sinonim) so‘zlar deyiladi. Ular ma’no nozikligi va uslubi bilan farqlanadi.',
      compare: {
        plain: true,
        labels: ['Ma’nodosh qator', 'Farqi'],
        rows: [
          { bad: 'yemoq — iste’mol qilmoq — tanovul qilmoq', good: 'xalqona — rasmiy — kitobiy' },
          { bad: 'yuz — bet — chehra — aft', good: 'oddiy — so‘zlashuv — ko‘tarinki — salbiy' },
          { bad: 'kasal — bemor — xasta', good: 'oddiy — rasmiy — badiiy' },
          { bad: 'tabib — shifokor — vrach', good: 'eskirgan — adabiy — olinma' },
        ],
      },
    },
  ],

  'ot6-14': [
    {
      title: 'Batafsil: undalma va ega farqi',
      emoji: '📣',
      rule: 'Undalma — nutq qaratilgan shaxs yoki narsani bildiruvchi so‘z. U gap bo‘lagi bo‘lmaydi va vergul (yoki undov) bilan ajratiladi. Ega esa gapning bosh bo‘lagi, kesim bilan bog‘lanadi.',
      compare: {
        plain: true,
        labels: ['Undalma', 'Ega'],
        rows: [
          { bad: 'Doktor, qornim og‘riyapti.', good: 'Doktor bemorni ko‘rdi.' },
          { bad: 'Bolalar, qo‘lingizni yuving.', good: 'Bolalar qo‘lini yuvdi.' },
          { bad: 'Onajon, men keldim!', good: 'Onam ishdan keldi.' },
        ],
      },
      memo: { e: '💡', d: 'Undalma gap boshida — vergul undan keyin; o‘rtada — ikki tomondan; oxirida — oldidan.' },
    },
  ],

  'ot6-15': [
    {
      title: 'Undalmaning o‘rni va tinish belgilari',
      emoji: '🔣',
      sents: {
        items: [
          { s: '{Do‘stlarim,|gap boshida} tozalik — salomatlik garovi.' },
          { s: 'Bilasizmi, {aziz o‘quvchilar,|gap o‘rtasida} qalb tozaligi nima?' },
          { s: 'Qo‘lingizni sovunlab yuving, {bolajonlar|gap oxirida}.' },
          { s: '{Ey, odamlar!|undov bilan} Tabiatni asranglar!' },
        ],
      },
    },
  ],

  'ot6-16': [
    {
      title: 'Batafsil: ko‘rsatish olmoshlari',
      emoji: '👉',
      rule: 'Narsa, belgi, voqeani ko‘rsatish uchun qo‘llanadigan olmoshlar ko‘rsatish olmoshlari deyiladi: u, bu, shu, o‘sha, ana, mana, ana shu, mana bu.',
      compare: {
        plain: true,
        labels: ['Olmosh', 'Ma’nosi'],
        rows: [
          { bad: 'bu, mana', good: 'yaqindagi narsa: Bu daraxt qurib qoldi.' },
          { bad: 'u, ana', good: 'uzoqdagi narsa: Ana u muzlik eriyapti.' },
          { bad: 'shu, o‘sha', good: 'avval aytilgan narsa: O‘sha yili qurg‘oqchilik bo‘ldi.' },
        ],
      },
      memo: { e: '✍️', d: '«U» olmoshiga qo‘shimcha qo‘shilganda «n» orttiriladi: unga, undan, uni. Bu — bunga, shu — shunga.' },
    },
    {
      title: 'Sifatni kuchaytirish usullari',
      emoji: '📶',
      sents: {
        items: [
          { s: 'Yozda havo {juda|ravish bilan} issiq bo‘ldi.' },
          { s: 'Muzliklar {oppoq|bo‘g‘in orttirish} edi.' },
          { s: 'Qurg‘oqchilikdan yer {qup-quruq|takror bilan} bo‘lib qoldi.' },
          { s: 'Bu yil {eng|eng so‘zi bilan} issiq yil sifatida qayd etildi.' },
        ],
      },
    },
  ],

  'ot6-17': [
    {
      title: 'Batafsil: olmosh matnni qanday bog‘laydi?',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['Takror bilan', 'Olmosh bilan'],
        rows: [
          { bad: 'Iqlim o‘zgarmoqda. Iqlim o‘zgarishi odamlarni ko‘chishga majbur qiladi.', good: 'Iqlim o‘zgarmoqda. Bu odamlarni ko‘chishga majbur qiladi.' },
          { bad: 'Nordhauz mukofot oldi. Nordhauz iqlim iqtisodiyotini o‘rgangan.', good: 'Nordhauz mukofot oldi. U iqlim iqtisodiyotini o‘rgangan.' },
        ],
      },
    },
  ],

  'ot6-18': [
    {
      title: 'Batafsil: axborot matni tili',
      emoji: '📰',
      sents: {
        items: [
          { s: '{Olimlarning fikricha,|manba} Yer harorati oxirgi asrda 1 darajaga oshgan.' },
          { s: '{Buning asosiy sababi|sabab} — issiqxona gazlari.' },
          { s: '{Natijada|oqibat} muzliklar erimoqda.' },
          { s: '{Xulosa qilib aytganda,|xulosa} har birimiz tabiatni asrashimiz kerak.' },
        ],
      },
      memo: { e: '💡', d: 'Axborot matnida shaxsiy his-tuyg‘u emas, fakt, raqam va manba beriladi.' },
    },
  ],

  'ot6-19': [
    {
      title: 'Batafsil: sifat darajalari qo‘shimchalari',
      emoji: '📊',
      table: {
        head: ['Daraja', 'Yasalishi', 'Misol'],
        rows: [
          ['Oddiy', 'qo‘shimchasiz', 'issiq kun'],
          ['Qiyosiy', '-roq', 'issiqroq kun'],
          ['Orttirma', 'eng, juda, g‘oyat; bo‘g‘in orttirish', 'eng issiq, jiqqa ho‘l, qip-qizil'],
          ['Ozaytirma', '-ish, -imtir, -mtil, sal, biroz', 'sarg‘ish, ko‘kimtir, sal issiq'],
        ],
      },
    },
    {
      title: 'Kuchli daraja imlosi',
      emoji: '✍️',
      compare: {
        rows: [
          { bad: 'op oq, op-oq', good: 'oppoq', why: 'Qo‘shib yoziladi.' },
          { bad: 'qipqizil', good: 'qip-qizil', why: 'Chiziqcha bilan.' },
          { bad: 'yamyashil', good: 'yam-yashil' },
          { bad: 'qop qora', good: 'qop-qora' },
          { bad: 'kap katta', good: 'kap-katta' },
        ],
      },
    },
  ],

  'ot6-20': [
    {
      title: 'Batafsil: radionutq qanday tuziladi?',
      emoji: '📻',
      steps: [
        { e: '1', t: 'Salomlashish', d: '«Assalomu alaykum, aziz tinglovchilar!»' },
        { e: '2', t: 'Mavzu', d: 'Bugun nima haqida gaplashamiz?' },
        { e: '3', t: 'Faktlar', d: '2–3 ta aniq ma’lumot, raqam.' },
        { e: '4', t: 'Tavsiya', d: 'Tinglovchiga nima qilishni maslahat berasiz?' },
        { e: '5', t: 'Xayrlashish', d: '«Tabiatni asraylik! Sizlar bilan … edi.»' },
      ],
    },
  ],

  'ot6-21': [
    {
      title: 'Batafsil: olinma so‘zlar imlosi',
      emoji: '🌍',
      rule: 'Rus tili orqali kirgan baynalmilal so‘zlar asliga yaqin yoziladi: ts, ye, yo harflari saqlanadi. Bunday so‘zlarga o‘zbekcha qo‘shimchalar qo‘shiladi: resiklingdan, ekologiyaga.',
      compare: {
        rows: [
          { bad: 'ekalogiya', good: 'ekologiya' },
          { bad: 'plasmassa', good: 'plastmassa' },
          { bad: 'konteyiner', good: 'konteyner' },
          { bad: 'sellofon', good: 'sellofan' },
        ],
      },
    },
  ],

  'ot6-22': [
    {
      title: 'Batafsil: fe’l zamonlari qo‘shimchalari',
      emoji: '⏱️',
      table: {
        head: ['Zamon', 'Qo‘shimcha', 'Misol'],
        rows: [
          ['O‘tgan zamon', '-di, -gan, -(i)b', 'yig‘di, yig‘gan, yig‘ibdi'],
          ['Hozirgi zamon', '-yap, -moqda', 'yig‘yapti, yig‘moqda'],
          ['Hozirgi-kelasi', '-a, -y', 'yig‘adi, saralaydi'],
          ['Kelasi zamon (maqsad)', '-moqchi', 'yig‘moqchi'],
        ],
      },
    },
    {
      title: 'Shaxs-son qo‘shimchalari',
      emoji: '👥',
      table: {
        head: ['Shaxs', 'Birlik', 'Ko‘plik'],
        rows: [
          ['I', 'yig‘aman, yig‘dim', 'yig‘amiz, yig‘dik'],
          ['II', 'yig‘asan, yig‘ding', 'yig‘asiz, yig‘dingiz'],
          ['III', 'yig‘adi, yig‘di', 'yig‘adi(lar), yig‘di(lar)'],
        ],
      },
    },
  ],

  'ot6-23': [
    {
      title: 'Bir gap — uch zamonda',
      emoji: '🔁',
      sents: {
        items: [
          { s: 'Kompaniya chiqindidan mebel {yasadi|o‘tgan zamon}.' },
          { s: 'Kompaniya chiqindidan mebel {yasamoqda|hozirgi zamon}.' },
          { s: 'Kompaniya chiqindidan mebel {yasaydi|hozirgi-kelasi zamon}.' },
          { s: 'Kompaniya chiqindidan mebel {yasamoqchi|kelasi zamon, maqsad}.' },
        ],
      },
    },
  ],

  'ot6-24': [
    {
      title: 'Batafsil: biznes reja qismlari',
      emoji: '📋',
      steps: [
        { e: '1', t: 'G‘oya', d: 'Qanday mahsulot yoki xizmat?' },
        { e: '2', t: 'Xaridor', d: 'Kim sotib oladi? Nega kerak?' },
        { e: '3', t: 'Xarajat', d: 'Xomashyo, asbob-uskuna, ish haqi.' },
        { e: '4', t: 'Daromad', d: 'Narx va sotish hajmi.' },
        { e: '5', t: 'Foyda va natija', d: 'Tabiatga va jamiyatga qanday naf?' },
      ],
    },
  ],

  'ot6-25': [
    {
      title: 'Nutqqa ta’sirchanlik beruvchi vositalar',
      emoji: '🎤',
      sents: {
        items: [
          { s: '{Siz|murojaat} bizning kelajagimizni o‘g‘irlayapsiz!' },
          { s: 'Qanday {jur’at etasiz?!|ritorik so‘roq}' },
          { s: 'Biz {yana va yana|takror} o‘zgarishni talab qilamiz.' },
          { s: 'Uylarimiz {yonmoqda|ko‘chma ma’no}.' },
        ],
      },
    },
  ],

  'ot6-26': [
    {
      title: '2-BSB oldidan eslatma',
      emoji: '🧠',
      tree: {
        root: 'Takrorlanadigan qoidalar',
        branches: [
          { e: '📣', t: 'Undalma', d: 'vergul bilan ajratiladi' },
          { e: '👉', t: 'Ko‘rsatish olmoshi', d: 'bu, shu, o‘sha; unga, bunga' },
          { e: '📶', t: 'Sifat darajalari', d: 'issiqroq, eng issiq, sarg‘ish' },
          { e: '⏱️', t: 'Fe’l zamonlari', d: 'yig‘di, yig‘yapti, yig‘adi' },
          { e: '🌍', t: 'Olinma so‘z', d: 'ekologiya, plastmassa' },
        ],
      },
    },
  ],

  'ot6-27': [
    {
      title: 'Batafsil: to‘liqsiz fe’llar ma’nolari',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['To‘liqsiz fe’l', 'Ma’nosi va misol'],
        rows: [
          { bad: 'edi', good: 'o‘tmishdagi aniq holat: Ko‘zim o‘tkir edi.' },
          { bad: 'ekan', good: 'keyin bilib olingan: Ko‘z ham charchar ekan.' },
          { bad: 'emish', good: 'eshitilgan, gumon: Sabzi ko‘zga foydali emish.' },
          { bad: 'emas', good: 'inkor: Bu zararli emas.' },
        ],
      },
      memo: { e: '✍️', d: '«Edi» qisqa shaklda qo‘shib yozilishi mumkin: kelgan edi — kelgandi, o‘qigan edi — o‘qigandi.' },
    },
  ],

  'ot6-28': [
    {
      title: 'Batafsil: kesim nima bilan ifodalanadi?',
      emoji: '🎯',
      sents: {
        items: [
          { s: 'Ibn al-Haysam qorong‘i xonada tajriba {o‘tkazdi|fe’l kesim}.' },
          { s: 'U buyuk {olim|ot kesim} edi.' },
          { s: 'Uning kashfiyoti juda {muhim|sifat kesim}.' },
          { s: 'Kitobi yetti {jildli|sifat kesim}.' },
          { s: 'Bu kashfiyot {birinchi|son kesim}.' },
        ],
      },
    },
  ],

  'ot6-29': [
    {
      title: 'Batafsil: iboralarning ma’no turlari',
      emoji: '🗂️',
      tree: {
        root: '«Ko‘z» iboralari',
        branches: [
          { e: '🌈', t: 'Belgi', ex: ['ko‘zi och — ochko‘z', 'ko‘zi ochiq — ziyrak'] },
          { e: '😮', t: 'Holat', ex: ['ko‘zi tindi — juda charchadi', 'ko‘ngli to‘ldi'] },
          { e: '🏃', t: 'Harakat', ex: ['ko‘z tashladi — qaradi', 'ko‘z yumdi — e’tibor bermadi'] },
        ],
      },
    },
  ],

  'ot6-30': [
    {
      title: 'Batafsil: kichraytirish-erkalash qo‘shimchalari',
      emoji: '🧸',
      morph: {
        items: [
          { parts: [{ t: 'qo‘zi', l: 'ot', c: 'blue' }, { t: 'choq', c: 'rose' }], eq: 'qo‘zichoq' },
          { parts: [{ t: 'bola', l: 'ot', c: 'blue' }, { t: 'jon', c: 'rose' }], eq: 'bolajon' },
          { parts: [{ t: 'kitob', l: 'ot', c: 'blue' }, { t: 'cha', c: 'rose' }], eq: 'kitobcha' },
          { parts: [{ t: 'qiz', l: 'ot', c: 'blue' }, { t: 'aloq', c: 'rose' }], eq: 'qizaloq' },
          { parts: [{ t: 'qo‘l', l: 'ot', c: 'blue' }, { t: 'gina', c: 'rose' }], eq: 'qo‘lgina' },
        ],
      },
      memo: { e: '⚠️', t: 'Diqqat', d: '-cha har doim ham kichraytirmaydi: «darcha» (kichik eshik) yangi so‘z, «o‘zbekcha» (o‘zbek tilida) — ravish.' },
    },
  ],

  'ot6-31': [
    {
      title: 'Batafsil: bog‘lovchi turlari',
      emoji: '🔗',
      table: {
        head: ['Tur', 'Bog‘lovchilar', 'Misol'],
        rows: [
          ['Biriktiruv', 'va, hamda, ham… ham', 'Yurak va jigar tinmay ishlaydi.'],
          ['Zidlov', 'ammo, lekin, biroq', 'Jigar kichik, ammo kuchli.'],
          ['Ayiruv', 'yoki, yo… yo, goh… goh', 'Sabzavot yoki meva yeng.'],
          ['Inkor', 'na… na', 'Na og‘riq, na charchoq sezdi.'],
          ['Sabab', 'chunki, sababli', 'Jigar muhim, chunki qonni tozalaydi.'],
          ['Shart', 'agar, basharti', 'Agar to‘g‘ri ovqatlansak, sog‘lom bo‘lamiz.'],
        ],
      },
    },
  ],

  'ot6-32': [
    {
      title: 'Batafsil: yuklamalar imlosi',
      emoji: '✍️',
      rule: '-mi, -chi, -gina, -oq (-yoq), -u (-yu) yuklamalari so‘zga qo‘shib yoziladi. -da, -ku yuklamalari chiziqcha bilan yoziladi. So‘z-yuklamalar (faqat, hatto, axir, xuddi) alohida yoziladi.',
      compare: {
        rows: [
          { bad: 'Jigar mi?', good: 'Jigarmi?' },
          { bad: 'Bilasanku', good: 'Bilasan-ku' },
          { bad: 'Kel da', good: 'Kel-da' },
          { bad: 'oz gina', good: 'ozgina' },
          { bad: 'faqatjigar', good: 'faqat jigar' },
        ],
      },
    },
  ],

  'ot6-33': [
    {
      title: 'Batafsil: ko‘makchi qaysi kelishikni talab qiladi?',
      emoji: '🧲',
      table: {
        head: ['Oldingi so‘z', 'Ko‘makchilar', 'Misol'],
        rows: [
          ['Bosh kelishik', 'uchun, bilan, kabi, haqida, orqali', 'sog‘liq uchun, qon orqali'],
          ['Jo‘nalish (-ga)', 'qadar, ko‘ra, qarab, tomon', 'kechga qadar, maslahatga ko‘ra'],
          ['Chiqish (-dan)', 'so‘ng, keyin, oldin, beri', 'ovqatdan so‘ng'],
        ],
      },
      memo: { e: '💡', d: 'Ko‘makchi alohida yoziladi: do‘st bilan, Vatan uchun. Bog‘lovchi «bilan»: «Aka bilan uka keldi» (= aka va uka).' },
    },
  ],

  'ot6-34': [
    {
      title: 'Batafsil: gap bo‘laklari va so‘roqlari',
      emoji: '❓',
      table: {
        head: ['Bo‘lak', 'So‘roq', 'Misol'],
        rows: [
          ['Ega', 'kim? nima?', 'Jigar ishlaydi.'],
          ['Kesim', 'nima qildi? qanday?', 'Jigar ishlaydi.'],
          ['To‘ldiruvchi', 'nimani? kimga? nimadan?', 'Jigar qonni tozalaydi.'],
          ['Aniqlovchi', 'qanday? qaysi? kimning?', 'Mehnatkash jigar.'],
          ['Hol', 'qayerda? qachon? qanday? nega?', 'Tinmay ishlaydi.'],
        ],
      },
    },
  ],

  'ot6-36': [
    {
      title: 'Bog‘lovchi, ko‘makchi, yuklama — farqi',
      emoji: '⚖️',
      table: {
        head: ['Yordamchi so‘z', 'Vazifasi', 'Misol'],
        rows: [
          ['Bog‘lovchi', 'so‘z yoki gaplarni teng bog‘laydi', 'olma va nok; keldi, ammo ketdi'],
          ['Ko‘makchi', 'so‘zni so‘zga tobe bog‘laydi', 'do‘st uchun, kitob haqida'],
          ['Yuklama', 'qo‘shimcha ma’no beradi', 'faqat sen, kelasanmi, bilasan-ku'],
        ],
      },
    },
  ],
};
