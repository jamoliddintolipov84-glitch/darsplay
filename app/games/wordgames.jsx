'use client';
/* ============================================================
   SO‘Z O‘YINLARI — Krossvord, So‘ztop, Yettilik, Guruhlar, Tugunlar
   Proyektor/doska uchun: katta harflar, yorqin tugmalar, jamoalar navbat bilan.
   Props: { data (wgData), award(ball), nextTurn(), onFinish(), teamName, kit: { PrimaryButton, FeedbackBadge, playSound } }
   ============================================================ */
import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { ArrowRight, Delete, CornerDownLeft, Shuffle, Lightbulb, Eye, Check, X, RotateCcw, Flag } from 'lucide-react';
import { makeCrossword, buildStrands, buildBee, buildGroups, wordleRound, wgTokens, shuffleArr, byUse, markWords } from './wordData';

const KEY_ROWS = [
  ['q', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'o‘', 'g‘'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'sh', 'ch'],
  ['z', 'x', 'v', 'b', 'n', 'm'],
];

/** Jismoniy klaviaturadan harf: o' → o‘, s+h → sh. Qaytaradi: yangi tokenlar massivi. */
function typeKey(tokens, k) {
  const last = tokens[tokens.length - 1];
  if (/^[‘’'ʻʼ`]$/.test(k)) {
    if (last === 'o' || last === 'g') return [...tokens.slice(0, -1), `${last}‘`];
    return tokens;
  }
  if (k === 'h' && (last === 's' || last === 'c')) return [...tokens.slice(0, -1), `${last}h`];
  if (/^[a-z]$/.test(k)) return [...tokens, k];
  return tokens;
}

function useKeyboard(handler, active = true) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!active) return undefined;
    const on = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const k = e.key;
      if (k === 'Enter' || k === 'Backspace' || /^[a-zA-Z‘’'ʻʼ`]$/.test(k)) {
        e.preventDefault();
        ref.current(k.length === 1 ? k.toLowerCase() : k);
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [active]);
}

