/* 7-sinf Ona tili — 51–55-darslar (darslik: «Ona tili 7», RTM, 2022, 110–122-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D11 = {
  /* ───────────── 51-dars. «Fizika hayotni yengillashtiradi» — topshiriqlar ───────────── */
  'ot7-51': [
    {
      title: 'Fizika va kundalik hayot',
      emoji: '🔭',
      art: 'rasadxona',
      text: 'Rasmlardagi holatlarni fizik qonuniyatlar asosida tahlil qilamiz — olimlardek fikrlaymiz.',
      cards: [
        { e: '🏜️', t: 'Cho‘lda kiyim', d: 'Tabiiy tolali, qavat-qavat kiyim: tolalar orasidagi havo issiqlikni kam o‘tkazadi.' },
        { e: '🏔️', t: 'Tog‘ cho‘qqisida', d: 'Havo siyrak, harorat past: issiq kiyim, ko‘zoynak, kislorod, yengil yuk.' },
        { e: '🧽', t: 'Deformatsiya', d: 'Tashqi kuch ta’sirida jism shakli va o‘lchami o‘zgaradi: bosilgan gubka, egilgan chiviq.' },
        { e: '⚽', t: 'Inersiya', d: 'Tinch turgan to‘p unga kuch ta’sir etmaguncha tinch holatini saqlaydi.' },
      ],
    },
    {
      title: 'Everestga safar',
      emoji: '🏔️',
      text: 'Tog‘ safari uchun nimalarni olasiz? Tanlovingizni fizika bilan asoslang:',
      compare: {
        plain: true,
        labels: ['Olamiz', 'Nega?'],
        rows: [
          { bad: 'Issiq, qavatli kiyim', good: 'Balandlikda harorat juda past, qavatlar orasidagi havo issiqni saqlaydi.' },
          { bad: 'Quyosh ko‘zoynagi', good: 'Qor quyosh nurini qaytaradi, ko‘zni kuydirishi mumkin.' },
          { bad: 'Kislorod balloni', good: 'Balandlikda havo siyrak, nafas olish qiyinlashadi.' },
          { bad: 'Og‘ir, keraksiz buyumlar — yo‘q', good: 'Har bir kilogramm yuk tog‘da bir necha baravar og‘ir tuyuladi.' },
        ],
      },
    },
    {
      title: 'Tire qayerda turadi?',
      emoji: '➖',
      rule: 'Izohlanayotgan so‘z bilan uning izohi orasiga, shuningdek, ta’rifda ega va kesim orasiga tire qo‘yiladi.',
      sents: {
        items: [
          { s: 'Fazo haqidagi tasavvurlarimizni faqat bir ko‘rinishda {–|izoh oldidan} matematik ko‘rinishda ifodalashimiz mumkin.' },
          { s: 'Tezlanish {–|ega va kesim orasida} vaqt birligida tezlik o‘zgarishiga teng kattalik.' },
          { s: 'Deformatsiya {–|ega va kesim orasida} jism shakli va o‘lchamining o‘zgarishi.' },
        ],
      },
    },
    {
      title: 'Fizik qoidalarni yozamiz',
      emoji: '✍️',
      text: 'Barcha bilishi muhim bo‘lgan 5 ta qoida — uyushiq bo‘laklar, tire va vergul bilan:',
      steps: [
        { e: '1', t: 'Elektr', d: 'Rozetka, sim, ho‘l qo‘l — xavfli uchlik: ularni hech qachon birga uchrashtirmang.' },
        { e: '2', t: 'Muz', d: 'Daryo, ko‘l, hovuzdagi muz — aldamchi: yupqa muzga chiqmang.' },
        { e: '3', t: 'Issiqlik', d: 'Metall qoshiq issiq choyda tez qiziydi, shuning uchun ehtiyot bo‘ling.' },
        { e: '4', t: 'Tormoz', d: 'Ho‘l, muzlagan yo‘lda mashina darhol to‘xtay olmaydi — yo‘ldan ehtiyotkor o‘ting.' },
        { e: '5', t: 'Bosim', d: 'Botqoq, qor, qumda — taxta, chang‘i yoki keng poyabzal bilan yuring.' },
      ],
    },
    {
      title: 'Fizika atamalari daraxti',
      emoji: '🌳',
      tree: {
        root: 'Matndagi atamalar',
        branches: [
          { e: '🧪', t: 'Modda xossalari', ex: ['zichlik', 'issiqlik o‘tkazuvchanlik', 'harorat'] },
          { e: '🌍', t: 'Kuch va harakat', ex: ['bosim', 'tezlanish', 'inersiya', 'deformatsiya'] },
          { e: '🌌', t: 'Fan bo‘limlari', ex: ['kvant mexanikasi', 'kosmologiya'] },
          { e: '📐', t: 'Ilmiy tushunchalar', ex: ['formula', 'gipoteza', 'teorema', 'qonun'] },
        ],
      },
    },
  ],

  /* ───────────── 52-dars. Avtomobil rusumlari. Qisqartma so‘zlar. Audiomatn ───────────── */
  'ot7-52': [
    {
      title: 'Elektromobil',
      emoji: '🚗',
      text: 'Bu mavzuda kamxarj va ekologik bezarar avtomobillar, qisqartma so‘zlar imlosi, kelishik shakllari va ularning belgili-belgisiz qo‘llanishini o‘rganamiz.',
      compare: {
        plain: true,
        labels: ['Avtomobil', 'Elektromobil'],
        rows: [
          { bad: 'Ichki yonuv dvigateli', good: 'Elektr dvigateli' },
          { bad: 'Benzin yoki gaz', good: 'Akkumulyator (elektr quvvati)' },
          { bad: 'Tutun chiqaradi', good: 'Zaharli gaz chiqarmaydi' },
          { bad: 'Shovqinli', good: 'Deyarli ovozsiz' },
        ],
      },
    },
    {
      title: 'Avtomobil qismlari',
      emoji: '🔧',
      cards: [
        { e: '🛞', t: 'G‘ildirak, shina', d: 'Yo‘l bilan aloqa qismi.' },
        { e: '💡', t: 'Fara, tormoz chirog‘i', d: 'Yorug‘lik va ogohlantirish.' },
        { e: '🪞', t: 'Yonko‘zgu, oldoyna', d: 'Ko‘rinish uchun.' },
        { e: '🧳', t: 'Yukxona, kapot', d: 'Orqa va oldi qopqoqlar.' },
        { e: '🛡️', t: 'Bamper', d: 'Zarbadan himoya.' },
        { e: '🔢', t: 'Davlat raqami', d: 'Avtomobilning «pasporti».' },
      ],
    },
    {
      title: 'Rusum nomlari imlosi',
      emoji: '✍️',
      rule: 'Avtomobil, kompaniya va mahsulot rusumlari qo‘shtirnoq ichida, bosh harf bilan yoziladi. Chet tilidagi nomlar asl yozilishida qoldiriladi.',
      compare: {
        rows: [
          { bad: 'malibu', good: '«Malibu»' },
          { bad: '«Neksiya»', good: '«Nexia»', why: 'Asl yozilishida.' },
          { bad: 'tesla', good: '«Tesla»' },
          { bad: '«kobalt»', good: '«Cobalt»' },
        ],
      },
      memo: { e: '🗣️', t: 'Talaffuz', d: '«Nexia» — [neksiya], «Chevrolet» — [shevrole]: yozilishi va aytilishi farq qiladi.' },
    },
    {
      title: 'Qisqartma so‘zlar',
      emoji: '🔠',
      rule: 'Bir necha so‘zning bosh harflaridan yoki bo‘laklaridan tuzilgan so‘zlar qisqartma so‘zlar deyiladi. Bosh harflardan tuzilganlari katta harflar bilan yoziladi; qo‘shimchalar ularga qo‘shib yoziladi.',
      table: {
        head: ['Qisqartma', 'To‘liq nomi'],
        rows: [
          ['BMT', 'Birlashgan Millatlar Tashkiloti'],
          ['AQSh', 'Amerika Qo‘shma Shtatlari'],
          ['O‘zMU', 'O‘zbekiston Milliy universiteti'],
          ['YUNESKO', 'BMTning Ta’lim, fan va madaniyat masalalari bo‘yicha tashkiloti'],
          ['DAN', 'Davlat avtomobil nazorati (eski nom)'],
        ],
      },
      memo: { e: '✏️', d: 'Qo‘shimcha qo‘shib yoziladi: BMTga, AQShda, O‘zMUni.' },
    },
    {
      title: 'Audiomatn: «Syurpriz»',
      emoji: '🎧',
      text: 'Darslikdagi audiomatn RTM saytida yo‘q. Ustoz o‘qiydigan matn (o‘zimiz tuzgan):',
      doc: {
        title: 'Ustoz o‘qiydi',
        text: 'Salim ko‘p qavatli uyda yashardi. Qo‘shni hovlidagi Akbar usta mashinasini tuzatib, kalitini eshik yoniga qoldirgan edi. Salim «bir aylanib kelay» deb, ruxsat so‘ramay «Malibu»ga o‘tirdi. Avvaliga hammasi oson tuyuldi. Lekin chorrahada qizil chiroq yonganda u to‘xtamadi. Orqadan esa ichki ishlar idorasining mashinasi signal chalib kelardi: Akbar usta mashinasi yo‘qolganini darhol xabar qilgan edi. Salim tormozni bosdi — mashina ustunga urildi. Xayriyat, hech kim jabrlanmadi. O‘sha kuni Salim uchun syurpriz — kutilmagan «sovg‘a» — jarima va uyalish bo‘ldi.',
        from: 'Darslik mavzusi asosida tuzilgan matn',
      },
    },
    {
      title: 'Qaysi qoidalar buzildi?',
      emoji: '🚦',
      steps: [
        { e: '🔑', t: 'Ruxsatsiz', d: 'Birovning mashinasini egasiz olib ketish — qonunbuzarlik.' },
        { e: '🪪', t: 'Guvohnomasiz', d: 'Haydovchilik guvohnomasi bo‘lmagan bola mashina haydamaydi.' },
        { e: '🔴', t: 'Qizil chiroq', d: 'Svetoforning qizil chirog‘ida to‘xtash shart.' },
        { e: '🧠', t: 'Xulosa', d: 'Bir daqiqalik qiziqish butun umrlik afsusga aylanishi mumkin.' },
      ],
    },
  ],

  /* ───────────── 53-dars. «Elektromobil o‘zi nima?» Kelishiklarning belgili va belgisiz qo‘llanishi ───────────── */
  'ot7-53': [
    {
      title: '«Elektromobil o‘zi nima?»',
      emoji: '⚡',
      text: 'Muqaddas Musayeva maqolasi bayoni: elektromobil ichki yonuv dvigateli bilan emas, mustaqil energiya manbai bilan ishlaydi va bir yoki bir nechta elektr dvigatellari bilan boshqariladi.',
      cards: [
        { e: '💰', t: 'Kamxarj', d: '250 km yo‘l uchun uy sharoitida ~14 000 so‘mlik quvvat; benzinda ~240 000 so‘m.' },
        { e: '🔇', t: 'Ovozsiz', d: 'Yo‘llarda deyarli ovoz chiqarmaydi.' },
        { e: '🛢️', t: 'Moysiz', d: 'Motor moyi sarflamaydi.' },
        { e: '🔁', t: 'O‘zini quvvatlaydi', d: 'Tormozlanganda g‘ildiraklar aylanishi hisobiga akkumulyator qisman quvvat oladi.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Narxlar maqola yozilgan vaqtga tegishli. «O‘zini quvvatlaydi» degani — faqat qisman: baribir rozetkadan quvvatlash kerak.' },
    },
    {
      title: 'O‘zbekistonga keltirilgan elektromobillar',
      emoji: '📊',
      facts: [
        { n: '13', l: '2018-yil' },
        { n: '39', l: '2019-yil' },
        { n: '131', l: '2020-yil' },
        { n: '809', l: '2021-yil' },
      ],
      memo: { e: '📈', d: 'To‘rt yilda import 60 baravardan ortiq ko‘paygan.' },
    },
    {
      title: 'Muammolar',
      emoji: '🔌',
      compare: {
        plain: true,
        labels: ['Muammo', 'Izoh'],
        rows: [
          { bad: 'Uzoq quvvatlash', good: '220 V da 0 dan 100% gacha 8–10 soat — kechasi qo‘yish qulay.' },
          { bad: 'Stansiyalar kam', good: 'Quvvatlash shoxobchalari hali yetarli emas.' },
          { bad: 'Ehtiyot qismlar', good: 'Endi ommalashayotgani uchun — vaqtinchalik muammo.' },
        ],
      },
    },
    {
      title: 'Kelishiklar: belgili va belgisiz',
      emoji: '🏷️',
      rule: 'Kelishik qo‘shimchasi matnda ko‘rinib turgan bo‘lsa — belgili, ko‘rinmayotgan bo‘lsa — belgisiz qo‘llangan bo‘ladi. Qaratqich va tushum kelishigi qo‘shimchasi so‘z o‘zi bog‘langan so‘z bilan ketma-ket kelganda tushib qolishi mumkin.',
      compare: {
        plain: true,
        labels: ['Belgili', 'Belgisiz'],
        rows: [
          { bad: 'sinfning jurnali', good: 'sinf jurnali' },
          { bad: 'maktabimizning hovlisi', good: 'maktabimiz hovlisi' },
          { bad: 'ovqatni yemoq', good: 'ovqat yemoq' },
          { bad: 'uyni buzmoq', good: 'uy buzmoq' },
        ],
      },
    },
    {
      title: 'Qachon albatta belgili?',
      emoji: '❗',
      rule: 'Kelishik qo‘shimchasini olgan so‘z va u bog‘langan so‘z orasida boshqa so‘z qo‘llansa, kelishiklar albatta belgili qo‘llanadi.',
      sents: {
        items: [
          { s: 'sinf jurnali → sinf yangi jurnali → {sinfning|belgili} yangi jurnali' },
          { s: 'ovqat yemoq → {ovqatni|belgili} tez yemoq' },
          { s: 'Men kecha {Asilani|kishi nomi — belgili} ko‘rdim.' },
          { s: 'O‘qituvchi hovlida o‘ynab yurgan {Sobirni|belgili} chaqirdi.' },
        ],
      },
      memo: { e: '💡', d: 'Kishi ismlari va olmoshlar tushum kelishigida doim belgili: Asilani, uni, sizni.' },
    },
  ],

  /* ───────────── 54-dars. Kelishik qo‘shimchalari ───────────── */
  'ot7-54': [
    {
      title: 'Oltita kelishik',
      emoji: '🧭',
      rule: 'Kelishik qo‘shimchalari otni gapdagi boshqa so‘zlarga bog‘laydi. O‘zbek tilida oltita kelishik bor.',
      table: {
        head: ['Kelishik', 'Qo‘shimcha', 'So‘roq', 'Misol'],
        rows: [
          ['Bosh', '—', 'kim? nima?', 'elektromobil'],
          ['Qaratqich', '-ning', 'kimning? nimaning?', 'elektromobilning'],
          ['Tushum', '-ni', 'kimni? nimani?', 'elektromobilni'],
          ['Jo‘nalish', '-ga (-ka, -qa)', 'kimga? qayerga?', 'stansiyaga'],
          ['O‘rin-payt', '-da', 'kimda? qayerda?', 'shaharda'],
          ['Chiqish', '-dan', 'kimdan? qayerdan?', 'akkumulyatordan'],
        ],
      },
    },
    {
      title: 'Jo‘nalish kelishigi imlosi',
      emoji: '✏️',
      compare: {
        plain: true,
        labels: ['So‘z oxiri', 'Qo‘shimcha'],
        rows: [
          { bad: 'k bilan tugasa', good: '-ka: tilak → tilakka, yurak → yurakka' },
          { bad: 'q bilan tugasa', good: '-qa: qishloq → qishloqqa, buloq → buloqqa' },
          { bad: 'boshqa hollarda (g, g‘ ham)', good: '-ga: shahar → shaharga, barg → bargga, bog‘ → bog‘ga' },
        ],
      },
    },
    {
      title: 'Matnda kelishiklar',
      emoji: '🔍',
      sents: {
        items: [
          { s: 'Elektromobil {shaharda|o‘rin-payt} foydalanishga qulay.' },
          { s: 'Mashina {saloniga|jo‘nalish} filtr orqali toza havo kiradi.' },
          { s: 'Elektromobil {o‘zidan|chiqish} zaharli gaz chiqarmaydi.' },
          { s: '{Elektromobilning|qaratqich} asosiy ustunligi — tabiatga zarar yetkazmasligi.' },
          { s: 'U {akkumulyatorni|tushum} qayta quvvatlaydi.' },
        ],
      },
    },
    {
      title: 'Tushib qolgan kelishiklarni tiklaymiz',
      emoji: '🧩',
      compare: {
        plain: true,
        labels: ['Matnda', 'To‘liq shakl'],
        rows: [
          { bad: 'motor moyi', good: 'motorning moyi' },
          { bad: 'elektr dvigateli', good: 'elektrning dvigateli' },
          { bad: 'energiya manbai', good: 'energiyaning manbai' },
          { bad: 'akkumulyator quvvati', good: 'akkumulyatorning quvvati' },
        ],
      },
      memo: { e: '💡', d: 'Ba’zi birikmalarda belgisiz shakl qat’iylashgan: «Toshkent shahri», «futbol o‘yini» — bu yerda -ning qo‘yib bo‘lmaydi.' },
    },
    {
      title: '«Kelajakdagi avtomobilim»',
      emoji: '🚘',
      doc: {
        title: 'Namuna',
        text: 'Kelajakdagi avtomobilimning nomi «Tulpor» bo‘ladi. U quyosh nuridan quvvat oladi, shuning uchun yoqilg‘iga pul sarflanmaydi. Salonida havoni tozalaydigan filtr, haydovchi charchasa ogohlantiradigan tizim bor. Bunday mashinani xohlayman, chunki shaharlarimiz havosi toza bo‘lishini istayman.',
        from: 'Sinf uchun namuna',
      },
    },
  ],

  /* ───────────── 55-dars. Grafik chizmalar bilan ishlash ───────────── */
  'ot7-55': [
    {
      title: 'Grafik qismlari',
      emoji: '📈',
      art: 'infografika',
      tree: {
        root: 'Grafik',
        branches: [
          { e: '🏷️', t: 'Nom', d: 'Grafik nima haqida.' },
          { e: '🔑', t: 'Kalit (legenda)', d: 'Qaysi rang nimani bildiradi.' },
          { e: '↕️', t: 'Vertikal o‘q', d: 'Odatda miqdor yoki foiz.' },
          { e: '↔️', t: 'Gorizontal o‘q', d: 'Odatda vaqt (yillar).' },
        ],
      },
    },
    {
      title: 'To‘g‘rimi, noto‘g‘rimi?',
      emoji: '✅',
      text: 'Darslikdagi grafik: «Elektromobil sotib olish statistikasi» (2018–2021, erkaklar va ayollar ulushi).',
      compare: {
        labels: ['Noto‘g‘ri', 'To‘g‘ri'],
        rows: [
          { bad: 'Gorizontal o‘q sotilgan avtomobillar sonini ko‘rsatadi.', good: 'Gorizontal o‘q yillarni ko‘rsatadi.' },
          { bad: 'Erkaklar ulushi kamaygani — ular kam mashina olgani.', good: 'Grafik foizni ko‘rsatadi: sotuv umumiy o‘sgan, faqat ulushlar o‘zgargan.' },
          { bad: 'Grafikda faqat o‘sish bor.', good: 'Bir ustun o‘sganda ikkinchisi kamayadi — ulushlar yig‘indisi 100%.' },
        ],
      },
      memo: { e: '💡', d: 'Vertikal o‘q foizlarni ko‘rsatadi va har darajada 10% ga o‘sadi.' },
    },
    {
      title: 'Grafikni so‘z bilan tasvirlash',
      emoji: '🗣️',
      sents: {
        items: [
          { s: 'Grafik 2018–2021-yillarda xaridorlar orasida qaysi jins vakillari qanday ulushda bo‘lganini {ko‘rsatadi|kesim}.' },
          { s: '{Gorizontal|o‘q} o‘q yillarni, {vertikal|o‘q} o‘q esa foizlarni ifodalaydi.' },
          { s: '{Dastlabki|ravish/sifat} ikki yil orasidagi farq unchalik katta emas.' },
        ],
      },
    },
    {
      title: 'Grafik tuzish qadamlari',
      emoji: '🪜',
      steps: [
        { e: '1', t: 'Mavzu tanlash', d: 'Masalan, sinfdagi sevimli sport turlari.' },
        { e: '2', t: 'Ma’lumot yig‘ish', d: 'So‘rovnoma o‘tkazib, raqamlarni yozish.' },
        { e: '3', t: 'Shakl tanlash', d: 'Ustunli, chiziqli yoki doiraviy diagramma.' },
        { e: '4', t: 'Chizish', d: 'O‘qlar, nom, kalitni qo‘yish.' },
        { e: '5', t: 'Tushuntirish', d: 'Eng katta, eng kichik, o‘zgarish va xulosa.' },
      ],
    },
  ],
};
