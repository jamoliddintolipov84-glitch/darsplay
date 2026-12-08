/* 6-sinf Ona tili — 81–90-darslar (darslik: «Ona tili 6», RTM, 2022, 144–161-betlar).
   Darslikdagi zamonaviy matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT6_D9 = {
  /* ───────────── 81-dars. Hadisga sharh. Ko‘p ma’noli so‘zlar ───────────── */
  'ot6-81': [
    {
      title: '«Bir hadis hikmati»',
      emoji: '📜',
      text: 'Imom Termiziy rivoyat qilgan hadis va uning sharhi (144-bet, Shayx Muhammad Sodiq Muhammad Yusufning «Hadis va hayot» kitobidan — bayon). Hadisda faqat ikki narsada «hasad» (havas) qilish mumkinligi aytiladi.',
      cards: [
        { e: '💰', t: '1-holat', d: 'Mol-dunyo berilgan odam uni to‘g‘ri, yaxshilik yo‘lida sarflasa.' },
        { e: '📚', t: '2-holat', d: 'Ilm berilgan odam unga amal qilsa va boshqalarga o‘rgatsa.' },
      ],
    },
    {
      title: 'Hasad va havas',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Hasad (yomon)', 'Havas — g‘ibta (yaxshi)'],
        rows: [
          { bad: 'birovdagi ne’matning yo‘q bo‘lishini orzu qilish', good: 'birovdagi ne’mat o‘zida ham bo‘lishini orzu qilish' },
          { bad: 'gunoh, illat', good: 'yaxshilikka undaydi' },
          { bad: '«Unda bo‘lmasin»', good: '«Menda ham bo‘lsin»' },
        ],
      },
    },
    {
      title: 'Hadisdan olinadigan foydalar',
      emoji: '💡',
      list: ['mol-dunyoni to‘g‘ri yo‘lda sarflashga targ‘ib;', 'boyligi yo‘qlar ham yaxshilik qilishni orzu qilishiga targ‘ib;', 'ilmga amal qilib, uni odamlarga o‘rgatishga amr;', 'boshqalarni ham ilm olishga undash.'],
      reveal: [
        { q: '«Ilmi ila hukm chiqarsa» nimani anglatadi?', a: 'Ilm talab qilgan narsaga o‘zi amal qilish va odamlarni ham shunga chaqirish.' },
      ],
    },
    {
      title: 'Ko‘p ma’noli so‘zlar',
      emoji: '🌳',
      rule: 'Bir necha ma’noga ega bo‘lgan so‘zlar ko‘p ma’noli so‘zlar deyiladi. Ularning qaysi ma’noda kelgani gapdan, matndan bilinadi.',
      table: {
        head: ['So‘z', 'Ma’nolari'],
        rows: [
          ['rivoyat', '1) og‘zaki hikoya; 2) shariat asosidagi hukm; 3) o‘g‘izdagi gap'],
          ['zavol', '1) kun og‘gan payt; 2) yo‘q bo‘lish, mahv bo‘lish; 3) ofat, kushanda'],
          ['ne’mat', '1) in’om etilgan yegulik; 2) ezgu ish, yaxshi narsa'],
          ['hukm chiqarmoq', '1) xulosa yasamoq; 2) jazo yoki qaror belgilamoq'],
        ],
      },
    },
    {
      title: 'Ma’nodoshlar bilan',
      emoji: '🔄',
      compare: {
        plain: true,
        labels: ['Matndagi so‘z', 'Ma’nodoshi'],
        rows: [
          { bad: 'aslida', good: 'asli, aslan' },
          { bad: 'ne’mat', good: 'in’om, baraka' },
          { bad: 'gohida', good: 'ba’zan, ayrim paytda' },
          { bad: 'orzu qilish', good: 'istash, xohlash' },
        ],
      },
    },
    {
      title: 'Gap tuzamiz',
      emoji: '✍️',
      mission: { t: 'Bir so‘z — bir necha ma’no', d: '«zavol», «ne’mat», «hukm chiqarmoq» so‘zlarining har biri bilan matndan tashqaridagi ma’nosida bittadan gap tuzing. Hadisdan olgan 2 ta o‘z xulosangizni ham yozing.', sec: 480 },
    },
  ],

  /* ───────────── 82-dars. Imom Buxoriy haqida. Atoqli otlar ───────────── */
  'ot6-82': [
    {
      title: 'Yosh Buxoriy va o‘n besh ming hadis',
      emoji: '🧠',
      text: 'Rivoyat (146–147-betlar, «Odoblar xazinasi»dan — bayon). Yosh Buxoriy Basradagi darslarda hech narsa yozmas edi. Sheriklari uni koyishdi. O‘n olti kundan so‘ng u ulardan yozganlarini o‘qishni so‘radi va o‘n besh mingdan ortiq hadisning hammasini yoddan aytib berdi. Do‘stlari o‘z yozuvlaridagi xatolarni uning aytganiga qarab tuzatib olishdi.',
      memo: { e: '💡', t: 'Xulosa', d: 'Shundan so‘ng hech kim undan o‘zib keta olmasligini tan oldilar.' },
    },
    {
      title: 'Ism, nisba, taxallus',
      emoji: '🏷️',
      table: {
        head: ['Qism', 'Ma’nosi', 'Misol'],
        rows: [
          ['Abu', 'falonchining otasi', 'Abu Abdulloh — Abdullohning otasi'],
          ['ibn', 'falonchining o‘g‘li', 'ibn Ismoil — Ismoilning o‘g‘li'],
          ['joy nisbasi', 'tug‘ilgan joy', 'Termiziy (termizlik), Buxoriy'],
          ['kasb', 'kasbi', 'Gulxaniy (go‘laxlik — hammomda o‘t yoquvchi)'],
          ['taxallus', 'tanlangan adabiy nom', 'Navoiy («navo» — kuy)'],
          ['unvon', 'lavozim', 'Yusuf Xos Hojib'],
        ],
      },
      memo: { e: '📖', t: 'To‘liq ism', d: 'Abu Abdulloh Muhammad ibn Ismoil ibn Ibrohim ibn al-Mug‘iyra al-Buxoriy.' },
    },
    {
      title: 'Atoqli otlar imlosi',
      emoji: '✏️',
      rule: 'Atoqli otlar (kishi ismi, taxallus, joy, kitob nomi) bosh harf bilan yoziladi. Kitob, gazeta, asar nomlari qo‘shtirnoqqa olinadi: «Al-adab al-mufrad», «Hadis va hayot».',
      compare: {
        rows: [
          { bad: 'imom buxoriy', good: 'Imom Buxoriy', why: 'Ism va nisba bosh harf bilan.' },
          { bad: 'basra', good: 'Basra', why: 'Joy nomi bosh harf bilan.' },
          { bad: 'Hadis va hayot kitobi', good: '«Hadis va hayot» kitobi', why: 'Kitob nomi qo‘shtirnoqda.' },
          { bad: 'alisher navoiy', good: 'Alisher Navoiy', why: 'Ism va taxallus bosh harf bilan.' },
        ],
      },
    },
    {
      title: 'So‘z turkumlari',
      emoji: '🧩',
      sents: {
        items: [
          { s: '{Ular|olmosh} yozganlarini {chiqarishgan edi|fe’l}, {o‘n besh mingdan|son} ziyod {hadis|ot} chiqdi.' },
          { s: '{Yosh|sifat} Buxoriy {hammasini|olmosh} yoddan {aytib berdi|fe’l}.' },
        ],
      },
    },
    {
      title: 'Ko‘makchi fe’lning ma’nosi',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['Ko‘makchi fe’l bilan', 'Sodda fe’l bilan'],
        rows: [
          { bad: 'yoddan aytib berdi', good: 'yoddan aytdi' },
          { bad: 'to‘g‘rilab olishdi', good: 'to‘g‘rilashdi' },
          { bad: 'ko‘paytirib yubordingiz', good: 'ko‘paytirdingiz' },
        ],
      },
      memo: { e: '💡', t: 'Farq', d: '«berdi» — birov uchun bajarish, «olishdi» — o‘zi uchun, «yubordingiz» — haddan oshib, kutilmaganda.' },
    },
    {
      title: 'Taxallus nimaga kerak?',
      emoji: '✍️',
      mission: { t: 'Taxalluslar', d: '«Adabiyot» darsligingizdagi 3 ta shoir yoki yozuvchining ismi va taxallusini yozing. Har biriga taxallus nima uchun tanlangan bo‘lishi mumkinligini 1–2 gapda izohlang. Atoqli otlar imlosiga e’tibor bering.', sec: 480 },
    },
  ],

  /* ───────────── 83-dars. Hikoya matni. «Hikmatlar xazinasi» ───────────── */
  'ot6-83': [
    {
      title: 'Ilm va mol',
      emoji: '📚',
      text: 'Hazrat Ali ibn Abu Tolibning ilm haqidagi hikmati (148-bet): ilm molga qaraganda yaxshiroq. Ilm egasini asraydi, molni esa egasi qo‘riqlaydi. Mol sarflansa kamayadi, ilm tarqatilsa ko‘payadi.',
      quote: { text: 'Ilm hokim, mol mahkumdir.', by: 'Ali ibn Abu Tolib' },
    },
    {
      title: 'Ilm va mol',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Ilm', 'Mol'],
        rows: [
          { bad: 'seni muhofaza qiladi', good: 'uni sen qo‘riqlaysan' },
          { bad: 'hokim', good: 'mahkum (bo‘ysunuvchi)' },
          { bad: 'tarqatsang ko‘payadi', good: 'sarflasang kamayadi' },
        ],
      },
    },
    {
      title: 'Hikoya matni',
      emoji: '📖',
      rule: 'Hikoya matnida voqealar vaqt tartibida bayon qilinadi; u «Nima bo‘ldi? Keyin-chi?» savollariga javob beradi. Unda qahramon, voqea joyi va vaqti, boshlanish, rivoj, yakun bo‘ladi.',
      steps: [
        { e: '1', t: 'Boshlanish', d: 'Kim, qayerda, qachon?' },
        { e: '2', t: 'Voqea', d: 'Nima yuz berdi? Qanday muammo?' },
        { e: '3', t: 'Avj', d: 'Eng qiziq, hal qiluvchi lahza.' },
        { e: '4', t: 'Yakun', d: 'Voqea qanday tugadi?' },
        { e: '5', t: 'Hikmat', d: 'Bundan qanday saboq olinadi?' },
      ],
    },
    {
      title: 'Namuna hikoya',
      emoji: '🧒',
      doc: { title: 'Bilim xazinasi', text: 'Mahallamizda Sardor degan bola yashaydi. Bir kuni uning qimmatbaho telefoni yo‘qoldi. Sardor juda xafa bo‘ldi. Ertasi kuni sinfda telefon buzilib qolgan edi, ammo Sardor darsda o‘rgangan bilimlari bilan uni tuzatib berdi. Shunda u angladi: buyumni yo‘qotish mumkin, ilm esa doim o‘zing bilan qoladi.', from: 'O‘zimiz tuzgan namuna' },
    },
    {
      title: 'Savollar tuzamiz',
      emoji: '❓',
      reveal: [
        { q: 'Kim? — savoliga namuna', a: 'Hikoya qahramoni kim?' },
        { q: 'Nima uchun? — savoliga namuna', a: 'Sardor nega xafa bo‘ldi?' },
        { q: 'Qanday saboq? — savoliga namuna', a: 'Hikoyadan qanday hikmat chiqadi?' },
      ],
    },
    {
      title: '«Hikmatlar xazinasi»',
      emoji: '✍️',
      mission: { t: 'Mening hikoyam', d: 'Ilm yoki odob haqidagi hikmatga asoslangan 8–10 gaplik hikoya yozing. Kamida bitta ko‘chirma gap qo‘llang. Hikoyangizga 5 ta savol tuzing, so‘ng matnni tahrir qilib, kerak bo‘lsa qayta yozing.', sec: 900 },
    },
  ],

  /* ───────────── 84-dars. Sayyohlarga gidlik. Xarita ───────────── */
  'ot6-84': [
    {
      title: 'Sayyohlarga gidlik qilsam-chi?',
      emoji: '🗺️',
      text: 'Yangi bo‘lim: O‘zbekistonning tarixiy yodgorliklari va sayyohlik imkoniyatlari.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Tarixiy yodgorliklar • ma’lumotlarni jadvalda berish • tasviriy matn yaratish • rasmlar bilan ma’lumotni bog‘lash.' },
    },
    {
      title: 'Qo‘shnilarimiz',
      emoji: '🧭',
      text: 'O‘zbekiston beshta davlat bilan chegaradosh:',
      cards: [
        { e: '⬆️', t: 'Qozog‘iston', d: 'shimol va g‘arb' },
        { e: '➡️', t: 'Qirg‘iziston', d: 'sharq' },
        { e: '↘️', t: 'Tojikiston', d: 'janubi-sharq' },
        { e: '⬇️', t: 'Afg‘oniston', d: 'janub' },
        { e: '↙️', t: 'Turkmaniston', d: 'janubi-g‘arb' },
      ],
      memo: { e: '🌍', t: 'Qiziq', d: 'O‘zbekistondan okeanga chiqish uchun kamida ikki davlat hududini kesib o‘tish kerak. Bunday davlat dunyoda ikkita: O‘zbekiston va Lixtenshteyn.' },
    },
    {
      title: 'Sayohat jadvali',
      emoji: '📋',
      table: {
        head: ['Borilgan joy', 'Borilgan vaqt', 'Ball (1–5)'],
        rows: [
          ['Qishloqqa, buvimlarnikiga', 'yozgi ta’tilda', '4'],
          ['Toshkentga', 'Yangi yil bayramida', '5'],
          ['...', '...', '...'],
        ],
      },
      memo: { e: '💭', t: 'Orzudagi joylar', d: 'Samarqand — Registonni ko‘rmoqchiman. Orol — qurigan dengiz tubini o‘z ko‘zim bilan ko‘rmoqchiman.' },
    },
    {
      title: 'Gid kim?',
      emoji: '🧑‍🏫',
      reveal: [
        { q: 'Gid (yo‘lboshchi) nima qiladi?', a: 'Sayyohlarni kutib oladi, joylar tarixi haqida so‘zlaydi, qoidalar va ehtiyot choralarini tushuntiradi.' },
        { q: 'Gidga qanday ko‘nikmalar kerak?', a: 'Tarixni bilish, chet tili, ravon nutq, xushmuomalalik, vaqtni boshqarish.' },
      ],
    },
    {
      title: 'Shahar pasporti',
      emoji: '🏙️',
      table: {
        head: ['Savol', 'Samarqand (namuna)'],
        rows: [
          ['Qaysi viloyatda?', 'Samarqand viloyati markazi'],
          ['Transport', 'tezyurar poyezd, avtobus, samolyot'],
          ['Mashhur joylar', 'Registon, Shohizinda, Bibixonim, Ulug‘bek rasadxonasi'],
          ['Taniqli shaxslar', 'Mirzo Ulug‘bek, Imom Moturidiy'],
        ],
      },
    },
    {
      title: 'Mening shahrim',
      emoji: '✍️',
      mission: { t: 'Shahar pasporti', d: 'Guruhlar Samarqand, Buxoro yoki Xivani tanlab, jadvalni to‘ldiradi va 1 daqiqada sinfga «gid» bo‘lib taqdim etadi.', sec: 600 },
    },
  ],

  /* ───────────── 85-dars. Ko‘makchi fe’llar va ularning ma’nolari ───────────── */
  'ot6-85': [
    {
      title: 'Ko‘makchi fe’llarni eslaymiz',
      emoji: '🤝',
      rule: 'Ko‘makchi fe’l -a/-y, -(i)b shaklidagi yetakchi fe’ldan keyin kelib, harakatga qo‘shimcha ma’no beradi. Yetakchi va ko‘makchi fe’l ajratib yoziladi, lekin bitta so‘z sanaladi.',
    },
    {
      title: 'Ma’nolar xaritasi',
      emoji: '🗺️',
      table: {
        head: ['Ko‘makchi fe’l', 'Ma’no', 'Misol'],
        rows: [
          ['boshlamoq', 'boshlanish', 'gapira boshladi'],
          ['chiqmoq', 'tugallanish', 'o‘qib chiqdi'],
          ['bo‘lmoq', 'tugallanish', 'yozib bo‘ldi'],
          ['yubormoq', 'kutilmaganda, tez', 'kulib yubordi'],
          ['qolmoq', 'to‘satdan yuz berish', 'ko‘rib qoldi'],
          ['olmoq', 'imkoniyat / o‘zi uchun', 'yoza oldi, yozib oldi'],
          ['bermoq', 'birov uchun', 'aytib berdi'],
          ['turmoq, yotmoq, yurmoq', 'davomiylik', 'kutib turdi'],
          ['ko‘rmoq', 'sinab ko‘rish', 'yeb ko‘rdi'],
          ['qo‘ymoq', 'oldindan bajarish', 'yozib qo‘ydi'],
        ],
      },
    },
    {
      title: 'Imkoniyat ma’nosi',
      emoji: '💪',
      compare: {
        plain: true,
        labels: ['-a/-y + olmoq (imkoniyat)', '-(i)b + olmoq (o‘zi uchun)'],
        rows: [
          { bad: 'U masalani yecha oldi.', good: 'U masalani yechib oldi.' },
          { bad: 'Men yoza olaman.', good: 'Men yozib olaman.' },
        ],
      },
    },
    {
      title: 'Ma’noni toping',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Ukam birdan {kulib yubordi|kutilmaganda}.' },
          { s: 'Men kitobni {o‘qib chiqdim|tugallanish}.' },
          { s: 'Buvim ertak {aytib berdi|birov uchun}.' },
          { s: 'Bekatda avtobusni {kutib turdik|davomiylik}.' },
          { s: 'Yo‘lda eski do‘stimni {ko‘rib qoldim|to‘satdan}.' },
        ],
      },
    },
    {
      title: 'Imlo',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: 'o‘qibchiqdi', good: 'o‘qib chiqdi', why: 'Ajratib yoziladi.' },
          { bad: 'yozaoldi', good: 'yoza oldi', why: 'Ajratib.' },
          { bad: 'aytib-berdi', good: 'aytib berdi', why: 'Chiziqcha qo‘yilmaydi.' },
        ],
      },
    },
    {
      title: 'Gid nutqi',
      emoji: '✍️',
      mission: { t: 'Ko‘makchi fe’lli nutq', d: 'Gid sifatida 5–6 gaplik nutq yozing: «Endi Registonni ko‘rib chiqamiz», «Suratga olib qo‘ying» kabi kamida 5 ta ko‘makchi fe’l ishlating va ularning ma’nosini yonida yozing.', sec: 480 },
    },
  ],

  /* ───────────── 86-dars. Charos nutqi. Matn tinglash ───────────── */
  'ot6-86': [
    {
      title: 'Charosning nutqi',
      emoji: '🎧',
      text: 'Audiomatn (150–151-betlar): Charos ismli qiz Samarqandga kelgan sayyohlarni kutib oladi va ularga yo‘l-yo‘riq beradi.',
      memo: { e: '🎧', t: 'Tinglash', d: 'Audiomatnni ustoz darslikdan o‘qib beradi yoki QR orqali eshittiradi. Savollarni tinglashdan oldin o‘qib chiqing.' },
    },
    {
      title: 'Tinglashdan oldingi savollar',
      emoji: '❓',
      list: ['Charos kim?', 'Sayyohlar qaysi shaharga keldi?', 'Ular qayerdan qayerga yo‘l oldi?', 'Charos nega ob-havo haqida gapirdi?', 'Qaysi diqqatga sazovor joylar tilga olindi?', 'Sayyohlar necha kunga keldi?', 'Siyob bozoridan nimalar olish mumkin?'],
    },
    {
      title: 'Nutqdan topamiz',
      emoji: '🗂️',
      compare: {
        plain: true,
        labels: ['Bo‘lim', 'Nimalar bo‘lishi mumkin'],
        rows: [
          { bad: 'Qonun-qoidalar', good: 'muzeyda suratga olish tartibi, vaqtga rioya' },
          { bad: 'Ehtiyot choralari', good: 'ob-havoga mos kiyinish, suv ichish, guruhdan ajralmaslik' },
          { bad: 'Diqqatga sazovor joylar', good: 'Registon, Shohizinda, Bibixonim, Siyob bozori' },
        ],
      },
    },
    {
      title: 'Yaxshi gid nimani aytadi?',
      emoji: '💬',
      vs: {
        q: 'Gid uchun eng muhimi nima?',
        a: { t: 'Tarixiy ma’lumot', pts: ['Joylarning qadri tushuniladi', 'Qiziqish uyg‘onadi'] },
        b: { t: 'Amaliy maslahat', pts: ['Xavfsizlik', 'Vaqt, transport, xarid'] },
      },
    },
    {
      title: 'Savol turlari',
      emoji: '🔎',
      table: {
        head: ['Savol', 'Javob turi'],
        rows: [
          ['Charos kim?', 'matnda bor (aniq)'],
          ['Necha kunga kelgan?', 'matnda bor (raqam)'],
          ['Siyob bozoridan nima olish mumkin?', 'o‘z fikringiz (taxmin)'],
          ['Charos yana nima aytishi mumkin edi?', 'ijodiy (munozara)'],
        ],
      },
    },
    {
      title: 'Munozara',
      emoji: '✍️',
      mission: { t: 'Charosga maslahat', d: 'Guruhlar Charos nutqiga qo‘shish mumkin bo‘lgan 3 ta muhim ma’lumotni yozadi va har birini asoslaydi. Eng asosli taklifni sinf tanlaydi.', sec: 480 },
    },
  ],

  /* ───────────── 87-dars. Maqola matni. Miqdor va tartib sonlar ───────────── */
  'ot6-87': [
    {
      title: '«To‘pqopi — Turkiya xazinasi»',
      emoji: '🏰',
      text: 'Maqola (153-bet, bayon). Istanbuldagi qoya tepasida joylashgan To‘pqopi saroyidan Bosfor bo‘g‘ozi va Marmara dengizi ko‘rinadi. Saroy 1459–1465-yillarda qurilgan, 1856-yilgacha Usmonli sultonlarining qarorgohi bo‘lgan. Hozir u kichik shaharga o‘xshaydi; muzeyida sultonlar libosi, chinni idishlar, mashhur marvaridlar saqlanadi.',
      memo: { e: '📖', t: 'Diqqat', d: 'Darslikda saroyni «Sulton Mahmud II» qurdirgan deyilgan. Aslida uni 1451–1481-yillarda hukmronlik qilgan Sulton Mehmed (Muhammad) II — Fotih qurdirgan; Mahmud II esa XIX asrda yashagan.' },
    },
    {
      title: 'Bino tavsifi — 5 qism',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Kirish', d: 'Bino turi, joyi, o‘ziga xosligi.' },
        { e: '2', t: 'Tarix', d: 'Kim, qachon, nima maqsadda qurdirgan.' },
        { e: '3', t: 'Tashqi ko‘rinish', d: 'Devor, darvoza, hovli, bog‘.' },
        { e: '4', t: 'Ichki ko‘rinish', d: 'Xonalar, bezaklar, buyumlar.' },
        { e: '5', t: 'Xulosa va tavsiya', d: 'Nega borib ko‘rish kerak.' },
      ],
    },
    {
      title: 'To‘g‘ri yoki noto‘g‘ri?',
      emoji: '✅',
      reveal: [
        { q: 'Saroydagi barcha binolar 1465-yilda qurib bitkazilgan.', a: 'Noto‘g‘ri — asrlar davomida yangi binolar qo‘shilgan.' },
        { q: 'Saroydan dengiz manzarasi ko‘rinadi.', a: 'To‘g‘ri.' },
        { q: 'Sultonlar hamon shu saroyda yashaydi.', a: 'Noto‘g‘ri — 1856-yilgacha yashagan, hozir muzey.' },
        { q: 'To‘pqopi dunyodagi eng go‘zal saroy deb tan olingan.', a: 'Noto‘g‘ri — matnda «ko‘pchilik shunday javob beradi» deyilgan, xolos.' },
      ],
    },
    {
      title: 'Miqdor va tartib sonlar',
      emoji: '🔢',
      rule: 'Miqdor son narsaning sonini bildiradi (nechta? qancha?): to‘rtta hovli, besh qism. Tartib son narsaning tartibini bildiradi (nechanchi?) va -(i)nchi qo‘shimchasi bilan yasaladi: birinchi xatboshi, uchinchi qism. Raqam bilan yozilganda chiziqcha qo‘yiladi: 3-xatboshi, 1856-yil.',
      compare: {
        plain: true,
        labels: ['Miqdor son', 'Tartib son'],
        rows: [
          { bad: 'to‘rtta hovli', good: 'to‘rtinchi hovli' },
          { bad: 'besh qism', good: 'beshinchi qism' },
          { bad: '1465 ta (miqdor)', good: '1465-yil (tartib)' },
        ],
      },
    },
    {
      title: 'Tashqi yoki ichki?',
      emoji: '🏠',
      compare: {
        plain: true,
        labels: ['Tashqi ko‘rinish', 'Ichki ko‘rinish'],
        rows: [
          { bad: 'hovuz, ayvon, bog‘', good: 'parda, gilam, mebel' },
          { bad: 'favvora, maysazor, gulzor', good: 'qandil, kamin, gulqog‘oz' },
          { bad: 'zina, simyog‘och, boloxona', good: 'dahliz, xosxona, surat' },
        ],
      },
    },
    {
      title: 'Bino haqida maqola',
      emoji: '✍️',
      mission: { t: 'Eng chiroyli bino', d: 'O‘zingiz chiroyli deb bilgan bino haqida 5 qismli kichik maqola yozing. Kamida 2 ta miqdor son va 2 ta tartib son ishlating, ularni to‘g‘ri yozing.', sec: 900 },
    },
  ],

  /* ───────────── 88-dars. Ulug‘bek rasadxonasi. Maqol va aforizm ───────────── */
  'ot6-88': [
    {
      title: 'Ulug‘bek rasadxonasi',
      emoji: '🔭',
      table: {
        head: ['Ma’lumot', 'Javob'],
        rows: [
          ['Qayerda?', 'Samarqand, Cho‘ponota (Ko‘hak) tepaligi'],
          ['Qachon qurilgan?', '1424–1429-yillar'],
          ['Kim qurdirgan?', 'Mirzo Ulug‘bek'],
          ['Shakli, balandligi', 'silindr, 30,4 m, 3 qavat'],
          ['Maqsadi', 'osmonni o‘rganish, astronomik izlanishlar'],
          ['Olimlar', 'Ulug‘bek, G‘iyosiddin Koshiy, Qozizoda Rumiy, Ali Qushchi'],
          ['Uskunalar', 'kvadrant (sekstant), quyosh soatlari'],
        ],
      },
    },
    {
      title: 'Tarixchilar tasviri',
      emoji: '📜',
      text: 'Bobur Mirzo rasadxonani uch qavatli, to‘garak bino deb yozgan. Abdurazzoq Samarqandiy uning ichini rang-barang naqshlar, devor va shiftlarda osmon darajalari, yetti sayyora, yulduzlar, tog‘-u dengizlar tasviri bilan bezatilgan deb ta’riflagan.',
      memo: { e: '🎧', t: 'Audiomatn', d: '«Ulug‘bek rasadxonasi» audiomatnini ustoz o‘qib beradi yoki QR orqali eshittiradi.' },
    },
    {
      title: 'Charos uchun matn',
      emoji: '🗣️',
      steps: [
        { e: '1', t: 'Kirish', d: 'Bino nomi, joyi.' },
        { e: '2', t: 'Tarix', d: 'Kim, qachon, nima uchun qurdirgan.' },
        { e: '3', t: 'Tashqi ko‘rinish', d: 'Silindr shakl, sirli koshinlar.' },
        { e: '4', t: 'Ichki ko‘rinish', d: 'Naqshlar, kvadrant.' },
        { e: '5', t: 'Tavsiya', d: 'Nega albatta ko‘rish kerak.' },
      ],
    },
    {
      title: 'Maqol va aforizm',
      emoji: '💬',
      compare: {
        plain: true,
        labels: ['Maqol (xalqniki)', 'Aforizm (muallifi bor)'],
        rows: [
          { bad: 'Ilm — aql chirog‘i.', good: '«Ilm moldan yaxshidir...» — Ali ibn Abu Tolib' },
          { bad: 'Bilim — bitmas xazina.', good: '«Ilm hokim, mol mahkumdir.» — Ali ibn Abu Tolib' },
          { bad: 'O‘qigan o‘zar, o‘qimagan to‘zar.', good: '' },
        ],
      },
      memo: { e: '💡', t: 'Farq', d: 'Maqol xalq og‘zaki ijodi, muallifi noma’lum. Aforizm — muayyan shaxsning qisqa, hikmatli so‘zi.' },
    },
    {
      title: 'Guruhda tayyorlanamiz',
      emoji: '✍️',
      mission: { t: 'Rasadxona haqida gid matni', d: 'Guruhlar jadvaldagi ma’lumotlardan foydalanib, Charos uchun 5 qismli gid matni tayyorlaydi. Matnga bitta maqol yoki aforizm kiritiladi. Sonlar imlosiga e’tibor bering (1424-yil, 30,4 m, 3 qavatli).', sec: 900 },
    },
  ],

  /* ───────────── 89-dars. Peshtoqdagi bitiklar. Reklama banneri ───────────── */
  'ot6-89': [
    {
      title: 'Peshtoqdagi bitiklar',
      emoji: '🪧',
      text: 'Yangi bo‘lim: ko‘cha-ko‘ydagi yozuvlar, peshlavhalar, reklamalar va ularning imlosi.',
      memo: { e: '🎯', t: 'Bu mavzuda o‘rganamiz', d: 'Lavhalar imlosi • davlat tiliga hurmat • reklamaga oid til birliklari • e’lon matnini yaratish.' },
    },
    {
      title: 'Uch xil xato',
      emoji: '⚠️',
      compare: {
        plain: true,
        labels: ['Xato turi', 'Misol → to‘g‘risi'],
        rows: [
          { bad: 'Qanday aytilsa, shunday yozilgan', good: '«Shirinlikla» → Shirinliklar; «Ta’mirlimiz» → Ta’mirlaymiz' },
          { bad: 'Lotin yozuvida ruscha so‘z', good: '«Produkti» → Oziq-ovqat; «Remont obuvi» → Poyabzal ta’miri' },
          { bad: 'Sheva so‘zi bilan', good: '«Dukon» → Do‘kon; «Kelila!» → Marhamat, keling!' },
        ],
      },
      memo: { e: '🔍', t: 'Ko‘chada kuzating', d: 'Ko‘cha, televizor, avtobusdagi yozuvlardan 3 ta xato topib, to‘g‘risini yozing.' },
    },
    {
      title: '«Tilga ixtiyorsiz — elga e’tiborsiz»',
      emoji: '🗣️',
      reveal: [
        { q: 'Maqolning ma’nosi?', a: 'O‘z tiliga e’tibor bermagan odam o‘z eliga ham hurmatsizlik qiladi.' },
        { q: 'Reklamadagi imlo xatosining oqibati?', a: 'Xaridorda ishonch kamayadi, til buziladi, bolalar xatoni o‘rganib oladi.' },
        { q: 'Peshlavha qaysi tilda bo‘lishi kerak?', a: 'Davlat tilida — o‘zbek tilida (zarur bo‘lsa, qo‘shimcha boshqa tilda).' },
      ],
    },
    {
      title: 'Yaxshi banner talablari',
      emoji: '📋',
      list: ['sarlavha e’tiborni tortsin;', 'asosiy so‘zlar ajralib tursin;', 'ma’lumot yetarli bo‘lsin;', 'ma’lumot qisqa bo‘lsin;', 'kamida bitta taklif bo‘lsin.'],
    },
    {
      title: 'Shior nimani reklama qiladi?',
      emoji: '🤔',
      table: {
        head: ['Shior', 'Ehtimoliy mahsulot'],
        rows: [
          ['Tabiatan musaffo!', 'mineral suv'],
          ['Sening quvvating!', 'sport ichimligi, quvvatlagich'],
          ['Bu yerda hamma narsa bor', 'supermarket'],
          ['Orzular ro‘yobi', 'turizm agentligi, uy-joy'],
        ],
      },
    },
    {
      title: 'Banner tayyorlaymiz',
      emoji: '🎨',
      mission: { t: 'Guruh banneri', d: 'Guruhlar birini tanlaydi: milliy taomlar oshxonasi, o‘quv markazi, somsaxona, telefon do‘koni, bolalar kiyimi do‘koni, mebel do‘koni. Qog‘ozda banner chizib, 1 daqiqada taqdim eting. Imlo va davlat tiliga e’tibor bering.', sec: 900 },
    },
  ],

  /* ───────────── 90-dars. Reklamaning qisqacha tarixi ───────────── */
  'ot6-90': [
    {
      title: 'Reklamaning qisqacha tarixi',
      emoji: '📯',
      text: 'Matn (159–160-betlar, bayon). Odamlar chorvachilik va dehqonchilikni rivojlantirgach, savdo boshlandi. Savdo raqobatni, raqobat esa reklamani keltirib chiqardi. Reklamaning mazmuni qadimdan bir xil, faqat shakli o‘zgargan.',
    },
    {
      title: 'Reklama qanday o‘zgardi?',
      emoji: '🕰️',
      steps: [
        { e: '1', t: 'Og‘zaki reklama', d: 'Bozorda sotuvchilar baland ovozda chaqirgan.' },
        { e: '2', t: 'Peshlavha', d: 'O‘yma belgilar, bayroqlar — banner ajdodlari.' },
        { e: '3', t: 'Yozma e’lon', d: 'Qadimgi Misrning Fiva shahridan topilgan papirus.' },
        { e: '4', t: 'Qadimgi Rim', d: 'Devorlarga reklama taxtachalari, professional reklamachilar.' },
        { e: '5', t: 'Bugun', d: 'Televizor, internet, ko‘cha bannerlari.' },
      ],
    },
    {
      title: 'Fivadan topilgan e’lon',
      emoji: '📜',
      text: 'E’londa tikuvchi Xapu qochib ketgan qulini topib berganlarga mukofot va’da qiladi. Topgan kishi ustaxonaga olib kelsa — ko‘proq mukofot oladi. Bu ustaxona esa «eng zo‘r va sifatli mahsulotlar» joyi deb maqtalgan!',
      memo: { e: '📖', t: 'Diqqat', d: 'Bu papirus ko‘p kitoblarda «ilk yozma reklama» sifatida keltiriladi, ammo uning sanasi manbalarda turlicha (miloddan avvalgi 3000 yoki taxminan 1000-yillar) beriladi.' },
      reveal: [
        { q: 'Bu matnning nimasi reklama?', a: 'Xapu ustaxonasining mahsulotlari maqtalgan va xaridor ustaxonaga chorlangan.' },
      ],
    },
    {
      title: 'Reklama tili',
      emoji: '🗣️',
      compare: {
        plain: true,
        labels: ['Bo‘rttiruvchi so‘zlar', 'Da’vat so‘zlari'],
        rows: [
          { bad: 'xushbo‘y, shirin, asil', good: 'his eting, tashrif buyuring' },
          { bad: 'sof, toza, tabiiy', good: 'tanishib chiqing, tanlang' },
          { bad: 'tezkor, arzon, qulay', good: 'shoshiling, lazzatlaning' },
        ],
      },
      memo: { e: '💡', t: 'Shior', d: 'Reklamada tashkilot shiori ham bo‘ladi: «Har doim siz bilan», «Biz bilan betakrorsiz!»' },
    },
    {
      title: 'Birikma yasaymiz',
      emoji: '🧩',
      table: {
        head: ['Sifat', 'Mos ot'],
        rows: [
          ['shaffof, toza', 'suv'],
          ['issiq, qaynoq', 'non, somsa'],
          ['xushbo‘y', 'atir'],
          ['tabiiy', 'sharbat'],
          ['tilyorar', 'qovun'],
          ['haqiqiy', 'ta’m'],
        ],
      },
    },
    {
      title: 'Kichik nutq',
      emoji: '✍️',
      mission: { t: 'Reklama tarixi', d: 'Matn asosida 1 daqiqalik nutq tayyorlang. So‘ng televizor yoki radiodagi bitta reklamani jadvalda tahlil qiling: bo‘rttiruvchi so‘z, da’vat, shior. Sinfdoshlar nima reklama qilinganini topsin.', sec: 600 },
    },
  ],
};
