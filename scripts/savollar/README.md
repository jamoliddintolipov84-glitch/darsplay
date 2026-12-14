# Savollar banki (har mavzuda 100+ test)

DSL fayllar `src/` da: `@mavzu-id`, keyin har qatorda `savol | to'g'ri | xato | xato | xato`.
`>slide Sarlavha | emoji`, `>text`, `>rule`, `>note`, `>list a ;; b`, `>memo T :: matn`, `>card e | t | d`,
`>sent {so'z|yorliq} ...`, `>cmp yomon | yaxshi | izoh` — «Chuqurroq» slaydi (darsning oxirgi slaydidan oldin qo'yiladi).
ASCII `o'`, `g'` avtomatik `o‘`, `g‘` ga, qolgan `'` esa `’` ga aylanadi.

    python3 scripts/savollar/build.py ot8 1 scripts/savollar/src/ot8-1*.txt   # app/ona-tili/ot8-savollar-1.js
    python3 scripts/savollar/wire.py                                            # app/ona-tili/ot8-bank.js
