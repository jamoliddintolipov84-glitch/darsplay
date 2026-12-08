/* 6-sinf Adabiyot — 1–10-darslar (darslik: «Adabiyot 6», Z. Mirzayeva, K. Jalilov, RTM, 2022, 3–43-betlar).
   Zamonaviy asarlar (A. Qahhor, G‘. G‘ulom, O. Yoqubov, E. Malik) o‘z so‘zimiz bilan bayon qilingan; xalq maqol va qo‘shiqlari asl holida. Uyga vazifa yo‘q. */

import { AD6_MEDIA as M } from './ad6-media';

export const AD6_D1 = {
  /* ───────────── 1-dars. Kirish: badiiy matnni tahlil qilish bosqichlari ───────────── */
  'ad6-kirish': [
    {
      title: 'Badiiy asarni qanday o‘qiymiz?',
      emoji: '📖',
      rule: 'Adabiyot darslarida badiiy asarni uch bosqichli tahlil usuli bilan o‘qiymiz: mutolaadan oldin, mutolaa davomida va mutolaadan so‘ng.',
      ruleLabel: 'Asosiy usul',
      steps: [
        { e: '1', t: 'Mutolaadan oldin', d: 'Sarlavhaga e’tibor beramiz, tanish holatlarni eslaymiz, asar nima haqida bo‘lishini taxmin qilamiz.' },
        { e: '2', t: 'Mutolaa davomida', d: 'Voqealarni kuzatamiz, «Nima uchun?» deb so‘raymiz, keyingi voqeani taxmin qilamiz, xayolan «kino ko‘ramiz».' },
        { e: '3', t: 'Mutolaadan so‘ng', d: 'Oldingi va keyingi tasavvurni solishtiramiz, qahramonlarga baho beramiz, xulosa chiqaramiz.' },
      ],
    },
    {
      title: '«Nima qilib qo‘yding, Sherzod?»',
      emoji: '🏥',
      text: 'Erkin Malik hikoyasi bayoni: Solijon aka ko‘z shifoxonasida davolanib, uyiga ketishga ruxsat oladi, lekin shoshilmaydi. Uning xayoli jarrohlik xonasida — u yerda yosh do‘sti Ulug‘bek operatsiya qilinmoqda. Ulug‘bekning ko‘zini Sherzod ismli bola cho‘zma bilan otgan tosh jarohatlagan.',
      cards: [
        { e: '❓', t: 'Sarlavha savoli', d: 'Qachon birovga «Nima qilib qo‘yding?» deymiz?' },
        { e: '🤔', t: 'Taxmin', d: 'Solijon aka nega uyiga oshiqmayapti?' },
        { e: '🔍', t: 'Kuzatish', d: 'Uni «ipsiz bog‘lab turgan» narsa nima?' },
      ],
    },
    {
      title: 'Sherzod — faqat bezorimi?',
      emoji: '🪙',
      text: 'Tanganing ikki tomoni bo‘lganidek, qahramonning ham turli qirralari bor. Matndagi dalillarni ikkiga ajratamiz:',
      compare: {
        plain: true,
        labels: ['Matnda ochiq aytilgan', 'O‘ylashga undaydigan dalil'],
        rows: [
          { bad: 'Tinib-tinchimas, maktabga yolchitib bormaydi', good: 'Kamdan kam xursand bo‘lib yuradi' },
          { bad: 'Cho‘ntagi to‘la tosh, qo‘lida cho‘zma', good: 'Uyiga kirishga shoshilmaydi' },
          { bad: 'Qushlar ham undan bezillaydi', good: 'Uyida janjal, otasi ichadi' },
        ],
      },
      memo: { e: '💡', d: 'Balki kimdir Sherzod bilan do‘stlashib, uni foydali ishga qiziqtirganida, u boshqacha bo‘larmidi?' },
    },
    {
      title: 'Ism ham ma’no tashiydi',
      emoji: '🌟',
      tree: {
        root: 'Hikoyadagi ismlar',
        branches: [
          { e: '🔭', t: 'Ulug‘bek', d: 'Mirzo Ulug‘bek kabi yulduzlarni o‘rganmoqchi — aqlli, zehnli bola.' },
          { e: '🧭', t: 'Qutb yulduzi', d: 'Adashganlarga yo‘l ko‘rsatadi — Ulug‘bek ham adashganlarning yo‘lini yoritmoqchi edi.' },
          { e: '🦁', t: 'Sherzod', d: 'Ism «sher zoti» — kuch; lekin kuch yomon yo‘lga ketsa-chi?' },
          { e: '🕊️', t: 'Solijon', d: '«Solih» — yaxshi, to‘g‘ri yo‘ldagi inson.' },
        ],
      },
    },
    {
      title: 'Badiiy asar — matematik masala emas',
      emoji: '🎨',
      rule: 'Badiiy asar bo‘yicha savollarning odatda yagona to‘g‘ri javobi bo‘lmaydi. Har kim o‘z dunyoqarashi va tajribasidan kelib chiqib javob beradi va mustaqil xulosa chiqaradi.',
      ruleLabel: 'Xulosa',
      cards: [
        { e: '🗣️', t: 'Nutq', d: 'Qahramon nima deydi?' },
        { e: '🏃', t: 'Harakat', d: 'Nima qiladi?' },
        { e: '👕', t: 'Qiyofa', d: 'Qanday ko‘rinadi, nima kiyadi?' },
        { e: '🔑', t: 'Kalit so‘zlar', d: 'Muallif nimani takrorlaydi?' },
      ],
    },
  ],

  /* ───────────── 2-dars. Abdulla Qahhor. «O‘g‘ri»: muallif, tayyorgarlik ───────────── */
  'ad6-ogri-muallif': [
    {
      title: 'Abdulla Qahhor (1907–1968)',
      emoji: '✍️',
      facts: [
        { n: '1907', l: 'Qo‘qon atrofida bolaligi o‘tgan' },
        { n: 'O‘zMU', l: 'O‘rta Osiyo universitetida o‘qigan' },
        { n: 'Chexov', l: 'ustozim degan yozuvchi' },
      ],
    },
    {
      title: 'Chexovning «ko‘zoynagi»',
      emoji: '👓',
      text: 'Qahhor bolaligini «chalakam-chatti tush»ga o‘xshatadi. Chexov kitoblarini o‘qigach, go‘yo ustozi unga ko‘zoynak berib, o‘z xalqining o‘tmishiga nazar solishni o‘rgatgan. Shunda xotirada cho‘kib yotgan voqealar uyg‘ongan.',
      cards: [
        { e: '🐂', t: '«O‘g‘ri»', d: 'Ho‘kizi yo‘qolgan chol' },
        { e: '🌳', t: '«Tomoshabog‘»', d: 'O‘tmish hayotidan' },
        { e: '🤒', t: '«Bemor»', d: 'Mustaqil o‘qish uchun' },
        { e: '🍎', t: '«Anor»', d: 'Kambag‘al oila dardi' },
      ],
      memo: { e: '💭', d: 'Nega muallif bolalik xotiralarini «chalakam-chatti tush»ga o‘xshatgan? Tush ham to‘liq esda qolmaydi, bo‘lak-bo‘lak bo‘ladi.' },
    },
    {
      title: 'Hikoya qaysi davr haqida?',
      emoji: '🕰️',
      text: 'XIX asr oxiri — XX asr boshlarida O‘zbekiston hududining bir qismi Turkiston deb atalgan va Rossiya imperiyasi tarkibida bo‘lgan. Davr muhitini ko‘rsatish uchun muallif eskirgan so‘zlarni ishlatadi:',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['oqposhsho', 'Rossiya imperiyasi hukmdori'],
          ['ellikboshi', 'mahalla yoki ovul rahbari'],
          ['mingboshi', 'tuman yoki daha hokimi'],
          ['amin', 'bir necha qishloqni boshqargan amaldor'],
          ['pristav', 'politsiya boshlig‘i'],
          ['tilmoch', 'tarjimon'],
        ],
      },
    },
    {
      title: 'Amaldorlar zinapoyasi',
      emoji: '🪜',
      tree: {
        root: 'Qobil bobo kimlarga boradi?',
        branches: [
          { e: '1️⃣', t: 'Ellikboshi', d: 'Mahalla rahbari, Qobil boboning qo‘shnisi.' },
          { e: '2️⃣', t: 'Amin', d: 'Bir necha qishloq amaldori.' },
          { e: '3️⃣', t: 'Tilmoch', d: 'Pristavning tarjimoni.' },
          { e: '4️⃣', t: 'Pristav', d: 'Politsiya boshlig‘i.' },
        ],
      },
      memo: { e: '🔁', d: 'Oxirida yo‘l yana boshiga qaytadi: pristav — aminga, amin — ellikboshiga.' },
    },
    {
      title: 'Mutolaadan oldin',
      emoji: '🤔',
      steps: [
        { e: '💔', t: 'Eslang', d: 'Qadrli narsangizni yo‘qotganda qanday holga tushgansiz?' },
        { e: '🏷️', t: 'Sarlavha', d: 'Hikoya «O‘g‘ri» deb nomlangan. O‘g‘ri kim bo‘lishi mumkin?' },
        { e: '🔄', t: 'Qayting', d: 'Asarni o‘qib bo‘lgach, shu savolga yana javob bering va javoblarni solishtiring.' },
      ],
    },
  ],

  /* ───────────── 3-dars. «O‘g‘ri»: asar matni bilan ishlash ───────────── */
  'ad6-ogri-matn': [
    {
      title: 'Epigraf',
      emoji: '🏷️',
      quote: { text: 'Otning o‘limi – itning bayrami.', by: 'Maqol' },
      rule: 'Asar matnidan oldin keladigan va uning asosiy g‘oyasini ochib berishga xizmat qiladigan maqol yoki hikmatli so‘z epigraf deyiladi.',
      ruleLabel: 'Adabiy tushuncha',
      memo: { e: '🤔', d: 'Hikoyani o‘qib bo‘lgach, bu maqoldagi «ot» va «it» kimligini topamiz.' },
    },
    {
      title: 'Voqea boshlanishi',
      audio: M.ogriAudioZ,
      video: M.ogriAudio,
      emoji: '🐂',
      text: 'Tong qorong‘isida kampir og‘ilxonada ho‘kiz yo‘qligini, devor ko‘cha tomondan teshilganini ko‘radi. Dehqon uchun ho‘kiz — eng katta boylik: uy kuysa ham qayta qurish mumkin, ho‘kiz topish uchun esa uzoq yillar och-nahor yashash kerak bo‘ladi.',
      memo: { e: '😰', d: 'Qobil bobo yalangbosh, yalangoyoq titraydi, tizzalari bukiladi, ko‘zlari javdiraydi — bu uning qanchalik qo‘rqib, umidsizlanganini ko‘rsatadi.' },
    },
    {
      title: 'Kimga nima berdi?',
      emoji: '💰',
      compare: {
        plain: true,
        labels: ['Amaldor', 'Qobil bobo bergan «tortiq»'],
        rows: [
          { bad: 'Ellikboshi', good: 'Hamyonidagi bor puli' },
          { bad: 'Amin', good: '«Suyunchi» uchun pul' },
          { bad: 'Azayimxon', good: 'Yarim qop jiyda, uch tovoq jo‘xori, ikki kalava ip' },
          { bad: 'Tilmoch va pristav', good: 'Tovuqlar, yuzta tuxum, uch so‘m pul' },
        ],
      },
      memo: { e: '⚠️', d: 'Hech kim ho‘kizni qidirmadi — hammasi faqat «olish» bilan band.' },
    },
    {
      title: 'Aminning savollari',
      emoji: '🎭',
      text: 'Amin ho‘kiz haqida ma’nosiz savollar beradi: «Yo‘qolmasdan ilgari bormidi?», «Yaxshi ho‘kiz birov yetaklasa, keta beradimi?» U Qobil boboning dardini tushunmaydi, aksincha, ustidan kuladi.',
      sents: {
        title: 'Aminning nutqi',
        items: [
          { s: '{Yig‘lanmasin!|o‘zini juda baland qo‘yish, mensimaslik}' },
          { s: 'Borilsin, {arz qilinsin|buyruq ohangi}.' },
          { s: 'Suyunchidan {chashna olib kelinmadimi?|pora so‘rash}' },
        ],
      },
      memo: { e: '💡', d: 'Amin «Yig‘lama» yoki «Yig‘lamang» demaydi — majhul nisbatdagi «Yig‘lanmasin!» bilan o‘zini oddiy dehqondan ancha yuqori qo‘yadi.' },
    },
    {
      title: '«Kichkinagina» shart',
      emoji: '🪤',
      steps: [
        { e: '1', t: 'Ellikboshi o‘zgaradi', d: 'Endi u «Ho‘kiz topiladi» demaydi, «allaqachon so‘yib, kavush qilishgandir» deydi.' },
        { e: '2', t: 'Qaynata', d: 'Ellikboshi Qobil boboni qaynatasi Egamberdi paxtafurushga olib boradi.' },
        { e: '3', t: '«Mehribonlik»', d: 'Paxtafurush cholga bitta emas, ikkita ho‘kiz beradi.' },
        { e: '4', t: 'Shart', d: 'Sharti «kichkinagina» — u kuzda ma’lum bo‘ladi...' },
      ],
      memo: { e: '🤔', d: 'Shart nima bo‘lishi mumkin? Ehtimol, Qobil bobo hosilini paxtafurushga arzonga berishi, ya’ni qarzga botishi kerak bo‘ladi.' },
    },
  ],

  /* ───────────── 4-dars. «O‘g‘ri»: muhokama. Badiiy asar tili ───────────── */
  'ad6-ogri-muhokama': [
    {
      title: 'Hikoyadagi davr muammolari',
      emoji: '📋',
      compare: {
        plain: true,
        labels: ['Muammo', 'Hikoyadan misol'],
        rows: [
          { bad: 'Poraxo‘rlik', good: 'Ellikboshi, amin, tilmoch, pristav pul va sovg‘a oladi' },
          { bad: 'Savodsizlik', good: 'Qobil bobo haqqini bilmaydi, azayimxonga ishonadi' },
          { bad: 'Befarqlik', good: 'Hech bir amaldor ho‘kizni qidirmaydi' },
          { bad: 'Zulm va qaramlik', good: 'Paxtafurushning «kichkinagina» sharti' },
        ],
      },
    },
    {
      title: 'Asl o‘g‘ri kim?',
      emoji: '🕵️',
      text: 'Ho‘kizni o‘g‘irlagan odam noma’lum qoladi. Lekin Qobil boboni oxirgi chaqasigacha «shilgan»lar — amaldorlar. Hikoya sarlavhasi shuning uchun ko‘p ma’noli.',
      tree: {
        root: '«O‘g‘ri» kim?',
        branches: [
          { e: '🐂', t: 'Ho‘kiz o‘g‘risi', d: 'Devorni teshgan noma’lum kishi.' },
          { e: '🎩', t: 'Amaldorlar', d: 'Pora olib, cholni sarson qilganlar.' },
          { e: '💼', t: 'Paxtafurush', d: 'Yordam niqobida cholni qaram qilgan boy.' },
        ],
      },
    },
    {
      title: '«Ot» va «it» kim?',
      emoji: '🐎',
      compare: {
        plain: true,
        labels: ['Maqolda', 'Hikoyada'],
        rows: [
          { bad: 'Ot (o‘limi)', good: 'Qobil bobo — boshiga musibat tushgan dehqon' },
          { bad: 'It (bayrami)', good: 'Amaldorlar — birovning baxtsizligidan foyda ko‘radiganlar' },
        ],
      },
    },
    {
      title: 'Badiiy asar tili',
      emoji: '🖌️',
      rule: 'Rassom asarini bo‘yoq bilan, haykaltarosh tosh yoki bronza bilan, yozuvchi esa so‘z bilan yaratadi. Muallif tanlagan so‘zlar qahramon va voqealarni tasavvur qilishga, «his qilishga» yordam beradi.',
      ruleLabel: 'Adabiy tushuncha',
      compare: {
        plain: true,
        labels: ['Rassom (P. Benkov, «Kuzgi hovli»)', 'Yozuvchi (A. Qahhor, «Dahshat»)'],
        rows: [{ bad: 'Daraxtlarning egilishi, barglarning sochilishi', good: 'Shamol «chiyillaydi», «g‘uvullaydi», «vishillaydi»' }],
      },
    },
    {
      title: 'Tasvir orqali xarakter',
      emoji: '🔎',
      compare: {
        plain: true,
        labels: ['Qahramon tasviri', 'Xarakteri'],
        rows: [
          { bad: 'Amin og‘zini ochmay kekiradi, bag‘baqasini osiltirib kuladi', good: 'Qorni to‘q, och odam bilan ishi yo‘q' },
          { bad: 'Ellikboshi ustunni qimirlatib ko‘radi, past tovushda gapiradi', good: 'Ayyor, o‘zini yordamchi qilib ko‘rsatadi' },
          { bad: 'Qobil bobo qo‘l qovushtirib, yig‘lab ergashadi', good: 'Sodda, ojiz, haqqini talab qila olmaydi' },
        ],
      },
    },
    {
      title: 'Hikoyadagi maqol va iboralar',
      audio: M.bemorAudio,
      video: M.bemor,
      emoji: '💬',
      cards: [
        { e: '🐈', t: 'Tekinga mushuk oftobga chiqmaydi', d: 'Hech kim bepul yordam bermaydi.' },
        { e: '🥄', t: 'Quruq qoshiq og‘iz yirtadi', d: 'Quruq qo‘l bilan ish bitmaydi.' },
        { e: '🎁', t: 'Berganga bitta ham ko‘p, olganga o‘nta ham oz', d: 'Ochko‘zlik chegarasizligi.' },
        { e: '⚔️', t: 'O‘ynashmagil arbob bilan — seni urar har bob bilan', d: 'Amaldor bilan bahslashish xavfli.' },
      ],
      memo: { e: '🎨', t: 'Guruhda', d: 'Hikoyadan bitta epizodni tanlab rasm chizing va taqdim eting.' },
    },
  ],

  /* ───────────── 5-dars. G‘afur G‘ulom. «Shum bola»: muallif, tayyorgarlik ───────────── */
  'ad6-shumbola-muallif': [
    {
      title: 'G‘afur G‘ulom (1903–1966)',
      emoji: '😄',
      facts: [
        { n: '1903', l: 'Toshkentda tug‘ilgan' },
        { n: '9 yosh', l: 'otasidan ayrilgan' },
        { n: '15 yosh', l: 'onasidan ayrilgan' },
      ],
    },
    {
      title: 'Og‘ir bolalik',
      emoji: '🧒',
      text: 'G‘afur G‘ulom tarjimayi holida otasi «Mirzo» va «G‘ulom» taxalluslari bilan she’r yozganini eslaydi. Yetim qolgach, ro‘zg‘or uning zimmasiga tushgan.',
      steps: [
        { e: '👞', t: 'Etikdo‘zga shogird', d: 'bo‘lmadi' },
        { e: '🛒', t: 'Aravakash', d: 'bo‘lmadi' },
        { e: '🍎', t: 'Olma bog‘ida qo‘riqchi', d: 'bo‘lmadi' },
        { e: '🔨', t: 'Mix yasash', d: 'avval tuzuk, keyin tirikchilik o‘tmadi' },
      ],
      memo: { e: '📚', d: 'Oliy o‘quv yurtida o‘qiy olmagan, lekin mustaqil o‘qib, xalqning sevimli ijodkoriga aylangan.' },
    },
    {
      title: '«Shum bola» va «sho‘x bola»',
      emoji: '🤸',
      compare: {
        plain: true,
        labels: ['Sho‘x bola', 'Shum bola'],
        rows: [
          { bad: 'O‘yinqaroq, quvnoq', good: 'Ayyor, hiylakor, topqir' },
          { bad: 'Zararsiz hazil qiladi', good: 'Ba’zan aldaydi, lekin ko‘pincha zolimni jazolaydi' },
          { bad: 'Kattalar kuladi', good: 'Kattalar hayron qoladi' },
        ],
      },
    },
    {
      title: 'Asar qaysi davrda?',
      emoji: '🗺️',
      text: 'Voqealar XX asr boshlarida Toshkent atrofidagi qishloqlarda bo‘lib o‘tadi. Qahramon onasining qattiq koyishidan ranjib, uyidan chiqib ketadi va pul topish ilinjida turli ishlarga qo‘l uradi.',
      table: {
        head: ['Eski so‘z', 'Ma’nosi'],
        rows: [
          ['bo‘lis', 'hokim, boshliq'],
          ['baytal', 'urg‘ochi ot'],
          ['qulun', 'otning bolasi'],
          ['g‘ayribuddiyor', 'musofir, begona yurtlik'],
          ['pud', 'taxminan 17 kg og‘irlik o‘lchovi'],
          ['qadoq', 'taxminan 410 g og‘irlik o‘lchovi'],
        ],
      },
    },
    {
      title: 'Mutolaadan oldin',
      emoji: '🎨',
      steps: [
        { e: '🧑', t: 'Tasavvur qiling', d: '«Shum bola» qanday ko‘rinishda? Kiyimi, yuzi, harakatlari...' },
        { e: '🏘️', t: 'Eslang', d: 'Mahallangizda shum bolalarni uchratganmisiz? Ular nimasi bilan boshqacha?' },
        { e: '🔄', t: 'Qiyoslang', d: 'O‘qib bo‘lgach, avvalgi va keyingi tasavvurni solishtiring.' },
      ],
    },
  ],

  /* ───────────── 6-dars. «Shum bola»: asar matni bilan ishlash ───────────── */
  'ad6-shumbola-matn': [
    {
      title: 'Daryo bo‘yida',
      video: M.shumBolaYt,
      emoji: '🌊',
      text: 'Bayon: uydan ketgan bola qayerga borayotganini o‘zi ham bilmaydi, beqarorligidan afsuslanadi. Shom yaqinida oldidan katta daryo — Kalas chiqib qoladi. U yo‘lovchi kutib, qo‘shiq kuylaydi:',
      poem: {
        lines: ['Daryo toshqin, suvlar to‘lqin,', 'O‘tolmayman-a, yor-yor.', 'Otim oriq, manzil uzoq,', 'Yetolmayman-a, yor-yor.'],
        author: 'Xalq qo‘shig‘i',
      },
      memo: { e: '🤔', d: 'Yoshiga to‘g‘ri kelmaydigan xalq qo‘shig‘ini bola tilidan aytish bilan muallif uning sho‘xligini va yo‘l mashaqqatini birdan ko‘rsatadi.' },
    },
    {
      title: 'Sariboy bo‘lisning xizmatkori',
      emoji: '🍎',
      steps: [
        { e: '🐴', t: 'Xiralik', d: 'Uzumchi cholning baytaliga «yopishib», daryodan o‘tib oladi.' },
        { e: '🥣', t: 'Qo‘shxona', d: 'Boyning yigirmata xizmatkori uni mehribonlik bilan qabul qiladi, go‘ja beradi.' },
        { e: '⚖️', t: 'Haq', d: 'Boy oyiga xom-pishiq aralash 2 pud-u 17 qadoq olma berishga «rozi» bo‘ladi.' },
        { e: '🤥', t: 'Shart', d: 'Bola oldindan «aybini» aytadi: «Ba’zan beixtiyor yolg‘on gapirib qo‘yaman».' },
      ],
    },
    {
      title: '«Innaykeyin»',
      emoji: '😠',
      text: 'Sariboy — ziqna, qattiqqo‘l. Har gapdan keyin «innaykeyin?» («undan keyin-chi?») deb so‘raydi, javob topolmagan xizmatkor qamchi yeydi. Boy qimorda yutgan bog‘da qolib ketgach, olmalar to‘kilib, xizmatkorlar och qoladi. Uni chaqirib kelish uchun qur’a tashlanadi — chek Shum bolaga chiqadi.',
    },
    {
      title: 'Yolg‘on zanjiri',
      emoji: '🔗',
      text: 'Shum bola «innaykeyin»ning tinkasini quritadi: har savolga bitta yangi «falokat» bilan javob beradi.',
      steps: [
        { e: '🔪', t: 'Pichoq sindi', d: 'Tozi itning terisini shilayotganda.' },
        { e: '🐕', t: 'It o‘ldi', d: 'O‘lgan ot go‘shtidan ko‘p yeb.' },
        { e: '🐎', t: 'Uloqchi ot o‘ldi', d: 'Aravaga qo‘shib suv tashishganda zo‘riqib.' },
        { e: '🔥', t: 'O‘t ketdi', d: 'Qo‘rg‘on, ombor, og‘ilxona yondi.' },
        { e: '🕯️', t: 'Sham', d: 'Arvohga sham yoqilganda — chunki kenja o‘g‘il «o‘lgan».' },
        { e: '👶', t: '«Xushxabar»', d: 'Hali erga tegmagan qizining farzandi bo‘libdi...' },
      ],
      memo: { e: '😵', d: 'Boy hushidan ketadi. Aslida hech narsa sodir bo‘lmagan — o‘g‘li ham sog‘-salomat.' },
    },
    {
      title: 'Yakun',
      emoji: '🎒',
      compare: {
        plain: true,
        labels: ['Boy', 'Shum bola'],
        rows: [
          { bad: '«Bu o‘sha yolg‘oningmi?»', good: '«Lekin hammasi emas edi»' },
          { bad: 'Yigirma qamchi uradi va haydaydi', good: 'Haqqini talab qiladi' },
          { bad: 'Qurt tushgan olmadan 2 pud beradi', good: 'Shunga ham shukr qilib yo‘lga tushadi' },
        ],
      },
      memo: { e: '🤔', d: 'Suhbat uzilmaganda, Shum bola «yolg‘on»ni yana qanday davom ettirishi mumkin edi?' },
    },
  ],

  /* ───────────── 7-dars. «Shum bola»: muhokama. Yumoristik asar. Voqealar bayoni ───────────── */
  'ad6-shumbola-muhokama': [
    {
      title: 'Yumoristik asar',
      emoji: '😂',
      rule: 'Yumoristik asarda hayotdagi ayrim nuqsonlar, kishilardagi kamchiliklar yengil kulgi (yumor) orqali tanqid qilinadi. Yozuvchi tanqid qilingan kamchiliklarni tuzatishga da’vat etadi.',
      ruleLabel: 'Adabiy tushuncha',
      cards: [
        { e: '📜', t: 'Muqimiy', d: 'Hajviy she’rlar' },
        { e: '😄', t: 'G‘afur G‘ulom', d: '«Shum bola»' },
        { e: '✍️', t: 'Abdulla Qahhor', d: 'Hajviy hikoyalar' },
        { e: '🎭', t: 'Said Ahmad', d: 'Yumorga boy asarlar' },
      ],
    },
    {
      title: 'Kulgi ortida nima tanqid qilinadi?',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['Kulgili joy', 'Tanqid qilingan illat'],
        rows: [
          { bad: 'Har gapga «innaykeyin?»', good: 'Boyning qo‘polligi, zulmi' },
          { bad: 'Oyiga xom-pishiq olma «haq»', good: 'Ziqnalik, adolatsizlik' },
          { bad: 'Qimorda bog‘ yutib olish', good: 'Boylikka hirs, axloqsizlik' },
          { bad: 'Xizmatkorlar boydan qo‘rqib, och qoladi', good: 'Qo‘rquv va qaramlik' },
        ],
      },
    },
    {
      title: 'Voqealar kimning tilidan aytiladi?',
      emoji: '🗣️',
      rule: 'Badiiy asarda voqealar uchinchi shaxs nomidan — chetdan kuzatayotgan «begona» tilidan yoki birinchi shaxs nomidan — voqeaning bevosita ishtirokchisi tilidan bayon qilinishi mumkin. Voqeani aytib beruvchi roviy (hikoyachi) deyiladi.',
      ruleLabel: 'Adabiy tushuncha',
      compare: {
        plain: true,
        labels: ['Birinchi shaxs', 'Uchinchi shaxs'],
        rows: [
          { bad: 'X. To‘xtaboyev, «Shirin qovunlar mamlakati»: Akbar o‘zi gapiradi', good: 'F. Musajon, «Yomg‘ir»: Erkinjon haqida chetdan aytiladi' },
          { bad: 'Hikoyachining munosabati seziladi', good: 'Hikoyachi voqeaga aralashmaydi' },
          { bad: '«Men», «biz»', good: '«U», «ular»' },
        ],
      },
    },
    {
      title: 'Nega «Shum bola» birinchi shaxsda?',
      emoji: '👦',
      cards: [
        { e: '😊', t: 'Samimiylik', d: 'Bola o‘z sarguzashtini o‘zi aytsa, ishonarli va qiziqarli.' },
        { e: '👀', t: 'Bola nigohi', d: 'Davr muammolari yetim bola ko‘zi bilan yanada achchiq ko‘rinadi.' },
        { e: '😂', t: 'Yumor', d: 'O‘z «aybi»ni maqtanib aytishi kulgi uyg‘otadi.' },
      ],
      memo: { e: '✍️', t: 'Mashq', d: 'Sariboyni aldash voqeasini uchinchi shaxs nomidan aytib ko‘ring. Nima o‘zgardi?' },
    },
    {
      title: 'Bahs: to‘g‘ri qildimi?',
      audio: M.ogriginaAudio,
      video: M.ogriginaBolam,
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ha, to‘g‘ri qildi', 'Yo‘q, noto‘g‘ri'],
        rows: [
          { bad: 'Zolim boydan och xizmatkorlarni qutqardi', good: 'Yolg‘on — baribir yolg‘on' },
          { bad: 'Shartni oldindan aytgan edi', good: 'Boyning oilasini ham qayg‘uga soldi' },
          { bad: 'Kulgi orqali adolatsizlikni fosh qildi', good: 'O‘zi ham jazo oldi va ishsiz qoldi' },
        ],
      },
      memo: { e: '📝', t: 'Juft bo‘lib', d: 'Parchani qismlarga ajratib, har biriga sarlavha qo‘ying.' },
    },
  ],

  /* ───────────── 8-dars. Asar va filmdagi obrazlarni solishtirish ───────────── */
  'ad6-shumbola-film': [
    {
      title: '«Shum bola» filmi (1977)',
      video: M.shumBolaFilmYt,
      emoji: '🎬',
      text: '«O‘zbekfilm» kinostudiyasi G‘afur G‘ulom qissasi asosida film suratga olgan. Asar sahnada ham qo‘yilgan.',
      table: {
        head: ['Rol', 'Ijrochi'],
        rows: [
          ['Shum bola (film)', 'Abduraim Abduvahobov'],
          ['Sariboy (film)', 'Vohid Qodirov'],
          ['Shum bola (spektakl)', 'Xayrulla Sa’diyev'],
        ],
      },
    },
    {
      title: 'Kitob va kino: farq nimada?',
      emoji: '🎞️',
      compare: {
        plain: true,
        labels: ['Kitobda', 'Kinoda'],
        rows: [
          { bad: 'So‘z orqali tasvirlanadi', good: 'Tasvir, ovoz, musiqa orqali' },
          { bad: 'Qahramonni o‘zimiz tasavvur qilamiz', good: 'Aktyor qiyofasini ko‘ramiz' },
          { bad: 'Qahramonning ichki o‘ylarini o‘qiymiz', good: 'O‘ylar yuz ifodasi va harakatda' },
          { bad: 'Hamma voqea batafsil', good: 'Ba’zi voqealar qisqartiriladi yoki qo‘shiladi' },
        ],
      },
    },
    {
      title: '1-guruh: Shum bola',
      emoji: '👦',
      table: {
        head: ['Belgi', 'Asarda', 'Kinoda'],
        rows: [
          ['Nutqi', 'Ustamon, maqol va iboralarga boy', 'Kuzating va yozing'],
          ['Tashqi qiyofasi', 'Kam tasvirlangan — o‘zimiz tasavvur qilamiz', 'Kuzating va yozing'],
          ['Harakatlari', 'Topqir, chaqqon, hiylakor', 'Kuzating va yozing'],
          ['Xarakteri', 'Shum, lekin mehnatkash va hazilkash', 'Kuzating va yozing'],
        ],
      },
    },
    {
      title: '2-guruh: Sariboy',
      emoji: '🧔',
      table: {
        head: ['Belgi', 'Asarda', 'Kinoda'],
        rows: [
          ['Nutqi', '«Innaykeyin?», so‘kinish', 'Kuzating va yozing'],
          ['Tashqi qiyofasi', 'Kalla go‘shti bilan nonushta, saman ot', 'Kuzating va yozing'],
          ['Harakatlari', 'Qamchi uradi, hushidan ketadi', 'Kuzating va yozing'],
          ['Xarakteri', 'Ziqna, qo‘pol, qimorboz', 'Kuzating va yozing'],
        ],
      },
    },
    {
      title: 'Xulosa savollari',
      emoji: '💭',
      cards: [
        { e: '🎯', t: 'Mos keldimi?', d: 'Aktyor siz tasavvur qilgan qahramonga o‘xshadimi?' },
        { e: '➕', t: 'Nima qo‘shilgan?', d: 'Kinoda kitobda bo‘lmagan qanday lavha bor?' },
        { e: '➖', t: 'Nima tushib qolgan?', d: 'Kitobdagi qaysi o‘rin kinoda yo‘q?' },
        { e: '⭐', t: 'Qaysi biri kuchli?', d: 'Sizga qaysi biri ko‘proq ta’sir qildi? Nega?' },
      ],
    },
  ],

  /* ───────────── 9-dars. 1-BSB. Taassurot yozish ───────────── */
  'ad6-bsb-1': [
    {
      title: '1-BSB. Taassurot yozish',
      emoji: '📝',
      text: '«O‘g‘ri» yoki «Shum bola» asaridan olgan taassurotingiz haqida yozasiz.',
      facts: [
        { n: '50', l: 'ball' },
        { n: '2', l: 'asardan biri' },
        { n: '4', l: 'qism' },
      ],
    },
    {
      title: 'Taassurot nima?',
      emoji: '💭',
      rule: 'Taassurot — asar o‘quvchida qoldirgan his-tuyg‘u, fikr va xulosalar. Taassurot yozganda faqat mazmunni qayta aytmay, o‘z munosabatingizni dalillar bilan bildirasiz.',
      ruleLabel: 'Tushuncha',
      compare: {
        plain: true,
        labels: ['Qayta hikoya qilish', 'Taassurot'],
        rows: [
          { bad: 'Qobil boboning ho‘kizi yo‘qoldi.', good: 'Qobil boboning titrashini o‘qib, yuragim achishdi.' },
          { bad: 'Shum bola boyni aldadi.', good: 'Shum bolaning topqirligi meni kuldirdi, lekin yolg‘onini oqlay olmadim.' },
        ],
      },
    },
    {
      title: 'Reja',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Kirish', d: 'Asar nomi, muallifi, qachon o‘qiganingiz.' },
        { e: '2', t: 'Eng ta’sirli lavha', d: 'Qaysi o‘rin esingizda qoldi va nega?' },
        { e: '3', t: 'Qahramonlarga munosabat', d: 'Kimni yoqtirdingiz, kimni yoqtirmadingiz? Dalil keltiring.' },
        { e: '4', t: 'Xulosa', d: 'Asardan nimani o‘rgandingiz?' },
      ],
    },
    {
      title: 'Yordamchi iboralar',
      emoji: '🧰',
      cards: [
        { e: '💬', t: 'Boshlash', d: '«Men yaqinda ... asarini o‘qidim.»' },
        { e: '😮', t: 'His', d: '«Eng ko‘p meni ... hayratga soldi.»' },
        { e: '🔍', t: 'Dalil', d: '«Buni ... degan joyda ko‘rish mumkin.»' },
        { e: '🏁', t: 'Xulosa', d: '«Bu asar menga ... ni o‘rgatdi.»' },
      ],
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📊',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Asar mazmunini to‘g‘ri tushungan', '10'],
          ['Shaxsiy munosabat va his-tuyg‘u', '10'],
          ['Fikrlar matndan dalillangan', '10'],
          ['Tuzilish: kirish, asosiy qism, xulosa', '10'],
          ['Imlo va ifoda', '10'],
          ['Jami', '50'],
        ],
      },
    },
  ],

  /* ───────────── 10-dars. Odil Yoqubov. «Yaxshilik»: muallif va matn ───────────── */
  'ad6-yaxshilik-matn': [
    {
      title: 'Odil Yoqubov (1926–2009)',
      emoji: '✍️',
      text: 'Qozog‘istonda tug‘ilgan, avval rus, keyin o‘zbek maktabida o‘qigan. Rus adabiyotini erta yoshdan asliyatda o‘qigan. 10 yoshida otasidan ayrilgan; Ikkinchi jahon urushi yillarida yoshini katta ko‘rsatib, frontga ketgan. Urushdan keyin Toshkent davlat universitetida o‘qigan.',
      memo: { e: '🌾', d: 'Urush yillarini u shunday eslaydi: o‘qishni tashlab ketmon olishgan, yer haydashgan, g‘alla o‘rishgan va qoraxatlar kelganda ayollarning faryodiga guvoh bo‘lishgan.' },
    },
    {
      title: 'Urush va front orti',
      emoji: '✉️',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['front', 'urush bo‘layotgan hudud'],
          ['qoraxat', 'jangchi halok bo‘lgani haqidagi xabar'],
          ['gospital', 'harbiylar shifoxonasi'],
          ['okop', 'askarlarni o‘qdan pana qiladigan chuqurlik'],
          ['snaryad', 'to‘p o‘qi'],
        ],
      },
      memo: { e: '📨', d: 'Frontdan keladigan maktublar odatda uchburchak shaklida bo‘lgan.' },
    },
    {
      title: 'Hikoya mazmuni (bayon)',
      audio: M.yaxshilikRadioZ,
      video: M.yaxshilikYt,
      emoji: '📖',
      steps: [
        { e: '💒', t: 'To‘y', d: 'Mansurning tog‘asi urushga ketishi arafasida Munavvarga uylanadi.' },
        { e: '🌾', t: 'Kutish', d: 'Kelinoyi dashtda ishlaydi; Mansur xatlarni eltadi, u «chin g‘amxo‘rim» deb erkalaydi.' },
        { e: '🏥', t: 'Xat uziladi', d: 'Tog‘a yarador bo‘lib gospitalga olib ketilgani aytiladi, keyin darak yo‘q.' },
        { e: '🌙', t: 'Tush', d: 'Kelinoyi «Bugun xat keladi» deb tush ko‘radi; Mansur ham shuni tilaydi.' },
        { e: '📬', t: 'Pochtachi', d: 'Mansur «Tog‘amdan xat!» deb chopadi — lekin bu qoraxat edi.' },
        { e: '💔', t: 'Kechirilmagan «yaxshilik»', d: 'Kelinoyi Mansurni kechira olmaydi va o‘z eliga qayrilib qaramay ketadi.' },
      ],
    },
    {
      title: 'Mansurning kelinoyisi',
      emoji: '👩',
      compare: {
        plain: true,
        labels: ['Tashqi qiyofa', 'Ichki dunyo'],
        rows: [
          { bad: 'Novcha, uzunchoq yuzli, nozik', good: 'O‘ychan, ma’yus, bo‘lakcha g‘amginlik' },
          { bad: 'Oliy ma’lumotli shahar qizi', good: 'Eski udumlarni hurmat qiladi, qaynonasini xafa qilmaydi' },
          { bad: 'Dashtda ozib-qorayadi', good: 'Qizlarga xat va she’r yozib beradi — hamma uni sevadi' },
        ],
      },
    },
    {
      title: 'O‘xshatishlarni topamiz',
      emoji: '🪞',
      sents: {
        items: [
          { s: 'Kelinoyim xuddi olis joyga tushib qolgan {kiyik bolasiga o‘xshar|yolg‘izlik, begonalik}.' },
          { s: 'Xat qorong‘i tunda {oftob chiqqanday|umid} hammaning dilini to‘ldirdi.' },
          { s: 'U {bolta teggan yosh niholday|qayg‘u, sinish} ikki bukilib qoldi.' },
          { s: 'O‘rnimda {qoqqan qoziqday|qotib qolish} qotib qoldim.' },
        ],
      },
      memo: { e: '💡', d: 'O‘xshatish haqida keyingi darsda batafsil gaplashamiz.' },
    },
  ],
};
