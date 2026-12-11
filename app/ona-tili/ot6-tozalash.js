/* 6-sinf Ona tili: slaydlarni ustoz talabiga moslash (2026-12-11).
   Ustozga yoqmaydigan bloklar dars ko‘rsatilishidan oldin almashtiriladi:
   - reveal (bosib ochiladigan savollar) → savol va javob ochiq ko‘rinadigan jadval;
   - vs (ovoz berish) → ikki ustunli qiyoslash jadvali;
   - mission (vaqtli topshiriq) → vaqt va ballarsiz oddiy «Sinfda» eslatmasi.
   Manba fayllar (ot6-darslar-N.js) o‘zgarmaydi; keyin qo‘shiladigan darslarga ham avtomatik qo‘llanadi. */

const OYIN = /\bball\b|yutadi|g‘olib|G‘olib|yutqaz/;
const tozaMatn = (t) => String(t || '').split(/(?<=[.!?])\s+/).filter((x) => !OYIN.test(x)).join(' ').trim();

function revealToBlock(s, out) {
  const items = (s.reveal || []).filter((x) => x && x.q);
  if (!items.length) return;
  if (!out.table) {
    out.table = { head: ['Savol / topshiriq', 'Javob'], rows: items.map((x) => [x.q, x.a || '']) };
  } else if (!out.compare) {
    out.compare = { plain: true, labels: ['Savol / topshiriq', 'Javob'], rows: items.map((x) => ({ bad: x.q, good: x.a || '' })) };
  } else if (!out.cards) {
    out.cards = items.map((x, i) => ({ e: String(i + 1), t: x.q, d: x.a || '' }));
  }
}

function vsToBlock(s, out) {
  const v = s.vs;
  if (!v || !v.a || !v.b) return;
  const pa = v.a.pts || [];
  const pb = v.b.pts || [];
  if (!out.compare) {
    const n = Math.max(pa.length, pb.length);
    const rows = [];
    for (let i = 0; i < n; i++) rows.push({ bad: pa[i] || '', good: pb[i] || '' });
    out.compare = { plain: true, labels: [v.a.t, v.b.t], rows };
  } else if (!out.cards) {
    out.cards = [
      { e: '1', t: v.a.t, d: pa.join(' • ') },
      { e: '2', t: v.b.t, d: pb.join(' • ') },
    ];
  }
  if (v.q && !out.text) out.text = v.q;
}

function missionToBlock(s, out) {
  const m = s.mission;
  if (!m) return;
  const d = tozaMatn(m.d) || String(m.d || '');
  if (!out.memo) {
    out.memo = { e: '👥', t: m.t ? `Sinfda: ${m.t}` : 'Sinfda', d };
  } else if (!out.steps && !out.cards) {
    out.cards = [{ e: '👥', t: m.t || 'Sinfda', d }];
  }
}

// tree.branches[].ex massiv bo‘lishi kerak — satr bo‘lsa massivga o‘raladi (sahifa xatosining oldini oladi).
function treeTuzat(s) {
  const br = s && s.tree && s.tree.branches;
  if (!Array.isArray(br) || !br.some((b) => b && b.ex != null && !Array.isArray(b.ex))) return s;
  return { ...s, tree: { ...s.tree, branches: br.map((b) => (b && b.ex != null && !Array.isArray(b.ex) ? { ...b, ex: [String(b.ex)] } : b)) } };
}

export function tozalaSlayd(s0) {
  const s = treeTuzat(s0);
  if (!s || !(s.reveal || s.vs || s.mission)) return s;
  const { reveal, vs, mission, ...out } = s;
  // musobaqa ruhidagi sarlavhalar almashtiriladi
  if (/tezroq|bellashuv|musobaqa|poyga/i.test(out.title || '')) out.title = reveal ? 'Savol va javoblar' : 'Sinfda ishlaymiz';
  if (reveal) revealToBlock(s, out);
  if (vs) vsToBlock(s, out);
  if (mission) missionToBlock(s, out);
  return out;
}

export function tozalaDars(lesson) {
  return Array.isArray(lesson) ? lesson.map(tozalaSlayd) : lesson;
}
