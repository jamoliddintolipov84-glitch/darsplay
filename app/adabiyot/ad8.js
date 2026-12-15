/* Avtomatik ko‘chirildi (2026-12-14): avval app/page.jsx ichida edi. */
import { AD8_MEDIA } from './ad8-media';
import { AD9_MEDIA } from './ad9-media';

/* --- 8-sinf Adabiyot: 1–11-darslar (darslik 2025, 4–52-betlar; BSB/CHSB kiritilmagan) --- */
const ADABIYOT_8 = [
  /* ===================== 1 ===================== */
  {
    id: 'adab-kirish',
    source: 'I chorak • 1-dars • 4–6-betlar',
    title: 'Kirish: davr, ijodkor va adabiyot',
    short: 'Badiiy matn, obraz va ijodkorning o‘z davriga munosabati',
    lesson: [
      {
        title: 'Badiiy matn nimasi bilan farq qiladi?',
        text: 'Ilmiy, ilmiy-ommabop yoki axborot matni voqelikni aniq faktlar bilan xabar qiladi. Badiiy matn esa hayotni obrazlar orqali qayta yaratadi, o‘quvchining his-tuyg‘ulariga ta’sir qiladi va uni o‘ylashga undaydi.',
        table: {
          head: ['Matn turi', 'Asosiy maqsadi', 'Tili'],
          rows: [
            ['Ilmiy', 'Bilim berish, isbotlash', 'Atamalar, aniq ta’riflar'],
            ['Axborot (xabar)', 'Yangilikni yetkazish', 'Qisqa, rasmiy'],
            ['Badiiy', 'Hayotni obrazlar orqali tasvirlash, ta’sir qilish', 'Obrazli: o‘xshatish, sifatlash, jonlantirish'],
          ],
        },
      },
      {
        title: 'Adabiyot — hayotning in’ikosi',
        rule: 'Badiiy adabiyot hayotning in’ikosi — tasviri, aksidir. Har bir ijodkor o‘zi yashagan davr voqealarini, uni quvontirgan yoki qayg‘uga solgan hodisalarni badiiy obrazlar vositasida qayta yaratadi.',
        ruleLabel: 'Asosiy fikr',
        text: 'Masalan, A. Chexovning «Xameleon» hikoyasidagi Ochumelov, uning yordamchisi va mo‘ltirab turgan it — hammasi obrazlardir. Muallif ular orqali o‘zi ko‘rgan yoki eshitgan hayotiy voqealarni ta’sirchan qilib qayta yaratgan.',
      },
      {
        title: 'Asarda nimalar aks etadi?',
        text: 'Ijodkor asarida uning orzu-intilishlari, ideallari, armonlari va asrlardan beri yashab kelayotgan milliy qadriyatlar akslanadi.',
        list: [
          '«Mehrobdan chayon» (A. Qodiriy) — o‘z davrining muhiti, adolatsizlik va sevgi.',
          '«O‘g‘ri» (A. Qahhor) — oddiy odamning ojizligi, amaldorlarning befarqligi.',
          '«Rahmat sizga, xonim» (L. Hyuz) — mehr va ishonch insonni o‘zgartirishi.',
        ],
        note: 'Har bir yozuvchi o‘z davri muammolari, millat dardi, erk va ozodlik haqida hikoya qiladi.',
      },
      {
        title: 'Detal va badiiy tasvir vositalari',
        text: 'Yozuvchi ko‘pchilik ilg‘amaydigan, arzimas ko‘rinadigan detallarga e’tibor beradi va ularni tasvir vositalari yordamida obraz darajasiga ko‘taradi. Masalan, Saida Zunnunova asfalt yorib chiqqan giyohni jonlantirib, qiyinchiliklarni yengish timsoliga aylantirgan.',
        table: {
          head: ['Vosita', 'Mohiyati', 'Muhammad Yusufning «Kuz» she’ridan'],
          rows: [
            ['Sifatlash', 'Narsaning belgisini obrazli ko‘rsatish', 'bargut yaproq, tillarang terakzorlar'],
            ['Jonlantirish', 'Jonsiz narsaga inson xususiyatini berish', 'terakzorlarning yig‘lashi, yaproqning yuragi'],
            ['O‘xshatish', 'Bir narsani boshqasiga qiyoslash', 'turnalarning arg‘imchoqdek uchishi'],
          ],
        },
        note: 'She’rda sokin kuz manzarasi orqali tabiat va inson umri o‘rtasidagi uyg‘unlik ko‘rsatilgan. She’r matnini darslikning 4–5-betidan o‘qing.',
      },
      {
        title: 'Ijodkor voqelikni qalb bilan ko‘radi',
        text: 'Bir voqea har bir insonda har xil tuyg‘u uyg‘otadi. Kimdir kuzda daraxtlarning zarg‘aldoq rangga burkanishidan zavqlanadi, boshqa birov uchun xazonrezgi umrning yana bir bahoridan ayrilish belgisi bo‘ladi.',
        rule: 'Ijodkor voqelikni ko‘z bilan emas, qalb bilan ko‘ruvchi insondir. Shuning uchun bir hodisaga turli ijodkorlar turlicha munosabat bildiradi.',
        ruleLabel: 'Xulosa',
      },
      {
        title: 'Bir davr — ikki xil nigoh',
        text: '1960–1970-yillarda fan jadal rivojlandi: Yuriy Gagarin birinchi bo‘lib koinotga uchdi, Nil Armstrong Oyga qadam qo‘ydi. Bu voqealarni ikki o‘zbek shoiri turlicha talqin qilgan.',
        table: {
          head: ['', 'Abdulla Oripov, «Asrimiz odami» (1964)', 'Erkin Vohidov, «Inson» (1973)'],
          rows: [
            ['Inson qanday ko‘rsatiladi', 'Hamma narsani istaydigan, olamga hokim bo‘lishni xohlaydigan zot', 'Koinot karvonining sarboni, olam sultoni'],
            ['Asosiy kayfiyat', 'O‘ylantiruvchi, savol beruvchi; baxt yonida g‘am ham bor', 'Faxr va ayni paytda ogohlantirish'],
            ['Ziddiyat', 'O‘tmishdagi odamlar bir burda non va ozodlikni orzu qilgan', 'Oyda yurgan inson Yerda nohaq qon to‘kmoqda'],
            ['Umumiy jihat', 'Insonning qudrati va mas’uliyati haqida o‘ylash', 'Insonning qudrati va mas’uliyati haqida o‘ylash'],
          ],
        },
        note: 'Topshiriq: ikki she’rning o‘xshash va farqli jihatlarini Venn diagrammasida ko‘rsating (darslik, 5–6-betlar).',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          'Badiiy asarda davrga xos ijtimoiy-ma’naviy muammolar qanday ifodalanadi?',
          'Adabiyot orqali o‘tmishni o‘rganish mumkinmi? Misollar bilan tushuntiring.',
          'Yozma ish: «Agar men yozuvchi bo‘lganimda...» mavzusida 5–7 gapdan iborat matn yozing.',
        ],
      },
    ],
    pairs: [
      ['Obraz', 'Asarda badiiy qayta yaratilgan shaxs yoki narsa'],
      ['Sifatlash', 'tillarang terakzorlar'],
      ['Jonlantirish', 'terakzorlar yig‘lashga tushdi'],
      ['O‘xshatish', 'turnalar arg‘imchoqdek uchdi'],
      ['Abdulla Oripov', '«Asrimiz odami»'],
      ['Erkin Vohidov', '«Inson»'],
      ['A. Qahhor', '«O‘g‘ri»'],
      ['A. Chexov', '«Xameleon»'],
    ],
    quiz: [
      { q: 'Badiiy adabiyot nimaning in’ikosi deb ta’riflanadi?', options: ['hayotning', 'faqat tarixning', 'ilmning', 'tabiatning'], answer: 0 },
      { q: 'Ijodkor voqelikni nima bilan ko‘radi deyiladi?', options: ['qalb bilan', 'faqat ko‘z bilan', 'kitob orqali', 'boshqalar orqali'], answer: 0 },
      { q: '«Terakzorlar yig‘lashga tushdi» — qaysi tasvir vositasi?', options: ['jonlantirish', 'sifatlash', 'o‘xshatish', 'mubolag‘a'], answer: 0 },
      { q: '«Tillarang terakzorlar» birikmasida qaysi vosita bor?', options: ['sifatlash', 'jonlantirish', 'takror', 'kinoya'], answer: 0 },
      { q: '«Asrimiz odami» she’rining muallifi kim?', options: ['Abdulla Oripov', 'Erkin Vohidov', 'G‘afur G‘ulom', 'Muhammad Yusuf'], answer: 0 },
      { q: '«Inson» she’ri qaysi yili yozilgan?', options: ['1973', '1964', '1945', '1991'], answer: 0 },
      { q: '«Xameleon» hikoyasidagi bosh obraz kim?', options: ['Ochumelov', 'Otabek', 'Ravshan', 'Tulki'], answer: 0 },
    ],
    sort: {
      categories: ['Badiiy matnga xos', 'Ilmiy matnga xos'],
      items: [
        { text: 'obrazlar', cat: 0 }, { text: 'aniq ta’riflar', cat: 1 },
        { text: 'jonlantirish', cat: 0 }, { text: 'atamalar', cat: 1 },
        { text: 'his-tuyg‘uga ta’sir', cat: 0 }, { text: 'isbot va dalil', cat: 1 },
        { text: 'o‘xshatish', cat: 0 }, { text: 'formulalar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nima uchun bir voqeaga turli ijodkorlar turlicha munosabat bildiradi?', a: 'Chunki ijodkor voqelikni o‘z his-tuyg‘ulari, dunyoqarashi va ideallari orqali, qalb bilan ko‘radi.' },
      { q: 'Detal nima va yozuvchi undan qanday foydalanadi?', a: 'Kichik, arzimas ko‘rinadigan belgi; yozuvchi uni tasvir vositalari bilan obrazga aylantiradi.' },
      { q: 'Abdulla Oripov va Erkin Vohidov she’rlaridagi umumiy jihat nima?', a: 'Ikkisi ham fan yutuqlari davrida insonning qudrati va mas’uliyati haqida o‘ylaydi.' },
      { q: 'Muhammad Yusufning «Kuz» she’rida tabiat nima bilan uyg‘unlashtirilgan?', a: 'Inson umri bilan.' },
      { q: 'Adabiyot orqali o‘tmishni o‘rganish mumkinmi?', a: 'Ha, asarlarda yozuvchi yashagan davr muhiti, muammolari va qadriyatlari aks etadi.' },
    ],
    odd: [
      { items: ['sifatlash', 'jonlantirish', 'o‘xshatish', 'kesim'], answer: 3, why: 'Kesim — gap bo‘lagi; qolganlari badiiy tasvir vositalari.' },
      { items: ['«Mehrobdan chayon»', '«O‘g‘ri»', '«Xameleon»', '«Inson»'], answer: 3, why: '«Inson» — she’r; qolganlari nasriy asarlar.' },
      { items: ['Abdulla Qodiriy', 'Abdulla Qahhor', 'Anton Chexov', 'Abdulla Oripov'], answer: 2, why: 'Chexov — rus yozuvchisi; qolganlari o‘zbek ijodkorlari.' },
      { items: ['ilmiy matn', 'axborot matni', 'badiiy matn', 'rasmiy hujjat'], answer: 2, why: 'Faqat badiiy matn obrazlar orqali ta’sir qiladi.' },
    ],
    debate: [
      { claim: 'Yozuvchi o‘z davridan tashqarida yashay olmaydi — har bir asar o‘z davrining ko‘zgusi.', pro: 'Asarda davr muhiti, muammolari va tili albatta aks etadi.', con: 'Ertak va fantastika davrdan uzilgan dunyoni ham tasvirlay oladi.' },
      { claim: 'Badiiy asar orqali tarixni darslikdan ham yaxshiroq o‘rganish mumkin.', pro: 'Asar odamlarning tuyg‘ularini ko‘rsatadi, tarix jonli bo‘ladi.', con: 'Yozuvchi to‘qima qo‘shadi, faktlar buzilishi mumkin.' },
    ],
    creative: [
      { task: 'Sinf xonasidagi bitta oddiy narsani (bo‘r, parta, deraza) tanlang va uni 2 ta jonlantirish bilan tasvirlab bering.', time: 90 },
      { task: 'Bugungi kunning qaysi voqeasi 50 yildan keyin she’rga mavzu bo‘ladi? Bir jumlada ayting va sababini tushuntiring.', time: 60 },
      { task: '«Agar men yozuvchi bo‘lganimda...» deb boshlanadigan 3 ta gap tuzing.', time: 90 },
    ],
  },

  /* ===================== 2 ===================== */
  {
    id: 'adab-hadislar',
    source: 'I chorak • 2-dars • 7–9-betlar',
    title: 'Hadislar',
    short: 'Muhaddislar, hadislar mazmuni va tarbiyaviy ahamiyati',
    lesson: [
      {
        title: 'Hadis nima?',
        rule: 'Hadis (arabcha — xabar, gap, yangilik) — payg‘ambarimiz Muhammad sollallohu alayhi vasallamning gaplari va amallari, u zot tasdiqlagan diniy-axloqiy ko‘rsatmalar. Hadis islom dinida Qur’oni karimdan keyin ikkinchi muqaddas manba hisoblanadi.',
        ruleLabel: 'Ta’rif',
        text: 'Kattalar, ustozlar va ota-onalar bolalarga hadis o‘rgatadi, chunki hadislar odob, mehr, halollik va ilmga chorlaydi.',
      },
      {
        title: 'Muhaddislar',
        text: 'Hadislarni yig‘ish, soxta va to‘qimalaridan ajratish, tizimlashtirish va avloddan avlodga yetkazish bilan shug‘ullangan olimlar muhaddislar deyiladi.',
        examples: ['Imom Buxoriy', 'Imom Termiziy', 'Imom Dorimiy', 'Abdulloh ibn Muborak', 'Ibn Hibbon', 'Haysam ibn Kulayb Shoshiy'],
        note: 'Imom al-Buxoriy maqbarasi Samarqandda, memorial muzeyi Buxoroda joylashgan.',
      },
      {
        title: '«Hadis ilmining sultoni»',
        text: 'Vatandoshimiz Imom Buxoriy «Hadis ilmining sultoni» degan sharafli nomga muyassar bo‘lgan.',
        table: {
          head: ['Asar', 'Ma’lumot'],
          rows: [
            ['«Al-jome’ as-sahih» («Sahihi Buxoriy»)', 'Hadis ilmidagi eng ulug‘ manbalardan biri'],
            ['O‘rni', 'Olti ishonchli hadis to‘plamidan biri'],
            ['Hajmi', '7000 dan ortiq hadis jamlangan'],
          ],
        },
      },
      {
        title: '1-hadis: salom va yarashish',
        text: 'Hadis mazmuni: musulmon kishining o‘z birodari bilan uch kundan ortiq arazlashib yurishi, uchrashganda teskari qarab ketishi yaxshi emas. Ulardan qaysi biri birinchi salom bersa, o‘sha yaxshi odamdir.',
        note: 'Maqsud Shayxzodaning to‘rtligida ham yaxshilarni tiriklik chog‘ida qadrlash, salomning salmog‘ini oqlash g‘oyasi bor (darslik, 8-bet). Nega aynan birinchi salom bergan kishi yaxshi odam deyilgan? Chunki u kibrini yengib, yarashishga birinchi qadam qo‘yadi.',
      },
      {
        title: '2-hadis: illatlardan saqlanish',
        text: 'Hadisda gumondan saqlanish buyuriladi, chunki eng yolg‘on so‘z — gumondir. Shuningdek, quyidagi illatlar qoralanadi:',
        list: ['badgumonlik', 'birovning aybini kovlashtirish va josuslik', 'hasad', 'bir-biriga orqa o‘girish, yomon ko‘rish'],
        rule: 'Hadis xulosasi: «Birodar bo‘linglar, Allohning bandalari!»',
        ruleLabel: 'Hadis xulosasi',
        note: 'Abdulla Oripovning «Hasadgo‘y» she’ri hadisning hasad haqidagi qismini ochib beradi: o‘g‘rini tarbiyalash, eng katta yovni yengish mumkin, ammo hasadgo‘yni daf qilib bo‘lmaydi.',
      },
      {
        title: '3-hadis: ilm — xazina',
        text: 'Hadis mazmuni: ilm — xazina, uning kaliti savoldir. So‘rashda to‘rt kishi savob oladi: so‘rovchi, javob beruvchi olim, eshituvchi va ularni do‘st tutuvchi.',
        poem: {
          lines: ['Bilmaganin so‘rab o‘rgangan olim,', 'Orlanib so‘ramagan o‘ziga zolim!'],
          author: 'Alisher Navoiy',
        },
      },
      {
        title: '4-hadis: yaxshilikka yaxshilik',
        text: 'Hadis mazmuni: kimga yaxshilik qilinsa, u ham yaxshilik qaytarsin. Qurbi yetmasa, yaxshilik qilgan kishini g‘oyibona maqtasin — maqtash tashakkur o‘rniga o‘tadi. Yaxshilikni yashirgan odam noshukurlik qilgan bo‘ladi. O‘zida yo‘q narsa bilan maqtangan esa ikki barobar yolg‘onchidir.',
        poem: {
          lines: ['Ki har kim ayon etsa yaxshi qiliq,', 'Yetar yaxshiliqdin anga yaxshiliq.'],
          author: 'Alisher Navoiy',
        },
        note: 'Hadislar Imom Buxoriyning «Sahihi Buxoriy» to‘plamidan olingan. Uyga vazifa: ota-onani hurmat qilish haqidagi hadislardan yod oling.',
      },
    ],
    pairs: [
      ['Hadis', 'Payg‘ambarimizning gaplari va amallari'],
      ['Muhaddis', 'Hadislarni yig‘ib tizimlashtirgan olim'],
      ['Imom Buxoriy', '«Hadis ilmining sultoni»'],
      ['«Al-jome’ as-sahih»', '7000 dan ortiq hadis'],
      ['Ilmning kaliti', 'savol'],
      ['Eng yolg‘on so‘z', 'gumon'],
      ['Yaxshi odam', 'birinchi salom bergan kishi'],
    ],
    quiz: [
      { q: '«Hadis» so‘zi arabchada nimani bildiradi?', options: ['xabar, gap', 'kitob', 'ibodat', 'qonun'], answer: 0 },
      { q: 'Islomda Qur’ondan keyingi ikkinchi muqaddas manba?', options: ['hadis', 'doston', 'tafsir', 'rivoyat'], answer: 0 },
      { q: '«Hadis ilmining sultoni» kim?', options: ['Imom Buxoriy', 'Imom Termiziy', 'Ibn Hibbon', 'Imom Dorimiy'], answer: 0 },
      { q: '«Al-jome’ as-sahih»da nechadan ortiq hadis bor?', options: ['7000', '700', '1000', '40'], answer: 0 },
      { q: 'Hadisga ko‘ra, ilmning kaliti nima?', options: ['savol', 'kitob', 'ustoz', 'sabr'], answer: 0 },
      { q: 'Hadisga ko‘ra, eng yolg‘on so‘z nima?', options: ['gumon', 'maqtanchoqlik', 'g‘iybat', 'qasam'], answer: 0 },
      { q: 'Arazlashganlardan qaysi biri yaxshi odam deyiladi?', options: ['avval salom bergani', 'yoshi kattasi', 'haq bo‘lgani', 'boyrog‘i'], answer: 0 },
      { q: '«Bilmaganin so‘rab o‘rgangan olim...» baytining muallifi?', options: ['Alisher Navoiy', 'Bobur', 'Lutfiy', 'Ogahiy'], answer: 0 },
    ],
    sort: {
      categories: ['Hadis chorlaydi', 'Hadis qoralaydi'],
      items: [
        { text: 'birinchi salom berish', cat: 0 }, { text: 'hasad', cat: 1 },
        { text: 'ilm so‘rash', cat: 0 }, { text: 'badgumonlik', cat: 1 },
        { text: 'yaxshilikni qaytarish', cat: 0 }, { text: 'josuslik', cat: 1 },
        { text: 'birodarlik', cat: 0 }, { text: 'yo‘q narsa bilan maqtanish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Muhaddislar nima bilan shug‘ullangan?', a: 'Hadislarni yig‘ish, soxtalaridan ajratish, tizimlashtirish va avlodlarga yetkazish bilan.' },
      { q: 'Ilm so‘rashda qaysi to‘rt kishi savob oladi?', a: 'So‘rovchi, javob beruvchi olim, eshituvchi va ularni do‘st tutuvchi.' },
      { q: 'Yaxshilikka qurbi yetmagan odam nima qilishi kerak?', a: 'Yaxshilik qilgan kishini g‘oyibona maqtashi kerak.' },
      { q: 'Nega birinchi salom bergan kishi yaxshi odam deyiladi?', a: 'U kibrini yengib, yarashishga birinchi qadam qo‘yadi.' },
      { q: 'Imom Buxoriy maqbarasi qayerda?', a: 'Samarqandda.' },
    ],
    odd: [
      { items: ['Imom Buxoriy', 'Imom Termiziy', 'Imom Dorimiy', 'Alisher Navoiy'], answer: 3, why: 'Navoiy — shoir; qolganlari muhaddislar.' },
      { items: ['hasad', 'badgumonlik', 'josuslik', 'ilm so‘rash'], answer: 3, why: 'Ilm so‘rash — fazilat; qolganlari hadisda qoralangan illatlar.' },
      { items: ['salom', 'savol', 'gumon', 'tashakkur'], answer: 2, why: 'Gumon — eng yolg‘on so‘z; qolganlari hadisda maqtalgan.' },
    ],
    debate: [
      { claim: 'Arazlashganda birinchi bo‘lib salom berish — zaiflik emas, kuchlilik belgisi.', pro: 'O‘z kibrini yengish katta iroda talab qiladi.', con: 'Ba’zan aybdor tomon kechirim so‘rashi adolatli bo‘ladi.' },
      { claim: 'Bilmagan narsani so‘rashdan uyalish kerak emas.', pro: 'Ilmning kaliti savol; so‘ramagan o‘ziga zolim.', con: 'Avval o‘zi izlab ko‘rib, keyin so‘ragan ma’qul.' },
    ],
    creative: [
      { task: 'Hadisdagi «ilm — xazina, kaliti savol» fikrini rasm yoki sxema bilan doskada tasvirlang.', time: 120 },
      { task: 'Hasad yoki badgumonlik oqibatini ko‘rsatadigan 30 soniyalik kichik sahna tayyorlang.', time: 120 },
      { task: 'Birinchi salom berishga undaydigan qisqa shior (3–5 so‘z) o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 3 ===================== */
  {
    id: 'adab-ravshan-1',
    source: 'I chorak • 3-dars • 10–17-betlar',
    title: '«Ravshan» dostoni: doston janri',
    short: 'Doston janri, baxshilar, Ravshanning safarga otlanishi',
    lesson: [
      {
        title: 'Doston nima?',
        rule: 'Doston (forscha — qissa, hikoya, tarix, el orasida mashhur bo‘lmoq) — xalq og‘zaki ijodining she’riy va nasriy qismlardan tarkib topgan yirik epik janri.',
        ruleLabel: 'Ta’rif',
        text: 'Doston quyidagi xususiyatlari bilan boshqa janrlardan ajralib turadi:',
        list: [
          'She’riy hamda nasriy yo‘lda yaratilgan qismlardan tarkib topadi.',
          'Og‘zaki ijod mahsuli bo‘lib, avloddan avlodga o‘tib keladi.',
          'Tarixiy, afsonaviy va mo‘jizaviy voqealar asosiga quriladi.',
          'Maxsus ijrochilar — baxshilar ijro etadi.',
        ],
      },
      {
        title: 'Baxshi va do‘mbira',
        video: AD8_MEDIA.baxshi,
        text: 'Baxshilar dostonni yoddan, do‘mbira jo‘rligida kuylaydi. Do‘mbira — xalq dostonlarini kuylashda ishlatiladigan cholg‘u asbobi. «Alla», «Yor-yor», «Omonyor» kabi qo‘shiqlar kabi dostonlar ham xalq og‘zaki ijodi namunasidir.',
        table: {
          head: ['«Ravshan» dostoni', 'Ma’lumot'],
          rows: [
            ['Kuylagan baxshi', 'Ergash Jumanbulbul o‘g‘li (dostonni otasidan o‘rgangan)'],
            ['Yozib olgan', 'Folklorshunos Hodi Zarif, 1928-yil'],
            ['Nashr etilgan', '1941-yil'],
            ['Turkum', '«Go‘ro‘g‘li» turkumi dostonlaridan'],
          ],
        },
      },
      {
        title: 'Dostonning boshlanishi',
        text: 'Chambil elida Go‘ro‘g‘libek davr suradi. Uning farzandi bo‘lmaydi, shuning uchun Hasanxon va Avazxonni o‘g‘il qilib oladi, Yunus va Misqol parilar ularni tarbiyalaydi. Hasanxonning o‘g‘li Ravshanbek, Avazxonning qizi Gulanor dunyoga keladi.',
        table: {
          head: ['Qahramon', 'Kim?'],
          rows: [
            ['Go‘ro‘g‘libek', 'Chambil hukmdori, Ravshanning bobosi'],
            ['Hasanxon', 'Ravshanning otasi, mard polvon'],
            ['Xon Dalli', 'Ravshanning onasi'],
            ['Avazxon', 'Go‘ro‘g‘lining ikkinchi o‘g‘li, Gulanorning otasi'],
            ['Yunus pari', 'Ravshanga sehrli uzuk bergan momosi'],
          ],
        },
      },
      {
        title: 'Rad etilgan sovchilik',
        text: 'Go‘ro‘g‘libek 13 yoshli Ravshanga Gulanorni so‘rab Avazxonga sovchi bo‘lib boradi. Avazxon jahl bilan rad etadi: Ravshanni o‘ziga teng ko‘rmaydi. Eshik orqasida turgan Ravshan bu gaplarni eshitib, qattiq ranjiydi.',
        note: '«Bizni quzg‘un, o‘zini lochin tutdi» — Ravshan shunday deydi. Quzg‘un — o‘limtikxo‘r qush, lochin — ovchi, chaqqon qush. Bu iborada kamsitilganlik alami bor.',
      },
      {
        title: 'Sehrli uzuk',
        text: 'Yunus pari yig‘layotgan Ravshanga xosiyatli uzugini berib, yupatadi. Uzuk ko‘zida dunyodagi go‘zal qizlarning ismi va surati bor. Ravshan unda Shirvon podshosi Qoraxonning qizi Zulxumorni ko‘rib, g‘oyibona oshiq bo‘ladi va Jiyronqush otini egarlab, Shirvonga yo‘l oladi.',
        rule: 'Sehrli uzuk, parilar, uch oylik yo‘lni bosib o‘tish — dostonga xos afsonaviy-mo‘jizaviy unsurlar.',
        ruleLabel: 'E’tibor bering',
      },
      {
        title: 'Ota nasihati',
        text: 'Darvozada otasi Hasanxon uni to‘xtatadi. Ravshan uyalib bo‘lsa-da, dardini aytadi: «Yor deyman-ku, nomus-orga boraman». Hasanxon yolg‘iz o‘g‘lini uch oylik, suvsiz cho‘ldan o‘tadigan dushman eliga yuborishga qiynaladi, lekin mard emasmi, oq fotiha beradi.',
        list: [
          'Ota-onaning qadrini unutma.',
          'O‘zingdan pastlar bilan har yo‘lga ketma.',
          'Oldingdan kim chiqsa, salomsiz o‘tma.',
          'G‘aribni ko‘rsang, zinhor og‘ritma.',
          'Yaxshilik qil, yomonlikni ot.',
        ],
        note: 'Ota-o‘g‘il suhbatida xalqimizga xos an’analar — oq fotiha, ota duosi, kattalarga hurmat aks etgan.',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          'Go‘ro‘g‘li qanday inson? Fikringizni asoslang.',
          '«Shirin so‘zli, quralay ko‘zli, uzun bo‘yli» kabi birikmalarning qofiyalanib kelishi qanday maqsadga xizmat qiladi?',
          'Hasanxon o‘g‘lini yolg‘iz yuborib to‘g‘ri qildimi?',
          'Dostondagi maqol va iboralarni daftaringizga yozing.',
        ],
      },
    ],
    pairs: [
      ['Doston', 'Xalq og‘zaki ijodining yirik epik janri'],
      ['Baxshi', 'Dostonni kuylovchi xalq ijrochisi'],
      ['Do‘mbira', 'Doston kuylanadigan cholg‘u'],
      ['Hodi Zarif', '1928-yilda dostonni yozib olgan'],
      ['Ergash Jumanbulbul o‘g‘li', 'Dostonni kuylagan baxshi'],
      ['Jiyronqush', 'Ravshanning oti'],
      ['Zulxumor', 'Qoraxonning qizi'],
      ['Gulanor', 'Avazxonning qizi'],
    ],
    quiz: [
      { q: '«Doston» so‘zi qaysi tildan olingan?', options: ['fors', 'arab', 'turk', 'rus'], answer: 0 },
      { q: 'Dostonni kim ijro etadi?', options: ['baxshi', 'hofiz', 'masxaraboz', 'qissaxon'], answer: 0 },
      { q: '«Ravshan» dostonini kim yozib olgan?', options: ['Hodi Zarif', 'Fozil Yo‘ldosh', 'Abdulla Qodiriy', 'Hamid Olimjon'], answer: 0 },
      { q: 'Avazxon qizini Ravshanga bermaslik sababi?', options: ['o‘ziga teng ko‘rmadi', 'qizi kichik edi', 'Ravshan kambag‘al edi', 'qizi boshqaga unashtirilgan'], answer: 0 },
      { q: 'Ravshan Zulxumorni qayerda ko‘radi?', options: ['sehrli uzukda', 'tushida', 'bozorda', 'to‘yda'], answer: 0 },
      { q: 'Ravshanning otini toping.', options: ['Jiyronqush', 'G‘irko‘k', 'Boychibor', 'Majnunko‘k'], answer: 0 },
      { q: 'Zulxumorning otasi kim?', options: ['Qoraxon', 'Avazxon', 'Hasanxon', 'Go‘ro‘g‘li'], answer: 0 },
      { q: 'Shirvongacha necha oylik yo‘l?', options: ['uch oylik', 'bir oylik', 'bir yillik', 'bir haftalik'], answer: 0 },
    ],
    sort: {
      categories: ['Hayotiy unsur', 'Afsonaviy-mo‘jizaviy unsur'],
      items: [
        { text: 'sovchilik', cat: 0 }, { text: 'Yunus pari', cat: 1 },
        { text: 'ota nasihati', cat: 0 }, { text: 'sehrli uzuk', cat: 1 },
        { text: 'maktabda o‘qish', cat: 0 }, { text: 'Ko‘hiqof tog‘i', cat: 1 },
        { text: 'oq fotiha', cat: 0 }, { text: 'Iram bog‘i', cat: 1 },
      ],
    },
    qa: [
      { q: 'Dostonning to‘rtta xususiyatini ayting.', a: 'She’riy va nasriy qismlar; og‘zaki, avloddan avlodga o‘tadi; tarixiy-afsonaviy voqealar; baxshilar ijro etadi.' },
      { q: 'Ravshan nega Shirvonga ketishga qaror qiladi?', a: 'Avazxon kamsitgani uchun va sehrli uzukda Zulxumorni ko‘rib oshiq bo‘lgani uchun.' },
      { q: '«Yor deyman-ku, nomus-orga boraman» satridan Ravshan qanday tasavvur qilinadi?', a: 'G‘ururli, or-nomusli, qat’iyatli yigit sifatida.' },
      { q: 'Hasanxon o‘g‘liga qanday nasihatlar qiladi?', a: 'Ota-onani unutmaslik, salomsiz o‘tmaslik, g‘aribni og‘ritmaslik, yaxshilik qilish.' },
      { q: 'Go‘ro‘g‘libek nega Hasanxon va Avazxonni o‘g‘il qilib olgan?', a: 'Chunki o‘zining farzandi bo‘lmagan.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Go‘ro‘g‘libek Hasanxon va Avazxonni o‘g‘il qilib oladi',
          'Go‘ro‘g‘li Gulanorni so‘rab sovchi bo‘ladi',
          'Avazxon qizini bermaydi',
          'Yunus pari Ravshanga sehrli uzuk beradi',
          'Ravshan uzukda Zulxumorni ko‘radi',
          'Hasanxon o‘g‘liga oq fotiha beradi',
        ],
      },
    ],
    odd: [
      { items: ['Hasanxon', 'Avazxon', 'Go‘ro‘g‘libek', 'Qoraxon'], answer: 3, why: 'Qoraxon — Shirvon podshosi, dushman tomon; qolganlari Chambil ahli.' },
      { items: ['Yunus pari', 'Misqol pari', 'Zulxumor', 'Ko‘hiqof'], answer: 2, why: 'Zulxumor — oddiy inson qiz; qolganlari afsonaviy olam unsurlari.' },
      { items: ['baxshi', 'do‘mbira', 'doston', 'mikrofon'], answer: 3, why: 'Mikrofon — zamonaviy texnika; qolganlari doston ijrosiga oid.' },
    ],
    debate: [
      { claim: 'Avazxon qizini bermay to‘g‘ri qildi — qizning taqdirini otasi hal qilishi kerak.', pro: 'Ota qizining kelajagi uchun mas’ul.', con: 'U o‘z otasining so‘zini sindirdi va Ravshanni nohaq kamsitdi.' },
      { claim: 'Hasanxon 13 yoshli o‘g‘lini yolg‘iz yubormasligi kerak edi.', pro: 'Yo‘l uch oylik, dushman eli — xavf juda katta.', con: 'Mard o‘g‘il o‘z yo‘lini o‘zi tanlashi, sinovdan o‘tishi kerak.' },
    ],
    creative: [
      { task: 'Ravshan Shirvonga ketishdan oldin onasi Xon Dalliga xat yozdi deb tasavvur qiling. 3 jumlada aytib bering.', time: 90 },
      { task: 'Dostondagi «Tuya hammomni orzu qilibdi» kabi bitta maqolni jest bilan ko‘rsating, sinf topsin.', time: 60 },
      { task: 'Sehrli uzuk bugun yaratilsa, unda nima bo‘lardi? Uning xosiyatini 2 gapda tasvirlang.', time: 60 },
    ],
  },

  /* ===================== 4 ===================== */
  {
    id: 'adab-ravshan-2',
    source: 'I chorak • 4-dars • 18–25-betlar',
    title: '«Ravshan» dostoni: muhokama',
    short: 'Shirvon bozori, Zulxumor, zindon va to‘rt kal',
    lesson: [
      {
        title: 'Shirvon bozorida',
        text: 'Ravshan cho‘l-u biyobonlardan o‘tib Shirvonga yetadi va bir kampirga o‘g‘il tutinib yashaydi. U Zulxumor har bozor kuni ko‘shk ustida qalpoq sotishini, yigitlar uni ko‘rish uchun bir lagan tilla «ko‘rmana» berishini bilib oladi.',
        list: [
          'Ravshan bozorma-bozor «Qalpoq bozori qaysidir?» deb so‘rab yuradi.',
          'Un, jun, mis, go‘sht, qovun, choy, toy bozorlari birma-bir sanaladi.',
          'Bozorlarning xilma-xilligi Shirvonning katta va obod shahar ekanini ko‘rsatadi.',
        ],
        note: 'Bir xil satr («Qalpoq bozori qaysidir?») takrorlanib turadi — bu xalq og‘zaki ijodiga xos naqarot.',
      },
      {
        title: 'Zulxumor portreti',
        text: 'Baxshi Zulxumorni xalq og‘zaki ijodiga xos mubolag‘ali o‘xshatishlar bilan tasvirlaydi: yuzi oyday, tishlari durday, ko‘zlari yulduzday, qoshlari yangi oyday. Uning 190 ta kokili bor, yarmi tilla, yarmi kumush suviga botirilgan.',
        rule: 'Portret — qahramonning tashqi qiyofasi tasviri. Dostonlarda portret ko‘pincha mubolag‘a va turkum o‘xshatishlar orqali chiziladi.',
        ruleLabel: 'Nazariya',
      },
      {
        title: 'Bog‘dagi uchrashuv',
        text: 'Ravshan Zulxumorni ko‘rib o‘zini yo‘qotadi, kechasi qizlar ortidan bog‘ga boradi va gul orasiga yashirinadi. Qizlar uni topib olishadi. Tillasi yo‘q Ravshan ko‘rmana o‘rniga sehrli uzukni yuboradi.',
        list: [
          'Zulxumor uzukda o‘z ismi va suratini ko‘radi.',
          'U uzuk yozuvini taqdir bitigi deb biladi.',
          'Yigitning chin oshiq ekanini sezib, uni qabul qiladi.',
        ],
      },
      {
        title: 'Hasad va zindon',
        text: 'Ravshanga ko‘ngil qo‘ygan, lekin e’tiborini qozona olmagan hasadgo‘y kaniz Oqqiz voqeani Zulxumorning onasiga aytadi. Qoraxon Ravshanni osishga buyuradi. Shirvon kattalari esa maslahat beradi: yigitni qirq kun zindonda saqlab, so‘ng dinimizga kirsa — kuyov qilish, ko‘nmasa — osish.',
        note: 'Bu yerda hadislar darsidagi hasad illati qanday falokat keltirishini ko‘ramiz.',
      },
      {
        title: 'Mayna olib kelgan xat',
        text: 'Zulxumor Ravshanning ota-onasiga xat yozadi. Mayna qushi xatni Chambilga — Xon Dallining qo‘liga olib boradi. Qirq kunlik muhlatning yigirma kuni o‘tgan. Hasanxon Go‘ro‘g‘lining G‘irko‘k otini minib, yolg‘iz o‘zi Shirvonga jo‘naydi.',
        rule: 'Qushning xat tashishi, otning odamdek tushunishi — dostondagi mo‘jizaviy motivlar. Hasanxonning yo‘li she’riy shaklda, shiddatli ritm bilan kuylanadi.',
        ruleLabel: 'E’tibor bering',
      },
      {
        title: 'To‘rt aka-uka kallar',
        text: 'Ravshan o‘g‘il tutingan kampirning olti o‘g‘li bo‘lgan, ular o‘lib ketgan. Katta o‘g‘lining sodiq polvoni Aynoq kal ukalari bilan Ravshanni qutqarishga va’da beradi.',
        table: {
          head: ['Kal', 'Xususiyati'],
          rows: [
            ['Aynoq kal', 'Eng zo‘r polvon, mingga barobar; ot ham uni ko‘tarolmaydi'],
            ['Jaynoq kal', 'Masxaraboz, har qiyofaga kira oladi'],
            ['Ersak kal', 'Mergan, qushni ko‘zidan uradi'],
            ['Tersak kal', 'Sinchi: tulporni suyagidan, o‘tkir qilichni qinidan taniydi'],
          ],
        },
        note: 'Tersak kal «devona» qiyofasidagi Hasanxonni sinchiklab qarab taniydi: «Shu o‘tirgan Hasan shunqor ekandi».',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          'Bozorlarning bunchalik ko‘p sanalishi nimani anglatadi?',
          'Zulxumor Ravshanni nima uchun qabul qildi?',
          'Oqqiz obrazi orqali baxshi qanday illatni qoralagan?',
          'Aka-uka kallar sizda qanday taassurot uyg‘otdi?',
        ],
      },
    ],
    pairs: [
      ['Ko‘rmana', 'Zulxumorni ko‘rish uchun beriladigan tilla'],
      ['Oqqiz', 'Hasadgo‘y kaniz'],
      ['Mayna', 'Xatni Chambilga yetkazgan qush'],
      ['G‘irko‘k', 'Go‘ro‘g‘lining oti'],
      ['Aynoq kal', 'Mingga barobar polvon'],
      ['Jaynoq kal', 'Masxaraboz, qiyofa o‘zgartiruvchi'],
      ['Ersak kal', 'Mergan'],
      ['Tersak kal', 'Sinchi'],
    ],
    quiz: [
      { q: 'Zulxumor bozorda nima sotardi?', options: ['qalpoq', 'gilam', 'ipak', 'non'], answer: 0 },
      { q: 'Ravshan ko‘rmana sifatida nima yuboradi?', options: ['sehrli uzuk', 'bir lagan tilla', 'qilich', 'otini'], answer: 0 },
      { q: 'Ravshanning sirini kim fosh qiladi?', options: ['Oqqiz', 'Kampir', 'Jaynoq kal', 'Zulxumor'], answer: 0 },
      { q: 'Ravshanga necha kun muhlat beriladi?', options: ['qirq kun', 'uch kun', 'yetti kun', 'bir yil'], answer: 0 },
      { q: 'Xatni Chambilga kim yetkazadi?', options: ['mayna', 'kabutar', 'Yunus pari', 'chopar'], answer: 0 },
      { q: 'Hasanxon Shirvonga qaysi otda boradi?', options: ['G‘irko‘k', 'Jiyronqush', 'Boychibor', 'Qorabayir'], answer: 0 },
      { q: 'Tulporni suyagidan taniydigan sinchi kal?', options: ['Tersak', 'Ersak', 'Jaynoq', 'Aynoq'], answer: 0 },
      { q: 'Zulxumorning nechta kokili bor edi?', options: ['190', '40', '99', '12'], answer: 0 },
    ],
    sort: {
      categories: ['Ravshanga yordam berdi', 'Ravshanga ziyon yetkazdi'],
      items: [
        { text: 'Zulxumor', cat: 0 }, { text: 'Oqqiz', cat: 1 },
        { text: 'mayna', cat: 0 }, { text: 'Qoraxon', cat: 1 },
        { text: 'Aynoq kal', cat: 0 }, { text: 'Oqqizning onasi', cat: 1 },
        { text: 'kampir ona', cat: 0 }, { text: 'jallodlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Zulxumor Ravshanni nega qabul qildi?', a: 'Uzukdagi yozuvni taqdir bitigi deb bildi va yigitning chin oshiq ekanini sezdi.' },
      { q: 'Shirvon kattalari Qoraxonga qanday maslahat berdi?', a: 'Ravshanni qirq kun zindonda saqlab, dinimizga kirsa kuyov qilish, ko‘nmasa osish.' },
      { q: 'Aynoq kal nega Ravshanni qutqarishga rozi bo‘ldi?', a: 'Kampirning katta o‘g‘lidan yaxshilik ko‘rgani, tuzini ko‘p yegani uchun.' },
      { q: '«Qalpoq bozori qaysidir?» satrining takrorlanishi nimani beradi?', a: 'Naqarot vazifasini bajaradi, ohangdorlik va ta’sirchanlikni oshiradi.' },
      { q: 'Hasanxon Shirvonga yetganda muhlatdan necha kun qolgan edi?', a: 'Xat kelganda yigirma kun o‘tgan, ya’ni taxminan yigirma kun qolgan edi.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Ravshan bozorda Zulxumorni ko‘radi',
          'Ravshan bog‘da gul orasiga yashirinadi',
          'Zulxumor uzukda o‘z suratini ko‘radi',
          'Oqqiz sirni fosh qiladi',
          'Ravshan qirq kunga zindonga tashlanadi',
          'Mayna xatni Chambilga olib boradi',
          'Hasanxon G‘irko‘kda Shirvonga yo‘l oladi',
        ],
      },
    ],
    odd: [
      { items: ['Aynoq', 'Jaynoq', 'Ersak', 'Oqqiz'], answer: 3, why: 'Oqqiz — hasadgo‘y kaniz; qolganlari Ravshanga yordam bergan aka-uka kallar.' },
      { items: ['un bozori', 'mis bozori', 'qalpoq bozori', 'kitob bozori'], answer: 3, why: 'Dostonda kitob bozori sanalmaydi.' },
      { items: ['mayna', 'G‘irko‘k', 'sehrli uzuk', 'zindon'], answer: 3, why: 'Zindon — oddiy joy; qolganlari dostondagi mo‘jizaviy unsurlar.' },
    ],
    debate: [
      { claim: 'Ravshan bog‘ga yashirincha kirib noto‘g‘ri ish qildi.', pro: 'Begona bog‘ga, qizlar oldiga ruxsatsiz kirish odobga zid.', con: 'Doston qahramoni uchun bu chin muhabbat va jasorat belgisi.' },
      { claim: 'Oqqiz — dostondagi eng xavfli obraz, Qoraxondan ham xavfliroq.', pro: 'Hasad tufayli barcha falokat boshlandi.', con: 'Hukmni chiqargan va jazoga buyurgan Qoraxon.' },
    ],
    creative: [
      { task: 'Ravshan zindondan Zulxumorga yuborgan maktubning dastlabki 2 gapini o‘ylab toping.', time: 90 },
      { task: 'To‘rt kalning biri bo‘lib, o‘zingizni 15 soniyada tanishtiring — sinf qaysi kal ekanini topsin.', time: 60 },
      { task: 'Shirvon bozoridagi bitta sotuvchi bo‘lib, mahsulotingizni dostoncha qofiyali ikki satrda maqtang.', time: 90 },
    ],
  },

  /* ===================== 5 ===================== */
  {
    id: 'adab-ravshan-3',
    source: 'I chorak • 5-dars • 26–31-betlar',
    title: '«Ravshan» dostoni: topshiriqlar, ijodiy ish',
    short: 'Dor maydoni, jang, nikoh va dostonga yakuniy tahlil',
    lesson: [
      {
        title: 'Dor maydonida',
        text: 'Qirq kunlik muhlat tugaydi. Ravshanni bo‘yniga zanjir solib, ko‘zini bog‘lab dor ostiga olib kelishadi. Bir tomonda Zulxumor, bir tomonda kampir ona yig‘laydi. Hasanxon eski to‘n kiyib, «devona» qiyofasida G‘irko‘k ustida kutib turadi.',
        list: [
          'Vazirlar Ravshanga: «Qoraxonning diniga kirsang, Zulxumorni olib beramiz», deydi.',
          'Ravshan rad etadi: «Men o‘lmasam, o‘z elimdan kechmayman!»',
          'Uning yagona tilagi — ko‘zini ochib, yorug‘ dunyoni bir ko‘rish.',
        ],
      },
      {
        title: 'Ravshan nega yig‘lab yubordi?',
        text: 'Podshoga keskin javob berishdan qo‘rqmagan Ravshan otasini ko‘rib, yig‘lab yuboradi va qiynalgan kunlarini she’r bilan aytadi.',
        rule: 'Dushman oldida qahramon mard va qat’iy, ota oldida esa bola. Bu qarama-qarshilik obrazni hayotiy va ta’sirchan qiladi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Jang va g‘alaba',
        text: 'Hasanxon na’ra tortadi, kallar bilan birga dushman qo‘shiniga tashlanadi. Jang tasviri she’riy yo‘lda, tez ritm va takrorlar bilan beriladi. G‘irko‘k ham jangga qo‘shilib, dushmanni tishlaydi. Qoraxon qochadi, Hasanxon uni quvib yetib o‘ldiradi.',
        note: 'Savol: nega shiddatli voqealar she’riy yo‘lda ifodalangan? Javob: she’rdagi ohang va takrorlar jangning tezligi va hayajonini kuchaytiradi.',
      },
      {
        title: 'Dostonning yakuni',
        list: [
          'Hasanxon omon so‘raganlarga omonlik beradi, el-yurt tinchiydi.',
          'Shirvonda qirq kun to‘y qilinib, Zulxumor Ravshanga nikohlanadi.',
          'Hasanxon Shirvonni kallarga topshiradi: Aynoq — podsho, ukalari — vazir va mahram.',
          'Ravshan Zulxumor bilan Chambilga qaytadi, Go‘ro‘g‘libek yana qirq kun to‘y beradi.',
        ],
        note: 'Savol: nega Hasanxon Shirvonga o‘g‘lini emas, kallarni podsho qildi? Siz qanday yo‘l tutardingiz?',
      },
      {
        title: 'Xalq og‘zaki ijodiga xos belgilar',
        table: {
          head: ['Belgi', 'Dostondan misol', 'Mazmuni'],
          rows: [
            ['Raqamlar takrori', 'qirq kun to‘y, qirq yigit, qirq kun muhlat', 'Dabdaba, ko‘plik, muqaddas son'],
            ['Mubolag‘a', 'Aynoq kalni ot ham ko‘tarolmaydi', 'Qahramon kuchini bo‘rttirish'],
            ['Naqarot', '«...maydon ichinda», «Qalpoq bozori qaysidir?»', 'Ohangdorlik, ta’sirchanlik'],
            ['Turkum o‘xshatishlar', 'yuzi oyday, tishlari durday', 'Go‘zallikni ulug‘lash'],
            ['Maqol va iboralar', '«Yolg‘iz bola yovdan yomon»', 'Xalq donoligi'],
            ['Mo‘jizaviy unsur', 'sehrli uzuk, mayna, parilar', 'Afsonaviylik'],
          ],
        },
      },
      {
        title: 'Qahramonlarni qiyoslaymiz',
        table: {
          head: ['Qahramon', 'Fazilatlari'],
          rows: [
            ['Ravshan', 'Qahramonlik, jasurlik, mag‘rurlik, sadoqat, or-nomus'],
            ['Hasanxon', 'Mardlik, otalik mehri, donolik, adolat'],
            ['Aynoq kal va ukalari', 'Sadoqat, vafo, tuz haqqini unutmaslik, do‘stlik'],
            ['O‘xshash jihat', 'Hammasi mard, so‘zida turadi, yaxshilikka xizmat qiladi'],
          ],
        },
      },
      {
        title: 'Muhokama va ijodiy ish',
        list: [
          'Dostondagi qaysi obrazlarda odamiylik va do‘stlik xususiyatlarini kuzatdingiz?',
          'Agar aka-uka kallar bo‘lmaganda, voqealar qanday davom etardi?',
          'Dostondagi voqealar tarixda yuz bergan bo‘lishi mumkinmi?',
          'Ijodiy ish: dostondagi bir maqolni sun’iy intellekt yordamida rasmga aylantiring yoki o‘zingiz chizing.',
        ],
      },
    ],
    pairs: [
      ['Devona qiyofasi', 'Hasanxon dor maydonida'],
      ['Qirq kun to‘y', 'Raqamlar takrori'],
      ['Aynoq kal', 'Shirvon podshosi bo‘ldi'],
      ['Naqarot', '«...maydon ichinda»'],
      ['Mubolag‘a', 'Aynoqni ot ko‘tarolmaydi'],
      ['Qoraxon', 'Hasanxon quvib o‘ldiradi'],
      ['Ravshan', 'Zulxumorga uylanadi'],
    ],
    quiz: [
      { q: 'Hasanxon dor maydoniga qanday qiyofada keladi?', options: ['devona', 'savdogar', 'baxshi', 'askar'], answer: 0 },
      { q: 'Vazirlar Ravshanga qanday shart qo‘yadi?', options: ['Qoraxonning diniga kirish', 'tilla to‘lash', 'Shirvondan ketish', 'kallarni topshirish'], answer: 0 },
      { q: 'Ravshanning so‘nggi tilagi nima edi?', options: ['ko‘zini ochib dunyoni ko‘rish', 'otasini chaqirish', 'Zulxumor bilan gaplashish', 'ozod qilinish'], answer: 0 },
      { q: 'Ravshan kimni ko‘rib yig‘lab yuboradi?', options: ['otasini', 'Zulxumorni', 'kampirni', 'Qoraxonni'], answer: 0 },
      { q: 'Qoraxonni kim o‘ldiradi?', options: ['Hasanxon', 'Ravshan', 'Aynoq kal', 'Ersak kal'], answer: 0 },
      { q: 'Shirvon podshosi qilib kim tayinlanadi?', options: ['Aynoq kal', 'Ravshan', 'Hasanxon', 'Zulxumor'], answer: 0 },
      { q: '«Qirq kun to‘y» qaysi xalq og‘zaki ijodi belgisi?', options: ['raqamlar takrori', 'jonlantirish', 'kinoya', 'tazod'], answer: 0 },
    ],
    sort: {
      categories: ['Nasriy qismda berilgan', 'She’riy qismda berilgan'],
      items: [
        { text: 'kallarning maslahati', cat: 0 }, { text: 'jang tasviri', cat: 1 },
        { text: 'Hasanxonning yo‘lga chiqishi (tafsilot)', cat: 0 }, { text: 'Ravshanning otasiga arzi', cat: 1 },
        { text: 'nikoh va to‘y haqida xabar', cat: 0 }, { text: 'Hasanxonning kallarga murojaati', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega Hasanxon devona qiyofasida keldi?', a: 'Dushman tanib qolmasligi va kutilmaganda hujum qilish uchun.' },
      { q: 'Ravshan qirq kunlik bandilikdan qanday saboq chiqardi?', a: 'Ota-ona va el qadrini angladi, yolg‘izlik va o‘ylamay qilingan ishning og‘irligini his qildi.' },
      { q: 'Nega jang tasviri she’riy yo‘lda berilgan?', a: 'Ohang va takrorlar jangning shiddatini, hayajonini kuchaytiradi.' },
      { q: 'Dostondan uchta xalq og‘zaki ijodi belgisini ayting.', a: 'Raqamlar takrori, mubolag‘a, naqarot (yoki turkum o‘xshatishlar, maqollar).' },
      { q: 'Ravshan, Hasanxon va kallarning umumiy fazilati nima?', a: 'Mardlik va sadoqat: so‘zida turadi, yaxshilikka xizmat qiladi.' },
    ],
    sequences: [
      {
        title: 'Dostonning yakuniy voqealari',
        items: [
          'Ravshanni dor ostiga olib kelishadi',
          'Ravshan Qoraxonning diniga kirishni rad etadi',
          'Ravshan otasini ko‘rib yig‘laydi',
          'Hasanxon va kallar jang qiladi',
          'Hasanxon Qoraxonni quvib o‘ldiradi',
          'Shirvonda qirq kun to‘y bo‘ladi',
          'Ravshan Zulxumor bilan Chambilga qaytadi',
        ],
      },
      {
        title: 'Butun doston: asosiy voqealar',
        items: [
          'Avazxon sovchini qaytaradi',
          'Ravshan sehrli uzukda Zulxumorni ko‘radi',
          'Ravshan Shirvon bozoriga keladi',
          'Oqqiz sirni fosh qiladi',
          'Mayna xatni Chambilga yetkazadi',
          'Hasanxon o‘g‘lini dor ostidan qutqaradi',
        ],
      },
    ],
    odd: [
      { items: ['qirq kun to‘y', 'qirq kun muhlat', 'qirq yigit', 'yetti yoshda'], answer: 3, why: 'Qolganlarida «qirq» soni takrorlangan.' },
      { items: ['Ravshan', 'Hasanxon', 'Aynoq kal', 'Qoraxon'], answer: 3, why: 'Qoraxon — salbiy obraz; qolganlari ijobiy qahramonlar.' },
      { items: ['mubolag‘a', 'naqarot', 'raqamlar takrori', 'qofiyasiz erkin she’r'], answer: 3, why: 'Erkin she’r — zamonaviy she’riyatga xos; qolganlari xalq og‘zaki ijodi belgilari.' },
    ],
    debate: [
      { claim: 'Hasanxon Shirvonni Ravshanga emas, kallarga topshirib to‘g‘ri qildi.', pro: 'Kallar shu elni yaxshi biladi, ular sadoqatini isbotladi.', con: 'Ravshan Zulxumor orqali Shirvon taxtiga haqli edi.' },
      { claim: 'Dostonning asl qahramoni Ravshan emas, Hasanxon.', pro: 'Uni qutqargan, jangda g‘alaba qozongan Hasanxon.', con: 'Voqealar Ravshanning muhabbati va jasorati atrofida quriladi.' },
    ],
    creative: [
      { task: 'Dostonga yangi yakun o‘ylab toping: Hasanxon kech qolganda nima bo‘lardi? 3 gapda ayting.', time: 90 },
      { task: 'Baxshi bo‘lib, jang tasvirini «...maydon ichinda» naqaroti bilan bitta yangi satr qo‘shib aytib bering.', time: 90 },
      { task: 'Ravshanning Instagram sahifasi uchun 3 ta post sarlavhasini o‘ylab toping (bozor, zindon, to‘y).', time: 90 },
    ],
  },

  /* ===================== 6 ===================== */
  {
    id: 'adab-shahzoda-1',
    source: 'I chorak • 6-dars • 32–37-betlar',
    title: 'Ekzyuperi. «Kichkina shahzoda»',
    short: 'Yozuvchi hayoti, asarning yaratilishi va boshlanishi',
    lesson: [
      {
        title: 'Antuan de Sent-Ekzyuperi (1900–1944)',
        text: 'Fransuz yozuvchisi 1900-yili Lion shahrida kambag‘allashgan zodagon oilada tug‘ilgan. Otasidan erta yetim qolgan, onasi va buvilari uni erkalab «qirol-oftob» deb chaqirishgan.',
        list: [
          'Bolaligi o‘rta asr uslubidagi qasrda o‘tgan; tabiatni kuzatishni yaxshi ko‘rgan.',
          'She’r yozgan, skripka chalgan, rasm chizgan, texnikaga qiziqqan.',
          'Arxitektura o‘qishini tashlab, harbiy uchuvchi bo‘lgan.',
          'Samolyotda dunyoning ko‘p joylarini aylanib chiqqan.',
        ],
      },
      {
        title: 'Ijodi va taqdiri',
        table: {
          head: ['Yil', 'Voqea'],
          rows: [
            ['1926', 'Ilk asari — «Uchuvchi» hikoyasi e’lon qilingan'],
            ['—', '«Insonlar sayyorasi» romani Fransiya akademiyasi tomonidan eng yaxshi roman deb topilgan'],
            ['1940', 'Fransiyani natsistlar bosib olgan, yozuvchi muhojirlikka ketgan'],
            ['1943', '«Kichkina shahzoda» nashr etilgan'],
            ['1944', 'Harbiy topshiriqdan samolyoti qaytib kelmagan'],
          ],
        },
        note: 'Ekzyuperining aksariyat asarlari uchuvchilik tajribasidan ilhomlangan.',
      },
      {
        title: 'Asarning yaratilish tarixi',
        text: 'Asar Ikkinchi jahon urushi yillarida, muallif vatanidan uzoqda yashagan paytda yozilgan. U qisman hayotiy voqeaga asoslanadi: Ekzyuperining samolyoti Sahroyi Kabirda halokatga uchragan, bir necha kun suvsiz qolgan uchuvchini arablar qutqarib qolgan.',
        rule: 'Asar mavzusi: yaxshilik va yomonlik, do‘stlik, sevgi, sadoqat, mas’uliyat kabi boqiy tushunchalar. Ular kichkina bolakayning sarguzashtlari orqali ochiladi.',
        ruleLabel: 'Mavzu',
      },
      {
        title: 'Bag‘ishlov siri',
        text: 'Muallif kitobni do‘sti Leon Vertga bag‘ishlaydi va buning uchun bolalardan uzr so‘raydi. So‘ng bag‘ishlovga tuzatish kiritadi: «bir paytlar yosh bola bo‘lgan do‘stimga».',
        note: 'Ma’nosi: kattalarning hammasi avval bola bo‘lgan, ammo buni ozchiligi eslaydi. Asar kattalarni o‘zidagi bolalik pokligini eslashga chaqiradi.',
      },
      {
        title: '1- va 2-raqamli rasmlar',
        text: 'Hikoyachi olti yoshida filni yutgan bo‘g‘ma ilon rasmini chizadi. Kattalar uni shlyapa deb o‘ylashadi. Ilonning ichini chizib ko‘rsatsa ham, kattalar unga rasm o‘rniga geografiya, tarix, arifmetika o‘rganishni maslahat berishadi.',
        rule: 'Bu epizodda kattalar va bolalar olami qarama-qarshi qo‘yiladi: kattalar faqat tashqi ko‘rinishni ko‘radi, bola esa mohiyatni tasavvur qiladi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Sahrodagi uchrashuv',
        text: 'Olti yil oldin hikoyachining samolyoti Sahroyi Kabirga qo‘nadi. Bir haftalik suvi qolgan. Ertalab uni ingichka ovoz uyg‘otadi: «Menga qo‘zichoq chizib ber!»',
        list: [
          'Birinchi qo‘zichoq juda oriq, ikkinchisi — qo‘chqor (shoxi bor), uchinchisi — qari.',
          'Sabri tugagan uchuvchi bir quticha chizib: «Qo‘zichog‘ing shuning ichida», deydi.',
          'Bolakay quvonib ketadi: unga aynan shunaqasi kerak edi!',
        ],
        note: 'Savol: quticha nega bolani quvontirdi? Javob: u qo‘zichoqni o‘zi tasavvur qila oladi — ko‘ngil ko‘zi bilan ko‘radi.',
      },
      {
        title: 'O‘qish davomida',
        list: [
          'Asardagi har bir obraz insonning qaysi xususiyatini ko‘rsatadi? Jadval tuzib boring.',
          'Ijodiy ish: «Mening sayyoram» mavzusida 5–7 gapdan iborat matn yozing.',
          'Inson har qanday vaziyatda ham inson bo‘lib qolishi uchun eng muhim uch xislat qaysi?',
        ],
      },
    ],
    pairs: [
      ['Ekzyuperi', 'Fransuz yozuvchisi va uchuvchi'],
      ['Lion', 'Yozuvchi tug‘ilgan shahar'],
      ['«Uchuvchi»', 'Yozuvchining ilk hikoyasi'],
      ['«Insonlar sayyorasi»', 'Eng yaxshi roman deb topilgan asar'],
      ['Leon Vert', 'Kitob bag‘ishlangan do‘st'],
      ['Sahroyi Kabir', 'Samolyot qo‘ngan sahro'],
      ['Quticha', 'Ichida qo‘zichoq bor rasm'],
      ['Shlyapa', 'Kattalar 1-rasmni shunday deb o‘ylashdi'],
    ],
    quiz: [
      { q: 'Ekzyuperi qaysi mamlakat yozuvchisi?', options: ['Fransiya', 'Germaniya', 'Angliya', 'Italiya'], answer: 0 },
      { q: 'Yozuvchi qaysi kasbni egallagan?', options: ['uchuvchi', 'shifokor', 'o‘qituvchi', 'dengizchi'], answer: 0 },
      { q: 'Kitob kimga bag‘ishlangan?', options: ['Leon Vertga', 'onasiga', 'Kichkina shahzodaga', 'Fransiyaga'], answer: 0 },
      { q: 'Kattalar 1-raqamli rasmni nima deb o‘ylashdi?', options: ['shlyapa', 'tog‘', 'ilon', 'bulut'], answer: 0 },
      { q: 'Bolakay uchuvchidan nima chizib berishni so‘radi?', options: ['qo‘zichoq', 'gul', 'tulki', 'samolyot'], answer: 0 },
      { q: 'Oxirida uchuvchi nima chizdi?', options: ['quticha', 'qo‘chqor', 'fil', 'yulduz'], answer: 0 },
      { q: 'Uchuvchining samolyoti qayerga qo‘nadi?', options: ['Sahroyi Kabirga', 'Alp tog‘lariga', 'okeanga', 'o‘rmonga'], answer: 0 },
      { q: 'Yozuvchi qaysi yili halok bo‘lgan?', options: ['1944', '1900', '1926', '1960'], answer: 0 },
    ],
    sort: {
      categories: ['Kattalar olami', 'Bolalar olami'],
      items: [
        { text: 'shlyapani ko‘radi', cat: 0 }, { text: 'filni yutgan ilonni ko‘radi', cat: 1 },
        { text: 'arifmetika o‘rgan, deydi', cat: 0 }, { text: 'qutichada qo‘zichoqni ko‘radi', cat: 1 },
        { text: 'hamma narsani tushuntirish kerak', cat: 0 }, { text: 'ko‘ngil ko‘zi bilan ko‘radi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Asar qanday hayotiy voqeaga asoslangan?', a: 'Ekzyuperining samolyoti Sahroyi Kabirda halokatga uchrab, suvsiz qolgani va arablar uni qutqargani.' },
      { q: 'Muallif bag‘ishlovga qanday tuzatish kiritadi?', a: '«Leon Vertga — bir paytlar yosh bola bo‘lgan do‘stimga».' },
      { q: 'Rasmlar epizodida qanday qarama-qarshilik bor?', a: 'Kattalar va bolalar olami: kattalar tashqi ko‘rinishni, bolalar mohiyatni ko‘radi.' },
      { q: 'Nima uchun bolakay quticha rasmidan quvondi?', a: 'Qo‘zichoqni o‘zi xohlagancha tasavvur qila oladi.' },
      { q: 'Asar qaysi boqiy mavzularni qalamga oladi?', a: 'Do‘stlik, sevgi, sadoqat, yaxshilik va yomonlik, mas’uliyat.' },
    ],
    sequences: [
      {
        title: 'Hikoyani tartib bilan joylang',
        items: [
          'Olti yoshli bola filni yutgan ilon rasmini chizadi',
          'Kattalar rasmni shlyapa deb o‘ylashadi',
          'Bola rassomlikdan voz kechadi',
          'Uchuvchining samolyoti sahroga qo‘nadi',
          'Bolakay qo‘zichoq chizib berishni so‘raydi',
          'Uchuvchi quticha chizib beradi',
        ],
      },
    ],
    odd: [
      { items: ['uchuvchi', 'yozuvchi', 'rassom', 'dengizchi'], answer: 3, why: 'Ekzyuperi uchuvchi, yozuvchi bo‘lgan va rasm chizgan, dengizchi bo‘lmagan.' },
      { items: ['oriq qo‘zichoq', 'qo‘chqor', 'qari qo‘zichoq', 'quticha'], answer: 3, why: 'Faqat quticha bolakayni quvontirdi.' },
      { items: ['«Uchuvchi»', '«Insonlar sayyorasi»', '«Kichkina shahzoda»', '«Xameleon»'], answer: 3, why: '«Xameleon» — Chexov asari.' },
    ],
    debate: [
      { claim: 'Kattalar bolaga rasm o‘rniga arifmetika o‘rgan deb to‘g‘ri maslahat berishgan.', pro: 'Aniq fanlar hayotda zarur, kasb beradi.', con: 'Ular bolaning iste’dodi va tasavvurini so‘ndirib qo‘ydi.' },
      { claim: 'Kattalar haqiqatan ham hech narsani o‘zicha tushuna olmaydi.', pro: 'Ular faqat tashqi ko‘rinish va raqamlarga qaraydi.', con: 'Hikoyachining o‘zi ham katta, lekin u tushunadi.' },
    ],
    creative: [
      { task: 'Doskaga oddiy shakl chizing (masalan, doira). Sinf bu nima bo‘lishi mumkinligi haqida 5 ta g‘ayrioddiy javob topsin.', time: 90 },
      { task: '«Mening sayyoram»: sayyorangizning 3 ta qoidasini aytib bering.', time: 90 },
      { task: 'O‘zingizning «1-raqamli rasmingiz»ni tasvirlang: kattalar nimani ko‘radi, siz nimani nazarda tutgansiz?', time: 60 },
    ],
  },

  /* ===================== 7 ===================== */
  {
    id: 'adab-shahzoda-2',
    source: 'I chorak • 7-dars • 38–44-betlar',
    title: '«Kichkina shahzoda»: muhokama',
    short: 'Tulki saboqlari, gul, sayyoralar va sahrodagi buloq',
    lesson: [
      {
        title: 'Sayyoralar bo‘ylab sayohat',
        text: 'Kichkina shahzoda o‘z jimitdek sayyorasini tark etib, oltita asteroidga boradi. Har birida bitta odam yashaydi. Hech biri bilan suhbat uning ko‘nglini taskin topmaydi va u yettinchi sayyora — Yerga keladi.',
        table: {
          head: ['Asteroiddagi kimsa', 'Majoziy ma’nosi'],
          rows: [
            ['Qirol', 'Hokimiyatparastlik, «hamma narsa mening qo‘limda» deb o‘zini aldash'],
            ['Shuhratparast', 'Maqtovga tashnalik, o‘zini hammadan ustun ko‘rish'],
            ['Piyonista', 'Zararli odatning domiga tushish, o‘zidan qochish'],
            ['Korchalon (ishbilarmon)', 'Boylikni hisoblash, mol-dunyoga mukkasidan ketish'],
            ['Chiroqbon', 'Vazifaga sadoqat, ammo ma’nosiz takror'],
            ['Jug‘rofiy olim', 'Hayotni ko‘rmasdan, faqat qog‘ozdan biluvchi bilarmon'],
          ],
        },
      },
      {
        title: 'Tulki bilan tanishuv',
        text: 'Yerda Kichkina shahzoda Tulkini uchratadi. Tulki «qo‘lga o‘rgatilmagan»ligini aytadi va bu so‘zning ma’nosini tushuntiradi.',
        rule: '«Qo‘lga o‘rgatmoq — rishta bog‘lamoq demakdir». Rishta bog‘langach, ikki jon bir-biri uchun dunyoda yagonaga aylanadi.',
        ruleLabel: 'Tulkining saboqi',
        note: 'Tulki aytadi: odamlar hamma narsani do‘kondan tayyor sotib oladi, ammo do‘st sotadigan do‘kon yo‘q — shuning uchun odamlar do‘st orttirmay qo‘ydi.',
      },
      {
        title: 'Do‘stlik qanday tug‘iladi?',
        list: [
          'Sabr: avval uzoqroqda o‘tirasan, har kuni sal yaqinroq kelasan.',
          'Jimlik: «so‘z bir-birimizni anglashimizga xalaqit beradi».',
          'Odat va kutish: har kuni bir paytda kelsang, kutish quvonchi paydo bo‘ladi.',
          'Ramz: oltin bug‘doyzor endi Tulkiga do‘stining sochini eslatadi.',
        ],
      },
      {
        title: 'Gul va besh ming atirgul',
        text: 'Shahzoda bog‘da besh ming atirgulni ko‘radi. Ular uning guliga o‘xshaydi, lekin: «Sizlar chiroylisizlar, ammo dilingiz bo‘m-bo‘sh», deydi.',
        note: 'Uning guli qadrli, chunki uni sug‘organ, shamoldan asragan, arz-u dodini eshitgan. Qadr narsaning o‘zida emas, unga sarflangan mehrda.',
      },
      {
        title: 'Asarning asosiy hikmatlari',
        rule: '«Faqat ko‘ngil ko‘zigina ochiq, eng asosiy narsani ko‘z bilan ko‘rolmaysan.»',
        ruleLabel: 'Tulkining siri',
        list: [
          'Guling senga qadrli, chunki unga ko‘nglingni bergansan.',
          'Sen qo‘lga o‘rgatgan narsang uchun umrbod javobgarsan.',
          'Sahro chiroyli, chunki qayerdadir buloq yashiringan.',
          'Suv ba’zan yurakka ham kerak bo‘ladi.',
        ],
      },
      {
        title: 'Sahrodagi buloq',
        text: 'Halokatdan bir hafta o‘tgach, suv tugaydi. Shahzoda va uchuvchi buloq izlab yo‘lga chiqishadi. Shahzoda charchab uxlab qolganda, uchuvchi uni qo‘lida ko‘tarib boradi va bu jajji jonning sham shu’lasidek nozikligini anglaydi. Tong chog‘i ular quduqqa yetadi.',
        note: 'Asarni Xayriddin Sultonov o‘zbek tiliga tarjima qilgan. 2015-yilda Fransiyada «Kichkina shahzoda» multfilmi suratga olingan.',
      },
      {
        title: 'Muhokama qilamiz',
        list: [
          'Muallif asarni nega urush yillarida, vatandan uzoqda yozgan?',
          'Uchuvchi kattalar olamigami yoki bolalar olamiga mansubmi? Shahzoda va uchuvchi bir inson bo‘lishi mumkinmi?',
          'Voqealar shahzoda tilidan hikoya qilinsa, asar qanday o‘zgarar edi?',
          'Sizga eng kuchli ta’sir qilgan iqtibosni tanlang va sababini ayting.',
        ],
      },
    ],
    pairs: [
      ['Qirol', 'Hokimiyatparastlik'],
      ['Shuhratparast', 'Maqtovga tashnalik'],
      ['Korchalon', 'Boylikka mukkasidan ketish'],
      ['Chiroqbon', 'Vazifaga sadoqat'],
      ['Qo‘lga o‘rgatmoq', 'Rishta bog‘lamoq'],
      ['Bug‘doyzor', 'Do‘stning sochini eslatadi'],
      ['Besh ming atirgul', 'Chiroyli, ammo dili bo‘m-bo‘sh'],
      ['Xayriddin Sultonov', 'Asar tarjimoni'],
    ],
    quiz: [
      { q: 'Tulkining fikricha, «qo‘lga o‘rgatmoq» nima?', options: ['rishta bog‘lamoq', 'buyruq bermoq', 'ovlamoq', 'sotib olmoq'], answer: 0 },
      { q: 'Eng asosiy narsani nima bilan ko‘rish mumkin?', options: ['ko‘ngil ko‘zi bilan', 'ko‘z bilan', 'teleskop bilan', 'aql bilan'], answer: 0 },
      { q: 'Kichkina shahzoda Yerga kelguncha nechta asteroidda bo‘ladi?', options: ['6', '3', '10', '1'], answer: 0 },
      { q: 'Bug‘doyzor Tulkiga nimani eslatadi?', options: ['do‘stining sochini', 'ovqatni', 'quyoshni', 'uyini'], answer: 0 },
      { q: 'Nega shahzodaning guli boshqa atirgullardan qadrli?', options: ['unga mehr bergan, asragan', 'eng chiroylisi', 'eng kattasi', 'sotib olgan'], answer: 0 },
      { q: 'Sahro nega chiroyli?', options: ['qayerdadir buloq yashiringan', 'qumi oltin', 'issiq', 'keng'], answer: 0 },
      { q: '«Hamma narsa mening amrim bilan» deb o‘ylaydigan obraz?', options: ['qirol', 'chiroqbon', 'jug‘rofiy olim', 'tulki'], answer: 0 },
    ],
    sort: {
      categories: ['Haqiqiy qadriyat', 'Soxta qadriyat'],
      items: [
        { text: 'do‘stlik', cat: 0 }, { text: 'shon-shuhrat', cat: 1 },
        { text: 'sadoqat', cat: 0 }, { text: 'yulduzlarni sanab boyish', cat: 1 },
        { text: 'mas’uliyat', cat: 0 }, { text: 'quruq buyruq berish', cat: 1 },
        { text: 'mehr bilan asrash', cat: 0 }, { text: 'faqat tashqi chiroy', cat: 1 },
      ],
    },
    qa: [
      { q: 'Tulki do‘st orttirish uchun nima qilish kerakligini aytadi?', a: 'Sabr qilish, har kuni bir paytda kelib, asta-sekin yaqinlashish.' },
      { q: 'Nima uchun odamlar do‘st orttirmay qo‘ygan?', a: 'Hamma narsani do‘kondan tayyor oladi, do‘st sotadigan do‘kon esa yo‘q.' },
      { q: '«Sen qo‘lga o‘rgatgan narsang uchun javobgarsan» fikrini izohlang.', a: 'Rishta bog‘laganing uchun uni asrash, unga g‘amxo‘rlik qilish burchingga aylanadi.' },
      { q: 'Qirol obrazi nimaning majozi?', a: 'Hokimiyatparastlik va hamma narsani boshqaraman deb o‘zini aldashning.' },
      { q: 'Uchuvchi shahzodani ko‘tarib borarkan nimani angladi?', a: 'Uning sham shu’lasidek nozik ekanini, uni ehtiyot qilish kerakligini.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Shahzoda o‘z sayyorasini tark etadi',
          'Oltita asteroiddagi kimsalar bilan suhbatlashadi',
          'Yerga kelib Tulki bilan tanishadi',
          'Besh ming atirgulni ko‘radi',
          'Tulki o‘z sirini aytadi',
          'Uchuvchi bilan buloq izlab ketadi',
        ],
      },
      {
        title: 'Do‘stlik bosqichlari (Tulki bo‘yicha)',
        items: [
          'Uzoqroqda, maysa ustida jim o‘tirish',
          'Har kuni bir oz yaqinroq kelish',
          'Har kuni bir paytda kelish',
          'Kutish quvonchini his qilish',
          'Bir-biri uchun dunyoda yagonaga aylanish',
        ],
      },
    ],
    odd: [
      { items: ['qirol', 'shuhratparast', 'korchalon', 'Tulki'], answer: 3, why: 'Tulki Yerda yashaydi va hikmat o‘rgatadi; qolganlari asteroidlardagi kimsalar.' },
      { items: ['do‘stlik', 'sadoqat', 'mas’uliyat', 'shuhrat'], answer: 3, why: 'Shuhrat — asarda soxta qadriyat; qolganlari haqiqiy qadriyatlar.' },
      { items: ['gul', 'bug‘doyzor', 'buloq', 'samolyot'], answer: 3, why: 'Samolyot — oddiy texnika; qolganlari asarda ramziy ma’noga ega.' },
    ],
    debate: [
      { claim: 'Inson qo‘lga o‘rgatgan narsasi uchun umrbod javobgar.', pro: 'Mehr bergan narsang senga ishonadi, uni tashlash xiyonat.', con: 'Har kim o‘z hayotini o‘zi qurishi kerak, abadiy majburiyat og‘ir.' },
      { claim: 'Bugun ham odamlar hamma narsani tayyor sotib olib, do‘st orttirmay qo‘ygan.', pro: 'Ijtimoiy tarmoqdagi «do‘stlar» haqiqiy do‘st emas.', con: 'Internet orqali ham chin do‘stlik paydo bo‘lishi mumkin.' },
      { claim: 'Shahzoda va uchuvchi — aslida bitta inson.', pro: 'Shahzoda uchuvchining ichidagi bolalikdir.', con: 'Ular alohida obrazlar, har biri o‘z hikoyasiga ega.' },
    ],
    creative: [
      { task: 'Yettinchi asteroidni o‘ylab toping: unda kim yashaydi va u bugungi qaysi illatni ko‘rsatadi?', time: 90 },
      { task: 'Tulki va shahzoda dialogini sahnalashtiring: bir o‘quvchi Tulki, biri shahzoda (30 soniya).', time: 120 },
      { task: '«Eng asosiy narsani ko‘z bilan ko‘rolmaysan» fikriga hayotdan bitta misol keltiring.', time: 60 },
    ],
  },

  /* ===================== 8 ===================== */
  {
    id: 'adab-majoz',
    source: 'I chorak • 8-dars • 45-bet',
    title: 'Nazariy ma’lumot. Majoz va ramz',
    short: 'Majoz, ramz va «Kichkina shahzoda»dagi majoziy obrazlar',
    lesson: [
      {
        title: 'Ramz va majoz',
        rule: 'Majoz — ramzning bir ko‘rinishi bo‘lib, mavhum tushuncha o‘rnida aniq obrazni qo‘llash, ya’ni o‘quvchiga noaniq bo‘lgan tushunchani hammaga ma’lum narsalarga xos belgilar bilan ifodalash usuli.',
        ruleLabel: 'Nazariy ma’lumot',
        text: 'Masalan, «ochko‘zlik» degan mavhum tushunchani ko‘rsatish uchun yozuvchi bo‘ri obrazidan foydalanadi.',
      },
      {
        title: 'Folklordan kelgan majoziy obrazlar',
        text: 'Badiiy adabiyotdagi ko‘p majoziy obrazlar xalq og‘zaki ijodidan, ayniqsa, hayvonlar haqidagi ertaklardan olingan.',
        table: {
          head: ['Obraz', 'Majoziy ma’nosi'],
          rows: [
            ['Bo‘ri', 'ochko‘zlik'],
            ['Tulki', 'ayyorlik'],
            ['Chumoli', 'mehnatsevarlik, ertangi kunni o‘ylash'],
            ['Ninachi', 'o‘yinqaroqlik, beg‘amlik'],
            ['Sher', 'kuch, hukmronlik'],
            ['Quyon', 'qo‘rqoqlik'],
          ],
        },
      },
      {
        title: 'Majoz qaysi janrlarda ko‘p uchraydi?',
        examples: ['masal', 'rivoyat', 'hajv', 'ertak', 'majoziy qissa'],
        text: '«Ninachi va chumoli» masalida ninachi yozni o‘yin-kulgi bilan o‘tkazadi, qishga ovqat g‘amlayotgan chumolining ustidan kuladi. Qish kelgach, chumolidan yordam so‘rashga majbur bo‘ladi.',
        note: 'Bu masal orqali muallif mehnatsevarlik va ertangi kunni o‘ylashni ulug‘laydi, beg‘amlik va yengiltaklikni qoralaydi.',
      },
      {
        title: '«Kichkina shahzoda» — majoziy asar',
        text: 'Asardagi har bir obraz orqali muallif o‘quvchiga biror g‘oyani yetkazadi.',
        table: {
          head: ['Obraz', 'Nimani ifodalaydi'],
          rows: [
            ['Qirol', '«Hamma narsa mening qo‘limda» deb o‘zini aldash'],
            ['Tulki', 'Donolik, do‘stlik saboqlari (ertakdagi ayyorlikdan farqli!)'],
            ['Gul', 'Muhabbat, mehr berilgan yagona narsa'],
            ['Bo‘g‘ma ilon', 'Kattalarning tor, yuzaki dunyoqarashi'],
            ['Sahro va buloq', 'Hayotdagi yashirin go‘zallik va umid'],
          ],
        },
        note: 'Qirol bir o‘zi yashasa ham buyruq beradi, «quyosh mening amrim bilan botyapti» deydi — aslida hammasi uning buyrug‘isiz ham bo‘laveradi.',
      },
      {
        title: 'Majozni qanday tahlil qilamiz?',
        list: [
          'Obrazni tanlang.',
          'Uning asardagi xatti-harakatlari va gap-so‘zlarini yozing.',
          'Muallif bu obraz orqali qanday g‘oyani ifodalayotganini aniqlang.',
          'Shu g‘oyaga bugungi hayotdan misol keltiring.',
        ],
      },
    ],
    pairs: [
      ['Majoz', 'Mavhum tushunchani aniq obraz bilan ifodalash'],
      ['Bo‘ri', 'ochko‘zlik'],
      ['Tulki (ertakda)', 'ayyorlik'],
      ['Chumoli', 'mehnatsevarlik'],
      ['Ninachi', 'beg‘amlik'],
      ['Qirol (asarda)', 'o‘zini aldash'],
      ['Masal', 'Majoz keng qo‘llanadigan janr'],
    ],
    quiz: [
      { q: 'Majoz nimaning bir ko‘rinishi?', options: ['ramzning', 'qofiyaning', 'syujetning', 'portretning'], answer: 0 },
      { q: 'Ertaklarda bo‘ri nimaning timsoli?', options: ['ochko‘zlik', 'donolik', 'mehnat', 'sadoqat'], answer: 0 },
      { q: 'Tulki ertaklarda odatda nimani ifodalaydi?', options: ['ayyorlik', 'qo‘rqoqlik', 'kuch', 'saxiylik'], answer: 0 },
      { q: '«Ninachi va chumoli» qaysi janrda?', options: ['masal', 'doston', 'g‘azal', 'roman'], answer: 0 },
      { q: 'Majoziy obrazlarning ko‘pi qayerdan olingan?', options: ['hayvonlar haqidagi ertaklardan', 'ilmiy kitoblardan', 'gazetalardan', 'hujjatlardan'], answer: 0 },
      { q: '«Quyosh mening amrim bilan botyapti» deydigan obraz?', options: ['qirol', 'tulki', 'uchuvchi', 'chiroqbon'], answer: 0 },
    ],
    sort: {
      categories: ['Majoziy obraz', 'Oddiy (to‘g‘ri ma’nodagi) obraz'],
      items: [
        { text: 'masaldagi chumoli', cat: 0 }, { text: 'hikoyadagi qorovul', cat: 1 },
        { text: 'ertakdagi bo‘ri', cat: 0 }, { text: 'hujjatli filmdagi bo‘ri', cat: 1 },
        { text: 'asardagi qirol', cat: 0 }, { text: 'tarixdagi Amir Temur', cat: 1 },
      ],
    },
    qa: [
      { q: 'Majozga o‘z so‘zingiz bilan ta’rif bering.', a: 'Mavhum tushunchani hammaga tanish aniq narsa yoki jonzot obrazi orqali ifodalash.' },
      { q: '«Ninachi va chumoli» masali qanday fazilatni ulug‘laydi?', a: 'Mehnatsevarlik va ertangi kunni o‘ylashni.' },
      { q: '«Kichkina shahzoda»dagi Tulki ertaklardagi tulkidan nimasi bilan farq qiladi?', a: 'Ayyor emas, aksincha dono — do‘stlik saboqlarini o‘rgatadi.' },
      { q: 'Majoz qaysi janrlarda keng qo‘llanadi?', a: 'Masal, rivoyat, hajv, ertak.' },
      { q: 'Majoziy obrazni tahlil qilish bosqichlarini ayting.', a: 'Obrazni tanlash, xatti-harakatini yozish, g‘oyasini aniqlash, hayotdan misol topish.' },
    ],
    odd: [
      { items: ['bo‘ri — ochko‘zlik', 'tulki — ayyorlik', 'chumoli — mehnatsevarlik', 'sher — qo‘rqoqlik'], answer: 3, why: 'Sher kuch va hukmronlik timsoli, qo‘rqoqlik — quyon.' },
      { items: ['masal', 'rivoyat', 'hajv', 'ilmiy maqola'], answer: 3, why: 'Ilmiy maqolada majoz ishlatilmaydi.' },
      { items: ['qirol', 'shuhratparast', 'korchalon', 'uchuvchi'], answer: 3, why: 'Uchuvchi — hikoyachi; qolganlari illatlarni ifodalovchi majoziy obrazlar.' },
    ],
    debate: [
      { claim: 'Hayvonlar orqali gapirish odamlarga to‘g‘ridan to‘g‘ri aytishdan ta’sirliroq.', pro: 'O‘quvchi xafa bo‘lmay, o‘zini chetdan ko‘radi.', con: 'Ba’zilar ma’noni tushunmay, oddiy ertak deb o‘ylaydi.' },
    ],
    creative: [
      { task: 'Bitta majoziy obraz o‘ylab toping (hayvon, narsa yoki o‘simlik) va u qaysi xislatni ifodalashini ayting. Sinf taxmin qilsin.', time: 60 },
      { task: '«Dangasalik»ni majoz orqali 2–3 gaplik kichik masal qilib aytib bering.', time: 120 },
      { task: 'Sinfingiz uchun ramz tanlang: qaysi hayvon yoki narsa sinfingizni eng yaxshi ifodalaydi? Nega?', time: 60 },
    ],
  },

  /* ===================== 10 ===================== */
  {
    id: 'adab-soginish',
    source: 'I chorak • 10-dars • 46–49-betlar',
    title: 'G‘afur G‘ulom. «Sog‘inish» she’ri',
    short: 'Shoir hayoti va urushga ketgan o‘g‘lini kutayotgan ota tuyg‘ulari',
    lesson: [
      {
        title: 'G‘afur G‘ulom (1903–1966)',
        text: 'O‘zbek adabiyotining mashhur namoyandasi 1903-yili Toshkentning Qo‘rg‘ontegi mahallasida tug‘ilgan. Eski maktabda, so‘ng rus-tuzem maktabida o‘qigan, muallimlar kursini tamomlab, o‘qituvchilik qilgan.',
        list: [
          'Ota-onasidan erta ayrilib, og‘ir sinovlarni boshidan kechirgan.',
          'Otasi «Mirzo» va «G‘ulom» taxalluslari bilan she’r yozgan; uylariga Muqimiy, Furqat kabi shoirlar kelgan.',
          '1966-yili Toshkentda vafot etgan.',
        ],
      },
      {
        title: 'Ijodi',
        table: {
          head: ['Yo‘nalish', 'Asarlari'],
          rows: [
            ['She’riy to‘plamlar', '«Dinamo», «Tirik qo‘shiqlar» (1931–1932)'],
            ['Doston va balladalar', '«Ko‘kan», «To‘y», «Ikki vasiqa»'],
            ['Nasr', '«Netay», «Yodgor», «Tirilgan murda», «Shum bola» qissasi'],
            ['Tarjima', 'Shekspirning «Otello», «Qirol Lir» dramalari'],
          ],
        },
        note: '«Shum bola» qissasi shoirni jahon miqyosida mashhur qilgan. U ko‘plab davlat mukofotlariga sazovor bo‘lgan.',
      },
      {
        title: '«Sog‘inish» (1942) — mavzu va g‘oya',
        rule: 'She’rda Ikkinchi jahon urushiga ketgan o‘g‘lini sog‘ingan, uning g‘olib bo‘lib qaytishiga ishongan ota (lirik qahramon) tuyg‘ulari aks etgan.',
        ruleLabel: 'Mavzu',
        text: 'She’r matnini darslikning 47–49-betlaridan ifodali o‘qing. Unda sog‘inch, xavotir, umid va faxr tuyg‘ulari almashinib keladi.',
      },
      {
        title: 'Kayfiyat qanday o‘zgaradi?',
        table: {
          head: ['Qism', 'Kayfiyat', 'Qanday ifodalangan'],
          rows: [
            ['Boshlanish', 'Sog‘inch, intizorlik', 'Ota o‘zini karvon yo‘lida qolgan yetim bo‘taga o‘xshatadi, Quyoshdan xabar so‘raydi'],
            ['O‘g‘il kuzatilgan kun', 'Faxr', 'O‘g‘il ostonani o‘pib, Vatan uchun qasamyod qilib ketgan'],
            ['Kechki dasturxon', 'Xavotir', 'Osh suzilganda bir nasiba kam — biri yetishmaydi'],
            ['Bog‘da', 'Umid', 'Bahor kurtaklari, gul payvand qilish — hayot davom etadi'],
            ['Yakun', 'Ishonch, g‘alaba', 'O‘g‘il qaytganda savatni shaftoliga to‘ldirish orzusi'],
          ],
        },
      },
      {
        title: 'Badiiy tasvir vositalari',
        table: {
          head: ['Vosita', 'She’rdagi misol', 'Vazifasi'],
          rows: [
            ['O‘xshatish', '«yetim bo‘tadek»', 'Otaning yolg‘izligi, intizorligi'],
            ['Murojaat', 'Quyoshga murojaat', 'Butun olamdan xabar kutish'],
            ['Detal', '«uzilgan bir kiprik»', 'Eng kichik narsa ham yo‘qolmaydi — o‘g‘il ham omon qaytadi degan ishonch'],
            ['Tabiat timsoli', 'bahor kurtagi, ko‘chat', 'Yangi hayot va umid'],
            ['O‘xshatish', 'shaftoli — misoli kulgu', 'Quvonch va g‘alaba kutishi'],
          ],
        },
        note: 'Shoir tabiat va inson ruhiyatini bog‘laydi: bahorda uyg‘ongan hayot otaning umidiga kuch beradi.',
      },
      {
        title: 'Meros tushunchasi',
        text: 'She’rda «meros» so‘zi bir necha marta uchraydi: meros mard g‘urur, meros bog‘, otaga topshirilgan merosiy haq.',
        rule: 'Meros — faqat mol-mulk emas, balki mardlik, Vatan mehri, bog‘ va mehnat an’anasining avloddan avlodga o‘tishi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Muhokama qilamiz',
        list: [
          '«Sog‘inish» she’rida qanday kayfiyat hukmron? Qaysi so‘zlar uni yuzaga chiqargan?',
          'Otaning sog‘inch iztiroblari qaysi satrlarda yaqqolroq ko‘rinadi?',
          'Shoir nega bahor timsollarini sog‘inish bilan bog‘laydi?',
          'Juftlikda ishlang: she’r asosida eydos-konspekt (kalit so‘z, rasm, shakl) yarating.',
        ],
      },
    ],
    pairs: [
      ['G‘afur G‘ulom', '«Shum bola» qissasi muallifi'],
      ['Qo‘rg‘ontegi', 'Shoir tug‘ilgan mahalla'],
      ['«Dinamo»', 'Ilk she’riy to‘plam'],
      ['«Otello»', 'Shoir tarjima qilgan drama'],
      ['«Sog‘inish»', '1942-yil'],
      ['Yetim bo‘ta', 'Otaning intizorligi o‘xshatishi'],
      ['Shaftoli', 'Kulguga o‘xshatilgan meva'],
    ],
    quiz: [
      { q: 'G‘afur G‘ulom qaysi shaharda tug‘ilgan?', options: ['Toshkent', 'Samarqand', 'Buxoro', 'Qo‘qon'], answer: 0 },
      { q: 'Shoirni jahonga mashhur qilgan qissa?', options: ['«Shum bola»', '«O‘tgan kunlar»', '«Oq kema»', '«Sarob»'], answer: 0 },
      { q: '«Sog‘inish» she’rida kim sog‘inmoqda?', options: ['ota', 'ona', 'singil', 'yor'], answer: 0 },
      { q: 'Ota kimni sog‘inadi?', options: ['urushga ketgan o‘g‘lini', 'vafot etgan otasini', 'do‘stini', 'ustozini'], answer: 0 },
      { q: '«Sog‘inish» qaysi yili yozilgan?', options: ['1942', '1966', '1931', '1903'], answer: 0 },
      { q: 'G‘afur G‘ulom Shekspirning qaysi asarini tarjima qilgan?', options: ['«Otello»', '«Gamlet»', '«Romeo va Julyetta»', '«Makbet»'], answer: 0 },
      { q: 'She’r yakunida ota qanday orzu qiladi?', options: ['savatni shaftoliga to‘ldirish', 'safarga chiqish', 'kitob yozish', 'bog‘ni sotish'], answer: 0 },
    ],
    sort: {
      categories: ['Sog‘inch va xavotir', 'Umid va ishonch'],
      items: [
        { text: 'yetim bo‘tadek intizorlik', cat: 0 }, { text: 'bahor kurtagi', cat: 1 },
        { text: 'dasturxonda bir nasiba kam', cat: 0 }, { text: 'o‘g‘lim omon keladi', cat: 1 },
        { text: 'ko‘zlarda halqa-halqa yosh', cat: 0 }, { text: 'g‘alaba kunlari yaqin', cat: 1 },
      ],
    },
    qa: [
      { q: 'She’rning lirik qahramoni kim va u nimani his qiladi?', a: 'Urushga ketgan o‘g‘lini kutayotgan ota; sog‘inch, xavotir, umid va faxr.' },
      { q: '«Uzilgan bir kiprik» detali nimani anglatadi?', a: 'Olamda eng kichik narsa ham yo‘qolmaydi — ota o‘g‘lining omon qaytishiga ishonadi.' },
      { q: 'Nega shoir bahor timsollarini sog‘inish bilan bog‘laydi?', a: 'Bahor — yangi hayot va umid; tabiat otaning ruhiga tasalli beradi.' },
      { q: 'She’rdagi «meros» so‘zi qanday ma’noda?', a: 'Mardlik, Vatan mehri, bog‘ va mehnat an’anasining avlodga o‘tishi.' },
      { q: 'G‘afur G‘ulomning ilk to‘plamlarini ayting.', a: '«Dinamo» va «Tirik qo‘shiqlar».' },
    ],
    odd: [
      { items: ['«Shum bola»', '«Yodgor»', '«Netay»', '«Oq kema»'], answer: 3, why: '«Oq kema» — Chingiz Aytmatov asari.' },
      { items: ['sog‘inch', 'xavotir', 'umid', 'loqaydlik'], answer: 3, why: 'She’rda loqaydlik yo‘q; qolgan tuyg‘ular she’rda bor.' },
      { items: ['«Otello»', '«Qirol Lir»', '«Dinamo»', '«Gamlet»'], answer: 2, why: '«Dinamo» — G‘afur G‘ulomning o‘z to‘plami; qolganlari Shekspir asarlari.' },
    ],
    debate: [
      { claim: 'Urush haqidagi she’rlarni bugun o‘qish kerak emas — urush ortda qoldi.', pro: 'Bugungi yoshlarni zamonaviy mavzular ko‘proq qiziqtiradi.', con: 'Sog‘inch, Vatan, ota-ona mehri — boqiy tuyg‘ular; tarixni unutmaslik kerak.' },
      { claim: 'She’rda ota ojiz emas, balki kuchli inson qilib ko‘rsatilgan.', pro: 'U xavotirni yengib, bog‘da ishlaydi, g‘alabaga ishonadi.', con: 'U yig‘laydi, vasvasaga tushadi — bu uning ojizligi.' },
    ],
    creative: [
      { task: 'O‘g‘il frontdan otasiga javob xati yozdi. Uning birinchi 2 gapini ayting.', time: 90 },
      { task: 'She’rdagi bitta detalni (kurtak, savat, shaftoli, osh) tanlab, doskaga rasm qilib chizing va ma’nosini tushuntiring.', time: 120 },
      { task: '«Sog‘inch» so‘zini rang, tovush va hid orqali tasvirlang: u qanday rangda, qanday ovozda?', time: 60 },
    ],
  },

  /* ===================== 11 ===================== */
  {
    id: 'adab-vaqt',
    source: 'I chorak • 11-dars • 50–52-betlar',
    title: 'G‘afur G‘ulom. «Vaqt» she’ri',
    short: 'Lahzaning qadri, tarixiy onlar va «Umrimiz boqiy» g‘oyasi',
    lesson: [
      {
        title: 'Mutolaadan oldin',
        text: '«Vaqtimni behuda o‘tkazdim» deb o‘ylagan paytlaringiz bo‘lganmi? Nega? Vaqtning qadrini qachon his qilasiz?',
        note: 'She’r (1945) shoirga soat sovg‘a qilgan jiyani — mayor Hamidulla Husan o‘g‘liga bag‘ishlangan. Matnni darslikning 50–51-betlaridan o‘qing.',
      },
      {
        title: 'She’rning g‘oyasi',
        rule: 'Har bir lahza qimmatli: bir onda butun bahor mazmuni, butun tarix taqdiri hal bo‘lishi mumkin. Shuning uchun umrni mehnat va muhabbat bilan mazmunli o‘tkazish kerak.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Lahza qanday obrazlar orqali ulug‘lanadi?',
        table: {
          head: ['Obraz', 'Ma’nosi'],
          rows: [
            ['G‘uncha ochilguncha o‘tgan fursat — kapalak umri', 'Qisqa vaqt ham butun bir umrga teng'],
            ['Bir nafaslik muddat — ming yulduz so‘nishi', 'Lahza ichida ulkan voqealar yuz beradi'],
            ['Yashash soatining oltin kapgiri', 'Har bir tebranish — bir olam zamon'],
            ['Oltin tarozu, olmos tosh ham oz', 'Bir onning bahosi o‘lchab bo‘lmas darajada qimmat'],
            ['Qatrada osmon aks etganidek', 'Kichik narsada buyuk ma’no bo‘ladi'],
          ],
        },
      },
      {
        title: 'Tarixiy onlar',
        text: 'She’rning ikkinchi qismida 1945-yil voqealari tilga olinadi:',
        list: [
          'Reyxstag ustiga g‘alaba bayrog‘ining tikilishi — adolat qaror topgan lahza.',
          'Mag‘lub nemis generalining taslimnomaga imzo chekishi — atigi uch soniya, lekin million yil la’nat.',
          'Shu onlar insoniyatning muqaddas haqi — tinch yashash huquqini qaror toptirgan.',
        ],
        note: 'Reyxstag — Berlindagi Germaniya parlamenti binosi. 1945-yil mayida uning ustiga g‘alaba bayrog‘i tikilgan; bino urush tugashi va tinchlik timsoliga aylangan.',
      },
      {
        title: 'Gerostrat va «bir g‘isht»',
        text: 'Gerostrat — mashhur bo‘lish uchun qadimgi Efesdagi Diana (Artemida) ibodatxonasiga o‘t qo‘ygan odam. Shoir unga qarshi fikr bildiradi:',
        rule: 'Nom qoldirish uchun buzish shart emas: ko‘pchilik baxti uchun ulug‘ binoga bitta g‘isht qo‘yish kifoya.',
        ruleLabel: 'Shoirning fikri',
      },
      {
        title: 'Kalit tushunchalar',
        table: {
          head: ['Ifoda', 'Izoh'],
          rows: [
            ['«Tiriklik ko‘rki»', 'Mehnat va muhabbat'],
            ['«So‘nmas cho‘g‘imiz»', 'Xalqning abadiy hayot kuchi, avlodlar davomiyligi'],
            ['«Fursat g‘animat»', 'Vaqtni qadrlash, behuda o‘tkazmaslik'],
            ['«Umrimiz boqiy»', 'Inson yaxshi ishlari bilan abadiy yashaydi'],
          ],
        },
      },
      {
        title: 'Muhokama va topshiriqlar',
        list: [
          'She’rda qaysi mash’um voqealar tilga olinadi?',
          'Qaysi sifatlash she’r mazmunini ochishda alohida ahamiyatga ega?',
          'Shoir nega «Umrimiz boqiy» deb xulosa qiladi?',
          'Loyiha: «Vaqtning she’r va tasvirda ifodalanishi» mavzusida guruh ishi tayyorlang.',
          'G‘afur G‘ulom she’rlaridan birini yod oling.',
        ],
      },
    ],
    pairs: [
      ['Gerostrat', 'Nom chiqarish uchun ibodatxonani yoqqan'],
      ['Reyxstag', 'Ustiga g‘alaba bayrog‘i tikilgan bino'],
      ['Kapalak umri', 'Qisqa fursat timsoli'],
      ['Tiriklik ko‘rki', 'mehnat va muhabbat'],
      ['Uch soniya', 'Taslimnomaga imzo'],
      ['Hamidulla Husan o‘g‘li', 'She’r bag‘ishlangan jiyan'],
      ['Bir g‘isht', 'Umumiy baxtga hissa'],
    ],
    quiz: [
      { q: '«Vaqt» she’ri qaysi yili yozilgan?', options: ['1945', '1942', '1966', '1931'], answer: 0 },
      { q: 'She’r kimga bag‘ishlangan?', options: ['soat sovg‘a qilgan jiyaniga', 'o‘g‘liga', 'otasiga', 'Zulfiyaga'], answer: 0 },
      { q: 'Shoir fikricha, tiriklik ko‘rki nima?', options: ['mehnat va muhabbat', 'boylik', 'shon-shuhrat', 'kuch'], answer: 0 },
      { q: 'Gerostrat nima qilgan?', options: ['ibodatxonaga o‘t qo‘ygan', 'shahar qurgan', 'kitob yozgan', 'urushda g‘olib chiqqan'], answer: 0 },
      { q: 'Nemis generali taslimnomaga necha soniyada imzo chekdi?', options: ['uch', 'o‘n', 'bir', 'oltmish'], answer: 0 },
      { q: 'She’r qanday xulosa bilan tugaydi?', options: ['Umrimiz boqiy', 'Hammasi o‘tkinchi', 'Vaqt dushman', 'Kelajak noma’lum'], answer: 0 },
      { q: 'Reyxstag qaysi shaharda joylashgan?', options: ['Berlin', 'Moskva', 'Parij', 'London'], answer: 0 },
    ],
    sort: {
      categories: ['Vaqtni qadrlash', 'Vaqtni behuda o‘tkazish'],
      items: [
        { text: 'bir g‘isht qo‘yish', cat: 0 }, { text: 'Gerostratdek nom izlash', cat: 1 },
        { text: 'mehnat qilish', cat: 0 }, { text: 'maqsadsiz o‘tirish', cat: 1 },
        { text: 'umr daftarini bezash', cat: 0 }, { text: 'fursatni boy berish', cat: 1 },
      ],
    },
    qa: [
      { q: '«Bir lahza mazmuni...» satrini izohlang.', a: 'Bir on ham mazmunga to‘la bo‘lishi, butun bir faslga teng qadrga ega ekani.' },
      { q: 'Shoir nega Gerostratni tilga oladi?', a: 'Nom qoldirish uchun buzish emas, ko‘pchilik baxtiga hissa qo‘shish kerakligini ko‘rsatish uchun.' },
      { q: '«Basharning muqaddas, oliy huquqi» nima?', a: 'Tinch, erkin yashash huquqi.' },
      { q: 'Shoir nega «Umrimiz boqiy» deb xulosa qiladi?', a: 'Inson ezgu ishlari va avlodlari orqali abadiy yashaydi.' },
      { q: 'She’rda qaysi tarixiy voqealar tilga olinadi?', a: 'Reyxstag ustiga bayroq tikilishi va nemis generalining taslim bo‘lishi.' },
    ],
    odd: [
      { items: ['lahza', 'on', 'sekund', 'asr'], answer: 3, why: 'Asr — juda uzoq vaqt; qolganlari qisqa fursat nomlari.' },
      { items: ['mehnat', 'muhabbat', 'fursatni qadrlash', 'Gerostratning ishi'], answer: 3, why: 'Gerostratning ishi shoir qoralagan yo‘l.' },
      { items: ['kapalak umri', 'g‘uncha ochilishi', 'bir nafas', 'tog‘ cho‘qqisi'], answer: 3, why: 'Tog‘ cho‘qqisi qisqa vaqt timsoli emas.' },
    ],
    debate: [
      { claim: 'Mashhur bo‘lish uchun g‘ayrioddiy ish qilish kerak.', pro: 'Oddiy ishni hech kim eslamaydi.', con: 'Shoir aytganidek, ulug‘ binoga bir g‘isht qo‘yish ham umrni mazmunli qiladi.' },
      { claim: 'Telefon va ijtimoiy tarmoqlar yoshlarning vaqtini o‘g‘irlaydi.', pro: 'Soatlab maqsadsiz lenta aylantiriladi.', con: 'To‘g‘ri foydalanilsa, ular bilim va ijod manbai.' },
    ],
    creative: [
      { task: '1 daqiqa jim turing va shu lahzada sinfda nimalar sodir bo‘lganini 5 ta detal bilan aytib bering.', time: 90 },
      { task: '«Mening eng qimmatli 10 soniyam» — hayotingizdagi bir lahzani 3 gapda hikoya qiling.', time: 90 },
      { task: 'Vaqtni bir narsaga o‘xshating: «Vaqt — ... kabi, chunki ...». Eng o‘xshatishni sinf tanlasin.', time: 60 },
    ],
  },
];

/* --- 8-sinf Adabiyot: 12–23-darslar (darslik 2025, 53–107-betlar; BSB/CHSB kiritilmagan) --- */
const ADABIYOT_8_P2 = [
  /* ===================== 12 ===================== */
  {
    id: 'adab-oqkema-1',
    source: 'I chorak • 12-dars • 53–60-betlar',
    title: 'Chingiz Aytmatov. «Oq kema»: yaratilish tarixi',
    short: 'Yozuvchi hayoti, qissaning yaratilishi va bolaning ikki ertagi',
    lesson: [
      {
        title: 'Chingiz Aytmatov (1928–2008)',
        text: 'XX asr jahon adabiyotining iste’dodli vakili 1928-yili Qirg‘izistonning Talas vodiysidagi Shakar ovulida ziyolilar oilasida tug‘ilgan. Avval rus, keyin qirg‘iz maktabida o‘qigan.',
        table: {
          head: ['Yil', 'Voqea'],
          rows: [
            ['1948', 'Jambul zooveterinariya texnikumini tamomlagan'],
            ['1953', 'Qirg‘iziston qishloq xo‘jaligi institutini bitirgan'],
            ['keyin', 'Moskvadagi Oliy adabiyot kursida o‘qigan'],
            ['1970', '«Oq kema» qissasi e’lon qilingan'],
            ['2008, 10-iyun', 'Vafot etgan'],
          ],
        },
        note: 'Ovul — chorvachilik bilan shug‘ullaniladigan kichik qishloq. Yozuvchining asarlari 150 dan ortiq tilga tarjima qilingan; Toshkentda unga yodgorlik o‘rnatilgan.',
      },
      {
        title: 'Buvisining ertaklari',
        text: 'Aytmatov adabiyotga mehrini buvisiga bog‘laydi. Buvisi uning uchun ertak, doston va qadimiy qo‘shiqlarning bitmas-tuganmas xazinasi bo‘lgan, uni to‘y-hashamlarga olib borgan, o‘z tushlarini so‘zlab bergan.',
        rule: 'Aytmatov ijodiga xos xususiyat: real hayot bilan xalq afsonalari, ertak va mif bir asarda uyg‘unlashadi. Afsona qahramonning ichki dunyosini ochishga xizmat qiladi.',
        ruleLabel: 'Ijodiy uslub',
      },
      {
        title: 'Qissa qanday yaratilgan?',
        text: 'Asar hayotiy shaxs va voqealarga asoslanadi. Yozuvchi Issiqko‘l viloyatidagi Qarg‘ira yaylovlariga tosh haykallarni izlab boradi va Mo‘min ismli o‘rmonchi hamda uning yonidagi bolakay bilan tanishadi.',
        list: [
          'O‘rmonchi yozuvchi bilan qariyb ikki soat suhbatlashadi.',
          'Aytmatov «izlaganimni topdim» deb, haykallarni qidirishdan voz kechadi.',
          'Eshitganlari asosida «Oq kema» qissasini yozadi.',
          'Asar 1970-yili «Yangi olam» jurnalida chop etilgan; uning boshqa nomi — «Ertakdan so‘ng».',
        ],
        note: 'Qissani o‘zbek tiliga Asil Rashidov tarjima qilgan.',
      },
      {
        title: 'Bolaning ikki ertagi',
        text: 'Qissa shunday boshlanadi: bolaning ikki ertagi bor edi. Biri faqat o‘ziniki, uni hech kim bilmasdi; ikkinchisini bobosi aytib bergan. Keyin ikkalasi ham qolmadi.',
        table: {
          head: ['Ertak', 'Mazmuni'],
          rows: [
            ['Bolaning o‘z ertagi', 'Baliqqa aylanib, Issiqko‘lga suzib borish va oq kemadagi matros otasini topish'],
            ['Bobosining ertagi', 'Qirg‘izlarni o‘limdan qutqargan Shoxdor ona bug‘u haqidagi afsona'],
          ],
        },
        rule: 'Bosh qahramon — «bola». Muallif unga ism bermagan: u har qanday pokiza, mehrga tashna bolaning timsoli.',
        ruleLabel: 'E’tibor bering',
      },
      {
        title: 'Portfel va durbin',
        text: 'Bola yetti yoshga to‘lib, sakkizga qadam qo‘ygan. Bobosi Mo‘min ko‘chma do‘kondan unga qora dermantin portfel olib beradi. Bola quvonchidan qorovulxona hovlisini aylanib, hammaga portfelini ko‘rsatadi.',
        list: [
          'Bola tog‘dagi qorovulxonada bobosi bilan yashaydi; uni ota-onasi tashlab ketgan.',
          'Uning eng aziz narsasi — bobosining eski durbini.',
          'Qorovultog‘dan durbin bilan qarab, Issiqko‘lda oq kemani ko‘radi.',
          'U oq kemada otasi — issiqko‘llik matros — suzib yuribdi, deb ishonadi.',
        ],
      },
      {
        title: 'Qorovulxona ahli',
        table: {
          head: ['Obraz', 'Kim?'],
          rows: [
            ['Bola', 'Yetti yashar, ismi yo‘q, xayolparast, ko‘ngli toza'],
            ['Mo‘min bobo', 'Bolaning bobosi; mehribon, beozor, Bug‘u avlodidan ekanidan faxrlanadi'],
            ['O‘rozgul', 'Qorovulxona boshlig‘i, Mo‘minning kuyovi; zolim, qo‘pol, farzandsizligi uchun xotinini uradi'],
            ['Bekey xola', 'Mo‘minning qizi, O‘rozgulning xotini; farzandsiz, baxtsiz ayol'],
            ['Seydahmad', 'O‘rozgulning yordamchisi, loqayd odam'],
          ],
        },
        note: 'Mo‘min bobo nabirasi bexatar cho‘milsin deb, kun bo‘yi daryoda toshlardan ko‘lob yasaydi. Bu uning mehrini ko‘rsatuvchi muhim detal.',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          '«Oq kema» qissasi nima haqida bo‘lishi mumkin? Nega aynan oq rangli kema?',
          'Bolaning baliqqa aylanish orzusi bilan oq kema o‘rtasida qanday bog‘liqlik bor?',
          'Nega bola o‘z ertagini hech kimga aytmaydi?',
          'Muallif bosh qahramonga nega ism bermagan?',
        ],
      },
    ],
    pairs: [
      ['Chingiz Aytmatov', 'Qirg‘iz yozuvchisi'],
      ['Shakar ovuli', 'Yozuvchi tug‘ilgan joy'],
      ['«Ertakdan so‘ng»', 'Qissaning boshqa nomi'],
      ['Asil Rashidov', 'O‘zbek tiliga tarjimon'],
      ['Mo‘min', 'Bolaning bobosi'],
      ['O‘rozgul', 'Qorovulxona boshlig‘i'],
      ['Durbin', 'Bola oq kemani ko‘radigan narsa'],
      ['Portfel', 'Bobosi olib bergan sovg‘a'],
    ],
    quiz: [
      { q: 'Chingiz Aytmatov qaysi yili tug‘ilgan?', options: ['1928', '1903', '1956', '1900'], answer: 0 },
      { q: 'Aytmatovga ertak va dostonlarni kim so‘zlab bergan?', options: ['buvisi', 'otasi', 'o‘qituvchisi', 'akasi'], answer: 0 },
      { q: '«Oq kema» qachon e’lon qilingan?', options: ['1970', '1945', '1990', '2008'], answer: 0 },
      { q: 'Qissaning boshqa nomi qanday?', options: ['«Ertakdan so‘ng»', '«Issiqko‘l»', '«Ona bug‘u»', '«Bola»'], answer: 0 },
      { q: 'Bola oq kemada kim bor deb o‘ylaydi?', options: ['otasi', 'onasi', 'bobosi', 'Seydahmad'], answer: 0 },
      { q: 'Bolaning orzusi nima edi?', options: ['baliqqa aylanib suzib ketish', 'shaharga ketish', 'ovchi bo‘lish', 'qush bo‘lib uchish'], answer: 0 },
      { q: 'Bosh qahramonning ismi nima?', options: ['ismi yo‘q', 'Mo‘min', 'Seydahmad', 'Bo‘ribek'], answer: 0 },
      { q: 'Asar qaysi ko‘l bo‘yida kechadi?', options: ['Issiqko‘l', 'Orol', 'Baykal', 'Sariqamish'], answer: 0 },
    ],
    sort: {
      categories: ['Real hayot', 'Ertak va xayol'],
      items: [
        { text: 'portfel sotib olish', cat: 0 }, { text: 'baliqqa aylanish', cat: 1 },
        { text: 'qorovulxona', cat: 0 }, { text: 'Shoxdor ona bug‘u', cat: 1 },
        { text: 'O‘rozgulning zulmi', cat: 0 }, { text: 'oq kemadagi matros ota', cat: 1 },
        { text: 'ko‘chma do‘kon', cat: 0 }, { text: 'sehrli beshik', cat: 1 },
      ],
    },
    qa: [
      { q: '«Oq kema» qanday hayotiy voqeaga asoslangan?', a: 'Yozuvchi Qarg‘ira yaylovida Mo‘min ismli o‘rmonchi va bolakay bilan tanishgan.' },
      { q: 'Bolaning ikki ertagi qaysilar?', a: 'Baliqqa aylanib oq kemaga suzish haqidagi o‘z ertagi va bobosining Shoxdor ona bug‘u haqidagi ertagi.' },
      { q: 'Aytmatov uslubining asosiy xususiyati nima?', a: 'Real hayot bilan afsona, ertak va mifning uyg‘unlashuvi.' },
      { q: 'Mo‘min bobo nabirasi uchun qanday g‘amxo‘rlik qiladi?', a: 'Portfel oladi, u bexatar cho‘milsin deb daryoda toshlardan ko‘lob yasaydi.' },
      { q: 'Nima uchun bola oq kemada otasi bor deb ishonadi?', a: 'Otasi issiqko‘llik matros ekanini bilgan va shunday bo‘lishini juda istagan.' },
    ],
    sequences: [
      {
        title: 'Qissa boshlanishini tartib bilan joylang',
        items: [
          'Ko‘chma do‘kon tog‘dan tushib keladi',
          'Bobosi bolaga portfel sotib oladi',
          'Bola portfelini hammaga ko‘rsatib chiqadi',
          'Bola Qorovultog‘ga chiqib durbinga qaraydi',
          'Issiqko‘lda oq kema paydo bo‘ladi',
          'Bola baliqqa aylanib suzib ketishni xayol qiladi',
        ],
      },
    ],
    odd: [
      { items: ['Mo‘min', 'O‘rozgul', 'Seydahmad', 'Ravshan'], answer: 3, why: 'Ravshan — doston qahramoni; qolganlari «Oq kema» obrazlari.' },
      { items: ['durbin', 'portfel', 'oq kema', 'sehrli uzuk'], answer: 3, why: 'Sehrli uzuk «Ravshan» dostonida; qolganlari «Oq kema»dagi detallar.' },
      { items: ['«Oq kema»', '«Jamila»', '«Alvido, Gulsari!»', '«Shum bola»'], answer: 3, why: '«Shum bola» — G‘afur G‘ulom asari; qolganlari Aytmatovniki.' },
    ],
    debate: [
      { claim: 'Muallif bosh qahramonga ism bermay to‘g‘ri qilgan.', pro: 'Bola har qanday pokiza bolaning timsoliga aylanadi.', con: 'Ismsiz qahramon o‘quvchiga begona, yaqin bo‘lmaydi.' },
      { claim: 'Bolaning xayolparastligi uni hayotdan uzib qo‘yadi.', pro: 'U real muammolarni ko‘rmaydi, faqat orzu bilan yashaydi.', con: 'Xayol — uning yolg‘izlikdan qutulish, umid qilish yo‘li.' },
    ],
    creative: [
      { task: 'Bola durbin bilan qarab oq kemada nimalarni ko‘rishini 4 ta detal bilan tasvirlang.', time: 90 },
      { task: 'Bolaga ism tanlang: qaysi ism unga mos keladi va nima uchun?', time: 60 },
      { task: 'Bola portfelini hammaga ko‘rsatib yurgan sahnani 20 soniyada jonlantirib bering.', time: 90 },
    ],
  },

  /* ===================== 13 ===================== */
  {
    id: 'adab-oqkema-2',
    source: 'I chorak • 13-dars • 61–68-betlar',
    title: '«Oq kema»: Shoxdor ona bug‘u afsonasi',
    short: 'Bobosining ertagi: Enasoy qirg‘izlari, ona bug‘u va Bug‘uboy avlodi',
    lesson: [
      {
        title: 'Bola va oq kema',
        text: 'Bola ota-onasini hech eslay olmaydi. Otasi Issiqko‘lda matros, onasi otasidan ajrashgach, o‘g‘lini boboga qoldirib, uzoq shaharga ketgan. Bola oq kemani ko‘rganda yuragi gupurib ketadi.',
        rule: 'Oq kema — bolaning orzusi, mehrga, ota diydoriga intilishi, pokiza va olis dunyo timsoli.',
        ruleLabel: 'Ramz',
      },
      {
        title: 'Afsona boshlanishi: Enasoy bo‘yida',
        text: 'Qadim zamonda qirg‘iz qabilasi Enasoy daryosi bo‘yida yashagan. Bir kuni qonxo‘r dushman bostirib kelib, butun qabilani qirib tashlaydi.',
        list: [
          'Faqat ikki bola — o‘g‘il va qiz omon qoladi: ular o‘sha paytda o‘rmonda bo‘lgan.',
          'Dushman xoni ularni yo‘q qilishni Cho‘tir Baymoq kampirga buyuradi.',
          'Kampir bolalarni Enasoy qirg‘og‘iga olib boradi.',
        ],
      },
      {
        title: 'Shoxdor ona bug‘u',
        text: 'Shu payt oppoq Shoxdor ona bug‘u paydo bo‘ladi va bolalarni unga berishni so‘raydi. Kampir masxara qiladi: «Bular odam bolalari, katta bo‘lib, sening bolalaringni o‘ldirishadi.» Ona bug‘u baribir ularni o‘z bolasidek asrashini aytadi.',
        rule: 'Ona bug‘u: «Endi men sizlarning onalaringman, sizlar esa mening bolalarimsiz.» U bolalarni uzoq yo‘l bosib Issiqko‘lga olib keladi.',
        ruleLabel: 'Afsonaning yuragi',
      },
      {
        title: 'Bug‘u avlodi va sehrli beshik',
        text: 'Bolalar ulg‘ayib, turmush quradi. Farzandlari bo‘lmaganda Shoxdor ona bug‘u shoxlarida oppoq qayindan yasalgan, kumush qo‘ng‘iroqchali beshik keltiradi. Shundan keyin ular ko‘payib, Bug‘u avlodi paydo bo‘ladi.',
        list: [
          'Bug‘u avlodi ona bug‘uni muqaddas sanagan, bug‘ularga hech kim tegmagan.',
          'Mo‘min bobo shu avloddan ekani bilan g‘oyatda faxrlanadi.',
          'Bola O‘rozgul bilan Bekey xolaga ham ona bug‘u beshik keltirishini orzu qiladi.',
        ],
      },
      {
        title: 'Xiyonat va qirg‘in',
        text: 'Vaqt o‘tib, boy Bug‘uboyning dafn marosimida qabrga bug‘u shoxlarini qo‘yish rasm bo‘ladi. Bug‘u shoxlari bilan savdo qilish odat tusiga kiradi, ba’zilar buni hunarga aylantiradi.',
        list: [
          'Issiqko‘l o‘rmonlarida bug‘ularga qirg‘in keladi.',
          'Ovchilar tozilar bilan haydab, pistirmadan otishadi, garov bog‘lashadi.',
          'Shoxdor ona bug‘u odamlardan qattiq ranjiydi.',
          'U so‘nggi bolalarini boshqa tog‘larga olib ketib, bu yerlarga qaytmaslikka ahd qiladi.',
        ],
        note: 'Savol: insoniyatning tabiatga shafqatsiz munosabatini qanday izohlaysiz?',
      },
      {
        title: 'Afsonaning ma’nosi',
        table: {
          head: ['Afsonadagi voqea', 'Asardagi ma’nosi'],
          rows: [
            ['Ona bug‘u yetimlarni asraydi', 'Mehr, onalik, tabiatning insonga saxovati'],
            ['Beshik keltirishi', 'Hayot davomiyligi, avlodlar baraka topishi'],
            ['Odamlar bug‘ularni qiradi', 'Noshukurlik, ota-bobolar ahdini unutish'],
            ['Ona bug‘u ketib qoladi', 'Ezgulik o‘zini qadrlamagan joyni tark etadi'],
          ],
        },
        rule: 'Aytmatov afsona orqali hozirgi odamlarning tabiatga, ajdodlar xotirasiga munosabatini sinovdan o‘tkazadi.',
        ruleLabel: 'Xulosa',
      },
      {
        title: 'Muhokama',
        list: [
          'Bobosi nega bolaga aynan shu ertakni aytib beradi?',
          'Cho‘tir Baymoq kampir qanday obraz? Uning so‘zlari qanday ro‘yobga chiqdi?',
          'Bug‘uboy avlodlarining yovuzlik qilishi sababini qanday izohlaysiz?',
          'Afsonadagi qaysi voqea bugungi hayotga o‘xshaydi?',
        ],
      },
    ],
    pairs: [
      ['Enasoy', 'Qirg‘izlar avval yashagan daryo'],
      ['Cho‘tir Baymoq', 'Bolalarni o‘ldirishi kerak bo‘lgan kampir'],
      ['Shoxdor ona bug‘u', 'Yetimlarni asragan ona'],
      ['Beshik', 'Ona bug‘u shoxida keltirgan sovg‘a'],
      ['Bug‘u avlodi', 'Mo‘min bobo mansub urug‘'],
      ['Bug‘uboy', 'Qabriga shox qo‘yilgan boy'],
      ['Oq kema', 'Bolaning orzusi timsoli'],
    ],
    quiz: [
      { q: 'Qirg‘izlar qadimda qaysi daryo bo‘yida yashagan?', options: ['Enasoy', 'Amudaryo', 'Volga', 'Norin'], answer: 0 },
      { q: 'Qirg‘indan nechta bola omon qoladi?', options: ['ikki', 'bir', 'uch', 'yetti'], answer: 0 },
      { q: 'Bolalarni o‘ldirish kimga topshiriladi?', options: ['Cho‘tir Baymoq kampirga', 'O‘rozgulga', 'ovchilarga', 'xon o‘g‘liga'], answer: 0 },
      { q: 'Ona bug‘u bolalarni qayerga olib keladi?', options: ['Issiqko‘lga', 'Enasoyga', 'Talasga', 'Olatovga'], answer: 0 },
      { q: 'Ona bug‘u shoxlarida nima keltiradi?', options: ['beshik', 'non', 'qilich', 'oltin'], answer: 0 },
      { q: 'Bug‘ularga qirg‘in nima sababdan boshlanadi?', options: ['shoxlari bilan savdo qilish', 'ochlik', 'urush', 'kasallik'], answer: 0 },
      { q: 'Ona bug‘u oxirida nima qiladi?', options: ['boshqa tog‘larga ketib qoladi', 'odamlardan qasos oladi', 'o‘ladi', 'qaytib keladi'], answer: 0 },
    ],
    sort: {
      categories: ['Ezgulik', 'Yovuzlik'],
      items: [
        { text: 'yetimlarni asrash', cat: 0 }, { text: 'qabilani qirish', cat: 1 },
        { text: 'beshik keltirish', cat: 0 }, { text: 'shox bilan savdo', cat: 1 },
        { text: 'bug‘uni muqaddas sanash', cat: 0 }, { text: 'garov bog‘lab otish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Cho‘tir Baymoq kampir ona bug‘uni qanday ogohlantiradi?', a: 'Odam bolalari katta bo‘lib, sening bolalaringni o‘ldirishadi, deydi.' },
      { q: 'Bug‘u avlodi qanday paydo bo‘lgan?', a: 'Ona bug‘u yetimlarga beshik keltirgach, ularning farzandlari ko‘payib, Bug‘u avlodi bo‘lgan.' },
      { q: 'Nega Shoxdor ona bug‘u Issiqko‘lni tark etdi?', a: 'Odamlar uning avlodini shox uchun qirgani, unga xiyonat qilgani uchun.' },
      { q: 'Oq kema nimaning ramzi?', a: 'Bolaning orzusi, mehr va ota diydoriga intilishi, pokiza dunyo.' },
      { q: 'Afsonaning asosiy g‘oyasi nima?', a: 'Ezgulikka noshukurlik qilish va tabiatga shafqatsizlik insonni baxtsiz qiladi.' },
    ],
    sequences: [
      {
        title: 'Afsona voqealarini tartib bilan joylang',
        items: [
          'Dushman Enasoy qirg‘izlarini qirib tashlaydi',
          'Cho‘tir Baymoq bolalarni daryo bo‘yiga olib boradi',
          'Shoxdor ona bug‘u bolalarni so‘rab oladi',
          'Ona bug‘u ularni Issiqko‘lga olib keladi',
          'Ona bug‘u shoxlarida beshik keltiradi',
          'Odamlar bug‘ularni shox uchun qira boshlaydi',
          'Ona bug‘u Issiqko‘lni tark etadi',
        ],
      },
    ],
    odd: [
      { items: ['Enasoy', 'Issiqko‘l', 'Qorovultog‘', 'Shirvon'], answer: 3, why: 'Shirvon — «Ravshan» dostonidagi joy.' },
      { items: ['beshik', 'qo‘ng‘iroqcha', 'oq qayin', 'zanjir'], answer: 3, why: 'Qolganlari sehrli beshik tasviriga oid.' },
      { items: ['Shoxdor ona bug‘u', 'Cho‘tir Baymoq', 'Bug‘uboy', 'Tulki'], answer: 3, why: 'Tulki — «Kichkina shahzoda» obrazi.' },
    ],
    debate: [
      { claim: 'Cho‘tir Baymoq kampir haq bo‘lib chiqdi: odamlar oxir-oqibat bug‘ularni qirdi.', pro: 'Uning bashorati to‘liq ro‘yobga chiqdi.', con: 'Hamma odamlar emas — Mo‘min kabi ahdga sodiqlar ham bor edi.' },
      { claim: 'Afsona bolani yanada baxtsiz qildi.', pro: 'U ertakka ishonib, hayotdagi yovuzlikka tayyor bo‘lmadi.', con: 'Afsona unga ezgulikka ishonch va ma’naviy kuch berdi.' },
    ],
    creative: [
      { task: 'Ona bug‘u Issiqko‘l bilan vidolashayotganda odamlarga nima degan bo‘lardi? 2 gapda ayting.', time: 90 },
      { task: 'Bugungi kunda «Shoxdor ona bug‘u»ning o‘rnida qaysi hayvon yoki tabiat ne’mati bo‘lishi mumkin? Asoslang.', time: 90 },
      { task: 'Sehrli beshikni doskaga chizing va unga uchta ramziy belgi qo‘shing.', time: 120 },
    ],
  },

  /* ===================== 14 ===================== */
  {
    id: 'adab-oqkema-3',
    source: 'I chorak • 14-dars • 69–77-betlar',
    title: '«Oq kema»: muhokama va fojiaviy yakun',
    short: 'Bug‘ularning qaytishi, O‘rozgul zulmi va bolaning so‘nggi qarori',
    lesson: [
      {
        title: 'Bug‘ular qaytdi',
        text: 'Bir kuni o‘rmonda bug‘ular paydo bo‘ladi. Bola ular orasida Shoxdor ona bug‘uni ko‘rgandek bo‘ladi va xayolan u bilan gaplashib, O‘rozgul bilan Bekey xolaga beshik keltirishini iltijo qiladi.',
        note: 'Bolaning quvonchi ertak haqiqatga aylanayotgandek tuyuladi — shuning uchun keyingi voqea uning uchun ayniqsa dahshatli bo‘ladi.',
      },
      {
        title: 'Mo‘min boboning majburiyati',
        text: 'O‘rozgul zug‘umi va baxtsiz qizining iltijosi tufayli Mo‘min chol o‘z qo‘li bilan oq bug‘uni otishga majbur bo‘ladi. Aslida u Bug‘u avlodidan, ona bug‘uni muqaddas sanaydi.',
        rule: 'Mo‘minning fojiasi: u yaxshi odam, ammo zulmga qarshi tura olmaydi. Qizining taqdiri uchun o‘z e’tiqodidan kechadi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Hovlidagi dahshat',
        text: 'Bola hovlida yangi so‘yilgan go‘sht va devor tagida shoxli bug‘u kallasini ko‘radi. Mast O‘rozgul bolta bilan kallani maydalab, shoxlarini yulib oladi — o‘sha beshik keltirishi kerak bo‘lgan shoxlarni.',
        list: [
          'O‘rozgul bolaga buyrakni uzatib «kabob qil» deb buyuradi.',
          'Bola o‘z ko‘zlariga ishonmaydi, qochishni istaydi, lekin oyoqlari itoat etmaydi.',
          'Mo‘min bobo esa mast holda, yuzini yerga bosib yotadi.',
        ],
      },
      {
        title: 'Bolaning so‘nggi qarori',
        text: 'Ko‘ngli behuzur bo‘lgan bola bobosiga «Men baliqqa aylanaman, suzib ketaman» deydi va daryoga kiradi. Muallif uni ayanchli xitob bilan kuzatadi: sen hech qachon baliqqa aylana olmaysan va oq kemani ko‘rolmaysan...',
        rule: 'Yechim fojiaviy: pokiza bola yovuzlik va xiyonatni ko‘tara olmay, o‘z ertagiga — daryoga ketadi.',
        ruleLabel: 'Yechim',
      },
      {
        title: 'Ramzlar tizimi',
        table: {
          head: ['Ramz', 'Ma’nosi'],
          rows: [
            ['Oq kema', 'Orzu, mehr, pokiza va olis dunyo'],
            ['Shoxdor ona bug‘u', 'Ona tabiat, ezgulik, ajdodlar xotirasi'],
            ['Baliq', 'Erkinlik, yovuz dunyodan qochish'],
            ['Durbin', 'Bolaning dunyoga orzu orqali qarashi'],
            ['Shoxlarning yulib olinishi', 'Ezgulik va e’tiqodning toptalishi'],
          ],
        },
      },
      {
        title: 'Muammolar jadvali',
        table: {
          head: ['Muammo', 'Sabab', 'Oqibat', 'Yechim'],
          rows: [
            ['Bolaning yolg‘izligi', 'Atrofidagi odamlar bilan til topisha olmadi', 'Bolaning o‘limiga sabab bo‘ldi', 'Bolani ezgulikka ishontirish, unga mehr berish'],
            ['Tabiatga shafqatsizlik', 'Boylik va shon-shuhratga hirs', 'Bug‘ular yo‘qoldi', 'Tabiatni asrash, ajdodlar ahdiga sodiqlik'],
            ['Zulm va loqaydlik', 'O‘rozgulning hukmronligi, boshqalarning qo‘rquvi', 'Mo‘min e’tiqodidan kechdi', 'Haqiqat uchun birga turish'],
          ],
        },
      },
      {
        title: 'Muhokama qilamiz',
        list: [
          '«Oq kema»da Aytmatov uslubiga xos qanday xususiyatlarni kuzatdingiz?',
          'Tabiat tasviri aks etgan o‘rinlar asar g‘oyasini ochishda qanday ahamiyatga ega?',
          'Oq kema va Shoxdor ona bug‘u obrazlariga qanday ramziy ma’nolar yuklangan?',
          'Mo‘min boboni ayblash mumkinmi?',
        ],
      },
    ],
    pairs: [
      ['O‘rozgul', 'Bug‘u kallasini maydalagan zolim'],
      ['Mo‘min', 'Majburan bug‘uni otgan bobo'],
      ['Baliq', 'Erkinlik va qochish ramzi'],
      ['Shoxlar', 'Beshik keltirishi kerak edi'],
      ['Bekey', 'Farzandsiz, baxtsiz ayol'],
      ['Durbin', 'Orzu orqali qarash'],
      ['Fojiaviy yechim', 'Bola daryoga ketadi'],
    ],
    quiz: [
      { q: 'Bug‘uni kim otadi?', options: ['Mo‘min bobo', 'O‘rozgul', 'Seydahmad', 'bola'], answer: 0 },
      { q: 'Mo‘min nega bug‘uni otishga majbur bo‘ladi?', options: ['O‘rozgul zug‘umi va qizining iltijosi', 'ochlik', 'o‘z xohishi', 'ov musobaqasi'], answer: 0 },
      { q: 'Bug‘u kallasini bolta bilan kim maydalaydi?', options: ['O‘rozgul', 'Mo‘min', 'Bekey', 'Seydahmad'], answer: 0 },
      { q: 'O‘rozgul bolaga nima uzatadi?', options: ['buyrak', 'shox', 'pichoq', 'non'], answer: 0 },
      { q: 'Bola oxirida bobosiga nima deydi?', options: ['Baliqqa aylanaman', 'Uyga ketaman', 'Seni kechiraman', 'Shaharga ketaman'], answer: 0 },
      { q: 'Qissaning yechimi qanday?', options: ['fojiaviy', 'quvonchli', 'kulgili', 'ochiq qolgan to‘y'], answer: 0 },
      { q: 'Shoxdor ona bug‘u nimaning ramzi?', options: ['ona tabiat va ezgulik', 'kuch va hokimiyat', 'boylik', 'qo‘rquv'], answer: 0 },
    ],
    sort: {
      categories: ['Mehr va ezgulik', 'Zulm va loqaydlik'],
      items: [
        { text: 'bolaning ona bug‘uga iltijosi', cat: 0 }, { text: 'O‘rozgulning boltasi', cat: 1 },
        { text: 'Mo‘minning ko‘lob yasashi', cat: 0 }, { text: 'Seydahmadning kulgisi', cat: 1 },
        { text: 'ona bug‘u afsonasi', cat: 0 }, { text: 'shoxlarni yulib olish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nima uchun bolaga bu voqea ayniqsa og‘ir botdi?', a: 'U bug‘ularni ertakdagi muqaddas ona bug‘u deb bilgan va undan beshik so‘ragan edi.' },
      { q: 'Mo‘min boboning fojiasi nimada?', a: 'Yaxshi odam bo‘la turib, zulmga qarshi tura olmay, o‘z e’tiqodidan kechdi.' },
      { q: 'Baliq obrazi nimani ifodalaydi?', a: 'Erkinlikni, yovuz dunyodan qochishni.' },
      { q: 'Bolaning yolg‘izligi muammosining yechimi nima bo‘lishi mumkin edi?', a: 'Unga mehr berish, ezgulikka ishontirish, atrofdagilarning befarq bo‘lmasligi.' },
      { q: 'Asardagi tabiat tasviri qanday vazifa bajaradi?', a: 'Bolaning ruhiyatini ochadi, ezgulik va go‘zallikni yovuzlikka qarama-qarshi qo‘yadi.' },
    ],
    sequences: [
      {
        title: 'Yakuniy voqealarni tartib bilan joylang',
        items: [
          'O‘rmonda bug‘ular paydo bo‘ladi',
          'Bola ona bug‘udan beshik so‘raydi',
          'Mo‘min bobo majburan bug‘uni otadi',
          'Bola hovlida bug‘u kallasini ko‘radi',
          'O‘rozgul shoxlarni yulib oladi',
          'Bola daryoga kirib ketadi',
        ],
      },
    ],
    odd: [
      { items: ['oq kema', 'ona bug‘u', 'baliq', 'portfel'], answer: 3, why: 'Portfel oddiy detal; qolganlari asardagi asosiy ramzlar.' },
      { items: ['O‘rozgul', 'zulm', 'bolta', 'beshik'], answer: 3, why: 'Beshik — ezgulik ramzi; qolganlari zulmga oid.' },
      { items: ['ekspozitsiya', 'tugun', 'kulminatsiya', 'radif'], answer: 3, why: 'Radif — she’riyat atamasi; qolganlari syujet elementlari.' },
    ],
    debate: [
      { claim: 'Mo‘min boboni ayblab bo‘lmaydi — u majbur edi.', pro: 'O‘rozgul zug‘umi va qizining taqdiri uni majburladi.', con: 'U o‘z e’tiqodi va nabirasining ishonchiga xiyonat qildi.' },
      { claim: 'Bolaning o‘limida eng katta aybdor — O‘rozgul.', pro: 'Uning zulmi barcha falokatga sabab bo‘ldi.', con: 'Loqayd kattalar — hammasi aybdor, chunki hech kim bolani himoya qilmadi.' },
      { claim: 'Aytmatov asarni fojiali tugatmasligi kerak edi.', pro: 'Bolalar umidli yakunni ko‘rishi kerak.', con: 'Fojia o‘quvchini larzaga solib, yovuzlikka qarshi uyg‘otadi.' },
    ],
    creative: [
      { task: 'Qissaga boshqa yakun yozing: kim bolaning yonida turishi mumkin edi? 3 gapda ayting.', time: 120 },
      { task: 'Bola oq kemadagi otasiga so‘nggi xat yozgan bo‘lsa, unda nima bo‘lardi? 2 gap.', time: 90 },
      { task: 'Asardagi bir ramzni (kema, bug‘u, baliq) tanlab, uni bir so‘z bilan ifodalang va sababini ayting.', time: 60 },
    ],
  },

  /* ===================== 15 ===================== */
  {
    id: 'adab-syujet',
    source: 'I chorak • 15-dars • 77–78-betlar',
    title: 'Nazariy ma’lumot. Syujet va uning elementlari',
    short: 'Ekspozitsiya, tugun, voqealar rivoji, kulminatsiya, yechim',
    lesson: [
      {
        title: 'Syujet nima?',
        rule: 'Syujet — badiiy asar mazmunini tashkil etadigan, qahramonlarning xatti-harakatlaridan tarkib topuvchi voqealar tizimi. U voqealarning ketma-ketligi, rivoji va o‘zaro bog‘liqligini tashkil etuvchi eng muhim element.',
        ruleLabel: 'Ta’rif',
        text: 'Badiiy asar syujeti beshta elementdan tarkib topadi:',
        list: ['Ekspozitsiya', 'Tugun', 'Voqealar rivoji', 'Kulminatsiya', 'Yechim'],
      },
      {
        title: 'Ekspozitsiya',
        text: 'Syujetning boshlanish qismi. Unda muallif voqealar sodir bo‘ladigan joy, zamon va qahramonlar haqida ma’lumot beradi.',
        note: 'Misol: G‘afur G‘ulomning «Shum bola» qissasida bozor, rastalar, Ilhom samovarchining choyxonasi, grammofonda aytilayotgan ashulalar tasvirlanadi — bu joy va ijtimoiy-madaniy muhit haqida ma’lumot.',
      },
      {
        title: 'Tugun',
        text: 'Asar voqealari boshlanishiga sabab bo‘lgan muammo, ziddiyat.',
        note: 'Misol: Abdulla Qahhorning «O‘g‘ri» hikoyasida kampir tongda ho‘kiz yo‘qolganini ko‘radi. Ho‘kizni kim, qachon o‘g‘irlagani noma’lum — keyingi barcha voqealar shu muammoning yechimiga qaratiladi.',
      },
      {
        title: 'Voqealar rivoji va kulminatsiya',
        table: {
          head: ['Element', 'Mohiyati', '«O‘g‘ri» hikoyasidan'],
          rows: [
            ['Voqealar rivoji', 'Syujet voqealarining bosqichma-bosqich rivojlanishi', 'Qobil boboning ho‘kizni izlashi, ellikboshi va amin bilan uchrashuvlari'],
            ['Kulminatsiya', 'Voqealar rivojining eng yuqori nuqtasi', 'Qobil bobo va amin o‘rtasidagi suhbat'],
          ],
        },
        note: 'A. Qodiriyning «Mehrobdan chayon» romanida kulminatsiya — Anvarning xon bilan to‘qnashuvi.',
      },
      {
        title: 'Yechim',
        text: 'Syujet voqealari rivojining yakuni. Qahramonlar hayotidagi muammolar, ziddiyatlar o‘z yechimini topadi.',
        note: 'Misol: Qamchibek Kenjaning «Baliq ovi» hikoyasida Komilning o‘limi — asar yechimi.',
      },
      {
        title: '«Oq kema» syujeti',
        table: {
          head: ['Element', '«Oq kema» qissasidan'],
          rows: [
            ['Ekspozitsiya', 'Tog‘dagi qorovulxona, bola, Mo‘min bobo, O‘rozgul; portfel va durbin'],
            ['Tugun', 'Bolaning yolg‘izligi va O‘rozgulning zulmi; bug‘ularning qaytib kelishi'],
            ['Voqealar rivoji', 'Bobosining afsonasi, bolaning ona bug‘uga iltijosi, O‘rozgulning bug‘u ovlashni talab qilishi'],
            ['Kulminatsiya', 'Bola hovlida bug‘u kallasini ko‘radi, O‘rozgul shoxlarni yulib oladi'],
            ['Yechim', 'Bola baliqqa aylanaman deb daryoga kiradi'],
          ],
        },
      },
      {
        title: 'Syujet elementlarini qanday topamiz?',
        list: [
          'Asar qayerda, qachon, kimlar bilan boshlanadi? — ekspozitsiya.',
          'Qanday muammo voqealarni harakatga keltiradi? — tugun.',
          'Muammo qanday kuchayib boradi? — voqealar rivoji.',
          'Qaysi lahzada keskinlik eng yuqori? — kulminatsiya.',
          'Muammo qanday hal bo‘ladi? — yechim.',
        ],
      },
    ],
    pairs: [
      ['Syujet', 'Voqealar tizimi'],
      ['Ekspozitsiya', 'Joy, zamon, qahramonlar haqida ma’lumot'],
      ['Tugun', 'Voqealarni boshlovchi muammo'],
      ['Voqealar rivoji', 'Bosqichma-bosqich rivojlanish'],
      ['Kulminatsiya', 'Eng yuqori nuqta'],
      ['Yechim', 'Voqealar yakuni'],
      ['Ho‘kizning yo‘qolishi', '«O‘g‘ri»dagi tugun'],
    ],
    quiz: [
      { q: 'Syujetning boshlanish qismi qanday ataladi?', options: ['ekspozitsiya', 'tugun', 'yechim', 'kulminatsiya'], answer: 0 },
      { q: 'Voqealar rivojining eng yuqori nuqtasi?', options: ['kulminatsiya', 'ekspozitsiya', 'tugun', 'prolog'], answer: 0 },
      { q: '«O‘g‘ri» hikoyasidagi tugun nima?', options: ['ho‘kizning yo‘qolishi', 'amin bilan suhbat', 'kampirning xamir qilishi', 'ellikboshi'], answer: 0 },
      { q: '«Baliq ovi» hikoyasida yechim nima?', options: ['Komilning o‘limi', 'baliq tutish', 'safarga chiqish', 'yarashish'], answer: 0 },
      { q: '«Oq kema»da kulminatsiya qaysi lahza?', options: ['bola bug‘u kallasini ko‘radi', 'portfel olinadi', 'oq kemani ko‘radi', 'ertak aytiladi'], answer: 0 },
      { q: 'Syujet nechta elementdan iborat?', options: ['5', '3', '4', '7'], answer: 0 },
      { q: '«Mehrobdan chayon»da kulminatsiya?', options: ['Anvarning xon bilan to‘qnashuvi', 'Anvarning tug‘ilishi', 'Ra’noning to‘yi', 'Solih maxdumning maktabi'], answer: 0 },
    ],
    sort: {
      categories: ['Ekspozitsiya', 'Yechim'],
      items: [
        { text: 'qorovulxona va uning ahli', cat: 0 }, { text: 'bola daryoga kiradi', cat: 1 },
        { text: 'bozor va choyxona tasviri', cat: 0 }, { text: 'Komilning o‘limi', cat: 1 },
        { text: 'Chambil eli, Go‘ro‘g‘libek', cat: 0 }, { text: 'Ravshan Zulxumorga uylanadi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Syujetga ta’rif bering.', a: 'Qahramonlarning xatti-harakatlaridan tarkib topgan, asar mazmunini tashkil etuvchi voqealar tizimi.' },
      { q: 'Ekspozitsiyada qanday ma’lumot beriladi?', a: 'Voqealar sodir bo‘ladigan joy, zamon va qahramonlar haqida.' },
      { q: 'Tugun bilan kulminatsiyaning farqi nima?', a: 'Tugun — muammoning boshlanishi, kulminatsiya — keskinlikning eng yuqori nuqtasi.' },
      { q: '«Ravshan» dostonining tugunini ayting.', a: 'Avazxonning sovchini qaytarishi va Ravshanning Zulxumorni uzukda ko‘rishi.' },
      { q: '«Ravshan» dostonining kulminatsiyasini ayting.', a: 'Ravshanning dor ostiga olib kelinishi va Hasanxonning jangga kirishi.' },
    ],
    sequences: [
      {
        title: 'Syujet elementlarini tartib bilan joylang',
        items: ['Ekspozitsiya', 'Tugun', 'Voqealar rivoji', 'Kulminatsiya', 'Yechim'],
      },
      {
        title: '«O‘g‘ri» hikoyasi syujeti',
        items: [
          'Kampir tongda ho‘kiz yo‘qolganini ko‘radi',
          'Qobil bobo ellikboshiga boradi',
          'Qobil bobo amin bilan uchrashadi',
          'Amin bilan suhbat — eng keskin lahza',
        ],
      },
    ],
    odd: [
      { items: ['ekspozitsiya', 'tugun', 'yechim', 'qofiya'], answer: 3, why: 'Qofiya — she’riy atama; qolganlari syujet elementlari.' },
      { items: ['joy', 'zamon', 'qahramonlar', 'yakun'], answer: 3, why: 'Joy, zamon, qahramonlar — ekspozitsiyada; yakun — yechimda.' },
      { items: ['«O‘g‘ri»', '«Baliq ovi»', '«Oq kema»', '«Sog‘inish»'], answer: 3, why: '«Sog‘inish» — lirik she’r, unda syujet yo‘q.' },
    ],
    debate: [
      { claim: 'Har qanday asarda beshta syujet elementi albatta bo‘lishi shart.', pro: 'Syujet to‘liq bo‘lmasa, voqea tushunarsiz bo‘ladi.', con: 'Lirik she’rda syujet yo‘q; ba’zi asarlar ekspozitsiyasiz, darhol tugundan boshlanadi.' },
      { claim: 'Kulminatsiya — asarning eng muhim qismi.', pro: 'Butun asar shu nuqtaga qarab quriladi.', con: 'Yechimsiz kulminatsiya ma’nosiz; har bir element muhim.' },
    ],
    creative: [
      { task: 'Sinfingiz hayotidan qisqa hikoya uchun tugun o‘ylab toping (bir gap).', time: 60 },
      { task: 'Ertakni 5 gapda aytib bering — har bir gap bitta syujet elementi bo‘lsin.', time: 120 },
      { task: '«Oq kema»ga yangi kulminatsiya o‘ylab toping: qaysi lahzada hamma narsa o‘zgarishi mumkin edi?', time: 90 },
    ],
  },

  /* ===================== 16 ===================== */
  {
    id: 'adab-lab-1',
    source: 'I chorak • 16-dars • 79-bet',
    title: 'Adabiy laboratoriya: audiokitob tayyorlaymiz',
    short: 'Guruhlarda asarning audionusxasini yaratish va taqdimot',
    lesson: [
      {
        title: 'Audiokitob nima?',
        rule: 'Audiokitob (audiomatn) — audio tashuvchi vositalar (CD disk, telefon xotirasi, internetdagi audiofayllar)ga yozilgan har qanday badiiy yoki badiiy bo‘lmagan asar.',
        ruleLabel: 'Ta’rif',
        text: 'So‘nggi yillarda butun dunyoda audiokitoblar tobora ommalashmoqda.',
      },
      {
        title: 'Audiokitobning foydasi',
        list: [
          'Vaqtni tejaydi: yo‘lda, ish paytida tinglash mumkin.',
          'Ko‘zi ojiz va zaif ko‘ruvchilar uchun mutolaa imkoniyati beradi.',
          'Ifodali o‘qish va talaffuzni o‘rgatadi.',
          'Asar qahramonlarini ovoz orqali «jonlantiradi».',
        ],
      },
      {
        title: 'Laboratoriya topshirig‘i',
        text: 'Guruhlarga bo‘lining. Adabiyot darsida o‘tilgan yoki mustaqil o‘qigan asarlaringizdan birining audionusxasini yarating.',
        table: {
          head: ['Rol', 'Vazifasi'],
          rows: [
            ['Muallif ovozi', 'Hikoyachi matnini o‘qiydi'],
            ['Qahramonlar', 'Har bir obrazning ovozini beradi'],
            ['Ovoz rejissyori', 'Yozib oladi, fon va pauzalarni boshqaradi'],
            ['Muharrir', 'Matnni qisqartiradi, xatolarni tekshiradi'],
          ],
        },
      },
      {
        title: 'Audiomatn tayyorlash qoidalari',
        list: [
          'Gap va jumlalarni to‘g‘ri va ifodali o‘qing, so‘zlarni to‘g‘ri talaffuz qiling.',
          'Qahramonlarning ruhiy holati va xarakterini ochish uchun intonatsiyaga e’tibor bering.',
          'Imkon qadar sifatli ovoz yozish uskunasidan foydalaning.',
          'Ayol va erkak obrazlarining ovozini farqlang.',
        ],
        note: '«Mutolaa» ilovasidagi audiohikoyalardan namuna sifatida foydalanishingiz mumkin.',
      },
      {
        title: 'Taqdimotni baholash mezonlari',
        table: {
          head: ['Mezon', 'Nimaga qaraladi'],
          rows: [
            ['Ifodalilik', 'Intonatsiya, pauza, his-tuyg‘u'],
            ['Talaffuz', 'So‘zlarning to‘g‘ri aytilishi'],
            ['Obrazlar', 'Qahramonlar ovozining farqlanishi'],
            ['Sifat', 'Ovoz tozaligi, fon, davomiylik'],
            ['Jamoaviylik', 'Rollarning teng taqsimlanishi'],
          ],
        },
      },
      {
        title: 'Qaysi parchani tanlash mumkin?',
        examples: ['«Ravshan» — ota nasihati', '«Kichkina shahzoda» — Tulki saboqlari', '«Oq kema» — Shoxdor ona bug‘u afsonasi', 'Hadislar', '«Ravshan» — bozor sahnasi'],
      },
    ],
    pairs: [
      ['Audiokitob', 'Ovozga yozilgan asar'],
      ['Intonatsiya', 'Ovoz ohangi, ruhiy holatni ifodalash'],
      ['Muallif ovozi', 'Hikoyachi matnini o‘qiydi'],
      ['Ovoz rejissyori', 'Yozib olish va pauzalarni boshqaradi'],
      ['Talaffuz', 'So‘zni to‘g‘ri aytish'],
      ['«Mutolaa» ilovasi', 'Namuna audiohikoyalar'],
    ],
    quiz: [
      { q: 'Audiokitob qayerga yoziladi?', options: ['audio tashuvchi vositalarga', 'faqat qog‘ozga', 'devorga', 'kino tasmasiga'], answer: 0 },
      { q: 'Audiokitob kimlar uchun ayniqsa foydali?', options: ['ko‘zi ojiz va zaif ko‘ruvchilar', 'faqat bolalar', 'faqat yozuvchilar', 'hech kim'], answer: 0 },
      { q: 'Qahramon xarakterini ochishda nimaga e’tibor beriladi?', options: ['intonatsiyaga', 'shrift o‘lchamiga', 'qog‘oz rangiga', 'muqovaga'], answer: 0 },
      { q: 'Audiomatnda ayol va erkak obrazlarining ovozi...', options: ['farqlanishi kerak', 'bir xil bo‘lishi kerak', 'o‘qilmaydi', 'musiqaga almashtiriladi'], answer: 0 },
      { q: 'Namuna sifatida qaysi ilovadan foydalanish mumkin?', options: ['«Mutolaa»', '«Kalkulyator»', '«Xarita»', '«Ob-havo»'], answer: 0 },
    ],
    sort: {
      categories: ['Yaxshi audiomatn', 'Yomon audiomatn'],
      items: [
        { text: 'ifodali o‘qish', cat: 0 }, { text: 'bir xil zerikarli ovoz', cat: 1 },
        { text: 'to‘g‘ri talaffuz', cat: 0 }, { text: 'shovqinli fon', cat: 1 },
        { text: 'o‘rinli pauzalar', cat: 0 }, { text: 'shoshib o‘qish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Audiokitobning uchta foydasini ayting.', a: 'Vaqtni tejaydi, ko‘zi ojizlar uchun imkoniyat beradi, ifodali o‘qishni o‘rgatadi.' },
      { q: 'Audiomatn tayyorlashning to‘rt qoidasini ayting.', a: 'Ifodali o‘qish, intonatsiya, sifatli yozuv, obraz ovozlarini farqlash.' },
      { q: 'Guruhda qanday rollar bo‘lishi mumkin?', a: 'Muallif ovozi, qahramonlar, ovoz rejissyori, muharrir.' },
      { q: 'Intonatsiya nima uchun muhim?', a: 'Qahramonning ruhiy holati va xarakterini tinglovchiga yetkazadi.' },
    ],
    odd: [
      { items: ['intonatsiya', 'pauza', 'talaffuz', 'muqova rasmi'], answer: 3, why: 'Muqova rasmi audiokitobda eshitilmaydi.' },
      { items: ['CD disk', 'telefon xotirasi', 'audiofayl', 'gazeta'], answer: 3, why: 'Gazeta audio tashuvchi emas.' },
      { items: ['muallif ovozi', 'ovoz rejissyori', 'muharrir', 'tomoshabin'], answer: 3, why: 'Tomoshabin audiokitob yaratuvchilari qatoriga kirmaydi.' },
    ],
    debate: [
      { claim: 'Audiokitob tinglash — kitob o‘qish bilan teng.', pro: 'Mazmun, g‘oya va til bir xil yetib boradi, vaqt tejaladi.', con: 'O‘qishda tasavvur, imlo va diqqat ko‘proq rivojlanadi.' },
      { claim: 'Maktabda adabiyot darslarini audiokitoblar bilan almashtirish kerak.', pro: 'Ifodali o‘qilgan asar o‘quvchiga kuchliroq ta’sir qiladi.', con: 'Asarni tahlil qilish va muhokama uchun o‘qituvchi va matn kerak.' },
    ],
    creative: [
      { task: 'Bitta gapni («Men baliqqa aylanaman, suzib ketaman») uch xil kayfiyatda o‘qib bering: quvonch, qo‘rquv, g‘am.', time: 60 },
      { task: 'Guruh bilan «Kichkina shahzoda»dagi Tulki va shahzoda dialogini 30 soniyalik audio sahna qilib ijro eting.', time: 120 },
      { task: 'O‘z audiokitobingiz uchun nom va 1 jumlalik reklama matnini o‘ylab toping.', time: 60 },
      { task: 'Hikoyachi ovozida «Ravshan» dostonining birinchi voqeasini 20 soniyada aytib bering.', time: 90 },
    ],
  },

  /* ===================== 19 ===================== */
  {
    id: 'adab-lutfiy-1',
    source: 'II chorak • 19-dars • 80–82-betlar',
    title: 'Lutfiy. G‘azallar',
    short: '«So‘z podshosi» Lutfiy va «Sensan sevarim», «Meni shaydo qiladurg‘on» g‘azallari',
    lesson: [
      {
        title: 'Mavlono Lutfiy (1366–1465)',
        text: 'XIV–XV asr o‘zbek mumtoz adabiyotining atoqli namoyandasi, o‘zbek va fors tillaridagi asarlari bilan Sharqda katta shuhrat qozongan so‘z san’atkori.',
        list: [
          'Zamondoshlari uni «malik ul-kalom» — «so‘z podshosi» deb e’zozlagan.',
          '«Mavlono» — «ulug‘ ustod» ma’nosidagi sifat.',
          'Alisher Navoiyning ustozlaridan biri bo‘lgan.',
          'Madrasada tahsil olgan, arab va fors tillarini yaxshi bilgan.',
          'G‘azal, qit’a, ruboiy, tuyuq va fard janrlarida ijod qilgan.',
        ],
        note: 'Navoiy «Majolis un-nafois»da yozadi: Lutfiy o‘z zamonasining malik ul-kalomi edi, forsiy va turkiyda unga teng keladigan yo‘q edi.',
      },
      {
        title: '«Sensan sevarim...» g‘azali',
        poem: {
          lines: [
            'Sensan sevarim, xoh inon, xoh inonma,',
            'Qondur jigarim, xoh inon, xoh inonma.',
            'Hijron kechasi charxi falakka yetar, ey moh,',
            'Ohi saharim, xoh inon, xoh inonma.',
          ],
          author: 'Lutfiy (matla va ikkinchi bayt)',
        },
        table: {
          head: ['So‘z', 'Ma’nosi'],
          rows: [
            ['inonma', 'ishonma'],
            ['charxi falak', 'osmon'],
            ['usruk', 'mast, sarxush'],
            ['nuri basarim', 'ko‘zimning nuri'],
            ['siymbar', 'oq badan, kumush badan'],
          ],
        },
      },
      {
        title: '«Sensan sevarim» tahlili',
        list: [
          'Radif «xoh inon, xoh inonma» — oshiqning isbot talab qilmaydigan muhabbatini ta’kidlaydi.',
          'Hijron kechasidagi ohning osmonga yetishi — mubolag‘a.',
          'Ya’qub payg‘ambar Yusufni yig‘lay-yig‘lay kutib ko‘zi ojiz bo‘lgani — talmeh, oshiq ham yorsiz ko‘z nuridan ayrilgan.',
          'Boshiga qilich kelsa ham yor eshigidan ketmaslik — sadoqat.',
          '«Ishq o‘tida Lutfiy yuzi oltunni yoshurdi» — iztirobdan yuzi sarg‘aygan, oltin rangiga kirgan.',
        ],
      },
      {
        title: '«Meni shaydo qiladurg‘on...» g‘azali',
        poem: {
          lines: [
            'Meni shaydo qiladurg‘on bu ko‘nguldur, bu ko‘ngul,',
            'Xor-u rasvo qiladurg‘on bu ko‘nguldur, bu ko‘ngul.',
          ],
          author: 'Lutfiy (matla)',
        },
        text: 'G‘azalda oshiq ishq bobidagi barcha «ayb»ni ko‘ngilga yuklaydi: uni shaydo, xor-u rasvo qilgan, qaddini yoydek egdirgan, yor eshigiga qayta-qayta yuborgan ham ko‘ngil.',
        rule: 'Shikoyat ichida e’tirof bor: oshiq ko‘ngildan nolisa ham, aslida ishqidan voz kechmaydi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Badiiy san’atlar',
        table: {
          head: ['San’at', 'Mohiyati', 'Misol'],
          rows: [
            ['Tashbih', 'O‘xshatish', 'qomatni yoydek egish; yuzni oyga qiyoslash'],
            ['Tazod', 'Ziddiyat', 'dushman-u do‘st; xoh inon, xoh inonma'],
            ['Mubolag‘a', 'Bo‘rttirish', 'ohning osmonga yetishi; ko‘z yoshining daryo bo‘lishi'],
            ['Talmeh', 'Mashhur voqea yoki shaxsga ishora', 'Ya’qub va Yusuf qissasi'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          '«Meni shaydo qiladurg‘on» g‘azalida shikoyat ustunmi yoki e’tirof?',
          'G‘azalning birinchi va oxirgi baytlarini taqqoslang: oshiq qarashlarini o‘zgartirdimi?',
          'Azoblar ko‘p bo‘lsa ham oshiq ko‘ngli nega ma’shuqaga talpinaveradi?',
          'Lutfiy g‘azallari asosida kuylangan qo‘shiqlarni tinglang.',
        ],
      },
    ],
    pairs: [
      ['Lutfiy', '«Malik ul-kalom»'],
      ['Mavlono', 'Ulug‘ ustod'],
      ['Radif', '«xoh inon, xoh inonma»'],
      ['Charxi falak', 'osmon'],
      ['Nuri basar', 'ko‘z nuri'],
      ['Ya’qub', 'Yusufni kutib ko‘zi ojiz bo‘lgan payg‘ambar'],
      ['Tazod', 'dushman-u do‘st'],
      ['«Majolis un-nafois»', 'Navoiy Lutfiy haqida yozgan asar'],
    ],
    quiz: [
      { q: 'Lutfiyni zamondoshlari qanday atashgan?', options: ['malik ul-kalom', 'sohibqiron', 'shayx ul-islom', 'sulton ul-ulamo'], answer: 0 },
      { q: 'Lutfiy kimning ustozi bo‘lgan?', options: ['Alisher Navoiyning', 'Boburning', 'Ogahiyning', 'Fitratning'], answer: 0 },
      { q: 'Lutfiy qaysi yillarda yashagan?', options: ['1366–1465', '1441–1501', '1483–1530', '1903–1966'], answer: 0 },
      { q: '«Sensan sevarim» g‘azalining radifi?', options: ['xoh inon, xoh inonma', 'bu ko‘ngul', 'sevarim', 'jigarim'], answer: 0 },
      { q: '«Charxi falak» nima?', options: ['osmon', 'g‘ildirak', 'yulduz', 'tog‘'], answer: 0 },
      { q: '«Meni shaydo qiladurg‘on» g‘azalida oshiq aybni kimga yuklaydi?', options: ['ko‘ngilga', 'yorga', 'raqibga', 'taqdirga'], answer: 0 },
      { q: '«Dushman-u do‘st» qaysi san’at?', options: ['tazod', 'tashbih', 'talmeh', 'tajnis'], answer: 0 },
    ],
    sort: {
      categories: ['Tashbih (o‘xshatish)', 'Mubolag‘a (bo‘rttirish)'],
      items: [
        { text: 'oy yuzli yor', cat: 0 }, { text: 'oh osmonga yetadi', cat: 1 },
        { text: 'yoydek egilgan qomat', cat: 0 }, { text: 'ko‘z yoshi daryo bo‘ladi', cat: 1 },
        { text: 'guldek chiroyli', cat: 0 }, { text: 'boshga qilich kelsa ham ketmaslik', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nima uchun Lutfiy «so‘z podshosi» deb atalgan?', a: 'O‘zbek va fors tillarida tengi yo‘q go‘zal asarlar yaratgani uchun.' },
      { q: '«Xoh inon, xoh inonma» radifi qanday ma’no beradi?', a: 'Oshiqning muhabbati isbot talab qilmasligini, chin ekanini ta’kidlaydi.' },
      { q: '«Ishq o‘tida Lutfiy yuzi oltunni yoshurdi» satri nimani anglatadi?', a: 'Ishq iztirobidan oshiqning yuzi sarg‘ayib, oltin rangiga kirgan.' },
      { q: 'G‘azalda Ya’qub payg‘ambar nega tilga olinadi?', a: 'Yusufni kutib ko‘zi ojiz bo‘lgani kabi oshiq ham yorsiz ko‘z nuridan ayrilganini ko‘rsatish uchun.' },
      { q: 'Lutfiy qaysi janrlarda ijod qilgan?', a: 'G‘azal, qit’a, ruboiy, tuyuq va fard.' },
    ],
    odd: [
      { items: ['g‘azal', 'tuyuq', 'ruboiy', 'roman'], answer: 3, why: 'Roman — nasriy janr; qolganlari Lutfiy ijod qilgan she’riy janrlar.' },
      { items: ['tashbih', 'tazod', 'mubolag‘a', 'ekspozitsiya'], answer: 3, why: 'Ekspozitsiya — syujet elementi, badiiy san’at emas.' },
      { items: ['Lutfiy', 'Navoiy', 'Bobur', 'Aytmatov'], answer: 3, why: 'Aytmatov — XX asr nosiri; qolganlari mumtoz shoirlar.' },
    ],
    debate: [
      { claim: 'Oshiq ko‘ngilni ayblashda haq.', pro: 'Uni xor-u rasvo qilgan, yor eshigiga yuborgan aynan ko‘ngil.', con: 'Ko‘ngil — insonning o‘zi; aybni boshqaga yuklash mas’uliyatdan qochish.' },
      { claim: 'Mumtoz g‘azallar bugungi yoshlar uchun ham dolzarb.', pro: 'Sevgi, sadoqat, iztirob tuyg‘ulari abadiy.', con: 'Tili qiyin, lug‘atsiz tushunilmaydi.' },
    ],
    creative: [
      { task: '«Xoh inon, xoh inonma» radifi bilan bugungi tilda bitta zamonaviy satr tuzing.', time: 90 },
      { task: 'Ko‘ngilni sudga chaqiring: «ayblovchi» va «himoyachi» bittadan dalil aytsin.', time: 120 },
      { task: 'G‘azaldagi bir eskirgan so‘zni (charxi falak, usruk, siymbar) jest bilan ko‘rsating — sinf topsin.', time: 60 },
    ],
  },

  /* ===================== 20 ===================== */
  {
    id: 'adab-lutfiy-2',
    source: 'II chorak • 20-dars • 83–86-betlar',
    title: '«Ayoqingg‘a tushar...» Nazariy ma’lumot: g‘azal va uning turlari',
    short: 'Irsoli masal san’ati, g‘azal tuzilishi va to‘rt turi',
    lesson: [
      {
        title: '«Ayoqingg‘a tushar...» g‘azali',
        video: AD8_MEDIA.lutfiy,
        poem: {
          lines: [
            'Ayoqingg‘a tushar har lahza gisu,',
            'Masaldurkim: «Charog‘ tubi qorong‘u».',
            'Tuturmen ko‘zki, ko‘rsam orazingni,',
            'Ki derlar: «Oqqan ariqqa oqar su(v)».',
          ],
          author: 'Lutfiy',
        },
        table: {
          head: ['So‘z', 'Ma’nosi'],
          rows: [['gisu', 'soch'], ['masal', 'maqol'], ['oraz', 'chehra, yuz'], ['vasl', 'diydor']],
        },
      },
      {
        title: 'Irsoli masal san’ati',
        rule: 'Irsoli masal — gapda yoki she’rda biror maqol, matal, ibora yoki hikmatli so‘z keltirib, nutq ta’sirchanligini oshirish usuli.',
        ruleLabel: 'Nazariy ma’lumot',
        table: {
          head: ['G‘azaldagi maqol', 'Zamonaviy ko‘rinishi'],
          rows: [
            ['Charog‘ tubi qorong‘u', 'Chiroq tagi qorong‘i'],
            ['Oqqan ariqqa oqar su(v)', 'Oqqan daryo oqaveradi'],
            ['Kishining ko‘zidur, ore, tarozu', 'Ko‘z — tarozi'],
            ['Tilaganni tilagu', 'Izlagan topadi'],
          ],
        },
        note: 'Har bir baytning ikkinchi misrasi xalq maqoli bilan yakunlanadi — g‘azal butunlay irsoli masal asosiga qurilgan.',
      },
      {
        title: 'G‘azal haqida tushuncha',
        rule: 'G‘azal — mumtoz lirikaning mashhur janri. Dastlab ishqiy mavzuda yozilgan, keyin mavzu doirasi kengaygan. XV asrdan o‘zbek she’riyatida asosiy va yetakchi janrga aylangan.',
        ruleLabel: 'Ta’rif',
        table: {
          head: ['Atama', 'Izoh'],
          rows: [
            ['Hajmi', '3 baytdan 21 baytgacha'],
            ['Matla', 'G‘azalning ilk bayti'],
            ['Maqta’', 'G‘azalning oxirgi bayti (odatda shoir taxallusi keladi)'],
            ['Radif', 'Har bayt oxirida takrorlanadigan so‘z yoki so‘zlar'],
            ['Qofiya', 'Ohangdosh so‘zlar; a-a, b-a, c-a tartibida'],
          ],
        },
      },
      {
        title: 'G‘azal turlari',
        table: {
          head: ['Tur', 'Mazmuni'],
          rows: [
            ['Hamd', 'Allohni madh etuvchi g‘azallar'],
            ['Na’t', 'Payg‘ambarimizning sifatlarini aks ettiruvchi g‘azallar'],
            ['Oshiqona', 'Oshiqning ma’shuqaga muhabbati, ayriliq, iztirob, orzu-umidlari'],
            ['Orifona', 'Ilohiy muhabbat, ma’naviy kamolot, inson ruhiyati'],
          ],
        },
      },
      {
        title: '«Haq ul kunkim...» — qofiya tizimi',
        poem: {
          lines: [
            'Haq ul kunkim, jamoling bor etibdur,',
            'Jahon husnin borin sizga beribdur.',
            'Pari-yu odami mundoq xo‘b ermas,',
            'Farishta go‘yiyo ko‘ktin enibdur.',
          ],
          author: 'Lutfiy',
        },
        note: 'Qofiya tizimi: a-a, b-a, c-a... Matlada ikkala misra qofiyalanadi, keyingi baytlarda faqat ikkinchi misra.',
      },
      {
        title: 'Topshiriqlar',
        list: [
          'Lutfiyning to‘rt g‘azalini turlarga ajrating: hamd, na’t, oshiqona yoki orifona.',
          'Har bir g‘azalning asosiy g‘oyasini va kalit so‘zlarini jadvalga yozing.',
          '«Ayoqingg‘a tushar» g‘azalining so‘nggi bayti shoirning hayotiy xulosasimi yoki vasl umidimi?',
          '«Lutfiyxonlik» ko‘rsatuvini tomosha qiling, g‘azal so‘zlari bugungi tilga qanchalik yaqin ekanini aniqlang.',
        ],
      },
    ],
    pairs: [
      ['Irsoli masal', 'She’rda maqol keltirish'],
      ['Matla', 'G‘azalning ilk bayti'],
      ['Maqta’', 'G‘azalning oxirgi bayti'],
      ['Hamd', 'Allohni madh etuvchi g‘azal'],
      ['Na’t', 'Payg‘ambar sifatlari'],
      ['Orifona', 'Ilohiy muhabbat va kamolot'],
      ['Gisu', 'soch'],
      ['Charog‘ tubi qorong‘u', 'Chiroq tagi qorong‘i'],
    ],
    quiz: [
      { q: 'She’rda maqol keltirish san’ati?', options: ['irsoli masal', 'tashbih', 'tazod', 'talmeh'], answer: 0 },
      { q: 'G‘azal necha baytdan iborat bo‘lishi mumkin?', options: ['3–21', '1–2', '4 bayt', '30 dan ortiq'], answer: 0 },
      { q: 'G‘azalning ilk bayti?', options: ['matla', 'maqta’', 'radif', 'misra'], answer: 0 },
      { q: 'G‘azalning oxirgi bayti?', options: ['maqta’', 'matla', 'qofiya', 'hamd'], answer: 0 },
      { q: 'Allohni madh etuvchi g‘azal turi?', options: ['hamd', 'na’t', 'oshiqona', 'orifona'], answer: 0 },
      { q: '«Oqqan ariqqa oqar su(v)»ning zamonaviy ko‘rinishi?', options: ['Oqqan daryo oqaveradi', 'Suv kelguncha', 'Ariq qazigan', 'Suvni ko‘rmay etik yechma'], answer: 0 },
      { q: 'G‘azal o‘zbek she’riyatida qachondan yetakchi janrga aylangan?', options: ['XV asrdan', 'XX asrdan', 'X asrdan', 'XVIII asrdan'], answer: 0 },
    ],
    sort: {
      categories: ['G‘azal tuzilishiga oid', 'G‘azal turi'],
      items: [
        { text: 'matla', cat: 0 }, { text: 'hamd', cat: 1 },
        { text: 'maqta’', cat: 0 }, { text: 'na’t', cat: 1 },
        { text: 'radif', cat: 0 }, { text: 'oshiqona', cat: 1 },
        { text: 'qofiya', cat: 0 }, { text: 'orifona', cat: 1 },
      ],
    },
    qa: [
      { q: 'Irsoli masal san’atiga ta’rif bering.', a: 'Nutqda maqol, matal yoki hikmatli so‘z keltirib, ta’sirchanlikni oshirish.' },
      { q: 'G‘azalning to‘rt turini ayting.', a: 'Hamd, na’t, oshiqona, orifona.' },
      { q: 'Matla va maqta’ nima?', a: 'Matla — birinchi bayt, maqta’ — oxirgi bayt.' },
      { q: 'G‘azalda qofiya qanday tartibda keladi?', a: 'a-a, b-a, c-a: matlada ikki misra, keyin har baytning ikkinchi misrasi qofiyalanadi.' },
      { q: '«Ayoqingg‘a tushar» qaysi turdagi g‘azal?', a: 'Oshiqona g‘azal.' },
    ],
    odd: [
      { items: ['hamd', 'na’t', 'orifona', 'doston'], answer: 3, why: 'Doston — epik janr; qolganlari g‘azal turlari.' },
      { items: ['matla', 'maqta’', 'radif', 'kulminatsiya'], answer: 3, why: 'Kulminatsiya — syujet elementi.' },
      { items: ['Charog‘ tubi qorong‘u', 'Oqqan ariqqa oqar suv', 'Tilaganni tilagu', 'Sensan sevarim'], answer: 3, why: '«Sensan sevarim» — g‘azal nomi; qolganlari maqollar.' },
    ],
    debate: [
      { claim: 'She’rda maqol ishlatish shoirning o‘z fikri yo‘qligini ko‘rsatadi.', pro: 'Tayyor maqol — boshqalarning so‘zi.', con: 'Irsoli masal — mahorat: xalq donoligini yangi ma’noda jilolaydi.' },
      { claim: '«Ayoqingg‘a tushar» g‘azalining so‘nggi bayti — shoirning hayotiy xulosasi.', pro: '«Tilaganni tilagu» — umumiy hayot qonuni.', con: 'Bu oshiqning vaslga bo‘lgan shaxsiy umidi.' },
    ],
    creative: [
      { task: 'Bitta zamonaviy maqolni tanlab, uni oshiqona misraga aylantiring (irsoli masal).', time: 90 },
      { task: '3 baytdan iborat «mini-g‘azal» uchun radif o‘ylab toping va matlani ayting.', time: 120 },
      { task: '«Chiroq tagi qorong‘i» maqoliga hayotdan kulgili misol keltiring.', time: 60 },
    ],
  },

  /* ===================== 21 ===================== */
  {
    id: 'adab-saodat-1',
    source: 'II chorak • 21-dars • 87–91-betlar',
    title: 'Xayriddin Sultonov. «Saodat sohili»',
    short: 'Yozuvchi ijodi, Hofiz Ko‘ykiy va Binoqulning Hindiston yo‘li',
    lesson: [
      {
        title: 'Xayriddin Sultonov',
        text: 'Yozuvchi 1956-yili Toshkent viloyati Qibray tumanidagi Tuzel qishlog‘ida tug‘ilgan. Ilk hikoyasi «Chol» 1970-yillarda «Toshkent oqshomi» gazetasida chop etilgan.',
        table: {
          head: ['Yo‘nalish', 'Asarlari'],
          rows: [
            ['Nasr', '«Quyosh barchaga barobar», «Onamning yurti», «Boburning tushlari», «Boburiynoma», «Ko‘ngul ozodadur...»'],
            ['Ssenariy', '«Tushlarimda ko‘rib yig‘layman», «Yozning yolg‘iz yodgori»'],
            ['So‘nggi kitoblar', '«Navoiy — 30», «Ishonch telefoni», «Osmoni falaklarda»'],
            ['Tarjima', 'Ekzyuperi, Yu. Nagibin, V. Shukshin asarlari'],
          ],
        },
        note: 'Siz o‘qigan «Kichkina shahzoda» ham Xayriddin Sultonov tarjimasida!',
      },
      {
        title: 'Ijodiga xos xususiyatlar',
        list: [
          'Hayotiy voqealar, muallif guvohi bo‘lgan hodisalar asos qilinadi.',
          'Turli insonlarning xarakteri, ruhiy kechinmalari, dard-u armonlari ochiladi.',
          'Tarixiy mavzuda yozilsa ham, bugungi kitobxonga yaqin savollar ko‘tariladi.',
        ],
        rule: '«Saodat sohili» (1981) — tarixiy qissa: unda Bobur Mirzoning Hindistondagi so‘nggi kunlari va vatan sog‘inchi tasvirlangan.',
        ruleLabel: 'Asar haqida',
      },
      {
        title: 'Yo‘ldagi falokat',
        text: 'Toshkentlik olim Hofiz Ko‘ykiy va uning shogirdi usta Binoqul karvon bilan Hindistonga yo‘l oladi. O‘n yetti kun vaqtichog‘lik bilan yo‘l bosadilar, o‘n sakkizinchi kuni sahar karvonni qaroqchi bosadi.',
        list: [
          'Ikkalasi tog‘ unguriga qochib qutuladi; Binoqul faqat kichik tugunchasini olishga ulguradi.',
          'Hofiz Ko‘ykiy: «Jon qoldi, jon!» — deb shogirdiga dalda beradi.',
          'Tog‘ yo‘lida Binoqul qoyadan yiqilib, umurtqasi qattiq shikastlanadi.',
        ],
      },
      {
        title: 'Binoqulning siri va vasiyati',
        text: 'Binoqul go‘dakligida otasi Bobogul Boburning cherigiga qo‘shilib Hindistonga ketgan va qaytmagan. Onasi uning yo‘liga ko‘z tikib, bultur olamdan o‘tgan. Binoqul — ilmga ixlosmand, kitobat qiluvchi yigit.',
        list: [
          'Binoqul o‘zi ko‘chirgan Navoiyning «Nasoyim ul-muhabbat» kitobini ustoziga topshiradi.',
          'So‘nggi o‘tinchi: otasi Bobogul, O‘ringul o‘g‘lining daragini so‘roqlash.',
          'Ustoz va shogird bir-biridan rozi bo‘lib xayrlashadi.',
        ],
        note: 'Uch kundan so‘ng o‘tinchilar Hofiz Ko‘ykiyni dara etagida behush holda topib oladi.',
      },
      {
        title: 'Obrazlar',
        table: {
          head: ['Obraz', 'Xususiyatlari'],
          rows: [
            ['Hofiz Ko‘ykiy', 'Dunyo kezgan olim, sabrli, hayot qadrini anglagan, shogirdiga g‘amxo‘r'],
            ['Binoqul', 'Sodda, mehnatkash, ilmga tashna, otasini sog‘ingan yigit'],
            ['Bobogul', 'Binoqulning otasi, Bobur qo‘shinidagi mard navkar'],
          ],
        },
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          'O‘z yurtidan uzoqda yashagan kishilarning vatanga muhabbatini qanday izohlaysiz?',
          'Hofiz Ko‘ykiy va Binoqul suhbatidan nimalarni angladingiz?',
          'Binoqul nega so‘nggi daqiqada kitobni ustoziga topshirdi?',
        ],
      },
    ],
    pairs: [
      ['Xayriddin Sultonov', '«Saodat sohili» muallifi'],
      ['Tuzel', 'Yozuvchi tug‘ilgan qishloq'],
      ['Hofiz Ko‘ykiy', 'Toshkentlik olim'],
      ['Binoqul', 'Hofiz Ko‘ykiyning shogirdi'],
      ['Bobogul', 'Binoqulning otasi'],
      ['«Nasoyim ul-muhabbat»', 'Binoqul ko‘chirgan Navoiy asari'],
      ['«Chol»', 'Yozuvchining ilk hikoyasi'],
    ],
    quiz: [
      { q: 'Xayriddin Sultonov qaysi yili tug‘ilgan?', options: ['1956', '1928', '1903', '1990'], answer: 0 },
      { q: 'Yozuvchining ilk hikoyasi?', options: ['«Chol»', '«Saodat sohili»', '«Onamning yurti»', '«Boburnoma»'], answer: 0 },
      { q: 'Karvonni nechanchi kuni qaroqchi bosadi?', options: ['o‘n sakkizinchi', 'uchinchi', 'qirqinchi', 'yettinchi'], answer: 0 },
      { q: 'Binoqulning otasi kim edi?', options: ['Bobogul', 'Hofiz Ko‘ykiy', 'Yusufiy', 'Forig‘iy'], answer: 0 },
      { q: 'Binoqul ustoziga qaysi kitobni topshiradi?', options: ['«Nasoyim ul-muhabbat»', '«Boburnoma»', '«Qutadg‘u bilig»', '«Xamsa»'], answer: 0 },
      { q: 'Xayriddin Sultonov qaysi asarni tarjima qilgan?', options: ['«Kichkina shahzoda»', '«Oq kema»', '«Xameleon»', '«Otello»'], answer: 0 },
      { q: '«Saodat sohili» qaysi yili yozilgan?', options: ['1981', '1945', '2008', '1970'], answer: 0 },
    ],
    sort: {
      categories: ['Hofiz Ko‘ykiyga xos', 'Binoqulga xos'],
      items: [
        { text: 'dunyoning yarmini kezgan', cat: 0 }, { text: 'otasini hech ko‘rmagan', cat: 1 },
        { text: '«Jon qoldi, jon!» degan', cat: 0 }, { text: 'kitobni o‘zi ko‘chirgan', cat: 1 },
        { text: 'behush holda topilgan', cat: 0 }, { text: 'qoyadan yiqilgan', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xayriddin Sultonov ijodining o‘ziga xos jihati nima?', a: 'Hayotiy voqealar, turli insonlarning xarakteri va ruhiy kechinmalari tasvirlanadi.' },
      { q: 'Hofiz Ko‘ykiy nega «Jon qoldi, jon!» deydi?', a: 'Hayot eng ulug‘ ne’mat ekanini anglab, shogirdiga dalda bermoqchi.' },
      { q: 'Binoqulning so‘nggi o‘tinchi nima edi?', a: 'Otasi Bobogulning daragini so‘roqlab ko‘rish.' },
      { q: 'Binoqul qanday yigit edi?', a: 'Sodda, mehnatkash, ilmga ixlosmand, kitobat qiluvchi.' },
      { q: 'Binoqul kitobni topshirganda nima dedi?', a: 'Bu endi sizga qiyomatlik qarz, dedi.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Karvon o‘n yetti kun vaqtichog‘lik bilan yo‘l bosadi',
          'Karvonni qaroqchi bosadi',
          'Binoqul qoyadan yiqilib shikastlanadi',
          'Binoqul kitobni ustoziga topshiradi',
          'Binoqul otasining daragini so‘rashni o‘tinadi',
          'O‘tinchilar Hofiz Ko‘ykiyni behush topadi',
        ],
      },
    ],
    odd: [
      { items: ['Hofiz Ko‘ykiy', 'Binoqul', 'Bobogul', 'O‘rozgul'], answer: 3, why: 'O‘rozgul — «Oq kema» obrazi.' },
      { items: ['«Quyosh barchaga barobar»', '«Boburning tushlari»', '«Onamning yurti»', '«Shum bola»'], answer: 3, why: '«Shum bola» — G‘afur G‘ulom asari.' },
      { items: ['qaroqchi', 'qoya', 'tog‘ unguri', 'Bog‘i Nurafshon'], answer: 3, why: 'Bog‘i Nurafshon — Boburning saroyi; qolganlari yo‘ldagi falokatga oid.' },
    ],
    debate: [
      { claim: 'Hofiz Ko‘ykiy Binoqulni qoldirib, yo‘lida davom etishi kerak edi.', pro: 'Ikkalasi ham halok bo‘lishi mumkin edi, Binoqulning o‘zi so‘radi.', con: 'Ustoz shogirdni tashlab ketmaydi — bu insoniylik burchi.' },
      { claim: 'Ilm yo‘lida jonni xavf ostiga qo‘yishga arziydi.', pro: 'Ilm abadiy, u avlodlarga qoladi.', con: 'Hayot eng ulug‘ ne’mat; ilmni xavfsiz yo‘l bilan ham egallash mumkin.' },
    ],
    creative: [
      { task: 'Hofiz Ko‘ykiy Binoqulning onasiga xat yozganda nima degan bo‘lardi? 2 gap.', time: 90 },
      { task: 'Agar siz uzoq safarga faqat bitta kitob olishingiz mumkin bo‘lsa, qaysi birini olardingiz va nega?', time: 60 },
      { task: '«Jon qoldi, jon!» degan iborani bugungi hayotdagi bir vaziyatga bog‘lab sahnalashtiring.', time: 120 },
    ],
  },

  /* ===================== 22 ===================== */
  {
    id: 'adab-saodat-2',
    source: 'II chorak • 22-dars • 92–101-betlar',
    title: '«Saodat sohili»: tahlil va muhokama',
    short: 'Bobur va Hofiz Ko‘ykiy suhbatlari, chin olim haqidagi rivoyat, saodat sohili tushi',
    lesson: [
      {
        title: '«Toshkanddin?..»',
        text: 'Bog‘i Nurafshondagi oq marmar saroyda Boburga Toshkentdan olim kelganini aytishadi. Uzoq vaqtdan beri ona yurtidan hech kim yo‘qlamagan Boburning ko‘ngli to‘lib ketadi.',
        list: [
          'Hofiz Ko‘ykiy ona yurtdan duoyi salomlar keltiradi.',
          'Bobur: ona yurt latofatini unutgan kishining ko‘ziga tiriklayin tuproq to‘lmasmi, deydi.',
          'Hofiz Ko‘ykiy: komil inson kindik qoni to‘kilgan yurtni unutolmaydi.',
        ],
        note: 'Bobur Bobogulni eslaydi: u Panipat jangida jasorat ko‘rsatgan, boshidan zarb yeb, xayoli parishon bo‘lib qolgan, endi ko‘chalarda hamd aytib yuradi.',
      },
      {
        title: 'Chin olim haqidagi rivoyat',
        text: 'Bobur otasidan eshitgan rivoyatni aytadi: Imom G‘azzoliy Bag‘doddan qaytayotganda karvonni qaroqchi bosib, ikki sandiq kitobini tortib oladi.',
        list: [
          'Qaroqchiboshi: kitoblari yo‘qolsa ilmi ham yo‘qoladigan kishi olim emas, deydi.',
          'G‘azzoliy Bag‘dodga qaytib, ikki sandiq kitobni yod oladi.',
          'Shundan so‘ng ilm uning qalbida yashnay boshlaydi.',
        ],
        rule: '«Chin olim kishining ilmi sandiqda emas, yuragida bo‘lur.»',
        ruleLabel: 'Rivoyat hikmati',
      },
      {
        title: 'Bobur olimni sinaydi',
        text: 'Bobur qalbaki allomalardan g‘azablanganini aytadi. Hofiz Ko‘ykiy jur’at qilib e’tiroz bildiradi: sizni ilm-ma’rifatning chin homiysi deb ta’riflagan edilar.',
        rule: 'Bobur g‘azablanmay, kuladi: bu uning sinovi edi. «Chin fozil inson shunday bo‘lmog‘i lozim» — iymon avvalo kishining mard va haqgo‘yligi bilan o‘lchanadi.',
        ruleLabel: 'Tahlil',
        note: 'Bobur: huzurimizga ko‘plar ganj, rutba tilab kelgan, ammo kitob va ma’rifat izlab kelganini ko‘rmagan edik.',
      },
      {
        title: 'Jamshid bayti',
        text: 'Bobur Obiburdon yaqinidagi chashma yoqasidagi toshga yozdirgan baytni eslaydi. Uning mazmuni: bu chashma qoshiga ko‘plar biz kabi kelib o‘tirdilar va ko‘z ochib-yumguncha ketdilar.',
        rule: 'Bobur xulosasi: hammamiz ketamiz, faqat o‘rtangan yurak bilan aytilgan haq so‘zgina asrlar osha yashaydi — u «o‘lmas so‘z».',
        ruleLabel: 'O‘lmas so‘z',
      },
      {
        title: 'Vatan sog‘inchi',
        list: [
          'Bobur O‘shdagi Baroqko‘h tog‘ida qurdirgan ayvonli hujrani sog‘inadi.',
          'Saltanat — tilsim: uni ushlab turish uchun kishi o‘z ixtiyoridan voz kechishi kerak.',
          'Unga «sohibqiron», «shahanshohi olam» deyishadi, lekin u o‘zini baxtli sezmaydi.',
        ],
      },
      {
        title: 'Saodat sohili tushi',
        text: 'Bobur tushida muz qoplagan bepoyon dengiz ustida aso bilan yelib boradi, muz oyog‘i ostida qirs-qirs ushaladi. Munajjimlar: nazaringiz tushgan qirg‘oq saodat sohili bo‘lur, deyishadi.',
        rule: 'Asar nomi shu tushdan olingan. Bobur: «Saodat sohili qayda? Qay baxtiyor unga yetibdir?» — inson baxtni qayerda izlashi kerak degan savol.',
        ruleLabel: 'Asar nomi',
      },
      {
        title: 'Muhokama',
        list: [
          'Asarda Bobur qanday shaxs sifatida tasvirlangan?',
          '«Qalbaki tangalardan ko‘ra qalbaki allomalarni ko‘proq uchratdim» deganda Bobur kimlarni nazarda tutgan?',
          'Bobur «o‘lmas so‘z» deganda qanday so‘zni nazarda tutgan?',
          'Inson uchun qayerda yashash muhimmi yoki qanday yashash?',
        ],
      },
    ],
    pairs: [
      ['Bog‘i Nurafshon', 'Boburning saroyi'],
      ['Imom G‘azzoliy', 'Ilmini qalbiga jo qilgan olim'],
      ['Qalbaki allomalar', 'Bobur g‘azablangan soxta olimlar'],
      ['Baroqko‘h', 'O‘shdagi tog‘, Bobur hujrasi'],
      ['Jamshid', 'Chashma toshiga bayt yozdirgan shoh'],
      ['O‘lmas so‘z', 'Asrlar osha yashaydigan haq so‘z'],
      ['Panipat', 'Bobogul jasorat ko‘rsatgan jang'],
    ],
    quiz: [
      { q: 'Bobur qaysi saroyda yashaydi?', options: ['Bog‘i Nurafshon', 'Ko‘ksaroy', 'Oqsaroy', 'Arki oliy'], answer: 0 },
      { q: 'Rivoyatda kitoblari tortib olingan olim?', options: ['Imom G‘azzoliy', 'Imom Buxoriy', 'Ulug‘bek', 'Ibn Sino'], answer: 0 },
      { q: 'Qaroqchiboshining fikricha, chin olimning ilmi qayerda?', options: ['yuragida', 'sandiqda', 'kutubxonada', 'madrasada'], answer: 0 },
      { q: 'Bobur Hofiz Ko‘ykiyning e’tirozidan keyin nima qiladi?', options: ['kuladi va olqishlaydi', 'jazolaydi', 'haydab yuboradi', 'zindonga tashlaydi'], answer: 0 },
      { q: 'Bobur O‘shdagi qaysi tog‘da hujra qurdirgan?', options: ['Baroqko‘h', 'Qorovultog‘', 'Ko‘hiqof', 'Hisor'], answer: 0 },
      { q: 'Tushida Bobur qayerda yurgan?', options: ['muz qoplagan dengizda', 'sahroda', 'bog‘da', 'jang maydonida'], answer: 0 },
      { q: 'Munajjimlar tushni qanday ta’bir qiladi?', options: ['saodat sohili', 'yurtdan ayriliq', 'urush', 'boylik'], answer: 0 },
    ],
    sort: {
      categories: ['Bobur — shoh', 'Bobur — inson va shoir'],
      items: [
        { text: 'Hindistonni zabt etgan', cat: 0 }, { text: 'vatanini sog‘inadi', cat: 1 },
        { text: '«shahanshohi olam» deb ulug‘lanadi', cat: 0 }, { text: 'Navoiyni o‘qib hayratlanadi', cat: 1 },
        { text: 'qalbaki olimlarni jazolagan', cat: 0 }, { text: 'darvish bo‘lgisi keladi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Rivoyatdagi asosiy hikmat nima?', a: 'Chin olimning ilmi sandiqda emas, yuragida bo‘ladi.' },
      { q: 'Nega Bobur Hofiz Ko‘ykiyni jazolamadi?', a: 'Bu uning sinovi edi; u olimning mard va haqgo‘yligini qadrladi.' },
      { q: 'Bobur iymonni nima bilan o‘lchaydi?', a: 'Kishining mard va haqgo‘yligi bilan.' },
      { q: '«O‘lmas so‘z» nima?', a: 'O‘rtangan yurak bilan aytilgan, asrlar osha yashaydigan haq so‘z.' },
      { q: 'Asar nomi qayerdan olingan?', a: 'Boburning tushi va munajjimlarning «saodat sohili» degan ta’biridan.' },
    ],
    sequences: [
      {
        title: 'Saroydagi voqealar ketma-ketligi',
        items: [
          'Boburga Toshkentdan olim kelganini aytishadi',
          'Hofiz Ko‘ykiy ona yurtdan salom keltiradi',
          'Bobur Bobogul taqdirini aytib beradi',
          'Bobur G‘azzoliy haqidagi rivoyatni so‘zlaydi',
          'Hofiz Ko‘ykiy jur’at qilib e’tiroz bildiradi',
          'Bobur kulib, olimni olqishlaydi',
        ],
      },
    ],
    odd: [
      { items: ['Bobur', 'Hofiz Ko‘ykiy', 'Yusufiy', 'Ochumelov'], answer: 3, why: 'Ochumelov — Chexov hikoyasi qahramoni.' },
      { items: ['O‘sh', 'Farkat', 'Andijon', 'Shirvon'], answer: 3, why: 'Shirvon dostondagi yurt; qolganlari Bobur esga olgan ona yurt joylari.' },
      { items: ['vatan sog‘inchi', 'ilm qadri', 'haqgo‘ylik', 'shon-shuhrat ishqi'], answer: 3, why: 'Asar shon-shuhratni emas, boshqa qadriyatlarni ulug‘laydi.' },
    ],
    debate: [
      { claim: 'Inson uchun qayerda yashash emas, qanday yashash muhim.', pro: 'Bobur saroyda ham baxtsiz; baxt ichki holat.', con: 'Bobur aynan vatandan uzoqligi uchun baxtsiz — vatan o‘rnini hech narsa bosmaydi.' },
      { claim: 'Hofiz Ko‘ykiy shohga e’tiroz bildirib, xato qildi — o‘limga olib kelishi mumkin edi.', pro: 'Ehtiyotkorlik ham donolik belgisi.', con: 'Chin olim haqiqat uchun qo‘rqmaydi; aynan shu uni ulug‘ qildi.' },
    ],
    creative: [
      { task: 'Bobur toshga yozdirgandek, siz ham sinf devoriga yoziladigan bir jumlalik «o‘lmas so‘z» o‘ylab toping.', time: 90 },
      { task: '«Saodat sohili» siz uchun qayerda? Uni 3 ta detal bilan tasvirlang.', time: 90 },
      { task: 'Bobur va Hofiz Ko‘ykiy suhbatini 30 soniyalik sahna qilib ijro eting.', time: 120 },
    ],
  },

  /* ===================== 23 ===================== */
  {
    id: 'adab-saodat-3',
    source: 'II chorak • 23-dars • 102–107-betlar',
    title: '«Saodat sohili»: matn ustida ishlash',
    short: 'Halol luqma, Chandara jangi, Boburning ruboiysi va qissa yakuni',
    lesson: [
      {
        title: 'Halol luqma',
        text: 'Bobur Hofiz Ko‘ykiyni chaqirib, bakovullar undan ranjiganini aytadi: olim saroy taomlaridan bir luqma ham yemaydi, ko‘chada suv tashib, yer supurib yuradi.',
        rule: 'Hofiz Ko‘ykiy naqshbandiya tariqatiga ko‘ra yashaydi: o‘zganing minnatisiz, o‘z mehnati bilan topilgan narsagina halol. Bobur buni «Qachon bu bandalig‘ xojalig‘ bila rost kelur?!» degan hikmat bilan tasdiqlaydi.',
        ruleLabel: 'Tahlil',
        note: 'Olim mulozimlarni ham qaytaradi: «Men bir Olloh quli, o‘zim qul bo‘lganim holda yana qanday qul saqlashga haddim sig‘sin?»',
      },
      {
        title: 'Chandara jangi va Boburning iztirobi',
        text: 'Bobur Chandara qal’asidagi jangni eslaydi: qurshovda qolgan o‘n besh nafar hind askari asir tushmaslik uchun o‘z jonini qurbon qiladi.',
        rule: 'Bobur anglaydi: «Men ularning faqat jismlarini bo‘ysundira olur ekanman, ruhlarini emas. Ular o‘z yurtidan judo bo‘lishdan ko‘ra o‘limni afzal ko‘rdilar. Men esa o‘zga yurtni o‘z yurtimdan afzal bildim...»',
        ruleLabel: 'Boburning e’tirofi',
        note: 'Shundan beri Boburning darvish bo‘lib, hamma narsadan etak silkib ketgisi keladi; qalandar libosida bo‘lsa ham vatanga qaytishni orzu qiladi.',
      },
      {
        title: 'Boburning ruboiysi',
        text: 'Kasal Bobur oqshom yozgan ruboiysini o‘qib beradi. A’yonlar uni «oshiqona go‘zal lutf» deb maqtashadi, faqat Hofiz Ko‘ykiy bu misralar umri so‘nggi manzilga borayotgan qalbning hisobi ekanini anglaydi.',
        poem: {
          lines: [
            'Yo qahr-u g‘azab birla meni tufroq qil,',
            'Yo bahri inoyatingda mustag‘roq qil.',
            'Yo Rab, sengadur yuzim, qaro, xoh oq qil,',
            'Har nav’ sening rizong erur, andoq qil.',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
      },
      {
        title: 'Qissa yakuni',
        list: [
          'Bobur olimga ko‘ngli tilagan kitoblarni olib ketishga ruxsat beradi.',
          'Xayrlashuvda ko‘z yoshini yashirmay: «Sizga nechog‘li havasim kelishini bilsangiz edi!» deydi.',
          'Karvon Hindiston sarhadidan chiqqanda chopar Boburning vafoti xabarini yetkazadi.',
          'Hofiz Ko‘ykiy kichik karvon bilan Sharq sari — vatanga yo‘l oladi.',
        ],
        note: 'Qissa Boburning «Sharq sori gar yiroqtur...» degan misrasi bilan yakunlanadi: vatan uzoq bo‘lsa ham, ko‘ngil o‘sha tomonda.',
      },
      {
        title: 'Tabiat tasviri (peyzaj)',
        table: {
          head: ['Peyzaj', 'Izoh'],
          rows: [
            ['Ufq quyoshni bag‘riga dafn etdi; bulutlar ko‘ksi qonga to‘ldi', 'Boburning mahzun ruhiy holatiga uyg‘un'],
            ['Mag‘ribdan shamol turdi, gullarning boshi egildi', 'Saodat sohili haqidagi o‘ychan suhbat, so‘nish kayfiyati'],
            ['Bog‘i Nurafshon avvalgidek shovullar edi', 'Inson ketadi, dunyo davom etadi'],
            ['Bepoyon sahro, olov sochgan quyosh', 'Hofiz Ko‘ykiyning yolg‘izligi va uzoq yo‘l'],
          ],
        },
      },
      {
        title: 'Hofiz Ko‘ykiy — tarixiy shaxs',
        text: 'Ko‘hakiy Sulton Muhammad Hofiz Toshkandiy (1490–1584) — tarixchi, huquqshunos, tarjimon. Ali Qushchining nabirasi, parkentlik ziyoli Mirzo Kamoliddin oilasida tug‘ilgan.',
        list: [
          'Jug‘rofiya, handasa, riyoziyot, falsafa, mantiq, fiqh va adabiyot bilimdoni.',
          'O‘ndan ziyod asar yozgan.',
          '1528-yili to‘y munosabati bilan Toshkentdan Boburning huzuriga yuborilgan.',
          'Bobur «Boburnoma»da Hofiz Toshkandiyga in’omlar berilganini yozadi.',
        ],
      },
      {
        title: 'Yakuniy muhokama',
        list: [
          'Boburga xos qaysi fazilatlar uni ham shoh, ham olim qilgan?',
          '«Qachon bu bandalig‘ xojalig‘ bila rost kelur» jumlasini qanday izohlaysiz?',
          'Tug‘ilgan joy sog‘inchi sizni ham qiynaganmi? Qalbingizdan nelar o‘tgan?',
          'Asardan obrazlar ruhiyatiga mos peyzajlarni toping va izohlang.',
        ],
      },
    ],
    pairs: [
      ['Halol luqma', 'O‘z mehnati bilan topilgan narsa'],
      ['Naqshbandiya', 'Hofiz Ko‘ykiy tutgan tariqat'],
      ['Chandara', 'Bobur eslagan qattol jang'],
      ['Qalandar libosi', 'Bobur shu holda qaytishni orzu qiladi'],
      ['Ruboiy', 'Bobur so‘nggi kunlarda o‘qigan she’r'],
      ['Ali Qushchi', 'Hofiz Ko‘ykiyning bobosi'],
      ['1528-yil', 'Hofiz Toshkandiy Boburga yuborilgan'],
      ['Peyzaj', 'Tabiat tasviri'],
    ],
    quiz: [
      { q: 'Hofiz Ko‘ykiy nega saroy taomini yemaydi?', options: ['faqat o‘z mehnati bilan topganini halol sanaydi', 'kasal edi', 'taom yoqmadi', 'ro‘za tutgan'], answer: 0 },
      { q: 'Hofiz Ko‘ykiy qaysi tariqatga mansub?', options: ['naqshbandiya', 'yassaviya', 'kubraviya', 'qodiriya'], answer: 0 },
      { q: 'Chandara jangida hind askarlari nima qildi?', options: ['asir tushmaslik uchun jonini qurbon qildi', 'taslim bo‘ldi', 'qochib ketdi', 'Boburga qo‘shildi'], answer: 0 },
      { q: 'Bobur oxirida qanday holda vatanga qaytishni orzu qiladi?', options: ['qalandar libosida', 'katta qo‘shin bilan', 'elchi sifatida', 'savdogar bo‘lib'], answer: 0 },
      { q: 'Ruboiyning asl dardini kim angladi?', options: ['Hofiz Ko‘ykiy', 'Yusufiy', 'Forig‘iy', 'a’yonlar'], answer: 0 },
      { q: 'Hofiz Ko‘ykiy kimning nabirasi?', options: ['Ali Qushchining', 'Navoiyning', 'Ulug‘bekning', 'Lutfiyning'], answer: 0 },
      { q: 'Boburning vafoti xabari qachon keladi?', options: ['karvon Hindiston sarhadidan chiqqanda', 'saroyda', 'Toshkentda', 'yo‘l boshida'], answer: 0 },
    ],
    sort: {
      categories: ['Hofiz Ko‘ykiyning fazilati', 'Boburning iztirobi'],
      items: [
        { text: 'halol mehnat bilan yashash', cat: 0 }, { text: 'o‘zga yurtni afzal bilgani', cat: 1 },
        { text: 'mulozim saqlamaslik', cat: 0 }, { text: 'Chandara jangi xotirasi', cat: 1 },
        { text: 'ruboiyning dardini anglash', cat: 0 }, { text: 'saltanat tilsimi', cat: 1 },
      ],
    },
    qa: [
      { q: '«Qachon bu bandalig‘ xojalig‘ bila rost kelur» jumlasi nimani anglatadi?', a: 'Kishi bir vaqtning o‘zida ham qul (banda), ham xo‘ja bo‘la olmaydi; kamtarlik va boshqalarga hukmronlik sig‘ishmaydi.' },
      { q: 'Chandara jangidan keyin Bobur nimani angladi?', a: 'Jismlarni bo‘ysundirsa ham, ruhlarni bo‘ysundirolmasligini va o‘zi o‘zga yurtni o‘z yurtidan afzal bilganini.' },
      { q: 'Nega a’yonlar ruboiyni «oshiqona lutf» deb maqtashdi?', a: 'Ular uning chuqur dardini, so‘nggi hisob ekanini tushunmadi.' },
      { q: 'Peyzaj asarda qanday vazifa bajaradi?', a: 'Qahramonlarning ruhiy holatini ochadi, kayfiyatni kuchaytiradi.' },
      { q: 'Bobur xayrlashuvda nega Hofiz Ko‘ykiyga havas qiladi?', a: 'U ozod, vatanga qaytadi; Bobur esa saltanat tilsimida qolgan.' },
    ],
    sequences: [
      {
        title: 'Qissa yakuniy voqealari',
        items: [
          'Bobur olimdan taom yemaslik sababini so‘raydi',
          'Bobur Chandara jangini eslab iztirob chekadi',
          'Kasal Bobur ruboiysini o‘qiydi',
          'Hofiz Ko‘ykiy Bobur bilan xayrlashadi',
          'Chopar Boburning vafoti xabarini keltiradi',
          'Hofiz Ko‘ykiy Sharq sari yo‘l oladi',
        ],
      },
    ],
    odd: [
      { items: ['halol mehnat', 'kamtarlik', 'ilmga ixlos', 'mulozim saqlash'], answer: 3, why: 'Hofiz Ko‘ykiy mulozim saqlashdan bosh tortdi.' },
      { items: ['ruboiy', 'g‘azal', 'tuyuq', 'qissa'], answer: 3, why: 'Qissa — nasriy janr; qolganlari she’riy janrlar.' },
      { items: ['Panipat', 'Chandara', 'Obiburdon', 'Enasoy'], answer: 3, why: 'Enasoy «Oq kema»dagi daryo; qolganlari Bobur hayotiga oid joylar.' },
    ],
    debate: [
      { claim: 'Hofiz Ko‘ykiy shoh taomini rad etib, mezbonni xafa qildi.', pro: 'Mehmonning mezbon taomini rad etishi odobga zid.', con: 'U o‘z e’tiqodiga sodiq qoldi; halollik odobdan ham yuqori.' },
      { claim: 'Bobur o‘z hayotida baxtli inson bo‘lgan.', pro: 'U buyuk saltanat qurgan, shoir va olim sifatida tan olingan.', con: 'U vatan sog‘inchi, iztirob va pushaymonlik bilan o‘tgan.' },
    ],
    creative: [
      { task: 'Hofiz Ko‘ykiy Toshkentga qaytib, shogirdlariga Bobur haqida birinchi nima dedi? 2 gap.', time: 90 },
      { task: 'Qissadagi bir peyzajni tanlab, uni doskaga 3 ta rang bilan chizing va kayfiyatini tushuntiring.', time: 120 },
      { task: '«Halol luqma» haqida bugungi o‘quvchi hayotidan bitta misol keltiring.', time: 60 },
    ],
  },
];

/* --- 8-sinf Adabiyot: 25–36-darslar (darslik 2025, 108–135-betlar; BSB/CHSB kiritilmagan) --- */
const ADABIYOT_8_P3 = [
  /* ===================== 25 ===================== */
  {
    id: 'adab-navoiy-1',
    source: 'II chorak • 25-dars • 108–111-betlar',
    title: 'Alisher Navoiyning lirik merosi. G‘azallar',
    short: '«So‘z mulkining sultoni», devonlari va «Kimki bir ko‘ngli buzug‘ning...» g‘azali',
    lesson: [
      {
        title: 'Alisher Navoiy (1441–1501)',
        text: 'Shoir, olim, faylasuf, davlat arbobi. Turkiy va forsiy tillarda birday mohirlik bilan ijod qilgan, «So‘z mulkining sultoni» deya ulug‘langan buyuk mutafakkir.',
        list: [
          '1441-yili Xurosonning madaniy markazi Hirotda tug‘ilgan.',
          'Otasi G‘iyosiddin Muhammad temuriylar saroyida yuqori lavozimli amaldor bo‘lgan.',
          'Tog‘alari Kobuliy va G‘aribiy ham she’r yozgan.',
          'Bolaligida Farididdin Attorning 4600 baytli «Mantiq ut-tayr» («Qush tili») dostonini yod bilgan.',
          'Lutfiy kabi ulug‘ shoirlar e’tirofiga sazovor bo‘lgan.',
        ],
        note: 'Xuroson — «kun chiqish, sharq» degan ma’noni anglatadi. Navoiy o‘z hisobidan madrasa, masjid va ko‘priklar qurdirgan.',
      },
      {
        title: 'Navoiyning merosi',
        table: {
          head: ['Asar', 'Ahamiyati'],
          rows: [
            ['Lirik devonlar', 'Zamon va makon tanlamaydigan she’riyat'],
            ['«Xamsa»', 'Besh dostondan iborat buyuk turkum'],
            ['«Muhokamat ul-lug‘atayn»', '«Ikki til muhokamasi» — o‘zbek adabiy tili mavqeyini mustahkamlagan risola'],
          ],
        },
        rule: '«Alisher Navoiy so‘z bobida yetuklik maydonining chavandozidir.» — tarixchi G‘iyosiddin Xondamir',
        ruleLabel: 'Zamondoshi e’tirofi',
      },
      {
        title: 'Navoiy devonlari',
        table: {
          head: ['Devon', 'Ma’nosi va tuzilgan vaqti'],
          rows: [
            ['«Ilk devon»', 'Dastlabki devon; muxlislari 1465–1466-yillarda tuzgan'],
            ['«Oqqo‘yunli muxlislar devoni»', '1471-yil; 2012-yilda A. Erkinov fanga ma’lum qilgan'],
            ['«Badoye’ ul-bidoya»', '«Go‘zallikning boshlanishi»; 1470–1480-yillar, Husayn Boyqaro topshirig‘i bilan'],
            ['«Navodir un-nihoya»', '«Nihoyasiz nodirliklar»; 1480–1487-yillar'],
            ['«Xazoyin ul-maoniy»', '«Ma’nolar xazinasi»; 1492–1498-yillar, to‘rt devondan iborat kulliyot'],
            ['«Devoni Foniy»', 'Forsiy she’rlar (Foniy taxallusi), 12 ming misradan ortiq'],
          ],
        },
      },
      {
        title: 'Kichik janrlar: ruboiy, qit’a, fard',
        poem: {
          lines: [
            'Har kimki chuchuk so‘z elga izhor aylar,',
            'Har nechaki ag‘yordurur, yor aylar,',
            'So‘z qattig‘i el ko‘ngliga ozor aylar,',
            'Yumshoqi ko‘ngullarni giriftor aylar.',
          ],
          author: 'Alisher Navoiy, ruboiy',
        },
        table: {
          head: ['Janr', 'Belgisi', 'Misol'],
          rows: [
            ['Ruboiy', '4 misra, a-a-b-a qofiyalanadi', '«Har kimki chuchuk so‘z...»'],
            ['Qit’a', '2 va undan ortiq bayt, matlasiz, falsafiy mazmun', '«Kamolot kasbkim...»'],
            ['Fard', 'Bir baytli she’r, tugal fikr', '«Kishi aybin yuziga qilma izhor...»'],
          ],
        },
      },
      {
        title: '«Kimki bir ko‘ngli buzug‘ning...» g‘azali',
        poem: {
          lines: [
            'Kimki bir ko‘ngli buzug‘ning xotirin shod aylagay,',
            'Oncha borkim, Ka’ba vayron bo‘lsa, obod aylagay.',
          ],
          author: 'Alisher Navoiy (matla)',
        },
        rule: 'Matla g‘oyasi: ko‘ngli vayron bir insonni shod qilish — vayron bo‘lgan Ka’bani obod qilish bilan barobar savob. Inson ko‘ngli muqaddas.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'G‘azal baytlari tahlili',
        table: {
          head: ['Bayt mazmuni', 'Izoh'],
          rows: [
            ['Ozod bo‘lsam ham, yor «bandam» desa', 'Bir qulni ozod qilgandek quvonaman — yorga bandalik eng oliy erkinlik'],
            ['Sabr varaqlarini bir oh barbod qiladi', 'Ishq kuchi sabr-u bardoshdan ustun'],
            ['Shayxdan riyo o‘rganiladi, haq yo‘l ko‘rsatuvchi pir qani?', 'Ikkiyuzlamachilikka tanqid, haqiqiy yo‘lboshchini izlash'],
            ['Odam avlodida odamiylik odati kam', 'Inson bo‘lish — odam suratida tug‘ilish emas, odamiylik'],
          ],
        },
        note: 'Lug‘at: mu’tod — o‘rganish, odat; dayr — dunyo; irshod — to‘g‘ri yo‘l ko‘rsatish; sheva — odat; kin — adovat.',
      },
      {
        title: 'Muhokama',
        list: [
          'G‘azal matlasida shoir qanday g‘oyani ilgari surmoqda?',
          '«Odam avlodida kamdur odamiylig‘ shevasi» misrasida qanday illatlar nazarda tutilgan?',
          'G‘azaldagi qaysi baytni hayotingizda shior qilib olardingiz?',
          'Navoiyning so‘zga munosabati ruboiy va g‘azalda qanday ifodalangan?',
          'G‘azalning radifini aniqlang va nasriy bayonini tuzing.',
        ],
      },
    ],
    pairs: [
      ['Alisher Navoiy', '«So‘z mulkining sultoni»'],
      ['Hirot', 'Navoiy tug‘ilgan shahar'],
      ['«Mantiq ut-tayr»', 'Navoiy bolaligida yod olgan doston'],
      ['«Muhokamat ul-lug‘atayn»', '«Ikki til muhokamasi»'],
      ['«Xazoyin ul-maoniy»', '«Ma’nolar xazinasi»'],
      ['Foniy', 'Forsiy she’rlardagi taxallus'],
      ['Ruboiy', 'To‘rt misrali she’r'],
      ['Fard', 'Bir baytli she’r'],
    ],
    quiz: [
      { q: 'Navoiy qaysi yili tug‘ilgan?', options: ['1441', '1366', '1483', '1501'], answer: 0 },
      { q: 'Navoiy qaysi shaharda tug‘ilgan?', options: ['Hirot', 'Samarqand', 'Buxoro', 'Toshkent'], answer: 0 },
      { q: 'Navoiyni «so‘z bobida yetuklik maydonining chavandozi» degan tarixchi?', options: ['Xondamir', 'Bobur', 'Lutfiy', 'Jomiy'], answer: 0 },
      { q: '«Xazoyin ul-maoniy» nechta devondan iborat?', options: ['to‘rt', 'bir', 'besh', 'ikki'], answer: 0 },
      { q: 'Navoiy forsiy she’rlarida qaysi taxallusni qo‘llagan?', options: ['Foniy', 'Lutfiy', 'Fitrat', 'Mashrab'], answer: 0 },
      { q: 'Bir baytli she’r qanday ataladi?', options: ['fard', 'ruboiy', 'qit’a', 'g‘azal'], answer: 0 },
      { q: '«Kimki bir ko‘ngli buzug‘ning» g‘azalida ko‘ngil shod qilish nimaga tenglashtiriladi?', options: ['Ka’bani obod qilishga', 'boylikka', 'jangda g‘alabaga', 'kitob yozishga'], answer: 0 },
      { q: '«Oqqo‘yunli muxlislar devoni»ni kim fanga ma’lum qilgan?', options: ['Aftondil Erkinov', 'Hodi Zarif', 'Fitrat', 'Xondamir'], answer: 0 },
    ],
    sort: {
      categories: ['Navoiy asari', 'Boshqa muallif asari'],
      items: [
        { text: '«Xamsa»', cat: 0 }, { text: '«Mantiq ut-tayr»', cat: 1 },
        { text: '«Muhokamat ul-lug‘atayn»', cat: 0 }, { text: '«Boburnoma»', cat: 1 },
        { text: '«Badoye’ ul-bidoya»', cat: 0 }, { text: '«Saodat sohili»', cat: 1 },
        { text: '«Nasoyim ul-muhabbat»', cat: 0 }, { text: '«Sensan sevarim»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nima uchun Navoiy «So‘z mulkining sultoni» deb ataladi?', a: 'Turkiy va forsiy tillarda tengsiz mahorat bilan ijod qilgani, o‘zbek adabiy tilini yuksaltirgani uchun.' },
      { q: 'Navoiyning beshta devonini ayting.', a: '«Ilk devon», «Badoye’ ul-bidoya», «Navodir un-nihoya», «Xazoyin ul-maoniy», «Devoni Foniy».' },
      { q: 'Ruboiyda Navoiy so‘z haqida qanday fikr aytadi?', a: 'Shirin so‘z begonani ham do‘st qiladi, qattiq so‘z ko‘ngilga ozor beradi, yumshoq so‘z ko‘ngillarni rom etadi.' },
      { q: '«Odam ermas, ulki mayli odamizod aylagay» fikrini izohlang.', a: 'Odamlarga mehr qo‘ymaydigan, ularni yaxshi ko‘rmaydigan kishi haqiqiy inson emas.' },
      { q: 'Navoiy xalq uchun qanday ishlar qilgan?', a: 'O‘z hisobidan madrasa, masjid, ko‘priklar qurdirgan, ilm va san’at ahlini qo‘llagan.' },
    ],
    sequences: [
      {
        title: 'Navoiy devonlarini tuzilish tartibida joylang',
        items: ['«Ilk devon»', '«Oqqo‘yunli muxlislar devoni»', '«Badoye’ ul-bidoya»', '«Navodir un-nihoya»', '«Xazoyin ul-maoniy»'],
      },
    ],
    odd: [
      { items: ['ruboiy', 'qit’a', 'fard', 'qissa'], answer: 3, why: 'Qissa — nasriy janr; qolganlari Navoiy ijod qilgan she’riy janrlar.' },
      { items: ['Hirot', 'Xuroson', 'Astrobod', 'Elzas'], answer: 3, why: 'Elzas — Fransiyadagi o‘lka, «So‘nggi saboq»da.' },
      { items: ['«Badoye’ ul-bidoya»', '«Navodir un-nihoya»', '«Xazoyin ul-maoniy»', '«Mantiq ut-tayr»'], answer: 3, why: '«Mantiq ut-tayr» — Attorning dostoni.' },
    ],
    debate: [
      { claim: 'Bir insonning ko‘nglini ko‘tarish — eng katta savob ish.', pro: 'Navoiy uni Ka’bani obod qilishga tenglashtiradi.', con: 'Ko‘pchilikka foyda keltiradigan ishlar (maktab, ko‘prik) undan ham muhim.' },
      { claim: 'Chuchuk (yumshoq) so‘z har doim qattiq so‘zdan yaxshi.', pro: 'U dushmanni ham do‘st qiladi.', con: 'Ba’zan haqiqatni qattiq bo‘lsa ham aytish kerak.' },
    ],
    creative: [
      { task: 'Bugun kimningdir «ko‘ngli buzug‘»ini shod qilish uchun sinfda qila oladigan 3 ta oddiy ishni ayting.', time: 60 },
      { task: 'Navoiy ruboiysidagi fikrni bugungi ijtimoiy tarmoqlar uchun qisqa shiorga aylantiring.', time: 90 },
      { task: 'Navoiyning zamonaviy maktab o‘quvchisiga yozgan bir jumlalik maslahatini o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 26 ===================== */
  {
    id: 'adab-navoiy-2',
    source: 'II chorak • 26-dars • 112–116-betlar',
    title: 'Alisher Navoiy g‘azallari tahlili',
    short: '«Kecha kelgumdur...», «Qoshi yosinmu deyin...», «Qaro ko‘zum...»',
    lesson: [
      {
        title: '«Kecha kelgumdur...»',
        poem: {
          lines: [
            'Kecha kelgumdur debon ul sarvi gulro‘ kelmadi,',
            'Ko‘zlarimg‘a kecha tong otquncha uyqu kelmadi.',
          ],
          author: 'Alisher Navoiy (matla)',
        },
        text: 'Oshiq yor va’da qilgan kecha uni tong otguncha kutadi. Har lahza yo‘lga chiqib intizor bo‘ladi, joni og‘ziga keladi, ammo yor kelmaydi.',
        note: 'Sarvi gulro‘ — sarv qomatli, gul yuzli; badxo‘ — yomon fe’lli; tolibi sodiq — chin izlovchi.',
      },
      {
        title: 'Tazod va mubolag‘a',
        rule: 'Tazod — bir-biriga zid ma’noli so‘zlarni qo‘llash san’ati. G‘azalda yorning oydek yorug‘ yuzi bilan oshiqning qorong‘u ro‘zg‘ori, yig‘i bilan kulgu yonma-yon keladi.',
        ruleLabel: 'Nazariy ma’lumot',
        list: [
          'Yor yuzi oydin, oshiq ro‘zg‘ori qorong‘u — tazod.',
          'Oshiq devonavor yig‘laydi, uni ko‘rgan kulgidan o‘zini tutolmaydi — tazod.',
          'Ko‘zdan suv emas, qon kelishi — mubolag‘a, iztirob cho‘qqisi.',
          'Maqta’dagi «boda» — mumtoz she’riyatda ilohiy ishq va ma’rifat ramzi.',
        ],
      },
      {
        title: '«Qoshi yosinmu deyin...»',
        poem: {
          lines: [
            'Qoshi yosinmu deyin, ko‘zi qarosinmu deyin,',
            'Ko‘ngluma har birining dard-u balosinmu deyin?!',
          ],
          author: 'Alisher Navoiy (matla)',
        },
        text: 'G‘azal deyarli to‘liq so‘roq gaplardan tuzilgan. Oshiq yorning qaysi go‘zalligini tilga olishni bilmay hayron: qoshimi, ko‘zimi, kipriki, zulfi, xoli, qaddi...',
        note: 'Lug‘at: kudurat — g‘am, g‘ashlik; safo — poklik; hajri nabard — hijron jangi; dom — tuzoq; ko‘nglak — ko‘ylak; qabo — uzun ust kiyim; shikanj — azob.',
      },
      {
        title: '«Qoshi yosinmu deyin» tahlili',
        table: {
          head: ['Bayt', 'Mazmuni'],
          rows: [
            ['1-bayt', 'Yorning qoshi va ko‘zi — ko‘ngilning dard-u balosi'],
            ['5-bayt', 'Moviy ko‘ylak ustidagi gulrang qabo — yorning nafis qiyofasi, ranglar uyg‘unligi'],
            ['6-bayt', 'Charx (osmon) ranji va dahr (zamon) azobi — oshiq dardiga butun olam qo‘shiladi'],
            ['Maqta’', 'Matlaning birinchi misrasi qaytariladi — radd ul-matla san’ati'],
          ],
        },
        rule: 'So‘roq gaplar oshiqning hayrati va iztirobini kuchaytiradi: javob yo‘q, chunki yorning har bir go‘zalligi birdek dard beradi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: '«Qaro ko‘zum...»',
        poem: {
          lines: [
            'Qaro ko‘zum, kel-u mardumlig‘ emdi fan qilg‘il,',
            'Ko‘zum qarosida mardum kibi vatan qilg‘il.',
          ],
          author: 'Alisher Navoiy (matla)',
        },
        text: 'Oshiq yorni ko‘zining qorachig‘ida — «mardum»dek vatan tutishga chorlaydi. Mardum so‘zi ikki ma’noda: «ko‘z qorachig‘i» va «odamiylik». Bu so‘z o‘yini — tajnis san’ati.',
        note: 'Ko‘hkan — tog‘ qazuvchi, Farhodga ishora (talmeh). Gulob — gul suvi. Rasan — arqon.',
      },
      {
        title: 'Muhokama',
        list: [
          'Yor yo‘liga intizor ko‘zlardan qon kelishi qanday manzarani gavdalantiradi?',
          'Navoiy yorni «sarvi gulro‘» deb, yana «badxo‘» deb atashiga qanday qaraysiz?',
          'Nega shoir «Qoshi yosinmu deyin» baytlarini so‘roq gaplardan tuzgan?',
          'Qosh, ko‘z, kiprik, xol, yuz so‘zlari g‘azalda qanday badiiy vazifa bajargan?',
          'Uyga vazifa: «Qoshi yosinmu deyin...» g‘azalini yod oling.',
        ],
      },
    ],
    pairs: [
      ['Sarvi gulro‘', 'Sarv qomatli, gul yuzli'],
      ['Badxo‘', 'Yomon fe’lli'],
      ['Tazod', 'Zid so‘zlarni qo‘llash'],
      ['Kudurat', 'g‘am, g‘ashlik'],
      ['Dom', 'tuzoq'],
      ['Mardum', 'ko‘z qorachig‘i / odamiylik'],
      ['Ko‘hkan', 'Farhodga ishora'],
      ['Boda', 'Ilohiy ishq ramzi'],
    ],
    quiz: [
      { q: '«Kecha kelgumdur» g‘azalida oshiq qachongacha uxlamaydi?', options: ['tong otguncha', 'yarim tungacha', 'uch kun', 'bir hafta'], answer: 0 },
      { q: 'Yor yuzi oydin, oshiq ro‘zg‘ori qorong‘u — qaysi san’at?', options: ['tazod', 'tanosib', 'takrir', 'talmeh'], answer: 0 },
      { q: '«Qoshi yosinmu deyin» g‘azali asosan qanday gaplardan tuzilgan?', options: ['so‘roq gaplardan', 'buyruq gaplardan', 'darak gaplardan', 'atov gaplardan'], answer: 0 },
      { q: '«Dom» so‘zining ma’nosi?', options: ['tuzoq', 'uy', 'tom', 'qo‘ng‘iroq'], answer: 0 },
      { q: '«Qaro ko‘zum» g‘azalidagi «ko‘hkan» kimga ishora?', options: ['Farhodga', 'Majnunga', 'Rustamga', 'Iskandarga'], answer: 0 },
      { q: '«Mardum» so‘zining ikki ma’nosi?', options: ['ko‘z qorachig‘i va odamiylik', 'tog‘ va dasht', 'yor va raqib', 'kun va tun'], answer: 0 },
      { q: '«Badxo‘» nimani bildiradi?', options: ['yomon fe’lli', 'go‘zal', 'sodiq', 'aqlli'], answer: 0 },
    ],
    sort: {
      categories: ['Yor tasviri', 'Oshiq holati'],
      items: [
        { text: 'sarvi gulro‘', cat: 0 }, { text: 'tong otguncha uyqusizlik', cat: 1 },
        { text: 'qoshi yosin, ko‘zi qaro', cat: 0 }, { text: 'ko‘zdan qon kelishi', cat: 1 },
        { text: 'moviy ko‘nglak, gulrang qabo', cat: 0 }, { text: 'devonavor yig‘lash', cat: 1 },
      ],
    },
    qa: [
      { q: '«Kecha kelgumdur» g‘azalida tazod qanday vazifa bajaradi?', a: 'Yor go‘zalligi va oshiq iztirobini qarama-qarshi qo‘yib, kechinmani kuchaytiradi.' },
      { q: 'Ko‘zdan suv emas, qon kelishi nimani bildiradi?', a: 'Oshiq iztirobining eng yuqori darajasini, butun vujudi bilan qiynalayotganini.' },
      { q: 'Nega «Qoshi yosinmu deyin» so‘roq gaplardan tuzilgan?', a: 'Oshiqning hayrati va qaysi go‘zallikni tilga olishni bilmay qolganini ko‘rsatish uchun.' },
      { q: '«Qaro ko‘zum» g‘azalidagi «mardum» so‘zi qanday san’atga asos bo‘lgan?', a: 'Tajnisga: ko‘z qorachig‘i va odamiylik ma’nolarida o‘ynalgan.' },
      { q: 'Mumtoz she’riyatda «boda» nimaning ramzi?', a: 'Ilohiy ishq va ma’rifatning.' },
    ],
    odd: [
      { items: ['qosh', 'ko‘z', 'kiprik', 'qilich'], answer: 3, why: 'Qolganlari yor yuzi tasviriga oid — tanosib.' },
      { items: ['tazod', 'tanosib', 'radd ul-matla', 'tugun'], answer: 3, why: 'Tugun — syujet elementi.' },
      { items: ['Farhod', 'Majnun', 'Yusuf', 'Frans'], answer: 3, why: 'Frans — «So‘nggi saboq» qahramoni; qolganlari mumtoz she’riyatdagi talmeh obrazlari.' },
    ],
    debate: [
      { claim: 'Oshiq yomon fe’lli («badxo‘») yorni sevishda davom etmasligi kerak.', pro: 'Jafokor yor sevgiga loyiq emas.', con: 'Mumtoz she’riyatda yor jafosi — ishqni sinash, chin oshiq undan qaytmaydi.' },
      { claim: 'Mumtoz g‘azallarni yod olish shart emas, mazmunini bilish kifoya.', pro: 'Yod olish vaqt oladi, asosiysi tushunish.', con: 'Yod olingan bayt nutqni boyitadi, xotirani mustahkamlaydi, ohangni his qildiradi.' },
    ],
    creative: [
      { task: '«...mu deyin?» qolipida yaqin insoningiz haqida 2 ta so‘roq misra tuzing.', time: 90 },
      { task: '«Qoshi yosinmu deyin» g‘azalidagi yor qiyofasini (moviy ko‘ylak, gulrang qabo) 3 rang bilan doskaga chizing.', time: 120 },
      { task: 'Bir so‘zni ikki ma’noda qo‘llab (tajnis kabi) qiziq gap tuzing.', time: 60 },
    ],
  },

  /* ===================== 27 ===================== */
  {
    id: 'adab-sanat',
    source: 'II chorak • 27-dars • 114–115-betlar',
    title: 'Nazariy ma’lumot: she’riy san’atlar',
    short: 'Takrir, tanosib, radd ul-matla va takrorlash',
    lesson: [
      {
        title: 'She’riy san’atlar nima uchun kerak?',
        text: 'Ijodkor salohiyati haqida so‘z borganda, uning nimani tasvirlagani emas, asosan qanday tasvirlaganiga e’tibor qaratilgan.',
        rule: 'She’riy (badiiy) san’atlar — asar g‘oyasining ta’sirchan ifodalanishiga, timsollarning yorqin gavdalanishiga, misralarning nazokati va musiqiyligiga xizmat qiluvchi tasvir vositalari.',
        ruleLabel: 'Asosiy fikr',
        note: 'Ular o‘zbek mumtoz adabiyotining milliyligi, latofati, rang-barangligi va jozibadorligini ifodalaydi.',
      },
      {
        title: 'Takrir',
        rule: 'Takrir — «takrorlash» ma’nosidagi she’riy san’at: she’rda u yoki bu so‘zni takror qo‘llash orqali uning ma’nosi va mohiyatini ta’kidlab ko‘rsatish.',
        ruleLabel: 'Ta’rif',
        poem: {
          lines: [
            'Ishqi dardinmu deyin, hajri nabardinmu deyin,',
            'Bu qatiq dard aro vaslining davosinmu deyin?!',
          ],
          author: 'Alisher Navoiy',
        },
        note: '«Qoshi yosinmu deyin...» g‘azalida takrir ustuvor: «deyin» so‘zi har misrada ikki martadan qaytariladi.',
      },
      {
        title: 'Tanosib',
        rule: 'Tanosib (arabcha — «mos, mutanosib, daxldor») — shoirning mantiqan bir-biriga bog‘liq, bir-birini taqozo etadigan so‘zlardan foydalanishi.',
        ruleLabel: 'Ta’rif',
        poem: {
          lines: [
            'Ko‘zi qahrinmu deyin, kirpiki zahrinmu deyin,',
            'Bu kudurat ichra ruxsori safosinmu deyin?!',
          ],
          author: 'Alisher Navoiy',
        },
        note: '«Ko‘z» so‘zi o‘z-o‘zidan «kirpik», «ruxsor» (yuz) so‘zlarini taqozo etadi — ular bir guruh so‘zlar.',
      },
      {
        title: 'Radd ul-matla',
        rule: 'Radd ul-matla (arabcha — «matlaning takrorlanishi») — g‘azal yoki qasida matlasining birinchi misrasi maqta’da yoki boshqa baytlarda qayta keltirilishi.',
        ruleLabel: 'Ta’rif',
        table: {
          head: ['O‘rni', 'Misra'],
          rows: [
            ['Matlada', 'Qoshi yosinmu deyin, ko‘zi qarosinmu deyin'],
            ['Maqta’da', 'Ey Navoiy, dema qosh-u ko‘zining vasfini, ayt: Qoshi yosinmu deyin, ko‘zi qarosinmu deyin'],
          ],
        },
        note: 'Bunday takror badiiy maqsadda: matlada ilgari surilgan g‘oya rivojlantiriladi va yakunda yana urg‘u bilan ta’kidlanadi.',
      },
      {
        title: 'Takrorlash: barcha o‘rganilgan san’atlar',
        table: {
          head: ['San’at', 'Mohiyati', 'Misol'],
          rows: [
            ['Tashbih', 'O‘xshatish', 'oy yuzli yor; yoydek qomat'],
            ['Tazod', 'Zid so‘zlar', 'oydin yuz — qorong‘u ro‘zg‘or'],
            ['Mubolag‘a', 'Bo‘rttirish', 'ko‘zdan qon kelishi'],
            ['Talmeh', 'Tarixiy shaxs, afsonaga ishora', 'Ya’qub, Farhod (ko‘hkan)'],
            ['Irsoli masal', 'Maqol keltirish', '«Charog‘ tubi qorong‘u»'],
            ['Tajnis', 'Shakldosh so‘z o‘yini', 'mardum — qorachiq / odamiylik'],
            ['Takrir', 'So‘z takrori', '«...mu deyin»'],
            ['Tanosib', 'Bog‘liq so‘zlar guruhi', 'ko‘z — kiprik — ruxsor'],
            ['Radd ul-matla', 'Matla misrasining qaytishi', '«Qoshi yosinmu deyin»'],
          ],
        },
      },
      {
        title: 'Topshiriq',
        list: [
          'Mavzu davomida o‘rganilgan g‘azallardan tanosib, takrir, tazod va tashbihga misollar toping.',
          'Jadval tuzing: san’at nomi — misol — vazifasi.',
          'Lutfiyning «Meni shaydo qiladurg‘on» g‘azalida takrir bormi? («bu ko‘nguldur, bu ko‘ngul»)',
        ],
      },
    ],
    pairs: [
      ['Takrir', 'So‘zni takror qo‘llash'],
      ['Tanosib', 'Bog‘liq so‘zlar guruhi'],
      ['Radd ul-matla', 'Matla misrasining maqta’da qaytishi'],
      ['Tashbih', 'O‘xshatish'],
      ['Tazod', 'Zid so‘zlar'],
      ['Talmeh', 'Tarixiy shaxs yoki afsonaga ishora'],
      ['Tajnis', 'Shakldosh so‘z o‘yini'],
      ['Irsoli masal', 'Maqol keltirish'],
    ],
    quiz: [
      { q: 'So‘zni takror qo‘llab ma’noni ta’kidlash san’ati?', options: ['takrir', 'tanosib', 'tazod', 'talmeh'], answer: 0 },
      { q: '«Tanosib» so‘zining ma’nosi?', options: ['mos, mutanosib', 'qarama-qarshi', 'takrorlash', 'nazar solmoq'], answer: 0 },
      { q: '«Radd ul-matla» nimani bildiradi?', options: ['matlaning takrorlanishi', 'maqta’ning yo‘qligi', 'radifsiz g‘azal', 'qofiya almashinuvi'], answer: 0 },
      { q: 'Ko‘z — kiprik — ruxsor so‘zlari qaysi san’atga misol?', options: ['tanosib', 'tazod', 'takrir', 'irsoli masal'], answer: 0 },
      { q: '«Qoshi yosinmu deyin» g‘azalida ustuvor san’at?', options: ['takrir', 'talmeh', 'irsoli masal', 'tajnis'], answer: 0 },
      { q: 'Matla misrasi qayerda qaytariladi (radd ul-matla)?', options: ['maqta’da', 'faqat 2-baytda', 'sarlavhada', 'hech qayerda'], answer: 0 },
      { q: 'Shoir salohiyatida asosan nimaga e’tibor qaratilgan?', options: ['qanday tasvirlaganiga', 'nechta she’r yozganiga', 'qayerda yashaganiga', 'kimga bag‘ishlaganiga'], answer: 0 },
    ],
    sort: {
      categories: ['Takrorga asoslangan', 'Ma’no munosabatiga asoslangan'],
      items: [
        { text: 'takrir', cat: 0 }, { text: 'tazod', cat: 1 },
        { text: 'radd ul-matla', cat: 0 }, { text: 'tanosib', cat: 1 },
        { text: 'radif', cat: 0 }, { text: 'tashbih', cat: 1 },
      ],
    },
    qa: [
      { q: 'Takrir va radd ul-matlaning farqi nima?', a: 'Takrir — so‘z takrori, radd ul-matla — matlaning butun misrasi maqta’da qaytariladi.' },
      { q: 'Tanosibga o‘zingiz misol keltiring.', a: 'Masalan: bog‘ — gul — bulbul; osmon — oy — yulduz.' },
      { q: 'She’riy san’atlar qanday vazifa bajaradi?', a: 'G‘oyani ta’sirli ifodalaydi, timsollarni yorqin qiladi, she’rga musiqiylik va jozibadorlik beradi.' },
      { q: '«Qoshi yosinmu deyin» g‘azalida qaysi uch san’at bor?', a: 'Takrir, tanosib va radd ul-matla.' },
      { q: 'Tajnisga g‘azaldan misol keltiring.', a: '«Mardum» — ko‘z qorachig‘i va odamiylik ma’nosida.' },
    ],
    sequences: [
      {
        title: 'Radd ul-matla qanday ishlaydi? Bosqichlarni joylang',
        items: [
          'Matlada asosiy g‘oya aytiladi',
          'Keyingi baytlarda g‘oya izchil rivojlanadi',
          'Maqta’da shoir taxallusi keladi',
          'Matlaning birinchi misrasi maqta’da qaytariladi',
          'G‘oya yakunda urg‘u bilan ta’kidlanadi',
        ],
      },
    ],
    odd: [
      { items: ['takrir', 'tanosib', 'radd ul-matla', 'ekspozitsiya'], answer: 3, why: 'Ekspozitsiya — syujet elementi.' },
      { items: ['bog‘ — gul — bulbul', 'osmon — oy — yulduz', 'ko‘z — kiprik — qosh', 'kun — tun — oq'], answer: 3, why: 'Qolganlari tanosib; «kun — tun» esa tazod (zid so‘zlar).' },
      { items: ['Farhod', 'Ya’qub', 'Temur', 'kiprik'], answer: 3, why: 'Kiprik — tanosib so‘zi; qolganlari talmehda tilga olinadigan shaxslar.' },
    ],
    debate: [
      { claim: 'Zamonaviy she’rda ham mumtoz san’atlar kerak.', pro: 'Ular she’rni boy va ta’sirli qiladi.', con: 'Zamonaviy she’r erkin, sodda bo‘lishi kerak; san’atlar sun’iylik beradi.' },
      { claim: 'Shoirni nimani emas, qanday tasvirlaganiga qarab baholash kerak.', pro: 'Mahorat — shakl va ifodada.', con: 'Mavzu va g‘oya ham juda muhim; bo‘sh mazmunni chiroyli shakl qutqarmaydi.' },
    ],
    creative: [
      { task: 'Tanosib asosida 4 ta so‘zdan iborat «so‘z oilasi» tuzing (masalan, maktab — doska — bo‘r — ...) va ular bilan bitta gap ayting.', time: 90 },
      { task: 'Bir so‘zni takrir qilib (3 marta) sinfingiz haqida shior tuzing.', time: 60 },
      { task: 'To‘rt misrali kichik she’r yozing: birinchi misra oxirida qaytarilsin (radd ul-matla).', time: 120 },
    ],
  },

  /* ===================== 28 ===================== */
  {
    id: 'adab-dode-1',
    source: 'II chorak • 28-dars • 117–119-betlar',
    title: 'Alfons Dode. «So‘nggi saboq» hikoyasi',
    short: 'Yozuvchi, tarixiy sharoit va so‘nggi fransuz tili darsining boshlanishi',
    lesson: [
      {
        title: 'Alfons Dode (1840–1897)',
        text: 'Nasriy asarlari bilan mashhur fransuz yozuvchisi. 1840-yili Nim shahrida tug‘ilgan, o‘rta maktabni Lionda tamomlagan. Ijodni she’rlardan boshlagan, ammo nasri bilan shuhrat qozongan.',
        list: [
          'Maktabda o‘qituvchilik qilgan, jurnalistikaga qiziqqan.',
          'Yozuvchi bo‘lish maqsadida Parijga ko‘chib kelgan.',
          '1866-yilgi «Tegirmonimdan maktublar» uni dunyoga tanitgan.',
          'Boshqa asarlari: «Arlezianka», «Borliq bilan kurash», «Surgundagi qirollar».',
          '1897-yili Parijda vafot etgan.',
        ],
      },
      {
        title: 'Tarixiy sharoit',
        text: '1870-yilgi Fransiya — Germaniya urushidan so‘ng Elzas va Lotaringiya o‘lkalari Prussiya (hozirgi Germaniya) qo‘l ostiga o‘tadi. Ko‘p cheklovlar kiritiladi.',
        rule: 'Berlindan buyruq keladi: Elzas va Lotaringiya maktablarida darslar faqat nemis tilida o‘tiladi. Fransuz tilida o‘qitish taqiqlanadi.',
        ruleLabel: 'Hikoya asosi',
      },
      {
        title: 'Kechikkan Frans',
        text: 'Hikoya elzaslik bola Frans tilidan aytiladi. U o‘sha kuni maktabga kech qoladi, sifatdosh qoidalarini yodlamagan. Bir zum darsga kirmay sayr qilish fikri keladi, lekin o‘zini qo‘lga olib maktabga yuguradi.',
        list: [
          'Meriya oldidagi e’lonlar taxtasi atrofida odamlar to‘planib turibdi.',
          'Temirchi Vaxter: «Shoshma, bolakay, ulgurasan o‘sha maktabingga», deydi.',
          'Odatda shovqinli sinf bugun yakshanba tongidek jimjit.',
        ],
        note: 'Meriya — shahar hokimining boshqaruv organi. Rekvizitsiya — mulkni majburiy davlat ixtiyoriga olish.',
      },
      {
        title: 'G‘alati sinf',
        table: {
          head: ['Detal', 'Ma’nosi'],
          rows: [
            ['Mosye Amel Fransni muloyim kutib oladi', 'Bugun tanbeh kuni emas — vidolashuv kuni'],
            ['Muallimning yashil syurtuk va qora ipak qalpoq kiyishi', 'Faqat inspektor kelganda kiyadigan bayramona libos — so‘nggi darsga hurmat'],
            ['Orqa partalarda qariya Xauzer, sobiq mer, pochtachi', 'Xalq ham ona tili bilan xayrlashgani kelgan'],
            ['Xauzerning tizzasidagi titilgan eski alifbe', 'O‘qishni vaqtida qadrlamaganlik armoni'],
          ],
        },
      },
      {
        title: 'Larzaga solgan xabar',
        text: 'Mosye Amel e’lon qiladi: bugun fransuz tilidan so‘nggi dars, ertaga yangi o‘qituvchi keladi. Frans larzaga tushadi: endi yozishni yaxshi o‘rganolmaydi!',
        rule: 'Frans qush uyasi axtarib, muz ustida sirpanib yo‘qotgan vaqtiga achinadi. Zerikarli kitoblar endi unga qadrdon do‘stlardek tuyuladi.',
        ruleLabel: 'Burilish',
      },
      {
        title: 'Muhokama',
        list: [
          'Temirchi Vaxterning bolakayni chaqirishdan maqsadi nima edi?',
          'Mosye Amel nega bugun maxsus kiyimida keldi?',
          'Darsga qishloq odamlarining kelib o‘tirishi nimadan dalolat beradi?',
          'Fransning vaqt qadri haqidagi fikrlaridan qanday xulosa chiqardingiz?',
        ],
      },
    ],
    pairs: [
      ['Alfons Dode', 'Fransuz yozuvchisi'],
      ['Nim', 'Dode tug‘ilgan shahar'],
      ['«Tegirmonimdan maktublar»', 'Dodeni dunyoga tanitgan asar'],
      ['Frans', 'Hikoyachi bola'],
      ['Mosye Amel', 'Muallim'],
      ['Vaxter', 'Temirchi'],
      ['Xauzer', 'Eski alifbe ko‘targan qariya'],
      ['Elzas', 'Hikoya voqealari kechgan o‘lka'],
    ],
    quiz: [
      { q: 'Alfons Dode qaysi mamlakat yozuvchisi?', options: ['Fransiya', 'Germaniya', 'Rossiya', 'Italiya'], answer: 0 },
      { q: 'Dodeni dunyoga tanitgan asar?', options: ['«Tegirmonimdan maktublar»', '«Kichkina shahzoda»', '«Oq kema»', '«Xameleon»'], answer: 0 },
      { q: 'Elzas va Lotaringiya qaysi urushdan keyin nemislar qo‘liga o‘tadi?', options: ['1870-yilgi Fransiya—Germaniya urushi', 'Ikkinchi jahon urushi', 'Yuz yillik urush', 'Napoleon urushlari'], answer: 0 },
      { q: 'Frans qaysi mavzuni yodlamagan edi?', options: ['sifatdoshlar', 'ot', 'fe’l zamonlari', 'olmosh'], answer: 0 },
      { q: 'Fransni ko‘chada kim chaqiradi?', options: ['temirchi Vaxter', 'mosye Amel', 'Xauzer', 'pochtachi'], answer: 0 },
      { q: 'Mosye Amel nega bayramona kiyingan?', options: ['so‘nggi fransuz tili darsi uchun', 'to‘yga borgani uchun', 'inspektor kelgani uchun', 'bayram bo‘lgani uchun'], answer: 0 },
      { q: 'Orqa partada o‘tirmagan kim?', options: ['nemis askari', 'qariya Xauzer', 'sobiq mer', 'pochtachi'], answer: 0 },
    ],
    sort: {
      categories: ['Odatdagi kun', 'So‘nggi saboq kuni'],
      items: [
        { text: 'shovqinli sinf', cat: 0 }, { text: 'yakshanba tongidek jimjitlik', cat: 1 },
        { text: 'chizg‘ich bilan tinchlantirish', cat: 0 }, { text: 'muloyim «Kira qol, Frans»', cat: 1 },
        { text: 'bo‘sh orqa partalar', cat: 0 }, { text: 'qishloq odamlari darsda', cat: 1 },
      ],
    },
    qa: [
      { q: 'Hikoya qanday tarixiy voqeaga asoslangan?', a: '1870-yilgi urushdan so‘ng Elzas va Lotaringiyada fransuz tilida o‘qitish taqiqlangani.' },
      { q: 'Nega sinf jimjit edi?', a: 'Hamma so‘nggi fransuz tili darsi ekanidan xabardor edi, kayfiyat g‘amgin edi.' },
      { q: 'Xauzerning eski alifbesi nimani anglatadi?', a: 'Vaqtida o‘qimagani uchun armonni va ona tiliga muhabbatni.' },
      { q: 'Xabardan keyin Fransning kitoblarga munosabati qanday o‘zgaradi?', a: 'Zerikarli kitoblar unga qadrdon do‘stlardek tuyuladi.' },
      { q: 'Muallim nega Fransni urishmadi?', a: 'Bugun vidolashuv kuni edi, u shogirdlariga mehr bilan qaradi.' },
    ],
    sequences: [
      {
        title: 'Hikoya boshlanishini tartiblang',
        items: [
          'Frans maktabga kech qoladi',
          'Sayr qilish fikridan qaytib maktabga yuguradi',
          'Meriya oldida e’lonlarni o‘qiyotgan odamlarni ko‘radi',
          'Jimjit sinfga kiradi',
          'Mosye Amelning bayramona kiyimini ko‘radi',
          'Muallim so‘nggi dars ekanini e’lon qiladi',
        ],
      },
    ],
    odd: [
      { items: ['Frans', 'mosye Amel', 'Vaxter', 'Hofiz Ko‘ykiy'], answer: 3, why: 'Hofiz Ko‘ykiy — «Saodat sohili» qahramoni.' },
      { items: ['«Tegirmonimdan maktublar»', '«Arlezianka»', '«Surgundagi qirollar»', '«Insonlar sayyorasi»'], answer: 3, why: '«Insonlar sayyorasi» — Ekzyuperi asari.' },
      { items: ['Elzas', 'Lotaringiya', 'Parij', 'Issiqko‘l'], answer: 3, why: 'Issiqko‘l — «Oq kema»dagi joy.' },
    ],
    debate: [
      { claim: 'Frans darsga kech qolgani uchun jazolanishi kerak edi.', pro: 'Intizom hamma uchun bir xil bo‘lishi kerak.', con: 'Uning eng katta jazosi — ona tilini endi o‘rganolmasligi.' },
      { claim: 'Darsni qadrlash uchun uni yo‘qotish kerak bo‘ladi.', pro: 'Frans faqat oxirgi kuni darsni qadrladi.', con: 'Aqlli inson yo‘qotmasdan oldin qadrini biladi.' },
    ],
    creative: [
      { task: 'Agar ertadan ona tilingizda dars bo‘lmasa, bugun eng avval nimani o‘rganib qolardingiz? 3 ta narsa.', time: 90 },
      { task: 'Meriya oldidagi e’lon matnini o‘ylab toping va uni rasmiy ohangda o‘qib bering.', time: 90 },
      { task: 'Mosye Amel bayramona kiyimida sinfga kirgan lahzani 20 soniyalik pantomima qilib ko‘rsating.', time: 60 },
    ],
  },

  /* ===================== 29 ===================== */
  {
    id: 'adab-dode-2',
    source: 'II chorak • 29-dars • 120–121-betlar',
    title: '«So‘nggi saboq»: matn ustida ishlash',
    short: 'Mosye Amelning nutqi, «Yashasin Fransiya!» va ona tili qadri',
    lesson: [
      {
        title: 'Muallimning tanqidiy nutqi',
        text: 'Frans sifatdosh qoidalarini aytolmay chalkashtirib yuboradi. Mosye Amel uni koyimaydi: «Shundoq ham jazolanganingni bilsang kerak», deydi.',
        list: [
          '«Ertaga yodlayman» deb o‘qishni doim ortga surish — elzasliklar fojiasi.',
          'O‘zini fransuz deb bilib, ona tilida to‘g‘ri gapira va yoza olmaslik.',
          'Ota-onalar bolalarni maktab o‘rniga dalaga, fabrikaga ishlashga yuborgan.',
          'Muallim o‘zini ham ayblaydi: bolalarga gul sug‘ortirgan, baliq oviga borganda darsni qoldirgan.',
        ],
        rule: 'Mustamlaka xalq faqat o‘z ona tili yordamida yorug‘likka chiqa oladi. Til — xalqning qal’asi.',
        ruleLabel: 'Mosye Amelning asosiy fikri',
      },
      {
        title: 'Eng yaxshi dars',
        text: 'Grammatika darsini Frans hayratlanarli darajada yaxshi tushunadi. Muallim ketishdan oldin bor bilimini qoldirmoqchidek edi. Yozuv mashqi uchun doskaga husnixat bilan «Fransiya, Elzas. Fransiya, Elzas» deb yozadi.',
        note: 'Bu so‘zlar — vatan va o‘lka ajralmasligining ramzi. Har bir o‘quvchi ularni yozar ekan, vatanini yuragiga muhrlaydi.',
      },
      {
        title: 'Kaptarlar va qirq yil',
        list: [
          'Maktab tomida kaptarlar g‘uv-g‘uvlaydi: «Ularni ham nemischa kuylashga majburlasharmikan?» — achchiq kinoya.',
          'Mosye Amel qirq yillik umrini shu maktabga bag‘ishlagan: partalar yaltirab ketgan, kashtanlar osmonga bo‘y cho‘zgan.',
          'U har bir narsaga xuddi boshqa ko‘rmaydigandek sinchiklab qaraydi.',
          'Keksa Xauzer ko‘zoynagini taqib, alifbeni bolalar bilan birga hijjalab o‘qiydi.',
        ],
      },
      {
        title: 'Yakun: «Yashasin Fransiya!»',
        text: 'Cherkov soati tush paytini chaladi, deraza ostidan pruss askarlarining trubalari jaranglaydi. Mosye Amel oqarib ketadi, gapira olmaydi. U bo‘r bilan kuchining boricha katta harflarda yozadi: «Yashasin Fransiya!»',
        rule: 'Keyin boshini egib qotib qoladi va qo‘li bilan ishora qiladi: «Endi tamom... Ketinglar!» — so‘z bilan aytib bo‘lmaydigan alam.',
        ruleLabel: 'Kulminatsiya va yechim',
        note: 'Hikoyani o‘zbek tiliga Saidjalol Saidmurodov tarjima qilgan.',
      },
      {
        title: 'Syujet elementlari',
        table: {
          head: ['Element', '«So‘nggi saboq»dan'],
          rows: [
            ['Ekspozitsiya', 'Elzasdagi qishloq, kech qolgan Frans, e’lonlar taxtasi'],
            ['Tugun', 'So‘nggi fransuz tili darsi ekani haqidagi xabar'],
            ['Voqealar rivoji', 'Fransning javob berolmasligi, muallimning nutqi, grammatika va yozuv'],
            ['Kulminatsiya', 'Pruss trubalari va «Yashasin Fransiya!» yozuvi'],
            ['Yechim', '«Endi tamom... Ketinglar!»'],
          ],
        },
      },
      {
        title: 'Saboqlar jadvali',
        table: {
          head: ['Hikoyadan saboq', 'Hayotdan saboq', 'Ahamiyati'],
          rows: [
            ['O‘qishni ertaga qoldirma', 'Bugungi vazifani bugun bajar', 'Vaqt qaytmaydi'],
            ['Ona tilini asra', 'Ona tilida to‘g‘ri gapir va yoz', 'Til — millat ruhi'],
            ['Ustozni qadrla', 'O‘qituvchiga minnatdor bo‘l', 'Bilim ustozdan keladi'],
          ],
        },
        note: 'Bog‘lang: Erkin Vohidovning «Ona tilim o‘lmaydi», Abdulla Oripovning «Ona tilim», Muhammad Yusufning «Kechir meni, ona tilim!» she’rlarini toping va hikoya bilan qiyoslang.',
      },
    ],
    pairs: [
      ['«Fransiya, Elzas»', 'Doskaga yozilgan husnixat namunasi'],
      ['«Yashasin Fransiya!»', 'Muallimning so‘nggi yozuvi'],
      ['Qirq yil', 'Mosye Amel maktabda ishlagan muddat'],
      ['Kaptarlar', 'Achchiq kinoya: ular ham nemischa kuylarmikan?'],
      ['Pruss trubalari', 'Bosqinchilar ovozi'],
      ['Saidjalol Saidmurodov', 'Tarjimon'],
      ['Sifatdosh', 'Frans aytolmagan qoida'],
    ],
    quiz: [
      { q: 'Mosye Amel elzasliklarning fojiasini nimada ko‘radi?', options: ['o‘qishni doim ortga surishda', 'kambag‘allikda', 'urushda', 'kasallikda'], answer: 0 },
      { q: 'Muallim doskaga husnixat bilan nima yozadi?', options: ['Fransiya, Elzas', 'Xayr, bolalar', 'Sifatdosh', 'Nemis tili'], answer: 0 },
      { q: 'Mosye Amel maktabda necha yil ishlagan?', options: ['qirq', 'o‘n', 'yigirma', 'ellik'], answer: 0 },
      { q: 'Muallimning eng so‘nggi yozuvi?', options: ['Yashasin Fransiya!', 'Ketinglar!', 'Elzas', 'Rahmat'], answer: 0 },
      { q: 'Muallim kimlarni ham ayblaydi?', options: ['ota-onalarni va o‘zini', 'faqat nemislarni', 'faqat Fransni', 'hech kimni'], answer: 0 },
      { q: 'Muallimga ko‘ra, mustamlaka xalq nima yordamida yorug‘likka chiqadi?', options: ['ona tili', 'boylik', 'qurol', 'savdo'], answer: 0 },
      { q: 'Hikoyaning kulminatsiyasi?', options: ['«Yashasin Fransiya!» yozuvi', 'Fransning kech qolishi', 'e’lonlar taxtasi', 'grammatika darsi'], answer: 0 },
    ],
    sort: {
      categories: ['Muallim o‘zini ayblaydi', 'Muallim boshqalarni ayblaydi'],
      items: [
        { text: 'gul sug‘ortirgani', cat: 0 }, { text: 'ota-onalar bolani dalaga yuborgani', cat: 1 },
        { text: 'baliq oviga borib darsni qoldirgani', cat: 0 }, { text: 'Fransning «ertaga yodlayman»i', cat: 1 },
      ],
    },
    qa: [
      { q: '«Men seni koyimayman, shundoq ham jazolanganingni bilsang kerak» deganda muallim nimani nazarda tutgan?', a: 'Ona tilini endi o‘rganolmaslik — eng katta jazo ekanini.' },
      { q: '«Fransiya, Elzas» yozuvidan nimani uqish mumkin?', a: 'Elzas Fransiyadan ajralmas, vatan o‘quvchilar qalbida qolishi kerak.' },
      { q: 'Nega muallim «Endi tamom... Ketinglar!» deb ishora qildi?', a: 'Alamdan gapira olmadi; ona tilida dars berish imkoni tugadi.' },
      { q: 'Nega asar «So‘nggi saboq» deb nomlangan?', a: 'Bu fransuz tilidagi so‘nggi dars va hayotiy eng katta saboq — ona tili va vaqt qadri.' },
      { q: 'Kaptarlar haqidagi o‘y qanday san’at?', a: 'Kinoya: bosqinchilar tabiatni ham bo‘ysundirmoqchidek.' },
    ],
    sequences: [
      {
        title: 'So‘nggi dars voqealarini tartiblang',
        items: [
          'Frans qoidani aytolmay chalkashadi',
          'Mosye Amel elzasliklar fojiasi haqida gapiradi',
          'Grammatika darsi o‘tiladi',
          'Doskaga «Fransiya, Elzas» yoziladi',
          'Pruss askarlarining trubalari jaranglaydi',
          'Muallim «Yashasin Fransiya!» deb yozadi',
        ],
      },
    ],
    odd: [
      { items: ['ona tili', 'vatan', 'ustoz', 'trubalar'], answer: 3, why: 'Trubalar — bosqinchilar ramzi; qolganlari hikoya ulug‘lagan qadriyatlar.' },
      { items: ['«Ona tilim o‘lmaydi»', '«Ona tilim»', '«Kechir meni, ona tilim!»', '«Kuz»'], answer: 3, why: '«Kuz» ona tili mavzusida emas.' },
      { items: ['ekspozitsiya', 'tugun', 'kulminatsiya', 'matla'], answer: 3, why: 'Matla — g‘azalning ilk bayti.' },
    ],
    debate: [
      { claim: 'Tilni yo‘qotgan xalq o‘zligini yo‘qotadi.', pro: 'Muallim aytganidek, til — qamoqdagi xalqning kaliti.', con: 'Xalq madaniyati, tarixi va an’analari bilan ham o‘zligini saqlay oladi.' },
      { claim: 'Mosye Amel o‘zini ayblab to‘g‘ri qildi.', pro: 'Haqiqiy ustoz o‘z xatosini tan oladi.', con: 'Asosiy aybdor — bosqinchilar, uning gunohi kichik.' },
    ],
    creative: [
      { task: 'Agar siz mosye Amel bo‘lsangiz, doskaga qaysi so‘zlarni yozardingiz? Nega?', time: 60 },
      { task: 'Ona tilingizdagi eng sevimli 3 ta so‘zni ayting va nega yoqishini tushuntiring.', time: 90 },
      { task: 'Frans 20 yildan keyin shu darsni eslab yozgan xatining birinchi gapini o‘ylab toping.', time: 90 },
    ],
  },

  /* ===================== 30 ===================== */
  {
    id: 'adab-lab-2',
    source: 'II chorak • 30-dars • 122-bet',
    title: 'Adabiy laboratoriya: kitob muqovasi',
    short: 'Guruhlarda o‘rganilgan asarlar uchun muqova yaratish va taqdimot',
    lesson: [
      {
        title: 'Muqova — kitobning yuzi',
        text: 'Kitob muqovasi faqat himoya o‘rami emas. U kitobxonga asar mazmuni va g‘oyasini tasavvur qilishga yordam beradi, kitob va o‘quvchi o‘rtasida muhim aloqa vositasi bo‘ladi.',
        list: [
          'Asar haqidagi dastlabki tasavvurni shakllantiradi.',
          'Rang va tasvirlar orqali asar kayfiyatini beradi.',
          'Asar yozilgan davrning an’analari va muammolari haqida ma’lumot berishi mumkin.',
          'Ko‘pchilik kitobni muqovasiga qarab tanlaydi, ayniqsa yoshlar.',
        ],
      },
      {
        title: 'Muqova turlari',
        table: {
          head: ['Adabiyot turi', 'Muqovaga xos'],
          rows: [
            ['Mumtoz adabiyot', 'Jiddiy, sodda bezaklar, naqsh va hattotlik uslubi'],
            ['Zamonaviy adabiyot', 'Rang-barang, ba’zan abstrakt yoki ramziy tasvirlar'],
            ['Bolalar adabiyoti', 'Yorqin ranglar, qahramon rasmi'],
          ],
        },
        note: 'Muqovadagi har bir detal — shrift, rang, tasvir — katta ma’no tashiydi.',
      },
      {
        title: 'Laboratoriya topshirig‘i',
        text: 'Guruhlarga bo‘lining. Har bir guruh bobda o‘rganilgan asarlardan biri uchun muqova tayyorlaydi.',
        list: [
          'Muqova e’tiborni jalb qilsin va kitobni o‘qishga undasin.',
          'Asar janri haqida ma’lumot bersin.',
          'Mavzuni ochadigan sifatli illyustratsiya yoki bezak ishlatilsin.',
          'Asar yozilgan davrga xos adabiy, ijtimoiy an’analar aks etsin.',
          'Asarni bilmagan kitobxonda dastlabki tasavvur uyg‘otsin.',
        ],
      },
      {
        title: 'Qaysi asarni tanlash mumkin?',
        table: {
          head: ['Asar', 'Muqova uchun g‘oya'],
          rows: [
            ['«Oq kema»', 'Ko‘l ustida oq kema, durbin, shoxli bug‘u silueti'],
            ['«Saodat sohili»', 'Muz qoplagan dengiz, qirg‘oqdagi yorug‘lik, naqshli hoshiya'],
            ['«So‘nggi saboq»', 'Doskadagi «Yashasin Fransiya!», bo‘r, kaptarlar'],
            ['Lutfiy, Navoiy g‘azallari', 'Mumtoz naqsh, hattotlik, gul va bulbul'],
          ],
        },
      },
      {
        title: 'Baholash mezonlari',
        table: {
          head: ['Mezon', 'Savol'],
          rows: [
            ['Jozibadorlik', 'Kitobni qo‘lga olgingiz keladimi?'],
            ['Mazmunga moslik', 'Muqova asar g‘oyasini ochadimi?'],
            ['Janr belgisi', 'Janr tushunarli bo‘ldimi?'],
            ['Davr ruhi', 'Asar davri sezilyaptimi?'],
            ['Himoya', 'Guruh tanlovini asoslab bera oldimi?'],
          ],
        },
      },
    ],
    pairs: [
      ['Muqova', 'Kitobning yuzi va himoyasi'],
      ['Illyustratsiya', 'Asar mazmunini ochuvchi rasm'],
      ['Shrift', 'Harflar shakli'],
      ['Mumtoz muqova', 'Jiddiy, sodda bezaklar'],
      ['Zamonaviy muqova', 'Rang-barang, ramziy tasvirlar'],
      ['Janr belgisi', 'Asar turi haqida ma’lumot'],
    ],
    quiz: [
      { q: 'Muqovaning vazifasi nima?', options: ['himoya va asar haqida dastlabki tasavvur berish', 'faqat bezak', 'faqat narx ko‘rsatish', 'hech qanday'], answer: 0 },
      { q: 'Mumtoz adabiyot muqovalariga nima xos?', options: ['jiddiy, sodda bezaklar', 'abstrakt rasmlar', 'multfilm qahramonlari', 'neon ranglar'], answer: 0 },
      { q: 'Zamonaviy adabiyot muqovalarida nima ustun?', options: ['rang-barang, ramziy tasvirlar', 'faqat matn', 'faqat oq rang', 'hattotlik'], answer: 0 },
      { q: 'Muqovadagi qaysi detal ham ma’no tashiydi?', options: ['shrift va rang', 'faqat sarlavha', 'faqat narx', 'hech biri'], answer: 0 },
      { q: 'Muqova kimga ayniqsa ta’sir qiladi?', options: ['yoshlarga', 'faqat noshirlarga', 'faqat yozuvchilarga', 'hech kimga'], answer: 0 },
    ],
    sort: {
      categories: ['Yaxshi muqova', 'Zaif muqova'],
      items: [
        { text: 'asar g‘oyasini ochadi', cat: 0 }, { text: 'mazmunga aloqasiz rasm', cat: 1 },
        { text: 'janr tushunarli', cat: 0 }, { text: 'o‘qib bo‘lmaydigan shrift', cat: 1 },
        { text: 'davr ruhi sezilgan', cat: 0 }, { text: 'tasodifiy ranglar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Muqova nima uchun muhim?', a: 'Kitobxonda asar haqida dastlabki tasavvur uyg‘otadi va kitobni o‘qishga undaydi.' },
      { q: 'Muqova tayyorlashda nimalarga e’tibor berish kerak?', a: 'Jozibadorlik, janr, mavzuga mos illyustratsiya, davr an’analari, dastlabki tasavvur.' },
      { q: 'Mumtoz va zamonaviy muqovalarning farqi nima?', a: 'Mumtoz — jiddiy va sodda bezakli, zamonaviy — rang-barang va ramziy.' },
      { q: '«Oq kema» muqovasi uchun qanday detallar mos?', a: 'Oq kema, Issiqko‘l, durbin, shoxli bug‘u.' },
    ],
    odd: [
      { items: ['shrift', 'rang', 'illyustratsiya', 'sahifa raqami'], answer: 3, why: 'Sahifa raqami muqova dizayni elementi emas.' },
      { items: ['«Oq kema» — bug‘u', '«So‘nggi saboq» — doska', '«Saodat sohili» — muz dengiz', '«Oq kema» — qilich'], answer: 3, why: 'Qilich «Oq kema» mazmuniga mos emas.' },
      { items: ['jozibadorlik', 'janr belgisi', 'davr ruhi', 'kitob og‘irligi'], answer: 3, why: 'Kitob og‘irligi baholash mezoni emas.' },
    ],
    debate: [
      { claim: 'Kitobni muqovasiga qarab tanlash noto‘g‘ri.', pro: 'Mazmun muhim, chiroyli muqova yomon kitobni yashirishi mumkin.', con: 'Yaxshi muqova asar ruhini beradi va o‘qishga undaydi.' },
      { claim: 'Mumtoz asarlarga zamonaviy, yorqin muqova qilish kerak.', pro: 'Yoshlarni ko‘proq jalb qiladi.', con: 'Asar ruhi va davr uslubi buziladi.' },
    ],
    creative: [
      { task: 'O‘rganilgan asarlardan biri uchun muqovani 2 daqiqada doskaga eskiz qiling, sinf asarni topsin.', time: 120 },
      { task: 'Kitobning orqa muqovasi uchun 2 gaplik qiziqarli annotatsiya yozing.', time: 90 },
      { task: '«Saodat sohili» uchun 3 ta rang tanlang va har birining ma’nosini tushuntiring.', time: 60 },
    ],
  },

  /* ===================== 33 ===================== */
  {
    id: 'adab-fitrat-1',
    source: 'III chorak • 33-dars • 123–126-betlar',
    title: 'Abdurauf Fitrat she’rlari. Nazariy ma’lumot: talmeh',
    short: 'Jadid ma’rifatparvari Fitrat, jadidchilik harakati va talmeh san’ati',
    lesson: [
      {
        title: 'Abdurauf Fitrat (1886–1938)',
        text: 'Davlat arbobi, shoir, olim, nosir, dramaturg, ma’rifatparvar. 1886-yili Buxoroda tug‘ilgan. Maktab, Mir Arab madrasasi, so‘ng Turkiyaning Istanbul universitetida tahsil olgan.',
        list: [
          'Turkistondagi jadidchilik harakatining taniqli vakili.',
          '«Turon», «Buxoroyi sharif», «Oina» gazeta-jurnallarini tashkil etishga hissa qo‘shgan.',
          '«Chig‘atoy gurungi» tashkilotiga asos solgan va rahbarlik qilgan.',
          'Buxoroda musiqa maktabini ochgan.',
          '1938-yil 4-oktyabrda «millatchi», «xalq dushmani» sifatida otib tashlangan.',
        ],
        note: 'Fitrat — shoirning taxallusi, «tug‘ma iste’dod» ma’nosini anglatadi.',
      },
      {
        title: 'Tarixiy sharoit va jadidlar',
        text: 'XIX asrning 60-yillarida Turkistonda Xiva va Qo‘qon xonliklari, Buxoro amirligi bo‘lgan. O‘zaro kurashlar o‘lkaning rus imperiyasi tomonidan bosib olinishiga zamin yaratdi.',
        rule: 'Jadid (arabcha — «yangi») — millatni zalolatdan va mustamlakachilikdan qutqarish uchun milliy ozodlik harakatini boshlagan ziyolilar. Ular yangi usul maktablari ochish, yoshlarni xorijga o‘qishga yuborish, gazeta-jurnal chiqarish orqali mustaqil davlat qurishni maqsad qilgan.',
        ruleLabel: 'Jadidchilik',
        examples: ['Mahmudxo‘ja Behbudiy', 'Abdurauf Fitrat', 'Abdulla Qodiriy', 'Cho‘lpon'],
      },
      {
        title: 'Jadidlar taqdiri',
        text: 'Ular dastlab o‘zlarini «taraqqiyparvarlar», keyin «jadidlar» deb atashgan. Siyosat, ijod va ijtimoiy hayotda ko‘p maqsadlariga erishgan, ammo «aksilinqilobchi», «millatchi» deb qatl etilgan.',
        note: 'Savol: nega jadidlar ozodlik uchun avval xalqni savodli qilish zarur deb hisoblagan?',
      },
      {
        title: '«Yurt qayg‘usi»',
        poem: {
          lines: [
            'Onam! Seni qutqarmoq uchun jonmi kerakdir?',
            'Nomusmi, vijdon bila imonmi kerakdir?',
            'Temur bila Chingiz qoni toshdi tomrimizdan,',
            'Aytgil! Seni qutqarmoq uchun qonmi kerakdir?',
          ],
          author: 'Abdurauf Fitrat',
        },
        text: 'Shoir Vatanga ona deb murojaat qiladi va uni qutqarish uchun nima kerakligini so‘raydi: jonmi, nomusmi, qonmi? She’r so‘roq-undov ohangida, da’vatkor ruhda.',
      },
      {
        title: 'Talmeh san’ati',
        rule: 'Talmeh (arabcha — «nazar solmoq») — muallif mashhur tarixiy shaxslar, joy nomlari, afsonaviy qahramonlarga ishora qilish orqali fikrni ta’sirli ifodalaydi, ular orqali hayotiy haqiqatlarni tasvirlaydi.',
        ruleLabel: 'Nazariy ma’lumot',
        table: {
          head: ['Talmeh', 'Qayerda', 'Vazifasi'],
          rows: [
            ['Temur va Chingiz', 'Fitrat, «Yurt qayg‘usi»', 'Ajdodlar qudratini eslatib, yoshlarni uyg‘otish'],
            ['Turon', 'Fitrat, «Yurt qayg‘usi»', 'Buyuk o‘tmish va umumturkiy vatan timsoli'],
            ['Ya’qub va Yusuf', 'Lutfiy, «Sensan sevarim»', 'Ayriliq iztirobi'],
            ['Farhod (ko‘hkan)', 'Navoiy, «Qaro ko‘zum»', 'Fidoyi ishq'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          '«Yurt qayg‘usi»da qanday kayfiyat ustun? Qaysi so‘zlar uni yuzaga chiqargan?',
          'Nega muallif she’rni onaga murojaat bilan boshlagan? Ona va yurt o‘rtasida qanday bog‘liqlik bor?',
          'Bu she’r Vatanni ulug‘lovchi boshqa she’rlardan nimasi bilan farq qiladi?',
          'She’rdan Fitrat shaxsiga xos qanday xususiyatlarni sezish mumkin?',
        ],
      },
    ],
    pairs: [
      ['Fitrat', '«Tug‘ma iste’dod»'],
      ['Jadid', '«Yangi»'],
      ['Talmeh', '«Nazar solmoq»'],
      ['Mir Arab', 'Fitrat o‘qigan madrasa'],
      ['Istanbul', 'Fitrat o‘qigan universitet shahri'],
      ['«Chig‘atoy gurungi»', 'Fitrat asos solgan tashkilot'],
      ['Behbudiy', 'Jadidchilik yetakchisi'],
      ['Temur va Chingiz', '«Yurt qayg‘usi»dagi talmeh'],
    ],
    quiz: [
      { q: 'Fitrat qaysi yili tug‘ilgan?', options: ['1886', '1903', '1860', '1928'], answer: 0 },
      { q: 'Fitrat qaysi shaharda tug‘ilgan?', options: ['Buxoro', 'Toshkent', 'Samarqand', 'Andijon'], answer: 0 },
      { q: '«Jadid» so‘zining ma’nosi?', options: ['yangi', 'eski', 'ozod', 'ma’rifat'], answer: 0 },
      { q: '«Fitrat» taxallusi nimani anglatadi?', options: ['tug‘ma iste’dod', 'ozodlik', 'nur', 'yulduz'], answer: 0 },
      { q: '«Yurt qayg‘usi»da shoir Vatanga qanday murojaat qiladi?', options: ['Onam!', 'Yorim!', 'Do‘stim!', 'Ustozim!'], answer: 0 },
      { q: '«Temur bila Chingiz qoni toshdi tomrimizdan» qaysi san’at?', options: ['talmeh', 'tazod', 'tanosib', 'takrir'], answer: 0 },
      { q: 'Fitrat asos solgan tashkilot?', options: ['«Chig‘atoy gurungi»', '«Turon»', '«Oina»', '«Sho‘royi Islomiya»'], answer: 0 },
      { q: 'Fitrat qachon qatl etilgan?', options: ['1938-yil', '1918-yil', '1966-yil', '1945-yil'], answer: 0 },
    ],
    sort: {
      categories: ['Jadidlar maqsadi', 'Mustamlakachilar maqsadi'],
      items: [
        { text: 'yangi usul maktablari', cat: 0 }, { text: 'millatni ruslashtirish', cat: 1 },
        { text: 'yoshlarni xorijga o‘qitish', cat: 0 }, { text: 'huquqlarni cheklash', cat: 1 },
        { text: 'gazeta-jurnal chiqarish', cat: 0 }, { text: 'mahalliy maktablarni yopish', cat: 1 },
        { text: 'mustaqil davlat qurish', cat: 0 }, { text: 'rus-tuzem maktablari', cat: 1 },
      ],
    },
    qa: [
      { q: 'Jadidlar ozodlikka qanday yo‘l bilan erishmoqchi bo‘lgan?', a: 'Yangi usul maktablari, yoshlarni xorijda o‘qitish, matbuot va xalq ongini yuksaltirish orqali.' },
      { q: 'Talmehga ta’rif bering.', a: 'Mashhur tarixiy shaxs, joy yoki afsonaga ishora qilib, fikrni ta’sirli ifodalash san’ati.' },
      { q: 'Nega «Yurt qayg‘usi» onaga murojaat bilan boshlanadi?', a: 'Vatan — ona; uning qayg‘usi farzand uchun eng yaqin dard.' },
      { q: 'Jadidchilikning to‘rt yetakchisini ayting.', a: 'Behbudiy, Fitrat, Abdulla Qodiriy, Cho‘lpon.' },
      { q: 'Fitrat qaysi gazeta-jurnallarni tashkil etishga hissa qo‘shgan?', a: '«Turon», «Buxoroyi sharif», «Oina».' },
    ],
    sequences: [
      {
        title: 'Tarixiy voqealar ketma-ketligi',
        items: [
          'Turkistonda xonliklar o‘zaro kurashadi',
          'Rus imperiyasi o‘lkani bosib oladi',
          'Rus-tuzem maktablari ochiladi',
          'Jadidlar milliy ozodlik harakatini boshlaydi',
          'Jadidlar «millatchi» deb qatl etiladi',
        ],
      },
    ],
    odd: [
      { items: ['Behbudiy', 'Fitrat', 'Cho‘lpon', 'Lutfiy'], answer: 3, why: 'Lutfiy — XV asr shoiri; qolganlari jadidlar.' },
      { items: ['«Turon»', '«Oina»', '«Buxoroyi sharif»', '«Xamsa»'], answer: 3, why: '«Xamsa» — Navoiy dostonlari; qolganlari jadid matbuoti.' },
      { items: ['Temur', 'Chingiz', 'Turon', 'Elzas'], answer: 3, why: 'Elzas — «So‘nggi saboq»dagi o‘lka; qolganlari Fitrat she’ridagi talmehlar.' },
    ],
    debate: [
      { claim: 'Ozodlik uchun avval xalqni savodli qilish kerak.', pro: 'Savodsiz xalq o‘z haqini bilmaydi, uni oson aldash mumkin.', con: 'Siyosiy kurashsiz maktablar ham yopib qo‘yiladi.' },
      { claim: '«Yurt qayg‘usi» bugungi yoshlar uchun ham dolzarb.', pro: 'Vatanga mas’uliyat har doim kerak.', con: 'Bugun mustaqil yurtda bunday qayg‘u tuyg‘usi o‘rinsiz.' },
    ],
    creative: [
      { task: 'Fitratga 2 gaplik maktub yozing: undan nimani o‘rgandingiz?', time: 90 },
      { task: 'Bugun jadid bo‘lganingizda, xalqni ma’rifatli qilish uchun qanday 3 ta loyiha boshlardingiz?', time: 90 },
      { task: 'Bitta tarixiy shaxsga ishora qilib (talmeh), sinfdoshingizni maqtaydigan gap tuzing.', time: 60 },
    ],
  },

  /* ===================== 34 ===================== */
  {
    id: 'adab-fitrat-2',
    source: 'III chorak • 34-dars • 125–127-betlar',
    title: '«Mirrix yulduziga» va «Yurt qayg‘usi»ni qiyoslash',
    short: 'Yulduz obrazi, ijtimoiy illatlar tanqidi va ikki she’r qiyosi',
    lesson: [
      {
        title: 'Yulduz obrazi',
        text: 'Ko‘p ijodkorlar yulduz obraziga murojaat qiladi: u orzu, uzoq va pokiza olam, umid, ba’zan esa yolg‘izlik ramzi.',
        note: 'Mirrix — Mars sayyorasining sharqona nomi.',
      },
      {
        title: '«Mirrix yulduziga»',
        poem: {
          lines: [
            'Go‘zal yulduz, yerimizning eng qadrli tuqqani!',
            'Nega bizdan qochib, muncha uzoqlarg‘a tushibsan,',
            'Tuvg‘aningga nechun sira gapurmasdan turibsan?',
          ],
          author: 'Abdurauf Fitrat',
        },
        text: 'Shoir yulduzni Yerning tug‘ishgani deb ataydi va undan so‘raydi: bizdagi tubanlik va xo‘rliklar senda ham bormi?',
        note: 'Lug‘at: tuqqan — tug‘ishgan; dag‘i — ham; o‘ksuz — ko‘ngli o‘ksik; yo‘qsul — kambag‘al; tuzuk — qonun.',
      },
      {
        title: 'Yulduzga berilgan savollar',
        table: {
          head: ['She’rdagi savol', 'Nimaga ishora'],
          rows: [
            ['Ikki yuzli ishbuzarlar, shaytonlar bormi?', 'Ikkiyuzlamachilik, xiyonat'],
            ['O‘rtoq qonin ichgan zuluklar bormi?', 'O‘z yaqinini ezuvchi, ekspluatatsiya'],
            ['Kambag‘al qonini ichkilikdek ichganlar bormi?', 'Xalqni talovchi boylar va amaldorlar'],
            ['Dunyo qonunini qopchig‘i uchun buzganlar bormi?', 'Shaxsiy manfaat uchun adolatni oyoqosti qilish'],
            ['Qorin uchun elin, yurtini sotganlar bormi?', 'Vatan xoinlari'],
          ],
        },
        rule: 'Fitrat yulduzga murojaat orqali o‘z zamonasining ijtimoiy illatlarini, mustamlaka va xiyonatni fosh etadi.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Ikki she’rni qiyoslaymiz',
        table: {
          head: ['Jihat', '«Mirrix yulduziga»', '«Yurt qayg‘usi»'],
          rows: [
            ['Murojaat', 'Yulduzga', 'Onaga (Vatanga)'],
            ['Shakl', 'Ketma-ket so‘roqlar', 'So‘roq-undov, radifli («kerakdir»)'],
            ['Kayfiyat', 'Alam, nafrat, tanqid', 'Qayg‘u, da’vat, fidoyilik'],
            ['Maqsad', 'Illatlarni fosh etish', 'Yurtni qutqarishga chaqirish'],
            ['Umumiy', 'Vatan dardi, ozodlik orzusi', 'Vatan dardi, ozodlik orzusi'],
          ],
        },
      },
      {
        title: 'Badiiy vositalar',
        list: [
          'Ritorik so‘roq — javob kutilmaydigan, fikrni kuchaytiruvchi savollar.',
          'Murojaat — yulduzga, onaga.',
          'Jonlantirish — yulduz «tug‘ishgan», u gapirishi kerak.',
          'Metafora — «zuluklar», «qoplonlar», «shaytonlar».',
          'Takrir — «Bormi senda...» so‘zining qayta-qayta kelishi.',
          'Talmeh — Temur, Chingiz, Turon.',
        ],
      },
      {
        title: 'Muhokama',
        list: [
          'Fitrat Mirrix yulduzi orqali qanday g‘oyalarni ifodalagan?',
          'Qaysi misralarda mustamlakachilikning ayanchli oqibati ifodalangan?',
          'Qaysi she’r mazmun va badiiylik jihatidan ustunroq? Nega?',
          'Uyga vazifa: «Mirrix yulduziga» she’rini yod oling.',
        ],
      },
    ],
    pairs: [
      ['Mirrix', 'Mars sayyorasi'],
      ['Tuqqan', 'tug‘ishgan'],
      ['Yo‘qsul', 'kambag‘al'],
      ['Tuzuk', 'qonun'],
      ['Zuluklar', 'O‘rtoq qonini ichuvchilar (metafora)'],
      ['«Bormi senda...»', 'Takrir'],
      ['Ritorik so‘roq', 'Javob kutilmaydigan savol'],
    ],
    quiz: [
      { q: 'Mirrix qaysi sayyora?', options: ['Mars', 'Venera', 'Yupiter', 'Saturn'], answer: 0 },
      { q: 'Fitrat yulduzni Yerning kimi deb ataydi?', options: ['tug‘ishgani', 'dushmani', 'mehmoni', 'farzandi'], answer: 0 },
      { q: '«Yo‘qsul» so‘zining ma’nosi?', options: ['kambag‘al', 'yo‘lsiz', 'boy', 'yetim'], answer: 0 },
      { q: '«Bormi senda...» so‘zining takrorlanishi qaysi san’at?', options: ['takrir', 'talmeh', 'tazod', 'tajnis'], answer: 0 },
      { q: '«Mirrix yulduziga» she’rida asosan qanday kayfiyat?', options: ['alam va tanqid', 'quvonch', 'hazil', 'befarqlik'], answer: 0 },
      { q: '«Yurt qayg‘usi»da shoir kimga murojaat qiladi?', options: ['onaga', 'yulduzga', 'yorga', 'podshoga'], answer: 0 },
      { q: 'Ikki she’rning umumiy g‘oyasi?', options: ['Vatan dardi va ozodlik', 'sevgi', 'tabiat', 'do‘stlik'], answer: 0 },
    ],
    sort: {
      categories: ['«Mirrix yulduziga»', '«Yurt qayg‘usi»'],
      items: [
        { text: 'yulduzga murojaat', cat: 0 }, { text: 'onaga murojaat', cat: 1 },
        { text: '«Bormi senda...»', cat: 0 }, { text: '«...kerakdir?»', cat: 1 },
        { text: 'zuluklar, qoplonlar', cat: 0 }, { text: 'Temur va Chingiz', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega shoir yulduzga murojaat qiladi?', a: 'Yerdagi illatlardan alamini to‘kish va ularni chetdan ko‘rsatish uchun.' },
      { q: '«O‘z qopchig‘in to‘ldirg‘ali buzg‘anlar» kimlar?', a: 'Shaxsiy boylik uchun qonun va adolatni buzuvchilar.' },
      { q: 'Ikki she’rning farqi nimada?', a: 'Biri illatlarni fosh etadi (tanqid), ikkinchisi yurtni qutqarishga da’vat qiladi.' },
      { q: 'Ritorik so‘roq she’rda qanday vazifa bajaradi?', a: 'Fikrni kuchaytiradi, o‘quvchini o‘ylashga majbur qiladi.' },
      { q: '«Zuluk» va «qoplon» qanday ma’noda?', a: 'Metafora: xalqni ezuvchi, talovchi odamlar.' },
    ],
    odd: [
      { items: ['ikki yuzli ishbuzar', 'zuluk', 'qoplon', 'tuqqan yulduz'], answer: 3, why: 'Yulduz — ijobiy obraz; qolganlari illat ramzlari.' },
      { items: ['ritorik so‘roq', 'murojaat', 'takrir', 'kulminatsiya'], answer: 3, why: 'Kulminatsiya — syujet elementi.' },
      { items: ['Mirrix', 'Mars', 'yulduz', 'Issiqko‘l'], answer: 3, why: 'Issiqko‘l — Yerdagi ko‘l.' },
    ],
    debate: [
      { claim: '«Mirrix yulduziga» she’ri «Yurt qayg‘usi»dan kuchliroq.', pro: 'Illatlarni aniq, ayovsiz fosh etadi.', con: '«Yurt qayg‘usi» qisqa, lekin fidoyilikka chaqiruvchi kuchli da’vat.' },
      { claim: 'Fitrat sanab o‘tgan illatlar bugun ham bor.', pro: 'Ikkiyuzlamachilik, xiyonat, ochko‘zlik har davrda uchraydi.', con: 'Jamiyat o‘zgardi, qonunlar bu illatlarni cheklaydi.' },
    ],
    creative: [
      { task: 'Siz ham bir sayyora yoki yulduzga 2 ta savol bering: bugungi Yer haqida nima so‘rardingiz?', time: 90 },
      { task: 'Mirrix yulduzi Fitratga javob qaytarsa, nima der edi? 2 gap.', time: 90 },
      { task: 'Ikki she’rni bitta rasmga birlashtiring: yulduz va ona-Vatan. Doskaga eskiz qiling.', time: 120 },
    ],
  },

  /* ===================== 35 ===================== */
  {
    id: 'adab-fitrat-3',
    source: 'III chorak • 35-dars • 127–128-betlar',
    title: '«O‘git» va «Go‘zalim, bevafo gulistonim» she’rlari',
    short: 'Yoshlarga da’vat va lirik she’rdagi naqarot',
    lesson: [
      {
        title: '«O‘git» — yoshlarga murojaat',
        poem: {
          lines: [
            'Turma — yugur, tinma — tirish, bukilma — yuksal,',
            'Hurkma — kirish, qo‘rqma — yopish, yo‘rilma — qo‘zg‘al.',
          ],
          author: 'Abdurauf Fitrat, «O‘git»',
        },
        text: 'O‘git — yo‘l-yo‘riq ko‘rsatib aytiladigan gap, nasihat. Shoir yigitning ko‘zida millat saodati va baxtini, o‘ylashida yurt uchun qutulish yo‘lini ko‘radi.',
        note: 'Lug‘at: yo‘rilma — sudralma; yopish — yopishib ol, qat’iy kirish.',
      },
      {
        title: 'Da’vat tuzilishi',
        table: {
          head: ['Qilma', 'Qil'],
          rows: [
            ['turma', 'yugur'],
            ['tinma', 'tirish'],
            ['bukilma', 'yuksal'],
            ['hurkma', 'kirish'],
            ['qo‘rqma', 'yopish'],
            ['yo‘rilma', 'qo‘zg‘al'],
          ],
        },
        rule: 'Har bir juftlikda inkor va buyruq yonma-yon keladi — tazod va takrir orqali shiddatli, marshdek ohang yaratilgan.',
        ruleLabel: 'Tahlil',
      },
      {
        title: '«Eski bulutlar» va keskin yakun',
        text: 'Shoir yigitni yel yo‘lini to‘sib turgan eski bulutlarni yondirib, yirtib, yo‘q qilishga chaqiradi. Eski bulutlar — taraqqiyotga to‘siq bo‘lgan jaholat, eskilik, qoloqlik.',
        rule: 'She’r keskin xulosa bilan tugaydi: bu ishlarni qila olmasang — sen uchun bu xo‘rlik, yiqil, yo‘qol, ket! Bu pand-nasihat emas, qat’iy da’vat.',
        ruleLabel: 'Kayfiyat',
      },
      {
        title: '«Go‘zalim, bevafo gulistonim»',
        text: 'Bu — Fitratning lirik she’ri. Oshiq tashlab ketgan yorga — «bevafo guliston»ga murojaat qiladi: u bir paytlar g‘am-qayg‘u hujumidan asragan mehribon nigahbon, munis va hamdam edi.',
        list: [
          'Oshiq yorning oyog‘iga yiqilib, to‘yib yig‘lashni, uning oyoq tuprog‘ini ko‘ziga surishni istaydi.',
          'Yorsiz hayot o‘limdan og‘ir: «nega o‘ldirmay tark etding?» degan iztirob takrorlanadi.',
          'Har bandning oxirida bir xil satrlar qaytadi — naqarot.',
        ],
        note: 'She’r matnini darslikning 128-betidan ifodali o‘qing. Ayrim adabiyotshunoslar «bevafo guliston» obrazida qo‘ldan ketgan Vatan ramzini ham ko‘radi — bu haqda sinfda bahslashing.',
      },
      {
        title: 'Naqarot',
        rule: 'Naqarot — she’rning har bandi oxirida takrorlanadigan satr yoki satrlar. U asosiy tuyg‘uni ta’kidlaydi va she’rga qo‘shiqdek ohang beradi.',
        ruleLabel: 'Nazariy ma’lumot',
        table: {
          head: ['Asar', 'Naqarot'],
          rows: [
            ['«Go‘zalim, bevafo gulistonim»', 'Tashlab ketilganlik iztirobi qaytariladi'],
            ['«Ravshan» dostoni', '«Qalpoq bozori qaysidir?», «...maydon ichinda»'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Shoir nega «O‘git»da aynan yigitlarga murojaat qilgan?',
          'Shoir nazdida «bu yurt uchun qutulish» yo‘llari nimalarda?',
          '«O‘git»da qanday kayfiyat ustun: pand-nasihatmi yoki da’vat?',
          '«G‘am-u qayg‘ularim hujumindan» deganda qanday «hujumlar» nazarda tutilgan?',
          'Naqarot she’r mazmuni va ohangiga qanday ta’sir qiladi?',
        ],
      },
    ],
    pairs: [
      ['O‘git', 'Nasihat, yo‘l-yo‘riq'],
      ['Yo‘rilma', 'sudralma'],
      ['Eski bulutlar', 'Jaholat va eskilik ramzi'],
      ['Naqarot', 'Band oxirida takrorlanuvchi satr'],
      ['Bevafo guliston', 'Tashlab ketgan yor obrazi'],
      ['Nigahbon', 'qo‘riqchi, asrovchi'],
      ['«Turma — yugur»', 'Tazod asosidagi da’vat'],
    ],
    quiz: [
      { q: '«O‘git» so‘zining ma’nosi?', options: ['nasihat', 'qo‘shiq', 'xat', 'ertak'], answer: 0 },
      { q: '«O‘git» she’rida shoir kimga murojaat qiladi?', options: ['yigitga', 'onaga', 'yulduzga', 'yorga'], answer: 0 },
      { q: '«Eski bulutlar» nimaning ramzi?', options: ['jaholat va eskilik', 'yomg‘ir', 'osmon', 'qish'], answer: 0 },
      { q: '«Yo‘rilma» nimani bildiradi?', options: ['sudralma', 'yugurma', 'yig‘lama', 'kulma'], answer: 0 },
      { q: '«O‘git»da qaysi kayfiyat ustun?', options: ['da’vat', 'g‘am', 'hazil', 'sevgi'], answer: 0 },
      { q: 'Band oxirida takrorlanuvchi satr?', options: ['naqarot', 'matla', 'radif', 'maqta’'], answer: 0 },
      { q: '«Go‘zalim, bevafo gulistonim» qanday she’r?', options: ['lirik', 'doston', 'masal', 'hajviya'], answer: 0 },
    ],
    sort: {
      categories: ['«O‘git»ga xos', '«Go‘zalim, bevafo gulistonim»ga xos'],
      items: [
        { text: 'yigitga murojaat', cat: 0 }, { text: 'yorga murojaat', cat: 1 },
        { text: 'eski bulutlar', cat: 0 }, { text: 'naqarot', cat: 1 },
        { text: 'marshdek shiddatli ohang', cat: 0 }, { text: 'iztirobli, mungli ohang', cat: 1 },
      ],
    },
    qa: [
      { q: 'Shoir nega yigitlarga murojaat qiladi?', a: 'Yurt kelajagi va qutulishi yoshlarning g‘ayrati, ilmi va harakatiga bog‘liq.' },
      { q: '«Turma — yugur, tinma — tirish» da’vatining mazmuni nima?', a: 'Harakatsizlik, dangasalik va qo‘rquvni yengib, faol, tirishqoq bo‘lishga chaqiriq.' },
      { q: 'She’r nega keskin «Yiqil, yo‘qol, ket!» bilan tugaydi?', a: 'Shoir vaziyatning jiddiyligini, harakat qilmaslik xo‘rlik ekanini ta’kidlaydi.' },
      { q: 'Naqarot qanday vazifa bajaradi?', a: 'Asosiy tuyg‘uni ta’kidlaydi, she’rga qo‘shiqdek ohang beradi.' },
      { q: '«Bevafo guliston» obrazini qanday tushunish mumkin?', a: 'Tashlab ketgan yor; ba’zi talqinlarda qo‘ldan ketgan Vatan ramzi.' },
    ],
    sequences: [
      {
        title: '«O‘git» she’ridagi fikr rivoji',
        items: [
          'Shoir yigit ko‘zida millat baxtini ko‘radi',
          'Yurt qutulishi yigitda ekanini aytadi',
          'Harakatga chaqiradi: turma — yugur',
          'Eski bulutlarni yo‘q qilishga undaydi',
          'Qila olmasang — xo‘rlik, deb keskin yakunlaydi',
        ],
      },
    ],
    odd: [
      { items: ['yugur', 'tirish', 'yuksal', 'bukil'], answer: 3, why: '«Bukil» — shoir taqiqlagan holat; qolganlari da’vat qilingan harakatlar.' },
      { items: ['«O‘git»', '«Yurt qayg‘usi»', '«Mirrix yulduziga»', '«Qoshi yosinmu deyin»'], answer: 3, why: '«Qoshi yosinmu deyin» — Navoiy g‘azali.' },
      { items: ['naqarot', 'takrir', 'radif', 'portret'], answer: 3, why: 'Portret takrorga asoslanmagan.' },
    ],
    debate: [
      { claim: '«O‘git»dagi «Yiqil, yo‘qol, ket!» juda qattiq — yoshlarga bunday gapirib bo‘lmaydi.', pro: 'Qattiq so‘z ko‘ngilni sindiradi, ruhini tushiradi.', con: 'Og‘ir davrda keskin da’vat uyg‘otish uchun zarur edi.' },
      { claim: '«Go‘zalim, bevafo gulistonim» — aslida Vatan haqidagi she’r.', pro: 'Fitrat ijodining asosiy dardi — Vatan; guliston — yurt timsoli.', con: 'Matnda oshiq va yor obrazlari aniq, bu lirik ishqiy she’r.' },
    ],
    creative: [
      { task: '«Turma — yugur» qolipida sinfingiz uchun 3 juftlikli da’vat tuzing.', time: 90 },
      { task: 'Sizning «eski bulutlaringiz» nima (yomon odat, qo‘rquv)? Uni qanday «yirtib tashlaysiz»?', time: 60 },
      { task: 'O‘zingiz uchun bitta naqarot o‘ylab toping va uni turli ohangda 2 marta ayting.', time: 60 },
    ],
  },

  /* ===================== 36 ===================== */
  {
    id: 'adab-mirkomil-1',
    source: 'III chorak • 36-dars • 129–135-betlar',
    title: 'Xurshid Do‘stmuhammad. «Mirkomilboyning qazo bo‘lgan namozi»',
    short: 'Yozuvchi, tarixiy Mirkomilboy va hikoyaning boshlanishi',
    lesson: [
      {
        title: 'Xurshid Do‘stmuhammad',
        text: 'Jurnalist va yozuvchi 1951-yili Toshkentda tug‘ilgan, ToshDU jurnalistika fakultetini tugatgan. Bolaligida otasi bilan mahsido‘zlik qilgan.',
        table: {
          head: ['Janr', 'Asarlari'],
          rows: [
            ['Tarixiy-ma’rifiy qissalar', '«Yuz yillik qotillik» (Behbudiy), «Yolg‘iz» (A. Qodiriy), «Qahr» (A. Qahhor)'],
            ['Romanlar', '«Bozor», «Donishmand Sizif», «O‘yin»'],
            ['Qissa va hikoyalar', '«Hovli etagidagi uy», «Panoh», «Oromkursi», «Mahzuna»'],
            ['Tarjima', 'Yapon, ispan, rus ijodkorlari asarlari'],
          ],
        },
        note: 'Yozuvchi: «Kitob o‘qimagan kunimni behuda o‘tgan deb hisoblayman.»',
      },
      {
        title: 'Tarixiy Mirkomilboy (1860–1918)',
        list: [
          '1860-yili Andijonda boy savdogar oilasida tug‘ilgan.',
          'XX asr boshida shaxsiy mablag‘i 13–15 mln so‘mga yetgan.',
          '1915-yilda bo‘hton bilan qamalib, surgun qilingan.',
          'Andijonda maktab-internat, madrasa, kasalxona qurmoqchi bo‘lgan, ammo ma’murlar ruxsat bermagan.',
          '1917-yilda nohaq qamoqqa olingan, 1918-yilda otib tashlangan.',
        ],
        rule: 'Yozuvchi fikri: nomlariga faqat qora bo‘yoq chaplangan boy-badavlat o‘tmishdoshlarimiz hayotini xolis o‘rganish zarur. Mirkomil Mirmo‘minboyev ana shunday yirik tarixiy shaxs.',
        ruleLabel: 'Muallif maqsadi',
      },
      {
        title: 'Hikoya qahramonlari',
        table: {
          head: ['Obraz', 'Xususiyati'],
          rows: [
            ['Mirkomilboy', 'Boy, adolatparvar, haqni yuziga aytadigan, qat’iyatli'],
            ['Yoqubxo‘ja', 'Doimiy hamrohi va maslahatchisi, bosiq, muloyim'],
            ['Temurhoji', 'Qozilikka mo‘ljallangan, rizolik uchun to‘n hadya qilmoqchi bo‘lgan'],
            ['Hoshimboy, Nig‘monbek, G‘afurjon', 'Mirkomilga hasad qilib, uni zakot masalasida mulzam qilmoqchi bo‘lganlar'],
          ],
        },
      },
      {
        title: 'Haqgo‘ylikning bahosi',
        list: [
          'Mirkomil qop o‘g‘irlagan odamni ko‘chada qattiq jazolaydi; Yoqubxo‘ja «hojatmand bo‘lsa-chi?» deb o‘pkalaydi.',
          'Ellikboshi so‘raganda Mirkomil Temurhojini «halol odam» deb maqtaydi.',
          'Temurhoji rizolik uchun zarbof to‘n olib keladi — Mirkomil uni qaytaradi: «Bu ishlaring durust emas».',
          'Yoqubxo‘ja: «To‘g‘ri gapni aytaman deb dushman orttirasiz».',
        ],
        rule: 'Asosiy savol: haq gapni aytish dushmanlikmi? Mirkomil hech kimga yomonlik tilamagan, ammo haqgo‘yligi uchun g‘anim orttiradi.',
        ruleLabel: 'Muammo',
      },
      {
        title: 'Zakot haqidagi bahs',
        text: 'Ubaydulla junfurushning uyidagi davrada Hoshimboy gapni zakotga buradi: zakotdan bo‘yin tovlash katta gunoh! Maqsad — «Mirkomil zakot to‘lamaydi» degan mish-mishni tasdiqlatish.',
        rule: 'Mirkomil bahsni bir jumla bilan tugatadi: zakotdan oldin ushr bor, avval ushrni tushunib olinglar. Ushr — dehqonchilik daromadining o‘ndan biri miqdoridagi soliq.',
        ruleLabel: 'Mirkomilning zakovati',
        note: 'Nig‘monbek bir paytlar hurmat yuzasidan o‘g‘liga «Komiljon» deb ism qo‘ygan, endi esa Mirkomilni yomonotliq qilmoqchi — ikkiyuzlamachilik.',
      },
      {
        title: 'O‘z yurtdoshlari ichidagi g‘anim',
        text: 'Mirkomil fransuz zavodini Andijonga ko‘chirish niyatini yashirmay aytadi: «Uddasidan chiqqanlar harakatga tushsin». Ammo g‘anim orttirganini, u g‘animlar bosqinchilar emas, o‘z yurtdoshlari ekanini juda kech anglaydi.',
        note: 'Kultepaga masjid, madrasa, kasalxona, hammom qurish rejasini mahkamalar cho‘zib, ish joyidan siljimaydi.',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          '«O‘zingdan chiqqan baloga qayga borasan da’voga» maqolini qanday izohlaysiz?',
          'Mirkomilboy qop o‘g‘risiga to‘g‘ri munosabatda bo‘ldimi?',
          'Haq gapni aytish dushmanlikmi?',
          'Hikoya nomidagi «qazo bo‘lgan namoz» qanday ma’no tashishi mumkin? Taxminingizni ayting.',
        ],
      },
    ],
    pairs: [
      ['Xurshid Do‘stmuhammad', 'Hikoya muallifi'],
      ['Mirkomilboy', 'Andijonlik adolatparvar boy'],
      ['Yoqubxo‘ja', 'Mirkomilning hamrohi'],
      ['Temurhoji', 'Yangi qozi'],
      ['Ushr', 'Daromadning o‘ndan biri miqdoridagi soliq'],
      ['Zarbof to‘n', 'Temurhojining hadyasi'],
      ['«Yuz yillik qotillik»', 'Behbudiy haqidagi qissa'],
      ['Nig‘monbek', 'O‘g‘liga «Komiljon» deb ism qo‘ygan'],
    ],
    quiz: [
      { q: 'Xurshid Do‘stmuhammad qaysi yili tug‘ilgan?', options: ['1951', '1886', '1956', '1928'], answer: 0 },
      { q: 'Mirkomilboy qaysi shaharda tug‘ilgan?', options: ['Andijon', 'Buxoro', 'Toshkent', 'Qo‘qon'], answer: 0 },
      { q: 'Mirkomilboy qachon otib tashlangan?', options: ['1918', '1938', '1915', '1925'], answer: 0 },
      { q: 'Temurhoji Mirkomilga nima olib keladi?', options: ['zarbof to‘n', 'oltin', 'ot', 'kitob'], answer: 0 },
      { q: 'Yoqubxo‘ja Mirkomilni nimadan ogohlantiradi?', options: ['to‘g‘ri gap bilan dushman orttirishdan', 'boylikni yo‘qotishdan', 'safardan', 'kasallikdan'], answer: 0 },
      { q: 'Zakot bahsida Mirkomil qaysi tushunchani tilga oladi?', options: ['ushr', 'xiroj', 'sadaqa', 'fitr'], answer: 0 },
      { q: 'Yozuvchining A. Qodiriy haqidagi qissasi?', options: ['«Yolg‘iz»', '«Qahr»', '«Bozor»', '«Panoh»'], answer: 0 },
    ],
    sort: {
      categories: ['Mirkomilning fazilati', 'Raqiblarining illati'],
      items: [
        { text: 'haqni yuziga aytish', cat: 0 }, { text: 'hasad', cat: 1 },
        { text: 'pora (hadya)ni qaytarish', cat: 0 }, { text: 'mish-mish tarqatish', cat: 1 },
        { text: 'yurt uchun maktab qurish niyati', cat: 0 }, { text: 'ikkiyuzlamachilik', cat: 1 },
        { text: 'niyatini yashirmaslik', cat: 0 }, { text: 'g‘iybat', cat: 1 },
      ],
    },
    qa: [
      { q: 'Yozuvchi nima uchun Mirkomilboy haqida yozdi?', a: 'Nomiga nohaq qora bo‘yoq chaplangan tarixiy shaxs hayotini xolis ko‘rsatish uchun.' },
      { q: 'Mirkomil nega Temurhojining to‘nini qaytardi?', a: 'Rizolik uchun hadya — pora; u halol fikrini sotmaydi.' },
      { q: 'Zakot bahsida Mirkomil raqiblarini qanday mulzam qildi?', a: 'Zakotdan oldin ushr borligini aytib, ularning bilimsizligini ko‘rsatdi.' },
      { q: 'Mirkomil kimlardan g‘anim orttirganini kech angladi?', a: 'Bosqinchilardan emas, o‘z yurtdoshlaridan.' },
      { q: 'Tarixiy Mirkomilboy qanday ezgu loyihalarni rejalashtirgan?', a: 'Maktab-internat, madrasa, kasalxona, masjid, hammom qurishni.' },
    ],
    sequences: [
      {
        title: 'Tarixiy Mirkomilboy hayoti',
        items: [
          'Andijonda savdogar oilasida tug‘iladi',
          'Katta boylik to‘playdi',
          'Bo‘hton bilan qamalib, surgun qilinadi',
          'Surgundan ozod bo‘lib Andijonga qaytadi',
          'Nohaq qamoqqa olinib, otib tashlanadi',
        ],
      },
    ],
    odd: [
      { items: ['Yoqubxo‘ja', 'Temurhoji', 'Nig‘monbek', 'mosye Amel'], answer: 3, why: 'Mosye Amel — «So‘nggi saboq» qahramoni.' },
      { items: ['«Yuz yillik qotillik»', '«Yolg‘iz»', '«Qahr»', '«Saodat sohili»'], answer: 3, why: '«Saodat sohili» — Xayriddin Sultonov asari.' },
      { items: ['zakot', 'ushr', 'soliq', 'syujet'], answer: 3, why: 'Syujet — adabiyot atamasi.' },
    ],
    debate: [
      { claim: 'Haq gapni har doim, hamma joyda aytish kerak.', pro: 'Haqiqatni yashirish — yolg‘onga sherik bo‘lish.', con: 'Yoqubxo‘ja aytganidek, vaqtini va usulini topish kerak, aks holda foydasiz dushman orttiriladi.' },
      { claim: 'Mirkomil qop o‘g‘risini jazolab to‘g‘ri qildi.', pro: 'O‘g‘irlik qanday sababdan bo‘lsa ham jinoyat.', con: 'Avval sababini — balki ochlikni — so‘rash kerak edi.' },
    ],
    creative: [
      { task: 'Mirkomil va Yoqubxo‘ja o‘rtasidagi «haq gap» haqidagi bahsni 30 soniyalik sahna qilib ijro eting.', time: 120 },
      { task: 'Hikoya nomini o‘zgartiring: qanday nom qo‘yardingiz va nega?', time: 60 },
      { task: 'Mirkomilboyga bugungi yoshlardan bir jumlalik minnatdorlik xati yozing.', time: 60 },
    ],
  },
];

/* --- 8-sinf Adabiyot: 37–47-darslar (darslik 2025, 135–189-betlar; BSB/CHSB kiritilmagan) --- */
const ADABIYOT_8_P4 = [
  /* ===================== 37 ===================== */
  {
    id: 'adab-mirkomil-2',
    source: 'III chorak • 37-dars • 135–138-betlar',
    title: '«Mirkomilboyning qazo bo‘lgan namozi»: matn ustida ishlash',
    short: 'Mahkamalar, xufyalar, mardikorlik va «Vatanni ko‘chirib bo‘lmaydi»',
    lesson: [
      {
        title: 'Uyezd mahkamasida',
        text: 'Mirkomil Kultepada masjid, madrasa, kasalxona va hammom qurish uchun ruxsat so‘raydi. Uyezd mahkamasidagi harbiy boshliq unga bepisand savollar beradi: bu qurilishlardan maqsad nima?',
        list: [
          'Boshliqning da’vosi: muassasalar faqat mahalliy aholiga xizmat qilar emish.',
          'Mirkomil musulmon kasalxonasi va hammomning talablarini tushuntirmoqchi bo‘ladi, ammo niyatidan qaytadi.',
          'U besh-olti yildan beri ish nega cho‘zilayotganini to‘satdan anglaydi.',
          'Boshliq stol javonini ko‘rsatib: «ko‘p ma’lumotlar keltirganlar» — Mirkomil haqida chaqimchilar bor.',
        ],
        rule: 'Mirkomil o‘rischani chala biladi, ammo o‘zini bexabardek tutadi — bu uning kichik «hiylasi». Keyin u «drujno» (do‘stona) so‘zi ustida uzoq o‘ylaydi: savobing boshqalarga gunohdek botsa, kim do‘st, kim dushman?',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Xufyalar tarmog‘i',
        text: 'Hikoyada mustamlaka ma’murlari kabinetidagi sahna ko‘rsatiladi: rotmistr Rozalion polkovnik Soshalskiyga «Chaquvlar» deb yozilgan varaqni beradi.',
        table: {
          head: ['Kim?', 'Vazifasi'],
          rows: [
            ['Polkovnik Soshalskiy', 'Mirkomil ustidan to‘plangan ma’lumotlarni yig‘adi'],
            ['Rotmistr Rozalion', 'Chaqimchilardan xabar keltiradi'],
            ['Keldi, Qori, Sodiq', 'Mirkomilning yurtdoshlari — pul evaziga uning har qadamini yetkazuvchi xufyalar'],
          ],
        },
        note: 'Polkovnikning kinoyali gapi: bularga to‘rt tanga bersangiz, otasini ham sotadi. Bu — eng achchiq haqiqat: Mirkomilni bosqinchilar emas, o‘z yurtdoshlari sotadi.',
      },
      {
        title: '1916-yil: mardikorlikka qarshi',
        text: 'Madrayimhojining uyida yig‘in bo‘ladi, unga Mirkomil raislik qiladi: yigitlarni soldatlikka — mardikorlikka jo‘natmaslik haqida yozma da’vat tayyorlanadi.',
        list: [
          'Ertasi kuni Mirkomil Skobelevga (Farg‘ona) — harbiy hokim huzuriga boradi.',
          'Hokim muovinidan so‘raydi: Andijondan qancha mardikor olasiz? Barining haqini to‘laymiz!',
          'Sababi: yigitlarimiz Rossiya o‘rmonlarida sovuqqa chiday olmaydi.',
          'Mirkomil: borimni beraman, lekin bironta farzandimizni jo‘natmaymiz!',
        ],
        note: 'Mardikorlar ishi (1916) — chor hukumatining Turkiston yigitlarini front orti ishlariga majburan olishi; bu xalq qo‘zg‘olonlariga sabab bo‘lgan.',
      },
      {
        title: 'Achchiq xulosa',
        rule: 'Mirkomil o‘ylaydi: hatto eng ezgu niyatga yetish uchun ham hiylakorroq bo‘lishga majbur ekansan, aks holda halol niyatlaringni hayot oyoq osti qiladi. Ammo u baribir o‘z tabiatini o‘zgartirmaydi.',
        ruleLabel: 'Mirkomilning iztirobi',
      },
      {
        title: 'Anvar posho bilan suhbat',
        text: 'Istanbulda turk sarkardasi Anvar posho Mirkomilga Turkiyada qolishni taklif qiladi: oilangizni ham ko‘chirib keltiramiz, yurtingiz hurriyatga erishguncha shu yerda yashaysiz.',
        rule: 'Mirkomilning javobi: bolalarni, nasllarni ko‘chirib kelarmiz, lekin Vatanni qanday olib kelamiz? Vatanni ko‘chirib bo‘lmaydi!',
        ruleLabel: 'Hikoyaning kalit fikri',
        note: 'Bu fikrni «Saodat sohili»dagi Boburning vatan sog‘inchi va «So‘nggi saboq»dagi ona tili dardi bilan qiyoslang.',
      },
      {
        title: 'Muhokama',
        list: [
          'Nima uchun Mirkomilboyning maqsadiga hech kim ishonmadi?',
          'Mirkomilboy haqida ko‘plab ma’lumotlarni kim yetkazishi mumkin edi?',
          'Mirkomilboyning halokatga uchrashi sabablari nimada?',
          '«Vatanni ko‘chirib bo‘lmaydi» degan fikrga qo‘shilasizmi?',
        ],
      },
    ],
    pairs: [
      ['Soshalskiy', 'Polkovnik, ma’lumot yig‘uvchi'],
      ['Rozalion', 'Rotmistr, chaqimchilardan xabar keltiruvchi'],
      ['Keldi, Qori, Sodiq', 'Xufyalar'],
      ['Madrayimhoji', 'Uyida yig‘in bo‘lgan kishi'],
      ['Skobelev', 'Farg‘onaning o‘sha davrdagi nomi'],
      ['Anvar posho', 'Turkiyada qolishni taklif qilgan sarkarda'],
      ['Mardikorlik', '1916-yilgi majburiy safarbarlik'],
      ['«Drujno»', 'Do‘stona, ittifoq'],
    ],
    quiz: [
      { q: 'Mirkomil Kultepada nima qurmoqchi edi?', options: ['masjid, madrasa, kasalxona, hammom', 'zavod', 'saroy', 'qal’a'], answer: 0 },
      { q: 'Mirkomil haqida ma’lumotni kimlar yetkazgan?', options: ['o‘z yurtdoshlari', 'turk sarkardalari', 'fransuzlar', 'hech kim'], answer: 0 },
      { q: 'Madrayimhojining uyidagi yig‘in nima haqida edi?', options: ['yigitlarni mardikorlikka jo‘natmaslik', 'zakot', 'to‘y', 'savdo'], answer: 0 },
      { q: 'Mirkomil harbiy hokimga nimani taklif qiladi?', options: ['mardikorlar haqini to‘lashni', 'qo‘shin yuborishni', 'qochib ketishni', 'zavod sovg‘a qilishni'], answer: 0 },
      { q: 'Anvar posho nimani taklif qiladi?', options: ['Turkiyada qolishni', 'jangga kirishni', 'Andijonga qaytishni', 'zavod qurishni'], answer: 0 },
      { q: 'Mirkomilning Anvar poshoga javobi?', options: ['Vatanni ko‘chirib bo‘lmaydi', 'Roziman', 'O‘ylab ko‘raman', 'Pul bering'], answer: 0 },
      { q: '«Chaquvlar» varag‘ini polkovnikka kim beradi?', options: ['rotmistr Rozalion', 'Keldi', 'Yoqubxo‘ja', 'Mirkomil'], answer: 0 },
    ],
    sort: {
      categories: ['Mirkomilning ezgu ishi', 'Unga qarshi qilingan ish'],
      items: [
        { text: 'kasalxona qurish rejasi', cat: 0 }, { text: 'chaqimchilik', cat: 1 },
        { text: 'mardikorlik haqini to‘lash taklifi', cat: 0 }, { text: 'ruxsatni cho‘zish', cat: 1 },
        { text: 'yigitlarni asrash yig‘ini', cat: 0 }, { text: 'bepisand savollar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Mirkomil mahkamada nimani to‘satdan angladi?', a: 'Ezgu rejalari besh-olti yildan beri nega cho‘zilayotganini — ataylab to‘sqinlik qilinayotganini.' },
      { q: 'Polkovnikning «to‘rt tanga bersangiz, otasini ham sotadi» degan gapi nimani fosh etadi?', a: 'Xufyalarning pastkashligini va Mirkomilni o‘z yurtdoshlari sotganini.' },
      { q: 'Nega Mirkomil yigitlarni mardikorlikka yubormaslikka harakat qildi?', a: 'Ular Rossiya o‘rmonlarida sovuqda halok bo‘lishidan qo‘rqdi, ularning hayotini boyligidan ustun qo‘ydi.' },
      { q: '«Vatanni ko‘chirib bo‘lmaydi» fikrini izohlang.', a: 'Oilani ko‘chirish mumkin, ammo Vatan — tuproq, ajdodlar, xotira — yagona va o‘rnini hech narsa bosmaydi.' },
      { q: 'Mirkomil qanday achchiq xulosaga keladi?', a: 'Ezgu niyat uchun ham hiylakorroq bo‘lish kerak ekan, aks holda halol niyat oyoq osti qilinadi.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Mirkomil qurilish uchun ruxsat so‘raydi',
          'Uyezd mahkamasida bepisand savollarga duch keladi',
          'Madrayimhojinikida yig‘in bo‘ladi',
          'Mirkomil Skobelevga harbiy hokim huzuriga boradi',
          'Xufyalar har qadamini polkovnikka yetkazadi',
        ],
      },
    ],
    odd: [
      { items: ['Keldi', 'Qori', 'Sodiq', 'Yoqubxo‘ja'], answer: 3, why: 'Yoqubxo‘ja — Mirkomilning hamrohi; qolganlari xufyalar.' },
      { items: ['masjid', 'madrasa', 'kasalxona', 'qamoqxona'], answer: 3, why: 'Qamoqxona Mirkomil rejasida yo‘q edi.' },
      { items: ['Soshalskiy', 'Rozalion', 'Anvar posho', 'Elbars'], answer: 3, why: 'Elbars — «Jaloliddin Manguberdi» dramasidagi obraz.' },
    ],
    debate: [
      { claim: 'Mirkomil Anvar poshoning taklifini qabul qilishi kerak edi.', pro: 'Hayoti saqlanib, xorijdan ham xalqiga yordam berardi.', con: 'Vatanni tark etish — xalqni tashlab ketish; u o‘z yurtida kurashishni tanladi.' },
      { claim: 'Ezgu maqsad uchun hiyla ishlatish mumkin.', pro: 'Aks holda yovuz kuchlar halol niyatni barbod qiladi.', con: 'Hiyla bilan qilingan ezgulik o‘z qadrini yo‘qotadi.' },
    ],
    creative: [
      { task: 'Mirkomil mahkamaga yozgan arizaning birinchi 2 gapini rasmiy uslubda o‘ylab toping.', time: 90 },
      { task: '«Vatanni ko‘chirib bo‘lmaydi» fikrini bitta rasm yoki ramz bilan doskada ifodalang.', time: 90 },
      { task: 'Xufya Keldi vijdoni qiynalib, Mirkomilga xat yozsa, nima der edi? 2 gap.', time: 90 },
    ],
  },

  /* ===================== 38 ===================== */
  {
    id: 'adab-mirkomil-3',
    source: 'III chorak • 38-dars • 139–141-betlar',
    title: '«Mirkomilboyning qazo bo‘lgan namozi»: tahlil',
    short: 'So‘nggi sahar, ado etilmagan namoz va «Nahotki?» savoli',
    lesson: [
      {
        title: 'Qochish taklifi',
        text: 'Hibsga olinishidan bir kecha oldin do‘sti kelib, Afg‘oniston yoki Turkiyaga qochishni o‘tinadi. Mirkomil rad etadi: mening niyatim buzuq emas; hamma yerda Xudo bir, peshonadagini har yerda ko‘raveramiz.',
        note: 'Saharda uni olib ketishadi. Uch oy o‘tadi — na so‘roq bor, na javob.',
      },
      {
        title: 'Xandaq yoqasida',
        text: 'Mirkomilni saharda o‘ziga xandaq qazishga majbur qilishadi. Yonida «inqilobiy tribunal» hukmini ijro etuvchi o‘zbek askarcha va moviy ko‘zli rus soqchi turadi.',
        list: [
          'Askarcha: «Endi kuningiz bitdi, boy!» deb miltiq o‘qtaladi.',
          'Mirkomil uning otasining otini so‘raydi — askarcha o‘z ildizidan bexabar.',
          'Mirkomil tahorat uchun suv so‘raganda askarcha masxara qiladi.',
          'Moviy ko‘z soqchi askarchani koyiydi: o‘zingning musulmoning bo‘lsa, oxirgi iltimosini bajar!',
        ],
        rule: 'Kinoya: begona soqchi insoniylik ko‘rsatadi, o‘z yurtdoshi esa shafqatsiz. Bu hikoyaning asosiy g‘oyasini kuchaytiradi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Ado etilmagan namoz',
        text: 'Mirkomil tahorat olib, chakmonini to‘shaydi va iltimos qiladi: ikki rakaat bomdodni o‘qib olay, «Allohu akbar» deb qo‘l ko‘targanimda otsalar otaversinlar.',
        rule: 'U niyat qilib, takbir aytishga ulguradi, xolos — o‘qlar uziladi. Namoz qazo bo‘lib qoladi. Sarlavha ana shu fojiaviy lahzaga ishora qiladi.',
        ruleLabel: 'Sarlavha ma’nosi',
        note: 'Ramziy talqin: Mirkomilning millat uchun boshlagan ko‘p ezgu ishlari ham oxiriga yetmay «qazo» bo‘lib qoldi.',
      },
      {
        title: '«Nahotki?»',
        text: 'Hikoya davomida Mirkomil «Nahotki?» savolini takrorlaydi: nahotki uni o‘z yurtdoshlari sotgan bo‘lsa? So‘nggi daqiqada ham uni o‘q uzayotgan o‘zbek askarcha otadi, moviy ko‘z soqchi esa chetda tamaki chekib turadi.',
        rule: 'Muallif: Mirkomil uchun dushmanini o‘z ko‘zi bilan ko‘rish ham arzimas narsaga aylangan — so‘nggi ibodatini ado etishdan muqaddasroq maqsad qolmagan edi.',
        ruleLabel: 'Yechim',
      },
      {
        title: 'Syujet elementlari',
        table: {
          head: ['Element', 'Hikoyadan'],
          rows: [
            ['Ekspozitsiya', 'Izvoshda Mirkomil va Yoqubxo‘ja; qahramonning haqgo‘y fe’li'],
            ['Tugun', 'Haq gapi uchun g‘anim orttirishi, zakot haqidagi tuhmat'],
            ['Voqealar rivoji', 'Mahkamalardagi to‘siqlar, xufyalar, mardikorlik, surgun'],
            ['Kulminatsiya', 'Xandaq yoqasidagi so‘nggi suhbat'],
            ['Yechim', 'Namoz qazo bo‘ladi, Mirkomil otib tashlanadi'],
          ],
        },
      },
      {
        title: 'Mirkomil xarakteri',
        table: {
          head: ['Xislat', 'Matndan dalil'],
          rows: [
            ['Haqgo‘ylik', 'Temurhojiga haqni aytadi, to‘nni qaytaradi'],
            ['Saxiylik', 'Mardikorlar haqini to‘lashga tayyor'],
            ['Vatanparvarlik', '«Vatanni ko‘chirib bo‘lmaydi»'],
            ['Iymon va matonat', 'So‘nggi daqiqada ham namozga turadi'],
            ['Soddalik (zaif tomoni)', 'Niyatini yashirmaydi, yurtdoshlariga ishonadi'],
          ],
        },
      },
      {
        title: 'Muhokama va loyiha',
        list: [
          'Hikoyaning bosh g‘oyasini aniqlay oldingizmi?',
          'Mirkomil chet elga ketganida syujetda qanday burilish yuz berardi?',
          'Mirkomil va u yashagan jamiyat o‘rtasidagi farqlarni ochib bering.',
          '1-guruh: Mirkomilboy kabi millat qahramonlari haqida taqdimot.',
          '2-guruh: 1916-yilgi «Mardikorlar ishi» haqida ma’lumot.',
          '3-guruh: Anvar posho haqida ma’lumot va qiyos.',
        ],
      },
    ],
    pairs: [
      ['Inqilobiy tribunal', 'Favqulodda sud organi'],
      ['Obdasta', 'Yuz-qo‘l yuvish idishi'],
      ['Chakmon', 'Erkaklar qishki to‘ni'],
      ['Bomdod', 'Tong namozi'],
      ['«Nahotki?»', 'Mirkomil takrorlagan savol'],
      ['Moviy ko‘z soqchi', 'Insoniylik ko‘rsatgan begona'],
      ['Qazo', 'O‘z vaqtida ado etilmagan namoz'],
    ],
    quiz: [
      { q: 'Do‘sti Mirkomilga nimani taklif qiladi?', options: ['Afg‘oniston yoki Turkiyaga qochishni', 'yashirinishni', 'pora berishni', 'qurol olishni'], answer: 0 },
      { q: 'Mirkomil qancha vaqt so‘roqsiz qamoqda yotadi?', options: ['uch oy', 'bir hafta', 'bir yil', 'qirq kun'], answer: 0 },
      { q: 'Mirkomil so‘nggi daqiqada nima so‘raydi?', options: ['tahorat uchun suv', 'non', 'oilasini ko‘rishni', 'qog‘oz-qalam'], answer: 0 },
      { q: 'Askarchani kim koyiydi?', options: ['moviy ko‘z soqchi', 'Mirkomil', 'Yoqubxo‘ja', 'polkovnik'], answer: 0 },
      { q: 'Mirkomil qaysi namozni o‘qimoqchi edi?', options: ['bomdod', 'peshin', 'asr', 'xufton'], answer: 0 },
      { q: 'Mirkomil qayerga yiqiladi?', options: ['o‘zi qazigan xandaqqa', 'daryoga', 'ko‘chaga', 'masjidga'], answer: 0 },
      { q: 'Hikoyaning kulminatsiyasi?', options: ['xandaq yoqasidagi so‘nggi suhbat', 'izvoshdagi suhbat', 'zakot bahsi', 'Istanbul safari'], answer: 0 },
    ],
    sort: {
      categories: ['Insoniylik', 'Shafqatsizlik'],
      items: [
        { text: 'soqchining «oxirgi iltimosini bajar» degani', cat: 0 }, { text: 'askarchaning masxarasi', cat: 1 },
        { text: 'do‘stining qochishni o‘tinishi', cat: 0 }, { text: 'so‘roqsiz uch oy qamoq', cat: 1 },
        { text: 'obdasta keltirilishi', cat: 0 }, { text: 'namoz paytida o‘q uzish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega Mirkomil qochishdan bosh tortdi?', a: 'Niyati pok ekaniga ishondi va Vatanni tashlab ketishni istamadi.' },
      { q: 'Hikoya nomi nimaga ishora?', a: 'Mirkomil boshlagan bomdod namozi o‘qlar tufayli qazo bo‘lib qolganiga; ramziy ma’noda oxiriga yetmagan ezgu ishlariga.' },
      { q: 'Askarcha va moviy ko‘z soqchi qiyosi nimani ko‘rsatadi?', a: 'Begona insoniylik ko‘rsatdi, o‘z yurtdoshi esa shafqatsiz bo‘ldi — millat ichidagi jaholat fojiasini.' },
      { q: 'Mirkomilning «Nahotki?» savoli nimaga oid?', a: 'Uni o‘z yurtdoshlari sotganiga ishona olmasligiga.' },
      { q: 'Mirkomil xarakterining zaif tomoni nima?', a: 'Haddan tashqari ochiqligi va hammaga ishonuvchanligi.' },
    ],
    sequences: [
      {
        title: 'Hikoyaning so‘nggi voqealari',
        items: [
          'Do‘sti qochishni maslahat beradi',
          'Mirkomil saharda hibsga olinadi',
          'Uch oy so‘roqsiz qamoqda yotadi',
          'Saharda xandaq qazishga majbur qilinadi',
          'Tahorat olib namozga turadi',
          'Takbir aytayotganda otib tashlanadi',
        ],
      },
    ],
    odd: [
      { items: ['obdasta', 'chakmon', 'tahorat', 'kokil'], answer: 3, why: 'Kokil bu sahnaga oid emas; qolganlari so‘nggi namoz detallari.' },
      { items: ['haqgo‘ylik', 'saxiylik', 'vatanparvarlik', 'ikkiyuzlamachilik'], answer: 3, why: 'Ikkiyuzlamachilik — Mirkomil raqiblariga xos.' },
      { items: ['Mirkomilboy', 'Jaloliddin', 'Ravshan', 'Ochumelov'], answer: 3, why: 'Ochumelov — salbiy, laganbardor obraz; qolganlari Vatan, or-nomus uchun kurashgan qahramonlar.' },
    ],
    debate: [
      { claim: 'Mirkomilboy sodda emas, balki printsipial edi.', pro: 'U yashash uchun o‘z qadriyatlaridan voz kechmadi.', con: 'Ehtiyotkorlik qilsa, ko‘proq ezgu ishlarni oxiriga yetkazardi.' },
      { claim: 'Hikoyadagi eng katta aybdor — askarcha.', pro: 'Aynan u shafqatsizlik qildi.', con: 'U — tizimning qurboni; asl aybdorlar buyruq berganlar va xufyalar.' },
    ],
    creative: [
      { task: 'Hikoyaga epilog yozing: 100 yildan keyin Andijonda Mirkomilboy nomidagi maktab ochildi. Ochilish nutqining 2 gapini ayting.', time: 120 },
      { task: 'Moviy ko‘z soqchi kundaligiga shu sahar haqida nima yozgan bo‘lardi? 2 gap.', time: 90 },
      { task: 'Mirkomilboyga yodgorlik uchun bir jumlalik yozuv o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 40 ===================== */
  {
    id: 'adab-jaloliddin-1',
    source: 'III chorak • 40-dars • 142–145-betlar',
    title: 'Maqsud Shayxzoda. «Jaloliddin Manguberdi»: mutolaadan oldin',
    short: 'Shoir hayoti, tarixiy fon, drama janri va asar qatnashuvchilari',
    lesson: [
      {
        title: 'Maqsud Shayxzoda (1908–1967)',
        text: 'Ozarbayjon elidan bo‘lib, o‘zbek xalqining sevimli shoiri, dramaturgi va olimiga aylangan ijodkor. 1908-yili Ozarbayjonning Oqtosh shahrida tug‘ilgan.',
        list: [
          'Boku Oliy pedagogika institutida sirtdan o‘qib, muallimlik qilgan.',
          'Mavjud tuzumga qarshi ayblov bilan Toshkentga uch yillik surgunga hukm qilingan.',
          'Yigirma yoshida Toshkentga kelib, umrining oxirigacha shu yerda ishlagan.',
          '1952-yili asossiz ayblov bilan 25 yilga hukm qilingan, ikki yildan so‘ng oqlangan.',
          '1967-yil 19-fevralda vafot etgan. O‘zbekiston uning ikkinchi vataniga aylangan.',
        ],
      },
      {
        title: 'Ijodi',
        table: {
          head: ['Yo‘nalish', 'Asarlari'],
          rows: [
            ['She’riy to‘plamlar', '«Loyiq soqchi», «Kurash nechun?», «Ko‘ngil deydiki...», «Zamon torlari», «Chorak asr devoni»'],
            ['Dostonlar', '«Kapitan Gastello», «Toshkentnoma»'],
            ['Dramalar (fojialar)', '«Jaloliddin Manguberdi», «Mirzo Ulug‘bek»'],
          ],
        },
        note: 'Mirzo Ibrohimov uni yoniq qalb egasi deb ta’riflagan. Shoirning o‘zi: xalqning qahramonligi, kurash va ozodlik, yurt manzaralari qalamimga oshno bo‘ldi, degan.',
      },
      {
        title: 'Tarixiy fon',
        video: AD8_MEDIA.jaloliddin,
        text: 'Fojia 1217–1224-yillarda mo‘g‘ul istilosiga qarshi kurashgan Jaloliddin Manguberdi haqida. Chingizxon qo‘shinlari Xorazmshohlar davlatiga 1219-yildan bostirib kira boshlagan.',
        list: [
          'Sulton Alovuddin Muhammad harbiy xatosi tufayli jang maydonini tark etgan.',
          'Uning o‘g‘li Jaloliddin vatan himoyasiga otlangan.',
          'Tarixchi Nasaviy yozishicha, sarkardaning ismi Jaloliddin Mangburni bo‘lgan; ba’zi tarixchilar buni «burnida xoli bor» deb talqin qiladi.',
          'Shayxzoda uni «Manguberdi» deb atagan.',
        ],
        note: 'Asar Ikkinchi jahon urushi yillarida yozilgan. O‘sha davr rahbari Usmon Yusupov shoirga: xalq va armiya Jaloliddin haqidagi asarni intizorlik bilan kutyapti, degan.',
      },
      {
        title: 'Drama nima?',
        rule: 'Drama (yunoncha — «harakat») — asosan sahna uchun yozilgan asar.',
        ruleLabel: 'Ta’rif',
        list: [
          'Yozuvchi fikri obrazlarning xatti-harakatlari orqali ifodalanadi.',
          'Voqealar tomoshabin ko‘z o‘ngida sodir bo‘ladi.',
          'Voqealar monolog va dialog ko‘rinishida beriladi.',
          'Dramalar pardalarga, pardalar ko‘rinishlarga bo‘linadi.',
          'Muallif remarkalardan foydalanadi — qavs ichidagi izohlar.',
        ],
      },
      {
        title: 'Qatnashuvchilar',
        table: {
          head: ['Obraz', 'Kim?'],
          rows: [
            ['Sulton Muhammad Alovuddin Xorazmshoh', 'Xorazm shohi'],
            ['Jaloliddin Manguberdi', 'Shohning o‘g‘li, sarkarda'],
            ['Sultonbegim', 'Jaloliddinning singlisi'],
            ['Amir Badriddin', 'Samarqand hokimi, Sultonbegimning qallig‘i'],
            ['Temur Malik', 'Sardor, Xo‘jand hokimi'],
            ['Elbars pahlavon', 'Cho‘pon, nay chaluvchi'],
            ['Muhammad Nasaviy', 'Tarixchi, Jaloliddinning kotibi'],
            ['Ona', 'Jaloliddin va Sultonbegimning onasi'],
            ['Chingizxon, Qodog‘on no‘yon', 'Mo‘g‘ul xoqoni va sarkardasi'],
          ],
        },
        note: 'Asar besh pardali tarixiy fojia; voqealar XIII asrning birinchi choragida bo‘lib o‘tadi.',
      },
      {
        title: 'Ikki tomonlama kundalik',
        text: 'O‘qish davomida jadval yuriting: chap ustunga asardagi ishoralarni, o‘ng ustunga voqealar qanday davom etishi haqidagi farazingizni yozing. Asar oxirida farazlaringizni tekshiring.',
        list: [
          'Nima uchun xalq va armiya Jaloliddin haqidagi asarni intizorlik bilan kutgan?',
          'Biz qanday insonlarni «qalbi yoniq» deymiz?',
        ],
      },
    ],
    pairs: [
      ['Maqsud Shayxzoda', '«Jaloliddin Manguberdi» muallifi'],
      ['Oqtosh', 'Shayxzoda tug‘ilgan shahar'],
      ['Drama', '«Harakat»'],
      ['Remarka', 'Qavs ichidagi muallif izohi'],
      ['Nasaviy', 'Tarixchi, Jaloliddin kotibi'],
      ['Temur Malik', 'Xo‘jand hokimi'],
      ['Badriddin', 'Samarqand hokimi'],
      ['Mangburni', 'Jaloliddinning tarixiy laqabi'],
    ],
    quiz: [
      { q: 'Maqsud Shayxzoda qaysi xalq farzandi edi?', options: ['ozarbayjon', 'tatar', 'turkman', 'qozoq'], answer: 0 },
      { q: 'Shayxzoda qachon tug‘ilgan?', options: ['1908', '1886', '1912', '1928'], answer: 0 },
      { q: '«Drama» so‘zi yunonchada nimani bildiradi?', options: ['harakat', 'qo‘shiq', 'hikoya', 'sahna'], answer: 0 },
      { q: 'Qavs ichida beriladigan muallif izohi?', options: ['remarka', 'monolog', 'dialog', 'parda'], answer: 0 },
      { q: 'Chingizxon qo‘shinlari Xorazmga qachondan bostirib kira boshlagan?', options: ['1219', '1370', '1501', '1141'], answer: 0 },
      { q: 'Fojia necha pardadan iborat?', options: ['besh', 'uch', 'ikki', 'yetti'], answer: 0 },
      { q: 'Jaloliddinning kotibi kim?', options: ['Nasaviy', 'Badriddin', 'Elbars', 'Temur Malik'], answer: 0 },
      { q: 'Shayxzodaning yana bir fojiasi?', options: ['«Mirzo Ulug‘bek»', '«Otello»', '«Shum bola»', '«Alpomish»'], answer: 0 },
    ],
    sort: {
      categories: ['Xorazmshohlar tomoni', 'Mo‘g‘ullar tomoni'],
      items: [
        { text: 'Jaloliddin', cat: 0 }, { text: 'Chingizxon', cat: 1 },
        { text: 'Temur Malik', cat: 0 }, { text: 'Qodog‘on no‘yon', cat: 1 },
        { text: 'Elbars pahlavon', cat: 0 }, { text: 'mo‘g‘ul elchilari', cat: 1 },
      ],
    },
    qa: [
      { q: 'Dramaning beshta xususiyatini ayting.', a: 'Fikr obrazlar harakati orqali; voqea ko‘z o‘ngida; monolog-dialog; parda va ko‘rinishlar; remarkalar.' },
      { q: 'Fojia qaysi tarixiy davr haqida?', a: '1217–1224-yillar, mo‘g‘ul istilosiga qarshi kurash.' },
      { q: 'Nega xalq va armiya bu asarni intizorlik bilan kutgan?', a: 'Ikkinchi jahon urushi yillarida vatanparvarlik va jasorat namunasi kerak edi.' },
      { q: 'Shayxzoda hayotidagi qanday adolatsizliklar bo‘lgan?', a: 'Surgun qilingan, 1952-yilda asossiz 25 yilga hukm qilingan, keyin oqlangan.' },
      { q: '«Mangburni» laqabi qanday talqin qilinadi?', a: 'Ba’zi tarixchilar «burnida xoli bor» deb izohlaydi.' },
    ],
    sequences: [
      {
        title: 'Shayxzoda hayoti',
        items: [
          'Oqtoshda tug‘iladi',
          'Bokuda o‘qib, muallimlik qiladi',
          'Toshkentga surgun qilinadi',
          '«Jaloliddin Manguberdi» fojiasini yozadi',
          '1952-yilda yana hibsga olinadi',
          'Oqlanib, ijodga qaytadi',
        ],
      },
    ],
    odd: [
      { items: ['monolog', 'dialog', 'remarka', 'radif'], answer: 3, why: 'Radif — she’riyat atamasi; qolganlari dramaga xos.' },
      { items: ['Jaloliddin', 'Sultonbegim', 'Nasaviy', 'Mirkomil'], answer: 3, why: 'Mirkomil — boshqa asar qahramoni.' },
      { items: ['«Loyiq soqchi»', '«Zamon torlari»', '«Toshkentnoma»', '«Yurak»'], answer: 3, why: '«Yurak» — Usmon Nosir kitobi.' },
    ],
    debate: [
      { claim: 'Tarixiy asarlarni o‘qish orqali tarixni bilib olsa bo‘ladi.', pro: 'Asar tarixiy shaxslarni jonli ko‘rsatadi.', con: 'Muallif to‘qima qo‘shadi; tarixni ilmiy manbalardan o‘rganish kerak.' },
      { claim: 'Drama sahnada ko‘rilgandagina to‘liq tushuniladi.', pro: 'U sahna uchun yozilgan, aktyor ijrosi uni jonlantiradi.', con: 'O‘qish ham tasavvurni ishlatadi, remarkalar sahnani ko‘rsatadi.' },
    ],
    creative: [
      { task: 'Bitta remarka yozing: Jaloliddin sahnaga qanday kirib keladi? (qavs ichida 1 gap)', time: 60 },
      { task: 'Asar qahramonlaridan biriga zamonaviy kasb tanlang va nega shunday qilganingizni ayting.', time: 90 },
      { task: 'Ikki tomonlama kundalik uchun birinchi farazingizni ayting: fojia qanday tugaydi?', time: 60 },
    ],
  },

  /* ===================== 41 ===================== */
  {
    id: 'adab-jaloliddin-2',
    source: 'III chorak • 41-dars • 145–155-betlar',
    title: '«Jaloliddin Manguberdi»: birinchi parda',
    short: 'Samarqanddagi to‘y, mo‘g‘ul elchilari va ota-o‘g‘il ziddiyati',
    lesson: [
      {
        title: 'To‘y va kutilmagan mehmonlar',
        text: 'Birinchi parda Xorazmshohning Samarqanddagi saroyida — Sultonbegimni Amir Badriddinga uzatish to‘yida boshlanadi. Maddohlar Jaloliddinni olqishlaydi.',
        rule: 'To‘y o‘rtasida qo‘rqinchli qiyofadagi mo‘g‘ul elchilari kirib keladi va talab qo‘yadi: xoqonga taslim bo‘ling, Chingizxonga boj to‘lang, aks holda jang boshlanadi.',
        ruleLabel: 'Tugun',
        note: 'Quvonch va xavf qarama-qarshi qo‘yilishi — dramatik keskinlikni oshiruvchi usul.',
      },
      {
        title: 'Xorazmshohning javobi',
        text: 'Shoh avval ikkilanadi, keyin dadillanib elchilarni haydaydi: xorazmshohlar hech kimga bo‘ysunmaydi. U qal’alarning mustahkam devorlariga ishonadi.',
        list: [
          'Shohning rejasi: qo‘shinni qal’alarga bo‘lib qo‘yish.',
          'Badriddinga Samarqand qal’asi topshiriladi.',
          'Shoh mo‘g‘ul qal’a devorlari ostida halok bo‘ladi, deb o‘ylaydi.',
        ],
      },
      {
        title: 'Jaloliddinning taklifi',
        text: 'Jaloliddin otasiga qarshi chiqadi: Chingiz devor ostida yotmaydi, qal’alarni vayron qiladi. Dushmanni qal’alarga yaqinlashtirmaslik kerak.',
        rule: 'Jaloliddin rejasi: barcha kuchni Sirdaryo bo‘yida bir mushtdek jamlab, Chingizni o‘sha yerda qaytarish. Poytaxtlar yiqilsa, kech bo‘ladi.',
        ruleLabel: 'Sarkarda fikri',
        note: 'Tarixda aynan qo‘shinni qal’alarga bo‘lib qo‘yish Xorazmshohlar mag‘lubiyatining asosiy sabablaridan biri bo‘lgan.',
      },
      {
        title: 'Taxt vorisligi',
        text: 'Shoh valiahd qilib beshikdagi kenja o‘g‘li Qutbiddin O‘zlig‘shohni e’lon qiladi. Jaloliddin tojini taxt oldiga qo‘yib chiqib ketadi: inson boshida toj bilan emas, erkka ehtiyoj bilan tug‘iladi; mening tojim — onamning qasami.',
        list: [
          'Imom Shahobiddin Xevaqiy shohga Jaloliddinni qadrlashni maslahat beradi.',
          'Badriddin shohni qo‘ltiqlab olib ketadi — uning ta’siri kuchli.',
          'Nasaviy: Xudo birovning davlatini olarkan, avval aqlidan judo qiladi.',
        ],
      },
      {
        title: 'Elbars pahlavon',
        text: 'Toj-taxtni rad etgan Jaloliddin oldiga cho‘pon Elbars pahlavon keladi. Uning cho‘ntagida nay bor — u xalq ruhining timsoli.',
        rule: 'Jaloliddin uchun el-yurt sog‘ bo‘lsa, toj kelib-ketaveradi. U xalq bilan birga kurashishni tanlaydi.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Obrazlar qiyosi',
        table: {
          head: ['Obraz', 'Xususiyatlari'],
          rows: [
            ['Xorazmshoh', 'Mag‘rur, ikkilanuvchi, maslahatchilarga qaram, qal’alarga ishonadi'],
            ['Jaloliddin', 'Dovyurak, uzoqni ko‘ruvchi, toj emas, Vatanni o‘ylaydi'],
            ['Badriddin', 'Shohga yaqin, makkor, mansabparast'],
            ['Nasaviy', 'Dono kuzatuvchi, tarixni yozib boruvchi'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Birinchi pardada qaysi qahramon sizni ko‘proq ta’sirlantirdi?',
          'Ota va o‘g‘il o‘rtasidagi kelishmovchilik ko‘proq kimga kerak bo‘ldi?',
          'Jaloliddinning Sirdaryo bo‘yida jang qilish taklifini qanday baholaysiz?',
          'Jaloliddin nutqidan ibratli fikrlarni jadvalga yozing: fikr — u ifodalagan g‘oya.',
        ],
      },
    ],
    pairs: [
      ['Mo‘g‘ul elchilari', 'Taslim va boj talab qiladi'],
      ['Qutbiddin O‘zlig‘shoh', 'Beshikdagi valiahd'],
      ['Imom Shahobiddin Xevaqiy', 'Shohga maslahat bergan ulamo'],
      ['Elbars', 'Nay chaluvchi cho‘pon'],
      ['Sirdaryo', 'Jaloliddin jang qilmoqchi bo‘lgan joy'],
      ['Toj', 'Jaloliddin taxt oldiga qo‘ygan ramz'],
      ['Badriddin', 'Shohni qo‘ltiqlab ketgan amir'],
    ],
    quiz: [
      { q: 'Birinchi parda qayerda boshlanadi?', options: ['Samarqanddagi saroyda', 'Urganchda', 'daryo bo‘yida', 'jang maydonida'], answer: 0 },
      { q: 'To‘y kimniki edi?', options: ['Sultonbegim va Badriddinning', 'Jaloliddinning', 'Temur Malikning', 'Nasaviyning'], answer: 0 },
      { q: 'Mo‘g‘ul elchilari nima talab qiladi?', options: ['taslim bo‘lish va boj', 'to‘yga taklif', 'savdo', 'kelin'], answer: 0 },
      { q: 'Xorazmshohning rejasi?', options: ['qo‘shinni qal’alarga bo‘lish', 'Sirdaryoda jang', 'sulh tuzish', 'qochish'], answer: 0 },
      { q: 'Jaloliddin qayerda jang qilishni taklif qiladi?', options: ['Sirdaryo bo‘yida', 'Samarqandda', 'Urganchda', 'Hindistonda'], answer: 0 },
      { q: 'Shoh valiahd qilib kimni e’lon qiladi?', options: ['kenja o‘g‘li Qutbiddinni', 'Jaloliddinni', 'Badriddinni', 'Temur Malikni'], answer: 0 },
      { q: 'Jaloliddin tojini nima qiladi?', options: ['taxt oldiga qo‘yadi', 'kiyadi', 'sotadi', 'otib yuboradi'], answer: 0 },
    ],
    sort: {
      categories: ['Xorazmshoh fikri', 'Jaloliddin fikri'],
      items: [
        { text: 'qal’a devorlariga ishonish', cat: 0 }, { text: 'Sirdaryoda bir mushtdek jang', cat: 1 },
        { text: 'qo‘shinni bo‘lib qo‘yish', cat: 0 }, { text: 'dushmanni qal’aga yaqinlashtirmaslik', cat: 1 },
        { text: 'beshikdagi valiahd', cat: 0 }, { text: 'el-yurt sog‘ bo‘lsa, toj kelib-ketaveradi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega mo‘g‘ul elchilari aynan to‘y paytida keladi?', a: 'Dramatik keskinlik uchun: quvonch va xavf to‘qnashadi, beparvolik fosh bo‘ladi.' },
      { q: 'Jaloliddin otasining rejasini nega xato deb biladi?', a: 'Chingiz qal’alar ostida yotmaydi, ularni vayron qiladi; kuchlar bo‘linib zaiflashadi.' },
      { q: 'Jaloliddin tojni taxt oldiga qo‘yib nimani anglatdi?', a: 'Unga toj emas, erk va Vatan muhim ekanini.' },
      { q: 'Nasaviy shoh haqida qanday xulosa chiqaradi?', a: 'Xudo davlatini olayotgan kishini avval aqlidan judo qiladi.' },
      { q: 'Elbars obrazi nimani ifodalaydi?', a: 'Xalqni, xalq ruhini va Jaloliddinning xalqqa tayanishini.' },
    ],
    sequences: [
      {
        title: 'Birinchi parda voqealari',
        items: [
          'Samarqandda to‘y boshlanadi',
          'Mo‘g‘ul elchilari kirib keladi',
          'Xorazmshoh elchilarni haydaydi',
          'Jaloliddin Sirdaryoda jang qilishni taklif qiladi',
          'Shoh Qutbiddinni valiahd qiladi',
          'Jaloliddin tojni taxt oldiga qo‘yadi',
          'Elbars pahlavon Jaloliddin oldiga keladi',
        ],
      },
    ],
    odd: [
      { items: ['to‘y', 'elchilar', 'toj', 'durbin'], answer: 3, why: 'Durbin — «Oq kema» detali.' },
      { items: ['Xorazmshoh', 'Badriddin', 'Qutbiddin', 'Elbars'], answer: 3, why: 'Elbars — xalq vakili, cho‘pon; qolganlari saroy ahli.' },
      { items: ['Samarqand', 'Urganch', 'Xo‘jand', 'Andijon'], answer: 3, why: 'Andijon dramada tilga olinmaydi.' },
    ],
    debate: [
      { claim: 'Jaloliddin otasiga ochiq qarshi chiqib to‘g‘ri qildi.', pro: 'Vatan taqdiri ota hurmatidan ham ustun.', con: 'Saroy oldida otasini obro‘sizlantirdi, nizo kuchaydi.' },
      { claim: 'Xorazmshohning asosiy xatosi — maslahatchilarga qulay quloq solishi.', pro: 'Badriddin kabi makkorlar uni noto‘g‘ri yo‘lga boshladi.', con: 'Asosiy xato — o‘z kuchiga ortiqcha ishonch va mag‘rurlik.' },
    ],
    creative: [
      { task: 'Jaloliddin va Xorazmshoh o‘rtasidagi bahsni 30 soniyalik sahna qilib ijro eting.', time: 120 },
      { task: 'Mo‘g‘ul elchisiga javob xatini Jaloliddin nomidan 2 gapda yozing.', time: 90 },
      { task: 'Elbars nayida qanday kuy chalardi? Uni 3 so‘z bilan tasvirlang.', time: 60 },
    ],
  },

  /* ===================== 42 ===================== */
  {
    id: 'adab-jaloliddin-3',
    source: 'III chorak • 42-dars • 155–167-betlar',
    title: '«Jaloliddin Manguberdi»: ikkinchi parda. Muhokama',
    short: 'Badriddinning siri, xalqning yo‘lni to‘sishi va onaning tumori',
    lesson: [
      {
        title: 'Urganchdagi bazm va bezovtalik',
        text: 'Ikkinchi parda Urganchda, Xorazmshohning qasrida boshlanadi. Saroyda bazm, hofizlar shohni maqtaydi. Sultonbegim esa bezovta: tushida doim ilonlar ko‘radi, Badriddindan xabar yo‘q.',
        note: 'Bazm va xavotir yonma-yon — saroy beparvoligi va yaqinlashayotgan falokat.',
      },
      {
        title: 'Badriddinning sandiqchasi',
        text: 'Badriddin Samarqanddan qimmatbaho toshlar va gavharlar keltiradi. Sultonbegim quvonmaydi: ziynat o‘rniga Samarqanddan bitta g‘isht yoki mo‘g‘ul kallasi keltirsang, rahmat derdim, deydi.',
        list: [
          'Sandiqdan chiqqan bir uzukni Badriddin tezda yashiradi: bu mening tilsimli sirim, deydi.',
          'U Sultonbegimga «Sen erkin malika, men esa...» deb gapini oxiriga yetkazmaydi.',
          '«Bu sirni men bilay, sen hamda Olloh» — xiyonatning birinchi ishorasi.',
        ],
        rule: 'Badriddin Samarqandni himoya qilish o‘rniga Urganchga xazina bilan keldi — o‘quvchi undan shubhalana boshlaydi.',
        ruleLabel: 'Ishora',
      },
      {
        title: 'Yaroqbek va qasos',
        text: 'Badriddinning mulozimi Yaroqbek otasini Temur Malik o‘ldirgan deb biladi va qasos olmoqchi. Badriddin uni yashirin qasosga undaydi va qulog‘iga nimadir pichirlaydi.',
        rule: 'Badriddin Yaroqbekning dardidan foydalanib, Temur Malikka qarshi fitna tayyorlaydi.',
        ruleLabel: 'Fitna',
      },
      {
        title: 'Shohning qochishi',
        text: 'Xorazmshoh poytaxtni tark etmoqchi. Xalq uni to‘xtatish uchun yoppasiga yerga yotib, yo‘lni to‘sadi: jasadlarimiz ustidan bosib o‘ting!',
        list: [
          'Imom Shahobiddin Xevaqiy shohni qolishga undaydi.',
          'Jaloliddin otasidan lashkar so‘raydi: muhringiz bilan beklar menga bo‘ysunsin.',
          'Badriddin shoh qulog‘iga shivirlaydi: o‘g‘lingiz taxtga havaskor.',
          'Shoh baribir qo‘shinni beshikdagi Qutbiddinga topshirib, ketib qoladi.',
        ],
        note: 'Xalq kulgisi: «Qani o‘sha sarkarda?» — «Chiyillar beshikda beg‘am». Kinoya shohning qarorini fosh etadi.',
      },
      {
        title: 'Onaning tumori',
        text: 'Haram xotinlari bilan ketayotgan ona to‘xtab qoladi. Jaloliddin so‘raydi: ona, ayting, kim haqli — otammi yoki menmi?',
        rule: 'Ona javobni tumor bilan beradi: otang bo‘lsam, dudama qilich berardim. Ya’ni u o‘g‘lini qo‘llaydi va duo qiladi.',
        ruleLabel: 'Ona tanlovi',
      },
      {
        title: 'Xalq bilan birga',
        text: 'Temur Malik va Elbars pahlavon Jaloliddinga qo‘shiladi. Jaloliddin xalqni ko‘rsatib, kuchimiz shu deydi. Asar g‘oyasi: Vatanni shoh emas, xalq va uning mard farzandlari himoya qiladi.',
        table: {
          head: ['Ma’noni kuchaytiruvchi vosita', 'Asardan misol'],
          rows: [
            ['Antonimlar', 'dono — tentak; «yo‘q» — «ha»'],
            ['Shakldosh so‘zlar (tajnis)', 'da’vo — davo'],
            ['Sinonimlar', 'sevgi, ishq, muhabbat; nifoq-u nizo'],
            ['O‘xshatish', 'xayollar Amudaryo suvidek qorishdi'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Ikkinchi pardadagi qaysi voqeadan ko‘proq ta’sirlandingiz?',
          'Badriddin nima demoqchi edi va nega ochiq gapirmadi?',
          'Ona kim tarafda: o‘g‘lining harakatini ma’qullaydimi yoki shohnikini?',
          'Farazlar jadvalingizni tekshiring: Badriddin haqidagi taxminingiz to‘g‘ri chiqdimi?',
        ],
      },
    ],
    pairs: [
      ['Urganch', 'Ikkinchi parda joyi'],
      ['Sandiqcha', 'Badriddin keltirgan xazina'],
      ['Uzuk', 'Badriddin yashirgan sir'],
      ['Yaroqbek', 'Qasos olmoqchi bo‘lgan mulozim'],
      ['Tumor', 'Onaning o‘g‘liga duosi'],
      ['Yo‘lni to‘sish', 'Xalqning shohni to‘xtatishi'],
      ['Da’vo — davo', 'Tajnis'],
    ],
    quiz: [
      { q: 'Sultonbegim tushida nimani ko‘radi?', options: ['ilonlar', 'qushlar', 'daryo', 'yulduz'], answer: 0 },
      { q: 'Badriddin Samarqanddan nima olib keladi?', options: ['qimmatbaho toshlar', 'qo‘shin', 'mo‘g‘ul kallasi', 'kitob'], answer: 0 },
      { q: 'Sultonbegim ziynat o‘rniga nima keltirishni istardi?', options: ['bitta g‘isht yoki mo‘g‘ul kallasi', 'gul', 'ipak', 'oltin taxt'], answer: 0 },
      { q: 'Yaroqbek kimdan qasos olmoqchi?', options: ['Temur Malikdan', 'Jaloliddindan', 'Chingizdan', 'shohdan'], answer: 0 },
      { q: 'Xalq shohni qanday to‘xtatmoqchi bo‘ladi?', options: ['yerga yotib yo‘lni to‘sib', 'qurol bilan', 'xat yozib', 'to‘y qilib'], answer: 0 },
      { q: 'Ona Jaloliddinga nima beradi?', options: ['tumor', 'qilich', 'toj', 'uzuk'], answer: 0 },
      { q: 'Kim Jaloliddinga qo‘shiladi?', options: ['Temur Malik va Elbars', 'Badriddin va Yaroqbek', 'Chingiz', 'imom'], answer: 0 },
    ],
    sort: {
      categories: ['Xiyonat ishorasi', 'Sadoqat belgisi'],
      items: [
        { text: 'yashirilgan uzuk', cat: 0 }, { text: 'onaning tumori', cat: 1 },
        { text: '«Bu sirni men bilay»', cat: 0 }, { text: 'xalqning yo‘lni to‘sishi', cat: 1 },
        { text: 'Yaroqbekni qasosga undash', cat: 0 }, { text: 'Temur Malikning kelishi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Badriddindan nega shubhalanish mumkin?', a: 'Samarqandni tashlab xazina bilan keldi, uzukni yashirdi, gapini yarim qoldirdi.' },
      { q: 'Xalqning yerga yotishi nimani anglatadi?', a: 'Xalq shohdan Vatanni tashlab ketmaslikni so‘raydi, o‘z jonini garovga qo‘yadi.' },
      { q: 'Ona nega o‘g‘liga qilich emas, tumor beradi?', a: 'U ayol — duo va mehr bilan qo‘llaydi; «otang bo‘lsam, qilich berardim» deb o‘g‘lini qo‘llashini bildiradi.' },
      { q: '«Beshikdagi sarkarda» haqidagi xalq kulgisi qanday san’at?', a: 'Kinoya — shohning qarori bema’niligini fosh etadi.' },
      { q: 'Badriddin Yaroqbekdan qanday foydalanmoqchi?', a: 'Uning qasos dardini Temur Malikka qarshi qurolga aylantirmoqchi.' },
    ],
    sequences: [
      {
        title: 'Ikkinchi parda voqealari',
        items: [
          'Urganchda bazm, Sultonbegim bezovta',
          'Badriddin xazina olib keladi',
          'Badriddin uzukni yashiradi',
          'Badriddin Yaroqbekni fitnaga undaydi',
          'Xalq shohning yo‘lini to‘sadi',
          'Shoh ketib qoladi',
          'Ona Jaloliddinga tumor beradi',
        ],
      },
    ],
    odd: [
      { items: ['tumor', 'uzuk', 'sandiqcha', 'portfel'], answer: 3, why: 'Portfel — «Oq kema» detali.' },
      { items: ['Temur Malik', 'Elbars', 'Nasaviy', 'Yaroqbek'], answer: 3, why: 'Yaroqbek Badriddin tomonida; qolganlari Jaloliddin bilan.' },
      { items: ['antonim', 'sinonim', 'tajnis', 'remarka'], answer: 3, why: 'Remarka — dramadagi izoh, ma’noni kuchaytiruvchi til vositasi emas.' },
    ],
    debate: [
      { claim: 'Sultonbegim Badriddinning sovg‘alarini qabul qilmasligi kerak edi.', pro: 'Vatan qayg‘usida ziynat o‘rinsiz, sovg‘a shubhali edi.', con: 'U hali xiyonatni bilmasdi, sevgilisini ranjitmaslik kerak edi.' },
      { claim: 'Xalq shohni to‘xtatishga haqli edi.', pro: 'Shoh xalq uchun mas’ul, Vatanni tashlab ketolmaydi.', con: 'Shohning qarorini xalq emas, saroy hal qiladi — bu itoatsizlik.' },
    ],
    creative: [
      { task: 'Badriddin yashirgan uzuk aslida kimdan? O‘z farazingizni 2 gapda ayting.', time: 60 },
      { task: 'Xalqning yo‘lni to‘sgan sahnasini sinf bilan ommaviy pantomima qilib ko‘rsating.', time: 90 },
      { task: 'Onaning tumoriga yozilgan duo qanday bo‘lishi mumkin? Bir jumla o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 43 ===================== */
  {
    id: 'adab-jaloliddin-4',
    source: 'III chorak • 43-dars • 167–181-betlar',
    title: '«Jaloliddin Manguberdi»: beshinchi parda. Tahlil',
    short: 'Xiyonat fosh bo‘ladi, onaning fidoyiligi va daryodan sakrash',
    lesson: [
      {
        title: 'G‘alaba va asir',
        text: 'Beshinchi parda Jaloliddin qarorgohida zafar marshi bilan ochiladi. Sultonbegim jangda ulkan jasorat ko‘rsatgan — qalpog‘ini olganda qalin kokillari yelkasiga tushadi.',
        rule: 'Asir mo‘g‘ul no‘yoni keltiriladi. Yorug‘da yuzi ko‘rinadi — bu Badriddin! U yarador holda asir tushganini aytadi, ammo muhrida «Badriddinshoh» yozuvi bor.',
        ruleLabel: 'Kulminatsiyaga yo‘l',
        note: 'Ko‘tarinki musiqa bilan ochilgan parda tez orada fojiaga aylanadi — kontrast.',
      },
      {
        title: 'Xiyonatning jazosi',
        list: [
          'Badriddin Sultonbegimga sevgilarini eslatib, kechirim so‘raydi.',
          'Jaloliddin: Vatan, sevgi, sadoqat sen uchun hech, o‘ylaganing faqat toj; Temur Malikni sotding!',
          'Xorazmshohdan farmon keladi: kuyov ozod qilinsin.',
          'Jaloliddin farmonni yirtadi: jangdan qochgan shohning farmoni ham soqit.',
          'Badriddin jallodlarga topshiriladi.',
        ],
        rule: 'Jaloliddin otasining farmonini yirtib, shaxsiy itoatdan Vatan manfaatini ustun qo‘yadi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Lashkardagi nifoq',
        text: 'Qipchoq amiri Ag‘roq va g‘urlar o‘zaro janjallashib, lashkardan ajralib ketadi. Jaloliddin: saltanat va el-urug‘lar bir bo‘lganida, jangda olamgir bo‘lardik, deb armon qiladi.',
        note: 'Bu — tarixiy haqiqat: amirlar o‘rtasidagi nizolar Jaloliddin kuchini zaiflashtirgan.',
      },
      {
        title: 'Onaning fidoyiligi',
        text: 'Ona qal’adan kelib, farzandlari bilan uchrashadi. Jang avjida dushman ustunlik qila boshlaydi. Ona Sultonbegimga bir shisha ma’jun beradi: o‘g‘lim och qolsa ichsin — bu aslida uning tomiridan olingan qon.',
        rule: 'Ona mo‘g‘ullarga cho‘ri bo‘lishdan ko‘ra daryoga o‘zini tashlashni afzal ko‘radi. Jaloliddin anglaydi: onaning qabri — butun Vatan, daryo — uning tobuti.',
        ruleLabel: 'Fojiaviy cho‘qqi',
      },
      {
        title: 'Nasaviyning so‘nggi satrlari',
        text: 'Besh og‘ir yara olgan tarixchi Nasaviy daftarini chiqarib, yozishda davom etadi va oxirgi so‘zlarini ko‘ksidagi yara qoni bilan yozib, jon beradi.',
        rule: 'Nasaviy obrazi — qalam ham qilichdek muqaddas: tarixni yozib qoldirish ham Vatanga xizmat.',
        ruleLabel: 'Ramz',
      },
      {
        title: 'Yakun: daryodan sakrash',
        list: [
          'Qayiqlar yo‘q, egarlarning ayillari jangda uzilgan, daryo toshgan.',
          'Sultonbegim xanjar bilan kokillarini kesib beradi: arqonga ham yaraydi!',
          'Jaloliddin bir qo‘lida Nasaviyning kitobini, ikkinchisida singlisini ko‘tarib, qaytib kelishga ahd qiladi.',
          'Uzoqdan Elbarsning nayi eshitiladi: xalq ham bu kuy kabi mangu.',
          'Ikkalasi jarga — daryoga sakraydi. Parda yopiladi.',
        ],
        note: 'Tarixda Jaloliddin Sind daryosi bo‘yidagi jangda (1221) oti bilan daryoga sakrab, Chingizxonni hayratda qoldirgan.',
      },
      {
        title: 'Mavzu va g‘oya',
        table: {
          head: ['Mavzu', 'G‘oya'],
          rows: [
            ['XIII asrda mo‘g‘ul istilosiga qarshi kurash', 'Vatan har narsadan ustun; xalq birligi g‘alaba kaliti'],
            ['Xiyonat va sadoqat', 'Xoin — sevgi va toj uchun Vatanni sotadi; sodiq — Vatan uchun hammasidan kechadi'],
            ['Ota va o‘g‘il, taxt va erk', 'Inson toj bilan emas, erkka ehtiyoj bilan tug‘iladi'],
          ],
        },
      },
    ],
    pairs: [
      ['Badriddinshoh', 'Xoin muhridagi yozuv'],
      ['Ag‘roq', 'Qipchoq amiri'],
      ['Ma’jun', 'Onaning tomir qoni'],
      ['Kokillar', 'Sultonbegim arqon uchun kesgan'],
      ['Nasaviy', 'Qon bilan yozib jon bergan tarixchi'],
      ['Farmon', 'Jaloliddin yirtgan qog‘oz'],
      ['Nay sadosi', 'Xalq mangu ekanining ramzi'],
    ],
    quiz: [
      { q: 'Asir mo‘g‘ul no‘yoni aslida kim bo‘lib chiqadi?', options: ['Badriddin', 'Yaroqbek', 'Temur Malik', 'Qodog‘on'], answer: 0 },
      { q: 'Badriddin muhrida qanday yozuv bor?', options: ['Badriddinshoh', 'Jaloliddin', 'Chingiz', 'Xorazmshoh'], answer: 0 },
      { q: 'Xorazmshoh farmonini Jaloliddin nima qiladi?', options: ['yirtadi', 'bajaradi', 'yashiradi', 'o‘padi'], answer: 0 },
      { q: 'Ona Sultonbegimga nima beradi?', options: ['ma’jun', 'qilich', 'uzuk', 'kitob'], answer: 0 },
      { q: 'Ona qanday qaror qiladi?', options: ['o‘zini daryoga tashlaydi', 'qochadi', 'taslim bo‘ladi', 'saroyga qaytadi'], answer: 0 },
      { q: 'Nasaviy so‘nggi satrlarni nima bilan yozadi?', options: ['yara qoni bilan', 'siyoh bilan', 'ko‘mir bilan', 'bo‘r bilan'], answer: 0 },
      { q: 'Sultonbegim kokillarini nega kesadi?', options: ['arqon uchun', 'motam belgisi', 'yashirinish uchun', 'qasam uchun'], answer: 0 },
    ],
    sort: {
      categories: ['Fidoyilik', 'Xiyonat va nifoq'],
      items: [
        { text: 'onaning daryoga o‘zini tashlashi', cat: 0 }, { text: 'Badriddinshoh muhri', cat: 1 },
        { text: 'Nasaviyning qon bilan yozishi', cat: 0 }, { text: 'Ag‘roq va g‘urlar janjali', cat: 1 },
        { text: 'Sultonbegimning kokil kesishi', cat: 0 }, { text: 'Temur Malikni sotish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega Jaloliddin otasining farmonini yirtdi?', a: 'Jangdan qochgan shohning xoinni oqlovchi farmoni Vatan manfaatiga zid edi.' },
      { q: 'Onaning qarorini qanday baholaysiz?', a: 'Fidoyilik: u dushmanga asir bo‘lishdan o‘limni afzal ko‘rdi va farzandlarini xavfdan ozod qildi.' },
      { q: 'Nasaviy obrazi qanday g‘oyani ifodalaydi?', a: 'Tarixni yozib qoldirish ham Vatanga xizmat, qalam ham qilichdek muqaddas.' },
      { q: 'Lashkardagi nifoq nimaga olib keldi?', a: 'Jaloliddin kuchi zaiflashdi; birlik bo‘lmagani mag‘lubiyat sababi bo‘ldi.' },
      { q: 'Asar yakuni nega umidli?', a: 'Jaloliddin qaytishga ahd qiladi, nay sadosi xalq mangu ekanini bildiradi.' },
    ],
    sequences: [
      {
        title: 'Beshinchi parda voqealari',
        items: [
          'Qarorgohda zafar marshi chalinadi',
          'Asir no‘yon Badriddin ekani ma’lum bo‘ladi',
          'Jaloliddin shoh farmonini yirtadi',
          'Ag‘roq va g‘urlar lashkardan ajraladi',
          'Ona o‘zini daryoga tashlaydi',
          'Nasaviy qon bilan yozib jon beradi',
          'Jaloliddin va Sultonbegim daryoga sakraydi',
        ],
      },
    ],
    odd: [
      { items: ['ma’jun', 'kokil', 'daftar', 'durbin'], answer: 3, why: 'Durbin «Oq kema»da; qolganlari beshinchi parda detallari.' },
      { items: ['ona', 'Sultonbegim', 'Nasaviy', 'Badriddin'], answer: 3, why: 'Badriddin — xoin; qolganlari fidoyilar.' },
      { items: ['kulminatsiya', 'yechim', 'parda', 'qofiya'], answer: 3, why: 'Qofiya — she’r atamasi.' },
    ],
    debate: [
      { claim: 'Jaloliddin Badriddinni kechirishi kerak edi — u singlisining sevgilisi.', pro: 'Sevgi va oila rishtasi muhim, u asir edi.', con: 'Xiyonat kechirilmaydi — u Temur Malikni sotdi, minglab odam halok bo‘ldi.' },
      { claim: 'Asar fojia emas, qahramonlik dostoni.', pro: 'Yakunda umid bor, Jaloliddin qaytishga ahd qiladi.', con: 'Ona, Nasaviy halok bo‘ladi, Vatan qo‘ldan ketadi — bu fojia.' },
    ],
    creative: [
      { task: 'Nasaviy daftaridagi oxirgi jumla qanday bo‘lishi mumkin? Uni o‘ylab toping.', time: 60 },
      { task: 'Jaloliddin daryodan o‘tgach, birinchi aytgan so‘zlari qanday bo‘lardi? 2 gap.', time: 90 },
      { task: '«Mardlik va jasorat timsoli» mavzusidagi insho uchun 3 punktli reja tuzing.', time: 90 },
    ],
  },

  /* ===================== 44 ===================== */
  {
    id: 'adab-drama',
    source: 'III chorak • 44-dars • 182-bet',
    title: 'Nazariy ma’lumot. Dramatik tur',
    short: 'Monolog, dialog, parda, ko‘rinish, remarka va dekoratsiya',
    lesson: [
      {
        title: 'Adabiy turlar',
        rule: 'Badiiy asarlar uch turga bo‘linadi: epik, lirik va dramatik. Sahnada ijro etish uchun yoziladigan asarlar dramatik asarlar sanaladi.',
        ruleLabel: 'Nazariy ma’lumot',
        table: {
          head: ['Tur', 'Asosiy belgisi', 'Misol'],
          rows: [
            ['Epik', 'Voqeani hikoya qiladi', '«Oq kema», «Ravshan», «So‘nggi saboq»'],
            ['Lirik', 'Tuyg‘u-kechinmalarni ifodalaydi', 'G‘azallar, «Sog‘inish», «Yurt qayg‘usi»'],
            ['Dramatik', 'Sahnada ijro uchun, obrazlar harakati orqali', '«Jaloliddin Manguberdi»'],
          ],
        },
      },
      {
        title: 'Dramaning o‘ziga xosligi',
        text: 'Dramatik asarlar teatr sahnalarida aktyor va aktrisalar tomonidan ijro etiladi. Muallif dramada obrazlarning xatti-harakatlariga bevosita o‘z munosabatini bildira olmaydi.',
        note: 'Shuning uchun dramada muallif fikri qahramonlar nutqi va harakatlari, remarkalar orqali ochiladi.',
      },
      {
        title: 'Dramatik asar atamalari',
        table: {
          head: ['Atama', 'Ma’nosi'],
          rows: [
            ['Monolog', 'Ishtirokchining o‘z-o‘ziga yoki o‘zgalarga qaratilgan nutqi'],
            ['Dialog', 'Ikki shaxsning bir-biriga qaratilgan nutqi'],
            ['Parda', 'Tanaffuslar bilan ajratiladigan qismlar'],
            ['Ko‘rinish', 'Pardaning maxsus dekoratsiya talab etuvchi bir qismi'],
            ['Remarka', 'Ishtirokchilarning qiyofasi, yoshi, xulqi, harakati, intonatsiyasi va sahna manzarasiga muallif izohi'],
            ['Dekoratsiya', 'Teatr sahnasini spektakl mazmuniga moslab bezash'],
          ],
        },
      },
      {
        title: '«Jaloliddin Manguberdi»dan misollar',
        table: {
          head: ['Atama', 'Misol'],
          rows: [
            ['Remarka', '(Xorazmshoh ikkilangan holda o‘yga botadi.) (Farmonni yirtib tashlaydi.)'],
            ['Monolog', 'Nasaviyning shoh haqidagi o‘ylari; Jaloliddinning yakuniy nutqi'],
            ['Dialog', 'Jaloliddin va onasi; Sultonbegim va Badriddin'],
            ['Ko‘rinish', 'Ikkinchi parda, ikkinchi ko‘rinish — Urganch maydoni'],
            ['Dekoratsiya', 'Samarqand saroyi, Jaloliddin qarorgohi, chodirlar, daryo sohili'],
          ],
        },
      },
      {
        title: 'Drama janrlari',
        list: [
          'Fojia (tragediya) — qahramon halok bo‘ladigan yoki og‘ir yo‘qotishga uchraydigan asar: «Jaloliddin Manguberdi», «Mirzo Ulug‘bek».',
          'Komediya — kulgili, hajviy asar.',
          'Drama (tor ma’noda) — hayotiy ziddiyatlar ko‘rsatilgan jiddiy asar.',
        ],
        note: '«Jaloliddin Manguberdi» O‘zbek milliy akademik drama teatrida sahnalashtirilgan.',
      },
      {
        title: 'Topshiriq',
        list: [
          'Asardan har bir atamaga bittadan misol toping.',
          'Bir sahna uchun dekoratsiya eskizini chizing.',
          'O‘zingiz bilgan biror ertakni 3 replikali dialog va 1 remarka bilan dramaga aylantiring.',
        ],
      },
    ],
    pairs: [
      ['Monolog', 'Bir kishining nutqi'],
      ['Dialog', 'Ikki kishining suhbati'],
      ['Parda', 'Tanaffus bilan ajratilgan qism'],
      ['Ko‘rinish', 'Pardaning bir qismi'],
      ['Remarka', 'Muallif izohi'],
      ['Dekoratsiya', 'Sahna bezagi'],
      ['Fojia', 'Qahramon halok bo‘ladigan asar'],
      ['Epik tur', 'Voqeani hikoya qiladi'],
    ],
    quiz: [
      { q: 'Sahnada ijro uchun yozilgan asarlar qaysi turga kiradi?', options: ['dramatik', 'epik', 'lirik', 'publitsistik'], answer: 0 },
      { q: 'Ikki shaxsning bir-biriga qaratilgan nutqi?', options: ['dialog', 'monolog', 'remarka', 'parda'], answer: 0 },
      { q: 'Teatr sahnasini spektaklga moslab bezash?', options: ['dekoratsiya', 'remarka', 'ko‘rinish', 'monolog'], answer: 0 },
      { q: 'Pardaning maxsus dekoratsiya talab etuvchi qismi?', options: ['ko‘rinish', 'akt', 'dialog', 'epizod'], answer: 0 },
      { q: 'Dramada muallif o‘z munosabatini...', options: ['bevosita bildira olmaydi', 'har sahifada yozadi', 'hikoyachi orqali aytadi', 'she’rda beradi'], answer: 0 },
      { q: '«Jaloliddin Manguberdi» qaysi janrda?', options: ['fojia', 'komediya', 'doston', 'roman'], answer: 0 },
      { q: 'Lirik turga misol?', options: ['g‘azal', '«Oq kema»', '«Jaloliddin Manguberdi»', '«So‘nggi saboq»'], answer: 0 },
    ],
    sort: {
      categories: ['Dramatik asarga xos', 'Epik asarga xos'],
      items: [
        { text: 'remarka', cat: 0 }, { text: 'hikoyachi', cat: 1 },
        { text: 'parda va ko‘rinish', cat: 0 }, { text: 'portret va peyzaj tasviri', cat: 1 },
        { text: 'dekoratsiya', cat: 0 }, { text: 'muallif bayoni', cat: 1 },
        { text: 'aktyor ijrosi', cat: 0 }, { text: 'boblar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Adabiyotning uch turini ayting.', a: 'Epik, lirik, dramatik.' },
      { q: 'Dramada muallif fikri qanday ochiladi?', a: 'Qahramonlarning nutqi, harakatlari va remarkalar orqali.' },
      { q: 'Monolog va dialogning farqi nima?', a: 'Monolog — bir kishining nutqi, dialog — ikki kishining suhbati.' },
      { q: 'Remarka qanday ma’lumot beradi?', a: 'Qahramon qiyofasi, yoshi, xulqi, harakati, intonatsiyasi va sahna manzarasi haqida.' },
      { q: 'Fojiaga ta’rif bering.', a: 'Qahramon halok bo‘ladigan yoki og‘ir yo‘qotishga uchraydigan dramatik asar.' },
    ],
    sequences: [
      {
        title: 'Drama sahnaga qanday chiqadi? Bosqichlarni joylang',
        items: [
          'Dramaturg asarni yozadi',
          'Rejissyor rollarni taqsimlaydi',
          'Aktyorlar repetitsiya qiladi',
          'Rassom dekoratsiya tayyorlaydi',
          'Spektakl tomoshabinga ko‘rsatiladi',
        ],
      },
    ],
    odd: [
      { items: ['monolog', 'dialog', 'remarka', 'matla'], answer: 3, why: 'Matla — g‘azal atamasi.' },
      { items: ['fojia', 'komediya', 'drama', 'g‘azal'], answer: 3, why: 'G‘azal — lirik janr.' },
      { items: ['epik', 'lirik', 'dramatik', 'kulminatsion'], answer: 3, why: 'Adabiy turlar uchta: epik, lirik, dramatik.' },
    ],
    debate: [
      { claim: 'Dramani o‘qish emas, teatrda ko‘rish kerak.', pro: 'U sahna uchun yaratilgan, aktyor ijrosisiz to‘liq ochilmaydi.', con: 'O‘qish tasavvurni rivojlantiradi va matnni chuqurroq tahlil qilishga imkon beradi.' },
      { claim: 'Remarkasiz drama ham tushunarli bo‘ladi.', pro: 'Dialoglar hammasini aytib beradi.', con: 'Remarka qahramon holatini va sahnani ko‘rsatadi, usiz ma’no yo‘qoladi.' },
    ],
    creative: [
      { task: '«Ravshan» dostonidagi sovchilik sahnasini 3 replikali dialog va 1 remarka bilan dramaga aylantiring.', time: 120 },
      { task: 'Sinfingiz uchun «dekoratsiya» o‘ylab toping: qaysi asarning qaysi sahnasini bu yerda o‘ynash mumkin?', time: 60 },
      { task: 'Bir qahramonning 20 soniyalik monologini ijro eting, sinf kimligini topsin.', time: 90 },
    ],
  },

  /* ===================== 45 ===================== */
  {
    id: 'adab-nosir-1',
    source: 'III chorak • 45-dars • 183–186-betlar',
    title: 'Usmon Nosir. She’rlar. «Yoshlik»',
    short: '«O‘zbekning Lermontovi»: hayoti, ijodi va «Yoshlik» she’ri',
    lesson: [
      {
        title: 'Usmon Nosir (1912–1944)',
        text: 'Shoir, dramaturg va tarjimon. 1912-yili Namanganning Chuqurko‘cha dahasida tug‘ilgan. Maxsus internatda, Moskva kinematografiya institutining ssenariy fakultetida va Samarqand pedagogika akademiyasida tahsil olgan.',
        list: [
          'Qo‘qonda o‘qituvchi, ilmiy bo‘lim mudiri, shahar teatrida adabiy xodim bo‘lib ishlagan.',
          'Ilk she’ri «Haqiqat qalami» — «Yangi yo‘l» gazetasida bosilgan.',
          '1937-yili «xalq dushmani» tamg‘asi bilan Sibirga surgun qilingan.',
          '1944-yili surgunda, 32 yoshida vafot etgan.',
        ],
        note: 'Rossiyaning Kemerovo viloyati Mariinsk shahrida Usmon Nosirga haykal o‘rnatilgan.',
      },
      {
        title: 'Ijodi',
        table: {
          head: ['Yo‘nalish', 'Asarlari'],
          rows: [
            ['Dostonlar', '«Norbo‘ta», «Naxshon», «Nil va Rim»'],
            ['She’riy kitoblar', '«Quyosh bilan suhbat», «Safarbar satrlar», «Traktorobod», «Yurak», «Mehrim»'],
            ['Tarjimalar', 'Pushkinning «Bog‘chasaroy fontani», Lermontovning «Demon»i'],
          ],
        },
        rule: 'Uni o‘z davrida «O‘zbekning Lermontovi» deyishgan, Moskva gazetalari «Sharqda Pushkin paydo bo‘ldi» deb yozgan.',
        ruleLabel: 'E’tirof',
      },
      {
        title: 'Uslubiga xos xususiyatlar',
        text: 'Shoir Turob To‘la yozishicha, Usmon Nosir to‘polon va to‘lqin bilan kirib keldi. Uning she’rlarida jimjimadorlik va zo‘rma-zo‘rakilik yo‘q.',
        list: [
          'Fikr va tuyg‘ular sodda ifodalangan.',
          'Kuchli lirik harorat va jozibadorlik.',
          'Original o‘xshatishlar (tashbihlar).',
          'She’r yozilgan vaziyat — hayotiy asos muhim.',
        ],
      },
      {
        title: '«Yoshlik» (1934)',
        text: 'She’r matnini darslikning 184–185-betlaridan ifodali o‘qing. Lirik qahramon o‘z yoshligi haqida o‘ylaydi: u kunlarini ayamagan, yoshlikka nokaslikni ravo ko‘rmagan.',
        table: {
          head: ['She’rdagi fikr', 'Izoh'],
          rows: [
            ['Yoshlik tarozusining bir pallasi bahor toshi bilan og‘ir', 'Yoshlik sevinch, shodlik va biyron til bilan to‘la'],
            ['Bolalik gul bog‘larni ko‘rmagan, ko‘chalarda mungli o‘tgan', 'Shoirning yetim, og‘ir bolaligiga ishora'],
            ['Yuragida o‘lib qolgan bolalik erkaligini tiriltirdi', 'Yoshlikda ko‘rmagan quvonchlarini qaytarishga intilish'],
            ['Tasodiflar zarur, hodisani sababiyat yetaklaydi', 'Hayotdagi har bir voqeaning sababi bor — falsafiy xulosa'],
          ],
        },
      },
      {
        title: 'Badiiy tasvir vositalari',
        table: {
          head: ['Vosita', 'Misol', 'Izoh'],
          rows: [
            ['Jonlantirish / mubolag‘a', 'qiz sevganda qon yig‘lash; qalbning azmni so‘ramasligi', 'Kuchli sevgi iztirobi'],
            ['Metafora', 'yoshlik tarozusi, bahor toshi', 'Yoshlikning qadri va og‘irligi'],
            ['Ritorik so‘roq', 'qaysi umr bunday yoshlikni ko‘rgan? (mazmunan)', 'Faxr va hayrat'],
            ['Detal', 'sharsharakning mungli kuyi', 'Bolalik g‘amginligi'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'She’rdan nimalarni uqdingiz?',
          '«Bolaligim gul bog‘larni ko‘rolmagan» satrini shoir hayoti asosida izohlang.',
          'Nima uchun shoir inson hayotida tasodiflar zarur ekanini qayd etmoqda?',
          'Odatda yoshlikni bahorga qiyoslashadi. Usmon Nosir yoshligini qaysi faslga o‘xshatardingiz?',
        ],
      },
    ],
    pairs: [
      ['Usmon Nosir', '«O‘zbekning Lermontovi»'],
      ['Namangan', 'Shoir tug‘ilgan shahar'],
      ['«Haqiqat qalami»', 'Ilk she’ri'],
      ['«Demon»', 'Lermontovdan tarjima'],
      ['«Bog‘chasaroy fontani»', 'Pushkindan tarjima'],
      ['Mariinsk', 'Shoirga haykal qo‘yilgan shahar'],
      ['Turob To‘la', 'Usmon Nosir haqida yozgan shoir'],
      ['Yoshlik tarozusi', 'Metafora'],
    ],
    quiz: [
      { q: 'Usmon Nosir qaysi yili tug‘ilgan?', options: ['1912', '1908', '1886', '1928'], answer: 0 },
      { q: 'Usmon Nosir qayerda tug‘ilgan?', options: ['Namangan', 'Toshkent', 'Buxoro', 'Andijon'], answer: 0 },
      { q: 'Uni qanday nom bilan atashgan?', options: ['O‘zbekning Lermontovi', 'So‘z sultoni', 'Malik ul-kalom', 'Hadis sultoni'], answer: 0 },
      { q: 'Usmon Nosir qaysi asarni tarjima qilgan?', options: ['«Demon»', '«Otello»', '«Kichkina shahzoda»', '«Oq kema»'], answer: 0 },
      { q: 'Shoir necha yoshida vafot etgan?', options: ['32', '45', '27', '60'], answer: 0 },
      { q: '«Yoshlik» she’ri qaysi yili yozilgan?', options: ['1934', '1945', '1917', '1958'], answer: 0 },
      { q: 'She’r so‘ngida shoir nima zarur deydi?', options: ['tasodiflar', 'boylik', 'shon-shuhrat', 'yolg‘izlik'], answer: 0 },
    ],
    sort: {
      categories: ['Shoirning bolaligi', 'Shoirning yoshligi'],
      items: [
        { text: 'gul bog‘larni ko‘rmagan', cat: 0 }, { text: 'sevinchi ko‘p, tili biyron', cat: 1 },
        { text: 'ko‘chalarda mungli yurgan', cat: 0 }, { text: 'kunlarini ayamagan', cat: 1 },
        { text: 'yulduz sanab o‘tgan kechalar', cat: 0 }, { text: 'bahor toshi bilan og‘ir palla', cat: 1 },
      ],
    },
    qa: [
      { q: 'Usmon Nosir uslubining asosiy xususiyatlari?', a: 'Soddalik, lirik harorat, jozibadorlik, original o‘xshatishlar, jimjimadorlik yo‘qligi.' },
      { q: '«Kunlarimni yoshligimdan ayamadim» satri nimani anglatadi?', a: 'Shoir yoshligini to‘liq, mazmunli yashadi, uni bekor o‘tkazmadi.' },
      { q: 'Nega shoir bolaligini g‘amgin tasvirlaydi?', a: 'U yetim, qiyinchilikda o‘sgan, bolaligida quvonch kam bo‘lgan.' },
      { q: '«Hodisani yetaklarkan sababiyat» fikrini izohlang.', a: 'Har bir voqea tasodifdek ko‘rinsa ham, uning ortida sabab bor.' },
      { q: 'Usmon Nosir taqdiri qanday yakunlangan?', a: '1937-yilda surgun qilinib, 1944-yilda Sibirda 32 yoshida vafot etgan.' },
    ],
    sequences: [
      {
        title: 'Usmon Nosir hayoti',
        items: [
          'Namanganda tug‘iladi',
          'Ilk she’ri «Haqiqat qalami» bosiladi',
          'Moskva va Samarqandda tahsil oladi',
          '«Yoshlik» she’rini yozadi',
          'Sibirga surgun qilinadi',
          '32 yoshida surgunda vafot etadi',
        ],
      },
    ],
    odd: [
      { items: ['«Norbo‘ta»', '«Naxshon»', '«Nil va Rim»', '«Toshkentnoma»'], answer: 3, why: '«Toshkentnoma» — Shayxzoda dostoni.' },
      { items: ['Pushkin', 'Lermontov', 'Geyne', 'Navoiy'], answer: 3, why: 'Navoiy — o‘zbek mumtoz shoiri; qolganlari Usmon Nosir tarjima qilgan yoki ilhomlangan Yevropa shoirlari.' },
      { items: ['Usmon Nosir', 'Fitrat', 'Shayxzoda', 'Lutfiy'], answer: 3, why: 'Lutfiy XV asrda yashagan; qolganlari XX asrda qatag‘onga uchragan ijodkorlar.' },
    ],
    debate: [
      { claim: 'Og‘ir bolalik insonni kuchli qiladi.', pro: 'Usmon Nosir qiyinchilikdan o‘tib, iste’dodini yuksaltirdi.', con: 'Og‘ir bolalik qalbda umrbod yara qoldiradi.' },
      { claim: 'Hayotda tasodif yo‘q — hamma narsaning sababi bor.', pro: 'Shoir aytganidek, hodisani sababiyat yetaklaydi.', con: 'Ba’zi voqealar haqiqatan tasodifiy bo‘ladi.' },
    ],
    creative: [
      { task: 'O‘z yoshligingizni bir narsaga o‘xshating: «Yoshligim — ... kabi, chunki ...»', time: 60 },
      { task: 'Hayotingizdagi bir «tasodif» va uning ortidagi sababni 2 gapda hikoya qiling.', time: 90 },
      { task: 'Usmon Nosirga Mariinskdagi haykal poyiga yoziladigan bir jumla o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 46 ===================== */
  {
    id: 'adab-nosir-2',
    source: 'III chorak • 46-dars • 186–187-betlar',
    title: 'Usmon Nosir. «Yana she’rimga» (sonet)',
    short: 'She’rga murojaat, Majnun va Layli, «Yo‘lchi» she’ri',
    lesson: [
      {
        title: '«Yana she’rimga» (1935)',
        text: 'She’r matnini darslikning 186-betidan ifodali o‘qing. Shoir o‘z she’riga murojaat qiladi: she’r unga yana yaxshi, u hayotning o‘zi, yurak dardining naqshi.',
        rule: 'Bu she’r — sonet: 14 misradan iborat, ikki to‘rtlik va ikki uchlikdan tuzilgan.',
        ruleLabel: 'Shakl',
      },
      {
        title: 'She’r tahlili',
        table: {
          head: ['She’rdagi fikr', 'Izoh'],
          rows: [
            ['She’r bog‘dagi gullarni ham uyaltiradi', 'She’r go‘zalligi tabiat go‘zalligidan ustun'],
            ['She’r jon kabi shoirda yashaydi', 'She’r — shoir hayotining ajralmas qismi'],
            ['Ishqsiz tanda o‘t bo‘lmaydi', 'Ilhom manbai — muhabbat'],
            ['She’r Geyne va Lermontov bilan ko‘prik bo‘ldi', 'She’r millatlarni bog‘lovchi ko‘prik'],
            ['Shoir — Majnun, she’r — Layli', 'She’rga cheksiz, fidoyi muhabbat (talmeh)'],
          ],
        },
        note: 'Geyne — nemis shoiri, Lermontov — rus shoiri. Usmon Nosir ulardan ilhomlangan va tarjima qilgan.',
      },
      {
        title: 'Majnun va Layli talmehi',
        text: 'Mumtoz adabiyotda Majnun — ishq yo‘lida aqlini, hayotini fido qilgan oshiq timsoli. Shoir o‘zini Majnunga, she’rini Layliga o‘xshatib, ijodga fidoyiligini ko‘rsatadi.',
        rule: 'She’r yakunida shoir she’r uchun hatto sog‘lig‘ini qurbon qilishga tayyorligini aytadi — bu uning og‘ir kasalligiga ham ishora.',
        ruleLabel: 'Tahlil',
      },
      {
        title: '«Yo‘lchi» (1935)',
        text: 'Lirik qahramon o‘zini manzili dengizdan narida, lojuvard ufq tubida bo‘lgan yo‘lovchi deb biladi. Ko‘nglidagi dardlar daryodek oqadi.',
        list: [
          'Qora toychoq, qora yo‘rg‘a — harakat, intilish ramzi.',
          'Murodga qasd qilib yugurgan yetadi — maqsadga intilish g‘oyasi.',
          'Bo‘ronni sevmagan yurak nega uradi? — hayot kurash bilan mazmunli.',
          'Mehnatsiz, g‘amsiz tiriklik kerak emas — g‘am ham hayotning belgisi.',
        ],
        note: 'Lojuvard — to‘q ko‘k, moviy rang.',
      },
      {
        title: 'Obrazlar ma’nosi',
        table: {
          head: ['Obraz', 'Ma’nosi'],
          rows: [
            ['Dengiz', 'Cheksiz orzu, olis maqsad'],
            ['Daryo', 'Ko‘ngil dardlarining oqimi'],
            ['Toychoq, yo‘rg‘a', 'Yo‘l, harakat, shijoat'],
            ['Bo‘ron', 'Kurash, sinovlar'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Nima uchun shoir «yana» so‘ziga urg‘u beryapti?',
          'She’r millatlararo ko‘prik bo‘lishi mumkinligini qanday izohlaysiz?',
          'Nima uchun shoir o‘zini Majnunga, she’rini Layliga o‘xshatyapti?',
          'Bo‘ronni sevmaydigan yurak haqidagi misra zamirida qanday ma’no bor?',
          'Uyga vazifa: «Yana she’rimga» sonetini yod oling.',
        ],
      },
    ],
    pairs: [
      ['Sonet', '14 misrali she’r'],
      ['Geyne', 'Nemis shoiri'],
      ['Lermontov', 'Rus shoiri'],
      ['Majnun', 'Shoirning o‘ziga o‘xshatishi'],
      ['Layli', 'She’rga o‘xshatilgan'],
      ['Lojuvard', 'to‘q ko‘k rang'],
      ['Bo‘ron', 'Kurash va sinov ramzi'],
    ],
    quiz: [
      { q: '«Yana she’rimga» she’ri qaysi janrda?', options: ['sonet', 'g‘azal', 'ruboiy', 'doston'], answer: 0 },
      { q: 'Sonet necha misradan iborat?', options: ['14', '4', '12', '21'], answer: 0 },
      { q: 'Shoir o‘zini kimga o‘xshatadi?', options: ['Majnunga', 'Farhodga', 'Rustamga', 'Yusufga'], answer: 0 },
      { q: 'She’r shoirni kimlar bilan bog‘ladi?', options: ['Geyne va Lermontov', 'Navoiy va Lutfiy', 'Pushkin va Tolstoy', 'Shekspir va Bayron'], answer: 0 },
      { q: '«Lojuvard» qanday rang?', options: ['to‘q ko‘k', 'qizil', 'sariq', 'yashil'], answer: 0 },
      { q: '«Yo‘lchi» she’rida qahramonning manzili qayerda?', options: ['dengizdan narida', 'tog‘ ortida', 'shaharda', 'qishloqda'], answer: 0 },
      { q: '«Yo‘lchi» she’rida bo‘ron nimaning ramzi?', options: ['kurash va sinovlar', 'tinchlik', 'baxt', 'qish'], answer: 0 },
    ],
    sort: {
      categories: ['«Yana she’rimga»', '«Yo‘lchi»'],
      items: [
        { text: 'Majnun va Layli', cat: 0 }, { text: 'qora toychoq', cat: 1 },
        { text: 'Geyne va Lermontov', cat: 0 }, { text: 'lojuvard ufq', cat: 1 },
        { text: 'bog‘dagi gullar uyaladi', cat: 0 }, { text: 'bo‘ronni sevgan yurak', cat: 1 },
      ],
    },
    qa: [
      { q: 'She’r shoir uchun nega «hayot shaxsi»?', a: 'She’r uning jonidek, hayotining ajralmas qismi, butun umrini unga bag‘ishlagan.' },
      { q: 'She’r qanday qilib millatlararo ko‘prik bo‘ladi?', a: 'Tarjima va ilhom orqali turli xalq shoirlarini, madaniyatlarini bog‘laydi.' },
      { q: 'Majnun talmehi nimani ko‘rsatadi?', a: 'Shoirning she’rga fidoyi, cheksiz muhabbatini.' },
      { q: '«Yo‘lchi»da shoir nega g‘amni ham tiriklik belgisi deydi?', a: 'Kurash, dard va mehnatsiz hayot mazmunsiz, g‘am insonni tirik ekanini his qildiradi.' },
      { q: 'Sonetning tuzilishi qanday?', a: 'Ikki to‘rtlik (8 misra) va ikki uchlik (6 misra), jami 14 misra.' },
    ],
    odd: [
      { items: ['Majnun', 'Layli', 'Farhod', 'Frans'], answer: 3, why: 'Frans — «So‘nggi saboq» qahramoni; qolganlari mumtoz ishq qissalari obrazlari.' },
      { items: ['dengiz', 'daryo', 'bo‘ron', 'qal’a'], answer: 3, why: 'Qal’a «Yo‘lchi» she’rida yo‘q.' },
      { items: ['sonet', 'g‘azal', 'ruboiy', 'fojia'], answer: 3, why: 'Fojia — dramatik janr; qolganlari lirik janrlar.' },
    ],
    debate: [
      { claim: 'Shoir uchun she’r hayotdan ham qimmat.', pro: 'Usmon Nosir she’rni jonidan aziz bildi, sog‘lig‘ini ham fido qilishga tayyor.', con: 'Hayot birinchi o‘rinda: shoir yashasa, yana ko‘p she’r yozadi.' },
      { claim: 'Tarjima — yangi asar yaratish bilan teng ijod.', pro: 'Usmon Nosir tarjimalari o‘zbek she’riyatini boyitdi.', con: 'Tarjimon o‘z fikrini emas, boshqaning fikrini yetkazadi.' },
    ],
    creative: [
      { task: 'O‘zingiz sevgan ishga (sport, rasm, musiqa) «Yana ...ga» deb murojaat qiluvchi 2 misra tuzing.', time: 90 },
      { task: '«Yo‘lchi» she’ridagi yo‘lovchining manzilini doskaga chizing: dengiz, ufq, toychoq.', time: 120 },
      { task: '«Bo‘ron (kurash) bo‘lmasa, yurak urmaydi» degan fikrga hayotdan bitta misol keltiring.', time: 60 },
    ],
  },

  /* ===================== 47 ===================== */
  {
    id: 'adab-sonet',
    source: 'III chorak • 47-dars • 187–189-betlar',
    title: '«Yana she’rimga» va «Yoshlik»ni qiyoslash. Lirik tur: sonet',
    short: 'Lirik turning xususiyatlari, sonet tuzilishi va ikki she’r qiyosi',
    lesson: [
      {
        title: 'Lirik tur',
        rule: 'Lirik turning muhim xususiyati — tuyg‘u-kechinmalarning tasviri. Lirik asarlar she’riy shaklda, muayyan vazn va qofiya asosida yoziladi, shuning uchun ohang, musiqiylik va intonatsiyaga ega.',
        ruleLabel: 'Nazariy ma’lumot',
        examples: ['fard', 'tuyuq', 'ruboiy', 'g‘azal', 'sonet'],
      },
      {
        title: 'Sonet',
        rule: 'Sonet — lirikaning 14 misradan iborat janri. Birinchi qismi ikki to‘rtlik (8 misra) — katren, ikkinchi qismi ikki uchlik (6 misra) — terset deb ataladi.',
        ruleLabel: 'Ta’rif',
        table: {
          head: ['Qism', 'Misralar', 'Vazifasi'],
          rows: [
            ['1-katren', '4', 'Asosiy fikr aytiladi'],
            ['2-katren', '4', 'Fikr rivojlanadi'],
            ['1-terset', '3', 'Fikr cho‘qqiga chiqadi'],
            ['2-terset', '3', 'Yechim, xulosa'],
          ],
        },
        note: 'Sonetning qofiyalanishi o‘ziga xos: birinchi ikki band va ikkinchi ikki band zanjir halqasidek bog‘langan.',
      },
      {
        title: 'O‘zbek sonetchilari',
        examples: ['Usmon Nosir', 'Rauf Parfi', 'Barot Boyqobilov', 'Mirpo‘lat Mirzo'],
        text: 'Rauf Parfining «Kuz kechi» (1958) soneti darslikda namuna sifatida berilgan: unda mudragan terakzor, muz ostida uxlagan suv, alla aytayotgan zar yaproqlar tasvirlangan, so‘nggi misra takrorlanadi.',
      },
      {
        title: 'Ikki she’rni qiyoslaymiz',
        table: {
          head: ['Jihat', '«Yoshlik» (1934)', '«Yana she’rimga» (1935)'],
          rows: [
            ['Mavzu', 'Shoirning yoshligi va bolaligi', 'She’r va ijodga muhabbat'],
            ['Murojaat', 'O‘ziga, o‘z hayotiga', 'She’rga'],
            ['Shakl', 'To‘rtliklardan iborat erkin tuzilish', 'Sonet: 14 misra'],
            ['Kayfiyat', 'Faxr va mung aralash, falsafiy', 'Ehtirosli, fidoyi'],
            ['Umumiy jihat', 'Samimiylik, lirik harorat, sodda ifoda', 'Samimiylik, lirik harorat, sodda ifoda'],
          ],
        },
      },
      {
        title: '«Yana she’rimga»ning tuzilishi',
        table: {
          head: ['Qism', 'Fikr rivoji'],
          rows: [
            ['Boshlanish', 'She’r yana yaxshi, u gullardan ham go‘zal'],
            ['Rivoj', 'She’r — yurak dardining naqshi, ishq o‘ti'],
            ['Cho‘qqi', 'She’r Geyne va Lermontov bilan ko‘prik bo‘ldi'],
            ['Yechim', 'Butun umrim seniki; men Majnun, sen Layli'],
          ],
        },
      },
      {
        title: '«Bog‘im» — mustaqil mutolaa',
        text: 'Usmon Nosirning «Bog‘im» (1935) she’rini mustaqil o‘qing. Shoir bog‘ni o‘z hayoti va ijodi timsoli qiladi: barg kabi uzilib ketsa ham, bog‘i uni unutmaydi, she’rlari yangrab qoladi, o‘rniga bog‘bon keladi.',
        note: 'Topshiriq: she’r bo‘yicha o‘zingiz to‘rtta savol tuzing.',
      },
    ],
    pairs: [
      ['Lirik tur', 'Tuyg‘u-kechinmalar tasviri'],
      ['Sonet', '14 misrali lirik janr'],
      ['Katren', 'Sonetning to‘rtlik qismi'],
      ['Terset', 'Sonetning uchlik qismi'],
      ['Rauf Parfi', '«Kuz kechi» soneti muallifi'],
      ['«Bog‘im»', 'Usmon Nosirning mustaqil mutolaa she’ri'],
      ['Tuyuq', 'Lirik janr'],
    ],
    quiz: [
      { q: 'Lirik turning asosiy xususiyati?', options: ['tuyg‘u-kechinmalar tasviri', 'sahnada ijro', 'voqealar hikoyasi', 'dialoglar'], answer: 0 },
      { q: 'Sonetning birinchi qismi qanday ataladi?', options: ['katren', 'terset', 'matla', 'maqta’'], answer: 0 },
      { q: 'Terset necha misradan iborat?', options: ['3', '4', '2', '6'], answer: 0 },
      { q: 'Sonetda nechta to‘rtlik bor?', options: ['2', '3', '4', '1'], answer: 0 },
      { q: '«Kuz kechi» sonetining muallifi?', options: ['Rauf Parfi', 'Usmon Nosir', 'Fitrat', 'Shayxzoda'], answer: 0 },
      { q: 'Qaysi biri lirik janr EMAS?', options: ['fojia', 'sonet', 'ruboiy', 'tuyuq'], answer: 0 },
      { q: '«Yana she’rimga» va «Yoshlik»ning umumiy jihati?', options: ['samimiylik va lirik harorat', 'dramatik shakl', 'hajviy ohang', 'nasriy bayon'], answer: 0 },
    ],
    sort: {
      categories: ['Katren (to‘rtlik)', 'Terset (uchlik)'],
      items: [
        { text: 'asosiy fikr aytiladi', cat: 0 }, { text: 'fikr cho‘qqiga chiqadi', cat: 1 },
        { text: 'fikr rivojlanadi', cat: 0 }, { text: 'yechim, xulosa', cat: 1 },
        { text: '4 misra', cat: 0 }, { text: '3 misra', cat: 1 },
      ],
    },
    qa: [
      { q: 'Sonetning tuzilishini tushuntiring.', a: '14 misra: ikki to‘rtlik (katren) va ikki uchlik (terset).' },
      { q: 'Sonetda fikr qanday rivojlanadi?', a: 'Boshida aytilgan fikr rivojlanib, cho‘qqiga chiqadi va oxirida yechim topadi.' },
      { q: 'Lirik turga qaysi janrlar kiradi?', a: 'Fard, tuyuq, ruboiy, g‘azal, sonet va boshqalar.' },
      { q: '«Yoshlik» va «Yana she’rimga»ning farqi nima?', a: 'Biri yoshlik va bolalik haqida, ikkinchisi she’rga murojaat; biri erkin to‘rtliklar, ikkinchisi sonet.' },
      { q: 'O‘zbek adabiyotida qaysi shoirlar sonet yozgan?', a: 'Usmon Nosir, Rauf Parfi, Barot Boyqobilov, Mirpo‘lat Mirzo.' },
    ],
    sequences: [
      {
        title: 'Sonet qismlarini tartib bilan joylang',
        items: ['1-katren: asosiy fikr', '2-katren: fikr rivoji', '1-terset: cho‘qqi', '2-terset: yechim'],
      },
    ],
    odd: [
      { items: ['katren', 'terset', 'sonet', 'remarka'], answer: 3, why: 'Remarka — drama atamasi.' },
      { items: ['fard', 'tuyuq', 'sonet', 'qissa'], answer: 3, why: 'Qissa — epik janr.' },
      { items: ['Usmon Nosir', 'Rauf Parfi', 'Barot Boyqobilov', 'Alfons Dode'], answer: 3, why: 'Dode — fransuz nosiri; qolganlari o‘zbek sonetchilari.' },
    ],
    debate: [
      { claim: 'Qat’iy shaklli she’r (sonet, g‘azal) erkin she’rdan qiyinroq va qimmatliroq.', pro: 'Qoidaga sig‘dirish katta mahorat talab qiladi.', con: 'Erkin she’rda tuyg‘u cheklovsiz, tabiiyroq ifodalanadi.' },
      { claim: '«Yoshlik» she’ri «Yana she’rimga»dan kuchliroq.', pro: 'Unda hayotiy dard va falsafiy xulosa bor.', con: '«Yana she’rimga» shakli mukammal, tuyg‘usi ehtirosli.' },
    ],
    creative: [
      { task: 'Sinf bilan birgalikda «Bizning maktab» mavzusida sonetning birinchi katrenini (4 misra) tuzing.', time: 180 },
      { task: '«Bog‘im» she’ri bo‘yicha 2 ta savol tuzing va sinfdoshingizga bering.', time: 90 },
      { task: 'Usmon Nosir she’rlaridan bittasiga yangi sarlavha o‘ylab toping va asoslang.', time: 60 },
    ],
  },
];

/* --- 8-sinf Adabiyot: 48–66-darslar (darslik 2025, 190–238-betlar; BSB/CHSB kiritilmagan) --- */
const ADABIYOT_8_P5 = [
  /* ===================== 48 ===================== */
  {
    id: 'adab-genri-1',
    source: 'III chorak • 48-dars • 190–194-betlar',
    title: 'O. Genri. «Yigirma yildan so‘ng» hikoyasi',
    short: 'Yozuvchi hayoti, ikki do‘stning ahdi va kutilmagan uchrashuv',
    lesson: [
      {
        title: 'O. Genri (1862–1910)',
        text: 'Asl ismi Uilyam Sidni Porter. Jahon adabiyotida qisqa hikoyalari bilan o‘chmas iz qoldirgan amerikalik yozuvchi. 1862-yili Shimoliy Karolina shtatida shifokor oilasida tug‘ilgan.',
        list: [
          'Onasidan erta ayrilib, ammasining qo‘lida tarbiyalangan.',
          'Bolaligida kitob o‘qish va odamlarni kuzatishni sevgan.',
          'Dorixonada ishlagan, so‘ng Texasga ko‘chib, hikoya yozishni boshlagan.',
          'Nyu-Yorkda oddiy amerikaliklar hayotidan 200 dan ortiq hikoya yozgan.',
          '1910-yilda vafot etgan.',
        ],
      },
      {
        title: 'Hikoya boshlanishi',
        text: 'Kechki soat o‘nlar. Nam havo, shamol, bo‘m-bo‘sh ko‘chalar. Politsiyachi posbon dahani aylanib chiqmoqda. Temir buyumlar do‘koni eshigi oldida og‘zida sigara tishlagan bir kishi turibdi.',
        rule: 'Ekspozitsiyadagi qorong‘i, yomg‘irli kecha tasviri sirli va xavotirli kayfiyat yaratadi — o‘quvchi nimadir sodir bo‘lishini sezadi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Yigirma yillik ahd',
        text: 'Notanish kishi — Bob — politsiyachiga tushuntiradi: yigirma yil oldin shu yerdagi «Ota Jo Bredi» restoranida eng yaqin do‘sti Jimmi Uels bilan xayrlashgan. Ular yigirma yildan so‘ng aynan shu kun, shu soatda uchrashishga ahd qilgan.',
        list: [
          'Bob 18 yoshida baxt izlab G‘arbga ketgan, Jim Nyu-Yorkda qolgan.',
          'Dastlab xat yozishgan, keyin bir-birini yo‘qotishgan.',
          'Bob Jimga ishonadi: u tirik bo‘lsa, albatta keladi.',
          'Restoran besh yil oldin buzib tashlangan.',
        ],
      },
      {
        title: 'Bobning detallari',
        table: {
          head: ['Detal', 'O‘quvchida qanday taassurot qoldiradi'],
          rows: [
            ['To‘rtburchak jag‘, o‘tkir ko‘zlar', 'Qat’iyatli, kuchli odam'],
            ['O‘ng qoshi yonidagi oq chandiq', 'Sarguzashtli, xavfli hayot'],
            ['Olmos ko‘zli to‘g‘nag‘ich', 'Boy, omadli'],
            ['Olmos donachali soat', 'Badavlat, G‘arbda muvaffaqiyat qozongan'],
          ],
        },
        note: 'Bob o‘zini G‘arb «charxlagan» deb maqtaydi, Nyu-Yorkda odam «to‘nkaligicha qoladi» deydi.',
      },
      {
        title: 'Uchrashuv va burilish',
        text: 'Yigirma daqiqadan so‘ng baland bo‘yli bir kishi keladi: «Bu senmisan, Bob?» Ular qo‘ltiqlashib yo‘lga tushadi. Dorixona chirog‘i yorug‘ida Bob to‘xtaydi: siz Jim Uels emassiz! Yigirma yil burunni o‘zgartiradigan darajada uzoq emas.',
        rule: 'Novcha kishi — politsiya xodimi. U Bobni hibsga oladi: Chikago politsiyasi uni qidirmoqda edi. Va bir xat beradi.',
        ruleLabel: 'Kulminatsiya',
      },
      {
        title: 'Jimmining xati',
        text: 'Xat mazmuni: Jim belgilangan joyga vaqtida kelgan. Bob gugurt chaqqanida, u butun Chikago izlayotgan jinoyatchining yuzini tanigan. Jim bu ishni o‘zi qila olmagan va boshqa agentni yuborgan.',
        note: 'Ya’ni avvalroq Bob bilan gaplashgan politsiyachi — aynan Jimmi Uels edi! Hikoyani Amir Fayzulla tarjima qilgan.',
      },
    ],
    pairs: [
      ['O. Genri', 'Uilyam Sidni Porter'],
      ['Bob', 'G‘arbdan kelgan jinoyatchi'],
      ['Jimmi Uels', 'Politsiyachi do‘st'],
      ['«Ota Jo Bredi»', 'Do‘stlar xayrlashgan restoran'],
      ['Chandiq', 'Bobning qoshi yonidagi belgi'],
      ['Gugurt', 'Jim Bobni tanigan lahza'],
      ['Chikago', 'Bobni qidirgan politsiya shahri'],
      ['Amir Fayzulla', 'Tarjimon'],
    ],
    quiz: [
      { q: 'O. Genrining asl ismi?', options: ['Uilyam Sidni Porter', 'Mark Tven', 'Jek London', 'Ernest Heminguey'], answer: 0 },
      { q: 'Do‘stlar necha yildan so‘ng uchrashishga ahd qilgan?', options: ['yigirma', 'o‘n', 'besh', 'o‘ttiz'], answer: 0 },
      { q: 'Bob qayerga ketgan edi?', options: ['G‘arbga', 'Yevropaga', 'Chikagoga', 'Texasga emas, Sharqqa'], answer: 0 },
      { q: 'Restoran nima bo‘lgan edi?', options: ['buzib tashlangan', 'yopilgan', 'yonib ketgan', 'hali ishlaydi'], answer: 0 },
      { q: 'Bob soxta Jimni nimadan taniydi?', options: ['burnidan', 'ovozidan', 'kiyimidan', 'yurishidan'], answer: 0 },
      { q: 'Haqiqiy Jim kim edi?', options: ['Bob bilan gaplashgan politsiyachi', 'novcha kishi', 'restoran egasi', 'do‘kondor'], answer: 0 },
      { q: 'Jim Bobni qachon tanidi?', options: ['gugurt chaqqanida', 'xat o‘qiganda', 'dorixona oldida', 'telefonda'], answer: 0 },
    ],
    sort: {
      categories: ['Bob haqida', 'Jim haqida'],
      items: [
        { text: 'olmos to‘g‘nag‘ich', cat: 0 }, { text: 'politsiya posboni', cat: 1 },
        { text: 'G‘arbda boyigan', cat: 0 }, { text: 'Nyu-Yorkni sevgan', cat: 1 },
        { text: 'Chikago izlayotgan jinoyatchi', cat: 0 }, { text: 'do‘stini o‘zi hibsga olmadi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Hikoya nima haqida? G‘oyasini ikki so‘z bilan ayting.', a: 'Do‘stlik va burch (yoki: sadoqat va qonun).' },
      { q: 'Nega Jim Bobni o‘zi hibsga olmadi?', a: 'Do‘stligi va xotirasi bunga yo‘l qo‘ymadi, ammo burchini ham unutmadi.' },
      { q: 'Bobning qaysi detallari o‘quvchini chalg‘itadi?', a: 'Olmos to‘g‘nag‘ich va soat — u boy, hurmatli kishi degan taassurot beradi.' },
      { q: 'Bobga uchta sifat bering.', a: 'Masalan: sodiq (ahdiga keldi), maqtanchoq, jinoyatchi.' },
      { q: 'Nega muallif hikoyani uchinchi shaxs tilidan bayon qiladi?', a: 'Burilish sirini oxirigacha saqlash uchun.' },
    ],
    sequences: [
      {
        title: 'Hikoya voqealarini tartiblang',
        items: [
          'Politsiyachi kechki ko‘chani aylanadi',
          'Bob yigirma yillik ahdni so‘zlab beradi',
          'Bob gugurt chaqib sigara tutatadi',
          'Novcha kishi kelib o‘zini Jim deb tanishtiradi',
          'Dorixona yorug‘ida Bob aldovni sezadi',
          'Bob Jimmining xatini o‘qiydi',
        ],
      },
    ],
    odd: [
      { items: ['Bob', 'Jimmi Uels', 'politsiyachi', 'Della'], answer: 3, why: 'Della — «Afsungarlar tuhfasi» qahramoni.' },
      { items: ['olmos to‘g‘nag‘ich', 'soat', 'chandiq', 'tumor'], answer: 3, why: 'Tumor — «Jaloliddin Manguberdi»dagi detal.' },
      { items: ['Nyu-York', 'Chikago', 'G‘arb', 'Kalkutta'], answer: 3, why: 'Kalkutta — «Shubxa» hikoyasida.' },
    ],
    debate: [
      { claim: 'Jim to‘g‘ri ish qildi.', pro: 'Qonun do‘stlikdan ustun; jinoyatchi jazolanishi kerak.', con: 'Do‘stiga ogohlantirib, o‘zi taslim bo‘lishiga imkon berishi mumkin edi.' },
      { claim: 'Bob haqiqiy do‘st edi.', pro: 'Ming millik yo‘l bosib, ahdiga sodiq qoldi.', con: 'Jinoyatchi bo‘lib, do‘stini qiyin ahvolga qo‘ydi.' },
    ],
    creative: [
      { task: 'Tasavvur qiling: Bob politsiyachining Jim ekanini tanib qoldi. Ularning suhbatini 3 replikada davom ettiring.', time: 120 },
      { task: 'O‘zingizni 20 yildan keyin tasavvur qiling: qayerda, kim bo‘lasiz? 2 gap.', time: 60 },
      { task: 'Jimmining xatiga Bobning javobini 2 gapda yozing.', time: 90 },
    ],
  },

  /* ===================== 49 ===================== */
  {
    id: 'adab-genri-2',
    source: 'III chorak • 49-dars • 194–195-betlar',
    title: 'Badiiy tahlil asoslari. Syujet burilishi',
    short: 'Kutilmagan yakun, chalg‘ituvchi detallar va «Afsungarlar tuhfasi»',
    lesson: [
      {
        title: 'Syujet burilishi nima?',
        rule: 'Badiiy asarda voqealar rivojining keskin o‘zgarishi, kutilmagan tarzda davom etishi yoki yakun topishi syujet burilishi deyiladi.',
        ruleLabel: 'Nazariy ma’lumot',
        text: 'O. Genri — syujet burilishining ustasi. Uning hikoyalari deyarli har doim o‘quvchi kutmagan yakun bilan tugaydi.',
      },
      {
        title: '«Afsungarlar tuhfasi»',
        text: 'Della eri Jimga cho‘ntak soati uchun zanjir sovg‘a qilish maqsadida uzun sochlarini kesib sotadi. Jim esa unga taroq sovg‘a qilish uchun soatini sotgan bo‘lib chiqadi.',
        note: 'Ikkala sovg‘a ham endi «keraksiz» — lekin ular eng qimmatli narsani: bir-biriga bo‘lgan muhabbatni ko‘rsatadi.',
      },
      {
        title: 'Chalg‘ituvchi detallar',
        rule: 'Muallif ayrim detallar yordamida o‘quvchini chalg‘itadi, uning fikrini noto‘g‘ri tomonga buradi. Burilish ana shu detallar orqali tayyorlanadi.',
        ruleLabel: 'Usul',
        table: {
          head: ['Detal', 'Birinchi taassurot', 'Aslida'],
          rows: [
            ['Olmos to‘g‘nag‘ich va soat', 'Bob — boy, hurmatli odam', 'Jinoyatchi, o‘g‘irlik puli'],
            ['Qoshidagi chandiq', 'Sarguzashtli hayot', 'Jinoyatchining belgisi, uni tanitgan alomat'],
            ['Politsiyachining savollari', 'Oddiy qiziqish', 'Jim do‘stini tekshirmoqda'],
            ['Novchaning yuzini yoqasiga yashirishi', 'Sovuqdan', 'Tanib qolmasligi uchun'],
          ],
        },
      },
      {
        title: 'Burilish bosqichlari',
        list: [
          'O‘quvchi ishonchi shakllanadi: Bob sodiq do‘st, Jim keladi.',
          'Ishoralar beriladi: chandiq, politsiyachining savollari.',
          'Kutilmagan lahza: «Siz Jim Uels emassiz!»',
          'Ikkinchi burilish: xat — haqiqiy Jim politsiyachi bo‘lgan.',
        ],
        note: '«Yigirma yildan so‘ng»da ikki qavatli burilish bor: soxta Jim, so‘ng haqiqiy Jimning kimligi.',
      },
      {
        title: 'Hikoyaviy nuqtai nazar',
        table: {
          head: ['Kim aytib bersa', 'Nima o‘zgaradi'],
          rows: [
            ['Uchinchi shaxs (muallif)', 'Sir oxirigacha saqlanadi'],
            ['Jim tilidan', 'Sir boshidanoq ochiladi, ammo iztirobi ko‘rinadi'],
            ['Bob tilidan', 'O‘quvchi u bilan birga aldanadi, hayrat kuchliroq'],
          ],
        },
      },
      {
        title: 'Topshiriqlar',
        list: [
          '«Afsungarlar tuhfasi»ni o‘qing va yakunga ishora qiluvchi detallarni toping.',
          'Bu detallar o‘quvchini chalg‘itadimi yoki yordam beradimi?',
          'O‘qigan boshqa asarlaringizda syujet burilishi bormi? («Jaloliddin Manguberdi»dagi asir, «Oq kema»dagi bug‘u)',
        ],
      },
    ],
    pairs: [
      ['Syujet burilishi', 'Voqealarning keskin o‘zgarishi'],
      ['Della', 'Sochini sotgan ayol'],
      ['Zanjir', 'Della olgan sovg‘a'],
      ['Taroq', 'Jim olgan sovg‘a'],
      ['Chalg‘ituvchi detal', 'O‘quvchini noto‘g‘ri tomonga buruvchi belgi'],
      ['Ikki qavatli burilish', '«Yigirma yildan so‘ng»dagi usul'],
    ],
    quiz: [
      { q: 'Voqealarning kutilmagan o‘zgarishi nima deyiladi?', options: ['syujet burilishi', 'ekspozitsiya', 'peyzaj', 'remarka'], answer: 0 },
      { q: '«Afsungarlar tuhfasi»da Della nima sotadi?', options: ['sochini', 'soatini', 'uzugini', 'kitobini'], answer: 0 },
      { q: 'Jim Dellaga nima sovg‘a qiladi?', options: ['taroq', 'zanjir', 'ko‘ylak', 'gul'], answer: 0 },
      { q: '«Yigirma yildan so‘ng»da Bobni boy deb o‘ylatgan detal?', options: ['olmos to‘g‘nag‘ich', 'chandiq', 'sigara', 'yoqa'], answer: 0 },
      { q: 'Chalg‘ituvchi detal qanday vazifa bajaradi?', options: ['o‘quvchini noto‘g‘ri tomonga buradi', 'yechimni oshkor qiladi', 'qahramonni tanishtiradi', 'joyni tasvirlaydi'], answer: 0 },
      { q: 'O. Genri hikoyalarining asosiy xususiyati?', options: ['kutilmagan yakun', 'she’riy shakl', 'uzun tasvirlar', 'afsonaviy qahramonlar'], answer: 0 },
    ],
    sort: {
      categories: ['Ishora (yakunni tayyorlaydi)', 'Chalg‘itish (fikrni buradi)'],
      items: [
        { text: 'qoshdagi chandiq', cat: 0 }, { text: 'olmos to‘g‘nag‘ich', cat: 1 },
        { text: 'politsiyachining savollari', cat: 0 }, { text: 'Bobning maqtanishi', cat: 1 },
        { text: 'novchaning yuzini yashirishi', cat: 0 }, { text: 'qimmat soat', cat: 1 },
      ],
    },
    qa: [
      { q: 'Syujet burilishiga ta’rif bering.', a: 'Voqealar rivojining keskin o‘zgarishi yoki kutilmagan yakuni.' },
      { q: '«Afsungarlar tuhfasi»dagi burilish nimada?', a: 'Della sochini, Jim soatini sotadi — ikkala sovg‘a ham keraksiz bo‘lib qoladi.' },
      { q: 'Chalg‘ituvchi detallar nima uchun kerak?', a: 'Burilish ta’sirini kuchaytirish uchun o‘quvchini boshqa tomonga yo‘naltiradi.' },
      { q: '«Yigirma yildan so‘ng»da nechta burilish bor?', a: 'Ikkita: soxta Jim va haqiqiy Jimning politsiyachi ekani.' },
    ],
    odd: [
      { items: ['Della', 'Jim', 'Bob', 'Shubxa'], answer: 3, why: 'Shubxa — Thakur hikoyasi qahramoni.' },
      { items: ['syujet burilishi', 'chalg‘ituvchi detal', 'kutilmagan yakun', 'radd ul-matla'], answer: 3, why: 'Radd ul-matla — mumtoz she’riyat san’ati.' },
      { items: ['zanjir', 'taroq', 'soch', 'durbin'], answer: 3, why: 'Durbin «Oq kema»da.' },
    ],
    debate: [
      { claim: 'Kutilmagan yakun — yaxshi hikoyaning eng muhim belgisi.', pro: 'O‘quvchi hayratda qoladi, hikoyani unutmaydi.', con: 'Asosiysi g‘oya va xarakter; burilish shunchaki usul.' },
      { claim: 'Della va Jim ahmoqona ish qilishdi.', pro: 'Eng qimmat narsalarini keraksiz sovg‘aga almashdilar.', con: 'Ular eng muhim sovg‘ani — fidoyi muhabbatni berishdi.' },
    ],
    creative: [
      { task: 'Bitta oddiy vaziyatni (masalan, sinfga yangi o‘quvchi keldi) kutilmagan yakun bilan 3 gapda hikoya qiling.', time: 120 },
      { task: '«Yigirma yildan so‘ng»ni Jim tilidan birinchi 2 gapda aytib bering.', time: 90 },
      { task: 'Bitta chalg‘ituvchi detal o‘ylab toping va qanday burilishga xizmat qilishini ayting.', time: 60 },
    ],
  },

  /* ===================== 50 ===================== */
  {
    id: 'adab-lab-3',
    source: 'III chorak • 50-dars • 196-bet',
    title: 'Adabiy laboratoriya: «Adabiy Instagram — obrazlar sahifasi»',
    short: 'Asar qahramonining ijtimoiy tarmoq profilini yaratish',
    lesson: [
      {
        title: 'Loyiha haqida',
        text: '«Adabiy Instagram» — badiiy asar qahramonlarini ijtimoiy tarmoq formatida tahlil qilishga asoslangan ijodiy laboratoriya. O‘quvchilar sevgan obrazlarining profilini yaratadi.',
        list: [
          'Qahramon xarakterini chuqur o‘rganish.',
          'Asarni zamonaviy uslubda qayta talqin qilish.',
          'Yozma nutq va tasvirlash qobiliyatini rivojlantirish.',
          'Texnologik vositalardan ijodiy foydalanish.',
        ],
      },
      {
        title: 'Profil tuzilishi',
        table: {
          head: ['Qism', 'Nima yoziladi'],
          rows: [
            ['Profil rasmi', 'Qahramonni aks ettiruvchi chizma yoki rasm'],
            ['Bio', 'Qisqacha ta’rif, 2–3 satr'],
            ['Postlar', 'Qahramon hayotidagi muhim voqealar'],
            ['Hikoya (stories)', 'Qahramonning muhim fikrlari, kechinmalari'],
            ['Kuzatuvchilar', 'Qahramon kimlarni kuzatadi'],
            ['Izohlar', 'Boshqa obrazlar yozgan izohlar'],
          ],
        },
      },
      {
        title: 'Namuna: Santyago («Chol va dengiz»)',
        text: 'Ernest Heminguey asari qahramoni uchun profil namunasi darslikda berilgan.',
        table: {
          head: ['Qism', 'Namuna'],
          rows: [
            ['Rasm', 'Quyosh ostida, yolg‘iz qayiqda, yonida ulkan marlin baliq, yelkasida yaralar, yuzida g‘urur'],
            ['Bio', 'Qarigan baliqchi; iroda, bardosh va inson qadr-qimmati timsoli'],
            ['Asosiy fikr', 'Insonni yo‘q qilish mumkin, ammo uni ruhan mag‘lub etib bo‘lmaydi'],
            ['Kuzatuvchilar', 'Irodali insonlar, kitobxonlar'],
          ],
        },
      },
      {
        title: 'Biz o‘qigan asarlardan g‘oyalar',
        table: {
          head: ['Qahramon', 'Bio g‘oyasi', 'Kim izoh qoldiradi'],
          rows: [
            ['Ravshan', 'Chambillik bahodir, ko‘nglim Shirvonda', 'Hasanxon, Zulxumor, Aynoq kal'],
            ['Kichkina shahzoda', 'B-612 asteroidi, gulimni sog‘indim', 'Tulki, uchuvchi'],
            ['Jaloliddin', 'Toj emas, erk muhim', 'Nasaviy, Sultonbegim'],
            ['Bola («Oq kema»)', 'Oq kemani kutyapman', 'Mo‘min bobo'],
            ['Mosye Amel', 'Qirq yil — bir maktab', 'Frans'],
          ],
        },
      },
      {
        title: 'Baholash mezonlari',
        list: [
          'Profil qahramon xarakteriga mosmi?',
          'Postlar asar voqealariga asoslanganmi?',
          'Izohlar boshqa obrazlarning fe’l-atvorini to‘g‘ri ko‘rsatadimi?',
          'Til savodli va ijodiymi?',
          'Vizual ko‘rinish jozibadormi?',
        ],
        note: 'Diqqat: profil faqat dars uchun, qog‘ozda yoki taqdimotda tayyorlanadi — haqiqiy ijtimoiy tarmoqqa joylash shart emas.',
      },
    ],
    pairs: [
      ['Bio', 'Qahramon haqida 2–3 satr'],
      ['Post', 'Hayotidagi muhim voqea'],
      ['Stories', 'Kechinma va fikrlar'],
      ['Santyago', '«Chol va dengiz» qahramoni'],
      ['Heminguey', '«Chol va dengiz» muallifi'],
      ['Izohlar', 'Boshqa obrazlar fikri'],
    ],
    quiz: [
      { q: '«Adabiy Instagram» loyihasida nima yaratiladi?', options: ['qahramon profili', 'kitob muqovasi', 'audiokitob', 'flayer'], answer: 0 },
      { q: 'Bio qancha bo‘lishi kerak?', options: ['2–3 satr', '1 sahifa', '10 gap', 'bir so‘z'], answer: 0 },
      { q: 'Namunadagi qahramon kim?', options: ['Santyago', 'Ravshan', 'Bob', 'Frans'], answer: 0 },
      { q: '«Chol va dengiz» muallifi?', options: ['Heminguey', 'O. Genri', 'Dode', 'Thakur'], answer: 0 },
      { q: 'Izohlarni kim yozadi?', options: ['boshqa obrazlar', 'muallif', 'o‘qituvchi', 'hech kim'], answer: 0 },
    ],
    sort: {
      categories: ['Profilda bo‘ladi', 'Profilda bo‘lmaydi'],
      items: [
        { text: 'qahramon rasmi', cat: 0 }, { text: 'o‘quvchining shaxsiy telefon raqami', cat: 1 },
        { text: 'asar voqealari postlari', cat: 0 }, { text: 'asarga aloqasiz reklama', cat: 1 },
        { text: 'boshqa obrazlar izohlari', cat: 0 }, { text: 'haqoratli izohlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Loyihaning maqsadi nima?', a: 'Qahramon xarakterini zamonaviy, qiziqarli va vizual tarzda tahlil qilish.' },
      { q: 'Profilning olti qismini ayting.', a: 'Rasm, bio, postlar, stories, kuzatuvchilar, izohlar.' },
      { q: 'Santyago qanday g‘oya timsoli?', a: 'Iroda, bardosh va insoniy qadr-qimmat.' },
      { q: 'Izohlar qahramonni qanday ochadi?', a: 'Boshqa obrazlarning unga munosabati orqali.' },
    ],
    odd: [
      { items: ['bio', 'post', 'izoh', 'remarka'], answer: 3, why: 'Remarka — drama atamasi.' },
      { items: ['Santyago', 'Ravshan', 'Jaloliddin', 'Instagram'], answer: 3, why: 'Instagram — ijtimoiy tarmoq, qahramon emas.' },
      { items: ['Heminguey', 'O. Genri', 'Thakur', 'Navoiy'], answer: 3, why: 'Navoiy — mumtoz shoir; qolganlari XIX–XX asr nosirlari.' },
    ],
    debate: [
      { claim: 'Qahramonlarni ijtimoiy tarmoq formatida o‘rganish adabiyotni yengillashtiradi.', pro: 'Bu asar ruhini soddalashtirib, jiddiyligini yo‘qotadi.', con: 'Aksincha, qiziqish uyg‘otadi va xarakterni chuqur tahlil qildiradi.' },
      { claim: 'Mumtoz asar qahramonlarini zamonaviy formatga olib kirish to‘g‘ri.', pro: 'Yoshlarga yaqinlashtiradi.', con: 'Davr ruhi buziladi.' },
    ],
    creative: [
      { task: 'Bir qahramon uchun 2–3 satrli bio yozing, sinf kimligini topsin.', time: 90 },
      { task: 'Ravshanning Shirvon safari haqidagi postiga Hasanxon nomidan izoh yozing.', time: 60 },
      { task: 'Mosye Amelning «so‘nggi dars» kunidagi stories matnini 1 gapda yozing.', time: 60 },
      { task: 'Bitta qahramon profil rasmini 2 daqiqada doskaga chizing.', time: 120 },
    ],
  },

  /* ===================== 53 ===================== */
  {
    id: 'adab-ozbeklar-1',
    source: 'IV chorak • 53-dars • 197–200-betlar',
    title: 'Shukur Xolmirzayev. «O‘zbeklar» hikoyasi',
    short: 'Yozuvchi hayoti, paxta dalasidagi talabalar va hikoyaning boshlanishi',
    lesson: [
      {
        title: 'Shukur Xolmirzayev (1940–2005)',
        text: 'Yozuvchi 1940-yili Surxondaryo viloyatining Boysun tumanida tug‘ilgan. Hikoya, roman va qissa janrlarida ijod qilgan, avvalo hikoyanavis sifatida shuhrat qozongan.',
        list: [
          '«Oq otli», «To‘lqinlar», «O‘n sakkizga kirmagan kim bor?» — 60-yillar qissalarining eng yaxshi namunalari.',
          'Asarlarida yoshlik romantikasi va Boysun kishilarining turfa tabiati aks etgan.',
          'O‘zbek hikoyanavisligini rus va Yevropa adabiyoti tajribalari bilan boyitgan.',
          'Asarlarida milliy xarakter, inson va tabiat munosabatlari teran talqin qilingan.',
          '2005-yili Toshkentda vafot etgan.',
        ],
      },
      {
        title: 'Hikoya haqida',
        text: '«O‘zbeklar» (1988) — yonimizda yurgan oddiy o‘zbek kishilari haqida. Unda millatimizga xos soddalik, ochiqko‘ngillik, bag‘rikenglik va saxovatpeshalik bilan birga ayrim salbiy jihatlar ham ochib berilgan.',
        rule: 'Hikoya roviy — hikoyachi Ergashvoy tilidan suhbatdoshga murojaat shaklida aytiladi («qadrdon», «azizim»). Bu jonli, samimiy ohang beradi.',
        ruleLabel: 'Hikoya shakli',
      },
      {
        title: 'Paxtaga safar',
        text: 'Hikoyachi ikkinchi kursda talabalar bilan Bo‘ka tumanidagi chetroq kolxozga paxtaga boradi. Joylar Surxon vohasiga o‘xshaydi: qamishzor, ajriqzor, loy suvoqli, tomiga pichan uyilgan uychalar.',
        list: [
          'Talabalarni bitmagan, derazasiz, zax imoratga joylashtirishadi.',
          'Hikoyachi kurs yoshlari ichida eng kichiklardan, uyatchan, kitobxon yigit.',
          'Unga «shoir» deb laqab qo‘yishadi — nozik, xayolparast bo‘lgani uchun.',
        ],
      },
      {
        title: 'Talabalar obrazlari',
        table: {
          head: ['Obraz', 'Xususiyati'],
          rows: [
            ['Ergashvoy (hikoyachi)', 'Qishloqdan chiqqan, uyatchan, kitobxon, vijdonli'],
            ['O‘rmon aka', 'Kurskom; uddaburon, pishiq, gapdon, manfaatparast'],
            ['Azimjon aka', 'Komsorg; Remark va Hemingueyni o‘qib, «yozuvchilarimiz yolg‘onchi» deydi'],
            ['Saparboy', 'Qoraqalpoq yigit; mehribon, kasal hikoyachi uchun paxta terib bermoqchi bo‘ladi'],
            ['Mirzag‘olib', '«Rais» laqabli polvon yigit'],
          ],
        },
      },
      {
        title: 'Botir cho‘ponning oilasi',
        text: 'Talabalar yonidagi kulbada cho‘pon Botir oilasi yashaydi. Ularning bir otar aralash moli bor. Hikoyachi bu manzaradan ko‘ngli iliydi: Toshkentda «bir otar» degan so‘zlarni eshitmaysan.',
        note: 'Opa — eski kirza etik, rangi o‘chgan ko‘ylakli mehnatkash ayol — talabalarga darhol choy beradi: «Siz ham o‘qishlaringizni qoldirib keldinglar, baraka topinglar».',
      },
      {
        title: 'O‘ylab ko‘ring',
        list: [
          '«O‘zbeklar» deganda ko‘z o‘ngingizda qanday kishilar namoyon bo‘ladi?',
          'Talaba yigitning bu joylardan zavqlanishi sababi nima?',
          'Qaysi detallar talaba xarakterini ochishga xizmat qilmoqda?',
          'Ko‘nglingizga yaqin manzarani so‘z yoki rang bilan tasvirlang.',
        ],
      },
    ],
    pairs: [
      ['Shukur Xolmirzayev', '«O‘zbeklar» muallifi'],
      ['Boysun', 'Yozuvchi tug‘ilgan tuman'],
      ['Ergashvoy', 'Hikoyachi talaba'],
      ['O‘rmon aka', 'Kurskom'],
      ['Azimjon aka', 'Komsorg'],
      ['Saparboy', 'Qoraqalpoq yigit'],
      ['Botir cho‘pon', 'Mehmondo‘st cho‘pon'],
      ['Guvala', 'Loydan qo‘lda yasalgan qurilish materiali'],
    ],
    quiz: [
      { q: 'Shukur Xolmirzayev qayerda tug‘ilgan?', options: ['Boysunda', 'Toshkentda', 'Namanganda', 'Buxoroda'], answer: 0 },
      { q: '«O‘zbeklar» qaysi yili yozilgan?', options: ['1988', '1940', '2005', '1962'], answer: 0 },
      { q: 'Talabalar qayerga borishadi?', options: ['paxtaga', 'sayohatga', 'qurilishga', 'tog‘ga'], answer: 0 },
      { q: 'Hikoyachiga qanday laqab qo‘yishadi?', options: ['shoir', 'rais', 'polvon', 'domla'], answer: 0 },
      { q: 'Yonidagi kulbada kim yashaydi?', options: ['Botir cho‘pon oilasi', 'brigadir', 'o‘qituvchi', 'rais'], answer: 0 },
      { q: 'Kurskom kim?', options: ['O‘rmon aka', 'Azimjon aka', 'Saparboy', 'Mirzag‘olib'], answer: 0 },
      { q: 'Qoraqalpoq yigitning ismi?', options: ['Saparboy', 'Abdug‘odir', 'Botir', 'Ergash'], answer: 0 },
    ],
    sort: {
      categories: ['Ijobiy xislat', 'Salbiy xislat'],
      items: [
        { text: 'Saparboyning mehribonligi', cat: 0 }, { text: 'O‘rmon akaning manfaatparastligi', cat: 1 },
        { text: 'opaning mehmondo‘stligi', cat: 0 }, { text: 'kosadan go‘sht o‘g‘irlash', cat: 1 },
        { text: 'hikoyachining vijdonliligi', cat: 0 }, { text: 'birovning qandini o‘marish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Hikoyada qanday o‘zbekona fazilatlar ochilgan?', a: 'Soddalik, ochiqko‘ngillik, bag‘rikenglik, saxovatpeshalik, mehmondo‘stlik.' },
      { q: 'Hikoya kim tilidan va qanday shaklda aytiladi?', a: 'Hikoyachi Ergashvoy tilidan, suhbatdoshga murojaat shaklida.' },
      { q: 'Nega hikoyachini «shoir» deyishadi?', a: 'U nozik, xayolparast va kitobxon bo‘lgani uchun.' },
      { q: 'Opaning talabalarga birinchi gaplari nimani ko‘rsatadi?', a: 'Mehribonlik va mehmondo‘stlikni — o‘zi kambag‘al bo‘lsa ham choy beradi, duo qiladi.' },
    ],
    sequences: [
      {
        title: 'Hikoya boshlanishini tartiblang',
        items: [
          'Talabalar paxtaga yo‘l oladi',
          'Qishloq va ajriqzor tasvirlanadi',
          'Zax, derazasiz imoratga joylashadi',
          'Hikoyachi cho‘pon oilasi bilan tanishadi',
          'Opa talabalarga choy beradi',
        ],
      },
    ],
    odd: [
      { items: ['O‘rmon aka', 'Azimjon aka', 'Saparboy', 'Yoqubxo‘ja'], answer: 3, why: 'Yoqubxo‘ja — Mirkomilboy hikoyasidan.' },
      { items: ['«Oq otli»', '«To‘lqinlar»', '«O‘n sakkizga kirmagan kim bor?»', '«Saodat sohili»'], answer: 3, why: '«Saodat sohili» — Xayriddin Sultonov asari.' },
      { items: ['guvala', 'barak', 'kulba', 'qal’a'], answer: 3, why: 'Qal’a hikoyada yo‘q; qolganlari qishloq turar joylari.' },
    ],
    debate: [
      { claim: 'Talabalarni paxtaga yuborish to‘g‘ri bo‘lgan.', pro: 'Mehnat va hayotni bilish tarbiyalaydi.', con: 'O‘qish qolib ketgan, og‘ir sharoit sog‘liqqa zarar bergan.' },
      { claim: 'Hikoyachi «juda nozik» edi — bu uning kamchiligi.', pro: 'Hayotda pishiq, uddaburon bo‘lish kerak.', con: 'Nozik qalb — vijdon va insoflilik belgisi.' },
    ],
    creative: [
      { task: 'Bobo yoki buvingizdagi bitta «o‘zbekona» xislatni ayting va misol keltiring.', time: 60 },
      { task: 'Ko‘nglingizga yaqin qishloq yoki mahalla manzarasini 4 ta detal bilan tasvirlang.', time: 90 },
      { task: 'Hikoyachi kabi «qadrdon» deb murojaat qilib, kechagi kuningiz haqida 2 gap ayting.', time: 60 },
    ],
  },

  /* ===================== 54 ===================== */
  {
    id: 'adab-ozbeklar-2',
    source: 'IV chorak • 54-dars • 201–206-betlar',
    title: '«O‘zbeklar» hikoyasi matni ustida ishlash',
    short: 'Ituzum, Abdug‘odir, tarvuz va tor uydagi keng ko‘ngil',
    lesson: [
      {
        title: 'Ituzum va xotira',
        text: 'Hikoyachining tomog‘i shamollaydi. Botir cho‘pon unga bir bog‘ ituzum beradi. Bu o‘simlik hikoyachiga bolaligini eslatadi: uning buvisi ham tomoqni ituzum bilan davolardi.',
        note: 'Buvi obrazi: eri «xalq dushmani» deb otilgan, o‘n bir qursoqni boqaman deb umrini tog‘da o‘tkazgan kampir. Kichik detal orqali butun bir davr fojiasi ochiladi.',
      },
      {
        title: 'Kasallik va mehr',
        list: [
          'Saparboy kasal hikoyachi uchun ikki fartuk paxta terib bermoqchi bo‘ladi — bu minglab egilib-turish degani.',
          'Azimjon aka uni yotib qolishga ko‘ndiradi.',
          'Hikoyachi yolg‘iz qolib, uyni supurib-tozalaydi.',
        ],
      },
      {
        title: 'Abdug‘odir va kuchukcha',
        text: 'Hikoyachi devor oldida 10–11 yoshli bolakayni ko‘radi: u it bolasini olib o‘tayotgan onasini kuzatmoqda. Bola — Botir cho‘ponning o‘g‘li Abdug‘odir.',
        list: [
          'Bola kuchukchani ko‘chadan hovliga o‘tkazib qo‘yadi, ona it esa uni yana uyasiga olib qaytadi.',
          'Hikoyachi: «Ming qilsa ham o‘zining uyi-da».',
          'Abdug‘odir otasining ordeni yo‘qligidan g‘amgin: «Eshimboyning ordeni bor, lekin qo‘yi kam».',
          'Uning ukasi chala tug‘ilib, nobud bo‘lgan.',
        ],
        rule: 'Bolalar ham kattalarning «mahinatsiya»larini bilishardi — hikoyada adolatsizlik ham yashirin ko‘rsatiladi.',
        ruleLabel: 'Detal ma’nosi',
      },
      {
        title: 'Og‘ir hayot',
        text: 'Hikoyachi cho‘pon oilasining hayotini kuzatadi: ayol tong otmay turib, sigir sog‘adi, o‘rmak to‘qiydi, kechgacha paxta teradi; kechasi ham derazasidan nur tushib turadi.',
        rule: 'Hikoyachi iqror bo‘ladi: biz bunday g‘arib kulbalarni ko‘rganmiz, lekin tan olishdan uyalardik. Bechora o‘zbek o‘zi yemay, mehmonga tutadi.',
        ruleLabel: 'Muallif fikri',
      },
      {
        title: 'Yarim palla tarvuz',
        text: 'Abdug‘odir kasal hikoyachiga otasi bergan yarim palla tarvuzni olib keladi. Hikoyachi «qornim to‘q» deb rad etadi. Bola tarvuzni yerga qo‘yib, qochib ketadi.',
        note: 'Ularning o‘zida bitta tarvuz bor edi — yarmini mehmonga berishdi. Bu — saxovatning eng sof ko‘rinishi.',
      },
      {
        title: 'Tor uy — keng ko‘ngil',
        text: 'Botir cho‘pon talabalarni oshga taklif qiladi: «Ko‘ngil keng bo‘lsa, bemalol sig‘ishamiz». To‘rt kishilik xonaga o‘n talaba kiradi.',
        list: [
          'Hikoyachi ovqatga qo‘l urmaydi — kambag‘al oilaning nonini yeyishga vijdoni yo‘l qo‘ymaydi.',
          'Cho‘pon xafa bo‘ladi: «Yo bizni pisand qilmayaptilarmi?»',
          'O‘rmon aka esa hech narsadan tap tortmaydi.',
        ],
        note: 'Hikoyachi tushuntiradi: talabalar o‘zlari ham to‘yib yashamasdi, biri birovning qandini, kosasidagi go‘shtni o‘g‘irlardi.',
      },
    ],
    pairs: [
      ['Ituzum', 'Tomoqqa dori bo‘ladigan o‘simlik'],
      ['Abdug‘odir', 'Botir cho‘ponning o‘g‘li'],
      ['Fartuk', 'Paxta teriladigan etak'],
      ['Yarim palla tarvuz', 'Saxovat belgisi'],
      ['Eshimboy', 'Ordenli, lekin qo‘yi kam cho‘pon'],
      ['Kuchukcha', 'Onasi uyasiga qaytargan jonivor'],
      ['Buvi', 'Ituzum bilan davolagan kampir'],
    ],
    quiz: [
      { q: 'Botir cho‘pon hikoyachiga nima beradi?', options: ['ituzum', 'dori', 'asal', 'non'], answer: 0 },
      { q: 'Ituzum hikoyachiga kimni eslatadi?', options: ['buvisini', 'onasini', 'o‘qituvchisini', 'do‘stini'], answer: 0 },
      { q: 'Kim kasal hikoyachi uchun paxta terib bermoqchi bo‘ladi?', options: ['Saparboy', 'O‘rmon aka', 'Azimjon aka', 'Mirzag‘olib'], answer: 0 },
      { q: 'Abdug‘odir nimani kuzatayotgan edi?', options: ['it va kuchukchani', 'qo‘ylarni', 'qushlarni', 'talabalarni'], answer: 0 },
      { q: 'Abdug‘odir hikoyachiga nima olib keladi?', options: ['yarim palla tarvuz', 'qovun', 'non', 'choy'], answer: 0 },
      { q: 'Botir cho‘pon talabalarni nimaga taklif qiladi?', options: ['oshga', 'to‘yga', 'ovga', 'sayrga'], answer: 0 },
      { q: 'Hikoyachi nega ovqat yemaydi?', options: ['kambag‘al oilaning nonini yeyishdan iymandi', 'kasal edi', 'ovqat yoqmadi', 'shoshayotgan edi'], answer: 0 },
    ],
    sort: {
      categories: ['Cho‘pon oilasining saxovati', 'Talabalarning qilmishi'],
      items: [
        { text: 'ituzum berish', cat: 0 }, { text: 'qandni o‘g‘irlash', cat: 1 },
        { text: 'yarim tarvuz yuborish', cat: 0 }, { text: 'kosadan go‘sht olish', cat: 1 },
        { text: 'oshga taklif', cat: 0 }, { text: 'tap tortmay yeyish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ituzum detali hikoyada qanday vazifa bajaradi?', a: 'Hikoyachining bolaligi va buvisining fojiali taqdirini — butun bir davrni eslatadi.' },
      { q: 'Kuchukcha epizodining ma’nosi nima?', a: 'Har kimga o‘z uyi aziz; ona mehri; bola qalbining mehribonligi.' },
      { q: '«Ko‘ngil keng bo‘lsa, bemalol sig‘ishamiz» gapini izohlang.', a: 'Mehmondo‘stlik uyning kattaligiga emas, ko‘ngil kengligiga bog‘liq.' },
      { q: 'Hikoyachi va O‘rmon akaning farqi nimada?', a: 'Hikoyachi vijdonli, kambag‘aldan olishga iymanadi; O‘rmon aka manfaatparast.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Hikoyachining tomog‘i shamollaydi',
          'Botir cho‘pon ituzum beradi',
          'Hikoyachi Abdug‘odir bilan tanishadi',
          'Abdug‘odir yarim palla tarvuz olib keladi',
          'Botir cho‘pon talabalarni oshga chaqiradi',
          'Hikoyachi ovqatga qo‘l urmaydi',
        ],
      },
    ],
    odd: [
      { items: ['ituzum', 'tarvuz', 'osh', 'ma’jun'], answer: 3, why: 'Ma’jun — «Jaloliddin Manguberdi»dagi detal.' },
      { items: ['Botir cho‘pon', 'Abdug‘odir', 'opa', 'O‘rmon aka'], answer: 3, why: 'O‘rmon aka talaba; qolganlari cho‘pon oilasi.' },
      { items: ['saxovat', 'mehmondo‘stlik', 'bag‘rikenglik', 'ochko‘zlik'], answer: 3, why: 'Ochko‘zlik — cho‘pon oilasiga xos emas.' },
    ],
    debate: [
      { claim: 'Hikoyachi ovqatdan bosh tortib, cho‘ponni xafa qildi.', pro: 'Mezbonning taomini rad etish odobsizlik.', con: 'U kambag‘al oilaga og‘irlik qilmaslikni o‘yladi — bu vijdon.' },
      { claim: 'Og‘ir sharoit talabalarning o‘g‘irligini oqlaydi.', pro: 'Och odam o‘zini boshqara olmaydi.', con: 'Hech qanday sharoit nomardlikni oqlamaydi.' },
    ],
    creative: [
      { task: 'Abdug‘odir tarvuzni yerga qo‘yib qochgan lahzada nimani o‘ylagan? 2 gap.', time: 60 },
      { task: 'Botir cho‘ponning tor uyini doskaga chizing va unga «keng ko‘ngil» belgisini qo‘shing.', time: 90 },
      { task: 'Oilangizdagi bir mehmondo‘stlik odatini sinfga aytib bering.', time: 60 },
    ],
  },

  /* ===================== 55 ===================== */
  {
    id: 'adab-ozbeklar-3',
    source: 'IV chorak • 55-dars • 207–211-betlar',
    title: '«O‘zbeklar» hikoyasi tahlili. Muhokama',
    short: 'Yo‘qolgan qo‘zi, vijdon azobi va laylakqor ostidagi ko‘z yoshlar',
    lesson: [
      {
        title: 'Yo‘qolgan qo‘ylar',
        text: 'Yomg‘irli kechada Botir cho‘ponning qo‘y-echkilari tarqab ketadi. Talabalar ularni izlab, ko‘pini topib kelishadi. Bitta qo‘zi topilmaydi.',
        note: 'Cho‘pon: uni o‘zim topaman; topsam, ikki qo‘yimdan birini so‘yib beraman, deydi.',
      },
      {
        title: 'Tungi o‘g‘rilik',
        text: 'Kechasi O‘rmon aka, Azimjon aka va Mirzag‘olib hikoyachini chaqirishadi: ular topilmagan qo‘zini so‘yishmoqchi. Hikoyachi qarshilik qiladi: bu Botir akaning qo‘zisi-ku!',
        list: [
          'O‘rmon aka: kolxoz bizni ochdan o‘ldiradi; Botir bir qo‘zidan ochdan o‘lmaydi.',
          'Hikoyachi qishloq tomonga bir-ikki qadam bosadi, lekin yolg‘izlanib qolishdan qo‘rqadi.',
          'U go‘shtdan yemaydi, ammo o‘zini baribir o‘g‘rilikka sherik deb biladi.',
        ],
        rule: 'Hikoyachining iqrori: vijdon bilan qo‘rquv o‘rtasidagi kurash. Jim turish ham sheriklikdir.',
        ruleLabel: 'Ma’naviy muammo',
      },
      {
        title: 'Cho‘ponning javobi',
        text: 'Ketish oldidan Botir cho‘pon va xotini talabalarni xayrlashuv mehmonligiga chaqiradi. Qo‘zi «topildi» deyishadi, aslida ular o‘g‘irlikni sezgan bo‘lishi mumkin, lekin yuzlariga solmaydi.',
        rule: 'Kambag‘al cho‘pon o‘g‘irlikka yaxshilik bilan javob beradi — bu talabalar uchun eng og‘ir «jazo» bo‘ladi.',
        ruleLabel: 'Kulminatsiya',
      },
      {
        title: 'Pushaymonlik',
        text: 'O‘sha kechasi kayfi oshgan talabalar o‘zaro gaplashadi. Azimjon aka ingraydi: biz ablahmiz, ko‘ra-bila turib ablahlik qilamiz; ana ularni o‘zbek desa bo‘ladi!',
        list: [
          'O‘rmon aka: hayot majbur qiladi-da.',
          'Ular cho‘ponga pul yig‘ib berishni o‘ylashadi.',
          'Ba’zilar esa hikoyachidan g‘azablanadi: u bir umr bizdan kulib yuradi.',
        ],
      },
      {
        title: 'Laylakqor va ko‘z yoshlar',
        text: 'Ertasi kuni laylakqor yog‘ayotganda talabalar qaytadi. Abdug‘odir hikoyachiga ma’yus qarab turadi. Avtobusda hikoyachi derazadan qarab yig‘laydi.',
        rule: 'Xulosa: hikoyachi sodda, jaydari o‘zbekning kengligi, qiyinchilik va faqirlikka qaramay fe’li tor bo‘lmagan, instinkt kabi yashayotgan afsonaviy mehmondo‘stligi uchun ich-ichidan quvonib yig‘laydi.',
        ruleLabel: 'Yechim',
      },
      {
        title: 'Sabab va oqibat',
        table: {
          head: ['Sabab', 'Voqea', 'Oqibat'],
          rows: [
            ['Talabalar och yashaydi', 'Qo‘zini o‘g‘irlab so‘yishadi', 'Vijdon azobi, pushaymonlik'],
            ['Cho‘pon oilasi saxiy', 'Xayrlashuv mehmonligi beradi', 'Talabalar o‘zlarini «ablah» deb his qiladi'],
            ['Hikoyachi qo‘rqadi', 'Jim turadi', 'O‘zini sherik deb biladi'],
            ['Hikoyachi ezgulikni ko‘radi', 'Avtobusda yig‘laydi', 'Millat fazilatiga iftixor'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Hikoyada o‘zbek xarakterining qaysi jihatlari ochilgan?',
          'Atrofimizda O‘rmonjon, Azimjonga o‘xshagan kishilar bo‘lmasligi uchun qanday tavsiyalar berardingiz?',
          'Agar Ergashvoy cho‘ponga o‘g‘rilik haqida aytib berganida, voqealar qanday tus olardi?',
          'Bugun ham bu xislatlarni «o‘zbek xarakteri» deya olamizmi?',
        ],
      },
    ],
    pairs: [
      ['Qo‘zi', 'Talabalar o‘g‘irlab so‘ygan jonivor'],
      ['Mirzag‘olib', '«Rais» laqabli polvon'],
      ['Laylakqor', 'Ketish kuni yoqqan qor'],
      ['«Biz ablahmiz»', 'Azimjon akaning pushaymon nidosi'],
      ['Xayrlashuv mehmonligi', 'Cho‘ponning javobi'],
      ['Vijdon', 'Hikoyachini qiynagan tuyg‘u'],
    ],
    quiz: [
      { q: 'Nechta qo‘zi topilmaydi?', options: ['bitta', 'ikkita', 'beshta', 'hammasi topiladi'], answer: 0 },
      { q: 'Qo‘zini kim so‘ymoqchi bo‘ladi?', options: ['O‘rmon aka va sheriklari', 'Botir cho‘pon', 'Abdug‘odir', 'brigadir'], answer: 0 },
      { q: 'Hikoyachi go‘shtdan yeydimi?', options: ['yo‘q', 'ha', 'ozgina', 'keyin yeydi'], answer: 0 },
      { q: 'Cho‘pon ketish oldidan nima qiladi?', options: ['mehmonlikka chaqiradi', 'shikoyat qiladi', 'politsiyaga boradi', 'urishadi'], answer: 0 },
      { q: '«Biz ablahmiz» deb kim ingraydi?', options: ['Azimjon aka', 'O‘rmon aka', 'hikoyachi', 'Saparboy'], answer: 0 },
      { q: 'Talabalar qaytgan kuni qanday ob-havo?', options: ['laylakqor', 'jazirama', 'yomg‘ir', 'shamol'], answer: 0 },
      { q: 'Hikoyachi avtobusda nega yig‘laydi?', options: ['o‘zbek bag‘rikengligidan ta’sirlanib', 'kasal bo‘lgani uchun', 'qishloqni tark etgani uchun', 'sovqotgani uchun'], answer: 0 },
    ],
    sort: {
      categories: ['Vijdon ovozi', 'O‘zini oqlash'],
      items: [
        { text: '«Biz ablahmiz»', cat: 0 }, { text: '«Hayot majbur qiladi-da»', cat: 1 },
        { text: 'go‘shtdan yemaslik', cat: 0 }, { text: '«Kolxoz bizni ochdan o‘ldiradi»', cat: 1 },
        { text: 'pul yig‘ib berish fikri', cat: 0 }, { text: '«Botir bir qo‘zidan o‘lmaydi»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega hikoyachi o‘zini o‘g‘rilikka sherik deb biladi?', a: 'Go‘sht yemagan bo‘lsa ham, qo‘rqib jim turdi va to‘xtatmadi.' },
      { q: 'Cho‘ponning yaxshiligi talabalarga qanday ta’sir qildi?', a: 'Ular uyaldi, o‘zlarini «ablah» deb his qildi, vijdoni uyg‘ondi.' },
      { q: 'Hikoyaning yechimi nima?', a: 'Hikoyachi o‘zbek bag‘rikengligi va mehmondo‘stligidan ta’sirlanib yig‘laydi.' },
      { q: 'Hikoyada qanday salbiy jihatlar ham ko‘rsatilgan?', a: 'Manfaatparastlik, o‘g‘rilik, ikkiyuzlamachilik, qo‘rquvdan jim turish.' },
    ],
    sequences: [
      {
        title: 'Yakuniy voqealar',
        items: [
          'Yomg‘irli kechada qo‘ylar tarqab ketadi',
          'Talabalar qo‘ylarni topib keladi',
          'O‘rmon aka va sheriklari qo‘zini so‘yadi',
          'Cho‘pon xayrlashuv mehmonligiga chaqiradi',
          'Talabalar pushaymon bo‘lib gaplashadi',
          'Hikoyachi avtobusda yig‘laydi',
        ],
      },
    ],
    odd: [
      { items: ['pushaymonlik', 'vijdon azobi', 'uyat', 'g‘urur'], answer: 3, why: 'Qolganlari o‘g‘rilikdan keyingi tuyg‘ular.' },
      { items: ['O‘rmon aka', 'Azimjon aka', 'Mirzag‘olib', 'Saparboy'], answer: 3, why: 'Saparboy o‘g‘rilikda qatnashmagan, mehribon yigit.' },
      { items: ['ekspozitsiya', 'tugun', 'kulminatsiya', 'sonet'], answer: 3, why: 'Sonet — lirik janr.' },
    ],
    debate: [
      { claim: 'Ergashvoy cho‘ponga o‘g‘rilik haqida aytishi kerak edi.', pro: 'Haqiqat hamma narsadan ustun; jim turish sheriklik.', con: 'Bu kursdoshlariga xiyonat bo‘lardi va cho‘ponni ham xijolatga qo‘yardi.' },
      { claim: 'Bugun ham hikoyadagi xislatlar «o‘zbek xarakteri».', pro: 'Mehmondo‘stlik va bag‘rikenglik hamon xalqimizda bor.', con: 'Zamon o‘zgardi, shahar hayoti odamlarni yopiqroq qildi.' },
    ],
    creative: [
      { task: 'Hikoyaga boshqa yakun o‘ylab toping: Ergashvoy cho‘ponga haqiqatni aytdi. 3 gapda davom ettiring.', time: 120 },
      { task: '«O‘zbeklar» hikoyasiga yangi nom qo‘ying va asoslang.', time: 60 },
      { task: 'Abdug‘odir 20 yildan keyin shu talabani uchratsa, nima der edi? 2 gap.', time: 90 },
    ],
  },

  /* ===================== 56 ===================== */
  {
    id: 'adab-xarakter',
    source: 'IV chorak • 56-dars • 211–212-betlar',
    title: '«O‘zbeklar»: obrazlar tahlili. Nazariy ma’lumot: xarakter',
    short: 'Xarakter tushunchasi va adabiyotdagi xarakter darajasidagi obrazlar',
    lesson: [
      {
        title: 'Xarakter nima?',
        rule: 'Xarakter (yunoncha — iz, belgi, farqlovchi xususiyat) — badiiy asarda biror davr, muhit kishilariga xos eng muhim, boshqalarga o‘xshamaydigan individual xususiyatlari bilan ajralib turadigan shaxs.',
        ruleLabel: 'Nazariy ma’lumot',
        text: 'Xarakter kishining ijobiy yoki salbiy xatti-harakatida, fe’l-atvorida, ruhiy kechinmalarida, nutqida, fikrlarida va voqelikka munosabatida namoyon bo‘ladi.',
      },
      {
        title: 'Har qanday qahramon xarakter emas',
        text: 'Asarlarda tasvirlangan qahramonlarning hammasi xarakter darajasiga ko‘tarila olmaydi. Qahramonning xususiy belgilarini ochish uchun ijodkordan yuksak mahorat talab qilinadi.',
        table: {
          head: ['Asar', 'Xarakter darajasidagi obraz'],
          rows: [
            ['A. Qodiriy, «O‘tkan kunlar»', 'Otabek, O‘zbek oyim'],
            ['G‘. G‘ulom, «Mening o‘g‘rigina bolam»', 'Roqiya bibi'],
            ['A. Qahhor, «O‘g‘ri»', 'Amin'],
            ['A. Chexov, «Xameleon»', 'Ochumelov'],
          ],
        },
      },
      {
        title: '«O‘zbeklar»dagi obrazlar',
        table: {
          head: ['Obraz', 'Xarakter belgilari', 'Matndan dalil'],
          rows: [
            ['Ergashvoy', 'Vijdonli, nozik, ammo qo‘rqoqroq', 'Go‘sht yemaydi, lekin jim turadi; avtobusda yig‘laydi'],
            ['O‘rmon aka', 'Uddaburon, gapdon, manfaatparast', 'Qo‘zini so‘yishni boshlaydi, «hayot majbur qiladi» deydi'],
            ['Azimjon aka', 'Ziyoli ko‘rinishli, ammo ikkiyuzlamachi', 'Yozuvchilarni yolg‘onchi deydi, o‘zi o‘g‘rilik qiladi, keyin pushaymon'],
            ['Botir cho‘pon', 'Kambag‘al, saxiy, keng ko‘ngil', '«Ko‘ngil keng bo‘lsa, sig‘ishamiz»'],
            ['Abdug‘odir', 'Mehribon, g‘ururli bola', 'Tarvuzni tashlab qochadi, kuchukchaga g‘amxo‘rlik'],
          ],
        },
      },
      {
        title: 'Xarakter qanday ochiladi?',
        list: [
          'Xatti-harakat: kim nima qiladi?',
          'Nutq: qanday gapiradi, qanday so‘zlar ishlatadi? (sheva, kinoya)',
          'Ruhiy kechinma: nimani his qiladi?',
          'Boshqalarning munosabati: unga qanday qarashadi?',
          'Portret va detal: qiyofasi, kiyimi, buyumlari.',
        ],
        note: 'Hikoyada sheva so‘zlari («xush kepsizlar», «bo‘lgich edi») qahramonlarni jonli va hayotiy qiladi.',
      },
      {
        title: 'Biz o‘rgangan xarakterlar',
        table: {
          head: ['Asar', 'Xarakter', 'Asosiy belgisi'],
          rows: [
            ['«Ravshan»', 'Hasanxon', 'Mard ota, adolatli'],
            ['«Oq kema»', 'O‘rozgul', 'Zolim, qo‘pol'],
            ['«Mirkomilboyning qazo bo‘lgan namozi»', 'Mirkomil', 'Haqgo‘y, qaysar'],
            ['«Jaloliddin Manguberdi»', 'Badriddin', 'Mansabparast xoin'],
            ['«So‘nggi saboq»', 'Mosye Amel', 'Fidoyi ustoz'],
          ],
        },
      },
    ],
    pairs: [
      ['Xarakter', 'Iz, belgi, farqlovchi xususiyat'],
      ['Otabek', '«O‘tkan kunlar» qahramoni'],
      ['Roqiya bibi', '«Mening o‘g‘rigina bolam»'],
      ['Amin', '«O‘g‘ri» hikoyasi'],
      ['Ochumelov', '«Xameleon»'],
      ['Botir cho‘pon', 'Keng ko‘ngil'],
      ['O‘rmon aka', 'Manfaatparast'],
    ],
    quiz: [
      { q: '«Xarakter» so‘zi yunonchada nimani bildiradi?', options: ['iz, belgi', 'harakat', 'qo‘shiq', 'yuz'], answer: 0 },
      { q: 'Har qanday qahramon xarakter bo‘ladimi?', options: ['yo‘q', 'ha', 'faqat bosh qahramon', 'faqat salbiy'], answer: 0 },
      { q: '«O‘tkan kunlar»dagi xarakter darajasidagi obraz?', options: ['O‘zbek oyim', 'Ravshan', 'Bob', 'Frans'], answer: 0 },
      { q: '«O‘g‘ri» hikoyasidagi xarakter?', options: ['amin', 'Botir', 'O‘rmon', 'Jim'], answer: 0 },
      { q: 'Xarakter nimada namoyon bo‘ladi?', options: ['xatti-harakat, nutq, kechinmada', 'faqat ismida', 'faqat kiyimida', 'faqat yoshida'], answer: 0 },
      { q: '«O‘zbeklar»da saxiylik timsoli?', options: ['Botir cho‘pon', 'O‘rmon aka', 'Azimjon aka', 'Mirzag‘olib'], answer: 0 },
    ],
    sort: {
      categories: ['Ijobiy xarakter', 'Salbiy xarakter'],
      items: [
        { text: 'Botir cho‘pon', cat: 0 }, { text: 'O‘rmon aka', cat: 1 },
        { text: 'Mosye Amel', cat: 0 }, { text: 'Badriddin', cat: 1 },
        { text: 'Hasanxon', cat: 0 }, { text: 'O‘rozgul', cat: 1 },
        { text: 'Mirkomil', cat: 0 }, { text: 'Ochumelov', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xarakterga ta’rif bering.', a: 'Davr va muhitga xos, boshqalarga o‘xshamaydigan individual xususiyatlari bilan ajralgan shaxs.' },
      { q: 'Xarakter qanday vositalar orqali ochiladi?', a: 'Xatti-harakat, nutq, ruhiy kechinma, boshqalarning munosabati, portret va detal.' },
      { q: '«O‘zbeklar»da qaysi obrazlar xarakter darajasiga ko‘tarilgan?', a: 'Ergashvoy, O‘rmon aka, Botir cho‘pon (asoslab).' },
      { q: 'Azimjon akaning ikkiyuzlamachiligi nimada?', a: 'Yozuvchilarni yolg‘onchi deydi, o‘zi esa o‘g‘rilik qiladi.' },
    ],
    odd: [
      { items: ['Otabek', 'O‘zbek oyim', 'Roqiya bibi', 'Zulxumor'], answer: 3, why: 'Zulxumor — doston qahramoni; qolganlari darslikda xarakter misoli sifatida keltirilgan.' },
      { items: ['xatti-harakat', 'nutq', 'kechinma', 'qofiya'], answer: 3, why: 'Qofiya xarakter ochish vositasi emas.' },
      { items: ['Botir cho‘pon', 'Abdug‘odir', 'Saparboy', 'O‘rmon aka'], answer: 3, why: 'O‘rmon aka — salbiy xarakter.' },
    ],
    debate: [
      { claim: 'O‘rmon aka butunlay salbiy obraz.', pro: 'U o‘g‘rilikni boshlagan, manfaatparast.', con: 'U uddaburon, pushaymon ham bo‘ladi; hayot uni shunday qilgan.' },
      { claim: 'Salbiy xarakterlar ijobiylardan qiziqroq.', pro: 'Ular murakkab, kutilmagan harakat qiladi.', con: 'Ijobiy xarakterlar ibrat beradi va qalbga yaqin.' },
    ],
    creative: [
      { task: 'Bir sinfdoshingizni (yaxshi tomondan) 3 ta xarakter belgisi bilan tasvirlang, ismini aytmang — sinf topsin.', time: 90 },
      { task: 'O‘rmon aka uchun «Adabiy Instagram» bio yozing (2 satr).', time: 60 },
      { task: 'Botir cho‘ponning bir kunlik hayotini 4 ta harakat bilan ayting.', time: 60 },
    ],
  },

  /* ===================== 57 ===================== */
  {
    id: 'adab-tavallo',
    source: 'IV chorak • 57-dars • 213–215-betlar',
    title: 'To‘ra Sulaymon. «Tavallo» she’ri',
    short: 'Xalqona shoir va ona mehrining chinligi haqidagi she’r',
    lesson: [
      {
        title: 'To‘ra Sulaymon',
        text: 'Shoir 1934-yili Jizzax viloyatining Baxmal tumanidagi Aldashmon qishlog‘ida tug‘ilgan. Uning o‘zi tug‘ilgan yili aniq emasligini, oilasi quloq qilinganda onasining qo‘lida bo‘lganini eslaydi.',
        list: [
          'Ijodga havas xalq kitoblarini yaxshi bilgan ota-onasi ta’sirida uyg‘ongan.',
          'Otasidan eshitgan «Boldirboy» ertagini alohida yaxshi ko‘rgan.',
          'Birinchi kitobi — «Istar ko‘ngil» (1962).',
          '«Qorasoch» dostoni, «Men qayga borar bo‘lsam» to‘plami nashr etilgan.',
          'She’rlarini ko‘plab xonandalar kuylagan.',
        ],
        rule: 'To‘ra Sulaymon she’rlarida xalq og‘zaki ijodi ta’siri kuchli, tabiatga oshuftalik, inson va borliq o‘rtasidagi aloqa yaqqol ko‘rinadi.',
        ruleLabel: 'Ijodiga xos',
      },
      {
        title: '«Tavallo» — mazmun',
        text: 'Tavallo — yolvorish, iltijo. She’r matnini darslikning 214–215-betlaridan ifodali o‘qing. Lirik qahramon hayotidagi og‘ir onlarni sanaydi va har bandni bir xil xulosa bilan tugatadi.',
        rule: 'Naqarot mazmuni: musibat kelganda chin dildan faqat ona yig‘laydi, qolganlarning yig‘isi yolg‘on.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Og‘ir onlar ro‘yxati',
        table: {
          head: ['Band', 'Qahramon holati', 'Ona'],
          rows: [
            ['1', 'Ko‘ngli g‘ash, egilmas boshi egilgan, ko‘zida yosh', 'Yig‘laydi'],
            ['2', 'Ovdan quruq qaytgan, qozon qaynamay qolgan, qarzga botgan', 'Taskin berib yig‘laydi'],
            ['3', 'Nohaq jabr ko‘rgan, qadri tuproqdan ham xor bo‘lgan', 'Ohlar urib yig‘laydi'],
            ['4', 'Aka-ukalar o‘rtasida izzat va mulk talashi', 'Oq suti, mehriga xilof deb yig‘laydi'],
            ['5–6', 'Maydonda nohaq yengilgan, dushman ustun, o‘zi nogiron', 'Oy tutilib yig‘laydi'],
            ['Yakun', 'Qahramon Xudoga iltijo qiladi', 'Mushfiq onamni yig‘latma!'],
          ],
        },
      },
      {
        title: 'Badiiy xususiyatlar',
        list: [
          'Naqarot — har band oxirida qaytuvchi xulosa; asosiy fikrni ta’kidlaydi.',
          'Tazod — onaning chin yig‘isi va boshqalarning yolg‘on yig‘isi.',
          'Xalqona ohang — sodda so‘zlar, qo‘shiqdek ritm.',
          'Kuchayib boruvchi tasvir — har bandda musibat og‘irlashadi.',
          'Yakunda burilish — qahramon o‘zi uchun emas, onasi yig‘lamasligi uchun iltijo qiladi.',
        ],
      },
      {
        title: 'Ona haqidagi asarlar',
        table: {
          head: ['Ijodkor', 'Asar', 'Onaning xususiyati'],
          rows: [
            ['To‘ra Sulaymon', '«Tavallo»', 'Mehribon, samimiy, chin dardkash'],
            ['O‘tkir Hoshimov', '«Dunyoning ishlari»', 'Fidoyi, sabrli'],
            ['Maqsud Shayxzoda', '«Jaloliddin Manguberdi»', 'Vatanparvar, fidoyi'],
          ],
        },
        note: 'Uyga vazifa: «Tavallo» she’rini yod oling.',
      },
      {
        title: 'Muhokama',
        list: [
          'She’rning ilk misralaridan lirik qahramonning tabiatiga izoh bering.',
          'She’rning ona haqidagi boshqa she’rlardan o‘ziga xosligi nimada?',
          'Maydonda nohaq mag‘lubiyat haqidagi band qanday kechinmani ifodalaydi?',
          'Nega she’r yakunida qahramon o‘zi uchun emas, onasi uchun iltijo qiladi?',
        ],
      },
    ],
    pairs: [
      ['To‘ra Sulaymon', '«Tavallo» muallifi'],
      ['Baxmal', 'Shoir tug‘ilgan tuman'],
      ['Tavallo', 'Yolvorish, iltijo'],
      ['«Istar ko‘ngil»', 'Shoirning birinchi kitobi'],
      ['«Boldirboy»', 'Shoir sevgan ertak'],
      ['Naqarot', 'Har band oxirida qaytuvchi satr'],
      ['Volida', 'Ona'],
    ],
    quiz: [
      { q: 'To‘ra Sulaymon qayerda tug‘ilgan?', options: ['Jizzax viloyati, Baxmal', 'Surxondaryo', 'Andijon', 'Xorazm'], answer: 0 },
      { q: 'Shoirning birinchi kitobi?', options: ['«Istar ko‘ngil»', '«Qorasoch»', '«Tanish teraklar»', '«Yurak»'], answer: 0 },
      { q: '«Tavallo» so‘zining ma’nosi?', options: ['yolvorish', 'qo‘shiq', 'hikoya', 'sayohat'], answer: 0 },
      { q: 'She’rga ko‘ra, chin dildan kim yig‘laydi?', options: ['ona', 'do‘stlar', 'qo‘shnilar', 'aka-ukalar'], answer: 0 },
      { q: 'She’r yakunida qahramon nima so‘raydi?', options: ['onasini yig‘latmaslikni', 'boylik', 'shon-shuhrat', 'g‘alaba'], answer: 0 },
      { q: 'Har band oxirida qaytuvchi satr?', options: ['naqarot', 'matla', 'radif', 'remarka'], answer: 0 },
    ],
    sort: {
      categories: ['Qahramon boshiga tushgan musibat', 'Onaning munosabati'],
      items: [
        { text: 'ovdan quruq qaytish', cat: 0 }, { text: 'taskin berib yig‘lash', cat: 1 },
        { text: 'qarzga botish', cat: 0 }, { text: 'ohlar urib yig‘lash', cat: 1 },
        { text: 'aka-ukalar nizosi', cat: 0 }, { text: 'oq sutiga xilof deyish', cat: 1 },
      ],
    },
    qa: [
      { q: 'She’rning asosiy g‘oyasi nima?', a: 'Musibatda chin dildan faqat ona qayg‘uradi; ona mehri eng samimiy mehr.' },
      { q: 'Naqarot she’rda qanday vazifa bajaradi?', a: 'Asosiy fikrni har bandda ta’kidlaydi, she’rga qo‘shiqdek ohang beradi.' },
      { q: 'Aka-ukalar nizosi haqidagi band nimani ko‘rsatadi?', a: 'Farzandlarning izzat va mulk talashishi ona qalbini eng ko‘p og‘ritishini.' },
      { q: 'Yakundagi iltijoning ma’nosi nima?', a: 'Qahramon o‘z dardidan ham ko‘ra onasining ko‘z yoshidan qo‘rqadi — farzandlik mehri.' },
    ],
    sequences: [
      {
        title: 'She’rdagi musibatlar kuchayib boradi: tartiblang',
        items: [
          'Ko‘ngil g‘ash, ko‘zda yosh',
          'Ovdan quruq qaytish, qarz',
          'Nohaq jabr, qadrning xorlanishi',
          'Aka-ukalar o‘rtasida nizo',
          'Maydonda nohaq mag‘lubiyat',
          'Xudoga iltijo: onamni yig‘latma',
        ],
      },
    ],
    odd: [
      { items: ['«Istar ko‘ngil»', '«Qorasoch»', '«Men qayga borar bo‘lsam»', '«Tanish teraklar»'], answer: 3, why: '«Tanish teraklar» — Muhammad Yusuf kitobi.' },
      { items: ['tavallo', 'iltijo', 'yolvorish', 'shikoyatnoma'], answer: 3, why: 'Qolganlari sinonimlar: yolvorish ma’nosida.' },
      { items: ['ona', 'volida', 'ena', 'qayliq'], answer: 3, why: 'Qayliq — kelin; qolganlari «ona» ma’nosida.' },
    ],
    debate: [
      { claim: 'Musibatda faqat ona chin dildan qayg‘uradi.', pro: 'Ona mehri beg‘araz, boshqalar o‘z manfaatini o‘ylaydi.', con: 'Chin do‘stlar va oila a’zolari ham samimiy qayg‘uradi.' },
      { claim: 'Farzand o‘z muammolarini onasidan yashirishi kerak.', pro: 'Onani qayg‘uga solmaslik uchun.', con: 'Ona eng yaqin maslahatchi; yashirish uni battar xavotirga soladi.' },
    ],
    creative: [
      { task: 'Onangizning eng mehribon lahzadagi yuz ifodasini 3 ta so‘z bilan tasvirlang.', time: 60 },
      { task: 'Onangizga bir jumlalik «tavallo» — minnatdorlik so‘zini yozing.', time: 60 },
      { task: '«Tavallo» qolipida bitta yangi band mazmunini o‘ylab toping: qahramonning qaysi holatida ona yig‘lardi?', time: 90 },
    ],
  },

  /* ===================== 58 ===================== */
  {
    id: 'adab-iltijo',
    source: 'IV chorak • 58-dars • 216–218-betlar',
    title: 'To‘ra Sulaymon. «Iltijo» she’ri tahlili',
    short: '«Bahor, ketma mening bog‘imdan»: tabiat va umr, «Armon» she’ri',
    lesson: [
      {
        title: 'Tabiat lirikasi',
        video: AD8_MEDIA.iltijo,
        text: 'Tabiat tasviri ifodalangan she’rlarda shoir tabiat manzarasi orqali o‘z ruhiy holatini, hayot haqidagi o‘ylarini ifodalaydi.',
        rule: '«Iltijo» she’rida bahor — hayot, yoshlik, umid va go‘zallik timsoli. Har band «Bahor, ketma mening bog‘imdan» naqaroti bilan tugaydi.',
        ruleLabel: 'Asosiy obraz',
        note: 'She’r matnini darslikning 216-betidan ifodali o‘qing. Uning asosida Sherali Jo‘rayev «Ketma bahor» qo‘shig‘ini kuylagan.',
      },
      {
        title: 'Bandlar mazmuni',
        table: {
          head: ['Band', 'Mazmuni'],
          rows: [
            ['1', 'Bahor kelishi: bulbul xonishi, qushlar nag‘masi, lola sayli, qishloqlarda yil boshi'],
            ['2', 'Bahorsiz yolg‘iz otga nom-nishon, vatangado kimsaga makon yo‘q'],
            ['3', 'Shoirning oshiqligi: o‘langa, zamonga, ummonga, bo‘stonga — o‘lmaslik, saodat, teranlik, go‘zallik ishorasi'],
            ['4', 'Ko‘klamning har nafasi umrga arziydi; bog‘siz, bog‘bonsiz yerda ezgulik ham ojiz'],
            ['5', 'Qabrlar ustidagi maysa, shudringlar — kimlarning ko‘z yoshi? Otasi va uzangidoshlari xotirasi'],
            ['6', 'Yoz bo‘yi qorga, qishda bahorga zor inson tabiati'],
          ],
        },
      },
      {
        title: 'Badiiy vositalar',
        list: [
          'Murojaat va jonlantirish — shoir bahorga odamdek yolvoradi.',
          'Naqarot — iltijo har bandda kuchayadi.',
          'Ritorik so‘roq — bahorsiz tog‘-toshga jon qayda?',
          'Metafora — maysadagi shudring = marhumlar uchun ko‘z yoshi.',
          'Tazod — yoz va qor, qish va bahor.',
        ],
        note: 'Lug‘at: suralay — rang-barang patli qush; qishlov — qishloq; uzangidosh — birga ot chopgan do‘st; benazar — e’tibordan qolgan.',
      },
      {
        title: 'Inson tabiati haqida',
        rule: 'Yozda qorga, qishda bahorga zor bo‘lish — insonning yo‘qini qumsab, borini qadrlamasligi. Shoir har bir lahzani qadrlashga chaqiradi.',
        ruleLabel: 'Falsafiy fikr',
      },
      {
        title: '«Armon» she’ri',
        text: '«Er yigit o‘zi uchun emas, eli uchun yashaydi» maqoli bilan boshlangan she’rda lirik qahramon el dardini o‘z dardi deb biladi.',
        table: {
          head: ['Armon sababi', 'O‘xshatish'],
          rows: [
            ['Bobosining orzulari amalga oshmasa, el baxtini kuylay olmasa', 'Cho‘kib qolgan nor (tuya)dek'],
            ['Begunohni adashgan, mardni nopok bilan bir taqdirda ko‘rsa', 'Terskaydagi (soya joydagi) qordek'],
            ['Vatandoshi «badkor» nom olsa, do‘sti yo‘lda qolsa', 'Ulab bo‘lmas tordek'],
            ['Gulzorni alaf, bog‘ni zog‘ bossa', 'Buzilgan ro‘zg‘ordek'],
            ['Kimdir vatanidan ayrilsa', 'Bebaxt, benazardek'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Nega tabiat tasviri yetakchi bo‘lsa ham, shoir she’rga «Iltijo» deb nom qo‘ygan?',
          'Maysadagi shudringlar haqidagi misrada qanday ma’no bor?',
          'Inson hayoti va bahor o‘rtasida qanday bog‘liqlik bor?',
          'Shoir she’rlaridagi sokinlik va mahzunlik sababi nimada?',
        ],
      },
    ],
    pairs: [
      ['Iltijo', 'Yolvorish, so‘rov'],
      ['Bahor', 'Hayot va umid timsoli'],
      ['Suralay', 'Rang-barang patli qush'],
      ['Uzangidosh', 'Birga ot chopgan do‘st'],
      ['Nor', 'Tuya'],
      ['Terskay', 'Quyosh tushmaydigan joy'],
      ['«Ketma bahor»', 'Sherali Jo‘rayev qo‘shig‘i'],
      ['Benazar', 'E’tibordan qolgan'],
    ],
    quiz: [
      { q: '«Iltijo» she’rining naqaroti mazmuni?', options: ['Bahor, ketma bog‘imdan', 'Onam yig‘laydir', 'Lola, lolajonim', 'Yashasin Fransiya'], answer: 0 },
      { q: 'She’r asosida kim qo‘shiq kuylagan?', options: ['Sherali Jo‘rayev', 'Yulduz Usmonova', 'Ozodbek Nazarbekov', 'Munojot Yo‘lchiyeva'], answer: 0 },
      { q: '«Uzangidosh» kim?', options: ['birga ot chopgan do‘st', 'qo‘shni', 'qarindosh', 'ustoz'], answer: 0 },
      { q: '«Armon» she’ri qaysi maqol bilan boshlanadi?', options: ['Er yigit o‘zi uchun emas, eli uchun yashaydi', 'Ilm — xazina', 'Mehnat — rohat', 'Vatan — ona'], answer: 0 },
      { q: 'Inson yozda nimaga zor deydi shoir?', options: ['qorga', 'bahorga', 'kuzga', 'yomg‘irga'], answer: 0 },
      { q: '«Nor» qanday hayvon?', options: ['tuya', 'ot', 'sher', 'qo‘chqor'], answer: 0 },
    ],
    sort: {
      categories: ['Bahor timsollari', 'Armon timsollari'],
      items: [
        { text: 'bulbul xonishi', cat: 0 }, { text: 'cho‘kib qolgan nor', cat: 1 },
        { text: 'lola sayli', cat: 0 }, { text: 'buzilgan ro‘zg‘or', cat: 1 },
        { text: 'qushlar nag‘masi', cat: 0 }, { text: 'ulab bo‘lmas tor', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega she’r «Iltijo» deb nomlangan?', a: 'Shoir bahorga — hayot va yoshlikka — ketmasligi uchun yolvoradi.' },
      { q: 'Maysadagi shudringlar kimning ko‘z yoshi?', a: 'Qabrlar ustidagi shudring — marhumlar, ota va do‘stlar uchun to‘kilgan ko‘z yoshi timsoli.' },
      { q: '«Yoz bo‘yi qorga zorman, qishda bahorga zorman» fikri nimani anglatadi?', a: 'Inson borini qadrlamay, yo‘qini qumsaydi.' },
      { q: '«Armon» she’rida qahramonning armoni nimada?', a: 'El dardini o‘z dardi deb bilishida: yurtdagi har bir adolatsizlik uning armoniga aylanadi.' },
    ],
    odd: [
      { items: ['bulbul', 'sa’va', 'qumri', 'kalxat'], answer: 3, why: 'Kalxat sayroqi qush emas; qolganlari she’rlardagi bahor qushlari.' },
      { items: ['«Tavallo»', '«Iltijo»', '«Armon»', '«Yoshlik»'], answer: 3, why: '«Yoshlik» — Usmon Nosir she’ri.' },
      { items: ['o‘lan', 'zamon', 'ummon', 'qal’a'], answer: 3, why: 'Shoir oshiq bo‘lgan narsalar ro‘yxatida qal’a yo‘q.' },
    ],
    debate: [
      { claim: 'Inson har doim borini qadrlamaydi.', pro: 'Shoir aytganidek, yozda qorga, qishda bahorga zor bo‘lamiz.', con: 'Ko‘p odamlar bugungi kunining qadriga yetadi, shukr qiladi.' },
      { claim: 'Er yigit avvalo eli uchun yashashi kerak.', pro: 'Shaxs xalq bilan kuchli, el baxti — umumiy baxt.', con: 'Avval o‘zini, oilasini tiklagan odamgina elga foyda keltiradi.' },
    ],
    creative: [
      { task: 'Sevgan faslingizga «Ketma, ...!» deb murojaat qilib, 2 ta sababini ayting.', time: 60 },
      { task: '«Armon» qolipida bugungi bir muammo haqida bitta band mazmunini o‘ylab toping.', time: 90 },
      { task: 'Bahor manzarasini 5 ta tovush bilan tasvirlang (bulbul, suv...).', time: 60 },
    ],
  },

  /* ===================== 60 ===================== */
  {
    id: 'adab-myusuf-1',
    source: 'IV chorak • 60-dars • 219–222-betlar',
    title: 'Muhammad Yusuf. «O‘zbekiston» she’ri',
    short: 'Xalqona shoir hayoti, ijodi va Vatanga iqror',
    lesson: [
      {
        title: 'Muhammad Yusuf (1954–2001)',
        text: 'Iste’dodli shoir, pokiza qalb egasi, xalqona she’riyat ijodkori. 1954-yili Andijon viloyatining Marhamat tumanida dehqon oilasida tug‘ilgan.',
        list: [
          'Adabiyotga muhabbatida buvisi Tursunxon enaning hissasi katta bo‘lgan.',
          'Gazeta va jurnallarda, Yozuvchilar uyushmasida rahbar lavozimda ishlagan.',
          'Ilk kitobi — «Tanish teraklar».',
          'Ko‘plab she’rlari mashhur qo‘shiqlarga aylangan.',
          'Toshkent va Marhamatdagi ko‘chalar, Andijondagi kutubxona va ijod maktabi uning nomida.',
        ],
      },
      {
        title: 'Kitoblari',
        examples: ['«Tanish teraklar»', '«Bulbulga bir gapim bor»', '«Iltijo»', '«Halima enam allalari»', '«Ishq kemasi»', '«Erka kiyik»', '«Ulug‘imsan, Vatanim»', '«Xalq bo‘l, elim»'],
        rule: 'Shoir aytgan: bolaligidan ichida qushlar bordek, ular tashqariga uchib chiqmoqchidek bo‘lardi — keyin bilsa, bu ijod ekan.',
        ruleLabel: 'Shoir so‘zi',
      },
      {
        title: 'She’riyatiga xos',
        list: [
          'Oddiy, ravon, sodda til — xalq og‘zaki ijodiga hamohang.',
          'Oddiy insonlar dardi va iztirobiga yaqinlik.',
          'Vatanni farzand sifatida dildan madh etish.',
          'Qo‘shiqbop ohang — har she’r kuyga tushgandek o‘qiladi.',
        ],
      },
      {
        title: '«O‘zbekiston» she’ri',
        text: 'She’r matnini darslikning 221-betidan ifodali o‘qing. Lirik qahramon dunyoning ko‘p yurtlarini ko‘rgan, lekin Vatanini hech narsaga almashmaydi.',
        table: {
          head: ['Qiyos', 'Ma’nosi'],
          rows: [
            ['Rim va Vatanning bedapoyasi', 'Mashhur shahar ham ona yurt dalasiga teng emas'],
            ['Parij restoranlari va o‘zbek tandiri', 'Hashamat oddiy, qadrdon narsaning o‘rnini bosmaydi'],
            ['Arab ohusi va Baxmal qo‘zisi', 'O‘zimizniki azizroq'],
            ['Uch kunda sog‘inish', 'Sayohatlar chala qoladi — Vatan sog‘inchi kuchli'],
          ],
        },
        rule: 'Yakuniy fikr: Vatanni bilganlarga ta’zim, bilmaganlarga rahm — Vatan qadri qalb bilan anglanadi.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Badiiy vositalar',
        list: [
          'Murojaat — Vatanga «ota makon», «onajon o‘lka» deb.',
          'Jonlantirish — tog‘lar ortimdan ergashib yuradi, «boshni tik tut» deydi.',
          'Qiyos va tazod — Rim, Parij bilan oddiy qishloq manzaralari.',
          'Mubolag‘a — uch kunda sog‘inish, sensiz bir on qolsam vahmim keladi.',
        ],
      },
      {
        title: 'Muhokama',
        list: [
          'She’rda milliy ruhga xos qanday xususiyatlarni kuzatdingiz?',
          'Lirik qahramon nega bedapoya va tandirni Rim va Parijga almashmaydi?',
          'Vatan tuprog‘iga yaqinlikni qanday izohlaysiz?',
          'Uzoq safarda Vatanni sog‘inganmisiz? Ko‘nglingizdan nimalar o‘tgan?',
          'Uyga vazifa: «O‘zbekiston» she’rini yod oling.',
        ],
      },
    ],
    pairs: [
      ['Muhammad Yusuf', 'Xalqona shoir'],
      ['Marhamat', 'Shoir tug‘ilgan tuman'],
      ['«Tanish teraklar»', 'Ilk kitobi'],
      ['Tursunxon ena', 'Shoirning buvisi'],
      ['Bedapoya', 'Rimga almashtirilmaydigan dala'],
      ['Tandir', 'Parij restoranidan aziz'],
      ['Baxmal qo‘zisi', 'Arab ohusidan azizroq'],
    ],
    quiz: [
      { q: 'Muhammad Yusuf qayerda tug‘ilgan?', options: ['Andijon, Marhamat', 'Jizzax', 'Boysun', 'Namangan'], answer: 0 },
      { q: 'Shoirning ilk kitobi?', options: ['«Tanish teraklar»', '«Istar ko‘ngil»', '«Yurak»', '«Dinamo»'], answer: 0 },
      { q: 'Shoir ijodni nimaga o‘xshatgan?', options: ['ichidagi qushlarga', 'daryoga', 'olovga', 'tog‘ga'], answer: 0 },
      { q: 'Qahramon Vatan bedapoyasini qaysi shaharga almashmaydi?', options: ['Rim', 'London', 'Moskva', 'Qohira'], answer: 0 },
      { q: 'Parij restoranlarini nimaga almashmaydi?', options: ['tandirga', 'choyxonaga', 'bozorga', 'bog‘ga'], answer: 0 },
      { q: 'Qahramon necha kunda Vatanni sog‘inadi?', options: ['uch', 'o‘n', 'qirq', 'bir yil'], answer: 0 },
      { q: 'Shoir qachon vafot etgan?', options: ['2001', '1954', '1991', '2010'], answer: 0 },
    ],
    sort: {
      categories: ['Vatan timsoli', 'Begona yurt timsoli'],
      items: [
        { text: 'bedapoya', cat: 0 }, { text: 'Rim', cat: 1 },
        { text: 'tandir', cat: 0 }, { text: 'Parij restorani', cat: 1 },
        { text: 'Baxmal qo‘zisi', cat: 0 }, { text: 'arab ohusi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Muhammad Yusuf she’riyatining xususiyatlari?', a: 'Sodda va ravon til, xalqona ohang, oddiy inson dardi, Vatanga mehr.' },
      { q: 'Nega qahramon tandirni Parij restoraniga almashmaydi?', a: 'Tandir — Vatan, ona, bolalik xotirasi; uning qadri hashamatdan ustun.' },
      { q: '«Tog‘laring ortimdan ergashib yurar» qanday vosita?', a: 'Jonlantirish — Vatan har yerda qahramonga madad beradi.' },
      { q: '«Seni bilmaslarga rahmim keladi» fikrini izohlang.', a: 'Vatan qadrini anglamagan inson eng katta boylikdan bexabar.' },
    ],
    odd: [
      { items: ['Rim', 'Parij', 'arab yurti', 'Baxmal'], answer: 3, why: 'Baxmal — o‘zbek yurti; qolganlari she’rdagi begona yurtlar.' },
      { items: ['«Tanish teraklar»', '«Erka kiyik»', '«Ishq kemasi»', '«Istar ko‘ngil»'], answer: 3, why: '«Istar ko‘ngil» — To‘ra Sulaymon kitobi.' },
      { items: ['murojaat', 'jonlantirish', 'qiyos', 'remarka'], answer: 3, why: 'Remarka — drama atamasi.' },
    ],
    debate: [
      { claim: 'Vatanni sevish uchun boshqa yurtlarni ko‘rish kerak.', pro: 'Qiyoslagandagina Vatan qadri anglanadi — she’rdagidek.', con: 'Vatan mehri tug‘ma, uni qiyoslashga hojat yo‘q.' },
      { claim: 'Chet elda yashab ham Vatanga xizmat qilish mumkin.', pro: 'Bilim va tajriba orttirib, qaytib foyda keltirish mumkin.', con: 'She’rdagidek, Vatandan uzoqda qalb tinch bo‘lmaydi.' },
    ],
    creative: [
      { task: 'Vataningizdagi bitta oddiy narsani tanlang va «uni ... ga almashmayman» deb sababini ayting.', time: 60 },
      { task: 'O‘z qishlog‘ingiz yoki mahallangiz haqida 2 misralik she’r yozing.', time: 120 },
      { task: 'Muhammad Yusuf kabi ijodni bir narsaga o‘xshating: «Ijod — ... kabi».', time: 60 },
    ],
  },

  /* ===================== 61 ===================== */
  {
    id: 'adab-myusuf-2',
    source: 'IV chorak • 61-dars • 222–223, 228-betlar',
    title: 'Muhammad Yusuf. «Sevgi bu...» she’ri',
    short: 'Sevgi — kechirish va o‘zini anglash; «Biz baxtli bo‘lamiz» bilan qiyos',
    lesson: [
      {
        title: '«Sevgi bu...» — g‘oya',
        video: AD8_MEDIA.myusuf,
        text: 'She’r matnini darslikning 222-betidan ifodali o‘qing. Lirik qahramon sevgining mohiyati haqida falsafiy o‘ylaydi.',
        rule: 'Shoirning ikki ta’rifi: sevmoq — kechirmoq; sevmoq — o‘zingni anglamoq. Kimnidir sevishdan oldin inson o‘zini sevishi, anglashi kerak.',
        ruleLabel: 'Asosiy fikr',
      },
      {
        title: 'She’r tahlili',
        table: {
          head: ['Band', 'Mazmuni'],
          rows: [
            ['1', 'Sevgi — kechirish; bahor faslida sodiq hamdam bo‘lishga chaqiriq'],
            ['2', 'G‘iybatlarni eshitgan qahramon gumonlarini «beor do‘st»dek ko‘mib tashlaydi'],
            ['3', 'Tanho tunlar, ko‘z yoshlar — va avval o‘zini sevib qolish'],
            ['4', 'Sevgi — o‘zini anglash; sadoqatli yor bo‘lishga da’vat'],
            ['5', 'Sevgi — har kun yorni ko‘rish baxti, uning oddiy belgilarini ham sevish'],
          ],
        },
      },
      {
        title: 'Badiiy vositalar',
        list: [
          'Ta’rif-takror — «Sevmoq bu...» qolipi ikki marta qaytadi (takrir).',
          'O‘xshatish — gumonlar beor do‘stga o‘xshatiladi.',
          'Tabiat tasviri — yalpiz gullagan, rayhonga ko‘milgan bahor.',
          'Samimiy detallar — oddiy, nomukammal belgilarni ham sevish.',
        ],
        note: 'Shoir ideal go‘zallikni emas, yorning oddiy, haqiqiy qiyofasini sevadi — sevgi tashqi ko‘rinishdan ustun.',
      },
      {
        title: '«Biz baxtli bo‘lamiz»',
        text: 'Bu she’rda lirik qahramon g‘iybat va tuhmatlarga qaramay baxtli bo‘lishga ishonadi: Xudo xohlamasa, uchrashmasdik. U yorini yorug‘ olamda yagona deb biladi va unga sabrli bo‘lishni maslahat beradi.',
      },
      {
        title: 'Ikki she’r qiyosi (kichik tadqiqot)',
        table: {
          head: ['Jihat', '«Sevgi bu...»', '«Biz baxtli bo‘lamiz»'],
          rows: [
            ['Kayfiyat', 'O‘ychan, falsafiy', 'Ishonchli, quvnoq, da’vatkor'],
            ['Sevgi tushunchasi', 'Kechirish va o‘zini anglash', 'Taqdir in’omi, baxtga ishonch'],
            ['G‘iybatga munosabat', 'Gumonlarni ko‘mib tashlaydi', 'G‘iybatga chidashga chaqiradi'],
            ['Umumiy', 'Samimiylik, sodda til, sadoqat', 'Samimiylik, sodda til, sadoqat'],
          ],
        },
      },
      {
        title: 'Muhokama',
        list: [
          'Shoir sevgi va kechirim o‘rtasida qanday bog‘liqlik ko‘rsatadi?',
          '«Sevmoq — o‘zingni anglamoq» misrasi qanday falsafiy fikrni ifodalaydi?',
          'Gumonlarni nima uchun «beor do‘st»ga o‘xshatish mumkin?',
          'Yalpiz gullagan bahor tasviri ko‘z oldingizda qanday manzara uyg‘otadi?',
        ],
      },
    ],
    pairs: [
      ['Sevmoq', 'Kechirmoq (she’rdagi ta’rif)'],
      ['O‘zini anglash', 'Sevgining ikkinchi ta’rifi'],
      ['Beor do‘st', 'Gumonlarga o‘xshatish'],
      ['Yalpiz', 'Bahor tasviridagi o‘simlik'],
      ['G‘iybat', 'Qahramon eshitgan mish-mish'],
      ['«Biz baxtli bo‘lamiz»', 'Qiyoslanadigan she’r'],
    ],
    quiz: [
      { q: 'She’rga ko‘ra sevmoq — bu...', options: ['kechirmoq', 'unutmoq', 'qasos', 'talab'], answer: 0 },
      { q: 'Qahramon gumonlarini nimaga o‘xshatadi?', options: ['beor do‘stga', 'dushmanga', 'bulutga', 'tikanga'], answer: 0 },
      { q: 'Qahramon yorini sevishdan oldin kimni sevadi?', options: ['o‘zini', 'onasini', 'Vatanni', 'do‘stini'], answer: 0 },
      { q: '«Sevmoq bu...» qolipining takrorlanishi?', options: ['takrir', 'talmeh', 'tazod', 'irsoli masal'], answer: 0 },
      { q: '«Biz baxtli bo‘lamiz»da qahramon nimaga chidashni maslahat beradi?', options: ['g‘iybat va tuhmatga', 'sovuqqa', 'ochlikka', 'safarga'], answer: 0 },
      { q: '«Sevgi bu...» she’rining kayfiyati?', options: ['o‘ychan, falsafiy', 'kulgili', 'g‘azabli', 'tantanali'], answer: 0 },
    ],
    sort: {
      categories: ['«Sevgi bu...»', '«Biz baxtli bo‘lamiz»'],
      items: [
        { text: 'sevmoq — kechirmoq', cat: 0 }, { text: 'Xudo xohlamasa uchrashmasdik', cat: 1 },
        { text: 'gumonlarni ko‘mish', cat: 0 }, { text: 'sen bittasan yorug‘ olamda', cat: 1 },
        { text: 'o‘zini sevib qolish', cat: 0 }, { text: 'g‘iybatlarga chida', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega sevgi kechirish bilan bog‘liq?', a: 'Kechira olmagan inson chin sevolmaydi; sevgi xatolarni ko‘tara olishdir.' },
      { q: '«O‘zini anglash» nima uchun sevgining sharti?', a: 'O‘zini bilmagan, sevmagan odam boshqani ham to‘g‘ri sevolmaydi.' },
      { q: 'Ikki she’rning umumiy jihati nima?', a: 'Samimiylik, sodda til, sadoqat va g‘iybatga qarshi turish.' },
      { q: 'Shoir yorning qanday belgilarini sevadi?', a: 'Oddiy, nomukammal belgilarini ham — sevgi tashqi ko‘rinishdan ustun.' },
    ],
    odd: [
      { items: ['kechirim', 'sadoqat', 'o‘zini anglash', 'gumon'], answer: 3, why: 'Gumonni qahramon ko‘mib tashlaydi; qolganlari sevgi mohiyati.' },
      { items: ['yalpiz', 'rayhon', 'gul', 'tikan'], answer: 3, why: 'Qolganlari she’rdagi bahor timsollari.' },
      { items: ['«Sevgi bu...»', '«Biz baxtli bo‘lamiz»', '«O‘zbekiston»', '«Tavallo»'], answer: 3, why: '«Tavallo» — To‘ra Sulaymon she’ri.' },
    ],
    debate: [
      { claim: 'Sevgi — avvalo kechira olish.', pro: 'Har kim xato qiladi; kechirmasdan munosabat yashamaydi.', con: 'Ba’zi xatolar (xiyonat) kechirilmasligi kerak.' },
      { claim: 'Boshqani sevish uchun avval o‘zini sevish kerak.', pro: 'O‘zini hurmat qilmagan odam boshqani ham hurmat qilolmaydi.', con: 'Bu xudbinlikka olib kelishi mumkin.' },
    ],
    creative: [
      { task: '«Do‘stlik bu...» deb boshlanadigan 2 ta ta’rif o‘ylab toping.', time: 60 },
      { task: 'G‘iybatni bir narsaga o‘xshating va nega shunday deganingizni tushuntiring.', time: 60 },
      { task: 'Ikki she’r kayfiyatini ikki rangda ifodalang va sababini ayting.', time: 90 },
    ],
  },

  /* ===================== 62 ===================== */
  {
    id: 'adab-myusuf-3',
    source: 'IV chorak • 62-dars • 224–227-betlar',
    title: 'Muhammad Yusuf. «Lolaqizg‘aldoq» she’ri',
    short: 'Vidolashuv she’ri: lola, qushlar va so‘nggi vasiyat',
    lesson: [
      {
        title: 'She’r haqida',
        text: 'She’r shoir Shavkat Rahmon xotirasiga bag‘ishlangan. Matnni darslikning 224–227-betlaridan ifodali o‘qing. Lirik qahramon xasta, umri so‘nggi kunlarida yaqinlari bilan vidolashadi.',
        rule: 'Har band «Lola, lolajonim, Lolaqizg‘aldoq» naqaroti bilan tugaydi. Lola — mehribon yor, hayot va xotira timsoli.',
        ruleLabel: 'Asosiy obraz',
      },
      {
        title: 'Bandlar mazmuni',
        table: {
          head: ['Qism', 'Mazmuni'],
          rows: [
            ['Boshlanish', 'Mendan nima qoladi: bir necha misra she’r, kitoblar, bir uyum tuproq'],
            ['Yorga nasihat', 'Men ketsam, yomondan yiroq bo‘l; yomon kun o‘tadi, yomon odam yaxshi bo‘lmaydi'],
            ['Qushlar', 'Ko‘kda qaytayotgan qushlar xasta shoirga vido aytadi'],
            ['Armon', 'Bitta qizini ham uzatolmagani; ammo kelajakda bu hovli to‘ylarga to‘lishiga ishonch'],
            ['Hayot falsafasi', 'Kimga qasr yetmaydi, kimga mol-dunyo — menga esa havo yetmaydi'],
            ['Vasiyat', 'Nomard kimsalarga ishing tushmasin; ishing tushsa, yaqin do‘stimga bor'],
          ],
        },
      },
      {
        title: 'Obrazlar ma’nosi',
        table: {
          head: ['Obraz', 'Ma’nosi'],
          rows: [
            ['Lolaqizg‘aldoq', 'Yor, hayot go‘zalligi, sevgining xotira bayrog‘i'],
            ['Ohu', 'Nozik, himoyaga muhtoj yor'],
            ['Qaytayotgan qushlar', 'Umrning o‘tishi, vidolashuv'],
            ['Kelin ko‘ylagi', 'Oppoq ruh, kelajak baxtiga ishonch'],
          ],
        },
        note: 'Lola bir kun ochilib, bir kun so‘ladi — bu inson umri haqidagi o‘y.',
      },
      {
        title: 'She’rning o‘ziga xosligi',
        list: [
          'Fojiaviy mavzu — o‘lim yaqinligi — sokin, mehrli ohangda aytiladi.',
          'Qahramon o‘zi uchun emas, qoladiganlar uchun qayg‘uradi.',
          'Umid bilan tugaydi: qizlari eng baxtli bo‘ladi.',
          'Sodda so‘zlarda chuqur hayot falsafasi.',
        ],
        rule: 'Qadriyatlar: mol-dunyo emas, she’r, kitob va yaxshi nom qoladi; yaxshi odamga tayan, nomarddan yiroq bo‘l.',
        ruleLabel: 'G‘oya',
      },
      {
        title: 'Muhokama',
        list: [
          'She’rda lolaqizg‘aldoq va lirik qahramon tuyg‘ulari o‘rtasida qanday uyg‘unlik bor?',
          'Yorga «yomondan yiroq bo‘l» degan nasihatda qanday mehr va ogohlantirish bor?',
          'Lola, ohu va qushlar obrazlari qanday kechinmalarni ifodalaydi?',
          'Ijodiy topshiriq: she’rdagi kechinmalarni rasm orqali tasvirlang.',
        ],
      },
    ],
    pairs: [
      ['Lolaqizg‘aldoq', 'Yor va hayot timsoli'],
      ['Shavkat Rahmon', 'She’r bag‘ishlangan shoir'],
      ['Ohu', 'Nozik yor'],
      ['Qushlar', 'Vidolashuv ramzi'],
      ['Kelin ko‘ylagi', 'Oppoq ruh, umid'],
      ['Naqarot', '«Lola, lolajonim»'],
    ],
    quiz: [
      { q: 'She’r kimning xotirasiga bag‘ishlangan?', options: ['Shavkat Rahmon', 'Usmon Nosir', 'Erkin Vohidov', 'Abdulla Oripov'], answer: 0 },
      { q: 'She’r naqaroti?', options: ['Lola, lolajonim, Lolaqizg‘aldoq', 'Bahor, ketma', 'Onam yig‘laydir', 'Sevgi bu...'], answer: 0 },
      { q: 'Qahramondan nima qoladi?', options: ['she’r, kitoblar, tuproq', 'saroy', 'boylik', 'qo‘shin'], answer: 0 },
      { q: 'Qahramonga nima yetmaydi?', options: ['havo', 'pul', 'qasr', 'non'], answer: 0 },
      { q: 'Qushlar nima qilmoqda?', options: ['qaytib ketmoqda', 'in qurmoqda', 'sayramoqda', 'ovlanmoqda'], answer: 0 },
      { q: 'Qahramon nimaga ishonadi?', options: ['qizlari baxtli bo‘lishiga', 'boyib ketishiga', 'mashhur bo‘lishiga', 'safar qilishiga'], answer: 0 },
    ],
    sort: {
      categories: ['Armon', 'Umid'],
      items: [
        { text: 'qizini uzatolmagani', cat: 0 }, { text: 'hovli to‘ylarga to‘ladi', cat: 1 },
        { text: 'ayvondan qushlarni kuzatolmagani', cat: 0 }, { text: 'qizlarim eng baxtli bo‘ladi', cat: 1 },
        { text: 'havo yetmasligi', cat: 0 }, { text: 'kelin ko‘ylagi ruhimdek oppoq', cat: 1 },
      ],
    },
    qa: [
      { q: 'She’rning asosiy kayfiyati qanday?', a: 'Mahzun, ammo mehrli va umidli vidolashuv.' },
      { q: '«Yomon kun yaxshi bo‘ladi, yomon odam yaxshi bo‘lmaydi» fikrini izohlang.', a: 'Qiyinchiliklar o‘tkinchi, ammo yomon fe’lli odamdan ehtiyot bo‘lish kerak.' },
      { q: 'Lola obrazi nimani ifodalaydi?', a: 'Yorni, hayot go‘zalligini, bir kun ochilib bir kun so‘ladigan umrni.' },
      { q: 'Qahramon o‘limidan oldin kim haqida qayg‘uradi?', a: 'Yori, qizlari va qoladiganlar haqida.' },
    ],
    odd: [
      { items: ['lola', 'ohu', 'qushlar', 'durbin'], answer: 3, why: 'Durbin «Oq kema»da.' },
      { items: ['she’r', 'kitob', 'tuproq', 'qasr'], answer: 3, why: 'Qasr qahramondan qoladigan narsalar qatorida yo‘q.' },
      { items: ['«Lolaqizg‘aldoq»', '«Sevgi bu...»', '«O‘zbekiston»', '«Yana she’rimga»'], answer: 3, why: '«Yana she’rimga» — Usmon Nosir soneti.' },
    ],
    debate: [
      { claim: 'Insondan mol-dunyo emas, yaxshi nom va ijod qoladi.', pro: 'Boylik tarqab ketadi, yaxshi ish va so‘z asrlar yashaydi.', con: 'Farzandlarga moddiy ta’minot ham muhim.' },
      { claim: 'Og‘ir mavzularni (vidolashuv) maktabda o‘rganish kerak.', pro: 'Hayotni chuqur anglashga, mehrli bo‘lishga o‘rgatadi.', con: 'O‘quvchilarni g‘amgin qiladi.' },
    ],
    creative: [
      { task: 'Lolaqizg‘aldoq manzarasini 3 rang bilan doskaga chizing va kayfiyatini tushuntiring.', time: 120 },
      { task: '«Mendan nima qoladi?» savoliga o‘z javobingizni 2 gapda ayting.', time: 60 },
      { task: 'Yaqin insoningizga bir jumlalik minnatdorlik xati yozing.', time: 60 },
    ],
  },

  /* ===================== 63 ===================== */
  {
    id: 'adab-shubxa-1',
    source: 'IV chorak • 63-dars • 229–232-betlar',
    title: 'Robindranat Thakur. «Shubxa» hikoyasi',
    short: 'Buyuk hind yozuvchisi, tilsiz qiz va ko‘z tili',
    lesson: [
      {
        title: 'Robindranat Thakur (1861–1941)',
        text: 'Hindistonlik buyuk yozuvchi, shoir va jamoat arbobi, Nobel mukofoti laureati. 1861-yili Kalkuttada 14 farzandli oilaning kenjasi bo‘lib tug‘ilgan.',
        list: [
          '8 yoshidan she’r yoza boshlagan; ilk to‘plami — «Oqshom qo‘shiqlari» (1882).',
          'Asosan bengal tilida ijod qilgan.',
          '«Gitanjali» to‘plami uchun 1913-yilda Nobel mukofotini olgan.',
          'Mukofot puliga bolalar uchun bepul maktab ochgan, keyin u universitetga aylangan.',
          'Uning qo‘shiqlari Hindiston va Bangladesh madhiyalariga aylangan.',
        ],
        note: 'Cho‘lpon 1925-yilda Thakur haqida: Himolaya kabi ulug‘ zot haqida hech narsa yoza olmay qaltiradim, deb yozgan.',
      },
      {
        title: 'Stereotip nima?',
        rule: 'Stereotip — bir xil qolipdagi, oldindan shakllangan, ko‘pincha asoslanmagan qarash. «Shubxa» hikoyasi jamiyat stereotiplarining inson taqdiriga ta’sirini ko‘rsatadi.',
        ruleLabel: 'Kalit tushuncha',
      },
      {
        title: 'Shubxa kim?',
        text: 'Qizning to‘liq ismi Shubxashini — «shirin zabon». Uning opalari Shukeshini (zulfizar) va Shuxashini (xushtabassum). Otasi ohangdoshlik uchun shunday nom qo‘ygan, ammo qiz soqov bo‘lib chiqqan.',
        list: [
          'Odamlar gapirolmaganda his-tuyg‘u ham bo‘lmaydi deb, uning taqdiri haqida o‘z oldida gapirishadi.',
          'Qiz o‘zini oilaga la’nat deb his qiladi va yolg‘izlikka intiladi.',
          'Otasi Banikontxa uni hammadan ko‘proq yaxshi ko‘radi, onasi esa nomus qiladi.',
        ],
        rule: 'Ism bilan taqdir o‘rtasidagi zid — kinoya: «shirin zabon» tildan mahrum.',
        ruleLabel: 'Kinoya',
      },
      {
        title: 'Ko‘z tili',
        text: 'Shubxaning qora, shahlo ko‘zlari va titroq lablari so‘zga muhtoj emas: ular yurakning o‘zini ifoda etadi. Ko‘z tilining kuchi cheksiz — dengizdek chuqur, osmondek tiniq.',
        note: 'Soqovlarda tabiatdagidek tanholikning salobati bor — bolalar undan hayiqib, o‘ynashmaydi.',
      },
      {
        title: 'Tabiat va do‘stlar',
        table: {
          head: ['Do‘st', 'Munosabat'],
          rows: [
            ['Daryo', 'Qiz ishini bitirib, darhol daryo bo‘yiga boradi — tabiat uning tili'],
            ['Shorboshi va Panguli (sigirlar)', 'Qizning qadam tovushidan taniydi, uni so‘zsiz tushunadi, yupatadi'],
            ['Echki va mushuk', 'Unga mehribon'],
            ['Protap', 'Yagona inson do‘sti, baliqchi yalqov yigit'],
          ],
        },
        rule: 'Yozuvchi qiz qalbi va tabiatni parallel tasvirlaydi: odamlar tushunmagan qizni tabiat va jonivorlar tushunadi.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'Muhokama',
        list: [
          'Nega Shubxashini o‘z musibatidan qattiq iztirob chekardi?',
          'Onasi unga nega ro‘yixushlik bermasdi?',
          'Yozuvchi qiz qalbi va tabiatni nega yonma-yon tasvirlaydi?',
          'Nega sigirlar Shorboshi va Panguliga urg‘u berilgan?',
        ],
      },
    ],
    pairs: [
      ['Thakur', 'Nobel mukofoti laureati'],
      ['«Gitanjali»', 'Nobel olgan to‘plam'],
      ['Shubxashini', '«Shirin zabon»'],
      ['Banikontxa', 'Shubxaning otasi'],
      ['Shorboshi va Panguli', 'Shubxaning sigirlari'],
      ['Stereotip', 'Oldindan shakllangan asossiz qarash'],
      ['Kalkutta', 'Thakur tug‘ilgan shahar'],
      ['Chondipur', 'Shubxa yashagan qishloq'],
    ],
    quiz: [
      { q: 'Thakur qaysi mamlakat yozuvchisi?', options: ['Hindiston', 'Pokiston', 'Eron', 'Xitoy'], answer: 0 },
      { q: 'Thakur Nobel mukofotini qaysi asari uchun olgan?', options: ['«Gitanjali»', '«Shubxa»', '«Oqshom qo‘shiqlari»', '«Donishmand Roja»'], answer: 0 },
      { q: '«Shubxashini» ismining ma’nosi?', options: ['shirin zabon', 'zulfizar', 'xushtabassum', 'ko‘zi shahlo'], answer: 0 },
      { q: 'Shubxaning qanday nuqsoni bor?', options: ['soqov', 'ko‘r', 'kar', 'cho‘loq'], answer: 0 },
      { q: 'Shubxani kim hammadan ko‘proq yaxshi ko‘radi?', options: ['otasi', 'onasi', 'opalari', 'qo‘shnilar'], answer: 0 },
      { q: 'Shubxaning sigirlari?', options: ['Shorboshi va Panguli', 'Bo‘riboy va Olapar', 'Jiyron va G‘irko‘k', 'Mushuk va echki'], answer: 0 },
      { q: 'Thakur mukofot puliga nima qildi?', options: ['bepul maktab ochdi', 'saroy qurdi', 'sayohat qildi', 'kitob nashr qildi'], answer: 0 },
    ],
    sort: {
      categories: ['Shubxani tushunadi', 'Shubxani tushunmaydi'],
      items: [
        { text: 'sigirlar', cat: 0 }, { text: 'bolalar', cat: 1 },
        { text: 'daryo va tabiat', cat: 0 }, { text: 'qo‘shnilar', cat: 1 },
        { text: 'otasi', cat: 0 }, { text: 'onasi (nomus qiladi)', cat: 1 },
      ],
    },
    qa: [
      { q: 'Hikoyadagi asosiy stereotip nima?', a: 'Gapira olmagan odamda his-tuyg‘u ham yo‘q degan qarash.' },
      { q: 'Ism va taqdir o‘rtasidagi kinoya nimada?', a: '«Shirin zabon» ismli qiz tildan mahrum.' },
      { q: 'Nega qiz daryo bo‘yiga boradi?', a: 'Tabiat uni tushunadi, unga malham bo‘ladi, u bilan «suhbat quradi».' },
      { q: 'Jonivorlar Shubxaga qanday munosabatda?', a: 'Uni so‘zsiz tushunadi, dardini sezib, yupatadi.' },
    ],
    sequences: [
      {
        title: 'Hikoya boshlanishini tartiblang',
        items: [
          'Qizga Shubxashini deb nom qo‘yishadi',
          'Uning soqov ekani ma’lum bo‘ladi',
          'Opalari erga beriladi',
          'Odamlar uning taqdiri haqida o‘z oldida gapirishadi',
          'Qiz yolg‘izlikka va tabiatga intiladi',
        ],
      },
    ],
    odd: [
      { items: ['Shukeshini', 'Shuxashini', 'Shubxashini', 'Sultonbegim'], answer: 3, why: 'Sultonbegim — Jaloliddinning singlisi.' },
      { items: ['«Gitanjali»', '«Oqshom qo‘shiqlari»', '«Tonggi qo‘shiqlar»', '«Chol va dengiz»'], answer: 3, why: '«Chol va dengiz» — Heminguey asari.' },
      { items: ['daryo', 'sigirlar', 'mushuk', 'kuyov'], answer: 3, why: 'Kuyov Shubxani tushunmagan; qolganlari uning do‘stlari.' },
    ],
    debate: [
      { claim: 'Shubxaning onasi aybdor emas — jamiyat uni shunday qilgan.', pro: 'U odamlar gapidan, nomusdan qo‘rqqan.', con: 'Ona farzandini har holatda qo‘llashi kerak edi.' },
      { claim: 'Ko‘z tili so‘zdan kuchliroq.', pro: 'Ko‘z yurakni yolg‘onsiz ifodalaydi.', con: 'Murakkab fikrni faqat so‘z bilan aniq yetkazish mumkin.' },
    ],
    creative: [
      { task: 'Bir tuyg‘uni (quvonch, xafagarchilik) faqat ko‘z va yuz ifodasi bilan ko‘rsating — sinf topsin.', time: 60 },
      { task: 'Shubxa daryoga dardini «aytsa», nima degan bo‘lardi? 2 gap.', time: 90 },
      { task: 'Ismingizning ma’nosini ayting va u sizga mos keladimi?', time: 60 },
    ],
  },

  /* ===================== 64 ===================== */
  {
    id: 'adab-shubxa-2',
    source: 'IV chorak • 64-dars • 232–235-betlar',
    title: '«Shubxa» hikoyasi matni ustida ishlash',
    short: 'Protap, Kalkuttaga safar, to‘y va jamiyatning shafqatsizligi',
    lesson: [
      {
        title: 'Protap',
        text: 'Gonshayning kichik o‘g‘li Protap — yalqov yigit, ota-onasi unga hunar o‘rgatolmay, o‘z holiga qo‘yishgan. Uning asosiy mashg‘uloti — qarmoq bilan baliq ovlash.',
        list: [
          'Baliq ovida tilsiz sherikdan yaxshisi yo‘q — shuning uchun Shubxaning qadriga yetadi.',
          'U qizni yaqinlik bilan «Shu» deb chaqiradi.',
          'Shubxa unga betel tayyorlab beradi.',
        ],
      },
      {
        title: 'Shubxaning orzusi',
        text: 'Shubxa Protap uchun biror ajoyib ish qilishni, uni hayratga solishni orzu qiladi. U suv parisi bo‘lsa, ilonlar shohining tojidan qimmatbaho tosh olib kelardi, deb xayol suradi.',
        rule: 'Qiz yer yuzida ortiqcha emasligini isbotlamoqchi — bu uning eng chuqur dardi.',
        ruleLabel: 'Ruhiy holat',
      },
      {
        title: 'Balog‘at va oydin tun',
        text: 'Shubxa balog‘atga yetadi, qalbida yangi tuyg‘ular paydo bo‘ladi. Bir oydin kechada u tashqariga chiqadi: o‘ziday yolg‘iz to‘lin oy uxlayotgan yerga boqib turadi.',
        note: 'Peyzaj: to‘lin oy qizning yolg‘izligiga parallel qo‘yilgan.',
      },
      {
        title: 'Qo‘shnilar g‘iybati va safar',
        list: [
          'Hasadgo‘y qo‘shnilar Banikontxa qizini erga berolmaydi deb g‘iybat qiladi.',
          'Ota-ona qizni Kalkuttaga olib borishga qaror qiladi.',
          'Protap kulib: «Senga er topishibdi, bizni esdan chiqarma» deydi.',
          'Shubxa unga o‘q yegan kiyikdek qaraydi: «Men senga nima yomonlik qildim?»',
          'U otasining oyog‘iga yiqilib yig‘laydi, ota ham ko‘z yoshini to‘xtatolmaydi.',
        ],
      },
      {
        title: 'Vidolashuv',
        text: 'Ketish oldidan Shubxa molxonaga kirib, sigirlar bilan xayrlashadi. Oydin kechada daryo bo‘yidagi ko‘katlar ustiga o‘zini tashlab, ona yerga iltijo qiladi: meni qo‘yib yuborma!',
        rule: 'Kulminatsiya tabiat bilan vidolashuvda: qizning yagona «tili» — tabiat endi undan ajralmoqda.',
        ruleLabel: 'Tahlil',
      },
      {
        title: 'To‘y va fojia',
        list: [
          'Kalkuttada onasi qizni yasantiradi — uning tabiiy chiroyini barbod qiladi.',
          'Kuyov qizning ko‘z yoshlarini ota-onadan ayriliq dardi deb o‘ylaydi: «ko‘z yoshi qizning qadrini oshiradi».',
          'To‘y bo‘ladi; ota-ona «beobro‘lik xavfidan qutulgani»dan yengil tortadi.',
          'Bir haftada kelinning soqov ekani bilinadi. Qiz hech kimni aldamagan — ko‘zlari hamma haqiqatni aytib turardi.',
          'Kuyov bu safar «quloqlarini ham ishga solib», boshqa — tili bor qizga uylanadi.',
        ],
        note: 'Hikoyani To‘xtasin Jalolov tarjima qilgan.',
      },
    ],
    pairs: [
      ['Protap', 'Shubxaning yagona inson do‘sti'],
      ['Gonshay', 'Protapning otasi'],
      ['«Shu»', 'Protapning Shubxaga murojaati'],
      ['Betel', 'Chaynaladigan barg'],
      ['Kalkutta', 'Kuyov topilgan shahar'],
      ['To‘xtasin Jalolov', 'Tarjimon'],
      ['O‘q yegan kiyik', 'Shubxaning nigohiga o‘xshatish'],
    ],
    quiz: [
      { q: 'Protapning asosiy mashg‘uloti?', options: ['baliq ovlash', 'dehqonchilik', 'savdo', 'o‘qish'], answer: 0 },
      { q: 'Protap Shubxani qanday chaqiradi?', options: ['Shu', 'Shubxa', 'singlim', 'soqov'], answer: 0 },
      { q: 'Shubxa nima bo‘lishni orzu qiladi?', options: ['suv parisi', 'malika', 'qush', 'baliqchi'], answer: 0 },
      { q: 'Oila qayerga boradi?', options: ['Kalkuttaga', 'Dehliga', 'Bombeyga', 'Londonga'], answer: 0 },
      { q: 'Shubxa ketish oldidan kim bilan xayrlashadi?', options: ['sigirlar va daryo bilan', 'opalari bilan', 'Protap bilan quchoqlashib', 'qo‘shnilar bilan'], answer: 0 },
      { q: 'Kuyov qizning ko‘z yoshlarini nima deb o‘ylaydi?', options: ['ota-onadan ayriliq dardi', 'kasallik', 'quvonch', 'g‘azab'], answer: 0 },
      { q: 'Kuyov oxirida nima qiladi?', options: ['boshqa qizga uylanadi', 'Shubxani tushunadi', 'qishloqqa ko‘chadi', 'kechirim so‘raydi'], answer: 0 },
    ],
    sort: {
      categories: ['Shubxaning tuyg‘usi', 'Atrofdagilarning munosabati'],
      items: [
        { text: 'Protapni hayratga solish orzusi', cat: 0 }, { text: 'qo‘shnilar g‘iybati', cat: 1 },
        { text: 'ona yerga iltijo', cat: 0 }, { text: 'onaning koyishi', cat: 1 },
        { text: 'o‘q yegan kiyikdek nigoh', cat: 0 }, { text: 'kuyovning befarqligi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Protap faqat baliq ovi uchun do‘st edimi?', a: 'Qisman: tilsiz sherik qulay edi, lekin u qizga yaqinlik bilan «Shu» deb murojaat qilgan.' },
      { q: 'Protapning «er topishibdi» degan gapi Shubxaga qanday ta’sir qildi?', a: 'U o‘q yegan kiyikdek qattiq iztirob chekdi, do‘sti uni tushunmaganidan ozor chekdi.' },
      { q: 'Kuyovning munosabatini qanday baholaysiz?', a: 'Yuzaki, befarq: qizni tushunmadi, faqat ko‘rinishga qaradi va oson tashlab ketdi.' },
      { q: 'Shubxa fojiasining sabablari nimada?', a: 'Jamiyat stereotiplari, ota-onaning nomusdan qo‘rqishi, odamlarning befarqligi.' },
    ],
    sequences: [
      {
        title: 'Voqealarni tartib bilan joylang',
        items: [
          'Shubxa Protap bilan daryo bo‘yida do‘stlashadi',
          'Qo‘shnilar g‘iybat qila boshlaydi',
          'Protap qizga er topilganini aytadi',
          'Shubxa sigirlar va daryo bilan xayrlashadi',
          'Kalkuttada to‘y bo‘ladi',
          'Kuyov boshqa qizga uylanadi',
        ],
      },
    ],
    odd: [
      { items: ['Protap', 'Banikontxa', 'Gonshay', 'Botir cho‘pon'], answer: 3, why: 'Botir cho‘pon — «O‘zbeklar» hikoyasidan.' },
      { items: ['qarmoq', 'betel', 'tamarind', 'tumor'], answer: 3, why: 'Tumor «Jaloliddin Manguberdi»da.' },
      { items: ['g‘iybat', 'stereotip', 'befarqlik', 'mehr'], answer: 3, why: 'Mehr — Shubxa fojiasi sababi emas.' },
    ],
    debate: [
      { claim: 'Shubxaning ota-onasi to‘g‘ri yo‘l tutdi.', pro: 'Qizining kelajagini ta’minlashga harakat qildi.', con: 'Haqiqatni yashirib, qizni baxtsizlikka mahkum qildi.' },
      { claim: 'Hikoyadagi eng katta aybdor — kuyov.', pro: 'U qizni tushunishga urinmay, tashlab ketdi.', con: 'Haqiqatni yashirgan ota-ona va jamiyat asosiy aybdor.' },
    ],
    creative: [
      { task: 'Shubxaning keyingi taqdiri haqida 3 gaplik kichik hikoya o‘ylab toping.', time: 120 },
      { task: 'Protap Shubxaga «tilsiz» xat yozsa (rasm bilan), unda nima chizilardi?', time: 90 },
      { task: 'Hikoyaga yangi nom qo‘ying va asoslang.', time: 60 },
    ],
  },

  /* ===================== 65 ===================== */
  {
    id: 'adab-peyzaj',
    source: 'IV chorak • 65-dars • 236–237-betlar',
    title: '«Shubxa» hikoyasi tahlili. Nazariy ma’lumot: peyzaj',
    short: 'Stereotiplar va ularning oqibati; peyzaj va uning vazifalari',
    lesson: [
      {
        title: 'Stereotiplar jadvali',
        table: {
          head: ['Hikoyadagi stereotip', 'Bugungi jamiyatdagi ko‘rinishi', 'Oqibati'],
          rows: [
            ['Gapira olmagan odamda tuyg‘u yo‘q', 'Nogironligi bor insonlarni chetga surish', 'Yolg‘izlik, ruhiy iztirob'],
            ['Nuqsonli farzand — oila uchun nomus', 'Farzandning muammosini yashirish', 'Yordam vaqtida berilmaydi'],
            ['Qizni har qanday holda erga berish kerak', 'Odamlar gapidan qo‘rqib qaror qilish', 'Baxtsiz oilalar'],
            ['Kelin tanlashda faqat ko‘rinish muhim', 'Tashqi ko‘rinishga ortiqcha baho berish', 'Insonning ichki dunyosi e’tiborsiz qoladi'],
          ],
        },
      },
      {
        title: 'Ism ma’nosi va hikoya nomi',
        list: [
          'Shubxashini — «shirin zabon»: ism va taqdir ziddiyati, kinoya.',
          'Hikoya bosh qahramon nomi bilan atalgan — u kichik bir qizning butun hayoti haqida.',
          'Topshiriq: hikoyaga muqobil nomlar o‘ylab toping (masalan: «Ko‘z tili», «Tilsiz faryod»).',
        ],
      },
      {
        title: 'Peyzaj nima?',
        rule: 'Peyzaj (fransuzcha paysage — mamlakat, joy) — badiiy adabiyotda tabiat tasviri.',
        ruleLabel: 'Nazariy ma’lumot',
        table: {
          head: ['Vazifasi', 'Izoh'],
          rows: [
            ['1. Qahramon ichki olamini ochish', 'Tabiat orqali xarakter va kechinma ko‘rinadi'],
            ['2. Muallif munosabatini aks ettirish', 'Joy yoki hodisaga muallif qanday qarashini ko‘rsatadi'],
            ['3. G‘oyaviy ta’sirni oshirish', 'Voqealar rivojini tezlatadi yoki sekinlatadi'],
            ['4. Parallel yoki kontrast tasvir', 'Qahramon ruhiyati tabiatga mos yoki zid qo‘yiladi'],
          ],
        },
      },
      {
        title: 'Peyzaj misollari',
        table: {
          head: ['Asar', 'Peyzaj', 'Vazifasi'],
          rows: [
            ['A. Qahhor, «Dahshat»', 'Kuzak shamoli daraxtlarda chiyillaydi, eshik-darchalarga bosh urib uf tortadi', 'Xavotirli kayfiyat yaratadi'],
            ['A. Qahhor, «Dahshat»', 'Ko‘r oydin, qop-qora daraxtlar, pishqirayotgan shamol', 'Unsinning qo‘rquviga parallel'],
            ['Cho‘lpon, «Kuz»', 'Tuproqlar gezaradi, yaproqlar qizarib yonadi, qarg‘alar qag‘illaydi', 'Mustamlaka fojiasi ramzi'],
            ['«Saodat sohili»', 'Ufq quyoshni dafn etdi, bulutlar ko‘ksi qonga to‘ldi', 'Boburning mahzunligiga uyg‘un'],
          ],
        },
      },
      {
        title: '«Shubxa»dagi peyzaj',
        table: {
          head: ['Peyzaj', 'Qiz ruhiyati bilan munosabati'],
          rows: [
            ['Odob saqlab oqadigan himmatli daryo', 'Qizning sokin, kamtar tabiati — parallel'],
            ['Jazirama, unsiz peshin', 'Qizning tilsiz, tanho holati — parallel'],
            ['Yolg‘iz to‘lin oy', 'Qizning yolg‘izligi va uyg‘onayotgan tuyg‘ulari — parallel'],
            ['Shovqinli, rang-barang Kalkutta (sezdiriladi)', 'Qishloq tabiatidan uzilgan qiz — kontrast'],
          ],
        },
      },
      {
        title: 'Topshiriqlar',
        list: [
          '«Shubxa» hikoyasidan peyzaj aks etgan o‘rinlarni toping va ahamiyatini izohlang.',
          'Tabiat qahramon ruhiyatiga parallel yoki zid qo‘yilgan o‘rinlarni dalillang.',
          'O‘rgangan asarlaringizdan eng yoqqan peyzajni tanlang («Oq kema», «Iltijo», «Saodat sohili»).',
        ],
      },
    ],
    pairs: [
      ['Peyzaj', 'Tabiat tasviri'],
      ['Paysage', 'Mamlakat, joy (frans.)'],
      ['Parallel tasvir', 'Ruhiyat va tabiat mos'],
      ['Kontrast tasvir', 'Ruhiyat va tabiat zid'],
      ['«Dahshat»', 'Abdulla Qahhor hikoyasi'],
      ['«Kuz»', 'Cho‘lpon she’ri'],
      ['Stereotip', 'Asossiz qolip qarash'],
    ],
    quiz: [
      { q: '«Peyzaj» so‘zi qaysi tildan?', options: ['fransuz', 'ingliz', 'arab', 'yunon'], answer: 0 },
      { q: 'Peyzaj nima?', options: ['tabiat tasviri', 'portret', 'dialog', 'syujet'], answer: 0 },
      { q: 'Qahramon ruhiyati tabiatga mos qo‘yilsa, bu...', options: ['parallel tasvir', 'kontrast', 'kinoya', 'remarka'], answer: 0 },
      { q: '«Dahshat» hikoyasi muallifi?', options: ['Abdulla Qahhor', 'Cho‘lpon', 'G‘afur G‘ulom', 'Oybek'], answer: 0 },
      { q: 'Cho‘lponning «Kuz» she’ridagi peyzaj nimaning ramzi?', options: ['mustamlaka fojiasi', 'sevgi', 'bayram', 'bolalik'], answer: 0 },
      { q: '«Shubxa»dagi yolg‘iz to‘lin oy nimaga parallel?', options: ['qizning yolg‘izligiga', 'to‘y quvonchiga', 'Protapning ovi', 'qo‘shnilar g‘iybatiga'], answer: 0 },
    ],
    sort: {
      categories: ['Parallel tasvir', 'Kontrast tasvir'],
      items: [
        { text: 'qo‘rqqan Unsin — qop-qora daraxtlar', cat: 0 }, { text: 'g‘amgin qahramon — quvnoq bahor', cat: 1 },
        { text: 'yolg‘iz qiz — yolg‘iz oy', cat: 0 }, { text: 'motam — quyoshli bayram kuni', cat: 1 },
        { text: 'mahzun Bobur — qonga to‘lgan bulutlar', cat: 0 }, { text: 'qishloq qizi — shovqinli shahar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Peyzajning to‘rt vazifasini ayting.', a: 'Ichki olamni ochish, muallif munosabati, g‘oyaviy ta’sirni oshirish, parallel yoki kontrast tasvir.' },
      { q: 'Parallel va kontrast tasvirning farqi?', a: 'Parallelda tabiat ruhiyatga mos, kontrastda zid qo‘yiladi.' },
      { q: '«Shubxa»dagi asosiy stereotip va uning oqibati?', a: 'Tilsiz odamda tuyg‘u yo‘q degan qarash — qizning yolg‘izligi va baxtsizligi.' },
      { q: '«Shubxa»da daryo qanday tasvirlangan va nimaga mos?', a: 'Odob saqlab oqadigan himmatli daryo — qizning sokin, kamtar tabiatiga.' },
    ],
    odd: [
      { items: ['peyzaj', 'portret', 'interyer', 'naqarot'], answer: 3, why: 'Naqarot she’riy takror; qolganlari tasvir turlari.' },
      { items: ['«Dahshat»', '«Kuz»', '«Shubxa»', '«Gitanjali»'], answer: 3, why: 'Darslikda peyzaj misoli sifatida «Gitanjali» berilmagan.' },
      { items: ['daryo', 'oy', 'shamol', 'qarmoq'], answer: 3, why: 'Qarmoq tabiat unsuri emas.' },
    ],
    debate: [
      { claim: 'Peyzajsiz asar quruq va jonsiz bo‘ladi.', pro: 'Tabiat tasviri kayfiyat va ruhiyatni ochadi.', con: 'Ba’zi zo‘r hikoyalar deyarli peyzajsiz, faqat dialog va harakatga quriladi.' },
      { claim: 'Stereotiplar jamiyat uchun hech qachon foydali emas.', pro: 'Ular insonni adolatsiz baholashga olib keladi.', con: 'Ba’zi umumlashmalar tez qaror qabul qilishga yordam beradi.' },
    ],
    creative: [
      { task: 'Hozirgi kayfiyatingizni peyzaj bilan tasvirlang: «Bugun ko‘nglim ... kabi».', time: 60 },
      { task: 'Bitta stereotipni tanlab, uni buzadigan hayotiy misol keltiring.', time: 90 },
      { task: 'Sinf derazasidan ko‘rinadigan manzarani parallel tasvir uchun 3 ta detal bilan tasvirlang.', time: 90 },
    ],
  },

  /* ===================== 66 ===================== */
  {
    id: 'adab-lab-4',
    source: 'IV chorak • 66-dars • 238-bet',
    title: 'Adabiy laboratoriya: flayer tayyorlash',
    short: 'O‘rganilgan asar yoki tadbir uchun reklama varaqasi yaratish',
    lesson: [
      {
        title: 'Flayer nima?',
        rule: 'Flayer (inglizcha — reklama qog‘ozi) — tadbir, kitob, film yoki mahsulotni targ‘ib qiluvchi varaqa.',
        ruleLabel: 'Ta’rif',
        list: [
          'Ma’rifiy, madaniy, adabiy, ijtimoiy tadbirlarni e’lon qilish.',
          'Yangi kitoblarni tanishtirish, kino premyeralarini taqdim etish.',
          'Tashkilot va mahsulotlarni reklama qilish.',
        ],
      },
      {
        title: 'Flayer tayyorlash tavsiyalari',
        list: [
          'Sarlavha qisqa, lo‘nda va e’tiborni tortadigan bo‘lsin.',
          'Ma’lumotlar oson o‘qilsin.',
          'Matn, vizual ko‘rinish va ranglar uyg‘un bo‘lsin.',
          'Tasvirlar sifatli bo‘lsin; ko‘pincha oddiy tasvirlar diqqatni yaxshiroq jalb qiladi.',
          'O‘quvchi izlayotgan ma’lumotni (sana, vaqt, manzil) oson topsin.',
        ],
      },
      {
        title: 'Flayer tuzilishi',
        table: {
          head: ['Qism', 'Misol'],
          rows: [
            ['Sarlavha', '«Kitob taqdimoti», «Oq kema bilan uchrashuv»'],
            ['Asosiy tasvir', 'Asar ramzi yoki qahramon silueti'],
            ['Tadbir dasturi', 'Qahramon rolida chiqish, savol-javob, viktorina'],
            ['Ishtirokchilar', '5–11-sinf o‘quvchilari'],
            ['Sana, vaqt, manzil', 'Maktab faollar zali, soat 09:00'],
          ],
        },
      },
      {
        title: 'Laboratoriya topshirig‘i',
        text: 'Guruhlarga bo‘lining. Har bir guruh bob doirasida o‘rgangan yoki mustaqil o‘qigan asari (yoki u asosidagi film, spektakl) uchun flayer tayyorlaydi. Tayyor flayerlar guruhlarda muhokama qilinadi.',
        rule: 'Tanlov: eng ko‘p ovoz olgan guruh g‘olib sanaladi va rag‘batlantiriladi.',
        ruleLabel: 'Tanlov',
      },
      {
        title: 'G‘oyalar',
        table: {
          head: ['Asar', 'Flayer sarlavhasi g‘oyasi'],
          rows: [
            ['«Jaloliddin Manguberdi»', '«Mardlik sahnasi: spektaklga taklif»'],
            ['«Yigirma yildan so‘ng»', '«Siz bu yakunni kutmagansiz!»'],
            ['«Shubxa»', '«Ko‘z tilini tushunasizmi?»'],
            ['«O‘zbeklar»', '«Tor uy — keng ko‘ngil»'],
            ['Muhammad Yusuf she’rlari', '«She’riyat kechasi: Lola, lolajonim»'],
          ],
        },
      },
      {
        title: 'Baholash',
        list: [
          'Sarlavha e’tiborni tortadimi?',
          'Asar ruhi va g‘oyasi aks etganmi?',
          'Ma’lumot to‘liq va oson o‘qiladimi?',
          'Ranglar va tasvir uyg‘unmi?',
          'Guruh o‘z tanlovini asoslab bera oldimi?',
        ],
      },
    ],
    pairs: [
      ['Flayer', 'Reklama varaqasi'],
      ['Sarlavha', 'Qisqa, e’tiborni tortuvchi'],
      ['Premyera', 'Filmning birinchi namoyishi'],
      ['Viktorina', 'Savol-javob o‘yini'],
      ['Tanlov', 'Eng yaxshi flayerni aniqlash'],
      ['Targ‘ibot', 'Flayerning asosiy vazifasi'],
    ],
    quiz: [
      { q: '«Flayer» so‘zi qaysi tildan?', options: ['ingliz', 'fransuz', 'nemis', 'arab'], answer: 0 },
      { q: 'Flayerning asosiy vazifasi?', options: ['targ‘ibot', 'tahlil', 'tarjima', 'hikoya qilish'], answer: 0 },
      { q: 'Flayer sarlavhasi qanday bo‘lishi kerak?', options: ['qisqa va lo‘nda', 'uzun va batafsil', 'mayda harflarda', 'sarlavhasiz'], answer: 0 },
      { q: 'Flayerda qaysi ma’lumot albatta bo‘lishi kerak?', options: ['sana, vaqt, manzil', 'muallifning tug‘ilgan kuni', 'narx jadvali', 'kitob sahifalari soni'], answer: 0 },
      { q: 'Tanlovda kim g‘olib bo‘ladi?', options: ['eng ko‘p ovoz olgan guruh', 'birinchi topshirgan', 'eng katta flayer', 'o‘qituvchi tanlagani'], answer: 0 },
    ],
    sort: {
      categories: ['Yaxshi flayer', 'Zaif flayer'],
      items: [
        { text: 'lo‘nda sarlavha', cat: 0 }, { text: 'mayda, o‘qib bo‘lmaydigan matn', cat: 1 },
        { text: 'aniq sana va manzil', cat: 0 }, { text: 'ortiqcha ma’lumot', cat: 1 },
        { text: 'uyg‘un ranglar', cat: 0 }, { text: 'sifatsiz rasm', cat: 1 },
      ],
    },
    qa: [
      { q: 'Flayer nima uchun ishlatiladi?', a: 'Tadbirlar, kitoblar, filmlar va mahsulotlarni targ‘ib qilish uchun.' },
      { q: 'Flayer tayyorlashning uchta tavsiyasini ayting.', a: 'Lo‘nda sarlavha, oson o‘qiladigan ma’lumot, sifatli va uyg‘un tasvir.' },
      { q: 'Flayerning asosiy qismlari?', a: 'Sarlavha, tasvir, dastur, ishtirokchilar, sana-vaqt-manzil.' },
      { q: 'Nega oddiy tasvir ko‘pincha yaxshiroq ishlaydi?', a: 'U diqqatni tez jalb qiladi va asosiy fikrni chalg‘itmaydi.' },
    ],
    odd: [
      { items: ['sarlavha', 'sana', 'manzil', 'remarka'], answer: 3, why: 'Remarka — drama atamasi.' },
      { items: ['flayer', 'afisha', 'e’lon', 'g‘azal'], answer: 3, why: 'G‘azal lirik janr; qolganlari targ‘ibot vositalari.' },
      { items: ['muqova', 'audiokitob', 'Adabiy Instagram', 'kulminatsiya'], answer: 3, why: 'Kulminatsiya syujet elementi; qolganlari adabiy laboratoriya loyihalari.' },
    ],
    debate: [
      { claim: 'Yaxshi flayer kitobni o‘qishga undashi mumkin.', pro: 'Qiziqarli sarlavha va tasvir qiziqish uyg‘otadi.', con: 'Faqat kitobning mazmuni o‘quvchini ushlab qoladi.' },
      { claim: 'Maktab tadbirlari uchun qog‘oz flayer emas, elektron e’lon yaxshiroq.', pro: 'Tez tarqaladi, qog‘oz tejaladi.', con: 'Qog‘oz flayer ko‘zga tashlanadi, hammaga yetib boradi.' },
    ],
    creative: [
      { task: 'Yil davomida o‘qigan asarlaringizdan biriga 5 so‘zli flayer sarlavhasi o‘ylab toping.', time: 60 },
      { task: 'Sinfingizning «Adabiyot kechasi» uchun flayer eskizini 2 daqiqada doskaga chizing.', time: 120 },
      { task: 'Flayer uchun 3 bandli tadbir dasturini tuzing.', time: 90 },
    ],
  },
];



export const ADABIYOT_8_ALL = [...ADABIYOT_8, ...ADABIYOT_8_P2, ...ADABIYOT_8_P3, ...ADABIYOT_8_P4, ...ADABIYOT_8_P5];
