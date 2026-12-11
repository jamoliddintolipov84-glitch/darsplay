/* 5-sinf Adabiyot — 1–10-darslar (darslik: «Adabiyot 5», I qism, Q. Yo‘ldoshev va boshq., Novda Edutainment, 2024, 3–38-betlar).
   Zamonaviy mualliflar (A. Oripov, E. Vohidov, A. O‘ktam, O‘. Hoshimov) she’r va hikoyalari o‘z so‘zimiz bilan bayon qilingan,
   har darsda ko‘pi bilan bitta qisqa iqtibos. Xalq ertagi, Navoiy va Avloniy satrlari asl holida. Uyga vazifa yo‘q. */

export const AD5_D1 = {
  /* ───────────── 1-dars. Kirish. Adabiyot olamiga sayohat ───────────── */
  'ad5-kirish': [
    {
      title: 'Adabiyot olamiga xush kelibsiz!',
      emoji: '📚',
      text: 'Darslikning o‘zi bizga hamroh — uning ismi Oqilbek. U aytadi: kitob bilan do‘stlashganlar aqlli va ko‘ngli toza bo‘ladi. 5-sinfdan boshlab «Adabiyot» degan alohida dunyo bilan tanishamiz.',
      cards: [
        { e: '🧚', t: 'Ertak', d: 'Xayoliy va hayotiy voqealar' },
        { e: '🎵', t: 'She’r', d: 'Ohangli, tuyg‘uli so‘z' },
        { e: '📖', t: 'Hikoya', d: 'Qisqa voqea, qahramonlar' },
        { e: '🦊', t: 'Masal', d: 'Hayvonlar tilidan saboq' },
      ],
    },
    {
      title: 'Uch do‘st — uch xil gap',
      emoji: '🍓',
      text: 'Hovlida Oynur va Boybek bir-biriga g‘aroyib voqealar to‘qib berishyapti: kimningdir bobosining bo‘yi osmonga tegarmish! Oybek ularni «yolg‘onchi» deydi. Keyin esa o‘zi maqtanadi: mehmonga atalgan qulupnayni yeb qo‘yib, aybni uxlab yotgan ukasi Asilbekka to‘nkagan ekan.',
      steps: [
        { e: '1', t: 'Oynur va Boybek', d: 'Ertak qahramonlarini eslab, qiziqarli voqea to‘qishyapti.' },
        { e: '2', t: 'Oybek', d: 'Qulupnayni o‘zi yeb, ukasining labiga surtib qo‘ygan.' },
        { e: '3', t: 'Asilbek', d: 'Aybsiz bo‘lsa ham onasidan dakki eshitib, yig‘lab keladi.' },
        { e: '4', t: 'Boybek va Oynur', d: 'Asilbekka olma va qand berib, ko‘nglini ko‘taradi.' },
      ],
      memo: { e: '🤔', d: 'Xo‘sh, bu o‘rinda haqiqiy yolg‘onchi kim: Oynur bilan Boybekmi yoki Oybek?' },
    },
    {
      title: 'Doskadagi ikki ustun',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Xayoliy to‘qima', 'Yolg‘on'],
        rows: [
          { bad: 'xayol', good: 'yolg‘on' },
          { bad: 'to‘qima', good: 'aldov' },
          { bad: 'tasavvur', good: 'laqillatish' },
          { bad: 'uydirma', good: 'tuhmat' },
          { bad: 'qiziqarli', good: 'ziyon' },
          { bad: 'ezgulik', good: 'yomonlik' },
        ],
      },
      memo: { e: '💡', d: 'Badiiy adabiyotga chap ustundagi so‘zlar aloqador: xayol, to‘qima, tasavvur, ezgulik.' },
    },
    {
      title: 'Yolg‘on va xayoliy to‘qima farqi',
      emoji: '⚖️',
      rule: 'Xayoliy to‘qima suhbatni qiziqarli qilish, ezgulik uchun yaratiladi va hech kimga ziyon keltirmaydi. Yolg‘on esa foyda ko‘rish, birovni aldash uchun aytiladi va zarar yetkazadi.',
      ruleLabel: 'Asosiy xulosa',
      tree: {
        root: 'Nima uchun to‘qildi?',
        branches: [
          { e: '🌈', t: 'Boybek va Oynur', d: 'Suhbat qiziqarli chiqishi uchun — bu xayoliy to‘qima.' },
          { e: '🙊', t: 'Oybek', d: 'O‘zi foyda ko‘rib, ukasini aldash uchun — bu yolg‘on.' },
        ],
      },
    },
    {
      title: 'Tasavvurmi yoki bilim?',
      emoji: '🔭',
      text: 'Mashhur fizik Albert Eynshteynning fikricha, tasavvur bilimdan ham muhimroq: bilim faqat hozir biladigan narsalarimizga tayanadi, tasavvur esa butun olamni va kelajakda bilib oladigan narsalarimizni ham qamrab oladi.',
      cards: [
        { e: '🧠', t: 'Bilim', d: 'Bugun bilganlarimiz' },
        { e: '✨', t: 'Tasavvur', d: 'Hali kashf etilmagan olam' },
        { e: '📖', t: 'Adabiyot', d: 'Ikkalasini birlashtiradi' },
      ],
      memo: { e: '🗝️', d: 'Kitob o‘z sirlarini hammaga ochavermaydi: bilimlar olami kaliti kitobni suygan, qadriga yetgan bolalarga nasib etadi.' },
    },
    {
      title: 'Sevimli ertagim — sinfda',
      emoji: '🗂️',
      text: 'Har bir guruh o‘ziga yoqqan bitta ertakni tanlab, quyidagi «kitob kartasi»ni og‘zaki to‘ldiradi:',
      table: {
        head: ['Bo‘lim', 'Nimani aytamiz?'],
        rows: [
          ['Asar qahramonlari', 'Kimlar ishtirok etadi?'],
          ['Eng hayajonli lavha', 'Qaysi voqea esda qoldi?'],
          ['Tushunarsiz so‘zlar', 'Qaysi so‘zlar ma’nosini bilmadik?'],
          ['Hayotiy saboq', 'Ertak nimaga o‘rgatadi?'],
          ['Qahramonga maktub', 'Unga bir gap aytsak, nima derdik?'],
        ],
      },
    },
  ],

  /* ───────────── 2-dars. Abdulla Oripov. «Men nechun sevaman O‘zbekistonni?» ───────────── */
  'ad5-oripov-vatan': [
    {
      title: 'Abdulla Oripov (1941–2016)',
      emoji: '🌟',
      facts: [
        { n: '1941', l: '21-martda Qashqadaryoda tug‘ilgan' },
        { n: 'Madhiya', l: 'Davlat madhiyamiz matni muallifi' },
        { n: 'Qahramon', l: 'O‘zbekiston Qahramoni, xalq shoiri' },
      ],
      text: 'Shoirning bolaligi Qarshi (qadimgi Nasaf) yaqinidagi Qo‘ng‘irtov etaklarida o‘tgan. U bahor hidlarini, tog‘ ungurlaridagi kichik g‘orlarni va janubning yulduzli osmonini umrbod sog‘inib eslagan.',
    },
    {
      title: 'Ilk quvonch — «Qushcha»',
      emoji: '🐦',
      text: 'Respublika gazetasida birinchi bosilgan she’ri — «Qushcha». Unda shoir bahorda gul-u butoqqa qo‘nib sayrayotgan qushchani o‘ziga do‘st qilib chaqiradi va o‘zini ham chaman o‘lkaning sho‘x, quvnoq o‘g‘ilchasi deb ataydi.',
      memo: { e: '🤔', d: 'Nega ilk she’ri chiqqan daqiqalar shoirning yodida umrbod qolgan? Siz hayotingizdagi birinchi yutug‘ingizni eslaysizmi?' },
    },
    {
      title: 'Mutolaadan oldin: Avloniy fikri',
      emoji: '🏜️',
      quote: {
        text: 'Biz, turkistonliklar o‘z Vatanimizni jonimizdan ortiq suydigimiz kabi arablar Arabistonlarini, qumlik, issig‘ cho‘llarini, eskimular shimol taraflarini, eng sovuq qor va muzlik yerlarini boshqa yerlardan ziyoda suyarlar.',
        by: 'Abdulla Avloniy',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['eskimu (eskimos)', 'Osiyo shimoli-sharqi, Shimoliy Amerika va Grenlandiyada yashovchi xalq'],
          ['hijrat', 'o‘z yurtini tark etib, boshqa joyga ko‘chish'],
        ],
      },
    },
    {
      title: 'She’r nima haqida?',
      emoji: '🇺🇿',
      text: 'Lirik qahramon o‘ziga o‘zi savol beradi: nega men O‘zbekistonni sevaman? Paxta boshqa yurtlarda ham o‘sadi, quyosh butun Osiyoda bor, tuproqni tabiat yer yuziga teng taqsimlagan. Unda nega uning tuprog‘ini ko‘zga surtadi, bog‘larini jannat deydi?',
      steps: [
        { e: '❓', t: 'Savol', d: 'Nega aynan shu yurtni sevaman?' },
        { e: '🌍', t: 'Taqqoslash', d: 'Paxta ham, quyosh ham boshqa yurtlarda bor.' },
        { e: '😢', t: 'Furqat misoli', d: 'Shoir Qashqarda ona yurtini sog‘inib yig‘lagan.' },
        { e: '🙇', t: 'Javob', d: 'Chiroyli so‘zlardan oldin ona xalqiga ta’zim qiladi.' },
      ],
    },
    {
      title: 'Vatan boylik uchun sevilmaydi',
      emoji: '❤️',
      text: 'Shoirning fikricha, xalqi taqdir taqozosi bilan muzliklarda yashaganida ham u o‘sha muzlarga mehr berardi. Kim yurtni faqat boyliklari uchun sevsa, yurt uni kechirmasin, deydi.',
      quote: { text: 'Men ta’zim qilaman ona xalqimga.', by: 'Abdulla Oripov' },
      tree: {
        root: 'Vatanni nima uchun sevamiz?',
        branches: [
          { e: '👨‍👩‍👧', t: 'Xalqim uchun', d: 'Ona xalqim shu yerda yashaydi.' },
          { e: '🏛️', t: 'Tarixim uchun', d: 'Ajdodlarim izi shu tuproqda.' },
          { e: '🌱', t: 'Tug‘ilgan joyim', d: 'Bolaligim, xotiralarim shu yerda.' },
          { e: '💎', t: 'Boyligi uchun emas', d: 'Muhabbat foyda bilan o‘lchanmaydi.' },
        ],
      },
    },
    {
      title: 'Lug‘at va tarix',
      emoji: '📒',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['to‘tiyo', 'oldin ko‘zni ravshan qilish uchun surtilgan dori; she’rda — juda aziz narsani ko‘zga surish'],
          ['Qashqar', 'Xitoyning g‘arbidagi shahar'],
          ['Furqat', 'Zokirjon Xolmuhammad o‘g‘li (1859–1909), Qashqarda qolib ketib, Vatanini sog‘ingan shoir'],
          ['tanho', 'yagona, yolg‘iz'],
        ],
      },
      memo: { e: '🎶', d: 'She’r asosida qo‘shiq ham bor (ijrochilar: Nuriddin Haydarov, Kumush Razzoqova, Doston Ubaydullayev). Ustoz sinfda eshittirishi mumkin.' },
    },
  ],

  /* ───────────── 3-dars. «Miltiraydi mitti yulduz», «Burgut» ───────────── */
  'ad5-oripov-yulduz-burgut': [
    {
      title: 'Ikki she’r — ikki qahramon',
      emoji: '✨',
      compare: {
        plain: true,
        labels: ['«Miltiraydi mitti yulduz»', '«Burgut»'],
        rows: [
          { bad: 'Mitti, kichik yulduz', good: 'Yosh, kuchli burgut' },
          { bad: 'Osmon chetida yolg‘iz', good: 'Bulutlarni to‘zg‘itib uchadi' },
          { bad: 'Tanholikdan yosh to‘kadi', good: 'Qalbida mag‘rur ishonch bor' },
          { bad: 'Qaytish yo‘lini bilmaydi', good: 'Cho‘qqiga qo‘nadi, yana uchadi' },
        ],
      },
    },
    {
      title: '«Miltiraydi mitti yulduz»',
      emoji: '🌠',
      text: 'Ko‘k gumbazining bir chetida mitti yulduz yolg‘iz miltiraydi. Atrofida na yulduz, na bulut, na tuman bor. U boshqa yulduzlarga termilib titraydi. Shoir unga achinadi: yashnamasang, kulmasang — yashashdan ne foyda? Nega to‘dangdan ajralib uchding, qaytish yo‘lini bilmasang?',
      memo: { e: '📒', d: 'Ko‘k gumbazi — yer ustida gumbaz shaklida ko‘rinadigan havo qatlami, ya’ni osmon.' },
    },
    {
      title: 'Mitti yulduz kimning ramzi?',
      emoji: '🔍',
      tree: {
        root: 'Mitti yulduz',
        branches: [
          { e: '🧒', t: 'Do‘stlaridan ajralgan bola', d: 'Jamoadan uzoqlashib, yolg‘iz qolgan.' },
          { e: '🧳', t: 'Yurtidan ketgan odam', d: 'O‘z «to‘dasi»dan uzoqda qaytish yo‘lini topa olmaydi.' },
          { e: '😔', t: 'Tushkun inson', d: 'Atrofidagilarga havas bilan qaraydi, lekin harakat qilmaydi.' },
        ],
      },
      memo: { e: '💬', d: 'Tushkunlik belgilari: «tanholikdan to‘kib yosh», «titrab turar». Sababi — o‘z to‘dasidan uzilgani.' },
    },
    {
      title: '«Burgut»',
      emoji: '🦅',
      text: 'Yosh burgut ko‘kda shiddat bilan uchmoqda, kumush bulutlarning parini to‘zg‘itadi, qoyalar va cho‘qqilar sari intiladi. Shoir so‘raydi: uni qayerga, nega uchiradi? Burgut eng yuksak cho‘qqiga qo‘nadi, birpas mag‘rur turadi-yu, yana bo‘rondek qo‘zg‘aladi.',
      quote: { text: 'Shu buyuk shiddatga yarasha maqsad!', by: 'Abdulla Oripov' },
      memo: { e: '🎯', d: 'Shoirning xulosasi: kuch-shiddat bor, lekin unga munosib katta maqsad kerak.' },
    },
    {
      title: 'Burgutdagi tasvir vositalari',
      emoji: '🎨',
      sents: {
        items: [
          { s: 'Burgut {kumush|sifatlash} bulutlarning parini to‘zg‘itadi.' },
          { s: 'Burgut yana {bo‘ron misol|o‘xshatish} qo‘zg‘aladi.' },
          { s: '{O‘ynoqi|jonlantirish} shamollar bilan basma-bas uchadi.' },
          { s: 'Qoyalar {qaqshagan|jonlantirish} — go‘yo qo‘rqib titraydi.' },
        ],
      },
      memo: { e: '💡', d: 'O‘xshatishda bir narsa boshqasiga qiyoslanadi («bo‘ron misol»). Jonlantirishda jonsiz narsaga jonli xususiyat beriladi.' },
    },
    {
      title: 'Ikki she’rni bog‘lovchi so‘zlar',
      emoji: '🔗',
      cards: [
        { e: '🌌', t: 'ko‘k', d: 'Ikkalasining ham makoni — osmon' },
        { e: '☁️', t: 'bulut', d: 'Yulduz atrofida yo‘q, burgut uni to‘zg‘itadi' },
        { e: '❓', t: 'nechun?', d: 'Ikkala she’rda ham shoir savol beradi' },
        { e: '🧭', t: 'yo‘l, maqsad', d: 'Biri yo‘lini yo‘qotgan, biriga maqsad kerak' },
      ],
      memo: { e: '🗣️', d: 'Siz burgutni hayotdagi qanday odamlarga o‘xshatardingiz? Mitti yulduzga qanday maslahat berardingiz?' },
    },
  ],

  /* ───────────── 4-dars. «Tilla baliqcha». Tadqiq qiling ───────────── */
  'ad5-oripov-baliqcha': [
    {
      title: '«Tilla baliqcha»',
      emoji: '🐠',
      text: 'Tilla baliqchani tuxumdan chiqishi bilan loyqa hovuzchaga tashlab yuborishgan. U tashlandiq ushoq bilan kun o‘tkazadi, ustini xas-xazon qoplagan. Dunyoda ko‘rgani — shu tor hovuz va tollarning achchiq xazoni. Shoirga alam qiladi:',
      quote: { text: 'Tilla baliqcha bir ko‘lmak hovuz deb bilar dunyoni…', by: 'Abdulla Oripov' },
      memo: { e: '📒', d: 'Ko‘lmak — chuqur joyga to‘planib qolgan yomg‘ir suvi, halqob suv.' },
    },
    {
      title: 'Ertakdagi va she’rdagi baliqcha',
      emoji: '🪄',
      compare: {
        plain: true,
        labels: ['Ertak va multfilmdagi', 'She’rdagi'],
        rows: [
          { bad: 'Sehrli, istak bajaradi', good: 'Oddiy, kuchsiz jonivor' },
          { bad: 'Keng dengizda yashaydi', good: 'Tor, loyqa hovuzda' },
          { bad: 'Hamma uni qadrlaydi', good: 'Ushoq bilan boqiladi' },
          { bad: 'Dunyoni biladi', good: 'Dunyoni hovuz deb biladi' },
        ],
      },
    },
    {
      title: 'Shoirga nega alam qiladi?',
      emoji: '💭',
      steps: [
        { e: '1', t: 'Tug‘ilishi bilan', d: 'Baliqcha tanlash imkonisiz tor hovuzga tashlangan.' },
        { e: '2', t: 'Ko‘rgani oz', d: 'Tollar xazoni va hovuz — uning butun olami.' },
        { e: '3', t: 'Bilmaydi', d: 'Daryolar, dengizlar borligidan bexabar.' },
        { e: '4', t: 'Xulosa', d: 'Tor dunyoqarash — eng katta baxtsizlik.' },
      ],
      memo: { e: '🤔', d: 'Sizningcha, baliqchani hovuzga otganlar kimlar? Odamlar hayotida «tor hovuz» nima bo‘lishi mumkin?' },
    },
    {
      title: 'Tadqiq: uch qahramonga nima yetishmaydi?',
      emoji: '🧪',
      table: {
        head: ['Qahramon', 'Holati', 'Unga nima yetishmayapti?'],
        rows: [
          ['Mitti yulduz', 'Yolg‘iz, tushkun', 'Do‘stlar, o‘z to‘dasi, qaytish yo‘li'],
          ['Yosh burgut', 'Kuchli, shiddatli', 'Shiddatiga yarasha maqsad'],
          ['Tilla baliqcha', 'Tor hovuzda', 'Erkinlik, keng dunyoni ko‘rish'],
        ],
      },
      memo: { e: '🔎', d: 'Uchala qahramon ham mitti, kichik yoki yosh. Ular hali o‘z o‘rnini topmagan — xuddi o‘sib kelayotgan bolalar kabi.' },
    },
    {
      title: 'Obrazlar nimaning ramzi?',
      emoji: '🗝️',
      table: {
        head: ['Obraz', 'Taxminiy ramzi'],
        rows: [
          ['yulduz', 'yolg‘iz qolgan inson'],
          ['bulut, tuman', 'do‘stlar, atrof-muhit'],
          ['hovuz', 'tor dunyo, kichik muhit'],
          ['xas-xazon', 'to‘siqlar, e’tiborsizlik'],
          ['burgut', 'kuchli, jasur yosh avlod'],
          ['cho‘qqi', 'yuksak maqsad, orzu'],
          ['tilla baliqcha', 'iste’dodi ochilmagan inson'],
        ],
      },
      memo: { e: '✋', d: 'Bu javoblar taxminiy: badiiy obrazni har kim o‘zicha talqin qiladi, muhimi — fikrni asoslash.' },
    },
    {
      title: 'Sinfda: qahramon bilan suhbat',
      emoji: '🎤',
      text: 'Juftlikda ishlang: biri muxbir, biri she’r qahramoni (yulduz, burgut yoki baliqcha). Muxbir 3 ta savol beradi, «qahramon» javob qaytaradi va o‘zi ham muxbirga bitta maslahat beradi.',
      cards: [
        { e: '🌠', t: 'Yulduzga', d: 'Nega to‘dangdan ajralding?' },
        { e: '🦅', t: 'Burgutga', d: 'Qaysi cho‘qqi sening maqsading?' },
        { e: '🐠', t: 'Baliqchaga', d: 'Keng dengizni orzu qilasanmi?' },
      ],
    },
  ],

  /* ───────────── 5-dars. Ertak. «Uch og‘a-ini botirlar» (1-qism) ───────────── */
  'ad5-ertak-1': [
    {
      title: 'Ertak nima?',
      emoji: '🧚',
      rule: 'Xayoliy va hayotiy voqealar asosiga qurilgan, tarbiyaviy ahamiyatga ega og‘zaki hikoyalar ertak deyiladi.',
      ruleLabel: 'Ta’rif',
      text: 'Ertak xalq og‘zaki ijodining eng qadimiy turlaridan biri. Turli hududlarda u matal, ushuk, varsaki, cho‘pchak deb ham ataladi.',
    },
    {
      title: 'Xalq ertaklarining belgilari',
      emoji: '📜',
      steps: [
        { e: '1', t: 'Epik tur', d: 'Ertak xalq og‘zaki ijodining epik turiga mansub.' },
        { e: '2', t: 'Nasr', d: 'Asosan nasrda; «Yoriltosh», «Tohir va Zuhra»da she’riy parchalar ham bor.' },
        { e: '3', t: 'An’anaviy boshlanma', d: '«Bir bor ekan, bir yo‘q ekan…» — «murod-maqsadiga yetibdi».' },
        { e: '4', t: 'Xayoliy tasvir', d: 'Fantastik tasvir — ertakning asosiy usuli.' },
        { e: '5', t: 'Tuzilishi', d: 'Kirish qismi, voqealar rivoji, tugallanma.' },
      ],
      memo: { e: '🔬', d: 'Folklorshunos Omonulla Madayev ta’kidlaydi: ertakda qizlar oydek go‘zal, yigitlar mard, qilichlar keskir bo‘ladi; o‘xshatish, sifatlash, mubolag‘a juda ko‘p.' },
    },
    {
      title: 'Otaning nasihati',
      emoji: '👴',
      text: 'Ota uch o‘g‘lini o‘qitib, sog‘lom, qurolga usta va qo‘rqmas qilib tarbiyalagan. Ularni dunyo kezib, baxt izlashga jo‘natar ekan, uch nasihat qiladi:',
      quote: { text: 'To‘g‘ri bo‘ling – bexavotir bo‘lasiz. Maqtanchoq bo‘lmang – xijolat tortmaysiz. Dangasalik qilmang – baxtsiz bo‘lmaysiz.', by: 'Xalq ertagi' },
      cards: [
        { e: '⚫', t: 'To‘ng‘ich, 21 yosh', d: 'Qora toy' },
        { e: '🟤', t: 'O‘rtancha, 18 yosh', d: 'Saman toy' },
        { e: '🔵', t: 'Kenja, 16 yosh', d: 'Ko‘k toy' },
      ],
    },
    {
      title: 'Uch kecha — uch sinov',
      emoji: '🌙',
      table: {
        head: ['Kecha', 'Qayerda?', 'Kim soqchi?', 'Nima bo‘ldi?'],
        rows: [
          ['1-kecha', 'To‘qayzorda', 'To‘ng‘ich', 'Sherni yengib, terisidan tasma kesib oldi'],
          ['2-kecha', 'Tog‘ etagi, baqaterak tagida', 'O‘rtancha', 'Ajdar sultonni yengib, tasma oldi'],
          ['3-kecha', 'Tepalikda', 'Kenja', 'Chiroq izlab, talonchilar qo‘rg‘oniga bordi'],
        ],
      },
      memo: { e: '🤐', d: 'Har bir botir ukalari bezovta bo‘lmasin deb jangni uzoqroqda qildi va hech narsa ko‘rmaganday joyiga qaytdi.' },
    },
    {
      title: 'Kenja botirning aqli',
      emoji: '🗡️',
      steps: [
        { e: '🔥', t: 'Chiroq o‘chdi', d: 'Akalari qorong‘ida qolmasin deb uzoqdagi uchqun tomon yo‘l oldi.' },
        { e: '🏚️', t: 'Talonchilar uyi', d: 'Yigirmatacha o‘g‘rining podsho xazinasini o‘marish rejasini bildi.' },
        { e: '🎭', t: 'Hiyla', d: '«Yosh o‘g‘ri» bo‘lib to‘daga qo‘shildi.' },
        { e: '🧱', t: 'Devor yonida', d: 'O‘g‘rilarni birin-ketin yengdi.' },
        { e: '💍', t: 'Saroyda', d: 'Uch malikadan uzuk, bilaguzuk, sirg‘a olib ketdi.' },
      ],
    },
    {
      title: 'Lug‘at',
      emoji: '📒',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['maishat', 'kundalik tirikchilik, yashash'],
          ['yarog‘', 'qurol'],
          ['qo‘riq', 'ekin ekishga yaroqli yer'],
          ['istirohat qilmoq', 'dam olmoq'],
          ['xari', 'uzun, yo‘g‘on asosiy yog‘och'],
          ['paxsa', 'loy devor yoki uning qavati'],
          ['lahim', 'yer ostidan qazilgan tor yo‘l'],
          ['qoziqlungi', 'qoziqqa ilinadigan kashtali sochiq'],
        ],
      },
      memo: { e: '🤔', d: 'Kenja botirning malikalar taqinchog‘ini olib ketishi to‘g‘rimi? Darvozabon va soqchilar o‘z vazifasini qanday bajargan?' },
    },
  ],

  /* ───────────── 6-dars. «Uch og‘a-ini botirlar» (2-qism) ───────────── */
  'ad5-ertak-2': [
    {
      title: 'Dasturxon ustidagi sir',
      emoji: '🍖',
      text: 'Podshoh musofir botirlarni maxsus uyga joylab, vaziri bilan qo‘shni xonadan gaplarini tinglaydi. Botirlar dasturxondagi taomga qarab hayratlanarli xulosalar chiqaradi:',
      table: {
        head: ['Kim?', 'Nima dedi?', 'Haqiqat nima chiqdi?'],
        rows: [
          ['To‘ng‘ich', 'Qo‘zi go‘shti, lekin it emib o‘sgan', 'Qo‘ychivon yetim qo‘zini itga emizgan'],
          ['O‘rtancha', 'Shinnidan odam isi keladi', 'Bog‘bon o‘g‘rini tok tagiga ko‘mgan'],
          ['Kenja', 'Nonni novvoyning o‘g‘li taxlagan', 'Podshohning otasi novvoy bo‘lgan'],
        ],
      },
    },
    {
      title: 'Botirlarning fazilatlari',
      emoji: '🧠',
      tree: {
        root: 'Botirlar qanday yigitlar?',
        branches: [
          { e: '🔍', t: 'Zukko', d: 'Kichik belgidan katta xulosa chiqaradi.' },
          { e: '🗣️', t: 'Rostgo‘y', d: '«Albatta, yolg‘on so‘zlamaymiz» deb kelishadi.' },
          { e: '🤝', t: 'Ahil', d: 'Bir-birini bezovta qilmay, himoya qiladi.' },
          { e: '🙏', t: 'Kamtar', d: 'Mardligini maqtanmay, faqat kerak paytda aytadi.' },
        ],
      },
      memo: { e: '👂', d: 'Otaning qaysi nasihatiga amal qilishdi? «To‘g‘ri bo‘ling» va «Maqtanchoq bo‘lmang».' },
    },
    {
      title: 'To‘y va tuhmat',
      emoji: '⚖️',
      steps: [
        { e: '💒', t: 'To‘y', d: 'Podshoh uch qizini botirlarga berdi, qirq kun to‘y bo‘ldi.' },
        { e: '🐍', t: 'Ilon', d: 'Kenja botir uxlayotgan podshohga hujum qilmoqchi bo‘lgan ilonni chopdi.' },
        { e: '🤨', t: 'Shubha', d: 'Podshoh uyg‘onib, qilich ko‘rdi va kuyovidan shubhalandi.' },
        { e: '🐺', t: 'Hasadgo‘y vazir', d: 'Vazir shubhani kuchaytirdi — botir zindonga tashlandi.' },
        { e: '😢', t: 'Malika', d: 'Yig‘lab otasidan so‘radi, botir zindondan chiqarildi.' },
      ],
    },
    {
      title: 'Ertak ichidagi ertak: to‘ti',
      emoji: '🦜',
      text: 'Kenja botir podshohga to‘ti haqida hikoya aytib beradi. To‘ti Hindistondagi ota-onasini ko‘rib kelish uchun ruxsat oladi va qarindoshlari qolishni maslahat bersa ham, va’dasiga sodiq qoladi.',
      quote: { text: 'Va’da degan ulug‘ narsa bor, uni buzish yaramaydi.', by: 'Xalq ertagi (to‘ti so‘zi)' },
      steps: [
        { e: '🍑', t: 'Sehrli meva', d: 'To‘ti podshohga uchta yoshartiruvchi meva olib keldi.' },
        { e: '☠️', t: 'Vazir hasadi', d: 'Vazir ikki mevaga zahar qo‘shdi, to‘ti nohaq jazolandi.' },
        { e: '👴', t: 'Haqiqat', d: 'Uchinchi mevani yegan chol yigitga aylandi — vazirning qilmishi ochildi.' },
        { e: '😔', t: 'Kech pushaymon', d: 'Podshoh qayg‘urdi, lekin ish o‘tgan edi.' },
      ],
    },
    {
      title: 'Nega aynan shu hikoya?',
      emoji: '🪞',
      compare: {
        plain: true,
        labels: ['To‘ti hikoyasi', 'Kenja botir taqdiri'],
        rows: [
          { bad: 'To‘ti podshohga yaxshilik qildi', good: 'Botir podshohni ilondan qutqardi' },
          { bad: 'Hasadgo‘y vazir tuhmat qildi', good: 'Hasadgo‘y vazir shubha uyg‘otdi' },
          { bad: 'Podshoh shoshib, nohaq jazoladi', good: 'Podshoh tekshirmay zindonga tashladi' },
          { bad: 'Pushaymon kech bo‘ldi', good: 'Botir ilon tanasini ko‘rsatdi — o‘z vaqtida' },
        ],
      },
      memo: { e: '💡', d: 'Botirning maqsadi: podshohni shoshilinch hukm chiqarmaslikka, avval tekshirishga undash.' },
    },
    {
      title: 'Yakun: «Biz mehnat bilan yashaymiz»',
      emoji: '🏡',
      text: 'Podshoh uzr so‘rab, qolishlarini iltimos qiladi. Botirlar «Biz saroy kishisi bo‘lolmaymiz» deb javob berishadi. Malikalar ham yorlaridan ajralmay, ular bilan ketishadi. Ota uch hovlini bog‘i bilan tayyorlab qo‘ygan ekan — hamma murod-maqsadiga yetadi.',
      cards: [
        { e: '📖', t: 'Bilim', d: 'O‘qigan, oq-u qorani tanigan' },
        { e: '💪', t: 'Mehnat', d: 'Qo‘l kuchi bilan yashash' },
        { e: '🤝', t: 'Va’da', d: 'So‘zga vafo — mardlik' },
        { e: '🧭', t: 'Tarbiya', d: 'Yaxshi tarbiya — baxt kaliti' },
      ],
    },
  ],

  /* ───────────── 7-dars. Imom al-Buxoriy hayoti ───────────── */
  'ad5-buxoriy': [
    {
      title: 'Hadis nima?',
      emoji: '📜',
      rule: 'Hadis (arabcha) — xabar, gap, yangilik. Hadislar — payg‘ambarimiz Muhammad (s.a.v.)ning aytgan so‘zlari, qilgan ishlari va bergan ko‘rsatmalari; Qur’ondan keyingi muqaddas manba.',
      ruleLabel: 'Ta’rif',
      memo: { e: '📒', d: '«Sollallohu alayhi vasallam» — «U kishiga Allohning salavoti va salomi bo‘lsin» degan duo.' },
    },
    {
      title: 'Hadis kimlardan yetib kelgan?',
      emoji: '🔗',
      tree: {
        root: 'Roviylar (rivoyat qiluvchilar)',
        branches: [
          { e: '👳', t: 'Sahobalar', d: 'Payg‘ambarimizni ko‘rgan, suhbatida bo‘lgan insonlar.' },
          { e: '📚', t: 'Tobeinlar', d: 'Sahobalarni ko‘rib, ulardan eshitganlarini aytuvchilar.' },
          { e: '🎓', t: 'Muhaddislar', d: 'Hadislarni to‘plab, haqiqiysini aniqlagan olimlar.' },
        ],
      },
    },
    {
      title: 'Hadisning ikki qismi',
      emoji: '🧩',
      morph: {
        items: [{
          parts: [
            { t: 'sanad', l: 'qachon, qayerda, kimlar huzurida aytilgan', c: 'sky' },
            { t: 'matn', l: 'hadisning mazmuni', c: 'amber' },
          ],
          eq: 'hadis',
        }],
      },
      memo: { e: '🔎', d: 'Masalan, «Abu Hurayradan rivoyat qilinadi…» — bu sanadga ishora, undan keyingi Payg‘ambar so‘zlari — matn.' },
    },
    {
      title: 'Imom al-Buxoriy (810–870)',
      emoji: '🕌',
      facts: [
        { n: '810', l: 'Buxoroda tug‘ilgan' },
        { n: '16 yosh', l: 'minglab hadisni yod olgan' },
        { n: '1000+', l: 'ishonchli ulamodan hadis yozib olgan' },
      ],
      text: 'Asl ismi — Muhammad. Otasi Ismoil Buxoriy olim va savdogar bo‘lgan, Muhammad erta yetim qolgan. U «muhaddislar imomi» deb ta’riflangan.',
    },
    {
      title: 'Ilm yo‘lidagi safarlar',
      emoji: '🐫',
      text: 'Imom al-Buxoriy ilm talabida ko‘plab shaharlarda bo‘lgan:',
      cards: [
        { e: '🏙️', t: 'Kesh, Marv, Balx', d: 'Movarounnahr va Xuroson' },
        { e: '🕋', t: 'Makka, Madina', d: 'Arabiston' },
        { e: '🏛️', t: 'Bag‘dod, Misr', d: 'Ilm markazlari' },
        { e: '🌄', t: 'Hirot, Nishopur', d: 'Xuroson shaharlari' },
      ],
    },
    {
      title: 'Asarlari va xotirasi',
      emoji: '📗',
      table: {
        head: ['Asar', 'Izoh'],
        rows: [
          ['«Al-jome’ as-sahih»', '4 jildlik, eng mashhur hadislar to‘plami'],
          ['«Al-adab al-mufrad»', 'odob-axloqqa oid hadislar'],
        ],
      },
      memo: { e: '📍', d: 'Imom al-Buxoriy 870-yili vafot etgan. Qabri Samarqand viloyati Payariq tumanidagi Xartang qishlog‘ida.' },
    },
  ],

  /* ───────────── 8-dars. Hadislar (1–3) ───────────── */
  'ad5-hadis-1': [
    {
      title: '1-hadis: Haqiqiy polvon kim?',
      emoji: '💪',
      text: 'Abu Hurayra rivoyat qiladi: Rasululloh aytdilar — birovni kurashda yiqitgan emas, g‘azablangan paytda jahlini yutgan odam polvondir.',
      compare: {
        plain: true,
        labels: ['Odamlar o‘ylaydi', 'Hadis o‘rgatadi'],
        rows: [
          { bad: 'Kurashda g‘olib — polvon', good: 'Jahlini yenggan — polvon' },
          { bad: 'Kuch — muskulda', good: 'Kuch — o‘zini tuta bilishda' },
        ],
      },
    },
    {
      title: 'Abdulla Oripov: «Pahlavon»',
      emoji: '🏆',
      text: 'Shoir shu hadis mazmunini she’rga solgan: suhbatda Payg‘ambar asl pahlavon kimligini so‘raydi; sahobalar kurashda g‘olib chiqqanni aytadi. Javob esa: odamda turfa kuch bor, lekin o‘z jahlini yenga olgan inson olamdagi haqiqiy pahlavondir.',
      memo: { e: '📒', d: 'Ko‘hna — eski, qadimiy. Roziyallohu anhu — Alloh undan rozi bo‘lsin.' },
    },
    {
      title: '2-hadis: Kamtarlik va kibr',
      emoji: '🙇',
      text: 'Horisa ibn Vahb rivoyati: jannat ahli — zaif va bechorahol, lekin so‘zining ustidan chiqadigan odamlar; do‘zax ahli — qo‘pol, gerdaygan, beqanoat va dimog‘dor odamlar.',
      table: {
        head: ['Maqtalgan', 'Qoralangan'],
        rows: [
          ['kamtar', 'gerdaygan, mag‘rur'],
          ['so‘zida turuvchi', 'qo‘pol'],
          ['qanoatli', 'beqanoat'],
          ['oddiy, sodda', 'dimog‘dor'],
        ],
      },
    },
    {
      title: 'Erkin Vohidov: «Kamtarlik»',
      emoji: '🫖',
      text: 'Shoir choynak va piyola misolida kamtarlikni ko‘rsatadi: choynak qanchalik mag‘rur tursa ham, choy quyishda piyolaga egiladi. Shuning uchun manmanlik, kibr-u havo kerak emas. Inson esa piyolani hamisha peshonasidan o‘padi.',
      quote: { text: 'Garchi shuncha magʻrur tursa ham, piyolaga egilar choynak.', by: 'Erkin Vohidov' },
      memo: { e: '🤔', d: 'She’rdagi qaysi obraz kamtarlik ramzi: egilgan choynakmi yoki o‘pilgan piyolami?' },
    },
    {
      title: '3-hadis: Chanqoq it va savob',
      emoji: '🐕',
      steps: [
        { e: '🥵', t: 'Chanqoq yo‘lovchi', d: 'Yo‘lda chanqab, quduqqa tushib suv ichdi.' },
        { e: '🐕', t: 'Tashna it', d: 'Chiqib qarasa, it chanqoqdan tuproq namini yalayapti.' },
        { e: '🥾', t: 'Mahsi to‘la suv', d: '«Bu it ham men kabi chanqabdi» deb, qayta tushib suv olib chiqdi.' },
        { e: '🌟', t: 'Mukofot', d: 'Alloh bu solih amali uchun gunohlarini kechirdi.' },
      ],
      memo: { e: '📒', d: 'Sahobalar so‘radi: hayvonga suv bersak ham savob bormi? Javob: har bir jonzotni sug‘orishda ajr (mukofot) bor.' },
    },
    {
      title: 'Hadis, she’r va hayot',
      emoji: '🎬',
      text: 'Bu hadisni A’zam O‘ktam «Savobning katta-kichigi yo‘q» she’rida hikoya qilgan. «Kichkina tabib» filmidagi hayvonlarga ozor beradigan «Hasanboy terminator»ga ham shu hadis katta saboq bo‘lardi.',
      cards: [
        { e: '😤', t: '1-hadis', d: 'Jahlni yengish' },
        { e: '🙇', t: '2-hadis', d: 'Kamtarlik' },
        { e: '💧', t: '3-hadis', d: 'Jonzotlarga mehr' },
      ],
    },
  ],

  /* ───────────── 9-dars. Hadislar (4–6) ───────────── */
  'ad5-hadis-2': [
    {
      title: '4-hadis: O‘zingga ravo ko‘rganni…',
      emoji: '🤲',
      text: 'Anas ibn Molik rivoyati: o‘zi uchun yaxshi ko‘rgan narsani birodari uchun ham ravo ko‘rmaguncha, hech kim mo‘min bo‘la olmaydi.',
      poem: {
        lines: ['Mo‘min ermastur, ulki iymondin', 'Ro‘zgorida yuz safo ko‘rgay,', 'Toki qardoshiga ravo ko‘rmas –', 'Har nekim o‘ziga ravo ko‘rgay.'],
        author: 'Alisher Navoiy',
      },
      memo: { e: '📒', d: 'Safo — yorug‘lik, ravshanlik. Qardosh — birodar, qarindosh.' },
    },
    {
      title: 'Faqat moddiy narsami?',
      emoji: '💞',
      tree: {
        root: 'Birodarimga ham ravo ko‘raman',
        branches: [
          { e: '🍞', t: 'Non va rizq', d: 'Moddiy yaxshilik.' },
          { e: '📚', t: 'Bilim', d: 'Bilganimni o‘rgataman.' },
          { e: '😊', t: 'Quvonch', d: 'Uning yutug‘iga sevinaman.' },
          { e: '🛡️', t: 'Hurmat', d: 'Uni ham o‘zimdek e’zozlayman.' },
        ],
      },
      memo: { e: '🏘️', d: 'Xalqimizdagi mos qadriyatlar: hashar, mehmondo‘stlik, qo‘ni-qo‘shnichilik, «osh-u non baham».' },
    },
    {
      title: '5-hadis: Kim haqliroq?',
      emoji: '👩‍👦',
      steps: [
        { e: '❓', t: '1-savol', d: 'Yaxshi muomalamga kim haqliroq? — «Onang!»' },
        { e: '❓', t: '2-savol', d: 'Yana kim? — «Onang!»' },
        { e: '❓', t: '3-savol', d: 'Yana kim? — «Onang!»' },
        { e: '❓', t: '4-savol', d: 'Yana kim? — «Otang!»' },
      ],
      memo: { e: '💡', d: 'Onaning uch marta takrorlanishi uning haqi qanchalik ulug‘ ekanini ko‘rsatadi.' },
    },
    {
      title: 'Abdulla Oripov: «Ona»',
      emoji: '🌷',
      text: 'Shoir bu hadisni she’rga solib, uning ma’nosi ustida uzoq o‘ylaganini aytadi. Uning xulosasi: ona — butun olamning qiblasi, chunki barcha insonlar, hatto payg‘ambarlar ham onadan tug‘ilgan.',
      memo: { e: '📒', d: 'Qibla — yuzlanadigan, intiladigan tomon; padar — ota.' },
    },
    {
      title: '6-hadis: Munofiqning uch belgisi',
      emoji: '🎭',
      table: {
        head: ['Belgi', 'Qarama-qarshi fazilat'],
        rows: [
          ['Gapirsa, yolg‘on gapiradi', 'rostgo‘ylik'],
          ['Va’da bersa, ustidan chiqmaydi', 'va’daga vafo'],
          ['Omonatga xiyonat qiladi', 'ishonchlilik'],
        ],
      },
      memo: { e: '📒', d: 'Munofiq — tili, dili, so‘zi va ishi bir-biriga to‘g‘ri kelmaydigan ikkiyuzlamachi odam.' },
    },
    {
      title: 'Navoiy: va’da — qarz',
      emoji: '🤝',
      poem: {
        lines: ['Kimki har kimga va’daye qildi,', 'Shart erur va’dag‘a vafo qilmoq.', 'Va’dakim qilding, o‘yladurkim dayn,', 'Farzdur qarzni ado qilmoq.'],
        author: 'Alisher Navoiy',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['dayn', 'qarz, burch'], ['farz', 'bajarilishi shart bo‘lgan ish'], ['vafo', 'so‘zda turish, sadoqat']],
      },
    },
  ],

  /* ───────────── 10-dars. Hadis va hikoya ───────────── */
  'ad5-hadis-hikoya': [
    {
      title: 'Hadis: nohaq mol',
      emoji: '⚖️',
      text: 'Abu Said Xudriy rivoyati: birovning molini egri, nohaq yo‘l bilan oladigan odam qancha yesa ham to‘ymaydigan mechkayga o‘xshaydi; o‘sha mol qiyomat kuni uning qallobligiga guvoh bo‘ladi.',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['egri yo‘l', 'noto‘g‘ri, halol bo‘lmagan yo‘l'],
          ['mechkay', 'ko‘p yeydigan, to‘ymas odam'],
          ['qalloblik', 'aldamchilik, firibgarlik'],
          ['guvoh', 'voqeani ko‘rgan, tasdiqlovchi'],
        ],
      },
    },
    {
      title: 'O‘tkir Hoshimov: «Girgitton buvi»ning yapon nevarasi',
      emoji: '🌰',
      text: 'Bu hikoya «Daftar hoshiyasidagi bitiklar» kitobidan. Muallif bolaligida, kuz kunlari, onasi bilan mehribon «Girgitton buvi»nikiga boradi. Hovlida devor tagida yong‘oqlar sochilib yotganini ko‘rib, tera boshlaydi. Buvi esa ularni qo‘lidan olib, devor osha qo‘shni tomonga otib yuboradi.',
      quote: { text: 'Birovning haqini o‘zidan so‘ramasdan olsa, gunoh bo‘ladi, girgitton!', by: 'O‘tkir Hoshimov' },
      memo: { e: '🎁', d: 'Lekin buvi «qizg‘anchiq» emas edi: bolani bostirmaga olib kirib, o‘z yong‘og‘idan do‘ppisini to‘ldirib berdi.' },
    },
    {
      title: 'Yillar o‘tib: Samarqand yo‘lida',
      emoji: '🍑',
      steps: [
        { e: '🚗', t: 'Mehmon', d: 'Muallif Yaponiya parlamenti rahbarlaridan biriga hamroh bo‘lib Samarqandga boradi.' },
        { e: '🍑', t: 'Shaftolizor', d: 'Yo‘l chetidagi bog‘dan shaftoli uzib, yuvib, mehmonga uzatadi.' },
        { e: '🙅', t: 'Rad javobi', d: 'Mehmon bosh chayqaydi: egasiga haq to‘lanmagan, so‘roqsiz olingan.' },
        { e: '💭', t: 'Xotira', d: 'Muallifning ko‘z oldiga yong‘oqlarni qo‘shniga otayotgan «Girgitton buvi» keladi.' },
      ],
    },
    {
      title: 'Hadis va hikoyaning umumiy jihati',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['Hadis', 'Hikoya'],
        rows: [
          { bad: 'Nohaq mol — qallobning guvohi', good: 'So‘roqsiz olingan yong‘oq — gunoh' },
          { bad: 'Egri yo‘l bilan olish qoralanadi', good: 'Yapon mehmon so‘roqsiz shaftolini yemaydi' },
          { bad: 'Halollik — iymon belgisi', good: 'Halollik — barcha xalqlarga xos fazilat' },
        ],
      },
      memo: { e: '🌏', d: 'Muallifning xulosasi: dunyodagi insonlar orasida insof-vijdoni bir-biriga o‘xshashlari oz emas.' },
    },
    {
      title: 'Nega qo‘shtirnoqda?',
      emoji: '✍️',
      text: '«Girgitton buvi» — asl ism emas, laqab: buvi hammaga «buving girgitton» deb mehr bilan murojaat qilgani uchun shunday atalgan. Sarlavhadagi «nevara» so‘zi ham ko‘chma ma’noda: yapon mehmon buviga qon-qarindosh emas, fe’l-atvoridagi halollik bilan unga «nevara» bo‘lib chiqdi.',
      table: {
        head: ['So‘z', 'Izohi'],
        rows: [
          ['tepki', 'bo‘yin shishadigan bolalar kasalligi (xalq nomi)'],
          ['irim', 'xalq orasidagi odat, ishonch'],
          ['gunoh', 'diniy-axloqiy jihatdan yomon ish'],
          ['ixlos', 'chin dildan mehr, ishonch'],
          ['tilmoch', 'tarjimon'],
        ],
      },
    },
    {
      title: 'Sinfda: ibratli hikoya to‘qiymiz',
      emoji: '🖋️',
      text: 'Guruhlar quyidagi ikki hadisdan birini tanlab, unga mos qisqa ibratli voqeani og‘zaki to‘qiydi va sinfga aytib beradi:',
      cards: [
        { e: '1️⃣', t: 'Ota-ona hurmati', d: 'Birovning ota-onasini so‘kkan odam o‘z ota-onasini haqorat qilgan bo‘ladi.' },
        { e: '2️⃣', t: 'Yaxshi axloq', d: 'Tarozida yaxshi axloqdan og‘irroq narsa yo‘q.' },
      ],
    },
  ],
};
