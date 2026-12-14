/**
 * «Dars play gazetasi» — yangiliklarning to‘liq maqolalari.
 * Kalit — SITE_NEWS dagi id. Maqola bo‘lmasa, gazetada SITE_NEWS.text ko‘rsatiladi.
 *   kicker — sarlavha ustidagi qisqa ustun so‘zi
 *   deck   — kichik sarlavha (kursiv)
 *   body   — xatboshilar
 *   box    — ixtiyoriy: { title, items: [...] } ro‘yxatli ramka
 *   note   — ixtiyoriy: muharrir izohi
 */
export const NEWS_ARTICLES = {
  'milliy-bezak': {
    kicker: 'Dizayn',
    deck: 'Sayt bezagi sokinlashdi: endi uni bitta milliy motiv — Chust do‘ppisining qalampir naqshi birlashtiradi.',
    body: [
      'Sahifalar, bannerlar va o‘yin kartalarida avval bir nechta naqsh aralash ishlatilgan edi. Proyektorda ular ko‘zni charchatardi, shuning uchun bezak yengillashtirildi. Endi har bir sahifada bitta tanish belgi bor: do‘ppining to‘rt qalampiri.',
      'O‘yin tugaganda ekran chetlaridan karnay-surnay chiqib chalinadi, natija oynasiga esa non muhri ko‘rinishidagi «Barakalla» muhri bosiladi. Sayt yuklanayotganda ham shu muhr aylanib turadi.',
      'Bayram kunlari — Navro‘z, Mustaqillik va Ustozlar kunida — sahifa tepasida bayram tasmasi o‘z-o‘zidan paydo bo‘ladi. Uni yopsangiz, shu yil boshqa chiqmaydi.',
    ],
  },
  'ot5-120': {
    kicker: 'Ona tili • 5-sinf',
    deck: 'Butun o‘quv yili tayyor: 136 dars, birinchi darsdan yakuniy nazoratgacha.',
    body: [
      '5-sinf Ona tili kursi to‘liq yakunlandi. Bir kunda 61-darsdan 136-darsgacha qo‘shildi. Har bir dars rasmiy taqvim-mavzu rejasi tartibida: avval qoida slaydlari, keyin misollar, oxirida darsga mos o‘yinlar.',
      'Yangi bo‘limlar: «Milliy qadriyatlar», «San’at», «Bolalar o‘yinlari», «Orzu va imkon» va «Kitob – bilim bulog‘i». Ularda gap turlari, shakldosh va eskirgan so‘zlar, sifat va olmoshlar, ko‘chirma gap, taqlid so‘zlar, bo‘g‘in ko‘chirish va imlo mavzulari bor. BSB va CHSB darslari tahlili bilan berilgan.',
    ],
    box: { title: 'Yangi darslardan', items: ['«Hayitlik», «Pahlavonning beshigi»', '«Bastakor», «Bizning teatr»', '«Bola Alisher», «Qanot qoqqan orzular»', '«Zukko kitobxon»'] },
  },
  gaplab: {
    kicker: 'Yangi o‘yin',
    deck: 'Ona tilining eng qiyin mavzusi — gap bo‘laklari — endi ekranda ko‘rinib turadi: so‘zlar bloklarga aylanadi, bo‘laklar o‘z rangiga bo‘yaladi.',
    body: [
      '«Gap laboratoriyasi» Ona tilining 5–10-sinflari uchun yaratildi. O‘yinning ikki rejimi bor. «Gap tuzish»da havoda suzib yurgan 3D bloklardan to‘g‘ri gap yig‘iladi. O‘zbek tilida so‘z tartibi erkin bo‘lgani uchun qoidaga mos har qanday tartib qabul qilinadi.',
      '«Bo‘laklarni bo‘yash»da o‘quvchi har bir so‘zni ega, kesim, to‘ldiruvchi, aniqlovchi yoki hol rangiga bo‘yaydi. To‘g‘ri javobdan keyin so‘zlar tagiga maktabda o‘rgatiladigan belgilar chiziladi. So‘ng gap daraxti o‘sib chiqadi: kesim — ildiz, tarmoqlarda so‘roqlar.',
      'Gaplar banki 411 taga yetdi va uch darajaga bo‘lingan. So‘roqlar ham aniqlashtirildi: shaxs bildiruvchi so‘zlarga «kim?», boshqalariga «nima?» beriladi, ko‘plikdagi kesimga esa «nima qilishdi?».',
    ],
    box: { title: 'Bir qarashda', items: ['5–10-sinflar, Ona tili', '411 ta gap, 3 daraja', '2 rejim: tuzish va bo‘yash', 'Yakka yoki jamoaviy'] },
  },
  'ad5-full': {
    kicker: 'Adabiyot • 5-sinf',
    deck: 'Yillik rejaning 68 darsi to‘liq: ertakdan masalgacha, Navoiydan Kiplinggacha.',
    body: [
      '5-sinf Adabiyot darslari yil boshidan oxirigacha tayyor. Xalq ertaklari, hadislar, Alisher Navoiy hikoyatlari va Bobur ruboiylari bilan bir qatorda jahon adabiyotidan Kipling va Rodari asarlari ham bor.',
      'Har bir darsda asar matni bo‘yicha savollar, tahlil slaydlari va o‘yinlar mavjud. Masallar mavzusi komiks loyihasi bilan yakunlanadi: o‘quvchilar masalni rasmli hikoyaga aylantiradi. BSB va CHSB darslari ham rejaga kiritilgan.',
    ],
  },
  partalar: {
    kicker: 'Sinfxonada',
    deck: 'O‘quvchi tanlashning to‘qqizinchi usuli — sinfingizning o‘zi. Har bir bola o‘z partasida, tepasida ismi.',
    body: [
      'Baraban yoki ro‘yxatda ism chiqadi, lekin bola sinfning qayerida o‘tirgani ko‘rinmaydi. «Partalar»da esa ekranda haqiqiy sinfxona chiziladi: yog‘och partalar, yashil temir oyoqlar, deraza, shkaf, globus va pastda ustoz stoli.',
      'Sinf ro‘yxatidagi har bir o‘quvchi o‘z o‘rnida maktab formasidagi kichik odamcha bo‘lib o‘tiradi. Qizlarning sochida oq bantik, o‘g‘il bolalarda galstuk bor, tepada ismi yozilgan. Ro‘yxat «Familiya Ism» tartibida bo‘lsa ham partada ism chiqadi.',
      '«Partadan tanlash» bosilsa, nur partalar ustida yuguradi va bir bolaga to‘xtaydi. Tanlangan o‘quvchi qo‘lini ko‘tarib silkitadi, ustiga yorug‘lik tushadi. «Takrorlanmasin» yoqilsa, bir bola ikki marta chiqmaydi.',
      'Jamoalar qatorlar bo‘yicha bir bosishda tuziladi: har qator tagida jamoa rangidagi gilamcha paydo bo‘ladi, bolalarning formasi ham shu rangga kiradi. Xaritani bir marta tuzasiz — u sinfga saqlanadi va keyingi darsda tayyor turadi.',
    ],
    box: { title: 'Qanday ochiladi', items: ['O‘yin sozlamasida «O‘quvchi tanlash»', '«Partalar» bo‘limi', '«Joylashtirish» — alifbo bo‘yicha yoki aralash', '«Xaritani saqlash»'] },
  },
  'ballar-doskasi': {
    kicker: 'O‘yinlar',
    deck: 'Televizion viktorina sinfga keldi: jamoalar o‘zi bo‘lim va ball tanlaydi.',
    body: [
      '«Ballar doskasi»da 5 bo‘lim bor, har birida 10 dan 50 ballgacha savollar. Navbatdagi jamoa doskadan katak tanlaydi. Ball qancha katta bo‘lsa, savol shuncha qiyin. To‘g‘ri javob ballni jamoaga olib keladi.',
      'O‘yin barcha sinf va fanlarda ishlaydi. Shu bilan birga «Qaysi harf?» va «Imlo bellashuvi» o‘yinlariga darslikdan tashqari qiyin so‘zlar banki qo‘shildi. Har bir savolda uchta variant beriladi.',
    ],
  },
  'adolatli-ball': {
    kicker: 'Reyting',
    deck: 'Jamoaviy o‘yinda ball endi faqat g‘olib jamoa a’zolariga yoziladi.',
    body: [
      'Avval jamoaviy o‘yinda har bir jamoa a’zosiga o‘z jamoasining bali yozilardi. Natijada yutqazgan jamoa ham reytingda ko‘tarilaverardi. Endi qoida soddaroq va adolatliroq: eng ko‘p ball to‘plagan jamoaning har bir a’zosiga shu ball yoziladi, qolgan jamoalarga yozilmaydi.',
      'Ikki jamoa teng eng ko‘p ball olsa, ikkalasiga ham yoziladi. O‘yin oxiridagi natija oynasida kimga necha ball yozilgani aniq ko‘rsatiladi. Hafta va oy yulduzlari ham shu qoida bo‘yicha hisoblanadi. Sinflar reytingida esa barcha jamoalarning ballari avvalgidek qo‘shiladi.',
    ],
  },
  'ot5-60': {
    kicker: 'Ona tili • 5-sinf',
    deck: 'Yilning birinchi yarmi tayyor: 60 dars.',
    body: [
      '5-sinf Ona tili darslarining birinchi 60 tasi saytga qo‘yildi. Ular orasida atoqli otlar, shakldosh so‘zlar, istak gap, joy nomlari va ularning imlosi, lug‘atlar bilan ishlash mavzulari bor.',
      'Darslar 6- va 7-sinflardagi kabi ko‘rgazmali uslubda: qoida slaydi, misollar, jadval va dars oxirida o‘yin.',
    ],
  },
  '3d': {
    kicker: 'Dizayn',
    deck: 'Kartalar egiladi, tugmalar bosiladi, bosh sahifada aylantirsa bo‘ladigan sahna.',
    body: [
      'Sayt yangi, hajmli ko‘rinishga o‘tdi. Kartalar sichqoncha tomonga biroz egiladi va ustida yorug‘lik o‘ynaydi. Tugmalar bosilganda haqiqiy tugmadek cho‘kadi. Har bir sahifa ochilganda ekranga chuqurlikdan kirib keladi.',
      'O‘qituvchi bosh sahifasida uch o‘lchamli sahna bor: markazda oltin girih yulduzi, atrofida kitoblar va koshin parchalari aylanadi. Uni sichqoncha bilan aylantirish mumkin, buyumni bossangiz sakraydi.',
      'Proyektorda sekin ishlamasligi uchun sahna ekrandan chiqqanda to‘xtaydi. Sensorli doskalarda egilish o‘chirilgan.',
    ],
  },
  maskotlar: {
    kicker: 'Sinf maskoti',
    deck: 'Bekdan tashqari yana o‘nta jonivor — milliy kiyimda, mukofotlar bilan.',
    body: [
      'Har bir sinfning o‘z maskoti bor. U o‘yinlardagi to‘g‘ri javoblar bilan o‘sadi. Endi bo‘ridan tashqari qor qoploni, burgut, alabay, Buxoro bug‘usi, jayron, lochin, silovsin, ayiq, tulki va boyqushni tanlash mumkin.',
      'Maskot ball to‘plagan sari mukofotlar oladi: tumor, nishon, ko‘zoynak, plash, medal, toj va nur. Ular maskotning o‘ziga kiydiriladi. Maskot kichik bolachadan katta, kuchli jonivorga aylanib boradi.',
      'Maskotni faqat shu sinfda dars beradigan o‘qituvchi o‘zgartira oladi. Shu tufayli boshqa sinf o‘qituvchisi tasodifan sizning sinfingiz maskotini almashtirib qo‘ymaydi.',
    ],
  },
  soat: {
    kicker: 'Dars vaqti',
    deck: 'Sarlavhadagi soatni bosing — u butun ekranga chiqadi.',
    body: [
      'Sahifa tepasidagi kichik soat endi bosiladigan tugma. U butun ekranga chiqadi: milliy naqshli siferblat, katta raqamli vaqt va sana ko‘rinadi.',
      'Shu yerda dars taymeri bor: 1, 3, 5, 10, 15 yoki 20 daqiqa. Vaqtni 30 soniyaga qo‘shish yoki kamaytirish mumkin. Oxirgi besh soniyada soat tiqillaydi, vaqt tugaganda ekran qizarib, konfetti otiladi.',
    ],
  },
  yulduzlar: {
    kicker: 'E’lon',
    deck: 'Haftaning va oyning eng faol o‘quvchilari — maktab ichida.',
    body: [
      'Reyting sahifasida «Bu hafta», «Bu oy» va «Hammasi» davrlari paydo bo‘ldi. «Yulduzlarni e’lon qilish» tugmasi bosilsa, eng yaxshi o‘quvchilar ekranga tantanali chiqariladi. Buni haftaning oxirgi darsida sinfga ko‘rsatish mumkin.',
      'O‘quvchilar ismlari faqat o‘z maktabingiz ichida ko‘rinadi, boshqa maktablar ularni ko‘rmaydi. Maktablar va sinflar reytingi esa ismsiz, hammaga ochiq.',
    ],
  },
  'ot6-full': {
    kicker: 'Ona tili • 6-sinf',
    deck: '136 dars: butun o‘quv yili bitta saytda.',
    body: [
      '6-sinf Ona tili darslari to‘liq yakunlandi: barcha choraklar, BSB va CHSB darslari. Qoidalar batafsil slaydlarda tushuntirilgan, audiomatnlar sayt ichida eshittiriladi.',
    ],
  },
  darslarim: {
    kicker: 'Qulaylik',
    deck: 'Kirgandan keyin — faqat sizning fan va sinflaringiz.',
    body: [
      'O‘qituvchi sahifasi soddalashdi. Endi obunangizga kirmagan fan va sinflar ko‘rinmaydi va chalg‘itmaydi. «Darslarim» ekranida sinflaringiz guruh bo‘lib turadi: kerakli sinfni bosasiz va darhol mavzularga o‘tasiz.',
      'Mavzular ro‘yxati chap tomonda bo‘limlar paneli bilan berilgan. Mavzularni bob bo‘yicha yoki chorak bo‘yicha ko‘rish mumkin. Oxirgi ochilgan dars tepada «Davom ettirish» bo‘lib turadi.',
    ],
  },
  'soz-oyinlari': {
    kicker: 'O‘yinlar',
    deck: 'Beshta yangi so‘z o‘yini — har bir mavzuning o‘z so‘zlari bilan.',
    body: [
      'Krossvord, So‘ztop, Yettilik, Guruhlar va Tugunlar barcha sinf va fanlarda ishlaydi. O‘yinlardagi so‘zlar o‘tilayotgan mavzudan olinadi, shuning uchun har bir darsda o‘yin yangicha bo‘ladi.',
    ],
  },
  'ad6-full': {
    kicker: 'Adabiyot • 6-sinf',
    deck: '68 dars va 29 ta audio-video sayt ichida.',
    body: [
      '6-sinf Adabiyot yillik rejasi to‘liq tayyor. Darslikdagi 29 ta audio va video endi sayt ichida ochiladi: sinfda boshqa sahifaga o‘tish yoki reklama kutish shart emas.',
    ],
  },
  takrorlash: {
    kicker: 'Metodika',
    deck: 'O‘tilgan dars unutilmasin: savollarning uchdan biri oldingi mavzulardan.',
    body: [
      'Test o‘yinlarida savollarning taxminan uchdan biri endi oldingi mavzulardan olinadi. O‘quvchilar yangi mavzu bilan birga o‘tganlarini ham takrorlab boradi, chorak oxiridagi nazoratga esa tayyorroq keladi.',
    ],
  },
  bekatlar: {
    kicker: 'O‘yinlar • Adabiyot',
    deck: 'Sakkiz bekatli jamoaviy sayohat.',
    body: [
      '«O‘yin bekatlari» Adabiyotning 6–10-sinflari uchun yaratilgan. Jamoalar bekatdan bekatga o‘tadi: baraban, blits savollar va topshiriqlar navbatma-navbat keladi. Bitta o‘yinda bir savol ikki marta chiqmaydi.',
    ],
  },
  '7-full': {
    kicker: '7-sinf',
    deck: 'Ona tili 102 dars, Adabiyot 68 dars — ikkala fan yopildi.',
    body: [
      '7-sinfning ikkala fani bo‘yicha yillik reja to‘liq tayyor. Darslar yangi ko‘rgazmali uslubda: har bir qoida alohida slaydda, misollar va jadvallar bilan.',
    ],
  },
  video: {
    kicker: 'Qulaylik',
    deck: 'Darslik videolari endi o‘z pleyerimizda.',
    body: [
      'Darslikdagi videolar sayt ichidagi pleyerda ochiladi: ortiqcha oyna, reklama va tavsiyalar yo‘q. Shu bilan birga bitta o‘yinda bitta savol ikki marta chiqmaydigan bo‘ldi.',
    ],
  },
  'ot9-10': {
    kicker: 'Ona tili • 9–10-sinflar',
    deck: '148 dars qayta yozildi.',
    body: [
      '9-sinfning 80 darsi va 10-sinfning 68 darsi yangi uslubda to‘liq qayta yozildi. Ularda ko‘proq misol, jadval va qoida slaydlari bor.',
    ],
  },
  'ad10-full': {
    kicker: 'Adabiyot • 10-sinf',
    deck: '«Go‘ro‘g‘li»dan Remarkkacha.',
    body: [
      '10-sinf Adabiyot yillik rejasi to‘liq: dostonlardan jahon nasrigacha. Rejada to‘rtta CHSB va ularning tahlili ham bor.',
    ],
  },
};
