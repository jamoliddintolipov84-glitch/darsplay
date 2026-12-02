/* 7-sinf Ona tili — 21–25-darslar (darslik: «Ona tili 7», RTM, 2022, 54–63-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D5 = {
  /* ───────────── 21-dars. 2-BSB. Matn ustida ishlash ───────────── */
  'ot7-21': [
    {
      title: '2-BSB. Matn ustida ishlash',
      emoji: '📝',
      text: 'Bo‘lim bo‘yicha summativ baholash: o‘quvchi matnni o‘qib, mazmun va grammatika bo‘yicha topshiriqlarni bajaradi. Jami — 25 ball.',
      facts: [
        { n: '25', l: 'ball' },
        { n: '10', l: 'ball — mazmun bo‘yicha' },
        { n: '15', l: 'ball — til bo‘yicha' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilmasi va ballar taqsimoti taxminiy — ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Matn (o‘quvchilar o‘qiydi)',
      emoji: '📄',
      doc: {
        title: 'Yo‘lchi yulduz',
        text: 'Bizning qishlog‘imizda kichkina kutubxona bor. Uni o‘ttiz yil maktabda dars bergan ustozimiz Saodat opa ochgan. Kutubxonada uch yuzdan ortiq kitob, eski jurnallar va katta globus bor. Har shanba kuni bolalar shu yerga yig‘iladi. Kimdir ertak o‘qiydi, kimdir xaritadan shaharlarni izlaydi. Saodat opa hammamizga birdek mehribon, ammo talabchan. U har bir kitobni o‘qib bo‘lgach, uning mazmunini so‘zlab berishni so‘raydi. Ba’zi bolalar avval uyalardi, endi esa qo‘l ko‘tarib, navbat talashadi. Men ham kelajakda ustozimga o‘xshab, odamlarga ilm ulashmoqchiman. Axir, kitob — eng sodiq do‘st, ustoz esa yo‘lchi yulduz-ku!',
        from: '86 so‘z • o‘zimiz tuzgan matn',
      },
    },
    {
      title: 'Mazmun bo‘yicha topshiriqlar',
      emoji: '🧠',
      table: {
        head: ['№', 'Topshiriq', 'Ball'],
        rows: [
          ['1', 'Matnning asosiy fikrini bir gapda yozing.', '2'],
          ['2', 'Kutubxonani kim ochgan? Kutubxonada nimalar bor?', '2'],
          ['3', 'Saodat opaning qaysi fazilatlari aytilgan?', '2'],
          ['4', 'Matnga boshqa sarlavha toping va izohlang.', '2'],
          ['5', '«Yo‘lchi yulduz» birikmasi matnda qanday ma’noda?', '2'],
        ],
      },
    },
    {
      title: 'Til bo‘yicha topshiriqlar',
      emoji: '🧩',
      table: {
        head: ['№', 'Topshiriq', 'Ball'],
        rows: [
          ['6', 'Matndan 3 ta belgilash olmoshini toping (jamlash / qism / to‘pdan ajratish).', '3'],
          ['7', 'Uyushiq bo‘lakli gapni topib, tahlil qiling.', '3'],
          ['8', 'Matndagi sonlarni toping, miqdor yoki tartib ekanini aniqlang.', '3'],
          ['9', 'Atoqli otlarni toping va imlosini tushuntiring.', '3'],
          ['10', '«ammo», «esa» qanday vazifa bajaryapti?', '3'],
        ],
      },
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      compare: {
        plain: true,
        labels: ['Topshiriq', 'Javob'],
        rows: [
          { bad: '1–5. Mazmun', good: 'Asosiy fikr: yaxshi ustoz va kitob bolalarga yo‘l ko‘rsatadi. Kutubxonani Saodat opa ochgan; unda kitoblar, jurnallar, globus bor. Fazilatlari: mehribon, talabchan. «Yo‘lchi yulduz» — yo‘l ko‘rsatuvchi (ko‘chma ma’no).' },
          { bad: '6. Olmoshlar', good: 'hammamizga (jamlash), ba’zi (qism), har bir, har shanba (to‘pdan ajratish)' },
          { bad: '7. Uyushiq bo‘lak', good: '«uch yuzdan ortiq kitob, eski jurnallar va katta globus» — uyushiq egalar; «mehribon, ammo talabchan» — uyushiq kesimlar' },
          { bad: '8. Sonlar', good: 'o‘ttiz (yil), uch yuz (kitob) — miqdor sonlar' },
          { bad: '9. Atoqli otlar', good: 'Saodat opa — kishi ismi, bosh harf bilan' },
          { bad: '10. Bog‘lovchilar', good: 'ammo — zidlov; esa — zidlov (yuklama-bog‘lovchi), gaplarni qiyoslaydi' },
        ],
      },
    },
    {
      title: 'Baholash mezonlari',
      emoji: '📏',
      text: 'Taxminiy — ustoz o‘zgartirishi mumkin.',
      table: {
        head: ['Mezon', 'To‘liq ball', 'Qisman'],
        rows: [
          ['Javob to‘g‘ri va to‘liq', '2–3', '—'],
          ['Javob to‘g‘ri, lekin chala', '—', '1–2'],
          ['Javob yo‘q yoki noto‘g‘ri', '0', '0'],
          ['Javobdagi imlo xatolari', '—', 'har 3 xato uchun −1 (jami ko‘pi bilan −3)'],
        ],
      },
    },
  ],

  /* ───────────── 22-dars. Kurash — milliy sport turi. Monolog, dialog. Sifatlarning yasalishi ───────────── */
  'ot7-22': [
    {
      title: 'Kurash — milliy sport turi',
      emoji: '🤼',
      art: 'sport',
      text: 'Bu mavzuda milliy kurash tarixi, an’analar, sifatlarning yasalishi, bog‘lovchilar, dialog tuzish va murojaat birliklarini o‘rganamiz.',
      compare: {
        plain: true,
        labels: ['Monolog', 'Dialog'],
        rows: [
          { bad: 'Bir kishining nutqi', good: 'Ikki yoki undan ortiq shaxs o‘rtasidagi suhbat' },
          { bad: 'Ma’ruza, nutq, she’r o‘qish', good: 'Savol-javob, munozara, intervyu' },
          { bad: 'Tinglovchi javob bermaydi', good: 'Gapiruvchilar navbatma-navbat almashadi' },
        ],
      },
    },
    {
      title: '«Yulduzlar mangu yonadi»dan',
      emoji: '🎭',
      text: 'Tog‘ay Murod asaridagi suhbat bayoni: to‘yda yig‘ilgan polvonlar va muxlislar o‘zbek kurashini klassik kurash bilan solishtirib, kuyinib gapirishadi.',
      chat: [
        { who: 'Muxlis', e: '🧔', text: 'Klassik kurash jahon sporti bo‘ldi, bizning olishni esa faqat to‘yda ko‘ramiz.' },
        { who: 'Polvon', e: '💪', text: 'Kitobdagi chillarning hammasi bizning olishda ham bor-ku!', side: 'r' },
        { who: 'Muallim', e: '👓', text: 'Uzoqqa qarab yashaymiz, oyog‘imiz ostidagi gavharni ko‘rmaymiz.' },
      ],
      memo: { e: '💡', t: 'Savol', d: 'Suhbatda «kurash» so‘ziga qaysi so‘z ma’nodosh sifatida ishlatilgan? (olish) Bu muammo bugun hal bo‘lganmi?' },
    },
    {
      title: 'Dialogda tire',
      emoji: '➖',
      rule: 'Ikki yoki undan ortiq shaxs o‘rtasidagi suhbat dialog deyiladi. Dialogda har bir so‘zlovchining gapi yangi qatordan, tire bilan boshlanadi.',
      doc: {
        title: 'Ikki qariya suhbati (bayon)',
        text: '– Karimboy, yoshlarga nima bo‘lyapti?\n– Tushuntiribroq gapir, nimani aytyapsan?\n– Kecha to‘yda bir yosh polvon maykaga o‘xshagan kiyimda davraga chiqdi.\n– Iya, shunaqa kiyimda kurash tushgani chiqibdimi?',
        from: 'Darslik, 55-bet (qisqartirilgan)',
      },
    },
    {
      title: 'Sifatlarning yasalishi',
      emoji: '🛠️',
      rule: 'Sifatlar ikki xil usulda yasaladi: 1) so‘zga qo‘shimcha qo‘shib: aql + li, ser + harakat; 2) so‘zga so‘zni qo‘shib: quyon + yurak, jigar + rang.',
      morph: {
        items: [
          { parts: [{ t: 'aql', l: 'ot', c: 'blue' }, { t: 'li', l: 'qo‘shimcha', c: 'rose' }, { t: '= aqlli', l: 'sifat', c: 'firuza' }] },
          { parts: [{ t: 'ser', l: 'qo‘shimcha', c: 'rose' }, { t: 'harakat', l: 'ot', c: 'blue' }, { t: '= serharakat', l: 'sifat', c: 'firuza' }] },
          { parts: [{ t: 'quyon', l: 'so‘z', c: 'blue' }, { t: 'yurak', l: 'so‘z', c: 'amber' }, { t: '= quyonyurak', l: 'qo‘rqoq', c: 'firuza' }] },
          { parts: [{ t: 'dev', l: 'so‘z', c: 'blue' }, { t: 'qomat', l: 'so‘z', c: 'amber' }, { t: '= devqomat', l: 'baland bo‘yli', c: 'firuza' }] },
        ],
      },
    },
    {
      title: 'Bor yoki yo‘q?',
      emoji: '➕',
      rule: '-li, -dor, -mand, ser-, ba- qo‘shimchalari bilan yasalgan sifatlar o‘sha narsa mavjud yoki ko‘p ekanini anglatadi. -siz, be-, no- qo‘shimchalari bilan yasalgan sifatlar o‘sha narsa yo‘q yoki kam ekanini anglatadi.',
      compare: {
        plain: true,
        labels: ['+ (bor, ko‘p)', '– (yo‘q, kam)'],
        rows: [
          { bad: 'aqlli', good: 'aqlsiz' },
          { bad: 'serfarzand, farzandli', good: 'farzandsiz' },
          { bad: 'baobro‘', good: 'beobro‘' },
          { bad: 'guldor', good: 'gulsiz' },
          { bad: 'davlatmand', good: 'nochor' },
          { bad: 'bama’ni', good: 'noma’qul, ma’nosiz' },
        ],
      },
    },
    {
      title: 'Qo‘shib yoki ajratib?',
      emoji: '🎨',
      compare: {
        plain: true,
        labels: ['Qo‘shib yoziladi', 'Ajratib yoziladi'],
        rows: [
          { bad: 'jigarrang, havorang, siyohrang', good: 'oq rang, qizil rang, sariq rang' },
          { bad: 'Narsa nomi + rang = yangi sifat (rang nomi)', good: 'Rang bildiruvchi sifat + «rang» so‘zi — ikki so‘z' },
        ],
      },
      memo: { e: '💡', d: '«Jigarrang» — jigarga o‘xshash rang, ya’ni bitta yangi tushuncha. «Qizil rang» da esa «qizil» o‘zi sifat.' },
    },
  ],

  /* ───────────── 23-dars. «Kurashning qayta tug‘ilishi» ───────────── */
  'ot7-23': [
    {
      title: '«Kurashning qayta tug‘ilishi»',
      emoji: '🏆',
      text: 'Asror Mo‘minovning maqolasi o‘zbek kurashi qadimiy xalq o‘yinidan xalqaro sport turiga qanday aylanganini hikoya qiladi.',
      facts: [
        { n: '5000+', l: 'yil — kurash tarixi' },
        { n: '~400', l: 'usul Amir Temur davrida' },
        { n: '1998', l: 'Xalqaro kurash uyushmasi' },
        { n: '28', l: 'mamlakat asos solgan' },
      ],
    },
    {
      title: 'Kurash qanday tiklandi?',
      emoji: '🪜',
      steps: [
        { e: '🎉', t: 'Bayram va to‘ylarda', d: 'Qishloqqa qishloq, urug‘ga urug‘ bellashgan. G‘irrom polvon davradan quvilgan, halolni mag‘lub bo‘lsa ham el olqishlagan.' },
        { e: '📚', t: '1980-yillar', d: 'Kurash ustasi, dzyudochi va sambochi Komil Yusupov kurash merosini o‘rgana boshladi.' },
        { e: '📏', t: 'Yangi qoidalar', d: 'Xalqaro me’yorlarga mos qoidalar ishlab chiqildi va mutaxassislarga taqdim etildi.' },
        { e: '🌍', t: '1992-yildan', d: 'Janubiy Koreya, Kanada, Yaponiya, Hindiston, AQSh va boshqa davlatlarda kurash tanitildi.' },
        { e: '🏛️', t: '1998-yil 6-sentabr', d: '28 mamlakat vakillari Xalqaro kurash uyushmasiga asos soldi.' },
      ],
    },
    {
      title: 'Kurash qoidalari',
      emoji: '📏',
      cards: [
        { e: '👕', t: 'Kiyim', d: 'Yashil va ko‘k yaktak, qizil belbog‘, oq ishton; oyoqyalang.' },
        { e: '🧍', t: 'Faqat tik turib', d: 'Tizza gilamga tegsa, hakam bellashuvni to‘xtatadi.' },
        { e: '🚫', t: 'Taqiqlar', d: 'Belbog‘dan pastni ushlash, og‘riq qo‘zg‘atuvchi va bo‘g‘uvchi usullar.' },
        { e: '🛡️', t: 'Xavfsiz', d: 'Shu qoidalar tufayli kurash eng xavfsiz sport turlaridan biri.' },
      ],
    },
    {
      title: 'Baholar va jazolar',
      emoji: '⚖️',
      table: {
        head: ['Baholar', 'Jazolar', 'Natija'],
        rows: [
          ['halol', 'g‘irrom', 'darhol g‘alaba'],
          ['yonbosh (2 marta)', 'dakki (2 marta)', 'g‘alaba'],
          ['chala', 'tanbeh', 'hisob yuritiladi, ko‘p baho olgan g‘olib'],
        ],
      },
    },
    {
      title: 'Iboralar va kurash',
      emoji: '🗝️',
      sents: {
        items: [
          { s: 'Bu polvonning {kuragi yer ko‘rmagan|hech kimga yutqazmagan}.' },
          { s: 'Raqibi uni shunday yiqitdiki, {yulduz sanab qoldi|chalqancha yiqildi, gangib qoldi}.' },
          { s: 'Polvon raqibiga {chil berdi|oyoq bilan chalib yiqitdi}.' },
        ],
      },
      memo: { e: '💬', d: 'Iboralar kundalik nutqda ham ishlatiladi: «Bu bahsda uning kuragi yer ko‘rmadi».' },
    },
    {
      title: 'Jahon chempionatlari',
      emoji: '📊',
      table: {
        head: ['Yil', 'Mezbon shahar', 'O‘zbekiston medallari'],
        rows: [
          ['1999', 'Toshkent', '3'],
          ['2002', 'Yerevan', '7'],
          ['2005', 'Toshkent', '13'],
          ['2009', 'Alushta', '14'],
          ['2011', 'Termiz', '14'],
          ['2013', 'Istanbul', '15'],
          ['2015', 'Xurramobod', '8'],
        ],
      },
      memo: { e: '❓', t: 'Partadoshingizga savol bering', d: 'Masalan: «Qaysi yili eng ko‘p medal olingan?» (2013, 15 ta) • «Toshkentda necha marta o‘tgan?» (2 marta)' },
    },
  ],

  /* ───────────── 24-dars. Bog‘lovchilar ───────────── */
  'ot7-24': [
    {
      title: 'Bog‘lovchilar',
      emoji: '🔗',
      rule: 'So‘zlarni bir-biriga bog‘lash uchun xizmat qiladigan birliklar bog‘lovchilar deyiladi. Ular o‘zidan oldin va keyin kelgan birliklarni turli maqsadlarda bog‘laydi.',
      compare: {
        plain: true,
        labels: ['Birikma', 'Ma’nosi'],
        rows: [
          { bad: 'medal va kubok / medal hamda kubok / medal bilan kubok', good: 'har ikkisi' },
          { bad: 'yo medal, yo kubok / medal yoki kubok', good: 'ikkisidan faqat bittasi' },
          { bad: 'na medal, na kubok', good: 'ikkisi ham emas, hech biri' },
          { bad: 'goh medal, goh kubok / dam medal, dam kubok', good: 'navbat bilan, almashib' },
          { bad: 'ishyoqmas, ammo (lekin, biroq) aqlli', good: 'ikki jihatning zidlanishi' },
        ],
      },
    },
    {
      title: 'Bog‘lovchilarning turlari',
      emoji: '🌳',
      tree: {
        root: 'Bog‘lovchilar',
        branches: [
          { e: '➕', t: 'Biriktiruv', d: 'Qo‘shib, birlashtirib bog‘laydi.', ex: ['va', 'hamda', 'bilan', 'ham… ham'] },
          { e: '↔️', t: 'Zidlov', d: 'Qarama-qarshi qo‘yadi.', ex: ['ammo', 'lekin', 'biroq', 'balki'] },
          { e: '🔀', t: 'Ayiruv', d: 'Biridan birini ajratadi.', ex: ['yoki', 'yo… yo', 'goh… goh', 'dam… dam'] },
          { e: '🚫', t: 'Inkor', d: 'Ikkalasini ham inkor qiladi.', ex: ['na… na'] },
          { e: '🔗', t: 'Ergashtiruvchi', d: 'Gaplarni sabab, maqsad, shart bilan bog‘laydi.', ex: ['chunki', 'toki', 'agar', 'shuning uchun'] },
        ],
      },
    },
    {
      title: 'Bog‘lovchilar gaplarni ham bog‘laydi',
      emoji: '🧷',
      sents: {
        items: [
          { s: 'Eshik ochildi {va|biriktiruv} ichkariga Karima kirib keldi.' },
          { s: 'O‘yin ertaroq tugadi, {chunki|sabab} to‘pimiz teshilib qoldi.' },
          { s: 'Hozir kelishib olaylik, {toki|maqsad} keyin tushunmovchilik bo‘lmasin.' },
        ],
      },
    },
    {
      title: 'Mosini qo‘yamiz',
      emoji: '🧩',
      text: 'Darslikdagi gaplar:',
      sents: {
        items: [
          { s: 'Hamma sport turini hurmat qilaman, {lekin|zidlov} kurashga mehrim bo‘lakcha.' },
          { s: 'Uning devday kelbati bor, {biroq|zidlov} yuragi yo‘q, qo‘rqoq.' },
          { s: 'Bo‘ri polvon raqibning hiylalariga uchmas, {balki|zidlov} ularni o‘ziga qarshi ishlatardi.' },
          { s: 'Tilovberdining to‘pori, {ammo|zidlov} aqlli do‘sti bor.' },
          { s: 'Naim tutaqib ketdi, {chunki|sabab} bakovul raqibning g‘irromligini ko‘rmaganga oldi.' },
        ],
      },
    },
    {
      title: 'Tinish belgilari',
      emoji: '✒️',
      compare: {
        plain: true,
        labels: ['Vergul qo‘yiladi', 'Vergul qo‘yilmaydi'],
        rows: [
          { bad: 'Zidlov bog‘lovchisidan oldin: aqlli, ammo dangasa', good: 'Yakka «va», «hamda», «yoki» oldidan: olma va nok' },
          { bad: 'Takrorlanuvchi bog‘lovchida: yo bugun, yo ertaga', good: 'Biriktiruvchi «bilan»: aka bilan uka' },
          { bad: '«chunki», «toki» oldidan: Kechikdim, chunki…', good: '—' },
        ],
      },
    },
    {
      title: 'Gap tuzamiz',
      emoji: '✍️',
      text: 'Ikki tushunchani bog‘lovchi bilan bitta gapga birlashtiramiz:',
      compare: {
        plain: true,
        labels: ['Tushunchalar', 'Gap'],
        rows: [
          { bad: 'kubokni yutib oldi + yurt bayrog‘ini baland ko‘tardi', good: 'U kubokni yutib oldi va yurt bayrog‘ini baland ko‘tardi.' },
          { bad: 'hammani yenga olaman deb o‘yladi + kubokni yuta olmadi', good: 'U hammani yenga olaman deb o‘yladi, ammo kubokni yuta olmadi.' },
          { bad: 'harakatlaridan ko‘ngli to‘lmadi + boshi og‘rib turgan edi', good: 'Murabbiyning ko‘ngli to‘lmadi, chunki boshi og‘rib turgan edi.' },
        ],
      },
    },
  ],

  /* ───────────── 25-dars. Bog‘lovchi va ko‘makchilar ───────────── */
  'ot7-25': [
    {
      title: 'Ko‘makchilar',
      emoji: '🤝',
      text: '«Ko‘mak bermoq» — yordam bermoq. Ko‘makchilar ham so‘zga «yordam berib», uning boshqa so‘zga munosabatini ko‘rsatadi.',
      rule: 'Ko‘makchilar o‘zidan oldingi so‘zga qo‘shilib, uni boshqa so‘zga bog‘laydi va yo‘nalish, sabab, maqsad, o‘rin, chegara, o‘xshatish kabi ma’nolarni ifodalaydi.',
      tree: {
        root: 'Ko‘makchilar ma’nosi',
        branches: [
          { e: '➡️', t: 'Yo‘nalish', ex: ['sari', 'tomon', 'qarab'] },
          { e: '❓', t: 'Sabab', ex: ['sababli', 'tufayli', 'uchun'] },
          { e: '🎯', t: 'Maqsad', ex: ['uchun'] },
          { e: '📍', t: 'O‘rin', ex: ['bo‘ylab', 'uzra'] },
          { e: '⏹️', t: 'Chegara', ex: ['qadar', 'so‘ng', 'buyon'] },
          { e: '📌', t: 'Mavzuga tegishlilik', ex: ['haqida', 'to‘g‘risida', 'doir', 'bo‘yicha'] },
        ],
      },
    },
    {
      title: 'Hech bir ustunga sig‘magan ko‘makchilar',
      emoji: '🔍',
      cards: [
        { e: '🪞', t: 'O‘xshatish', d: 'singari, kabi, yanglig‘, chog‘li' },
        { e: '👥', t: 'Birgalik, vosita', d: 'bilan, birla' },
        { e: '📈', t: 'Ortib borish', d: 'sayin: kun sayin' },
      ],
      memo: { e: '📚', d: '«Birla», «yanglig‘», «uzra» — eskiroq, ko‘proq she’riyatda uchraydi.' },
    },
    {
      title: 'Ko‘makchi ma’noni qanday o‘zgartiradi?',
      emoji: '🔀',
      compare: {
        plain: true,
        labels: ['1-birikma', '2-birikma'],
        rows: [
          { bad: 'maydon tomon yurdi — maydonga qarab', good: 'maydon bo‘ylab yurdi — maydon ichida, bo‘ylab' },
          { bad: 'tatami sari yurdi — tatamiga yo‘nalib', good: 'tatamiga qadar yurdi — tatamigacha, chegaraga yetib' },
          { bad: 'ukasi uchun kurashdi — ukasi manfaati uchun (maqsad)', good: 'ukasi tufayli kurashdi — ukasi sabab bo‘ldi (sabab)' },
          { bad: 'bakovul haqida o‘yladi — bakovulni o‘yladi (mavzu)', good: 'bakovul kabi o‘yladi — bakovulga o‘xshab (o‘xshatish)' },
        ],
      },
    },
    {
      title: 'Bog‘lovchi va ko‘makchi farqi',
      emoji: '⚖️',
      compare: {
        plain: true,
        labels: ['Bog‘lovchi', 'Ko‘makchi'],
        rows: [
          { bad: 'Teng birliklarni yoki gaplarni bog‘laydi', good: 'Bitta so‘zni boshqasiga tobe qilib bog‘laydi' },
          { bad: 'medal va kubok', good: 'medal uchun kurash' },
          { bad: 'Ikki birlik orasida turadi', good: 'Bog‘langan so‘zdan keyin keladi' },
          { bad: '«bilan» — teng: aka bilan uka keldi', good: '«bilan» — vosita: qalam bilan yozdi' },
        ],
      },
      memo: { e: '✏️', t: 'Imlo', d: 'Ko‘makchilar alohida yoziladi: «uchun», «bilan», «kabi». «-dek», «-day», «-cha» esa qo‘shimcha — qo‘shib yoziladi.' },
    },
    {
      title: 'Sport klubi e’loni',
      emoji: '📢',
      art: 'afisha',
      doc: {
        title: '«Polvon» sport klubi',
        text: 'Hurmatli o‘quvchilar! Maktabimiz qoshida kurash va shaxmat to‘garaklari ochildi. Mashg‘ulotlar dushanba hamda payshanba kunlari soat 15:00 dan 17:00 ga qadar o‘tadi. To‘garakka 5–7-sinf o‘quvchilari, shuningdek, ota-onalar ham qatnashishi mumkin. Sog‘lom turmush tarzi uchun bizga qo‘shiling!',
        from: 'Namuna e’lon',
      },
      sents: {
        title: 'E’londagi yordamchi so‘zlar',
        items: [
          { s: 'Maktabimiz {qoshida|ko‘makchi} kurash {va|bog‘lovchi} shaxmat to‘garaklari ochildi.' },
          { s: 'Dushanba {hamda|bog‘lovchi} payshanba kunlari 17:00 ga {qadar|ko‘makchi}.' },
          { s: 'Sog‘lom turmush tarzi {uchun|ko‘makchi} bizga qo‘shiling!' },
        ],
      },
    },
    {
      title: 'So‘zlar tarixidan',
      emoji: '🕯️',
      cards: [
        { e: '🕯️', t: '«Qandil» va «candle»', d: 'Ikkalasi lotincha «candere» — «yiltillab turish» fe’lidan. So‘z Yevropa tillaridan arab tiliga «qandil» bo‘lib, so‘ng fors tili orqali o‘zbek tiliga o‘tgan.' },
        { e: '🤝', t: 'Jo‘ra, o‘rtoq, oshna', d: 'Qadimda farqli bo‘lgan: jo‘ra — mahalladagi tanish; o‘rtoq — qarindosh tengdosh, sinfdosh; oshna — boshqa shahardagi do‘st. Hozir sinonimga aylangan.' },
      ],
      memo: { e: '📚', d: 'Manba: Eldor Asanov maqolasi (bayon).' },
    },
  ],
};
