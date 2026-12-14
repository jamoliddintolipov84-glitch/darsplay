/* 5-sinf Adabiyot — 41–50-darslar (darslik: «Adabiyot 5», II qism, 34–74-betlar).
   Bobur ruboiylari asl holida. Erkin Vohidov she’rlari va R. Kipling «Maugli» (o‘zbekcha tarjima) o‘z so‘zimiz bilan bayon qilingan,
   har darsda ko‘pi bilan bitta qisqa iqtibos. 3-BSB darslikda yo‘q — o‘zimiz tuzdik (taxminiy). Uyga vazifa yo‘q. */

export const AD5_D5 = {
  /* ───────────── 41-dars. Bobur ruboiylari (4–6) ───────────── */
  'ad5-bobur-2': [
    {
      title: '4-ruboiy: vafo va jafo',
      emoji: '⚖️',
      poem: {
        lines: ['Har kimki vafo qilsa – vafo topqusidur!', 'Har kimki jafo qilsa – jafo topqusidur!', 'Yaxshi kishi ko‘rmagay yomonlik hargiz,', 'Har kimki yomon bo‘lsa – jazo topqusidur!'],
        author: 'Zahiriddin Muhammad Bobur',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['vafo', 'sadoqat, so‘zda turish'], ['jafo', 'zulm, azob berish'], ['hargiz', 'aslo, hech qachon'], ['topqusidur', 'topadi']],
      },
    },
    {
      title: 'Qilmish — qidirmish',
      emoji: '🔁',
      compare: {
        plain: true,
        labels: ['Kim nima qilsa…', '…nima topadi'],
        rows: [
          { bad: 'vafo qilsa', good: 'vafo topadi' },
          { bad: 'jafo qilsa', good: 'jafo topadi' },
          { bad: 'yaxshi bo‘lsa', good: 'yomonlik ko‘rmaydi' },
          { bad: 'yomon bo‘lsa', good: 'jazo topadi' },
        ],
      },
      memo: { e: '💬', d: 'Mos maqollar: «Yaxshilik qil — suvga tashla, baliq bilar, baliq bilmasa — Xoliq bilar», «Nima eksang, shuni o‘rasan».' },
    },
    {
      title: '5-ruboiy: murod va tark',
      emoji: '🎯',
      poem: {
        lines: ['Ko‘ngli tilagan murodig‘a yetsa kishi,', 'Yo borcha murodlarni tark etsa kishi.', 'Bu ikki ish muyassar o‘lmasa olamda,', 'Boshini olib bir sorig‘a ketsa kishi.'],
        author: 'Zahiriddin Muhammad Bobur',
      },
      tree: {
        root: '«Bu ikki ish»',
        branches: [
          { e: '🏆', t: '1-yo‘l', d: 'Ko‘ngil tilagan murodga yetish.' },
          { e: '🕊️', t: '2-yo‘l', d: 'Barcha murodlardan voz kechish.' },
          { e: '🚶', t: 'Aks holda', d: 'Boshini olib bir tomonga ketish.' },
        ],
      },
      memo: { e: '📒', d: 'Murod — istak, maqsad. Muyassar — nasib, imkon. «Boshini olib ketmoq» — hamma narsani qoldirib uzoqlarga ketish.' },
    },
    {
      title: 'Orzu, umid va maqsad',
      emoji: '🌠',
      cards: [
        { e: '💭', t: 'Orzu', d: 'Ko‘ngil istagan narsa, ba’zan xayoliy' },
        { e: '🌱', t: 'Umid', d: 'Yaxshi narsa bo‘lishiga ishonch' },
        { e: '🎯', t: 'Maqsad', d: 'Reja va harakat bilan erishiladigan natija' },
      ],
      memo: { e: '🤔', d: 'Inson barcha murodlariga yeta oladimi? Buning uchun nima kerak — bilim, mehnat, sabr?' },
    },
    {
      title: '6-ruboiy: beqayd shoh',
      emoji: '🐅',
      poem: {
        lines: ['Beqaydmen-u xarobi siym ermasmen,', 'Ham mol yig‘ishtirur laim ermasmen.', 'Kobulda iqomat etti Bobur, dersiz,', 'Andoq demangizlarkim, muqim ermasmen.'],
        author: 'Zahiriddin Muhammad Bobur',
      },
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['qayd', 'kishan'], ['beqayd', 'kishansiz, erkin'], ['siym', 'oltin, kumush'], ['laim', 'gado, pastkash'], ['iqomat', 'yashash, o‘rnashish'], ['muqim', 'bir joyda qoluvchi']],
      },
    },
    {
      title: 'Bobur — qanday shoh?',
      emoji: '👑',
      compare: {
        plain: true,
        labels: ['Ertaklardagi ochko‘z shoh', 'Bobur ruboiysida'],
        rows: [
          { bad: 'Oltin-kumushga bog‘langan', good: 'Boylikka qul emas' },
          { bad: 'Mol yig‘ishdan to‘ymaydi', good: 'Mol yig‘uvchi pastkash emas' },
          { bad: 'Taxtiga mahkam yopishgan', good: 'Bir joyda muqim emas, erkin' },
        ],
      },
      memo: { e: '💡', d: 'Ruboiydagi murojaat — o‘quvchiga, odamlarga: «Bobur Kobulda qolib ketdi demang — men muqim emasman».' },
    },
  ],

  /* ───────────── 42-dars. 3-BSB. Loyiha ishi. Maktub yozish ───────────── */
  'ad5-bsb-3': [
    {
      title: '3-BSB: Loyiha ishi. Maktub yozish (50 ball)',
      emoji: '✉️',
      rule: 'Maktub — ma’lum bir kishiga yoziladigan xat. Unda murojaat, asosiy fikr va xayrlashuv bo‘ladi.',
      ruleLabel: 'Maktub nima?',
      text: 'Bugun o‘qigan asarlarimizdagi qahramonlardan biriga yoki muallifga maktub yozamiz. Hajmi — 10–14 gap.',
    },
    {
      title: 'Kimga maktub yozamiz?',
      emoji: '📮',
      cards: [
        { e: '🎻', t: 'Jamol yoki Yanguliga', d: '«Hellados»' },
        { e: '🐅', t: 'Boburga', d: 'Ruboiylari haqida fikringiz' },
        { e: '🦁', t: 'Durrojga', d: '«Sher bilan Durroj»' },
        { e: '👴', t: 'O‘tinchi cholga', d: '«Hotami Toy»' },
      ],
    },
    {
      title: 'Maktubning tuzilishi',
      emoji: '🧱',
      steps: [
        { e: '1', t: 'Murojaat', d: '«Aziz Yanguli!», «Hurmatli Bobur bobo!»' },
        { e: '2', t: 'Salom va tanishuv', d: 'O‘zingizni tanishtiring, nega yozayotganingizni ayting.' },
        { e: '3', t: 'Asosiy qism', d: 'Qahramonga savol, maslahat, his-tuyg‘ularingiz.' },
        { e: '4', t: 'Xulosa', d: 'Tilaklaringiz, undan nima o‘rganganingiz.' },
        { e: '5', t: 'Xayrlashuv va imzo', d: '«Hurmat bilan, …», sana.' },
      ],
    },
    {
      title: 'Loyiha bosqichlari',
      emoji: '🗂️',
      table: {
        head: ['Bosqich', 'Nima qilinadi?'],
        rows: [
          ['Tanlash', 'Qahramon va maktub maqsadini tanlash'],
          ['Reja', 'Maktubning 5 qismini qisqacha belgilash'],
          ['Yozish', 'Qoralama yozish'],
          ['Tekshirish', 'Juftlikda o‘qib, xatolarni tuzatish'],
          ['Taqdimot', 'Eng yaxshi maktublarni sinfda ifodali o‘qish'],
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📊',
      table: {
        head: ['Mezon', 'Ball'],
        rows: [
          ['Maktub tuzilishi (murojaat, asosiy qism, xayrlashuv)', '10'],
          ['Asar mazmunini to‘g‘ri bilish', '10'],
          ['Qahramonga munosabat, dalil', '10'],
          ['Ijodkorlik va samimiyat', '10'],
          ['Imlo, tinish belgilari', '10'],
        ],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 50 ball.' },
    },
    {
      title: 'Namunadan bir parcha',
      emoji: '🖊️',
      doc: {
        title: 'Maktub (boshlanishi)',
        text: 'Aziz Yanguli! Men O‘zbekistondagi 5-sinf o‘quvchisiman. Sening hikoyangni o‘qib, uzoq o‘yladim. Avvaliga seni bezori deb o‘ylagandim, lekin keyin qalbing qanchalik pok ekanini angladim…',
        from: 'Namuna — o‘quvchi o‘zicha davom ettiradi',
      },
    },
  ],

  /* ───────────── 43-dars. Erkin Vohidov. «Tandir haqida ertak» ───────────── */
  'ad5-tandir-ertak': [
    {
      title: 'Erkin Vohidov (1936–2016)',
      emoji: '✍️',
      facts: [
        { n: '1936', l: 'o‘qituvchi oilasida tug‘ilgan' },
        { n: 'Xalq shoiri', l: 'O‘zbekiston xalq shoiri' },
        { n: 'Qahramon', l: '«O‘zbekiston Qahramoni» unvoni' },
      ],
      text: 'Shoirning bolaligi urush yillariga to‘g‘ri kelgan: otasi frontda, onasi qishloq kengashida ishlagan, oila qiyinchilikda yashagan. Tol novdasidan yasalgan «toychoq»ni minib chopgan kunlari, bolalik xotiralari keyinchalik she’r va dostonlariga ko‘chgan.',
    },
    {
      title: 'Mutolaadan oldin',
      emoji: '🏡',
      cards: [
        { e: '👨‍👩‍👧', t: 'Oilaviy an’ana', d: 'Oilangizda qanday odatlar bor?' },
        { e: '💔', t: 'Qadrli narsa', d: 'Uni olib qo‘yishsa, qanday his qilasiz?' },
        { e: '🍞', t: 'Tandir noni', d: 'Nega u boshqacha mazali?' },
      ],
    },
    {
      title: 'She’r voqeasi',
      emoji: '📖',
      steps: [
        { e: '🏠', t: 'Kichkina hovli', d: 'Kichkina chol va kampir pastak tandiri bilan 60 yil yashagan.' },
        { e: '🛣️', t: 'Yangi ko‘cha', d: 'Hovlidan katta ko‘cha o‘tadigan bo‘ladi — uy buziladi.' },
        { e: '🏢', t: 'Yangi uy', d: 'Ularga shinam, yorug‘, birinchi qavatdan uy berishadi.' },
        { e: '😔', t: 'Faqat…', d: 'Hamma narsa bor — faqat tandir yo‘q!' },
        { e: '🏛️', t: 'Idoralar', d: 'Boshqarma, raysovet, JEK — hamma «mumkin emas» deydi.' },
        { e: '🧱', t: 'Hashar', d: 'Oxiri ruxsat beriladi, qo‘shnilar birga tandir qurib berishadi.' },
      ],
    },
    {
      title: 'Chol-kampir nega tandirni sevadi?',
      emoji: '❤️',
      tree: {
        root: 'Tandir — bu…',
        branches: [
          { e: '🕰️', t: 'Xotira', d: '60 yillik hayot, o‘g‘illar shu yerda ulg‘aygan.' },
          { e: '🍞', t: 'Rizq', d: 'Issiq non — oila barakasi.' },
          { e: '🇺🇿', t: 'An’ana', d: 'Ota-bobolardan qolgan milliy qadriyat.' },
          { e: '🤝', t: 'Qo‘shnichilik', d: 'Tongda har eshikka bir juft issiq non kiradi.' },
        ],
      },
      quote: { text: 'Faqat bunda yo‘q ekan tandir.', by: 'Erkin Vohidov' },
    },
    {
      title: '«Kichkina» va «katta» so‘zlari',
      emoji: '🔍',
      compare: {
        plain: true,
        labels: ['She’r boshida', 'She’r oxirida'],
        rows: [
          { bad: 'Mo‘jaz hovli, pastak tandir', good: 'Katta uy, pastakkina tandir' },
          { bad: 'Kichkina chol va kampir', good: 'Kichkina chol va kampir' },
        ],
      },
      memo: { e: '💡', d: 'Uy kattalashdi, lekin chol-kampir va ularning tandiri o‘sha-o‘sha: odamlar qadriyatini zamon o‘zgarsa ham saqlaydi.' },
    },
    {
      title: 'Lug‘at va o‘zbekona odatlar',
      emoji: '📒',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['mo‘jaz', 'kichik'],
          ['devol', 'devor'],
          ['olucha', 'olcha daraxti'],
          ['raysovet', 'tuman kengashining eski nomi'],
          ['jilkontor (JEK)', 'ko‘p qavatli uylarni nazorat qiluvchi tashkilotning eski nomi'],
          ['proyekt', 'loyiha'],
          ['paqir', 'chelak'],
        ],
      },
      memo: { e: '🇺🇿', d: 'She’rdagi o‘zbekona odatlar: hashar, qo‘shnilar yordami, non ulashish, qariyalarni hurmat qilish.' },
    },
  ],

  /* ───────────── 44-dars. «Matmusaning tandiri» ───────────── */
  'ad5-matmusa-tandiri': [
    {
      title: '«Donishqishloq latifalari»',
      emoji: '😄',
      rule: 'Hajviy asar — kishilardagi kamchiliklarni kulgi orqali ko‘rsatuvchi asar. Uning maqsadi — kuldirib, o‘ylatish va xatodan qaytarish.',
      ruleLabel: 'Hajviya',
      text: 'Erkin Vohidovning «Donishqishloq latifalari» turkumida sodda, lekin «pishiq» Matmusa haqidagi kulgili she’rlar bor.',
    },
    {
      title: 'Matmusaning «arzon» tadbiri',
      emoji: '🧱',
      steps: [
        { e: '👩', t: 'Xotinining iltimosi', d: 'Hammada bor, menga ham tandir qurib ber.' },
        { e: '🤔', t: 'Matmusaning o‘yi', d: 'Pul sarflamay, eng arzon yo‘lini topadi: o‘zi «qolip» bo‘ladi!' },
        { e: '🪣', t: 'Loy', d: 'Somon, jun qo‘shib loy qoradi.' },
        { e: '👦', t: 'Bolalar', d: 'Oftobda cho‘k tushgan Matmusaning ustiga loy suvashdi.' },
        { e: '☀️', t: 'Quritish', d: 'Loy qotdi — Matmusa ichida qoldi, faqat boshi qimirlaydi.' },
      ],
    },
    {
      title: 'Qishloq maslahati',
      emoji: '🧐',
      text: 'Qishloq donishmandlari yig‘ilib bahslashadi: tandirni butun saqlab, Matmusani qanday chiqarish mumkin? Bosh hakam «chora» topadi — Matmusaning boshini arralash kerak! Matmusa esa qadri bilinmaganidan norozi bo‘lib, boshini olib ketmoqchi ekanini aytadi.',
      quote: { text: 'Chig‘anoq qurt singari faqat boshi qimirlar.', by: 'Erkin Vohidov' },
    },
    {
      title: 'So‘z o‘yini',
      emoji: '🎭',
      compare: {
        plain: true,
        labels: ['So‘zma-so‘z ma’no', 'Ko‘chma ma’no'],
        rows: [
          { bad: 'Boshini arralash', good: '—' },
          { bad: 'Boshini olib ketmoq', good: 'Hamma narsani tashlab ketmoq' },
          { bad: 'Pishiq — puxta, tejamkor', good: 'Bu yerda kinoya: aslida soddalik' },
        ],
      },
      memo: { e: '💡', d: 'Shoir iboralarni so‘zma-so‘z va ko‘chma ma’noda o‘ynatib, kulgi yaratadi.' },
    },
    {
      title: 'Nimani tanqid qiladi?',
      emoji: '🎯',
      tree: {
        root: '«Matmusaning tandiri»da tanqid',
        branches: [
          { e: '💰', t: 'Ziqnalik', d: 'Pul tejayman deb o‘zini balo-qazoga qo‘yish.' },
          { e: '🤦', t: 'O‘ylamay ish qilish', d: 'Oqibatini oldindan o‘ylamaslik.' },
          { e: '🗣️', t: 'Quruq maslahat', d: 'Qishloq «donishmand»larining bema’ni chorasi.' },
        ],
      },
    },
    {
      title: 'Lug‘at',
      emoji: '📒',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [
          ['loyshuvoq', 'loysuvoq'],
          ['tanda', 'badanda, butun tanada'],
          ['mo‘y', 'tuk, soch'],
          ['chig‘anoq qurt', 'qobig‘ini ko‘tarib yuradigan shilliqqurt'],
          ['donish', 'donishmand, aqlli'],
          ['betayin', 'bema’ni, tayinsiz'],
        ],
      },
    },
  ],

  /* ───────────── 45-dars. «Tandir kiygan Matmusa» ───────────── */
  'ad5-tandir-kiygan': [
    {
      title: '«Tandir kiygan Matmusa»',
      emoji: '🫏',
      steps: [
        { e: '🏙️', t: 'Shaharga', d: 'O‘zi tandir qurolmay, Matmusa tandir sotib olgani bozorga boradi.' },
        { e: '🔔', t: 'Zo‘r tandir', d: 'Chertsa uch kun jaranglaydigan tandir tanlaydi.' },
        { e: '❓', t: 'Muammo', d: 'Uni qishloqqa qanday olib ketadi? Eshakka ortib bo‘lmaydi.' },
        { e: '💡', t: 'Bozor «tadbiri»', d: 'Eshakka — Matmusa, Matmusaga — tandir mindiriladi!' },
      ],
    },
    {
      title: 'Adashgan yo‘lovchi',
      emoji: '🌌',
      text: 'Tandir ichidan Matmusa faqat osmonni ko‘radi, yo‘lni ko‘rmaydi, odamlardan uyini so‘rolmaydi. U Xudodan eshagiga aql berishini so‘raydi. Eshak esa bedapoya ko‘rib, g‘arbdagi qishloq o‘rniga sharq tomon ketadi. Aytishlaricha, Matmusa hali ham cho‘lda yo‘lda emish…',
      table: {
        head: ['So‘z', 'Ma’nosi'],
        rows: [['mag‘rib', 'g‘arb'], ['mashriq', 'sharq'], ['bedapoya', 'beda ekilgan dala'], ['tavakkal', 'ishonib, xavf bilan']],
      },
    },
    {
      title: 'Shoirning nasihati',
      emoji: '🗣️',
      quote: { text: 'Matmusadek o‘zimiz tandir kiygan bo‘lmaylik!', by: 'Erkin Vohidov' },
      text: 'Shoir adashgan odamdan kulmaslikka chaqiradi va ogohlantiradi: o‘zimiz ham ko‘zimizni to‘sib qo‘yadigan «tandir» — tor fikr, o‘jarlik, o‘ylamay ish qilish — kiyib olmaylik.',
    },
    {
      title: 'Matmusa qanday odam?',
      emoji: '🧩',
      table: {
        head: ['Xususiyat', 'Misol'],
        rows: [
          ['sodda', 'bozordagilar maslahatiga ko‘r-ko‘rona ko‘nadi'],
          ['ziqna / tejamkor', 'pul sarflamay tandir qurmoqchi bo‘ldi'],
          ['oilaparvar', 'xotinining iltimosini bajarmoqchi'],
          ['ilmsiz', 'oqibatini o‘ylamay ish qiladi'],
          ['uddaburon emas', 'oddiy ishni ham eplay olmaydi'],
        ],
      },
    },
    {
      title: '«Yig‘lab yozganman»',
      emoji: '😢',
      text: 'Erkin Vohidov aytgan ekan: latifalarimni o‘qib hamma kuladi, men esa ularni yig‘lab yozganman. Nega? Chunki shoir hayotdagi soddalik, ilmsizlik, o‘ylamay ish qilish kabi illatlardan qayg‘urgan. Kulgi ortida jiddiy dard bor.',
      memo: { e: '🤔', d: 'Matmusadan ham nimadir o‘rganish mumkinmi? Masalan, oilasiga g‘amxo‘rligi, tavakkalchiligi.' },
    },
    {
      title: 'Ikki hajviyani taqqoslaymiz',
      emoji: '🔗',
      compare: {
        plain: true,
        labels: ['«Matmusaning tandiri»', '«Tandir kiygan Matmusa»'],
        rows: [
          { bad: 'Tandir ichida qotib qoldi', good: 'Tandir ichida yo‘l ko‘rmay qoldi' },
          { bad: 'Qishloq maslahati — bosh arralash', good: 'Bozor maslahati — tandir kiyish' },
          { bad: 'Boshini olib ketmoqchi', good: 'Hali ham cho‘lda adashib yurgan' },
        ],
      },
    },
  ],

  /* ───────────── 46-dars. R. Kipling. «Maugli»: «Mauglining birodarlari» (1) ───────────── */
  'ad5-maugli-1': [
    {
      title: 'Redyard Kipling (1865–1936)',
      emoji: '✍️',
      facts: [
        { n: '1865', l: '30-dekabrda Hindistonning Mumbay shahrida tug‘ilgan' },
        { n: 'Nobel', l: 'inglizlar orasida birinchi Nobel mukofoti sohibi' },
        { n: '«Jungli kitobi»', l: 'Maugli haqidagi asar' },
      ],
      text: 'Bolaligining quvnoq davri Hindistonda o‘tgan. 6 yoshida Angliyadagi qattiq tartibli maktabga berilgan; unga faqat cheksiz xayollari taskin bergan. Keyin o‘sha xayollar mashhur asarlarga aylangan.',
      memo: { e: '📒', d: 'Nobel mukofoti — ilm, adabiyot, tinchlikka qo‘shgan hissa uchun har yili beriladigan nufuzli xalqaro mukofot.' },
    },
    {
      title: 'Asar qahramonlari',
      emoji: '🐾',
      cards: [
        { e: '🧒', t: 'Maugli', d: '«Qurbaqacha» — bo‘rilar asragan odam bolasi' },
        { e: '🐺', t: 'Ona Bo‘ri (Raksha)', d: '«Himoyachi»' },
        { e: '🐅', t: 'Sherxon', d: 'Oqsoq yo‘lbars' },
        { e: '🦊', t: 'Taboqi', d: 'Xushomadgo‘y chiyabo‘ri' },
        { e: '🐻', t: 'Balu', d: 'Changalzor qonunlari ustozi' },
        { e: '🐆', t: 'Bagira', d: 'Qora qoplon' },
        { e: '🐺', t: 'Akela', d: '«Yagona» — To‘da yetakchisi' },
      ],
    },
    {
      title: 'Bo‘rig‘ordagi mehmon',
      emoji: '🌙',
      steps: [
        { e: '🦊', t: 'Taboqi', d: 'Xushomad qilib, Sherxon shu tog‘larda ov qilishini xabar qiladi.' },
        { e: '🔥', t: 'Sherxon', d: 'O‘tinchilar gulxaniga sakrab, panjasini kuydirib, o‘ljasini qo‘ldan chiqaradi.' },
        { e: '👶', t: 'Odam bolasi', d: 'Bo‘ri uyasiga yalang‘och, qo‘rqmas jajji bola kirib keladi.' },
        { e: '🤱', t: 'Ona Bo‘ri', d: 'Bolani o‘z bolalari qatoriga oladi va «Maugli» deb ataydi.' },
      ],
    },
    {
      title: 'Ona Bo‘rining jasorati',
      emoji: '🛡️',
      text: 'Sherxon g‘or og‘ziga kelib, «odam bolasi mening o‘ljam» deb talab qiladi. Lekin g‘or unga tor. Ona Bo‘ri olg‘a tashlanib, bolani hech kim o‘ldirolmasligini, u To‘da bilan yashab, ov qilishini aytadi. Sherxon jang qilishdan qo‘rqib chekinadi.',
      quote: { text: 'Odam bolasi menga tegishli va mening bag‘rimda qoladi!', by: 'R. Kipling, «Maugli»' },
    },
    {
      title: 'To‘da kengashi',
      emoji: '🪨',
      steps: [
        { e: '📜', t: 'Qonun', d: 'Bo‘ri bolalari oy to‘lgan kecha To‘da kengashiga ko‘rsatiladi.' },
        { e: '🐺', t: 'Akela', d: '«Hoy bo‘rilar, ogoh bo‘ling!» deb ovoz beradi.' },
        { e: '🐻', t: 'Balu', d: 'Odam bolasini yoqlab, uni tarbiyalashni bo‘yniga oladi.' },
        { e: '🐆', t: 'Bagira', d: 'Bola uchun tovon sifatida semiz qo‘tosni in’om qiladi.' },
        { e: '✅', t: 'Qaror', d: 'Maugli Sion to‘dasining farzandi bo‘lib qoladi.' },
      ],
    },
    {
      title: 'Taboqi — qanday maxluq?',
      emoji: '🦊',
      tree: {
        root: 'Taboqining xususiyatlari',
        branches: [
          { e: '🍯', t: 'Xushomadgo‘y', d: 'Ota Bo‘rini maqtab, ovqat so‘raydi.' },
          { e: '🗞️', t: 'G‘iybatchi', d: 'Shumxabar tarqatib, janjal qo‘zg‘aydi.' },
          { e: '🐍', t: 'Ayyor', d: 'Bolalarni ota-onasi oldida ataylab maqtab, tashvishga soladi.' },
          { e: '🐅', t: 'Malay', d: 'Sherxonning ortidan yuradi.' },
        ],
      },
      memo: { e: '💡', d: 'Akela odam bolasini aqlli deb biladi va kelajakda u To‘daga katta yordam berishiga ishonadi.' },
    },
  ],

  /* ───────────── 47-dars. «Mauglining birodarlari» (2) ───────────── */
  'ad5-maugli-2': [
    {
      title: 'O‘n yil o‘tib',
      emoji: '🌳',
      text: 'Maugli bo‘rilar orasida o‘sdi. Ota Bo‘ri unga changalzorning har bir tovushini tushunishni, Balu — qonunlarni, Bagira — daraxtga chiqishni o‘rgatdi. U bo‘rilarning panjasidagi tikanlarni olib, ularga yordam berardi. Lekin hech bir bo‘ri uning ko‘ziga tik qaray olmasdi.',
      memo: { e: '📒', d: 'Bagira o‘rgatgan qonun: sen uchun qo‘tos tovon to‘langan — shuning uchun uy hayvonlariga hech qachon tegma.' },
    },
    {
      title: 'Sherxonning makri',
      emoji: '🐅',
      steps: [
        { e: '👴', t: 'Akela qariydi', d: 'Yetakchi kuchdan qola boshlaydi.' },
        { e: '🍖', t: 'Yosh bo‘rilar', d: 'Sherxon ularni sarqit bilan o‘ziga og‘dirib oladi.' },
        { e: '🗣️', t: 'Fitna', d: '«Odam bolasiga To‘dada o‘rin yo‘q» degan gapni tarqatadi.' },
        { e: '⚠️', t: 'Bagira ogohlantiradi', d: 'Sherxon seni o‘ldirishi mumkin, ehtiyot bo‘l.' },
      ],
    },
    {
      title: 'Bagiraning siri',
      emoji: '🐆',
      text: 'Bagira Maugliga bo‘ynidagi qayish izini ko‘rsatadi: u ham odamlar orasida — qirol hayvonotxonasida tug‘ilgan, panjara ortida o‘sgan va bir kuni qulfni sindirib qochgan. Shuning uchun odamlarni yaxshi biladi. U tushuntiradi: bo‘rilar Maugliga tik qarolmaydi, chunki u odam, ulardan aqlliroq.',
      memo: { e: '🔥', d: 'Bagira maslahati: odamlar kulbasidan «Qizil gul»ni olib kel. Hayvonlar olovdan qo‘rqqani uchun uni o‘z nomi bilan atamaydi.' },
    },
    {
      title: 'Qizil gul',
      emoji: '🔥',
      steps: [
        { e: '🏚️', t: 'Kulba', d: 'Maugli dehqonning bolasi tuvakda cho‘g‘ olib ketayotganini kuzatadi.' },
        { e: '🪔', t: 'Olov', d: 'Tuvakni olib, cho‘g‘ni shox-shabba bilan «boqishni» o‘rganadi.' },
        { e: '🐺', t: 'Akela yiqildi', d: 'Ovda Akela o‘ljani tutolmadi — endi u yetakchi emas.' },
        { e: '🪨', t: 'Kengash', d: 'Sherxon Mauglini talab qiladi, yosh bo‘rilar unga qo‘shiladi.' },
      ],
    },
    {
      title: 'Kengash qoyasida',
      emoji: '⚡',
      text: 'Akela va Bagira Mauglini himoya qiladi, lekin To‘daning ko‘pi Sherxon tomonida. Shunda Maugli olovni yerga sochadi, yonib turgan shox bilan bo‘rilarni haydaydi va Sherxonni jazolaydi. U Akelaning hayotini saqlab qoladi va changalzorni tark etib, odamlar orasiga ketishga qaror qiladi.',
      quote: { text: 'Bu odamlarda bo‘ladigan ko‘zyoshi xolos.', by: 'R. Kipling, «Maugli» (Bagira so‘zi)' },
    },
    {
      title: 'Xayrlashuv',
      emoji: '🤗',
      tree: {
        root: 'Mauglining ko‘z yoshlari',
        branches: [
          { e: '💔', t: 'Ayriliq', d: 'Changalzor — uning uyi, u ketishni istamaydi.' },
          { e: '🐺', t: 'Ona Bo‘ri', d: 'Mauglini o‘z bolalaridan ham ortiq sevganini aytadi.' },
          { e: '🧒', t: 'Odamlik belgisi', d: 'Bagira: endi sen haqiqiy odam bo‘lding.' },
          { e: '🤝', t: 'Va’da', d: 'Maugli qaytib kelishga va’da beradi.' },
        ],
      },
    },
  ],

  /* ───────────── 48-dars. «Yo‘lbars, yo‘lbars!» ───────────── */
  'ad5-maugli-yolbars': [
    {
      title: 'Odamlar orasida',
      emoji: '🏘️',
      steps: [
        { e: '🚪', t: 'Qishloq darvozasi', d: 'Och Maugli qishloqqa keladi, odamlar unga hayron qaraydi.' },
        { e: '🧙', t: 'Ayyor kohin', d: 'Boy Messuaga «jungli bolangni qaytardi» deydi.' },
        { e: '👩', t: 'Messua', d: 'Yo‘lbars olib ketgan o‘g‘li Natxuni eslab, Mauglini bag‘riga oladi.' },
        { e: '🗣️', t: 'Til', d: 'Maugli odamlar tilini tez o‘rganadi — u taqlid qilishga usta.' },
      ],
      memo: { e: '📒', d: 'Kohin — ruhoniy. Kat — yog‘och karavot. Lungi — belga o‘raladigan mato.' },
    },
    {
      title: 'Yangi hayot qiyinchiliklari',
      emoji: '🤔',
      compare: {
        plain: true,
        labels: ['Odamlar odati', 'Maugli uchun'],
        rows: [
          { bad: 'Uyda, katda uxlash', good: 'Qopqonga o‘xshaydi — tashqarida uxlaydi' },
          { bad: 'Tabaqalarga bo‘linish', good: 'Tushunmaydi — kulolga yordam beradi' },
          { bad: 'Bolalar masxara qiladi', good: 'Ojizni jazolash ovchiga uyat deb indamaydi' },
        ],
      },
      memo: { e: '🐃', t: 'Yangi ish', d: 'Maugli qishloq qo‘toslarini yaylovda boqadigan cho‘ponga aylanadi.' },
    },
    {
      title: 'Kulrang Og‘aning xabari',
      emoji: '🐺',
      text: 'Ona Bo‘rining bosh bolasi Kulrang Og‘a Maugliga xabar beradi: Sherxon qaytib, uni o‘ldirmoqchi. Maugli og‘alariga yaylov yonidagi qoyada navbatma-navbat kuzatib turishni tayinlaydi.',
    },
    {
      title: 'Mauglining aqlli rejasi',
      emoji: '🧠',
      steps: [
        { e: '🕵️', t: 'Razvedka', d: 'Sherxon qorni to‘q bo‘lib, qurigan jarlikda uxlayotgani bilinadi.' },
        { e: '🐺', t: 'Akela keladi', d: 'Keksa yetakchi ham yordamga yetib keladi.' },
        { e: '🐃', t: 'Ikki to‘da', d: 'Podani ikkiga bo‘lishadi: jarlikning ikki uchidan haydashadi.' },
        { e: '🏁', t: 'Tuzoq', d: 'Tor, tik jarlikda qorni to‘q yo‘lbars qochib qutulolmaydi.' },
      ],
      memo: { e: '💡', d: 'Maugli kuch bilan emas, aql bilan yengdi: Sherxonning odatini bilib, joy va vaqtni to‘g‘ri tanladi.' },
    },
    {
      title: 'Odamlarning noshukurligi',
      emoji: '😞',
      text: 'Maugli Sherxonning terisini Kengash qoyasiga olib bormoqchi. Ovchi Baldeo mukofotni o‘ziga olmoqchi bo‘ladi, lekin Akela uni qo‘rqitib yuboradi. Baldeo qishloqqa «Maugli jodugar, bo‘riga aylanadi» degan uydirmani tarqatadi. Odamlar Mauglini tosh otib haydashadi. Faqat Messua unga ishonadi.',
      memo: { e: '🤱', d: 'Messua Maugli o‘g‘li Natxu uchun Sherxondan qasos olganiga ishonadi.' },
    },
    {
      title: 'Kengash qoyasiga qaytish',
      emoji: '🌕',
      text: 'Maugli va‘dasini bajarib, Sherxonning terisini Kengash qoyasiga yoyadi. Yetakchisiz qolgan bo‘rilar uni yetakchi bo‘lishga chaqiradi. Lekin Maugli endi yolg‘iz, to‘rt og‘asi bilan ov qilishga qaror qiladi: uni odamlar to‘dasi ham, bo‘rilar to‘dasi ham quvib yuborgan edi.',
      tree: {
        root: 'Mauglini qo‘llab-quvvatlaganlar',
        branches: [
          { e: '🐺', t: 'Ona va Ota Bo‘ri', d: 'Uni bolasidek sevdi.' },
          { e: '🐆', t: 'Bagira', d: 'Tovon to‘ladi, maslahat berdi.' },
          { e: '🐻', t: 'Balu', d: 'Ustoz bo‘ldi.' },
          { e: '👩', t: 'Messua', d: 'Odamlar orasida yagona himoyachi.' },
        ],
      },
    },
  ],

  /* ───────────── 49-dars. Topshiriq. Tadqiqot o‘tkazamiz ───────────── */
  'ad5-maugli-tadqiq': [
    {
      title: '1-guruh: Ona obrazlari',
      emoji: '🤱',
      compare: {
        plain: true,
        labels: ['Ona Bo‘ri (Raksha)', 'Messua'],
        rows: [
          { bad: 'Mauglini Sherxondan himoya qildi', good: 'Mauglini qishloqda bag‘riga oldi' },
          { bad: 'Uni o‘z bolalaridan ortiq sevdi', good: 'Uni o‘g‘il qilib oldi' },
          { bad: 'Jasur, qat’iyatli', good: 'Mehribon, ishonuvchan' },
        ],
      },
      memo: { e: '💡', d: 'O‘xshashligi: ikkalasi ham boshqa birovning bolasini o‘zinikidek sevdi. Ona mehri qon-qarindoshlikdan baland.' },
    },
    {
      title: '2-guruh: Kim kimni qanday biladi?',
      emoji: '🔄',
      table: {
        head: ['Kim?', 'Kim haqida?', 'Tasavvuri'],
        rows: [
          ['Bo‘rilar', 'odamlar', 'eng nozik va ojiz maxluq, lekin qurolli va xavfli'],
          ['Maugli (avval)', 'odamlar', 'nodon, «kulrang maymunlar»'],
          ['Odamlar', 'Maugli', 'jodugar, bo‘riga aylanadigan maxluq'],
          ['Bagira', 'odamlar', 'qafas va panjara egasi, lekin aqlli'],
        ],
      },
      memo: { e: '🤔', d: 'Ikkala tomon ham bir-birini yaxshi bilmay, qo‘rqadi va noto‘g‘ri baholaydi.' },
    },
    {
      title: '3-guruh: Qonun nima uchun kerak?',
      emoji: '📜',
      text: 'Kitob oxirida yetakchisiz qolgan bir bo‘ri «Qonunsizlik jonimizga tegdi!» deydi. Akelani tan olmay qo‘ygan bo‘rilar och, yarador, tartibsiz qoldi.',
      tree: {
        root: 'Tartib-qoida',
        branches: [
          { e: '🐺', t: 'Hayvonlarda', d: 'Changalzor qonuni — ov, kengash, bolalarni himoya qilish.' },
          { e: '🏘️', t: 'Odamlarda', d: 'Qonun, odob, maktab qoidalari.' },
          { e: '⚖️', t: 'Natija', d: 'Qoida bo‘lmasa, kuchli kuchsizni ezadi.' },
        ],
      },
    },
    {
      title: 'Qahramonlar xarakteri',
      emoji: '🎭',
      table: {
        head: ['Qahramon', 'Xarakteri'],
        rows: [
          ['Maugli', 'aqlli, jasur, sadoqatli, shafqatli'],
          ['Sherxon', 'yovuz, qo‘rqoq, makkor'],
          ['Akela', 'adolatli, sharafli yetakchi'],
          ['Bagira', 'dono, sodiq do‘st'],
          ['Kohin, Baldeo', 'ayyor, xasis, ochko‘z odamlar'],
        ],
      },
    },
    {
      title: 'Maugli kabi bolaga qanday yordam beramiz?',
      emoji: '🗣️',
      steps: [
        { e: '1', t: 'Ishonch', d: 'Mehr bilan yaqinlashib, qo‘rqitmaslik.' },
        { e: '2', t: 'So‘z o‘rgatish', d: 'Narsalarni ko‘rsatib, nomini aytish.' },
        { e: '3', t: 'Takrorlash', d: 'Maugli kabi taqlid qildirish.' },
        { e: '4', t: 'O‘yin', d: 'Tengdoshlari bilan birga o‘ynatish.' },
        { e: '5', t: 'Sabr', d: 'Masxara qilmay, har yutuqni maqtash.' },
      ],
    },
    {
      title: 'Asardan saboq',
      emoji: '🎯',
      cards: [
        { e: '🤝', t: 'Do‘stlik', d: 'Haqiqiy do‘st qiyin kunda yonda bo‘ladi' },
        { e: '🧠', t: 'Aql', d: 'Aql kuchdan ustun' },
        { e: '📜', t: 'Qonun', d: 'Tartib hammani asraydi' },
        { e: '❤️', t: 'Mehr', d: 'Ona mehri chegara bilmaydi' },
      ],
    },
  ],

  /* ───────────── 50-dars. Loyiha ishi. O‘zimiz asar yozamiz! ───────────── */
  'ad5-asar-yozamiz': [
    {
      title: 'Loyiha: O‘zimiz asar yozamiz!',
      emoji: '📚',
      rule: 'Kichik sarguzasht yoki hajviy asar yozamiz: qiziqarli syujet o‘ylaymiz, qahramon tanlaymiz, reja tuzamiz va kitobcha qilib bezaymiz.',
      ruleLabel: 'Loyiha maqsadi',
      cards: [
        { e: '🗺️', t: 'Sarguzasht', d: 'Maugli, «Uch og‘a-ini botirlar» kabi' },
        { e: '😄', t: 'Hajviy', d: 'Matmusa latifalari kabi' },
      ],
    },
    {
      title: '1-qadam: Syujet o‘ylash',
      emoji: '💡',
      table: {
        head: ['Savol', 'Misol'],
        rows: [
          ['Voqea qayerda bo‘ladi?', 'tog‘da, maktabda, kosmosda, qishloqda'],
          ['Qahramon kim?', 'bola, hayvon, robot, sehrli narsa'],
          ['Qanday muammo bor?', 'yo‘qolgan narsa, sinov, adashish'],
          ['U nima qiladi?', 'aql, do‘stlik, jasorat bilan yengadi'],
          ['Qanday tugaydi?', 'saboq bilan, kulgili yoki ochiq yakun'],
        ],
      },
    },
    {
      title: '2-qadam: Qahramonlarga nom',
      emoji: '🏷️',
      text: 'Kiplingdek qahramonlarga ma’noli nom bering: Akela — «yagona», Balu — «ayiq», Raksha — «himoyachi». Masalan, sizning botiringiz — «Bahodir», ayyor tulki — «Hiylagar».',
      memo: { e: '💡', d: 'Ism qahramon xarakterini ochib bersin.' },
    },
    {
      title: '3-qadam: Reja',
      emoji: '🧭',
      steps: [
        { e: '1', t: 'Boshlanish', d: 'Qahramon va joy bilan tanishtirish.' },
        { e: '2', t: 'Muammo', d: 'Kutilmagan voqea yuz beradi.' },
        { e: '3', t: 'Voqealar rivoji', d: 'Qahramon yo‘l izlaydi, qiyinchiliklar.' },
        { e: '4', t: 'Avj nuqta', d: 'Eng qizg‘in, hal qiluvchi lahza.' },
        { e: '5', t: 'Yakun', d: 'Muammo hal bo‘ladi, saboq chiqadi.' },
      ],
    },
    {
      title: '4-qadam: Kitobcha qilish',
      emoji: '🎨',
      cards: [
        { e: '✍️', t: 'Matn', d: 'Rejaga tayanib yozish' },
        { e: '🖍️', t: 'Rasmlar', d: 'Lavhalarni chizish' },
        { e: '📕', t: 'Muqova', d: 'Nom, muallif, bezak' },
        { e: '🎤', t: 'Taqdimot', d: 'Ta’tildan so‘ng sinfda tanishtirish' },
      ],
    },
    {
      title: 'Sinfda: guruh syujeti',
      emoji: '👥',
      text: 'Guruhlar 5 daqiqada bitta syujet rejasini o‘ylab, sinfga 1 daqiqada aytib beradi. Qolganlar savol berib, maslahat qo‘shadi.',
      table: {
        head: ['Baholash (taxminiy)', 'Ball'],
        rows: [['Qiziqarli syujet', '3'], ['Aniq reja', '3'], ['Ma’noli qahramon nomlari', '2'], ['Ifodali taqdimot', '2']],
      },
      memo: { e: '📝', t: 'Taxminiy — ustoz o‘zgartirishi mumkin', d: 'Jami 10 ball (guruh ishi uchun).' },
    },
  ],
};
