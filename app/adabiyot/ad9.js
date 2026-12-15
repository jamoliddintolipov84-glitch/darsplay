/* Avtomatik ko‘chirildi (2026-12-14): avval app/page.jsx ichida edi. */
import { AD8_MEDIA } from './ad8-media';
import { AD9_MEDIA } from './ad9-media';

const ADABIYOT_9 = [
  /* ===================== 1. Adabiyot nadur? ===================== */
  {
    id: 'ad9-adabiyot-nadur',
    source: 'I chorak • 1-dars • 4–5-betlar',
    title: 'Adabiyot nadur? (Cho‘lpon)',
    short: 'Cho‘lponning 1914-yilgi maqolasi: adabiyot — ruhning buloq suvi',
    theme: { emoji: '🖋️', grad: 'from-stone-800 via-amber-800 to-amber-500', border: 'border-amber-200', tag: 'Maqola • 1914-yil' },
    lesson: [
      {
        title: 'Bir savol bilan boshlaymiz',
        emoji: '🤔',
        text: 'Telefon, internet, kino bor zamonda odamga kitob, she’r, hikoya nega kerak? Bundan 110 yil oldin 17 yoshli bir yigit xuddi shu savolga javob izlab maqola yozgan edi.',
        reveal: [
          { q: 'Odam qachon she’r yoki qo‘shiq izlaydi?', a: 'Quvonganda ham, qayg‘urganda ham — tuyg‘usini oddiy so‘z bilan ayta olmay qolganda.' },
          { q: 'Alla nima uchun bolani tez uxlatadi?', a: 'Cho‘lponning fikricha, bola undan lazzat — go‘zal ohang va mehrni his qiladi. Bu ham adabiyot!' },
        ],
      },
      {
        title: 'Muallif: Abdulhamid Sulaymon o‘g‘li Cho‘lpon',
        emoji: '✒️',
        facts: [
          { n: '1897', l: 'Andijonda tug‘ilgan' },
          { n: '1914', l: '«Adabiyot nadur?» maqolasi' },
          { n: '17', l: 'yoshida yozgan' },
          { n: '«Sadoi Turkiston»', l: 'maqola chiqqan gazeta' },
        ],
        note: 'Cho‘lpon — «tong yulduzi» degani. Shoir xalqni uyg‘onishga, ma’rifatga chorlagan.',
      },
      {
        title: 'Adabiyot — ko‘ngil tarixi',
        emoji: '❤️',
        quote: { text: 'Adabiyot har bir millatning hisli ko‘ngul tarixining eng qorong‘u xonalarida... yetishgan bir guldir', by: 'Cho‘lpon, 1914' },
        text: 'Cho‘lpon adabiyotni odam ko‘nglining eng ichki, hech kim ko‘rmaydigan burchaklarida o‘sadigan gulga o‘xshatadi. Har bir xalqning o‘z ohangi, o‘z dardi bo‘ladi — adabiyot ana shuni kuylaydi.',
      },
      {
        title: 'Oddiy xabar va badiiy so‘z',
        emoji: '✉️',
        text: 'Cho‘lpon misol keltiradi: do‘sti vafot etgani haqidagi quruq xabar uni unchalik ta’sirlantirmaydi. Ammo xuddi shu qayg‘u she’r bilan yozilgan maktubni o‘qiganda ko‘zlari yoshlanadi.',
        vs: {
          q: 'Qaysi biri ko‘proq ta’sir qiladi?',
          a: { t: '📰 Oddiy xabar', pts: ['Faktni aytadi: «falonchi vafot etdi»', 'Aniq, qisqa', 'Aqlga murojaat qiladi'] },
          b: { t: '📜 Badiiy so‘z', pts: ['Tuyg‘uni uyg‘otadi', 'Obraz, ohang bor', 'Yurakka murojaat qiladi'] },
        },
      },
      {
        title: 'Adabiyot nimaga o‘xshaydi?',
        emoji: '💧',
        text: 'Maqolada adabiyot bir nechta go‘zal o‘xshatishlar orqali tushuntiriladi:',
        cards: [
          { e: '🌹', t: 'Gul', d: 'Ko‘ngilning qorong‘u xonalarida o‘sadi, har xil rang va tusda bo‘ladi.' },
          { e: '💧', t: 'Ma’rifat suvi', d: 'Yurakdagi kir-chirlarni yuvadi, ruhni tozalaydi.' },
          { e: '🪞', t: 'Oyna', d: 'Xiralashgan ko‘zgularimizni yorug‘ va ravshan qiladi.' },
          { e: '🫁', t: 'Suv-havo', d: 'Tanaga suv-havo qanchalik zarur bo‘lsa, ruhga adabiyot shunchalik kerak.' },
        ],
      },
      {
        title: 'Eng mashhur xulosa',
        emoji: '🔥',
        rule: 'Adabiyot yashasa — millat yashar. Adabiyoti o‘lgan millat sekin-sekin his-tuyg‘udan, o‘y va fikrdan mahrum bo‘lib, inqirozga yuz tutadi.',
        ruleLabel: 'Cho‘lponning xulosasi',
        text: 'Maqola «adabiyot, adabiyot, adabiyot...» degan da’vat bilan tugaydi. Cho‘lpon «adabiyot kechalari» o‘tkazishga, adiblar yetishtirishga chaqiradi.',
      },
      {
        title: 'Tarix va qahramonlik',
        emoji: '⚔️',
        text: 'Cho‘lponning fikricha, bobolarning jasorati haqidagi asarlarni o‘qigan odamning yuragida botirlik, fidokorlik uyg‘onadi. Qahramonona umid va g‘ayrat — tarixiy adabiyotning samarasi.',
        list: [
          'Alla — bolaga lazzat beradi',
          'Marsiya — qayg‘uga sherik qiladi',
          'Tarixiy asar — g‘ayrat va jasorat uyg‘otadi',
        ],
      },
      {
        title: 'Sinf bahsi',
        emoji: '🗣️',
        vs: {
          q: '«Adabiyot yashasa — millat yashar». Bugun ham shundaymi?',
          a: { t: '✅ Ha, haqiqat', pts: ['Til va qadriyat kitob orqali saqlanadi', 'Kitob o‘qigan odam chuqur o‘ylaydi'] },
          b: { t: '🤨 Endi boshqacha', pts: ['Bugun kino, internet ham tarbiya beradi', 'Faqat kitob emas, ilm-fan ham muhim'] },
        },
        mission: { t: 'Yozma topshiriq', d: '«Men adabiyot taraqqiysi uchun shunday taklif berardim...» deb boshlanadigan 3–4 gap yozing.', sec: 180 },
      },
    ],
    pairs: [
      ['Cho‘lpon', 'Abdulhamid Sulaymon o‘g‘li'],
      ['«Adabiyot nadur?»', '1914-yil'],
      ['«Sadoi Turkiston»', 'maqola chiqqan gazeta'],
      ['Adabiyot — gul', 'ko‘ngilning qorong‘u xonalarida o‘sadi'],
      ['Ma’rifat suvi', 'yurak kirlarini yuvadi'],
      ['Alla', 'bolaga lazzat berib uxlatadi'],
      ['Inqiroz', 'tanazzul, yemirilish'],
    ],
    quiz: [
      { q: '«Adabiyot nadur?» maqolasi qaysi yili yozilgan?', options: ['1914', '1922', '1905', '1937'], answer: 0 },
      { q: 'Cho‘lponning fikricha, adabiyot yashasa...', options: ['millat yashar', 'boylik ko‘payar', 'urush to‘xtar', 'til o‘zgarar'], answer: 0 },
      { q: 'Maqola qaysi gazetada e’lon qilingan?', options: ['«Sadoi Turkiston»', '«Turkiston viloyatining gazeti»', '«Oyina»', '«Xurshid»'], answer: 0 },
      { q: 'Cho‘lpon adabiyotni ruh uchun nimaga qiyoslaydi?', options: ['toza ma’rifat suviga', 'qimmatbaho toshga', 'qal’a devoriga', 'keng dalaga'], answer: 0 },
      { q: 'Nega oddiy xabar unchalik ta’sir qilmaydi?', options: ['unda tuyg‘u va obraz yo‘q', 'u juda uzun', 'uni hech kim o‘qimaydi', 'u yolg‘on'], answer: 0 },
      { q: '«Cho‘lpon» taxallusining ma’nosi:', options: ['tong yulduzi', 'tog‘ cho‘qqisi', 'erkin qush', 'oq gul'], answer: 0 },
      { q: 'Cho‘lpon «Adabiyot nadur?»ni necha yoshida yozgan?', options: ['17', '25', '30', '12'], answer: 0 },
    ],
    sort: {
      categories: ['Adabiyot beradi', 'Adabiyotsiz millatda bo‘ladi'],
      items: [
        { text: 'his-tuyg‘u', cat: 0 }, { text: 'inqiroz', cat: 1 },
        { text: 'botirlik va g‘ayrat', cat: 0 }, { text: 'toshdek qattiq yurak', cat: 1 },
        { text: 'ruhiy tozalik', cat: 0 }, { text: 'fikrdan mahrumlik', cat: 1 },
        { text: 'qayg‘uga hamdardlik', cat: 0 }, { text: 'befarqlik', cat: 1 },
      ],
    },
    qa: [
      { q: 'Cho‘lpon nega adabiyotni «ko‘ngil tarixi» deydi?', a: 'Chunki adabiyot odam ichki dunyosining eng yashirin kechinmalarini — quvonch va qayg‘usini ifodalaydi.' },
      { q: 'Do‘stining o‘limi haqidagi oddiy xabar bilan she’riy maktub farqi nimada edi?', a: 'Oddiy xabar ta’sir qilmagan, she’riy maktub esa qayg‘uga sherik qilgan.' },
      { q: 'Cho‘lpon xalqni nimalarga chaqiradi?', a: 'Adabiyot o‘qishga, adiblar yetishtirishga, adabiyot kechalari o‘tkazishga.' },
      { q: 'Tarixiy asarlar odamda qanday tuyg‘u uyg‘otadi?', a: 'Botirlik, fidokorlik, qahramonona umid va g‘ayrat.' },
      { q: 'Siz uchun adabiyot nima? Bir o‘xshatish toping.', a: 'Erkin javob: masalan, «adabiyot — yurak uchun quyosh».' },
    ],
    odd: [
      { items: ['gul', 'ma’rifat suvi', 'oyna', 'qilich'], answer: 3, why: 'Cho‘lpon adabiyotni gul, suv, oynaga qiyoslaydi; qilichga emas.' },
      { items: ['alla', 'marsiya', 'tarixiy doston', 'gazeta e’loni'], answer: 3, why: 'Gazeta e’loni oddiy xabar, qolganlari badiiy so‘z namunalari.' },
      { items: ['his', 'fikr', 'o‘y', 'inqiroz'], answer: 3, why: 'Inqiroz — adabiyotsiz millatning holati, qolganlari adabiyot beradigan narsalar.' },
    ],
    debate: [
      { claim: 'Adabiyot yashasa — millat yashar.', pro: 'Til, tarix va qadriyatlar asarlarda saqlanadi.', con: 'Millatni iqtisod va ilm ham yashatadi, faqat adabiyot emas.' },
      { claim: 'Hozirgi yoshlarga kitobdan ko‘ra film foydaliroq.', pro: 'Film tez va ko‘rgazmali.', con: 'Kitob tasavvur va fikrlashni ko‘proq rivojlantiradi.' },
    ],
    creative: [
      { task: '«Adabiyot — bu ...» deb o‘z o‘xshatishingizni toping va nega shunday deganingizni bir gapda tushuntiring.', time: 60 },
      { task: 'Bir oddiy xabarni («Bugun qor yog‘di») badiiy jumlaga aylantiring.', time: 90 },
      { task: 'Maktabingizda «adabiyot kechasi» uchun 3 ta g‘oya ayting.', time: 90 },
    ],
  },

  /* ===================== 2. Alpomish — 1 ===================== */
  {
    id: 'ad9-alpomish-1',
    source: 'I chorak • 2-dars • 6–14-betlar',
    title: '«Alpomish» (1): farzand orzusi va el ayriliqi',
    short: 'Doston tarixi, Boybo‘ri va Boysari, zakot mojarosi, Qo‘ng‘irot elining ko‘chishi',
    theme: { emoji: '🏹', grad: 'from-amber-500 via-orange-600 to-red-700', border: 'border-orange-200', tag: 'Qahramonlik dostoni • 1-qism' },
    lesson: [
      {
        title: 'Har turkiyning o‘z Alpomishi bor',
        emoji: '🌍',
        text: 'Alpomish haqidagi doston faqat o‘zbeklarniki emas — ildizi bir xalqlarda uning o‘z variantlari bor.',
        cards: [
          { e: '🏡', t: 'O‘zbek', d: '«Alpomish»' },
          { e: '🏜️', t: 'Qoraqalpoq', d: '«Alpamis»' },
          { e: '🐎', t: 'Qozoq', d: '«Alpamis batir»' },
          { e: '🏔️', t: 'Oltoy', d: '«Alip-Manash»' },
          { e: '🕌', t: 'Qozon tatarlari', d: '«Alpamsha»' },
          { e: '🌾', t: 'Boshqird', d: '«Alpamisha va Barsin hiluu»' },
        ],
      },
      {
        title: 'Doston bizgacha qanday yetib keldi?',
        emoji: '📜',
        steps: [
          { e: '🎙️', t: '1922-yil', d: 'G‘ozi Olim Yunusov Fozil Yo‘ldosh o‘g‘li va Hamroqul baxshidan dostonni birinchi bo‘lib yozib oladi.' },
          { e: '✍️', t: '1928-yil', d: 'Mahmud Zarifov Fozil Yo‘ldosh o‘g‘lidan eng mukammal variantni yozib oladi.' },
          { e: '🎉', t: '1999-yil', d: 'Dostonning 1000 yilligi nishonlanadi; T. Mirzayev besh baxshi variantini nashr ettiradi.' },
          { e: '🌐', t: 'Dunyoga', d: 'Rus tiliga akademik tarjima; Bonn universiteti professori Karl Rayxel nemis tilida nashr qiladi.' },
        ],
      },
      {
        title: 'Nega «milliy qadriyatlar qomusi»?',
        emoji: '📚',
        rule: '«Alpomish» — xalq og‘zaki ijodining betakror namunasi. Unda ming yillik urf-odatlar, marosimlar, ijtimoiy munosabatlar saqlangan. Shuning uchun uni milliy qadriyatlar qomusi deb atashadi.',
        ruleLabel: 'Asosiy fikr',
        quote: { text: 'Uni uyqudan uyg‘ota oladi faqat bolalar', by: 'Xurshid Davron, «Alpomishning qaytishi»' },
        reveal: [{ q: 'Nega uxlab yotgan botirni faqat bolalar uyg‘otadi?', a: 'Ramziy ma’no: dostonni yangi avlod o‘qib, qadrlasagina qahramonlik ruhi qayta tiriladi.' }],
      },
      {
        title: 'Qo‘ng‘irot elining shajarasi',
        emoji: '🌳',
        text: 'O‘n olti urug‘ Qo‘ng‘irot elida Dobonbiy o‘tgan. Undan Alpinbiy, Alpinbiydan ikki o‘g‘il:',
        cards: [
          { e: '👑', t: 'Boybo‘ri', d: 'Katta aka — elning shohi. Keyin: o‘g‘li Hakimbek (Alpomish) va qizi Qaldirg‘ochoyim.' },
          { e: '💰', t: 'Boysari', d: 'Kichik uka — elning boyi. Keyin: qizi Barchinoy (Oybarchin).' },
        ],
        note: 'Ikkalasi ham uzoq vaqt farzandsiz edi — doston shu dard bilan boshlanadi.',
      },
      {
        title: 'Chupronto‘ydagi izza',
        emoji: '😔',
        text: 'Elda sunnat to‘yi (chupronto‘y) bo‘ladi. Biylarning otini hech kim ushlamaydi, ularga izzat ko‘rsatilmaydi. Bir boyvachcha esa: «To‘y o‘g‘illining o‘g‘lidan qaytadi, seniki nimangdan qaytadi? O‘lsang, molingga har merosxo‘r chiqadi», deb ularni haqorat qiladi.',
        steps: [
          { e: '😢', t: 'Izza', d: 'Aka-uka sakson tillani to‘yga tashlab, ranjib chiqib ketadi.' },
          { e: '🕌', t: 'Shohimardon pir ravzasi', d: 'Farzand tilab qirq kun tunashadi.' },
          { e: '👶', t: 'Mo‘jiza', d: 'Boybo‘riga egiz — o‘g‘il va qiz, Boysariga bir qiz beriladi.' },
          { e: '🎊', t: 'Qirq kunlik to‘y', d: 'Qalandar qiyofasidagi pir bolalarga ism qo‘yadi va Hakimbekni Barchinga beshikkerti qiladi.' },
        ],
      },
      {
        title: 'Yetti yoshli alp',
        emoji: '🏹',
        facts: [
          { n: '7', l: 'yoshda Hakimbek yoyni tortadi' },
          { n: '14', l: 'botmon bronzadan yoy' },
          { n: '90', l: 'alpning biri bo‘lib «Alpomish» nomini oladi' },
        ],
        text: 'Bobosidan qolgan ulkan yoyning o‘qi Asqartog‘ cho‘qqilarini yulib o‘tadi. Shu kundan Hakimbek Alpomish deb ataladi.',
        reveal: [{ q: 'Alpomishning fikricha, kim saxiy, kim baxil?', a: 'Mehmonni izzatlagan, mozordan o‘tganda duo qilgan, zakot bergan — saxiy; aksincha qilgan — baxil.' }],
      },
      {
        title: 'Zakot mojarosi',
        emoji: '⚡',
        text: 'Boybo‘ri ukasi «baxil bo‘lib qolmasin» deb, undan ramziy zakot — bir echki uloq so‘rab o‘n to‘rt mahram yuboradi. Boysari buni haqorat deb biladi.',
        chat: [
          { who: 'Mahramlar', e: '🧔', text: 'Biz akangdan kelgan zakotchimiz, molingni zakot qilamiz.' },
          { who: 'Boysari', e: '😠', side: 'r', text: 'Molimiz shu paytgacha zakot bo‘lmagan! Ushla bularni!' },
          { who: 'Boysari', e: '😤', side: 'r', text: 'O‘z akamga zakot berguncha, qalmoqqa borib juzya berib yuraman...' },
        ],
      },
      {
        title: 'Kim haq?',
        emoji: '⚖️',
        vs: {
          q: 'Zakot janjalida kim haqroq?',
          a: { t: '👑 Boybo‘ri', pts: ['Ukasini gunohdan saqlamoqchi edi', 'Faqat ramziy uloq so‘radi'] },
          b: { t: '💰 Boysari', pts: ['Akasi u bilan maslahatlashmadi', 'Mahramlar orqali so‘rash — izza'] },
        },
        note: 'Yartiboy oqsoqol — majlisda poygakda o‘tiradigan, izzat ko‘rmagan odam — ko‘chishni maslahat beradi va hamma unga ergashadi.',
      },
      {
        title: 'O‘n ming uyli elning ko‘chishi',
        emoji: '🐪',
        text: 'Boysari o‘n ming uyli Qo‘ng‘irot bilan Boysundan qalmoq yurtiga ko‘chadi. Barchin sepini oltmish norga ortib, «o‘ynab o‘sgan elim» deb yig‘lab ketadi. Olti oyda to‘qson tog‘dan oshib, Chilbir cho‘liga yetishadi.',
        mission: { t: 'Guruh ishi', who: '3 guruh', d: '1-guruh: aka ukasini to‘xtata olarmidi? 2-guruh: nega Sharqda ismni elning ulug‘i qo‘yadi? 3-guruh: aka-ukaning farzand tarbiyasini bugungi ta’lim bilan solishtiring.', sec: 300 },
      },
    ],
    pairs: [
      ['Boybo‘ri', 'Qo‘ng‘irot elining shohi'],
      ['Boysari', 'Qo‘ng‘irot elining boyi'],
      ['Hakimbek', 'Alpomishning asl ismi'],
      ['Barchinoy', 'Boysarining qizi'],
      ['Qaldirg‘ochoyim', 'Alpomishning egiz singlisi'],
      ['Chupronto‘y', 'sunnat to‘yi'],
      ['Beshikkerti', 'bolaligidan unashtirib qo‘yish'],
      ['Fozil Yo‘ldosh o‘g‘li', 'eng mukammal variant ijrochisi'],
    ],
    quiz: [
      { q: 'Dostonning eng mukammal varianti kimdan yozib olingan?', options: ['Fozil Yo‘ldosh o‘g‘li', 'Ergash Jumanbulbul o‘g‘li', 'Po‘lkan shoir', 'Islom shoir'], answer: 0 },
      { q: '«Alpomish»ning 1000 yilligi qaysi yili nishonlangan?', options: ['1999', '1991', '2001', '1928'], answer: 0 },
      { q: 'Biylar farzand tilab qayerga borishadi?', options: ['Shohimardon pir ravzasiga', 'Makkaga', 'Buxoroga', 'Asqartog‘ga'], answer: 0 },
      { q: 'Hakimbek necha yoshida bobosining yoyini tortadi?', options: ['7', '14', '10', '16'], answer: 0 },
      { q: 'Boybo‘ri ukasidan zakotga nima so‘raydi?', options: ['bir echki uloq', 'yuz tuya', 'oltin', 'Barchinni'], answer: 0 },
      { q: 'Ko‘chishni maslahat bergan oqsoqol kim?', options: ['Yartiboy', 'Qultoy', 'Ko‘kaldosh', 'Toychixon'], answer: 0 },
      { q: 'Boysari qaysi yurtga ko‘chadi?', options: ['qalmoq yurtiga', 'Hindistonga', 'Xorazmga', 'Rumga'], answer: 0 },
      { q: 'Hakimbekni Barchinga kim unashtiradi?', options: ['Shohimardon pir', 'Boybo‘ri', 'Yartiboy', 'Qaldirg‘och'], answer: 0 },
    ],
    sort: {
      categories: ['Boybo‘ri oilasi', 'Boysari oilasi'],
      items: [
        { text: 'Hakimbek', cat: 0 }, { text: 'Barchinoy', cat: 1 },
        { text: 'Qaldirg‘ochoyim', cat: 0 }, { text: 'Kelganboy', cat: 1 },
        { text: 'Boysunda qoladi', cat: 0 }, { text: 'qalmoqqa ko‘chadi', cat: 1 },
        { text: 'egiz farzand', cat: 0 }, { text: 'yolg‘iz qiz', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Doston voqealarini tartiblang',
        items: [
          'Chupronto‘yda biylar izza bo‘ladi',
          'Shohimardon pir ravzasida qirq kun tunashadi',
          'Farzandlar tug‘ilib, qirq kunlik to‘y beriladi',
          'Hakimbek yetti yoshida yoy tortib Alpomish nomini oladi',
          'Boybo‘ri ukasidan zakot so‘raydi',
          'Boysari o‘n ming uy bilan qalmoqqa ko‘chadi',
        ],
      },
    ],
    qa: [
      { q: 'Doston nega «milliy qadriyatlar qomusi» deyiladi?', a: 'Unda ming yillik urf-odat, marosim va ijtimoiy munosabatlar saqlangan.' },
      { q: 'Chupronto‘yda biylarga nima deyildi?', a: 'Farzandsizligi yuziga solinib: «O‘lsang, molingga har merosxo‘r chiqadi», deyildi.' },
      { q: 'Alpomish ismi qanday paydo bo‘ldi?', a: 'Yetti yoshida 14 botmonlik yoyni tortib, to‘qson alpning biri bo‘lgani uchun.' },
      { q: 'Boysari nega ko‘chib ketdi?', a: 'Akasining zakot so‘rashini haqorat deb bildi.' },
      { q: 'Qo‘ng‘irot eli muhim ishlarda nima qiladi?', a: 'Kengashadi — maslahat bilan qaror qiladi.' },
    ],
    odd: [
      { items: ['Boybo‘ri', 'Boysari', 'Alpinbiy', 'Ko‘kaldosh'], answer: 3, why: 'Ko‘kaldosh — qalmoq alpi; qolganlari Qo‘ng‘irot biylari.' },
      { items: ['«Alpamis»', '«Alip-Manash»', '«Alpamsha»', '«Go‘ro‘g‘li»'], answer: 3, why: '«Go‘ro‘g‘li» — boshqa doston; qolganlari Alpomish variantlari.' },
      { items: ['chupronto‘y', 'beshikkerti', 'ism qo‘yish', 'olimpiada'], answer: 3, why: 'Olimpiada dostondagi udum emas.' },
    ],
    debate: [
      { claim: 'Boysari ko‘chib ketib to‘g‘ri qildi.', pro: 'Akasi uni xalq oldida kamsitdi.', con: 'Bir uloq uchun elni, vatanni tashlab ketish noto‘g‘ri edi.' },
      { claim: 'Ism qo‘yishni oilaning ulug‘iga topshirish yaxshi udum.', pro: 'Ulug‘ning duosi va tajribasi bor.', con: 'Ota-ona o‘zi xohlagan ismni tanlash huquqiga ega.' },
    ],
    creative: [
      { task: 'Boysari ko‘chishdan oldin akasiga maktub yozganda nima der edi? 3 gapda ayting.', time: 90 },
      { task: 'Yartiboy oqsoqol nega majlisda poygakda o‘tirardi? Uning ichki ovozini bir gapda ayting.', time: 60 },
    ],
  },

  /* ===================== 3. Alpomish — 2 ===================== */
  {
    id: 'ad9-alpomish-2',
    source: 'I chorak • 3-dars • 15–23-betlar',
    title: '«Alpomish» (2): Barchinning sinovi va Alpomishning otlanishi',
    short: 'To‘qson alp, olti oylik muhlat, Barchinning xati, Boychiborning tanlanishi',
    theme: { emoji: '🌹', grad: 'from-rose-500 via-pink-600 to-fuchsia-700', border: 'border-rose-200', tag: 'Doston • 2-qism' },
    lesson: [
      {
        title: 'Yetti yil o‘tdi...',
        emoji: '⏳',
        text: 'Qo‘ng‘irotlar qalmoqqa ko‘chganiga yetti yil bo‘ldi. Barchin bo‘y yetgan go‘zal va kuchli qiz. Surxayil kampirdan uning ta’rifini eshitgan to‘qson qalmoq alpi unga og‘iz soladi.',
        cards: [
          { e: '👵', t: 'Surxayil kampir', d: 'Yetti alp o‘g‘lining onasi, makkor va ta’sirli.' },
          { e: '🦁', t: 'Ko‘kaldosh', d: 'To‘qson alpning eng zo‘ri, boshida tilla jig‘a.' },
          { e: '🤝', t: 'Qorajon', d: 'Surxayilning kenja o‘g‘li — keyin Alpomishning do‘sti bo‘ladi.' },
        ],
      },
      {
        title: '«Yo birimizga, yo barimizga!»',
        emoji: '😨',
        text: 'Alplar Boysarining uyini o‘rab, qizni talab qiladi. Boysari ertangi choshgohgacha muhlat so‘raydi va elidan maslahat so‘raydi. Yartiboy oqsoqol esa «qizingni ber, alplarni kuyov qilamiz» deydi.',
        chat: [
          { who: 'Yartiboy', e: '🧓', text: 'Bu alplarni kuyov qilib olamiz, bu elda erkin bo‘lamiz.' },
          { who: 'Boysari', e: '😢', side: 'r', text: 'Mening qizim — sening singling, nomardlar! Suyagimni yongan o‘tga solasan.' },
          { who: 'Barchin', e: '🌹', side: 'r', text: 'Ko‘p yig‘lama, otajon. Qarindoshlar so‘ziga quloq solma — alplarga meni o‘zimni qo‘yaber.' },
        ],
      },
      {
        title: 'Barchinning javobi',
        emoji: '🛡️',
        poem: {
          lines: [
            'Meni olmoqqa haddingmi bor, qalmoqlar,',
            'Mening to‘ram, bilsang, Boysunning xoni,',
            'Oti Hakimbekdir, elda davroni...',
            'Xabar yetsa, alp Alpomish kelmaymi?!',
          ],
          author: '«Alpomish» dostonidan (Fozil Yo‘ldosh o‘g‘li varianti)',
        },
        text: 'Ko‘kaman alp o‘tovga bostirib kirib, qizni sochidan tortganda, Barchin uni ko‘tarib yerga uradi! Keyin aql bilan ish tutib, eng zo‘r alp Ko‘kaldoshdan olti oy muhlat so‘raydi.',
      },
      {
        title: 'Barchin qanday qiz?',
        emoji: '💎',
        text: 'Darslikdagi «Baholang!» topshirig‘i: har bir holatdan Barchinning qaysi fazilati ko‘rinadi?',
        reveal: [
          { q: 'Otasi yig‘laganda o‘zi javob berishga chiqadi', a: 'Mehribon, jasur, otasining dardini o‘ziga oladigan qiz.' },
          { q: '«Meni olmoqqa haddingmi bor?» deydi', a: 'G‘ururli, vafodor — yuragi Alpomishniki.' },
          { q: 'Alplarning eng zo‘ri Ko‘kaldosh ekanini jig‘asidan biladi', a: 'Ziyrak va kuzatuvchan.' },
          { q: 'Olti oy muhlat so‘raydi', a: 'Dono, sabrli — kuch bilan emas, aql bilan yutadi.' },
        ],
      },
      {
        title: 'Barchinning xati',
        emoji: '✉️',
        doc: { title: 'Arza', text: 'Oltoychilik yo‘lga keldim. Qalmoqning eliga keldim. Zo‘r yovning qo‘lida qoldim. Olti oy muhlat oldim. Mendan umidi bo‘lsa, Alpomish kelsin, bo‘lmasa, javobimni bersin.', from: 'Barchinoy' },
        text: 'Xatni o‘n yigit to‘qson kun yo‘l yurib Boybo‘riga yetkazadi. Ammo Boybo‘ri xatni hech kimga ko‘rsatmay sandiqqa yashirib qo‘yadi!',
      },
      {
        title: 'Bir xat — uch xil munosabat',
        emoji: '🔍',
        cards: [
          { e: '👑', t: 'Boybo‘ri', d: 'Xatni sandiqqa yashiradi. O‘g‘lini yovning yurtiga yuborishdan qo‘rqadi.' },
          { e: '🕊️', t: 'Qaldirg‘ochoyim', d: 'Xatni topib akasiga beradi, uni «narmoda» deb uyaltirib, g‘ayratini qo‘zg‘aydi.' },
          { e: '😐', t: 'Alpomish (avval)', d: '«Bir xotin deb sandirab o‘lamizmi?» deb xatni tizzasi ostiga bosadi.' },
        ],
        vs: {
          q: 'Kimning ishini ko‘proq yoqlaysiz?',
          a: { t: '👑 Ota ehtiyotkorligi', pts: ['Yagona o‘g‘lini xavfdan saqlaydi'] },
          b: { t: '🕊️ Singil jasorati', pts: ['Or-nomus va va’dani birinchi qo‘yadi'] },
        },
      },
      {
        title: 'Qultoy sinovi',
        emoji: '🐴',
        text: 'Boybo‘ri yilqichi Qultoyga «o‘g‘limni qo‘rqitib qaytar» deb buyuradi. Qultoy Alpomishni tayoq bilan quvlaydi. Singlisi yana uyaltirgach, Alpomish qaytib kelib Qultoyni ko‘tarib otadi!',
        steps: [
          { e: '1', t: 'Birinchi qo‘riq', d: 'Qo‘riq chipor (ola) otning bo‘yniga tushadi — Alpomishga yoqmaydi.' },
          { e: '2', t: 'Ikkinchi qo‘riq', d: 'Yana o‘sha otga tushadi.' },
          { e: '3', t: 'Uchinchi qo‘riq', d: '«Taqdirdagi shu ekan» — Boychibor tanlanadi.' },
        ],
        note: 'Qaldirg‘och: «Buni mingan odam ko‘p yerlarni ko‘radi, maqsadini Haqdan topadi». Xalq nazarida ot — botirning qanoti.',
      },
      {
        title: 'Yo‘lga otlanish',
        emoji: '🛤️',
        text: 'Qaldirg‘och akasini kiyintiradi, bobosidan qolgan parli yoyni egarga ortadi va duo qilib kuzatadi: «Sog‘ borib, salomat kelgin, bek og‘a».',
        mission: { t: 'Rolli o‘qish', who: '3 o‘quvchi', d: 'Barchin, Ko‘kaldosh va Boysari rollarida «qiz talab qilish» sahnasini o‘z so‘zlaringiz bilan sahnalashtiring.', sec: 240 },
      },
    ],
    pairs: [
      ['Ko‘kaldosh', 'to‘qson alpning eng zo‘ri'],
      ['Surxayil', 'yetti alpning onasi'],
      ['Qultoy', 'Boybo‘rining yilqichisi'],
      ['Boychibor', 'Alpomishning tulpori'],
      ['Narmoda', 'qo‘rqoq, nomard (haqorat so‘zi)'],
      ['Olti oy', 'Barchin olgan muhlat'],
      ['Ko‘kaman', 'Barchin yerga urgan alp'],
    ],
    quiz: [
      { q: 'Barchin alplardan qancha muhlat oladi?', options: ['olti oy', 'bir yil', 'qirq kun', 'uch kun'], answer: 0 },
      { q: 'Boybo‘ri Barchinning xatini nima qiladi?', options: ['sandiqqa yashiradi', 'o‘g‘liga beradi', 'yoqib yuboradi', 'qaytarib yuboradi'], answer: 0 },
      { q: 'Xatni Alpomishga kim yetkazadi?', options: ['Qaldirg‘ochoyim', 'Qultoy', 'Boybo‘ri', 'Yartiboy'], answer: 0 },
      { q: 'Qultoy Alpomishga nima qiladi?', options: ['tayoq bilan quvlaydi', 'ot sovg‘a qiladi', 'yo‘l ko‘rsatadi', 'xat beradi'], answer: 0 },
      { q: 'Qo‘riq necha marta Boychiborning bo‘yniga tushadi?', options: ['uch marta', 'bir marta', 'ikki marta', 'yetti marta'], answer: 0 },
      { q: 'Barchin alplarning eng zo‘rini nimadan taniydi?', options: ['tilla jig‘asidan', 'qilichidan', 'ovozidan', 'bo‘yidan'], answer: 0 },
      { q: 'Qaldirg‘ochoyim akasini qanday so‘z bilan uyaltiradi?', options: ['narmoda', 'baxil', 'dangasa', 'g‘arib'], answer: 0 },
    ],
    sort: {
      categories: ['Barchin', 'Qalmoq alplari'],
      items: [
        { text: 'vafodor', cat: 0 }, { text: 'zo‘ravon', cat: 1 },
        { text: 'olti oy muhlat so‘radi', cat: 0 }, { text: '«yo birimizga, yo barimizga»', cat: 1 },
        { text: 'ziyrak', cat: 0 }, { text: 'maqtanchoq', cat: 1 },
        { text: 'otasini yupatdi', cat: 0 }, { text: 'qizni sochidan tortdi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Voqealar zanjiri',
        items: [
          'To‘qson alp Barchinni talab qiladi',
          'Barchin Ko‘kamanni yerga uradi',
          'Ko‘kaldoshdan olti oy muhlat oladi',
          'O‘n yigit xatni Boybo‘riga yetkazadi',
          'Qaldirg‘och xatni sandiqdan topadi',
          'Qultoy Alpomishni quvlaydi',
          'Boychibor tanlanadi va Alpomish yo‘lga chiqadi',
        ],
      },
    ],
    qa: [
      { q: 'Boysari nega oilaviy masalani el bilan maslahatlashdi?', a: 'Qadimda muhim ishni kengash bilan hal qilish udum bo‘lgan; u yolg‘iz qolishdan ham xavotirda edi.' },
      { q: 'Barchin nega o‘tov ichidan javob beradi?', a: 'Iffat va hayo yuzasidan, begona erkaklarga yuzini ko‘rsatmaydi.' },
      { q: 'Boybo‘ri nega xatni yashirdi?', a: 'O‘g‘lini zo‘r yovning yurtiga yuborishdan qo‘rqdi.' },
      { q: 'Alpomishni yo‘lga kim undadi?', a: 'Singlisi Qaldirg‘ochoyim — uni uyaltirib, g‘ayratini qo‘zg‘adi.' },
      { q: 'Boychibor qanday tanlandi?', a: 'Qo‘riq uch marta shu chipor otning bo‘yniga tushdi.' },
    ],
    odd: [
      { items: ['Ko‘kaldosh', 'Ko‘kaman', 'Qorajon', 'Qultoy'], answer: 3, why: 'Qultoy — Qo‘ng‘irot yilqichisi; qolganlari qalmoq alplari.' },
      { items: ['jasorat', 'vafo', 'ziyraklik', 'xiyonat'], answer: 3, why: 'Xiyonat Barchinga xos emas.' },
      { items: ['xat', 'muhlat', 'qo‘riq', 'telefon'], answer: 3, why: 'Dostonda telefon yo‘q — xat bilan xabar yuboriladi.' },
    ],
    debate: [
      { claim: 'Boysari qizining gapiga kirib, uni alplar bilan yolg‘iz qoldirishi to‘g‘ri edi.', pro: 'Barchin aqlli va kuchli, o‘ziga ishonardi.', con: 'Ota qizini xavfga qo‘ymasligi kerak edi.' },
      { claim: 'Qaldirg‘ochoyim akasini «narmoda» deb haqorat qilib to‘g‘ri qildi.', pro: 'Akasining g‘ayratini uyg‘otish uchun kerak edi.', con: 'Yaqin odamni so‘z bilan ranjitish yaxshi emas.' },
    ],
    creative: [
      { task: 'Barchinning xatini bugungi tilda SMS qilib yozing (2–3 gap).', time: 60 },
      { task: 'Boychibor gapira olsa, uchinchi qo‘riq tushganda nima der edi?', time: 60 },
    ],
  },


  /* ===================== 4. Alpomish — 3 ===================== */
  {
    id: 'ad9-alpomish-3',
    source: 'I chorak • 4-dars • 23–28-betlar',
    title: '«Alpomish» (3): tushlar, do‘stlik va to‘rt shart',
    short: 'Uch tush, Qorajon bilan do‘stlik, Barchinning to‘rt sharti, Ko‘sa sinchi va Boychibor',
    theme: { emoji: '🌠', grad: 'from-sky-600 via-indigo-600 to-violet-700', border: 'border-indigo-200', tag: 'Doston • 3-qism' },
    lesson: [
      {
        title: 'Bir kecha — uch tush',
        emoji: '💭',
        text: 'Saharda uch kishi bir vaqtda tush ko‘radi. Dostonda tush — taqdirni oldindan bildiruvchi sirli eshik.',
        cards: [
          { e: '🏹', t: 'Alpomish', d: 'Cho‘ponlar qo‘shxonasida uxlab, tushida payg‘ambar va pirlarni ko‘radi: «Senga taqdir qildi Barchin zulfakdor».' },
          { e: '🌹', t: 'Barchin', d: 'Qiblada oy tug‘ib, atrofini to‘rt yulduz o‘raganini ko‘radi.' },
          { e: '🤝', t: 'Qorajon', d: 'Tushida Alpomish bilan do‘st bo‘ladi va iymon keltiradi.' },
        ],
      },
      {
        title: 'Tush ta’biri',
        emoji: '🔮',
        text: 'Barchin tushini kanizi Suqsuroyga aytadi. Kaniz uni shunday ta’bir qiladi:',
        reveal: [
          { q: '🌙 Qiblada tug‘ilgan oy', a: 'Rasul payg‘ambar — homiylik nishonasi.' },
          { q: '⭐ Oy atrofidagi to‘rt yulduz', a: 'To‘rt choriyor — payg‘ambarimizdan keyingi to‘rt xalifa.' },
          { q: '🐉 Yer yuzini tutgan ajdarho', a: 'Barcha avliyolar ruhi yordamga keladi.' },
        ],
      },
      {
        title: 'Notanish do‘st',
        emoji: '🤝',
        text: 'Qalmoq alplari Qorajonni «tentak bo‘lib qopti» deb masxara qiladi. Qorajon esa Murodtepada yotgan notanish yigitni ko‘rib, uni darhol taniydi.',
        chat: [
          { who: 'Qorajon', e: '🧔', text: 'Qorajon deydilar mening otimni. Xabar ber, bekvachcha, qayga borasan?' },
          { who: 'Alpomish', e: '🏹', side: 'r', text: 'Asli Boysun deydi mening yurtimni, laqabim — Alpomish, otim — Hakim.' },
          { who: 'Qorajon', e: '😵', text: '(quchoqlashganda yetti qovurg‘asi sinib) Rostingni ayt, bu ko‘rishganingmi yo urushganingmi?!' },
        ],
        note: 'Doston hazili: Alpomishning «ko‘rishishi»ga ham dosh berib bo‘lmaydi — u holda urushi qanday ekan?',
      },
      {
        title: 'Barchin nega darrov ergashmadi?',
        emoji: '⚖️',
        text: 'Qorajon sovchi bo‘lib boradi. Ammo Barchin: «Alpomish kepti deb, uning etagidan ushlab keta beraymi? Alplar ham olti oy umid bilan kutdi» deydi.',
        vs: {
          q: 'Barchin to‘g‘ri qildimi?',
          a: { t: '✅ Ha, adolatli', pts: ['Va’dasiga sodiq — hammaga teng imkon berdi', 'Alpomishni sinab ko‘rmoqchi'] },
          b: { t: '❌ Yo‘q, xavfli', pts: ['Alpomish yutqazishi mumkin edi', 'Yuragi tanlab bo‘lgan-ku'] },
        },
      },
      {
        title: 'To‘rt shart',
        emoji: '🏆',
        cards: [
          { e: '🐎', t: '1. Poyga', d: 'Qirq kunlik yo‘ldagi Boboxon tog‘idan poyga — oti o‘zgan yigitga tegaman.' },
          { e: '🏹', t: '2. Yoy tortish', d: 'Yoyi sinmay qolgan yoyandoz polvonga.' },
          { e: '🎯', t: '3. Merganlik', d: 'Ming qadamdan tanga pulni urgan merganga.' },
          { e: '🤼', t: '4. Kurash', d: 'To‘qson alpni yiqqan nor bilakli polvonga.' },
        ],
        mission: { t: 'Guruh ishi', who: '4 guruh', d: 'Har guruh bitta shartni olsin: bu shart hayotda nimani sinaydi? Alp va otning qaysi xususiyati tekshiriladi?', sec: 240 },
      },
      {
        title: 'Ko‘sa sinchi',
        emoji: '📏',
        text: 'Ko‘kaldosh sinchisiga Boychiborni ko‘rsatadi. Sinchi o‘lchab ko‘rib hayron qoladi:',
        facts: [
          { n: '96', l: 'qarich: sag‘risidan qulog‘igacha' },
          { n: '63', l: 'qarich: ayil tortuvi' },
          { n: '4,5', l: 'gaz qanoti qo‘ltig‘ida yashiringan!' },
        ],
        note: 'Sinchi haqiqatni aytgani uchun Ko‘kaldosh uning ko‘zini o‘ydiradi. Zolim haqiqatdan qo‘rqadi.',
      },
      {
        title: 'Sinchi nega yolg‘on gapirmadi?',
        emoji: '👁️',
        reveal: [
          { q: 'Ko‘sa sinchi xo‘jayinga yoqadigan gap aytsa bo‘lardi-ku?', a: 'U kasbiga, haqiqatga sodiq qoldi. Balki xo‘jayinlarini xavfdan ogohlantirmoqchi ham bo‘lgan.' },
          { q: 'Qorajon Boychiborni necha tillaga «sotib oladi»?', a: 'Sakson tillaga — Alpomishning o‘rniga poygaga chiqish uchun.' },
        ],
        text: 'Qorajon qirq kunlik yo‘lga, Boboxon tog‘iga otlanadi: «Qirq besh kunda kelmasam, ham otingni, ham do‘stingni o‘ldi de».',
      },
    ],
    pairs: [
      ['Qorajon', 'qalmoq alpi, Alpomishning do‘sti'],
      ['Suqsuroy', 'Barchinning kanizi'],
      ['To‘rt choriyor', 'to‘rt xalifa'],
      ['Ko‘sa sinchi', 'Boychiborni o‘lchagan usta'],
      ['Boboxon tog‘i', 'poyga boshlanadigan joy'],
      ['Murodtepa', 'Alpomish va Qorajon uchrashgan joy'],
      ['Ko‘kdo‘nan', 'Ko‘kaldoshning oti'],
    ],
    quiz: [
      { q: 'Bir kechada necha kishi tush ko‘radi?', options: ['uch', 'ikki', 'to‘rt', 'yetti'], answer: 0 },
      { q: 'Barchin tushida nimani ko‘radi?', options: ['oy va to‘rt yulduzni', 'quyosh va bulutni', 'ot va qilichni', 'daryo va ko‘prikni'], answer: 0 },
      { q: 'Qorajon Barchinga kim bo‘lib boradi?', options: ['sovchi va xabarchi', 'kuyov', 'qorovul', 'sinchi'], answer: 0 },
      { q: 'Barchin necha shart qo‘yadi?', options: ['to‘rt', 'uch', 'yetti', 'bitta'], answer: 0 },
      { q: 'Poyga qayerdan boshlanadi?', options: ['Boboxon tog‘idan', 'Asqartog‘dan', 'Boysundan', 'Ko‘kqamish ko‘lidan'], answer: 0 },
      { q: 'Sinchi Boychiborning qo‘ltig‘ida nimani ko‘radi?', options: ['qanotni', 'jarohatni', 'tamg‘ani', 'oltinni'], answer: 0 },
      { q: 'Ko‘kaldosh sinchini qanday jazolaydi?', options: ['ko‘zini o‘ydiradi', 'haydab yuboradi', 'zindonga tashlaydi', 'kechiradi'], answer: 0 },
    ],
    sort: {
      categories: ['Barchinning shartlari', 'Shartlarda yo‘q'],
      items: [
        { text: 'poyga', cat: 0 }, { text: 'shaxmat', cat: 1 },
        { text: 'yoy tortish', cat: 0 }, { text: 'qo‘shiq aytish', cat: 1 },
        { text: 'tanga urish', cat: 0 }, { text: 'suzish', cat: 1 },
        { text: 'kurash', cat: 0 }, { text: 'boylik ko‘rsatish', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Voqealarni tartiblang',
        items: [
          'Uch kishi bir kechada tush ko‘radi',
          'Suqsuroy Barchinning tushini ta’bir qiladi',
          'Qorajon Murodtepada Alpomish bilan do‘st bo‘ladi',
          'Qorajon sovchi bo‘lib Barchinga boradi',
          'Barchin to‘rt shart qo‘yadi',
          'Ko‘sa sinchi Boychiborni o‘lchaydi',
          'Qorajon Boychiborni minib Boboxonga jo‘naydi',
        ],
      },
    ],
    qa: [
      { q: 'Dostonda tush qanday vazifa bajaradi?', a: 'Taqdirni oldindan bildiradi, qahramonlarni bir-biriga bog‘laydi.' },
      { q: 'Qorajon notanish Alpomish bilan qanday do‘st bo‘ldi?', a: 'Tushida unga ko‘rsatildi, ko‘rganda tanib, do‘stlik tutindi.' },
      { q: 'Barchin nega shart qo‘ydi?', a: 'Va’dasiga sodiq qolib, alplarga ham teng imkon berdi va Alpomishni sinamoqchi bo‘ldi.' },
      { q: 'Sinchi haqiqatni aytib nimadan qo‘rqmadi?', a: 'Xo‘jayinning g‘azabidan — u kasbiga va haqiqatga sodiq qoldi.' },
    ],
    odd: [
      { items: ['oy', 'to‘rt yulduz', 'ajdarho', 'kamalak'], answer: 3, why: 'Kamalak Barchinning tushida yo‘q.' },
      { items: ['Ko‘kaldosh', 'Ko‘kaman', 'Qorajon', 'Suqsuroy'], answer: 3, why: 'Suqsuroy — Barchinning kanizi, qolganlari alplar.' },
    ],
    debate: [
      { claim: 'Qorajon tushiga ishonib notanish odam bilan do‘st tutinib, tavakkal qildi.', pro: 'Tanimagan odamga ishonish xavfli.', con: 'Yurak sezgisi va adolat tuyg‘usi uni to‘g‘ri yo‘lga boshladi.' },
    ],
    creative: [
      { task: 'Barchinning to‘rt sharti o‘rniga bugungi kunda siz qanday 3 shart qo‘yardingiz? (bilim, odob, kasb...)', time: 90 },
      { task: 'Ko‘sa sinchining Boychibor haqidagi «tavsifnomasi»ni 3 gapda yozing.', time: 90 },
    ],
  },

  /* ===================== 5. Alpomish — 4 + xayrlashuv ===================== */
  {
    id: 'ad9-alpomish-4',
    source: 'I chorak • 5-dars • 29–38-betlar',
    title: '«Alpomish» (4) va «Alpomish va Barchinoy xayrlashuvi»',
    short: 'Nomardlik va g‘alaba, to‘y udumlari, ota duosi; Usmon Azim she’rida Vatan so‘zi',
    theme: { emoji: '🐎', grad: 'from-emerald-500 via-teal-600 to-cyan-700', border: 'border-emerald-200', tag: 'Doston • 4-qism + she’r' },
    lesson: [
      {
        title: 'Boboxon tog‘idagi nomardlik',
        video: AD9_MEDIA.alpomishFilm,
        emoji: '⛓️',
        steps: [
          { e: '⛓️', t: 'Qalmoqlar hiylasi', d: 'Ko‘kaldosh boshliq alplar Qorajonni tog‘da bog‘lab, Boychibor tuyog‘iga qulmix qoqadi.' },
          { e: '🙏', t: 'Qorajonning nolasi', d: 'Payg‘ambarlar va pirlarni yordamga chaqiradi.' },
          { e: '✨', t: 'Pir yordami', d: 'Rajabxo‘ja piri kelib bog‘ichlarni yechadi — Qorajon kim yechganini ham bilmay qoladi.' },
          { e: '💨', t: 'Quvlash', d: 'Peshinda Boychibor poygachilarni quvib yetadi, otlarni birin-ketin ortda qoldiradi.' },
        ],
      },
      {
        title: '«Qurruyo-qur, hayt-a, to‘ramning oti!»',
        emoji: '📣',
        poem: {
          lines: [
            'Qurruyo-qur, hayt-a, to‘ramning oti,',
            'Oq to‘shim — yayloving, sochim shibirtki...',
            'To o‘lguncha sayising bo‘p yurayin.',
          ],
          author: 'Barchinning Boychiborga xitobi',
        },
        text: 'Barchinning ovozi Boychiborning qulog‘iga yetadi — ot suvliqni tishlab, Ko‘kdo‘nandan o‘zib ketadi va baxmal o‘tovni yetti marta aylanib to‘xtaydi!',
      },
      {
        title: 'Barchin va jonivor',
        emoji: '💗',
        text: 'Boychibor tuyog‘idagi mixlar azobidan yiqiladi. Barchin «Mening uchun hayvon azob ko‘ribdi» deb, ro‘molini tuyoqqa yozib, qulmixlarni tishi bilan sug‘urib oladi.',
        reveal: [{ q: 'Bu lavha Barchinning qaysi fazilatini ko‘rsatadi?', a: 'Mehr-shafqat, jonivorga ham rahm, minnatdorlik — qahramon qiz faqat jasur emas, mehribon ham.' }],
      },
      {
        title: 'Yoy, miltiq va kurash',
        emoji: '🎯',
        facts: [
          { n: '🐎', l: 'Poyga — Boychibor o‘zdi' },
          { n: '🏹', l: 'Yoy — Ko‘kaldoshniki sindi, Alpomishniki butun' },
          { n: '🎯', l: 'Miltiq — ming qadamdan tanga urildi' },
          { n: '🤼', l: 'Kurash — Alpomish Ko‘kaldoshni yengdi' },
        ],
        text: 'Kurashda avval Qorajon to‘qson alpni birma-bir yengadi. Faqat Ko‘kaldosh qolganda, «kun namozgar» bo‘lib kurash ertaga qoldiriladi. Ertasi Alpomish Ko‘kaldosh bilan olishib, uni yengadi.',
      },
      {
        title: 'To‘y udumlari — milliy xazina',
        emoji: '💍',
        cards: [
          { e: '🎀', t: 'Chimildiq', d: 'Kelin-kuyov uchun tutiladigan parda.' },
          { e: '🐕', t: '«It irillar»', d: 'Kuyov yo‘lini to‘sib, sovg‘a so‘raladi.' },
          { e: '💇‍♀️', t: '«Chach siypatar»', d: 'Kuyovga kelinning sochini siypatish udumi.' },
          { e: '🍲', t: '«Kuyov tovoq»', d: 'Yangalar tovoqqa tanga-tilla soladi.' },
          { e: '🐐', t: '«Kuyov uloq»', d: 'Yigitlar kuyovdan uloq so‘raydi.' },
          { e: '🤲', t: 'Ota duosi', d: 'Boysari qizini duo qilib kuzatadi.' },
        ],
        mission: { t: 'Savol', d: 'Bu udumlardan qaysilari sizning mahallangizda bor? Qanday nom bilan ataladi?', sec: 120 },
      },
      {
        title: 'Ota duosi',
        emoji: '🤲',
        quote: { text: 'Yaxshilik ko‘r, yomonlikni ko‘rmagin... Yolg‘izman deb, bolam, yig‘lab yurmagin', by: 'Boysarining duosidan' },
        text: 'Boysari g‘ururi tufayli elga qaytmaydi va qalmoq yurtida yolg‘iz qoladi. O‘n ming uyli Qo‘ng‘irot Barchin bilan Boysunga qaytadi, Qorajon ham do‘sti bilan ketadi.',
      },
      {
        title: 'She’riy davom: xayrlashuv',
        emoji: '🌙',
        text: 'Xalq shoiri Usmon Azim dostondagi bir lahzani — Alpomish yana safarga ketayotgan, Barchin esa farzand kutayotgan paytni — she’riy suhbatga aylantirgan. She’rni rollarga bo‘linib o‘qing (37–38-betlar).',
        cards: [
          { e: '🌹', t: 'Barchin so‘raydi', d: 'Olti oy o‘tib qaytmasang, bolangga nima deyman? U ilk bor qaysi so‘zni eshitsin? Allaga nimani qo‘shay?' },
          { e: '🏹', t: 'Alpomish javob beradi', d: 'Bolamga ilk bor «Vatan» de. Otasi Alpomish, eli Qo‘ng‘irot, tuprog‘i Boysun ekanini aytgin.' },
        ],
      },
      {
        title: 'Eng muhim so‘z — Vatan',
        emoji: '🏡',
        quote: { text: 'Bolamga «Vatan», de ilk bora', by: 'Usmon Azim' },
        steps: [
          { e: '🏡', t: 'Vatanni tanit', d: 'Bolaning ilk so‘zi — «Vatan».' },
          { e: '🛡️', t: 'Otasini va elini tanit', d: 'Otasi Alpomish, eli Qo‘ng‘irot, tuprog‘i Boysun.' },
          { e: '💎', t: 'Boylikka aldanmasin', d: 'Boylikdan ham balandda el-yurt turadi.' },
          { e: '🦁', t: 'Sher bo‘lsin', d: 'Yurtiga suyanchiq bo‘lsin, nomini baxshilar kuylasin.' },
        ],
      },
      {
        title: 'Yor yoki ona?',
        emoji: '💞',
        vs: {
          q: 'Barchin bu she’rda kim sifatida gapiradi?',
          a: { t: '💑 Yor', pts: ['Ayriliqdan qo‘rqadi', 'Hijronda yig‘lashini aytadi'] },
          b: { t: '🤱 Bo‘lajak ona', pts: ['Bolasiga nima deyishni so‘raydi', 'Alla va beshik haqida o‘ylaydi'] },
        },
        mission: { t: 'Uyga vazifa', d: 'Ikki ustunli jadval: «Meni o‘ylantirdi...» va «Meni ta’sirlantirdi...». Xayrlashuvdan kamida 2 tadan fikr yozing.' },
      },
    ],
    pairs: [
      ['Qulmix', 'Boychibor tuyog‘iga qoqilgan mix'],
      ['Rajabxo‘ja piri', 'Qorajonni bog‘ichdan xalos qilgan'],
      ['Chimildiq', 'kelin-kuyov pardasi'],
      ['«Kuyov uloq»', 'yigitlar kuyovdan uloq so‘raydi'],
      ['Usmon Azim', '«Alpomish va Barchinoy xayrlashuvi»'],
      ['«Vatan»', 'bolaning ilk so‘zi bo‘lsin'],
      ['Boysari', 'qalmoq yurtida yolg‘iz qoldi'],
    ],
    quiz: [
      { q: 'Qalmoqlar Boychiborga qanday nomardlik qiladi?', options: ['tuyog‘iga mix qoqadi', 'ovqatiga zahar soladi', 'o‘g‘irlab ketadi', 'yo‘ldan adashtiradi'], answer: 0 },
      { q: 'Qorajonning bog‘ichlarini kim yechadi?', options: ['Rajabxo‘ja piri', 'Alpomish', 'Barchin', 'Ko‘kaldosh'], answer: 0 },
      { q: 'Boychibor marrada o‘tovni necha marta aylanadi?', options: ['yetti', 'uch', 'bir', 'qirq'], answer: 0 },
      { q: 'Mixlarni Barchin qanday sug‘uradi?', options: ['tishi bilan', 'qilich bilan', 'Qorajon yordamida', 'sinchi bilan'], answer: 0 },
      { q: 'Yoy tortishda kimning yoyi sinadi?', options: ['Ko‘kaldoshning', 'Alpomishning', 'Qorajonning', 'Boysarining'], answer: 0 },
      { q: 'Alpomish bolasining ilk so‘zi qanday bo‘lishini istaydi?', options: ['Vatan', 'ona', 'ota', 'non'], answer: 0 },
      { q: 'Boysari to‘ydan keyin nima qiladi?', options: ['qalmoq yurtida qoladi', 'Boysunga qaytadi', 'Makkaga ketadi', 'Ko‘kaldosh bilan jang qiladi'], answer: 0 },
    ],
    sort: {
      categories: ['Mardlik', 'Nomardlik'],
      items: [
        { text: 'Qorajonning do‘stlikka sodiqligi', cat: 0 }, { text: 'tuyoqqa mix qoqish', cat: 1 },
        { text: 'Barchinning mixni sug‘urishi', cat: 0 }, { text: 'Qorajonni tog‘da bog‘lash', cat: 1 },
        { text: 'halol kurash', cat: 0 }, { text: 'sinchining ko‘zini o‘yish', cat: 1 },
        { text: '«Rabbim!» deb yoy tortish', cat: 0 }, { text: 'qo‘rqitib qizni olish', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'G‘alaba yo‘li',
        items: [
          'Qalmoqlar Qorajonni bog‘lab, otga mix qoqadi',
          'Pir Qorajonni bog‘ichdan xalos qiladi',
          'Barchinning ovozi bilan Boychibor o‘zib keladi',
          'Barchin mixlarni sug‘urib oladi',
          'Alpomish yoy va miltiqda g‘olib bo‘ladi',
          'Alpomish Ko‘kaldoshni kurashda yengadi',
          'To‘y bo‘ladi, Boysari qizini duo qilib kuzatadi',
        ],
      },
    ],
    qa: [
      { q: '«Kun namozgar... Kurashga javob bo‘libdi» misrasidan nimani bilamiz?', a: 'Musobaqaning qat’iy tartibi bo‘lgan: kech kirsa, kurash to‘xtatilgan.' },
      { q: 'Boysari nega Boysunga qaytmadi?', a: 'G‘ururi yo‘l qo‘ymadi, el ta’na qiladi deb qo‘rqdi.' },
      { q: 'Dostondagi to‘y udumlaridan uchtasini ayting.', a: 'Chimildiq, «it irillar», «chach siypatar», «kuyov tovoq», «kuyov uloq».' },
      { q: '«Boylikka bo‘lma xaridor» tilagini qanday tushunasiz?', a: 'Inson boylikni el-yurt manfaatidan ustun qo‘ymasligi kerak.' },
      { q: 'Alpomish farzandi qanday inson bo‘lishini istaydi?', a: 'Sher yurakli, yurtiga suyanchiq va xizmatkor.' },
    ],
    odd: [
      { items: ['chimildiq', 'kuyov tovoq', 'it irillar', 'beshikkerti'], answer: 3, why: 'Beshikkerti — to‘y emas, bolalikdagi unashtirish.' },
      { items: ['Vatan', 'Boysun', 'Qo‘ng‘irot', 'Kashal'], answer: 3, why: 'Kashal — qalmoq yurti; qolganlarini Alpomish farzandiga tanitmoqchi.' },
      { items: ['Alpomish', 'Qorajon', 'Barchin', 'Ko‘kaldosh'], answer: 3, why: 'Ko‘kaldosh — salbiy obraz.' },
    ],
    debate: [
      { claim: 'Qorajon o‘z qavmiga xiyonat qildi.', pro: 'U akalariga qarshi chiqdi.', con: 'U adolat va haqiqat tarafini oldi — bu xiyonat emas, mardlik.' },
      { claim: 'Bolaning ilk so‘zi «Vatan» bo‘lishi kerak.', pro: 'Vatan tuyg‘usi beshikdan singadi.', con: 'Birinchi so‘z tabiiy ravishda «ona» bo‘ladi, Vatan esa tarbiya bilan keladi.' },
    ],
    creative: [
      { task: 'Poyga sharhlovchisi bo‘ling: Boychibor marraga yetib kelayotgan lahzani 20 soniyada jonli sharhlang!', time: 60 },
      { task: 'Alpomishga javob xati yozing — Barchin nomidan 3 gap.', time: 90 },
    ],
  },

  /* ===================== 6. Baxshiyona ===================== */
  {
    id: 'ad9-baxshiyona',
    source: 'I chorak • 6-dars • 39–41-betlar',
    title: 'Usmon Azim. «Baxshiyona» turkumidan',
    short: '«Maysaga ezmayman, deb aytdim...» va «Ustozim deganing...»: shogird va ustoz suhbati',
    theme: { emoji: '🎶', grad: 'from-teal-600 via-cyan-600 to-sky-600', border: 'border-cyan-200', tag: 'She’riyat • Xalqona ohang' },
    lesson: [
      {
        title: 'Boysunlik shoir',
        emoji: '🏔️',
        facts: [
          { n: '1950', l: '13-avgust, Boysun tumani, G‘aza qishlog‘ida tug‘ilgan' },
          { n: '2000', l: '«O‘zbekiston xalq shoiri» unvoni' },
          { n: '10+', l: 'she’riy to‘plam: «Baxshiyona», «Ko‘zgu», «Yurak»...' },
        ],
        text: 'Usmon Azim — shoir, dramaturg, ssenariynavis. «Alpomish» dostoni asosidagi film ssenariysini ham u yozgan. Alpomishning yurti Boysunda tug‘ilgani bejiz emas — uning she’rlarida baxshilar ohangi yangraydi.',
      },
      {
        title: '«Baxshiyona» — nimasi o‘ziga xos?',
        emoji: '🪘',
        cards: [
          { e: '🧙‍♂️', t: 'Elbek baxshi', d: 'Dono ustoz, dunyoning achchiq-chuchugini ko‘rgan.' },
          { e: '🧑‍🎤', t: 'Elomon', d: 'Yosh shogird, dunyoga «aytadiganini aytib» qaytgan.' },
          { e: '📖', t: 'Shakl', d: 'Nasriy qismda doston kabi ichki qofiyalar, she’riy qismda xalqona qo‘shiq ohangi.' },
        ],
        text: 'Elbek baxshi shogirdiga do‘mbirasini berib: «Dunyoga aytadiganingni aytgin, ko‘ksingni tog‘ qilib, eson-omon qaytgin», deb safarga jo‘natadi.',
      },
      {
        title: 'Elomon dunyoga nima dedi?',
        emoji: '🌍',
        text: 'Qaytgan shogird har bir narsaga bergan va’dasini sanaydi (she’r matni — 40-betda):',
        cards: [
          { e: '🌱', t: 'Maysaga', d: 'Ezmayman' },
          { e: '🌳', t: 'Daraxtga', d: 'Kesmayman' },
          { e: '🟫', t: 'Tuproqqa', d: 'Sen uchun o‘lsam, og‘riqni sezmayman' },
          { e: '🕊️', t: 'Qushlarga', d: 'Otmayman' },
          { e: '💛', t: 'Yoriga', d: 'Sotmayman — sodiq qolaman' },
          { e: '🔥', t: 'Haqiqatga', d: 'Haqni aytsam, o‘tda kuymayman, suvda botmayman' },
        ],
        reveal: [{ q: 'Nega Elomon aynan maysa, daraxt, qushga murojaat qiladi?', a: 'Bu — tabiatga, hayotga mehr va mas’uliyat qasamyodi. Haqiqiy shoir avvalo yer yuzidagi tiriklikni asraydi.' }],
      },
      {
        title: 'Vatan — hamma narsaga arziydi',
        emoji: '🏡',
        text: 'Elomon tog‘ cho‘qqisiga chiqib, ko‘z oldida O‘zbekistonni ko‘radi va yig‘lab duo qiladi. U Vatanga ko‘z yoshi ham, quvonch ham, butun boshi ham arziydi, deydi.',
        quote: { text: 'Otamdan meros qolgansan, Bolamdan qarzim — sen', by: 'Usmon Azim, «Baxshiyona»' },
        reveal: [{ q: 'Bu ikki misra ajdod va avlodni qanday bog‘laydi?', a: 'Vatan otadan meros bo‘lib keladi va uni avlodga obod holda yetkazish — qarz. Biz zanjirning o‘rtasidagi halqamiz.' }],
      },
      {
        title: 'Ustozning nasihati',
        emoji: '🧙‍♂️',
        text: 'Elbek baxshi shogirdini dunyoning adolatsizliklaridan ogoh qiladi. Har bandda «chidagin, bolam» deb takrorlaydi — bu radifga o‘xshash takror she’rning yuragi.',
        steps: [
          { e: '🎭', t: 'Ishongan odaming soxta chiqsa', d: 'Ustozing she’rfurush, sevganing xoin, hukmdoring elfurush chiqsa...' },
          { e: '🌫️', t: 'Yolg‘on haqiqat o‘rnini olsa', d: 'Yomonlar va aldamchi zamonlar marhamat topsa...' },
          { e: '🪨', t: 'Toshlar «odamman» desa', d: 'Qalbsizlar insonlik da’vo qilsa...' },
          { e: '🎵', t: 'Chida — lekin kuylashdan to‘xtama!', d: 'Dardlaring qo‘shiqqa aylansin, qilichning tig‘ida bo‘lsa ham kuyla.' },
        ],
      },
      {
        title: '«She’rfurush» kim?',
        emoji: '💸',
        vs: {
          q: 'Chidash va kuylash — bir-biriga zid emasmi?',
          a: { t: '🤐 Chidash', pts: ['Sabr bilan og‘irlikka dosh berish', 'Achchiqqa berilib, o‘zini yo‘qotmaslik'] },
          b: { t: '🎤 Kuylash', pts: ['Haqiqatni aytishdan to‘xtamaslik', 'Dardni so‘zga — qo‘shiqqa aylantirish'] },
        },
        note: 'She’rfurush — so‘zini, iste’dodini manfaat uchun sotadigan, haqiqatni emas, xo‘jayinga yoqadigan gapni yozadigan odam.',
      },
      {
        title: 'Safar qayerda bo‘lgan?',
        emoji: '🧭',
        reveal: [
          { q: 'Elbek baxshi qo‘shiqni aytib quyoshga tik qaraydi — ko‘zi yoshlanmaydi. Nega?', a: 'U ko‘p narsani ko‘rgan, dardi qotib, irodaga aylangan. Bu — kuchli ruh ramzi.' },
        ],
        mission: { t: 'Ijodiy yozma ish', d: 'Elomon qayerlarga borgan, kimlarni ko‘rgan deb o‘ylaysiz? Uning safarini 5–6 gapda tasvirlang.', sec: 300 },
      },
    ],
    pairs: [
      ['Elbek baxshi', 'dono ustoz'],
      ['Elomon', 'yosh shogird'],
      ['Usmon Azim', '1950-yil, Boysun'],
      ['She’rfurush', 'so‘zini manfaatga sotuvchi'],
      ['«Chidagin, bolam»', 'nasihatdagi takror'],
      ['Do‘mbira', 'baxshining cholg‘usi'],
      ['2000-yil', '«Xalq shoiri» unvoni'],
    ],
    quiz: [
      { q: 'Usmon Azim qayerda tug‘ilgan?', options: ['Boysunda', 'Andijonda', 'Toshkentda', 'Xivada'], answer: 0 },
      { q: 'Elbek baxshi shogirdiga nimani topshirib yuboradi?', options: ['do‘mbirasini', 'qilichini', 'kitobini', 'otini'], answer: 0 },
      { q: 'Elomon maysaga nima deydi?', options: ['ezmayman', 'kesmayman', 'otmayman', 'sotmayman'], answer: 0 },
      { q: 'Elomonning fikricha, Vatan bolasidan nima?', options: ['qarzi', 'sovg‘asi', 'merosi', 'tilagi'], answer: 0 },
      { q: 'Elbek baxshi nasihatida qaysi so‘zni takrorlaydi?', options: ['chidagin', 'yugurgin', 'unutgin', 'kechirgin'], answer: 0 },
      { q: 'Ustoz shogirdga qilichning tig‘ida ham nima qil deydi?', options: ['kuyla', 'jim tur', 'qoch', 'yig‘la'], answer: 0 },
      { q: 'Usmon Azim qachon xalq shoiri bo‘lgan?', options: ['2000-yil', '1991-yil', '1975-yil', '2010-yil'], answer: 0 },
    ],
    sort: {
      categories: ['Elomonning va’dalari', 'Elbekning ogohlantirishlari'],
      items: [
        { text: 'maysani ezmaslik', cat: 0 }, { text: 'ustoz she’rfurush chiqsa', cat: 1 },
        { text: 'qushni otmaslik', cat: 0 }, { text: 'yolg‘on marhamat topsa', cat: 1 },
        { text: 'yorni sotmaslik', cat: 0 }, { text: 'podshoh elfurush chiqsa', cat: 1 },
        { text: 'daraxtni kesmaslik', cat: 0 }, { text: 'toshlar «odamman» desa', cat: 1 },
      ],
    },
    qa: [
      { q: 'Elbek baxshi shogirdini nega safarga yubordi?', a: 'Dunyoni ko‘rib, o‘z so‘zini topishi, shoir bo‘lib yetilishi uchun.' },
      { q: 'Elomon qanday yigit?', a: 'Vatanparvar, tabiatga mehrli, sodiq, haqgo‘y.' },
      { q: '«She’rfurush» deganda kim nazarda tutiladi?', a: 'So‘zini manfaat uchun sotadigan, haqiqatni yozmaydigan ijodkor.' },
      { q: 'Nega ustoz «chida, lekin kuyla» deydi?', a: 'Adolatsizlikka dosh berish kerak, lekin haqiqatni aytishdan to‘xtamaslik shart.' },
    ],
    odd: [
      { items: ['maysa', 'daraxt', 'qush', 'qilich'], answer: 3, why: 'Elomon qilichga emas, tiriklikka murojaat qiladi.' },
      { items: ['«Baxshiyona»', '«Ko‘zgu»', '«Yurak»', '«Alpomish» dostoni'], answer: 3, why: '«Alpomish» xalq dostoni; qolganlari Usmon Azim to‘plamlari.' },
    ],
    debate: [
      { claim: 'Haqiqatni aytgan odam hech qachon kuymaydi.', pro: 'Haqiqat oxir-oqibat g‘olib bo‘ladi.', con: 'Tarixda haqiqat uchun azob chekkanlar ko‘p bo‘lgan.' },
      { claim: 'Yaxshi shogird ustozidan o‘zib ketishi kerak.', pro: 'Ustozning eng katta quvonchi shu.', con: 'Avval ustozning tajribasini to‘liq o‘zlashtirish lozim.' },
    ],
    creative: [
      { task: 'O‘zingiz «... deb aytdim» qolipida 2 misra to‘qing: «Kitobga ... deb aytdim».', time: 90 },
      { task: 'Ustozingizga bir jumlalik minnatdorlik so‘zi ayting.', time: 60 },
    ],
  },

  /* ===================== 7. Karvon ko‘rdim ===================== */
  {
    id: 'ad9-karvon',
    source: 'I chorak • 7-dars • 42–43-betlar',
    title: 'Usmon Azim. «Karvon ko‘rdim...»',
    short: 'Kelin karvoni, Oytumanning bevafoligi va oshiqning ulug‘ qalbi',
    theme: { emoji: '🐫', grad: 'from-orange-500 via-amber-500 to-yellow-400', border: 'border-amber-200', tag: 'Lirik she’r • Muhabbat' },
    lesson: [
      {
        title: 'Yo‘ldagi uchrashuv',
        emoji: '🐫',
        text: 'Elbek baxshi bir kambag‘alning to‘yini qizitib qaytayotib, dabdabali karvonga duch keladi: tuyalar atlas-kimxob yopilgan, osmonga mushak otilgan, yigitlar shovqin qiladi.',
        chat: [
          { who: 'Elbek baxshi', e: '🧙‍♂️', text: 'Ho‘v karvonboshi, yo‘l bo‘lsin?' },
          { who: 'Karvonboshi', e: '😤', side: 'r', text: 'Yo‘ldan qoch! Kelin olib ketyapmiz.' },
        ],
        reveal: [{ q: 'Elbek baxshi kelinni qanday taniydi?', a: 'Yig‘i tovushidan! Bu — Oytuman, uning sevgilisi. Yurakdagi muhabbat ovozni ham taniydi.' }],
      },
      {
        title: 'Ikki dunyo',
        emoji: '⚖️',
        cards: [
          { e: '💰', t: 'Karvon dunyosi', d: 'Boylik, dabdaba, «ostonasi tillo yurt», mol-dunyoning izmi.' },
          { e: '🎵', t: 'Baxshi dunyosi', d: 'Kambag‘allik, qo‘shiq, yurak — «yurak degan sarbon».' },
        ],
        text: 'Oytuman va’dasini unutib, boylik tomon ketmoqda. Oshiq esa kambag‘alligini la’natlaydi, lekin qasos emas, qo‘shiq tanlaydi.',
      },
      {
        title: 'Naqarot — she’rning yuragi',
        emoji: '🔁',
        quote: { text: 'Peshonangning yozdig‘idan ayrilma, yor', by: 'Usmon Azim, «Karvon ko‘rdim...»' },
        text: 'Har band oxirida takrorlanadigan qism — naqarot. «Yozdig‘i» — peshonaga yozilgan taqdir. Oshiq yorini qarg‘amaydi: «taqdiringdan ayrilma, baxtli bo‘l», deydi.',
        reveal: [{ q: 'Naqarot nimani kuchaytiradi?', a: 'Oshiqning kechirimli, mard qalbini va qo‘shiq ohangini — she’r xalq qo‘shig‘iga aylanadi.' }],
      },
      {
        title: 'Ramzlarni yeching',
        emoji: '🗝️',
        reveal: [
          { q: '🐫 Bo‘zlab borayotgan tuyalar', a: 'Hatto jonivorlar ham bu nohaq ayriliqqa yig‘lamoqda — oshiq dardi tabiatga ko‘chgan.' },
          { q: '❄️ Nortuyada «muzlab borayotgan» yor', a: 'Oytuman baxtsiz: tashqi dabdaba ichidagi sovuqlikni yashirolmaydi.' },
          { q: '🌺 Qizg‘aldoqzor yo‘l', a: 'Qizil rang — yurak qoni, qurbon bo‘lgan muhabbat; ayni paytda bahor va go‘zallik.' },
          { q: '🏰 Buzilgan qal’a', a: 'Oshiqning yuragi — ishonch qal’asi vayron bo‘ldi.' },
        ],
      },
      {
        title: 'Mard oshiqning so‘zlari',
        emoji: '🦁',
        steps: [
          { e: '💔', t: 'Armon bilan qolaman', d: 'Mard odam armon bilan qoladi, lekin xo‘rlanmaydi.' },
          { e: '🎶', t: 'Qo‘shiq yig‘ishtiradi', d: 'Parchalansam — meni qo‘shiq yig‘adi; sen esa qo‘shiqsiz qolib, to‘zib ketding.' },
          { e: '😊', t: 'Kulib ket', d: 'Yig‘lama, g‘amga o‘zim xaridorman, o‘zim bozor.' },
          { e: '🏔️', t: 'Tuprog‘ingni unutma', d: 'O‘zga yurtda menga emas, o‘z tuprog‘ingga intizor bo‘l.' },
          { e: '🌍', t: 'Yarim yurak ham yetadi', d: 'Yuragim yarim bo‘lsa ham, kuylasam olam to‘ladi.' },
        ],
      },
      {
        title: 'Kim kuchliroq?',
        emoji: '🤔',
        vs: {
          q: 'Bu hikoyada kim yutdi?',
          a: { t: '💰 Karvon (boylik)', pts: ['Kelinni olib ketdi', 'Kuch va dabdaba bor'] },
          b: { t: '🎵 Baxshi (yurak)', pts: ['Qalbini, qo‘shig‘ini saqladi', 'Olam uning qo‘shig‘iga to‘ladi'] },
        },
      },
      {
        title: 'Qo‘shiq bo‘lib yangragan she’r',
        audio: AD9_MEDIA.karvon,
        emoji: '🎧',
        text: 'Bu she’rni O‘zbekiston xalq artisti Sherali Jo‘rayev qo‘shiq qilib kuylagan. Qo‘shiqni tinglang va kuy she’r mazmuniga qanchalik mos ekanini baholang.',
        mission: { t: 'Tinglash topshirig‘i', d: 'Qo‘shiqni tinglab, 3 so‘z bilan kayfiyatingizni yozing. Kuy she’rning qaysi tuyg‘usini eng kuchli yetkazdi?', sec: 180 },
      },
    ],
    pairs: [
      ['Oytuman', 'Elbek baxshining sevgilisi'],
      ['Naqarot', 'har bandda takrorlanadigan qism'],
      ['Yozdig‘i', 'peshonaga yozilgan taqdir'],
      ['Bo‘za', 'qadimiy ichimlik'],
      ['Shotir', 'tuya yetaklovchi xizmatkor'],
      ['Qizg‘aldoqzor', 'karvon yo‘li ramzi'],
      ['Sherali Jo‘rayev', 'she’rni qo‘shiq qilib kuylagan'],
    ],
    quiz: [
      { q: 'Elbek baxshi karvonda kimni taniydi?', options: ['Oytumanni', 'Barchinni', 'Elomonni', 'Shirinni'], answer: 0 },
      { q: 'U yorini nimadan taniydi?', options: ['yig‘i tovushidan', 'kiyimidan', 'tuyasidan', 'qo‘shig‘idan'], answer: 0 },
      { q: '«Yozdig‘i» so‘zining ma’nosi:', options: ['peshonaga yozilgan taqdir', 'yozuv daftari', 'yoz fasli', 'xat'], answer: 0 },
      { q: 'Oshiq yoriga qayerga intizor bo‘lishni tilaydi?', options: ['o‘z tuprog‘iga', 'o‘ziga', 'boylikka', 'karvonga'], answer: 0 },
      { q: '«Karvon, armon, sarbon» so‘zlari she’rda nima vazifasida?', options: ['qofiya', 'radif', 'naqarot', 'sarlavha'], answer: 0 },
      { q: 'Karvon yo‘li qanday tasvirlanadi?', options: ['qizg‘aldoqzor', 'qorli', 'tikanli', 'cho‘l'], answer: 0 },
      { q: 'She’rni qaysi xonanda kuylagan?', options: ['Sherali Jo‘rayev', 'Yulduz Usmonova', 'Ortiqxo‘ja Imomxo‘jayev', 'Munojot Yo‘lchiyeva'], answer: 0 },
    ],
    sort: {
      categories: ['Karvon dunyosi', 'Oshiq dunyosi'],
      items: [
        { text: 'tillo ostona', cat: 0 }, { text: 'qo‘shiq', cat: 1 },
        { text: 'atlas-kimxob', cat: 0 }, { text: 'yurak degan sarbon', cat: 1 },
        { text: 'mushak va shovqin', cat: 0 }, { text: 'armon', cat: 1 },
        { text: 'mol-dunyo izmi', cat: 0 }, { text: 'kechirimlilik', cat: 1 },
      ],
    },
    qa: [
      { q: 'Tuyalarning bo‘zlashi bilan oshiq kuyi o‘rtasida qanday bog‘liqlik bor?', a: 'Oshiq dardi tabiatga ko‘chgan — jonivorlar ham ayriliqqa yig‘laydi.' },
      { q: 'Oytumanning afsusda ekanini qaysi tasvir bildiradi?', a: 'Nortuyada «muzlab borishi», yig‘i tovushi.' },
      { q: 'Nega oshiq yoriga «menga emas, tuprog‘ingga intizor bo‘l» deydi?', a: 'U xudbin emas — yori o‘zga yurtda ildizini unutmasligini istaydi.' },
      { q: '«G‘amga o‘zim xaridorman, o‘zim bozor» misrasini izohlang.', a: 'Butun g‘amni o‘zim ko‘taraman, sen faqat kulib ket — mard oshiqning fidoyiligi.' },
    ],
    odd: [
      { items: ['karvon', 'armon', 'sarbon', 'bilan'], answer: 3, why: '«Bilan» — radif, qolganlari qofiyadosh so‘zlar.' },
      { items: ['tuya', 'atlas', 'mushak', 'do‘mbira'], answer: 3, why: 'Do‘mbira — baxshi dunyosiga tegishli, qolganlari karvon dabdabasi.' },
    ],
    debate: [
      { claim: 'Oytumanni ayblash mumkin emas — u taqdirga bo‘ysundi.', pro: 'Qadimda qizning ixtiyori ko‘pincha o‘zida bo‘lmagan.', con: 'U va’dasini unutib, boylikni tanladi.' },
      { claim: 'Muhabbatda kechirimli bo‘lish — kuchlilik belgisi.', pro: 'Elbek baxshi qasos emas, qo‘shiq tanladi.', con: 'Xiyonatni kechiraverish uni oqlash bo‘lib qoladi.' },
    ],
    creative: [
      { task: 'Oytuman karvon ichida nima o‘ylayotgan edi? Uning ichki ovozini 3 gapda yozing.', time: 90 },
      { task: 'She’r uchun klip ssenariysini o‘ylang: 3 ta kadrni tasvirlab bering.', time: 120 },
    ],
  },

  /* ===================== 8. Tong titraydi ===================== */
  {
    id: 'ad9-tong-titraydi',
    source: 'I chorak • 8-dars • 43–44-betlar',
    title: 'Usmon Azim. «Tong titraydi kech kuzakning quchog‘ida»',
    short: 'Ijod azobi va zavqi: she’riyatning pichog‘i, dengizdagi yulduzlar, halqasimon kompozitsiya',
    theme: { emoji: '🌅', grad: 'from-fuchsia-600 via-rose-500 to-orange-400', border: 'border-rose-200', tag: 'Falsafiy lirika • Ijod haqida' },
    lesson: [
      {
        title: 'She’r qanday tug‘iladi?',
        emoji: '✍️',
        text: 'Bu she’r — ijod jarayonining o‘zi haqida. Shoir she’r yozish payti qalbida nimalar kechishini tasvirlaydi: azob, hayrat, parvoz va baxt.',
        reveal: [
          { q: '«Kech kuzak» qaysi payt?', a: 'Kuzning oxiri, qishga yaqin sovuq payt — tabiat so‘nayotgan, ammo shoir ichida tong otmoqda.' },
          { q: 'Nega tong «titraydi»?', a: 'Sovuqdan ham, hayajondan ham. Tong — yangi she’rning tug‘ilishi, titroq — shoirning ruhiy holati.' },
        ],
      },
      {
        title: 'Obrazlar xaritasi',
        emoji: '🗺️',
        cards: [
          { e: '🔪', t: 'She’riyatning pichog‘i', d: 'Ijod — qalbni tilib o‘tadigan og‘riqli, lekin muqaddas jarayon.' },
          { e: '🌌', t: 'Zamin — tilsim, osmon — tilsim', d: 'Olam sirli, shoir uning sirini so‘z bilan ochmoqchi.' },
          { e: '🌊', t: 'Dengizdagi yulduzlar', d: 'Osmondagi yulduzni hamma ko‘radi; shoir yangi, hech kim ko‘rmagan go‘zallikni izlaydi.' },
          { e: '🕊️', t: 'Xayol qanoti', d: 'Shoir dengizlarni ko‘tarib uchadi — tasavvur chegarasizligi.' },
        ],
      },
      {
        title: 'Ijodning to‘rt bosqichi',
        emoji: '🪜',
        steps: [
          { e: '😣', t: 'Qiynalish', d: '1–2-band: tong, kech kuzak, qalb she’riyat pichog‘ida; xayol qanotida uchish.' },
          { e: '😲', t: 'Hayrat', d: '3-band: osmon sirlari shoirni hayratga soladi — «ona zamin, uchay, qo‘yib yubor!»' },
          { e: '💖', t: 'Ilhom', d: '4-band: ko‘z oldida bir yurak paydo bo‘ladi — Laylimi, Shirinmi yoki hali tug‘iladigan malakmi?' },
          { e: '🏆', t: 'Sharaf', d: '5-band: she’r yoziladi — qiynoqqa sharaf! Butun jahon she’r bo‘lajak.' },
        ],
      },
      {
        title: 'Halqa — boshi va oxiri',
        emoji: '⭕',
        text: 'Birinchi va beshinchi bandlarda bir xil misralar o‘rin almashib qaytadi. Bu — halqasimon (aylana) kompozitsiya.',
        vs: {
          q: 'Takror nimani anglatadi?',
          a: { t: '🔄 Abadiy aylana', pts: ['Ijod tugamaydi: har tong yangi she’r', 'Azob va zavq doim qaytadi'] },
          b: { t: '📈 O‘sish', pts: ['Boshida azob, oxirida sharaf', 'Bir xil so‘zlar endi boshqa ma’no oladi'] },
        },
      },
      {
        title: 'Shoirning xulosasi',
        emoji: '💡',
        quote: { text: 'Bu dunyoni sirga ko‘mib yashash kerak', by: 'Usmon Azim' },
        text: 'Shoir oromni «bekor» deb biladi. Uning fikricha, dunyoga sirli, hayratli nigoh bilan qarab yashash kerak — shundagina butun jahon she’rga aylanadi.',
        reveal: [{ q: '«She’r — beshafqat» deb, keyin «Qiynoq, senga sharaf» deyish zid emasmi?', a: 'Yo‘q: ijod og‘riq beradi, ammo aynan shu og‘riq go‘zallikni tug‘diradi. Shoir azobni sevadi.' }],
      },
      {
        title: 'Siz ham ijodkorsiz',
        emoji: '🎨',
        text: 'She’r, hikoya, rasm yoki qo‘shiq yaratganmisiz? O‘sha paytdagi holatingiz shoirnikiga o‘xshaganmi?',
        mission: { t: '2 daqiqalik ijod', d: 'Derazadan qarang va ko‘rgan narsangizni 2 ta obrazli misrada tasvirlang. Ijod «qiynog‘i»ni his qiling!', sec: 120 },
      },
    ],
    pairs: [
      ['Kech kuzak', 'kuzning oxiri'],
      ['Gulgun shafaq', 'qizil tong nuri'],
      ['Yakto', 'yagona, tengsiz'],
      ['Tilsim', 'sirli, sehrli narsa'],
      ['Halqasimon kompozitsiya', 'boshidagi misralar oxirida qaytadi'],
      ['Dengizdagi yulduzlar', 'yangi go‘zallik izlash'],
      ['She’riyat pichog‘i', 'ijod og‘rig‘i'],
    ],
    quiz: [
      { q: 'She’r nima haqida?', options: ['ijod jarayoni haqida', 'urush haqida', 'Vatan haqida', 'tabiat fasllari haqida'], answer: 0 },
      { q: '«Gulgun» so‘zining ma’nosi:', options: ['gulrang, qizg‘ish', 'gulzor', 'kulgili', 'quyuq'], answer: 0 },
      { q: 'Shoir «qalbim ... pichog‘ida» deydi. Nimaning?', options: ['she’riyatning', 'dushmanning', 'zamonning', 'sevgining'], answer: 0 },
      { q: 'Shoir qanday yulduzlarni quchgisi keladi?', options: ['dengizdagi', 'osmondagi', 'tushdagi', 'ko‘zdagi'], answer: 0 },
      { q: 'Birinchi va beshinchi bandning o‘xshashligi nima deyiladi?', options: ['halqasimon kompozitsiya', 'radif', 'naqarot', 'tazod'], answer: 0 },
      { q: 'Shoirning fikricha, dunyoni qanday yashash kerak?', options: ['sirga ko‘mib', 'tez va oson', 'orom bilan', 'yolg‘iz'], answer: 0 },
    ],
    sort: {
      categories: ['Azob belgilari', 'Zavq belgilari'],
      items: [
        { text: 'she’riyat pichog‘i', cat: 0 }, { text: 'xayol qanoti', cat: 1 },
        { text: '«men qiynaldim»', cat: 0 }, { text: 'gulgun shafaq', cat: 1 },
        { text: 'she’r — beshafqat', cat: 0 }, { text: 'qiynoqqa sharaf', cat: 1 },
        { text: 'titragan tong', cat: 0 }, { text: 'jahon she’r bo‘lajak', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'She’rdagi kechinmalar tartibi',
        items: [
          'Kech kuzakda tong titraydi, qalb she’riyat pichog‘ida',
          'Shoir xayol qanotida dengizlarni ko‘tarib uchadi',
          'Osmon sirlari uni hayratga soladi',
          'Ko‘z oldida yakto yurak paydo bo‘ladi',
          'She’r yoziladi — qiynoqqa sharaf',
        ],
      },
    ],
    qa: [
      { q: 'Nega shoir ona zaminga «qo‘yib yubor» deb iltijo qiladi?', a: 'Osmon sirlarini bilish uchun uchgisi keladi — ijodiy parvoz istagi.' },
      { q: '4-banddagi Layli va Shirin kimlar?', a: 'Mashhur doston qahramonlari — muhabbat ramzi; shoir ilhom manbasini izlaydi.' },
      { q: '«Hali butun ro‘yi jahon she’r bo‘lajak» misrasi nima demoqchi?', a: 'Dunyodagi har narsa she’rga mavzu bo‘la oladi, ijod cheksiz.' },
    ],
    odd: [
      { items: ['tong', 'shafaq', 'yulduz', 'tush payti'], answer: 3, why: 'She’rda tushlik payt emas, tong tasvirlangan.' },
      { items: ['Layli', 'Shirin', 'malak', 'Barchin'], answer: 3, why: 'Barchin bu she’rda tilga olinmaydi.' },
    ],
    debate: [
      { claim: 'Haqiqiy ijod faqat azob orqali tug‘iladi.', pro: 'Usmon Azim ham qiynoqqa sharaf aytadi.', con: 'Quvonch va zavqdan ham go‘zal asarlar yaratiladi.' },
    ],
    creative: [
      { task: '«Tong titraydi...» o‘rniga «Kech kuladi...» deb boshlanadigan 2 misra to‘qing.', time: 90 },
      { task: 'Ijod jarayonini bitta rasm-belgi bilan doskada chizib tushuntiring.', time: 120 },
    ],
  },

  /* ===================== 9. She’riy nutq ===================== */
  {
    id: 'ad9-sheriy-nutq',
    source: 'I chorak • 9-dars • 45–46-betlar',
    title: 'Nazariy ma’lumot: she’riy nutq va uning vositalari',
    short: 'Ritm, bo‘g‘in, turoq va rukn, misra, band, pauza, qofiya va radif',
    theme: { emoji: '🎼', grad: 'from-blue-700 via-sky-600 to-cyan-500', border: 'border-sky-200', tag: 'Adabiyot nazariyasi' },
    lesson: [
      {
        title: 'Ritm — hamma joyda!',
        emoji: '🥁',
        text: 'Ritm — tabiiy hodisalarning ma’lum vaqtda takrorlanib turishi. Atrofingizga quloq soling:',
        cards: [
          { e: '💧', t: 'Tomchi', d: 'Tarnovdan tomayotgan tomchilar' },
          { e: '❤️', t: 'Yurak', d: 'Yurak urishi, nafas olish' },
          { e: '🍂', t: 'Fasllar', d: 'Kun va tun, fasllar almashinuvi' },
          { e: '🚶', t: 'Qadam', d: 'Bir maromdagi yurish' },
        ],
        rule: 'Ritm — she’riy nutqning bosh alomati. U so‘zga sehr, ta’kid va ko‘tarinkilik beradi.',
        ruleLabel: 'Asosiy fikr',
      },
      {
        title: 'Nasriy va she’riy nutq',
        emoji: '📝',
        vs: {
          q: 'Farqini toping',
          a: { t: '📄 Nasriy (sochma)', pts: ['Kundalik nutqqa yaqin', 'Qat’iy o‘lchov yo‘q', 'Hikoya, roman, qissa'] },
          b: { t: '🎵 She’riy (tizma)', pts: ['Muayyan vazn va ritm', 'Musiqiy jarang, ohang', 'She’r, g‘azal, doston'] },
        },
      },
      {
        title: 'Ritmik bo‘laklar — kichikdan kattaga',
        emoji: '🧱',
        steps: [
          { e: '🔹', t: 'Bo‘g‘in (hijo)', d: 'Bir havo zarbi bilan aytiladigan tovush(lar). Eng kichik ritmik birlik.' },
          { e: '🔷', t: 'Turoq / rukn', d: 'Bo‘g‘inlar guruhi. Turoq — barmoqda (so‘zni bo‘lmaydi), rukn — aruzda (so‘zni bo‘lishi mumkin).' },
          { e: '📏', t: 'Misra', d: 'She’rning alohida satrga joylashgan bo‘lagi; oxirida pauza bo‘ladi.' },
          { e: '🧩', t: 'Band', d: 'Misralar guruhi. Ko‘pincha 4 misrali; mumtoz bandli she’rlar — musammat.' },
        ],
      },
      {
        title: 'Barmoq va aruz',
        emoji: '⚖️',
        table: {
          head: ['', 'Barmoq tizimi', 'Aruz tizimi'],
          rows: [
            ['Asosiy mezon', 'Bo‘g‘inlar soni va satrlarda tengligi', 'Bo‘g‘inning sifati: qisqa, cho‘ziq, o‘ta cho‘ziq'],
            ['Bo‘lak', 'Turoq', 'Rukn'],
            ['So‘zni bo‘ladimi?', 'Yo‘q, turoq tugal so‘z bilan tugaydi', 'Ha, so‘zning bir qismini olishi mumkin'],
            ['Qayerda?', 'Xalq qo‘shiqlari, zamonaviy she’r', 'Mumtoz she’riyat (Navoiy, Bobur)'],
          ],
        },
      },
      {
        title: 'Ritmik vositalar',
        emoji: '🎚️',
        cards: [
          { e: '⏸️', t: 'Pauza', d: 'Turoqlar orasida kichik, misra va bandlar orasida katta pauza. Pauzasiz she’r yo‘q!' },
          { e: '🔔', t: 'Qofiya', d: 'Misra oxiridagi ohangdosh so‘zlar.' },
          { e: '🔁', t: 'Radif', d: 'Qofiyadan keyin takrorlanadigan so‘z yoki so‘zlar.' },
        ],
      },
      {
        title: 'Amaliyot: «Karvon ko‘rdim...»',
        emoji: '🔬',
        text: 'Turoqlar tartibi: 4 + 4 + 4. Har bir turoq pauza bilan ajratiladi:',
        poem: {
          lines: [
            'Oytuman yor / ketib borar / karvon bilan,',
            'Og‘rinma, dil, / mard qoladi / armon bilan.',
          ],
          author: 'Usmon Azim',
        },
        reveal: [
          { q: 'Qofiyadosh so‘zlarni toping', a: 'karvon — armon — sarbon' },
          { q: 'Radif qaysi?', a: '«bilan» — qofiyadan keyin takrorlanadi.' },
          { q: 'Bir misrada nechta bo‘g‘in?', a: '12 ta (4+4+4).' },
        ],
      },
      {
        title: 'Qarsak bilan sanaymiz!',
        emoji: '👏',
        text: 'Sinf bilan birga: har bo‘g‘inga bir qarsak, har pauzada to‘xtash. Ritmni tanangiz bilan his qiling!',
        mission: { t: 'Jamoaviy mashq', who: '2 jamoa', d: 'Har jamoa Usmon Azimning bir she’ridan 2 misra tanlab, qarsak bilan bo‘g‘inlarini sanasin va turoqlarga ajratsin. Qaysi jamoa to‘g‘ri va tez?', sec: 180 },
      },
    ],
    pairs: [
      ['Bo‘g‘in', 'eng kichik ritmik birlik'],
      ['Turoq', 'barmoqdagi bo‘g‘inlar guruhi'],
      ['Rukn', 'aruzdagi ritmik bo‘lak'],
      ['Misra', 'she’rning bir satri'],
      ['Band', 'misralar guruhi'],
      ['Qofiya', 'misra oxiridagi ohangdosh so‘zlar'],
      ['Radif', 'qofiyadan keyin takrorlanuvchi so‘z'],
      ['Musammat', 'mumtoz bandli she’r'],
    ],
    quiz: [
      { q: 'She’riy nutqning bosh alomati nima?', options: ['ritm', 'qofiya', 'sarlavha', 'uzunlik'], answer: 0 },
      { q: 'Eng kichik ritmik birlik:', options: ['bo‘g‘in', 'misra', 'band', 'turoq'], answer: 0 },
      { q: 'Barmoq tizimida asosiy mezon:', options: ['bo‘g‘inlar soni', 'bo‘g‘in sifati', 'so‘z ma’nosi', 'qofiya turi'], answer: 0 },
      { q: 'Aruz tizimidagi ritmik bo‘lak:', options: ['rukn', 'turoq', 'naqarot', 'pauza'], answer: 0 },
      { q: '«Karvon bilan, armon bilan» — «bilan» nima?', options: ['radif', 'qofiya', 'turoq', 'bo‘g‘in'], answer: 0 },
      { q: 'Zamonaviy she’riyatda eng ko‘p tarqalgan band:', options: ['to‘rt misrali', 'ikki misrali', 'o‘n misrali', 'bir misrali'], answer: 0 },
      { q: 'Qaysi biri so‘zni ikkiga bo‘lishi mumkin?', options: ['rukn', 'turoq', 'misra', 'band'], answer: 0 },
      { q: 'Turoqlar orasidagi to‘xtam qanday pauza?', options: ['kichik pauza', 'katta pauza', 'uzun pauza', 'pauza yo‘q'], answer: 0 },
    ],
    sort: {
      categories: ['Ritmik bo‘laklar', 'Ritmik vositalar'],
      items: [
        { text: 'bo‘g‘in', cat: 0 }, { text: 'qofiya', cat: 1 },
        { text: 'turoq', cat: 0 }, { text: 'radif', cat: 1 },
        { text: 'misra', cat: 0 }, { text: 'pauza', cat: 1 },
        { text: 'band', cat: 0 }, { text: 'rukn', cat: 0 },
      ],
    },
    sequences: [
      {
        title: 'Kichikdan kattaga tartiblang',
        items: ['bo‘g‘in', 'turoq', 'misra', 'band', 'she’r'],
      },
    ],
    qa: [
      { q: 'Ritm nima?', a: 'Hodisa va jarayonlarning muayyan vaqt davomida takrorlanib turishi.' },
      { q: 'Turoq va ruknning farqi nimada?', a: 'Turoq barmoqqa xos, tugal so‘z bilan tugaydi; rukn aruzga xos, so‘zni bo‘lishi mumkin.' },
      { q: 'Zinapoya shaklidagi har bir so‘zni misra deyish mumkinmi?', a: 'Yo‘q, ularda zarb bor, lekin misra pauzasi yo‘q.' },
      { q: 'Qofiya qanday vazifa bajaradi?', a: 'Misrani ta’kidlaydi, she’rning ohangdorligi va ta’sirchanligini oshiradi.' },
    ],
    odd: [
      { items: ['bo‘g‘in', 'turoq', 'misra', 'qofiya'], answer: 3, why: 'Qofiya — ritmik vosita, qolganlari ritmik bo‘laklar.' },
      { items: ['pauza', 'qofiya', 'radif', 'band'], answer: 3, why: 'Band — ritmik bo‘lak, qolganlari ritmik vositalar.' },
      { items: ['g‘azal', 'she’r', 'doston', 'hikoya'], answer: 3, why: 'Hikoya — nasriy asar.' },
    ],
    debate: [
      { claim: 'Qofiyasiz she’r — she’r emas.', pro: 'Qofiya she’rni musiqiy qiladi.', con: 'Erkin she’rda qofiya bo‘lmasa ham ritm va obraz bor.' },
    ],
    creative: [
      { task: 'Ismingizni bo‘g‘inlarga bo‘lib qarsak bilan ayting, so‘ng unga qofiyadosh 2 so‘z toping.', time: 60 },
      { task: '4+4+4 tartibida bitta misra to‘qing (12 bo‘g‘in).', time: 120 },
    ],
  },

  /* ===================== 10. 1-BSB: Taassurot yozish ===================== */
  {
    id: 'ad9-bsb-taassurot',
    source: 'I chorak • 10-dars • 1-BSB (50 ball)',
    title: '1-BSB. Taassurot yozish',
    short: 'Taassurot nima, qanday tuziladi, baholash mezoni va 1–9-darslar bo‘yicha takrorlash',
    theme: { emoji: '📝', grad: 'from-slate-800 via-blue-800 to-indigo-600', border: 'border-indigo-200', tag: 'Bo‘lim bo‘yicha summativ baholash' },
    lesson: [
      {
        title: 'Bugun siz — muallif!',
        emoji: '🎯',
        text: 'Bu darsda «Milliy xotira va inson qismati» bo‘limida o‘qigan asarlaringizdan biri haqida taassurot yozasiz. Taassurot — sizning shaxsiy nigohingiz, his-tuyg‘ularingiz va fikringiz.',
        facts: [
          { n: '50', l: 'ball — maksimal baho' },
          { n: '1', l: 'asar tanlanadi' },
          { n: '150+', l: 'so‘z (tavsiya)' },
        ],
      },
      {
        title: 'Taassurot nima va nima emas?',
        emoji: '🔍',
        vs: {
          q: 'Farqlang',
          a: { t: '✅ Taassurot', pts: ['«Meni ... hayratga soldi»', 'Shaxsiy his va fikr', 'Matndan dalil bilan', 'O‘z hayotingiz bilan bog‘lash'] },
          b: { t: '❌ Taassurot emas', pts: ['Asarni qayta hikoya qilish', 'Darslikdan ko‘chirish', 'Faktlar ro‘yxati', '«Asar menga yoqdi» — va tamom'] },
        },
      },
      {
        title: 'Tuzilma: uch qavatli uy',
        emoji: '🏠',
        steps: [
          { e: '🚪', t: 'Kirish (2–3 gap)', d: 'Qaysi asar? Uni o‘qib birinchi qanday tuyg‘u paydo bo‘ldi?' },
          { e: '🛋️', t: 'Asosiy qism (5–8 gap)', d: 'Eng ta’sirli lavha yoki qahramon; nega ta’sir qildi? Matndan 1–2 misol/misra keltiring.' },
          { e: '🌅', t: 'Xulosa (2–3 gap)', d: 'Asar sizga nima o‘rgatdi? Hayotingizda nimani o‘zgartirdi?' },
        ],
      },
      {
        title: 'Mavzu tanlang',
        emoji: '🎡',
        text: 'Quyidagilardan birini tanlang yoki ustoz baraban orqali taqsimlasin:',
        cards: [
          { e: '🌹', t: 'Barchin — mening nazarimda', d: 'Qahramon qizning qaysi fazilati sizni hayratga soldi?' },
          { e: '🤝', t: 'Qorajon: do‘stlik nima?', d: 'Dushmanlikdan do‘stlikka o‘tgan alp haqida.' },
          { e: '🏡', t: '«Bolamga “Vatan”, de ilk bora»', d: 'Xayrlashuv she’ri uyg‘otgan tuyg‘ular.' },
          { e: '🐫', t: '«Karvon ko‘rdim...»: mard oshiq', d: 'Muhabbat va kechirimlilik haqida.' },
          { e: '🎶', t: 'Elbek baxshining nasihati', d: '«Chida, lekin kuyla» — bu bugun ham kerakmi?' },
          { e: '🖋️', t: '«Adabiyot yashasa — millat yashar»', d: 'Cho‘lpon fikri va mening hayotim.' },
        ],
      },
      {
        title: 'Yaxshi boshlanmalar',
        emoji: '✨',
        reveal: [
          { q: 'Savol bilan boshlash', a: '«Inson uchun eng aziz so‘z qaysi? “Alpomish va Barchinoy xayrlashuvi”ni o‘qigach, men bu savolga javob topdim...»' },
          { q: 'Lavha bilan boshlash', a: '«Barchin qulmixlarni tishi bilan sug‘urib olgan lahza ko‘z oldimdan ketmaydi...»' },
          { q: 'Iqtibos bilan boshlash', a: '«“Adabiyot yashasa — millat yashar”. Cho‘lponning bu so‘zlari...»' },
          { q: 'Shaxsiy tajriba bilan', a: '«Men ham bir marta do‘stimni himoya qilishga majbur bo‘lganman. Qorajonni o‘qiganda shuni esladim...»' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘z ehtiyojiga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Mavzuga moslik va shaxsiy munosabat', '10'],
            ['Asar matnini bilish, dalil va misollar', '10'],
            ['Tuzilma: kirish — asosiy qism — xulosa', '10'],
            ['Fikrning teranligi, mustaqilligi', '10'],
            ['Imlo, tinish belgilari, nutq madaniyati', '10'],
          ],
        },
      },
      {
        title: 'Tez-tez uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '📚', t: 'Qayta hikoya', d: 'Butun voqeani aytib berish — taassurot emas.' },
          { e: '🌀', t: 'Umumiy gaplar', d: '«Juda zo‘r asar, hamma o‘qisin» — dalilsiz.' },
          { e: '✂️', t: 'Ko‘chirish', d: 'Darslikdagi savollar javobini so‘zma-so‘z yozish.' },
          { e: '🔚', t: 'Xulosasizlik', d: 'Fikr birdan uzilib qoladi.' },
        ],
        mission: { t: 'Yozish vaqti', d: 'Rejangizni tuzing (2 daqiqa), so‘ng taassurotingizni yozing. Oxirida mezon bo‘yicha o‘zingizni tekshiring!', sec: 1500 },
      },
    ],
    pairs: [
      ['Cho‘lpon', '«Adabiyot nadur?»'],
      ['Barchin', 'to‘rt shart qo‘ygan qiz'],
      ['Qorajon', 'qalmoqdan chiqqan do‘st'],
      ['Elbek baxshi', '«Chidagin, bolam»'],
      ['Oytuman', 'karvonda ketgan yor'],
      ['Usmon Azim', '«Tong titraydi...»'],
      ['Radif', 'qofiyadan keyingi takror'],
      ['Taassurot', 'shaxsiy his va fikr'],
    ],
    quiz: [
      { q: '«Adabiyot yashasa — millat yashar» kimning fikri?', options: ['Cho‘lpon', 'Usmon Azim', 'Navoiy', 'Fozil Yo‘ldosh o‘g‘li'], answer: 0 },
      { q: 'Alpomishning asl ismi:', options: ['Hakimbek', 'Qorajon', 'Boybo‘ri', 'Ko‘kaldosh'], answer: 0 },
      { q: 'Barchin necha shart qo‘ygan?', options: ['to‘rt', 'uch', 'olti', 'yetti'], answer: 0 },
      { q: 'Boychibor tuyog‘iga mix kim qoqtirgan?', options: ['qalmoq alplari', 'Qorajon', 'Qultoy', 'Boysari'], answer: 0 },
      { q: 'Elomon kimning shogirdi?', options: ['Elbek baxshi', 'Ochil buva', 'Qultoy', 'Cho‘lpon'], answer: 0 },
      { q: '«Karvon ko‘rdim...»dagi yorning ismi:', options: ['Oytuman', 'Barchin', 'Shirin', 'Qaldirg‘och'], answer: 0 },
      { q: 'Barmoq tizimida asosiy mezon:', options: ['bo‘g‘inlar soni', 'bo‘g‘in sifati', 'qofiya', 'radif'], answer: 0 },
      { q: 'Taassurotda nima bo‘lishi shart emas?', options: ['butun voqeani qayta hikoya qilish', 'shaxsiy fikr', 'matndan dalil', 'xulosa'], answer: 0 },
    ],
    sort: {
      categories: ['«Alpomish» dostoni', 'Usmon Azim she’rlari'],
      items: [
        { text: 'Boychibor', cat: 0 }, { text: 'Elomon', cat: 1 },
        { text: 'Ko‘kaldosh', cat: 0 }, { text: 'Oytuman', cat: 1 },
        { text: 'Yartiboy', cat: 0 }, { text: 'she’riyat pichog‘i', cat: 1 },
        { text: 'qulmix', cat: 0 }, { text: 'dengizdagi yulduzlar', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Bo‘limdagi darslar tartibi',
        items: ['«Adabiyot nadur?»', '«Alpomish» dostoni', '«Alpomish va Barchinoy xayrlashuvi»', '«Baxshiyona»', '«Karvon ko‘rdim...»', '«Tong titraydi...»', 'She’riy nutq'],
      },
    ],
    qa: [
      { q: 'Taassurot qanday qismlardan iborat?', a: 'Kirish, asosiy qism va xulosa.' },
      { q: 'Taassurotda matndan dalil nega kerak?', a: 'Fikringiz asosli va ishonarli bo‘lishi uchun.' },
      { q: 'Bo‘limdagi qaysi qahramon sizga eng yaqin? Nega?', a: 'Erkin javob — bitta dalil bilan.' },
      { q: '«Alpomish» nega milliy qadriyatlar qomusi?', a: 'Unda ming yillik urf-odat, marosim va qadriyatlar saqlangan.' },
      { q: 'Usmon Azimning qaysi she’ri ijod haqida?', a: '«Tong titraydi kech kuzakning quchog‘ida».' },
    ],
    odd: [
      { items: ['kirish', 'asosiy qism', 'xulosa', 'mundarija'], answer: 3, why: 'Mundarija taassurot tuzilmasiga kirmaydi.' },
      { items: ['Barchin', 'Qorajon', 'Qaldirg‘och', 'Oytuman'], answer: 3, why: 'Oytuman — «Karvon ko‘rdim...» qahramoni, qolganlari dostondan.' },
    ],
    debate: [
      { claim: 'Taassurotda «menga yoqmadi» deb yozish mumkin.', pro: 'Taassurot — shaxsiy fikr, u halol bo‘lishi kerak.', con: 'Mumkin, lekin faqat asosli dalil bilan.' },
    ],
    creative: [
      { task: 'Taassurotingiz uchun jozibali sarlavha o‘ylab toping va sinfga ayting.', time: 60 },
      { task: 'Bo‘limdagi asarlardan birini 3 ta emoji bilan ifodalang, sinf topsin!', time: 90 },
    ],
  },
];

const ADABIYOT_9_P2 = [
  /* ===================== 11. Chinor ===================== */
  {
    id: 'ad9-chinor',
    source: 'I chorak • 11-dars • 47–52-betlar',
    title: 'Asqad Muxtor. «Chinor» romanidan parcha',
    short: 'Ming yillik chinor, 93 yoshli Ochil buva, «Xayrlashuv kitobi» va kutilmagan uchrashuv',
    theme: { emoji: '🌳', grad: 'from-green-800 via-emerald-600 to-lime-500', border: 'border-emerald-200', tag: 'Roman • Avlodlar xotirasi' },
    lesson: [
      {
        title: 'Mehribonlik uyida o‘sgan adib',
        emoji: '✍️',
        facts: [
          { n: '1920', l: '23-dekabr, Farg‘ona — temiryo‘lchi oilasida' },
          { n: '11', l: 'yoshida otasidan ayrilib, mehribonlik uyida tarbiyalangan' },
          { n: '1969', l: '«Chinor» romani nashr etilgan' },
          { n: '1997', l: '17-aprelda vafot etgan' },
        ],
        text: 'O‘n ikki farzandli oilada o‘sgan Asqad Muxtor shoir, qissanavis va romannavis bo‘lib yetishdi. «O‘zbekiston xalq yozuvchisi» unvoni bilan taqdirlangan. «Opa-singillar», «Tug‘ilish», «Amu» romanlari, «Uyqu qochganda» risolasi ham uning qalamiga mansub.',
      },
      {
        title: 'Romanning sirli tuzilishi',
        emoji: '🧩',
        text: '«Chinor» qadimiy Sharq an’anasi asosida qurilgan. Har bir bo‘lakni Ochil buva obrazi birlashtirib turadi.',
        cards: [
          { e: '📜', t: '5 hikoyat', d: 'Qisqa ibratli voqealar' },
          { e: '🕯️', t: '5 rivoyat', d: 'Afsonaga yaqin hikoyalar' },
          { e: '📖', t: '5 qissa', d: 'Kengroq taqdir hikoyalari — Akbarali qissasi ham shular jumlasidan' },
        ],
        note: 'Bosh qahramon — 93 yoshli Ochil buva. U tarqalib ketgan avlodlarini izlab, ularning hayotini to‘g‘ri yo‘lga solish uchun safarga chiqadi.',
      },
      {
        title: 'Nega roman chinordan boshlanadi?',
        emoji: '🌳',
        facts: [
          { n: '1000+', l: 'yoshda — chinorning yoshi' },
          { n: '19', l: 'quloch — g‘o‘dir tanasining yo‘g‘onligi' },
          { n: '500–600', l: 'yosh — eng «yosh» yettinchi butog‘i' },
        ],
        text: 'Qishloq, tog‘, hatto choyxona ham chinor nomi bilan ataladi. Chinor qoyatoshdan o‘sib chiqqan, ammo ildizlari tosh ostidagi ona tuproqqa tutashgan.',
        reveal: [{ q: 'Chinor nimaning ramzi?', a: 'Avlodlar, el, ildiz va abadiylik ramzi. Ochil buvaning sulolasi ham chinordek — ildizi bir, shoxlari butun o‘lkaga yoyilgan.' }],
      },
      {
        title: 'Chinor bilan xayrlashuv',
        emoji: '🌅',
        text: 'Oppoq tongda Ochil buva chinor bilan tirik odamdek pichirlashib xayrlashadi va ko‘zyoshsiz, tovushsiz yig‘lab yuboradi.',
        reveal: [
          { q: 'Ochil buvani qanday xotiralar qiynayotgan bo‘lishi mumkin?', a: 'Butun umri, yo‘qotgan yaqinlari, tarqalib ketgan avlodlari, boshidan o‘tgan urushlar va qiyinchiliklar.' },
          { q: 'Nega u har safar safar oldidan chinor bilan xayrlashadi?', a: 'Chinor — uning dono suhbatdoshi, ota-bobolar ruhi. Undan duo va kuch oladi.' },
        ],
      },
      {
        title: 'Ikki xil odam',
        emoji: '👴',
        cards: [
          { e: '🏔️', t: 'Ochil buva', d: 'Tog‘dek salobatli, oddiy ko‘n etik, oq yaktak. 137 ta bola-nevarasini biladi. Tabiat bilan «senlab» gaplashadi.' },
          { e: '🎩', t: 'Azimjon', d: 'Chet elda tug‘ilgan, badavlat qorako‘l mutaxassisi. Yangi beqasam to‘n, yaltiroq etik — hammasi omonatdek. Ota yurtida qarindoshi qolmagan deb o‘ylardi.' },
        ],
        quote: { text: 'begona yurtda unib chiqqan bu zaif nihol', by: 'Asqad Muxtor, Azimjon haqida' },
      },
      {
        title: '«Biz go‘dakmiz...»',
        emoji: '💚',
        chat: [
          { who: 'Azimjon', e: '🎩', text: 'Yerning yurak urishi eshitilmaydi-ku!' },
          { who: 'Ochil buva', e: '👴', side: 'r', text: 'Go‘dakmiz-da. Go‘dak onasini emishni biladi-yu, uning nafas olishi bilan ishi yo‘q...' },
          { who: 'Azimjon', e: '😄', text: 'Siz ham go‘dakmisiz, bobo?' },
          { who: 'Ochil buva', e: '👴', side: 'r', text: 'Ha. Yaylovlarda yalangoyoq yurgim, maysalarda chaqaloqdek yumalagim keladi.' },
        ],
        reveal: [{ q: '«Onaning nafas olishidan bexabar go‘dak» deganda kimlar nazarda tutilgan?', a: 'Ona tabiatdan, Vatandan faqat foydalanib, uni his qilmaydigan, qadriga yetmaydigan odamlar.' }],
      },
      {
        title: '«Xayrlashuv kitobi»',
        emoji: '📗',
        text: 'Ochil buva yozuvchi bo‘lsa, butun umrini bitta kitobga sarflashini aytadi: tabiat, barglar, gullar, to‘rg‘aylar, chashmalar, yulduzlar bilan to‘yib, xo‘rsinib xayrlashuv kitobi. Shunday kitobni yozgan odam bearmon ketar edi.',
        mission: { t: 'Ijodiy topshiriq', d: 'Siz ham «Xayrlashuv kitobi»ga bir sahifa yozing: tabiatdagi qaysi bir narsani (barg, kapalak, yulduz...) 3 gapda shunday tasvirlangki, uni hech kim ko‘rmagandek ko‘rsin.', sec: 240 },
      },
      {
        title: 'Mehmonxonadagi uchrashuv',
        emoji: '🫖',
        steps: [
          { e: '🚗', t: 'Shodasoyga safar', d: 'Ochil buva va Azimjon nevara Akbaralini izlab kelishadi.' },
          { e: '🫖', t: 'Bir piyola choy', d: 'Qaynoq suv xonasida notanish odamga choy quyib beradi.' },
          { e: '😱', t: '«Buva!»', d: 'Bu Akbarali edi — suyagi qolgan, ko‘zlarida nur yo‘q, 30 yoshida qarigan.' },
          { e: '❓', t: '«Hammasini aytib beraman...»', d: 'Kasal ham, qamoqdan chiqqan ham emas. Uning boshiga og‘ir musibat tushgan.' },
        ],
        vs: {
          q: 'Siz yashaydigan joyda «chinor» bormi?',
          a: { t: '🌳 Bor', pts: ['Hamma uchun aziz daraxt, buloq, masjid, ko‘prik...'] },
          b: { t: '🤔 O‘ylab ko‘raman', pts: ['Balki bu bir inson yoki oila an’anasidir?'] },
        },
      },
    ],
    pairs: [
      ['Asqad Muxtor', '«Chinor» muallifi'],
      ['Ochil buva', '93 yoshli bosh qahramon'],
      ['Azimjon', 'chet eldan kelgan nevara'],
      ['Akbarali', 'mehmonxonada topilgan nevara'],
      ['Chinortog‘', 'chinor nomi bilan atalgan tog‘'],
      ['Shodasoy', 'tog‘ daryosi va qishloq'],
      ['5 + 5 + 5', 'hikoyat, rivoyat, qissa'],
    ],
    quiz: [
      { q: '«Chinor» romani qaysi yili nashr etilgan?', options: ['1969', '1920', '1997', '1945'], answer: 0 },
      { q: 'Ochil buva necha yoshda?', options: ['93', '70', '100', '120'], answer: 0 },
      { q: 'Romanning tuzilishi:', options: ['5 hikoyat, 5 rivoyat, 5 qissa', '3 qism', '12 bob', '7 doston'], answer: 0 },
      { q: 'Chinorning yoshi qancha deyiladi?', options: ['mingdan oshgan', 'yuz yil', 'besh yuz yil', 'ellik yil'], answer: 0 },
      { q: 'Azimjon qaysi soha mutaxassisi?', options: ['qorako‘l', 'paxta', 'tibbiyot', 'konchilik'], answer: 0 },
      { q: 'Ochil buva qanday kitob yozmoqchi bo‘lardi?', options: ['Xayrlashuv kitobi', 'Tarix kitobi', 'Ertaklar kitobi', 'Duolar kitobi'], answer: 0 },
      { q: 'Ochil buva Akbaralini qayerda uchratadi?', options: ['mehmonxonada', 'konda', 'qabristonda', 'bozorda'], answer: 0 },
      { q: 'Asqad Muxtor bolaligida qayerda tarbiyalangan?', options: ['mehribonlik uyida', 'madrasada', 'chet elda', 'harbiy maktabda'], answer: 0 },
    ],
    sort: {
      categories: ['Ochil buva', 'Azimjon'],
      items: [
        { text: 'tog‘dek salobatli', cat: 0 }, { text: 'jussasi kichik', cat: 1 },
        { text: 'ko‘n etik, oq yaktak', cat: 0 }, { text: 'yaltiroq etik, ipak ko‘ylak', cat: 1 },
        { text: 'tabiat bilan gaplashadi', cat: 0 }, { text: 'bobosiga ishonmay qo‘yadi', cat: 1 },
        { text: '137 avlodini biladi', cat: 0 }, { text: 'begona yurtda o‘sgan', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Parcha voqealari',
        items: [
          'Ochil buva tongda chinor bilan xayrlashadi',
          'Azimjon bilan mashinada yo‘lga chiqadi',
          'Yo‘lda «go‘dakmiz» va «Xayrlashuv kitobi» haqida suhbat',
          'Shodasoydagi mehmonxonaga joylashadi',
          'Choy damlayotganda Akbarali bilan uchrashadi',
          'Akbarali hammasini aytib berishga va’da qiladi',
        ],
      },
    ],
    qa: [
      { q: 'Nega yozuvchi voqeani Ochil buvadan emas, chinordan boshlaydi?', a: 'Bu joyda chinorsiz hech narsani tushuntirib bo‘lmaydi — u el, ildiz va avlodlar ramzi.' },
      { q: 'Ochil buva nega Azimjonni safarga olib chiqdi?', a: 'Azimjon uning hikoyalariga ishonmay qo‘ydi; qarindoshlarini o‘z ko‘zi bilan ko‘rsin dedi.' },
      { q: 'Ochil buva Akbaralini nega kasal yoki qamoqdan chiqqan deb o‘yladi?', a: 'Akbarali juda ozib, qarib, ko‘zlarida nur qolmagan, soch-soqoli o‘sgan edi.' },
      { q: 'Chinorning yettinchi butog‘i buvaga nimani eslatadi?', a: 'O‘zining yigitlik chog‘ini — o‘shanda ham shu butoq yosh ko‘ringan.' },
    ],
    odd: [
      { items: ['hikoyat', 'rivoyat', 'qissa', 'g‘azal'], answer: 3, why: 'G‘azal romanning tarkibiy qismi emas.' },
      { items: ['Ochil buva', 'Azimjon', 'Akbarali', 'Ko‘kaldosh'], answer: 3, why: 'Ko‘kaldosh — «Alpomish» qahramoni.' },
    ],
    debate: [
      { claim: 'Chet elda o‘sgan odam baribir ota yurtiga begona bo‘lib qoladi.', pro: 'Til, urf-odat, xotiralar boshqa.', con: 'Ildiz qonda bo‘ladi — Azimjon ham asta-sekin yaqinlashyapti.' },
    ],
    creative: [
      { task: 'Mahallangizdagi bir aziz joy yoki narsa haqida 3 gapli «kichik chinor» hikoyasini ayting.', time: 90 },
      { task: 'Ochil buva chinorga nima deb pichirlagan bo‘lishi mumkin? Bir gap ayting.', time: 60 },
    ],
  },

  /* ===================== 12. Akbarali qissasi (1) ===================== */
  {
    id: 'ad9-akbarali-1',
    source: 'I chorak • 12-dars • 53–59-betlar',
    title: 'Asqad Muxtor. «Akbarali qissasi» (1-qism)',
    short: 'Bektemirning taqdiri, kondagi falokat, bir zumlik qo‘rquv va vijdon azobi',
    theme: { emoji: '⛏️', grad: 'from-slate-800 via-stone-700 to-amber-600', border: 'border-amber-200', tag: 'Qissa • Vijdon sinovi' },
    lesson: [
      {
        title: 'Epigraf — kalit so‘z',
        emoji: '🗝️',
        quote: { text: 'Eng dahshatli yirtqich — qo‘rquv', by: 'Nasriddin Afandi (qissa epigrafi)' },
        reveal: [{ q: 'Nega qo‘rquv sher yoki bo‘ridan ham dahshatli?', a: 'Yirtqich tanani yeydi, qo‘rquv esa insonning vijdonini, nomini, butun hayotini yemiradi.' }],
        text: 'Epigraf — asar boshidagi hikmatli so‘z. U butun qissaning g‘oyasini oldindan ochib beradi. Keling, o‘qish davomida shu so‘zni yodda tutamiz.',
      },
      {
        title: 'Kechasi kelgan mehmon',
        emoji: '🌧️',
        text: 'Bir kechasi Akbaralining derazasini bir ko‘zi ko‘r, yuzi ajinli odam taqillatadi: «Och, Bektemirman. Dadangning o‘rtog‘iman».',
        steps: [
          { e: '🚂', t: '1941', d: 'Akbaralining otasi bilan bir eshelonda frontga ketgan.' },
          { e: '⛓️', t: '1942', d: 'Mozdok yaqinida qurshovda qolib, ochlikdan holsizlanib asirga tushgan.' },
          { e: '🏚️', t: 'Lagerlar', d: 'Yerosti korxonalari, tonnellar, tosh karyerlari... bir necha til o‘rgangan, necha o‘limdan qolgan.' },
          { e: '🌍', t: '13 yil sargardonlik', d: 'Yevropada elma-el sudralib yurgan. «Vatangadolik azobi go‘r azobi bilan teng ekan».' },
          { e: '🏠', t: 'Qaytish', d: 'Yuragini hovuchlab yurtiga qaytdi — lekin oilasiga ko‘rinishga yuzi yo‘q.' },
        ],
      },
      {
        title: 'Bektemirning orzusi',
        emoji: '💪',
        quote: { text: 'Toki odamlar meni ko‘rmasin, faqat mehnatimni ko‘rishsin', by: 'Bektemir' },
        text: 'U kecha-yu kunduz mehnatga sho‘ng‘ib, keyin xotini va qizining oyog‘iga bosh qo‘yib, kechirim so‘ramoqchi. Akbarali unga konni ko‘rsatishga va’da beradi.',
        reveal: [{ q: 'Bektemir qanday inson?', a: 'Ochiq ko‘ngil, mehnatkash, vijdonli, tavba qilgan, oilasini sog‘ingan. Uning yuragi poklanishga tashna.' }],
      },
      {
        title: 'Taqdirni o‘zgartirgan pidjak',
        emoji: '🧥',
        text: 'Kon darvozasida Bektemirning hujjati yo‘q. Akbarali kulib, o‘zining konchi pidjagini unga kiydiradi: «Yarashdi, yarashdi!» Ikkalasi xandon tashlab kuladi.',
        note: 'Bu kichik hazil keyin butun voqeaning tugunini yechadi. Pidjak cho‘ntagida Akbaralining guvohnomasi bor edi...',
        reveal: [{ q: 'Muallif nega bu lavhani shunchalik quvnoq tasvirlaydi?', a: 'Keyingi fojia bilan keskin qarama-qarshilik (kontrast) hosil qilish uchun — baxt va halokat oralig‘i bir qadam.' }],
      },
      {
        title: 'Yer ostidagi bir lahza',
        emoji: '⚡',
        chat: [
          { who: 'Bektemir', e: '🧔', text: 'Transformator! Balkalar bosib tushsa, portlaydi! Zaboylarda odam bor!' },
          { who: 'Akbarali', e: '😨', side: 'r', text: 'Qoching, Bektemir aka! Bosib qoladi hozir!' },
          { who: 'Bektemir', e: '🧔', text: 'Ko‘tarishvor! Bir zumda o‘chirib chiqaman! Qayoqdasan?!' },
          { who: 'Akbarali', e: '🏃', side: 'r', text: '(qochib ketadi...)' },
        ],
        text: 'Bektemir transformatorni o‘chirib, yuzlab konchini qutqaradi, ammo o‘zi temir balkalar ostida qoladi.',
      },
      {
        title: '«Bir zum...»',
        emoji: '⏱️',
        rule: 'Kimdir qo‘rqmadi, u qo‘rqdi. Bir zumgina qo‘rqdi. O‘sha bir zum hamma narsani hal qildi.',
        ruleLabel: 'Qissaning yuragi',
        vs: {
          q: 'Akbaralini tushunish mumkinmi?',
          a: { t: '🤝 Tushunsa bo‘ladi', pts: ['Qorong‘i, portlash xavfi — har kim qo‘rqadi', 'U yosh, tajribasiz edi'] },
          b: { t: '🚫 Oqlab bo‘lmaydi', pts: ['Yashikni ko‘tarishga yordam berishi mumkin edi', 'Qochgandan keyin ham haqiqatni yashirdi'] },
        },
      },
      {
        title: 'Odam o‘zidan qochib qutulolmaydi',
        emoji: '🌑',
        cards: [
          { e: '🤐', t: 'Yolg‘izlik', d: 'Do‘stlaridan uzoqlashadi, dardini hech kimga aytolmaydi.' },
          { e: '🍂', t: 'Hayotdan zavq yo‘qoladi', d: 'Na ishda zavq, na uyquda halovat, na oshda ta’m.' },
          { e: '🥃', t: 'Yolg‘on yupanch', d: 'Ichkilikka berilib, onasining dardiga ham e’tibor bermaydi.' },
          { e: '💔', t: 'Ona vasiyati', d: '«Shodasoyliklar oldiga borib gunohingni o‘tin... O‘zingni ko‘rsat, bosh eg».' },
        ],
      },
      {
        title: 'Uch guruh — uch nigoh',
        emoji: '🎲',
        text: 'Qur’a tashlab uch guruhga bo‘lining (baraban yordamida):',
        cards: [
          { e: '🧍', t: '1-guruh: Akbarali sifatida', d: 'Bu mushkul vaziyatdan qanday chiqqan bo‘lardingiz?' },
          { e: '👴', t: '2-guruh: Ochil buva sifatida', d: 'Akbaralini qutqara olarmidingiz? Qanday qilib?' },
          { e: '📖', t: '3-guruh: kitobxon sifatida', d: 'Vijdon azobidan qutulish uchun unga qanday maslahat berardingiz?' },
        ],
        mission: { t: 'Guruh taqdimoti', who: '3 guruh', d: 'Har guruh 4 daqiqa muhokama qilib, 1 daqiqada yechimini taqdim etsin.', sec: 240 },
      },
    ],
    pairs: [
      ['Bektemir', 'Akbaralining otasining do‘sti'],
      ['Epigraf', '«Eng dahshatli yirtqich — qo‘rquv»'],
      ['Mozdok', 'Bektemir asirga tushgan joy'],
      ['Transformator', 'Bektemir o‘chirgan qurilma'],
      ['Sharofat xola', 'Akbaralining onasi'],
      ['Zaboy', 'konning faol qazilayotgan qismi'],
      ['Shtrek', 'yer ostidagi relsli yo‘l'],
    ],
    quiz: [
      { q: 'Qissa epigrafi kimga tegishli?', options: ['Nasriddin Afandi', 'Alisher Navoiy', 'Cho‘lpon', 'Ochil buva'], answer: 0 },
      { q: 'Bektemir necha yil sargardonlikda yurgan?', options: ['13', '3', '20', '7'], answer: 0 },
      { q: 'Akbarali Bektemirga nimani kiydiradi?', options: ['konchi pidjagini', 'kaskasini', 'etigini', 'to‘nini'], answer: 0 },
      { q: 'Bektemir konda nimani o‘chiradi?', options: ['transformatorni', 'chiroqni', 'motorni', 'nasosni'], answer: 0 },
      { q: 'Falokat paytida Akbarali nima qiladi?', options: ['qochib ketadi', 'Bektemirga yordam beradi', 'odamlarni chaqiradi', 'transformatorni o‘chiradi'], answer: 0 },
      { q: 'Onasi Akbaraliga nima qilishni maslahat beradi?', options: ['shodasoyliklardan kechirim so‘rashni', 'boshqa shaharga ketishni', 'hech kimga aytmaslikni', 'ichib unutishni'], answer: 0 },
      { q: 'Bektemir nega oilasiga darhol bormaydi?', options: ['yuzi yo‘qligidan, uyalganidan', 'ular boshqa joyga ko‘chgan', 'kasal edi', 'pul yo‘q edi'], answer: 0 },
    ],
    sort: {
      categories: ['Bektemir', 'Akbarali'],
      items: [
        { text: 'asirlikdan qaytgan', cat: 0 }, { text: 'bir zum qo‘rqdi', cat: 1 },
        { text: '«Mehnat! Mehnat!»', cat: 0 }, { text: 'do‘stlaridan uzoqlashdi', cat: 1 },
        { text: 'transformatorni o‘chirdi', cat: 0 }, { text: 'pidjagini hazillashib berdi', cat: 1 },
        { text: 'yuzlab odamni qutqardi', cat: 0 }, { text: 'onasining vasiyatini bajarmadi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Voqealar zanjiri',
        items: [
          'Bektemir kechasi Akbaralining uyiga keladi',
          'U asirlik va sargardonlik tarixini aytib beradi',
          'Akbarali unga konni ko‘rsatgani olib boradi',
          'Akbarali pidjagini Bektemirga kiydiradi',
          'Konda falokat yuz beradi, Akbarali qochadi',
          'Bektemir transformatorni o‘chirib halok bo‘ladi',
          'Akbarali vijdon azobida yolg‘iz qoladi',
        ],
      },
    ],
    qa: [
      { q: 'Vijdon nima va u nega muhim?', a: 'Insonning ichki hakami; u yaxshi va yomonni farqlashga, xatoni tan olishga undaydi.' },
      { q: 'Akbarali nega «men o‘ldirdim sizni, oyijon» deydi?', a: 'Onasining so‘nggi orzusini bajarmagani, uning dardiga sabab bo‘lganini his qiladi.' },
      { q: 'Qochmasdan vaziyatni o‘nglashga harakat qilsa bo‘larmidi?', a: 'Ha: falokatdan keyin ham haqiqatni aytib, Bektemirning nomini tiklashi mumkin edi.' },
      { q: 'Bektemir uchun mehnat nima edi?', a: 'Poklanish, gunohini yuvish va oilasiga qaytish yo‘li.' },
    ],
    odd: [
      { items: ['transformator', 'shtrek', 'zaboy', 'chinor'], answer: 3, why: 'Chinor kon bilan bog‘liq emas.' },
      { items: ['qo‘rquv', 'yolg‘izlik', 'vijdon azobi', 'fidokorlik'], answer: 3, why: 'Fidokorlik — Bektemirga xos, Akbaraliga emas.' },
    ],
    debate: [
      { claim: 'Bir lahzalik xato butun hayotni belgilaydi.', pro: 'Akbarali misolida shunday bo‘ldi.', con: 'Xatoni tan olish va tuzatish har doim mumkin — jasorat kerak.' },
      { claim: 'Dardni ichkilik bilan unutish mumkin.', pro: '— (bu fikrni himoya qilish qiyin)', con: 'Qissa ko‘rsatadiki, ichkilik dardni yechmaydi, battar chuqurlashtiradi.' },
    ],
    creative: [
      { task: 'Bektemir oilasiga yozmoqchi bo‘lgan xatni 3 gapda yozing.', time: 90 },
      { task: '«Agar o‘sha bir zumda Akbarali qaytganida...» — voqeaning boshqa davomini 3 gapda ayting.', time: 90 },
    ],
  },

  /* ===================== 13. Akbarali qissasi (2) ===================== */
  {
    id: 'ad9-akbarali-2',
    source: 'I chorak • 13-dars • 60–66-betlar',
    title: 'Asqad Muxtor. «Akbarali qissasi» (2-qism)',
    short: 'Akbarobod, bronza haykal, «Odam deb o‘lgan odam doim tirik» va jasorat haqida xulosa',
    theme: { emoji: '🗿', grad: 'from-amber-800 via-yellow-700 to-orange-500', border: 'border-amber-200', tag: 'Qissa • Haqiqat va jasorat' },
    lesson: [
      {
        title: 'Qorong‘ida ko‘ringan «o‘zi»',
        emoji: '👤',
        text: 'Qabristonda Akbarali qorong‘ida o‘ziga juda o‘xshash ulkan bir sharpani ko‘radi va dahshatga tushib qochadi. «Jinni bo‘lyapmanmi?» — deb o‘ylaydi.',
        reveal: [{ q: 'Yozuvchi Akbaralining o‘z soyasidan qochishi orqali nima demoqchi?', a: 'Odam o‘zidan, o‘z vijdonidan qochib qutula olmaydi. Soya — uning yashirgan haqiqati.' }],
      },
      {
        title: 'Akbarobod',
        emoji: '🏙️',
        doc: { title: 'Mehmonxona anketasi', text: '«Akbarobod posyolka mehmonxonasi»... Nega Akbarobod? Shodasoy edi-ku?', from: 'Akbaralining o‘ylari' },
        text: 'Ertalab anketa varag‘ini o‘qib, Akbarali qotib qoladi: shaharchaga uning nomi berilgan! Ko‘zguda esa soqol bosgan, rangsiz, yovvoyi odamni ko‘radi.',
      },
      {
        title: 'Bronza haykal',
        emoji: '🗿',
        doc: { title: 'Qabr toshidagi yozuv', text: 'AKBARALI G‘OZIYEV (1931–1960). Konchi do‘stlarini halokatdan qutqarish yo‘lida qahramonlarcha halok bo‘ldi.' },
        text: 'Kecha qorong‘ida ko‘ringan sharpa — uning o‘ziga atalgan haykal ekan. Akbarali tirik turib o‘z qabri oldida turibdi.',
      },
      {
        title: 'Haqiqat qanday yashirindi?',
        emoji: '🧩',
        steps: [
          { e: '🔦', t: 'Konchilar topadi', d: 'Transformator yonida yuzini tanib bo‘lmaydigan murda.' },
          { e: '🧥', t: 'Pidjak cho‘ntagi', d: 'Propusk va guvohnoma: Akbarali G‘oziyev.' },
          { e: '🎖️', t: 'Shon-sharaf', d: 'Mitinglar, haykal, muzey, bolalar yig‘inlari.' },
          { e: '🏙️', t: 'Nom berish', d: 'Shodasoy — Akbarobod deb ataladi.' },
          { e: '👻', t: 'Haqiqiy qahramon', d: 'Bektemir — nom-nishonsiz ketdi.' },
        ],
      },
      {
        title: 'Ikki satr — butun hikmat',
        emoji: '💡',
        cards: [
          { e: '🕯️', t: 'Odam deb o‘lgan odam — doim tirik', d: 'Azimjon bobosining so‘zini anketa orqasiga yozib qo‘yadi.' },
          { e: '🥀', t: 'O‘zini deb yashagan — o‘lik', d: 'Uning tagiga Akbarali titroq qo‘l bilan qo‘shib yozadi.' },
        ],
        reveal: [{ q: 'Bu hikmat Akbarali voqeasining mohiyatini ifodalaydimi?', a: 'Ha: Bektemir nomsiz bo‘lsa ham, ishi yashaydi; Akbarali tirik bo‘lsa ham, ruhan o‘lik — chunki o‘zini o‘yladi.' }],
      },
      {
        title: 'Fojiali yakun',
        emoji: '🌫️',
        text: 'Ertalab Akbarali xonasida yo‘q edi. Ochil buva Shodasoy jari yonidagi izlarni ko‘radi va uning fojiali tarzda hayotdan ketganini anglaydi. Ochil buva: «Bola ahvolni o‘zicha tuzatmoqchi bo‘lgan. Lekin yana qo‘rqoqlik bilan», deydi.',
        rule: 'Xatoni tuzatish, haqiqatni yuzaga chiqarish uchun jasorat kerak.',
        ruleLabel: 'Ochil buvaning xulosasi',
        note: 'Muallif bu yakunni «yechim» sifatida emas, ogohlantirish sifatida beradi: haqiqiy jasorat — odamlar oldiga chiqib, rostini aytish va yordam so‘rash edi. Har qanday og‘ir holatda ham kattalarga, yaqinlarga dardni aytish — kuchsizlik emas, kuchlilik.',
      },
      {
        title: 'Ochil buva nega jim qoldi?',
        emoji: '🤔',
        vs: {
          q: 'Ochil buva Akbaralini na yupatdi, na koyidi. Nega?',
          a: { t: '😶 Ojizlikdan', pts: ['«Hech qachon bunday ojiz bo‘lmagan edim» deydi', 'To‘g‘ri so‘z topolmadi'] },
          b: { t: '⏳ Donolikdan', pts: ['«Ertalab miya tiniqroq bo‘ladi» deb vaqt berdi', 'Tez qaror zarar qiladi deb o‘yladi'] },
        },
      },
      {
        title: 'Keys-stadi',
        emoji: '🎲',
        cards: [
          { e: '🌱', t: '1-guruh', d: 'Azimjon — «begona yurtda unib chiqqan zaif nihol», Akbarali — «bandi mo‘rt». O‘xshash va farqli jihatlar?' },
          { e: '🗝️', t: '2-guruh', d: 'Voqea epigraf («Eng dahshatli yirtqich — qo‘rquv») bilan qanday bog‘langan?' },
          { e: '🏛️', t: '3-guruh', d: 'Haykal, muzey, shahar nomi — sobiq Sovet davridagi qanday «qadriyat»larni fosh qiladi?' },
        ],
        mission: { t: 'Taqdimot', who: '3 guruh', d: 'Har guruh javobini taqdimot, rasm yoki og‘zaki tarzda tayyorlab, boshqa guruhlar fikr bildirsin.', sec: 300 },
      },
    ],
    pairs: [
      ['Akbarobod', 'Shodasoyning yangi nomi'],
      ['Bronza haykal', 'Akbarali nomiga qo‘yilgan'],
      ['Guvohnoma', 'pidjak cho‘ntagidan chiqqan'],
      ['«Odam deb o‘lgan odam»', 'doim tirik'],
      ['«O‘zini deb yashagan»', 'o‘lik'],
      ['1931–1960', 'qabr toshidagi yillar'],
      ['Jasorat', 'haqiqatni yuzaga chiqarish uchun kerak'],
    ],
    quiz: [
      { q: 'Shodasoy posyolkasi qanday nom oladi?', options: ['Akbarobod', 'Bektemirobod', 'Chinorobod', 'Konobod'], answer: 0 },
      { q: 'Akbarali qabristonda kimning haykalini ko‘radi?', options: ['o‘zining', 'Bektemirning', 'otasining', 'Ochil buvaning'], answer: 0 },
      { q: 'Halok bo‘lgan odamni nega Akbarali deb o‘ylashdi?', options: ['cho‘ntagidan uning guvohnomasi chiqdi', 'Akbarali o‘zi aytdi', 'guvohlar shunday dedi', 'ular o‘xshash edi'], answer: 0 },
      { q: '«Odam deb o‘lgan odam — doim tirik» kimning so‘zi?', options: ['Ochil buva', 'Azimjon', 'Bektemir', 'Sharofat xola'], answer: 0 },
      { q: '«O‘zini deb yashagan — o‘lik» satrini kim yozadi?', options: ['Akbarali', 'Azimjon', 'Ochil buva', 'bufetchi'], answer: 0 },
      { q: 'Ochil buvaning xulosasi:', options: ['xatoni tuzatish uchun jasorat kerak', 'hamma narsani unutish kerak', 'qochish to‘g‘ri', 'vaqt hammasini davolaydi'], answer: 0 },
    ],
    sort: {
      categories: ['Tashqi «shon-sharaf»', 'Ichki haqiqat'],
      items: [
        { text: 'bronza haykal', cat: 0 }, { text: 'bir zumlik qo‘rquv', cat: 1 },
        { text: 'Akbarobod nomi', cat: 0 }, { text: 'Bektemirning fidokorligi', cat: 1 },
        { text: 'mitinglar', cat: 0 }, { text: 'vijdon azobi', cat: 1 },
        { text: 'muzey', cat: 0 }, { text: 'yashirilgan rost', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Ikkinchi qism voqealari',
        items: [
          'Akbarali qabristonda «o‘zini» ko‘rib qochadi',
          'Mehmonxona anketasida «Akbarobod» so‘zini o‘qiydi',
          'Haykal va qabr toshidagi yozuvni ko‘radi',
          'Akbarali qissasini Ochil buvaga aytib beradi',
          'Ochil buva: «Odam deb o‘lgan odam — doim tirik»',
          'Ertalab Akbarali xonasida bo‘lmaydi',
        ],
      },
    ],
    qa: [
      { q: 'Azimjon nega Ochil buvaga «qismat ham sizning qo‘lingizda» deydi?', a: 'Bobosining salobati, donoligi va hayotga ta’sir kuchini ko‘rib hayratlanadi.' },
      { q: 'Haqiqatni yuzaga chiqarish uchun qanday jasorat kerak?', a: 'Odamlar oldida xatoni tan olish, uyatni ko‘tarish, oqibatiga javob berish jasorati.' },
      { q: 'Ochil buvaning fe’l-atvoridagi yetakchi xususiyatlar?', a: 'Donolik, mehr, salobat, mas’uliyat, tabiatga muhabbat, haqiqatparvarlik.' },
      { q: 'Nega haqiqiy qahramon nomsiz qoldi?', a: 'Bir kishining qo‘rquvi va yolg‘oni tufayli; haqiqat yashirildi.' },
    ],
    odd: [
      { items: ['haykal', 'muzey', 'shahar nomi', 'vijdon'], answer: 3, why: 'Vijdon ichki tuyg‘u, qolganlari tashqi shon-sharaf belgilari.' },
      { items: ['Ochil buva', 'Azimjon', 'Akbarali', 'Barchin'], answer: 3, why: 'Barchin — «Alpomish» qahramoni.' },
    ],
    debate: [
      { claim: 'Akbarali haqiqatni aytganda ham odamlar uni kechirmas edi.', pro: 'Odamlar yolg‘onni kechirmaydi.', con: 'Onasi aytgandek, faqat shodasoyliklar kechira olardi — aytishning o‘zi poklanish edi.' },
      { claim: 'Muhimi — ish qilinishi, kim qilgani ahamiyatsiz.', pro: 'Konchilar baribir qutqarildi.', con: 'Haqiqiy qahramonning nomi tiklanishi adolat talabi.' },
    ],
    creative: [
      { task: 'Bektemir uchun qabr toshiga yangi, haqqoniy yozuv yozing (2 gap).', time: 90 },
      { task: '«Odam deb o‘lgan odam — doim tirik» hikmatiga hayotdan bir misol keltiring.', time: 90 },
    ],
  },

  /* ===================== 14. Adabiy laboratoriya — ssenariy ===================== */
  {
    id: 'ad9-sud-ssenariy',
    source: 'I chorak • 14-dars • 67-bet',
    title: 'Adabiy laboratoriya. «Turing, sud kelyapti!» Ssenariy tuzish',
    short: 'Akbarali qissasi bo‘yicha ramziy sud: rollar, tartib, dalillar va ssenariy qolipi',
    theme: { emoji: '⚖️', grad: 'from-slate-900 via-blue-900 to-amber-600', border: 'border-amber-200', tag: 'Adabiy laboratoriya • 1-bosqich' },
    lesson: [
      {
        title: 'Bugun sinf — sud zali!',
        emoji: '🏛️',
        text: 'Akbarali qissasi voqealari asosida ramziy sud jarayoni o‘tkazamiz. Asosiy epizod — kondagi portlash. Maqsad — Akbaralini «oqlash» yoki «qoralash» bo‘yicha ramziy hukm chiqarish.',
        steps: [
          { e: '✍️', t: '1-bosqich: Ssenariy tuzish', d: 'Bugun — rollar, dalillar, nutqlar.' },
          { e: '🎭', t: '2-bosqich: Sahnalashtirish', d: 'Keyingi dars — mashq va namoyish.' },
          { e: '📣', t: '3-bosqich: Namoyish', d: 'Sud jarayoni va hukm.' },
        ],
      },
      {
        title: 'Rollar',
        emoji: '🎭',
        cards: [
          { e: '👨‍⚖️', t: 'Sudya', d: 'Jarayonni boshqaradi, tartibni saqlaydi, hukm o‘qiydi.' },
          { e: '🗣️', t: 'Prokuror (qoralovchi)', d: 'Akbaralining aybini dalillar bilan isbotlaydi.' },
          { e: '🛡️', t: 'Advokat (oqlovchi)', d: 'Yengillashtiruvchi holatlarni ko‘rsatadi.' },
          { e: '🧍', t: 'Akbarali', d: 'Ayblanuvchi — o‘z so‘zini aytadi.' },
          { e: '👴', t: 'Guvohlar', d: 'Ochil buva, Azimjon, konchi, bufetchi Sonya, Sharofat xolaning qo‘shnisi.' },
          { e: '👥', t: 'Hakamlar hay’ati', d: 'Qolgan o‘quvchilar — ovoz berib qaror chiqaradi.' },
        ],
        mission: { t: 'Rollarni taqsimlash', d: 'Baraban yoki qur’a orqali rollarni taqsimlang. «O‘quvchi tanlash» bo‘limidagi barabandan foydalaning!', sec: 120 },
      },
      {
        title: 'Sud majlisi tartibi',
        emoji: '📋',
        steps: [
          { e: '🔔', t: '«Turing, sud kelyapti!»', d: 'Sudya kiradi, majlisni ochadi.' },
          { e: '📜', t: 'Ayblov e’loni', d: 'Prokuror ayblovni o‘qiydi.' },
          { e: '🧍', t: 'Ayblanuvchi so‘zi', d: 'Akbarali o‘z versiyasini aytadi.' },
          { e: '👀', t: 'Guvohlar so‘rog‘i', d: 'Har bir tomon savol beradi.' },
          { e: '⚔️', t: 'Munozara', d: 'Prokuror va advokatning yakuniy nutqlari.' },
          { e: '🗳️', t: 'Hakamlar qarori', d: 'Ovoz berish.' },
          { e: '⚖️', t: 'Hukm', d: 'Sudya ramziy hukmni o‘qiydi.' },
        ],
      },
      {
        title: 'Dalillar banki',
        emoji: '🗂️',
        vs: {
          q: 'Har tomon uchun dalil to‘plang',
          a: { t: '🗣️ Prokuror', pts: ['Yordam bermay qochdi', 'Haqiqatni yillar davomida yashirdi', 'O‘zganing shon-sharafini o‘zlashtirdi (sukut bilan)', 'Onasining vasiyatini bajarmadi'] },
          b: { t: '🛡️ Advokat', pts: ['Bir lahzalik vahima — ongli qaror emas', 'Hujjatsiz odamni konga olib kirish — yaxshilik niyatida', 'Vijdon azobini chekdi, o‘zini jazoladi', 'Bufetchiga va buvasiga rostini aytdi'] },
        },
      },
      {
        title: 'Ssenariy qolipi',
        emoji: '📝',
        table: {
          head: ['Sahna', 'Kim gapiradi', 'Mazmun', 'Vaqt'],
          rows: [
            ['1', 'Sudya', 'Majlisni ochish, ishni e’lon qilish', '1 daq'],
            ['2', 'Prokuror', 'Ayblov nutqi', '2 daq'],
            ['3', 'Akbarali', 'Ko‘rsatma', '2 daq'],
            ['4', 'Guvohlar', 'So‘roq (3 guvoh)', '6 daq'],
            ['5', 'Advokat', 'Himoya nutqi', '2 daq'],
            ['6', 'Hakamlar', 'Muhokama va ovoz', '3 daq'],
            ['7', 'Sudya', 'Hukm', '1 daq'],
          ],
        },
      },
      {
        title: 'Guvohlarga savollar',
        emoji: '❓',
        reveal: [
          { q: 'Ochil buvaga', a: 'Akbarali bolaligida qanday edi? U sizga nima deb aytdi? Siz unga nega maslahat bermadingiz?' },
          { q: 'Konchiga', a: 'Falokat joyida nimani ko‘rdingiz? Murdani qanday aniqladingiz?' },
          { q: 'Bufetchi Sonyaga', a: 'Akbarali sizga nima dedi? Siz unga qanday maslahat berdingiz?' },
          { q: 'Azimjonga', a: 'Akbaralining hikoyasi sizga qanday ta’sir qildi?' },
        ],
      },
      {
        title: 'Muhim eslatma',
        emoji: '📌',
        text: 'Sudya, prokuror va advokat rolidagi o‘quvchilar qonunchiligimizga tayangan holda asosli faktlar tayyorlashi kerak. Konstitutsiyaviy huquq fani o‘qituvchisidan ham maslahat oling.',
        note: 'Bu — ramziy, adabiy sud. Biz insonni emas, xatti-harakatni va uning ma’naviy oqibatini baholaymiz.',
        mission: { t: 'Uyga vazifa', d: 'Har bir rol egasi o‘z nutqini (1–2 daqiqalik) yozib kelsin. Guvohlar 3 tadan javobni tayyorlasin.' },
      },
    ],
    pairs: [
      ['Sudya', 'jarayonni boshqaradi'],
      ['Prokuror', 'qoralovchi'],
      ['Advokat', 'oqlovchi'],
      ['Guvoh', 'voqeadan xabardor shaxs'],
      ['Hakamlar hay’ati', 'ovoz berib qaror chiqaradi'],
      ['Hukm', 'sudning yakuniy qarori'],
      ['Ssenariy', 'sahna matni va tartibi'],
    ],
    quiz: [
      { q: 'Sud jarayonining asosiy epizodi:', options: ['kondagi portlash', 'Bektemirning kelishi', 'onaning vafoti', 'qabristondagi haykal'], answer: 0 },
      { q: 'Prokurorning vazifasi:', options: ['aybni isbotlash', 'ayblanuvchini himoya qilish', 'hukm o‘qish', 'guvohlik berish'], answer: 0 },
      { q: 'Advokatning vazifasi:', options: ['himoya qilish', 'ayblash', 'tartibni saqlash', 'ovoz berish'], answer: 0 },
      { q: 'Sud majlisini kim ochadi?', options: ['sudya', 'prokuror', 'guvoh', 'advokat'], answer: 0 },
      { q: 'Laboratoriyaning birinchi bosqichi:', options: ['ssenariy tuzish', 'namoyish', 'sahnalashtirish', 'hukm'], answer: 0 },
      { q: 'Qaysi fan o‘qituvchisidan maslahat olish tavsiya etiladi?', options: ['Konstitutsiyaviy huquq', 'Fizika', 'Kimyo', 'Jismoniy tarbiya'], answer: 0 },
    ],
    sort: {
      categories: ['Prokuror dalili', 'Advokat dalili'],
      items: [
        { text: 'yordam bermay qochdi', cat: 0 }, { text: 'bir lahzalik vahima', cat: 1 },
        { text: 'haqiqatni yashirdi', cat: 0 }, { text: 'vijdon azobini chekdi', cat: 1 },
        { text: 'onasining so‘zini tinglamadi', cat: 0 }, { text: 'yaxshilik niyatida pidjak berdi', cat: 1 },
        { text: 'o‘zgalar shon-sharafiga sukut qildi', cat: 0 }, { text: 'buvasiga rostini aytdi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Sud majlisi tartibi',
        items: ['Majlisni ochish', 'Ayblov e’loni', 'Ayblanuvchi so‘zi', 'Guvohlar so‘rog‘i', 'Yakuniy nutqlar', 'Hakamlar qarori', 'Hukm o‘qilishi'],
      },
    ],
    qa: [
      { q: 'Nega sud «ramziy»?', a: 'Biz badiiy asar qahramonining xatti-harakatini ma’naviy jihatdan baholaymiz.' },
      { q: 'Advokat qaysi holatlarni yengillashtiruvchi deb ko‘rsatishi mumkin?', a: 'Vahima, yoshlik, niyatining yomon emasligi, vijdon azobi.' },
      { q: 'Prokurorning eng kuchli dalili nima?', a: 'Akbarali yillar davomida haqiqatni yashirib, haqiqiy qahramonning nomini yo‘qotdi.' },
    ],
    odd: [
      { items: ['sudya', 'prokuror', 'advokat', 'sinchi'], answer: 3, why: 'Sinchi — «Alpomish»dan, sud rollari emas.' },
    ],
    debate: [
      { claim: 'Akbarali aybdor.', pro: 'Qochish va yolg‘onga sukut — ma’naviy jinoyat.', con: 'Qo‘rquv — inson tabiati, u o‘zini allaqachon jazoladi.' },
    ],
    creative: [
      { task: 'Sudyaning ochilish nutqini 3 gapda yozing.', time: 90 },
      { task: 'Akbaralining sud oldidagi so‘nggi so‘zini 2 gapda ayting.', time: 60 },
    ],
  },

  /* ===================== 15. Adabiy laboratoriya — sahnalashtirish ===================== */
  {
    id: 'ad9-sud-sahna',
    source: 'I chorak • 15-dars • 67-bet',
    title: 'Adabiy laboratoriya. «Turing, sud kelyapti!» Sahnalashtirish',
    short: 'Mashq, sahna madaniyati, namoyish, hakamlar ovozi va ramziy hukm',
    theme: { emoji: '🎭', grad: 'from-red-800 via-rose-700 to-amber-500', border: 'border-rose-200', tag: 'Adabiy laboratoriya • 2–3-bosqich' },
    lesson: [
      {
        title: 'Parda ochiladi!',
        emoji: '🎬',
        text: 'Ssenariy tayyor. Endi uni jonlantiramiz. Sinf xonasini sud zaliga aylantiring: sudya stoli, ayblanuvchi o‘rni, ikki tomon stollari, hakamlar qatori.',
        cards: [
          { e: '🪑', t: 'Mizansahna', d: 'Sudya — markazda; prokuror — chapda, advokat — o‘ngda; guvoh minbari — yon tomonda.' },
          { e: '🔨', t: 'Rekvizit', d: 'Sudya bolg‘achasi (yoki kitob), «guvohnoma», «pidjak», kaska rasmi.' },
          { e: '🏷️', t: 'Nom kartochkalari', d: 'Har bir rol egasining stolida rol nomi yozilgan qog‘oz.' },
        ],
      },
      {
        title: 'Sahna nutqi qoidalari',
        emoji: '🎤',
        steps: [
          { e: '🔊', t: 'Baland va aniq', d: 'Oxirgi partadagi o‘quvchi ham eshitsin.' },
          { e: '👀', t: 'Ko‘z bilan aloqa', d: 'Qog‘ozga emas, hakamlarga qarang.' },
          { e: '⏸️', t: 'Pauza', d: 'Muhim gapdan keyin to‘xtang — ta’sir kuchayadi.' },
          { e: '📚', t: 'Matnga tayaning', d: 'Har bir dalilni qissadagi lavha bilan asoslang.' },
          { e: '🤝', t: 'Hurmat', d: 'Raqib tomonni bo‘lmang, «Hurmatli sud!» deb murojaat qiling.' },
        ],
      },
      {
        title: 'Bosh mashq',
        emoji: '⏱️',
        mission: { t: 'Mashq', who: 'Barcha rollar', d: 'Ssenariy bo‘yicha bir marta to‘xtovsiz «yugurib» chiqing. Sudya vaqtni nazorat qilsin.', sec: 600 },
      },
      {
        title: 'Namoyish: sud majlisi',
        emoji: '⚖️',
        text: '«Turing, sud kelyapti!» — majlis boshlanadi. Ssenariy tartibida o‘tkazing. Hakamlar har bir nutqni diqqat bilan tinglab, qisqa qayd yozib borsin.',
        mission: { t: 'Sud majlisi', d: 'Ssenariy bo‘yicha to‘liq namoyish (taxminan 17 daqiqa).', sec: 1020 },
      },
      {
        title: 'Hakamlar hay’ati ovozi',
        emoji: '🗳️',
        vs: {
          q: 'Ramziy hukm: Akbarali...',
          a: { t: '✅ Ma’naviy oqlanadi', pts: ['Qo‘rquv — vahima onidagi xato', 'O‘zini allaqachon jazoladi'] },
          b: { t: '❌ Ma’naviy qoralanadi', pts: ['Haqiqatni yashirdi', 'Haqiqiy qahramon nomsiz qoldi'] },
        },
      },
      {
        title: 'Hukmdan keyin',
        emoji: '🕊️',
        text: 'Sud qaysi qarorga kelmasin, eng muhim xulosa — Bektemirning nomini tiklash va haqiqatni aytish jasorati.',
        reveal: [
          { q: 'Agar qaror sizga bog‘liq bo‘lsa, Bektemir uchun nima qilardingiz?', a: 'Masalan: haykalga uning nomini yozish, oilasini topib haqiqatni aytish, muzeyda uning tarixini ko‘rsatish.' },
        ],
      },
      {
        title: 'Baholash va refleksiya',
        emoji: '📊',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Matnni bilish va dalil keltirish', '5'],
            ['Rolga kirish va sahna nutqi', '5'],
            ['Jamoaviy ish va tartib', '5'],
            ['Mantiqiy fikrlash, ishontirish', '5'],
          ],
        },
        mission: { t: 'Refleksiya', d: 'Har kim bir gap yozsin: «Bu sud menga ... ni o‘rgatdi».', sec: 120 },
      },
    ],
    pairs: [
      ['Mizansahna', 'aktyorlarning sahnadagi joylashuvi'],
      ['Rekvizit', 'sahna buyumlari'],
      ['Pauza', 'nutqdagi ta’sirli to‘xtam'],
      ['Bosh mashq', 'namoyishdan oldingi to‘liq mashq'],
      ['Hakamlar', 'ovoz berib qaror chiqaradi'],
      ['Refleksiya', 'o‘z faoliyatini baholash'],
    ],
    quiz: [
      { q: 'Sud zalida sudya qayerda o‘tiradi?', options: ['markazda', 'eshik oldida', 'hakamlar orasida', 'oxirgi qatorda'], answer: 0 },
      { q: 'Nutq paytida kimga qarash kerak?', options: ['hakamlarga', 'qog‘ozga', 'shiftga', 'derazaga'], answer: 0 },
      { q: 'Sudga qanday murojaat qilinadi?', options: ['«Hurmatli sud!»', '«Hoy!»', '«Do‘stlar!»', '«Ustoz!»'], answer: 0 },
      { q: 'Dalilni nima bilan asoslash kerak?', options: ['qissadagi lavha bilan', 'taxmin bilan', 'mish-mish bilan', 'internetdagi izoh bilan'], answer: 0 },
      { q: 'Sudning eng muhim ma’naviy xulosasi:', options: ['haqiqatni aytish jasorati', 'jazo berish', 'g‘alaba qilish', 'tez tugatish'], answer: 0 },
    ],
    sort: {
      categories: ['To‘g‘ri sahna odobi', 'Noto‘g‘ri'],
      items: [
        { text: 'baland va aniq gapirish', cat: 0 }, { text: 'raqibni bo‘lish', cat: 1 },
        { text: 'ko‘z bilan aloqa', cat: 0 }, { text: 'qog‘ozdan ko‘z uzmaslik', cat: 1 },
        { text: 'matndan dalil keltirish', cat: 0 }, { text: 'kulib yuborish', cat: 1 },
        { text: 'vaqtga rioya qilish', cat: 0 }, { text: 'dalilsiz baqirish', cat: 1 },
      ],
    },
    qa: [
      { q: 'Sizningcha, qaysi tomonning nutqi eng ishonarli bo‘ldi? Nega?', a: 'Erkin javob — dalil va nutq madaniyatiga tayaning.' },
      { q: 'Akbarali rolini o‘ynash qiyinmi? Nega?', a: 'Erkin javob: uning ichki ziddiyatini his qilish kerak.' },
      { q: 'Ramziy sud adabiyotni tushunishga qanday yordam berdi?', a: 'Qahramon xatti-harakatini turli nuqtai nazardan ko‘rishga o‘rgatdi.' },
    ],
    odd: [
      { items: ['mizansahna', 'rekvizit', 'pauza', 'qofiya'], answer: 3, why: 'Qofiya — she’riyat atamasi.' },
    ],
    debate: [
      { claim: 'Ramziy sud — adabiyot darsining eng yaxshi usuli.', pro: 'Hamma faol, fikr erkin.', con: 'Ba’zi o‘quvchilar faqat tomoshabin bo‘lib qoladi.' },
    ],
    creative: [
      { task: 'Sud jarayoni haqida gazetaga 3 gapli xabar yozing (sarlavha bilan).', time: 90 },
      { task: 'Bektemir sud zalida paydo bo‘lsa, nima der edi? Bir gap.', time: 60 },
    ],
  },

  /* ===================== 16. Mustaqil o‘qilgan asarlar ===================== */
  {
    id: 'ad9-mustaqil-mutolaa',
    source: 'I chorak • 16-dars • Mustaqil mutolaa',
    title: 'Mustaqil o‘qilgan asarlar muhokamasi',
    short: '«Kitob pasporti», kitob taqdimoti, tavsiya ro‘yxati va kitobxonlik o‘yinlari',
    theme: { emoji: '📚', grad: 'from-violet-700 via-fuchsia-600 to-pink-500', border: 'border-fuchsia-200', tag: 'Kitobxonlik • Muhokama' },
    lesson: [
      {
        title: 'Bugun gap — sizning kitobingiz haqida!',
        emoji: '📖',
        text: 'Chorak davomida darslikdan tashqari qanday asarlar o‘qidingiz? Bugun har kim o‘zi o‘qigan kitobni sinfga «sotadi» — boshqalarni o‘qishga qiziqtiradi.',
        reveal: [
          { q: 'Kitobni qanday tanlaysiz?', a: 'Muqovasi, muallifi, do‘stlar tavsiyasi, film, ustoz maslahati... Siznikichi?' },
          { q: 'Yaxshi kitob qanday bo‘ladi?', a: 'O‘ylantiradi, his uyg‘otadi, o‘qib bo‘lgach ham yodingizdan chiqmaydi.' },
        ],
      },
      {
        title: '«Kitob pasporti»',
        emoji: '🪪',
        table: {
          head: ['Bo‘lim', 'Nima yoziladi?'],
          rows: [
            ['Muallif va nomi', 'Kim yozgan, qachon?'],
            ['Janri', 'Roman, qissa, hikoya, she’r, doston...'],
            ['Asosiy qahramon', 'Kim va qanday inson?'],
            ['Eng ta’sirli lavha', 'Bir sahna — nega ta’sir qildi?'],
            ['Asosiy g‘oya', 'Kitob nimani o‘rgatadi?'],
            ['Bahoyim', '⭐ 1 dan 5 gacha va bir jumla sabab'],
          ],
        },
        mission: { t: 'Pasport to‘ldirish', d: 'Daftaringizga o‘zingiz o‘qigan kitob pasportini to‘ldiring.', sec: 300 },
      },
      {
        title: '1 daqiqalik kitob taqdimoti',
        emoji: '⏱️',
        steps: [
          { e: '🪝', t: 'Ilgak (10 soniya)', d: 'Qiziqarli savol yoki lavha bilan boshlang: «Agar siz bir zumda qo‘rqib ketsangiz...»' },
          { e: '👤', t: 'Qahramon (20 soniya)', d: 'Kim u va qanday muammoga duch keldi?' },
          { e: '🤫', t: 'Sir saqlang (20 soniya)', d: 'Oxirini aytmang! Faqat qiziqtiring.' },
          { e: '⭐', t: 'Tavsiya (10 soniya)', d: '«Bu kitobni ... ni yaxshi ko‘radiganlarga tavsiya qilaman».' },
        ],
        mission: { t: 'Taqdimot', who: '5–6 o‘quvchi', d: 'Baraban orqali tanlangan o‘quvchilar 1 daqiqada kitobini taqdim etsin. Sinf eng qiziqtirgan kitobga ovoz beradi.', sec: 60 },
      },
      {
        title: '9-sinf uchun tavsiya javoni',
        emoji: '🗃️',
        cards: [
          { e: '🌳', t: 'Asqad Muxtor. «Chinor»', d: 'Ochil buvaning boshqa safarlari — to‘liq romanda.' },
          { e: '🌸', t: 'Oybek. «Bolalik»', d: 'Eski Toshkent va adibning bolalik xotiralari.' },
          { e: '💌', t: 'Odil Yoqubov. «Muqaddas»', d: 'Yoshlar sevib o‘qigan qissa.' },
          { e: '🏔️', t: 'Chingiz Aytmatov. «Jamila»', d: 'Muhabbat va erkinlik haqida qissa.' },
          { e: '📜', t: 'Abdulla Qodiriy. «O‘tkan kunlar»', d: 'Birinchi o‘zbek romani.' },
          { e: '🕰️', t: 'O‘tkir Hoshimov. «Dunyoning ishlari»', d: 'Ona haqidagi ta’sirli hikoyalar.' },
        ],
      },
      {
        title: 'Kitobxonlik bahsi',
        emoji: '💬',
        vs: {
          q: 'Qaysi biri yaxshiroq?',
          a: { t: '📖 Qog‘oz kitob', pts: ['Ko‘zni kam charchatadi', 'Varaqlash zavqi, xotirada yaxshi qoladi'] },
          b: { t: '🎧 Audio/elektron kitob', pts: ['Har doim yonda', 'Yo‘lda ham «o‘qish» mumkin'] },
        },
      },
      {
        title: 'Kitobxon vazifalari',
        emoji: '🎯',
        reveal: [
          { q: 'Qahramonga xat', a: 'O‘qigan asaringiz qahramoniga 3 gapli xat yozing: unga nima demoqchisiz?' },
          { q: 'Muqova dizayni', a: 'Kitobga yangi muqova chizing — doskada yoki daftarda.' },
          { q: 'Boshqa yakun', a: 'Asar boshqacha tugaganida nima bo‘lardi? 3 gapda ayting.' },
        ],
        mission: { t: 'Kitob marafoni', d: 'Ikkinchi chorak uchun o‘zingizga maqsad qo‘ying: nechta kitob o‘qiysiz? Daftaringizga yozib qo‘ying.' },
      },
    ],
    pairs: [
      ['Roman', 'katta hajmli nasriy asar'],
      ['Qissa', 'o‘rta hajmli nasriy asar'],
      ['Hikoya', 'kichik hajmli nasriy asar'],
      ['«O‘tkan kunlar»', 'Abdulla Qodiriy'],
      ['«Jamila»', 'Chingiz Aytmatov'],
      ['«Bolalik»', 'Oybek'],
      ['«Muqaddas»', 'Odil Yoqubov'],
    ],
    quiz: [
      { q: 'Birinchi o‘zbek romani:', options: ['«O‘tkan kunlar»', '«Chinor»', '«Navoiy»', '«Kecha va kunduz»'], answer: 0 },
      { q: '«Jamila» qissasining muallifi:', options: ['Chingiz Aytmatov', 'Oybek', 'Asqad Muxtor', 'Odil Yoqubov'], answer: 0 },
      { q: 'Kitob taqdimotida nimani aytmaslik kerak?', options: ['asarning oxirini', 'muallifini', 'qahramonini', 'janrini'], answer: 0 },
      { q: '«Muqaddas» qissasini kim yozgan?', options: ['Odil Yoqubov', 'Abdulla Qahhor', 'Cho‘lpon', 'Usmon Azim'], answer: 0 },
      { q: 'Kichik hajmli nasriy asar:', options: ['hikoya', 'roman', 'doston', 'trilogiya'], answer: 0 },
    ],
    sort: {
      categories: ['Nasriy asar', 'She’riy asar'],
      items: [
        { text: 'roman', cat: 0 }, { text: 'g‘azal', cat: 1 },
        { text: 'qissa', cat: 0 }, { text: 'doston', cat: 1 },
        { text: 'hikoya', cat: 0 }, { text: 'ruboiy', cat: 1 },
        { text: 'maqola', cat: 0 }, { text: 'qo‘shiq', cat: 1 },
      ],
    },
    qa: [
      { q: 'Chorakda o‘qigan eng yaxshi kitobingiz qaysi va nega?', a: 'Erkin javob — bitta lavha bilan asoslang.' },
      { q: 'Kitob o‘qish odamga nima beradi?', a: 'Tasavvur, so‘z boyligi, fikrlash, hamdardlik, bilim.' },
      { q: 'Do‘stingizga qaysi kitobni tavsiya qilardingiz?', a: 'Erkin javob — nima uchunligini ayting.' },
    ],
    odd: [
      { items: ['roman', 'qissa', 'hikoya', 'g‘azal'], answer: 3, why: 'G‘azal — she’riy janr.' },
      { items: ['Oybek', 'Odil Yoqubov', 'Abdulla Qodiriy', 'Pushkin'], answer: 3, why: 'Pushkin — rus shoiri.' },
    ],
    debate: [
      { claim: 'Kitobni o‘qishdan oldin filmini ko‘rish mumkin.', pro: 'Film qiziqish uyg‘otadi.', con: 'Film tasavvurni cheklaydi, kitob zavqini kamaytiradi.' },
    ],
    creative: [
      { task: 'Sevimli kitobingizni 3 ta emoji bilan ifodalang — sinf topsin!', time: 60 },
      { task: 'Kitobingiz uchun 5 so‘zli reklama shiori o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 17. 1-CHSB ===================== */
  {
    id: 'ad9-chsb-1',
    source: 'I chorak • 17-dars • 1-CHSB (40 ball)',
    title: '1-CHSB. Chorak bo‘yicha summativ baholash',
    short: 'I chorak asarlari bo‘yicha takrorlash, ish tuzilmasi va tayyorgarlik o‘yinlari',
    theme: { emoji: '🏁', grad: 'from-gray-900 via-indigo-800 to-sky-600', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'Chorak yakuni — 40 ball',
        emoji: '🏁',
        text: 'Bugun I chorak davomida o‘rganilgan barcha asarlar bo‘yicha bilimingizni sinaymiz. Avval tez takrorlash, so‘ng yozma ish.',
        facts: [
          { n: '40', l: 'ball — maksimal' },
          { n: '7', l: 'asar va muallif' },
          { n: '2', l: 'nazariy mavzu' },
        ],
      },
      {
        title: 'Chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🖋️', t: 'Cho‘lpon. «Adabiyot nadur?»', d: 'Adabiyot yashasa — millat yashar.' },
          { e: '🏹', t: '«Alpomish» dostoni', d: 'Milliy qadriyatlar qomusi; Barchin, Qorajon, Boychibor.' },
          { e: '🌙', t: 'Usmon Azim she’rlari', d: 'Xayrlashuv, Baxshiyona, Karvon ko‘rdim, Tong titraydi.' },
          { e: '🎼', t: 'She’riy nutq', d: 'Ritm, bo‘g‘in, turoq, misra, band, qofiya, radif.' },
          { e: '🌳', t: 'Asqad Muxtor. «Chinor»', d: 'Ochil buva, Azimjon, Akbarali qissasi.' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: 'Barchinning to‘rt sharti?', a: 'Poyga, yoy tortish, merganlik (tanga urish), kurash.' },
          { q: '«Bolamga “Vatan”, de ilk bora» — kimning she’ri?', a: 'Usmon Azim, «Alpomish va Barchinoy xayrlashuvi».' },
          { q: 'Barmoq tizimida asosiy mezon?', a: 'Bo‘g‘inlar soni va ularning misralarda tengligi.' },
          { q: 'Akbarali qissasining epigrafi?', a: '«Eng dahshatli yirtqich — qo‘rquv» (Nasriddin Afandi).' },
          { q: '«Chinor» romanining tuzilishi?', a: '5 hikoyat, 5 rivoyat, 5 qissa.' },
          { q: 'Elbek baxshining nasihatidagi takror?', a: '«Chidagin, bolam».' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 10 ta savol (har biri 1 ball)', '10'],
            ['2', 'Moslashtirish: asar — muallif — qahramon', '5'],
            ['3', 'Nazariy topshiriq: misrani turoqlarga ajratish, qofiya/radif topish', '10'],
            ['4', 'Qisqa javob: 3 ta savolga 2–3 gapdan', '9'],
            ['5', 'Ijodiy: bir qahramonga munosabat (5–6 gap)', '6'],
          ],
        },
      },
      {
        title: 'Muvaffaqiyat sirlari',
        emoji: '🔑',
        cards: [
          { e: '👀', t: 'Diqqat bilan o‘qing', d: 'Savolni oxirigacha o‘qing, kalit so‘zni belgilang.' },
          { e: '⏰', t: 'Vaqtni taqsimlang', d: 'Qiyin savolga osilib qolmang — oxirida qayting.' },
          { e: '📚', t: 'Dalil keltiring', d: 'Qisqa javobda ham asardan misol yozing.' },
          { e: '✅', t: 'Tekshiring', d: 'Oxirgi 3 daqiqani imlo va javoblarni tekshirishga qoldiring.' },
        ],
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling va vaqt boshlandi! Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Cho‘lpon', '«Adabiyot nadur?»'],
      ['Fozil Yo‘ldosh o‘g‘li', '«Alpomish» varianti'],
      ['Usmon Azim', '«Karvon ko‘rdim...»'],
      ['Asqad Muxtor', '«Chinor»'],
      ['Bektemir', 'transformatorni o‘chirgan'],
      ['Elomon', 'Elbek baxshining shogirdi'],
      ['Turoq', 'barmoqdagi bo‘g‘inlar guruhi'],
      ['Qorajon', 'qalmoqdan chiqqan do‘st'],
    ],
    quiz: [
      { q: '«Adabiyot yashasa — millat yashar» kimning fikri?', options: ['Cho‘lpon', 'Oybek', 'Usmon Azim', 'Asqad Muxtor'], answer: 0 },
      { q: 'Alpomishning tulpori:', options: ['Boychibor', 'Ko‘kdo‘nan', 'G‘irot', 'Duldul'], answer: 0 },
      { q: 'Barchinning xatini Alpomishga kim beradi?', options: ['Qaldirg‘ochoyim', 'Boybo‘ri', 'Qultoy', 'Qorajon'], answer: 0 },
      { q: '«Karvon ko‘rdim...»dagi qahramon qizning ismi:', options: ['Oytuman', 'Barchin', 'Shirin', 'Komila'], answer: 0 },
      { q: 'Halqasimon kompozitsiya qaysi she’rda?', options: ['«Tong titraydi...»', '«Karvon ko‘rdim...»', '«Baxshiyona»', '«Xayrlashuv»'], answer: 0 },
      { q: 'Aruzdagi ritmik bo‘lak:', options: ['rukn', 'turoq', 'band', 'misra'], answer: 0 },
      { q: 'Ochil buva necha yoshda?', options: ['93', '70', '110', '80'], answer: 0 },
      { q: 'Shodasoy posyolkasining yangi nomi:', options: ['Akbarobod', 'Chinorobod', 'Konobod', 'Bektemirobod'], answer: 0 },
      { q: '«Odam deb o‘lgan odam — doim tirik» kimning so‘zi?', options: ['Ochil buva', 'Akbarali', 'Azimjon', 'Bektemir'], answer: 0 },
      { q: 'Usmon Azim qayerda tug‘ilgan?', options: ['Boysunda', 'Farg‘onada', 'Toshkentda', 'Andijonda'], answer: 0 },
    ],
    sort: {
      categories: ['«Alpomish» dostoni', '«Chinor» romani'],
      items: [
        { text: 'Barchin', cat: 0 }, { text: 'Ochil buva', cat: 1 },
        { text: 'Qorajon', cat: 0 }, { text: 'Azimjon', cat: 1 },
        { text: 'Boychibor', cat: 0 }, { text: 'Bektemir', cat: 1 },
        { text: 'Ko‘kaldosh', cat: 0 }, { text: 'Akbarobod', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Chorakdagi asarlar tartibi',
        items: ['«Adabiyot nadur?»', '«Alpomish»', '«Baxshiyona»', '«Karvon ko‘rdim...»', '«Tong titraydi...»', '«Chinor»', '«Akbarali qissasi»'],
      },
    ],
    qa: [
      { q: 'Barchin qanday qiz? Ikki fazilatini ayting.', a: 'Vafodor, jasur, dono, mehribon.' },
      { q: '«Karvon ko‘rdim...»da naqarot qanday vazifa bajaradi?', a: 'Oshiqning kechirimli qalbini kuchaytiradi, qo‘shiq ohangini beradi.' },
      { q: 'Akbaralining fojiasi nimadan boshlandi?', a: 'Bir zumlik qo‘rquvdan va haqiqatni yashirishdan.' },
      { q: 'Ritm nima?', a: 'Hodisalarning muayyan vaqtda takrorlanishi; she’riy nutqning bosh alomati.' },
    ],
    odd: [
      { items: ['Barchin', 'Qaldirg‘och', 'Oytuman', 'Ochil buva'], answer: 3, why: 'Ochil buva — erkak qahramon, qolganlari ayol obrazlar.' },
      { items: ['Cho‘lpon', 'Usmon Azim', 'Asqad Muxtor', 'Ko‘kaldosh'], answer: 3, why: 'Ko‘kaldosh — qahramon, qolganlari mualliflar.' },
    ],
    debate: [
      { claim: 'Chorakdagi eng kuchli qahramon — Bektemir.', pro: 'U o‘z jonini berib yuzlab odamni qutqardi.', con: 'Barchin va Qorajon ham jasorat ko‘rsatdi, ular hayotda g‘olib bo‘ldi.' },
    ],
    creative: [
      { task: 'Chorakdagi asarlardan biriga 5 so‘zli «reklama» o‘ylab toping.', time: 60 },
    ],
  },

  /* ===================== 18. CHSB tahlili ===================== */
  {
    id: 'ad9-chsb-tahlil',
    source: 'I chorak • 18-dars • CHSB tahlili',
    title: 'CHSB tahlili: xatolar ustida ishlash',
    short: 'Ko‘p uchragan xatolar, ularni tuzatish usullari, o‘z-o‘zini baholash va qayta mashq',
    theme: { emoji: '🔍', grad: 'from-teal-700 via-emerald-600 to-lime-500', border: 'border-emerald-200', tag: 'Tahlil • Xatolar ustida ishlash' },
    lesson: [
      {
        title: 'Xato — o‘sish nuqtasi',
        emoji: '🌱',
        quote: { text: 'Xato qilmaydigan odam — hech narsa qilmaydigan odam', by: 'Xalq hikmati' },
        text: 'Bugun natijalarni ko‘rib chiqamiz. Maqsad — kim yutqazganini emas, qanday qilib yanada yaxshiroq bo‘lishni topish.',
      },
      {
        title: 'Natijalar xaritasi',
        emoji: '📊',
        text: 'Ustoz sinf natijalarini shu jadvalga to‘ldiradi:',
        table: {
          head: ['Qism', 'Eng yaxshi bajarildi', 'Eng ko‘p xato'],
          rows: [
            ['Test', '…', '…'],
            ['Moslashtirish', '…', '…'],
            ['Nazariy topshiriq', '…', '…'],
            ['Qisqa javob', '…', '…'],
            ['Ijodiy qism', '…', '…'],
          ],
        },
        note: 'Maslahat: «Natijalar» bo‘limidagi sinf statistikasidan foydalaning.',
      },
      {
        title: 'Ko‘p uchraydigan xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Qahramonlarni chalkashtirish', d: 'Qorajon va Ko‘kaldosh, Elbek va Elomon, Azimjon va Akbarali.' },
          { e: '📏', t: 'Turoqqa noto‘g‘ri ajratish', d: 'Bo‘g‘inni so‘z bilan aralashtirish; pauzani hisobga olmaslik.' },
          { e: '🔁', t: 'Qofiya va radifni adashtirish', d: 'Radif — qofiyadan keyin takrorlanadigan so‘z!' },
          { e: '📚', t: 'Dalilsiz javob', d: '«Menga yoqdi» — lekin nega? Asardan misol yo‘q.' },
          { e: '✍️', t: 'Imlo', d: 'O‘, g‘ harflari, tutuq belgisi (’), qo‘shtirnoq.' },
        ],
      },
      {
        title: 'Qanday tuzatamiz?',
        emoji: '🛠️',
        steps: [
          { e: '1', t: 'Xatoni toping', d: 'Ish varaqangizdagi har bir xatoni doiraga oling.' },
          { e: '2', t: 'Sababini aniqlang', d: 'Bilmadimmi? Shoshildimmi? Savolni noto‘g‘ri tushundimmi?' },
          { e: '3', t: 'To‘g‘ri javobni yozing', d: 'Darslikdan topib, yoniga to‘g‘ri variantni yozing.' },
          { e: '4', t: 'Qoida chiqaring', d: '«Keyingi safar ... qilaman» deb bir gap yozing.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Daftaringizda «Xatolar ustida ishlash» sahifasini oching va 4 qadamni bajaring.', sec: 600 },
      },
      {
        title: 'Qayta mashq: turoq va qofiya',
        emoji: '🎼',
        poem: {
          lines: ['Oytuman yor / ketib borar / karvon bilan,', 'Og‘rinma, dil, / mard qoladi / armon bilan.'],
          author: 'Usmon Azim',
        },
        reveal: [
          { q: 'Turoqlar tartibi?', a: '4 + 4 + 4 = 12 bo‘g‘in.' },
          { q: 'Qofiya?', a: 'karvon — armon' },
          { q: 'Radif?', a: 'bilan' },
        ],
      },
      {
        title: 'O‘zimni baholayman',
        emoji: '🪞',
        vs: {
          q: 'Natijangiz kutganingizdek bo‘ldimi?',
          a: { t: '😊 Ha', pts: ['Qaysi tayyorgarlik usulim ish berdi?', 'Uni keyingi chorakda ham davom ettiraman'] },
          b: { t: '🤔 Yo‘q', pts: ['Qaysi mavzuni qayta o‘qishim kerak?', 'Kimdan yordam so‘rayman?'] },
        },
        mission: { t: 'Maqsad', d: 'II chorak uchun bitta aniq maqsad yozing: «Men ... ni yaxshilayman, buning uchun ... qilaman».', sec: 120 },
      },
    ],
    pairs: [
      ['Qorajon', 'Alpomishning do‘sti'],
      ['Ko‘kaldosh', 'alplarning eng zo‘ri'],
      ['Elbek', 'ustoz baxshi'],
      ['Elomon', 'shogird'],
      ['Azimjon', 'chet eldan kelgan nevara'],
      ['Akbarali', 'qo‘rquv qurboni'],
      ['Radif', 'qofiyadan keyingi takror'],
      ['Turoq', 'bo‘g‘inlar guruhi'],
    ],
    quiz: [
      { q: '«karvon bilan / armon bilan» — «bilan» nima?', options: ['radif', 'qofiya', 'turoq', 'naqarot'], answer: 0 },
      { q: '«Oytuman yor / ketib borar / karvon bilan» — necha bo‘g‘in?', options: ['12', '10', '8', '14'], answer: 0 },
      { q: 'Alpomish bilan do‘st tutingan qalmoq alpi:', options: ['Qorajon', 'Ko‘kaldosh', 'Ko‘kaman', 'Toychixon'], answer: 0 },
      { q: 'Ustoz baxshining ismi:', options: ['Elbek', 'Elomon', 'Ochil', 'Yartiboy'], answer: 0 },
      { q: 'Xatolar ustida ishlashning birinchi qadami:', options: ['xatoni topish', 'qoidani yodlash', 'ishni yashirish', 'qayta yozish'], answer: 0 },
      { q: '«O‘», «g‘» harflarida qaysi belgi ishlatiladi?', options: ['‘ (o‘ng tomonga ochilgan)', '’ (tutuq belgisi)', '" (qo‘shtirnoq)', '- (chiziqcha)'], answer: 0 },
    ],
    sort: {
      categories: ['Qofiya misollari', 'Radif misollari'],
      items: [
        { text: 'karvon — armon', cat: 0 }, { text: '…bilan …bilan', cat: 1 },
        { text: 'sarbon — karvon', cat: 0 }, { text: '…ayrilma, yor', cat: 1 },
        { text: 'oyim — doyim', cat: 0 }, { text: '…deb aytdim', cat: 1 },
      ],
    },
    qa: [
      { q: 'Siz eng ko‘p qaysi qismda xato qildingiz va nega?', a: 'Erkin javob — sababini aniq ayting.' },
      { q: 'Qahramonlarni chalkashtirmaslik uchun nima qilish kerak?', a: 'Har bir asar bo‘yicha qahramonlar jadvalini tuzish, qisqa tavsif yozish.' },
      { q: 'Qisqa javobni qanday qilib to‘liq qilish mumkin?', a: 'Fikr + asardan dalil + xulosa.' },
    ],
    odd: [
      { items: ['xatoni topish', 'sababini aniqlash', 'to‘g‘rilash', 'yashirish'], answer: 3, why: 'Xatoni yashirish — o‘sishga to‘siq.' },
    ],
    debate: [
      { claim: 'Baho — bilimning yagona o‘lchovi.', pro: 'Baho aniq va adolatli.', con: 'Baho bir kunlik natija; o‘sish, harakat va qiziqish ham muhim.' },
    ],
    creative: [
      { task: '«Xatoga xat»: o‘z xatongizga 2 gapli hazil xat yozing — u sizga nimani o‘rgatdi?', time: 90 },
    ],
  },

  /* ===================== 19. Oybek — Uzoqdan turib ===================== */
  {
    id: 'ad9-oybek-uzoqdan',
    source: 'II chorak • 19-dars • 68–71-betlar',
    title: 'Oybek. «Uzoqdan turib...» she’ri',
    short: 'Shoir, nosir, dramaturg va olim; Zarifaga yo‘llangan she’riy maktub',
    theme: { emoji: '💌', grad: 'from-sky-700 via-blue-600 to-indigo-500', border: 'border-sky-200', tag: 'Ishqiy lirika • 1928' },
    lesson: [
      {
        title: 'Uch turda ham usta',
        video: AD9_MEDIA.oybekMuzey,
        emoji: '🏆',
        facts: [
          { n: '1905', l: '10-yanvar, Toshkent, Gavkush mahallasi — bo‘zchi oilasi' },
          { n: '1943', l: 'Fanlar akademiyasi akademigi' },
          { n: '17', l: 'yil og‘ir xastalik bilan kurashib ijod qildi' },
          { n: '1968', l: '1-iyulda vafot etgan' },
        ],
        text: 'Muso Toshmuhammad o‘g‘li Oybek nazm, nasr va dramaning uchalasida ham mohir ijodkor. Adabiyotimiz tarixida bunday adiblar barmoq bilan sanarli.',
      },
      {
        title: 'Oybekning ijod javoni',
        emoji: '📚',
        cards: [
          { e: '🎵', t: 'She’riy to‘plamlar', d: '«Tuyg‘ular», «Ko‘ngil naylari», «Mash’ala», «Quyosh qo‘shig‘i»' },
          { e: '📜', t: 'Dostonlar', d: '«Dilbar — davr qizi», «Guli va Navoiy», «Mashrab», «Haqgo‘ylar»' },
          { e: '📘', t: 'Romanlar', d: '«Qutlug‘ qon», «Navoiy», «Ulug‘ yo‘l», «Quyosh qoraymas»' },
          { e: '🧒', t: 'Qissalar', d: '«Bolalik xotiralarim», «Bola Alisher», «Nur qidirib»' },
          { e: '🌐', t: 'Tarjimalar', d: 'Pushkinning «Yevgeniy Onegin»i, Lermontovning «Maskarad»i' },
          { e: '📰', t: 'Jurnal', d: '«O‘zbek tili va adabiyoti» jurnaliga asos solgan' },
        ],
      },
      {
        title: 'So‘l qo‘l bilan yozilgan asarlar',
        emoji: '✋',
        text: '1951-yildan og‘ir xastalik tufayli Oybekning o‘ng qo‘li to‘liq ishlamay qoldi. U chap qo‘li bilan yozishga urindi, keyin turmush o‘rtog‘i Zarifa Saidnosirova uning aytganlarini yozib bordi.',
        quote: { text: 'Miyamda hammasi tayyor, taxtlangan, tezroq aytib bersam', by: 'Oybek (Zarifa Saidnosirova xotirasidan)' },
        reveal: [{ q: 'Oybek nega xastaligida ham ijoddan to‘xtamadi?', a: 'Ijod uning hayoti, nafasi edi. Yonida esa uni qo‘llagan sadoqatli yori bor edi.' }],
      },
      {
        title: 'Uch yo‘nalishli lirika',
        emoji: '🧭',
        cards: [
          { e: '💞', t: 'Ishqiy lirika', d: 'Yagona ayolga — Zarifa Saidnosirovaga bag‘ishlangan.' },
          { e: '🏔️', t: 'Tabiat lirikasi', d: '1936-yili Chimyon bag‘rida bir necha oy yashagani ilhom bergan.' },
          { e: '🎖️', t: 'Harbiy lirika', d: '1942–1943-yillarda frontdagi hayotining in’ikosi.' },
        ],
      },
      {
        title: '«Uzoqdan turib...» (1928)',
        emoji: '💌',
        text: 'Bu she’r aslida Oybekning Zarifaga yo‘llagan sog‘inchli maktubi edi.',
        poem: {
          lines: [
            'Ko‘zlari cho‘lpondek nozli sevgilim,',
            'Ko‘zingga bir boqib, men sevdim seni!',
            'Xayoling eslarkan qonaydi dilim,',
            'Yolboray, go‘zalim, unutma meni!',
          ],
          author: 'Oybek, 1928',
        },
        reveal: [{ q: '«Ko‘zlari cho‘lpondek» tashbehini izohlang', a: 'Cho‘lpon — tong yulduzi. Yorning ko‘zlari yulduzdek charaqlaydi, nur sochadi, uzoqdan ham ko‘rinib turadi.' }],
      },
      {
        title: 'Timsollar tili',
        emoji: '🌊',
        reveal: [
          { q: '🌊 «Daryolar singari ko‘nglim jo‘shgindir»', a: 'Oshiqning tuyg‘ulari to‘lqinli, kuchli, to‘xtovsiz.' },
          { q: '🧵 «Bir tola soching-la bog‘lanib qoldi»', a: 'Mubolag‘a va nozik tasvir: ulkan daryodek ko‘ngil bir tola sochga bog‘lanib qolgan!' },
          { q: '🔥 «Ayriliq siynamga yong‘inlar soldi»', a: 'Hijron azobi — olovdek kuydiradi.' },
          { q: '🏖️ «Seni erkalaydi dengiz, qirg‘oqlar»', a: 'Yor uzoqda, dengiz bo‘yida — she’r O‘zbekistondan tashqarida yozilgani shundan bilinadi.' },
        ],
      },
      {
        title: 'Badiiy san’atlar ovi',
        emoji: '🔎',
        text: 'Zarifa Saidnosirova bu she’rni «buloq suvlaridek musaffo qalb» deb ataydi. She’rdan quyidagi san’atlarga misol toping:',
        cards: [
          { e: '🔍', t: 'Tashbeh (o‘xshatish)', d: '«ko‘zlari cho‘lpondek», «daryolar singari»' },
          { e: '🎈', t: 'Mubolag‘a', d: '«ayriliq siynamga yong‘inlar soldi»' },
          { e: '⚖️', t: 'Tazod (qarama-qarshilik)', d: '«vasl — go‘zal kun» va «ayriliq — yong‘in»' },
          { e: '🔁', t: 'Takror', d: 'Birinchi misra she’r oxirida qaytadi' },
        ],
        mission: { t: 'Javob xati', d: 'Zarifa nomidan Oybekka 3 gapli javob maktubi yozing.', sec: 180 },
      },
    ],
    pairs: [
      ['Oybek', 'Muso Toshmuhammad o‘g‘li'],
      ['Zarifa Saidnosirova', 'Oybekning turmush o‘rtog‘i'],
      ['1928', '«Uzoqdan turib...» yozilgan yil'],
      ['Cho‘lpon (yulduz)', 'tong yulduzi'],
      ['«Qutlug‘ qon»', 'Oybek romani'],
      ['«Oybegim mening»', 'Zarifa Saidnosirovaning kitobi'],
      ['Chimyon', 'tabiat lirikasiga ilhom bergan joy'],
    ],
    quiz: [
      { q: 'Oybek qayerda tug‘ilgan?', options: ['Toshkentda', 'Samarqandda', 'Farg‘onada', 'Buxoroda'], answer: 0 },
      { q: '«Uzoqdan turib...» kimga bag‘ishlangan?', options: ['Zarifa Saidnosirovaga', 'onasiga', 'Vatanga', 'do‘stiga'], answer: 0 },
      { q: 'Oybek qaysi yili akademik bo‘lgan?', options: ['1943', '1928', '1951', '1968'], answer: 0 },
      { q: 'Xastaligida Oybek qanday yozgan?', options: ['so‘l qo‘l bilan va Zarifaga aytib', 'umuman yozmagan', 'mashinkada', 'shogirdlari orqali'], answer: 0 },
      { q: '«Ko‘zlari cho‘lpondek» — qaysi san’at?', options: ['tashbeh', 'tazod', 'radif', 'tajnis'], answer: 0 },
      { q: 'Oybek qaysi jurnalga asos solgan?', options: ['«O‘zbek tili va adabiyoti»', '«Sharq yulduzi»', '«Gulxan»', '«Yoshlik»'], answer: 0 },
      { q: 'Oybek qaysi rus asarini tarjima qilgan?', options: ['«Yevgeniy Onegin»', '«Urush va tinchlik»', '«Jinoyat va jazo»', '«Ona»'], answer: 0 },
    ],
    sort: {
      categories: ['Oybek she’riyati', 'Oybek nasri'],
      items: [
        { text: '«Tuyg‘ular»', cat: 0 }, { text: '«Qutlug‘ qon»', cat: 1 },
        { text: '«Ko‘ngil naylari»', cat: 0 }, { text: '«Navoiy» romani', cat: 1 },
        { text: '«Na’matak»', cat: 0 }, { text: '«Bolalik xotiralarim»', cat: 1 },
        { text: '«Mash’ala»', cat: 0 }, { text: '«Ulug‘ yo‘l»', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Oybek hayoti',
        items: ['1905 — Toshkentda tug‘ildi', '1928 — «Uzoqdan turib...»', '1936 — Chimyonda yashadi', '1942–1943 — frontda', '1943 — akademik', '1951 — og‘ir xastalik', '1968 — vafot etdi'],
      },
    ],
    qa: [
      { q: 'Yorning ko‘ziga bir boqib sevib qolish tabiiy hodisami?', a: 'Erkin javob: she’rda bu kuchli, sof tuyg‘uning ifodasi.' },
      { q: 'Oshiqning «unutma meni» o‘tinchi zamirida nima bor?', a: 'Ayriliqdan qo‘rquv, sadoqat, sog‘inch.' },
      { q: 'She’rning qaysi bandi O‘zbekistondan tashqarida yozilganini ko‘rsatadi?', a: 'Uchinchi band — «Seni erkalaydi dengiz, qirg‘oqlar».' },
      { q: 'Zarifa Saidnosirova kim edi?', a: 'Kimyo fanlari nomzodi, professor, shoira; «Oybegim mening» kitobi muallifi.' },
    ],
    odd: [
      { items: ['«Qutlug‘ qon»', '«Navoiy»', '«Ulug‘ yo‘l»', '«Chinor»'], answer: 3, why: '«Chinor» — Asqad Muxtor romani.' },
      { items: ['ishqiy', 'tabiat', 'harbiy', 'hajviy'], answer: 3, why: 'Oybek lirikasi uch yo‘nalishda: ishqiy, tabiat, harbiy.' },
    ],
    debate: [
      { claim: 'Buyuk ijodkor ortida doim sadoqatli inson turadi.', pro: 'Zarifa Saidnosirova Oybekning qo‘li bo‘ldi.', con: 'Iste’dod va mehnat ham hal qiluvchi.' },
    ],
    creative: [
      { task: '«Ko‘zlari ...dek» qolipida o‘z tashbehingizni toping.', time: 60 },
      { task: 'Oybek uy-muzeyiga borganingizda qaysi buyumni birinchi ko‘rmoqchi bo‘lardingiz? Nega?', time: 60 },
    ],
  },

  /* ===================== 20. Oybek — Na’matak ===================== */
  {
    id: 'ad9-oybek-namatak',
    source: 'II chorak • 20-dars • 71–72-betlar',
    title: 'Oybek. «Na’matak» she’ri',
    short: 'Qoya labida raqs etgan bir tup na’matak: go‘zallik, bardosh va hayotsevarlik ramzi',
    theme: { emoji: '🌸', grad: 'from-pink-500 via-rose-400 to-sky-500', border: 'border-pink-200', tag: 'Tabiat lirikasi • 1936' },
    lesson: [
      {
        title: 'Chimyon, 1936-yil',
        emoji: '🏔️',
        text: 'Oybek Chimyon tog‘lari bag‘rida bir necha oy yashaydi. Shu yerda u o‘zbek she’riyatining eng nafis durdonalaridan biri — «Na’matak»ni yozadi.',
        reveal: [{ q: 'Na’matak qanday o‘simlik?', a: 'Tog‘larda o‘sadigan yovvoyi atirgul (itburun). Oq yoki pushti gul ochadi, keyin qizil mevasi pishadi.' }],
      },
      {
        title: 'She’rdan bir band',
        emoji: '🌸',
        poem: {
          lines: [
            'Nafis chayqaladi bir tup na’matak',
            'Yuksakda, shamolning belanchagida,',
            'Quyoshga ko‘tarib bir savat oq gul,',
            'Viqor-la o‘shshaygan qoya labida...',
          ],
          author: 'Oybek, «Na’matak», 1936',
        },
        reveal: [{ q: '«Shamolning belanchagi» tashbehini izohlang', a: 'Shamol na’matakni belanchakdek tebratadi — tabiat uni ona kabi allalaydi, gul esa quvnoq bola kabi tebranadi.' }],
      },
      {
        title: 'Kontrast: nafis va vahshiy',
        emoji: '⚖️',
        vs: {
          q: 'She’rdagi ikki olam',
          a: { t: '🌸 Na’matak', pts: ['nafis', 'mayin raqs', 'yorqin tabassum', 'nozik salom'] },
          b: { t: '🪨 Qoya', pts: ['viqor-la o‘shshaygan', 'vahshiy toshlar', 'yuksak, sovuq'] },
        },
        reveal: [{ q: 'Shoir qoyadan minnatdormi yoki norozi?', a: 'Minnatdor: oxirgi bandda gulni «vahshiy qoyalarning ajib ijodi» deydi — qattiq tosh ham go‘zallik tug‘dira oladi.' }],
      },
      {
        title: 'Ramzlarni yeching',
        emoji: '🗝️',
        reveal: [
          { q: '☀️ Quyoshga tutilgan bir savat oq gul', a: 'Hayotga, nurga, yaratuvchiga minnatdorlik va sovg‘a.' },
          { q: '❄️ «Poyida yig‘laydi kumush qor yum-yum»', a: 'Erta bahor — qor erimoqda. Qor go‘zallikka hayrat yoki qish ketayotganidan yig‘laydi. Shoir bahorda yashagani shundan bilinadi.' },
          { q: '🧕 Na’matak — o‘zbek kelinchagi', a: 'Boshida «bir savat oq yulduz-chechak», nozik va ma’sum salomlari bilan — kelinchakdek uyatchan va go‘zal.' },
          { q: '🪨 Qoya labidagi gul', a: 'Eng og‘ir sharoitda ham yashash, gullash va quvonish mumkin — bardosh ramzi.' },
        ],
      },
      {
        title: 'Takror — she’rning yuragi',
        emoji: '🔁',
        text: '«Nafis chayqaladi bir tup na’matak» misrasi she’rda bir necha bor qaytadi. «Quyoshga ... bir savat oq gul» ham takrorlanadi.',
        cards: [
          { e: '🎵', t: 'Musiqiylik', d: 'Takror she’rni qo‘shiqdek yangratadi.' },
          { e: '🌬️', t: 'Harakat', d: 'Gulning to‘xtovsiz tebranishini his qildiradi.' },
          { e: '🎯', t: 'Ta’kid', d: 'Asosiy obraz — na’matak — markazda turadi.' },
        ],
      },
      {
        title: 'Obrazlar jadvali',
        emoji: '📋',
        table: {
          head: ['Obraz', 'Sifatlash yoki fe’l'],
          rows: [
            ['Na’matak', 'nafis chayqaladi, raqs etar, xursand'],
            ['Qoya', 'viqor-la o‘shshaygan, vahshiy'],
            ['Shamol', 'belanchak, injularin separ'],
            ['Qor', 'kumush, yig‘laydi yum-yum'],
            ['Tog‘ havosi', 'feruza'],
          ],
        },
      },
      {
        title: 'Rasm va she’r',
        emoji: '🎨',
        text: 'Darslikdagi rassom Aziza Mamatovaning «Talqin» asariga qarang. Rasm va she’r o‘rtasida qanday uyg‘unlik sezdingiz?',
        mission: { t: 'Doskada chizamiz', d: '«Doska» tugmasini bosing: bir o‘quvchi qoya va na’matakni chizsin, sinf esa har bir detalga she’rdan misra topsin.', sec: 300 },
      },
    ],
    pairs: [
      ['Na’matak', 'tog‘ atirguli'],
      ['Chimyon', 'she’r yozilgan joy'],
      ['1936', '«Na’matak» yozilgan yil'],
      ['Shamolning belanchagi', 'tashbeh'],
      ['Vahshiy qoya', 'na’matakning «ijodkori»'],
      ['Kumush qor', 'poyida yig‘laydi'],
      ['Feruza', 'havorang qimmatbaho tosh'],
    ],
    quiz: [
      { q: '«Na’matak» qaysi yili yozilgan?', options: ['1936', '1928', '1944', '1963'], answer: 0 },
      { q: 'Na’matak qayerda o‘sgan?', options: ['qoya labida', 'bog‘da', 'daryo bo‘yida', 'cho‘lda'], answer: 0 },
      { q: 'Na’matak quyoshga nimani tutadi?', options: ['bir savat oq gul', 'qizil meva', 'yashil barg', 'oltin toj'], answer: 0 },
      { q: 'Na’matak poyida nima yig‘laydi?', options: ['kumush qor', 'shamol', 'qush', 'buloq'], answer: 0 },
      { q: 'She’rda qaysi misra ko‘p takrorlanadi?', options: ['«Nafis chayqaladi bir tup na’matak»', '«Vahshiy qoyalarning ajib ijodi»', '«Tog‘lar havosining feruzasidan»', '«Nozik salomlari naqadar ma’sum»'], answer: 0 },
      { q: 'Shoir qaysi faslda Chimyonda bo‘lgani she’rdan bilinadi?', options: ['erta bahorda', 'kuzda', 'yozda', 'qishning boshida'], answer: 0 },
      { q: '«Na’matak» Oybek lirikasining qaysi yo‘nalishiga kiradi?', options: ['tabiat lirikasi', 'harbiy lirika', 'hajviy she’r', 'ishqiy lirika'], answer: 0 },
    ],
    sort: {
      categories: ['Na’matakka oid', 'Qoyaga oid'],
      items: [
        { text: 'nafis', cat: 0 }, { text: 'vahshiy', cat: 1 },
        { text: 'mayin raqs', cat: 0 }, { text: 'viqor-la o‘shshaygan', cat: 1 },
        { text: 'yorqin tabassum', cat: 0 }, { text: 'tosh', cat: 1 },
        { text: 'ma’sum salom', cat: 0 }, { text: 'yuksak lab', cat: 1 },
      ],
    },
    qa: [
      { q: 'She’r sizda qanday his uyg‘otdi?', a: 'Erkin javob: yengillik, hayrat, quvonch, nafosat.' },
      { q: 'Nega shoir qoyani avval «viqorli», keyin «vahshiy» deydi?', a: 'Qoyaning qattiqligi va ulug‘vorligini ko‘rsatib, gulning nafosatini yanada bo‘rttiradi.' },
      { q: 'Na’matak obrazi inson hayotiga qanday tatbiq etiladi?', a: 'Og‘ir sharoitda ham go‘zal, quvnoq va saxiy bo‘lib qolish mumkin.' },
    ],
    odd: [
      { items: ['na’matak', 'qoya', 'shamol', 'dengiz'], answer: 3, why: '«Na’matak»da dengiz yo‘q — u «Uzoqdan turib...»da.' },
      { items: ['tashbeh', 'takror', 'sifatlash', 'saj'], answer: 3, why: 'Saj — nasrdagi qofiya, she’rda ishlatilmagan.' },
    ],
    debate: [
      { claim: 'Go‘zallik faqat qulay sharoitda yashnaydi.', pro: 'Bog‘dagi gul parvarish bilan chiroyli.', con: 'Na’matak qoya labida ham gullaydi — haqiqiy go‘zallik bardoshdan tug‘iladi.' },
    ],
    creative: [
      { task: 'O‘zingizni bir o‘simlikka o‘xshating va 2 misrada tasvirlang.', time: 90 },
      { task: 'Na’matak qoyaga nima der edi? Bir jumla.', time: 60 },
    ],
  },
];

const ADABIYOT_9_P3 = [
  /* ===================== 21. Oybek — urush va ishq ===================== */
  {
    id: 'ad9-oybek-yigi-yor',
    source: 'II chorak • 21-dars • 72–74-betlar',
    title: 'Oybek. «Yig‘i kelmaydi sira», «Yor keldi...» she’rlari',
    short: 'Front lirikasi (1944) va keksalikdagi ishqiy kechinma (1963): ikki xil yurak holati',
    theme: { emoji: '🕊️', grad: 'from-zinc-800 via-slate-600 to-rose-500', border: 'border-rose-200', tag: 'Harbiy va ishqiy lirika' },
    lesson: [
      {
        title: 'Ikki she’r — ikki dunyo',
        emoji: '🔀',
        vs: {
          q: 'Taqqoslang',
          a: { t: '🎖️ «Yig‘i kelmaydi sira» (1944)', pts: ['Urush, kuygan uylar, qish quyuni', 'G‘azab, qotgan so‘z', 'Yuragida yig‘lagan Vatan'] },
          b: { t: '🌙 «Yor keldi...» (1963)', pts: ['Yorning tashrifi, bahor', 'Quvonch, keyin hijron', 'Vafo — haqiqatdek ezgu'] },
        },
      },
      {
        title: 'Frontdan bir sahifa',
        emoji: '🎖️',
        text: 'Oybek 1942-yil dekabridan 1943-yil martigacha frontda bo‘lgan. «Yig‘i kelmaydi sira...» — ana shu kunlarning badiiy in’ikosi.',
        poem: {
          lines: ['Yig‘i kelmaydi sira...', 'G‘azabdan qaqragan ko‘z.', 'Bu yo‘llarning yaxidek', 'Labimda qotibdi so‘z.'],
          author: 'Oybek, 1944',
        },
        reveal: [{ q: 'Nega shoirga yig‘i kelmaydi? Diydasi qattiqmi?', a: 'Yo‘q: dard shunchalik katta ki, ko‘z yoshi qurib, g‘azabga aylangan. Bu — «erkak yig‘lamaydi» emas, ko‘rgan dahshatlardan karaxt bo‘lgan qalb holati.' }],
      },
      {
        title: 'Urush manzarasi',
        emoji: '🔥',
        cards: [
          { e: '🏚️', t: 'Kuygan uylar', d: 'Bombalar vayron qilgan qishloqlar — uylarda endi faqat uvlar (boyqushlar) ovozi.' },
          { e: '🍞', t: 'G‘ishtdek non', d: 'Xaltadagi qotgan non — qorni och bo‘lsa ham, uni eslamaydi.' },
          { e: '❄️', t: 'Qish quyuni', d: 'Qoshu kipriklarni qirov bosgan — sovuq va tinimsiz bo‘ron.' },
          { e: '❤️', t: 'Yuragimda Vatanim', d: 'Ko‘z yig‘lamaydi, ammo yurakda Vatan yig‘laydi.' },
        ],
        reveal: [{ q: '«Tanho kezaman. Yig‘lar yuragimda Vatanim» — qanday hasrat bor?', a: 'Yolg‘izlik, sog‘inch va Vatan taqdiri uchun qayg‘u. Askar butun xalq dardini o‘z yuragida ko‘tarib yuribdi.' }],
      },
      {
        title: '«Yor keldi...» (1963)',
        emoji: '🌙',
        text: 'Yor kelganda atrofga hola — oy va quyosh atrofidagi nurli gardish — yoyiladi. Oshiq uni hujrasiga taklif qiladi, yor esa «yoz fasli supa so‘lim» deb supada o‘tiradi.',
        reveal: [
          { q: 'Hujraga kirmay, supada o‘tirishida qanday o‘zbekona fazilat bor?', a: 'Hayo, odob, iffat — ochiq joyda, hamma ko‘zi oldida suhbatlashish.' },
          { q: 'Shoir yorni nega gulga emas, bulbulga o‘xshatadi?', a: 'Mumtoz an’anada yor — gul, oshiq — bulbul. Oybek an’anani buzib, yorni «donishmand, so‘zga boy bulbul» deydi: u go‘zalligi bilan emas, aqli va so‘zi bilan ham maftun qiladi.' },
        ],
      },
      {
        title: 'Noan’anaviy portret',
        emoji: '🖼️',
        cards: [
          { e: '👁️', t: 'Ko‘zlar — nur', d: 'Yorug‘lik va hayot manbai.' },
          { e: '✒️', t: 'Qosh — qalam', d: 'Ingichka, nafis chiziq — ijod ramzi ham.' },
          { e: '🌑', t: 'Soch — bo‘yra, naq tun', d: 'Qalin va qop-qora — tun kabi sirli.' },
          { e: '💎', t: 'Mantiqda olmosday', d: 'Fikri o‘tkir, uslubi keskin — aqlli yor.' },
          { e: '📕', t: 'Pushkin jildi', d: 'Yor kitobxon: javondan Pushkinni olib ketadi.' },
        ],
      },
      {
        title: 'Hijron va vafo',
        emoji: '💔',
        quote: { text: 'Haqiqat singari ezgudir vafo', by: 'Oybek, «Yor keldi...»' },
        text: 'Yor «Xayr» deb zumda yo‘q bo‘ladi. Oshiq ortidan yuguradi, ammo faqat yellar quchog‘i qarshilaydi. U yig‘lamaydi — «ko‘z yoshi qalbdan oqadi».',
        reveal: [{ q: '«Ufqlarda rang ko‘p, qonlar undan ko‘p» — shoir nima demoqchi?', a: 'Shafaqning qizil ranglari ham yurak qonidan kam: hijron azobi tabiat ranglaridan ham ko‘proq «qon» to‘kadi.' }],
        mission: { t: 'Yod olish', d: 'Oybekning o‘rganilgan she’rlaridan birini ifodali yod oling. Sinfda kim eng ta’sirli o‘qiydi — ovoz beramiz!' },
      },
    ],
    pairs: [
      ['«Yig‘i kelmaydi sira»', '1944-yil, front lirikasi'],
      ['«Yor keldi...»', '1963-yil, ishqiy lirika'],
      ['Hola', 'oy va quyosh atrofidagi gardish'],
      ['Hujra', 'ham dars, ham yashash xonasi'],
      ['G‘ishtdek non', 'qotib qolgan non'],
      ['Uvlar', 'kuygan uylardagi boyqushlar'],
      ['Pushkin jildi', 'yor javondan olgan kitob'],
    ],
    quiz: [
      { q: '«Yig‘i kelmaydi sira» qaysi yili yozilgan?', options: ['1944', '1928', '1936', '1963'], answer: 0 },
      { q: 'Shoirning so‘zi labida nimadek qotgan?', options: ['yo‘llarning yaxidek', 'tosh kabi', 'muz kabi', 'temir kabi'], answer: 0 },
      { q: 'Shoir yuragida nima yig‘laydi?', options: ['Vatani', 'onasi', 'yori', 'do‘sti'], answer: 0 },
      { q: '«Hola» so‘zining ma’nosi:', options: ['oy va quyosh atrofidagi gardish', 'bulut', 'shamol', 'yulduz'], answer: 0 },
      { q: 'Yor qayerda o‘tirishni ma’qul ko‘radi?', options: ['supada', 'hujrada', 'bog‘da', 'ko‘chada'], answer: 0 },
      { q: 'Oybek yorni nimaga o‘xshatadi?', options: ['donishmand bulbulga', 'gulga', 'oyga', 'sarvga'], answer: 0 },
      { q: 'Yor javondan kimning kitobini oladi?', options: ['Pushkin', 'Navoiy', 'Lermontov', 'Cho‘lpon'], answer: 0 },
    ],
    sort: {
      categories: ['«Yig‘i kelmaydi sira»', '«Yor keldi...»'],
      items: [
        { text: 'kuygan uylar', cat: 0 }, { text: 'hola', cat: 1 },
        { text: 'g‘ishtdek non', cat: 0 }, { text: 'supa', cat: 1 },
        { text: 'qish quyuni', cat: 0 }, { text: 'Pushkin jildi', cat: 1 },
        { text: 'g‘azabdan qaqragan ko‘z', cat: 0 }, { text: 'bo‘sh kulba', cat: 1 },
      ],
    },
    qa: [
      { q: '«Yig‘i kelmaydi sira»da qaysi davr tasvirlangan?', a: 'Ikkinchi jahon urushi yillari.' },
      { q: '«Kuygan uylar» birikmasini izohlang.', a: 'Urushda yonib, vayron bo‘lgan, egasiz qolgan uylar.' },
      { q: '«Haqiqat singari ezgudir vafo» misrasini tushuntiring.', a: 'Vafo haqiqat kabi muqaddas, abadiy qadriyat.' },
      { q: 'Ikki she’rning umumiy jihati nima?', a: 'Ikkalasida ham yurak dardi ko‘z yoshi bilan emas, ichki kechinma bilan beriladi.' },
    ],
    odd: [
      { items: ['kuygan uylar', 'qish quyuni', 'g‘ishtdek non', 'hola'], answer: 3, why: 'Hola — «Yor keldi...»dan.' },
      { items: ['ko‘zlar — nur', 'qosh — qalam', 'soch — tun', 'yor — gul'], answer: 3, why: 'Oybek yorni gulga emas, bulbulga o‘xshatadi.' },
    ],
    debate: [
      { claim: 'Erkak kishi yig‘lamasligi kerak.', pro: 'Bu mardlik belgisi deb qaraladi.', con: 'Yig‘lash — inson tabiati; Oybek ham ko‘z yoshi «qalbdan oqadi» deydi.' },
    ],
    creative: [
      { task: 'Front askarining onasiga yozgan 3 gapli maktubini yozing.', time: 120 },
      { task: 'Yoringizni (yoki onangizni) noan’anaviy 3 ta o‘xshatish bilan tasvirlang.', time: 90 },
    ],
  },

  /* ===================== 22. Mirzo Ulug‘bek — ilm homiysi ===================== */
  {
    id: 'ad9-ulugbek-kirish',
    source: 'II chorak • 22-dars • 75–76-betlar',
    title: 'Odil Yoqubov. Mirzo Ulug‘bek — ilm-fan homiysi. Siyosiy vaziyat',
    short: 'Adib hayoti, Ulug‘bek rasadxonasi va «Ziji Ko‘ragoniy», Shohruxdan keyingi taxt kurashi',
    theme: { emoji: '🔭', grad: 'from-indigo-900 via-blue-800 to-cyan-600', border: 'border-cyan-200', tag: 'Tarixiy roman • Kirish' },
    lesson: [
      {
        title: 'Odil Yoqubov',
        emoji: '✍️',
        facts: [
          { n: '1926', l: 'Chimkent viloyati, Qarnoq qishlog‘ida tug‘ilgan' },
          { n: '1951', l: 'ilk asari — «Tengdoshlar» qissasi' },
          { n: '~90', l: 'tilga tarjima qilingan asarlari' },
          { n: '2009', l: 'vafot etgan' },
        ],
        text: 'Urushdan qaytgach, universitetni tugatgan. «Muqaddas», «Ikki muhabbat» qissalari, «Ulug‘bek xazinasi», «Ko‘hna dunyo» romanlari, «Muzaffar Temur» pyesasi muallifi.',
        quote: { text: 'Sening «Muqaddas»ing avvalroq chiqqanida sen mendan ham mashhur bo‘lib ketarding', by: 'Chingiz Aytmatov' },
      },
      {
        title: 'Mirzo Ulug‘bek (1394–1449)',
        emoji: '👑',
        cards: [
          { e: '👑', t: 'Hukmdor', d: 'Qariyb 40 yil Movarounnahrni boshqargan, Amir Temurning nabirasi.' },
          { e: '🔭', t: 'Astronom', d: 'Yulduzlar jadvalini tuzgan, falakiyot ilmining buyuk namoyandasi.' },
          { e: '📐', t: 'Matematik', d: 'Riyoziyot ilmiga katta hissa qo‘shgan.' },
          { e: '🏫', t: 'Ma’rifatparvar', d: 'Buxoro, Samarqand, G‘ijduvonda madrasalar qurdirgan.' },
        ],
      },
      {
        title: 'Ilm xazinasi raqamlarda',
        emoji: '📚',
        facts: [
          { n: '15 000+', l: 'noyob kitob — Ulug‘bek kutubxonasida' },
          { n: '3', l: 'shaharda madrasa: Buxoro, Samarqand, G‘ijduvon' },
          { n: '1', l: 'Ko‘hak tepaligidagi rasadxona — islom olamidagi eng yirik ilmiy markazlardan' },
        ],
        rule: '«Ziji jadidi Ko‘ragoniy» — Ulug‘bekning shogirdlari bilan tuzgan yangi astronomik jadvali. Uni Ali Qushchi Turkiyaga olib borib, keng tarqatgan.',
        ruleLabel: 'Asosiy asar',
      },
      {
        title: 'Taxt uchun kurash',
        emoji: '⚔️',
        steps: [
          { e: '🕯️', t: '1447-yil', d: 'Sulton Shohrux vafot etadi. Rasmiy voris tayinlanmagan.' },
          { e: '👑', t: 'Ulug‘bek — to‘ng‘ich o‘g‘il', d: 'An’anaga ko‘ra taxt unga o‘tishi kerak edi.' },
          { e: '🌀', t: 'Alouddavla', d: 'Taxtni Ulug‘bekning jiyani egallaydi, kurash boshlanadi.' },
          { e: '👵', t: 'Gavharshodbegim', d: 'Ulug‘bekning onasi mirzolar nizosida muhim rol o‘ynaydi.' },
          { e: '🗡️', t: 'Abdullatif', d: 'Ulug‘bekning o‘g‘li, mol-dunyoga o‘ch shahzoda otasiga qarshi bosh ko‘taradi.' },
        ],
      },
      {
        title: 'Roman qayerdan boshlanadi?',
        emoji: '📖',
        text: '«Ulug‘bek xazinasi» aynan shu vaziyatdan — Abdullatif otasiga qarshi qo‘shin tortgan kunlardan boshlanadi. Roman 60 ga yaqin tilga tarjima qilingan va davlat mukofotiga sazovor bo‘lgan.',
        reveal: [
          { q: 'Roman nomidagi «xazina» deganda nima nazarda tutilgan bo‘lishi mumkin?', a: 'O‘qib bilasiz! Ishora: oltin-javohirmi yoki boshqa narsa?..' },
          { q: 'Ota va o‘g‘il nega taxt talashadi?', a: 'Hokimiyat ehtirosi, mutaassiblik, atrofdagi fitnachilar — buni romanda ko‘ramiz.' },
        ],
      },
      {
        title: 'Hukmdor yoki olim?',
        emoji: '⚖️',
        vs: {
          q: 'Ulug‘bek kim sifatida ko‘proq qadrli?',
          a: { t: '👑 Hukmdor', pts: ['40 yil tinchlik va obodlik', 'Madrasalar, shaharlar'] },
          b: { t: '🔭 Olim', pts: ['Asarlari asrlar osha yashaydi', 'Jahon ilmiga hissa qo‘shgan'] },
        },
        mission: { t: 'Tadqiqot', d: 'Ulug‘bek rasadxonasi haqida 3 ta qiziq faktni toping va keyingi darsda aytib bering.' },
      },
    ],
    pairs: [
      ['Odil Yoqubov', '«Ulug‘bek xazinasi» muallifi'],
      ['Mirzo Ulug‘bek', '1394–1449'],
      ['«Ziji Ko‘ragoniy»', 'yangi astronomik jadval'],
      ['Ali Qushchi', 'Ulug‘bekning shogirdi'],
      ['Abdullatif', 'otasiga qarshi chiqqan shahzoda'],
      ['Gavharshodbegim', 'Ulug‘bekning onasi'],
      ['Ko‘hak tepaligi', 'rasadxona qurilgan joy'],
      ['«Muqaddas»', 'Odil Yoqubov qissasi'],
    ],
    quiz: [
      { q: 'Mirzo Ulug‘bek kimning nabirasi?', options: ['Amir Temurning', 'Boburning', 'Shayboniyxonning', 'Husayn Boyqaroning'], answer: 0 },
      { q: 'Ulug‘bek kutubxonasida qancha kitob bo‘lgan?', options: ['15 000 dan ortiq', '1000', '500', '100 000'], answer: 0 },
      { q: '«Ziji Ko‘ragoniy»ni Turkiyaga kim olib borgan?', options: ['Ali Qushchi', 'Qozizoda Rumiy', 'Abdullatif', 'Jomiy'], answer: 0 },
      { q: 'Sulton Shohrux qachon vafot etgan?', options: ['1447', '1449', '1405', '1394'], answer: 0 },
      { q: 'Otasiga qarshi bosh ko‘targan shahzoda:', options: ['Abdullatif', 'Abdulaziz', 'Alouddavla', 'Abusaid'], answer: 0 },
      { q: 'Odil Yoqubovning ilk asari:', options: ['«Tengdoshlar»', '«Muqaddas»', '«Ko‘hna dunyo»', '«Ikki muhabbat»'], answer: 0 },
      { q: 'Rasadxona qayerda qurilgan?', options: ['Ko‘hak tepaligida', 'Registonda', 'Shohizindada', 'Bibixonimda'], answer: 0 },
    ],
    sort: {
      categories: ['Ulug‘bek — hukmdor', 'Ulug‘bek — olim'],
      items: [
        { text: '40 yil saltanat', cat: 0 }, { text: '«Ziji Ko‘ragoniy»', cat: 1 },
        { text: 'qo‘shin tortish', cat: 0 }, { text: 'rasadxona', cat: 1 },
        { text: 'mashvarat o‘tkazish', cat: 0 }, { text: 'yulduzlarni kuzatish', cat: 1 },
        { text: 'toj-u taxt', cat: 0 }, { text: 'madrasada dars berish', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Tarixiy voqealar',
        items: ['1394 — Ulug‘bek tug‘ildi', 'Samarqandda rasadxona qurildi', '1447 — Shohrux vafot etdi', 'Alouddavla taxtni egalladi', 'Abdullatif otasiga qarshi chiqdi', '1449 — Ulug‘bek halok bo‘ldi'],
      },
    ],
    qa: [
      { q: 'Nega Ulug‘bekni ilm-fan homiysi deyishadi?', a: 'Madrasalar, rasadxona qurdirgan, olimlarni qo‘llagan, noyob kitoblar yig‘gan.' },
      { q: 'Shohrux vafotidan keyin nega nizo boshlandi?', a: 'Rasmiy voris tayinlanmagan, o‘g‘illarining ko‘pi vafot etgan, mirzolar taxt talashdi.' },
      { q: 'Quyi sinflarda Odil Yoqubovning qaysi asarini o‘qigansiz?', a: 'Erkin javob.' },
    ],
    odd: [
      { items: ['Buxoro', 'Samarqand', 'G‘ijduvon', 'Hirot'], answer: 3, why: 'Ulug‘bek madrasalari Buxoro, Samarqand, G‘ijduvonda.' },
      { items: ['Abdullatif', 'Alouddavla', 'Abdulaziz', 'Ali Qushchi'], answer: 3, why: 'Ali Qushchi — olim, qolganlari temuriy shahzodalar.' },
    ],
    debate: [
      { claim: 'Olim hukmdor bo‘lmasligi kerak.', pro: 'Siyosat ilmga xalal beradi.', con: 'Ulug‘bek davri ilm uchun oltin davr bo‘ldi.' },
    ],
    creative: [
      { task: 'Ulug‘bekka zamonamizdan bir savol bering — u nima deb javob berardi?', time: 90 },
    ],
  },

  /* ===================== 23. Ulug‘bek xazinasi — 1 ===================== */
  {
    id: 'ad9-ulugbek-1',
    source: 'II chorak • 23-dars • 77–84-betlar',
    title: 'Odil Yoqubov. «Ulug‘bek xazinasi» (1-qism)',
    short: 'Tungi rasadxona, Ko‘ksaroydagi mashvarat va ustoz-shogird suhbati',
    theme: { emoji: '🌌', grad: 'from-slate-950 via-indigo-900 to-violet-700', border: 'border-violet-200', tag: 'Roman • 1-qism' },
    lesson: [
      {
        title: 'Yarim tunda rasadxona',
        emoji: '🌌',
        text: 'Ali Qushchi odatdagidek yulduzlarni kuzatib o‘tirgan. Birdan sipohlarning og‘ir qadamlari eshitiladi: «Shahriyor Mirzo Ulug‘bek amr etmishlarkim, Ko‘ksaroyda darhol hozir bo‘lg‘aysiz!»',
        reveal: [
          { q: 'Rasadxonaning sokin, qorong‘i manzarasi qanday kayfiyat uyg‘otadi?', a: 'Xavotir, sirli kutish — bu keyingi voqealar uchun «xabarchi»: osoyishta ilm dunyosiga xavf kirib kelmoqda.' },
          { q: 'Mushtariy va Zuhro yulduzlari yaqinlashishidan Ulug‘bek nimaga umid bog‘lagan?', a: 'Amir Temur tug‘ilgan yildagidek holat — balki omad, g‘alaba, yangi boshlanishga umid.' },
        ],
      },
      {
        title: 'Shahar bo‘ylab tungi yo‘l',
        emoji: '🐎',
        steps: [
          { e: '🌙', t: 'Shohizinda', d: 'Firuza gumbazlar yulduzlar nurida ko‘kish jilo taratadi.' },
          { e: '🔥', t: 'Posbonlar gulxani', d: 'Shahar xavf ostida — hamma joyda qo‘riqchilar.' },
          { e: '⚔️', t: 'Registon', d: 'Maydon lashkarga to‘la; qalandarlar zikri tahdid kabi yangraydi.' },
          { e: '🏰', t: 'Ko‘ksaroy', d: 'Amir Temur qurdirgan muazzam saroy.' },
        ],
        note: 'Yozuvchi yo‘ldagi har bir detalni tasvirlab, kitobxonni katta fojiaga tayyorlaydi.',
      },
      {
        title: 'Ali Qushchining savollari',
        emoji: '❓',
        quote: { text: 'Nechun koinot sirlarini ochgan alloma taxt va saltanatning bevafoligini idrok etolmadi?', by: 'Ali Qushchining o‘ylari' },
        reveal: [{ q: 'Siz Ali Qushchining savoliga qanday javob berardingiz?', a: 'Erkin javob. Masalan: Ulug‘bek ham temuriy shahzoda edi — bobolar merosi va mas’uliyat uni taxtdan voz kechishga qo‘ymadi.' }],
      },
      {
        title: 'Mashvaratdan chiqqanlar',
        emoji: '😠',
        cards: [
          { e: '🛡️', t: 'Dorug‘a Mironshoh', d: 'Ali Qushchiga yer ostidan qaraydi, salomlashmaydi.' },
          { e: '🗡️', t: 'Amir Sulton Jondor', d: 'Kumush kamarli, egri qilichli — tund chehrali.' },
          { e: '📿', t: 'Shayxulislom Burhoniddin', d: 'Yolg‘iz u Ali Qushchi bilan ko‘rishadi.' },
        ],
        mission: { t: 'Taxmin qiling', d: 'Mashvaratda nimalar bo‘lgan bo‘lishi mumkin? Chiqib ketayotganlarning kayfiyatiga qarab, 4–5 qatorli dialog yozing.', sec: 240 },
      },
      {
        title: 'Ustozning tushi',
        emoji: '💭',
        chat: [
          { who: 'Mirzo Ulug‘bek', e: '👑', text: 'Tushimda ustod Qozizoda Rumiy meni koyidilar: bevafo saltanatni deb ilm-fandan yuz o‘girding, dedilar...' },
          { who: 'Ali Qushchi', e: '🔭', side: 'r', text: 'Afv etsinlar, men ham bir soniya oldin xuddi shu fikrni ko‘nglimdan kechirgan edim...' },
        ],
      },
      {
        title: 'Shoh va olimning dardi',
        emoji: '💔',
        text: 'Ulug‘bek saltanatdan ayrilishdan emas, madrasa-yu rasadxonasi, kutubxonasi va asarlari poymol bo‘lishidan qo‘rqadi. Yana bir qo‘rquvi: kelgusi avlod «olim bo‘la turib, farzandi bilan taxt talashibdi» demasmikan?',
        quote: { text: 'Kelgusi avlod tarixga qarab hukm yuritadur. Tarixni esa ilm ahli bitadur', by: 'Ali Qushchi' },
      },
      {
        title: 'Buyuk topshiriq',
        emoji: '📜',
        text: 'Ulug‘bek shogirdiga eng aziz boyligini — rasadxona, kutubxona, risola va kitoblarini johil mutaassiblardan asrashni topshiradi. «Ko‘p xatarli yumush bu!» Ali Qushchi ikkilanmaydi: «Ustodning farmoni shogird uchun amri vojibdur».',
        facts: [
          { n: '20+', l: 'ilmiy asar yozgan Ali Qushchi' },
          { n: '1474', l: '17-dekabrda vafot etgan' },
        ],
        note: 'Ali Qushchi keyin Istanbuldagi Ayo Sofiya madrasasida bosh mudarris bo‘lgan. Laqabi — ovchi otasi va qarchig‘ay boqqani uchun.',
      },
    ],
    pairs: [
      ['Ali Qushchi', 'Ulug‘bekning shogirdi, astronom'],
      ['Qozizoda Rumiy', 'Ulug‘bekning ustozi'],
      ['Ko‘ksaroy', 'Amir Temur qurdirgan saroy'],
      ['Mushtariy', 'Yupiter'],
      ['Zuhro', 'Venera'],
      ['Usturlab', 'astronomik asbob'],
      ['Mashvarat', 'harbiy kengash'],
      ['Dorug‘a', 'shahar hokimi, bosh mirshab'],
    ],
    quiz: [
      { q: 'Roman qayerdan boshlanadi?', options: ['tungi rasadxonadan', 'jang maydonidan', 'madrasadan', 'bozordan'], answer: 0 },
      { q: 'Ulug‘bek Ali Qushchini qayerga chaqiradi?', options: ['Ko‘ksaroyga', 'rasadxonaga', 'madrasaga', 'Shohizindaga'], answer: 0 },
      { q: 'Ulug‘bek tushida kimni ko‘radi?', options: ['ustodi Qozizoda Rumiyni', 'Amir Temurni', 'Abdullatifni', 'onasini'], answer: 0 },
      { q: 'Ulug‘bek eng ko‘p nimadan qo‘rqadi?', options: ['ilm xazinasi poymol bo‘lishidan', 'taxtdan ayrilishdan', 'o‘limdan', 'kambag‘allikdan'], answer: 0 },
      { q: '«Mushtariy» qaysi sayyoraning nomi?', options: ['Yupiter', 'Venera', 'Mars', 'Saturn'], answer: 0 },
      { q: 'Ali Qushchi keyin qaysi madrasada bosh mudarris bo‘lgan?', options: ['Ayo Sofiya', 'Ko‘kaldosh', 'Sherdor', 'Mir Arab'], answer: 0 },
      { q: 'Mashvaratdan chiqqanlardan kim Ali Qushchi bilan ko‘rishadi?', options: ['shayxulislom Burhoniddin', 'Mironshoh', 'Sulton Jondor', 'hech kim'], answer: 0 },
    ],
    sort: {
      categories: ['Ilm dunyosi', 'Saltanat dunyosi'],
      items: [
        { text: 'rasadxona', cat: 0 }, { text: 'mashvarat', cat: 1 },
        { text: 'usturlab', cat: 0 }, { text: 'lashkar', cat: 1 },
        { text: 'kutubxona', cat: 0 }, { text: 'qilich va xanjar', cat: 1 },
        { text: 'risola', cat: 0 }, { text: 'farmoni humoyun', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Birinchi qism voqealari',
        items: [
          'Ali Qushchi tunda rasadxonada yulduzlarni kuzatadi',
          'Sipohlar uni Ko‘ksaroyga chaqiradi',
          'Shahar bo‘ylab tungi yo‘l',
          'Mashvaratdan amirlar tund chiqib ketadi',
          'Ulug‘bek tushini aytib beradi',
          'Ulug‘bek ilm xazinasini shogirdiga topshiradi',
        ],
      },
    ],
    qa: [
      { q: 'Nega Ulug‘bek «fozillar aqli shohlar hayotining razolatini idrok etishdan ojiz» deydi?', a: 'Olimlar pok niyatli; saroydagi xiyonat, fitnani tushunishga ularning tabiati yo‘l qo‘ymaydi.' },
      { q: 'Ulug‘bek nega xazinasini xavf ostida deb biladi?', a: 'Abdullatif mutaassib, ilm ahliga dushman; ulamolar orasida ham johillar bor.' },
      { q: 'Ali Qushchining javobi uning qanday fazilatini ko‘rsatadi?', a: 'Sadoqat, jasorat, ustozga hurmat.' },
    ],
    odd: [
      { items: ['usturlab', 'sudsi faxri', 'rasadxona', 'xanjar'], answer: 3, why: 'Xanjar — qurol, qolganlari ilm vositalari.' },
      { items: ['Mironshoh', 'Sulton Jondor', 'Burhoniddin', 'Qozizoda Rumiy'], answer: 3, why: 'Qozizoda Rumiy — ustoz olim, mashvaratda qatnashmagan.' },
    ],
    debate: [
      { claim: 'Ulug‘bek taxtdan voz kechib, faqat ilm bilan shug‘ullanishi kerak edi.', pro: 'Shunda fojia bo‘lmasdi, ilm yanada rivojlanardi.', con: 'Taxtdan voz kechgan hukmdorni ham dushmanlar tinch qo‘ymasdi.' },
    ],
    creative: [
      { task: 'Ali Qushchining kundaligiga o‘sha tun haqida 3 gap yozing.', time: 120 },
    ],
  },

  /* ===================== 24. Ulug‘bek xazinasi — 2 ===================== */
  {
    id: 'ad9-ulugbek-2',
    source: 'II chorak • 24-dars • 85–90-betlar',
    title: 'Odil Yoqubov. «Ulug‘bek xazinasi» (2-qism)',
    short: 'Yerto‘ladagi xazina, ustoz-shogird vidolashuvi, yopiq darvoza va xiyonat',
    theme: { emoji: '💎', grad: 'from-amber-900 via-amber-600 to-yellow-400', border: 'border-amber-200', tag: 'Roman • 2-qism' },
    lesson: [
      {
        title: 'Yashirin eshik',
        emoji: '🚪',
        steps: [
          { e: '🕯️', t: 'Salomxona', d: 'Nimqorong‘i xona, Amir Temur taxti. Ulug‘bek tilovat qiladi.' },
          { e: '🧱', t: 'Parda ortidagi eshik', d: 'Mis tasmali kichik eshik, po‘lat qoplangan.' },
          { e: '🕳️', t: 'Quduq', d: 'Sirpanchiq devor, tik pillapoyalar.' },
          { e: '🔒', t: 'Qora marmar xona', d: 'To‘rt burchakda zanjirlangan to‘rtta po‘lat sandiq.' },
        ],
      },
      {
        title: 'Sandiq ochildi!',
        emoji: '💎',
        text: 'Qopqoq ochilishi bilan xona charaqlab ketadi: olmos, la’l, yoqut, inju, zabarjad... Tagida esa piyoladek-piyoladek quyma oltinlar.',
        quote: { text: 'Aslini surishtirsang, fuqaroning mulkidur bu', by: 'Mirzo Ulug‘bek' },
        reveal: [{ q: 'Nega bu xazina xazinabonga emas, yashirin saqlangan?', a: 'Taxt kurashi, xiyonatlar davrida eng ishonchli joy — hech kim bilmaydigan joy. Xazina urush va johillar qo‘liga tushmasligi kerak edi.' }],
      },
      {
        title: '«Bularni ne qilamen?»',
        emoji: '🙅',
        chat: [
          { who: 'Ulug‘bek', e: '👑', text: 'Undan bir xalta olg‘il.' },
          { who: 'Ali Qushchi', e: '🔭', side: 'r', text: 'Bularni ne qilamen, vallomat?' },
          { who: 'Ulug‘bek', e: '👑', text: 'Senga boylik kerak emas, bilamen. Ammo bularni men aytgan yaxshi tilak yo‘lida ishlatursen!' },
        ],
        reveal: [{ q: 'Ali Qushchining savoli uning qanday fazilatini ko‘rsatadi?', a: 'Beg‘arazlik, boylikka ko‘ngil qo‘ymaslik, haqiqiy olim tabiati.' }],
      },
      {
        title: 'Haqiqiy xazina',
        emoji: '📚',
        rule: 'Men o‘zimning chin boyligim deb toj-u taxtni emas, ilm-ma’rifat yo‘lida qilgan xizmatlarimni, bitgan asarlarim, to‘plagan ilm xazinamni bilurmen.',
        ruleLabel: 'Mirzo Ulug‘bek vasiyati',
        text: 'Ulug‘bek kitoblarni tog‘larga olib chiqib yashirishni, 15 tacha po‘lat sandiq yasatishni buyuradi. Ustoz va shogird ko‘z yoshlari bilan quchoqlashib vidolashadi: «Men sendan abadulabad rozimen... o‘g‘lim».',
      },
      {
        title: 'Yomon xabarlar',
        emoji: '📨',
        cards: [
          { e: '🐘', t: '1-chopar', d: 'Abdullatifning qo‘shinida fillar bor, amir Iskandar chekinmoqda.' },
          { e: '🏃', t: '2-chopar', d: 'Amir Sulton Jondor qochib ketgan! Lashkar qopqonga tushmoqda.' },
          { e: '🚪', t: '3-xabar', d: 'Samarqand darvozalari yopilgan — salohdorlar ochishmayapti!' },
        ],
      },
      {
        title: 'Yopiq darvoza oldida',
        emoji: '🏰',
        chat: [
          { who: 'Mirzo Ulug‘bek', e: '👑', text: 'Och darvozani! Sohibi toj Mirzo Ulug‘bek Ko‘ragoniy!' },
          { who: 'Minora', e: '🗼', side: 'r', text: 'Dorug‘a Mironshoh farmon qilmishlar, darvoza ochilmaydur!' },
          { who: 'Amir Sulton Jondor', e: '🐍', side: 'r', text: 'O‘z boshingga ehtiyot bo‘lg‘il, Muhammad Tarag‘ay!' },
        ],
        reveal: [{ q: 'Bu lavha qanday haqiqatni ochadi?', a: 'Hokimiyat bevafo: kecha ta’zim qilganlar bugun darvozani yopadi. Xiyonat va riyokorlik hamma yoqda.' }],
      },
      {
        title: 'Bir lahzalik qaror',
        emoji: '⚖️',
        text: 'Ulug‘bek bir daqiqagina ikkilanadi, so‘ng otining boshini orqaga buradi: u Abdullatifga bosh egishga, yaxshilik bo‘lsa ham, yomonlik bo‘lsa ham o‘z zurriyotidan ko‘rishga ahd qiladi.',
        vs: {
          q: 'Ulug‘bek to‘g‘ri qaror qildimi?',
          a: { t: '🤝 Ha', pts: ['Yana qon to‘kilmasin dedi', 'O‘g‘liga ota sifatida ishondi'] },
          b: { t: '⚔️ Yo‘q', pts: ['Kurashib, ilm ahlini himoya qilishi kerak edi', 'Abdullatifning mutaassibligini bilardi'] },
        },
        mission: { t: 'Lug‘at tadqiqi', d: 'Ikki ustunli lug‘at tuzing: matndan ma’nosi tushunilgan va tushunish qiyin bo‘lgan so‘zlar (vallomat, ulufa, mujda, farsax...).', sec: 300 },
      },
    ],
    pairs: [
      ['Vallomat', 'valine’mat, ne’mat beruvchi'],
      ['Ulufa', 'boylik, meros'],
      ['Mujda', 'xabar'],
      ['Farsax', 'bir soatlik yo‘l masofasi'],
      ['Xandaq', 'qal’a atrofidagi chuqurlik'],
      ['Mal’un', 'la’nati'],
      ['Sulton Jondor', 'lashkarni tashlab qochgan amir'],
      ['Mironshoh', 'darvozani yopgan dorug‘a'],
    ],
    quiz: [
      { q: 'Xazina qayerda yashirilgan?', options: ['salomxona ostidagi yerto‘lada', 'rasadxonada', 'madrasada', 'tog‘da'], answer: 0 },
      { q: 'Javohirlar kimdan qolgan?', options: ['Amir Temurdan', 'Shohruxdan', 'Abdullatifdan', 'xalqdan sotib olingan'], answer: 0 },
      { q: 'Ulug‘bek o‘zining chin boyligi deb nimani biladi?', options: ['ilm xazinasini', 'oltinlarni', 'taxtni', 'qo‘shinni'], answer: 0 },
      { q: 'Abdullatif qo‘shinida qanday hayvonlar bor edi?', options: ['fillar', 'tuyalar', 'itlar', 'sherlar'], answer: 0 },
      { q: 'Darvozani yopishni kim buyurgan?', options: ['dorug‘a Mironshoh', 'Abdullatif', 'Burhoniddin', 'Ali Qushchi'], answer: 0 },
      { q: 'Darvoza tepasidan Ulug‘bekka tahdid qilgan kim?', options: ['amir Sulton Jondor', 'Iskandar barlos', 'Bobo Husayn', 'Abdulaziz'], answer: 0 },
      { q: 'Ulug‘bek oxirida qanday qarorga keladi?', options: ['Abdullatifga bosh egishga', 'jang qilishga', 'Hirotga qochishga', 'shaharni qamal qilishga'], answer: 0 },
    ],
    sort: {
      categories: ['Sadoqat', 'Xiyonat'],
      items: [
        { text: 'Ali Qushchi', cat: 0 }, { text: 'Sulton Jondor', cat: 1 },
        { text: 'Bobo Husayn', cat: 0 }, { text: 'Mironshoh', cat: 1 },
        { text: 'Iskandar barlos', cat: 0 }, { text: 'yopiq darvoza', cat: 1 },
        { text: 'Idris tarxon', cat: 0 }, { text: 'lashkarni tashlab qochish', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Ikkinchi qism voqealari',
        items: [
          'Ulug‘bek salomxonada tilovat qiladi',
          'Yashirin yerto‘lada xazina sandig‘i ochiladi',
          'Ali Qushchiga bir xalta javohir beriladi',
          'Ustoz va shogird vidolashadi',
          'Choparlar yomon xabarlar keltiradi',
          'Samarqand darvozalari yopiq',
          'Ulug‘bek o‘g‘liga bosh egishga ahd qiladi',
        ],
      },
    ],
    qa: [
      { q: 'Ulug‘bek nega xazinani ochishdan oldin tilovat qildi?', a: 'Ota-bobolar ruhini yod etib, muqaddas ishga duo bilan kirishdi.' },
      { q: 'Farzanddan yolchimagan Ulug‘bekning ota sifatidagi qiyofasi qanday?', a: 'Mehribon, kechirimli, ammo iztirobli; o‘g‘liga oxirigacha umid bog‘laydi.' },
      { q: 'Nega Sulton Jondor xiyonat qildi?', a: 'Hokimiyat o‘zgarishini sezib, yangi hukmdorga yaqinlashish uchun.' },
    ],
    odd: [
      { items: ['olmos', 'la’l', 'yoqut', 'usturlab'], answer: 3, why: 'Usturlab — asbob, qolganlari qimmatbaho toshlar.' },
    ],
    debate: [
      { claim: 'Xazina sirini o‘g‘liga aytsa, Ulug‘bek omon qolardi.', pro: 'Abdullatif oltin istardi.', con: 'Mutaassib hukmdor baribir ilm ahlini quvg‘in qilardi.' },
    ],
    creative: [
      { task: 'Ali Qushchi bir xalta javohirni qanday «yaxshi tilak» yo‘lida ishlatishi mumkin? 3 g‘oya ayting.', time: 90 },
    ],
  },

  /* ===================== 25. Ulug‘bek xazinasi — 3 ===================== */
  {
    id: 'ad9-ulugbek-3',
    source: 'II chorak • 25-dars • 91–96-betlar',
    title: 'Odil Yoqubov. «Ulug‘bek xazinasi» (3-qism). Tadqiq qiling!',
    short: 'Patirdagi maktub, ota va o‘g‘il yuzma-yuz: «Fozil-u fuzalo — bashariyat yo‘lidagi mash’al»',
    theme: { emoji: '🕯️', grad: 'from-stone-900 via-red-900 to-orange-600', border: 'border-orange-200', tag: 'Roman • 3-qism' },
    lesson: [
      {
        title: 'Saroydagi tutqun',
        emoji: '🔒',
        text: 'Ikki kun. Ko‘ksaroy chekkasidagi sovuq xona, shiftda bir hovuch nur. Ulug‘bek ovqatdan shubhalanib, hanuz tuz totmagan. Abdullatifga ikki maktub yozdi — javob yo‘q.',
        reveal: [{ q: 'Ulug‘bek o‘g‘liga nima demoqchi edi?', a: 'Taxtdan ixtiyoriy voz kechishini va faqat qolgan umrini ilmga bag‘ishlashga ruxsat so‘rashni; insof va adolatga chaqirishni.' }],
      },
      {
        title: 'Patir ichidagi sir',
        emoji: '🫓',
        doc: { title: 'Imzosiz maktub', text: 'Masjidi jomeda xutba o‘qilib, siz toj-u taxtdan judo qilindingiz. Sizni hajga yubormoqchi. Sayid Abbos xun dovlamoqda — hayotingiz qil ustida. Qochmoqni ma’qul topsangiz, bakovulga ishora qiling...' },
        vs: {
          q: 'Ulug‘bek qochishi kerakmidi?',
          a: { t: '🏃 Ha', pts: ['Hayoti xavf ostida', 'Ilmni davom ettirish uchun tirik qolish kerak'] },
          b: { t: '🧍 Yo‘q', pts: ['Bu tuzoq bo‘lishi mumkin', 'Qochish shoh izzatiga noloyiq'] },
        },
      },
      {
        title: 'Ota va o‘g‘il yuzma-yuz',
        emoji: '⚔️',
        chat: [
          { who: 'Ulug‘bek', e: '👑', text: 'Taxtimning valiahdi sen eding. Ko‘zim tirigida bu taxt senga nasib bo‘libdi, men bunga rozimen...' },
          { who: 'Abdullatif', e: '🦅', side: 'r', text: 'Men bu taxtni sizning ixtiyoringiz bilan emas, Haq taoloning inoyati va o‘z kuch-qudratim ila qo‘lga kiritdim!' },
          { who: 'Ulug‘bek', e: '👑', text: 'Otangga yolg‘iz rasadxonani in’om etsang, bas! Bir burda non, bir qumg‘on suv yetar...' },
          { who: 'Abdullatif', e: '🦅', side: 'r', text: 'Tag‘in rasadxona! Kofir-u dahriylar makoni rasadxonaga o‘t qo‘yamen, o‘t!' },
        ],
      },
      {
        title: 'Kimning dalili kuchli?',
        emoji: '⚖️',
        vs: {
          q: 'Dalillarni solishtiring',
          a: { t: '👑 Ulug‘bek', pts: ['El va tuproq abadiy, fotihlar o‘tkinchi', 'Olimlar — bashariyat yo‘lidagi mash’al', 'Mash’alni o‘chirgan shoh zulmatda qoladi'] },
          b: { t: '🦅 Abdullatif', pts: ['Tarnob jangidagi xizmatim unutildi', 'Bobom tillalarini tortib oldingiz', 'Ulamolar fatvosi — Xudo muhri'] },
        },
      },
      {
        title: 'Eng muhim so‘z',
        emoji: '🔥',
        quote: { text: 'Fozil-u fuzalo qorong‘ida adashib yurgan bashariyatning yo‘lidagi yorug‘ mash’aldur!', by: 'Mirzo Ulug‘bek' },
        reveal: [{ q: 'Ulug‘bek qatl yoki surgun uchun emas, ilm ahliga yetadigan ziyon uchun qayg‘uradi. Bu uning shaxsiga qanday baho beradi?', a: 'U o‘z jonidan ko‘ra ilm va xalq taqdirini ustun qo‘yadi — haqiqiy alloma va ma’rifatparvar.' }],
      },
      {
        title: 'Tasvir vositalari ovi',
        emoji: '🔎',
        text: 'Tadqiq qiling! Matndan badiiy tasvir vositalarini toping:',
        table: {
          head: ['Vosita', 'Misol'],
          rows: [
            ['O‘xshatish', 'mehr izg‘irin tekkan shamday so‘nib...'],
            ['Sifatlash', 'ganchdan yasalgan niqobday sovuq yuz'],
            ['Qiyoslash', '«Burgut! Qora burgut!»'],
            ['Ibora', '«Ot tepkisini ot ko‘taradur»'],
            ['Kinoya', '«Balli sizday padarga»'],
          ],
        },
        mission: { t: 'Jadvalni davom ettiring', d: 'Matndan har bir vosita uchun yana bittadan misol toping.', sec: 300 },
      },
      {
        title: 'Nega hech kim qarshi chiqmadi?',
        emoji: '🤐',
        reveal: [
          { q: 'Xutbada Sayid Abbos qasos talab qilganda nega ulamolar va xalq jim qoldi?', a: 'Qo‘rquv, yangi hukmdorga xushomad, mutaassiblarning ta’siri. Faqat qoziyulquzzot Xoja Miskin qarshi chiqdi.' },
          { q: 'Ulug‘bek nega bot-bot Amir Temurni eslaydi?', a: 'Taxt hatto jahongirga ham vafo qilmagan; temuriylar g‘ururi va bobosining merosi bilan o‘zini solishtiradi.' },
        ],
      },
    ],
    pairs: [
      ['Bakovul', 'ovqat olib kelgan xizmatkor'],
      ['Sayid Abbos', 'xun dovlagan kimsa'],
      ['Xoja Miskin', 'soxta dovni rad etgan qozi'],
      ['Xutba', 'juma namozidagi rasmiy nutq'],
      ['Xun dovlamoq', 'qasos talab qilish'],
      ['Juvonbaxt', 'baxti ochiq'],
      ['«Qora burgut»', 'Ulug‘bekning Abdullatifga ichki ta’rifi'],
    ],
    quiz: [
      { q: 'Maktub nimaning ichiga yashirilgan edi?', options: ['patirning', 'kosaning', 'kitobning', 'choynakning'], answer: 0 },
      { q: 'Maktub Ulug‘bekka nimani maslahat beradi?', options: ['qochishni', 'jang qilishni', 'taxtga qaytishni', 'ro‘za tutishni'], answer: 0 },
      { q: 'Abdullatif otasini qayerga yubormoqchi?', options: ['hajga', 'Hirotga', 'zindonga', 'Turkiyaga'], answer: 0 },
      { q: 'Ulug‘bek o‘g‘lidan nima so‘raydi?', options: ['rasadxonani', 'oltinni', 'qo‘shinni', 'Samarqandni'], answer: 0 },
      { q: 'Abdullatif rasadxonaga nima qilmoqchi?', options: ['o‘t qo‘ymoqchi', 'kengaytirmoqchi', 'o‘zi olim bo‘lmoqchi', 'muzeyga aylantirmoqchi'], answer: 0 },
      { q: 'Ulug‘bek fozillarni nimaga qiyoslaydi?', options: ['yo‘ldagi yorug‘ mash’alga', 'qal’a devoriga', 'daryoga', 'qilichga'], answer: 0 },
      { q: 'Soxta dovni kim rad etdi?', options: ['Xoja Miskin', 'Burhoniddin', 'Abdullatif', 'Sulton Jondor'], answer: 0 },
    ],
    sort: {
      categories: ['Ulug‘bek', 'Abdullatif'],
      items: [
        { text: 'ilm — mash’al', cat: 0 }, { text: 'rasadxonaga o‘t qo‘yaman', cat: 1 },
        { text: 'el va tuproq abadiy', cat: 0 }, { text: 'kuch-qudratim ila oldim', cat: 1 },
        { text: 'otalik nasihati', cat: 0 }, { text: 'tillalar qayda?', cat: 1 },
        { text: 'rasadxonani so‘rash', cat: 0 }, { text: 'ulamolar fatvosi', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Uchinchi qism voqealari',
        items: [
          'Ulug‘bek ikki kun tutqunlikda',
          'Patir ichidan imzosiz maktub chiqadi',
          'Ulug‘bek Abdullatif huzuriga olib boriladi',
          'Ota o‘g‘liga taxtga roziligini aytadi',
          'Abdullatif rasadxonaga o‘t qo‘yishni aytadi',
          'Abdullatif yashirin tillalar haqida so‘raydi',
        ],
      },
    ],
    qa: [
      { q: 'Ulug‘bek va Abdullatifdan qaysi birining dalillari ishonarli? Nega?', a: 'Erkin javob — matndan dalil keltiring.' },
      { q: 'Abdullatif nega Ali Qushchini so‘raydi?', a: 'Xazina va kitoblar Ali Qushchida deb gumon qiladi.' },
      { q: 'Bunday vaziyatda odamga joni aziz emasmi?', a: 'Aziz, lekin Ulug‘bek uchun ilm va el taqdiri undan ham aziz.' },
    ],
    odd: [
      { items: ['patir', 'osh', 'choy', 'usturlab'], answer: 3, why: 'Usturlab — asbob, qolganlari bakovul olib kelgan taomlar.' },
    ],
    debate: [
      { claim: 'Abdullatif ham o‘z nazarida haq edi.', pro: 'U o‘zini kamsitilgan, unutilgan deb bilardi.', con: 'Hech qanday ranj otaga qarshi qilich ko‘tarishni oqlamaydi.' },
    ],
    creative: [
      { task: 'Ulug‘bek o‘g‘liga yozgan, ammo javobsiz qolgan maktubini 4 gapda tiklang.', time: 120 },
    ],
  },

  /* ===================== 26. Ulug‘bek xazinasi — 4 ===================== */
  {
    id: 'ad9-ulugbek-4',
    source: 'II chorak • 26-dars • 97–102-betlar',
    title: 'Odil Yoqubov. «Ulug‘bek xazinasi» (4-qism)',
    short: 'Kitoblar «Ajdar g‘or»da, Samarqand bilan vidolashuv va yulduzlar ostidagi fojia',
    theme: { emoji: '⭐', grad: 'from-blue-950 via-indigo-800 to-amber-500', border: 'border-indigo-200', tag: 'Roman • 4-qism' },
    lesson: [
      {
        title: 'Xazinani qutqaruvchilar',
        emoji: '🛡️',
        cards: [
          { e: '🔭', t: 'Ali Qushchi', d: 'Ustozning sodiq shogirdi — tashabbuskor.' },
          { e: '⚔️', t: 'Qalandar Qarnoqiy', d: 'Yassidan haqiqat izlab kelgan shoir, arslonyurak jangchi.' },
          { e: '⚒️', t: 'Usta Temur Samarqandiy', d: 'Qilichi akasining qatlida ishlatilgach, qilichsozlikni tashlagan usta.' },
          { e: '🧑‍🎓', t: 'Miram Chalabiy', d: 'Yosh tolibi ilm, Ali Qushchining hamrohi.' },
        ],
      },
      {
        title: 'Qirq qop kitob',
        emoji: '📦',
        facts: [
          { n: '1/10', l: 'kutubxonaning faqat o‘ndan biri tanlab olindi' },
          { n: '40+', l: 'qop kitob' },
          { n: '16', l: 'po‘lat sandiq' },
          { n: '4', l: 'nortuya — kitob og‘irligidan arang qo‘zg‘aldi' },
        ],
        text: 'Kitoblar quduq va qorong‘i lahim orqali jarlikka tashiladi, sandiqlarga joylanib, ustiga quruq pichan bosiladi. Ular faqat kechasi yo‘l yuradi — hamma yoqda ayg‘oqchi.',
      },
      {
        title: '«Ajdar g‘or» siri',
        emoji: '🐉',
        text: 'G‘or tubidagi tuynukdan pastga tushilsa, xitoy chinnisidek silliq oq marmardan bo‘lgan katta g‘or. Uni Movarounnahrda faqat uch kishi biladi: Ulug‘bek, Ali Qushchi va endi Miram Chalabiy.',
        reveal: [{ q: 'Nega kitoblarni aynan g‘orga yashirishdi?', a: 'Johil mutaassiblar va urush olovidan uzoq; tog‘ning qa’rida asrlar osha saqlanishi mumkin edi.' }],
      },
      {
        title: 'Samarqand bilan vidolashuv',
        emoji: '🕌',
        text: 'Ulug‘bek hajga jo‘natilmoqda. Registonda madrasasiga kirib, shogirdlari bilan xayrlashmoqchi bo‘ladi, ammo suvoriy: «Chuh deng! To‘xtamoqqa ijozat yo‘q!» Shoh birinchi marta o‘zini chindan ojiz banda deb his qiladi.',
        quote: { text: 'Ali Qushchiday shogirdlari bor ekan, uning asarlari izsiz yo‘qolmaydi', by: 'Ulug‘bekning o‘ylari' },
      },
      {
        title: 'So‘nggi tun',
        emoji: '⭐',
        steps: [
          { e: '🏚️', t: 'Karvonsaroy', d: 'Ulug‘bek gulxan yoqib, namozga tayyorlanadi.' },
          { e: '🐍', t: 'Sayid Abbos', d: 'Eshik sharaqlab ochiladi — qotil kirib keladi.' },
          { e: '✨', t: 'Yulduzlar', d: 'Osmonga qarab, momosi Saroymulkxonimning so‘zini eslaydi: «Yulduzlar — Xudoning farishtalaridur!»' },
          { e: '🕊️', t: '«Alvido, Ali!»', d: 'So‘nggi o‘yi — shogirdi va ilm taqdiri.' },
        ],
        note: 'Ulug‘bek 1449-yilda fojiali halok bo‘ladi. Ammo uning ilmi, «Ziji Ko‘ragoniy» va shogirdlari orqali yashab qoldi.',
      },
      {
        title: 'Yulduzlar va olim',
        emoji: '🔭',
        reveal: [
          { q: 'O‘limi oldidan momosining yulduzlar haqidagi so‘zlarini eslashi nimani anglatadi?', a: 'Butun umri yulduzlar bilan o‘tgan olimning hayot doirasi yopiladi: bolalikdagi mehr va ilm ishqi bir nuqtada tutashadi.' },
          { q: 'Ali Qushchi ustozini o‘zi kuzatganida nima bo‘lardi?', a: 'Erkin javob: balki himoya qilardi, balki o‘zi ham halok bo‘lib, kitoblar yo‘qolardi...' },
        ],
      },
      {
        title: 'Ilm xazinasi — bugun',
        emoji: '🏛️',
        vs: {
          q: 'Haqiqiy xazina qaysi?',
          a: { t: '💎 Amir Temur javohirlari', pts: ['Bir kunlik boylik', 'Talashib, o‘ldirishga sabab bo‘ldi'] },
          b: { t: '📚 Ulug‘bek kitoblari', pts: ['Asrlar osha bashariyatga xizmat qiladi', 'Ulug‘bek nomini abadiy qildi'] },
        },
        mission: { t: 'Ijodiy ish', d: 'Romanning birinchi qismidan olgan taassurotingiz asosida rasm, she’r, esse yoki qo‘shiq tayyorlang. Tavsiya: «Samarqandga borsam men agar» qo‘shig‘ini tinglang.' },
      },
    ],
    pairs: [
      ['Qalandar Qarnoqiy', 'Yassilik shoir va jangchi'],
      ['Temur Samarqandiy', 'qilichsozlikni tashlagan usta'],
      ['Miram Chalabiy', 'Ali Qushchining yosh hamrohi'],
      ['«Ajdar g‘or»', 'kitoblar yashirilgan joy'],
      ['Sayid Abbos', 'Ulug‘bekning qotili'],
      ['Saroymulkxonim', 'Ulug‘bekning momosi'],
      ['16 sandiq', 'kitoblar joylangan'],
    ],
    quiz: [
      { q: 'Kitoblar qayerga yashirildi?', options: ['«Ajdar g‘or»ga', 'masjidga', 'Hirotga', 'quduqqa'], answer: 0 },
      { q: 'Kitoblar nechta sandiqqa joylandi?', options: ['16', '4', '40', '100'], answer: 0 },
      { q: 'Kitoblarni nima tashidi?', options: ['nortuyalar', 'aravalar', 'otlar', 'kemalar'], answer: 0 },
      { q: 'G‘orni Movarounnahrda necha kishi biladi?', options: ['uch', 'bir', 'o‘n', 'hamma'], answer: 0 },
      { q: 'Ulug‘bekni qayerga jo‘natishadi?', options: ['hajga', 'zindonga', 'Turkiyaga', 'Buxoroga'], answer: 0 },
      { q: 'O‘limi oldidan Ulug‘bek kimni eslaydi?', options: ['momosi Saroymulkxonimni', 'Abdullatifni', 'Amir Temurni', 'Qozizoda Rumiyni'], answer: 0 },
      { q: 'Momosi yulduzlarni nima degan edi?', options: ['Xudoning farishtalari', 'shohlar ko‘zi', 'oltin tangalar', 'bobolar ruhi'], answer: 0 },
    ],
    sort: {
      categories: ['Xazinani asraganlar', 'Ulug‘bekka qarshilar'],
      items: [
        { text: 'Ali Qushchi', cat: 0 }, { text: 'Sayid Abbos', cat: 1 },
        { text: 'Qalandar Qarnoqiy', cat: 0 }, { text: 'Abdullatif', cat: 1 },
        { text: 'Temur Samarqandiy', cat: 0 }, { text: 'Sulton Jondor', cat: 1 },
        { text: 'Miram Chalabiy', cat: 0 }, { text: 'Mironshoh', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'To‘rtinchi qism voqealari',
        items: [
          'Kitoblar qoplarga solinib, lahim orqali tashiladi',
          '16 sandiq to‘rt tuyaga ortiladi',
          'Kitoblar «Ajdar g‘or»ga yashiriladi',
          'Ulug‘bek hajga jo‘natiladi',
          'Registonda to‘xtashga ruxsat berilmaydi',
          'Karvonsaroyda Sayid Abbos hujum qiladi',
          'Ulug‘bek yulduzlarga qarab vidolashadi',
        ],
      },
    ],
    qa: [
      { q: 'To‘rt qahramonning kitoblarni asrashdagi harakatlariga munosabatingiz?', a: 'Fidoyilik va jasorat — o‘z hayotlarini xavf ostiga qo‘yib, bashariyat boyligini saqlashdi.' },
      { q: 'Ulug‘bek xazina joyini aytsa, taqdiri o‘zgarardimi?', a: 'Erkin javob: balki vaqtincha; lekin mutaassib hokim baribir ilm ahliga dushman edi.' },
      { q: 'Vatandan judo bo‘lish insonga qanday ta’sir qiladi?', a: 'Eng og‘ir iztirob — Ulug‘bek ham buni «musofirlik» deb og‘ir qabul qiladi.' },
    ],
    odd: [
      { items: ['Ali Qushchi', 'Qalandar', 'Miram Chalabiy', 'Sayid Abbos'], answer: 3, why: 'Sayid Abbos — qotil, qolganlari xazinani asraganlar.' },
    ],
    debate: [
      { claim: 'Kitob — eng qimmat xazina.', pro: 'Ulug‘bek ham shunday hisoblagan.', con: 'Bugun bilim internetda; kitobning o‘zi emas, undagi bilim muhim.' },
    ],
    creative: [
      { task: 'Agar siz Ajdar g‘orda 1 ta kitob qoldirsangiz, qaysi kitobni va nega qoldirardingiz?', time: 90 },
    ],
  },

  /* ===================== 27. 2-BSB Insho ===================== */
  {
    id: 'ad9-bsb-insho',
    source: 'II chorak • 27-dars • 2-BSB (50 ball)',
    title: '2-BSB. Insho yozish',
    short: 'Insho turlari, reja, tezis-dalil-xulosa, mavzular va baholash mezoni',
    theme: { emoji: '🖊️', grad: 'from-emerald-900 via-teal-700 to-sky-500', border: 'border-teal-200', tag: 'Bo‘lim bo‘yicha summativ baholash' },
    lesson: [
      {
        title: 'Taassurotdan inshoga',
        emoji: '📈',
        vs: {
          q: 'Farqi nimada?',
          a: { t: '📝 Taassurot (1-BSB)', pts: ['His-tuyg‘u birinchi o‘rinda', 'Erkin tuzilma', '«Meni hayratga soldi...»'] },
          b: { t: '🖊️ Insho (2-BSB)', pts: ['Fikr va dalil birinchi o‘rinda', 'Aniq reja va tuzilma', '«Men shunday hisoblayman, chunki...»'] },
        },
      },
      {
        title: 'Insho turlari',
        emoji: '🗂️',
        cards: [
          { e: '🔍', t: 'Tahliliy', d: 'Asar, obraz yoki g‘oyani tahlil qilish: «Ulug‘bek — olim va hukmdor».' },
          { e: '⚖️', t: 'Munozarali', d: 'Fikrni himoya qilish: «Hokimiyat ilmdan ustunmi?»' },
          { e: '🎨', t: 'Ijodiy', d: 'Erkin mavzu, obrazli bayon: «Mening Na’matagim».' },
        ],
      },
      {
        title: 'Inshoning skeleti',
        emoji: '🦴',
        steps: [
          { e: '🚪', t: 'Kirish', d: 'Mavzuga olib kiruvchi fikr + asosiy tezis (bir gapda).' },
          { e: '1️⃣', t: '1-dalil', d: 'Fikr → asardan misol → izoh.' },
          { e: '2️⃣', t: '2-dalil', d: 'Yana bir tomon → misol → izoh.' },
          { e: '3️⃣', t: '3-dalil yoki qarshi fikr', d: 'Qarshi fikrni ko‘rsatib, uni rad eting.' },
          { e: '🏁', t: 'Xulosa', d: 'Tezisni yangi so‘zlar bilan takrorlang + bugungi hayot bilan bog‘lang.' },
        ],
      },
      {
        title: 'Mavzular',
        emoji: '🎡',
        text: 'Birini tanlang yoki baraban yordamida taqsimlang:',
        cards: [
          { e: '🔭', t: '«Ulug‘bekning haqiqiy xazinasi»', d: 'Oltinmi yoki ilmmi?' },
          { e: '🌸', t: '«Na’matak — bardosh ramzi»', d: 'Oybek she’ri va hayot.' },
          { e: '⛏️', t: '«Eng dahshatli yirtqich — qo‘rquv»', d: 'Akbarali qissasi asosida.' },
          { e: '🌳', t: '«Ildiz va avlod»', d: '«Chinor» va Ochil buva.' },
          { e: '🤝', t: '«Ustoz va shogird»', d: 'Ulug‘bek — Ali Qushchi, Elbek — Elomon.' },
          { e: '💌', t: '«Sadoqat — haqiqat singari ezgu»', d: 'Oybek va Zarifa.' },
        ],
      },
      {
        title: 'Bog‘lovchi iboralar banki',
        emoji: '🔗',
        table: {
          head: ['Vazifa', 'Iboralar'],
          rows: [
            ['Fikr boshlash', 'Menimcha... / Shuni ta’kidlash joizki...'],
            ['Dalil keltirish', 'Bunga misol sifatida... / Asarda aytilishicha...'],
            ['Qarama-qarshi fikr', 'Biroq... / Boshqa tomondan qaraganda...'],
            ['Xulosa', 'Xulosa qilib aytganda... / Demak...'],
          ],
        },
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Mavzuning ochilishi va tezisning aniqligi', '10'],
            ['Dalillar: asar matnidan misollar', '10'],
            ['Tuzilma va mantiqiy izchillik', '10'],
            ['Nutq boyligi va uslub', '10'],
            ['Imlo va tinish belgilari', '10'],
          ],
        },
        mission: { t: 'Yozish vaqti', d: 'Avval 3 daqiqada reja tuzing, so‘ng inshoni yozing. Oxirgi 3 daqiqa — tekshirish!', sec: 1800 },
      },
    ],
    pairs: [
      ['Tezis', 'asosiy fikr'],
      ['Dalil', 'fikrni isbotlovchi misol'],
      ['Xulosa', 'yakuniy fikr'],
      ['Munozarali insho', 'fikrni himoya qilish'],
      ['Tahliliy insho', 'asar yoki obrazni tahlil'],
      ['Ijodiy insho', 'erkin, obrazli bayon'],
    ],
    quiz: [
      { q: 'Inshoda asosiy fikr nima deyiladi?', options: ['tezis', 'epigraf', 'reja', 'sarlavha'], answer: 0 },
      { q: 'Dalil qanday tuziladi?', options: ['fikr → misol → izoh', 'faqat misol', 'faqat fikr', 'savol → javob'], answer: 0 },
      { q: 'Xulosada nima qilinadi?', options: ['tezis yangi so‘zlar bilan takrorlanadi', 'yangi mavzu boshlanadi', 'asar qayta hikoya qilinadi', 'savol beriladi'], answer: 0 },
      { q: '«Biroq», «boshqa tomondan» — qanday ibora?', options: ['qarama-qarshi fikr', 'xulosa', 'kirish', 'dalil'], answer: 0 },
      { q: 'Taassurotdan farqli, inshoda birinchi o‘rinda nima turadi?', options: ['fikr va dalil', 'his-tuyg‘u', 'qofiya', 'rasm'], answer: 0 },
    ],
    sort: {
      categories: ['Kirishga mos', 'Xulosaga mos'],
      items: [
        { text: 'Bugun men ... haqida fikr yuritmoqchiman', cat: 0 }, { text: 'Xulosa qilib aytganda...', cat: 1 },
        { text: 'Inson uchun eng aziz narsa nima?', cat: 0 }, { text: 'Demak, ...', cat: 1 },
        { text: 'Shuni ta’kidlash joizki...', cat: 0 }, { text: 'Asar menga ... ni o‘rgatdi', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Insho tuzilmasi', items: ['Kirish va tezis', '1-dalil', '2-dalil', 'Qarshi fikr va uni rad etish', 'Xulosa'] },
    ],
    qa: [
      { q: 'Yaxshi tezis qanday bo‘ladi?', a: 'Aniq, qisqa, bahsga loyiq va asar bilan bog‘liq.' },
      { q: 'Nega qarshi fikrni ham keltirish kerak?', a: 'Bu fikrni yanada ishonarli qiladi — siz boshqa tomonni ham ko‘rganingizni ko‘rsatadi.' },
      { q: 'Inshoda asardan qancha misol keltirish kerak?', a: 'Har bir dalil uchun kamida bitta.' },
    ],
    odd: [
      { items: ['kirish', 'dalil', 'xulosa', 'qofiya'], answer: 3, why: 'Qofiya inshoga emas, she’rga xos.' },
    ],
    debate: [
      { claim: 'Inshoni rejasiz yozish ham mumkin.', pro: 'Ilhom kelsa, reja shart emas.', con: 'Rejasiz insho tarqoq bo‘ladi, mantiq yo‘qoladi.' },
    ],
    creative: [
      { task: 'Tanlagan mavzungiz uchun bir gapli kuchli tezis yozing va sinfga o‘qing.', time: 90 },
    ],
  },

  /* ===================== 28. Besh ganj, Egiz el, Salom ===================== */
  {
    id: 'ad9-yelkadosh-1',
    source: 'II chorak • 28-dars • 103–105-betlar',
    title: 'Yelkadosh tog‘lar: Nodir Jonuzoq va Boydulla Sarno‘g‘ayev',
    short: '«Besh ganj», «Egiz el» va qirg‘iz shoirining «Salom» she’ri: qardosh xalqlar do‘stligi',
    theme: { emoji: '🏔️', grad: 'from-sky-700 via-teal-500 to-emerald-400', border: 'border-teal-200', tag: 'Qardosh xalqlar adabiyoti' },
    lesson: [
      {
        title: 'Yelkadosh tog‘lar',
        emoji: '🗺️',
        text: 'Markaziy Osiyoda o‘zbek, qirg‘iz, tojik, qozoq, turkman, qoraqalpoq xalqlari asrlar davomida ahil-inoq yashab keladi. Ularning adabiyoti ham tog‘lar kabi yelkama-yelka turadi.',
        cards: [
          { e: '🏡', t: 'O‘zbek', d: 'Navoiy' },
          { e: '🦅', t: 'Qirg‘iz', d: '«Manas»' },
          { e: '🐎', t: 'Qozoq', d: 'Abay' },
          { e: '🐫', t: 'Turkman', d: 'Maxtumquli' },
          { e: '⛰️', t: 'Tojik', d: 'Jomiy' },
          { e: '🏜️', t: 'Qoraqalpoq', d: 'Berdaq, Ajiniyoz' },
        ],
      },
      {
        title: '«Besh ganj» — besh xazina',
        emoji: '💎',
        text: 'Nodir Jonuzoq besh xalqni Navoiyning besh dostoni — «Xamsa»dek bir halqaga tizilgan besh ganj (xazina)ga o‘xshatadi. Har band oxirida xalqlar nomi yangi tartibda takrorlanadi.',
        quote: { text: 'Musht bo‘lib tugilgan yondosh besh barmoq', by: 'Nodir Jonuzoq, «Besh ganj»' },
        reveal: [{ q: 'Nega xalqlar nomi har bandda boshqa tartibda keladi?', a: 'Hech biri birinchi yoki oxirgi emas — hamma teng! Bu tenglik va hurmat ramzi.' }],
      },
      {
        title: 'Umumiy qadriyatlar',
        emoji: '🔗',
        table: {
          head: ['Belgi', 'Ma’nosi'],
          rows: [
            ['Go‘ro‘g‘li', 'barcha turkiy xalqlarning umumiy dostoni'],
            ['Yassaviy', 'Haq sari yo‘l ko‘rsatgan mutafakkir'],
            ['Abay o‘lanlari', 'qozoq shoirining qo‘shiqlari'],
            ['Jomiy', 'Navoiyning ustozi, tojik-fors shoiri'],
            ['Manas', 'qirg‘izlarning buyuk dostoni'],
          ],
        },
      },
      {
        title: 'Etnografik so‘zlar',
        emoji: '🧶',
        reveal: [
          { q: 'Kigiz', a: 'Jundan bosib tayyorlanadigan to‘shama — ko‘chmanchi hayotning ramzi.' },
          { q: 'O‘zan', a: 'Turkman baxshilari; qo‘shiq-doston ijrochisi.' },
          { q: 'Qimiz', a: 'Biya sutidan tayyorlanadigan ichimlik.' },
          { q: 'Shirdoq', a: 'Naqshli kigiz gilam (qirg‘iz, qozoqlarda).' },
        ],
      },
      {
        title: '«Egiz el»',
        emoji: '👯',
        text: 'Shoir Qoratovni yerga ko‘kdan tushgan ulkan qo‘bizga o‘xshatadi. Berdaq va Ajiniyoz nazm cho‘qqisida o‘tov qurgan. O‘zbek va qoraqalpoq — egiz xalqlar.',
        reveal: [{ q: '«Egiz el» tushunchasini izohlang', a: 'Bir onadan tug‘ilgandek yaqin: tili, urf-odati, tarixi va taqdiri bir-biriga chambarchas.' }],
      },
      {
        title: 'Qirg‘izdan «Salom»',
        emoji: '👋',
        text: 'Qirg‘iziston xalq shoiri Boydulla Sarno‘g‘ayev (1932–2004) o‘zbek xalqiga, Toshkent, Samarqand, Sirdaryo, Mir Alisher diyoriga salom yo‘llaydi va o‘zbekni O‘sh, Arslonbob, Talasga mehmonga chorlaydi.',
        cards: [
          { e: '🚪', t: 'Toshkent', d: '«Qadim Sharqning darvozasi»' },
          { e: '🌊', t: 'Sirdaryo', d: 'Paxta ekib, Norindan suv ichadi' },
          { e: '🕌', t: 'Samarqand', d: '«Bobokalon» shahar' },
          { e: '✂️', t: '«Qaychiquda elatmiz»', d: 'Quda-anda bo‘lgan, qarindosh xalqmiz' },
        ],
        mission: { t: 'Jadval', who: '6 guruh', d: 'Har guruh bir xalqni olsin: she’rlardan shu xalqqa oid kalit so‘zlarni toping.', sec: 240 },
      },
    ],
    pairs: [
      ['Nodir Jonuzoq', '«Besh ganj», «Egiz el»'],
      ['Boydulla Sarno‘g‘ayev', '«Salom» she’ri'],
      ['Besh ganj', 'besh xazina — besh xalq'],
      ['Kigiz', 'jundan bosilgan to‘shama'],
      ['Qimiz', 'biya sutidan ichimlik'],
      ['Berdaq, Ajiniyoz', 'qoraqalpoq shoirlari'],
      ['«Manas»', 'qirg‘iz dostoni'],
      ['Abay', 'qozoq shoiri'],
    ],
    quiz: [
      { q: '«Besh ganj» she’rida besh xalq nimaga o‘xshatiladi?', options: ['Navoiyning besh dostoniga', 'besh daryoga', 'besh tog‘ga', 'besh yulduzga'], answer: 0 },
      { q: '«Egiz el» qaysi xalqqa bag‘ishlangan?', options: ['qoraqalpoq', 'qozoq', 'tojik', 'turkman'], answer: 0 },
      { q: 'Sarno‘g‘ayev Toshkentni nima deb ataydi?', options: ['Qadim Sharqning darvozasi', 'Oltin vodiy', 'Bobokalon', 'Gulshan'], answer: 0 },
      { q: 'Boydulla Sarno‘g‘ayev qaysi xalq shoiri?', options: ['qirg‘iz', 'qozoq', 'turkman', 'tojik'], answer: 0 },
      { q: '«Qimiz» nima?', options: ['biya sutidan ichimlik', 'gilam', 'cholg‘u', 'kiyim'], answer: 0 },
      { q: 'Qoratov nimaga o‘xshatiladi?', options: ['ulkan qo‘bizga', 'o‘tovga', 'tuyaga', 'qal’aga'], answer: 0 },
    ],
    sort: {
      categories: ['Shaxslar', 'Etnografik so‘zlar'],
      items: [
        { text: 'Go‘ro‘g‘li', cat: 0 }, { text: 'kigiz', cat: 1 },
        { text: 'Abay', cat: 0 }, { text: 'qimiz', cat: 1 },
        { text: 'Jomiy', cat: 0 }, { text: 'shirdoq', cat: 1 },
        { text: 'Maxtumquli', cat: 0 }, { text: 'o‘zan', cat: 1 },
      ],
    },
    qa: [
      { q: 'Shoir xalqlarni bir tan-u bir jon deb tasvirlashi bugun nega muhim?', a: 'Millatlararo do‘stlik, tinchlik va hamkorlik uchun.' },
      { q: '«Qadim Sharqning darvozasi» nega Toshkent?', a: 'Buyuk ipak yo‘lidagi muhim shahar, savdo va madaniyat chorrahasi.' },
      { q: 'Go‘ro‘g‘li, Abay, Yassaviy, Jomiy, Navoiy orqali shoir qanday g‘oyani ilgari suradi?', a: 'Xalqlarimizning adabiy, ma’naviy merosi umumiy.' },
    ],
    odd: [
      { items: ['o‘zbek', 'qirg‘iz', 'qozoq', 'yapon'], answer: 3, why: 'Yapon xalqi «yelkadosh tog‘lar» qatoriga kirmaydi.' },
      { items: ['Toshkent', 'Samarqand', 'O‘sh', 'Parij'], answer: 3, why: 'Parij she’rda tilga olinmagan.' },
    ],
    debate: [
      { claim: 'Qo‘shni xalqlar adabiyotini o‘rganish shart.', pro: 'Bu do‘stlik va o‘zaro tushunish asosi.', con: 'Avval o‘z adabiyotimizni chuqur bilishimiz kerak.' },
    ],
    creative: [
      { task: 'Qo‘shni xalqqa 2 misralik «salom» yozing.', time: 90 },
    ],
  },

  /* ===================== 29. Qiz quvdi, Ko‘ring ===================== */
  {
    id: 'ad9-yelkadosh-2',
    source: 'II chorak • 29-dars • 106–109-betlar',
    title: 'O‘ljas Sulaymon. «Qiz quvdi». Maxtumquli. «Ko‘ring»',
    short: 'Qozoq shoirining o‘yin-she’ri va turkman mutafakkirining mard va nomard haqidagi o‘gitlari',
    theme: { emoji: '🏇', grad: 'from-orange-600 via-red-500 to-emerald-600', border: 'border-orange-200', tag: 'Qozoq va turkman adabiyoti' },
    lesson: [
      {
        title: '«Qiz quvdi» — qanday o‘yin?',
        emoji: '🏇',
        text: '«Qiz quvdi» — qozoq, qirg‘iz, qoraqalpoqlarga xos milliy o‘yin. Asosan Navro‘z sayillarida o‘tkazilgan. Yigit otda ketayotgan qizga yetib olishi kerak; qiz esa uni qamchi bilan savalashga harakat qiladi. Bu o‘yin yor tanlashga ham o‘tadi.',
        facts: [
          { n: '1936', l: 'O‘ljas Sulaymon tug‘ilgan yil' },
          { n: '«Az i Ya»', l: 'mashhur asari' },
          { n: 'Shavkat Rahmon', l: 'she’rni o‘zbekchaga tarjima qilgan' },
        ],
      },
      {
        title: 'Qizning ovozi',
        emoji: '💬',
        text: 'She’r qiz tilidan aytiladi. U yigitni chaqiradi: oshiq bo‘lsang, otni ayamay quvib yet! Ammo yigit yana ortda qoldi...',
        reveal: [
          { q: 'Qiz otining yag‘ridan qon sizishi nimaning ifodasi?', a: 'Qiz otni qattiq qamchilagan — u g‘alaba uchun emas, yigit yetib olsin deb kutib, alam bilan chopgan bo‘lishi ham mumkin. Bahslashing!' },
          { q: 'Qiz g‘olib bo‘lsa ham nega yuzlari «ol» (qizil) bo‘ldi?', a: 'Uyalganidan va yigitga achinganidan — u aslida yutqazishni istagan edi.' },
          { q: 'Qiz kimlardan gina qiladi?', a: '«Yomonlar»dan — dovyurak yigitga yaxshi ot emas, eshak berib qo‘yganlardan. Yigitning aybi emas!' },
        ],
      },
      {
        title: 'Barchin va Qiz quvdi',
        emoji: '🔗',
        vs: {
          q: 'Taqqoslang',
          a: { t: '🌹 Barchin (Alpomish)', pts: ['Boychiborga yig‘lab o‘tinadi', 'Yori g‘alaba qozonishini istaydi', 'G‘alaba keldi'] },
          b: { t: '🏇 Qiz quvdi qizi', pts: ['Yigitni chaqirib, dalda beradi', 'Yori yetib olishini istaydi', 'Yigit ortda qoldi'] },
        },
      },
      {
        title: 'Maxtumquli Firog‘iy (1733–1783)',
        video: AD9_MEDIA.maxtumquliFilm,
        emoji: '📜',
        cards: [
          { e: '🏫', t: 'Ta’lim', d: 'Xivadagi Sherg‘ozi va Buxorodagi Ko‘kaldosh madrasalarida o‘qigan.' },
          { e: '✍️', t: 'Taxallus', d: 'Firog‘iy taxallusi bilan ham ijod qilgan.' },
          { e: '🎬', t: 'Film', d: '«Maxtumquli Firog‘iy» — o‘zbek va turkman kinochilari hamkorligi.' },
        ],
      },
      {
        title: '«Ko‘ring»: kimni qanday sinash kerak?',
        emoji: '👀',
        poem: {
          lines: [
            'Har yigitning aslin bilay desangiz,',
            'Ma’rakada o‘tirib-turishin ko‘ring.',
            'Birov bilan oshno bo‘lay desangiz,',
            'Avval o‘z so‘zida turishin ko‘ring.',
          ],
          author: 'Maxtumquli (Jumaniyoz Sharipov tarjimasi)',
        },
        reveal: [{ q: 'Bu bandda aytilgan mardlik xislati bugun ham dolzarbmi?', a: 'Ha: odamni gapi emas, xulqi va so‘zida turishi ko‘rsatadi — do‘st tanlashning abadiy qoidasi.' }],
      },
      {
        title: 'Mard va nomard',
        emoji: '⚖️',
        vs: {
          q: 'Maxtumquli tasviri',
          a: { t: '🦁 Mard yigit', pts: ['So‘zida turadi', 'Mehmondo‘st — chor atrofdan mehmon keladi', 'Ko‘ngli doim yoz, ginasi oz', 'Ishi tushsa — Xudodan ko‘radi'] },
          b: { t: '🦊 Nomard', pts: ['O‘limdan qochadi', 'Uyiga kelsa zahrini sochadi', 'Mehmondan qochadi', 'Har kuni urush'] },
        },
      },
      {
        title: 'Ijtimoiy adolat',
        audio: AD9_MEDIA.koring,
        emoji: '🏛️',
        cards: [
          { e: '💰', t: 'Zakotsiz boy', d: 'Tangri undan bezor — siz ham undan qoching.' },
          { e: '🌾', t: 'Zolim savdogar', d: 'G‘allani arzon olib, qimmat sotadi.' },
          { e: '🪙', t: 'Sudxo‘r', d: 'Halol tillani harom foydaga beradi.' },
          { e: '🧺', t: 'Iflos boyvachcha', d: 'Bir pul tushsa, ko‘ksini ochib kezadi.' },
        ],
        mission: { t: 'Yozma ish', d: 'Birinchi banddagi mardlik xislati bugun ham dolzarbmi? 6–7 gapda yozing. Tavsiya: «Ko‘ring» qo‘shig‘ini tinglang (Komiljon Otaniyozov, Ruxsora Otajonova).', sec: 360 },
      },
    ],
    pairs: [
      ['O‘ljas Sulaymon', 'qozoq shoiri, «Qiz quvdi»'],
      ['Maxtumquli', 'turkman mutafakkiri, «Ko‘ring»'],
      ['Firog‘iy', 'Maxtumqulining taxallusi'],
      ['Qiz quvdi', 'Navro‘zdagi otliq o‘yin'],
      ['Shavkat Rahmon', '«Qiz quvdi» tarjimoni'],
      ['Jumaniyoz Sharipov', '«Ko‘ring» tarjimoni'],
      ['Sudxo‘r', 'foizga qarz beruvchi'],
    ],
    quiz: [
      { q: '«Qiz quvdi» o‘yini qachon o‘tkazilgan?', options: ['Navro‘z sayillarida', 'qishda', 'to‘ylarda faqat', 'Ramazonda'], answer: 0 },
      { q: 'She’rda yigitga nima berilgan?', options: ['eshak', 'tulpor', 'tuya', 'arava'], answer: 0 },
      { q: 'Maxtumquli qaysi madrasalarda o‘qigan?', options: ['Sherg‘ozi va Ko‘kaldosh', 'Ulug‘bek va Sherdor', 'Mir Arab va Tillakori', 'Ayo Sofiya'], answer: 0 },
      { q: 'Maxtumqulining fikricha, do‘st tanlashda nimaga qarash kerak?', options: ['o‘z so‘zida turishiga', 'boyligiga', 'kiyimiga', 'bo‘yiga'], answer: 0 },
      { q: 'Nomard mehmonga qanday munosabatda?', options: ['mehmondan qochadi', 'mehmon kutadi', 'sovg‘a beradi', 'kuzatadi'], answer: 0 },
      { q: 'Kimdan Tangri bezor?', options: ['zakotsiz boydan', 'kambag‘aldan', 'mehmondan', 'yo‘lovchidan'], answer: 0 },
      { q: 'Maxtumquli yashagan davr:', options: ['1733–1783', '1441–1501', '1905–1968', '1936'], answer: 0 },
    ],
    sort: {
      categories: ['Mard yigit', 'Nomard'],
      items: [
        { text: 'so‘zida turadi', cat: 0 }, { text: 'o‘limdan qochadi', cat: 1 },
        { text: 'mehmondo‘st', cat: 0 }, { text: 'mehmondan qochadi', cat: 1 },
        { text: 'ko‘ngli doim yoz', cat: 0 }, { text: 'uyida zahrini sochadi', cat: 1 },
        { text: 'ginasi oz', cat: 0 }, { text: 'har kuni urush', cat: 1 },
      ],
    },
    qa: [
      { q: '«Qadrdon qardoshdan uzoqda turib, qadrsiz yot bilan qarindosh bo‘lib» misralarini sharhlang.', a: 'Yaqinlarini qadrlamay, begonalarga ergashgan odam baxt topmaydi.' },
      { q: 'Maxtumquli ijtimoiy adolatga qanday yondashgan?', a: 'Zakotsiz boy, zolim savdogar, sudxo‘rni qoralaydi; halollikni ulug‘laydi.' },
      { q: 'Qiz yigitga «Seni sevaman» demasa, muhabbatini nima ko‘rsatardi?', a: 'Uni chaqirishi, kutishi, dalda berishi, yuzining qizarishi.' },
    ],
    odd: [
      { items: ['zakotsiz boy', 'sudxo‘r', 'zolim savdogar', 'mehmondo‘st'], answer: 3, why: 'Mehmondo‘stlik — mard yigit xislati.' },
    ],
    debate: [
      { claim: 'Odamni birinchi taassurot bilan baholash mumkin.', pro: 'Ma’rakadagi xulqi ko‘p narsani aytadi.', con: 'Maxtumquli: «Avval so‘zida turishini ko‘ring» — vaqt kerak.' },
    ],
    creative: [
      { task: '«... desangiz, ... ko‘ring» qolipida o‘z o‘gitingizni 2 misrada yozing.', time: 120 },
    ],
  },

  /* ===================== 30. Loyiq Sherali, Kengesboy Karimov ===================== */
  {
    id: 'ad9-yelkadosh-3',
    source: 'II chorak • 30-dars • 109–113-betlar',
    title: 'Loyiq Sherali. «Ey tilsiz daraxt», «Ertani o‘ylab». Kengesboy Karimov. «Yoshlik so‘qmog‘i»',
    short: 'Tojik shoirining falsafiy she’rlari va qoraqalpoq shoirining yoshlik sog‘inchi',
    theme: { emoji: '🌲', grad: 'from-green-900 via-emerald-700 to-amber-400', border: 'border-emerald-200', tag: 'Tojik va qoraqalpoq adabiyoti' },
    lesson: [
      {
        title: 'Loyiq Sherali (1941–2000)',
        emoji: '✍️',
        facts: [
          { n: '20+', l: 'she’riy to‘plam' },
          { n: '50+', l: 'tilga tarjima qilingan' },
          { n: '⛰️', l: 'Tojikiston xalq shoiri' },
        ],
        text: '«Yo‘lovchi», «Ko‘ngil koshonasi», «Quyosh yomg‘iri», «Shohnoma»dan ilhom», «Men va daryo» to‘plamlari muallifi. Uning ijodi tojik adabiyotini dunyoga tanitdi.',
      },
      {
        title: '«Ey tilsiz daraxt»',
        emoji: '🌳',
        text: 'Daraxtning o‘zidan bolta sopi yasaladi — va o‘sha bolta uning ildizini kesadi. Tanasidan dor yog‘ochi, tobut yasaladi. Shoir so‘raydi: tiling bo‘lsa, so‘yla! Barglaring — tiling emasmi?',
        quote: { text: 'Ayt, tiling emasmi axir barglaring?', by: 'Loyiq Sherali (Odil Ikrom tarjimasi)' },
      },
      {
        title: 'Ramzlarni yeching',
        emoji: '🗝️',
        reveal: [
          { q: '🪓 «O‘zingdan chiqarib bolta sopini, ildizing kesishar»', a: 'Eng katta zarar ko‘pincha o‘zingdan chiqqan, o‘zing tarbiyalagan odamdan keladi. Xalq maqoli: «Boltaning sopi o‘zidan».' },
          { q: '🌳 Tilsiz daraxt kim?', a: 'Jabrini aytolmaydigan mazlum inson, xalq yoki tabiat.' },
          { q: '🍃 Barglar — til', a: 'Daraxt baribir «gapiradi»: shitirlashi, gullashi — uning tili. Har kim o‘z yo‘li bilan haqiqatni aytadi.' },
          { q: '🛏️ Daraxtdan beshik ham yasaladi', a: 'Darslik eslatmasi: daraxt nafaqat o‘lim (dor, tobut), balki hayot (beshik) ramzi ham!' },
        ],
      },
      {
        title: '«Ertani o‘ylab»',
        emoji: '🌅',
        text: 'Otalar avlodlar qalbi or-nomusga to‘lsin deb dor ostiga ham jim bordi, onalar jigar qonini ichdi. Ular hamma azobni «ertani o‘ylab» ko‘tardi.',
        vs: {
          q: 'She’rdagi kontrast',
          a: { t: '⬛ Qaro', pts: ['onalarning ko‘rgan kunlari', 'dushman o‘qi', 'dor'] },
          b: { t: '⬜ Oq', pts: ['go‘daklarning ichgan suti', 'or-nomus', 'kelajak'] },
        },
        reveal: [{ q: '«Go‘daklarning ichgan suti oq edi» — ramziy ma’nosi?', a: 'Ota-onalar qanchalik qora kunlarni ko‘rmasin, farzandlariga pok, halol hayot va toza tarbiya berdi.' }],
      },
      {
        title: 'Kengesboy Karimov (1948)',
        emoji: '🌊',
        cards: [
          { e: '🏅', t: 'Unvonlar', d: 'Qoraqalpog‘iston xalq shoiri, O‘zbekiston xalq yozuvchisi.' },
          { e: '📚', t: 'To‘plamlar', d: '«Oraliqlar», «Vaqt minorasi», «Oroldan keldim», «Ko‘ngil mulki».' },
          { e: '📖', t: 'Roman', d: '«Og‘abiy» — Orolbo‘yi xalqi yo‘lboshchisi haqida dilogiya.' },
        ],
      },
      {
        title: '«Yoshlik so‘qmog‘i»',
        video: AD9_MEDIA.yoshlik,
        emoji: '🛤️',
        text: 'Shoir bir kuni ko‘zguga qarab, oqargan sochlarini ko‘radi va yoshlik so‘qmog‘ini eslaydi: ilk muhabbat, uyqusiz tunlar, maktublar, ilk she’rlar, to‘ng‘ich qo‘shiqlar...',
        steps: [
          { e: '🪞', t: 'Ko‘zgu', d: 'Sochini tarab, o‘ylanib qoladi.' },
          { e: '🌹', t: 'Ilk muhabbat', d: 'Qizil guldek nozanin qiz.' },
          { e: '✉️', t: 'Maktublar', d: 'Ilk she’rlar, to‘ng‘ich qo‘shiqlar.' },
          { e: '🏰', t: 'Orzular qal’asi', d: 'Yoshlik orzuga ergashib ketdi.' },
          { e: '👦', t: '«Qora bola»', d: 'Taniysanmi? — bu shoirning o‘zi, yoshlikdagi qiyofasi.' },
        ],
        reveal: [{ q: 'She’rdagi ustuvor tuyg‘u qaysi?', a: 'Sog‘inch va armon — ammo iliq, mehrli sog‘inch.' }],
        mission: { t: 'Tanlov topshiriq', d: '1) Xurshid Rasulovning «Yoshlik bizni tashlab ketadi» qo‘shig‘ini tinglab, karaoke tarzida ayting yoki 2) qo‘shiq bilan she’rni qiyoslab taassurot yozing. Bo‘limdagi she’rlardan birini yod oling!', sec: 300 },
      },
    ],
    pairs: [
      ['Loyiq Sherali', 'tojik shoiri'],
      ['Kengesboy Karimov', 'qoraqalpoq shoiri'],
      ['«Ey tilsiz daraxt»', 'bolta sopi va ildiz'],
      ['«Ertani o‘ylab»', 'otalar va onalar fidoyiligi'],
      ['«Yoshlik so‘qmog‘i»', 'yoshlik sog‘inchi'],
      ['Odil Ikrom', 'Loyiq Sherali tarjimoni'],
      ['«Og‘abiy»', 'Kengesboy Karimov romani'],
    ],
    quiz: [
      { q: 'Loyiq Sherali qaysi xalq shoiri?', options: ['tojik', 'qirg‘iz', 'turkman', 'qozoq'], answer: 0 },
      { q: 'Daraxtning ildizini nima kesadi?', options: ['o‘zidan chiqqan bolta sopi', 'shamol', 'suv', 'olov'], answer: 0 },
      { q: 'Shoir daraxtning tili deb nimani aytadi?', options: ['barglarini', 'ildizini', 'shoxlarini', 'mevasini'], answer: 0 },
      { q: '«Ertani o‘ylab»da go‘daklarning suti qanday?', options: ['oq', 'qaro', 'achchiq', 'issiq'], answer: 0 },
      { q: 'Kengesboy Karimovning romani:', options: ['«Og‘abiy»', '«Chinor»', '«Qutlug‘ qon»', '«Manas»'], answer: 0 },
      { q: '«Yoshlik so‘qmog‘i»da shoir nimaga qarab o‘ylanadi?', options: ['ko‘zguga', 'daraxtga', 'daryoga', 'osmonga'], answer: 0 },
      { q: 'She’r oxiridagi «qora bola» kim?', options: ['shoirning yoshlikdagi o‘zi', 'qo‘shni bola', 'o‘g‘li', 'do‘sti'], answer: 0 },
    ],
    sort: {
      categories: ['Loyiq Sherali', 'Kengesboy Karimov'],
      items: [
        { text: 'tilsiz daraxt', cat: 0 }, { text: 'yoshlik so‘qmog‘i', cat: 1 },
        { text: 'bolta sopi', cat: 0 }, { text: 'ilk maktublar', cat: 1 },
        { text: 'otalar dor ostida', cat: 0 }, { text: 'qora bola', cat: 1 },
        { text: '«Shohnoma»dan ilhom', cat: 0 }, { text: '«Oroldan keldim»', cat: 1 },
      ],
    },
    qa: [
      { q: '«Nechuk savdo? Nechuk kemtik dunyo bu?» savolining falsafiy ma’nosi?', a: 'Dunyo nohaq: yaxshilik qilganga yomonlik qaytadi — shoir bu adolatsizlikdan hayratda.' },
      { q: '«Or-nomus» va «oriyat» avlodlar uchun nega muhim?', a: 'Bu ota-bobolardan qolgan eng qimmat meros, insonni inson qiladigan qadriyat.' },
      { q: '«Ko‘ngilda ochilgan oltin eshiklar» qaysi tuyg‘ular uchun?', a: 'Muhabbat, ilhom, orzu — yoshlikning eng yorqin tuyg‘ulari.' },
    ],
    odd: [
      { items: ['dor', 'tobut', 'bolta', 'kitob'], answer: 3, why: 'Kitob «Ey tilsiz daraxt»da tilga olinmaydi (garchi u ham daraxtdan yasaladi!).' },
    ],
    debate: [
      { claim: 'Yoshlik — hayotning eng baxtli davri.', pro: 'Orzular, muhabbat, kuch — hammasi yoshlikda.', con: 'Har bir yoshning o‘z baxti bor; Ochil buva 93 yoshda ham hayotga oshiq.' },
    ],
    creative: [
      { task: 'O‘zingizning «bolalik so‘qmog‘ingiz»dan bir xotirani 3 gapda yozing.', time: 120 },
      { task: 'Daraxt tilidan 2 gapli «arznoma» yozing.', time: 90 },
    ],
  },
];

const ADABIYOT_9_P4 = [
  /* ===================== 31. 2-CHSB ===================== */
  {
    id: 'ad9-chsb-2',
    source: 'II chorak • 31-dars • 2-CHSB (40 ball)',
    title: '2-CHSB. II chorak bo‘yicha summativ baholash',
    short: 'Oybek, «Ulug‘bek xazinasi», qardosh xalqlar adabiyoti bo‘yicha takrorlash va yozma ish',
    theme: { emoji: '🏁', grad: 'from-slate-900 via-violet-800 to-fuchsia-600', border: 'border-fuchsia-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'II chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '💌', t: 'Oybek', d: '«Uzoqdan turib...», «Na’matak», «Yig‘i kelmaydi sira», «Yor keldi...»' },
          { e: '🔭', t: 'Odil Yoqubov. «Ulug‘bek xazinasi»', d: 'Ulug‘bek, Ali Qushchi, Abdullatif, kitoblar xazinasi.' },
          { e: '🖊️', t: '2-BSB. Insho', d: 'Tezis, dalil, xulosa.' },
          { e: '🏔️', t: 'Yelkadosh tog‘lar', d: 'Nodir Jonuzoq, Sarno‘g‘ayev, O‘ljas Sulaymon, Maxtumquli, Loyiq Sherali, Kengesboy Karimov.' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: '«Na’matak» qayerda va qachon yozilgan?', a: 'Chimyonda, 1936-yilda.' },
          { q: 'Ulug‘bek o‘zining chin boyligi deb nimani bilgan?', a: 'Ilm xazinasini — asarlari, kutubxonasi, rasadxonasini.' },
          { q: 'Kitoblar qayerga yashirildi?', a: '«Ajdar g‘or»ga, 16 sandiqda.' },
          { q: '«Ko‘ring» she’rining muallifi?', a: 'Turkman mutafakkiri Maxtumquli.' },
          { q: '«Besh ganj»da besh xalq nimaga o‘xshatiladi?', a: 'Navoiyning besh dostoniga.' },
          { q: '«Ko‘zlari cho‘lpondek» — qaysi san’at?', a: 'Tashbeh (o‘xshatish).' },
        ],
      },
      {
        title: 'Qahramonlar galereyasi',
        emoji: '🖼️',
        cards: [
          { e: '👑', t: 'Mirzo Ulug‘bek', d: 'Olim va hukmdor; ilmni taxtdan ustun qo‘ydi.' },
          { e: '🔭', t: 'Ali Qushchi', d: 'Sodiq shogird; ilm xazinasini asradi.' },
          { e: '🦅', t: 'Abdullatif', d: 'Mutaassib shahzoda; otasiga qarshi chiqdi.' },
          { e: '🐍', t: 'Sayid Abbos', d: 'Xun dovlagan qotil.' },
          { e: '🌸', t: 'Na’matak', d: 'Qoya labida gullagan bardosh ramzi.' },
          { e: '🏇', t: 'Qiz quvdi qizi', d: 'Yigitga dalda bergan oshiq qiz.' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 10 ta savol', '10'],
            ['2', 'Moslashtirish: asar — muallif — xalq', '5'],
            ['3', 'She’rdan badiiy san’at topish (tashbeh, kontrast, takror)', '10'],
            ['4', 'Qisqa javob: 3 ta savolga 2–3 gapdan', '9'],
            ['5', 'Ijodiy: «Ulug‘bek va Ali Qushchi»ga munosabat (5–6 gap)', '6'],
          ],
        },
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling. Diqqat bilan o‘qing, vaqtni taqsimlang, oxirida tekshiring. Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Oybek', '«Na’matak»'],
      ['Odil Yoqubov', '«Ulug‘bek xazinasi»'],
      ['Maxtumquli', '«Ko‘ring»'],
      ['O‘ljas Sulaymon', '«Qiz quvdi»'],
      ['Loyiq Sherali', '«Ey tilsiz daraxt»'],
      ['Kengesboy Karimov', '«Yoshlik so‘qmog‘i»'],
      ['Nodir Jonuzoq', '«Besh ganj»'],
      ['Boydulla Sarno‘g‘ayev', '«Salom»'],
    ],
    quiz: [
      { q: '«Uzoqdan turib...» kimga bag‘ishlangan?', options: ['Zarifa Saidnosirovaga', 'onasiga', 'Vatanga', 'Navoiyga'], answer: 0 },
      { q: 'Na’matak qayerda o‘sgan?', options: ['qoya labida', 'bog‘da', 'cho‘lda', 'daryo bo‘yida'], answer: 0 },
      { q: '«Yig‘i kelmaydi sira» qaysi lirikaga kiradi?', options: ['harbiy', 'tabiat', 'hajviy', 'falsafiy'], answer: 0 },
      { q: 'Ulug‘bekning shogirdi:', options: ['Ali Qushchi', 'Sayid Abbos', 'Mironshoh', 'Abdullatif'], answer: 0 },
      { q: 'Samarqand darvozasini kim yopdi?', options: ['dorug‘a Mironshoh', 'Ali Qushchi', 'Burhoniddin', 'Bobo Husayn'], answer: 0 },
      { q: 'Patir ichidan nima chiqdi?', options: ['maktub', 'kalit', 'javohir', 'xanjar'], answer: 0 },
      { q: '«Qiz quvdi» qaysi xalqqa xos o‘yin?', options: ['qozoq', 'yapon', 'arab', 'ingliz'], answer: 0 },
      { q: 'Maxtumqulining taxallusi:', options: ['Firog‘iy', 'Foniy', 'Lutfiy', 'Nodira'], answer: 0 },
      { q: '«O‘zingdan chiqarib bolta sopini...» qaysi she’rdan?', options: ['«Ey tilsiz daraxt»', '«Ertani o‘ylab»', '«Salom»', '«Egiz el»'], answer: 0 },
      { q: 'Insho tuzilmasida asosiy fikr nima deyiladi?', options: ['tezis', 'epigraf', 'naqarot', 'radif'], answer: 0 },
    ],
    sort: {
      categories: ['O‘zbek adabiyoti', 'Qardosh xalqlar adabiyoti'],
      items: [
        { text: 'Oybek', cat: 0 }, { text: 'Maxtumquli', cat: 1 },
        { text: 'Odil Yoqubov', cat: 0 }, { text: 'O‘ljas Sulaymon', cat: 1 },
        { text: 'Nodir Jonuzoq', cat: 0 }, { text: 'Loyiq Sherali', cat: 1 },
        { text: '«Na’matak»', cat: 0 }, { text: '«Yoshlik so‘qmog‘i»', cat: 1 },
      ],
    },
    sequences: [
      { title: 'II chorak darslari tartibi', items: ['Oybek she’rlari', 'Mirzo Ulug‘bek — ilm homiysi', '«Ulug‘bek xazinasi» (1–4)', '2-BSB. Insho', 'Yelkadosh tog‘lar'] },
    ],
    qa: [
      { q: 'Ulug‘bek va Abdullatifning asosiy ziddiyati nimada?', a: 'Ilm va ma’rifat — mutaassiblik va hokimiyat ehtirosi o‘rtasida.' },
      { q: '«Na’matak»dagi kontrastni tushuntiring.', a: 'Nafis gul va vahshiy qoya — go‘zallik og‘ir sharoitda ham yashnaydi.' },
      { q: 'Maxtumquli mard yigitni qanday tasvirlaydi?', a: 'So‘zida turadi, mehmondo‘st, ko‘ngli doim yoz.' },
    ],
    odd: [
      { items: ['Ali Qushchi', 'Qalandar', 'Temur Samarqandiy', 'Elomon'], answer: 3, why: 'Elomon — «Baxshiyona»dan, qolganlari «Ulug‘bek xazinasi»dan.' },
    ],
    debate: [
      { claim: 'II chorakning eng ta’sirli asari — «Ulug‘bek xazinasi».', pro: 'Tarix, fojia va ilm — hammasi bir asarda.', con: 'Lirik she’rlar ham qalbga kam ta’sir qilmadi.' },
    ],
    creative: [
      { task: 'II chorakdagi bir qahramonga 1 jumlali «mukofot yorlig‘i» yozing.', time: 60 },
    ],
  },

  /* ===================== 32. CHSB tahlili ===================== */
  {
    id: 'ad9-chsb-2-tahlil',
    source: 'II chorak • 32-dars • CHSB tahlili',
    title: 'CHSB tahlili: II chorak xatolari ustida ishlash',
    short: 'Tipik xatolar, badiiy san’atlarni farqlash mashqi, shaxsiy rivojlanish rejasi',
    theme: { emoji: '🧭', grad: 'from-cyan-800 via-teal-600 to-lime-400', border: 'border-teal-200', tag: 'Tahlil • O‘sish rejasi' },
    lesson: [
      {
        title: 'Natijalar — kompas',
        emoji: '🧭',
        text: 'Baho — manzil emas, kompas. U qayerda turganingizni va qaysi tomonga yurishingiz kerakligini ko‘rsatadi.',
        table: {
          head: ['Qism', 'Sinf o‘rtachasi', 'Eng ko‘p xato'],
          rows: [['Test', '…', '…'], ['Moslashtirish', '…', '…'], ['Badiiy san’at', '…', '…'], ['Qisqa javob', '…', '…'], ['Ijodiy', '…', '…']],
        },
        note: 'Jadvalni ustoz sinf natijalari asosida to‘ldiradi.',
      },
      {
        title: 'Tipik xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Mualliflarni chalkashtirish', d: 'Loyiq Sherali — tojik, Kengesboy Karimov — qoraqalpoq, O‘ljas Sulaymon — qozoq!' },
          { e: '🎭', t: 'Qahramonlarni adashtirish', d: 'Mironshoh (darvozani yopdi) va Sulton Jondor (lashkarni tashlab qochdi).' },
          { e: '🎨', t: 'San’atlarni farqlamaslik', d: 'Tashbeh, mubolag‘a, tazod, takror — har biri boshqa narsa.' },
          { e: '📚', t: 'Dalilsiz javob', d: 'Fikr + asardan misol + izoh formulasini unutmang.' },
        ],
      },
      {
        title: 'Badiiy san’atlar mashqi',
        emoji: '🎨',
        reveal: [
          { q: '«Ko‘zlari cho‘lpondek nozli sevgilim»', a: 'Tashbeh — ko‘z yulduzga o‘xshatilgan.' },
          { q: '«Ayriliq siynamga yong‘inlar soldi»', a: 'Mubolag‘a — hijron olovdek kuydiradi.' },
          { q: '«Nafis» na’matak va «vahshiy» qoya', a: 'Tazod (kontrast).' },
          { q: '«Nafis chayqaladi bir tup na’matak» — bir necha bor', a: 'Takror.' },
          { q: '«Mehr izg‘irin tekkan shamday so‘nib»', a: 'O‘xshatish (tashbeh).' },
        ],
      },
      {
        title: 'Xatolarni tuzatish qadamlari',
        emoji: '🛠️',
        steps: [
          { e: '1', t: 'Xatoni toping', d: 'Ish varaqangizdagi xatolarni belgilang.' },
          { e: '2', t: 'Sababini aniqlang', d: 'Bilmadim / shoshildim / savolni tushunmadim.' },
          { e: '3', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga yozing.' },
          { e: '4', t: 'Qoida chiqaring', d: '«Keyingi safar ... qilaman».' },
        ],
        mission: { t: 'Xatolar daftari', d: '4 qadamni ish varaqangiz bo‘yicha bajaring.', sec: 600 },
      },
      {
        title: 'III chorakka tayyorgarlik',
        emoji: '🚀',
        text: 'Keyingi chorakda bizni Alisher Navoiy va Zahiriddin Muhammad Bobur kutmoqda — mumtoz adabiyot cho‘qqilari!',
        vs: {
          q: 'O‘zingizni baholang',
          a: { t: '💪 Kuchli tomonim', pts: ['Qaysi mavzuni yaxshi tushundim?', 'Qaysi usul menga yordam berdi?'] },
          b: { t: '🎯 Rivojlantiraman', pts: ['Qaysi mavzu qiyin bo‘ldi?', 'Kimdan yordam so‘rayman?'] },
        },
        mission: { t: 'Shaxsiy reja', d: '«III chorakda men ... ga erishaman. Buning uchun har hafta ... qilaman» deb yozing.', sec: 120 },
      },
    ],
    pairs: [
      ['Tashbeh', 'o‘xshatish'],
      ['Mubolag‘a', 'bo‘rttirish'],
      ['Tazod', 'qarama-qarshilik'],
      ['Takror', 'so‘z yoki misraning qaytarilishi'],
      ['Mironshoh', 'darvozani yopgan dorug‘a'],
      ['Sulton Jondor', 'lashkarni tashlab qochgan amir'],
      ['Loyiq Sherali', 'tojik shoiri'],
    ],
    quiz: [
      { q: '«Ko‘zlari cho‘lpondek» — qaysi san’at?', options: ['tashbeh', 'tazod', 'takror', 'mubolag‘a'], answer: 0 },
      { q: '«Nafis» va «vahshiy» — qaysi san’at?', options: ['tazod', 'tashbeh', 'radif', 'saj'], answer: 0 },
      { q: 'Loyiq Sherali qaysi xalq shoiri?', options: ['tojik', 'qozoq', 'qoraqalpoq', 'turkman'], answer: 0 },
      { q: 'Lashkarni tashlab qochgan amir:', options: ['Sulton Jondor', 'Iskandar barlos', 'Idris tarxon', 'Bobo Husayn'], answer: 0 },
      { q: 'Dalil formulasi:', options: ['fikr + misol + izoh', 'faqat misol', 'faqat fikr', 'savol + savol'], answer: 0 },
    ],
    sort: {
      categories: ['Tashbeh', 'Mubolag‘a'],
      items: [
        { text: 'ko‘zlari cho‘lpondek', cat: 0 }, { text: 'siynamga yong‘inlar soldi', cat: 1 },
        { text: 'daryolar singari ko‘nglim', cat: 0 }, { text: 'bir tola sochga bog‘langan daryo', cat: 1 },
        { text: 'shamday so‘nib', cat: 0 }, { text: 'qonlar ufq ranglaridan ko‘p', cat: 1 },
      ],
    },
    qa: [
      { q: 'Siz qaysi qismda eng ko‘p xato qildingiz va nega?', a: 'Erkin javob.' },
      { q: 'Mualliflarni chalkashtirmaslik uchun nima qilish kerak?', a: '«Muallif — asar — xalq» jadvalini tuzib, takrorlash.' },
    ],
    odd: [
      { items: ['tashbeh', 'tazod', 'mubolag‘a', 'tezis'], answer: 3, why: 'Tezis — insho atamasi, qolganlari badiiy san’atlar.' },
    ],
    debate: [
      { claim: 'Xatodan qo‘rqmaslik kerak.', pro: 'Xato — o‘rganish yo‘li.', con: 'Lekin bir xatoni takrorlamaslik kerak.' },
    ],
    creative: [
      { task: 'O‘z xatongizdan bir hikmatli so‘z yasang: «Xato menga ... ni o‘rgatdi».', time: 60 },
    ],
  },

  /* ===================== 33. Xamsanavislik ===================== */
  {
    id: 'ad9-xamsa',
    source: 'III chorak • 33-dars • 114–116-betlar',
    title: 'Alisher Navoiy. Xamsanavislik an’anasi',
    short: 'Nizomiydan Navoiygacha: besh doston an’anasi, turkiy «Xamsa» va ishqning uch darajasi',
    theme: { emoji: '📜', grad: 'from-emerald-900 via-teal-700 to-amber-400', border: 'border-amber-200', tag: 'Mumtoz adabiyot • Xamsa' },
    lesson: [
      {
        title: '«Besh xazina» qanday paydo bo‘ldi?',
        emoji: '💎',
        steps: [
          { e: '1️⃣', t: 'Nizomiy Ganjaviy (1141–1209)', d: 'Ozarbayjonlik shoir 1170–1204-yillarda besh doston yozdi — «Panj ganj» (Besh xazina) yoki «Xamsa».' },
          { e: '2️⃣', t: 'Xusrav Dehlaviy (1253–1325)', d: 'Asli keshlik (shahrisabzlik) shoir Nizomiyga javob yozib, xamsanavislik an’anasini boshladi.' },
          { e: '3️⃣', t: 'Abdurahmon Jomiy', d: 'Besh dostonga yana ikkitasini qo‘shib, «Haft avrang» (Yetti taxt) deb atadi.' },
          { e: '⭐', t: 'Alisher Navoiy (1483–1485)', d: 'Turkiy tilda birinchi «Xamsa»ni yaratdi!' },
        ],
      },
      {
        title: 'An’ana qoidalari',
        emoji: '📏',
        text: 'Har bir yangi doston avvalgilarga mavzusi, obrazlari, she’riy o‘lchovi bilan mos kelishi, ayni paytda original, yangi asar bo‘lishi kerak edi.',
        table: {
          head: ['Doston', 'An’anaviy mavzu', 'Navoiyda'],
          rows: [
            ['1', 'Pand-nasihat, ta’limiy', '«Hayrat ul-abror»'],
            ['2', 'Xusrav va Shirin muhabbati', '«Farhod va Shirin»'],
            ['3', 'Layli va Majnun muhabbati', '«Layli va Majnun»'],
            ['4', 'Shoh Bahrom haqida', '«Sab’ayi sayyor»'],
            ['5', 'Shoh Iskandar haqida', '«Saddi Iskandariy»'],
          ],
        },
      },
      {
        title: 'Navoiy jasorati',
        emoji: '🦁',
        poem: {
          lines: [
            'Emas oson bu maydon ichra turmoq,',
            'Nizomiy panjasig‘a panja urmoq.',
            'Kerak sher olida ham sheri jangi,',
            'Agar sher o‘lmasa, bori palangi.',
          ],
          author: 'Alisher Navoiy, «Farhod va Shirin»',
        },
        reveal: [{ q: 'Navoiy bu misralarda nima demoqchi?', a: 'Nizomiy bilan bellashish — sher bilan olishishdek qiyin; buning uchun hech bo‘lmasa qoplondek kuchli bo‘lish kerak. Kamtarlik va jasorat birga.' }],
      },
      {
        title: 'Navoiyning yangiligi',
        emoji: '✨',
        vs: {
          q: 'Ikkinchi doston kimning nomi bilan?',
          a: { t: '👑 Ustozlarda: Xusrav', pts: ['Bosh qahramon — shoh Xusrav Parvez', 'Farhod — ikkinchi darajali obraz'] },
          b: { t: '⚒️ Navoiyda: Farhod', pts: ['Bosh qahramon — Farhod', 'Shahzodalarga o‘rnak, komil inson, oshiq'] },
        },
        note: 'Xusrav Parvez — tarixiy shaxs, 590-yilda taxtga o‘tirgan, 628-yilda o‘g‘li Sheruya buyrug‘i bilan o‘ldirilgan.',
      },
      {
        title: 'Komil inson',
        emoji: '🌟',
        rule: 'Komil inson — nafsni yenggan, ezgu axloq va ilohiy bilimlar bilan yetuklikka erishgan, o‘zini va Haqni anglagan, jamiyatga foydasi tegadigan yuksak shaxs.',
        ruleLabel: '«Xamsa»ning markaziy g‘oyasi',
        facts: [
          { n: '54', l: 'bob — «Farhod va Shirin»' },
          { n: '1484', l: 'yilda yozib tugallangan' },
          { n: '11', l: 'bob — muqaddima (kirish)' },
        ],
      },
      {
        title: 'Ishqning uch darajasi',
        emoji: '💞',
        text: 'Navoiy «Mahbub ul-qulub» asarida ishqni uch darajaga bo‘ladi:',
        cards: [
          { e: '💍', t: 'Avom ishqi', d: 'Yigit va qizning tabiiy, nikoh bilan yakunlanadigan muhabbati.' },
          { e: '🕊️', t: 'Xoslar ishqi (majoziy)', d: 'Ko‘zi, niyati, ko‘ngli pok; visol emas, ishqning o‘zi maqsad; yor qiyofasida Alloh jamolini ko‘radi.' },
          { e: '✨', t: 'Siddiqlar ishqi', d: 'Yetuk zotlarning Yaratganga beg‘araz muhabbati.' },
        ],
        mission: { t: 'Misollar to‘plami', d: 'Quyi sinflarda o‘qigan asarlardan har bir ishq darajasiga bittadan misol toping.', sec: 240 },
      },
    ],
    pairs: [
      ['Nizomiy Ganjaviy', 'birinchi «Xamsa» muallifi'],
      ['Xusrav Dehlaviy', 'xamsanavislikni boshlagan'],
      ['Abdurahmon Jomiy', '«Haft avrang»'],
      ['«Hayrat ul-abror»', 'Navoiyning 1-dostoni'],
      ['«Sab’ayi sayyor»', 'Bahrom haqidagi doston'],
      ['«Saddi Iskandariy»', 'Iskandar haqidagi doston'],
      ['«Panj ganj»', 'Besh xazina'],
      ['«Mahbub ul-qulub»', 'ishqning uch darajasi'],
    ],
    quiz: [
      { q: 'Birinchi «Xamsa»ni kim yozgan?', options: ['Nizomiy Ganjaviy', 'Navoiy', 'Jomiy', 'Firdavsiy'], answer: 0 },
      { q: 'Navoiy «Xamsa»ni qachon yozgan?', options: ['1483–1485', '1170–1204', '1501–1504', '1441–1445'], answer: 0 },
      { q: 'Turkiy tildagi birinchi «Xamsa» muallifi:', options: ['Alisher Navoiy', 'Bobur', 'Lutfiy', 'Atoiy'], answer: 0 },
      { q: 'Jomiy dostonlarini qanday atagan?', options: ['«Haft avrang»', '«Panj ganj»', '«Xamsa»', '«Shohnoma»'], answer: 0 },
      { q: '«Farhod va Shirin» necha bobdan iborat?', options: ['54', '12', '100', '5'], answer: 0 },
      { q: 'Navoiy ikkinchi dostonda kimni bosh qahramon qildi?', options: ['Farhodni', 'Xusravni', 'Shopurni', 'Sheruyani'], answer: 0 },
      { q: 'Xusrav va Shirin haqida badiiy adabiyotda birinchi kim yozgan?', options: ['Firdavsiy', 'Navoiy', 'Bobur', 'Jomiy'], answer: 0 },
      { q: 'Xusrav Dehlaviy asli qayerlik?', options: ['Kesh (Shahrisabz)', 'Hirot', 'Ganja', 'Samarqand'], answer: 0 },
    ],
    sort: {
      categories: ['Navoiy «Xamsa»si', 'Boshqa asarlar'],
      items: [
        { text: '«Hayrat ul-abror»', cat: 0 }, { text: '«Haft avrang»', cat: 1 },
        { text: '«Layli va Majnun»', cat: 0 }, { text: '«Shohnoma»', cat: 1 },
        { text: '«Sab’ayi sayyor»', cat: 0 }, { text: '«Boburnoma»', cat: 1 },
        { text: '«Saddi Iskandariy»', cat: 0 }, { text: '«Mahbub ul-qulub»', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Navoiy «Xamsa»si tartibi', items: ['«Hayrat ul-abror»', '«Farhod va Shirin»', '«Layli va Majnun»', '«Sab’ayi sayyor»', '«Saddi Iskandariy»'] },
      { title: 'Xamsanavislik tarixi', items: ['Nizomiy Ganjaviy', 'Xusrav Dehlaviy', 'Abdurahmon Jomiy', 'Alisher Navoiy'] },
    ],
    qa: [
      { q: 'Navoiyning xamsachilikdagi katta yangiligi nima?', a: 'Turkiy tilda yozdi va ikkinchi dostonni Farhodga bag‘ishlab, majoziy ishq orqali haqiqiy ishqqa yetgan oshiq obrazini yaratdi.' },
      { q: 'Komil inson kim?', a: 'Nafsni yenggan, axloq va ilmda yetuk, jamiyatga foydali shaxs.' },
      { q: 'Xamsanavis shoir uchun eng qiyin talab nima?', a: 'An’anaga mos bo‘lgan holda yangi, original asar yaratish.' },
    ],
    odd: [
      { items: ['Nizomiy', 'Dehlaviy', 'Jomiy', 'Bobur'], answer: 3, why: 'Bobur xamsanavis emas.' },
      { items: ['avom ishqi', 'xoslar ishqi', 'siddiqlar ishqi', 'shohlar ishqi'], answer: 3, why: 'Navoiy tasnifida «shohlar ishqi» yo‘q.' },
    ],
    debate: [
      { claim: 'An’anaga ergashish ijodkorni cheklaydi.', pro: 'Mavzu va o‘lchov oldindan belgilangan.', con: 'Navoiy an’ana ichida ham butunlay yangi asar yaratdi.' },
    ],
    creative: [
      { task: 'Agar siz «Xamsa» yozsangiz, besh dostoningiz qanday mavzularda bo‘lardi?', time: 120 },
    ],
  },

  /* ===================== 34. Farhod va Shirin — 1 ===================== */
  {
    id: 'ad9-farhod-1',
    source: 'III chorak • 34-dars • 117–122-betlar',
    title: 'Alisher Navoiy. «Farhod va Shirin» (1)',
    short: 'Chin xoqonining qudrati va farzandsizlik iztirobi: «Farzand — inju, ota — sadaf»',
    theme: { emoji: '🏯', grad: 'from-red-800 via-rose-600 to-amber-400', border: 'border-rose-200', tag: 'Doston • 12-bobdan parcha' },
    lesson: [
      {
        title: 'Asl matn va nasriy bayon',
        emoji: '📖',
        text: 'Darslikda chap tomonda asl matn, o‘ng tomonda nasriy bayon berilgan. Bir o‘quvchi asl matnni, ikkinchisi nasriy bayonni ovoz chiqarib o‘qisin.',
        mission: { t: 'Juftlik o‘qish', who: '2 o‘quvchi', d: 'Baraban yordamida ikki o‘quvchini tanlang: biri asl matnni, biri nasriy bayonni o‘qiydi.', sec: 300 },
      },
      {
        title: 'Chin mamlakati',
        emoji: '🏯',
        poem: {
          lines: [
            'Ki, Chin mulkiki, rashki naqshi Chindur,',
            'Savodi g‘ayrati xuldi barindur.',
            'Shahe erdi muazzam xoni oning,',
            'Dema xoni oning, xoqoni oning.',
          ],
          author: 'Alisher Navoiy, «Farhod va Shirin»',
        },
        text: 'Chin mamlakati shu qadar go‘zalki, hatto jannat bog‘lari ham unga hasad bilan boqadi. Uning shohini xon emas, xoqon deyish kerak.',
      },
      {
        title: 'Xoqonning qudrati',
        emoji: '👑',
        cards: [
          { e: '🌍', t: 'Mulki', d: 'Ikki olamcha keng, taxti yetti osmoncha yuksak.' },
          { e: '⚔️', t: 'Qo‘shini', d: 'Yer yuzidagi qumdan, osmondagi yulduzlardan ko‘p.' },
          { e: '💰', t: 'Xazinasi', d: 'Qorun xazinasidan yuz ming marta ortiq.' },
          { e: '🤲', t: 'Saxovati', d: 'Dengizdan keng, kondan emas — imkondan ortiq!' },
        ],
        reveal: [{ q: '«Sipohi yer yuzida qum hisobi, Ne qum, gardun uza anjum hisobi» — qaysi san’at?', a: 'Mubolag‘a (ig‘roq): qo‘shin qumdan ham, yulduzlardan ham ko‘p.' }],
      },
      {
        title: 'Hamma narsa bor... bittasidan tashqari',
        emoji: '💔',
        quote: { text: 'Murodi bog‘i yuz guldin barumand, Vale ul o‘zga gulga orzumand', by: 'Alisher Navoiy' },
        text: 'Xoqonning orzular bog‘i yuz xil gul bilan to‘la, ammo u bir boshqa gulga — farzandga zor. Boshidagi tojda quyosh duri porlasa-da, unga boshqa bir dur kerak.',
      },
      {
        title: 'Xoqonning o‘ylari',
        emoji: '💭',
        steps: [
          { e: '⏳', t: 'Jahonning vafosi yo‘q', d: 'Amal qasri mustahkam emas, hayot o‘tkinchi.' },
          { e: '⚖️', t: 'Shoh va gado teng', d: 'O‘lim oldida ko‘kka yetgan shoh ham, kigiz boshpanali gado ham teng.' },
          { e: '🦪', t: 'Ota — sadaf, bola — inju', d: 'Sadafsiz dengiz — shunchaki achchiq suv.' },
          { e: '🌲', t: 'Mevasiz sarv', d: 'Go‘zal, ammo naf yo‘q — o‘tin o‘rnida.' },
        ],
      },
      {
        title: 'Farzand nimalarga o‘xshatiladi?',
        emoji: '🔍',
        reveal: [
          { q: '🦪 Sadaf va inju', a: 'Ota — sadaf, farzand — undagi qimmatbaho inju (marvarid).' },
          { q: '🌳 Daraxt va meva', a: 'Mevasiz daraxt — o‘tin; farzand — hayot daraxtining mevasi.' },
          { q: '🌧️ Bulut va yomg‘ir', a: 'Yomg‘ir yog‘dirmagan bulut — shunchaki tutun.' },
          { q: '🔥 O‘t va cho‘g‘', a: 'Cho‘g‘ qolsa, olov qayta yonadi — farzand nasl olovini davom ettiradi.' },
        ],
      },
      {
        title: '«Alpomish» bilan qiyos',
        emoji: '🔗',
        vs: {
          q: 'Farzandsizlik motivi',
          a: { t: '🏹 «Alpomish»', pts: ['Boybo‘ri va Boysari farzandsiz', 'Chupronto‘yda izza bo‘lishadi', 'Pir ravzasida farzand tilashadi'] },
          b: { t: '🏯 «Farhod va Shirin»', pts: ['Chin xoqoni farzandsiz', 'Begona taxtimni egallaydi deb qayg‘uradi', 'Xudodan o‘g‘il tilaydi'] },
        },
        mission: { t: 'Lug‘at', d: 'Nasriy bayon yordamida izohlang: anjum, xalaf, munaqqash, kadxudoliq, barumand, havodis, tajammul, muazzam, mukallal, varta.', sec: 300 },
      },
    ],
    pairs: [
      ['Anjum', 'yulduzlar'],
      ['Xalaf', 'farzand, voris'],
      ['Sadaf', 'injuni saqlovchi chig‘anoq — ota'],
      ['Inju', 'marvarid — farzand'],
      ['Barumand', 'mevali, bahramand'],
      ['Havodis', 'hodisalar'],
      ['Qorun', 'afsonaviy boy'],
      ['Xoqon', 'xonlar xoni'],
    ],
    quiz: [
      { q: 'Farhodning otasi qaysi mamlakat xoqoni?', options: ['Chin', 'Arman', 'Yunon', 'Madoyin'], answer: 0 },
      { q: 'Xoqonning qo‘shini nimaga qiyoslanadi?', options: ['qum va yulduzlarga', 'daryoga', 'tog‘ga', 'o‘rmonga'], answer: 0 },
      { q: 'Xoqonning yagona armoni:', options: ['farzand', 'boylik', 'yangi yer', 'shon-shuhrat'], answer: 0 },
      { q: 'Dostonda ota nimaga o‘xshatiladi?', options: ['sadafga', 'injuga', 'daraxtga', 'bulutga'], answer: 0 },
      { q: 'Mevasiz sarv kimga o‘xshatiladi?', options: ['farzandsiz kishiga', 'shohga', 'gadoga', 'dushmanga'], answer: 0 },
      { q: 'Xoqonning xazinasi kimnikidan ortiq?', options: ['Qorunning', 'Iskandarning', 'Xusravning', 'Bahromning'], answer: 0 },
      { q: '«Sipohi yer yuzida qum hisobi» — qaysi san’at?', options: ['mubolag‘a', 'tazod', 'tardi aks', 'iyhom'], answer: 0 },
    ],
    sort: {
      categories: ['Xoqonda bor', 'Xoqonda yo‘q'],
      items: [
        { text: 'keng mulk', cat: 0 }, { text: 'farzand', cat: 1 },
        { text: 'son-sanoqsiz qo‘shin', cat: 0 }, { text: 'voris', cat: 1 },
        { text: 'Qorundan ortiq xazina', cat: 0 }, { text: 'ko‘ngil xotirjamligi', cat: 1 },
        { text: 'saxovat', cat: 0 }, { text: '«o‘zga gul»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Chin saltanatining bunday mamlakatga aylanishiga qanday fazilatlar sabab bo‘lgan?', a: 'Xoqonning adolati, saxovati, qudrati va xalqining mehnati.' },
      { q: 'Navoiy nega xoqonning saxovatini alohida ta’kidlaydi?', a: 'Saxovat — adolatli hukmdorning eng muhim fazilati.' },
      { q: 'Xoqon nega o‘zini gavharsiz dengiz, cho‘g‘siz o‘tga qiyoslaydi?', a: 'Undan keyin davomchi qolmasa, butun mulki va shon-shuhrati izsiz yo‘qoladi.' },
    ],
    odd: [
      { items: ['sadaf', 'inju', 'meva', 'qilich'], answer: 3, why: 'Qilich farzand ramzlari qatoriga kirmaydi.' },
    ],
    debate: [
      { claim: 'Boylik farzanddan qimmat bo‘lolmaydi.', pro: 'Xoqon butun boyligini bir o‘g‘ilga almashishga tayyor.', con: 'Farzandsiz odam ham el uchun xizmat qilib, nom qoldirishi mumkin.' },
    ],
    creative: [
      { task: 'Farzand uchun o‘z o‘xshatishingizni toping: «Farzand — ...dir, chunki...»', time: 60 },
    ],
  },

  /* ===================== 35. Farhod va Shirin — 2 ===================== */
  {
    id: 'ad9-farhod-2',
    source: 'III chorak • 35-dars • 122–130-betlar',
    title: 'Alisher Navoiy. «Farhod va Shirin» (2)',
    short: 'Farhod ismining siri, ilm va hunarlar, Yunon safari, oyinayi jahonnamo va Arman diyori',
    theme: { emoji: '🪞', grad: 'from-indigo-800 via-violet-600 to-pink-400', border: 'border-violet-200', tag: 'Doston • nasriy bayon' },
    lesson: [
      {
        title: 'Ismning ikki siri',
        emoji: '🔤',
        text: 'Mumtoz adabiyotda harflarga yashirilgan ma’noni topish san’ati muammo deyiladi. Farhod ismi ikki xil «muammo»dan iborat:',
        vs: {
          q: 'Kim qo‘ygan ism?',
          a: { t: '👑 Otasi qo‘ygan', pts: ['Farr (shohlik nuri)', 'H — Himmat', 'I — Iqbol', 'D — Davlat'] },
          b: { t: '❤️ Ishq qo‘ygan', pts: ['F — Firoq', 'R — Rashk', 'H — Hajr', 'O — Oh', 'D — Dard'] },
        },
      },
      {
        title: 'G‘ayrioddiy bola',
        emoji: '👶',
        facts: [
          { n: '1', l: 'yoshida yura boshladi' },
          { n: '3', l: 'yoshida ravon so‘zladi, 10 yoshlidek tutdi' },
          { n: '3', l: 'oyda savodi chiqdi' },
          { n: '10', l: 'yoshida 20 yashar yigit kuchiga ega bo‘ldi' },
        ],
        text: 'Bir yilda Qur’onni yod oldi; bir varaqni ikkinchi bor ochmasdi. Ilmdan keyin o‘q otish, nayza, qilichbozlik, qalqon bilan jangni egalladi.',
      },
      {
        title: 'Poklik — Farhodning tabiati',
        emoji: '🤍',
        quote: { text: 'Tili pok-u, so‘zi pok-u, o‘zi pok', by: 'Alisher Navoiy' },
        cards: [
          { e: '❤️', t: 'Ko‘ngli pok', d: 'Hasad, kek yo‘q.' },
          { e: '👁️', t: 'Ko‘zi pok', d: 'Harom nazar yo‘q.' },
          { e: '👅', t: 'Tili pok', d: 'G‘iybat, yolg‘on yo‘q.' },
          { e: '💬', t: 'So‘zi pok', d: 'Va’dasiga sodiq.' },
        ],
        note: 'Farhod podsholik bilan gadolikni farqlamas, hatto gadolikni yuqoriroq qo‘yardi.',
      },
      {
        title: 'To‘rt qasr va uch usta',
        emoji: '🏛️',
        text: 'Xoqon o‘g‘lining g‘amini aritish uchun yilning to‘rt fasliga mos to‘rt qasr qurdiradi. Farhod qurilishda uch ustadan hunar o‘rganadi:',
        cards: [
          { e: '📐', t: 'Boniy', d: 'Me’mor' },
          { e: '🎨', t: 'Moniy', d: 'Naqqosh' },
          { e: '⚒️', t: 'Qoran', d: 'Toshtarosh' },
        ],
        reveal: [{ q: 'Nega Navoiy shahzodani hunar o‘rganadigan qilib tasvirlaydi?', a: 'Komil inson faqat ilm emas, mehnat va hunarni ham egallashi kerak — bu zamona shahzodalariga o‘rnak.' }],
      },
      {
        title: 'Yunon safari',
        emoji: '🗺️',
        steps: [
          { e: '🐉', t: 'Ajdaho', d: 'Birinchi ofat — nafs ramzi.' },
          { e: '👹', t: 'Ahriman dev', d: 'Ikkinchi ofat.' },
          { e: '🌀', t: 'Tilsim', d: 'Uchinchi, eng mushkul ofat.' },
          { e: '🧙', t: 'Suqrot', d: 'G‘orda yashagan donishmand — ko‘zgu sirini ochadi.' },
        ],
        reveal: [{ q: 'Navoiy nega tilsim sirlarini aynan Yunoniston bilan bog‘lagan?', a: 'Yunoniston qadimdan falsafa va hikmat beshigi sanalgan — Suqrot, Aflotun, Arastu yurti.' }],
      },
      {
        title: 'Oyinayi jahonnamo',
        emoji: '🪞',
        text: 'Farhod sehrli ko‘zguda tog‘ qazayotgan o‘ziga o‘xshash yigitni va otliq go‘zal qizni ko‘radi — va hushidan ketadi. Shu kundan oshiqlik davri boshlanadi.',
        steps: [
          { e: '⛵', t: 'Arman sari', d: 'Farhod ko‘zgudagi yurtni izlab yo‘lga chiqadi.' },
          { e: '🤝', t: 'Shopur', d: 'Naqqosh do‘st topadi.' },
          { e: '⛏️', t: 'Ariq', d: 'Shirin xalqi uchun tog‘ni kesib ariq qazadi.' },
          { e: '🌊', t: '«Nahr ul-hayot»', d: 'Ariq — «Hayot daryosi», hovuz — «Najot dengizi» deb ataladi.' },
        ],
        mission: { t: 'Guruh ishi', who: '3 guruh', d: '1-guruh: otasi qo‘ygan ism ma’nosi; 2-guruh: ishq qo‘ygan ism ma’nosi; 3-guruh: «ko‘ngil, ko‘z, til, so‘z poklik»ka hayotdan misollar.', sec: 300 },
      },
    ],
    pairs: [
      ['Farr', 'shohlik nuri'],
      ['Boniy', 'me’mor'],
      ['Moniy', 'naqqosh'],
      ['Qoran', 'toshtarosh'],
      ['Suqrot', 'g‘ordagi donishmand'],
      ['Shopur', 'Farhodning do‘sti, naqqosh'],
      ['Nahr ul-hayot', 'Hayot daryosi — ariq'],
      ['Muammo', 'ismni harflarga yashirish san’ati'],
    ],
    quiz: [
      { q: 'Farhod ismidagi «h, i, d» otasi qo‘ygan ma’noda nimani bildiradi?', options: ['himmat, iqbol, davlat', 'hajr, ishq, dard', 'hayot, ilm, din', 'hunar, ilm, do‘st'], answer: 0 },
      { q: 'Ishq qo‘ygan ismdagi «f» harfi:', options: ['firoq', 'farr', 'farzand', 'fido'], answer: 0 },
      { q: 'Farhod necha yoshida Qur’onni yod oldi?', options: ['savodi chiqqanidan bir yil ichida', '20 yoshida', 'hech qachon', '15 yoshida'], answer: 0 },
      { q: 'Toshtarosh usta:', options: ['Qoran', 'Moniy', 'Boniy', 'Shopur'], answer: 0 },
      { q: 'Ko‘zgu sirini kim ochadi?', options: ['Suqrot', 'Xizr', 'Mulkoro', 'Shopur'], answer: 0 },
      { q: 'Farhod ko‘zguda nimani ko‘radi?', options: ['tog‘ qazayotgan yigit va go‘zal qizni', 'Chin saroyini', 'jangni', 'dengizni'], answer: 0 },
      { q: 'Ariq qanday nom oldi?', options: ['Nahr ul-hayot', 'Bahr un-najot', 'Jayhun', 'Ob-i hayot'], answer: 0 },
    ],
    sort: {
      categories: ['Otasi qo‘ygan ma’no', 'Ishq qo‘ygan ma’no'],
      items: [
        { text: 'farr — shohlik nuri', cat: 0 }, { text: 'firoq', cat: 1 },
        { text: 'himmat', cat: 0 }, { text: 'rashk', cat: 1 },
        { text: 'iqbol', cat: 0 }, { text: 'hajr', cat: 1 },
        { text: 'davlat', cat: 0 }, { text: 'dard', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Farhodning yo‘li',
        items: [
          'Farhod tug‘iladi, ism qo‘yiladi',
          'Ilm va harbiy hunarlarni egallaydi',
          'To‘rt qasr qurilishida hunar o‘rganadi',
          'Yunonga borib ofatlarni yengadi',
          'Suqrot ko‘zgu sirini ochadi',
          'Ko‘zguda Shirinni ko‘rib, hushidan ketadi',
          'Arman diyorida ariq qazadi',
        ],
      },
    ],
    qa: [
      { q: 'Poklik nima? Ko‘ngil, ko‘z, til, so‘z pokligini qanday tushunasiz?', a: 'Niyat, nigoh, nutq va va’dada halollik.' },
      { q: 'Nega Farhod hamma narsaga ega bo‘lsa ham g‘amgin edi?', a: 'Tug‘ma ishq dardi — uni dunyo boyligi ham, ilm ham qondira olmasdi.' },
      { q: 'Farhod Shirin uchun nima qildi?', a: 'Tog‘ni kesib, Arman xalqiga suv chiqardi.' },
    ],
    odd: [
      { items: ['ajdaho', 'Ahriman', 'tilsim', 'Shopur'], answer: 3, why: 'Shopur — do‘st, qolganlari ofatlar.' },
    ],
    debate: [
      { claim: 'Shahzoda hunar o‘rganishi shart emas.', pro: 'Uning ishi — davlat boshqarish.', con: 'Navoiy fikricha, komil inson mehnatni ham bilishi kerak.' },
    ],
    creative: [
      { task: 'O‘z ismingizning har harfiga bittadan fazilat toping (masalan, A — adolat).', time: 90 },
    ],
  },

  /* ===================== 36. Farhod va Shirin — 3 ===================== */
  {
    id: 'ad9-farhod-3',
    source: 'III chorak • 36-dars • 131–136-betlar',
    title: 'Alisher Navoiy. «Farhod va Shirin» (3): Xusrav va Farhod munozarasi',
    short: '«Dedi — dedi» savol-javobi: ishq va manfaat, shoh va oshiq to‘qnashuvi',
    theme: { emoji: '⚔️', grad: 'from-zinc-900 via-red-800 to-amber-500', border: 'border-red-200', tag: 'Doston • Munozara' },
    lesson: [
      {
        title: 'Zanjirband oshiq va shoh',
        emoji: '⛓️',
        text: 'Xusrav Shirinni olmoq uchun Armanga qo‘shin tortadi. Farhod otgan ikki tosh shohning dubulg‘asi uchini va bayrog‘idagi shakini uchirib yuboradi. Hiyla bilan behush qilingan Farhod zanjirband holda Xusrav huzuriga keltiriladi.',
        reveal: [{ q: 'Dubulg‘a va bayroq uchining uchirilishi nimaning alomati?', a: 'Qadimda bu shohning yengilishi, toj va saltanatning qulashi alomati hisoblangan.' }],
      },
      {
        title: 'Mashhur munozara',
        emoji: '💬',
        text: 'Rollarga bo‘linib o‘qing — bir o‘quvchi Xusrav, biri Farhod:',
        chat: [
          { who: 'Xusrav', e: '👑', text: 'Dedi: «Qaydinsen, ey majnuni gumroh?!»' },
          { who: 'Farhod', e: '⚒️', side: 'r', text: 'Dedi: «Majnun vatandin qayda ogoh?»' },
          { who: 'Xusrav', e: '👑', text: 'Dedi: «Nedur sanga olamda pesha?»' },
          { who: 'Farhod', e: '⚒️', side: 'r', text: 'Dedi: «Ishq ichra majnunluq hamesha».' },
          { who: 'Xusrav', e: '👑', text: 'Dedi: «Bu ishdin o‘lmas kasb ro‘zi!»' },
          { who: 'Farhod', e: '⚒️', side: 'r', text: 'Dedi: «Kasb o‘lsa basdur ishq so‘zi».' },
        ],
      },
      {
        title: 'Shoh taklif qiladi, oshiq rad etadi',
        emoji: '💰',
        chat: [
          { who: 'Xusrav', e: '👑', text: 'Dedi: «Ol ganj-u, qo‘y mehrin nihoniy!»' },
          { who: 'Farhod', e: '⚒️', side: 'r', text: 'Dedi: «Tufroqqa bermon kimyoni!»' },
          { who: 'Xusrav', e: '👑', text: 'Dedi: «Joningg‘a hijron kinakashdur».' },
          { who: 'Farhod', e: '⚒️', side: 'r', text: 'Dedi: «Chun bor vasl ummidi xushdur».' },
        ],
        reveal: [{ q: '«Tufroqqa bermon kimyoni» — nima demoqchi?', a: 'Ishq — kimyo (eng qimmat narsa), xazina esa tuproq. Kimyoni tuproqqa almashtirmayman!' }],
      },
      {
        title: 'Kim g‘olib?',
        emoji: '🏆',
        vs: {
          q: 'Munozarada kim yutdi?',
          a: { t: '👑 Xusrav', pts: ['Qo‘lida hokimiyat va qo‘shin', 'Farhod zanjirband'] },
          b: { t: '⚒️ Farhod', pts: ['Har savolga dono javob', 'Xazinaga ham, tahdidga ham bo‘ysunmadi', 'Shoh oxiri so‘z topolmay qoldi'] },
        },
        note: 'Navoiy shoh va oshiqni qarama-qarshi qo‘yib, haqiqiy qudrat — ruhiy kuch ekanini ko‘rsatadi.',
      },
      {
        title: 'Ishq falsafasi',
        emoji: '💡',
        cards: [
          { e: '⚖️', t: 'Shoh va darvesh teng', d: 'Ishq yo‘lida shohlik ham, gadolik ham bir xil.' },
          { e: '🔥', t: 'Ziyon — foyda', d: 'Ishq tufayli keladigan ziyon ishq ahliga foyda.' },
          { e: '🌹', t: 'Azob va rohat', d: 'Ishqning azobi oshiq uchun eng oliy maqsad.' },
        ],
        reveal: [{ q: 'Xusrav nega Farhodni o‘ldirishga botina olmadi?', a: 'Uning jamoli va odobidan hayratlandi; xalq Farhodni sevardi; Farhodning shahzoda ekanini bilardi.' }],
      },
      {
        title: 'Salosil qo‘rg‘oni',
        emoji: '🏰',
        text: 'Farhod Salosil qo‘rg‘oniga qamaladi. Uning dardini tinglagan qushlar, yovvoyi va xonaki hayvonlar ham faryod chekdi.',
        reveal: [{ q: 'Hayvonlarning faryodi orqali muallif nima demoqchi?', a: 'Haqiqiy ishq va pok qalb butun tabiatni larzaga soladi — insonlar tushunmasa ham, jonzotlar his qiladi.' }],
        mission: { t: 'Guruh muhokamasi', who: '4 guruh', d: '1) Kim g‘olib, kim mag‘lub? 2) Ishq va manfaat ziddiyati bugun qanday ko‘rinadi? 3) Xusrav nega Farhodni o‘ldirmadi? 4) Hayvonlar faryodining ma’nosi.', sec: 300 },
      },
    ],
    pairs: [
      ['Xusrav Parvez', 'Madoyin shohi, Farhodning raqibi'],
      ['Pesha', 'kasb, hunar'],
      ['Kimyo', 'qimmatbaho, mo‘jizaviy narsa — ishq'],
      ['Ganj', 'xazina'],
      ['Vasl', 'yorga yetishish'],
      ['Hijron', 'ayriliq'],
      ['Salosil', 'Farhod qamalgan qo‘rg‘on'],
      ['Buzurg Ummid', 'Xusravning vaziri'],
    ],
    quiz: [
      { q: 'Farhod otgan tosh nimani uchirib yubordi?', options: ['dubulg‘a uchini va bayroq shakini', 'Xusrav tojini', 'qal’a devorini', 'qilichni'], answer: 0 },
      { q: 'Farhod o‘z kasbini nima deydi?', options: ['ishq ichra majnunlik', 'toshtaroshlik', 'shohlik', 'savdo'], answer: 0 },
      { q: 'Xusrav Farhodga nima taklif qiladi?', options: ['xazina', 'taxt', 'qo‘shin', 'qasr'], answer: 0 },
      { q: '«Tufroqqa bermon kimyoni» — kimyo nima?', options: ['ishq', 'oltin', 'tosh', 'dori'], answer: 0 },
      { q: 'Farhod qayerga qamaladi?', options: ['Salosil qo‘rg‘oniga', 'Madoyinga', 'g‘orga', 'Chinga'], answer: 0 },
      { q: 'Navoiy fikricha, ishq yo‘lida kim teng?', options: ['shoh va darvesh', 'ota va o‘g‘il', 'do‘st va dushman', 'yosh va qari'], answer: 0 },
    ],
    sort: {
      categories: ['Xusrav dunyosi', 'Farhod dunyosi'],
      items: [
        { text: 'ganj (xazina)', cat: 0 }, { text: 'ishq', cat: 1 },
        { text: 'qo‘shin', cat: 0 }, { text: 'vasl umidi', cat: 1 },
        { text: 'hiyla', cat: 0 }, { text: 'poklik', cat: 1 },
        { text: 'tahdid', cat: 0 }, { text: 'sadoqat', cat: 1 },
      ],
    },
    qa: [
      { q: 'Munozarada ishq va manfaat o‘rtasidagi qanday ziddiyat ochilgan?', a: 'Xusrav hamma narsani pul va kuch bilan o‘lchaydi, Farhod uchun ishq hech narsaga almashtirib bo‘lmas qadriyat.' },
      { q: 'Farhodning «Ishq yo‘lida shoh-u darvesh tengdir» degan so‘zlari Navoiyning qanday qarashini ifodalaydi?', a: 'Ruhiy qadriyat ijtimoiy mavqedan ustun; inson qadri qalbi bilan o‘lchanadi.' },
    ],
    odd: [
      { items: ['Xusrav', 'Buzurg Ummid', 'Sheruya', 'Shopur'], answer: 3, why: 'Shopur — Farhodning do‘sti, qolganlari Xusrav tomonida.' },
    ],
    debate: [
      { claim: 'Munozarada Farhod g‘olib.', pro: 'U ruhan bo‘ysunmadi, shohni so‘zsiz qoldirdi.', con: 'U baribir zanjirband qolgani uchun amalda Xusrav kuchli.' },
    ],
    creative: [
      { task: 'Xusrav va Farhod munozarasini bugungi tilda 4 qatorli dialogga aylantiring.', time: 120 },
    ],
  },

  /* ===================== 37. Farhod va Shirin — 4 ===================== */
  {
    id: 'ad9-farhod-4',
    source: 'III chorak • 37-dars • 137–143-betlar',
    title: 'Alisher Navoiy. «Farhod va Shirin» (4): maktublar va fojia',
    short: 'Shirin va Farhod maktublari, makkora kampir hiylasi, «majoziy ishq haqiqiy ishq bilan almashdi»',
    theme: { emoji: '✉️', grad: 'from-purple-900 via-fuchsia-700 to-rose-400', border: 'border-fuchsia-200', tag: 'Doston • Yakun' },
    lesson: [
      {
        title: 'Shirinning maktubi',
        emoji: '✉️',
        poem: {
          lines: [
            '«Nedur ahvoling, ey zori g‘aribim,',
            'Visolim davlatidin benasibim?',
            'Chekardin g‘am tog‘in holing nechukdur,',
            'Bu yukdin jismi chun noling nechukdur?»',
          ],
          author: 'Alisher Navoiy, «Farhod va Shirin»',
        },
        text: 'Shirin maktubni sodiq do‘st Shopur orqali yuboradi. Shopur Farhodni tog‘da, hayvonlar va qushlar qurshovida behush holda topadi.',
      },
      {
        title: 'Farhodning javobi',
        emoji: '📝',
        poem: {
          lines: [
            '«Nigoro, mahvasho, iffatpanoho,',
            'Jahon mahvashlarig‘a podshoho!',
            'Yozarda nomani hushumdin ozdim,',
            'Junundin hech bilmonkim, ne yozdim».',
          ],
          author: 'Alisher Navoiy, «Farhod va Shirin»',
        },
        reveal: [{ q: 'Navoiy nega oshiq-ma’shuq holatini maktub orqali beradi?', a: 'Maktub — eng samimiy, yurak so‘zi; unda ruhiy holat to‘g‘ridan-to‘g‘ri ochiladi.' }],
      },
      {
        title: 'Makkora kampir',
        emoji: '🐍',
        steps: [
          { e: '🤝', t: 'Xusrav va Buzurg Ummid hiylasi', d: 'Farhodni kuch bilan yengib bo‘lmasligini bilib, makkora kampirni yollashadi.' },
          { e: '🧕', t: 'Soxta zohida', d: 'Kampir o‘zini dunyodan voz kechgan zohida qilib ko‘rsatadi.' },
          { e: '💔', t: 'Yolg‘on xabar', d: 'U Shirin haqida mudhish yolg‘on xabar aytadi.' },
          { e: '🕯️', t: 'Fojia', d: 'Yolg‘onga ishongan Farhod iztirobdan jon taslim qiladi.' },
        ],
        note: 'Farhodni qilich emas, yolg‘on yengdi. Navoiy hiyla va yolg‘onning eng dahshatli qurol ekanini ko‘rsatadi.',
      },
      {
        title: 'Vafoning cho‘qqisi',
        emoji: '🕊️',
        text: 'Shopur va mulozimlar Farhod jasadini hurmat bilan Armanga keltirishadi. Shirin sevgilisi yonida jon beradi. Ularni bir qabrga qo‘yishadi. Keyin Xusrav o‘z o‘g‘li Sheruya qo‘lida halok bo‘ladi.',
        cards: [
          { e: '🤝', t: 'Shopur', d: 'Farhod qabriga mujovir (qo‘riqchi) bo‘lib qoladi.' },
          { e: '⚔️', t: 'Bahrom', d: 'Farhodning do‘sti — Sheruyani haydab, Armanda adolat o‘rnatadi.' },
          { e: '🌹', t: 'Shirin va Farhod', d: 'O‘limdan keyin birlashadi — majoziy ishq haqiqiy ishqqa aylanadi.' },
        ],
      },
      {
        title: 'Nega Shiringa salom yo‘q?',
        emoji: '🌬️',
        text: 'Farhod o‘limi oldidan sabo (shamol) orqali xoqonga, onasiga, Mulkoroga, Bahromga, Shopurga salom yo‘llaydi. Ammo Shiringa yo‘llamaydi!',
        reveal: [
          { q: 'Nega?', a: 'Shirin uning jonidan ham yaqin — unga «salom» yo‘llash shart emas, ular ruhan bir. Shuningdek, yolg‘on xabarga ko‘ra Shirin endi bu dunyoda yo‘q deb o‘ylagan.' },
          { q: '«Majoziy ishq haqiqiy ishq bilan almashdi» — qanday tushunasiz?', a: 'Insonga bo‘lgan pok muhabbat oxir-oqibat Yaratganga bo‘lgan muhabbatga aylandi — Farhod komil oshiq darajasiga yetdi.' },
        ],
      },
      {
        title: '«Mehnatnoma»',
        emoji: '⛏️',
        vs: {
          q: 'Navoiy dostonni nega «Mehnatnoma» deb ham ataydi?',
          a: { t: '⛏️ Jismoniy mehnat', pts: ['Tog‘ni kesib ariq qazdi', 'Toshdan qasr qurdi'] },
          b: { t: '💔 Ishq mashaqqati', pts: ['Hijron, zindon, iztirob', '«Mehnat» — mumtoz tilda azob ma’nosida ham'] },
        },
        mission: { t: 'Ijodiy ish', d: 'Farhod va Shirin taqdiriga hamdardlik ifodalovchi ijodiy ish: rasm, qo‘shiq yoki qisqa taqriz tayyorlang.' },
      },
    ],
    pairs: [
      ['Shopur', 'maktublarni yetkazgan do‘st'],
      ['Makkora kampir', 'yolg‘on xabar keltirgan'],
      ['Sabo', 'yengil shamol — xabarchi'],
      ['Sheruya', 'Xusravni halok qilgan o‘g‘li'],
      ['Bahrom', 'Farhodning Chinlik do‘sti'],
      ['Mujovir', 'qabr qo‘riqchisi'],
      ['Mehinbonu', 'Shirinning xolasi, Arman malikasi'],
      ['«Mehnatnoma»', 'dostonning ikkinchi nomi'],
    ],
    quiz: [
      { q: 'Maktublarni kim yetkazgan?', options: ['Shopur', 'Bahrom', 'Mulkoro', 'Buzurg Ummid'], answer: 0 },
      { q: 'Farhodni nima yengdi?', options: ['yolg‘on xabar', 'qilich', 'kasallik', 'ochlik'], answer: 0 },
      { q: 'Hiylani kim o‘ylab topdi?', options: ['Xusrav va Buzurg Ummid', 'Mehinbonu', 'Sheruya', 'Shopur'], answer: 0 },
      { q: 'Farhod o‘limi oldidan kimga salom yo‘llamaydi?', options: ['Shiringa', 'onasiga', 'Shopurga', 'Bahromga'], answer: 0 },
      { q: 'Xusrav kimning qo‘lida halok bo‘ladi?', options: ['o‘g‘li Sheruyaning', 'Farhodning', 'Bahromning', 'Shopurning'], answer: 0 },
      { q: 'Farhod qabriga kim mujovir bo‘ladi?', options: ['Shopur va Bahrom', 'Mehinbonu', 'Xusrav', 'kampir'], answer: 0 },
      { q: 'Dostonning ikkinchi nomi:', options: ['«Mehnatnoma»', '«Ishqnoma»', '«Shohnoma»', '«Boburnoma»'], answer: 0 },
    ],
    sort: {
      categories: ['Vafo va sadoqat', 'Hiyla va zulm'],
      items: [
        { text: 'Shopur', cat: 0 }, { text: 'makkora kampir', cat: 1 },
        { text: 'Bahrom', cat: 0 }, { text: 'Xusrav', cat: 1 },
        { text: 'Shirin', cat: 0 }, { text: 'Buzurg Ummid', cat: 1 },
        { text: 'Farhod', cat: 0 }, { text: 'Sheruya', cat: 1 },
      ],
    },
    sequences: [
      {
        title: 'Dostonning yakuni',
        items: [
          'Shirin Farhodga maktub yozadi',
          'Shopur Farhodni tog‘da topadi',
          'Farhod javob maktubi yozadi',
          'Xusrav makkora kampirni yuboradi',
          'Yolg‘on xabardan Farhod jon beradi',
          'Shirin Farhod yonida jon beradi',
          'Bahrom Armanda adolat o‘rnatadi',
        ],
      },
    ],
    qa: [
      { q: 'Farhod obrazida Navoiy qanday ideal shaxsni gavdalantirgan?', a: 'Komil inson: ilmli, hunarli, pok, adolatli, ishqda sodiq, xalqqa foydali.' },
      { q: 'Xusrav va Farhodning qarama-qarshi qo‘yilishi qanday g‘oyani ochadi?', a: 'Zulm va nafs — halokatga, poklik va ishq — abadiyatga olib boradi.' },
      { q: 'Navoiy hokimiyat va adolat haqida qanday g‘oyalarni ilgari suradi?', a: 'Hukmdor adolatli va saxiy bo‘lishi kerak; zolim shoh oxir-oqibat o‘z farzandi qo‘lida halok bo‘ladi.' },
    ],
    odd: [
      { items: ['Shopur', 'Bahrom', 'Mulkoro', 'Sheruya'], answer: 3, why: 'Sheruya — Farhodning do‘sti emas.' },
    ],
    debate: [
      { claim: 'Doston fojia bilan tugaydi.', pro: 'Bosh qahramonlar halok bo‘ladi.', con: 'Tasavvufiy nazarda bu — g‘alaba: oshiqlar ilohiy vaslga yetadi.' },
    ],
    creative: [
      { task: 'Shopur nomidan Farhod qabri yoniga yozilgan 2 misralik bitik o‘ylab toping.', time: 120 },
    ],
  },

  /* ===================== 38. Tasavvufiy timsollar ===================== */
  {
    id: 'ad9-farhod-timsollar',
    source: 'III chorak • 38-dars • 143–145-betlar',
    title: '«Farhod va Shirin» (mutolaadan so‘ng). Tasavvufiy timsollar',
    short: 'Doston ramzlari: Farhod — solik, Shirin — Haq jamoli, ajdaho — nafs, ko‘zgu — ko‘ngil',
    theme: { emoji: '🔮', grad: 'from-teal-900 via-indigo-700 to-purple-500', border: 'border-indigo-200', tag: 'Nazariy ma’lumot • Ramzlar' },
    lesson: [
      {
        title: 'Doston — ramzlar xazinasi',
        emoji: '🗝️',
        text: '«Farhod va Shirin»ning bosh maqsadi — ilohiy ishq dardiga duchor bo‘lgan solik (tariqat yo‘liga kirgan oshiq)ning sarguzashtlarini tasvirlash. Har bir obraz va voqea ikkinchi, ramziy ma’noga ega.',
        reveal: [{ q: 'Solik kim?', a: 'Haqqa yetishishni maqsad qilib, ma’naviy kamolot yo‘liga kirgan inson.' }],
      },
      {
        title: 'Timsollar jadvali',
        emoji: '📋',
        table: {
          head: ['Timsol', 'Ramziy ma’nosi'],
          rows: [
            ['Farhod', 'Haqqa yetishishni maqsad qilgan solik'],
            ['Shirin', 'Haq jamolini o‘zida zohir qilgan timsol (mazhar)'],
            ['Moniy, Boniy, Qoran', 'Dunyoviy ilmlarni o‘rgatgan ustozlar'],
            ['Suhaylo', 'Murshidni topishga ko‘maklashgan birinchi pir'],
            ['Xizr', 'Tariqatdagi ikkinchi pir'],
            ['Suqrot', 'Piri murshid, komil inson'],
            ['Ajdaho', 'Nafs'],
            ['Dev', 'Saltanat (hokimiyatga muhabbat)'],
            ['Sher', 'G‘azab'],
            ['Temir paykar', 'Ro‘yo, yolg‘on dunyo'],
            ['Jamshid jomi', 'Ko‘ngil kaliti'],
            ['Oyinayi jahonnamo', 'Ko‘ngil'],
            ['Xusrav, Sheruya, kampir', 'Nafsga qul bo‘lgan bandalar'],
          ],
        },
        mission: { t: 'Daftarga', d: 'Jadvalni daftaringizga ko‘chiring.', sec: 300 },
      },
      {
        title: 'Syujet ramzlari',
        emoji: '🧭',
        steps: [
          { e: '😔', t: 'Tug‘ilishdan g‘amginlik', d: 'Ishq — Allohning xos bandalariga ato etilgan ne’mat.' },
          { e: '🏛️', t: 'Qasrlar ham, hunar ham g‘amni aritmaydi', d: 'Ishq ehtiyojini dunyo boyligi va dunyoviy ilm qondira olmaydi.' },
          { e: '🐉', t: 'Ajdaho, dev, sherni yengish', d: 'Solikda nafs, hokimiyat ishqi, g‘azab bo‘lmasligi kerak.' },
          { e: '🪞', t: 'Ko‘zguda Shirinni ko‘rish', d: 'Ko‘ngil siri — Haq diydori ekanini anglash; jazba holati.' },
          { e: '⛏️', t: 'Toshdan qasr, ariq', d: 'Solik diydor yo‘lida riyozat (mashaqqat) chekadi.' },
          { e: '🕊️', t: 'Farhod va Shirin o‘limi', d: 'Haqqa oshiqlar ilohiy vaslga musharraf bo‘ladi.' },
        ],
      },
      {
        title: 'Ramzni toping!',
        emoji: '🎯',
        reveal: [
          { q: '🐉 Ajdaho', a: 'Nafs' },
          { q: '🪞 Oyinayi jahonnamo', a: 'Ko‘ngil' },
          { q: '🧙 Suqrot', a: 'Piri murshid, komil inson' },
          { q: '👹 Dev', a: 'Saltanat — hokimiyatga muhabbat' },
          { q: '🦁 Sher', a: 'G‘azab' },
          { q: '🍷 Jamshid jomi', a: 'Ko‘ngil kaliti' },
        ],
      },
      {
        title: 'Ustoz nega kerak?',
        emoji: '🧑‍🏫',
        text: 'Suhaylo, Xizr, Suqrot — Farhod yo‘lidagi ustozlar. Darslikka ko‘ra, ko‘ngilni anglash uchun ustoz zarur, uning huzuriga poklanib borish shart.',
        vs: {
          q: 'Bugun ham shundaymi?',
          a: { t: '🧑‍🏫 Ustoz shart', pts: ['To‘g‘ri yo‘lni ko‘rsatadi', 'Xatolardan asraydi'] },
          b: { t: '📱 O‘zim o‘rganaman', pts: ['Kitob va internet bor', 'Mustaqil fikrlash muhim'] },
        },
      },
      {
        title: 'Yakuniy muhokama',
        emoji: '💬',
        reveal: [
          { q: 'Dostondagi ishq bugungi muhabbat tushunchasidan qanday farqlanadi?', a: 'Navoiyda ishq — ma’naviy kamolot yo‘li, fidoyilik va poklik; bugun ko‘pincha his-tuyg‘u yoki manfaat bilan bog‘lanadi.' },
          { q: 'Doston ilm va ma’naviyatni qanday uyg‘unlashtiradi?', a: 'Farhod ilmli, hunarli, lekin ilm uning ishq ehtiyojini qondirmaydi — ilm ma’naviyat bilan birga bo‘lishi kerak.' },
        ],
        mission: { t: 'Taqriz', d: '«Farhod va Shirin» haqida 6–8 gapli qisqa taqriz yozing.', sec: 600 },
      },
    ],
    pairs: [
      ['Farhod', 'solik'],
      ['Shirin', 'Haq jamoli mazhari'],
      ['Ajdaho', 'nafs'],
      ['Dev', 'saltanat'],
      ['Sher', 'g‘azab'],
      ['Temir paykar', 'yolg‘on dunyo'],
      ['Oyinayi jahonnamo', 'ko‘ngil'],
      ['Jamshid jomi', 'ko‘ngil kaliti'],
    ],
    quiz: [
      { q: 'Dostonda ajdaho nimaning ramzi?', options: ['nafs', 'g‘azab', 'saltanat', 'ko‘ngil'], answer: 0 },
      { q: 'Oyinayi jahonnamo nimaning ramzi?', options: ['ko‘ngil', 'nafs', 'dunyo', 'boylik'], answer: 0 },
      { q: 'Suqrot qanday timsol?', options: ['piri murshid, komil inson', 'nafs', 'dushman', 'shoh'], answer: 0 },
      { q: 'Sher nimaning ramzi?', options: ['g‘azab', 'ishq', 'kuch', 'shohlik'], answer: 0 },
      { q: '«Solik» kim?', options: ['tariqat yo‘liga kirgan oshiq', 'shoh', 'savdogar', 'askar'], answer: 0 },
      { q: 'Xusrav va Sheruya qanday timsol?', options: ['nafsga qul bo‘lgan bandalar', 'ustozlar', 'pirlar', 'oshiqlar'], answer: 0 },
      { q: 'Dev nimani anglatadi?', options: ['saltanat — hokimiyat ishqi', 'ko‘ngil', 'ilm', 'do‘stlik'], answer: 0 },
    ],
    sort: {
      categories: ['Yo‘l ko‘rsatuvchilar', 'To‘siqlar'],
      items: [
        { text: 'Suqrot', cat: 0 }, { text: 'ajdaho', cat: 1 },
        { text: 'Xizr', cat: 0 }, { text: 'dev', cat: 1 },
        { text: 'Suhaylo', cat: 0 }, { text: 'sher', cat: 1 },
        { text: 'Jamshid jomi', cat: 0 }, { text: 'temir paykar', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Solikning yo‘li', items: ['Ishq dardi bilan tug‘ilish', 'Dunyoviy ilm va hunar', 'Ustoz izlash', 'Nafs, g‘azab, saltanatni yengish', 'Ko‘ngil sirini anglash', 'Riyozat — mashaqqat', 'Ilohiy vasl'] },
    ],
    qa: [
      { q: 'Nega ishq ehtiyojini dunyo boyliklari qondira olmaydi?', a: 'Ishq ruhiy ehtiyoj; uni moddiy narsa to‘ldira olmaydi.' },
      { q: 'Farhodning ajdaho, dev, sherni yengishi nimani anglatadi?', a: 'Komil inson nafs, hokimiyat ishqi va g‘azabni yengishi kerak.' },
    ],
    odd: [
      { items: ['Suqrot', 'Xizr', 'Suhaylo', 'Xusrav'], answer: 3, why: 'Xusrav — nafs bandasi, qolganlari ustozlar.' },
    ],
    debate: [
      { claim: 'Dostonni faqat sevgi qissasi deb o‘qish mumkin.', pro: 'Syujet — muhabbat hikoyasi.', con: 'Ramzlarni bilmasa, asarning chuqur ma’nosi ochilmaydi.' },
    ],
    creative: [
      { task: 'Bugungi hayotda «ajdaho» (nafs) qanday ko‘rinishda bo‘lishi mumkin? 2 misol ayting.', time: 90 },
    ],
  },

  /* ===================== 39. Bobur — Xatting aro uzoring ===================== */
  {
    id: 'ad9-bobur-1',
    source: 'III chorak • 39-dars • 146–149-betlar',
    title: 'Zahiriddin Muhammad Bobur. «Xatting aro uzoring...» g‘azali',
    short: 'Bobur hayoti va merosi; musajja g‘azal, ichki qofiya, yor go‘zalligi tasviri',
    theme: { emoji: '🌷', grad: 'from-emerald-700 via-green-500 to-rose-500', border: 'border-emerald-200', tag: 'Mumtoz lirika • G‘azal' },
    lesson: [
      {
        title: 'Shoh, shoir, olim',
        emoji: '👑',
        steps: [
          { e: '🏰', t: 'Amir Temur', d: '' },
          { e: '👤', t: 'Mironshoh', d: '' },
          { e: '👤', t: 'Sulton Muhammad mirzo', d: '' },
          { e: '👤', t: 'Abusaid mirzo', d: '' },
          { e: '👤', t: 'Umarshayx mirzo', d: '' },
          { e: '⭐', t: 'Zahiriddin Muhammad Bobur', d: 'Amir Temurning beshinchi avlodi. Ismini Xoja Ubaydulloh Ahror valiy qo‘ygan.' },
        ],
      },
      {
        title: 'Hayot yo‘li',
        video: AD9_MEDIA.boburDoc,
        emoji: '🗺️',
        cards: [
          { e: '🏔️', t: 'Andijon', d: 'Otasidan keyin hokim bo‘ldi.' },
          { e: '🕌', t: 'Samarqand', d: 'Ikki bor egalladi, ikki bor qo‘ldan berdi.' },
          { e: '⛰️', t: 'Kobul va G‘azna', d: 'Yangi davlat qurdi.' },
          { e: '🐘', t: 'Hindiston', d: 'Boburiylar imperiyasiga asos soldi — 300 yildan ortiq hukmronlik.' },
        ],
      },
      {
        title: 'Boy meros',
        emoji: '📚',
        facts: [
          { n: '400+', l: 'she’r — «Hind devoni»da' },
          { n: '20', l: 'yoshida «Xatti Boburiy» yozuvini kashf etgan' },
          { n: '6', l: 'jildli «Kulliyot» — 2024-yilda nashr' },
          { n: '1494', l: '«Boburnoma» shu yildan boshlanadi' },
        ],
        text: '«Boburnoma» (memuar), «Mubayyin» (fiqh), «Aruz risolasi», «Volidiya» tarjimasi. Bobur — zullisonayn (ikki tilda ijod qilgan) shoir. G‘azallarida yor timsoli ko‘pincha Vatan sog‘inchi bilan hamohang.',
      },
      {
        title: '«Xatting aro uzoring...»',
        emoji: '🌷',
        poem: {
          lines: [
            'Xatting aro uzoring sabza ichinda lola,',
            'Ul chashmi purxumoring loladag‘i g‘azola.',
            'Barcha parilar, ey jon, girdingda zor-u hayron,',
            'Go‘yo erur namoyon oy tegrasida hola.',
            'Mehr-u vafoni, ey yor, ko‘p ko‘rdi sendin ag‘yor,',
            'Javr-u jafoni bisyor qilding manga havola.',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
      },
      {
        title: 'Lug‘at va tasvir',
        emoji: '🔍',
        reveal: [
          { q: '🌿 Xat — sabza (maysa), uzor (yuz) — lola', a: 'Yuzdagi mayin tuklar orasidagi chehra — maysa ichidagi lola: bahor manzarasidek tasvir.' },
          { q: '🦌 Chashmi purxumor — g‘azola', a: 'Mast, xumorli ko‘zlar lolazordagi ohu (kiyik)ga o‘xshatilgan.' },
          { q: '🌙 Parilar — hola', a: 'Yor atrofidagi parilar oy atrofidagi nurli gardishdek — yor oy, ular uning nuri.' },
          { q: '💔 Oshiq — yor — ag‘yor', a: 'An’anaviy uchburchak: yor begonaga mehr, oshiqqa jafo ko‘rsatadi — bu oshiqni sinash.' },
        ],
      },
      {
        title: 'Musajja g‘azal',
        video: AD9_MEDIA.lola,
        emoji: '🎼',
        rule: 'Musajja g‘azalda bayt teng to‘rt bo‘lakka bo‘linadi: 1-, 2-, 3-bo‘laklar o‘zaro qofiyalanadi (ichki qofiya — saj’), 4-bo‘lak esa matladagi asosiy qofiya bilan ohangdosh bo‘ladi.',
        ruleLabel: 'Nazariya',
        table: {
          head: ['Bayt', 'Ichki qofiya', 'Asosiy qofiya'],
          rows: [
            ['1', 'uzoring — purxumoring', 'lola — g‘azola'],
            ['2', 'ey jon — hayron — namoyon', 'hola'],
            ['3', 'ey yor — ag‘yor — bisyor', 'havola'],
            ['4', 'pariro‘ — uyqu — tegru', 'nola'],
            ['5', '…', 'risola'],
          ],
        },
        mission: { t: 'Tinglang va kuylang', d: 'Ozodbek Nazarbekov ijrosidagi «Lola» qo‘shig‘ini tinglang va 5-bayt ichki qofiyalarini toping. Karaoke tarzida kuylab ko‘ring!', sec: 240 },
      },
    ],
    pairs: [
      ['Xat', 'yuzdagi mayin tuk'],
      ['Uzor', 'yuz, chehra'],
      ['Sabza', 'maysa'],
      ['Purxumor', 'mast, xumorli'],
      ['G‘azola', 'ohu, kiyik'],
      ['Hola', 'oy gardishi'],
      ['Ag‘yor', 'begonalar, raqiblar'],
      ['Zullisonayn', 'ikki tilda ijod qiluvchi'],
    ],
    quiz: [
      { q: 'Bobur Amir Temurning nechanchi avlodi?', options: ['beshinchi', 'uchinchi', 'ikkinchi', 'yettinchi'], answer: 0 },
      { q: 'Boburga ism qo‘ygan zot:', options: ['Xoja Ahror valiy', 'Umarshayx mirzo', 'Yunusxon', 'Navoiy'], answer: 0 },
      { q: '«Xatti Boburiy» nima?', options: ['Bobur kashf etgan yozuv', 'g‘azal', 'devon', 'qal’a'], answer: 0 },
      { q: '«Hind devoni»da nechta she’r bor?', options: ['400 dan ortiq', '100', '50', '1000'], answer: 0 },
      { q: 'Yor yuzi nimaga o‘xshatiladi?', options: ['maysa ichidagi lolaga', 'quyoshga', 'atirgulga', 'yulduzga'], answer: 0 },
      { q: 'G‘azalda ko‘z nimaga o‘xshatiladi?', options: ['g‘azola (ohu)ga', 'yulduzga', 'dengizga', 'olmosga'], answer: 0 },
      { q: 'Bayt to‘rt bo‘lakka bo‘linib, ichki qofiyalangan g‘azal:', options: ['musajja', 'musammat', 'masnu', 'mustazod'], answer: 0 },
      { q: 'Boburning qaysi devoni bizgacha yetib kelmagan?', options: ['«Kobul devoni»', '«Hind devoni»', '«Xazoyin ul-maoniy»', '«Badoe’ ul-bidoya»'], answer: 0 },
    ],
    sort: {
      categories: ['O‘xshatilmish', 'O‘xshatish'],
      items: [
        { text: 'uzor (yuz)', cat: 0 }, { text: 'lola', cat: 1 },
        { text: 'xat', cat: 0 }, { text: 'sabza', cat: 1 },
        { text: 'chashmi purxumor', cat: 0 }, { text: 'g‘azola', cat: 1 },
        { text: 'parilar davrasi', cat: 0 }, { text: 'hola', cat: 1 },
      ],
    },
    sequences: [
      { title: 'Boburning hayot yo‘li', items: ['Andijon hokimi', 'Samarqandni egallash', 'Kobul va G‘azna', 'Hindiston', 'Boburiylar imperiyasi'] },
    ],
    qa: [
      { q: 'Bobur g‘azallarida yor timsoli nima bilan hamohang?', a: 'Vatan sog‘inchi va musofirlik iztirobi bilan.' },
      { q: 'Maqtadagi «yuz» so‘zi orqali qanday san’at yuzaga kelgan?', a: 'Tajnis/iyhom: «yuz» — chehra va 100 soni; «yuz risola» — yuz (sahifa)dagi ko‘z yoshi xatlari.' },
      { q: 'Yor nega ag‘yorga mehr, oshiqqa jafo ko‘rsatadi?', a: 'Mumtoz an’anada bu oshiq ishqining sinovi; oshiq jafoni ham lutf deb qabul qiladi.' },
    ],
    odd: [
      { items: ['«Boburnoma»', '«Mubayyin»', '«Aruz risolasi»', '«Xamsa»'], answer: 3, why: '«Xamsa» — Navoiy asari.' },
    ],
    debate: [
      { claim: 'Bobur avvalo shoir, keyin shoh.', pro: 'She’rlari va «Boburnoma» abadiy yashaydi.', con: 'U buyuk saltanat asoschisi sifatida tarixni o‘zgartirgan.' },
    ],
    creative: [
      { task: 'Bahor tasviri orqali bir insonning go‘zalligini 2 misrada ifodalang.', time: 120 },
    ],
  },

  /* ===================== 40. Bobur — Tishing dur ===================== */
  {
    id: 'ad9-bobur-2',
    source: 'III chorak • 40-dars • 149–152-betlar',
    title: 'Zahiriddin Muhammad Bobur. «Tishing dur...» g‘azali. Masnu. Tardi aks',
    short: 'O‘ngdan ham, teskarisiga ham o‘qiladigan sehrli g‘azal: masnu she’r va tardi aks san’ati',
    theme: { emoji: '🔄', grad: 'from-sky-700 via-indigo-600 to-rose-500', border: 'border-indigo-200', tag: 'Mumtoz lirika • Masnu' },
    lesson: [
      {
        title: 'Sehrli g‘azal',
        emoji: '🔄',
        poem: {
          lines: [
            'Tishing dur, labing marjon, xading gul, xating rayhon,',
            'Yuzung hur, soching anbar, so‘zung mul, menging meynon.',
            'Meynon menging, so‘zing mul, anbar soching, yuzung hur,',
            'Rayhon xating, xading gul, marjon labing, tishing dur.',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
        reveal: [{ q: 'Ikkinchi bayt birinchisi bilan qanday bog‘liq?', a: 'Birinchi baytning so‘zlari teskari tartibda qaytadi! 1-misra 4-misrada, 2-misra 3-misrada teskari keladi.' }],
      },
      {
        title: 'Yor portreti',
        emoji: '🎨',
        table: {
          head: ['O‘xshatilmish', 'O‘xshatish', 'Ma’nosi'],
          rows: [
            ['Tish', 'dur', 'oppoq marvarid'],
            ['Lab', 'marjon', 'qizil marjon'],
            ['Xad (yuz)', 'gul', 'nafis, qizg‘ish'],
            ['Xat', 'rayhon', 'yam-yashil, xushbo‘y'],
            ['Yuz', 'hur', 'jannat go‘zali'],
            ['Soch', 'anbar', 'xushbo‘y, qora'],
            ['So‘z', 'mul (may)', 'mast qiluvchi'],
            ['Meng (xol)', 'meynon (qora)', 'qora xol'],
          ],
        },
        reveal: [{ q: 'Mumtoz adabiyotda yor so‘zi asalga qiyoslanadi. Bobur nega «mul»ga o‘xshatadi?', a: 'Yorning so‘zi oshiqni mast qiladi, hushidan ayiradi — asaldan ham kuchliroq ta’sir.' }],
      },
      {
        title: 'Masnu she’r',
        emoji: '💎',
        rule: 'Masnu (arabcha — «bezakli, san’atli») — bir necha badiiy san’at mahorat bilan qo‘llangan she’r. Unda so‘zlar o‘rni almashtirilib, baytlar teskarisiga o‘qilib, yangi baytlar hosil bo‘ladi.',
        ruleLabel: 'Nazariya',
        facts: [
          { n: '10+', l: 'masnu she’r Bobur lirikasida' },
          { n: '2', l: 'yo‘nalishda o‘qiladi: o‘ngdan va teskari' },
        ],
      },
      {
        title: 'Tardi aks',
        emoji: '↔️',
        rule: 'Tardi aks (arabcha — «teskari qilib takrorlash») — ikki so‘z yoki birikmani avval bir tartibda, so‘ng o‘rnini almashtirib takrorlash san’ati.',
        ruleLabel: 'Nazariya',
        cards: [
          { e: '➡️', t: 'Balodur manga hajring, davodur manga vasling', d: '' },
          { e: '⬅️', t: 'Vasling manga davodur, hajring manga balodur', d: '' },
        ],
        reveal: [{ q: 'G‘azalda boshdan oxirigacha tardi aks qo‘llangan deyish mumkinmi?', a: 'Ha — har ikki baytdan ikkinchisi birinchisini teskari takrorlaydi; butun g‘azal tardi aks asosiga qurilgan.' }],
      },
      {
        title: 'Tazod — oshiq holati',
        emoji: '⚖️',
        vs: {
          q: 'Qarama-qarshi juftlar',
          a: { t: '😢 Azob', pts: ['hajr — balo', 'itob — ofat'] },
          b: { t: '😊 Shifo', pts: ['vasl — davo', 'hadis (so‘z) — darmon'] },
        },
        reveal: [{ q: '«Chu Bobur sanga quldur, nazar qil anga zinhor» va teskari varianti — qaysisida hukm qat’iyroq?', a: 'Teskari variantda «Zinhor anga nazar qil» bilan boshlanadi — iltijo kuchliroq, buyruqqa yaqin.' }],
      },
      {
        title: 'Guruh ishi',
        video: AD9_MEDIA.tishingDur,
        emoji: '👥',
        cards: [
          { e: '1️⃣', t: '1-guruh', d: 'Toq misralar bilan boshlanuvchi baytlarni yozing; qofiya tizimi va raviyni aniqlang.' },
          { e: '2️⃣', t: '2-guruh', d: 'Juft misralar bilan boshlanuvchi baytlarni yozing; qofiya va raviyni aniqlang.' },
          { e: '3️⃣', t: '3-guruh', d: 'Yorga berilgan barcha ta’riflarni o‘xshatilmish — o‘xshatish jadvaliga joylang.' },
        ],
        mission: { t: 'Doskada', d: 'Har guruh natijasini «Doska»da yozib ko‘rsatsin. G‘azalda ikkita matla va ikkita maqta bor deyish mumkinmi? Tinglang: Ozodbek Nazarbekov ijrosidagi qo‘shiq.', sec: 360 },
      },
    ],
    pairs: [
      ['Dur', 'marvarid — tish'],
      ['Marjon', 'qizil tosh — lab'],
      ['Anbar', 'xushbo‘y modda — soch'],
      ['Mul', 'may — so‘z'],
      ['Meng', 'xol'],
      ['Meynon', 'qora'],
      ['Tafoxur', 'faxrlanish'],
      ['Itob', 'malomat, ta’na'],
    ],
    quiz: [
      { q: 'G‘azalda tish nimaga o‘xshatiladi?', options: ['durga', 'marjonga', 'gulga', 'rayhonga'], answer: 0 },
      { q: 'Lab nimaga o‘xshatiladi?', options: ['marjonga', 'durga', 'anbarga', 'mulga'], answer: 0 },
      { q: '«Masnu» so‘zining ma’nosi:', options: ['bezakli, san’atli', 'teskari', 'qofiyali', 'qisqa'], answer: 0 },
      { q: '«Tardi aks» nima?', options: ['so‘zlarni teskari tartibda takrorlash', 'ichki qofiya', 'bo‘rttirish', 'o‘xshatish'], answer: 0 },
      { q: '«Balodur manga hajring, davodur manga vasling» — qaysi san’at?', options: ['tazod', 'tashbeh', 'talmeh', 'tajnis'], answer: 0 },
      { q: 'Ko‘z va ko‘ngil g‘azalda kim deb ataladi?', options: ['tafoxur qiluvchilar', 'dushmanlar', 'qullar', 'do‘stlar'], answer: 0 },
      { q: 'Bobur lirikasida nechtadan ortiq masnu she’r bor?', options: ['10', '2', '50', '100'], answer: 0 },
    ],
    sort: {
      categories: ['Hajr (ayriliq) olami', 'Vasl (visol) olami'],
      items: [
        { text: 'balo', cat: 0 }, { text: 'davo', cat: 1 },
        { text: 'itob', cat: 0 }, { text: 'hadis (so‘z)', cat: 1 },
        { text: 'ofat', cat: 0 }, { text: 'darmon', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ko‘z va ko‘ngil nega faxrlanadi?', a: 'Ko‘ngil yor ko‘ziga shaydo, ko‘z yuziga hayron — ikkalasi ham shunday go‘zallikni ko‘rganidan faxrlanadi.' },
      { q: 'Takror o‘xshatishlar g‘azal mazmuniga qanday ta’sir qiladi?', a: 'Yor go‘zalligi ikki marta, ikki tomondan ta’kidlanadi; she’r musiqiy va sehrli bo‘ladi.' },
      { q: 'Masnu she’r yozish nega qiyin?', a: 'So‘zlar ham ma’noli, ham teskari tartibda grammatik to‘g‘ri bo‘lishi kerak.' },
    ],
    odd: [
      { items: ['dur', 'marjon', 'anbar', 'qilich'], answer: 3, why: 'Qilich yor portretida yo‘q.' },
      { items: ['masnu', 'tardi aks', 'tazod', 'roman'], answer: 3, why: 'Roman — janr, qolganlari badiiy san’atlar.' },
    ],
    debate: [
      { claim: 'Masnu she’r — so‘z o‘yini, unda tuyg‘u kam.', pro: 'Shakl mazmundan ustun chiqadi.', con: 'Bobur shaklni ham, tuyg‘uni ham birlashtirgan.' },
    ],
    creative: [
      { task: 'O‘zingiz tardi aks qiling: «Kitob — do‘stim, do‘stim — kitob» kabi bir misra tuzing.', time: 90 },
      { task: 'Do‘stingizni 4 ta o‘xshatish bilan tasvirlang (ko‘zi — ..., so‘zi — ...).', time: 90 },
    ],
  },
];

const ADABIYOT_9_P5 = [
  /* ===================== 41. Bobur — qiyosiy tahlil ===================== */
  {
    id: 'ad9-bobur-qiyosiy',
    source: 'III chorak • 41-dars • 152–154-betlar',
    title: 'Bobur. Qiyosiy tahlil: «Boburnoma»dan lavha, ikki g‘azal va «Armon» surati',
    short: 'Toshkentdagi sargardonlik, «Jonimdin o‘zga...», «Keldi ul vaqtki...» va Akmal Nur surati',
    theme: { emoji: '🧭', grad: 'from-amber-800 via-orange-600 to-sky-600', border: 'border-orange-200', tag: 'Qiyosiy tahlil • Hasbi hol' },
    lesson: [
      {
        title: 'To‘rt manba — bitta dard',
        video: AD9_MEDIA.buyuklar,
        emoji: '🧩',
        cards: [
          { e: '📖', t: '«Boburnoma»dagi lavha', d: 'Toshkentdagi muhtojlik va xorlik (1500–1501).' },
          { e: '💔', t: '«Jonimdin o‘zga...»', d: 'Vafodor yor topolmagan oshiq.' },
          { e: '🚶', t: '«Keldi ul vaqtki...»', d: 'Bosh olib ketish qarori.' },
          { e: '🎨', t: '«Armon» surati', d: 'Rassom Akmal Nur talqini.' },
        ],
      },
      {
        title: 'Toshkentdagi kunlar',
        emoji: '🏚️',
        text: 'Samarqandni ikki bor egallab, yana qo‘ldan bergan Bobur yordam so‘rab Toshkentga — tog‘alari va bobosi Yunusxon huzuriga keladi. Unga viloyat va’da qilinadi, ammo va’dalar va’daligicha qoladi.',
        doc: { title: '«Boburnoma»dan', text: 'Toshkandda bo‘lgan paytimda xiyla muhtojlik va xorlik tortildi, viloyat yo‘q, viloyat umidvorligi yo‘q, navkarlar aksar tarqadi... Bunday qiyinchilik bilan tirik bo‘lguncha, bosh olib yo‘qolib ketsam yaxshiroq.', from: 'Zahiriddin Muhammad Bobur' },
      },
      {
        title: '«Jonimdin o‘zga...»',
        emoji: '💔',
        poem: {
          lines: [
            'Jonimdin o‘zga yori vafodor topmadim,',
            'Ko‘nglumdin o‘zga mahrami asror topmadim.',
            'Bobur, o‘zingni o‘rgatako‘r yorsizki, men',
            'Istab jahonni muncha qilib yor topmadim.',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
        reveal: [{ q: 'G‘azaldagi «yor»ni Vatan timsoli deyish mumkinmi?', a: 'Ha: Bobur jahonni kezib, «yor» topolmaydi — bu yurtsizlik, vatan sog‘inchi; yorsizlikka ko‘nikish — musofirlikka ko‘nikish.' }],
      },
      {
        title: '«Keldi ul vaqtki...»',
        emoji: '🚶',
        poem: {
          lines: [
            'Keldi ul vaqtki, boshimni olib ketgaymen,',
            'Olam ichra ayog‘im yetganicha yitgaymen.',
            'Dema Boburga netarsen, bosh olib ketmak ne?',
            'Tengrining xosti mundoq esa, men netgaymen?',
          ],
          author: 'Zahiriddin Muhammad Bobur',
        },
        reveal: [{ q: 'Bobur o‘ziga qanday taskin beradi?', a: '«Tengrining xohishi shunday bo‘lsa, men nima qilay?» — taqdir qazosiga iqrorlik, ichki xotirjamlik izlash.' }],
      },
      {
        title: '«Armon» surati',
        emoji: '🎨',
        text: 'Rassom Akmal Nurning «Armon» asariga qarang: Bobur taxtga teskari o‘tirgan, o‘ng qo‘li bilan taxt qubbasini ushlab turibdi.',
        reveal: [
          { q: 'Nega Bobur taxtga teskari tasvirlangan?', a: 'Saltanatdan yuz o‘girgan, taqdir uni taxtdan uzoqlashtirgan — ammo...' },
          { q: '...nega u taxt qubbasini qo‘lidan qo‘ymaydi?', a: 'Umid va mas’uliyat: u hali kurashni to‘xtatmagan, saltanat orzusi va el g‘ami uni tark etmagan.' },
          { q: 'Surat nega «Armon» deb nomlangan?', a: 'Vatanni tark etish, yetolmagan orzular, qaytolmagan yurt — umrbod armon.' },
        ],
      },
      {
        title: 'Qiyosiy jadval',
        emoji: '📊',
        table: {
          head: ['Savol', 'Lavha', 'G‘azallar', 'Surat'],
          rows: [
            ['Qanday iztirob?', 'muhtojlik, xorlik', 'yorsizlik, furqat', 'armon'],
            ['Etak silkish', '«bosh olib ketsam»', '«boshimni olib ketgaymen»', 'teskari o‘tirish'],
            ['El g‘ami', '«men bilan qolganlar...»', '«ulus ko‘zida xor»', 'taxtni ushlab turish'],
            ['Umid', 'Shayboniyxonga qarshi reja', '«Tengrining xosti»', 'qo‘ldagi qubba'],
          ],
        },
        mission: { t: 'Bobur monologi', d: 'G‘azallardagi so‘z va jumlalardan foydalanib, nasriy «Bobur monologi»ni yozing va yoddan ijro etishga tayyorlaning.', sec: 600 },
      },
    ],
    pairs: [
      ['Mahrami asror', 'sirdosh'],
      ['Furqat', 'ayriliq'],
      ['Usruk ko‘z', 'mast ko‘z'],
      ['Mubtalo', 'giriftor, oshiq bo‘lgan'],
      ['Xosti', 'xohish, iroda'],
      ['Akmal Nur', '«Armon» surati muallifi'],
      ['Yunusxon', 'Boburning ona tomondan bobosi'],
      ['Shayboniyxon', 'Boburning raqibi'],
    ],
    quiz: [
      { q: 'Bobur yordam so‘rab qayerga boradi?', options: ['Toshkentga', 'Hirotga', 'Kobulga', 'Buxoroga'], answer: 0 },
      { q: '«Jonimdin o‘zga yori vafodor topmadim» — kim yori vafodor?', options: ['o‘z joni', 'do‘sti', 'onasi', 'oti'], answer: 0 },
      { q: '«Mahrami asror» ma’nosi:', options: ['sirdosh', 'dushman', 'shoh', 'yo‘lovchi'], answer: 0 },
      { q: '«Armon» suratida Bobur qanday tasvirlangan?', options: ['taxtga teskari o‘tirgan', 'otda', 'jangda', 'kitob o‘qiyotgan'], answer: 0 },
      { q: '«Keldi ul vaqtki...» g‘azalida Bobur nimaga ahd qiladi?', options: ['bosh olib ketishga', 'taxtga qaytishga', 'uylanishga', 'jang qilishga'], answer: 0 },
      { q: 'Bobur Toshkentga qachon borgan?', options: ['1500–1501', '1494', '1526', '1483'], answer: 0 },
    ],
    sort: {
      categories: ['Iztirob', 'Umid'],
      items: [
        { text: 'muhtojlik va xorlik', cat: 0 }, { text: 'qo‘ldagi taxt qubbasi', cat: 1 },
        { text: 'navkarlar tarqadi', cat: 0 }, { text: 'Shayboniyxonga qarshi reja', cat: 1 },
        { text: 'yor topmadim', cat: 0 }, { text: 'ergashib yurganlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Bobur qay o‘rinlarda el uchun qayg‘uradi?', a: 'Unga umid bilan ergashgan oz sonli kishilar haqida o‘ylaganda.' },
      { q: 'Bobur o‘ziga qanday jiddiy e’tiroz bildiradi?', a: '«Necha o‘zumni ulus ko‘zida xor etgaymen?» — xorlikka chidashni o‘ziga or deb biladi.' },
    ],
    odd: [
      { items: ['lavha', 'g‘azal', 'surat', 'doston'], answer: 3, why: 'Darsda doston qiyoslanmaydi.' },
    ],
    debate: [
      { claim: 'Boburning Vatandan ketishi — mag‘lubiyat.', pro: 'U o‘z yurtini saqlab qololmadi.', con: 'U buyuk saltanat qurdi va o‘zbek madaniyatini dunyoga tanitdi.' },
    ],
    creative: [
      { task: '«Armon» suratiga yangi nom o‘ylab toping va asoslang.', time: 60 },
    ],
  },

  /* ===================== 42. 3-BSB Audiomatn ===================== */
  {
    id: 'ad9-bsb-audio',
    source: 'III chorak • 42-dars • 3-BSB. Loyiha ishi (50 ball)',
    title: '3-BSB. Loyiha ishi: audiomatn tayyorlash',
    short: 'Ifodali o‘qish, audiokitob va podkast: tanlash, ssenariy, ovoz, mashq va taqdimot',
    theme: { emoji: '🎙️', grad: 'from-rose-700 via-red-500 to-amber-400', border: 'border-rose-200', tag: 'Loyiha • Summativ baholash' },
    lesson: [
      {
        title: 'Adabiyotni eshitamiz!',
        emoji: '🎧',
        text: 'Bugun siz «ovoz rejissyori»siz. Vazifa — o‘rganilgan asardan parcha tanlab, uni audiomatn (audiokitob yoki podkast) shakliga keltirish.',
        cards: [
          { e: '📚', t: 'Audiokitob', d: 'Parchani ifodali, rollarga bo‘lib o‘qish.' },
          { e: '🎙️', t: 'Podkast', d: 'Asar haqida suhbat: boshlovchi + mehmon.' },
          { e: '🎭', t: 'Radiospektakl', d: 'Rollar, ovoz effektlari, musiqa.' },
        ],
      },
      {
        title: 'Mavzu tanlang',
        emoji: '🎡',
        cards: [
          { e: '🏹', t: '«Alpomish»', d: 'Barchinning javobi yoki poyga lavhasi.' },
          { e: '🔭', t: '«Ulug‘bek xazinasi»', d: 'Ustoz va shogird suhbati.' },
          { e: '⚔️', t: '«Farhod va Shirin»', d: 'Xusrav va Farhod munozarasi.' },
          { e: '🌸', t: 'She’rlar', d: '«Na’matak», Bobur g‘azallari.' },
        ],
      },
      {
        title: 'Loyiha bosqichlari',
        emoji: '🪜',
        steps: [
          { e: '1', t: 'Tanlash', d: 'Parcha (2–3 daqiqa o‘qiladigan) va janrni tanlang.' },
          { e: '2', t: 'Ssenariy', d: 'Kim nimani o‘qiydi, qayerda pauza, qayerda musiqa yoki tovush effekti.' },
          { e: '3', t: 'Mashq', d: 'Urg‘u, intonatsiya, temp ustida ishlang. 3 marta takrorlang.' },
          { e: '4', t: 'Yozib olish', d: 'Uyda yoki maktab kompyuterida, sokin xonada yozib oling.' },
          { e: '5', t: 'Taqdimot', d: 'Sinfda tinglatish va 1 daqiqada loyihani izohlash.' },
        ],
        note: 'Darsda telefondan foydalanilmaydi: yozib olish uyda yoki maktab kompyuterida bajariladi. Sinfda jonli ijro ham mumkin.',
      },
      {
        title: 'Ifodali o‘qish sirlari',
        emoji: '🗣️',
        reveal: [
          { q: '🎚️ Intonatsiya', a: 'Savol, xitob, hayajon — ovoz ohangi o‘zgarishi kerak.' },
          { q: '⏸️ Pauza', a: 'Misra va gaplar orasida to‘xtang; muhim so‘zdan keyin uzunroq pauza.' },
          { q: '🐢 Temp', a: 'Hayajonli joyda tezroq, o‘ychan joyda sekinroq.' },
          { q: '🎭 Rol', a: 'Har qahramonga alohida ovoz: Xusrav — hukmron, Farhod — sokin va qat’iy.' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Parcha tanlovi va asar mazmunini bilish', '10'],
            ['Ifodali o‘qish: intonatsiya, pauza, temp', '15'],
            ['Talaffuz va nutq madaniyati', '10'],
            ['Ijodiy yondashuv: musiqa, effekt, rollar', '10'],
            ['Taqdimot va izoh', '5'],
          ],
        },
        mission: { t: 'Jamoa tuzish', d: 'Baraban yordamida 3–4 kishilik jamoalar tuzing va parchani tanlang.', sec: 300 },
      },
    ],
    pairs: [
      ['Audiokitob', 'asarni ovozda o‘qish'],
      ['Podkast', 'audio suhbat'],
      ['Intonatsiya', 'ovoz ohangi'],
      ['Pauza', 'to‘xtam'],
      ['Temp', 'nutq tezligi'],
      ['Ssenariy', 'loyiha rejasi'],
    ],
    quiz: [
      { q: 'Audiomatnda pauzaning vazifasi:', options: ['ma’noni ta’kidlash', 'vaqtni cho‘zish', 'nafas olish faqat', 'hech qanday'], answer: 0 },
      { q: 'Hayajonli lavhada temp qanday bo‘ladi?', options: ['tezroq', 'juda sekin', 'bir xil', 'to‘xtaydi'], answer: 0 },
      { q: 'Podkast nima?', options: ['audio suhbat', 'rasm', 'film', 'kitob muqovasi'], answer: 0 },
      { q: 'Loyihaning birinchi bosqichi:', options: ['parcha tanlash', 'yozib olish', 'taqdimot', 'musiqa qo‘shish'], answer: 0 },
      { q: 'Rollarga bo‘lib o‘qishda nima muhim?', options: ['har qahramonga alohida ovoz', 'hammasi bir ovozda', 'tez o‘qish', 'pichirlash'], answer: 0 },
    ],
    sort: {
      categories: ['Yaxshi audiomatn', 'Kamchilik'],
      items: [
        { text: 'aniq talaffuz', cat: 0 }, { text: 'monoton ovoz', cat: 1 },
        { text: 'o‘rinli pauza', cat: 0 }, { text: 'shovqinli fon', cat: 1 },
        { text: 'ifodali intonatsiya', cat: 0 }, { text: 'shoshib o‘qish', cat: 1 },
      ],
    },
    sequences: [{ title: 'Loyiha bosqichlari', items: ['Tanlash', 'Ssenariy', 'Mashq', 'Yozib olish', 'Taqdimot'] }],
    qa: [
      { q: 'Audiomatn adabiyotni tushunishga qanday yordam beradi?', a: 'Matnni his qilib, intonatsiya orqali qahramon ruhiyatini ochishga o‘rgatadi.' },
      { q: 'Qaysi asar audiomatn uchun eng mos deb o‘ylaysiz?', a: 'Erkin javob — dialoglarga boy, hissiy asarlar.' },
    ],
    odd: [{ items: ['intonatsiya', 'pauza', 'temp', 'muqova'], answer: 3, why: 'Muqova — kitobga oid, ovozga emas.' }],
    debate: [{ claim: 'Audiokitob qog‘oz kitob o‘rnini bosa oladi.', pro: 'Qulay, istalgan joyda tinglash mumkin.', con: 'O‘qish tasavvur va savodxonlikni ko‘proq rivojlantiradi.' }],
    creative: [{ task: 'Bir misrani uch xil kayfiyatda o‘qing: quvnoq, g‘amgin, g‘azabli.', time: 60 }],
  },

  /* ===================== 43. Hayotga muhabbat — 1 ===================== */
  {
    id: 'ad9-london-1',
    source: 'III chorak • 43-dars • 155–160-betlar',
    title: 'Jek London. «Hayotga muhabbat» (1)',
    short: 'Shimolning shafqatsiz tabiati, Billning tashlab ketishi va 67 dona gugurt',
    theme: { emoji: '🏔️', grad: 'from-slate-700 via-sky-700 to-cyan-400', border: 'border-sky-200', tag: 'Jahon adabiyoti • Hikoya' },
    lesson: [
      {
        title: 'Matros, oltin izlovchi, yozuvchi',
        emoji: '⚓',
        facts: [
          { n: '1876', l: '12-yanvar, San-Fransisko' },
          { n: 'Jon Griffit', l: 'yozuvchining asl ismi' },
          { n: '1905', l: '«Hayotga muhabbat» nashr etilgan' },
          { n: '1916', l: '22-noyabrda vafot etgan' },
        ],
        text: 'Yaponiya sohillari va Bering dengizida matros, Alyaskada oltin izlovchi bo‘lgan. Tasodifan gazeta tanlovida g‘olib bo‘lib, yozuvchilikni boshlagan. «Dengiz bo‘risi», «Oq so‘yloq», «Martin Iden» — jahon adabiyoti durdonalari.',
      },
      {
        title: 'Hikoya maydoni',
        emoji: '🗺️',
        cards: [
          { e: '🧊', t: 'Kanada tundrasi', d: 'Na daraxt, na buta — poyonsiz, dahshatli sahro.' },
          { e: '🌊', t: 'Koppermayn daryosi', d: 'Shimoliy muz dengiziga quyiladi.' },
          { e: '🐻', t: 'Katta Ayiq ko‘li', d: 'Yo‘lovchilar maqsad qilgan yo‘nalish.' },
          { e: '🌲', t: '«Kichik og‘ochlar o‘lkasi»', d: 'Titchinichili ko‘li — ozuqa yashirilgan joyga yo‘l.' },
        ],
      },
      {
        title: '«Bill!»',
        emoji: '😱',
        text: 'Ikki holdan toygan yo‘lovchi muzdek soydan kechib o‘tmoqda. Orqadagisi oyog‘ini chiqarib oladi va hamrohini chaqiradi. Ammo Bill orqasiga bir marta ham qayrilmay, tepalik ortida g‘oyib bo‘ladi.',
        quote: { text: 'Ko‘zlarida yaralangan bug‘uniki singari chuqur qayg‘u ifodasi', by: 'Jek London' },
        reveal: [{ q: 'Muallif nega aynan bug‘u timsolidan foydalangan?', a: 'Bug‘u — himoyasiz, ovlanadigan jonzot. Yaralangan bug‘u ko‘zi — tashlab ketilgan, yolg‘iz qolgan insonning ojizligi.' }],
      },
      {
        title: 'Xiyonatmi yoki omon qolish?',
        emoji: '⚖️',
        vs: {
          q: 'Bill nega javob bermadi?',
          a: { t: '🐍 Xiyonat', pts: ['Do‘stini og‘ir holatda tashladi', 'Chaqiriqni eshitib turib qayrilmadi'] },
          b: { t: '🥶 Omon qolish istagi', pts: ['O‘zi ham holdan toygan', 'Shimol tabiati shafqatsiz — har kim o‘zini qutqaradi'] },
        },
      },
      {
        title: 'Umid — yashash sababi',
        emoji: '🔥',
        text: 'Yo‘lovchi Bill uni yashirilgan joyda kutib turadi, deb o‘zini ishontiradi. Aks holda kurashning hojati qolmasdi.',
        steps: [
          { e: '🔥', t: 'Gugurt', d: '67 dona — uch marta sanab, uch joyga yashiradi.' },
          { e: '🫐', t: 'Botqoq mevalari', d: 'Qorin to‘ydirmaydi, ammo umid achchiq haqiqat bilan hisoblashmaydi.' },
          { e: '🦌', t: 'Bug‘u', d: 'O‘qsiz miltiqni beixtiyor otadi.' },
          { e: '💰', t: 'Oltin xaltachasi', d: '15 qadoq — boshqa yukdan og‘ir, ammo tashlay olmaydi.' },
        ],
      },
      {
        title: 'Tadqiq qiling!',
        emoji: '🎒',
        table: {
          head: ['Buyum', 'Holati', 'Ahamiyati'],
          rows: [
            ['Miltiq', 'o‘qi yo‘q', 'umid ramzi'],
            ['Gugurt', '67 dona', 'hayot — olov'],
            ['Xalta', 'oltin bilan', 'ochko‘zlik/orzu'],
            ['Soat', 'buraladi', 'vaqtni yo‘qotmaslik — aql'],
            ['Odeyal', 'paypoq o‘rnida', 'moslashuv'],
          ],
        },
        mission: { t: 'Nom bering', d: 'Bosh qahramonning ismi yo‘q. Siz unga qanday nom bergan bo‘lardingiz va nega?', sec: 120 },
      },
    ],
    pairs: [
      ['Jek London', 'Jon Griffit'],
      ['Bill', 'sherigini tashlab ketgan hamroh'],
      ['Koppermayn', 'shimoldagi daryo'],
      ['Mokasin', 'qalin matodan poyabzal'],
      ['Tundra', 'daraxtsiz sovuq sahro'],
      ['67', 'gugurt cho‘plari soni'],
      ['«Oq so‘yloq»', 'Jek London asari'],
    ],
    quiz: [
      { q: 'Jek Londonning asl ismi:', options: ['Jon Griffit', 'Martin Iden', 'Bill', 'Ernest Xeminguey'], answer: 0 },
      { q: 'Yo‘lovchi necha dona gugurtni sanaydi?', options: ['67', '100', '12', '7'], answer: 0 },
      { q: 'Bill sherigiga nima qiladi?', options: ['tashlab ketadi', 'yordam beradi', 'ko‘tarib oladi', 'kutib turadi'], answer: 0 },
      { q: 'Yo‘lovchining miltig‘i:', options: ['o‘qsiz', 'buzuq', 'yangi', 'yo‘qolgan'], answer: 0 },
      { q: 'Voqealar qayerda kechadi?', options: ['Shimoliy Amerikada', 'Afrikada', 'Osiyoda', 'Avstraliyada'], answer: 0 },
      { q: '«Hayotga muhabbat» qachon nashr etilgan?', options: ['1905', '1876', '1916', '1950'], answer: 0 },
    ],
    sort: {
      categories: ['Hayotga intilish', 'Halokat xavfi'],
      items: [
        { text: 'gugurtni sanash', cat: 0 }, { text: 'chiqqan oyoq', cat: 1 },
        { text: 'soatni burash', cat: 0 }, { text: 'ochlik', cat: 1 },
        { text: 'olov yoqish', cat: 0 }, { text: 'o‘qsiz miltiq', cat: 1 },
        { text: 'Billga ishonish', cat: 0 }, { text: 'yolg‘izlik', cat: 1 },
      ],
    },
    sequences: [{ title: '1-qism voqealari', items: ['Ikki yo‘lovchi soydan kechadi', 'Yo‘lovchi oyog‘ini chiqarib oladi', 'Bill tashlab ketadi', 'Yo‘lovchi yolg‘iz yo‘lga tushadi', '67 gugurtni sanab, uchga bo‘ladi', 'Bug‘uga o‘qsiz miltiqni otadi'] }],
    qa: [
      { q: 'Yo‘lovchi nega Bill uni tashlab ketganiga ishongisi kelmasdi?', a: 'Bu ishonch uni yashashga undardi; aks holda kurashning ma’nosi qolmasdi.' },
      { q: 'Yo‘lovchining geografiyani yaxshi bilishi nimadan dalolat?', a: 'Xaritani o‘rgangan, ziyrak, aqlli — bu uni qutqaradi.' },
    ],
    odd: [{ items: ['tundra', 'botqoq', 'bug‘u', 'palma'], answer: 3, why: 'Palma tundrada o‘smaydi.' }],
    debate: [{ claim: 'Billni oqlash mumkin.', pro: 'Shimolda har kim o‘z jonini saqlaydi.', con: 'Do‘stni tashlab ketish hech qanday sharoitda oqlanmaydi.' }],
    creative: [{ task: 'Yo‘lovchining kundaligiga yolg‘iz qolgan birinchi kechasi haqida 3 gap yozing.', time: 120 }],
  },

  /* ===================== 44. Hayotga muhabbat — 2 ===================== */
  {
    id: 'ad9-london-2',
    source: 'III chorak • 44-dars • 161–165-betlar',
    title: 'Jek London. «Hayotga muhabbat» (2)',
    short: 'Ochlik bilan kurash, oltindan voz kechish va hayot uchquni',
    theme: { emoji: '🐺', grad: 'from-stone-800 via-zinc-600 to-orange-400', border: 'border-orange-200', tag: 'Hikoya • 2-qism' },
    lesson: [
      {
        title: 'Ochlik — eng kuchli dushman',
        emoji: '🍂',
        text: 'Oyoq og‘rig‘i qornidagi og‘riq oldida hech gap emas. Yo‘lovchi endi faqat ovqat haqida o‘ylaydi.',
        steps: [
          { e: '🐦', t: 'Kakliklar', d: 'Mushukdek poylab o‘rmalaydi — qo‘lida faqat uchta pat qoladi.' },
          { e: '🦌', t: 'Bug‘ular', d: 'Yigirmatasi yonidan o‘tadi — o‘qsiz miltiq bilan ojiz.' },
          { e: '🦊', t: 'Tulki', d: 'Og‘zida kaklik bilan o‘tib ketadi.' },
          { e: '🐟', t: 'Baliqcha', d: 'Chuqurdagi suvni chelakcha bilan to‘kib, tutishga urinadi.' },
        ],
      },
      {
        title: 'Oltin xaltacha',
        emoji: '💰',
        text: 'Kuch tugab borgan sari oltin og‘irlashadi. Yo‘lovchi avval yarmini yashiradi, keyin qolganini ham to‘kib yuboradi.',
        vs: {
          q: 'Oltindan voz kechish nimani anglatadi?',
          a: { t: '💰 Oltin', pts: ['Safar maqsadi edi', 'Boylik va kelajak orzusi'] },
          b: { t: '❤️ Hayot', pts: ['Endi yagona qadriyat', 'Hayot oldida oltin — shunchaki yuk'] },
        },
        reveal: [{ q: 'Axir u oltin izlab yo‘lga chiqmaganmidi?', a: 'Ha, lekin hayot va o‘lim chegarasida qadriyatlar o‘zgaradi: hayotning o‘zi hamma narsadan qimmat ekanini anglaydi.' }],
      },
      {
        title: 'Ayiq va bo‘rilar',
        emoji: '🐻',
        reveal: [
          { q: 'Nega ayiq ham, bo‘rilar ham unga tegmadi?', a: 'Yirtqichlar ham irodali, qo‘rqmay qaragan, tik turgan insondan cho‘chiydi. Bu rahmdillik emas — hayotga intilish kuchi.' },
          { q: 'Nega tishlari sinsa ham og‘riqni sezmadi?', a: 'Ochlik va yashash istagi shu qadar kuchli ediki, boshqa barcha his-tuyg‘ular so‘ndi.' },
        ],
      },
      {
        title: 'Hayot va o‘lim falsafasi',
        emoji: '💭',
        quote: { text: 'Hayot alam chektiradi, o‘limda esa qiynalish yo‘q... Bo‘lmasa nima uchun u o‘lishni istamaydi?', by: 'Jek London' },
        text: 'Bo‘rilar qoldirgan suyaklarni ko‘rib, yo‘lovchi o‘lim haqida o‘ylaydi. Ammo uzoq o‘ylamaydi — hayotning so‘nggi nishonalarini so‘rish uchun suyaklarni kemira boshlaydi.',
      },
      {
        title: 'Kalit so‘zlar',
        emoji: '🔑',
        table: {
          head: ['Kalit so‘z', 'Nega tanladim?'],
          rows: [
            ['Talvasa', 'Oltin ilinjidagi va jon vahmidagi odam holati'],
            ['Ochlik', 'Asosiy dushman, barcha xatti-harakat sababi'],
            ['Umid', 'Bill kutadi degan ishonch'],
            ['Iroda', 'Ayiqqa ham bo‘ysunmaslik'],
            ['…', 'O‘zingiz davom ettiring'],
          ],
        },
        mission: { t: 'Tadqiq', d: 'Jadvalni o‘qilgan qism asosida yana 4 ta kalit so‘z bilan to‘ldiring.', sec: 300 },
      },
    ],
    pairs: [
      ['Kaklik', 'ushlay olmagan qush'],
      ['Oltin', 'asta-sekin tashlab ketilgan yuk'],
      ['Talvasa', 'jon vahmi, sarosima'],
      ['Ayiq', 'tegmay o‘tib ketgan yirtqich'],
      ['Suyaklar', 'bo‘rilar o‘ljasidan qolgan'],
      ['Qamish ildizi', 'piyozga o‘xshash ozuqa'],
    ],
    quiz: [
      { q: 'Yo‘lovchini eng ko‘p nima qiynaydi?', options: ['ochlik', 'oyoq og‘rig‘i', 'sovuq', 'qo‘rquv'], answer: 0 },
      { q: 'Kaklikdan qo‘lida nima qoladi?', options: ['uchta pat', 'tuxum', 'hech narsa', 'butun qush'], answer: 0 },
      { q: 'Yo‘lovchi oltin bilan nima qiladi?', options: ['avval yarmini yashiradi, keyin to‘kadi', 'oxirigacha saqlaydi', 'Billga beradi', 'yutib yuboradi'], answer: 0 },
      { q: 'Ayiq yo‘lovchiga nima qiladi?', options: ['tegmaydi', 'hujum qiladi', 'quvlaydi', 'yaralaydi'], answer: 0 },
      { q: 'Yo‘lovchi suyaklarni nega kemiradi?', options: ['hayotning so‘nggi nishonasini so‘rish uchun', 'o‘yin uchun', 'qurol yasash uchun', 'bo‘rini cho‘chitish uchun'], answer: 0 },
    ],
    sort: {
      categories: ['Tashlab ketilgan', 'Saqlab qolingan'],
      items: [
        { text: 'oltin', cat: 0 }, { text: 'gugurt', cat: 1 },
        { text: 'miltiq', cat: 0 }, { text: 'soat', cat: 1 },
        { text: 'Billga ishonch', cat: 0 }, { text: 'yashash istagi', cat: 1 },
      ],
    },
    sequences: [{ title: '2-qism voqealari', items: ['Kakliklarni tutishga urinadi', 'Bug‘ular va tulki yonidan o‘tadi', 'Baliqcha tutish uchun suvni to‘kadi', 'Oltinning yarmini yashiradi', 'Ayiq unga tegmay o‘tadi', 'Bo‘rilar qoldirgan suyaklarni kemiradi'] }],
    qa: [
      { q: 'Yo‘lovchining gugurtni qayta-qayta sanashi nimani ko‘rsatadi?', a: 'Olov — hayot; u uni yo‘qotishdan qo‘rqadi, aqlini yo‘qotmaganini ko‘rsatadi.' },
      { q: 'Odamning suyak kemirishi qanchalik haqqoniy?', a: 'Hayot va o‘lim chegarasida inson har qanday imkonga yopishadi — bu tabiiy instinkt.' },
    ],
    odd: [{ items: ['kaklik', 'bug‘u', 'tulki', 'tuya'], answer: 3, why: 'Tuya tundrada uchramaydi.' }],
    debate: [{ claim: 'Hayot boylikdan qimmat.', pro: 'Yo‘lovchi oltinni tashlab, hayotni tanladi.', con: 'Boylik ham ba’zan hayotni saqlash vositasi.' }],
    creative: [{ task: 'Oltin xaltacha gapira olsa, yo‘lovchiga nima der edi? 2 gap.', time: 90 }],
  },

  /* ===================== 45. Hayotga muhabbat — 3 ===================== */
  {
    id: 'ad9-london-3',
    source: 'III chorak • 45-dars • 166–170-betlar',
    title: 'Jek London. «Hayotga muhabbat» (3)',
    short: 'Kasal bo‘ri bilan so‘nggi kurash, Billning taqdiri va kemadagi qutqarilish',
    theme: { emoji: '🚢', grad: 'from-blue-900 via-cyan-700 to-amber-300', border: 'border-cyan-200', tag: 'Hikoya • Yakun' },
    lesson: [
      {
        title: 'Hayotning o‘zi o‘lishni istamaydi',
        emoji: '✨',
        text: 'Odam endi hayot uchun kurashmay qo‘ydi — undagi hayotning o‘zi o‘lishni istamas, uni oldinga haydardi. Bir kuni u daryo, dengiz va kemani ko‘radi: sarobmi yoki haqiqat?',
        reveal: [{ q: 'Kema haqiqat ekanini qanday tushunadi?', a: 'Gudzon kompaniyasi xaritasini eslab, Koppermayn daryosi va Shimoliy muz dengiziga kelib qolganini anglaydi — bilim uni qutqaradi.' }],
      },
      {
        title: 'Kasal bo‘ri',
        emoji: '🐺',
        text: 'Orqasidan bir kasal bo‘ri sudralib keladi — kasal odam avval o‘ladi, degan umidda. Ikki chala o‘lik jon sahroda bir-birini poylaydi.',
        vs: {
          q: 'Kim kuchliroq?',
          a: { t: '🐺 Bo‘ri', pts: ['Yirtqich instinkti', 'Kutishga sabri bor'] },
          b: { t: '🧍 Inson', pts: ['Aql va iroda', 'O‘limga bo‘ysunmaslik'] },
        },
      },
      {
        title: 'Billning taqdiri',
        emoji: '💀',
        text: 'Yo‘lovchi emaklab borayotgan boshqa odamning izidan boradi va kemirilgan suyaklar hamda o‘ziniki kabi bug‘u terisidan tikilgan xaltani topadi. Bill oltinni oxirigacha tashlamagan edi.',
        quote: { text: 'Bill uni tashlab ketdi, lekin u Billning oltinlarini olmaydi', by: 'Jek London' },
        reveal: [
          { q: 'Nega yo‘lovchi Billning oltiniga tegmadi?', a: 'U Bill emas: insoniylikni saqlab qoldi. Oltin Billni halok qildi — u bu xatoni takrorlamaydi.' },
          { q: 'Billning hayoti nega shunday yakun topdi?', a: 'Ochko‘zlik va xudbinlik: do‘stini tashladi, oltinni tashlamadi.' },
        ],
      },
      {
        title: 'So‘nggi olishuv',
        emoji: '⚔️',
        steps: [
          { e: '🩸', t: 'Qonli iz', d: 'Bo‘ri qonli izlarni yalab ergashadi.' },
          { e: '😴', t: 'Hushdan ketish', d: 'Bo‘ri yaqinlashadi — odam tetiklanadi.' },
          { e: '🤜', t: 'Olishuv', d: 'Odam butun irodasini to‘plab, bo‘rini yengadi.' },
          { e: '🚢', t: '«Bedford» kemasi', d: 'Kit ovchilari emaklab kelayotgan g‘alati jonzotni ko‘rib, qutqarishadi.' },
        ],
      },
      {
        title: 'Kemadagi g‘alati odat',
        emoji: '🍞',
        text: 'Kemada u kun sayin semiradi. Olimlar uning karavoti, to‘shagi ostidan qotgan non topishadi — u yana och qolishdan qo‘rqib, nonni yashirgan. Bu «kasallik» kema San-Fransiskoga yetguncha o‘tib ketadi.',
        reveal: [{ q: 'Bu lavha nimani ko‘rsatadi?', a: 'Ochlik qo‘rquvi qanchalik chuqur iz qoldirganini; shu bilan birga, inson ruhi ham tiklanishga qodir.' }],
      },
      {
        title: 'Qiyosiy tahlil',
        emoji: '🔗',
        table: {
          head: ['', '«Chol va dengiz»', '«Hayotga muhabbat»'],
          rows: [
            ['G‘oya', 'Inson yengiladi, ammo bo‘yin egmaydi', 'Hayotga muhabbat o‘limdan kuchli'],
            ['Umumiy', 'Inson — tabiat kurashi, yolg‘izlik, iroda', 'Inson — tabiat kurashi, yolg‘izlik, iroda'],
            ['Farqi', 'Chol tajribali baliqchi, g‘alaba ma’naviy', 'Yo‘lovchi omon qoladi, g‘alaba jismoniy'],
          ],
        },
        mission: { t: 'Bahs', d: 'Insonning hayotga muhabbati tabiat qonunlaridan ustun kela oladimi? Bir jumlada fikringizni yozing va sinfda ovoz bering.', sec: 180 },
      },
    ],
    pairs: [
      ['«Bedford»', 'qutqargan kit ovchilari kemasi'],
      ['Kasal bo‘ri', 'so‘nggi raqib'],
      ['Bill', 'oltinni tashlamay halok bo‘lgan'],
      ['Qotgan non', 'karavot ostiga yashirilgan'],
      ['Koronatsiya ko‘rfazi', 'kema turgan joy'],
      ['«Chol va dengiz»', 'Ernest Xeminguey qissasi'],
    ],
    quiz: [
      { q: 'Yo‘lovchini nima ta’qib qiladi?', options: ['kasal bo‘ri', 'ayiq', 'Bill', 'bug‘u'], answer: 0 },
      { q: 'Billning xaltasida nima bor edi?', options: ['oltin', 'ovqat', 'gugurt', 'xarita'], answer: 0 },
      { q: 'Yo‘lovchi Billning oltinini nima qiladi?', options: ['olmaydi', 'oladi', 'ko‘madi', 'sotadi'], answer: 0 },
      { q: 'Yo‘lovchini kim qutqaradi?', options: ['kit ovchilari', 'Bill', 'hindular', 'askarlar'], answer: 0 },
      { q: 'Kemada u nimani yashiradi?', options: ['qotgan non', 'oltin', 'pichoq', 'xarita'], answer: 0 },
      { q: 'Kema qaysi shaharga boradi?', options: ['San-Fransisko', 'London', 'Nyu-York', 'Toshkent'], answer: 0 },
    ],
    sort: {
      categories: ['Yo‘lovchi', 'Bill'],
      items: [
        { text: 'oltinni tashladi', cat: 0 }, { text: 'oltinni tashlamadi', cat: 1 },
        { text: 'omon qoldi', cat: 0 }, { text: 'halok bo‘ldi', cat: 1 },
        { text: 'insoniylikni saqladi', cat: 0 }, { text: 'do‘stini tashladi', cat: 1 },
      ],
    },
    sequences: [{ title: '3-qism voqealari', items: ['Dengiz va kemani ko‘radi', 'Kasal bo‘ri ergashadi', 'Billning suyaklari va oltinini topadi', 'Bo‘ri bilan so‘nggi olishuv', 'Kit ovchilari qutqaradi', 'Kemada non yashiradi'] }],
    qa: [
      { q: 'Nega u kemadagilarga faqat onasi haqida gapirdi?', a: 'Ona — eng aziz, eng birinchi eslanadigan inson; balki Jek Londonning o‘z hayoti bilan ham bog‘liq.' },
      { q: 'Hikoya nomi nega «Hayotga muhabbat»?', a: 'Qahramonni oltin ham, kuch ham emas, aynan hayotga muhabbat qutqardi.' },
    ],
    odd: [{ items: ['bo‘ri', 'kema', 'Bill', 'Barchin'], answer: 3, why: 'Barchin — «Alpomish»dan.' }],
    debate: [{ claim: 'Hikoya oxiri baxtli.', pro: 'Qahramon omon qoldi.', con: 'U jismonan va ruhan chuqur jarohat oldi; Bill halok bo‘ldi.' }],
    creative: [{ task: 'Yo‘lovchi kemada kapitanga aytgan birinchi gapini o‘ylab toping.', time: 60 }],
  },

  /* ===================== 46. Adabiy laboratoriya: Fanfikshn ===================== */
  {
    id: 'ad9-fanfik',
    source: 'III chorak • 46-dars • 171-bet',
    title: 'Adabiy laboratoriya. Fanfikshn yaratish',
    short: 'Sevimli asarga yangi sahifa: muqobil yakun, yangi qahramon, davomi',
    theme: { emoji: '🧪', grad: 'from-fuchsia-700 via-purple-600 to-indigo-500', border: 'border-purple-200', tag: 'Adabiy laboratoriya • Ijod' },
    lesson: [
      {
        title: 'Fanfikshn nima?',
        emoji: '✍️',
        rule: 'Fanfikshn — mashhur asar qahramonlari, olami yoki voqealari asosida muxlis tomonidan yozilgan yangi ijodiy matn.',
        ruleLabel: 'Ta’rif',
        cards: [
          { e: '🔀', t: 'Muqobil yakun', d: 'Agar Bill sherigini tashlamaganida-chi?' },
          { e: '➕', t: 'Davomi', d: 'Yo‘lovchi San-Fransiskoga qaytgach nima bo‘ldi?' },
          { e: '👤', t: 'Yangi nigoh', d: 'Voqeani bo‘ri yoki Barchin nigohidan hikoya qilish.' },
          { e: '🌀', t: 'Uchrashuv', d: 'Turli asar qahramonlari uchrashsa: Farhod va Alpomish.' },
        ],
      },
      {
        title: 'Qaysi asarni tanlaymiz?',
        emoji: '📚',
        cards: [
          { e: '🏹', t: '«Alpomish»', d: 'Qorajon taqdiri — alohida hikoya.' },
          { e: '🌳', t: '«Chinor»', d: 'Chinor yuz yildan keyin nima deydi?' },
          { e: '🔭', t: '«Ulug‘bek xazinasi»', d: 'Xazina bugun topilsa-chi?' },
          { e: '⛰️', t: '«Farhod va Shirin»', d: 'Farhodning tog‘ qazishdagi kundaligi.' },
          { e: '🐺', t: '«Hayotga muhabbat»', d: 'Bill tomonidan hikoya.' },
        ],
      },
      {
        title: 'Laboratoriya bosqichlari',
        emoji: '🧫',
        steps: [
          { e: '1', t: 'Asar tanlash', d: 'Yaxshi bilgan, sevgan asaringizni oling.' },
          { e: '2', t: 'Yangi g‘oya', d: '«Agar...?» savolini bering.' },
          { e: '3', t: 'Qahramonlar', d: 'Asl xarakterni saqlang — Alpomish qo‘rqoq bo‘lib qolmasin!' },
          { e: '4', t: 'Syujet', d: 'Boshlanma — avj — yechim rejasini tuzing.' },
          { e: '5', t: 'Yozish', d: '1–2 sahifa, asl asar uslubiga yaqin.' },
          { e: '6', t: 'Tahrir', d: 'Sherigingiz bilan almashib o‘qing, xatolarni tuzating.' },
          { e: '7', t: 'Qo‘lbola kitob', d: 'Muqova, rasm, sarlavha bilan bezang.' },
        ],
      },
      {
        title: 'Muallif hurmati',
        emoji: '🤝',
        note: 'Fanfikshnda asl asar va muallif nomini albatta ko‘rsating. Boshqa birovning matnini o‘zingizniki deb taqdim etish — plagiat.',
        reveal: [
          { q: 'Fanfikshn va plagiatning farqi nimada?', a: 'Fanfikshn — yangi matn, manba ochiq ko‘rsatiladi. Plagiat — birovning matnini o‘ziniki qilib ko‘chirish.' },
          { q: 'Nima uchun qahramon xarakterini saqlash kerak?', a: 'Aks holda o‘quvchi uni tanimaydi va asar bilan bog‘liqlik yo‘qoladi.' },
        ],
      },
      {
        title: '«Agar...?» generatori',
        emoji: '🎲',
        reveal: [
          { q: '🎲 1', a: 'Agar Barchin Alpomishni kutmasdan o‘zi Qalmoqqa jangga chiqsa-chi?' },
          { q: '🎲 2', a: 'Agar Ali Qushchi xazinani XXI asr muzeyiga topshirsa-chi?' },
          { q: '🎲 3', a: 'Agar Farhod Xusrav bilan bahsda emas, shaxmatda bellashsa-chi?' },
          { q: '🎲 4', a: 'Agar «Bedford» kemasi o‘tib ketganida, yo‘lovchi qanday qutqarilardi?' },
        ],
        mission: { t: 'Laboratoriya', d: 'Jamoangiz bilan bitta «Agar...?» tanlab, hikoyaning 5 bandlik rejasini tuzing.', sec: 600 },
      },
    ],
    pairs: [
      ['Fanfikshn', 'muxlis yozgan yangi matn'],
      ['Muqobil yakun', 'boshqacha tugash'],
      ['Plagiat', 'birov matnini o‘zlashtirish'],
      ['Syujet', 'voqealar tizimi'],
      ['Avj nuqta', 'eng keskin lahza'],
      ['Qo‘lbola kitob', 'o‘zingiz yasagan kitob'],
    ],
    quiz: [
      { q: 'Fanfikshn kim tomonidan yoziladi?', options: ['muxlis', 'faqat asl muallif', 'tarjimon', 'muharrir'], answer: 0 },
      { q: 'Fanfikshnda nima albatta ko‘rsatiladi?', options: ['asl asar va muallif', 'narx', 'nashriyot', 'hech narsa'], answer: 0 },
      { q: 'Birinchi bosqich:', options: ['asar tanlash', 'tahrir', 'muqova', 'yozish'], answer: 0 },
      { q: '«Muqobil yakun» degani:', options: ['asar boshqacha tugaydi', 'asar qisqaradi', 'tarjima', 'tanqid'], answer: 0 },
      { q: 'Qahramon xarakteri haqida qoida:', options: ['asl xarakter saqlanadi', 'butunlay o‘zgartiriladi', 'olib tashlanadi', 'ahamiyatsiz'], answer: 0 },
    ],
    sort: {
      categories: ['Fanfikshn', 'Plagiat'],
      items: [
        { text: 'yangi voqea yozish', cat: 0 }, { text: 'matnni ko‘chirib ism qo‘yish', cat: 1 },
        { text: 'manbani ko‘rsatish', cat: 0 }, { text: 'muallifni yashirish', cat: 1 },
        { text: 'yangi nigohdan hikoya', cat: 0 }, { text: 'boshqa ishni o‘zimniki deyish', cat: 1 },
      ],
    },
    sequences: [{ title: 'Fanfikshn yaratish', items: ['Asar tanlash', 'Yangi g‘oya', 'Qahramonlar', 'Syujet', 'Yozish', 'Tahrir', 'Qo‘lbola kitob'] }],
    qa: [
      { q: 'Fanfikshn asl asarni o‘qishga qanday yordam beradi?', a: 'Asarni chuqur bilish, qahramonlarni tushunish talab qilinadi — bu qayta o‘qishga undaydi.' },
      { q: 'Qaysi asar uchun fanfikshn yozgan bo‘lardingiz?', a: 'Erkin javob — asoslab bering.' },
    ],
    odd: [{ items: ['muqobil yakun', 'davomi', 'yangi nigoh', 'ko‘chirma'], answer: 3, why: 'Ko‘chirma — ijod emas.' }],
    debate: [{ claim: 'Fanfikshn — haqiqiy ijod.', pro: 'Yangi g‘oya, yangi matn yaratiladi.', con: 'Tayyor olam va qahramonlardan foydalaniladi.' }],
    creative: [{ task: '«Agar...?» bilan boshlanuvchi o‘z savolingizni yozing.', time: 60 }],
  },

  /* ===================== 47. Cho‘lpon — Ko‘ngil ===================== */
  {
    id: 'ad9-cholpon-kongil',
    source: 'III chorak • 47-dars • 172–175-betlar',
    title: 'Cho‘lpon. «Ko‘ngil»',
    short: 'Tong yulduzi: shoir hayoti, kishanlar va «Sen ham hur tug‘ilg‘onsan!»',
    theme: { emoji: '🌟', grad: 'from-indigo-900 via-violet-700 to-amber-300', border: 'border-violet-200', tag: 'Jadid adabiyoti • She’r' },
    lesson: [
      {
        title: 'Tong yulduzi',
        video: AD9_MEDIA.cholponFilm,
        emoji: '🌅',
        facts: [
          { n: '1897', l: 'Andijon, Qatorterak mahallasi' },
          { n: '4 til', l: 'turk, fors, arab, rus' },
          { n: '«Cho‘lpon»', l: '«tong yulduzi» — taxallusni Munavvarqori bergan' },
          { n: '1938', l: 'qatag‘on qurboni bo‘lgan' },
        ],
        text: 'Abdulhamid Sulaymon o‘g‘li Cho‘lpon — milliy uyg‘onish davri jadid adabiyotining yorqin namoyandasi, yangi o‘zbek she’riyatining asoschisi.',
        note: 'Cho‘lpon 1937-yilda hibsga olinib, 1938-yilda millat ziyolilariga uyushtirilgan qatag‘on qurboni bo‘ldi. Bugun u xalqimizning qahramon farzandlaridan biri sifatida e’zozlanadi.',
      },
      {
        title: 'Ijod xazinasi',
        emoji: '📚',
        cards: [
          { e: '🌸', t: 'She’riyat', d: '«Uyg‘onish», «Buloqlar», «Tong sirlari», «Soz».' },
          { e: '📖', t: 'Nasr', d: '«Kecha va kunduz» roman-dilogiyasi.' },
          { e: '🎭', t: 'Drama', d: '«Yorqinoy», «Cho‘rining isyoni», «Zamona xotini».' },
          { e: '🌍', t: 'Tarjima', d: 'Shekspir, Blok, Gorkiy, Tagor asarlari.' },
        ],
        reveal: [{ q: 'Cho‘lponning boshqa taxalluslari?', a: '«Qalandar», «Mirzaqalandar», «Andijonlik», «Abdulhamid Sulaymoniy».' }],
      },
      {
        title: '«Ko‘ngil»',
        emoji: '⛓️',
        poem: {
          lines: [
            'Ko‘ngil, sen munchalar nega',
            'Kishanlar birla do‘stlashding?',
            'Na faryoding, na doding bor,',
            'Nechun sen muncha sustlashding?',
            '',
            'Haqorat dilni og‘ritmas,',
            'Tubanlik mangu ketmasmi?',
            'Kishanlar parchalanmasmi?',
            'Qilichlar endi sinmasmi?',
            '',
            'Tiriksan, o‘lmagansan,',
            'Sen-da odam, sen-da insonsan,',
            'Kishan kiyma, bo‘yin egma,',
            'Ki, sen ham hur tug‘ilg‘onsan!',
          ],
          author: 'Cho‘lpon',
        },
      },
      {
        title: 'Ramzlar xaritasi',
        emoji: '🗝️',
        reveal: [
          { q: '⛓️ Kishan', a: 'Mustamlaka zulmi, erksizlik, qullik.' },
          { q: '🗡️ Qilich', a: 'Zo‘ravonlik, bosqinchi kuch.' },
          { q: '🙇 Bo‘yin egma', a: 'Zulmga bo‘ysunma, qullikka ko‘nikma.' },
          { q: '❤️ Ko‘ngil', a: 'Xalq ruhi, millat vijdoni — shoir aynan undan javob so‘raydi.' },
        ],
      },
      {
        title: 'Ko‘ngil javob beradi',
        emoji: '💬',
        chat: [
          { who: 'Shoir', e: '✍️', text: 'Nega kishanlar birla do‘stlashding?' },
          { who: 'Ko‘ngil', e: '❤️', text: '...', side: 'r' },
          { who: 'Shoir', e: '✍️', text: 'Kishanlar parchalanmasmi?' },
          { who: 'Ko‘ngil', e: '❤️', text: '...', side: 'r' },
        ],
        table: {
          head: ['Shoirning savoli', 'Ko‘ngilning javobi', 'Asos'],
          rows: [
            ['Nega kishanlar birla do‘stlashding?', '', ''],
            ['Nechun sen muncha sustlashding?', '', ''],
            ['Tubanlik mangu ketmasmi?', '', ''],
            ['Qilichlar endi sinmasmi?', '', ''],
          ],
        },
        mission: { t: 'Ko‘ngil obrazidasiz', d: 'Jamoalarga bo‘lining va har biri bitta savolga ko‘ngil nomidan javob bersin.', sec: 300 },
      },
    ],
    pairs: [
      ['Cho‘lpon', 'tong yulduzi'],
      ['Kishan', 'zanjir, qullik ramzi'],
      ['Dod', 'faryod, shikoyat'],
      ['Tubanlik', 'pastkashlik, xorlik'],
      ['Munavvarqori', 'taxallus bergan ma’rifatparvar'],
      ['«Kecha va kunduz»', 'Cho‘lpon romani'],
      ['Andijon', 'shoirning tug‘ilgan joyi'],
    ],
    quiz: [
      { q: 'Cho‘lpon taxallusining ma’nosi:', options: ['tong yulduzi', 'oy nuri', 'bahor shamoli', 'tog‘ cho‘qqisi'], answer: 0 },
      { q: 'Cho‘lpon qayerda tug‘ilgan?', options: ['Andijonda', 'Buxoroda', 'Xivada', 'Samarqandda'], answer: 0 },
      { q: '«Ko‘ngil» she’rida «kishan» nimaning ramzi?', options: ['qullik, erksizlik', 'bezak', 'boylik', 'muhabbat'], answer: 0 },
      { q: 'She’r qanday xitob bilan tugaydi?', options: ['«Sen ham hur tug‘ilg‘onsan!»', '«Uyg‘on!»', '«Yasha!»', '«Kel!»'], answer: 0 },
      { q: 'Cho‘lponning romani:', options: ['«Kecha va kunduz»', '«O‘tkan kunlar»', '«Mehrobdan chayon»', '«Sarob»'], answer: 0 },
      { q: 'Taxallusni kim bergan?', options: ['Munavvarqori', 'Fitrat', 'Behbudiy', 'Hamza'], answer: 0 },
    ],
    sort: {
      categories: ['Erksizlik ramzi', 'Erk chaqirig‘i'],
      items: [
        { text: 'kishan', cat: 0 }, { text: 'hur tug‘ilg‘onsan', cat: 1 },
        { text: 'bo‘yin egish', cat: 0 }, { text: 'tiriksan, o‘lmagansan', cat: 1 },
        { text: 'qilich', cat: 0 }, { text: 'kishan kiyma', cat: 1 },
      ],
    },
    sequences: [{ title: 'Cho‘lpon hayoti', items: ['1897 — Andijonda tug‘ildi', 'Madrasalarda tahsil oldi', '1914 — Munavvarqori bilan tanishdi', 'Gazeta va jurnallarda ishladi', 'Hamza teatrida adabiy emakdosh', '1937 — hibsga olindi'] }],
    qa: [
      { q: 'Shoir nega savollarni aynan ko‘ngildan so‘raydi?', a: 'Ko‘ngil — xalq ruhi, vijdon; uyg‘onish ichdan boshlanishi kerak.' },
      { q: '«Sen ham hur tug‘ilg‘onsan» g‘oyasi nima?', a: 'Har bir inson va millat erkin tug‘iladi — erk tug‘ma haq.' },
    ],
    odd: [{ items: ['«Uyg‘onish»', '«Buloqlar»', '«Soz»', '«Boburnoma»'], answer: 3, why: '«Boburnoma» — Bobur asari.' }],
    debate: [{ claim: 'Erksizlikning asosiy sababi — tashqi zulm.', pro: 'Kishanni bosqinchi kiydiradi.', con: 'Cho‘lpon ko‘ngilni «sustlashding» deb ayblaydi — ichki ko‘nikish ham sabab.' }],
    creative: [{ task: '«Ko‘ngil»ga bugungi kun o‘quvchisi nomidan to‘rt qatorli javob yozing.', time: 180 }],
  },

  /* ===================== 48. Cho‘lpon — Buzilgan o‘lkaga ===================== */
  {
    id: 'ad9-cholpon-olka',
    source: 'III chorak • 48-dars • 175–178-betlar',
    title: 'Cho‘lpon. «Buzilgan o‘lkaga»',
    short: '«Nega?» so‘rog‘i, yig‘layotgan buloqlar va xarob bo‘lgan el',
    theme: { emoji: '🏔️', grad: 'from-gray-800 via-slate-600 to-emerald-500', border: 'border-slate-300', tag: 'She’r • Milliy fojia' },
    lesson: [
      {
        title: 'O‘ylab ko‘ring!',
        emoji: '🤔',
        text: 'Mustamlakachilik siyosati nima? XIX asrning ikkinchi yarmidan XX asr 90-yillarigacha yurtimiz tarixi misolida uning siyosiy, iqtisodiy va madaniy oqibatlarini eslang.',
        cards: [
          { e: '⚖️', t: 'Siyosiy', d: 'Mustaqillikning yo‘qolishi.' },
          { e: '🌾', t: 'Iqtisodiy', d: 'Boyliklarning olib ketilishi, paxta yakkahokimligi.' },
          { e: '🕌', t: 'Madaniy', d: 'Obidalarning vayron bo‘lishi, til va qadriyatlarga tazyiq.' },
        ],
      },
      {
        title: 'Go‘zal o‘lka — qora ko‘lanka',
        emoji: '⛰️',
        poem: {
          lines: [
            'Ey tog‘lari ko‘klarga salom bergan zo‘r o‘lka,',
            'Nega sening boshing uzra quyuq bulut ko‘lanka?',
            'Uchmoxlarning kavsaridek pokiza,',
            'Sadaflarning donasidek top-toza',
            'Salqin suvlar tog‘dan quyi tusharkan,',
            'Tomchilari yomg‘ir kabi ucharkan,',
            'Nima uchun yig‘lar kabi ingraylar?',
            'Yov bormi, deb to‘rt tarafni tinglaylar?',
          ],
          author: 'Cho‘lpon',
        },
        note: 'Uchmox — jannat. Kavsar — jannatdagi pok buloq.',
      },
      {
        title: 'Qayerda?',
        emoji: '🔍',
        text: 'Shoir yurtdan go‘zal qizlarni, yosh kelinlarni, «uchar qushday yosh yigitlar»ni, «tog‘ egasi — sor, burgutlar»ni qidiradi.',
        reveal: [
          { q: 'Ular qayerda bo‘lishi mumkin?', a: 'Urush, qatag‘on, quvg‘in va ochlik yillari ko‘plab yigitlar halok bo‘ldi yoki yurtdan ketishga majbur bo‘ldi.' },
          { q: '«Podachilar qaysi dorg‘a osilg‘on?» savoli nimaga ishora?', a: 'Oddiy xalq vakillarining ham zulm qurboniga aylangani — milliy fojiaga.' },
        ],
      },
      {
        title: 'Ramzlarni yeching',
        emoji: '🗝️',
        reveal: [
          { q: '☁️ Quyuq bulut ko‘lanka', a: 'Mustamlaka zulmi, yurt ustidagi qora soya.' },
          { q: '💧 Yig‘layotgan buloqlar', a: 'Hatto pok tabiat ham xalq dardiga sherik.' },
          { q: '🐺 Bo‘rilar', a: 'Bosqinchilar, yurtni talaganlar.' },
          { q: '🎩 Haqqi yo‘q xo‘jalar', a: 'Erkin tuproqda o‘zini xo‘jayin deb bilgan begonalar.' },
        ],
      },
      {
        title: 'Boshi va oxiri',
        emoji: '🔄',
        table: {
          head: ['Misralar', 'O‘zgarish'],
          rows: [
            ['«Ey tog‘lari ko‘klarga salom bergan zo‘r o‘lka»', 'Yurt qudrati va go‘zalligi'],
            ['«Nega sening boshing uzra quyuq bulut ko‘lanka?»', 'Ko‘lanka — boshda, uzoqda'],
            ['«Ey har turli qulliklarni sig‘dirmagan hur o‘lka»', 'Endi «hur» — erk ruhi ta’kidlanadi'],
            ['«Nega sening bo‘g‘zingni bo‘g‘ib turar ko‘lanka?..»', 'Ko‘lanka bo‘g‘izda — zulm kuchaygan'],
          ],
        },
        reveal: [{ q: 'Nega «nega?», «nima uchun?» so‘roqlari bot-bot takrorlanadi?', a: 'Takror — og‘riqni kuchaytiradi, xalqni uyg‘otishga, o‘ylashga chorlaydi; javobsiz savol — xitobdan kuchliroq.' }],
      },
      {
        title: 'Qur’a: uch guruh',
        emoji: '🎲',
        cards: [
          { e: '1️⃣', t: '«Nega?» so‘rog‘i', d: 'Takrorlarning she’r g‘oyasini ochishdagi ahamiyati.' },
          { e: '2️⃣', t: '«Kel, men senga...»', d: 'Shoir o‘quvchiga qanday maqsadda yuzlanmoqda?' },
          { e: '3️⃣', t: 'Boshi va oxiri', d: 'Misralardagi o‘zgarish va uning sababi.' },
        ],
        mission: { t: 'Guruh ishi', d: 'Baraban orqali uch guruhga bo‘lining, topshiriqni bajaring va 2 daqiqada taqdim eting.', sec: 480 },
      },
    ],
    pairs: [
      ['Uchmox', 'jannat'],
      ['Ko‘lanka', 'soya'],
      ['Sor', 'burgutsimon yirtqich qush'],
      ['Tumorcha', 'bo‘yinga taqiladigan bezak'],
      ['Og‘u-o‘q', 'zaharli o‘q'],
      ['Kavsar', 'jannat bulog‘i'],
    ],
    quiz: [
      { q: 'She’rda o‘lka boshida nima bor?', options: ['quyuq bulut ko‘lanka', 'quyosh', 'kamalak', 'yulduz'], answer: 0 },
      { q: 'Buloqlar nima qiladi?', options: ['yig‘laydi, ingraydi', 'kuladi', 'qo‘shiq aytadi', 'qotib qoladi'], answer: 0 },
      { q: 'She’rda eng ko‘p takrorlanadigan so‘roq:', options: ['«nega?»', '«qachon?»', '«kim?»', '«qancha?»'], answer: 0 },
      { q: '«Uchmox» ma’nosi:', options: ['jannat', 'tog‘', 'daryo', 'shahar'], answer: 0 },
      { q: 'Oxirgi misrada ko‘lanka qayerda?', options: ['bo‘g‘izda', 'boshda', 'oyoqda', 'yo‘q'], answer: 0 },
    ],
    sort: {
      categories: ['Yurt go‘zalligi', 'Yurt fojiasi'],
      items: [
        { text: 'ko‘klarga salom bergan tog‘lar', cat: 0 }, { text: 'quyuq bulut ko‘lanka', cat: 1 },
        { text: 'pokiza salqin suvlar', cat: 0 }, { text: 'bo‘rilarning qorni to‘q', cat: 1 },
        { text: 'ko‘m-ko‘k o‘tloqlar', cat: 0 }, { text: 'umidlarning o‘lishi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Nega fojia aynan tabiat vositasida ifodalangan?', a: 'Pok tabiat ham ingraydi — demak dard butun borliqni qamragan; kontrast ta’sirni kuchaytiradi.' },
      { q: '«Kel, ko‘zingning yoshlarini so‘rib olay» misrasida qanday tuyg‘u bor?', a: 'Yurtga cheksiz mehr, hamdardlik, uni ovutish va dardini olish istagi.' },
    ],
    odd: [{ items: ['bulut', 'ko‘lanka', 'bo‘ri', 'lola'], answer: 3, why: 'Lola — go‘zallik ramzi, qolganlari zulm ramzi.' }],
    debate: [{ claim: 'She’r umidsizlik bilan to‘la.', pro: 'Yurt xarob, umidlar o‘lgan.', con: 'Savollarning o‘zi — uyg‘otish, «hur o‘lka» deyilishi — erkka ishonch.' }],
    creative: [{ task: 'Bugungi mustaqil Vatanga «Ey...» deb boshlanuvchi ikki misra yozing.', time: 120 }],
  },

  /* ===================== 49. Taqdimot ===================== */
  {
    id: 'ad9-cholpon-taqdimot',
    source: 'III chorak • 49-dars • 178-bet',
    title: 'Taqdimot: 3 variantdan birini tanlab bajarish',
    short: 'Obrazlar plakati, davr taqdimoti yoki «Go‘zal Turkiston» qo‘shig‘i',
    theme: { emoji: '🖼️', grad: 'from-teal-700 via-emerald-500 to-lime-300', border: 'border-emerald-200', tag: 'Loyiha • Taqdimot' },
    lesson: [
      {
        title: 'Uch yo‘l — bitta maqsad',
        emoji: '🛤️',
        text: 'Quyidagi topshiriqlardan birini tanlang — xoh yakka, xoh bir necha sherik bilan.',
        cards: [
          { e: '🎨', t: '1-variant: Obrazlar plakati', d: '«Buzilgan o‘lkaga» obraz va ramzlarini rasmlar bilan izohlang.' },
          { e: '🗂️', t: '2-variant: Davr taqdimoti', d: 'XX asr boshidagi ijtimoiy-siyosiy vaziyatni rasm va tarixiy manbalar bilan ko‘rsating.' },
          { e: '🎵', t: '3-variant: «Go‘zal Turkiston»', d: 'Cho‘lpon she’ri asosidagi qo‘shiqni yod olib, yakka yoki jo‘r bo‘lib ijro eting.' },
        ],
      },
      {
        title: '1-variant: plakat',
        emoji: '🎨',
        steps: [
          { e: '🔍', t: 'Obraz topish', d: 'Ko‘lanka, buloq, burgut, bo‘ri, xo‘jalar...' },
          { e: '🖌️', t: 'Rasm', d: 'Har bir obrazga ramziy rasm chizing.' },
          { e: '🏷️', t: 'Izoh', d: 'Rasm ostiga ma’nosini yozing.' },
          { e: '🔗', t: 'Davr bilan bog‘lash', d: 'Har obrazni tarixiy vaziyat bilan izohlang.' },
        ],
      },
      {
        title: '2-variant: davr taqdimoti',
        emoji: '🗂️',
        steps: [
          { e: '📜', t: 'Manbalar', d: 'Tarix darsligi, maktab kutubxonasi, muzey materiallari.' },
          { e: '🖼️', t: 'Tasvirlar', d: 'O‘sha davr shaharlari, obidalari, odamlari.' },
          { e: '🧭', t: 'Tuzilma', d: 'Davr — muammo — Cho‘lpon nigohi — xulosa.' },
          { e: '⏱️', t: 'Vaqt', d: 'Taqdimot 3–4 daqiqadan oshmasin.' },
        ],
      },
      {
        title: '3-variant: qo‘shiq',
        emoji: '🎵',
        text: 'Qo‘shiqni uyda tinglab, matnini yod oling. Darsda jonli ijro etiladi — xoh yakka, xoh guruh bo‘lib jo‘r.',
        note: 'Darsda telefondan foydalanilmaydi: tayyorgarlik uyda, ijro — jonli.',
      },
      {
        title: 'Baholash mezoni',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['She’r mazmuni va ramzlarni to‘g‘ri tushunish', '4'],
            ['Davr bilan bog‘lash', '3'],
            ['Ijodkorlik va bezak', '2'],
            ['Taqdimot nutqi', '1'],
          ],
        },
        mission: { t: 'Tanlov', d: 'Har bir jamoa variantini tanlab, ish rejasini 3 bandda yozsin.', sec: 300 },
      },
    ],
    pairs: [
      ['1-variant', 'obrazlar plakati'],
      ['2-variant', 'davr taqdimoti'],
      ['3-variant', 'qo‘shiq ijrosi'],
      ['Plakat', 'rasm va izohli ko‘rgazma'],
      ['Jo‘r bo‘lib', 'birgalikda ijro etish'],
    ],
    quiz: [
      { q: '3-variantdagi qo‘shiq qaysi she’r asosida?', options: ['«Go‘zal Turkiston»', '«Ko‘ngil»', '«Uyqu»', '«Binafsha»'], answer: 0 },
      { q: '1-variantda nima tayyorlanadi?', options: ['obrazlar plakati', 'qo‘shiq', 'insho', 'test'], answer: 0 },
      { q: '2-variant qaysi davr haqida?', options: ['XX asr boshi', 'XV asr', 'XXI asr', 'XVIII asr'], answer: 0 },
      { q: 'Topshiriq qanday bajariladi?', options: ['yakka yoki sheriklar bilan', 'faqat yakka', 'faqat butun sinf', 'faqat ustoz'], answer: 0 },
    ],
    sort: {
      categories: ['1-variant', '2-variant'],
      items: [
        { text: 'bo‘ri obrazi rasmi', cat: 0 }, { text: 'tarixiy manbalar', cat: 1 },
        { text: 'buloq ramzi izohi', cat: 0 }, { text: 'davr shaharlari tasviri', cat: 1 },
      ],
    },
    qa: [
      { q: 'Qaysi variantni tanladingiz va nega?', a: 'Erkin javob.' },
      { q: 'She’rni davr bilan bog‘lash nega muhim?', a: 'Ramzlar ma’nosi aynan tarixiy sharoit orqali ochiladi.' },
    ],
    odd: [{ items: ['plakat', 'taqdimot', 'qo‘shiq', 'nazorat testi'], answer: 3, why: 'Test — variantlar qatorida yo‘q.' }],
    debate: [{ claim: 'She’rni qo‘shiq qilib ijro etish uni yaxshiroq tushuntiradi.', pro: 'Ohang tuyg‘uni kuchaytiradi.', con: 'Musiqa ba’zan so‘z ma’nosini soya qiladi.' }],
    creative: [{ task: 'Taqdimotingiz uchun jozibali sarlavha o‘ylab toping.', time: 60 }],
  },

  /* ===================== 50. Cho‘lpon — Uyqu ===================== */
  {
    id: 'ad9-cholpon-uyqu',
    source: 'III chorak • 50-dars • 178–179-betlar',
    title: 'Cho‘lpon. «Uyqu»',
    short: 'Sokin muhabbat lirikasi: she’r va qo‘shiq ritmi, farishtalar va «o‘ksuk» oshiq',
    theme: { emoji: '🌙', grad: 'from-indigo-950 via-blue-800 to-pink-300', border: 'border-indigo-200', tag: 'Lirika • She’r va qo‘shiq' },
    lesson: [
      {
        title: 'Jim turing...',
        video: AD9_MEDIA.uyqu,
        emoji: '🤫',
        text: 'Bugun sinfda sukunat: she’rni avval she’r ritmida, keyin «Bormayman dedi» kuyiga — qo‘shiq ohangida o‘qiymiz.',
        reveal: [{ q: 'Ikki xil o‘qishda qanday farq sezdingiz?', a: 'Qo‘shiqda misralar cho‘ziladi, kayfiyat yanada sokin va mungli; she’rda esa so‘z ma’nosi aniqroq eshitiladi.' }],
      },
      {
        title: '«Uyqu»',
        emoji: '🌙',
        poem: {
          lines: [
            'Jim turing, shovqunlamang,',
            'Uyqu ichinda ul pari,',
            'Yurma, tek tur, ey shamol,',
            'Yursang-da yur, biroz nari!',
            '',
            'Ko‘kda bir to‘p qiz-malak',
            'Uyqu kuyini boshladi,',
            'Ilgari chalgan tirik,',
            'Jonli kuyini tashladi.',
            '',
            'Bosh uchida aylanar',
            'Bir to‘p farishta jimgina,',
            'Ko‘k elining tangrisi —',
            'Oy ham qaraydir tinchgina.',
          ],
          author: 'Cho‘lpon',
        },
      },
      {
        title: '«O‘ksuk» oshiq',
        emoji: '💫',
        poem: {
          lines: [
            'Charchagan, tolgan, umidsiz',
            'Ko‘zlarim to‘ymay qarar,',
            'Har qarashda ko‘nglima',
            'Ming turli o‘ylarni solar...',
            '',
            'Bu yotish, uyqu na yerda,',
            'Na xayoliy ko‘kda bor,',
            'Bu go‘zal sirli tomosho',
            'Menda, men o‘ksukda bor.',
          ],
          author: 'Cho‘lpon',
        },
        reveal: [
          { q: 'Nega oshiq o‘zini «o‘ksuk» (yetim, g‘arib) deb ataydi?', a: 'U charchagan, umidsiz; yor go‘zalligi uning yolg‘izligini yanada sezdiradi — baxt yonida, ammo unga yetishmaydi.' },
        ],
      },
      {
        title: 'Obrazlar galereyasi',
        emoji: '🖼️',
        cards: [
          { e: '🌬️', t: 'Shamol', d: '«Yurma, tek tur» — oshiq hatto shamolga dakki beradi.' },
          { e: '👼', t: 'Qiz-malaklar', d: 'Uyqu kuyini boshlaydi — osmon ham yor uchun ishlaydi.' },
          { e: '🌕', t: 'Oy', d: '«Ko‘k elining tangrisi» — sokin qo‘riqchi.' },
          { e: '👁️', t: 'O‘ksuk ko‘zlar', d: 'To‘ymay qaragan, ammo umidsiz.' },
        ],
      },
      {
        title: 'Lirik kayfiyat',
        emoji: '🎚️',
        vs: {
          q: 'She’rning asosiy kayfiyati qaysi?',
          a: { t: '🌸 Sokin zavq', pts: ['Farishtalar, oy, shirin uyqu', '«Qanday shirin, qanday go‘zal»'] },
          b: { t: '🌧️ Mungli iztirob', pts: ['«Charchagan, tolgan, umidsiz»', '«Men o‘ksukda bor»'] },
        },
        mission: { t: 'Ikki guruh', d: '1-guruh: to‘rtinchi bandni tushuntiring. 2-guruh: oltinchi bandning oxirgi ikki misrasini izohlang. Tasodifiy tanlov — baraban orqali.', sec: 420 },
      },
    ],
    pairs: [
      ['Qiz-malak', 'farishta qiz'],
      ['O‘ksuk', 'yetim, g‘arib'],
      ['Shovqun', 'shovqin'],
      ['Tek tur', 'jim tur, qimirlama'],
      ['Ko‘k eli', 'osmon'],
      ['«Bormayman dedi»', 'she’r o‘qiladigan kuy'],
    ],
    quiz: [
      { q: 'Oshiq kimga «Yurma, tek tur» deydi?', options: ['shamolga', 'oyga', 'qushga', 'daryoga'], answer: 0 },
      { q: 'Uyqu kuyini kim boshlaydi?', options: ['qiz-malaklar', 'bulbul', 'shamol', 'oshiq'], answer: 0 },
      { q: '«Ko‘k elining tangrisi» deb nima atalgan?', options: ['Oy', 'Quyosh', 'Yulduz', 'Bulut'], answer: 0 },
      { q: '«O‘ksuk» ma’nosi:', options: ['yetim, g‘arib', 'baxtli', 'kuchli', 'uyquchi'], answer: 0 },
      { q: 'She’r qaysi kuyga mos o‘qiladi?', options: ['«Bormayman dedi»', '«Lazgi»', '«Tanovar»', '«Shashmaqom»'], answer: 0 },
    ],
    sort: {
      categories: ['Sokin go‘zallik', 'Oshiq iztirobi'],
      items: [
        { text: 'farishtalar jimgina aylanadi', cat: 0 }, { text: 'charchagan, tolgan ko‘zlar', cat: 1 },
        { text: 'oy tinchgina qaraydi', cat: 0 }, { text: 'men o‘ksukda bor', cat: 1 },
        { text: 'shirin uyqu', cat: 0 }, { text: 'ming turli o‘ylar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Farishtalar obrazi nima maqsadda ishlatilgan?', a: 'Yorni ilohiy, pokiza qilib ko‘rsatish; uning uyqusi osmon tomonidan qo‘riqlanadi.' },
      { q: 'Qaysi misra sizda eng sokin tasavvur uyg‘otdi?', a: 'Erkin javob — misol keltirib asoslang.' },
    ],
    odd: [{ items: ['shamol', 'oy', 'farishta', 'qilich'], answer: 3, why: 'Qilich — «Ko‘ngil» she’ridan, «Uyqu»da yo‘q.' }],
    debate: [{ claim: '«Uyqu» — faqat muhabbat she’ri.', pro: 'Oshiq va uxlayotgan yor tasviri.', con: '«O‘ksuk», «umidsiz» so‘zlarida davr dardi ham sezilishi mumkin.' }],
    creative: [{ task: 'Cho‘lpon she’rlaridan birini yod oling va ifodali o‘qing.', time: 120 }],
  },
];

const ADABIYOT_9_P6 = [
  /* ===================== 51. 3-CHSB ===================== */
  {
    id: 'ad9-chsb-3',
    source: 'III chorak • 51-dars • 3-CHSB (40 ball)',
    title: '3-CHSB. III chorak bo‘yicha summativ baholash',
    short: 'Navoiy, Bobur, Jek London va Cho‘lpon bo‘yicha takrorlash va yozma ish',
    theme: { emoji: '🏁', grad: 'from-slate-900 via-emerald-800 to-amber-500', border: 'border-amber-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'III chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '📜', t: 'Alisher Navoiy', d: 'Xamsanavislik, «Farhod va Shirin», tasavvufiy timsollar.' },
          { e: '🧭', t: 'Zahiriddin Muhammad Bobur', d: '«Xatting aro uzoring...», «Tishing dur...», masnu, tardi aks, «Boburnoma».' },
          { e: '🎙️', t: '3-BSB. Audiomatn', d: 'Ifodali o‘qish: intonatsiya, pauza, temp.' },
          { e: '🐺', t: 'Jek London', d: '«Hayotga muhabbat» — inson va tabiat kurashi.' },
          { e: '🌟', t: 'Cho‘lpon', d: '«Ko‘ngil», «Buzilgan o‘lkaga», «Uyqu».' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: 'Turkiy tilda birinchi «Xamsa»ni kim yaratgan?', a: 'Alisher Navoiy (1483–1485).' },
          { q: 'Farhodni nima yengdi?', a: 'Xusrav va Buzurg Ummid o‘ylab topgan yolg‘on xabar.' },
          { q: 'Dostonda ajdaho nimaning ramzi?', a: 'Nafs.' },
          { q: '«Tardi aks» nima?', a: 'So‘zlarni teskari tartibda takrorlash san’ati.' },
          { q: 'Yo‘lovchi Billning oltinini nima qildi?', a: 'Olmadi — insoniylikni saqladi.' },
          { q: 'Cho‘lpon taxallusining ma’nosi?', a: '«Tong yulduzi».' },
        ],
      },
      {
        title: 'Qahramonlar galereyasi',
        emoji: '🖼️',
        cards: [
          { e: '⛏️', t: 'Farhod', d: 'Komil inson: ilmli, hunarli, ishqda sodiq.' },
          { e: '👑', t: 'Xusrav', d: 'Nafsga qul bo‘lgan zolim shoh.' },
          { e: '🤝', t: 'Shopur', d: 'Sodiq do‘st, maktublarni yetkazgan.' },
          { e: '🧍', t: 'Yo‘lovchi', d: 'Hayotga muhabbati o‘limdan kuchli.' },
          { e: '🐍', t: 'Bill', d: 'Do‘stini tashlab, oltinni tashlamagan.' },
          { e: '❤️', t: 'Ko‘ngil', d: 'Cho‘lpon savol bergan xalq ruhi.' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 10 ta savol', '10'],
            ['2', 'Moslashtirish: asar — muallif — qahramon', '5'],
            ['3', 'Ramz va badiiy san’atni aniqlash (timsol, tardi aks, tazod)', '10'],
            ['4', 'Qisqa javob: 3 ta savolga 2–3 gapdan', '9'],
            ['5', 'Ijodiy: «Farhod va yo‘lovchi — ikki iroda» (5–6 gap)', '6'],
          ],
        },
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling. Diqqat bilan o‘qing, vaqtni taqsimlang, oxirida tekshiring. Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Alisher Navoiy', '«Farhod va Shirin»'],
      ['Nizomiy Ganjaviy', 'birinchi «Xamsa»'],
      ['Bobur', '«Boburnoma»'],
      ['Akmal Nur', '«Armon» surati'],
      ['Jek London', '«Hayotga muhabbat»'],
      ['Cho‘lpon', '«Buzilgan o‘lkaga»'],
      ['Shopur', 'sodiq do‘st'],
      ['Bill', 'xiyonatkor hamroh'],
    ],
    quiz: [
      { q: 'Farhod qayerga qamaladi?', options: ['Salosil qo‘rg‘oniga', 'Madoyinga', 'g‘orga', 'Chinga'], answer: 0 },
      { q: 'Xusrav kimning qo‘lida halok bo‘ladi?', options: ['o‘g‘li Sheruyaning', 'Farhodning', 'Bahromning', 'Shopurning'], answer: 0 },
      { q: 'Oyinayi jahonnamo nimaning ramzi?', options: ['ko‘ngil', 'nafs', 'boylik', 'dunyo'], answer: 0 },
      { q: 'Bobur Amir Temurning nechanchi avlodi?', options: ['beshinchi', 'uchinchi', 'ikkinchi', 'yettinchi'], answer: 0 },
      { q: 'G‘azalda tish nimaga o‘xshatiladi?', options: ['durga', 'marjonga', 'gulga', 'rayhonga'], answer: 0 },
      { q: '«Armon» suratida Bobur qanday tasvirlangan?', options: ['taxtga teskari o‘tirgan', 'otda', 'jangda', 'kitob o‘qiyotgan'], answer: 0 },
      { q: 'Yo‘lovchi necha dona gugurtni sanaydi?', options: ['67', '100', '12', '7'], answer: 0 },
      { q: 'Yo‘lovchini kim qutqaradi?', options: ['kit ovchilari', 'Bill', 'hindular', 'askarlar'], answer: 0 },
      { q: '«Ko‘ngil» she’rida «kishan» nimaning ramzi?', options: ['qullik, erksizlik', 'bezak', 'boylik', 'muhabbat'], answer: 0 },
      { q: '«Uyqu» she’rida oshiq o‘zini qanday ataydi?', options: ['o‘ksuk', 'shoh', 'bahodir', 'darvesh'], answer: 0 },
    ],
    sort: {
      categories: ['Mumtoz adabiyot', 'Yangi davr adabiyoti'],
      items: [
        { text: '«Farhod va Shirin»', cat: 0 }, { text: '«Ko‘ngil»', cat: 1 },
        { text: '«Tishing dur...»', cat: 0 }, { text: '«Hayotga muhabbat»', cat: 1 },
        { text: '«Boburnoma»', cat: 0 }, { text: '«Buzilgan o‘lkaga»', cat: 1 },
        { text: 'Xamsa', cat: 0 }, { text: '«Uyqu»', cat: 1 },
      ],
    },
    sequences: [
      { title: 'III chorak darslari tartibi', items: ['Xamsanavislik', '«Farhod va Shirin»', 'Bobur g‘azallari', '3-BSB. Audiomatn', '«Hayotga muhabbat»', 'Cho‘lpon she’rlari'] },
    ],
    qa: [
      { q: 'Farhod va Xusrav ziddiyati qanday g‘oyani ochadi?', a: 'Zulm va nafs — halokatga, poklik va ishq — abadiyatga olib boradi.' },
      { q: '«Hayotga muhabbat» nomini izohlang.', a: 'Qahramonni oltin ham, kuch ham emas, aynan yashash istagi qutqardi.' },
      { q: '«Buzilgan o‘lkaga»da «nega?» takrori nima uchun?', a: 'Og‘riqni kuchaytiradi, xalqni o‘ylashga va uyg‘onishga chorlaydi.' },
    ],
    odd: [
      { items: ['Farhod', 'Shopur', 'Bahrom', 'Bill'], answer: 3, why: 'Bill — Jek London hikoyasidan, qolganlari «Farhod va Shirin»dan.' },
    ],
    debate: [
      { claim: 'III chorakning eng ta’sirli asari — «Farhod va Shirin».', pro: 'Ishq, hunar, adolat — hammasi bir dostonda.', con: '«Hayotga muhabbat» va Cho‘lpon she’rlari ham qalbni larzaga soldi.' },
    ],
    creative: [
      { task: 'III chorakdagi bir qahramonga 1 jumlali «mukofot yorlig‘i» yozing.', time: 60 },
    ],
  },

  /* ===================== 52. CHSB tahlili ===================== */
  {
    id: 'ad9-chsb-3-tahlil',
    source: 'III chorak • 52-dars • CHSB tahlili',
    title: 'CHSB tahlili: III chorak xatolari ustida ishlash',
    short: 'Tipik xatolar, timsollarni farqlash mashqi va IV chorakka shaxsiy reja',
    theme: { emoji: '🧭', grad: 'from-sky-800 via-indigo-600 to-pink-400', border: 'border-indigo-200', tag: 'Tahlil • O‘sish rejasi' },
    lesson: [
      {
        title: 'Natijalar — kompas',
        emoji: '🧭',
        text: 'Baho — manzil emas, kompas. U qayerda turganingizni va qaysi tomonga yurishingiz kerakligini ko‘rsatadi.',
        table: {
          head: ['Qism', 'Sinf o‘rtachasi', 'Eng ko‘p xato'],
          rows: [['Test', '…', '…'], ['Moslashtirish', '…', '…'], ['Ramz va san’at', '…', '…'], ['Qisqa javob', '…', '…'], ['Ijodiy', '…', '…']],
        },
        note: 'Jadvalni ustoz sinf natijalari asosida to‘ldiradi.',
      },
      {
        title: 'Tipik xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Qahramonlarni chalkashtirish', d: 'Shopur — sodiq do‘st, Buzurg Ummid — hiylakor; Sheruya — Xusravning o‘g‘li.' },
          { e: '🐉', t: 'Timsollarni adashtirish', d: 'Ajdaho — nafs, dev — saltanat ishqi, sher — g‘azab, oyina — ko‘ngil.' },
          { e: '🎨', t: 'San’atlarni farqlamaslik', d: 'Masnu, tardi aks, tazod, musajja — har biri boshqa.' },
          { e: '📚', t: 'Dalilsiz javob', d: 'Fikr + asardan misol + izoh formulasini unutmang.' },
        ],
      },
      {
        title: 'Timsollar mashqi',
        emoji: '🗝️',
        reveal: [
          { q: '🐉 Ajdaho', a: 'Nafs.' },
          { q: '👹 Dev', a: 'Saltanat — hokimiyatga muhabbat.' },
          { q: '⛓️ Kishan («Ko‘ngil»)', a: 'Mustamlaka zulmi, erksizlik.' },
          { q: '☁️ Quyuq bulut ko‘lanka', a: 'Yurt ustidagi zulm soyasi.' },
          { q: '💰 Oltin («Hayotga muhabbat»)', a: 'Hayot oldida qadrsiz bo‘lib qolgan boylik.' },
        ],
      },
      {
        title: 'Xatolarni tuzatish qadamlari',
        emoji: '🛠️',
        steps: [
          { e: '1', t: 'Xatoni toping', d: 'Ish varaqangizdagi xatolarni belgilang.' },
          { e: '2', t: 'Sababini aniqlang', d: 'Bilmadim / shoshildim / savolni tushunmadim.' },
          { e: '3', t: 'To‘g‘risini yozing', d: 'Darslikdan topib, yoniga yozing.' },
          { e: '4', t: 'Qoida chiqaring', d: '«Keyingi safar ... qilaman».' },
        ],
        mission: { t: 'Xatolar daftari', d: '4 qadamni ish varaqangiz bo‘yicha bajaring.', sec: 600 },
      },
      {
        title: 'IV chorakka tayyorgarlik',
        emoji: '🚀',
        text: 'Keyingi chorakda bizni Shavkat Rahmon, Richard Bax, Halima Xudoyberdiyeva va Sharof Boshbekovning «Temir xotin» dramasi kutmoqda!',
        vs: {
          q: 'O‘zingizni baholang',
          a: { t: '💪 Kuchli tomonim', pts: ['Qaysi mavzuni yaxshi tushundim?', 'Qaysi usul menga yordam berdi?'] },
          b: { t: '🎯 Rivojlantiraman', pts: ['Qaysi mavzu qiyin bo‘ldi?', 'Kimdan yordam so‘rayman?'] },
        },
        mission: { t: 'Shaxsiy reja', d: '«IV chorakda men ... ga erishaman. Buning uchun har hafta ... qilaman» deb yozing.', sec: 120 },
      },
    ],
    pairs: [
      ['Ajdaho', 'nafs'],
      ['Dev', 'saltanat ishqi'],
      ['Sher', 'g‘azab'],
      ['Oyinayi jahonnamo', 'ko‘ngil'],
      ['Buzurg Ummid', 'hiylakor vazir'],
      ['Tardi aks', 'teskari takror'],
      ['Masnu', 'bezakli, san’atli she’r'],
    ],
    quiz: [
      { q: 'Sher nimaning ramzi?', options: ['g‘azab', 'ishq', 'kuch', 'shohlik'], answer: 0 },
      { q: 'Maktublarni kim yetkazgan?', options: ['Shopur', 'Bahrom', 'Mulkoro', 'Buzurg Ummid'], answer: 0 },
      { q: '«Masnu» ma’nosi:', options: ['bezakli, san’atli', 'teskari', 'qisqa', 'qofiyasiz'], answer: 0 },
      { q: '«Balodur manga hajring, davodur manga vasling» — qaysi san’at?', options: ['tazod', 'tashbeh', 'talmeh', 'tajnis'], answer: 0 },
      { q: 'Dalil formulasi:', options: ['fikr + misol + izoh', 'faqat misol', 'faqat fikr', 'savol + savol'], answer: 0 },
    ],
    sort: {
      categories: ['«Farhod va Shirin» timsoli', 'Cho‘lpon ramzi'],
      items: [
        { text: 'ajdaho', cat: 0 }, { text: 'kishan', cat: 1 },
        { text: 'dev', cat: 0 }, { text: 'qora ko‘lanka', cat: 1 },
        { text: 'oyinayi jahonnamo', cat: 0 }, { text: 'yig‘layotgan buloq', cat: 1 },
      ],
    },
    qa: [
      { q: 'Siz qaysi qismda eng ko‘p xato qildingiz va nega?', a: 'Erkin javob.' },
      { q: 'Timsollarni chalkashtirmaslik uchun nima qilish kerak?', a: '«Timsol — ma’no — asar» jadvalini tuzib, takrorlash.' },
    ],
    odd: [
      { items: ['tazod', 'tardi aks', 'masnu', 'tezis'], answer: 3, why: 'Tezis — insho atamasi, qolganlari badiiy san’atlar.' },
    ],
    debate: [
      { claim: 'Xatodan qo‘rqmaslik kerak.', pro: 'Xato — o‘rganish yo‘li.', con: 'Lekin bir xatoni takrorlamaslik kerak.' },
    ],
    creative: [
      { task: 'O‘z xatongizdan bir hikmatli so‘z yasang: «Xato menga ... ni o‘rgatdi».', time: 60 },
    ],
  },

  /* ===================== 53. Shavkat Rahmon — 2 she’r ===================== */
  {
    id: 'ad9-shrahmon-tun-tong',
    source: 'IV chorak • 53-dars • 180–183-betlar',
    title: 'Shavkat Rahmon. «Tungi manzara» va «Tong ochar ko‘zlarin...»',
    short: 'Zindon va yorug‘ osmon: ikki she’r, ikki kayfiyat, ramz va majoz',
    theme: { emoji: '🌗', grad: 'from-slate-950 via-indigo-800 to-yellow-300', border: 'border-yellow-200', tag: 'Zamonaviy she’riyat • Qiyos' },
    lesson: [
      {
        title: 'Shoir haqida',
        emoji: '🖋️',
        facts: [
          { n: '1950', l: '12-sentyabr, O‘sh shahri' },
          { n: 'Shahrixon', l: 'ota-onasining yurti' },
          { n: 'Lorka', l: 'ispan tilidan to‘g‘ridan-to‘g‘ri tarjima qilgan' },
          { n: '1996', l: '2-oktyabrda vafot etgan' },
        ],
        cards: [
          { e: '📚', t: 'To‘plamlari', d: '«Rangin lahzalar», «Yurak qirralari», «Uyg‘oq tog‘lar», «Abadiyat oralab».' },
          { e: '🌍', t: 'Tarjimalari', d: 'Turk, rus, polyak, eston she’riyati; Lorka — «Eng qayg‘uli shodlik».' },
        ],
      },
      {
        title: 'O‘ylab ko‘ring!',
        emoji: '🤔',
        reveal: [
          { q: 'Ramz nima?', a: 'Narsa yoki obraz orqali boshqa, chuqurroq tushunchani anglatish (kishan — qullik).' },
          { q: 'Majoz (allegoriya) nima?', a: 'Butun voqea yoki tasvir orqali yashirin fikrni ifodalash.' },
          { q: 'Shoir nega ochiq aytmay, ramz qo‘llaydi?', a: 'Ta’sirni kuchaytirish, o‘quvchini o‘ylatish; ba’zan davr senzurasidan himoyalanish.' },
        ],
      },
      {
        title: 'Ikki she’r — ikki dunyo',
        emoji: '🌗',
        text: 'Ikkala she’rni darslikdan (181–182-betlar) ovoz chiqarib, birin-ketin o‘qing.',
        vs: {
          q: 'Qaysi she’r kayfiyatingizga ko‘proq ta’sir qildi?',
          a: { t: '🌑 «Tungi manzara»', pts: ['Jim o‘rmon, ingroqli tun', 'Chohga tashlangan bahodir', 'Tuynukdan tushgan xira nur'] },
          b: { t: '🌅 «Tong ochar ko‘zlarin...»', pts: ['Sevinchdan yig‘lagan qiyoqlar', 'Mehmonga ketgan qo‘ng‘iz', 'Parvozdagi ninachi-parilar'] },
        },
      },
      {
        title: 'Zindondagi bahodir',
        emoji: '⛓️',
        text: '«Tungi manzara»dagi lirik qahramon — oti o‘lgan, qilichi singan, chuqur chohga tashlangan jangchi. U o‘zini kim tashlaganini, yorug‘ osmoni qayerda qolganini so‘raydi.',
        reveal: [
          { q: 'Qora zindon nimaning ramzi bo‘lishi mumkin?', a: 'Erksizlik, umidsizlik, xiyonat qurboniga aylanish — balki butun bir xalqning ahvoli.' },
          { q: 'Tuynukni goh-goh yopib turadigan «kimdir» kim?', a: 'Zulm, yovuz kuch; umid nurini ham to‘sib, mazax qilayotgan dushman.' },
          { q: 'G‘amgin qo‘shiq aytayotgan kim bo‘lishi mumkin?', a: 'Shu chohdagi boshqa mahbuslar, xalqning o‘zi yoki shoirning ichki ovozi.' },
        ],
      },
      {
        title: 'Chumoliga tanbeh',
        emoji: '🐜',
        text: '«Tong ochar ko‘zlarin...»da butun tabiat bayram qiladi. Faqat chumoli hamon ishdan bosh ko‘tarmaydi — shoir unga atrofga bir qarashni maslahat beradi.',
        quote: { text: 'dunyoni qilma ko‘p masxara', by: 'Shavkat Rahmon' },
        reveal: [{ q: 'Nega mehnatkash chumoli tanqid qilinadi?', a: 'Faqat mehnat bilan o‘ralashib, hayot go‘zalligini ko‘rmaslik ham kamchilik: tongni, maysalarni sezmagan odam dunyoni mensimagandek bo‘ladi.' }],
      },
      {
        title: 'Uch guruh — uch topshiriq',
        emoji: '🎲',
        table: {
          head: ['Badiiy vosita', '«Tungi manzara»', '«Tong ochar...»'],
          rows: [
            ['O‘xshatish (metafora)', '', 'shu’lalar — bolalar'],
            ['Jonlantirish (tashxis)', 'shamol yig‘lamas', ''],
            ['Ramz, majoz', 'qora zindon', ''],
            ['Sifatlash (epitet)', '', 'mehnatkash chumoli'],
            ['Ritorik savol', '', ''],
          ],
        },
        mission: { t: 'Guruh ishi', d: '1-guruh: obrazlarni qiyoslab esse (150–200 so‘z). 2-guruh: tabiat tasviri haqida taqriz. 3-guruh: jadvalni to‘ldirish. Qur’a — baraban orqali.', sec: 900 },
      },
    ],
    pairs: [
      ['Shavkat Rahmon', 'O‘shda tug‘ilgan shoir'],
      ['Lorka', 'ispan shoiri'],
      ['Qiyoq', 'ingichka bargli o‘t'],
      ['Sayhon', 'katta tekis maydon'],
      ['Himoli', 'jalb etuvchi, chiroyli'],
      ['Ramz', 'yashirin ma’noli obraz'],
      ['Tashxis', 'jonlantirish'],
    ],
    quiz: [
      { q: 'Shavkat Rahmon qayerda tug‘ilgan?', options: ['O‘sh shahrida', 'Toshkentda', 'Andijonda', 'Samarqandda'], answer: 0 },
      { q: 'U qaysi ispan shoirini asliyatdan tarjima qilgan?', options: ['Lorka', 'Servantes', 'Neruda', 'Bayron'], answer: 0 },
      { q: '«Tungi manzara»da lirik qahramon qayerda?', options: ['chuqur zindonda', 'bog‘da', 'tog‘ cho‘qqisida', 'kemada'], answer: 0 },
      { q: '«Tong ochar ko‘zlarin...»da shoir kimga tanbeh beradi?', options: ['chumoliga', 'qurbaqaga', 'ariga', 'ninachiga'], answer: 0 },
      { q: 'Ninachilar nimaga o‘xshatiladi?', options: ['parilarga', 'qushlarga', 'yulduzlarga', 'barglarga'], answer: 0 },
      { q: '«Shu’lalar — bolalar» qaysi vosita?', options: ['o‘xshatish', 'ritorik savol', 'epitet', 'takror'], answer: 0 },
    ],
    sort: {
      categories: ['Qorong‘ilik va umidsizlik', 'Yorug‘lik va quvonch'],
      items: [
        { text: 'singan qilich', cat: 0 }, { text: 'jilmaygan chechaklar', cat: 1 },
        { text: 'qora zindon', cat: 0 }, { text: 'o‘ynoqi shu’lalar', cat: 1 },
        { text: 'xira nur', cat: 0 }, { text: 'bol so‘ragan arilar', cat: 1 },
        { text: 'ingroqli tun', cat: 0 }, { text: 'parvozdagi ninachi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Ikki she’rda tabiat tasvirlanishidan maqsad nima?', a: 'Tabiat orqali lirik qahramon ichki dunyosi ko‘rsatiladi: tun — iztirob, tong — uyg‘onish va quvonch.' },
      { q: '«Ko‘z ochmoq» iborasining ma’nolari?', a: 'Uyg‘onmoq, tug‘ilmoq, haqiqatni anglamoq; she’rda tongning uyg‘onishi ma’nosida.' },
    ],
    odd: [{ items: ['qo‘ng‘iz', 'chigirtka', 'ninachi', 'qilich'], answer: 3, why: 'Qilich — «Tungi manzara»dan, qolganlari tong she’ridagi jonzotlar.' }],
    debate: [{ claim: 'Har doim mehnat qilish — eng to‘g‘ri yo‘l.', pro: 'Mehnat — farovonlik asosi.', con: 'Shoir aytganidek, hayot go‘zalligini ko‘rishga ham vaqt kerak.' }],
    creative: [{ task: 'Sinf derazasidan ko‘ringan manzarani jonlantirish bilan 2 misrada tasvirlang.', time: 120 }],
  },

  /* ===================== 54. Shavkat Rahmon — Jangda o‘lgan emas ===================== */
  {
    id: 'ad9-shrahmon-jang',
    source: 'IV chorak • 54-dars • 184–185-betlar',
    title: 'Shavkat Rahmon. «Jangda o‘lgan emas...»',
    short: 'Bahodirlarni yengilmas qilgan ham, yiqitgan ham: xiyonat, qo‘rqoqlik va xalq xotirasi',
    theme: { emoji: '🛡️', grad: 'from-red-950 via-rose-800 to-amber-400', border: 'border-rose-200', tag: 'She’r • Xiyonat va mardlik' },
    lesson: [
      {
        title: 'O‘ylab ko‘ring!',
        emoji: '🤔',
        text: 'Qo‘rqoqlik faqat jur‘atsizlikmi yoki u boshqa shakllarda ham namoyon bo‘lishi mumkinmi?',
        cards: [
          { e: '😶', t: 'Sukut', d: 'Adolatsizlikni ko‘rib, jim turish.' },
          { e: '🎭', t: 'Ikkiyuzlamachilik', d: 'Yuzingga do‘st, orqangdan dushman.' },
          { e: '🗡️', t: 'Xiyonat', d: 'Ishonchni sotish — eng og‘ir qo‘rqoqlik.' },
        ],
      },
      {
        title: 'She’r g‘oyasi',
        emoji: '💡',
        text: 'She’rni darslikdan (184-bet) o‘qing. Shoir xalq afsonalariga murojaat qiladi: na ajdar, na yalmog‘iz, na devlar bahodirlarni yenga olgan. Ularni faqat xiyonat — uyqudagi zarba, zaharli ziyofat, orqadan sanchilgan xanjar yiqitgan.',
        quote: { text: 'Jangda o‘lgan emas biror bahodir', by: 'Shavkat Rahmon' },
      },
      {
        title: 'Afsonalar va tarix',
        emoji: '📜',
        reveal: [
          { q: 'Qaysi dostonlarda bahodir xiyonat qurboni bo‘ladi?', a: '«Alpomish»da Ultontoz va Qorajonga qarshi hiylalar, «Farhod va Shirin»da yolg‘on xabar.' },
          { q: 'Farhodga ham bu satrni qo‘llash mumkinmi?', a: 'Ha: Farhodni jangda hech kim yengolmadi, uni Xusrav va Buzurg Ummidning yolg‘on xabari halok qildi.' },
          { q: 'Nega «shunday bo‘lib kelgan azal-u azal»?', a: 'Tarixda ko‘p qahramonlar ichki xiyonat tufayli halok bo‘lgan — shoir bu achchiq haqiqatni umumlashtiradi.' },
        ],
      },
      {
        title: 'Bolakay ko‘zidagi tirilish',
        emoji: '👦',
        text: 'Bahodir har gal yiqilganda, bolakayning qorachig‘ida qayta tirilganday bo‘ladi.',
        reveal: [{ q: 'Shoir bu bilan nima demoqchi?', a: 'Qahramonlik g‘oyasi o‘lmaydi: afsona tinglagan har bola yangi bahodirga aylanadi. Xalq xotirasi — eng kuchli qal’a.' }],
      },
      {
        title: 'Badiiy vositalar',
        emoji: '🎨',
        table: {
          head: ['Ifoda', 'Vosita', 'Izoh'],
          rows: [
            ['toshday uxlaganda', 'o‘xshatish', 'chuqur uyqu — himoyasizlik'],
            ['jafokash, ko‘hna Vatan', 'sifatlash (epitet)', 'Vatanning uzoq va og‘ir tarixi'],
            ['xanjar, nomard tig‘i', 'ramz', 'xiyonat'],
            ['qo‘rqoqlar o‘ldirgan bahodirlar', '…', 'o‘zingiz izohlang'],
            ['devlar yengmagan', '…', 'o‘zingiz izohlang'],
          ],
        },
      },
      {
        title: 'Bugungi bahodirlik',
        emoji: '🦸',
        cards: [
          { e: '⚖️', t: 'Adolat uchun', d: 'Nohaqlikka qarshi ovoz ko‘tarish.' },
          { e: '🌳', t: 'Tabiat uchun', d: 'Orolni, daraxtlarni asrash.' },
          { e: '🤝', t: 'Do‘stlik uchun', d: 'Qiyin paytda do‘stni tashlamaslik.' },
          { e: '📚', t: 'Ilm uchun', d: 'Bilim bilan Vatanga xizmat.' },
        ],
        mission: { t: 'Ijodiy ish', d: '3–4 kishilik guruhlarda «Bugungi bahodir» haqida qisqa hikoya yoki ssenariy rejasini tuzing va she’r g‘oyasi bilan bog‘lang.', sec: 900 },
      },
    ],
    pairs: [
      ['Asotir', 'afsona, mif'],
      ['Yalmog‘iz', 'ertak maxluqi'],
      ['Sinoat', 'sir, mo‘jiza'],
      ['Nomard', 'qo‘rqoq, pastkash'],
      ['Kurak', 'yelka suyagi, orqa'],
      ['Jafokash', 'azob chekkan'],
    ],
    quiz: [
      { q: 'She’rga ko‘ra bahodirlarni nima halok qilgan?', options: ['xiyonat', 'ajdar', 'devlar', 'jang'], answer: 0 },
      { q: 'Xanjar qayerga sanchilgan?', options: ['orqadan, kurakka', 'yuzga', 'qalqonga', 'otga'], answer: 0 },
      { q: 'Bahodir kimning ko‘zida qayta tiriladi?', options: ['bolakayning', 'onasining', 'dushmanning', 'shohning'], answer: 0 },
      { q: '«Jafokash, ko‘hna Vatan» — qaysi vosita?', options: ['sifatlash (epitet)', 'ritorik savol', 'tardi aks', 'takror'], answer: 0 },
      { q: '«Asotir» ma’nosi:', options: ['afsona', 'tarix kitobi', 'qo‘shiq', 'qurol'], answer: 0 },
    ],
    sort: {
      categories: ['Bahodirni yenga olmagan', 'Bahodirni yiqitgan'],
      items: [
        { text: 'yuz boshli ajdar', cat: 0 }, { text: 'zaharli ziyofat', cat: 1 },
        { text: 'yalmog‘izlar', cat: 0 }, { text: 'orqadan xanjar', cat: 1 },
        { text: 'devlar', cat: 0 }, { text: 'uyqudagi zarba', cat: 1 },
      ],
    },
    qa: [
      { q: 'Xiyonat nima, xoin kim?', a: 'Ishonchni oyoq osti qilish; o‘ziga ishongan kishiga yashirincha zarar yetkazuvchi.' },
      { q: 'Xalq afsonalarida bahodirlarni ideal tasvirlashdan maqsad?', a: 'Yosh avlodga mardlik, sadoqat va Vatan mehrini singdirish.' },
    ],
    odd: [{ items: ['xanjar', 'nomard tig‘i', 'zahar', 'qalqon'], answer: 3, why: 'Qalqon — himoya; qolganlari xiyonat qurollari.' }],
    debate: [{ claim: 'Bahodirlarning soddaligi — ularning ojizligi.', pro: 'Ular hammaga ishonib, hushyorlikni yo‘qotdi.', con: 'Sofdillik — fazilat; aybdor sodda emas, xoin.' }],
    creative: [{ task: 'Bir jumlada yozing: «Bugun bahodir — bu ...».', time: 60 }],
  },

  /* ===================== 55. Oqchorloq Jonatan (1) ===================== */
  {
    id: 'ad9-bax-1',
    source: 'IV chorak • 55-dars • 186–196-betlar',
    title: 'Richard Bax. «Oqchorloq Jonatan Livingston» (1)',
    short: 'To‘dadan ajralgan qush: parvoz ilmi, quvg‘in va yangi osmon',
    theme: { emoji: '🕊️', grad: 'from-sky-600 via-cyan-400 to-amber-200', border: 'border-sky-200', tag: 'Jahon adabiyoti • Rivoyat-qissa' },
    lesson: [
      {
        title: 'Uchuvchi yozuvchi',
        emoji: '✈️',
        facts: [
          { n: '1936', l: '23-iyun, Illinoys (AQSh)' },
          { n: 'Bax', l: 'I. S. Baxning uzoq avlodi' },
          { n: 'F-84F', l: 'harbiy xizmatda boshqargan qiruvchi samolyot' },
          { n: '60-yillar', l: 'qissa yozilgan davr' },
        ],
        text: 'Barcha asarlari u yoki bu tarzda parvoz mavzusiga bag‘ishlangan: «Biplan», «Hech narsa tasodifiy emas», «Illyuziyalar», «Tanho», «Parvoz».',
        reveal: [{ q: 'Asar nomi kim sharafiga qo‘yilgan?', a: 'Saksondan ortiq havo poygasida g‘olib bo‘lgan sinovchi-uchuvchi Jon X. Livingston sharafiga.' }],
      },
      {
        title: 'Janr jumbog‘i',
        emoji: '🧩',
        cards: [
          { e: '📖', t: 'Hikoya', d: 'Shunday nom bilan e’lon qilingan.' },
          { e: '🧚', t: 'Falsafiy ertak', d: 'Gapiradigan qushlar, chuqur fikr.' },
          { e: '🦊', t: 'Masal', d: 'Qushlar orqali insonlar haqida.' },
          { e: '📜', t: 'Rivoyat-qissa', d: 'O‘zbekcha tarjimadagi nomi.' },
        ],
      },
      {
        title: 'To‘da va Jonatan',
        emoji: '🐦',
        vs: {
          q: 'Kim to‘g‘ri yashaydi?',
          a: { t: '🐟 To‘da', pts: ['Parvoz — ovqat topish vositasi', 'Qayiqdan qirg‘oqqa, qirg‘oqdan qayiqqa', 'Hamma kabi bo‘lish xavfsiz'] },
          b: { t: '🕊️ Jonatan', pts: ['Parvozning o‘zi — maqsad', 'Tezlik, mahorat, kashfiyot', 'Hayotning mohiyatini izlash'] },
        },
      },
      {
        title: 'Parvoz zinapoyalari',
        emoji: '📈',
        steps: [
          { e: '🌊', t: 'Past uchish', d: 'Suv betiga tegib-tegmay sirg‘alish.' },
          { e: '💥', t: 'Muvaffaqiyatsizlik', d: 'Okeanga qulab tushib, «imkoniyatim cheklangan» deydi.' },
          { e: '🚀', t: 'Rekord', d: 'Qanotlarni yig‘ib, tik sho‘ng‘ib, misli ko‘rilmagan tezlikka erishadi.' },
          { e: '⚖️', t: 'Kengash', d: 'To‘da uni «beandishalik» uchun quvg‘in qiladi.' },
          { e: '✨', t: 'Yangi makon', d: 'Nurli ikki qush uni o‘zi kabi fikrlaydiganlar oldiga olib ketadi.' },
        ],
      },
      {
        title: 'Uch holat',
        emoji: '🔍',
        reveal: [
          { q: '1. Ota-onasining dakkisidan keyin to‘daga qo‘shilishga urinadi.', a: 'Moslashish istagi — lekin qalb chaqirig‘i kuchliroq chiqadi.' },
          { q: '2. Okeanga qulab, o‘zini «notavon» deb ataydi.', a: 'Umidsizlik lahzasi — har bir izlanuvchi boshidan o‘tkazadi.' },
          { q: '3. Bergan va’dasini buzadi, ammo o‘zini aybdor sezmaydi.', a: 'Chunki va’da qo‘rquvdan berilgan edi; orzuga sodiqlik muhimroq.' },
        ],
      },
      {
        title: 'Umrning zavoli',
        emoji: '⏳',
        text: 'Muallif umrni qisqartiruvchi uch sababni sanaydi: xunobgarchilik, qo‘rquv va kin-adovat.',
        table: {
          head: ['Umr zavoli', 'Jonatan hayotidan misol', 'Yana nima qo‘shardingiz?'],
          rows: [
            ['Xunobgarchilik', '…', '…'],
            ['Qo‘rquv', '…', '…'],
            ['Kin-adovat', '…', '…'],
          ],
        },
        mission: { t: 'Munozara', d: 'Uch holatni qiyoslab bahslashing, manzur fikrlarni daftarga yozib, oxirida ustozga o‘qib bering.', sec: 600 },
      },
    ],
    pairs: [
      ['Richard Bax', 'uchuvchi yozuvchi'],
      ['Jonatan Livingston', 'parvozga oshiq oqchorloq'],
      ['To‘da', 'faqat ovqat uchun uchadiganlar'],
      ['Kengash', 'Jonatanni quvg‘in qilgan'],
      ['Oqchorloq', 'chag‘alay, chayka'],
      ['Rivoyat-qissa', 'asarning o‘zbekcha janr nomi'],
    ],
    quiz: [
      { q: 'Richard Bax qayerda tug‘ilgan?', options: ['AQShda', 'Angliyada', 'Fransiyada', 'Germaniyada'], answer: 0 },
      { q: 'To‘da uchun parvoz nima?', options: ['ovqat topish vositasi', 'san’at', 'maqsad', 'o‘yin'], answer: 0 },
      { q: 'Jonatan nimani o‘rganadi?', options: ['parvoz sirlarini', 'baliq ovlashni', 'uya qurishni', 'suzishni'], answer: 0 },
      { q: 'Kengash Jonatanni qanday jazolaydi?', options: ['quvg‘in qiladi', 'maqtaydi', 'rahbar qiladi', 'kechiradi'], answer: 0 },
      { q: 'Asar nomi kim sharafiga qo‘yilgan?', options: ['uchuvchi Jon X. Livingston', 'yozuvchining otasi', 'kapitan', 'olim'], answer: 0 },
    ],
    sort: {
      categories: ['To‘da qadriyati', 'Jonatan qadriyati'],
      items: [
        { text: 'luqma talashish', cat: 0 }, { text: 'tezlik rekordi', cat: 1 },
        { text: 'hamma kabi bo‘lish', cat: 0 }, { text: 'erkin parvoz', cat: 1 },
        { text: 'qoidaga ko‘r-ko‘rona bo‘ysunish', cat: 0 }, { text: 'hayot mohiyatini izlash', cat: 1 },
      ],
    },
    sequences: [{ title: '1-qism voqealari', items: ['Jonatan yolg‘iz mashq qiladi', 'Ota-onasi dakki beradi', 'Okeanga qulab tushadi', 'Tezlik rekordini o‘rnatadi', 'Kengash uni quvg‘in qiladi', 'Nurli qushlar uni olib ketadi'] }],
    qa: [
      { q: 'R. Baxning hayot yo‘li qaysi adibni eslatadi?', a: 'Antuan de Sent-Ekzyuperi — u ham uchuvchi yozuvchi edi.' },
      { q: 'Nega Jonatan ochlikka qaramay mashq qiladi?', a: 'Uning uchun bilim va mahorat ovqatdan ham muhimroq.' },
    ],
    odd: [{ items: ['oqchorloq', 'chag‘alay', 'chayka', 'burgut'], answer: 3, why: 'Qolganlari bir qushning nomlari.' }],
    debate: [{ claim: 'Jonatan to‘dani tark etib to‘g‘ri qildi.', pro: 'Orzusiga sodiq qoldi.', con: 'Jamoadan ajralish — yolg‘izlik; balki to‘dani o‘zgartirish kerak edi.' }],
    creative: [{ task: 'Sizning «parvozingiz» — eng katta orzuingizni bir jumlada yozing.', time: 60 }],
  },

  /* ===================== 56. Oqchorloq Jonatan (2) ===================== */
  {
    id: 'ad9-bax-2',
    source: 'IV chorak • 56-dars • 197–205-betlar',
    title: 'Richard Bax. «Oqchorloq Jonatan Livingston» (2)',
    short: 'Ustoz Chiang, komillik siri, shogird Fletcher va to‘daga qaytish',
    theme: { emoji: '☀️', grad: 'from-amber-500 via-orange-400 to-sky-500', border: 'border-amber-200', tag: 'Rivoyat-qissa • Komillik' },
    lesson: [
      {
        title: 'Yangi olam, yangi ustoz',
        emoji: '🧓',
        cards: [
          { e: '🦅', t: 'Salliven', d: 'Yo‘l ko‘rsatuvchi ustoz, so‘zsiz tushunadigan do‘st.' },
          { e: '🌕', t: 'Ustoz Chiang', d: 'Mahorat cho‘qqisidagi oqsoqol.' },
          { e: '🐣', t: 'Fletcher Lind', d: 'To‘dadan quvilgan yosh qush — Jonatanning shogirdi.' },
          { e: '🪽', t: 'Meynard', d: 'Qanoti singan qush — «Sen ozodsan» so‘zi bilan uchadi.' },
        ],
      },
      {
        title: 'Komillik siri',
        emoji: '✨',
        text: 'Jonatan uzoq vaqt Chiangning saboqlarini tushunolmaydi. Bir kuni qirg‘oqda ko‘zlarini yumib, diqqatini bir nuqtaga jamlaganda chaqmoqdek anglab yetadi: hech qanday kuch uni cheklangan doirada ushlab turolmaydi.',
        reveal: [
          { q: 'Chiang qanday saboq beradi?', a: 'Haqiqiy erkinlik — tanadagi emas, ongdagi to‘siqlarni yengish; komillikka ichki ishonch bilan erishiladi.' },
          { q: 'Sharq adabiyotidagi qaysi g‘oyaga o‘xshaydi?', a: 'Komil inson g‘oyasiga: Navoiyda Farhod ham ustoz (Suqrot) yordamida nafsni yengib, kamolga yetadi.' },
        ],
      },
      {
        title: 'Nega qaytadi?',
        emoji: '🔁',
        vs: {
          q: 'Jonatan to‘daga qaytishi kerakmidi?',
          a: { t: '🏡 Qaytish', pts: ['U murabbiy bo‘lish uchun yaralgan', 'Bilimga chanqoqlarga yo‘l ko‘rsatish burchi'] },
          b: { t: '🌌 Qolish', pts: ['To‘da uni quvlagan va jazolagan', 'Yangi olamda o‘rganadigani ko‘p'] },
        },
        reveal: [{ q: 'Jonatan qaysi tanlovni qildi?', a: 'Qaytdi: qalbidagi mehr uni o‘zi kabi izlanayotgan qushlarga ilmini berishga undadi.' }],
      },
      {
        title: 'Ustoz va shogird',
        emoji: '🎓',
        steps: [
          { e: '🐣', t: 'Fletcher', d: 'Avval to‘dani kechirishga va bir kun unga qaytishga rozi bo‘ladi.' },
          { e: '📚', t: 'Mashg‘ulot', d: 'Oddiy to‘g‘ri parvozdan boshlab mahorat sirlari.' },
          { e: '🚫', t: 'To‘da qarori', d: 'Quvg‘undilarga e’tibor berish taqiqlanadi.' },
          { e: '🪽', t: '«Sen ozodsan»', d: 'Qanoti singan Meynard ishonch so‘zi bilan osmonga ko‘tariladi.' },
          { e: '🌅', t: 'Yangi ufqlar', d: 'Jonatan o‘rnini Fletcherga qoldirib, yangi ufqlar sari uchadi.' },
        ],
      },
      {
        title: 'Iblismi, farishta?',
        emoji: '⚖️',
        text: 'To‘da Jonatanni goh iblis, goh farishta deb ataydi. Jonatan esa maqtovlarni rad etadi va hamma qush o‘zi kabi ucha olishini ta’kidlaydi.',
        quote: { text: 'Seni osongina iblisga yo farishtaga chiqarib qo‘yishadi', by: 'Richard Bax' },
        reveal: [
          { q: 'Nega u maqtovga qarshilik qiladi?', a: 'Kamtarlik: u o‘zini alohida mavjudot emas, har bir qushdagi imkoniyatning namunasi deb biladi.' },
          { q: 'Uni o‘ldirmoqchi bo‘lgan to‘dani qanday sevadi?', a: 'Nafratni emas, ulardagi yaxshilik va imkoniyatni ko‘radi — mehr johillikdan kuchli.' },
        ],
      },
      {
        title: 'Ikki qonun',
        emoji: '📜',
        table: {
          head: ['«Ozodlik qonuni»', '«To‘da qonuni»'],
          rows: [
            ['Har bir qush ucha oladi', 'Qoidadan chetga chiqma'],
            ['Bilim — eng katta boylik', 'Asosiysi — qorinni to‘yg‘azish'],
            ['…', '…'],
            ['…', '…'],
          ],
        },
        mission: { t: 'Tanlang', d: '1) Jadvalni matnga tayanib davom ettiring va taqdim eting yoki 2) «Komillik kaliti» mavzusida esse rejasini tuzing.', sec: 900 },
      },
    ],
    pairs: [
      ['Chiang', 'ulug‘ ustoz'],
      ['Salliven', 'yo‘l ko‘rsatuvchi do‘st'],
      ['Fletcher Lind', 'Jonatanning shogirdi'],
      ['Meynard', 'qanoti singan qush'],
      ['Telepatik aloqa', 'so‘zsiz tushunish'],
      ['Quvg‘undi', 'to‘dadan haydalgan'],
    ],
    quiz: [
      { q: 'Jonatanning ulug‘ ustozi:', options: ['Chiang', 'Fletcher', 'Martin', 'Meynard'], answer: 0 },
      { q: 'Jonatan to‘daga nega qaytadi?', options: ['ilmini berish uchun', 'ovqat uchun', 'qasos olish uchun', 'majburan'], answer: 0 },
      { q: 'Meynardni nima uchirdi?', options: ['«Sen ozodsan» so‘zi', 'dori', 'shamol', 'ovqat'], answer: 0 },
      { q: 'Jonatan o‘rnini kimga qoldiradi?', options: ['Fletcherga', 'Chiangga', 'Sallivenga', 'oqsoqolga'], answer: 0 },
      { q: 'To‘da oqsoqoli nimani buyuradi?', options: ['quvg‘undilarga e’tibor bermaslikni', 'ulardan o‘rganishni', 'bayram qilishni', 'uchishni'], answer: 0 },
    ],
    sort: {
      categories: ['Jonatan fazilati', 'To‘da illati'],
      items: [
        { text: 'kamtarlik', cat: 0 }, { text: 'johillik', cat: 1 },
        { text: 'kechirimlilik', cat: 0 }, { text: 'hasad', cat: 1 },
        { text: 'murabbiylik', cat: 0 }, { text: 'quvg‘in qilish', cat: 1 },
      ],
    },
    sequences: [{ title: '2-qism voqealari', items: ['Salliven bilan mashg‘ulot', 'Chiangdan saboq', 'Komillik sirini anglash', 'To‘daga qaytish', 'Fletcher va Meynardni o‘rgatish', 'Yangi ufqlar sari ketish'] }],
    qa: [
      { q: 'So‘zsiz tushunish uchun qanday yaqinlik kerak?', a: 'Bir maqsad, bir dard, chuqur ishonch va dildoshlik.' },
      { q: 'Komillik kaliti nima?', a: 'Maqsad, intilish, izlanish va topa olish; mehr va bilimni boshqalarga ulashish.' },
    ],
    odd: [{ items: ['Chiang', 'Salliven', 'Fletcher', 'Farhod'], answer: 3, why: 'Farhod — Navoiy qahramoni.' }],
    debate: [{ claim: 'Haqiqiy ustoz — shogirdni o‘zidan oshirgan ustoz.', pro: 'Jonatan Fletcherni o‘z o‘rniga tayyorladi.', con: 'Ustozning ham hali o‘rganadigani ko‘p — Jonatan ham yangi ufqqa ketdi.' }],
    creative: [{ task: 'Qanoti singan sinfdoshingizga aytadigan «Sen ozodsan» kabi kuchli bir jumla yozing.', time: 60 }],
  },

  /* ===================== 57. Halima Xudoyberdiyeva — Shunchaki ===================== */
  {
    id: 'ad9-halima-shunchaki',
    source: 'IV chorak • 57-dars • 206–208-betlar',
    title: 'Halima Xudoyberdiyeva. «Shunchaki»',
    short: 'Yarim-yorti yashamaslik: 11 marta takrorlangan so‘z va shoir qat’iyati',
    theme: { emoji: '🔥', grad: 'from-rose-800 via-red-500 to-orange-300', border: 'border-rose-200', tag: 'Zamonaviy she’riyat • Lirika' },
    lesson: [
      {
        title: 'Xalq shoirasi',
        emoji: '🌾',
        facts: [
          { n: '1947', l: '17-may, Sirdaryo, Boyovut' },
          { n: '7-sinf', l: 'onasining oti haqida ilk she’r' },
          { n: 'Xalq shoiri', l: 'va «El-yurt hurmati» ordeni' },
          { n: '2018', l: '17-avgustda vafot etgan' },
        ],
        text: 'Bolalikda u tunlari she’r yozgan, onasi esa uxlasin deb chiroqni o‘chirib ketavergan — u esa yana yoqavergan. 2019-yilda Sirdaryoda shoira nomidagi ijod maktabi ochilgan.',
        cards: [
          { e: '📚', t: 'To‘plamlari', d: '«Ilk muhabbat», «Suyanch tog‘larim», «Bu kunlarga yetganlar bor», «To‘marisning aytgani», «Yo‘ldadirman».' },
        ],
      },
      {
        title: '«She’r bu — sir»',
        emoji: '🔮',
        quote: { text: 'She’r bu — sir', by: 'Halima Xudoyberdiyeva' },
        text: 'Shoiraning fikricha, she’rni izohlab bo‘lmaydi: u qalb qo‘ridan tug‘iladi va to‘g‘ri yurakka yetadi, uni faqat yurak bilan his qilish kerak.',
      },
      {
        title: '«Shunchaki» — nima?',
        emoji: '📖',
        text: 'She’rni darslikdan (207-bet) o‘qing. Unda «shunchaki» so‘zi 11 marta takrorlanadi.',
        reveal: [
          { q: 'Lug‘atda «shunchaki» ma’nosi?', a: 'Oddiygina, yuzaki, maqsadsiz, chin dildan emas.' },
          { q: 'She’rda u qaysi fe’llar bilan keladi?', a: 'O‘ylamoq, kuylamoq, sevmoq, sevilmoq, kulmoq, yig‘lamoq, yozmoq...' },
          { q: 'Takror nimani ta’kidlaydi?', a: 'Lirik qahramon hech narsani yarim-yorti qilishni istamaydi: sevsa — butun yurak bilan, yig‘lasa — boshqalarni ham yig‘latadigan qilib.' },
        ],
      },
      {
        title: 'Yonib yashash',
        emoji: '🔥',
        vs: {
          q: 'Qaysi hayot afzal?',
          a: { t: '🕯️ Shunchaki', pts: ['Tinch, xavfsiz', 'Lekin kemtik, to‘liq emas'] },
          b: { t: '🔥 Butun qalb bilan', pts: ['Bir charsillab yonish', 'So‘nsa ham, chin yashagan bo‘ladi'] },
        },
        reveal: [{ q: 'Bu «Farhod va Shirin»dagi ishq falsafasiga qanday bog‘lanadi?', a: 'Farhod ham ishqni «shunchaki» emas, butun borlig‘i bilan yashadi — ishq unda fidoyilik va kamolot yo‘li.' }],
      },
      {
        title: 'Tasviriy ifodalar',
        emoji: '🎯',
        table: {
          head: ['Ifoda', 'Kimlar haqida?', 'Nima uchun?'],
          rows: [
            ['g‘aflat bandalari', 'loqayd, uyqudagilar', 'hayot mohiyatini sezmaydi'],
            ['yuragi toshlar', '…', '…'],
            ['qurg‘oq ko‘zlar', '…', '…'],
          ],
        },
        reveal: [{ q: 'Yakuniy fikr: shoir uchun «shunchaki yozish» nima?', a: 'O‘lim bilan teng: ijodkor har bir so‘zi uchun javobgar, yuraksiz yozilgan she’r — o‘lik she’r.' }],
        mission: { t: 'O‘ylab ko‘ring', d: 'Hayotingizdan qaysi «shunchaki»larni o‘chira olasiz? (Shunchaki dars qilish, shunchaki salom berish...) 3 ta yozing.', sec: 180 },
      },
    ],
    pairs: [
      ['Boyovut', 'shoira tug‘ilgan tuman'],
      ['Shunchaki', 'yuzaki, oddiygina'],
      ['Istehzo', 'kinoya, masxaraomuz kulgi'],
      ['Molik', 'ega, sohib'],
      ['G‘aflat bandalari', 'loqayd odamlar'],
      ['Sim sadolari', 'torning ovozi'],
    ],
    quiz: [
      { q: 'Halima Xudoyberdiyeva qayerda tug‘ilgan?', options: ['Sirdaryoda', 'Xorazmda', 'Namanganda', 'Qashqadaryoda'], answer: 0 },
      { q: '«Shunchaki» so‘zi she’rda necha marta takrorlanadi?', options: ['11', '3', '7', '20'], answer: 0 },
      { q: 'Shoira ilk she’rini nima haqida yozgan?', options: ['onasining oti haqida', 'maktab haqida', 'Vatan haqida', 'bahor haqida'], answer: 0 },
      { q: 'She’r qaysi fikr bilan tugaydi?', options: ['shunchaki yozish shoirga o‘lim', 'sevgi abadiy', 'bahor keldi', 'Vatan go‘zal'], answer: 0 },
      { q: 'Shoira nomidagi ijod maktabi qachon ochilgan?', options: ['2019', '2000', '1991', '2010'], answer: 0 },
    ],
    sort: {
      categories: ['«Shunchaki» (kemtik)', 'Butun qalb bilan'],
      items: [
        { text: 'yuzaki kulgi', cat: 0 }, { text: 'charsillab yonish', cat: 1 },
        { text: 'loqayd sevgi', cat: 0 }, { text: 'so‘zsiz yig‘latadigan yig‘i', cat: 1 },
        { text: 'maqsadsiz yozish', cat: 0 }, { text: 'yurakdan kuylash', cat: 1 },
      ],
    },
    qa: [
      { q: '«Shunchaki sevilmoq» nega baxtiqarolik?', a: 'To‘la baxt uchun chin, fidoyi muhabbat kerak; yuzaki sevgi kemtik.' },
      { q: 'So‘z va his-tuyg‘u munosabati qanday talqin qilingan?', a: 'Chin tuyg‘u so‘zga muhtoj emas — u o‘z-o‘zidan boshqalarga yetib boradi.' },
    ],
    odd: [{ items: ['o‘ylamoq', 'kuylamoq', 'sevmoq', 'uxlamoq'], answer: 3, why: 'She’rda «shunchaki» bilan «uxlamoq» kelmaydi.' }],
    debate: [{ claim: 'Har ishni butun qalb bilan qilish mumkin emas.', pro: 'Kuch va vaqt cheklangan.', con: 'Hech bo‘lmasa muhim ishlarni «shunchaki» qilmaslik kerak.' }],
    creative: [{ task: '«Men shunchaki ... istamayman, chunki ...» qolipida bir gap yozing.', time: 60 }],
  },

  /* ===================== 58. Dorilomon kunlar keldi ===================== */
  {
    id: 'ad9-halima-dorilomon',
    source: 'IV chorak • 58-dars • 209–210-betlar',
    title: 'Halima Xudoyberdiyeva. «Dorilomon kunlar keldi...»',
    short: 'Onaga murojaat: olcha guli, qorli kunlar ortidagi bahor va «Bu kunlarga yetganlar bor...»',
    theme: { emoji: '🌸', grad: 'from-pink-600 via-rose-400 to-lime-300', border: 'border-pink-200', tag: 'She’r • Ona va Vatan' },
    lesson: [
      {
        title: '«Ona o‘ylari»',
        emoji: '🖼️',
        text: 'Darslikdagi rassom Rahim Ahmedovning «Ona o‘ylari» portretiga razm soling. Rasmni «o‘qing»: ona nima haqida o‘ylayapti?',
        reveal: [{ q: 'Rasm va she’r o‘rtasidagi uyg‘unlik?', a: 'Ikkalasida ham sokin, o‘ychan, ko‘p narsani boshidan kechirgan ona — xotira va umid aralash nigoh.' }],
      },
      {
        title: 'Dorilomon kunlar',
        emoji: '🌤️',
        text: 'She’rni darslikdan (209-bet) o‘qing. Lirik qahramon bahor kelganini, onasi esa olcha gulini behol ko‘zlariga surtib, hasrat bilan bir gapni takrorlashini tasvirlaydi.',
        quote: { text: 'Bu kunlarga yetganlar bor, yetmaganlar bor', by: 'Halima Xudoyberdiyeva' },
        reveal: [
          { q: '«Dorilomon» ma’nosi?', a: 'Tinch, osoyishta, farovon.' },
          { q: 'Ona nega «behol» va «so‘lg‘in»?', a: 'Yillar azobi, judolik — u bu kunlarni ko‘rmay ketganlarni (balki turmush o‘rtog‘ini) eslaydi.' },
          { q: 'Farzand xayolida nega otasi qad rostlaydi?', a: 'Ona so‘zi otani yodga soladi: ikkalasi ham yo‘qotish dardini his qiladi, ammo farzand onani hayotga qaytarmoqchi.' },
        ],
      },
      {
        title: 'Qorli kunlar va bahor',
        emoji: '❄️',
        text: 'She’r 1967-yilda, sho‘rolar davrida yozilgan.',
        vs: {
          q: 'Ikki metafora',
          a: { t: '❄️ Qorli kunlar', pts: ['O‘tmish og‘riqlari', 'Urush, yo‘qotishlar, g‘ash'] },
          b: { t: '🌸 Dorilomon kunlar', pts: ['Umid, tinchlik', 'Tiriklik bayrami'] },
        },
      },
      {
        title: 'Obrazlar',
        emoji: '🌳',
        cards: [
          { e: '🌸', t: 'Olcha guli', d: 'Bahor, yangilanish, hayot nafisligi.' },
          { e: '☀️', t: 'Quyosh', d: 'Ona yuzi kabi issiq va mehrli.' },
          { e: '🍒', t: 'Mevali shox', d: 'Rizq va umid.' },
          { e: '👦', t: 'O‘g‘lonlar', d: 'Ona hayotining mevasi — eng shirin ne’mat.' },
        ],
        reveal: [{ q: '«Beliga tirgak bo‘lmoq» iborasi nimani bildiradi?', a: 'Suyanch bo‘lish: farzand keksa onaga yelkadosh bo‘lishi — sharqona tarbiya va farzandlik burchi.' }],
      },
      {
        title: 'Yashash — tansiq taom',
        audio: AD9_MEDIA.dorilomon,
        emoji: '🍯',
        text: 'Shoira yashashni tansiq taomga qiyoslaydi: unga qo‘l urgan sari ishtaha ochilaveradi.',
        mission: { t: 'Ona uchun', d: 'Onangizga bahor haqida 3 qatorlik nasriy murojaat yozing: «Onajon, dorilomon kunlar keldi...».', sec: 300 },
        note: 'Audioni sinfda birga tinglang va undagi tuyg‘uni bir-ikki so‘z bilan tasvirlang.',
      },
    ],
    pairs: [
      ['Dorilomon', 'tinch, osoyishta'],
      ['Behol', 'holsiz'],
      ['Tirgak', 'suyanch, tayanch'],
      ['Mahvash', 'oydek go‘zal'],
      ['Tansiq', 'noyob, mazali'],
      ['Rahim Ahmedov', '«Ona o‘ylari» rassomi'],
    ],
    quiz: [
      { q: 'She’r kimga murojaat?', options: ['onaga', 'otaga', 'do‘stga', 'yorga'], answer: 0 },
      { q: 'Ona ko‘zlariga nimani surtadi?', options: ['olcha gulini', 'tuproqni', 'suvni', 'atirgulni'], answer: 0 },
      { q: 'She’r qachon yozilgan?', options: ['1967-yilda', '1991-yilda', '2010-yilda', '1937-yilda'], answer: 0 },
      { q: '«Qorli kunlar» nimaning ramzi?', options: ['og‘ir o‘tmish', 'qish bayrami', 'boylik', 'bolalik'], answer: 0 },
      { q: 'O‘g‘lonlar nimaga o‘xshatiladi?', options: ['meva qadar shirinlik', 'tog‘', 'daryo', 'yulduz'], answer: 0 },
    ],
    sort: {
      categories: ['Iztirob', 'Umid'],
      items: [
        { text: 'so‘lg‘in lablar', cat: 0 }, { text: 'olcha guli', cat: 1 },
        { text: 'qorli kunlar', cat: 0 }, { text: 'tiriklik bayrami', cat: 1 },
        { text: 'dildagi g‘ash', cat: 0 }, { text: 'quchoq ochgan o‘g‘lonlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Takrorlanuvchi misra qanday ma’nolarga ega?', a: 'Tarixiy (urush va qatag‘on qurbonlari), ijtimoiy va shaxsiy (oiladagi yo‘qotish) ma’nolar.' },
      { q: 'Shoira onani nega davralarga chorlaydi?', a: 'O‘tmish g‘amidan chiqib, bugungi tinch hayotdan bahramand bo‘lishga undaydi.' },
    ],
    odd: [{ items: ['olcha', 'quyosh', 'mevali shox', 'kishan'], answer: 3, why: 'Kishan — Cho‘lpon she’ridan.' }],
    debate: [{ claim: 'O‘tmish og‘riqlarini unutish kerak.', pro: 'Bugungi kunga quvonish uchun.', con: 'Xotira qadrlash — «yetmaganlar»ga hurmat.' }],
    creative: [{ task: '«Bu kunlarga yetganlar bor...» misrasini bugungi kun bilan bog‘lab 2 gap yozing.', time: 120 }],
  },

  /* ===================== 59. Yo‘ldadirman. Xulosa ===================== */
  {
    id: 'ad9-halima-yolda',
    source: 'IV chorak • 59-dars • 211–212-betlar',
    title: 'Halima Xudoyberdiyeva. «Yo‘ldadirman». Xulosa-tahlil',
    short: 'Yozilmagan xat, o‘ttiz yillik intizorlik va shoira ijodi bo‘yicha xulosa',
    theme: { emoji: '✉️', grad: 'from-emerald-800 via-teal-500 to-amber-200', border: 'border-teal-200', tag: 'She’r • Intizorlik' },
    lesson: [
      {
        title: 'O‘ylab ko‘ring!',
        emoji: '⏳',
        text: 'Kutish va intizorlikni boshdan o‘tkazganmisiz? Kimnidir yoki nimanidir uzoq kutganingizda nimani his qildingiz?',
        note: 'She’rga rus shoiri Andrey Voznesenskiyning «Yigirma yil o‘tdi intizorlikda» satri epigraf qilib olingan.',
      },
      {
        title: '«Men» va «siz»',
        emoji: '👥',
        text: 'She’rni darslikdan (211-bet) o‘qing. Lirik qahramon yoriga o‘q kabi uchib borishga va’da beradi, ammo avval xat yuborishi kerak — u xatni esa hali yozmagan.',
        quote: { text: 'Siz kutasiz. Menam boraman', by: 'Halima Xudoyberdiyeva' },
        reveal: [
          { q: 'Nega xat hali yozilmagan?', a: 'Ko‘ngildagini so‘zga solish qiyin; qo‘rquv, ikkilanish, balki taqdir to‘siqlari.' },
          { q: '«Siz» deb murojaat qilish nimani ko‘rsatadi?', a: 'O‘zbekona hurmat, hayo va ehtirom — muhabbatda ham odob.' },
        ],
      },
      {
        title: 'Yillar o‘tadi...',
        emoji: '📅',
        steps: [
          { e: '1', t: 'Bir yil, o‘n yil', d: '«Bu ko‘pmi?» — hali umid kuchli.' },
          { e: '2', t: 'Yigirma, o‘ttiz yil', d: 'Ayriliq o‘tlog‘i o‘sib, g‘ovlab ketadi.' },
          { e: '3', t: 'Qirq yil', d: '«Ranjimangiz» — uzrxohlik, ammo hali yo‘lda.' },
        ],
        reveal: [{ q: 'Birinchi va so‘nggi xat haqidagi misralar farqi?', a: 'Avval «yozganimcha yo‘q» — ishonch bor; keyin «yozolganim yo‘q» — xavotir kuchaygan, ishonch so‘nayotgandek.' }],
      },
      {
        title: 'Ramzlar',
        emoji: '🗝️',
        reveal: [
          { q: '🏹 O‘q', a: 'Shiddatli intilish, sabrsizlik.' },
          { q: '✉️ Xat', a: 'Ko‘ngil so‘zi, aytilmagan e’tirof.' },
          { q: '🌿 G‘ovlagan o‘t', a: 'O‘tgan yillar, ayriliq dardi.' },
          { q: '🌲 O‘rmonzor', a: 'Yo‘ldagi to‘siqlar, chigal hayot.' },
          { q: '🔪 Chalg‘i', a: 'Ayriliqni «o‘rib» tashlash vositasi — umid quroli.' },
        ],
      },
      {
        title: 'Shoira ijodi: xulosa',
        emoji: '🧾',
        table: {
          head: ['She’r', 'Asosiy mavzu', 'Yetakchi tuyg‘u'],
          rows: [
            ['«Shunchaki»', 'hayot, sevgi, ijodga munosabat', 'qat’iyat, yonib yashash'],
            ['«Dorilomon kunlar keldi...»', 'ona, Vatan, o‘tmish va bugun', 'hasrat va umid'],
            ['«Yo‘ldadirman»', 'intizorlik, sadoqat', 'armon va umid'],
          ],
        },
        mission: { t: 'Yozilmagan xat', d: 'Lirik qahramon yozolmagan maktubni yozishga urinib ko‘ring (5–6 gap) — shoira kechinmalariga o‘z hissiyotlaringizni qo‘shing.', sec: 600 },
      },
    ],
    pairs: [
      ['Intizorlik', 'sabrsiz kutish'],
      ['Chalg‘i', 'o‘roq turidagi asbob'],
      ['G‘ovlamoq', 'quyuq o‘sib ketmoq'],
      ['Voznesenskiy', 'epigraf muallifi'],
      ['Epigraf', 'asar boshidagi ko‘chirma'],
      ['Alafzor', 'o‘tloq'],
    ],
    quiz: [
      { q: 'Lirik qahramon nimani hali yozmagan?', options: ['xatni', 'she’rni', 'kitobni', 'kundalikni'], answer: 0 },
      { q: 'Qahramon o‘zini nimaga o‘xshatadi?', options: ['o‘qqa', 'qushga', 'shamolga', 'daryoga'], answer: 0 },
      { q: 'Epigraf qaysi shoirdan?', options: ['Andrey Voznesenskiy', 'Pushkin', 'Lorka', 'Bax'], answer: 0 },
      { q: 'Lirik qahramon nimani charxlaydi?', options: ['chalg‘ini', 'qilichni', 'pichoqni', 'qalamni'], answer: 0 },
      { q: 'Yorga qanday murojaat qilinadi?', options: ['«siz»', '«sen»', 'ism bilan', 'murojaatsiz'], answer: 0 },
    ],
    sort: {
      categories: ['Umid', 'Armon'],
      items: [
        { text: 'borishga va’da', cat: 0 }, { text: 'yozilmagan xat', cat: 1 },
        { text: 'chalg‘i charxlash', cat: 0 }, { text: 'o‘tib ketgan yillar', cat: 1 },
        { text: 'birga bo‘lish orzusi', cat: 0 }, { text: 'g‘ovlagan o‘t', cat: 1 },
      ],
    },
    qa: [
      { q: '«Siz kutasiz. Menam boraman»ni «Men kutaman. Sizam kelasiz»ga almashtirsak?', a: 'Faollik yo‘qoladi: qahramon intiluvchidan kutuvchiga aylanadi, she’rdagi harakat va o‘zini ayblash ohangi so‘nadi.' },
      { q: 'Qaysi tuyg‘u ustun: umidmi, armonmi?', a: 'Ikkalasi qorishiq; «yo‘ldadirman» deyishning o‘zi umid hali so‘nmaganini ko‘rsatadi.' },
    ],
    odd: [{ items: ['xat', 'o‘q', 'chalg‘i', 'olcha guli'], answer: 3, why: 'Olcha guli — «Dorilomon kunlar keldi...»dan.' }],
    debate: [{ claim: 'Ko‘ngildagini aytishni kechiktirmaslik kerak.', pro: 'Yillar o‘tib ketadi — armon qoladi.', con: 'Ba’zan so‘z pishib yetilishi uchun vaqt kerak.' }],
    creative: [{ task: 'Halima Xudoyberdiyeva she’rlaridan birini yod oling.', time: 120 }],
  },

  /* ===================== 60. 4-BSB. Asar tahlili ===================== */
  {
    id: 'ad9-bsb-4',
    source: 'IV chorak • 60-dars • 4-BSB. Asar tahlili (50 ball)',
    title: '4-BSB. Asar tahlili',
    short: 'Shavkat Rahmon, Richard Bax yoki Halima Xudoyberdiyeva asarini reja asosida yozma tahlil qilish',
    theme: { emoji: '🔬', grad: 'from-violet-900 via-blue-700 to-teal-400', border: 'border-blue-200', tag: 'Summativ baholash • Tahlil' },
    lesson: [
      {
        title: 'Bugun siz — adabiyotshunos',
        emoji: '🔬',
        text: 'Vazifa: o‘rganilgan asarlardan birini tanlab, reja asosida yozma tahlil qilish.',
        cards: [
          { e: '🌗', t: 'Shavkat Rahmon', d: '«Tungi manzara», «Tong ochar ko‘zlarin...», «Jangda o‘lgan emas...»' },
          { e: '🕊️', t: 'Richard Bax', d: '«Oqchorloq Jonatan Livingston»' },
          { e: '🌸', t: 'Halima Xudoyberdiyeva', d: '«Shunchaki», «Dorilomon kunlar keldi...», «Yo‘ldadirman»' },
        ],
      },
      {
        title: 'Tahlil rejasi',
        emoji: '🧭',
        steps: [
          { e: '1', t: 'Kirish', d: 'Muallif, asar, janr, yaratilgan davr.' },
          { e: '2', t: 'Mavzu va g‘oya', d: 'Asar nima haqida? Muallif nima demoqchi?' },
          { e: '3', t: 'Obrazlar', d: 'Lirik qahramon yoki personajlar tavsifi.' },
          { e: '4', t: 'Badiiy vositalar', d: 'Ramz, o‘xshatish, jonlantirish, takror — matndan misollar bilan.' },
          { e: '5', t: 'Shaxsiy munosabat', d: 'Asar sizga nimani o‘rgatdi? Bugun bilan bog‘lang.' },
        ],
      },
      {
        title: 'Dalil formulasi',
        emoji: '🧪',
        rule: 'FIKR + MISOL (matndan) + IZOH = kuchli dalil',
        ruleLabel: 'Formula',
        reveal: [
          { q: '❌ Zaif javob', a: '«Bu she’r juda yaxshi, menga yoqdi.»' },
          { q: '✅ Kuchli javob', a: '«Shoira takror orqali qat’iyatni ta’kidlaydi: “shunchaki” so‘zi 11 marta qaytariladi va har safar qahramon yuzaki hayotni rad etadi.»' },
        ],
      },
      {
        title: 'Baholash mezoni (50 ball)',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Mavzu va g‘oyani to‘g‘ri aniqlash', '10'],
            ['Obrazlar tahlili', '10'],
            ['Badiiy vositalarni topish va izohlash', '10'],
            ['Dalillash (matndan misollar)', '10'],
            ['Shaxsiy munosabat, savodxonlik va tuzilma', '10'],
          ],
        },
      },
      {
        title: 'Boshladik!',
        emoji: '✍️',
        vs: {
          q: 'Qaysi asarni tanlaysiz?',
          a: { t: '📜 She’r', pts: ['Qisqa, ammo ramzlarga boy', 'Badiiy vositalar ko‘p'] },
          b: { t: '📖 Qissa', pts: ['Voqea va obrazlar ko‘p', 'G‘oyani ochish oson'] },
        },
        mission: { t: 'Yozma tahlil', d: 'Rejaga amal qilib, 1–1,5 sahifa tahlil yozing. Oxirida dalil formulasini tekshiring.', sec: 2400 },
      },
    ],
    pairs: [
      ['Mavzu', 'asar nima haqida'],
      ['G‘oya', 'muallifning asosiy fikri'],
      ['Ramz', 'yashirin ma’noli obraz'],
      ['Lirik qahramon', 'she’rdagi «men»'],
      ['Dalil', 'matndan olingan misol'],
      ['Xulosa', 'shaxsiy munosabat va yakun'],
    ],
    quiz: [
      { q: 'Tahlilning birinchi bandi:', options: ['kirish: muallif va asar', 'xulosa', 'badiiy vositalar', 'shaxsiy fikr'], answer: 0 },
      { q: 'Kuchli dalil formulasi:', options: ['fikr + misol + izoh', 'faqat fikr', 'faqat misol', 'savol'], answer: 0 },
      { q: 'G‘oya — bu:', options: ['muallifning asosiy fikri', 'asar hajmi', 'muallif ismi', 'nashr yili'], answer: 0 },
      { q: '«Jangda o‘lgan emas...» muallifi:', options: ['Shavkat Rahmon', 'Halima Xudoyberdiyeva', 'Cho‘lpon', 'Richard Bax'], answer: 0 },
      { q: '«Oqchorloq Jonatan Livingston» janri (tarjimada):', options: ['rivoyat-qissa', 'g‘azal', 'doston', 'drama'], answer: 0 },
    ],
    sort: {
      categories: ['Shavkat Rahmon', 'Halima Xudoyberdiyeva'],
      items: [
        { text: '«Tungi manzara»', cat: 0 }, { text: '«Shunchaki»', cat: 1 },
        { text: '«Jangda o‘lgan emas...»', cat: 0 }, { text: '«Yo‘ldadirman»', cat: 1 },
        { text: '«Tong ochar ko‘zlarin...»', cat: 0 }, { text: '«Dorilomon kunlar keldi...»', cat: 1 },
      ],
    },
    sequences: [{ title: 'Tahlil rejasi', items: ['Kirish', 'Mavzu va g‘oya', 'Obrazlar', 'Badiiy vositalar', 'Shaxsiy munosabat'] }],
    qa: [
      { q: 'Tahlil va qayta hikoya qilishning farqi?', a: 'Qayta hikoya — voqeani aytib berish; tahlil — nima uchun va qanday yozilganini tushuntirish.' },
      { q: 'Nega matndan misol shart?', a: 'Misolsiz fikr — taxmin; misol uni isbotlaydi.' },
    ],
    odd: [{ items: ['mavzu', 'g‘oya', 'obraz', 'muqova rangi'], answer: 3, why: 'Muqova rangi tahlil qilinmaydi.' }],
    debate: [{ claim: 'She’rni tahlil qilish uni «buzadi».', pro: 'Shoira aytganidek, she’r — sir, uni faqat his qilish kerak.', con: 'Tahlil she’rni chuqurroq his qilishga yordam beradi.' }],
    creative: [{ task: 'Tanlagan asaringizga bir jumlali «reklama» yozing.', time: 60 }],
  },
];

const ADABIYOT_9_P7 = [
  /* ===================== 61. Temir xotin — 1-sahna ===================== */
  {
    id: 'ad9-temir-1',
    source: 'IV chorak • 61-dars • 213–220-betlar',
    title: 'Sharof Boshbekov. «Temir xotin» dramasi (Birinchi sahna)',
    short: 'Jiddiy komediya: dramaturg, drama atamalari, bog‘langan Qo‘chqor va ketib qolgan Qumri',
    theme: { emoji: '🤖', grad: 'from-zinc-800 via-stone-600 to-orange-400', border: 'border-orange-200', tag: 'Drama • Jiddiy komediya' },
    lesson: [
      {
        title: 'Aktyordan dramaturgga',
        emoji: '🎭',
        facts: [
          { n: '1951', l: '4-yanvar, Samarqand, Bulung‘ur' },
          { n: '10 yil', l: 'Muqimiy teatrida aktyor' },
          { n: '20+', l: 'tilga tarjima qilingan «Temir xotin»' },
          { n: '2022', l: '26-yanvarda vafot etgan' },
        ],
        text: 'U aktyorlar boshqalar yozib bergan gaplarni gapirishini anglab, o‘zi ular uchun gap yoza boshlagan — shu tariqa dramaturg bo‘lgan. «Tikansiz tipratikanlar», «Tentak farishtalar», «Eshik qoqqan kim?», «Eski shahar gavroshlari» — uning asarlari. «Masxaraboz» filmi — ilk rejissyorlik ishi.',
      },
      {
        title: '«Temir xotin» tarixi',
        emoji: '📜',
        steps: [
          { e: '✍️', t: '1989', d: 'Besh pardali «jiddiy komediya» yozildi, ilk bor Samarqand teatrida sahnalashtirildi.' },
          { e: '🎬', t: '1990', d: 'Asar asosida badiiy film suratga olindi.' },
          { e: '🌍', t: 'Xorijda', d: '20 dan ortiq tilga tarjima qilindi, chet el teatrlarida qo‘yildi.' },
          { e: '🎞️', t: '2023', d: 'Qozoq kinoijodkorlari «Yap-yangi Alomatxon» kover-versiyasini suratga oldi.' },
        ],
        quote: { text: 'Haqiqat achchiq, hazil-mutoyiba shirin', by: 'Sharof Boshbekov' },
        reveal: [{ q: 'Muallif asar g‘oyasini qayerdan olgan?', a: 'Bolalikdagi achchiq xotiralardan: paxta tashvishi hayot-mamot masalasidan muhim bo‘lgan, ayollar daladan chiqmagan davr.' }],
      },
      {
        title: 'Drama lug‘ati',
        emoji: '📚',
        cards: [
          { e: '🎪', t: 'Parda', d: 'Voqea bosqichi; asarlar odatda 3–5 pardali.' },
          { e: '🎬', t: 'Sahna', d: 'Parda ichidagi kichik bo‘lim; personaj kirishi yoki muhit o‘zgarishi bilan farqlanadi.' },
          { e: '💬', t: 'Dialog va monolog', d: 'Voqealar shu orqali rivojlanadi; monolog — ovoz chiqarib o‘ylash.' },
          { e: '📝', t: 'Remarka', d: 'Qavs ichidagi muallif izohi; sahnada harakat bilan ijro etiladi.' },
        ],
      },
      {
        title: 'Ishtirok etuvchilar',
        emoji: '👥',
        cards: [
          { e: '🚜', t: 'Qo‘chqor', d: 'Traktorchi, oila boshlig‘i.' },
          { e: '🤖', t: '«Alomat»', d: 'Robot.' },
          { e: '🔬', t: 'Olimjon', d: 'Yosh olim.' },
          { e: '👩', t: 'Qumri', d: 'Qo‘chqorning xotini.' },
          { e: '🧕', t: 'Sharofat, Saltanat', d: 'Qo‘shni ayollar.' },
          { e: '📿', t: 'Suvon', d: 'Mulla.' },
        ],
      },
      {
        title: 'Ekspozitsiya: hovli',
        emoji: '🏚️',
        text: 'Kamtarona hovlida har bir buyumda nimadir yetishmaydi: romlar yarim bo‘yalgan, karavotning bir oyog‘i o‘rnida g‘isht, choynak jo‘mragiga tunuka kiygizilgan. Qo‘chqor ayvon ustuniga arqon bilan bog‘lab qo‘yilgan.',
        reveal: [
          { q: '«Har bir buyumda nimadir yetishmasligi» nimani bildiradi?', a: 'Oilaning qashshoqligini va butun hayotning «chala»ligini — ezgu narsalar yetishmasligini.' },
          { q: 'Qumri nega yoshidan ancha katta ko‘rinadi?', a: 'Og‘ir mehnat, ro‘zg‘or tashvishi va erining sho‘xliklari uni erta qaritgan.' },
          { q: 'Nega Qo‘chqorni bog‘lab qo‘yishgan?', a: 'Kechqurun ichib, janjal ko‘targani uchun qishloq ahli tinchitib qo‘ygan.' },
        ],
      },
      {
        title: 'Rollarni o‘qiymiz',
        emoji: '🎤',
        steps: [
          { e: '🤫', t: 'Ichingizda o‘qing', d: 'Rolingizdagi so‘zlarni bir sidra ko‘zdan kechiring.' },
          { e: '🙅', t: 'Remarkani o‘qimang', d: 'Uni harakat bilan ko‘rsating.' },
          { e: '🎭', t: 'Obrazga kiring', d: 'Yosh, ovoz, nutq va xatti-harakatga moslashing.' },
        ],
        mission: { t: 'Rolli o‘qish', d: 'Baraban orqali Qo‘chqor, Qumri, Turobjon, Sharofat va Olimjon rollarini taqsimlang. Sinf ijroni baholaydi va tavsiya beradi.', sec: 900 },
      },
    ],
    pairs: [
      ['Sharof Boshbekov', 'dramaturg'],
      ['Qo‘chqor', 'traktorchi'],
      ['Qumri', 'Qo‘chqorning xotini'],
      ['Olimjon', 'yosh olim'],
      ['Remarka', 'qavs ichidagi izoh'],
      ['Parda', 'voqea bosqichi'],
      ['Ekspozitsiya', 'boshlang‘ich ma’lumot'],
    ],
    quiz: [
      { q: '«Temir xotin» qachon yozilgan?', options: ['1989', '1950', '2001', '1975'], answer: 0 },
      { q: 'Muallif asar janrini qanday belgilagan?', options: ['jiddiy komediya', 'tragediya', 'doston', 'roman'], answer: 0 },
      { q: 'Drama boshida Qo‘chqor qanday holatda?', options: ['ustunga bog‘langan', 'traktorda', 'dalada', 'shaharda'], answer: 0 },
      { q: 'Qumri qayerga ketadi?', options: ['onasinikiga', 'shaharga', 'dalaga', 'qo‘shninikiga'], answer: 0 },
      { q: 'Remarka matnda qanday beriladi?', options: ['qavs ichida', 'qo‘shtirnoqda', 'katta harflarda', 'izohda'], answer: 0 },
      { q: 'Sharof Boshbekov avval kim bo‘lib ishlagan?', options: ['aktyor', 'shifokor', 'o‘qituvchi', 'muhandis'], answer: 0 },
    ],
    sort: {
      categories: ['Drama atamasi', 'Personaj'],
      items: [
        { text: 'remarka', cat: 0 }, { text: 'Qumri', cat: 1 },
        { text: 'parda', cat: 0 }, { text: 'Olimjon', cat: 1 },
        { text: 'monolog', cat: 0 }, { text: 'Turobjon', cat: 1 },
        { text: 'sahna', cat: 0 }, { text: 'Sharofat', cat: 1 },
      ],
    },
    sequences: [{ title: '1-sahna boshlanishi', items: ['Qo‘chqor ustunga bog‘langan holda uyg‘onadi', 'Qumri kechagi voqeani aytib beradi', 'Qumri bolalarini olib onasinikiga ketadi', 'Qo‘chqor qo‘shni Bozortoyni chaqiradi', 'Olimjon quti bilan keladi va uni yechadi'] }],
    qa: [
      { q: 'Qo‘chqorning «progress» haqidagi javobi nega kuldiradi?', a: 'Tezakni solyarka bilan yoqishni taraqqiyot deb biladi — kulgi ortida qishloq qashshoqligining achchiq haqiqati bor.' },
      { q: 'Qo‘chqorning o‘g‘li bilan suhbatida otaga xos qanday xislat bor?', a: 'Bolasi oldida xijolat chekadi, hazil bilan holatini yashirishga urinadi — farzandiga mehri bor.' },
    ],
    odd: [{ items: ['parda', 'sahna', 'remarka', 'radif'], answer: 3, why: 'Radif — she’r atamasi.' }],
    debate: [{ claim: 'Qumri ketib to‘g‘ri qildi.', pro: 'O‘n olti yillik sabrning chegarasi bor.', con: 'Oilani tashlab ketish muammoni hal qilmaydi.' }],
    creative: [{ task: 'Qo‘chqorni bog‘lagan qishloq ahli suhbatini 4 replika va remarkalar bilan yozing.', time: 300 }],
  },

  /* ===================== 62. 1-sahna davomi ===================== */
  {
    id: 'ad9-temir-2',
    source: 'IV chorak • 62-dars • 221–229-betlar',
    title: '«Temir xotin» dramasi (Birinchi sahna davomi)',
    short: 'Olimjonning robot-ayoli, «Alomat-1»ning mikrosxemalari va Qo‘chqorning «nikoh» rejasi',
    theme: { emoji: '🔌', grad: 'from-cyan-800 via-sky-500 to-fuchsia-400', border: 'border-cyan-200', tag: 'Drama • Tugun' },
    lesson: [
      {
        title: 'Olimjonning orzusi',
        emoji: '💡',
        text: 'Olimjon yetti yil davomida paxta teradigan elektron robot ustida ishlagan. Robot ayol qiyofasida: ko‘radi, eshitadi, gapiradi; mikrosxemaga qarab hazilkash yoki nozik bo‘ladi.',
        reveal: [
          { q: 'Nega robot aynan ayol shaklida?', a: 'Olimjon xotin-qizlarni og‘ir qo‘l mehnatidan xalos qilishni va dalada kulgu jaranglab turishini orzu qiladi.' },
          { q: 'Robotning «afzalliklari» qanday?', a: 'Oylik so‘ramaydi, charchamaydi, issiq-sovuq demaydi, buyruqni so‘zsiz bajaradi.' },
        ],
      },
      {
        title: '«Biz ham ishlayveramiz»',
        emoji: '🌾',
        text: 'Olimjon robot buyruq bilan har qanday ishini tashlab dalaga chiqishini maqtaydi. Qo‘chqor esa xotirjam javob beradi: odamlar ham shunday — bolalar o‘qishni, onalar emizikli bolasini tashlab dalaga chiqadi.',
        reveal: [
          { q: 'Bu suhbat zamirida qanday haqiqat bor?', a: 'O‘sha davrda odamlarning o‘zi ham «robotga» aylantirilgan edi: haqsiz, so‘zsiz, cheksiz mehnat.' },
          { q: 'Qo‘chqorning «Haa...» deyishi nimani anglatadi?', a: 'Olimjon «Siz odamsiz!» deganida u odam bilan robot o‘rtasidagi farq aslida qanchalik kichikligini achchiq his qiladi.' },
        ],
      },
      {
        title: '«Alomat-1»',
        emoji: '🤖',
        text: 'Qutidan qo‘g‘irchoqdek go‘zal qiz chiqadi. Qo‘chqorning «Alomat!» degan hayrat so‘zi robotga nom bo‘ladi.',
        cards: [
          { e: '📞', t: 'Kotiba sxemasi', d: 'G‘iybatli telefon suhbati.' },
          { e: '📊', t: 'Ma’ruza sxemasi', d: 'Suv resurslari haqida rasmiy gaplar.' },
          { e: '🎵', t: 'Qo‘shiq sxemasi', d: 'Radiodan yozilgan ashula.' },
          { e: '😡', t: 'Janjal sxemasi', d: 'Qarg‘ish va so‘kish.' },
          { e: '🙂', t: 'Odob sxemasi', d: '«Assalomu alaykum» — va savollar.' },
        ],
      },
      {
        title: 'Hech kim eshitmaydi',
        emoji: '🗣️',
        text: 'Qo‘chqor Alomatga butun dardini to‘kib soladi. So‘ng ma’lum bo‘ladiki, robot o‘chib qolgan ekan.',
        quote: { text: 'Butun o‘zbekning dardini dasturxon qilib o‘tiribman!', by: 'Sharof Boshbekov' },
        reveal: [{ q: 'Bu lahza nega ham kulgili, ham achchiq?', a: 'Oddiy odamning dardini hech kim tinglamaydi — tinglagani ham «temir» chiqadi. Kulgi ortida yolg‘izlik bor.' }],
      },
      {
        title: 'Qo‘chqorning «rejasi»',
        emoji: '💍',
        steps: [
          { e: '🥺', t: 'Iltimos', d: 'Olimjondan Alomatni uyda qoldirishni so‘raydi.' },
          { e: '💬', t: 'Haqiqiy istak', d: 'Uy ishi emas — «yaxshi borib keling» degan bir og‘iz iliq so‘z.' },
          { e: '📿', t: 'Nikoh', d: 'Qishloq gap-so‘zidan qo‘rqib, mulla chaqirmoqchi.' },
          { e: '😤', t: 'Olimjon', d: '«Bu mashina-ku!» deb jahl bilan chiqib ketadi.' },
        ],
        reveal: [{ q: 'Qo‘chqor aslida nimaga muhtoj?', a: 'Iliq so‘zga, e’tiborga — u «yaxshi gapning gadosi». Ammo uni Qumridan emas, temirdan izlaydi.' }],
      },
      {
        title: 'Baxt jadvali',
        emoji: '⚖️',
        table: {
          head: ['Qo‘chqor uchun «baxt»', 'Men uchun «baxt»', 'Izoh'],
          rows: [
            ['«Hurmat taxtasi»dagi surat', '…', '…'],
            ['ikki marta Toshkentga borish', '…', '…'],
            ['gap qaytarmaydigan xotin', '…', '…'],
          ],
        },
        mission: { t: 'Taqqoslang', d: 'Jadvalni to‘ldiring va Qo‘chqor bilan sizning «baxt»ingiz farqini izohlang.', sec: 420 },
      },
    ],
    pairs: [
      ['Alomat', 'robot ayol'],
      ['Mikrosxema', 'robot xarakterini belgilovchi plastinka'],
      ['Progress', 'taraqqiyot'],
      ['Yetti yil', 'Olimjonning robot ustidagi mehnati'],
      ['Turmush darajasi', 'hayot sifati'],
      ['Tugun', 'voqealar boshlanadigan nuqta'],
    ],
    quiz: [
      { q: 'Olimjon necha yil robot ustida ishlagan?', options: ['yetti', 'ikki', 'o‘n', 'bir'], answer: 0 },
      { q: 'Robotga nomni kim beradi?', options: ['Qo‘chqor', 'Olimjon', 'Qumri', 'Suvon'], answer: 0 },
      { q: 'Robot nima uchun yaratilgan?', options: ['paxta terish uchun', 'uy ishlari uchun', 'o‘qitish uchun', 'qo‘shiq aytish uchun'], answer: 0 },
      { q: 'Qo‘chqor nega Olimjon gaplarini to‘liq aytolmaydi?', options: ['atamalarni bilmaydi', 'kar', 'qo‘rqadi', 'charchagan'], answer: 0 },
      { q: 'Qo‘chqor Alomatdan aslida nima kutadi?', options: ['iliq so‘z', 'pul', 'paxta terish', 'traktor haydash'], answer: 0 },
    ],
    sort: {
      categories: ['Turmush darajasi yuqori', 'Turmush darajasi past'],
      items: [
        { text: 'bolalar o‘qishda', cat: 0 }, { text: 'tezak yoqiladi', cat: 1 },
        { text: 'mehnatga munosib haq', cat: 0 }, { text: 'ayollar daladan chiqmaydi', cat: 1 },
        { text: 'dam olish va bayram', cat: 0 }, { text: 'singan buyumlar', cat: 1 },
      ],
    },
    qa: [
      { q: 'Qo‘chqor nega ilmiy atamalarni yarim aytadi?', a: 'Muallif qishloq odami va ziyoli orasidagi jarlikni, ilm hayotdan uzilib qolganini kulgili tarzda ko‘rsatadi.' },
      { q: 'Qo‘chqor va Alomat dialogi Qo‘chqorning qaysi xususiyatlarini ochadi?', a: 'Birinchidan, maqtanchoqlik; ikkinchidan, yolg‘izlik va mehrga tashnalik; uchinchidan, soddalik.' },
    ],
    odd: [{ items: ['mikrosxema', 'blok', 'plastik', 'ketmon'], answer: 3, why: 'Ketmon — robot qismi emas.' }],
    debate: [{ claim: 'Olimjon odamlarga yaxshilik qilmoqchi.', pro: 'Ayollarni og‘ir mehnatdan qutqarmoqchi.', con: 'U ham «so‘zsiz bajaruvchi» qul yaratyapti — muammoning ildizini ko‘rmaydi.' }],
    creative: [{ task: 'Alomat uchun yangi mikrosxema o‘ylab toping: u nima deydi? 2 replika yozing.', time: 120 }],
  },

  /* ===================== 63. 2-sahna ===================== */
  {
    id: 'ad9-temir-3',
    source: 'IV chorak • 63-dars • 229–232-betlar',
    title: '«Temir xotin» dramasi (Ikkinchi sahna)',
    short: 'Mulla Suvon, kulgili «nikoh», raqsga tushgan robot va xavfli qizil mikrosxema',
    theme: { emoji: '💃', grad: 'from-purple-900 via-fuchsia-600 to-yellow-300', border: 'border-fuchsia-200', tag: 'Drama • Kulgi va xavotir' },
    lesson: [
      {
        title: 'Dasturxon atrofida',
        emoji: '🫖',
        text: 'Bir necha soat o‘tib, Qo‘chqor mulla Suvonni chaqirib, kamtarona dasturxon yozgan. Alomat milliy libosda chiqib, odob bilan salom beradi.',
        reveal: [{ q: 'Suvonning «xotinni yangilash niyatida ekansiz-da» gapi nimani ko‘rsatadi?', a: 'Ayolga buyumdek qarash — Qo‘chqorning o‘zi ham bundan ranjiydi: «xotin mashina pokrishkasimi?»' }],
      },
      {
        title: '«Nikoh» sahnasi',
        emoji: '📿',
        steps: [
          { e: '❓', t: 'Ota ismi', d: 'Qo‘chqor dovdirab, oxiri «Olimjon» deydi.' },
          { e: '🙊', t: 'Uch savol', d: 'Alomat bir nuqtaga tikilib jim o‘tiradi.' },
          { e: '🔧', t: 'Sxema almashtirish', d: 'Qo‘chqor duch kelgan mikrosxemani o‘rnatadi.' },
          { e: '📢', t: 'Ma’ruza', d: 'Robot paxta haqida tantanavor nutq so‘zlaydi.' },
          { e: '💃', t: 'Raqs', d: 'Alomat raqsga tushib, hammani uchirib yuboradi; Suvon qochadi.' },
        ],
        reveal: [{ q: 'Bu sahna nega kulgili, ammo achinarli?', a: 'Inson temirga «uylanmoqchi» — bu Qo‘chqorning ma’naviy yolg‘izligi va chorasizligining cho‘qqisi.' }],
      },
      {
        title: 'Kim javobgar?',
        emoji: '⚖️',
        text: 'Olimjon jahl bilan qaytib, Alomatni arang o‘chiradi: robot odam o‘ldirib qo‘yishi mumkin edi!',
        reveal: [{ q: 'Olimjon nega «men qamalaman» deydi?', a: 'Traktor odam bossa, traktor emas, haydovchi javob beradi — robot uchun ham uni yaratgan va boshqargan inson javobgar.' }],
      },
      {
        title: 'Qizil mikrosxema — UES',
        emoji: '🔴',
        text: 'Universal elektron sxema robotga o‘ylash va har narsaning mohiyatini anglash qobiliyatini beradi. Olimjon undan qo‘rqadi.',
        quote: { text: 'Robot robotligini qilishi kerak', by: 'Sharof Boshbekov' },
        vs: {
          q: 'Robot o‘ylasa nima bo‘ladi?',
          a: { t: '😨 Olimjon qo‘rquvi', pts: ['Robotlar o‘z ahvolidan norozi bo‘ladi', 'Boshqarib bo‘lmay qoladi'] },
          b: { t: '🤔 Yashirin ma’no', pts: ['Odamlar ham o‘ylasa — ko‘zi ochiladi', 'Shuning uchun ularni «o‘ylatmaslik»ka harakat qilishgan'] },
        },
      },
      {
        title: 'Robot va inson',
        emoji: '🪞',
        reveal: [
          { q: '«Kallasi ishlamasin, qo‘l-oyog‘i ishlasin» — bu kimlar haqida?', a: 'Majoziy ma’noda — o‘z fikriga ega bo‘lmasligi talab qilingan mehnatkash xalq haqida.' },
          { q: 'Bugungi kunda bu savol qanday yangraydi?', a: 'Sun’iy intellekt davrida texnologiya va inson irodasi, erkinligi munosabati yana dolzarb.' },
        ],
        mission: { t: 'Munozara', d: '«Texnologiyalar davrida inson o‘zligini qanday asraydi?» — har jamoa 2 ta dalil tayyorlasin.', sec: 420 },
      },
    ],
    pairs: [
      ['Suvon', 'mulla'],
      ['UES', 'universal elektron sxema'],
      ['Eksperiment', 'tajriba, sinov'],
      ['Mexanik javob', 'o‘ylamay, avtomat javob'],
      ['Tanmahramlik', 'nikoh, turmush'],
      ['Komissiya', 'sinovni tekshiruvchilar'],
    ],
    quiz: [
      { q: 'Qo‘chqor nikohga kimni chaqiradi?', options: ['mulla Suvonni', 'Olimjonni', 'Bozortoyni', 'Muhiddin akani'], answer: 0 },
      { q: 'Qo‘chqor Alomatning otasini kim deb aytadi?', options: ['Olimjon', 'Bozortoy', 'Safar', 'Abdusattor'], answer: 0 },
      { q: 'Nikoh paytida Alomat nima qiladi?', options: ['jim o‘tiradi', '«roziman» deydi', 'yig‘laydi', 'qochadi'], answer: 0 },
      { q: 'Qizil mikrosxema robotga nima beradi?', options: ['o‘ylash qobiliyatini', 'kuch', 'ovoz', 'tezlik'], answer: 0 },
      { q: 'Terim qachon boshlanadi?', options: ['ertaga', 'bir oydan keyin', 'bahorda', 'kecha'], answer: 0 },
    ],
    sort: {
      categories: ['Kulgili', 'Jiddiy'],
      items: [
        { text: 'otasining ismini «Olimjon» deyish', cat: 0 }, { text: 'robot odam o‘ldirishi mumkin', cat: 1 },
        { text: 'mulla qochib ketadi', cat: 0 }, { text: 'robot o‘ylasa boshqarib bo‘lmaydi', cat: 1 },
        { text: 'robot paxta ma’ruzasini o‘qiydi', cat: 0 }, { text: 'kallasi ishlamasin', cat: 1 },
      ],
    },
    sequences: [{ title: '2-sahna voqealari', items: ['Suvon dasturxonga keladi', 'Alomat odob bilan salom beradi', 'Nikoh savollariga robot jim', 'Noto‘g‘ri sxemalar: ma’ruza, qo‘shiq, raqs', 'Olimjon robotni o‘chiradi', 'Qizil UES haqida suhbat'] }],
    qa: [
      { q: 'Olimjonning qo‘rquvini muallif qo‘rquvi deyish mumkinmi?', a: 'Muallif aksincha, odamlarning «o‘ylamaslik»ka majburlanganini tanqid qiladi; Olimjon qo‘rquvi — tizimning qo‘rquvi.' },
      { q: '«Ko‘pga kelgan to‘y» iborasi Qo‘chqor haqida nima deydi?', a: 'U hamma kabi yashashga ko‘nikkan, o‘z taqdiri uchun kurashmaydi.' },
    ],
    odd: [{ items: ['Suvon', 'Alomat', 'Olimjon', 'Bill'], answer: 3, why: 'Bill — Jek London hikoyasidan.' }],
    debate: [{ claim: 'Fikrlaydigan robot yaratish kerak.', pro: 'Aqlli mashina insonga ko‘proq yordam beradi.', con: 'Nazoratdan chiqishi va inson erkiga xavf solishi mumkin.' }],
    creative: [{ task: 'Mulla Suvon uyiga borib bu voqeani qanday hikoya qiladi? 3 gap yozing.', time: 120 }],
  },

  /* ===================== 64. 4-sahna ===================== */
  {
    id: 'ad9-temir-4',
    source: 'IV chorak • 64-dars • 233–236-betlar',
    title: '«Temir xotin» dramasi (To‘rtinchi sahna)',
    short: 'Muzdek qo‘llar, kvars ko‘zlar, gipnoz va «toshga aylangan yaralar»',
    theme: { emoji: '💧', grad: 'from-slate-900 via-blue-800 to-zinc-400', border: 'border-blue-200', tag: 'Drama • Kulminatsiya' },
    lesson: [
      {
        title: 'Qaynoq suvdagi qo‘llar',
        emoji: '🫗',
        text: 'Ikki kun o‘tgan. Qo‘chqor Alomatning muzdek qo‘llarini qaynoq suvga botiradi, so‘ng ehtiyotkorlik bilan qizil mikrosxemani o‘rnatadi. Endi robot o‘ylay oladi.',
        reveal: [
          { q: 'Nega Qo‘chqor robotning qo‘lini isitadi?', a: 'Unga odam iliqligi yetishmaydi; temirdan Qumrining mehrini qidiradi.' },
          { q: 'Qumrining qo‘llari qanday edi?', a: 'Qadoq bosgan, ko‘sak tilgan, yorilgan — lekin «nimasidir bor edi»: mehr, hayot.' },
        ],
      },
      {
        title: 'Qumri va Alomat',
        emoji: '⚖️',
        vs: {
          q: 'Qo‘chqor nimani anglaydi?',
          a: { t: '👩 Qumri', pts: ['Qadoq qo‘llar, ammo iliq', 'Jim o‘tirib ham tushunishardi', 'Uni ovozidan tanirdi'] },
          b: { t: '🤖 Alomat', pts: ['Muzdek qo‘l, kvars ko‘z', 'Quvonchga sherik bo‘lmaydi', 'Yig‘lay olmaydi'] },
        },
        reveal: [{ q: 'Qo‘chqor Alomatni kimga o‘xshatadi?', a: 'Na dardga, na quvonchga sherik bo‘lmaydigan rahbarlarga.' }],
      },
      {
        title: 'Gipnoz',
        emoji: '🌀',
        text: 'Qo‘chqor hech qachon yig‘lamaganini aytadi. Alomat uni «gipnoz» qiladi — lekin aytgan gaplarining hammasi haqiqat: tinimsiz mehnat, qadrsizlik, poygakdagi o‘rin, umr o‘tib ketayotgani.',
        quote: { text: 'Yaralar toshga aylangan — og‘riq sezmaydi', by: 'Sharof Boshbekov' },
        reveal: [
          { q: 'Muallif nega og‘riqlarni «toshga aylangan yara» deydi?', a: 'Inson azobga shunchalik ko‘nikkanki, endi uni sezmaydi, norozilikdan ham qo‘rqadi.' },
          { q: 'Nega haqiqatni aynan robot aytadi?', a: 'Odamlar aytishga jur’at qilolmaydi; o‘ylash qobiliyatini olgan «temir» hammadan ko‘ra ko‘proq inson bo‘lib chiqadi.' },
        ],
      },
      {
        title: 'Yig‘i va qo‘shiq',
        emoji: '😢',
        steps: [
          { e: '😭', t: 'Qo‘chqor yig‘laydi', d: 'Qizil sxemani olib, ko‘chaga otib yuboradi.' },
          { e: '🗣️', t: '«Bozortoy!»', d: 'Do‘stini chaqiradi — u yana bozorga ketgan.' },
          { e: '🎵', t: '«Davron suraylik»', d: 'Robot shodiyona qo‘shiqni to‘xtovsiz aytadi.' },
          { e: '🌫️', t: 'Parda', d: 'Qo‘chqorning yig‘isi qo‘shiq bilan qo‘shilib ketadi.' },
        ],
        reveal: [{ q: 'Yig‘i va shodiyona qo‘shiqning qo‘shilishi nimani bildiradi?', a: 'Rasmiy «baxtli hayot» shiorlari va xalqning haqiqiy dardi o‘rtasidagi ziddiyatni — bu asarning eng achchiq kinoyasi.' }],
      },
      {
        title: 'Konflikt turlari',
        emoji: '🧩',
        table: {
          head: ['Konflikt', 'Asardan misol'],
          rows: [
            ['Ichki (qahramonning o‘zi bilan)', 'Qo‘chqor norozilikni sezadi, lekin tan olmaydi'],
            ['Tashqi (inson — inson)', 'Qo‘chqor va Qumri, Qo‘chqor va Olimjon'],
            ['Tashqi (inson — tizim)', 'paxta majburiyati, qadrsizlik'],
            ['Kulminatsiya', '…o‘zingiz aniqlang va asoslang'],
          ],
        },
        mission: { t: 'Kulminatsiya', d: 'Asardagi qaysi nuqta kulminatsiya? Jamoangiz bilan dalil keltiring.', sec: 300 },
      },
    ],
    pairs: [
      ['Kvars', 'Alomat ko‘zlari yasalgan modda'],
      ['Gipnoz', 'Alomatning usuli'],
      ['Bozortoy', 'hech ko‘rinmaydigan qo‘shni do‘st'],
      ['Kulminatsiya', 'eng keskin nuqta'],
      ['Ichki konflikt', 'qahramonning o‘zi bilan kurashi'],
      ['Poygak', 'davraning eng quyi o‘rni'],
    ],
    quiz: [
      { q: 'Qo‘chqor Alomatning qo‘llarini nimaga botiradi?', options: ['qaynoq suvga', 'muzga', 'loyga', 'sutga'], answer: 0 },
      { q: 'Alomatning ko‘zlari nimadan yasalgan?', options: ['kvarsdan', 'shishadan', 'temirdan', 'plastikdan'], answer: 0 },
      { q: 'Alomat Qo‘chqorni qanday yig‘latadi?', options: ['gipnoz bilan', 'urib', 'qo‘rqitib', 'qo‘shiq aytib'], answer: 0 },
      { q: 'Qo‘chqor qizil mikrosxemani nima qiladi?', options: ['ko‘chaga otadi', 'yashiradi', 'Olimjonga beradi', 'buzadi'], answer: 0 },
      { q: 'Sahna qanday tugaydi?', options: ['yig‘i qo‘shiq bilan qo‘shiladi', 'to‘y bilan', 'Qumri qaytadi', 'robot ketadi'], answer: 0 },
    ],
    sort: {
      categories: ['Qumri', 'Alomat'],
      items: [
        { text: 'qadoq bosgan iliq qo‘llar', cat: 0 }, { text: 'muzdek qo‘llar', cat: 1 },
        { text: 'jim o‘tirib ham tushunish', cat: 0 }, { text: 'kvars ko‘zlar', cat: 1 },
        { text: 'traktor ovozidan tanish', cat: 0 }, { text: 'yig‘lay olmaslik', cat: 1 },
      ],
    },
    sequences: [{ title: '4-sahna voqealari', items: ['Qo‘llarni qaynoq suvga botiradi', 'Qizil sxemani o‘rnatadi', 'Qumrini sog‘inib eslaydi', 'Alomat gipnoz qiladi', 'Qo‘chqor yig‘lab yuboradi', 'Robot «Davron suraylik»ni aytadi'] }],
    qa: [
      { q: 'Qo‘chqorning yig‘lashi sizda hamdardlik uyg‘otdimi?', a: 'Erkin javob — u kulgili ko‘ringan qahramon ichidagi chuqur dardni ochadi.' },
      { q: 'Nega Bozortoy sahnada hech ko‘rinmaydi?', a: 'Qo‘chqorning yolg‘izligini ta’kidlash uchun: «eng yaqin do‘st» ham kerak paytda yo‘q.' },
    ],
    odd: [{ items: ['gipnoz', 'kvars', 'mikrosxema', 'qadoq qo‘l'], answer: 3, why: 'Qadoq qo‘l — Qumriga xos, qolganlari robotga.' }],
    debate: [{ claim: 'Haqiqiy «temir xotin» — Qumri.', pro: 'U uyni ham, dalani ham ko‘tardi, hammasiga chidadi.', con: 'Yo‘q — temir bo‘lib qolgan butun bir xalq, uning ichidagi «toshga aylangan yaralar».' }],
    creative: [{ task: 'Qo‘chqor Qumriga qanday maktub yozardi? 3–4 gap.', time: 180 }],
  },

  /* ===================== 65. Imtihon olamiz ===================== */
  {
    id: 'ad9-temir-imtihon',
    source: 'IV chorak • 65-dars • 237–238-betlar',
    title: '«Temir xotin» bo‘yicha topshiriq. «Imtihon olamiz»',
    short: '12 ta bilet: tasodifiy tanlov, 2 daqiqa tayyorgarlik va hakamlar hay’ati',
    theme: { emoji: '🎫', grad: 'from-amber-700 via-yellow-500 to-lime-300', border: 'border-yellow-200', tag: 'Og‘zaki imtihon • Bahs' },
    lesson: [
      {
        title: 'Imtihon qoidalari',
        emoji: '📋',
        steps: [
          { e: '🎡', t: 'Bilet tanlash', d: 'Baraban orqali yashirin, tasodifiy tanlov.' },
          { e: '⏱️', t: '2 daqiqa', d: 'Tayyorlanish vaqti.' },
          { e: '🎤', t: 'Javob', d: 'Hammaning oldida, dalil bilan.' },
          { e: '➕', t: 'Qo‘shimcha', d: 'Sinfdoshlar boshqa biletlarga ham qo‘shimcha javob bera oladi.' },
        ],
        note: 'Ustoz hakamlar hay’atiga eng faol bir o‘quvchini va bir hamkasbini taklif qilishi mumkin.',
      },
      {
        title: '1–4-biletlar',
        emoji: '🎫',
        reveal: [
          { q: '1-bilet', a: '«Nikoh» sahnasi Qo‘chqorning qanday xarakterini ochadi? Vaziyat kulgilimi yoki...?' },
          { q: '2-bilet', a: 'Texnologiyalar davrida inson o‘zligini, irodasini, qadriyatlarini qanday himoya qiladi? Olimjon qo‘rquvi — muallif qo‘rquvimi?' },
          { q: '3-bilet', a: 'Bozortoy doim bozorga ketgan bo‘ladi, muallif ularni hech uchrashtirmaydi. Nega?' },
          { q: '4-bilet', a: 'Qo‘chqor Alomatni Qumriga solishtirganda uning ruhiyati qanday? Sizda qanday fikr uyg‘ondi?' },
        ],
      },
      {
        title: '5–8-biletlar',
        emoji: '🎫',
        reveal: [
          { q: '5-bilet', a: 'Qo‘chqorning yig‘lashi hamdardlik uyg‘otdimi? Nega og‘riqlar «toshga aylangan yara» deyiladi?' },
          { q: '6-bilet', a: '«Davron suraylik» ashulasi nega dramatik vaziyatlarga bot-bot kiritiladi?' },
          { q: '7-bilet', a: 'Qaysi nuqta kulminatsiya? Dalil keltiring.' },
          { q: '8-bilet', a: 'Ichki va tashqi konflikt qayerlarda? Qaysi biri yorqinroq?' },
        ],
      },
      {
        title: '9–12-biletlar',
        emoji: '🎫',
        reveal: [
          { q: '9-bilet', a: 'Bir oila hayoti orqali butun xalq turmushi ko‘rsatilganmi? Aslida «temir xotin» kim?' },
          { q: '10-bilet', a: 'Nega syujetga ziyoli va qishloq odami dunyoqarashi asos qilingan? Olimjon va Qo‘chqorni qiyoslang.' },
          { q: '11-bilet', a: 'Nega gapga chechan qilib ziyoli emas, oddiy traktorchi tasvirlangan?' },
          { q: '12-bilet', a: 'Asarning nimasi «jiddiy», nimasi «komedik»? Ular qarama-qarshi emasmi?' },
        ],
      },
      {
        title: 'Hakamlar varaqasi',
        emoji: '📊',
        text: 'Taxminiy mezon — ustoz o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Savolni to‘g‘ri tushunish', '2'],
            ['Matndan dalil', '3'],
            ['Mustaqil fikr', '3'],
            ['Nutq madaniyati', '2'],
          ],
        },
        mission: { t: 'Imtihon!', d: 'Navbat bilan bilet tanlang, 2 daqiqa tayyorlaning va javob bering. Hakamlar ball qo‘yadi.', sec: 120 },
      },
    ],
    pairs: [
      ['Kulminatsiya', 'eng keskin nuqta'],
      ['Konflikt', 'ziddiyat'],
      ['Jiddiy komediya', 'muallif belgilagan janr'],
      ['Empatiya', 'hamdardlik'],
      ['Bozortoy', 'sahnada ko‘rinmaydigan do‘st'],
      ['Hakamlar hay’ati', 'baholovchilar'],
    ],
    quiz: [
      { q: 'Bozortoy doim qayerga ketgan bo‘ladi?', options: ['bozorga', 'dalaga', 'shaharga', 'to‘yga'], answer: 0 },
      { q: 'Qaysi ashula asarda bot-bot takrorlanadi?', options: ['«Davron suraylik»', '«Onaginam»', '«Go‘zal Turkiston»', '«Bormayman dedi»'], answer: 0 },
      { q: 'Asarda gapga chechan qahramon:', options: ['Qo‘chqor', 'Olimjon', 'Suvon', 'Turobjon'], answer: 0 },
      { q: '«Jiddiy komediya»da nima uyg‘unlashgan?', options: ['kulgi va fojia', 'she’r va nasr', 'tarix va fantastika', 'qo‘shiq va raqs'], answer: 0 },
      { q: 'Imtihonda tayyorlanish vaqti:', options: ['2 daqiqa', '10 daqiqa', '30 soniya', '1 soat'], answer: 0 },
    ],
    sort: {
      categories: ['Komediya unsuri', 'Jiddiy unsur'],
      items: [
        { text: 'yarim aytilgan atamalar', cat: 0 }, { text: 'toshga aylangan yaralar', cat: 1 },
        { text: 'robot raqsi', cat: 0 }, { text: 'paxta majburiyati', cat: 1 },
        { text: 'nikoh sahnasi', cat: 0 }, { text: 'Qo‘chqorning yig‘isi', cat: 1 },
      ],
    },
    qa: [
      { q: 'Aslida «temir xotin» kim?', a: 'Turli talqin: og‘ir mehnatga chidagan Qumri va o‘zbek ayollari, temirdek ko‘nikib qolgan butun xalq yoki tizimning o‘zi.' },
      { q: 'Nega traktorchi gapga chechan?', a: 'Xalq donoligi va haqiqat oddiy odam tilida; ilm esa hayotdan uzilgan.' },
    ],
    odd: [{ items: ['Qo‘chqor', 'Qumri', 'Alomat', 'Jonatan'], answer: 3, why: 'Jonatan — Richard Bax qissasidan.' }],
    debate: [{ claim: '«Temir xotin» bugun ham dolzarb.', pro: 'Texnologiya, mehnat va inson qadri masalalari hamon bor.', con: 'Asar aniq bir davrni — paxta yakkahokimligini tasvirlaydi.' }],
    creative: [{ task: 'O‘zingiz 13-bilet uchun savol tuzing.', time: 120 }],
  },

  /* ===================== 66. Sahna ishi ===================== */
  {
    id: 'ad9-temir-sahna',
    source: 'IV chorak • 66-dars • 238-bet',
    title: '«Temir xotin» bo‘yicha ijodiy ish: sahna ishi',
    short: 'Ssenariy, dekoratsiya, rekvizit, effektlar va 10 ballik mezon — sinf teatri',
    theme: { emoji: '🎬', grad: 'from-red-800 via-rose-600 to-amber-300', border: 'border-red-200', tag: 'Sahna ishi • Teatr' },
    lesson: [
      {
        title: 'Bugun — premyera!',
        emoji: '🎟️',
        text: 'Sinf uch guruhga bo‘linadi. Har biri o‘z vazifasini bajaradi. Tayyor sahna ko‘rinishlari sinfda yoki maktab faollar zalida namoyish etilishi mumkin.',
        cards: [
          { e: '✍️', t: '1-guruh: Ssenaristlar', d: 'Gipnoz sahnasi asosida bugungi dolzarb ijtimoiy muammo haqida sahna ssenariysi yozib, ijro etadi.' },
          { e: '🎭', t: '2-guruh: Aktyorlar', d: 'To‘rt epizoddan ikkitasini tanlab sahnalashtiradi.' },
          { e: '⚖️', t: '3-guruh: Hakamlar', d: 'Ustoz bilan 10 ballik mezon tuzib, baholaydi.' },
        ],
      },
      {
        title: '2-guruh: epizodlar',
        emoji: '🎭',
        cards: [
          { e: '👩', t: 'Qo‘chqor va Qumri', d: 'Bog‘langan er va ketayotgan xotin.' },
          { e: '🔬', t: 'Qo‘chqor va Olimjon', d: '«Nima-gres?» suhbati.' },
          { e: '🤖', t: 'Qo‘chqor va Alomat', d: 'Tanishuv yoki gipnoz.' },
          { e: '📿', t: 'Qo‘chqor va Suvon', d: 'Kulgili «nikoh».' },
        ],
      },
      {
        title: 'Sahna lug‘ati',
        emoji: '🧰',
        reveal: [
          { q: '🏚️ Dekoratsiya', a: 'Tomoshabinga vizual ta’sir uchun badiiy va texnik elementlar majmui: hovli, ayvon, karavot.' },
          { q: '🫖 Rekvizit', a: 'Sahna uchun zarur buyumlar: jo‘mragiga tunuka kiygizilgan choynak, arqon, quti, mikrosxemalar (karton plastinkalar).' },
          { q: '🔊 Maxsus effektlar', a: 'Shovqin, mashina ovozi, kuy va qo‘shiq, robot ovozi.' },
          { q: '🖼️ Orqa fon', a: 'Qishloq hovlisi yoki paxta dalasi rasmi.' },
        ],
        note: 'Rekvizitlarni uydagi oddiy buyumlardan yasang. Musiqa va ovoz effektlari uchun maktab kompyuteri yoki kolonkasidan foydalaning.',
      },
      {
        title: 'Robotni o‘ynash sirlari',
        emoji: '🤖',
        steps: [
          { e: '🧍', t: 'Qotib turish', d: 'O‘chganda butunlay harakatsiz.' },
          { e: '👁️', t: 'Nigoh', d: 'Bir nuqtaga tikilgan, kam pirpiratish.' },
          { e: '🔊', t: 'Ovoz', d: 'Har mikrosxemada boshqa ohang: rasmiy, nozik, jahldor.' },
          { e: '🦾', t: 'Harakat', d: 'Keskin, mexanik, burchakli.' },
        ],
      },
      {
        title: '10 ballik mezon (namuna)',
        emoji: '📊',
        text: 'Taxminiy namuna — 3-guruh ustoz bilan o‘zgartirishi mumkin:',
        table: {
          head: ['Mezon', 'Ball'],
          rows: [
            ['Ssenariy va asarga sodiqlik', '2'],
            ['Aktyorlik ijrosi va obrazga kirish', '3'],
            ['Dekoratsiya va rekvizitlar', '2'],
            ['Ovoz va maxsus effektlar', '1'],
            ['Jamoaviy ish va vaqtga rioya', '2'],
          ],
        },
        mission: { t: 'Repetitsiya', d: 'Guruhlar 15 daqiqa tayyorlanadi, so‘ng navbat bilan sahnaga chiqadi.', sec: 900 },
      },
    ],
    pairs: [
      ['Dekoratsiya', 'sahna bezagi'],
      ['Rekvizit', 'sahna buyumi'],
      ['Ssenariy', 'sahna matni va rejasi'],
      ['Repetitsiya', 'mashq'],
      ['Premyera', 'birinchi namoyish'],
      ['Effekt', 'ovoz yoki yorug‘lik ta’siri'],
    ],
    quiz: [
      { q: 'Rekvizit nima?', options: ['sahna buyumi', 'aktyor', 'ssenariy', 'tomoshabin'], answer: 0 },
      { q: '3-guruh vazifasi:', options: ['baholash mezonini tuzish', 'ijro etish', 'ssenariy yozish', 'dekoratsiya chizish'], answer: 0 },
      { q: '1-guruh qaysi sahna asosida ishlaydi?', options: ['gipnoz sahnasi', 'nikoh sahnasi', 'birinchi sahna', 'yakun'], answer: 0 },
      { q: 'Mezon necha ballik?', options: ['10', '50', '100', '5'], answer: 0 },
      { q: 'Robot o‘chganda aktyor nima qiladi?', options: ['qotib turadi', 'raqs tushadi', 'gapiradi', 'chiqib ketadi'], answer: 0 },
    ],
    sort: {
      categories: ['Rekvizit', 'Effekt'],
      items: [
        { text: 'arqon', cat: 0 }, { text: 'mashina ovozi', cat: 1 },
        { text: 'quti', cat: 0 }, { text: 'qo‘shiq', cat: 1 },
        { text: 'choynak', cat: 0 }, { text: 'robot ovozi', cat: 1 },
      ],
    },
    sequences: [{ title: 'Sahna ishi bosqichlari', items: ['Guruhlarga bo‘linish', 'Epizod tanlash', 'Rollar va rekvizit', 'Repetitsiya', 'Namoyish', 'Baholash'] }],
    qa: [
      { q: 'Sahnalashtirish asarni tushunishga qanday yordam beradi?', a: 'Qahramon ruhiyatini ichdan his qilish, remarkalar ma’nosini harakatda ko‘rish imkonini beradi.' },
      { q: 'Gipnoz sahnasidagi qaysi muammolar bugun ham dolzarb?', a: 'Inson qadri, mehnatga munosib haq, loqaydlik, o‘z fikrini aytolmaslik.' },
    ],
    odd: [{ items: ['dekoratsiya', 'rekvizit', 'effekt', 'radif'], answer: 3, why: 'Radif — she’r atamasi.' }],
    debate: [{ claim: 'Komediyani o‘ynash dramadan qiyinroq.', pro: 'Kuldirish uchun aniq vaqt va mahorat kerak.', con: 'Dramada chuqur his-tuyg‘uni ko‘rsatish qiyinroq.' }],
    creative: [{ task: 'Sahna ko‘rinishingiz uchun afisha sarlavhasi va bir jumlali e’lon yozing.', time: 120 }],
  },

  /* ===================== 67. 4-CHSB ===================== */
  {
    id: 'ad9-chsb-4',
    source: 'IV chorak • 67-dars • 4-CHSB (40 ball)',
    title: '4-CHSB. IV chorak bo‘yicha summativ baholash',
    short: 'Shavkat Rahmon, Richard Bax, Halima Xudoyberdiyeva va «Temir xotin» bo‘yicha yozma ish',
    theme: { emoji: '🏁', grad: 'from-slate-900 via-rose-800 to-sky-500', border: 'border-sky-200', tag: 'Chorak summativ baholash' },
    lesson: [
      {
        title: 'IV chorak xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🌗', t: 'Shavkat Rahmon', d: '«Tungi manzara», «Tong ochar ko‘zlarin...», «Jangda o‘lgan emas...»' },
          { e: '🕊️', t: 'Richard Bax', d: '«Oqchorloq Jonatan Livingston»' },
          { e: '🌸', t: 'Halima Xudoyberdiyeva', d: '«Shunchaki», «Dorilomon kunlar keldi...», «Yo‘ldadirman»' },
          { e: '🔬', t: '4-BSB', d: 'Asar tahlili.' },
          { e: '🤖', t: 'Sharof Boshbekov', d: '«Temir xotin» jiddiy komediyasi.' },
        ],
      },
      {
        title: 'Tez takrorlash',
        emoji: '⚡',
        reveal: [
          { q: 'Shavkat Rahmon qaysi ispan shoirini asliyatdan tarjima qilgan?', a: 'Federiko Garsia Lorkani.' },
          { q: '«Jangda o‘lgan emas...» g‘oyasi?', a: 'Bahodirlarni jang emas, xiyonat yiqitgan.' },
          { q: 'Jonatanning ustozi?', a: 'Chiang (yo‘l ko‘rsatuvchisi — Salliven).' },
          { q: '«Shunchaki» so‘zi necha marta takrorlanadi?', a: '11 marta.' },
          { q: '«Temir xotin» janri?', a: 'Jiddiy komediya (1989).' },
          { q: 'Qizil mikrosxema nima beradi?', a: 'O‘ylash, mohiyatni anglash qobiliyati.' },
        ],
      },
      {
        title: 'Qahramonlar galereyasi',
        emoji: '🖼️',
        cards: [
          { e: '⛓️', t: 'Zindondagi bahodir', d: '«Tungi manzara» lirik qahramoni.' },
          { e: '🕊️', t: 'Jonatan', d: 'Parvozga oshiq, to‘dadan quvilgan ustoz.' },
          { e: '🐣', t: 'Fletcher', d: 'Jonatanning shogirdi.' },
          { e: '✉️', t: '«Yo‘ldadirman» qahramoni', d: 'Xatini yozolmagan oshiq.' },
          { e: '🚜', t: 'Qo‘chqor', d: 'Toshga aylangan yaralari bor traktorchi.' },
          { e: '🤖', t: 'Alomat', d: 'Haqiqatni aytgan robot.' },
        ],
      },
      {
        title: 'Ish tuzilmasi (taxminiy)',
        emoji: '🧾',
        text: 'Ustoz o‘z topshiriqlariga ko‘ra o‘zgartirishi mumkin:',
        table: {
          head: ['Qism', 'Topshiriq', 'Ball'],
          rows: [
            ['1', 'Test: 10 ta savol', '10'],
            ['2', 'Moslashtirish: asar — muallif — qahramon', '5'],
            ['3', 'Ramz va badiiy vositani aniqlash', '10'],
            ['4', 'Qisqa javob: 3 ta savolga 2–3 gapdan', '9'],
            ['5', 'Ijodiy: «Jonatan va Qo‘chqor — erkinlik haqida» (5–6 gap)', '6'],
          ],
        },
        mission: { t: 'Yozma ish', d: 'Ish varaqasini oling. Diqqat bilan o‘qing, vaqtni taqsimlang, oxirida tekshiring. Omad!', sec: 1800 },
      },
    ],
    pairs: [
      ['Shavkat Rahmon', '«Tungi manzara»'],
      ['Richard Bax', '«Oqchorloq Jonatan Livingston»'],
      ['Halima Xudoyberdiyeva', '«Shunchaki»'],
      ['Sharof Boshbekov', '«Temir xotin»'],
      ['Chiang', 'Jonatanning ustozi'],
      ['Olimjon', 'robot yaratgan olim'],
      ['Mulla Suvon', 'nikoh o‘qimoqchi bo‘lgan'],
      ['Voznesenskiy', '«Yo‘ldadirman» epigrafi'],
    ],
    quiz: [
      { q: 'Shavkat Rahmon qayerda tug‘ilgan?', options: ['O‘shda', 'Andijonda', 'Toshkentda', 'Buxoroda'], answer: 0 },
      { q: '«Jangda o‘lgan emas...»ga ko‘ra bahodirlarni nima halok qilgan?', options: ['xiyonat', 'ajdar', 'devlar', 'jang'], answer: 0 },
      { q: 'To‘da Jonatanni qanday jazolaydi?', options: ['quvg‘in qiladi', 'maqtaydi', 'rahbar qiladi', 'kechiradi'], answer: 0 },
      { q: 'Meynardni nima uchirdi?', options: ['«Sen ozodsan» so‘zi', 'dori', 'shamol', 'ovqat'], answer: 0 },
      { q: '«Dorilomon kunlar keldi...» kimga murojaat?', options: ['onaga', 'yorga', 'do‘stga', 'Vatanga'], answer: 0 },
      { q: '«Yo‘ldadirman»da qahramon nimani yozolmagan?', options: ['xatni', 'she’rni', 'kitobni', 'kundalikni'], answer: 0 },
      { q: '«Temir xotin» qachon yozilgan?', options: ['1989', '1950', '2001', '1975'], answer: 0 },
      { q: 'Robotga nom kim beradi?', options: ['Qo‘chqor', 'Olimjon', 'Qumri', 'Suvon'], answer: 0 },
      { q: 'Alomatning ko‘zlari nimadan yasalgan?', options: ['kvarsdan', 'shishadan', 'temirdan', 'plastikdan'], answer: 0 },
      { q: 'Remarka matnda qanday beriladi?', options: ['qavs ichida', 'qo‘shtirnoqda', 'katta harflarda', 'izohda'], answer: 0 },
    ],
    sort: {
      categories: ['Lirik asar', 'Epik yoki dramatik asar'],
      items: [
        { text: '«Tungi manzara»', cat: 0 }, { text: '«Oqchorloq Jonatan Livingston»', cat: 1 },
        { text: '«Shunchaki»', cat: 0 }, { text: '«Temir xotin»', cat: 1 },
        { text: '«Yo‘ldadirman»', cat: 0 }, { text: '«Hayotga muhabbat»', cat: 1 },
      ],
    },
    sequences: [
      { title: 'IV chorak darslari tartibi', items: ['Shavkat Rahmon', 'Richard Bax', 'Halima Xudoyberdiyeva', '4-BSB. Asar tahlili', '«Temir xotin»', 'Sahna ishi'] },
    ],
    qa: [
      { q: 'Jonatan va Qo‘chqor erkinlikka qanday munosabatda?', a: 'Jonatan erkinlik uchun to‘dani tark etadi; Qo‘chqor ko‘nikkan, norozilikdan qo‘rqadi — ammo ichida dard bor.' },
      { q: '«Shunchaki» she’rining asosiy g‘oyasi?', a: 'Hayotni, sevgini, ijodni yarim-yorti emas, butun qalb bilan yashash.' },
      { q: '«Temir xotin»ning «jiddiy» tomoni nimada?', a: 'Kulgi ortida xalqning qadrsizligi va og‘ir mehnati haqidagi achchiq haqiqat bor.' },
    ],
    odd: [
      { items: ['Qo‘chqor', 'Qumri', 'Olimjon', 'Fletcher'], answer: 3, why: 'Fletcher — Bax qissasidan, qolganlari «Temir xotin»dan.' },
    ],
    debate: [
      { claim: 'IV chorakning eng ta’sirli asari — «Temir xotin».', pro: 'Kulgi va yig‘i bir sahnada.', con: 'Jonatanning parvozi ham, Halima opa she’rlari ham qalbni larzaga soldi.' },
    ],
    creative: [
      { task: 'IV chorakdagi bir qahramonga 1 jumlali «mukofot yorlig‘i» yozing.', time: 60 },
    ],
  },

  /* ===================== 68. CHSB tahlili — yil yakuni ===================== */
  {
    id: 'ad9-chsb-4-tahlil',
    source: 'IV chorak • 68-dars • CHSB tahlili',
    title: 'CHSB tahlili va yil yakuni: 9-sinf adabiyot sayohatimiz',
    short: 'Xatolar ustida ishlash, yil davomidagi asarlar xaritasi va yozgi mutolaa rejasi',
    theme: { emoji: '🎓', grad: 'from-indigo-900 via-purple-600 to-amber-300', border: 'border-purple-200', tag: 'Tahlil • Yil yakuni' },
    lesson: [
      {
        title: 'Natijalar — kompas',
        emoji: '🧭',
        text: 'Baho — manzil emas, kompas. U qayerda turganingizni va qaysi tomonga yurishingiz kerakligini ko‘rsatadi.',
        table: {
          head: ['Qism', 'Sinf o‘rtachasi', 'Eng ko‘p xato'],
          rows: [['Test', '…', '…'], ['Moslashtirish', '…', '…'], ['Ramz va vosita', '…', '…'], ['Qisqa javob', '…', '…'], ['Ijodiy', '…', '…']],
        },
        note: 'Jadvalni ustoz sinf natijalari asosida to‘ldiradi.',
      },
      {
        title: 'Tipik xatolar',
        emoji: '⚠️',
        cards: [
          { e: '🔀', t: 'Mualliflarni chalkashtirish', d: '«Tungi manzara» — Shavkat Rahmon, «Shunchaki» — Halima Xudoyberdiyeva.' },
          { e: '🐦', t: 'Qahramonlarni adashtirish', d: 'Chiang — ustoz, Salliven — yo‘l ko‘rsatuvchi, Fletcher — shogird.' },
          { e: '🎭', t: 'Drama atamalari', d: 'Parda, sahna, remarka, kulminatsiya — har biri boshqa.' },
          { e: '📚', t: 'Dalilsiz javob', d: 'Fikr + asardan misol + izoh formulasini unutmang.' },
        ],
        mission: { t: 'Xatolar daftari', d: 'Xatoni toping → sababini aniqlang → to‘g‘risini yozing → qoida chiqaring.', sec: 600 },
      },
      {
        title: 'Yil xaritasi',
        emoji: '🗺️',
        steps: [
          { e: '🍂', t: 'I chorak', d: 'Usmon Azim, «Adabiyot nadur?», «Alpomish», Asqad Muxtor.' },
          { e: '❄️', t: 'II chorak', d: 'Oybek, «Ulug‘bek xazinasi», qardosh xalqlar adabiyoti.' },
          { e: '🌱', t: 'III chorak', d: 'Navoiy, Bobur, Jek London, Cho‘lpon.' },
          { e: '☀️', t: 'IV chorak', d: 'Shavkat Rahmon, Richard Bax, Halima Xudoyberdiyeva, «Temir xotin».' },
        ],
      },
      {
        title: 'Yil «Oskar»i',
        emoji: '🏆',
        reveal: [
          { q: '🦸 Eng mard qahramon', a: 'Ovoz bering: Alpomish? Farhod? «Hayotga muhabbat» yo‘lovchisi?' },
          { q: '🤝 Eng sodiq do‘st', a: 'Shopur? Ali Qushchi? Salliven?' },
          { q: '📜 Eng ta’sirli she’r', a: 'Cho‘lpon? Bobur? Halima Xudoyberdiyeva?' },
          { q: '😂😢 Eng kuldirgan va yig‘latgan asar', a: '«Temir xotin»mi yoki boshqasi?' },
        ],
        mission: { t: 'Ovoz berish', d: 'Har bir nominatsiya bo‘yicha qo‘l ko‘tarib ovoz bering va g‘olibni bir jumlada asoslang.', sec: 420 },
      },
      {
        title: 'Yozgi mutolaa',
        emoji: '📖',
        text: 'Yoz — kitob fasli! O‘zingizga yozgi o‘qish rejasini tuzing.',
        vs: {
          q: 'O‘zingizni baholang',
          a: { t: '💪 Bu yil erishdim', pts: ['Qaysi asar meni o‘zgartirdi?', 'Qaysi ko‘nikmam o‘sdi?'] },
          b: { t: '🎯 Yozda qilaman', pts: ['Qaysi 3 kitobni o‘qiyman?', 'Qaysi asarni to‘liq o‘qib chiqaman?'] },
        },
        mission: { t: 'Yozgi reja', d: '«Yozda men ... ta kitob o‘qiyman: 1) ... 2) ... 3) ...» deb yozing.', sec: 180 },
      },
    ],
    pairs: [
      ['Kulminatsiya', 'eng keskin nuqta'],
      ['Remarka', 'muallif izohi'],
      ['Chiang', 'ustoz'],
      ['Fletcher', 'shogird'],
      ['Ramz', 'yashirin ma’noli obraz'],
      ['Epigraf', 'asar boshidagi ko‘chirma'],
      ['Alpomish', 'I chorak qahramoni'],
    ],
    quiz: [
      { q: '«Tungi manzara» muallifi:', options: ['Shavkat Rahmon', 'Halima Xudoyberdiyeva', 'Cho‘lpon', 'Oybek'], answer: 0 },
      { q: 'Jonatanning shogirdi:', options: ['Fletcher', 'Chiang', 'Salliven', 'Martin'], answer: 0 },
      { q: '«Ulug‘bek xazinasi» qaysi chorakda o‘rganildi?', options: ['II', 'I', 'III', 'IV'], answer: 0 },
      { q: 'Kulminatsiya — bu:', options: ['eng keskin nuqta', 'boshlanish', 'tanishtiruv', 'muallif izohi'], answer: 0 },
      { q: 'Dalil formulasi:', options: ['fikr + misol + izoh', 'faqat misol', 'faqat fikr', 'savol + savol'], answer: 0 },
    ],
    sort: {
      categories: ['Mumtoz va xalq adabiyoti', 'Yangi va jahon adabiyoti'],
      items: [
        { text: '«Alpomish»', cat: 0 }, { text: '«Temir xotin»', cat: 1 },
        { text: '«Farhod va Shirin»', cat: 0 }, { text: '«Oqchorloq Jonatan Livingston»', cat: 1 },
        { text: '«Boburnoma»', cat: 0 }, { text: '«Hayotga muhabbat»', cat: 1 },
      ],
    },
    qa: [
      { q: 'Bu yil o‘qigan asarlardan qaysi biri sizni o‘zgartirdi?', a: 'Erkin javob — asoslab bering.' },
      { q: 'Adabiyot hayotda nimaga kerak?', a: 'Insonni tushunish, his qilish, fikrlash va o‘zlikni anglashga o‘rgatadi.' },
    ],
    odd: [
      { items: ['parda', 'remarka', 'kulminatsiya', 'radif'], answer: 3, why: 'Radif — she’r atamasi, qolganlari drama atamalari.' },
    ],
    debate: [
      { claim: 'Kitob o‘qish — eng yaxshi yozgi mashg‘ulot.', pro: 'Tasavvur, nutq va fikrni boyitadi.', con: 'Yozda sport va sayohat ham kerak — muvozanat muhim.' },
    ],
    creative: [
      { task: 'Kelgusi yil 9-sinfga keladigan o‘quvchiga adabiyot haqida bir jumlali maslahat yozing.', time: 60 },
    ],
  },
];



export const ADABIYOT_9_ALL = [...ADABIYOT_9, ...ADABIYOT_9_P2, ...ADABIYOT_9_P3, ...ADABIYOT_9_P4, ...ADABIYOT_9_P5, ...ADABIYOT_9_P6, ...ADABIYOT_9_P7];
