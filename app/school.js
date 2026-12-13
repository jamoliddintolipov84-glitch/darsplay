/* Dars play — qo‘ng‘iroqlar jadvali va o‘qituvchining dars jadvali (2026-12)
   1-smena: 8–11-sinflar (7 dars), 2-smena: 5–7-sinflar (6 dars). Hamma kunlar bir xil vaqt. */

export const BELLS = {
  1: [['08:00', '08:45'], ['08:50', '09:35'], ['09:40', '10:25'], ['10:35', '11:20'], ['11:25', '12:10'], ['12:15', '13:00'], ['13:10', '13:55']],
  2: [['13:05', '13:50'], ['13:55', '14:40'], ['14:45', '15:30'], ['15:35', '16:20'], ['16:25', '17:10'], ['17:15', '18:00']],
};
export const SHIFT_NAMES = { 1: '1-smena', 2: '2-smena' };
export const SHIFT_GRADES = { 1: '8–11-sinflar', 2: '5–7-sinflar' };
export const shiftOf = (grade) => (Number(grade) >= 8 ? 1 : 2);

/** Dushanba..Shanba (JS getDay: 1..6) */
export const WEEK_DAYS = [
  [1, 'Dushanba', 'Du'], [2, 'Seshanba', 'Se'], [3, 'Chorshanba', 'Ch'],
  [4, 'Payshanba', 'Pa'], [5, 'Juma', 'Ju'], [6, 'Shanba', 'Sh'],
];

export const REMIND_MIN = 5;

const toMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export const slotTimes = (shift, slot) => {
  const b = BELLS[shift]?.[slot - 1];
  return b ? { start: b[0], end: b[1], s: toMin(b[0]), e: toMin(b[1]) } : null;
};

export const emptyTimetable = () => ({ v: 1, days: {} });

export function normTimetable(t) {
  const days = {};
  const src = (t && typeof t === 'object' && t.days && typeof t.days === 'object') ? t.days : {};
  Object.entries(src).forEach(([d, list]) => {
    if (!Array.isArray(list)) return;
    const ok = list.filter((x) => x && BELLS[x.shift] && x.slot >= 1 && x.slot <= BELLS[x.shift].length && x.classId && x.subjectId);
    if (ok.length) days[d] = ok;
  });
  return { v: 1, days, notify: !!(t && t.notify) };
}

/** Kun bo‘yicha darslar — vaqt tartibida, boshlanish/tugash daqiqalari bilan */
export function lessonsOfDay(tt, day) {
  return ((tt?.days || {})[day] || [])
    .map((x) => ({ ...x, ...slotTimes(x.shift, x.slot) }))
    .filter((x) => x.start)
    .sort((a, b) => a.s - b.s);
}

export function setSlot(tt, day, shift, slot, entry) {
  const t = normTimetable(tt);
  const list = (t.days[day] || []).filter((x) => !(x.shift === shift && x.slot === slot));
  if (entry) list.push({ shift, slot, classId: entry.classId, subjectId: entry.subjectId });
  t.days[day] = list;
  if (!list.length) delete t.days[day];
  return t;
}

export const ttCount = (tt) => Object.values(tt?.days || {}).reduce((a, l) => a + l.length, 0);

/** Hozirgi vaqtga nisbatan holat: 'done' | 'now' | 'soon' (5 daqiqa ichida) | 'later' */
export function lessonState(x, nowMin) {
  if (nowMin >= x.e) return 'done';
  if (nowMin >= x.s) return 'now';
  if (nowMin >= x.s - REMIND_MIN) return 'soon';
  return 'later';
}

export const minutesNow = (d = new Date()) => d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;

export function fmtLeft(min) {
  const m = Math.max(0, Math.ceil(min));
  if (m < 60) return `${m} daqiqa`;
  const h = Math.floor(m / 60);
  return `${h} soat ${m % 60} daqiqa`;
}
