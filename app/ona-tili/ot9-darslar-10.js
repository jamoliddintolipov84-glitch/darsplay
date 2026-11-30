/* 9-sinf Ona tili — X bo‘lim «Orzu va imkon» va Takrorlash (darslik, 2025: 197–222-betlar). */

export const OT9_D10 = {
  /* ───────────── Orzu xaritasi ───────────── */
  'ot9-72': [
    {
      title: 'Orzu xaritasi',
      emoji: '🗺️',
      steps: [
        { e: '💭', t: 'Ichki istak va ishtiyoq' },
        { e: '🖼️', t: 'Tasavvur' },
        { e: '🎯', t: 'Maqsad va reja' },
        { e: '⏳', t: 'Sabr va qat’iyat' },
        { e: '🪨', t: 'To‘siq va qiyinchiliklar' },
        { e: '🔑', t: 'Imkon va resurslar' },
        { e: '🏁', t: 'Natija' },
      ],
      memo: { e: '🤔', d: 'Qaysi bosqichda odamlar ko‘proq to‘xtab qoladi? Orzuga eng ko‘p nima xalal beradi: vaqt, imkon yoki o‘ziga ishonchsizlik?' },
    },
    {
      title: 'Orzu va maqsad',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Orzu', 'Maqsad'],
        rows: [
          { bad: 'Ezgu niyat, dildagi istak, umid', good: 'Amalga oshirish ko‘zlangan aniq narsa' },
          { bad: 'His-tuyg‘u', good: 'Muddatli, o‘lchanadigan reja' },
        ],
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['imkon', 'maqsadni amalga oshirish uchun qulay sharoit'],
          ['qat’iyat', 'maqsadga erishish uchun zarur matonat'],
          ['sabr', 'qiyinchiliklarga chidash fazilati'],
          ['xohish', 'biror narsani ongli tarzda istash'],
          ['ishtiyoq', 'qalbdagi kuchli istak'],
        ],
      },
    },
    {
      title: 'Maqollarni to‘ldiramiz',
      emoji: '💬',
      sents: {
        items: [
          { s: 'Izlagan — {topar|davomi}.' },
          { s: 'Intilganga {tole yor|davomi}.' },
          { s: 'Harakat — harakatda {baraka|davomi}.' },
          { s: 'O‘qigan — o‘zar, {o‘qimagan — to‘zar|davomi}.' },
          { s: 'Qozonga yaqin yursang, {qorasi yuqar|davomi}.' },
        ],
      },
    },
  ],

  /* ───────────── Baxtiyor Komilov bilan suhbat ───────────── */
  'ot9-73': [
    {
      title: '«Orzu va harakat — kelajakka yo‘l»',
      emoji: '🚚',
      text: '«Jadid» gazetasi muxbiri Zikrilla Mamatov farg‘onalik Baxtiyor Komilov bilan suhbatlashgan. U AQSHda ta’minot zanjiri va logistika mutaxassisi.',
      steps: [
        { e: '📚', t: 'Bolalik', d: 'A’lo baho va kitob o‘qishda tengdoshlari bilan raqobatlashgan.' },
        { e: '🗣️', t: 'Litsey', d: 'Ingliz tilini mashaqqat bilan o‘zlashtirgan.' },
        { e: '🌏', t: 'Koreya', d: 'Chonnam milliy universiteti — to‘liq stipendiya, keyin magistratura.' },
        { e: '🎓', t: 'AQSH', d: '2022-yilda Missuri-Sent Luis universitetida ikkinchi magistratura.' },
        { e: '🚀', t: 'Bugun', d: '2000 dan ortiq transport kompaniyasini platformaga integratsiya qilishda yetakchi; o‘z kompaniyasini rivojlantirmoqda.' },
      ],
    },
    {
      title: 'Muvaffaqiyat kaliti',
      emoji: '🔑',
      morph: {
        items: [{ parts: [{ t: 'aniq maqsad', c: 'blue' }, { t: 'bilim', c: 'firuza' }, { t: 'qat’iyat', c: 'amber' }, { t: 'qiyinchilikdan qochmaslik', c: 'rose' }], eq: 'natija' }],
      },
      quote: { text: 'Hech qaysi muvaffaqiyat qiyinchiliksiz bo‘lmaydi. Harakat qilgan odam rohatini ham ko‘rarkan.', by: 'Baxtiyor Komilov' },
    },
    {
      title: 'Atamalar',
      emoji: '🔤',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['logistika', 'mahsulotni kerakli joyga, vaqtida, qulay yo‘l bilan yetkazish'],
          ['ta’minot zanjiri', 'mahsulotning ishlab chiqaruvchidan iste’molchigacha bosqichlari'],
          ['MBA', 'biznes boshqaruvi magistri'],
          ['eksport', 'mahsulotni boshqa davlatga sotish'],
          ['inventarizatsiya', 'ombordagi mahsulotni sanab tekshirish'],
          ['konsalting', 'korxonalarga maslahat berish faoliyati'],
        ],
      },
    },
  ],

  /* ───────────── Evfemizmlar ───────────── */
  'ot9-74': [
    {
      title: 'Evfemizmlar',
      emoji: '🕊️',
      compare: {
        plain: true,
        labels: ['Evfemik ifoda', 'To‘g‘ridan to‘g‘ri'],
        rows: [
          { bad: 'Kumushning oy-kuni to‘lishiga yaqin...', good: 'Kumushning tug‘ish muddati yaqinlashgan sayin...' },
          { bad: 'Shomga yaqin joni uzildi.', good: 'Shomga yaqin o‘ldi.' },
        ],
      },
      rule: 'Evfemik birliklar shaxsning nutq madaniyati, farosati va ijtimoiy axloqini ko‘rsatadi. Ular noxush xabar yetkazishda, keksalar bilan suhbatda, rasmiy ijtimoiy mavzularda o‘rinli.',
    },
    {
      title: 'Evfemik qatorlar',
      emoji: '🎚️',
      morph: {
        items: [
          { parts: [{ t: 'kasal', c: 'slate' }], eq: 'tobi yo‘q, mazasi yo‘q, og‘rib qolgan' },
          { parts: [{ t: 'kambag‘al', c: 'slate' }], eq: 'qo‘li qisqa, kam ta’minlangan' },
          { parts: [{ t: 'semiz', c: 'slate' }], eq: 'to‘ladan kelgan, gavdali' },
          { parts: [{ t: 'o‘lmoq', c: 'slate' }], eq: 'vafot etmoq, omonatini topshirmoq' },
          { parts: [{ t: 'keksa', c: 'slate' }], eq: 'yoshi ulug‘, nuroniy' },
          { parts: [{ t: 'nogiron', c: 'slate' }], eq: 'imkoniyati cheklangan' },
        ],
      },
    },
    {
      title: 'Qayerda o‘rinli, qayerda emas?',
      emoji: '🎯',
      compare: {
        plain: true,
        labels: ['✅ O‘rinli', '❌ Tavsiya etilmaydi'],
        rows: [
          { bad: 'Noxush xabar yetkazishda', good: 'Texnik yo‘riqnomada' },
          { bad: 'Keksalar bilan suhbatda', good: 'Ilmiy matnda — aniqlik muhim' },
          { bad: 'Ijtimoiy mavzudagi rasmiy nutqda', good: 'Tibbiy tavsiyada — noaniqlik xavfli' },
        ],
      },
      sents: {
        title: 'Neytral so‘z bilan almashtiring',
        items: [
          { s: 'Bobosi {to‘shakka mixlandi|og‘ir kasal yotdi}.' },
          { s: 'Xonadan {yoqimsiz hid|sassiq hid} kelyapti.' },
          { s: 'Qo‘shnimiz {omonatini topshirdi|vafot etdi}.' },
        ],
      },
    },
    {
      title: 'Til sandig‘i: «beshbattar»',
      emoji: '🧳',
      morph: {
        items: [{ parts: [{ t: 'besh', l: 'forscha: ko‘p, ortiq', c: 'amber' }, { t: 'battar', l: 'yomonroq', c: 'rose' }], eq: 'haddan ortiq yomon' }],
      },
      memo: { d: 'Orif Tolib yozishicha, «beshbattar»dagi «besh» son emas — «ko‘p, ortiq» ma’nosida.' },
    },
  ],

  /* ───────────── «Tesla»ga ishga kirgan o‘zbek qizi ───────────── */
  'ot9-75': [
    {
      title: '«Tesla»ga ishga kirgan birinchi o‘zbek qizi',
      emoji: '⚡',
      text: 'Mushtariy Sharipova — «Tesla» kompaniyasida ishlaydigan birinchi o‘zbek qizi.',
      steps: [
        { e: '😞', t: 'Mag‘lubiyat', d: 'Litseydan keyin imtihondan o‘ta olmagan, lekin taslim bo‘lmagan.' },
        { e: '🌏', t: 'Singapur va Berlin', d: 'Avval Singapurda bir yil, keyin Berlinda 5 yil o‘qigan.' },
        { e: '💼', t: 'Amaliyot', d: '«Adidas», «Zalando», «SAP»da; moliya va IT ni o‘rgangan.' },
        { e: '📨', t: 'Rad javoblari', d: 'LinkedIn orqali rezyume va niyat maktublarini yuborishda davom etgan.' },
        { e: '✅', t: 'Taklif', d: 'Bir oylik suhbatlardan so‘ng muddatsiz ish taklifi.' },
      ],
    },
    {
      title: 'G‘oya',
      emoji: '💡',
      rule: '«Sen eplay olmaysan» degan so‘z ham insonga turtki bo‘lishi mumkin. Mag‘lubiyatdan to‘xtamaslik, til va raqamli bilim imkoniyat eshigini ochadi.',
      ruleLabel: 'Asosiy fikr',
      memo: { e: '💬', d: 'Xonadoshi: «Nemis tilini bilmay, Teslaga kira olmaysan». Bu gap unga turtki bo‘lgan.' },
    },
    {
      title: 'Atamalar',
      emoji: '🔤',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['rezyume', 'ish izlovchining ma’lumoti va tajribasi jamlangan qisqa hujjat'],
          ['niyat maktubi', 'nomzodning maqsadi haqidagi rasmiy xat'],
          ['byudjet', 'daromad va xarajatlarning rejali taqsimoti'],
          ['olmon', 'nemis millatiga oid'],
        ],
      },
    },
    {
      title: 'To‘g‘ri, noto‘g‘ri yoki berilmagan?',
      emoji: '✅',
      compare: {
        plain: true,
        labels: ['Hukm', 'Javob'],
        rows: [
          { bad: 'Mushtariy — Teslada ishlaydigan birinchi o‘zbek.', good: '❌ Bir o‘zbek yigit ham bor' },
          { bad: 'Litseydan keyin Singapurda o‘qidi.', good: '✅ To‘g‘ri' },
          { bad: 'O‘qishni tugatgach «Adidas»da ishladi.', good: '❌ O‘qish davomida amaliyot' },
          { bad: 'To‘rtta xorijiy tilni biladi.', good: '❔ Berilmagan' },
        ],
      },
    },
  ],

  /* ───────────── Tovush cho‘zish va takrorlash ───────────── */
  'ot9-76': [
    {
      title: 'Tovush cho‘zish va takrorlash',
      emoji: '📢',
      rule: 'Ko‘pincha badiiy va so‘zlashuv uslubida unli yoki undosh tovushlarni ikkilantirish, cho‘zish, takrorlash so‘zlovchidagi ichki hayajon, xursandlik, xafalik, norozilik, hayratlanish, iltimos, kinoya, ta’kid kabi holatlarni kuchliroq ifodalashga yordam beradi.',
      compare: {
        plain: true,
        labels: ['Oddiy', 'Emotsional'],
        rows: [
          { bad: 'Achchiq qahva damlab ber.', good: 'Aaachchiq qahva damlab ber. (juda achchiq)' },
          { bad: 'Yo‘q, bormaysan.', good: 'Yo‘o‘q, bormaysan! (qat’iy taqiq)' },
        ],
      },
    },
    {
      title: 'Bir usul — ko‘p ma’no',
      emoji: '🎭',
      sents: {
        items: [
          { s: '— {Eee|hayrat}, — deya shoshib qoldi.' },
          { s: '— {Anvar-uuu|chaqirish}!' },
          { s: '{O‘ho‘...|piching} {jaaa|piching} chiroyli bo‘lib ketibsizmi?!' },
          { s: '{Yo‘qool|haydash}! Ket.' },
          { s: 'Ayyorlikda {uchchiga|belgining ortiqligi} chiqqanman.' },
          { s: '— {K...kimlar?|esankirash} — {H...hech nima|esankirash}...' },
          { s: '{Urre|xursandlik}!' },
        ],
      },
      memo: { e: '⚠️', d: 'Rasmiy va ilmiy matnda tovush cho‘zish ishlatilmaydi.' },
    },
  ],

  /* ───────────── «Orzu qilish va maqsad qo‘yish sirlari» ───────────── */
  'ot9-77': [
    {
      title: '«Orzu qilish va maqsad qo‘yish sirlari»',
      emoji: '🌠',
      steps: [
        { e: 'A', t: 'Orzuni aniqlashtiring', d: 'Noaniq orzu tushga o‘xshaydi.' },
        { e: 'B', t: 'Erishsa bo‘ladigan maqsad', d: 'Katta orzuni kichik maqsadlarga bo‘ling.' },
        { e: 'D', t: 'Birinchi qadam', d: 'U yo‘lni ravshanlashtiradi.' },
        { e: 'E', t: 'Ishtiyoqni saqlang', d: 'Qiyinchilikda orzuni va erishgandagi hisni eslang.' },
        { e: 'F', t: 'Sabr bilan tayyorlaning', d: 'Bilim, malaka, iroda.' },
      ],
    },
    {
      title: 'Noaniq orzudan aniq maqsadga',
      emoji: '🎯',
      compare: {
        labels: ['Noaniq orzu', 'Aniq maqsad'],
        rows: [
          { bad: 'Boy bo‘lmoqchiman.', good: 'Uch yilda shaxsiy biznesimni ochaman.' },
          { bad: 'Ingliz tilini bilmoqchiman.', good: 'Har kuni 20 daqiqa, oyiga 300 so‘z; bir yilda B2.' },
          { bad: 'Sportchi bo‘lmoqchiman.', good: 'Haftada 4 marta mashg‘ulot, 6 oyda tuman musobaqasi.' },
        ],
      },
      rule: 'Faqat orzu qilish yetarli emas: o‘zingizga ishoning, harakat qiling, qiyinchilikdan qo‘rqmang. Har bir erishilgan maqsadni nishonlang.',
      ruleLabel: 'G‘oya',
    },
    {
      title: 'Orzularim haqida matn',
      emoji: '✍️',
      tree: {
        root: 'Matn rejasi',
        branches: [
          { e: '💭', t: 'Orzu', ex: ['asosiy orzum'] },
          { e: '🎯', t: 'Maqsad', ex: ['aniq va muddatli'] },
          { e: '🪜', t: 'Bosqichlar', ex: ['har biri muddati bilan'] },
          { e: '🪨', t: 'Qiyinchiliklar', ex: ['va yengish rejasi'] },
        ],
      },
    },
  ],

  /* ───────────── Shikoyat xati ───────────── */
  'ot9-78': [
    {
      title: 'Shikoyat xati',
      emoji: '📮',
      rule: 'Shikoyat xati — biror holatdan norozilikni rasmiy tarzda bildirib, chora ko‘rishni so‘rovchi xat. U hurmat bilan, aniq dalillar bilan, his-hayajonsiz yoziladi.',
      ruleLabel: 'Ta’rif',
      steps: [
        { e: '1', t: 'Boshlanma', d: 'Hurmatli «Eltuv» ilovasi ma’muriyati!' },
        { e: '2', t: 'Kirish', d: 'Mahsulot sifati yuzasidan shikoyat qilishga majbur bo‘ldim.' },
        { e: '3', t: 'Asosiy qism', d: 'Quloqchin ovozi sifatsiz, qutisi ochilgan.' },
        { e: '4', t: 'Xulosa', d: 'Mahsulotni almashtirish yoki pulni qaytarishingizni so‘rayman.' },
        { e: '5', t: 'Tugallanma', d: 'Hurmat bilan, Sanjar Xo‘jaqulov. 2024-yil 15-yanvar.' },
      ],
    },
    {
      title: 'Hissiy yoki rasmiy?',
      emoji: '⚖️',
      compare: {
        labels: ['Hissiy (noto‘g‘ri)', 'Rasmiy (to‘g‘ri)'],
        rows: [
          { bad: 'Sizlar umuman ishlashni bilmaysizlar!!!', good: 'Xizmat sifati yuzasidan shikoyat qilishga majbur bo‘ldim.' },
          { bad: 'Pulimni darrov qaytaringlar!', good: 'Pulni qaytarishingizni so‘rayman.' },
          { bad: 'Bu nima o‘zi?!', good: 'Muammoni bartaraf etish choralarini ko‘rishingizni so‘rayman.' },
        ],
      },
    },
    {
      title: 'Qo‘shaloq tinish belgisi',
      emoji: '⁉️',
      rule: 'Gapda kuchli his-hayajon bo‘lsa, so‘roq belgisidan keyin undov ham qo‘yiladi. Hayajon behad ortiq bo‘lsa, uchtagacha undov qo‘yiladi.',
      sents: {
        items: [
          { s: 'Shuni ham {bilmaysanmi?!|so‘roq + undov}' },
          { s: '{Abbooos!!!|uch undov}' },
        ],
      },
      memo: { e: '⚠️', d: 'Rasmiy shikoyat xatida qo‘shaloq belgilar ishlatilmaydi.' },
    },
  ],

  /* ───────────── Vergul va ma’no. Olmoshlar uslubiyati ───────────── */
  'ot9-79': [
    {
      title: 'Vergul ma’noni o‘zgartiradi',
      emoji: '❜',
      compare: {
        plain: true,
        labels: ['1-variant', '2-variant'],
        rows: [
          { bad: 'Tashqariga chiqish mumkin emas, sovuq.', good: 'Tashqariga chiqish mumkin, emas sovuq.' },
          { bad: 'To‘g‘ri, yo‘llarda ham mashaqqat bor.', good: 'To‘g‘ri yo‘llarda ham mashaqqat bor.' },
          { bad: 'Gullar chiroyli, xonani bezab turibdi.', good: 'Gullar chiroyli xonani bezab turibdi.' },
          { bad: 'Shajaramiz ulug‘, temuriylarga borib taqaladi.', good: 'Shajaramiz ulug‘ temuriylarga borib taqaladi.' },
        ],
      },
      memo: { d: 'Vergul so‘zlar orasidagi grammatik bog‘lanishni va gap ma’nosini o‘zgartiradi: «To‘g‘ri,» — kirish so‘z; «To‘g‘ri yo‘llarda» — aniqlovchi.' },
    },
    {
      title: 'Olmoshlar uslubiyati',
      emoji: '🎭',
      table: {
        head: ['Olmosh', 'Uslubiy xususiyati'],
        rows: [
          ['biz (men o‘rnida)', 'ilmiy uslubda kamtarlik: «bizning fikrimizcha»'],
          ['o‘sha-o‘sha, shu-shu', 'so‘zlashuv: o‘xshashlik, payt'],
          ['ana-ana, mana-mana', 'ta’sirchanlik'],
          ['hamma', 'jonli so‘zlashuv'],
          ['bari', 'shevaga xos'],
          ['barcha', 'ilmiy, badiiy, rasmiy'],
          ['ne-ne', 'ma’no ortiqligi, kuchli hayajon'],
        ],
      },
    },
    {
      title: '«Ajdodlar o‘giti»dan',
      emoji: '👑',
      text: 'Sulton Mahmud Kirmonni zabt etgan kuni bir ayol narsalari o‘g‘irlanganini aytib, topib berishni yoki qiymatini to‘lashni so‘raydi. Sulton u joy olis ekanini aytadi.',
      sents: {
        items: [
          { s: 'Yurtni tergolmagach, nega {o‘zingni|«sen» — tengdek murojaat, dadillik} jahon hokimi deb yuribsan?' },
          { s: 'Qo‘yni bo‘ridan qo‘riqlolmasang, {qanaqasiga|so‘roq olmoshi: e’tiroz} podachisan?' },
        ],
      },
      memo: { e: '⚖️', d: 'Muhokama essesi: orzuga yetishda omad muhimmi yoki mehnat?' },
    },
  ],

  /* ───────────── Yakuniy takrorlash ───────────── */
  'ot9-80': [
    {
      title: 'Yakuniy takrorlash',
      emoji: '🏁',
      text: 'Bir yil davomida o‘rganganlarimiz:',
      tree: {
        root: '9-sinf Ona tili',
        branches: [
          { e: '🔤', t: 'Leksika', ex: ['sinonim, antonim, paronim', 'variantdosh so‘zlar', 'eskirgan, o‘zlashma, neologizm', 'evfemizm'] },
          { e: '🧩', t: 'Morfologiya', ex: ['fe’lning vazifa shakllari', 'mayllar', 'ravish', 'ko‘makchilar'] },
          { e: '🏗️', t: 'Sintaksis', ex: ['gap bo‘laklari', 'ajratilgan bo‘laklar', 'qo‘shma gap turlari', 'ko‘chirma va o‘zlashtirma gap'] },
          { e: '📝', t: 'Nutq', ex: ['ariza, tushuntirish xati, shikoyat xati', 'muammo-yechim essesi', 'diagramma, infografika'] },
        ],
      },
    },
    {
      title: 'Izohlar tahlili',
      emoji: '💬',
      text: 'Oydinoy guruhda so‘raydi: ichi buzilgan to‘tiqushga bolalar uchun elektrolit eritma bersam bo‘ladimi?',
      compare: {
        plain: true,
        labels: ['✅ Savolga mos', '❌ Mos emas'],
        rows: [
          { bad: 'Donoxon83: veterinar bilan maslahatlashing, odam dorisi qushga xavfli bo‘lishi mumkin.', good: 'Qosimjon75: may oyidagi tarvuz xavfli-ku!' },
          { bad: 'Sherxon Abbos (veterinar): veterinarga olib boring — eng ishonchli.', good: 'Doniyor: arzon ozuqa, linkka kiring.' },
        ],
      },
    },
    {
      title: '«Yupiter» matnidan',
      emoji: '🪐',
      facts: [
        { n: '11×', l: 'diametri Yernikidan katta' },
        { n: '1317×', l: 'hajmi Yernikidan katta' },
        { n: '95', l: 'yo‘ldosh (darslikka ko‘ra; kashfiyotlar bilan soni ortmoqda)' },
      ],
      memo: { d: 'Yunonlarda Zevs, rimliklarda Yupiter, arablarda Mushtariy. Galiley 1610-yilda to‘rt katta yo‘ldoshini kuzatgan: Io, Yevropa, Ganimed, Kallisto.' },
    },
    {
      title: 'Mantiqiymi?',
      emoji: '🧠',
      compare: {
        labels: ['Mantiqsiz jumla', 'Nega?'],
        rows: [
          { bad: 'Tog‘dagi qorlar eriy boshlagach, daryo sathi pasaydi.', good: 'Qor erisa, sath ko‘tariladi.' },
          { bad: 'Yulduzlar Yerga Oydan yaqinroq.', good: 'Oy — eng yaqin osmon jismi.' },
          { bad: 'Metro poyezdi benzin tugagani uchun to‘xtadi.', good: 'Metro elektr bilan yuradi.' },
        ],
      },
    },
    {
      title: 'Grammatik savodxonlik',
      emoji: '✏️',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'tadbiq, xayolparaz', good: 'tatbiq, xayolparast' },
          { bad: 'madat, tatqiqot, estalik', good: 'madad, tadqiqot, esdalik' },
          { bad: 'Do‘stim shuni bilingki Vatanimiz...', good: 'Do‘stim, shuni bilingki, Vatanimiz...' },
        ],
      },
      memo: { e: '✍️', d: 'Yakuniy yozma ish: «Vaqtni to‘g‘ri boshqara olmaslik» mavzusida muammo-yechim essesi.' },
    },
  ],
};
