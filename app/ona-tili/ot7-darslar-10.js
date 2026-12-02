/* 7-sinf Ona tili — 46–50-darslar (darslik: «Ona tili 7», RTM, 2022, 101–110-betlar).
   Darslikdagi matnlar bayon qilingan; qoidalar darslikdan. Uyga vazifa yo‘q. */

export const OT7_D10 = {
  /* ───────────── 46-dars. Mustahkamlash ───────────── */
  'ot7-46': [
    {
      title: 'Mustahkamlash: sonlarni so‘z bilan yozamiz',
      emoji: '🔢',
      text: '«Keksalarning maoshi» matnidagi sonlar:',
      compare: {
        plain: true,
        labels: ['Raqam', 'So‘z bilan'],
        rows: [
          { bad: '60', good: 'oltmish' },
          { bad: '55', good: 'ellik besh' },
          { bad: '35', good: 'o‘ttiz besh' },
          { bad: '420', good: 'to‘rt yuz yigirma' },
          { bad: '600 000', good: 'olti yuz ming' },
          { bad: '252 000 000', good: 'ikki yuz ellik ikki million' },
        ],
      },
      memo: { e: '✏️', t: 'Imlo', d: 'Murakkab sonlar ajratib yoziladi: «o‘ttiz besh», «olti yuz ming». Og‘zaki nutqda ba’zan qisqartiriladi, yozuvda — to‘liq.' },
    },
    {
      title: 'Ravishlarni guruhlaymiz',
      emoji: '🗂️',
      tree: {
        root: 'Ravish ma’nolari',
        branches: [
          { e: '🧍', t: 'Holat (qanday?)', ex: ['jim', 'piyoda', 'yayov', 'birma-bir', 'yonma-yon', 'yakkama-yakka', 'astoydil'] },
          { e: '🕒', t: 'Payt (qachon?)', ex: ['endi', 'avval', 'hamon', 'so‘ngra', 'dastlab', 'hozircha', 'doimo', 'kecha-kunduz'] },
          { e: '📍', t: 'O‘rin (qayerda?)', ex: ['ichkarida', 'tashqarida', 'olg‘a'] },
          { e: '📊', t: 'Miqdor-daraja (qancha?)', ex: ['sal', 'oz', 'ko‘p', 'kam', 'picha', 'ancha', 'xiyol', 'zo‘rg‘a'] },
          { e: '🎯', t: 'Maqsad-sabab (nega?)', ex: ['ataylab', 'qasddan', 'jo‘rttaga', 'noiloj', 'tasodifan'] },
        ],
      },
    },
    {
      title: 'Keksalarga chegirmalar',
      emoji: '🏷️',
      table: {
        head: ['Xizmat', 'Narx', 'Chegirma'],
        rows: [
          ['Mehmonxona', '80 000 so‘m (bir kun)', '15 %'],
          ['Sartaroshxona', 'har 25 000 so‘mlik xizmat', '20 %'],
          ['Dorixona', 'har 100 000 so‘mlik xarid', '12 %'],
        ],
      },
      compare: {
        plain: true,
        labels: ['Erkin bobo', 'Hisob'],
        rows: [
          { bad: 'Mehmonxona, 2 kun', good: '160 000 − 15% = 136 000 so‘m' },
          { bad: 'Sartaroshxona, 35 000', good: '25 000 uchun 20% (5 000) → 30 000 so‘m' },
          { bad: 'Dorixona, 120 000', good: '100 000 uchun 12% (12 000) → 108 000 so‘m' },
        ],
      },
      memo: { e: '💬', d: '«Har … so‘mlik» shartini boshqacha tushunish ham mumkin — sinfda muhokama qiling. Umri buvining hisobini o‘quvchilar o‘zi chiqaradi.' },
    },
    {
      title: 'So‘zlar tarixidan',
      emoji: '📜',
      cards: [
        { e: '🗣️', t: '«Pand-nasihat»', d: '«Pand»ning tub ma’nosi — aldov («pand berib ketibdi» — aldab ketibdi). Ikkinchi ma’nosi — dakki berish. «Pand-nasihat»dagi «pand» shu ikkinchi ma’noda.' },
        { e: '🌫️', t: '«Mujmal»', d: 'Bugun — tushunarsiz, tayinsiz. Aslida tub ma’nosi — «qisqa, lo‘nda»: Navoiy ham shu ma’noda ishlatgan. Arabchada «yig‘indi» ma’nosi ham bor — «jumla» so‘zi bilan qarindosh.' },
      ],
      poem: { lines: ['Dostonlarki aytdim mujmal,', 'Manga yo‘q hech anda bahs-u jadal.'], author: 'Alisher Navoiy, «Sab’ai sayyor»' },
    },
  ],

  /* ───────────── 47-dars. 2-CHSB ───────────── */
  'ot7-47': [
    {
      title: '2-CHSB. II chorak bo‘yicha summativ baholash',
      emoji: '🏁',
      text: 'Kelajak kasblari, veterinar, maqsadli xarajatlar va bobomning pensiyasi mavzulari bo‘yicha nazorat ishi. Jami — 40 ball.',
      facts: [
        { n: '40', l: 'ball' },
        { n: '20', l: 'ball — test (20 savol)' },
        { n: '10', l: 'ball — grammatik topshiriq' },
        { n: '10', l: 'ball — munozara matni' },
      ],
      memo: { e: '⚖️', t: 'Taxminiy', d: 'Ish tuzilmasi va ballar taqsimoti taxminiy — ustoz o‘zgartirishi mumkin.' },
    },
    {
      title: 'Test: 1–10',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Variantlar'],
        rows: [
          ['1', 'Qaysi biri yuklama?', 'A) va B) hatto C) uchun D) bilan'],
          ['2', '-dir qanday ma’no beradi?', 'A) so‘roq B) inkor C) gumon D) ta’kid'],
          ['3', '«Baxshida etmoq» qanday fe’l?', 'A) sodda B) qo‘shma C) juft D) takroriy'],
          ['4', 'Gapning zamoni qaysi bo‘lakda ifodalanadi?', 'A) ega B) hol C) kesim D) aniqlovchi'],
          ['5', 'O‘tgan zamon qo‘shimchasi qaysi?', 'A) -yap B) -moqchi C) -di D) -a'],
          ['6', '-(i)b dan keyin nima keladi?', 'A) shaxs-son B) ko‘plik C) kelishik D) hech narsa'],
          ['7', '«Akillamoq» qanday fe’l?', 'A) holatga taqlid B) tovushga taqlid C) qo‘shma D) juft'],
          ['8', 'Yo‘l haqi qanday xarajat?', 'A) ixtiyoriy B) majburiy C) maqsadsiz D) arxaik'],
          ['9', 'Qaysi biri sof hisob so‘zi?', 'A) qop B) choynak C) kilogramm D) qadam'],
          ['10', 'Qaysi biri arxaik o‘lchov birligi?', 'A) metr B) botmon C) litr D) sotix'],
        ],
      },
    },
    {
      title: 'Test: 11–20',
      emoji: '📝',
      table: {
        head: ['№', 'Savol', 'Variantlar'],
        rows: [
          ['11', 'Qaysi biri to‘g‘ri?', 'A) 7-inchi sinf B) 7 sinf C) 7-sinf D) 7chi sinf'],
          ['12', '«Amma» kim?', 'A) onaning singlisi B) otaning opa-singlisi C) akaning xotini D) buvi'],
          ['13', '«Nevara» kim?', 'A) farzandning farzandi B) evaraning bolasi C) jiyan D) amakivachcha'],
          ['14', 'Qaysi biri to‘g‘ri yozilgan?', 'A) hola B) avara C) amakivachcha D) qarindosh urug‘'],
          ['15', '-cha, -choq qanday shakl?', 'A) erkalash B) kichraytirish C) hurmat D) ko‘plik'],
          ['16', '«Bolamgina tepamda turdi» — -gina nima?', 'A) erkalash B) kichraytirish C) yuklama D) egalik'],
          ['17', '«Eson-omon» qanday ravish?', 'A) sodda B) qo‘shma C) juft D) takror'],
          ['18', '«Ataylab» qanday ravish?', 'A) payt B) o‘rin C) maqsad-sabab D) miqdor'],
          ['19', '«Vijdon + -an» = ?', 'A) vijdonli B) vijdonan C) vijdonsiz D) vijdonona'],
          ['20', 'Qiyoslovchi munozara matnida asosiy qism nechta xatboshi?', 'A) bitta B) kamida ikkita C) to‘rtta D) xatboshisiz'],
        ],
      },
    },
    {
      title: 'Grammatik topshiriq va matn',
      emoji: '✍️',
      steps: [
        { e: '🔤', t: 'Grammatik topshiriq (10 ball)', d: '«Bobom har kuni ertalab hovlida sekin-sekin yuradi, ammo buvim hamisha uyda kitob o‘qiydi.» — ravishlarni toping va ma’no turini aniqlang; fe’llarning zamonini ayting; bog‘lovchini toping.' },
        { e: '📝', t: 'Munozara matni (10 ball)', d: '«Cho‘ntak puli: foydasi va zarari» — kirish, ijobiy xatboshi, salbiy xatboshi, xulosa (8–10 gap).' },
      ],
    },
    {
      title: 'Kalit (ustoz uchun)',
      emoji: '🔑',
      table: {
        head: ['1–10', '11–20'],
        rows: [
          ['1 B • 2 C • 3 B • 4 C • 5 C', '11 C • 12 B • 13 A • 14 C • 15 B'],
          ['6 A • 7 B • 8 B • 9 C • 10 B', '16 C • 17 C • 18 C • 19 B • 20 B'],
        ],
      },
      compare: {
        plain: true,
        labels: ['Grammatik topshiriq', 'Javob'],
        rows: [
          { bad: 'Ravishlar', good: 'har kuni, ertalab, hamisha — payt; sekin-sekin — holat (takror); hovlida, uyda — o‘rin ma’nosidagi otlar (ravish emas)' },
          { bad: 'Fe’llar', good: 'yuradi, o‘qiydi — hozirgi-kelasi zamon, III shaxs' },
          { bad: 'Bog‘lovchi', good: 'ammo — zidlov' },
        ],
      },
    },
  ],

  /* ───────────── 48-dars. CHSB tahlili ───────────── */
  'ot7-48': [
    {
      title: '2-CHSB tahlili',
      emoji: '🔍',
      text: 'Natijalarni birga ko‘rib chiqamiz: qaysi mavzular yaxshi, qayerda ko‘p xato.',
      steps: [
        { e: '📊', t: 'Natijalar', d: 'Umumiy natija (ismlarsiz).' },
        { e: '❌', t: 'Ko‘p uchragan xatolar', d: 'Birga tuzatamiz.' },
        { e: '🔁', t: 'Qayta mashq', d: 'Qiyin mavzular bo‘yicha qisqa mashqlar.' },
        { e: '🎯', t: 'Maqsad', d: 'III chorakda nimani yaxshilayman?' },
      ],
    },
    {
      title: 'Ko‘p uchraydigan xatolar',
      emoji: '✏️',
      compare: {
        rows: [
          { bad: '7-inchi sinf', good: '7-sinf' },
          { bad: 'hola, avara', good: 'xola, evara' },
          { bad: 'ota-yu ona', good: 'otayu ona', why: '-yu qo‘shib yoziladi.' },
          { bad: 'boryappan, kelvotti', good: 'boryapman, kelyapti', why: 'Og‘zaki shakl yozuvda ishlatilmaydi.' },
          { bad: 'baxshidaetmoq', good: 'baxshida etmoq', why: 'Qo‘shma fe’l ajratib yoziladi.' },
          { bad: 'sekin sekin', good: 'sekin-sekin', why: 'Takror ravish chiziqcha bilan.' },
        ],
      },
    },
    {
      title: 'II chorakda o‘tilganlar',
      emoji: '🗂️',
      tree: {
        root: 'Grammatika',
        branches: [
          { e: '🎈', t: 'Yuklama', ex: ['so‘z-yuklama: axir, hatto', 'qo‘shimcha-yuklama: -mi, -chi, -gina'] },
          { e: '🧭', t: 'Fe’l', ex: ['sodda, qo‘shma, juft, takroriy', 'o‘tgan, hozirgi, kelasi zamon'] },
          { e: '📦', t: 'Ot', ex: ['kichraytirish, erkalash, hurmat', 'hisob so‘zlari'] },
          { e: '🏃', t: 'Ravish', ex: ['tuzilishi va ma’no turlari'] },
          { e: '🧷', t: 'Gap bo‘laklari', ex: ['ega, kesim', 'undalma, kirish, kiritma'] },
        ],
      },
    },
    {
      title: 'O‘z-o‘zini baholash',
      emoji: '🪞',
      table: {
        head: ['Mavzu', 'Yaxshi bilaman', 'Takrorlashim kerak'],
        rows: [
          ['Yuklamalar', '✅', '🔁'],
          ['Fe’l turlari va zamonlari', '✅', '🔁'],
          ['Hisob so‘zlari', '✅', '🔁'],
          ['Qarindoshlik so‘zlari imlosi', '✅', '🔁'],
          ['Otlarning lug‘aviy shakllari', '✅', '🔁'],
          ['Ravishlar', '✅', '🔁'],
          ['Munozara matni tuzilishi', '✅', '🔁'],
        ],
      },
    },
  ],

  /* ───────────── 49-dars. Fizika hayotni yengillashtiradi ───────────── */
  'ot7-49': [
    {
      title: 'Fizika hayotni yengillashtiradi',
      emoji: '⚛️',
      art: 'rasadxona',
      text: 'Bu mavzuda fizikaning hayotdagi o‘rni, fanga oid atamalar, otlarning lug‘aviy shakllari, tinish belgilari va lug‘at bilan ishlashni o‘rganamiz.',
      cards: [
        { e: '🍅', t: 'Pomidorlarni ajratish', d: 'Suv to‘la idishga solinsa, zichligi katta pomidorlar cho‘kadi, kichigi qalqib chiqadi.' },
        { e: '🫧', t: 'Sovun pufagi', d: 'Ichidagi iliq havo yengil — ko‘tariladi; sovigach, zichligi ortib pastlaydi.' },
        { e: '🥄', t: 'Temir sovuqroq', d: 'Metall issiqlikni yaxshi o‘tkazadi: qo‘l issig‘ini tez tortib oladi.' },
        { e: '🥾', t: 'Botqoq', d: 'Oyoq ostida havosiz bo‘shliq — atmosfera bosimini yengish kerak. Taxta, tayoq bilan tayanchni kengaytiring.' },
      ],
      memo: { e: '⚠️', t: 'Diqqat', d: 'Darslikda «pishgan pomidor cho‘kadi, yashili qalqib chiqadi» deyilgan. Natija pomidor navi va holatiga bog‘liq bo‘lishi mumkin — sinfda sinab ko‘ring va kuzating. Asosiy g‘oya to‘g‘ri: zichligi katta jism suvda cho‘kadi.' },
    },
    {
      title: 'Fizika atamalari',
      emoji: '📚',
      table: {
        head: ['Atama', 'Ma’nosi'],
        rows: [
          ['zichlik', 'birlik hajmdagi modda massasi'],
          ['issiqlik o‘tkazuvchanlik', 'issiqlikni bir joydan boshqasiga o‘tkazish xususiyati'],
          ['atmosfera bosimi', 'havoning Yer sirtiga bosimi'],
          ['harorat', 'jismning qanchalik issiq yoki sovuqligi'],
          ['deformatsiya', 'tashqi kuch ta’sirida jism shakli va o‘lchamining o‘zgarishi'],
          ['tezlanish', 'vaqt birligida tezlikning o‘zgarishi'],
        ],
      },
    },
    {
      title: 'Vergulning uch vazifasi',
      emoji: '✒️',
      tree: {
        root: 'Vergul qo‘yiladi',
        branches: [
          { e: '🧷', t: 'Uyushiq bo‘laklar orasida', ex: ['Uzun taxta bo‘lagi, tayoq yoki daraxt shoxlaridan foydalansa bo‘ladi.'] },
          { e: '🔗', t: 'Qo‘shma gap tarkibidagi sodda gaplar orasida', ex: ['Biroz muddatdan so‘ng havo soviydi, zichligi ortadi.'] },
          { e: '💬', t: 'Kirish so‘zlarni ajratishda', ex: ['Ayting-chi, nega temir sovuq tuyuladi?'] },
        ],
      },
    },
    {
      title: 'Uyushiq bo‘laklar belgilari',
      emoji: '🔍',
      table: {
        head: ['Belgi', 'Misol: oyoq tagi, botqoq tubi'],
        rows: [
          ['Bir xil so‘roqqa javob bo‘ladi', 'nimaning orasida? — oyoq tagi bilan botqoq tubi'],
          ['Bir xil gap bo‘lagi vazifasini bajaradi', 'ikkalasi ham to‘ldiruvchi'],
          ['Sanash ohangi bilan aytiladi', 'oyoq tagi — botqoq tubi'],
        ],
      },
      memo: { e: '🔗', t: 'Bog‘lovchi vositalar', d: 'vergul, va, bilan, ham, -u, -yu: «formula, gipoteza-yu teoremalar».' },
    },
    {
      title: 'Issiq havoda nima kiyamiz?',
      emoji: '🏜️',
      text: 'Darslikdagi savol-javob bayoni: cho‘lda tabiiy tolali kiyim kiyish kerak. Tabiiy tolalar ko‘p havo saqlaydi, havo esa issiqlikni kam o‘tkazadi — tana qizib ketmaydi.',
      sents: {
        items: [
          { s: '{Avvalo,|kirish so‘z} qizib ketmaslik uchun tabiiy tolali kiyim kiyish kerak.' },
          { s: 'Kunduzi cho‘lda havo harorati tana haroratidan baland bo‘ladi{,|qo‘shma gap} va bu issiqlik tanaga o‘tadi.' },
          { s: '{Shuning uchun ham|xulosa} cho‘lda tabiiy matodan qavat-qavat kiyim kiyish maqsadga muvofiq.' },
        ],
      },
    },
  ],

  /* ───────────── 50-dars. «Fizika qonunlari nima uchun kerak?» Ensiklopedik lug‘atlar ───────────── */
  'ot7-50': [
    {
      title: '«Fizika qonunlari nima uchun kerak?»',
      emoji: '🥚',
      text: 'daryo.uz maqolasi bayoni: fizika deganda murakkab formulalarni tasavvur qilamiz, go‘yo u bizga begona. Aslida sayyoralardan tortib taomlargacha — hammasini fizik qonunlar boshqaradi.',
      steps: [
        { e: '🥚', t: 'Tajriba', d: 'Bitta xom, bitta qaynatilgan tuxumni aylantirib, to‘xtatamiz.' },
        { e: '⏹️', t: 'Qaynatilgan', d: 'Shu zahoti to‘xtaydi — ichi qattiq, butunligicha to‘xtadi.' },
        { e: '🔄', t: 'Xom', d: 'To‘xtashni «istamaydi»: qobig‘i to‘xtadi, ichidagi suyuqlik aylanishda davom etadi.' },
        { e: '🌌', t: 'Qonun', d: 'Bu — impuls momenti saqlanish qonuni: aylanayotgan tizim nimadir to‘xtatmaguncha aylanaveradi.' },
      ],
    },
    {
      title: 'Atamalar izohi',
      emoji: '📖',
      table: {
        head: ['Atama', 'Izohi'],
        rows: [
          ['formula', 'qonun yoki hodisani ifodalovchi aniq va qisqa ta’rif, belgilar birikmasi'],
          ['gipoteza', 'hali tajribada sinalmagan, isbotlanmagan ilmiy taxmin'],
          ['teorema', 'mantiqiy mushohada bilan isbotlanadigan tasdiq'],
          ['qonun', 'voqea-hodisalar orasidagi barqaror bog‘lanish'],
          ['tizim', 'o‘zaro tartibli bog‘liq narsa, hodisalar majmui'],
          ['kvant mexanikasi', 'juda kichik zarralar qonuniyatlarini o‘rganuvchi bo‘lim'],
          ['kosmologiya', 'koinot tuzilishi va rivojlanishini o‘rganuvchi fan'],
        ],
      },
    },
    {
      title: 'Ensiklopedik lug‘at',
      emoji: '📚',
      compare: {
        plain: true,
        labels: ['Izohli lug‘at', 'Ensiklopedik lug‘at'],
        rows: [
          { bad: 'So‘zning ma’nosini izohlaydi', good: 'Tushuncha, hodisa, shaxs haqida bilim beradi' },
          { bad: '«Teorema — isbotlanadigan tasdiq»', good: '«Pifagor teoremasi: kim kashf etgan, qanday isbotlanadi, qayerda qo‘llanadi»' },
          { bad: 'Til haqida', good: 'Fan, tarix, geografiya — olam haqida' },
        ],
      },
      memo: { e: '💡', d: 'O‘zbek tilida «O‘zbekiston milliy ensiklopediyasi» va soha ensiklopedik lug‘atlari bor.' },
    },
    {
      title: 'Tire va vergul',
      emoji: '➖',
      compare: {
        plain: true,
        labels: ['Tire bilan', 'Vergul bilan'],
        rows: [
          { bad: 'Go‘yo bu soha bizga begona – juda-juda uzoqda.', good: 'Go‘yo bu soha bizga begona, juda-juda uzoqda.' },
          { bad: '…uning asosi – fizik qonuniyatlarni o‘rganishimiz kerak.', good: '…uning asosi bo‘lgan fizik qonuniyatlarni…' },
        ],
      },
      memo: { e: '✏️', d: 'Tire izohlash, aniqlashtirish ma’nosini kuchaytiradi; «Tezlanish – … kattalik» kabi ta’riflarda ega va kesim orasiga ham tire qo‘yiladi.' },
    },
    {
      title: 'Tireni o‘z joyiga qo‘yamiz',
      emoji: '🧩',
      sents: {
        items: [
          { s: 'Osmondagi tosh bo‘lagi {–|izoh} meteor atmosferadan o‘tganda iz qoldiradi.' },
          { s: 'To‘pga boshqa jism {–|izoh} futbolchining oyog‘i ta’sir etmaguncha, u tinch holatini saqlaydi.' },
          { s: 'Tezlanish {–|ega va kesim orasida} vaqt birligida tezlikning o‘zgarishiga teng kattalik.' },
        ],
      },
    },
    {
      title: '-lar uyushiq bo‘laklarda',
      emoji: '🧷',
      text: '«…murakkab formula, gipoteza-yu, teoremalarni… tasavvur qila boshlaymiz.» — ko‘plik qo‘shimchasi faqat oxirgi uyushiq bo‘lakka qo‘shilgan, lekin hammasiga tegishli.',
      sents: {
        items: [
          { s: 'Sayyora-yu yulduz{lar|hammasiga tegishli}, bulut-u vulqon{lar|hammasiga tegishli} — bari fizika.' },
          { s: 'Daftar, kitob, ruchka{lar|hammasiga tegishli}ni sumkaga soldim.' },
        ],
      },
    },
  ],
};
