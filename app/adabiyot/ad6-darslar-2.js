/* 6-sinf Adabiyot — 11–20-darslar (darslik: «Adabiyot 6», Z. Mirzayeva, K. Jalilov, RTM, 2022, 43–67-betlar).
   Zamonaviy asarlar (O. Yoqubov, O‘. Hoshimov, T. Malik) o‘z so‘zimiz bilan bayon qilingan; xalq qo‘shiqlari asl holida. Uyga vazifa yo‘q. */

import { AD6_MEDIA as M } from './ad6-media';

export const AD6_D2 = {
  /* ───────────── 11-dars. «Yaxshilik»: muhokama. O‘xshatish ───────────── */
  'ad6-yaxshilik-muhokama': [
    {
      title: 'Hikoya nega «Yaxshilik» deb nomlangan?',
      emoji: '🤔',
      text: 'Mansur kelinoyisini quvontirmoqchi edi, lekin uning «yaxshiligi» eng og‘ir xabar bilan to‘qnashdi. Sarlavhadagi so‘z endi kinoya ohangini oladi.',
      compare: {
        plain: true,
        labels: ['Mansurning niyati', 'Voqea natijasi'],
        rows: [
          { bad: 'Kelinoyini quvontirish', good: 'Kelinoyi eng og‘ir lahzada umidsizlikka tushdi' },
          { bad: '«Tog‘amdan xat!» deb xushxabar berish', good: 'Xat gospital boshlig‘idan — qoraxat edi' },
          { bad: 'Yaxshi ko‘rgan odamiga yaqin bo‘lish', good: 'Kelinoyi qayrilib qaramay ketdi' },
        ],
      },
      memo: { e: '💡', d: 'Yaxshi niyat har doim ham yaxshi natija bermaydi. Ba’zan shoshilib berilgan umid qayg‘uni yanada og‘irlashtiradi.' },
    },
    {
      title: 'Muhokama savollari',
      emoji: '💬',
      steps: [
        { e: '1', t: 'Xotira', d: 'Nega Mansurning xotirasida mudhish voqea emas, iliq yoz kuni muhrlanib qolgan?' },
        { e: '2', t: 'Kechirim', d: 'Nega kelinoyi Mansurni kechira olmadi? Mansur nima qilishi mumkin edi?' },
        { e: '3', t: 'Tasavvur', d: 'Kelinoyi haqidagi fikringiz hikoya oxirida o‘zgardimi?' },
        { e: '4', t: 'Hayot', d: 'Siz ham chin dildan yaxshilik qilib, natijasi kutilganidek chiqmagan holatga tushganmisiz?' },
      ],
    },
    {
      title: 'O‘xshatish nima?',
      emoji: '🪞',
      rule: 'O‘xshatish — bir shaxs, narsa yoki holatni boshqa narsaga qiyoslab tasvirlash. U tasvirlanayotgan narsaning bir xususiyatiga alohida urg‘u beradi.',
      ruleLabel: 'Badiiy tasvir vositasi',
      morph: {
        items: [
          { parts: [{ t: 'tun', l: 'nima?', c: 'blue' }, { t: 'quzg‘un qanoti', l: 'nimaga?', c: 'amber' }, { t: '-day', l: 'vosita', c: 'rose' }, { t: 'qora', l: 'belgi', c: 'firuza' }], d: 'Erkin Vohidovning «Nido» dostonida tun «quzg‘unning qanotiday» qora deb tasvirlanadi — zulmat kuchayadi.' },
          { parts: [{ t: 'sim', l: 'nima?', c: 'blue' }, { t: 'ilon', l: 'nimaga?', c: 'amber' }, { t: '-day', l: 'vosita', c: 'rose' }, { t: 'to‘lg‘anish', l: 'belgi', c: 'firuza' }], d: 'O‘tkir Hoshimov hikoyasida pushta ustiga tashlangan sim ilonga qiyoslanadi — tasvir jonlanadi.' },
        ],
      },
    },
    {
      title: 'O‘xshatish qanday ifodalanadi?',
      emoji: '🔗',
      cards: [
        { e: '➕', t: '-day / -dek', d: 'qoqqan qoziqday, olovdek' },
        { e: '🟰', t: 'kabi', d: 'bulbul kabi sayradi' },
        { e: '👥', t: 'o‘xshab', d: 'kiyik bolasiga o‘xshab' },
        { e: '🪄', t: 'xuddi … -day', d: 'xuddi oftob chiqqanday' },
      ],
      memo: { e: '🔍', d: 'Har bir o‘xshatishda to‘rt narsani toping: nima o‘xshatilyapti, nimaga o‘xshatilyapti, qaysi vosita bilan va qaysi belgi asosida.' },
    },
    {
      title: '«Yaxshilik»dagi o‘xshatishlar jadvali',
      emoji: '📋',
      table: {
        head: ['O‘xshatish', 'Qaysi xususiyatga urg‘u berilgan?'],
        rows: [
          ['kiyik bolasiga o‘xshar', 'kelinoyining yolg‘izligi, begonaligi'],
          ['qorong‘i tunda oftob chiqqanday', 'xat keltirgan katta quvonch'],
          ['bolta teggan yosh niholday', 'qayg‘udan sinish, kuchsizlanish'],
          ['qoqqan qoziqday qotib qoldim', 'qo‘rquvdan harakatsiz qolish'],
          ['poygadan qolgan chavandozday', 'pochtachining shoshib qochishi'],
        ],
      },
    },
    {
      title: 'Mustaqil o‘qish',
      emoji: '🍦',
      video: M.muzqaymoq,
      text: 'Odil Yoqubovning «Muzqaymoq» hikoyasi ham xalqimiz tarixidagi og‘ir kunlar haqida. Unda o‘n yashar bola oilasi boshiga tushgan kulfatni eslaydi: otasi kitoblarni qoplarga solib boloxonaga yashirgan, kitoblardagi suratlarning ko‘zlari o‘yib tashlangan edi.',
      memo: { e: '🕰️', d: 'Hikoya 1930-yillardagi qatag‘on davri haqida. O‘qib bo‘lgach, bola nima uchun o‘sha kunni unutolmaganini o‘ylang.' },
    },
  ],

  /* ───────────── 12-dars. «Yaxshilik»: loyiha taqdimoti ───────────── */
  'ad6-yaxshilik-loyiha': [
    {
      title: 'Loyiha: urush davri hayoti',
      emoji: '🗂️',
      text: 'Hikoyadan Ikkinchi jahon urushi davri haqida nimalarni bilib oldik? Endi kitob, film va yoshi ulug‘ odamlar xotirasidan ma’lumot to‘plab, «Yaxshilik» hikoyasi asosida taqdimot tayyorlaymiz.',
      steps: [
        { e: '1', t: 'Guruh tuzish', d: '4–5 kishilik guruhlarga bo‘linamiz, har kimga vazifa beramiz.' },
        { e: '2', t: 'Manba', d: 'Kitob, film, muzey yoki bobo-buvilar xotirasi.' },
        { e: '3', t: 'Bog‘lash', d: 'Har bir ma’lumotni hikoyadagi lavha bilan bog‘laymiz.' },
        { e: '4', t: 'Taqdimot', d: 'Har guruhga 3–4 daqiqa vaqt.' },
      ],
    },
    {
      title: 'Hikoya — tarix ko‘zgusi',
      emoji: '🔎',
      tree: {
        root: 'Hikoyada urush davri qanday ko‘rinadi?',
        branches: [
          { e: '✉️', t: 'Xat kutish', d: 'Frontdan keladigan uchburchak xatlar butun oila uchun bayram edi.' },
          { e: '🖤', t: 'Qoraxat', d: 'Jangchi halok bo‘lgani haqidagi xabar butun qishloqni yig‘latardi.' },
          { e: '🌾', t: 'Front orti', d: 'Ayollar, bolalar va qariyalar dalada og‘ir mehnat qilgan.' },
          { e: '🦾', t: 'Yarador pochtachi', d: 'Snaryad qo‘lini mayib qilgan yosh yigit — urush izi.' },
        ],
      },
    },
    {
      title: 'Taqdimot uchun tarixiy ma’lumotlar',
      emoji: '📅',
      facts: [
        { n: '1939–1945', l: 'Ikkinchi jahon urushi yillari' },
        { n: '1941', l: 'urush sobiq ittifoq hududiga kirib keldi' },
        { n: '9-may', l: 'Xotira va qadrlash kuni' },
      ],
    },
    {
      title: 'O‘zbekiston xalqining mehri',
      emoji: '🤝',
      text: 'Urush yillarida O‘zbekistonga boshqa hududlardan ko‘plab odamlar, jumladan yetim bolalar ko‘chirib keltirilgan. Toshkentlik temirchi Shoahmad Shomahmudov va uning rafiqasi Bahri opa turli millatga mansub o‘ndan ortiq yetim bolani o‘z farzandi qilib olgan.',
      memo: { e: '💡', d: 'Taqdimotda bunday misollarni qo‘shsangiz, «yaxshilik» so‘zining haqiqiy ma’nosi ham ko‘rinadi.' },
    },
    {
      title: 'Taqdimotni baholash',
      emoji: '✅',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Ma’lumotlar to‘g‘ri va manbasi aytilgan', '3'],
          ['Hikoyadagi lavhalar bilan bog‘langan', '3'],
          ['Guruhdagi hamma ishtirok etdi', '2'],
          ['Ravon, aniq va vaqtida taqdim etildi', '2'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 10 ball.' },
    },
    {
      title: 'Juftlikda: yillar o‘tib…',
      emoji: '🗣️',
      text: 'Tasavvur qiling: bir necha yildan keyin Mansur va kelinoyisi uchrashib qoldi. Ular nima haqida gaplashadi? Juftlikda qisqa suhbat tuzing va sinfga o‘qib bering.',
      cards: [
        { e: '👦', t: 'Mansur', d: 'Nimani tushuntirmoqchi?' },
        { e: '👩', t: 'Kelinoyi', d: 'Yillar o‘tib nimani tushundi?' },
        { e: '🏆', t: 'Sinf', d: 'Qaysi suhbat eng ishonarli chiqdi?' },
      ],
    },
  ],

  /* ───────────── 13-dars. O‘tkir Hoshimov: muallif, tayyorgarlik ───────────── */
  'ad6-dunyo-muallif': [
    {
      title: 'O‘tkir Hoshimov (1941–2013)',
      emoji: '✍️',
      facts: [
        { n: '1941', l: 'Toshkentda tug‘ilgan' },
        { n: 'Poshsha oyi', l: 'mahallada onasini shunday atashgan' },
        { n: 'Xalq yozuvchisi', l: 'O‘zbekiston xalq yozuvchisi unvoni' },
      ],
    },
    {
      title: 'Ota va ona haqida xotira',
      emoji: '👨‍👩‍👦',
      compare: {
        plain: true,
        labels: ['Otasi', 'Onasi'],
        rows: [
          { bad: 'Bolalar undan qattiq hayiqardi', good: 'Juda mehribon, ko‘chada yig‘lagan bolaning boshini silardi' },
          { bad: 'Biror marta ham urmagan', good: 'Bolalarni koyisa, o‘zi ham yig‘lab, darrov ko‘nglini olardi' },
          { bad: 'Uni hurmat qilishni onasi o‘rgatgan', good: 'Diyonatli, farishtali ayol — yosh-u qari hurmat qilgan' },
        ],
      },
    },
    {
      title: 'Og‘ir bolalik, katta orzu',
      emoji: '📚',
      text: 'Yozuvchining bolaligi urushdan keyingi ocharchilik yillariga to‘g‘ri kelgan. U o‘qish bilan birga ro‘zg‘or ishlarida ota-onasiga yordam bergan. Maktabda adabiyotga mehr qo‘ygan, tinimsiz o‘qib, o‘zbek adabiyotida o‘chmas iz qoldirgan.',
      cards: [
        { e: '📖', t: '«Dunyoning ishlari»', d: 'Onaga bag‘ishlangan qissa' },
        { e: '🚪', t: '«Ikki eshik orasi»', d: 'Roman' },
        { e: '🌗', t: '«Nur borki, soya bor»', d: 'Roman' },
        { e: '🖋️', t: '«Daftar hoshiyasidagi bitiklar»', d: 'Hikmatli fikrlar' },
      ],
    },
    {
      title: '«Dunyoning ishlari» qissasi',
      emoji: '🌞',
      text: 'Muallif aytishicha, qissa katta-kichik hikoyalardan iborat va ularning hammasida eng aziz odam — onasining siymosi bor. Qahramonlarning hammasini yozuvchi o‘z ko‘zi bilan ko‘rgan, faqat ayrimlarining ismini o‘zgartirgan.',
      memo: { e: '⭐', d: 'Muqaddimada yozuvchi osmondagi eng yorug‘ yulduzlar onalarning joni bo‘lsa kerak, deb o‘ylaydi. Onani oftobga qiyoslashning yana qanday sabablarini aytasiz?' },
    },
    {
      title: 'Mutolaadan oldin',
      emoji: '🤔',
      steps: [
        { e: '👩', t: 'Ona', d: 'Onangiz qanday ayol ekani haqida o‘ylab ko‘rganmisiz? Onalarning umumiy jihatlari qanday?' },
        { e: '🏷️', t: 'Sarlavha', d: 'Biz o‘qiydigan hikoya «Eng og‘ir gunoh» deb nomlanadi. Qanday gunoh haqida bo‘lishi mumkin?' },
        { e: '🔄', t: 'Qayting', d: 'Hikoyani o‘qigach, taxminingizni yana tekshirib ko‘ring.' },
      ],
    },
  ],

  /* ───────────── 14-dars. «Eng og‘ir gunoh»: matn bilan ishlash ───────────── */
  'ad6-dunyo-matn': [
    {
      title: 'Kuz va yong‘oq o‘yini',
      video: M.dunyoYt,
      emoji: '🌰',
      text: 'Hikoya qishloq bolalarining kuzgi o‘yini tasviri bilan boshlanadi: xom yong‘oq po‘stini g‘ishtga ishqab tozalash qiyin, qo‘llar xinadek sarg‘ayib ketadi. Kichkina, silliq yong‘oq — eng zo‘r «soqqa». Yong‘oq ham o‘yin, ham qorinni to‘q tutadigan ovqat.',
      memo: { e: '❓', d: 'Nega yozuvchi hikoyani yong‘oq tozalash qiyinligidan boshladi? Bu tasvir keyingi voqealarga qanday bog‘lanadi?' },
    },
    {
      title: 'Qaysi davr?',
      emoji: '🕰️',
      text: 'Urush endigina tugagan, lekin og‘irchilik hali ketmagan yillar. Odamlarga meva-cheva jon kiritgan: bahorda sumalak va ismaloq, keyin tut, olma, uzum, kuzda yong‘oq.',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['o‘g‘ir', 'urib yanchadigan idish (hovoncha)'],
          ['tolqon', 'tuyilgan don yoki yong‘oqdan qilingan to‘yimli taom'],
          ['soqqaquvar', 'yong‘oq soqqa bilan o‘ynaladigan o‘yin'],
          ['uvol', 'ne’matni behuda isrof qilish'],
        ],
      },
    },
    {
      title: 'Voqealar zanjiri (bayon)',
      emoji: '📖',
      steps: [
        { e: '🏆', t: 'Yutuq', d: 'Bola o‘rtoqlari bilan o‘ynab, bir do‘ppi yong‘oq yutadi va onasiga tolqonga beradi.' },
        { e: '🔨', t: 'Soqqa', d: 'Ona yong‘oqlarni chaqib, bilmasdan «yutadigan soqqa»ni ham qo‘shib yuboradi.' },
        { e: '😤', t: 'Injiqlik', d: 'Bola alamidan tolqondan bosh tortadi va tovoqni urib yuboradi — tolqon tuproqqa sochiladi.' },
        { e: '✋', t: 'Ona', d: 'Onaning ko‘zida g‘azab chaqnaydi, qo‘lini ko‘taradi, lekin urmaydi.' },
        { e: '🍠', t: 'Kechki ovqat', d: 'Dasturxonda faqat lavlagi. Ota tolqonni so‘raydi.' },
        { e: '🤐', t: 'Sukut', d: 'Ona aybni o‘ziga oladi, ota uni koyiydi. Bola indamay o‘tiradi.' },
      ],
    },
    {
      title: 'Onaning bir og‘iz gapi',
      emoji: '🍞',
      quote: { text: 'Non-ku bu, ahmoq! Gunoh bo‘ladi-ku!', by: 'O‘tkir Hoshimov, «Eng og‘ir gunoh»' },
      memo: { e: '💭', d: 'Ona nega urmoqchi bo‘lib, urmadi? Uning ko‘zlarida g‘azabdan keyin alam va ta’na paydo bo‘ladi. Siz buni qanday tushunasiz?' },
    },
    {
      title: 'Mutolaa davomida: «Nima uchun?»',
      emoji: '🔍',
      cards: [
        { e: '🥣', t: 'Tolqon', d: 'Nega ona tez-tez tolqon qilardi? (Non ko‘pligidan emas, kamligidan.)' },
        { e: '🎯', t: 'Soqqa', d: 'Bolaning o‘yindan asl maqsadi nima edi?' },
        { e: '😨', t: 'Qo‘rquv', d: 'Ota tolqonni so‘raganda bola nega qo‘rqib ketdi?' },
        { e: '🤥', t: 'Yolg‘on', d: 'Ona nega rostini aytmadi? Rostini aytsa nima bo‘lardi?' },
      ],
    },
  ],

  /* ───────────── 15-dars. «Eng og‘ir gunoh»: muhokama. Badiiy matn xususiyatlari ───────────── */
  'ad6-dunyo-muhokama': [
    {
      title: 'Gunohkor kim?',
      emoji: '⚖️',
      text: 'Sarlavhaga qaytamiz. «Eng og‘ir gunoh» deganda muallif nimani nazarda tutgan?',
      tree: {
        root: '«Eng og‘ir gunoh» nima?',
        branches: [
          { e: '🍞', t: 'Nonni uvol qilish', d: 'Ocharchilik yillarida bir tovoq tolqon butun oilaning rizqi edi.' },
          { e: '🤐', t: 'Onani himoya qilmaslik', d: 'Ona bola uchun haqorat eshitdi, bola esa sukut saqladi.' },
          { e: '💔', t: 'Onani ranjitish', d: 'Bola arzimas soqqa uchun onasiga qo‘pollik qildi.' },
        ],
      },
      memo: { e: '💡', d: 'Muallif bu voqeani yillar o‘tib ham unutolmaydi — yozuvchining o‘zi gunohini tan olib, uni kitobga yozgan.' },
    },
    {
      title: 'Ona obrazi',
      emoji: '👩',
      compare: {
        plain: true,
        labels: ['Ona nima qildi?', 'Bu uning qaysi fazilatini ko‘rsatadi?'],
        rows: [
          { bad: 'Soqqani bilmay chaqib qo‘ydi, kulib kechirim so‘radi', good: 'Mehribonlik, sabr' },
          { bad: 'G‘azablansa ham bolani urmadi', good: 'O‘zini tuta bilish' },
          { bad: 'Tolqonni o‘zi to‘kkanman, dedi', good: 'Fidoyilik, bolasini himoya qilish' },
          { bad: 'Haqoratni indamay ko‘tardi', good: 'Oilada tinchlikni saqlash' },
        ],
      },
    },
    {
      title: 'Guruhlarda: onani ranjitadigan gunohlar',
      emoji: '👥',
      table: {
        head: ['Gunoh', 'Oqibati', 'Tavsiya'],
        rows: [
          ['Yolg‘on gapirish', 'Ishonch yo‘qoladi', 'Har qanday holatda rost gapiring'],
          ['Qo‘pollik qilish', 'Ona qalbi og‘riydi', 'Avval o‘ylab, keyin gapiring'],
          ['Ne’matni isrof qilish', 'Mehnat qadrsizlanadi', 'Nonni, ovqatni asrang'],
          ['Yordam bermaslik', 'Ona yolg‘iz qiynaladi', 'Uy ishlariga qo‘l uring'],
        ],
      },
    },
    {
      title: 'Badiiy matnning o‘ziga xosligi',
      emoji: '🎨',
      rule: 'Badiiy matn (hikoya, qissa, ertak, she’r) boshqa matnlardan farq qiladi: unda muallifning tasvirlanayotgan kishi, narsa yoki voqeaga munosabati aks etadi.',
      ruleLabel: 'Asosiy qoida',
      compare: {
        plain: true,
        labels: ['O‘yin qoidasi matni', '«Eng og‘ir gunoh»dagi tasvir'],
        rows: [
          { bad: 'O‘yinchilar ikki qatorga tiziladi', good: 'Qo‘llar xinadek sarg‘ayadi, soqqa zoldirdek sip-silliq', why: 'O‘xshatish va jonli tasvir' },
          { bad: 'Tekkizsa, jamoaga bir ochko beriladi', good: 'Kichkina soqqa «manaman» degan yong‘oqqa qars etib uriladi', why: 'His-hayajon, muallifning zavqi' },
          { bad: 'Ko‘p ochko to‘plagan jamoa g‘olib', good: 'To‘rttasini yesangiz, yarim kun kekirib yurasiz', why: 'Hazil, shaxsiy munosabat' },
        ],
      },
    },
    {
      title: 'Yozuvchining munosabatini qaysi so‘zlar ochadi?',
      emoji: '🔑',
      sents: {
        items: [
          { s: 'Qo‘lingiz ham {xina qo‘ygandek|o‘xshatish} sarg‘ayib ketadi.' },
          { s: 'Soqqa {zoldirdek sip-silliq|o‘xshatish} bo‘ladi.' },
          { s: 'Manaman degan yong‘oqqa {qars etib|taqlid so‘z} uriladi.' },
          { s: 'Yong‘oqning yana bitta {fazilati|baho so‘zi} bor.' },
        ],
      },
    },
    {
      title: 'Asar ekranda va mustaqil o‘qish',
      emoji: '🎬',
      video: M.urushningSonggi,
      text: '1983-yilda «Dunyoning ishlari» asosida telefilm suratga olingan, unda ona rolini Rixsi Ibrohimova ijro etgan. Yozuvchining onalarga bag‘ishlangan yana bir asari — «Urushning so‘nggi qurboni» hikoyasini mustaqil o‘qing.',
      memo: { e: '✉️', d: 'Juftlikda: onangizga hali aytolmagan gaplaringizni bir-ikki gapda yozing va yaqin do‘stingizga o‘qib bering.' },
    },
  ],

  /* ───────────── 16-dars. Adabiyot va tarix. Takrorlash ───────────── */
  'ad6-adabiyot-tarix': [
    {
      title: 'Tarixiy haqiqat va badiiy to‘qima',
      video: M.tarixYt,
      emoji: '🔭',
      text: 'Ikki matnni solishtiramiz: biri «Bolalar ensiklopediyasi»dan olingan ilmiy matn, ikkinchisi — Tohir Malikning «Falak» qissasidan parcha. Ikkalasi ham Mirzo Ulug‘bek va uning rasadxonasi haqida.',
      compare: {
        plain: true,
        labels: ['Ensiklopediya (tarixchi)', '«Falak» qissasi (yozuvchi)'],
        rows: [
          { bad: 'Faqat aniq, tekshirilgan faktlar', good: 'Faktlar asosida jonli sahna yaratiladi' },
          { bad: 'Qahramonlarning gapi yo‘q', good: 'Qahramonlar suhbatlashadi, his qiladi' },
          { bad: 'Maqsad — ma’lumot berish', good: 'Maqsad — o‘quvchini o‘sha davrga olib kirish' },
        ],
      },
    },
    {
      title: 'Ensiklopediya nima deydi?',
      emoji: '📘',
      facts: [
        { n: 'Samarqand', l: 'Ulug‘bek rasadxona qurdirgan shahar' },
        { n: '1018', l: '«Ziji jadidi Ko‘ragoniy»dagi yulduzlar soni' },
        { n: '3', l: 'hamkor olim: Qozizoda Rumiy, Koshiy, Ali Qushchi' },
      ],
    },
    {
      title: '«Falak» qissasidan parcha (bayon)',
      emoji: '🏛️',
      text: 'Rasadxona yonida ziyofat. Yosh olim Shamsibekni Miram Chalabiy — Qozizoda Rumiyning nabirasi kutib oladi. Ulug‘bek kelgach, hamma salomga turadi. Shoh «Ali Qushchi nega ko‘rinmaydi?» deb so‘raydi, Miram Chalabiy u rasadxonada biroz ushlanib qolganini aytadi.',
      table: {
        head: ['Qahramon', 'Kim?'],
        rows: [
          ['Ulug‘bek', 'tarixiy shaxs, shoh va olim'],
          ['Qozizoda Rumiy', 'tarixiy shaxs, astronom'],
          ['Ali Qushchi', 'tarixiy shaxs, matematik va astronom'],
          ['Miram Chalabiy', 'tarixiy shaxs, Rumiyning nabirasi'],
          ['Shamsibek', 'yozuvchi o‘ylab topgan bo‘lishi mumkin'],
        ],
      },
      memo: { e: '🤔', d: 'Bu ziyofat haqiqatda bo‘lganmi? Tarixiy hujjatlarda bunday aniq suhbat yozilmagan — sahnani yozuvchi tasavvur qilgan.' },
    },
    {
      title: 'Qanday farqlaymiz?',
      emoji: '🧭',
      rule: 'Tarixiy asarda haqiqatda yashagan shaxslar va bo‘lib o‘tgan voqealar asos bo‘ladi, lekin suhbatlar, kechinmalar va ayrim qahramonlarni yozuvchi o‘ylab topishi mumkin. Bunga badiiy to‘qima deyiladi.',
      ruleLabel: 'Xulosa',
      cards: [
        { e: '✅', t: 'Tarixiy haqiqat', d: 'Shaxs, sana, joy, asosiy voqea' },
        { e: '🎨', t: 'Badiiy to‘qima', d: 'Suhbat, his-tuyg‘u, kichik voqealar' },
        { e: '🔎', t: 'Tekshirish', d: 'Ensiklopediya va tarix kitobi bilan solishtirish' },
      ],
    },
    {
      title: 'I chorakda nimalarni o‘rgandik?',
      emoji: '🔁',
      tree: {
        root: 'Takrorlash',
        branches: [
          { e: '📖', t: 'Tahlil bosqichlari', d: 'Mutolaadan oldin, davomida, so‘ng.' },
          { e: '🗣️', t: 'Badiiy asar tili', d: 'Qahramon nutqi, shevadagi va eskirgan so‘zlar.' },
          { e: '😄', t: 'Yumoristik asar', d: '«Shum bola»dagi kulgi va bayon shakllari.' },
          { e: '🪞', t: 'O‘xshatish', d: '«Yaxshilik» va «Eng og‘ir gunoh»dagi qiyoslar.' },
          { e: '🎨', t: 'Badiiy matn', d: 'Muallif munosabati aks etadi.' },
        ],
      },
    },
  ],

  /* ───────────── 17-dars. 1-CHSB ───────────── */
  'ad6-chsb-1': [
    {
      title: '1-CHSB: «Jintepa» matni asosida',
      video: M.jintepaYt,
      emoji: '⛰️',
      text: 'Chorak yakunida O‘tkir Hoshimovning «Jintepa» hikoyasidan parcha asosida yozma ish bajaramiz. Matnni diqqat bilan o‘qing, so‘ng savollarga javob bering.',
      cards: [
        { e: '🧩', t: 'Test', d: 'To‘g‘ri javobni tanlash' },
        { e: '✍️', t: 'Qisqa javob', d: '1–2 gap bilan izohlash' },
        { e: '🔍', t: 'Tahlil', d: 'O‘xshatish va badiiy so‘zlarni topish' },
      ],
    },
    {
      title: 'Hikoya mazmuni (bayon)',
      emoji: '📖',
      steps: [
        { e: '🌱', t: 'Toshbosdi', d: 'Bahorda qishloq bolalari ravoch ustiga tosh bosib qo‘yadi — shunda u sersuv, chuchuk o‘sadi.' },
        { e: '😱', t: 'Jintepa', d: 'Eng baland cho‘qqi haqida vahimali gaplar yuradi, hech kim chiqmagan.' },
        { e: '👵', t: 'Buvi', d: 'Adhamning buvisi bolalarni qaytarmoqchi bo‘lib qattiq koyiydi.' },
        { e: '🌷', t: 'Cho‘qqi', d: 'Rustam va Adham cho‘qqida lola terib, ravochlarga tosh bostiradi.' },
        { e: '⚡', t: 'Momaqaldiroq', d: 'Bolalarning sochi tikka bo‘lib, uchqun chiqqandek ko‘rinadi — ular «ajina» deb qochadi.' },
      ],
    },
    {
      title: 'Diqqat: tog‘dagi chaqmoq',
      emoji: '⚠️',
      text: 'Bolalar ko‘rgan «olov» jinning ishi emas. Momaqaldiroq paytida baland cho‘qqida havo elektrlanadi: soch tikka bo‘ladi, uchida xira ko‘kimtir uchqun ko‘rinishi mumkin.',
      memo: { e: '⚠️', t: 'Diqqat', d: 'Bu chaqmoq yaqin urishi mumkinligi haqidagi xavfli belgi. Bunday paytda cho‘qqidan zudlik bilan pastga tushish, yolg‘iz daraxt va baland joylardan uzoq turish kerak.' },
    },
    {
      title: 'Badiiy matn belgilarini toping',
      emoji: '🔑',
      quote: { text: 'Osmonda to‘rg‘ay tipirchilab, nafas olmay sayraydi.', by: 'O‘tkir Hoshimov, «Jintepa»' },
      sents: {
        items: [
          { s: 'Lolalar xuddi {olovdek lovullab|o‘xshatish} ko‘zni olardi.' },
          { s: 'Ko‘ylagining etagi shamolda {qanotdek silkinar|o‘xshatish} edi.' },
          { s: 'Bulutlar {qora tumandek|o‘xshatish} shiddat bilan suzib o‘tardi.' },
          { s: 'Tanho burgut havoda {vazmin suzib|jonli tasvir} o‘lja axtaradi.' },
        ],
      },
    },
    {
      title: 'Yozma ishni baholash',
      emoji: '📊',
      table: {
        head: ['Topshiriq turi', 'Ball'],
        rows: [
          ['Test savollari (3 ta)', '6'],
          ['Qahramon xarakteri va izoh', '6'],
          ['Badiiy so‘zlarni topish', '6'],
          ['Mazmun bo‘yicha qisqa javoblar (3 ta)', '12'],
          ['O‘xshatishlar va ularning maqsadi (2 ta)', '8'],
          ['Asar turi bo‘yicha xulosa', '2'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 40 ball.' },
    },
  ],

  /* ───────────── 18-dars. CHSB tahlili ───────────── */
  'ad6-chsb-tahlil': [
    {
      title: 'Yozma ishni birga tahlil qilamiz',
      emoji: '🔍',
      text: 'Bugun 1-CHSB javoblarini ko‘rib chiqamiz: qaysi savollar oson bo‘ldi, qaysilarida ko‘p xato qilindi va ularni qanday tuzatamiz.',
      steps: [
        { e: '1', t: 'Natija', d: 'Har kim o‘z ballini ko‘radi.' },
        { e: '2', t: 'Xatolar', d: 'Eng ko‘p uchragan xatolarni birga tahlil qilamiz.' },
        { e: '3', t: 'To‘g‘ri javob', d: 'Namunaviy javoblarni o‘qiymiz.' },
        { e: '4', t: 'Reja', d: 'Kim nimani qayta o‘qishi kerakligini belgilaymiz.' },
      ],
    },
    {
      title: 'Test savollarining javoblari',
      emoji: '✅',
      table: {
        head: ['Savol', 'To‘g‘ri javob'],
        rows: [
          ['Hikoya kimning nomidan bayon qilinadi?', 'Rustam (birinchi shaxs)'],
          ['Bolalar nega Jintepaga bormoqchi bo‘ldi?', 'Ravochga tosh bostirgani'],
          ['Kattalar nega qarshi edi?', 'Bu joy haqida vahimali gaplar yurgani uchun'],
          ['Parchani yumoristik asar deya olamizmi?', 'Ha — bolalarning qo‘rquvi kulgili tasvirlangan'],
        ],
      },
      memo: { e: '💡', d: '«Yumoristik» savoliga «Yo‘q» deb, puxta dalil keltirgan o‘quvchining javobi ham hisobga olinishi mumkin — muhimi, fikr matn bilan asoslansin.' },
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '🚧',
      compare: {
        labels: ['Zaif javob', 'Kuchli javob'],
        rows: [
          { bad: 'Buvisi yomon.', good: 'Buvisi qattiqqo‘l, lekin g‘amxo‘r: bolalarni xavfdan asramoqchi.', why: 'Sifat izoh bilan asoslangan' },
          { bad: 'Ular qo‘rqdi.', good: 'Ular sochidan «olov» chiqqanini ko‘rib, buni ajina deb o‘ylashdi.', why: 'Sabab aniq ko‘rsatilgan' },
          { bad: 'Lolalar chiroyli edi.', good: '«Olovdek lovullab» — lolalarning qip-qizil, yorqinligiga urg‘u berilgan.', why: 'O‘xshatish va maqsadi aytilgan' },
        ],
      },
    },
    {
      title: 'Ochiq savolga javob berish formulasi',
      emoji: '🧩',
      rule: 'Fikr + matndan dalil + izoh. Har bir ochiq javob shu uch qismdan iborat bo‘lsa, to‘liq ball olish oson.',
      ruleLabel: 'Formula',
      cards: [
        { e: '💬', t: 'Fikr', d: 'Savolga bir gapda javob' },
        { e: '📌', t: 'Dalil', d: 'Matndan so‘z yoki lavha' },
        { e: '🔗', t: 'Izoh', d: 'Dalil fikrni qanday tasdiqlaydi' },
      ],
    },
    {
      title: 'O‘zingizga baho bering',
      emoji: '🪜',
      table: {
        head: ['Nechta savolga javob berdingiz?', 'Baho'],
        rows: [
          ['10–11 ta', 'Juda yaxshi!'],
          ['7–9 ta', 'Yaxshi, lekin sal ko‘proq ishlash kerak'],
          ['7 tadan kam', 'Ancha ishlash kerak'],
        ],
      },
      memo: { e: '🎯', d: 'Xatolaringizni daftarga yozing va II chorakda shu turdagi savollarga alohida e’tibor bering.' },
    },
  ],

  /* ───────────── 19-dars. Xalq qo‘shiqlari va turlari ───────────── */
  'ad6-xalq-qoshiqlari': [
    {
      title: 'Xalq og‘zaki ijodi',
      video: M.tangalikYt,
      emoji: '🪕',
      rule: 'Xalq ertaklari, qo‘shiqlar, maqollar, topishmoqlar avval og‘zaki paydo bo‘lgan va avloddan avlodga o‘tib bizgacha yetib kelgan. Ularni bitta shoir emas, xalq yaratgan. Boshqacha nomi — folklor (inglizcha folk — «xalq», lore — «donolik»).',
      ruleLabel: 'Ta’rif',
      memo: { e: '🎬', d: '«Tangalik bolalar» filmidan lavhani tomosha qiling. Bunday qo‘shiqlar sizda qanday his-tuyg‘u uyg‘otadi?' },
    },
    {
      title: 'Bolalar qo‘shig‘i',
      emoji: '👧',
      poem: {
        lines: ['Tokchaga bug‘doy sepuvdim,', 'Undimikin-o, undimikin?', 'Mashrabboy uydan chiqmaydi,', 'Yotdimikin-o, yotdimikin?'],
        author: 'Xalq qo‘shig‘i',
      },
      memo: { e: '🌙', d: 'Bu qo‘shiqni bolalar kechki payt o‘rtoqlarini o‘yinga chaqirish uchun aytishgan.' },
    },
    {
      title: 'Xalq qo‘shiqlarining turlari',
      emoji: '🌳',
      tree: {
        root: 'O‘zbek xalq qo‘shiqlari',
        branches: [
          { e: '🌾', t: 'Mehnat qo‘shiqlari', d: 'Ish paytida aytiladi.', ex: ['O‘rog‘im olmos', 'Mayda-yo mayda'] },
          { e: '🎉', t: 'Mavsum-marosim qo‘shiqlari', d: 'Mavsum, bayram, to‘y va marosimlarda.', ex: ['Suz xotin', 'Ramazon', 'Yor-yor', 'Boychechak'] },
          { e: '💗', t: 'Lirik qo‘shiqlar', d: 'Marosimga bog‘liq emas, his-tuyg‘uni ifodalaydi.', ex: ['Yo‘l bo‘lsin', 'Omonyor'] },
        ],
      },
    },
    {
      title: 'Mehnat qo‘shig‘i',
      emoji: '🌾',
      poem: {
        lines: ['O‘rog‘im olmos,', 'O‘rishdan qolmas.', 'Sira ham tolmas,', 'O‘rmasam bo‘lmas.'],
        author: 'Xalq qo‘shig‘i (o‘rim paytida aytilgan)',
      },
      memo: { e: '🥁', d: 'Qisqa, bir xil ohangli misralar ish ritmiga mos: har bir misraga bir siltov to‘g‘ri keladi.' },
    },
    {
      title: 'Marosim qo‘shig‘i',
      emoji: '🌧️',
      poem: {
        lines: ['Suz xotin, suzma xotin,', 'Ko‘lankasi maydon xotin,', 'Yomg‘ir yog‘dir, ho‘l bo‘lsin,', 'Yer-u jahon ko‘l bo‘lsin.'],
        author: 'Xalq qo‘shig‘i (qurg‘oqchilikda yomg‘ir chaqirish marosimi)',
      },
    },
    {
      title: 'Qo‘shiq kim uchun, qachon aytilgan?',
      emoji: '📋',
      table: {
        head: ['Qo‘shiq', 'Turi', 'Kim aytgan?'],
        rows: [
          ['Havodagi hulkarman…', 'mehnat qo‘shig‘i', 'kattalar'],
          ['Oq terakmi, ko‘k terak?', 'o‘yin qo‘shig‘i', 'bolalar'],
          ['Omonyor', 'lirik qo‘shiq', 'kattalar'],
          ['Bizlar yor-yor aytaylik…', 'marosim (to‘y) qo‘shig‘i', 'kattalar'],
          ['Boychechak', 'mavsum (bahor) qo‘shig‘i', 'bolalar'],
        ],
      },
    },
  ],

  /* ───────────── 20-dars. Xalq qo‘shiqlari: loyiha taqdimoti ───────────── */
  'ad6-qoshiq-loyiha': [
    {
      title: 'Bir qo‘shiq — ko‘p variant',
      emoji: '🔀',
      text: 'Xalq qo‘shiqlari turli odamlar tomonidan turli vaziyatlarda aytiladi. Shuning uchun bitta qo‘shiqning bir necha varianti (talqini) paydo bo‘ladi. Masalan, allaning juda ko‘p talqinlari bor.',
      memo: { e: '🌙', d: 'Bolaligingizda qanday allalar eshitgansiz? Nima uchun allani «sehrli qo‘shiq» deyish mumkin?' },
    },
    {
      title: 'Alla: birinchi variant',
      emoji: '🧸',
      poem: {
        lines: ['Alla aytay, jonim bolam,', 'Quloq solgin, alla.', 'Shirin allam tinglab asta', 'Uxlab qolgin, alla.'],
        author: 'Xalq allasi',
      },
    },
    {
      title: 'Alla: ikkinchi variant',
      emoji: '🌟',
      poem: {
        lines: ['Alla aytay, jonim bolam, orom olgin, alla,', 'Qo‘zichog‘im, tinglab nolam, uxlab qolgin, alla.', 'Onang so‘zin tingla, bolam, quloq solgin, alla,', 'Mayli, olim bo‘lma, ammo odam bo‘lgin, alla.'],
        author: 'Xalq allasi',
      },
    },
    {
      title: 'Variantlarni solishtiramiz',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Birinchi variant', 'Ikkinchi variant'],
        rows: [
          { bad: 'Qisqa misralar, sokin ohang', good: 'Uzun misralar, har biri «alla» bilan tugaydi' },
          { bad: 'Asosiy tilak — bola uxlasin, omon bo‘lsin', good: 'Bola odobli, mard, yurtparvar bo‘lsin' },
          { bad: 'Onaning mungli kechinmalari bor', good: 'Ota-ona orzusi, nasihat ohangi' },
        ],
      },
      memo: { e: '🎵', d: 'Ikkala allani ham kuyga solib ko‘ring. Sizga qaysi biri ko‘proq yoqdi va nega?' },
    },
    {
      title: 'Loyiha taqdimoti',
      emoji: '🎙️',
      steps: [
        { e: '1', t: 'Yig‘ish', d: 'Guruh yoshi kattalardan xalq qo‘shiqlarini so‘rab, audio yozib keladi.' },
        { e: '2', t: 'Turini aniqlash', d: 'Mehnat, mavsum-marosim yoki lirik qo‘shiqmi?' },
        { e: '3', t: 'Vaziyat', d: 'Qachon, kim tomonidan, nima maqsadda aytilgan?' },
        { e: '4', t: 'Tinglash', d: 'Yozuvni sinfga eshittirib, variantlarni solishtiramiz.' },
      ],
    },
    {
      title: 'Taqdimotni baholash',
      emoji: '✅',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Qo‘shiq yozib olingan yoki ijro etildi', '3'],
          ['Turi va aytilish vaziyati to‘g‘ri aniqlandi', '3'],
          ['Kimdan yozib olingani aytildi', '2'],
          ['Guruh hamjihat ishladi', '2'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 10 ball.' },
    },
  ],
};