function Keyboard({ onKey, colors = {}, disabled }) {
  const cls = (k) => {
    const s = colors[k];
    if (s === 'ok') return 'bg-emerald-500 text-white';
    if (s === 'near') return 'bg-amber-400 text-white';
    if (s === 'no') return 'bg-slate-400 text-white';
    return 'bg-white text-ink ring-2 ring-blue-100 hover:bg-blue-50';
  };
  return (
    <div className="mx-auto mt-6 flex max-w-4xl flex-col gap-2">
      {KEY_ROWS.map((row, i) => (
        <div key={i} className="flex justify-center gap-1.5 md:gap-2">
          {i === 2 && (
            <button disabled={disabled} onClick={() => onKey('Enter')} className="flex h-14 md:h-16 items-center gap-1 rounded-xl bg-blue-600 px-3 md:px-5 text-lg font-black text-white shadow active:scale-95 disabled:opacity-40">
              <CornerDownLeft size={22} /> <span className="hidden sm:inline">Kiritish</span>
            </button>
          )}
          {row.map((k) => (
            <button
              key={k}
              disabled={disabled}
              onClick={() => onKey(k)}
              className={`h-14 md:h-16 min-w-[2.4rem] md:min-w-[3.4rem] rounded-xl px-1.5 text-xl md:text-2xl font-extrabold uppercase shadow transition active:scale-90 disabled:opacity-40 ${cls(k)}`}
            >
              {k}
            </button>
          ))}
          {i === 2 && (
            <button disabled={disabled} onClick={() => onKey('Backspace')} aria-label="O‘chirish" className="flex h-14 md:h-16 items-center rounded-xl bg-slate-200 px-3 md:px-5 text-ink shadow active:scale-95 disabled:opacity-40">
              <Delete size={26} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function TurnBar({ left, right, teamName }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <span className="text-xl font-bold text-blue-600">{left}{teamName ? <> • Navbat: <b className="text-ink">{teamName}</b></> : null}</span>
      {right}
    </div>
  );
}

const Btn = ({ onClick, children, tone = 'light', disabled, className = '' }) => {
  const tones = {
    light: 'bg-white text-ink ring-2 ring-line hover:bg-paper',
    blue: 'bg-blue-600 text-white hover:bg-blue-700',
    gold: 'bg-amber-500 text-white hover:bg-amber-600',
    green: 'bg-emerald-600 text-white hover:bg-emerald-700',
    red: 'bg-anor-500 text-white hover:bg-anor-600',
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-lg md:text-xl font-black shadow-sm transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]} ${className}`}>
      {children}
    </button>
  );
};

const Up = ({ t }) => <>{String(t).toUpperCase()}</>;
const sameWord = (a, b) => wgTokens(a).join('') === wgTokens(b).join('');

/* ============================================================
   1) KROSSVORD
   ============================================================ */
export function CrosswordGame({ data, award, nextTurn, onFinish, teamName, kit }) {
  const { PrimaryButton, FeedbackBadge } = kit;
  const cw = useMemo(() => makeCrossword(data) || makeCrossword(data, { tries: 80 }), [data]);
  useEffect(() => { if (cw) markWords(cw.words.map((w) => w.word)); }, [cw]);
  const [solved, setSolved] = useState({}); // id → 'team' | 'shown'
  const [sel, setSel] = useState(null);
  const [text, setText] = useState('');
  const [fb, setFb] = useState(null);
  const inputRef = useRef(null);
  useEffect(() => { if (sel !== null) inputRef.current?.focus(); }, [sel]);
  if (!cw) return <p className="text-center text-2xl font-bold text-slate-500">Bu darsda krossvord uchun so‘zlar yetarli emas.</p>;
  const words = cw.words;
  const done = words.every((w) => solved[w.id]);
  const cellOpen = (cell) => cell.words.some((id) => solved[id]);
  const selWord = sel !== null ? words[sel] : null;
  const inSel = (cell) => selWord && cell.words.includes(selWord.id);
  const pick = (id) => { if (!solved[id]) { setSel(id); setText(''); setFb(null); } };

  const check = () => {
    if (!selWord || !text.trim()) return;
    if (sameWord(text, selWord.word)) {
      const pts = 10 + selWord.tokens.length;
      award(pts);
      setSolved((s) => ({ ...s, [selWord.id]: 'team' }));
      setFb({ ok: true, text: `To‘g‘ri! +${pts}` });
      setSel(null);
    } else {
      setFb({ ok: false, text: 'Noto‘g‘ri — navbat keyingi jamoaga' });
    }
    setText('');
    nextTurn();
  };
  const show = () => {
    if (!selWord) return;
    setSolved((s) => ({ ...s, [selWord.id]: 'shown' }));
    setFb({ ok: false, text: `Javob: ${selWord.word.toUpperCase()}` });
    setSel(null);
  };
  const clue = (w) => (
    <button
      key={w.id}
      onClick={() => pick(w.id)}
      className={`flex w-full items-start gap-3 rounded-2xl px-3 py-2 text-left text-lg md:text-xl transition ${
        sel === w.id ? 'bg-amber-100 ring-2 ring-amber-400' : solved[w.id] ? 'opacity-50' : 'hover:bg-blue-50'
      }`}
    >
      <span className="mt-0.5 flex h-8 min-w-8 items-center justify-center rounded-lg bg-blue-600 px-1 text-base font-black text-white">{w.num}</span>
      <span className={`flex-1 ${solved[w.id] ? 'line-through' : ''}`}>{w.hint} <span className="whitespace-nowrap text-slate-400">({w.tokens.length})</span>{w.rev && <span title={`Takrorlash: ${w.rev}`} className="ml-2 whitespace-nowrap rounded-full bg-amber-100 px-2 py-0.5 text-sm font-bold text-amber-800">takrorlash</span>}</span>
      {solved[w.id] === 'team' && <Check className="text-emerald-600" size={24} />}
    </button>
  );
  const across = words.filter((w) => w.dir === 'h').sort((a, b) => a.num - b.num);
  const down = words.filter((w) => w.dir === 'v').sort((a, b) => a.num - b.num);

  return (
    <div data-noconv="1">
      <TurnBar left={`${Object.keys(solved).length} / ${words.length} so‘z`} teamName={done ? null : teamName} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)]">
        <div className="min-w-0">
          <div className="mx-auto grid gap-[3px] rounded-2xl bg-ink/10 p-2" style={{ maxWidth: `${cw.cols * 3.6}rem`, gridTemplateColumns: `repeat(${cw.cols}, minmax(0, 1fr))` }}>
            {cw.cells.map((cell) => (
              <button
                key={`${cell.r},${cell.c}`}
                onClick={() => pick(cell.words.find((id) => !solved[id]) ?? cell.words[0])}
                style={{ gridRow: cell.r + 1, gridColumn: cell.c + 1 }}
                className={`relative flex aspect-square items-center justify-center rounded-md text-[clamp(0.9rem,1.9vw,1.9rem)] font-black uppercase ${
                  inSel(cell) ? 'bg-amber-200 ring-2 ring-amber-500' : cellOpen(cell) ? 'bg-emerald-50 text-emerald-800' : 'bg-white'
                }`}
              >
                {cell.num && <span className="absolute left-1 top-0.5 text-[0.6rem] md:text-xs font-bold text-blue-700">{cell.num}</span>}
                {cellOpen(cell) ? cell.t : ''}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4 pr-1 lg:max-h-[72vh] lg:overflow-y-auto">
          {across.length > 0 && <div><div className="dp-kicker mb-2 text-blue-700">→ Eniga</div><div className="space-y-1">{across.map(clue)}</div></div>}
          {down.length > 0 && <div><div className="dp-kicker mb-2 text-blue-700">↓ Bo‘yiga</div><div className="space-y-1">{down.map(clue)}</div></div>}
        </div>
      </div>
      {selWord && !done && (
        <div className="dp-pop mt-6 rounded-3xl bg-amber-50 p-5">
          <div className="text-lg font-bold text-amber-700">{selWord.num}-{selWord.dir === 'h' ? 'eniga' : 'bo‘yiga'} • {selWord.tokens.length} ta harf</div>
          <div className="mt-1 text-2xl md:text-3xl font-extrabold text-amber-950">{selWord.hint}</div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && check()}
              placeholder="Javobni yozing…"
              className="min-w-0 flex-1 rounded-2xl border-2 border-amber-300 bg-white px-5 py-3 text-2xl md:text-3xl font-black uppercase tracking-wider text-ink outline-none focus:border-amber-500"
            />
            <Btn tone="green" onClick={check} disabled={!text.trim()}><Check size={24} /> Tekshirish</Btn>
            <Btn onClick={show}><Eye size={22} /> Ochish (0 ball)</Btn>
          </div>
        </div>
      )}
      {fb && <div className="mt-4 flex justify-center"><FeedbackBadge key={JSON.stringify(fb) + Object.keys(solved).length} ok={fb.ok} text={fb.text} /></div>}
      {!selWord && !done && <p className="mt-6 text-center text-xl text-slate-500">Savolni tanlang: katakni yoki izohni bosing.</p>}
      {done && <div className="mt-6 flex justify-center"><PrimaryButton onClick={onFinish} icon={ArrowRight}>Natijalar</PrimaryButton></div>}
    </div>
  );
}

/* ============================================================
   2) SO‘ZTOP — yashirin so‘zni 6 urinishda toping
   ============================================================ */
const WORDLE_TRIES = 6;

function scoreGuess(guess, target) {
  const res = guess.map(() => 'no');
  const left = {};
  target.forEach((t, i) => { if (guess[i] === t) res[i] = 'ok'; else left[t] = (left[t] || 0) + 1; });
  guess.forEach((g, i) => { if (res[i] !== 'ok' && left[g]) { res[i] = 'near'; left[g]--; } });
  return res;
}

export function WordleGame({ data, award, nextTurn, onFinish, teamName, kit }) {
  const cards = useMemo(() => shuffleArr(wordleRound(data)), [data]);
  useEffect(() => { markWords(cards.map((c) => c.word)); }, [cards]);
  const [idx, setIdx] = useState(0);
  const next = () => (idx + 1 >= cards.length ? onFinish() : setIdx(idx + 1));
  if (!cards.length) return null;
  return <WordleRound key={idx} card={cards[idx]} idx={idx} total={cards.length} award={award} nextTurn={nextTurn} onNext={next} teamName={teamName} kit={kit} />;
}

function WordleRound({ card, idx, total, award, nextTurn, onNext, teamName, kit }) {
  const { PrimaryButton, FeedbackBadge, playSound } = kit;
  const target = card.tokens;
  const L = target.length;
  const [rows, setRows] = useState([]); // [{ g: [...], s: [...] }]
  const [cur, setCur] = useState([]);
  const [hint, setHint] = useState(false);
  const [shake, setShake] = useState(false);
  const won = rows.some((r) => r.s.every((x) => x === 'ok'));
  const lost = !won && rows.length >= WORDLE_TRIES;
  const done = won || lost;
  const pts = 10 + (WORDLE_TRIES - rows.length) * 4 - (hint ? 5 : 0);
  const awarded = useRef(false);
  useEffect(() => { if (won && !awarded.current) { awarded.current = true; award(Math.max(5, pts + 4)); } }, [won]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (rows.length >= 3 && !done) setHint(true); }, [rows.length, done]);

  const colors = useMemo(() => {
    const c = {};
    const rank = { no: 0, near: 1, ok: 2 };
    rows.forEach((r) => r.g.forEach((t, i) => { if (!c[t] || rank[r.s[i]] > rank[c[t]]) c[t] = r.s[i]; }));
    return c;
  }, [rows]);

  const submit = () => {
    if (cur.length !== L) { setShake(true); setTimeout(() => setShake(false), 450); playSound?.('wrong'); return; }
    const s = scoreGuess(cur, target);
    setRows((r) => [...r, { g: cur, s }]);
    setCur([]);
    if (!s.every((x) => x === 'ok')) nextTurn();
  };
  const onKey = (k) => {
    if (done) return;
    if (k === 'Enter') return submit();
    if (k === 'Backspace') return setCur((c) => c.slice(0, -1));
    if (k.length > 1 || k === 'o‘' || k === 'g‘') { if (cur.length < L) setCur((c) => [...c, k]); return; }
    setCur((c) => { const n = typeKey(c, k); return n.length > L ? c : n; });
  };
  useKeyboard(onKey, !done);

  const rowEls = Array.from({ length: WORDLE_TRIES }, (_, ri) => {
    const r = rows[ri];
    const g = r ? r.g : ri === rows.length ? cur : [];
    return (
      <div key={ri} className={`flex justify-center gap-2 ${ri === rows.length && shake ? 'wg-shake' : ''}`}>
        {Array.from({ length: L }, (_, i) => {
          const st = r?.s[i];
          return (
            <div
              key={i}
              style={r ? { animationDelay: `${i * 90}ms` } : undefined}
              className={`flex h-14 w-14 md:h-[4.5rem] md:w-[4.5rem] items-center justify-center rounded-xl text-2xl md:text-4xl font-black uppercase ${
                st === 'ok' ? 'dp-pop bg-emerald-500 text-white' : st === 'near' ? 'dp-pop bg-amber-400 text-white' : st === 'no' ? 'dp-pop bg-slate-400 text-white' : g[i] ? 'border-[3px] border-ink/40 bg-white text-ink' : 'border-[3px] border-line bg-white'
              }`}
            >
              {g[i] || ''}
            </div>
          );
        })}
      </div>
    );
  });

  return (
    <div data-noconv="1" className="mx-auto max-w-4xl">
      <style>{'@keyframes wgShake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}.wg-shake{animation:wgShake .4s}'}</style>
      <TurnBar
        left={`So‘z ${idx + 1} / ${total} • ${L} ta harf`}
        teamName={done ? null : teamName}
        right={!hint && !done && <Btn onClick={() => setHint(true)}><Lightbulb size={22} /> Izoh (−5)</Btn>}
      />
      {card.rev && <div className="mb-3 text-center text-lg font-bold text-amber-700">Takrorlash: {card.rev}</div>}
      {hint && (
        <div className="dp-pop mb-4 rounded-3xl bg-amber-50 p-4 text-center">
          <div className="text-base font-bold text-amber-700">Izoh</div>
          <div className="text-xl md:text-2xl font-extrabold text-amber-950">{card.hint}</div>
        </div>
      )}
      <div className="flex flex-col gap-2">{rowEls}</div>
      <div className="mt-3 flex flex-wrap justify-center gap-4 text-base text-slate-500">
        <span><b className="inline-block h-4 w-4 rounded bg-emerald-500 align-middle" /> joyida</span>
        <span><b className="inline-block h-4 w-4 rounded bg-amber-400 align-middle" /> bor, joyi boshqa</span>
        <span><b className="inline-block h-4 w-4 rounded bg-slate-400 align-middle" /> yo‘q</span>
      </div>
      {done ? (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-center gap-4">
          <FeedbackBadge ok={won} text={won ? `Topdingiz! +${Math.max(5, pts + 4)}` : `So‘z: ${card.word.toUpperCase()}`} />
          <PrimaryButton onClick={onNext} icon={ArrowRight}>{idx + 1 >= total ? 'Natijalar' : 'Keyingi so‘z'}</PrimaryButton>
        </div>
      ) : (
        <Keyboard onKey={onKey} colors={colors} />
      )}
    </div>
  );
}

/* ============================================================
   3) YETTILIK — 7 harfdan so‘z yasash (markaziy harf shart)
   ============================================================ */
export function BeeGame(props) {
  const bee = useMemo(() => buildBee(props.data.own, props.data.lexicon), [props.data]);
  if (!bee) return <p className="text-center text-2xl font-bold text-slate-500">Bu darsda «Yettilik» uchun so‘zlar yetarli emas.</p>;
  return <BeeBoard {...props} bee={bee} />;
}

function BeeBoard({ bee, award, nextTurn, onFinish, teamName, kit }) {
  const { PrimaryButton, FeedbackBadge, playSound } = kit;
  const [outer, setOuter] = useState(bee.outer);
  const [cur, setCur] = useState([]);
  const [found, setFound] = useState([]); // { word, pts, teacher }
  const [pending, setPending] = useState(null);
  const [fb, setFb] = useState(null);
  const [reveal, setReveal] = useState(false);
  const letters = new Set(bee.letters);
  const known = new Map(bee.answers.map((a) => [a.word, a]));
  const pointsOf = (toks) => (toks.length <= 3 ? 1 : toks.length) + (bee.letters.every((l) => toks.includes(l)) ? 7 : 0);

  const accept = (toks, teacher) => {
    const w = toks.join('');
    const pts = pointsOf(toks);
    award(pts);
    setFound((f) => [{ word: w, pts, teacher }, ...f]);
    setFb({ ok: true, text: `${pts >= 7 ? 'Hammasini ishlatdingiz! ' : ''}+${pts}` });
    setCur([]);
    setPending(null);
    nextTurn();
  };
  const submit = () => {
    if (pending) return;
    const w = cur.join('');
    const bad = (t) => { setFb({ ok: false, text: t }); playSound?.('wrong'); setCur([]); };
    if (cur.length < 3) return bad('Kamida 3 ta harf');
    if (!cur.includes(bee.center)) return bad(`«${bee.center.toUpperCase()}» harfi bo‘lishi shart`);
    if (cur.some((t) => !letters.has(t))) return bad('Faqat guldagi harflar');
    if (found.some((f) => f.word === w)) return bad('Bu so‘z topilgan');
    if (known.has(w)) return accept(cur, false);
    setPending(cur);
    setFb(null);
  };
  const onKey = (k) => {
    if (pending) return;
    if (k === 'Enter') return submit();
    if (k === 'Backspace') return setCur((c) => c.slice(0, -1));
    if (k.length > 1 || k === 'o‘' || k === 'g‘') return setCur((c) => [...c, k]);
    setCur((c) => typeKey(c, k));
  };
  useKeyboard(onKey, !reveal);
  const pos = [[50, 14], [83, 32], [83, 68], [50, 86], [17, 68], [17, 32]];
  const hex = { clipPath: 'polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)' };
  const foundKnown = found.filter((f) => known.has(f.word)).length;

  return (
    <div data-noconv="1">
      <TurnBar left={`Topildi: ${found.length} • Lug‘atdan ${foundKnown} / ${known.size}`} teamName={reveal ? null : teamName} />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="mx-auto flex min-h-[4.5rem] max-w-md items-center justify-center rounded-2xl border-b-4 border-line bg-paper px-4 text-4xl md:text-5xl font-black uppercase tracking-wide">
            {cur.length ? cur.map((t, i) => <span key={i} className={t === bee.center ? 'text-emerald-600' : letters.has(t) ? 'text-ink' : 'text-slate-300'}>{t}</span>) : <span className="text-2xl font-bold normal-case text-slate-400">So‘z yasang…</span>}
          </div>
          <div className="relative mx-auto mt-4 aspect-square w-full max-w-[22rem] md:max-w-[26rem]">
            <button onClick={() => onKey(bee.center)} style={{ left: '50%', top: '50%', ...hex }} className="absolute flex h-[5.2rem] w-[5.2rem] md:h-28 md:w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-emerald-500 text-3xl md:text-5xl font-black uppercase text-white shadow-lg transition hover:scale-105 active:scale-90">{bee.center}</button>
            {outer.map((t, i) => (
              <button key={t} onClick={() => onKey(t)} style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%`, ...hex }} className="absolute flex h-[5.2rem] w-[5.2rem] md:h-28 md:w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-ink text-3xl md:text-4xl font-black uppercase text-white shadow-lg transition hover:scale-105 active:scale-90">{t}</button>
            ))}
          </div>
          {pending ? (
            <div className="dp-pop mx-auto mt-2 max-w-xl rounded-3xl bg-amber-50 p-4 text-center">
              <div className="text-xl font-extrabold text-amber-900">«{pending.join('').toUpperCase()}» lug‘atda yo‘q. Ustoz, bunday so‘z bormi?</div>
              <div className="mt-3 flex flex-wrap justify-center gap-3">
                <Btn tone="green" onClick={() => accept(pending, true)}><Check size={22} /> Ha, qabul</Btn>
                <Btn tone="red" onClick={() => { setPending(null); setCur([]); setFb({ ok: false, text: 'Qabul qilinmadi' }); nextTurn(); }}><X size={22} /> Yo‘q</Btn>
              </div>
            </div>
          ) : (
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Btn onClick={() => setCur((c) => c.slice(0, -1))}><Delete size={22} /> O‘chirish</Btn>
              <Btn onClick={() => setOuter((o) => shuffleArr(o))}><Shuffle size={22} /> Aralashtirish</Btn>
              <Btn tone="blue" onClick={submit}><CornerDownLeft size={22} /> Kiritish</Btn>
            </div>
          )}
          {fb && <div className="mt-4 flex justify-center"><FeedbackBadge key={found.length + fb.text} ok={fb.ok} text={fb.text} /></div>}
        </div>
        <div className="rounded-3xl bg-paper p-5">
          <div className="dp-kicker mb-1 text-blue-700">Qoidalar</div>
          <p className="text-lg text-slate-600">Kamida 3 harf, <b className="text-emerald-600">yashil harf</b> har so‘zda bo‘lsin, harflar qayta ishlatilishi mumkin. Hamma 7 harfli so‘z: +7 bonus. Lug‘atda yo‘q so‘zni ustoz qabul qiladi.</p>
          <div className="dp-kicker mb-2 mt-4 text-blue-700">Topilgan so‘zlar</div>
          <div className="flex flex-wrap gap-2">
            {found.length === 0 && <span className="text-lg text-slate-400">Hali yo‘q</span>}
            {found.map((f) => (
              <span key={f.word} className={`rounded-xl px-3 py-1.5 text-xl font-extrabold uppercase ${f.teacher ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>{f.word} <small className="font-bold">+{f.pts}</small></span>
            ))}
          </div>
          {reveal && (
            <div className="dp-pop mt-4">
              <div className="dp-kicker mb-2 text-anor-600">Mavzu lug‘atidagi barcha so‘zlar</div>
              <div className="flex flex-wrap gap-2">
                {bee.answers.map((a) => (
                  <span key={a.word} title={a.hint} className={`rounded-xl px-3 py-1.5 text-lg font-bold uppercase ${found.some((f) => f.word === a.word) ? 'bg-emerald-100 text-emerald-800' : 'bg-white text-ink ring-1 ring-line'}`}>{a.word}</span>
                ))}
              </div>
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            {!reveal && <Btn onClick={() => setReveal(true)}><Eye size={22} /> Javoblarni ko‘rsatish</Btn>}
            <PrimaryButton onClick={onFinish} icon={Flag}>Yakunlash</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   4) GURUHLAR — 16 ta so‘zni 4 guruhga ajrating
   ============================================================ */
const GROUP_COLORS = ['bg-amber-300 text-amber-950', 'bg-emerald-300 text-emerald-950', 'bg-sky-300 text-sky-950', 'bg-violet-300 text-violet-950'];
const MAX_MISTAKES = 4;

export function GroupsGame({ data, award, nextTurn, onFinish, teamName, kit }) {
  const { PrimaryButton, FeedbackBadge } = kit;
  const puzzle = useMemo(() => buildGroups(data.topic, data.neighbours), [data]);
  const [tiles, setTiles] = useState(() => (puzzle ? shuffleArr(puzzle.groups.flatMap((g, gi) => g.items.map((t) => ({ t, gi })))) : []));
  const [sel, setSel] = useState([]);
  const [solved, setSolved] = useState([]); // group indexlari
  const [mistakes, setMistakes] = useState(0);
  const [fb, setFb] = useState(null);
  const [tried, setTried] = useState([]);
  if (!puzzle) return <p className="text-center text-2xl font-bold text-slate-500">Bu darsda «Guruhlar» uchun so‘zlar yetarli emas.</p>;
  const over = solved.length === 4 || mistakes >= MAX_MISTAKES;
  const shownGroups = over ? [...solved, ...[0, 1, 2, 3].filter((g) => !solved.includes(g))] : solved;
  const open = tiles.filter((x) => !shownGroups.includes(x.gi));

  const toggle = (t) => {
    if (over) return;
    setFb(null);
    setSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : s.length >= 4 ? s : [...s, t]));
  };
  const check = () => {
    if (sel.length !== 4) return;
    const keySel = [...sel].sort().join('|');
    if (tried.includes(keySel)) { setFb({ ok: false, text: 'Bu tanlov sinab ko‘rilgan' }); return; }
    setTried((x) => [...x, keySel]);
    const gis = sel.map((t) => tiles.find((x) => x.t === t).gi);
    const counts = {};
    gis.forEach((g) => { counts[g] = (counts[g] || 0) + 1; });
    const top = Math.max(...Object.values(counts));
    if (top === 4) {
      const gi = gis[0];
      setSolved((s) => [...s, gi]);
      award(15);
      setFb({ ok: true, text: `«${puzzle.groups[gi].label}» +15` });
      setSel([]);
    } else {
      setMistakes((m) => m + 1);
      setFb({ ok: false, text: top === 3 ? 'Bittasi chetda!' : 'Noto‘g‘ri guruh' });
      setSel([]); // navbat keyingi jamoaga o‘tadi — tanlov tozalanadi
    }
    nextTurn();
  };

  return (
    <div data-noconv="1" className="mx-auto max-w-5xl">
      <TurnBar
        left={`Topilgan guruhlar: ${solved.length} / 4`}
        teamName={over ? null : teamName}
        right={
          <div className="flex items-center gap-2 text-lg font-bold text-slate-500">
            Xatolar: {Array.from({ length: MAX_MISTAKES }, (_, i) => <span key={i} className={`inline-block h-4 w-4 rounded-full ${i < MAX_MISTAKES - mistakes ? 'bg-ink' : 'bg-slate-200'}`} />)}
          </div>
        }
      />
      <div className="space-y-2">
        {shownGroups.map((gi, k) => {
          const g = puzzle.groups[gi];
          return (
            <div key={gi} className={`dp-pop rounded-2xl p-4 text-center ${GROUP_COLORS[k]} ${!solved.includes(gi) ? 'opacity-80' : ''}`}>
              <div className="text-lg md:text-xl font-black uppercase tracking-wide">{g.label}</div>
              <div className="mt-1 text-lg md:text-2xl font-bold">{g.items.join(', ')}</div>
            </div>
          );
        })}
        {open.length > 0 && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {open.map((x) => {
              const on = sel.includes(x.t);
              const len = x.t.length;
              return (
                <button
                  key={x.t}
                  onClick={() => toggle(x.t)}
                  className={`flex min-h-[5.5rem] md:min-h-[6.5rem] items-center justify-center rounded-2xl px-2 text-center font-black uppercase leading-tight transition active:scale-95 ${
                    len > 16 ? 'text-base md:text-lg' : len > 10 ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'
                  } ${on ? 'bg-ink text-white' : 'bg-ganch text-ink hover:bg-amber-100'}`}
                >
                  {x.t}
                </button>
              );
            })}
          </div>
        )}
      </div>
      {fb && <div className="mt-4 flex justify-center"><FeedbackBadge key={tried.length + fb.text} ok={fb.ok} text={fb.text} /></div>}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {over ? (
          <PrimaryButton onClick={onFinish} icon={ArrowRight}>Natijalar</PrimaryButton>
        ) : (
          <>
            <Btn onClick={() => setTiles((t) => shuffleArr(t))}><Shuffle size={22} /> Aralashtirish</Btn>
            <Btn onClick={() => setSel([])} disabled={!sel.length}><RotateCcw size={22} /> Bekor qilish</Btn>
            <Btn tone="blue" onClick={check} disabled={sel.length !== 4}><Check size={22} /> Tekshirish</Btn>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   5) TUGUNLAR — harf to‘ridan mavzu so‘zlarini toping
   ============================================================ */
const STRAND_COLORS = ['bg-firuza-500', 'bg-amber-500', 'bg-blue-600', 'bg-anor-500', 'bg-violet-600', 'bg-emerald-600'];

export function StrandsGame({ data, award, nextTurn, onFinish, teamName, kit }) {
  const { PrimaryButton, FeedbackBadge, playSound } = kit;
  const puzzle = useMemo(() => {
    const pool = byUse([...new Map([...data.good, ...data.own].map((c) => [c.word, c])).values()]);
    return buildStrands(pool.slice(0, 9), { maxWords: 6 }) || buildStrands(pool, { maxWords: 6 });
  }, [data]);
  useEffect(() => { if (puzzle) markWords(puzzle.words.map((w) => w.word)); }, [puzzle]);
  const [path, setPath] = useState([]); // ['r,c', ...]
  const [found, setFound] = useState({}); // wordId → 'team' | 'shown'
  const [hintCells, setHintCells] = useState([]);
  const [fb, setFb] = useState(null);
  const [showClues, setShowClues] = useState(true);
  const dragging = useRef(false);
  const moved = useRef(false);
  const pathRef = useRef([]);
  const setPathBoth = (p) => { pathRef.current = p; setPath(p); };
  const gridRef = useRef(null);

  const cellOwner = useMemo(() => {
    const m = new Map();
    puzzle?.words.forEach((w) => w.path.forEach(([r, c]) => m.set(`${r},${c}`, w.id)));
    return m;
  }, [puzzle]);

  const submitPath = useCallback((p) => {
    pathRef.current = [];
    if (!puzzle || p.length < 3) { setPath([]); return; }
    const word = p.map((k) => { const [r, c] = k.split(',').map(Number); return puzzle.grid[r][c].t; }).join('');
    const hit = puzzle.words.find((w) => !found[w.id] && w.tokens.join('') === word);
    if (hit) {
      const pts = 10 + hit.tokens.length;
      award(pts);
      setFound((f) => ({ ...f, [hit.id]: 'team' }));
      setFb({ ok: true, text: `${hit.word.toUpperCase()} +${pts}` });
      nextTurn();
    } else if (p.length >= 3) {
      setFb({ ok: false, text: `«${word.toUpperCase()}» — bu mavzu so‘zi emas` });
      playSound?.('wrong');
      nextTurn();
    }
    setPath([]);
  }, [puzzle, found, award, nextTurn, playSound]);

  if (!puzzle) return <p className="text-center text-2xl font-bold text-slate-500">Bu darsda «Tugunlar» uchun so‘zlar yetarli emas.</p>;
  const done = puzzle.words.every((w) => found[w.id]);
  const adj = (a, b) => { const [r1, c1] = a.split(',').map(Number); const [r2, c2] = b.split(',').map(Number); return Math.max(Math.abs(r1 - r2), Math.abs(c1 - c2)) === 1; };
  const locked = (k) => { const o = cellOwner.get(k); return o !== undefined && found[o]; };

  const extend = (k) => {
    if (locked(k)) return;
    const p = pathRef.current;
    let n = p;
    if (!p.length) n = [k];
    else if (p[p.length - 2] === k) n = p.slice(0, -1); // orqaga qaytish
    else if (!p.includes(k) && adj(p[p.length - 1], k)) n = [...p, k];
    if (n !== p) { moved.current = true; setPathBoth(n); }
  };
  const cellAt = (e) => {
    const el = document.elementFromPoint(e.clientX, e.clientY);
    return el?.closest?.('[data-cell]')?.getAttribute('data-cell') || null;
  };
  const onDown = (e) => {
    const k = cellAt(e);
    if (!k || locked(k) || done) return;
    dragging.current = true;
    moved.current = false;
    gridRef.current?.setPointerCapture?.(e.pointerId);
    const p = pathRef.current;
    // bosish rejimi: oxirgi katakni qayta bossa — tekshiradi
    if (p.length && p[p.length - 1] === k) { dragging.current = false; submitPath(p); return; }
    if (p.length && adj(p[p.length - 1], k) && !p.includes(k)) { setPathBoth([...p, k]); return; }
    setFb(null);
    setPathBoth([k]);
  };
  const onMove = (e) => { if (!dragging.current) return; const k = cellAt(e); if (k) extend(k); };
  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (moved.current && pathRef.current.length >= 3) submitPath(pathRef.current);
  };
  const hint = () => {
    const w = puzzle.words.find((x) => !found[x.id]);
    if (!w) return;
    setHintCells(w.path.map(([r, c]) => `${r},${c}`));
  };
  const showWord = (w) => setFound((f) => ({ ...f, [w.id]: 'shown' }));

  return (
    <div data-noconv="1">
      <TurnBar
        left={`Mavzu: ${data.topic.title}`}
        teamName={done ? null : teamName}
        right={<span className="text-xl font-bold text-slate-500">{Object.keys(found).length} / {puzzle.words.length} so‘z</span>}
      />
      <div className="grid items-start gap-6 lg:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center">
          <div className="min-h-[3.5rem] text-center text-3xl md:text-4xl font-black uppercase tracking-wider text-ink">
            {path.map((k) => { const [r, c] = k.split(',').map(Number); return puzzle.grid[r][c].t; }).join('')}
          </div>
          <div
            ref={gridRef}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="grid touch-none select-none gap-1.5 md:gap-2"
            style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))` }}
          >
            {puzzle.grid.flatMap((row, r) => row.map((cell, c) => {
              const k = `${r},${c}`;
              const owner = cellOwner.get(k);
              const isFound = owner !== undefined && found[owner];
              const inPath = path.includes(k);
              const isHint = hintCells.includes(k) && !isFound;
              return (
                <div
                  key={k}
                  data-cell={k}
                  className={`flex h-12 w-12 md:h-16 md:w-16 cursor-pointer items-center justify-center rounded-full text-2xl md:text-3xl font-black uppercase transition ${
                    isFound ? `${STRAND_COLORS[owner % STRAND_COLORS.length]} text-white ${found[owner] === 'shown' ? 'opacity-60' : ''}` : inPath ? 'scale-110 bg-ink text-white' : isHint ? 'bg-amber-100 text-ink ring-2 ring-amber-400' : 'bg-paper text-ink hover:bg-blue-50'
                  }`}
                >
                  {cell.t}
                </div>
              );
            }))}
          </div>
          <p className="mt-3 max-w-md text-center text-base text-slate-500">Harflarni sudrab yoki ketma-ket bosib so‘z yasang (yonma-yon, diagonal ham). Oxirgi harfni yana bossangiz — tekshiriladi.</p>
        </div>
        <div className="rounded-3xl bg-paper p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="dp-kicker text-blue-700">Yashirin so‘zlar ({puzzle.words.length})</div>
            <button onClick={() => setShowClues((v) => !v)} className="text-base font-bold text-blue-700 underline">{showClues ? 'Izohlarni yashirish' : 'Izohlarni ko‘rsatish'}</button>
          </div>
          <div className="mt-3 space-y-2">
            {puzzle.words.map((w) => (
              <div key={w.id} className="flex items-start gap-3 rounded-2xl bg-white p-3">
                <span className={`mt-1 h-4 w-4 shrink-0 rounded-full ${found[w.id] ? STRAND_COLORS[w.id % STRAND_COLORS.length] : 'bg-slate-200'}`} />
                <div className="flex-1">
                  <div className="text-xl font-black uppercase tracking-wider">
                    {found[w.id] ? w.word : w.tokens.map(() => '_').join(' ')} <span className="text-base font-bold normal-case text-slate-400">({w.tokens.length})</span>
                  </div>
                  {showClues && <div className="text-lg text-slate-600">{w.hint}</div>}
                </div>
                {!found[w.id] && !done && <button onClick={() => showWord(w)} className="text-sm font-bold text-slate-400 hover:text-anor-600">ochish</button>}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {!done && <Btn onClick={hint}><Lightbulb size={22} /> Bitta so‘z joyi</Btn>}
            {done && <PrimaryButton onClick={onFinish} icon={ArrowRight}>Natijalar</PrimaryButton>}
          </div>
          {fb && <div className="mt-4"><FeedbackBadge key={Object.keys(found).length + fb.text} ok={fb.ok} text={fb.text} /></div>}
        </div>
      </div>
    </div>
  );
}
