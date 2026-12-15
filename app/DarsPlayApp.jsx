'use client';

/**
 * Dars play — interaktiv dars va o‘yinlar platformasi (MVP, bitta fayl)
 * Joylashuv: app/page.jsx  (Next.js App Router + Tailwind CSS)
 * Kerakli paket: npm i lucide-react
 * Ma’lumotlar hozircha mock (Supabase keyingi bosqichda ulanadi).
 */

import { Fragment, useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { createClient } from '@supabase/supabase-js';
import {
  Newspaper, Play, LogOut, Send, ArrowLeft, ArrowRight, ChevronRight, ChevronLeft, BookOpen,
  Calculator, Globe, Languages, Landmark, Leaf, Atom, FlaskConical, Monitor, PenLine,
  MessageSquare, Shuffle, Brain, ListChecks, Target, MessageCircleQuestion, Sparkles,
  SlidersHorizontal, Gem, Crosshair, Nut, Camera, List, Disc3, PlusCircle, Users, User, Trophy, Timer, RotateCcw, Check, X,
  Maximize, Minimize, GraduationCap, School, Lightbulb, Eye, Lock, CheckCircle2, Plus,
  Minus, Loader2, UserCheck, KeyRound, ShieldCheck, Copy, EyeOff, Search, UserPlus, Pencil, Building2, LogIn, RefreshCw, Settings, ChevronDown, LayoutGrid, CameraOff, Trash2, Save, Ruler, Bomb, Gift, Repeat, Zap,
  ThumbsUp, ThumbsDown, Puzzle, Heart, Crown, Rocket, Flag, Dices, SpellCheck,
  Volume2, VolumeX, History, Medal, CalendarDays, Star, ListPlus, NotebookPen, CircleHelp,
  ListOrdered, Shapes, Scale, Palette, Type, SpellCheck2, Projector, PhoneOff, Presentation, MousePointerClick, MousePointer2, Orbit, GalleryHorizontalEnd, Triangle, StickyNote, Stamp, ImagePlus, Clock, Hourglass, PaintBucket, Move, Ear, MicOff, ChevronsRight, Cloud, CloudOff,
  Highlighter, Wand2, MoveUpRight, Square, Circle, Eraser, Undo2, Redo2, FilePlus2, Download,
  Quote, Mail, Pause, Headphones, ExternalLink, Video, Signpost, Grid3x3, GitFork, Hexagon, Rows3, Waypoints,
  Bell, HandHeart,
} from 'lucide-react';
import { ShaderBackdrop, ClickSparks, ShinyText, Tilt3D, Hero3D } from './fx';
import { SITE_NEWS, NewsBoard, NewsTicker, NewsCard, NewsModal, useNewsSeen, newsAgo, NEWS_CHANNEL_URL, NEWS_CHANNEL } from './news';
import { FizCalc, FizSim, FizLab, FizExperiment } from './fizika/lab';
import { GrammarBlocks } from './ona-tili/grammar';
import { TWIN_BANK, TWIN_LESSONS, TWIN_KINDS } from './ona-tili/egizak';
import { TwinPic } from './art/twinIcons';
import { Scene } from './art/scenes';
import { CrosswordGame, WordleGame, BeeGame, GroupsGame, StrandsGame } from './games/wordgames';
import { WG_IDS, wgData, wgAvailable } from './games/wordData';
import { GapLabGame } from './games/gaplab';
import { artOf } from './art/topicArt';
import { GRADE_LOADERS } from './content/grades';
import { HARD_LETTERS, HARD_SPELL } from './ona-tili/imlo-bank';

/* ============================================================
   1. MOCK MA’LUMOTLAR
   ============================================================ */

/** Barcha fanlar (kodda saqlanadi). Saytda faqat VISIBLE_SUBJECT_IDS dagilar ko‘rinadi. */
const ALL_SUBJECTS = [
  { id: 'ona-tili', name: 'Ona tili', icon: PenLine, color: 'bg-blue-600' },
  { id: 'adabiyot', name: 'Adabiyot', icon: BookOpen, color: 'bg-firuza-600' },
  { id: 'matematika', name: 'Matematika', icon: Calculator, color: 'bg-sky-600' },
  { id: 'geometriya', name: 'Geometriya', icon: Ruler, color: 'bg-cyan-600' },
  { id: 'ingliz-tili', name: 'Ingliz tili', icon: Languages, color: 'bg-violet-600' },
  { id: 'rus-tili', name: 'Rus tili', icon: MessageSquare, color: 'bg-purple-600' },
  { id: 'tarix', name: 'Tarix', icon: Landmark, color: 'bg-amber-600' },
  { id: 'geografiya', name: 'Geografiya', icon: Globe, color: 'bg-teal-600' },
  { id: 'biologiya', name: 'Biologiya', icon: Leaf, color: 'bg-emerald-600' },
  { id: 'fizika', name: 'Fizika', icon: Atom, color: 'bg-blue-800' },
  { id: 'kimyo', name: 'Kimyo', icon: FlaskConical, color: 'bg-rose-600' },
  { id: 'informatika', name: 'Informatika', icon: Monitor, color: 'bg-slate-700' },
];

/**
 * Hozircha faqat Ona tili va Adabiyot ochiq. Boshqa fanlar (masalan Fizika) kodda turadi,
 * lekin saytda, admin formasida va paketlarda ko‘rinmaydi. Yangi fan ochish uchun id sini shu ro‘yxatga qo‘shing.
 */
const VISIBLE_SUBJECT_IDS = ['ona-tili', 'adabiyot'];
const SUBJECTS = ALL_SUBJECTS.filter((s) => VISIBLE_SUBJECT_IDS.includes(s.id));

/**
 * Fan paketlari — o‘qituvchi bitta paketni sotib oladi va faqat shu paketdagi fanlardan foydalanadi.
 * «Ona tili va adabiyot» — bitta paket (ikki fan birga). Qolgan fanlar — har biri alohida paket.
 * Admin o‘qituvchi hisobida paket id sini saqlaydi (profiles.subject ustuni).
 */
const PACKAGES = [
  { id: 'ona-tili-adabiyot', name: 'Ona tili va adabiyot', subjects: ['ona-tili', 'adabiyot'] },
  ...SUBJECTS.filter((s) => s.id !== 'ona-tili' && s.id !== 'adabiyot').map((s) => ({ id: s.id, name: s.name, subjects: [s.id] })),
];
const DEFAULT_PACKAGE = 'ona-tili-adabiyot';

/** Bazadagi qiymatdan paketni topadi. Eski yozuvlar ('ona-tili' yoki 'adabiyot') avtomatik juft paketga o‘tadi. */
function packageOf(value) {
  if (!value) return null;
  if (value === 'ona-tili' || value === 'adabiyot') return PACKAGES[0];
  return PACKAGES.find((p) => p.id === value) || null;
}

/** O‘qituvchiga ruxsat berilgan fan id lari (obuna amalda bo‘lsa). */
function allowedSubjectIds(teacher) {
  return Object.keys(teacherAccess(teacher));
}

/* ---------- Aloqa (sotuv va yordam) ---------- */
const TELEGRAM_USER = 'dars_play_admin';
const TELEGRAM_URL = `https://t.me/${TELEGRAM_USER}`;
const telegramLink = (text) => (text ? `${TELEGRAM_URL}?text=${encodeURIComponent(text)}` : TELEGRAM_URL);

/* ---------- Tariflar ----------
 * Narx — 1 fan uchun, 1 yilga (12 oy). Ona tili va Adabiyot — alohida fanlar, narxlari qo‘shiladi.
 * 3 dan ortiq har bir qo‘shimcha sinf — +EXTRA_GRADE_PRICE.
 */
const PRICE_TIERS = [
  { n: 1, label: '1 sinf', price: 50000 },
  { n: 2, label: '2 sinf', price: 90000 },
  { n: 3, label: '3 sinf', price: 130000 },
];
const EXTRA_GRADE_PRICE = 40000;
const SUBSCRIPTION_MONTHS = 12;
const EXPIRY_WARN_DAYS = 14;
const formatSum = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so‘m`;
function subjectPrice(count) {
  if (!count) return 0;
  const last = PRICE_TIERS[PRICE_TIERS.length - 1];
  if (count <= last.n) return PRICE_TIERS[count - 1].price;
  return last.price + (count - last.n) * EXTRA_GRADE_PRICE;
}
function accessPrice(access) {
  return Object.values(access || {}).reduce((sum, g) => sum + subjectPrice((g || []).length), 0);
}

/** Fan → ochiq sinflar (obuna muddatiga qaramasdan). access bo‘lmagan eski hisoblarda paket va grades dan tiklanadi. */
function rawAccess(teacher) {
  if (!teacher) return {};
  if (teacher.guest) return Object.fromEntries(SUBJECTS.map((sj) => [sj.id, [...GRADES]]));
  let src = {};
  if (teacher.access && typeof teacher.access === 'object' && !Array.isArray(teacher.access)) src = teacher.access;
  else (packageOf(teacher.subject)?.subjects || []).forEach((id) => { src[id] = Array.isArray(teacher.grades) ? teacher.grades : GRADES; });
  const out = {};
  SUBJECTS.forEach((s) => {
    const g = [...new Set((src[s.id] || []).map(Number).filter((x) => GRADES.includes(x)))].sort((a, b) => a - b);
    if (g.length) out[s.id] = g;
  });
  return out;
}
/** Amaldagi ruxsat: obuna tugagan bo‘lsa — hech narsa ochilmaydi. */
function teacherAccess(teacher) {
  return isExpired(teacher) ? {} : rawAccess(teacher);
}
function accessSummary(access) {
  const parts = SUBJECTS.filter((s) => access?.[s.id]?.length).map((s) => `${s.name}: ${gradesLabel(access[s.id])}`);
  return parts.length ? parts.join(' • ') : 'Fan biriktirilmagan';
}

/* ---------- Mehmon rejimi (login-parolsiz) ----------
 * Mundarija to‘liq ko‘rinadi, lekin har sinfda faqat GUEST_FREE_LESSONS ta dars ochiq,
 * o‘sha darsda esa GUEST_FREE_GAMES ta o‘yin o‘ynash mumkin. Natijalar saqlanmaydi.
 */
const GUEST_FREE_LESSONS = 1;
const GUEST_FREE_GAMES = 1;
const GUEST_CLASS_ID = 'guest-class';
const GUEST_TEACHER = { id: 'guest', name: 'Mehmon', school: 'Kirmasdan ko‘rish', login: '', guest: true, access: null };
function guestFreeTopicIds(subjectId, grade) {
  return (CONTENT[subjectId]?.[grade] || []).slice(0, GUEST_FREE_LESSONS).map((t) => t.id);
}

/* ---------- Obuna muddati ---------- */
const DAY_MS = 86400000;
const expiresAtMs = (t) => (t?.expiresAt ? Date.parse(t.expiresAt) : null);
function isExpired(t) { const e = expiresAtMs(t); return e != null && e < Date.now(); }
function daysLeft(t) { const e = expiresAtMs(t); return e == null ? null : Math.max(0, Math.floor((e - Date.now()) / DAY_MS)); }
const pad2 = (n) => String(n).padStart(2, '0');
const fmtDay = (ms) => { const d = new Date(ms); return `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`; };
const toDateInput = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
function addMonthsInput(fromMs, months) {
  const d = new Date(fromMs);
  d.setMonth(d.getMonth() + months);
  return toDateInput(d.getTime());
}
/** Sana maydoni (YYYY-MM-DD) → o‘sha kun oxiri, ISO. */
const dateInputToIso = (v) => (v ? new Date(`${v}T23:59:59`).toISOString() : null);
function expiryInfo(t) {
  const e = expiresAtMs(t);
  if (e == null) return { tone: 'none', text: 'Muddatsiz' };
  const d = daysLeft(t);
  if (d < 0 || e < Date.now()) return { tone: 'expired', text: `Muddati tugagan (${fmtDay(e)})` };
  if (d <= EXPIRY_WARN_DAYS) return { tone: 'soon', text: d === 0 ? `bugun tugaydi (${fmtDay(e)})` : `${d} kun qoldi (${fmtDay(e)} gacha)` };
  return { tone: 'ok', text: `${fmtDay(e)} gacha` };
}

const GRADES = [5, 6, 7, 8, 9, 10, 11];

function gradesLabel(grades) {
  if (!Array.isArray(grades)) return 'barcha sinflar';
  if (!grades.length) return 'sinf biriktirilmagan';
  return grades.length === GRADES.length ? 'barcha sinflar' : `${[...grades].sort((a, b) => a - b).join(', ')}-sinf`;
}

const REGIONS = [
  'Toshkent shahri', 'Toshkent viloyati', 'Andijon viloyati', 'Buxoro viloyati',
  'Farg‘ona viloyati', 'Jizzax viloyati', 'Xorazm viloyati', 'Namangan viloyati',
  'Navoiy viloyati', 'Qashqadaryo viloyati', 'Qoraqalpog‘iston Respublikasi',
  'Samarqand viloyati', 'Sirdaryo viloyati', 'Surxondaryo viloyati',
];

const DEFAULT_ROSTER = [
  'Abdullayev Sardor', 'Aliyeva Madina', 'Bahodirov Jasur', 'Ergasheva Nilufar',
  'Fayzullayev Bobur', 'G‘aniyeva Shahzoda', 'Hamidov Asadbek', 'Ismoilova Dilnoza',
  'Jo‘rayev Otabek', 'Karimova Sevara', 'Latipov Doniyor', 'Mahmudova Zarina',
  'Nazarov Sherzod', 'Olimova Gulnoza', 'Po‘latov Azizbek', 'Qodirova Malika',
  'Rahimov Javohir', 'Saidova Muxlisa', 'Tursunov Islom', 'Umarova Feruza',
  'Valiyev Ulug‘bek', 'Xoliqova Kamola', 'Yusupov Diyorbek', 'Zokirova Mohinur',
];


/** Kontent xaritasi: fan → sinf → mavzular.
 * 2026-12-14 dan kontent sinf bo‘yicha bo‘laklarga ajratilgan (app/content/). Boshida CONTENT da faqat
 * yengil ro‘yxat (id, title, short, source, emoji) turadi — `initContent(index)`; sinf ochilganda
 * `loadGrade(sid, g)` to‘liq darslarni yuklab, `registerGrade` bilan almashtiradi.
 * Yangi sinf qo‘shish: app/content/grades.js va app/content/index-server.js. */
const CONTENT = {};
const GRADE_LOADED = new Set();
const GRADE_PENDING = new Map();
const contentListeners = new Set();
let contentVersion = 0;
let contentInited = false;
function initContent(index) {
  if (contentInited || !index) return;
  contentInited = true;
  Object.entries(index).forEach(([sid, byGrade]) => {
    CONTENT[sid] = CONTENT[sid] || {};
    Object.entries(byGrade).forEach(([g, arr]) => {
      if (!GRADE_LOADED.has(`${sid}/${g}`)) CONTENT[sid][g] = arr.map((s) => ({ ...s, theme: { emoji: s.emoji || '📘' }, stub: true }));
    });
  });
}
const isGradeLoaded = (sid, g) => GRADE_LOADED.has(`${sid}/${g}`);
function registerGrade(sid, g, arr) {
  const map = TWIN_LESSONS[sid]?.[g];
  /* «Egizak so‘zlar»: darslikdagi leksikologiya darslariga sinf bankidan so‘zlar ulanadi */
  const full = map ? arr.map((t) => (map[t.id] ? { ...t, twins: (TWIN_BANK[g] || []).filter((x) => map[t.id].includes(x.k)) } : t)) : arr;
  CONTENT[sid] = CONTENT[sid] || {};
  CONTENT[sid][g] = full;
  full.forEach((t, i) => WG_PLACE.set(t, { arr: full, i }));
  if (sid === 'ona-tili') full.forEach((t) => ONA_GRADE.set(t, Number(g)));
  if (sid === 'adabiyot') ADAB_TOPIC_SET = null;
  GRADE_LOADED.add(`${sid}/${g}`);
  contentVersion += 1;
  contentListeners.forEach((f) => f(contentVersion));
}
function loadGrade(sid, g) {
  const key = `${sid}/${g}`;
  if (GRADE_LOADED.has(key)) return Promise.resolve(CONTENT[sid][g]);
  if (GRADE_PENDING.has(key)) return GRADE_PENDING.get(key);
  const loader = GRADE_LOADERS[sid]?.[g];
  if (!loader) return Promise.resolve([]);
  const pr = loader().then((m) => { registerGrade(sid, g, m.default || []); GRADE_PENDING.delete(key); return CONTENT[sid][g]; })
    .catch((e) => { GRADE_PENDING.delete(key); throw e; });
  GRADE_PENDING.set(key, pr);
  return pr;
}
function useContentVersion() {
  const [v, setV] = useState(contentVersion);
  useEffect(() => { contentListeners.add(setV); setV(contentVersion); return () => contentListeners.delete(setV); }, []);
  return v;
}

/* «So‘z o‘yinlari» (Krossvord, So‘ztop, Yettilik, Guruhlar, Tugunlar): har dars uchun so‘zlar shu darsdan,
   yetmasa — o‘sha sinf/fanning eng yaqin darslaridan olinadi. WG_PLACE registerGrade da to‘ldiriladi. */
const WG_PLACE = new WeakMap();

/* Qiyin imlo banki (2026-12-14): Ona tili darslarida «Qaysi harf?», «Imlo bellashuvi» va «Ballar doskasi»
   darslikdagi bandlar bilan birga umumiy qiyin so‘zlardan ham foydalanadi. Takrorlanmaslik hisobi umumiy.
   ONA_GRADE registerGrade da to‘ldiriladi. */
const ONA_GRADE = new WeakMap();
const IMLO_BANK_TOPIC = { id: 'imlo-bank-umumiy', title: 'Imlo banki' };
function hardPool(list, topic) {
  const g = ONA_GRADE.get(topic) || 8;
  // 5–6-sinf: 1–2-daraja; 7-sinfdan: asosan 2–3-daraja
  const pool = list.filter((x) => (g <= 6 ? (x.lv || 1) <= 2 : (x.lv || 1) >= 2));
  return pool.length >= 8 ? pool : list;
}
function mixImlo(topic, kind, own, hardList, n, keyOf) {
  const ownN = Math.min((own || []).length, 3);
  const mine = ownN ? drawItems(topic, kind, own, ownN, keyOf) : [];
  const hard = drawItems(IMLO_BANK_TOPIC, kind, hardPool(hardList, topic), n - mine.length, keyOf);
  return shuffle([...mine, ...hard]);
}
const WG_DATA_CACHE = new WeakMap();
function wordGameData(topic) {
  if (!topic) return null;
  if (WG_DATA_CACHE.has(topic)) return WG_DATA_CACHE.get(topic);
  const place = WG_PLACE.get(topic);
  // Takrorlash: avval oldingi darslar (eng yaqini birinchi); keyingi (hali o‘tilmagan) darslar faqat
  // birinchi darslarda, so‘z yetmay qolganda zaxira bo‘ladi.
  const prev = place ? place.arr.slice(0, place.i).reverse() : [];
  const ahead = place ? place.arr.slice(place.i + 1) : [];
  const d = wgData(topic, { neighbours: [...prev, ...ahead], prevCount: prev.length, gradeTopics: place ? place.arr : [] });
  WG_DATA_CACHE.set(topic, d);
  return d;
}

/* --- Har bir fan uchun umumiy takrorlash savollari (to‘g‘ri javob — 0-variant, o‘yinda aralashtiriladi) --- */
const Q = (q, options) => ({ q, options, answer: 0 });
const GENERAL_BANK = {
  'ona-tili': [
    Q('Gapning bosh bo‘laklari qaysilar?', ['ega va kesim', 'to‘ldiruvchi va hol', 'aniqlovchi va hol', 'undalma va kirish so‘z']),
    Q('O‘zbek tilida nechta unli tovush bor?', ['6 ta', '5 ta', '8 ta', '10 ta']),
    Q('«Kitoblar» so‘zidagi -lar qanday qo‘shimcha?', ['ko‘plik qo‘shimchasi', 'egalik qo‘shimchasi', 'kelishik qo‘shimchasi', 'so‘z yasovchi']),
    Q('Qaysi so‘z sifat?', ['chiroyli', 'yugurmoq', 'kitob', 'beshta']),
    Q('Qaysi so‘z fe’l?', ['o‘qimoq', 'daftar', 'yashil', 'bugun']),
    Q('Bosh kelishik qanday qo‘shimchaga ega?', ['qo‘shimchasiz', '-ning', '-ga', '-da']),
    Q('«Daraxt» so‘zi qaysi so‘z turkumiga kiradi?', ['ot', 'sifat', 'fe’l', 'ravish']),
    Q('Sinonimlar qanday so‘zlar?', ['shakli har xil, ma’nosi yaqin so‘zlar', 'ma’nosi qarama-qarshi so‘zlar', 'shakli bir xil, ma’nosi boshqa so‘zlar', 'eskirgan so‘zlar']),
    Q('«Katta» so‘zining antonimini toping.', ['kichik', 'ulkan', 'baland', 'keng']),
    Q('-dan qo‘shimchasi qaysi kelishikka tegishli?', ['chiqish kelishigi', 'jo‘nalish kelishigi', 'o‘rin-payt kelishigi', 'tushum kelishigi']),
  ],
  adabiyot: [
    Q('«O‘tkan kunlar» romanining muallifi kim?', ['Abdulla Qodiriy', 'Cho‘lpon', 'Oybek', 'G‘afur G‘ulom']),
    Q('«Xamsa» asarini kim yozgan?', ['Alisher Navoiy', 'Zahiriddin Bobur', 'Ogahiy', 'Furqat']),
    Q('«Boburnoma» muallifi kim?', ['Zahiriddin Muhammad Bobur', 'Alisher Navoiy', 'Mirzo Ulug‘bek', 'Abdulla Qodiriy']),
    Q('«Shum bola» qissasining muallifi kim?', ['G‘afur G‘ulom', 'Abdulla Qahhor', 'Oybek', 'Hamza']),
    Q('«Kecha va kunduz» romanini kim yozgan?', ['Cho‘lpon', 'Abdulla Qodiriy', 'Oybek', 'Erkin Vohidov']),
    Q('«Navoiy» romanining muallifi kim?', ['Oybek', 'Cho‘lpon', 'Abdulla Qodiriy', 'Asqad Muxtor']),
    Q('Ruboiy necha misradan iborat?', ['4 ta', '2 ta', '6 ta', '8 ta']),
    Q('G‘azalning birinchi bayti nima deb ataladi?', ['matla’', 'maqta’', 'radif', 'qofiya']),
    Q('«Sariq devni minib» asarining muallifi kim?', ['Xudoyberdi To‘xtaboyev', 'Abdulla Qahhor', 'Erkin Vohidov', 'Anvar Obidjon']),
    Q('«Alpomish» qanday asar?', ['xalq dostoni', 'roman', 'g‘azal', 'drama']),
  ],
  matematika: [
    Q('7 × 8 = ?', ['56', '54', '64', '48']),
    Q('144 ning kvadrat ildizi nechaga teng?', ['12', '14', '11', '16']),
    Q('3/4 + 1/4 = ?', ['1', '4/8', '1/2', '3/16']),
    Q('2x + 5 = 15 bo‘lsa, x = ?', ['5', '10', '7', '4']),
    Q('Eng kichik tub son qaysi?', ['2', '1', '3', '0']),
    Q('25% qaysi kasrga teng?', ['1/4', '1/5', '1/2', '2/5']),
    Q('(−3) × (−4) = ?', ['12', '−12', '7', '−7']),
    Q('2³ = ?', ['8', '6', '9', '16']),
    Q('0,5 + 0,25 = ?', ['0,75', '0,30', '0,525', '1,25']),
    Q('10 − 2 × 3 ifodaning qiymati?', ['4', '24', '6', '14']),
  ],
  geometriya: [
    Q('Uchburchak ichki burchaklarining yig‘indisi?', ['180°', '360°', '90°', '270°']),
    Q('To‘rtburchak ichki burchaklarining yig‘indisi?', ['360°', '180°', '540°', '90°']),
    Q('Kvadratning tomoni 5 sm. Uning yuzi?', ['25 sm²', '20 sm²', '10 sm²', '15 sm²']),
    Q('To‘g‘ri burchak necha gradus?', ['90°', '180°', '45°', '60°']),
    Q('Doira yuzining formulasi?', ['S = πr²', 'S = 2πr', 'S = a²', 'S = ab/2']),
    Q('Pifagor teoremasi qaysi?', ['c² = a² + b²', 'c = a + b', 'c² = a² − b²', 'a² = b + c']),
    Q('Aylana uzunligining formulasi?', ['C = 2πr', 'C = πr²', 'C = r²', 'C = 4r']),
    Q('Teng tomonli uchburchakning har bir burchagi?', ['60°', '90°', '45°', '30°']),
    Q('Tomonlari 4 sm va 6 sm bo‘lgan to‘g‘ri to‘rtburchak perimetri?', ['20 sm', '24 sm', '10 sm', '16 sm']),
    Q('Katetlari 3 va 4 bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasi?', ['5', '7', '6', '12']),
  ],
  'ingliz-tili': [
    Q('«Book» so‘zining tarjimasi?', ['kitob', 'daftar', 'qalam', 'stol']),
    Q('She ___ a student.', ['is', 'am', 'are', 'be']),
    Q('«Apple» so‘zining ko‘plik shakli?', ['apples', 'applees', 'appls', 'apple']),
    Q('«Go» fe’lining Past Simple shakli?', ['went', 'goed', 'gone', 'going']),
    Q('«Big» so‘zining antonimi?', ['small', 'tall', 'large', 'long']),
    Q('I ___ English every day.', ['study', 'studies', 'studying', 'to study']),
    Q('«Teacher» so‘zining tarjimasi?', ['o‘qituvchi', 'o‘quvchi', 'shifokor', 'haydovchi']),
    Q('Qaysi so‘z rangni bildiradi?', ['green', 'chair', 'run', 'happy']),
    Q('They ___ playing football now.', ['are', 'is', 'am', 'be']),
    Q('«Good» so‘zining qiyosiy darajasi?', ['better', 'gooder', 'best', 'more good']),
  ],
  'rus-tili': [
    Q('«Kitob» so‘zining ruschasi?', ['книга', 'тетрадь', 'ручка', 'стол']),
    Q('«Мама» so‘zi qaysi rodda?', ['женский род', 'мужской род', 'средний род', 'rodi yo‘q']),
    Q('«Окно» so‘zi qaysi rodda?', ['средний род', 'мужской род', 'женский род', 'faqat ko‘plik']),
    Q('«Спасибо» so‘zining tarjimasi?', ['rahmat', 'salom', 'kechirasiz', 'xayr']),
    Q('«Я ___ в школе.» Bo‘sh joyga mos so‘z?', ['учусь', 'учишься', 'учится', 'учатся']),
    Q('«Большой» so‘zining antonimi?', ['маленький', 'высокий', 'длинный', 'широкий']),
    Q('Rus alifbosida nechta harf bor?', ['33 ta', '32 ta', '30 ta', '26 ta']),
    Q('«Дом» so‘zining ko‘plik shakli?', ['дома', 'домы', 'доме', 'дому']),
    Q('«До свидания» tarjimasi?', ['xayr', 'salom', 'rahmat', 'iltimos']),
    Q('Qaysi so‘z fe’l (глагол)?', ['читать', 'красивый', 'стол', 'быстро']),
  ],
  tarix: [
    Q('Amir Temur qachon tug‘ilgan?', ['1336-yil', '1370-yil', '1405-yil', '1220-yil']),
    Q('O‘zbekiston mustaqilligi qachon e’lon qilingan?', ['1991-yil 31-avgust', '1992-yil 8-dekabr', '1990-yil 20-iyun', '1993-yil 1-sentabr']),
    Q('Mirzo Ulug‘bek rasadxonasi qaysi shaharda qurilgan?', ['Samarqand', 'Buxoro', 'Xiva', 'Toshkent']),
    Q('Amir Temur davlatining poytaxti qaysi shahar edi?', ['Samarqand', 'Hirot', 'Buxoro', 'Qo‘qon']),
    Q('Algebra fanining asoschisi hisoblangan olim?', ['Muhammad al-Xorazmiy', 'Abu Ali ibn Sino', 'Abu Rayhon Beruniy', 'Abu Nasr Farobiy']),
    Q('«Tib qonunlari» asarining muallifi kim?', ['Abu Ali ibn Sino', 'Abu Rayhon Beruniy', 'Mirzo Ulug‘bek', 'Muhammad al-Xorazmiy']),
    Q('Ikkinchi jahon urushi qachon tugagan?', ['1945-yil', '1941-yil', '1939-yil', '1918-yil']),
    Q('Buyuk ipak yo‘li qaysi hududlarni bog‘lagan?', ['Xitoy va O‘rta yer dengizi bo‘yi', 'Amerika va Yevropa', 'Afrika va Avstraliya', 'Yaponiya va Kanada']),
    Q('Zahiriddin Muhammad Bobur qaysi sulolaga asos solgan?', ['Boburiylar (Hindistonda)', 'Temuriylar', 'Shayboniylar', 'Mang‘itlar']),
    Q('Qadimgi Misr hukmdorlari qanday atalgan?', ['fir’avn', 'xon', 'imperator', 'sulton']),
  ],
  geografiya: [
    Q('O‘zbekistonning poytaxti qaysi shahar?', ['Toshkent', 'Samarqand', 'Buxoro', 'Namangan']),
    Q('Dunyodagi eng katta okean qaysi?', ['Tinch okeani', 'Atlantika okeani', 'Hind okeani', 'Shimoliy Muz okeani']),
    Q('O‘zbekistonda nechta viloyat bor?', ['12 ta', '14 ta', '10 ta', '13 ta']),
    Q('Eng katta materik qaysi?', ['Yevrosiyo', 'Afrika', 'Shimoliy Amerika', 'Antarktida']),
    Q('Amudaryo va Sirdaryo tarixan qaysi dengizga quyilgan?', ['Orol dengizi', 'Kaspiy dengizi', 'Qora dengiz', 'O‘rta yer dengizi']),
    Q('Yer yuzidagi eng baland cho‘qqi?', ['Everest (Jomolungma)', 'Elbrus', 'Kilimanjaro', 'Monblan']),
    Q('Qaysi davlat O‘zbekiston bilan chegaradosh emas?', ['Rossiya', 'Qozog‘iston', 'Afg‘oniston', 'Turkmaniston']),
    Q('Ekvator Yerni qaysi yarim sharlarga bo‘ladi?', ['Shimoliy va Janubiy', 'Sharqiy va G‘arbiy', 'Ichki va tashqi', 'Yuqori va quyi']),
    Q('An’anaviy hisobda dunyodagi eng uzun daryo?', ['Nil', 'Amazonka', 'Volga', 'Amudaryo']),
    Q('Kompas strelkasining ko‘k uchi qaysi tomonni ko‘rsatadi?', ['shimol', 'janub', 'sharq', 'g‘arb']),
  ],
  biologiya: [
    Q('Hujayradagi irsiy axborot qayerda saqlanadi?', ['yadroda', 'membranada', 'sitoplazmada', 'vakuolda']),
    Q('Fotosintezda o‘simlik qaysi gazni yutadi?', ['karbonat angidrid (CO₂)', 'kislorod', 'azot', 'vodorod']),
    Q('Odam yuragi necha kameradan iborat?', ['4 ta', '2 ta', '3 ta', '5 ta']),
    Q('Qonga qizil rang beradigan modda?', ['gemoglobin', 'plazma', 'trombotsit', 'leykotsit']),
    Q('Fotosintez qaysi organoidda boradi?', ['xloroplastda', 'mitoxondriyada', 'ribosomada', 'yadroda']),
    Q('Hasharotlarning nechta oyog‘i bor?', ['6 ta', '8 ta', '4 ta', '10 ta']),
    Q('Odam skeletidagi eng uzun suyak?', ['son suyagi', 'yelka suyagi', 'umurtqa', 'qovurg‘a']),
    Q('Kit qaysi sinfga kiradi?', ['sutemizuvchilar', 'baliqlar', 'sudralib yuruvchilar', 'qushlar']),
    Q('Hujayraning «energiya stansiyasi» qaysi organoid?', ['mitoxondriya', 'yadro', 'ribosoma', 'Golji apparati']),
    Q('Nafas olishda organizm qaysi gazdan foydalanadi?', ['kislorod', 'karbonat angidrid', 'azot', 'is gazi']),
  ],
  fizika: [
    Q('Kuchning SI dagi o‘lchov birligi?', ['nyuton', 'joul', 'vatt', 'paskal']),
    Q('Yorug‘likning vakuumdagi tezligi taxminan?', ['300 000 km/s', '300 km/s', '3 000 km/s', '30 000 km/s']),
    Q('Ishning o‘lchov birligi?', ['joul', 'nyuton', 'amper', 'volt']),
    Q('Erkin tushish tezlanishi taxminan?', ['9,8 m/s²', '1 m/s²', '98 m/s²', '0,98 m/s²']),
    Q('Tok kuchining o‘lchov birligi?', ['amper', 'volt', 'om', 'vatt']),
    Q('Normal bosimda suv necha gradusda qaynaydi?', ['100 °C', '90 °C', '0 °C', '120 °C']),
    Q('Zanjir qismi uchun Om qonuni?', ['I = U / R', 'U = I / R', 'R = U · I', 'I = R / U']),
    Q('Tezlik formulasi?', ['v = s / t', 'v = s · t', 'v = t / s', 'v = m · a']),
    Q('Quvvatning o‘lchov birligi?', ['vatt', 'joul', 'nyuton', 'paskal']),
    Q('Bosimning o‘lchov birligi?', ['paskal', 'nyuton', 'kilogramm', 'metr']),
  ],
  kimyo: [
    Q('Suvning kimyoviy formulasi?', ['H₂O', 'CO₂', 'O₂', 'NaCl']),
    Q('Osh tuzining formulasi?', ['NaCl', 'KCl', 'H₂O', 'CaCO₃']),
    Q('Kislorodning kimyoviy belgisi?', ['O', 'K', 'Ok', 'C']),
    Q('Davriy jadvaldagi 1-element?', ['vodorod', 'geliy', 'kislorod', 'uglerod']),
    Q('Temirning kimyoviy belgisi?', ['Fe', 'Te', 'Ti', 'F']),
    Q('pH = 7 bo‘lgan muhit qanday?', ['neytral', 'kislotali', 'ishqoriy', 'kuchli kislotali']),
    Q('Karbonat angidridning formulasi?', ['CO₂', 'CO', 'C₂O', 'O₂']),
    Q('Oltinning kimyoviy belgisi?', ['Au', 'Ag', 'Al', 'Ot']),
    Q('Inert (asil) gazni toping.', ['geliy', 'kislorod', 'azot', 'xlor']),
    Q('Atom yadrosi qanday zarrachalardan iborat?', ['proton va neytronlardan', 'elektron va protonlardan', 'faqat elektronlardan', 'fotonlardan']),
  ],
  informatika: [
    Q('1 bayt necha bitga teng?', ['8', '10', '4', '16']),
    Q('Kompyuterning «miyasi» qaysi qurilma?', ['protsessor', 'monitor', 'sichqoncha', 'klaviatura']),
    Q('Qaysi biri ma’lumot kiritish qurilmasi?', ['klaviatura', 'monitor', 'printer', 'karnay']),
    Q('1 KB necha baytga teng?', ['1024', '1 000 000', '100', '8']),
    Q('Ikkilik sanoq sistemasida qaysi raqamlar ishlatiladi?', ['0 va 1', '0 dan 9 gacha', '1 va 2', '0 dan 7 gacha']),
    Q('Veb-sahifalar qaysi tilda belgilanadi?', ['HTML', 'MP3', 'JPEG', 'ZIP']),
    Q('Matnni nusxalash uchun tugmalar birikmasi?', ['Ctrl + C', 'Ctrl + V', 'Ctrl + Z', 'Ctrl + P']),
    Q('Ikkilik sistemadagi 101 soni o‘nlikda nechaga teng?', ['5', '3', '101', '6']),
    Q('Operatsion tizimni toping.', ['Windows', 'Google', 'Telegram', 'Excel']),
    Q('Qaysi biri ma’lumot saqlash qurilmasi?', ['fleshka', 'monitor', 'sichqoncha', 'mikrofon']),
  ],
};

/** Har bir fan va sinf uchun "Umumiy takrorlash" mavzusi — Test, Savol - javob va Portlash o‘yinlari ishlaydi. */
function makeGeneralTopic(subject) {
  const quiz = GENERAL_BANK[subject.id] || [];
  return {
    id: 'umumiy',
    general: true,
    title: `${subject.name}: umumiy takrorlash`,
    short: 'Namuna savollar — Test, Savol - javob va Portlash o‘yinlari uchun',
    lesson: [
      {
        title: 'Takrorlash darsi',
        text: `Bu mavzu «${subject.name}» fanidan asosiy bilimlarni takrorlash uchun mo‘ljallangan. Darslik mavzulari bosqichma-bosqich qo‘shiladi. Hozir savollar asosida o‘yinlarni o‘ynashingiz mumkin.`,
        examples: ['Test', 'Savol - javob', 'Portlash'],
      },
    ],
    pairs: [],
    quiz,
    sort: null,
    qa: quiz.map((x) => ({ q: x.q, a: x.options[x.answer] })),
  };
}

/** Har bir sinf uchun «Egizak so‘zlar» mavzusi: omonim, ko‘p ma’noli, sinonim, antonim (TWIN_BANK). */
function makeTwinTopic(subject, grade) {
  const twins = TWIN_BANK[grade];
  if (!twins || !subject) return null;
  const of = (k) => twins.filter((x) => x.k === k);
  const om = of('om'), kp = of('kp'), sn = of('sn'), an = of('an');
  const ex = (arr, n) => arr.slice(0, n).map((x) => (x.a ? `${x.w}: ${x.a} — ${x.b}` : `${x.w} — ${x.x}`));
  const dual = [...om, ...kp];
  const quiz = dual.slice(0, 16).map((x, i) => {
    const side = i % 2 ? 'b' : 'a';
    const wrong = dual.filter((y) => y !== x).map((y) => y[side === 'a' ? 'b' : 'a']);
    return Q(`«${x[`s${side}`].replace(/\[|\]/g, '')}» — «${x.w}» qaysi ma’noda?`, [x[side], ...shuffle(wrong).slice(0, 3)]);
  });
  return {
    id: 'egizak',
    extra: true,
    title: 'Egizak so‘zlar: omonim, sinonim, antonim',
    short: `${grade}-sinf: ${om.length} ta omonim, ${kp.length} ta ko‘p ma’noli so‘z, ${sn.length} ta sinonim va ${an.length} ta antonim juftligi — 6 xil o‘yin`,
    art: 'til',
    theme: { emoji: '👯', grad: 'from-blue-700 via-indigo-600 to-anor-500', border: 'border-anor-400', tag: 'So‘z o‘yinlari' },
    games: ['twins', 'match', 'quiz', 'sort', 'memory'],
    twins,
    lesson: [
      { title: 'Bir so‘z — ikki dunyo', emoji: '👯', text: 'Tilimizda so‘zlar bir-biri bilan «qarindosh»: ba’zilarining shakli bir xil, ba’zilarining ma’nosi yaqin yoki qarama-qarshi. Bugun ularni rasmlar orqali farqlaymiz.',
        cards: ['om', 'kp', 'sn', 'an'].map((k, i) => ({ e: ['🎭', '🌳', '🤝', '☯️'][i], t: TWIN_KINDS[k].long, d: TWIN_KINDS[k].hint })) },
      { title: 'Omonimlar (shakldosh so‘zlar)', emoji: '🎭', rule: TWIN_KINDS.om.hint, examples: ex(om, 4),
        reveal: om.slice(4, 7).map((x) => ({ q: x.sa.replace(/\[|\]/g, '') + ' — ' + x.sb.replace(/\[|\]/g, ''), a: `${x.w}: 1) ${x.a}; 2) ${x.b}` })) },
      { title: 'Ko‘p ma’noli so‘zlar', emoji: '🌳', rule: TWIN_KINDS.kp.hint, examples: ex(kp, 4),
        note: 'Farqlash usuli: ikki ma’no o‘rtasida «ko‘prik» bormi? Choynakning burni yuzdagi burunga o‘xshaydi — demak, ko‘p ma’noli. Bog‘liqlik yo‘q bo‘lsa — omonim.' },
      { title: 'Sinonim va antonimlar', emoji: '🤝', examples: [...ex(sn, 3).map((t) => `≈ ${t}`), ...ex(an, 3).map((t) => `↔ ${t}`)],
        mission: { t: 'Jamoaviy topshiriq', d: 'Har bir jamoa 1 daqiqada bitta omonim topib, uning ikki ma’nosi bilan ikkita gap tuzadi.', sec: 60 } },
    ],
    pairs: [...sn, ...an].slice(0, 10).map((x) => [x.w, x.x]),
    quiz,
    sort: { categories: ['Omonim', 'Ko‘p ma’noli'], items: [...om.slice(0, 5), ...kp.slice(0, 5)].map((x) => ({ text: `${x.w} (${x.a} / ${x.b})`, cat: x.k === 'om' ? 0 : 1 })) },
    qa: om.slice(0, 6).map((x) => ({ q: `«${x.w}» so‘zining ikki ma’nosini ayting va gap tuzing.`, a: `1) ${x.a}; 2) ${x.b}.` })),
  };
}

/** O‘yin uchun mavzuda yetarli ma’lumot bormi? */
function gameAvailable(gameId, topic) {
  if (!topic) return false;
  if (gameId === 'match' || gameId === 'memory') return (topic.pairs || []).length >= 3;
  if (gameId === 'sort') return !!(topic.sort && topic.sort.items.length);
  if (gameId === 'quiz') return questionBank(topic).length > 0;
  if (gameId === 'qa') return (topic.qa || []).length > 0;
  if (gameId === 'boom') return questionBank(topic).length + (topic.qa || []).length >= 4;
  if (gameId === 'truefalse') return (topic.pairs || []).length + questionBank(topic).length >= 4;
  if (gameId === 'anagram' || gameId === 'hangman') return wordCards(topic).length >= 3;
  if (gameId === 'millioner') return questionBank(topic).filter((q) => q.options.filter(Boolean).length >= 3).length >= 3;
  if (gameId === 'race') return questionBank(topic).length + (topic.pairs || []).length >= 6;
  if (gameId === 'sequence') return (topic.sequences || []).some((x) => (x.items || []).length >= 3);
  if (gameId === 'odd') return (topic.odd || []).length >= 2;
  if (gameId === 'debate') return (topic.debate || []).length > 0;
  if (gameId === 'creative') return (topic.creative || []).length > 0;
  if (gameId === 'letters') return (topic.letters || []).length >= 3 || ONA_GRADE.has(topic);
  if (gameId === 'spell') return (topic.spell || []).length >= 3 || ONA_GRADE.has(topic);
  if (gameId === 'board') return boardAvailable(topic);
  if (gameId === 'gaplab') return ONA_GRADE.has(topic);
  if (gameId === 'units') return (topic.units || []).length >= 3;
  if (gameId === 'twins') return (topic.twins || []).length >= 4;
  if (gameId === 'stations') return stationsReady(topic);
  if (WG_IDS.includes(gameId)) return wgAvailable(gameId, wordGameData(topic));
  return false;
}

const GAMES = [
  { id: 'board', name: 'Ballar doskasi', desc: '5 bo‘lim × 10–50 ball: jamoalar katakni tanlaydi, qimmatroq savol — qiyinroq', icon: Presentation, color: 'bg-blue-700', hot: true },
  { id: 'gaplab', name: 'Gap laboratoriyasi', desc: 'Uchib yurgan bloklardan gap quring, bo‘laklarni bo‘yang — gap daraxti o‘sib chiqadi', icon: GitFork, color: 'bg-indigo-700', hot: true },
  { id: 'stations', name: 'O‘yin bekatlari', desc: '4–8 xil bekat, baraban, blits — savollar takrorlanmaydi', icon: Signpost, color: 'bg-amber-600', hot: true },
  { id: 'match', name: 'Moslashtirish', desc: 'Atama va ta’rifni juftlang', icon: Shuffle, color: 'bg-blue-600' },
  { id: 'memory', name: 'Xotira', desc: 'Yashirin kartalardan juftlik toping', icon: Brain, color: 'bg-indigo-600' },
  { id: 'quiz', name: 'Test', desc: '4 variantli savollar', icon: ListChecks, color: 'bg-sky-600' },
  { id: 'sort', name: 'Joyda', desc: 'Har bir so‘zni o‘z joyiga qo‘ying', icon: Target, color: 'bg-emerald-600' },
  { id: 'qa', name: 'Savol - javob', desc: 'Taymerli og‘zaki savollar', icon: MessageCircleQuestion, color: 'bg-amber-500' },
  { id: 'boom', name: 'Portlash', desc: 'Raqamli qutilar: savol, bomba yoki sovg‘a!', icon: Bomb, color: 'bg-rose-500', hot: true },
  { id: 'truefalse', name: 'Rostmi?', desc: '10 soniyada: rost yoki yolg‘on', icon: ThumbsUp, color: 'bg-violet-600', fresh: true },
  { id: 'anagram', name: 'Harflar', desc: 'Aralash harflardan so‘z yig‘ing', icon: Puzzle, color: 'bg-teal-600', fresh: true },
  { id: 'hangman', name: 'Yashirin so‘z', desc: 'Harflarni topib so‘zni oching', icon: SpellCheck, color: 'bg-fuchsia-600', fresh: true },
  { id: 'millioner', name: 'Millioner', desc: 'Narvon, 50:50 va sinf yordami', icon: Crown, color: 'bg-indigo-800', fresh: true },
  { id: 'race', name: 'Poyga', desc: 'Jamoalar marraga qarab yuguradi', icon: Rocket, color: 'bg-orange-500', fresh: true },
  { id: 'sequence', name: 'Voqealar zanjiri', desc: 'Voqealarni to‘g‘ri tartibda tiklang', icon: ListOrdered, color: 'bg-cyan-600', fresh: true },
  { id: 'odd', name: 'Ortiqchasini top', desc: 'To‘rttadan bittasi guruhga kirmaydi', icon: Shapes, color: 'bg-teal-700', fresh: true },
  { id: 'debate', name: 'Bahs maydoni', desc: 'Ikki tomon dalil keltiradi, o‘qituvchi baholaydi', icon: Scale, color: 'bg-amber-600', fresh: true },
  { id: 'letters', name: 'Qaysi harf?', desc: 'x yoki h? q yoki k? Tushgan harfni toping', icon: Type, color: 'bg-violet-700', fresh: true },
  { id: 'spell', name: 'Imlo bellashuvi', desc: 'Ikki yozilishdan to‘g‘risini 10 soniyada tanlang', icon: SpellCheck2, color: 'bg-emerald-700', fresh: true },
  { id: 'twins', name: 'Egizak so‘zlar', desc: 'Omonim, ko‘p ma’noli, sinonim, antonim — rasmli 6 xil o‘yin', icon: Copy, color: 'bg-anor-500', disabled: true }, // 2026-12: o‘qituvchi so‘rovi bilan yashirildi
  { id: 'units', name: 'Birlik o‘tkazish', desc: 'km/soat → m/s, °C → K: tez va to‘g‘ri o‘tkazing', icon: Repeat, color: 'bg-cyan-700', fresh: true },
  { id: 'crossword', name: 'Krossvord', desc: 'Dars so‘zlaridan krossvord: izohni o‘qing, so‘zni yozing', icon: Grid3x3, color: 'bg-blue-700', fresh: true },
  { id: 'wordle', name: 'So‘ztop', desc: 'Yashirin so‘zni 6 urinishda toping: yashil — joyida, sariq — bor', icon: LayoutGrid, color: 'bg-emerald-600', fresh: true },
  { id: 'bee', name: 'Yettilik', desc: '7 harfdan imkon qadar ko‘p so‘z yasang, yashil harf shart', icon: Hexagon, color: 'bg-amber-500', fresh: true },
  { id: 'groups', name: 'Guruhlar', desc: '16 ta so‘zni 4 ta guruhga ajrating — aldamchi o‘xshashliklar bor', icon: Rows3, color: 'bg-violet-600', fresh: true },
  { id: 'strands', name: 'Tugunlar', desc: 'Harf to‘ridan mavzu so‘zlarini sudrab toping', icon: Waypoints, color: 'bg-firuza-600', fresh: true },
  { id: 'creative', name: 'Ijodiy topshiriq', desc: 'Yopiq karta, taymer va yulduzli baho', icon: Palette, color: 'bg-fuchsia-700', fresh: true },
];

/** Har bir mavzuda boshqacha «bugungi o‘yinlar» to‘plami — darslar bir xil bo‘lib qolmasin. */
const FEATURED_COUNT = 5;
/** O‘yin turlari: har darsda 2 ta bilim, 2 ta so‘z va 1 ta jamoaviy o‘yin chiqadi. */
const GAME_GROUPS = [
  { ids: ['stations'], take: 1 },
  { ids: ['board'], take: 1 },
  { ids: ['gaplab'], take: 1 },
  { ids: ['twins'], take: 1 },
  { ids: ['quiz', 'truefalse', 'millioner', 'qa'], take: 2 },
  { ids: ['match', 'anagram', 'memory', 'hangman', 'sort'], take: 2 },
  { ids: ['boom', 'race'], take: 1 },
  { ids: ['sequence', 'odd', 'debate', 'creative'], take: 2 },
  { ids: ['letters', 'spell'], take: 2 },
  { ids: ['units'], take: 1 },
  { ids: ['crossword', 'wordle', 'bee', 'groups', 'strands'], take: 1 },
];
const THINK_GAMES = ['sequence', 'odd', 'debate', 'creative'];
function featuredGames(topic, index) {
  if (!topic) return [];
  const avail = GAMES.filter((g) => !g.disabled && gameAvailable(g.id, topic)).map((g) => g.id);
  if (Array.isArray(topic.games) && topic.games.length) return topic.games.filter((id) => avail.includes(id));
  let seed = index;
  if (!(seed >= 0)) seed = [...String(topic.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 997;
  const out = [];
  const hasThink = avail.some((id) => THINK_GAMES.includes(id));
  GAME_GROUPS.forEach(({ ids, take: baseTake }) => {
    const pool = ids.filter((id) => avail.includes(id));
    // Fikrlash o‘yinlari bor mavzuda so‘z o‘yinlaridan bittasi kamroq chiqadi
    const take = hasThink && ids.includes('match') ? 1 : baseTake;
    const start = (take === 2 && pool.length === 4 ? seed : seed * take) % (pool.length || 1);
    for (let k = 0; k < Math.min(take, pool.length); k++) out.push(pool[(start + k) % pool.length]);
  });
  // Biror guruh bo‘sh qolsa, qolgan o‘yinlardan to‘ldiramiz
  for (const id of avail) { if (out.length >= FEATURED_COUNT) break; if (!out.includes(id)) out.push(id); }
  const r = seed % (out.length || 1);
  return [...out.slice(r), ...out.slice(0, r)];
}

const PICKERS = [
  { id: 'wheel', name: 'Baraban', desc: 'Chiroqli koshin barabanni aylantiring', icon: Disc3, grad: 'from-amber-400 to-amber-600' },
  { id: 'cards', name: 'Sehrli kartalar', desc: 'Kartalar aralashadi — o‘quvchi bittasini ochadi', icon: GalleryHorizontalEnd, grad: 'from-blue-500 to-blue-800' },
  { id: 'orbit', name: 'Orbita', desc: 'Ismlar quyosh atrofida aylanadi, biri markazga tortiladi', icon: Orbit, grad: 'from-firuza-500 to-blue-700' },
  { id: 'list', name: 'Ro‘yxat', desc: 'Nur ismlar ustida yuguradi • guruhlarga bo‘lish', icon: List, grad: 'from-blue-800 to-blue-950' },
  { id: 'camera', name: 'Kamera', desc: 'Kamera orqali sinfdan tasodifiy tanlash', icon: Camera, grad: 'from-anor-400 to-anor-600' },
  { id: 'race', name: 'Ot poygasi', desc: 'O‘quvchilar yo‘lakda chopadi — birinchi kelgan javob beradi', icon: Flag, grad: 'from-firuza-500 to-firuza-700', fresh: true },
  { id: 'lottery', name: 'Lotereya', desc: 'Sharlar barabanda aralashadi, bittasi chiqib keladi', icon: Dices, grad: 'from-anor-500 to-amber-600', fresh: true },
  { id: 'bek', name: 'Bek sakraydi', desc: 'Sinf maskoti ismlar ustida sakrab, bittasida to‘xtaydi', icon: Star, grad: 'from-amber-400 to-anor-500', fresh: true },
  { id: 'seats', name: 'Partalar', desc: 'Sinf xaritasi: tanlangan o‘quvchining partasi yonadi • qatorlar bo‘yicha jamoa', icon: Grid3x3, grad: 'from-amber-600 to-amber-800', fresh: true },
  { id: 'slot', name: 'Omad avtomati', desc: 'Dastakni torting — baraban ismlar bo‘ylab aylanib, bittasida to‘xtaydi', icon: Gem, grad: 'from-anor-500 to-anor-600', fresh: true },
  { id: 'balloons', name: 'Sharlar', desc: 'Ismli sharlar osmonda suzadi — nishon bittasini yoradi', icon: Crosshair, grad: 'from-firuza-500 to-blue-700', fresh: true },
  { id: 'plinko', name: 'Yong‘oq tushadi', desc: 'Yong‘oq mixlar orasidan sakrab, ismli uyachaga tushadi', icon: Nut, grad: 'from-amber-500 to-amber-700', fresh: true },
];

const TEAM_STYLES = [
  { bg: 'bg-blue-600', light: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-500', border: 'border-blue-500' },
  { bg: 'bg-rose-500', light: 'bg-rose-50', text: 'text-rose-600', ring: 'ring-rose-400', border: 'border-rose-400' },
  { bg: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-400', border: 'border-emerald-400' },
  { bg: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-400', border: 'border-amber-400' },
];

const WHEEL_COLORS = ['#2563EB', '#1E3A8A', '#0EA5E9', '#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

/* ============================================================
   2. YORDAMCHI FUNKSIYALAR
   ============================================================ */

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'O‘';
}

function teamLabel(count, i) {
  return count === 1 ? 'Yakka o‘yin' : `${i + 1}-jamoa`;
}

/* ============================================================
   3. UMUMIY UI KOMPONENTLAR
   ============================================================ */

/* ============================================================
   OVOZ EFFEKTLARI — haqiqiy yozilgan ovozlar (Kenney, CC0; public/sounds),
   fayl yuklanmaguncha WebAudio sintezi zaxira sifatida ishlaydi
   ============================================================ */
const SOUND_KEY = 'darsplay_sound_v1';
let soundOn = true;
try { soundOn = localStorage.getItem(SOUND_KEY) !== 'off'; } catch { /* server yoki taqiqlangan */ }
let audioCtx = null;
const lastPlayed = {};
const soundListeners = new Set();

function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    audioCtx = new C();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(ctx, freq, start, dur, type = 'sine', vol = 0.18, slideTo = null) {
  const t0 = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

/* Karnay-surnay sintezi — tashqi audio fayl ishlatilmaydi (mualliflik huquqi) */
function noiseBuf(ctx) {
  if (noiseBuf.b && noiseBuf.b.sampleRate === ctx.sampleRate) return noiseBuf.b;
  const b = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  noiseBuf.b = b; return b;
}
function drumHit(ctx, t, low = true, vol = 0.5) {
  const t0 = ctx.currentTime + t;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(low ? 120 : 260, t0); o.frequency.exponentialRampToValueAtTime(low ? 48 : 140, t0 + 0.18);
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + (low ? 0.35 : 0.15));
  o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + 0.4);
  const n = ctx.createBufferSource(); n.buffer = noiseBuf(ctx);
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = low ? 900 : 2600; f.Q.value = 1.2;
  const ng = ctx.createGain(); ng.gain.setValueAtTime(vol * (low ? 0.35 : 0.55), t0); ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
  n.connect(f).connect(ng).connect(ctx.destination); n.start(t0); n.stop(t0 + 0.12);
}
function karnayBlast(ctx, t, dur, vol = 0.22) {
  const t0 = ctx.currentTime + t;
  const out = ctx.createGain(); out.gain.setValueAtTime(0.0001, t0);
  out.gain.exponentialRampToValueAtTime(vol, t0 + 0.12); out.gain.setValueAtTime(vol, t0 + dur - 0.25); out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6;
  lp.frequency.setValueAtTime(300, t0); lp.frequency.exponentialRampToValueAtTime(2200, t0 + 0.35); lp.frequency.exponentialRampToValueAtTime(1300, t0 + dur);
  lp.connect(out).connect(ctx.destination);
  [[1, 1], [2.003, 0.5], [3.01, 0.25]].forEach(([m, a]) => {
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(92 * m, t0); o.frequency.exponentialRampToValueAtTime(116.5 * m, t0 + 0.18);
    const lfo = ctx.createOscillator(); const lg = ctx.createGain(); lfo.frequency.value = 5.5; lg.gain.value = 1.6 * m;
    lfo.connect(lg).connect(o.frequency); g.gain.value = a;
    o.connect(g).connect(lp); o.start(t0); o.stop(t0 + dur + 0.05); lfo.start(t0); lfo.stop(t0 + dur + 0.05);
  });
}
function surnayNote(ctx, t, f, dur, vol = 0.07) {
  const t0 = ctx.currentTime + t;
  const o = ctx.createOscillator(); o.type = 'sawtooth';
  o.frequency.setValueAtTime(f * 1.06, t0); o.frequency.exponentialRampToValueAtTime(f, t0 + 0.04);
  const lfo = ctx.createOscillator(); const lg = ctx.createGain(); lfo.frequency.value = 6.5; lg.gain.value = f * 0.012;
  lfo.connect(lg).connect(o.frequency);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 2.2;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 500;
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.setValueAtTime(vol, t0 + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(bp).connect(hp).connect(g).connect(ctx.destination);
  o.start(t0); o.stop(t0 + dur + 0.05); lfo.start(t0); lfo.stop(t0 + dur + 0.05);
}
function karnaySurnay(ctx) {
  /* Doira/nog‘ora: «dum — tak-tak — dum — tak» */
  const beat = 0.2;
  [[0, 1], [2, 0], [3, 0], [4, 1], [6, 0], [8, 1], [10, 0], [11, 0], [12, 1], [14, 0], [15, 0], [16, 1], [18, 0], [19, 0], [20, 1]]
    .forEach(([b, low]) => drumHit(ctx, b * beat, !!low, low ? 0.45 : 0.25));
  karnayBlast(ctx, 0, 1.3); karnayBlast(ctx, 1.6, 1.6);
  /* Surnay: bezakli (forshlag) qisqa kuy */
  const D = 587.3, E = 659.3, F = 698.5, G = 784, A = 880, C = 1046.5;
  [[A, 0.12], [G, 0.12], [A, 0.36], [C, 0.18], [A, 0.18], [G, 0.18], [F, 0.18], [E, 0.36], [F, 0.12], [E, 0.12], [D, 0.48], [E, 0.18], [G, 0.18], [A, 0.6]]
    .reduce((t, [f, d]) => { surnayNote(ctx, t, f, d + 0.02); return t + d; }, 0.4);
}

/* Haqiqiy ovoz fayllari (public/sounds/LICENSE.txt — CC0). vol: balandlik, jitter: tabiiylik uchun ozgina ohang farqi */
const SAMPLES = {
  correct: { vol: 0.8 }, wrong: { vol: 0.7 }, tick: { vol: 0.55, jitter: 0.08 }, flip: { vol: 0.8, jitter: 0.06 },
  boom: { vol: 0.75 }, bell: { vol: 0.7 }, gift: { vol: 0.75 }, win: { vol: 0.8 },
  pop: { vol: 0.8, jitter: 0.1 }, karnay: { vol: 0.9 }, chapak: { vol: 0.85 }, peg: { vol: 0.7, jitter: 0.15 }, coin: { vol: 0.7 }, dice: { vol: 0.8 },
};
const sampleBuf = {};
let samplesLoading = false;
function loadSamples(ctx) {
  if (samplesLoading || typeof fetch === 'undefined') return;
  samplesLoading = true;
  Object.keys(SAMPLES).forEach((n) => {
    fetch(`/sounds/${n}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((ab) => new Promise((res, rej) => ctx.decodeAudioData(ab, res, rej)))
      .then((b) => { sampleBuf[n] = b; })
      .catch(() => { /* zaxira: sintez */ });
  });
}
function playSample(ctx, name) {
  const b = sampleBuf[name]; const cfg = SAMPLES[name];
  if (!b || !cfg) return false;
  const src = ctx.createBufferSource(); src.buffer = b;
  if (cfg.jitter) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * cfg.jitter;
  const g = ctx.createGain(); g.gain.value = cfg.vol;
  src.connect(g).connect(ctx.destination); src.start();
  return true;
}

const SOUNDS = {
  correct: (c) => { tone(c, 660, 0, 0.12, 'triangle'); tone(c, 990, 0.1, 0.25, 'triangle'); },
  wrong: (c) => { tone(c, 240, 0, 0.3, 'sawtooth', 0.1, 130); },
  tick: (c) => tone(c, 1250, 0, 0.05, 'square', 0.05),
  flip: (c) => tone(c, 420, 0, 0.09, 'sine', 0.1, 760),
  boom: (c) => { tone(c, 140, 0, 0.7, 'sawtooth', 0.22, 35); tone(c, 70, 0.05, 0.6, 'square', 0.12, 30); },
  bell: (c) => { [1319, 1047, 1319, 1047].forEach((f, i) => tone(c, f, i * 0.22, 0.4, 'sine', 0.16)); tone(c, 659, 0.9, 0.9, 'triangle', 0.1); },
  gift: (c) => { [784, 988, 1175, 1568].forEach((f, i) => tone(c, f, i * 0.07, 0.16, 'triangle', 0.12)); },
  /* Karnay-surnay (2026-12-15): nog‘ora/doira zarbi + karnayning ikki «bo‘kirishi» + surnay kuyi */
  karnay: (c) => karnaySurnay(c),
  pop: (c) => { tone(c, 520, 0, 0.08, 'sine', 0.2, 1400); },
  chapak: (c) => { for (let k = 0; k < 40; k++) drumHit(c, Math.random() * 2.2, false, 0.08 + Math.random() * 0.08); },
  peg: (c) => tone(c, 900 + Math.random() * 300, 0, 0.04, 'triangle', 0.06),
  coin: (c) => { tone(c, 988, 0, 0.08, 'square', 0.06); tone(c, 1319, 0.08, 0.25, 'square', 0.06); },
  dice: (c) => { [0, 0.07, 0.15, 0.26].forEach((t) => tone(c, 300 + Math.random() * 200, t, 0.05, 'triangle', 0.08)); },
  win: (c) => {
    [523, 659, 784, 1047].forEach((f, i) => tone(c, f, i * 0.13, 0.3, 'triangle', 0.16));
    tone(c, 1047, 0.55, 0.7, 'triangle', 0.14);
    tone(c, 1319, 0.55, 0.7, 'sine', 0.08);
  },
};

function playSound(name) {
  if (name === 'correct' || name === 'wrong') mascotReactListeners.forEach((f) => f(name === 'correct' ? 'happy' : 'sad'));
  if (!soundOn || !SOUNDS[name]) return;
  const now = Date.now();
  const gap = name === 'tick' || name === 'peg' ? 60 : 250;
  if (lastPlayed[name] && now - lastPlayed[name] < gap) return;
  const fb = name === 'correct' || name === 'wrong';
  if (fb && lastPlayed.__fb && now - lastPlayed.__fb < 400) return;
  lastPlayed[name] = now;
  if (fb) lastPlayed.__fb = now;
  try {
    const c = getAudioCtx(); if (!c) return;
    loadSamples(c);
    if (!playSample(c, name)) SOUNDS[name](c);
  } catch { /* ovozsiz davom etamiz */ }
}

/* Birinchi bosishda ovozlarni oldindan yuklab qo‘yamiz — birinchi ovoz ham haqiqiy chiqsin */
if (typeof window !== 'undefined') {
  const warm = () => { try { if (soundOn) { const c = getAudioCtx(); if (c) loadSamples(c); } } catch { /* */ } };
  window.addEventListener('pointerdown', warm, { once: true, capture: true });
  window.addEventListener('keydown', warm, { once: true, capture: true });
}

function setSoundOn(v) {
  soundOn = v;
  try { localStorage.setItem(SOUND_KEY, v ? 'on' : 'off'); } catch { /* */ }
  soundListeners.forEach((f) => f(v));
  if (v) playSound('correct');
}

function useSoundOn() {
  const [v, setV] = useState(true);
  useEffect(() => {
    setV(soundOn);
    soundListeners.add(setV);
    return () => soundListeners.delete(setV);
  }, []);
  return v;
}

/* ============================================================
   ALIFBO: amaldagi (O‘zbek) ↔ yangi (Özbek, O‘RQ–1184)
   ------------------------------------------------------------
   Kontent kodda amaldagi alifboda yoziladi. «Özbek» tanlansa, sahifadagi
   barcha matn ekranga chiqishda o‘giriladi: o‘→ö, g‘→ğ, sh→ş, ch→ç.
   Tutuq belgisi (’) o‘zgarmaydi, «s’h» kabi birikmalar ham saqlanadi.
   data-noconv="1" belgilangan joylar (imlo o‘yinlari) o‘girilmaydi.
   ============================================================ */
const ALPHABET_KEY = 'darsplay_alphabet_v1';
let alphabetMode = 'old';
try { alphabetMode = localStorage.getItem(ALPHABET_KEY) === 'new' ? 'new' : 'old'; } catch { /* server */ }
const alphabetListeners = new Set();
function setAlphabet(v) {
  alphabetMode = v === 'new' ? 'new' : 'old';
  try { localStorage.setItem(ALPHABET_KEY, alphabetMode); } catch { /* */ }
  alphabetListeners.forEach((f) => f(alphabetMode));
}
function useAlphabet() {
  const [v, setV] = useState('old');
  useEffect(() => {
    setV(alphabetMode);
    alphabetListeners.add(setV);
    return () => alphabetListeners.delete(setV);
  }, []);
  return v;
}
const OG_MAP = { O: 'Ö', o: 'ö', G: 'Ğ', g: 'ğ' };
// Chet tilidagi nomlar o‘girilmaydi (masalan «Chrome» — «Çrome» emas)
const ALPHA_KEEP = /\b(Chrome|Chromebook|Shift|Microsoft|PowerPoint|Push|Flash|Bluetooth|Dashboard|ChatGPT)\b/g;
/** Amaldagi lotin yozuvidan yangi alifboga. */
function toNewAlphabet(str) {
  if (!str || !/[OoGg][‘ʻ'`]|[SsCc][Hh]/.test(str)) return str;
  const kept = [];
  return str
    .replace(ALPHA_KEEP, (w) => { kept.push(w); return `\u0000${kept.length - 1}\u0000`; })
    .replace(/([OoGg])[‘ʻ'`]/g, (m, c) => OG_MAP[c])
    .replace(/S[Hh]/g, 'Ş').replace(/sh/g, 'ş')
    .replace(/C[Hh]/g, 'Ç').replace(/ch/g, 'ç')
    .replace(/\u0000(\d+)\u0000/g, (m, i) => kept[Number(i)]);
}

const ALPHA_SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CODE', 'PRE', 'NOSCRIPT']);
const ALPHA_ATTRS = ['placeholder', 'title', 'aria-label', 'data-tip'];
function alphaSkip(el) {
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    if (ALPHA_SKIP.has(e.tagName) || e.isContentEditable || e.dataset?.noconv) return true;
  }
  return false;
}

/** Butun sahifani tanlangan alifboda ko‘rsatadi (asl matnni saqlab, kerak bo‘lsa qaytaradi). */
function AlphabetConverter() {
  const mode = useAlphabet();
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const texts = new Map(); // node -> { orig, shown }
    const attrs = new Map(); // el -> { [attr]: { orig, shown } }
    let titleOrig = null;

    const convText = (n) => {
      if (!n.parentElement || alphaSkip(n.parentElement)) return;
      const rec = texts.get(n);
      const cur = n.nodeValue;
      const orig = rec && rec.shown === cur ? rec.orig : cur; // React yangilagan bo‘lsa — yangi asl matn
      const shown = toNewAlphabet(orig);
      texts.set(n, { orig, shown });
      if (shown !== cur) n.nodeValue = shown;
    };
    const convAttrs = (el) => {
      if (alphaSkip(el)) return;
      ALPHA_ATTRS.forEach((a) => {
        if (!el.hasAttribute(a)) return;
        const cur = el.getAttribute(a);
        const all = attrs.get(el) || {};
        const rec = all[a];
        const orig = rec && rec.shown === cur ? rec.orig : cur;
        const shown = toNewAlphabet(orig);
        all[a] = { orig, shown };
        attrs.set(el, all);
        if (shown !== cur) el.setAttribute(a, shown);
      });
    };
    const walk = (root) => {
      if (root.nodeType === 3) { convText(root); return; }
      if (root.nodeType !== 1 || ALPHA_SKIP.has(root.tagName)) return;
      convAttrs(root);
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n = tw.nextNode();
      while (n) {
        if (n.nodeType === 3) convText(n); else convAttrs(n);
        n = tw.nextNode();
      }
    };
    const convTitle = () => {
      const cur = document.title;
      if (titleOrig === null || toNewAlphabet(titleOrig) !== cur) titleOrig = cur;
      const shown = toNewAlphabet(titleOrig);
      if (shown !== cur) document.title = shown;
    };

    if (mode !== 'new') return undefined;
    walk(document.body);
    convTitle();
    const obs = new MutationObserver((list) => {
      list.forEach((m) => {
        if (m.type === 'characterData') convText(m.target);
        else if (m.type === 'attributes') convAttrs(m.target);
        else m.addedNodes.forEach(walk);
      });
    });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ALPHA_ATTRS });
    return () => {
      obs.disconnect();
      texts.forEach((rec, n) => { if (n.isConnected && n.nodeValue === rec.shown) n.nodeValue = rec.orig; });
      attrs.forEach((all, el) => Object.entries(all).forEach(([a, rec]) => { if (el.isConnected && el.getAttribute(a) === rec.shown) el.setAttribute(a, rec.orig); }));
      if (titleOrig !== null) document.title = titleOrig;
    };
  }, [mode]);
  return null;
}

/* ---------- Katta kursor (proyektor uchun) ---------- */
const BIGCURSOR_KEY = 'darsplay_bigcursor_v1';
let bigCursor = false;
try { bigCursor = localStorage.getItem(BIGCURSOR_KEY) === '1'; } catch { /* server */ }
const bigCursorListeners = new Set();
function setBigCursor(v) {
  bigCursor = !!v;
  try { localStorage.setItem(BIGCURSOR_KEY, bigCursor ? '1' : '0'); } catch { /* */ }
  bigCursorListeners.forEach((f) => f(bigCursor));
}
function useBigCursor() {
  const [v, setV] = useState(false);
  useEffect(() => {
    setV(bigCursor);
    bigCursorListeners.add(setV);
    return () => bigCursorListeners.delete(setV);
  }, []);
  return v;
}
function CursorPrefs() {
  const big = useBigCursor();
  useEffect(() => { document.documentElement.classList.toggle('dp-cursor-lg', big); }, [big]);
  return null;
}

/** «O‘zbek | Özbek» almashtirgichi. */
function AlphabetSwitch({ className = '', size = 'md' }) {
  const mode = useAlphabet();
  const btn = size === 'sm' ? 'px-2.5 text-sm' : 'px-3 text-[15px]';
  return (
    <div data-noconv="1" role="group" aria-label="Alifbo" className={`${/(^|\s)hidden(\s|$)/.test(className) ? '' : 'inline-flex '}h-11 items-center gap-0.5 rounded-xl border border-line bg-white p-1 ${className}`}>
      {[['old', 'O‘zbek', 'Amaldagi lotin alifbosi'], ['new', 'Özbek', 'Yangi alifbo (Ö, Ğ, Ş, Ç)']].map(([v, label, tip]) => (
        <button key={v} type="button" onClick={() => setAlphabet(v)} aria-pressed={mode === v} title={tip}
          className={`h-full rounded-lg ${btn} font-extrabold transition ${mode === v ? 'bg-ink text-white' : 'text-slate-600 hover:bg-amber-50 hover:text-ink'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

/** G‘alaba uchun rangli konfetti (faqat CSS). */
function Confetti({ count = 90 }) {
  const pieces = useMemo(
    () => Array.from({ length: count }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 0.9,
      dur: 2.4 + Math.random() * 2,
      color: WHEEL_COLORS[i % WHEEL_COLORS.length],
      w: 7 + Math.random() * 8,
      round: Math.random() < 0.3,
    })),
    [count]
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="dp-confetti absolute -top-6 block"
          style={{
            left: `${p.left}%`, width: p.w, height: p.round ? p.w : p.w * 0.45 + 4, background: p.color,
            borderRadius: p.round ? '9999px' : '2px', animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Milliy bezaklar: «Koshin va Ravoq» ---------- */

// 8 qirrali girih yulduzi ichida «play» belgisi — Dars play logotipi
function GirihMark({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="dpMarkG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3D60B0" /><stop offset="1" stopColor="#182A58" /></linearGradient>
      </defs>
      <g transform="translate(32 32)">
        <rect x="-21" y="-21" width="42" height="42" rx="6" fill="#DCAE4A" transform="rotate(45)" />
        <rect x="-21" y="-21" width="42" height="42" rx="6" fill="url(#dpMarkG)" />
        <rect x="-16.5" y="-16.5" width="33" height="33" rx="4" fill="none" stroke="#E8C673" strokeOpacity=".55" strokeWidth="1.2" transform="rotate(45)" />
        <path d="M-5 -9.5 L10 0 L-5 9.5 Z" fill="#FBF7EF" stroke="#FBF7EF" strokeWidth="3.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

// Bitta girih yulduzi (bezak uchun) — ingichka oltin chiziq bilan
function StarTile({ size = 56, color = '#DCAE4A', stroke = 'rgba(255,255,255,.55)', className = '', style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <g transform="translate(32 32)" strokeLinejoin="round">
        <rect x="-19" y="-19" width="38" height="38" rx="2" fill={color} transform="rotate(45)" />
        <rect x="-19" y="-19" width="38" height="38" rx="2" fill={color} />
        <rect x="-14" y="-14" width="28" height="28" fill="none" stroke={stroke} strokeWidth="1.2" transform="rotate(45)" />
        <rect x="-14" y="-14" width="28" height="28" fill="none" stroke={stroke} strokeWidth="1.2" />
        <circle r="6.5" fill="none" stroke={stroke} strokeWidth="1.2" />
      </g>
    </svg>
  );
}

// Suzani rozetkasi — 8 bargli gul (bezak va medalyon uchun)
function Rosette({ size = 120, color = '#DCAE4A', inner = '#2A9D8F', className = '', style, opacity = 1 }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={`pointer-events-none ${className}`} style={{ opacity, ...style }} aria-hidden="true">
      <g transform="translate(60 60)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle r="56" stroke={color} strokeWidth="1.2" strokeOpacity=".6" />
        <circle r="50" stroke={color} strokeWidth="1" strokeDasharray="2 5" strokeOpacity=".7" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 -12 C 10 -22, 10 -36, 0 -46 C -10 -36, -10 -22, 0 -12 Z" fill={color} fillOpacity=".18" stroke={color} strokeWidth="1.4" />
            <path d="M0 -18 L0 -38" stroke={color} strokeWidth="1" strokeOpacity=".8" />
            <circle cx="0" cy="-50" r="2" fill={color} />
          </g>
        ))}
        {petals.map((a) => <path key={'s' + a} transform={`rotate(${a + 22.5})`} d="M0 -14 L4 -24 L0 -30 L-4 -24 Z" fill={inner} fillOpacity=".55" />)}
        <circle r="11" fill={inner} fillOpacity=".25" stroke={color} strokeWidth="1.4" />
        <circle r="4" fill={color} />
      </g>
    </svg>
  );
}

// Ravoq (peshtoq) — mehrob shaklidagi bezak ramka; ichiga kontent qo‘yish mumkin
function Ravoq({ children, className = '', tone = 'light' }) {
  const c = tone === 'dark' ? 'rgba(232,198,115,.55)' : 'rgba(200,150,47,.55)';
  return (
    <div className={`relative ${className}`}>
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 296 V120 C 6 50, 120 8, 200 6 C 280 8, 394 50, 394 120 V296" fill="none" stroke={c} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M18 296 V124 C 18 62, 124 22, 200 20 C 276 22, 382 62, 382 124 V296" fill="none" stroke={c} strokeWidth="1" strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

// Islimiy ajratgich: chiziq — rozetka — chiziq
function KoshinDivider({ className = '', light = false }) {
  const c = light ? '#E8C673' : '#C8962F';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 md:w-24" style={{ background: `linear-gradient(to left, ${c}, transparent)` }} />
      <svg width="34" height="18" viewBox="0 0 34 18"><g fill="none" stroke={c} strokeWidth="1.4" strokeLinecap="round"><path d="M1 9 C 6 3, 11 3, 17 9 C 23 15, 28 15, 33 9" /><path d="M1 9 C 6 15, 11 15, 17 9 C 23 3, 28 3, 33 9" /></g><path d="M17 4.5 L21.5 9 L17 13.5 L12.5 9 Z" fill={c} /></svg>
      <span className="h-px w-16 md:w-24" style={{ background: `linear-gradient(to right, ${c}, transparent)` }} />
    </div>
  );
}

// Milliy bezak elementlari (avvalgi «qo‘lda chizilgan» belgilar o‘rnida):
// sparkle — 8 qirrali yulduz, burst — kichik rozetka, loop/spiral — islimiy novda, arrow — nafis strelka
function Doodle({ kind = 'sparkle', size = 40, color = '#C8962F', className = '', style }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    sparkle: <g transform="translate(32 32)"><rect {...common} x="-15" y="-15" width="30" height="30" transform="rotate(45)" /><rect {...common} x="-15" y="-15" width="30" height="30" /><circle r="4" fill={color} /></g>,
    arrow: <><path {...common} d="M8 40 C 20 24, 36 20, 54 26" /><path {...common} d="M46 19 L55 26 L46 33" /><circle cx="8" cy="40" r="2.5" fill={color} /></>,
    spiral: <g transform="translate(32 32)">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} {...common} transform={`rotate(${a})`} d="M0 -6 C 6 -12, 6 -20, 0 -26 C -6 -20, -6 -12, 0 -6 Z" />)}<circle r="3" fill={color} /></g>,
    pencil: <g transform="translate(32 32)"><path {...common} d="M0 -24 L6 -6 L24 0 L6 6 L0 24 L-6 6 L-24 0 L-6 -6 Z" /><circle r="4" fill={color} /></g>,
    burst: <g transform="translate(32 32)">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} {...common} transform={`rotate(${a})`} d="M0 -9 C 4 -14, 4 -20, 0 -25 C -4 -20, -4 -14, 0 -9" />)}<circle r="5" fill={color} /></g>,
    loop: <><path {...common} d="M4 40 C 16 40, 18 20, 30 20 C 40 20, 40 34, 32 34 C 26 34, 26 26, 32 26" /><path {...common} d="M30 20 C 40 12, 52 18, 60 30" /><path {...common} d="M48 18 C 50 12, 56 12, 58 16 C 54 18, 50 19, 48 18 Z" fill={color} fillOpacity=".25" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={`pointer-events-none ${className}`} style={style} aria-hidden="true">
      {paths[kind] || paths.sparkle}
    </svg>
  );
}

function Logo({ size = 44, showText = true, textClass = 'text-2xl' }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <GirihMark size={size} />
      {showText && (
        <span className={`${textClass} whitespace-nowrap font-black tracking-tight leading-none`}>
          <span className="text-ink">Dars</span>{' '}
          <span className="dp-hand text-[1.12em] text-amber-600">play</span>
        </span>
      )}
    </div>
  );
}

// Girih yulduzi shaklidagi yuklanish belgisi (oddiy aylanuvchi doira o‘rniga)
function GirihLoader({ size = 40, className = '' }) {
  return (
    <span role="status" aria-label="Yuklanmoqda" className={`inline-flex shrink-0 ${className}`}>
      <NonMuhri size={size} className="dp-non-spin" />
    </span>
  );
}

/* ---------- Milliy elementlar (2026-12-14) ---------- */

/** Non (chekich bilan bosilgan naqsh) — yuklanish belgisi va «Barakalla» muhri */
function NonMuhri({ size = 80, className = '', label = null }) {
  const ring = (r, n, rr) => Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2;
    return <circle key={`${r}-${k}`} cx={50 + r * Math.cos(a)} cy={50 + r * Math.sin(a)} r={rr} />;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden={label ? undefined : 'true'} role={label ? 'img' : undefined} aria-label={label || undefined}>
      <circle cx="50" cy="50" r="48" fill="#B8742F" />
      <circle cx="50" cy="50" r="44" fill="#D99A4E" />
      <circle cx="50" cy="50" r="31" fill="#EBC27F" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#B8742F" strokeWidth="1.5" strokeDasharray="2 3" />
      <g fill="#A8662A">{ring(25, 20, 1.3)}{ring(17, 14, 1.3)}{ring(39, 28, 1.1)}</g>
      <g fill="#B8742F" transform="translate(50 50)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx="0" cy="-7" rx="2.6" ry="6" transform={`rotate(${a})`} />)}
        <circle r="3.4" fill="#8E4F1E" />
      </g>
      <ellipse cx="38" cy="30" rx="14" ry="5" fill="#fff" opacity=".18" transform="rotate(-30 38 30)" />
    </svg>
  );
}

/** Kichik do‘ppi (Chust) — ustidan ko‘rinish, avatar va belgi sifatida */
function DoppiIcon({ size = 32, className = '' }) {
  const Q = 'M0 11 C-8 11 -10 1 -6 -5 C-3 -9 2 -11 4 -17 C8 -11 9 -1 6 5 C4 9 2 11 0 11Z';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="3" y="3" width="58" height="58" rx="16" fill="#1B2440" />
      <rect x="7" y="7" width="50" height="50" rx="13" fill="none" stroke="#E8C673" strokeWidth="1.5" strokeDasharray="3 3" />
      <g fill="#F4EEE2">
        {[45, 135, 225, 315].map((a) => <g key={a} transform={`translate(32 32) rotate(${a}) translate(0 -12) scale(.82)`}><path d={Q} /><circle cx="-1.5" cy="2" r="2.2" fill="#1B2440" /></g>)}
        <path d="M32 27 L37 32 L32 37 L27 32Z" fill="#E8C673" />
      </g>
    </svg>
  );
}

/** Karnay-surnay: g‘olib e’lon qilinganda chetlardan chiqib chalinadi (ovoz bilan) */
function KarnaySurnay({ play = true }) {
  const [on, setOn] = useState(true);
  useEffect(() => { if (play) playSound('karnay'); const t = setTimeout(() => setOn(false), 4200); return () => clearTimeout(t); }, [play]);
  const Karnay = ({ cls, style }) => (
    <svg viewBox="0 0 260 60" className={`absolute bottom-6 w-48 sm:w-64 ${cls}`} style={style} aria-hidden="true">
      <defs><linearGradient id="dp-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6D987" /><stop offset=".5" stopColor="#D9A93F" /><stop offset="1" stopColor="#A9761E" /></linearGradient></defs>
      <path d="M6 27 L196 24 Q226 6 254 2 L254 58 Q226 54 196 36 L6 33 Z" fill="url(#dp-brass)" stroke="#8E5F16" strokeWidth="1.5" />
      <rect x="2" y="25" width="10" height="10" rx="2" fill="#8E5F16" />
      {[60, 110, 160].map((x) => <rect key={x} x={x} y="23" width="5" height="14" rx="1.5" fill="#B3263E" />)}
      <ellipse cx="254" cy="30" rx="4" ry="28" fill="#A9761E" />
    </svg>
  );
  const notes = ['♪', '♫', '♪', '♬', '♫', '♪'];
  return (
    <div className={`pointer-events-none fixed inset-x-0 bottom-0 z-[55] h-64 overflow-hidden transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
      <Karnay cls="dp-karnay-l left-0" />
      <Karnay cls="dp-karnay-r right-0" />
      {notes.map((n, k) => (
        <span key={k} className="dp-note absolute bottom-24 text-3xl font-black text-amber-500"
          style={{ [k % 2 ? 'right' : 'left']: `${18 + (k >> 1) * 7}%`, '--nx': `${k % 2 ? -1 : 1}${20 + k * 6}px`, animationDelay: `${0.7 + k * 0.35}s` }}>{n}</span>
      ))}
    </div>
  );
}

/* Bayramlar: sana bo‘yicha avtomatik bezak. Sinash uchun: ?bayram=navruz | mustaqillik | ustozlar */
const HOLIDAYS = [
  { id: 'navruz', from: [3, 14], to: [3, 25], title: 'Navro‘z muborak!', text: 'Bahor bayrami — yangilanish va mehr bayrami. Sinfingizga baraka!', colors: ['#2E9E6E', '#E46B8A', '#F2C14E'], bg: 'from-firuza-600 via-firuza-500 to-amber-400', fall: ['#E46B8A', '#F6A6BB', '#FFFFFF', '#F2C14E'] },
  { id: 'mustaqillik', from: [8, 25], to: [9, 3], title: 'Mustaqillik kuni muborak!', text: 'Vatanimiz bayrami bilan tabriklaymiz! Bugungi dars — Vatan haqida bo‘lsin.', colors: ['#1E8FC8', '#FFFFFF', '#2E9E4A'], bg: 'from-sky-600 via-blue-600 to-firuza-600', fall: ['#1E8FC8', '#FFFFFF', '#2E9E4A', '#E8C673'] },
  { id: 'ustozlar', from: [9, 26], to: [10, 3], title: 'Ustozlar va murabbiylar kuni muborak!', text: 'Ustoz — otangdek ulug‘. Mehnatingiz uchun rahmat!', colors: ['#C8962F', '#B3263E', '#1D336C'], bg: 'from-amber-600 via-anor-500 to-blue-800', fall: ['#E8C673', '#DC7468', '#F4EEE2'] },
];
const HOLIDAY_HIDE_KEY = 'darsplay_holiday_hide_v1';
function currentHoliday(d = new Date()) {
  if (typeof window !== 'undefined') {
    try {
      const q = new URLSearchParams(window.location.search).get('bayram');
      if (q) sessionStorage.setItem('dp_bayram', q);
      const forced = q || sessionStorage.getItem('dp_bayram');
      if (forced) return HOLIDAYS.find((h) => h.id === forced) || null;
    } catch { /* */ }
  }
  const m = d.getMonth() + 1; const day = d.getDate();
  const v = m * 100 + day;
  return HOLIDAYS.find((h) => v >= h.from[0] * 100 + h.from[1] && v <= h.to[0] * 100 + h.to[1]) || null;
}
function useHoliday() {
  const [h, setH] = useState(null);
  useEffect(() => {
    const cur = currentHoliday();
    if (!cur) return;
    try { if (localStorage.getItem(HOLIDAY_HIDE_KEY) === `${cur.id}-${new Date().getFullYear()}`) return; } catch { /* */ }
    setH(cur);
  }, []);
  const hide = () => { try { localStorage.setItem(HOLIDAY_HIDE_KEY, `${h.id}-${new Date().getFullYear()}`); } catch { /* */ } setH(null); };
  return [h, hide];
}

function HolidayDeco({ id, size = 64, className = '' }) {
  if (id === 'navruz') return (
    <svg viewBox="0 0 80 80" width={size} height={size} className={className} aria-hidden="true">
      {[[22, '#E46B8A'], [40, '#D84A6E'], [58, '#E46B8A']].map(([x, c], k) => (
        <g key={x} className="dp-sway" style={{ animationDelay: `${k * 0.4}s` }}>
          <path d={`M${x} 76 C${x} 60 ${x - 2} 48 ${x} 36`} stroke="#2E7D4F" strokeWidth="3" fill="none" />
          <path d={`M${x} 60 C${x - 12} 54 ${x - 14} 46 ${x - 12} 40 C${x - 6} 46 ${x - 2} 52 ${x} 60Z`} fill="#3DA066" />
          <path d={`M${x - 8} 26 C${x - 8} 38 ${x + 8} 38 ${x + 8} 26 L${x + 5} 18 L${x + 2} 25 L${x} 15 L${x - 2} 25 L${x - 5} 18 Z`} fill={c} />
        </g>
      ))}
    </svg>
  );
  if (id === 'mustaqillik') return (
    <svg viewBox="0 0 80 80" width={size} height={size} className={className} aria-hidden="true">
      <g className="dp-sway">
        <rect x="12" y="10" width="3" height="66" rx="1.5" fill="#8E5F16" />
        <rect x="15" y="12" width="52" height="11" fill="#1E8FC8" />
        <rect x="15" y="23" width="52" height="2" fill="#C8302E" />
        <rect x="15" y="25" width="52" height="11" fill="#FFFFFF" />
        <rect x="15" y="36" width="52" height="2" fill="#C8302E" />
        <rect x="15" y="38" width="52" height="11" fill="#2E9E4A" />
      </g>
      <g fill="#F4EEE2" stroke="#C9B48A" strokeWidth="1"><circle cx="58" cy="64" r="7" /><circle cx="66" cy="60" r="6" /><circle cx="62" cy="54" r="6" /></g>
    </svg>
  );
  return (
    <svg viewBox="0 0 80 80" width={size} height={size} className={className} aria-hidden="true">
      <path d="M10 58 L40 50 L70 58 L70 66 L40 58 L10 66 Z" fill="#1D336C" />
      <path d="M14 56 L40 49 L40 56 L14 63Z" fill="#F4EEE2" /><path d="M66 56 L40 49 L40 56 L66 63Z" fill="#F8EDCF" />
      <g className="dp-sway">
        <path d="M40 48 C40 36 41 26 44 18" stroke="#2E7D4F" strokeWidth="2.5" fill="none" />
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="44" cy="11" rx="4" ry="7" fill="#DC4A5C" transform={`rotate(${a} 44 17)`} />)}
        <circle cx="44" cy="17" r="3.5" fill="#E8C673" />
      </g>
    </svg>
  );
}

/** Bayram tasmasi — bosh sahifa va landing tepasida, yopib qo‘yish mumkin */
function HolidayRibbon({ className = '' }) {
  const [h, hide] = useHoliday();
  if (!h) return null;
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-gradient-to-r ${h.bg} text-white shadow-[0_18px_36px_-24px_rgba(27,36,64,.7)] ${className}`}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 16 }, (_, k) => (
          <span key={k} className="dp-fall absolute top-0 block h-2.5 w-2 rounded-full"
            style={{ left: `${(k * 61) % 100}%`, background: h.fall[k % h.fall.length], '--fx': `${(k % 2 ? -1 : 1) * (10 + (k * 7) % 30)}px`, '--fd': `${5 + (k % 5)}s`, '--fdl': `${(k * 0.45) % 5}s` }} />
        ))}
      </div>
      <div className="relative flex items-center gap-4 px-5 py-4 md:px-7">
        <HolidayDeco id={h.id} size={64} className="shrink-0 drop-shadow" />
        <div className="min-w-0 flex-1">
          <div className="text-2xl font-black leading-tight md:text-3xl">{h.title}</div>
          <p className="mt-0.5 text-base font-semibold text-white/90">{h.text}</p>
        </div>
        <button type="button" onClick={hide} aria-label="Bayram tasmasini yopish" className="shrink-0 rounded-xl bg-white/15 p-2 ring-1 ring-white/30 hover:bg-white/25"><X size={20} /></button>
      </div>
    </div>
  );
}

/**
 * Interaktiv effektlar (butun ilova uchun bitta joyda):
 * - kartalar ustida sichqonchaga ergashuvchi yorug‘lik (--mx/--my);
 * - tugmani bosganda to‘lqin (ripple);
 * - .dp-reveal elementlari ekranga kirganda silliq ko‘tarilib chiqadi.
 */
function useInteractiveFx() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const root = document.documentElement;
    root.classList.add('dp-js');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let last = null;
    const onMove = (e) => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const el = last?.target?.closest?.('.dp-sticker-hover, .dp-btn, .dp-spot');
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${last.clientX - r.left}px`);
        el.style.setProperty('--my', `${last.clientY - r.top}px`);
      });
    };

    const onDown = (e) => {
      if (reduce) return;
      const el = e.target?.closest?.('.dp-btn, .dp-ripple');
      if (!el || el.disabled) return;
      const r = el.getBoundingClientRect();
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const wrap = document.createElement('span');
      wrap.className = 'dp-ripple-wrap';
      const ink = document.createElement('span');
      ink.className = 'dp-ripple-ink';
      const d = Math.max(r.width, r.height) * 2.2;
      ink.style.width = ink.style.height = `${d}px`;
      ink.style.left = `${e.clientX - r.left - d / 2}px`;
      ink.style.top = `${e.clientY - r.top - d / 2}px`;
      wrap.appendChild(ink);
      el.appendChild(wrap);
      setTimeout(() => wrap.remove(), 650);
    };

    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
      : null;
    const scan = () => document.querySelectorAll('.dp-reveal:not(.is-in):not([data-dp-obs])').forEach((el) => {
      el.setAttribute('data-dp-obs', '1');
      if (io && !reduce) io.observe(el); else el.classList.add('is-in');
    });
    scan();
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      mo.disconnect();
      if (io) io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

function BackButton({ onClick, label = 'Orqaga' }) {
  return (
    <button
      onClick={onClick}
      className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-lg font-extrabold text-ink hover:bg-amber-50"
    >
      <ArrowLeft size={24} /> {label}
    </button>
  );
}

function PageTitle({ title, subtitle, onBack, right, kicker }) {
  return (
    <div className="dp-banner dp-rise mb-8 rounded-[2rem] px-5 pb-7 pt-5 md:px-7 md:pb-8 md:pt-6">
      <Rosette size={210} color="#E8C673" inner="#7FCFC4" className="dp-spin-slow pointer-events-none absolute -right-16 -top-20 hidden sm:block" opacity={0.28} />
      <div className="relative flex flex-wrap items-center gap-4">
        {onBack && (
          <button type="button" onClick={onBack} className="dp-banner-btn text-lg"><ArrowLeft size={22} /> Orqaga</button>
        )}
        <div className="min-w-0 flex-1 basis-72">
          {kicker && <div className="mb-1 text-sm font-extrabold uppercase tracking-[0.18em] text-amber-300">{kicker}</div>}
          <h1 className="text-3xl font-black leading-tight tracking-tight md:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1.5 text-lg font-semibold text-blue-100 md:text-xl">{subtitle}</p>}
        </div>
        {right}
      </div>
    </div>
  );
}

function PrimaryButton({ children, onClick, disabled, className = '', icon: Icon = null }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`dp-btn inline-flex items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl md:text-2xl font-black text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 ${className}`}
    >
      {children}
      {Icon && <Icon size={28} />}
    </button>
  );
}

/* ============================================================
   DAVOMAT (2026-12-14): kim kelmagan — shu kun uchun, sinf bo‘yicha.
   Kelmaganlar baraban, kartalar, partalar va jamoalarga tushmaydi.
   Saqlanadi: localStorage `darsplay_attendance_v1` = { [classId]: { 'YYYY-MM-DD': [ism, ...] } } (120 kun)
   ============================================================ */
const ATTEND_KEY = 'darsplay_attendance_v1';
function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function readAttendance() {
  try { return JSON.parse(localStorage.getItem(ATTEND_KEY) || '{}') || {}; } catch { return {}; }
}
function loadAbsent(classId) {
  if (!classId) return [];
  const r = readAttendance()[classId];
  return (r && Array.isArray(r[dayKey()])) ? r[dayKey()] : [];
}
function saveAbsent(classId, names) {
  if (!classId) return;
  try {
    const all = readAttendance();
    const rec = { ...(all[classId] || {}), [dayKey()]: names };
    const cut = dayKey(new Date(Date.now() - 120 * 864e5));
    Object.keys(rec).forEach((k) => { if (k < cut) delete rec[k]; });
    all[classId] = rec;
    localStorage.setItem(ATTEND_KEY, JSON.stringify(all));
  } catch { /* xotira to‘lgan yoki taqiqlangan */ }
}

function AttendanceModal({ classInfo, students, absent, onSave, onClose }) {
  const [off, setOff] = useState(() => new Set(absent));
  const toggle = (n) => setOff((s0) => { const s1 = new Set(s0); if (s1.has(n)) s1.delete(n); else s1.add(n); return s1; });
  const here = students.length - off.size;
  const d = new Date();
  return (
    <Modal wide onClose={onClose}>
      <div className="flex flex-wrap items-end justify-between gap-3 pr-10">
        <div>
          <div className="text-sm font-black uppercase tracking-widest text-firuza-600">Davomat • {d.getDate()}-{UZ_MONTHS[d.getMonth()]}</div>
          <h2 className="mt-1 text-3xl font-black text-ink">{classInfo} sinf: kim kelmadi?</h2>
          <p className="mt-1 text-base font-semibold text-slate-500">Kelmagan o‘quvchini bosing. U bugun baraban, kartalar, partalar va jamoalarga tushmaydi.</p>
        </div>
        <div className="flex gap-2">
          <span className="rounded-2xl bg-firuza-50 px-4 py-2 text-center ring-1 ring-firuza-300"><b className="block text-3xl font-black leading-none text-firuza-700">{here}</b><span className="text-xs font-black text-firuza-700">keldi</span></span>
          <span className="rounded-2xl bg-anor-100 px-4 py-2 text-center ring-1 ring-anor-400/40"><b className="block text-3xl font-black leading-none text-anor-600">{off.size}</b><span className="text-xs font-black text-anor-600">yo‘q</span></span>
        </div>
      </div>
      <div className="mt-5 grid max-h-[55vh] grid-cols-2 gap-2 overflow-y-auto p-1 sm:grid-cols-3 lg:grid-cols-4">
        {students.map((n, i) => {
          const no = off.has(n);
          return (
            <button key={n + i} type="button" onClick={() => toggle(n)} aria-pressed={no}
              className={`flex items-center gap-2.5 rounded-2xl px-3 py-3 text-left text-base font-black ring-1 transition active:scale-[.98] ${no ? 'bg-anor-100 text-anor-600 ring-anor-400/50' : 'bg-white text-ink ring-line hover:bg-firuza-50 hover:ring-firuza-300'}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm ${no ? 'bg-anor-500 text-white' : 'bg-firuza-500 text-white'}`}>{no ? <X size={16} /> : <Check size={16} />}</span>
              <span className={`min-w-0 flex-1 truncate ${no ? 'line-through decoration-2' : ''}`}>{n}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={() => setOff(new Set())} className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-lg font-black text-firuza-700 hover:bg-firuza-50"><UserCheck size={20} /> Hamma keldi</button>
        <button type="button" onClick={() => { onSave(students.filter((n) => off.has(n))); onClose(); }} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-lg font-black text-ink hover:bg-amber-300"><Save size={20} /> Saqlash</button>
      </div>
    </Modal>
  );
}

/** Kichik davomat tugmasi — sarlavha va sozlama ekranlarida */
function AttendanceButton({ absentCount, total, onClick, tone = 'light' }) {
  return (
    <button type="button" onClick={onClick}
      className={`dp-btn inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-lg font-black ${tone === 'light' ? 'bg-white text-ink hover:bg-firuza-50' : 'bg-firuza-500 text-white hover:bg-firuza-600'}`}>
      <UserCheck size={22} className={tone === 'light' ? 'text-firuza-600' : ''} /> Davomat
      <span className={`rounded-full px-2 py-0.5 text-sm font-black ${absentCount ? 'bg-anor-500 text-white' : tone === 'light' ? 'bg-firuza-100 text-firuza-700' : 'bg-white/20 text-white'}`}>
        {absentCount ? `${absentCount} yo‘q` : `${total}/${total}`}
      </span>
    </button>
  );
}

function Modal({ children, onClose, wide = false }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/55 p-4 backdrop-blur-sm">
      <div className={`dp-pop dp-sticker relative max-h-[94vh] w-full overflow-y-auto rounded-3xl bg-white p-6 md:p-8 ${wide ? 'max-w-6xl' : 'max-w-2xl'}`}>
        <div className="dp-atlas-thin absolute inset-x-0 top-0 rounded-t-[1.3rem]" aria-hidden="true" />
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Yopish"
            className="absolute right-4 top-5 z-10 rounded-full border border-line bg-white p-1.5 text-ink transition hover:rotate-90 hover:bg-anor-100"
          >
            <X size={28} />
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

/* ============================================================
   SINF MASKOTI — «Bek» bo‘ri. Har sinfning o‘z bo‘risi bor.
   O‘yindagi to‘g‘ri javoblar, tinch o‘tirish va ustoz rag‘bati
   yulduz beradi; yulduzlar bilan bo‘ri bolasi Afsonaviy Ko‘kbo‘rigacha o‘sadi
   va milliy kiyim-kechaklar ochiladi (tumor, do‘ppi, belbog‘, chopon, dutor, salla).
   ============================================================ */
const MASCOT_KEY = 'darsplay_mascot_v2';
const MASCOT_DEFAULT_NAME = 'Bek';
try { localStorage.removeItem('darsplay_mascot_v1'); localStorage.removeItem('darsplay_mascot_pending_v1'); } catch { /* server */ }
const MASCOT_STAGES = [
  { n: 'Bo‘ri bolasi', at: 0, hint: 'Hali ko‘zini ochmagan, shirin uyquda… Yulduz yig‘ib uyg‘oting!' },
  { n: 'Bo‘richa', at: 10, hint: 'Ko‘zini ochdi! Bo‘ynida birinchi tumor.' },
  { n: 'Sho‘x bo‘richa', at: 30, hint: 'Do‘ppi kiyib, sinf bo‘ylab yugurmoqda.' },
  { n: 'Yosh bo‘ri', at: 60, hint: 'Belini bog‘ladi — endi jiddiy ishga tayyor.' },
  { n: 'Chaqqon bo‘ri', at: 100, hint: 'Chopon kiydi — to‘yga ham, bellashuvga ham shay.' },
  { n: 'Dovyurak bo‘ri', at: 160, hint: 'Qo‘lida dutor — g‘alaba kuyini chalmoqda.' },
  { n: 'Bek bo‘ri', at: 250, hint: 'Bek sallasini kiydi — sinfning haqiqiy begi!' },
  { n: 'Afsonaviy Ko‘kbo‘ri', at: 400, hint: 'Turkiy afsonalardagi Ko‘kbo‘riga aylandi! Eng yuqori daraja.' },
];
const MASCOT_ITEMS = [
  { id: 'tumor', n: 'Tumor', at: 10 },
  { id: 'doppi', n: 'Chust do‘ppisi', at: 30 },
  { id: 'belbog', n: 'Belbog‘', at: 60 },
  { id: 'chopon', n: 'Atlas chopon', at: 100 },
  { id: 'dutor', n: 'Dutor', at: 160 },
  { id: 'salla', n: 'Bek sallasi', at: 250 },
  { id: 'aura', n: 'Ko‘kbo‘ri nuri', at: 400 },
];
/* Maskot turlari (2026-12): 10 ta milliy kiyimdagi hayvon + bo‘ri. Rasmlar public/mascots/ da.
   Bo‘ri rasmi qo‘shilmaguncha bo‘ri SVG ko‘rinishda chiziladi (img: null). */
const MASCOT_KINDS = {
  bori: { name: 'Bo‘ri', def: 'Bek', img: null, sub: 'Ko‘kbo‘ri avlodi' },
  qoplon: { name: 'Qor qoploni', def: 'Qoplon', img: '/mascots/qoplon.webp', sub: 'Bilimga chanqoq sayyoh' },
  burgut: { name: 'Burgut', def: 'Burgut', img: '/mascots/burgut.webp', sub: 'Qalam ustasi, uzoqni ko‘radi' },
  alabay: { name: 'Alabay', def: 'Alabay', img: '/mascots/alabay.webp', sub: 'Sadoqatli izquvar' },
  bugu: { name: 'Buxoro bug‘usi', def: 'Bug‘u', img: '/mascots/bugu.webp', sub: 'Tarix va bitiklar sohibi' },
  jayron: { name: 'Jayron', def: 'Jayron', img: '/mascots/jayron.webp', sub: 'Chaqqon va ziyrak' },
  lochin: { name: 'Lochin', def: 'Lochin', img: '/mascots/lochin.webp', sub: 'Kashfiyotchi va ixtirochi' },
  silovsin: { name: 'Silovsin', def: 'Silovsin', img: '/mascots/silovsin.webp', sub: 'Sport va g‘alaba ishqibozi' },
  ayiq: { name: 'Ayiq', def: 'Ayiq', img: '/mascots/ayiq.webp', sub: 'Mehnatkash va kuchli' },
  tulki: { name: 'Tulki', def: 'Tulki', img: '/mascots/tulki.webp', sub: 'Topqir va zukko' },
  boyqush: { name: 'Boyqush', def: 'Boyqush', img: '/mascots/boyqush.webp', sub: 'Donishmand kitobxon' },
};
const MASCOT_KIND_IDS = Object.keys(MASCOT_KINDS);
const mascotKind = (k) => MASCOT_KINDS[k] || MASCOT_KINDS.bori;
/** Bo‘ridan boshqa maskotlar uchun umumiy daraja nomlari */
const MASCOT_STAGES_GEN = [
  { n: 'Uyquda', hint: 'Hali shirin uyquda… Yulduz yig‘ib uyg‘oting!' },
  { n: 'Uyg‘ondi', hint: 'Ko‘zini ochdi! Bo‘ynida birinchi omad tumori.' },
  { n: 'Sho‘x', hint: 'Ko‘ksida oltin «Bilimdon» nishoni porlayapti.' },
  { n: 'Chaqqon', hint: 'Kitobxon ko‘zoynagini taqdi — endi har harfni ko‘radi.' },
  { n: 'Bilimdon', hint: 'Yelkasiga ipak atlas plash yopdi.' },
  { n: 'Dovyurak', hint: 'A’lochi medalini oldi — sinfning faxri!' },
  { n: 'Sinf begi', hint: 'Oltin toj kiydi — sinfning haqiqiy begi!' },
  { n: 'Afsonaviy', hint: 'Atrofida yulduzli nur — afsonaviy qahramon! Eng yuqori daraja.' },
];
const mascotStageInfo = (m, st) => (m?.kind && m.kind !== 'bori' ? { ...MASCOT_STAGES[st], ...MASCOT_STAGES_GEN[st] } : MASCOT_STAGES[st]);
const mascotIsImg = (m) => !!mascotKind(m?.kind).img;

const MASCOT_COLORS = {
  kulrang: { name: 'Kulrang', body: '#8A94A6', dark: '#5E6778', light: '#EEF1F6' },
  kokbori: { name: 'Ko‘kbo‘ri', body: '#5B7FB8', dark: '#3B5A8F', light: '#DFE8F7' },
  qongir: { name: 'Qo‘ng‘ir', body: '#A4774E', dark: '#7A5434', light: '#F4E6D3' },
  qor: { name: 'Qorbo‘ri', body: '#D5DCE6', dark: '#9BA6B7', light: '#FFFFFF' },
  tun: { name: 'Tun', body: '#454C61', dark: '#2A3042', light: '#C3CAD9' },
};
const mascotUnlocked = (xp, kind = 'bori') => (MASCOT_KINDS[kind]?.img ? MASCOT_ITEMS_IMG : MASCOT_ITEMS).filter((it) => xp >= it.at).map((it) => it.id);
const mascotWorn = (m) => { const un = mascotUnlocked(m.xp, m.kind); return Array.isArray(m.wear) ? m.wear.filter((w) => un.includes(w)) : un; };
let mascotDb = {};
try { mascotDb = JSON.parse(localStorage.getItem(MASCOT_KEY) || '{}') || {}; } catch { /* server */ }
const mascotListeners = new Set();
const mascotEventListeners = new Set();
/** O‘yindagi to‘g‘ri/xato javobga Bekning munosabati (playSound orqali keladi). */
const mascotReactListeners = new Set();
let mascotActiveClass = null;
function setMascotActiveClass(id) { mascotActiveClass = id || null; }
function mascotOf(id) {
  return { name: MASCOT_DEFAULT_NAME, color: 'kulrang', kind: 'bori', xp: 0, log: [], wear: null, ...(mascotDb[id] || {}) };
}
function mascotStage(xp) {
  let k = 0;
  MASCOT_STAGES.forEach((s, i) => { if (xp >= s.at) k = i; });
  return k;
}
function mascotSave(id, m) {
  mascotDb = { ...mascotDb, [id]: m };
  try { localStorage.setItem(MASCOT_KEY, JSON.stringify(mascotDb)); } catch { /* */ }
  mascotListeners.forEach((f) => f());
}

/* ---- Supabase bilan sinxronlash (REMOTE rejimda) ----
   Lokal nusxa darhol yangilanadi (ekran kutmaydi), keyin bazaga yoziladi.
   Internet uzilsa, qo‘shilgan yulduzlar navbatda turadi va keyingi safar yuboriladi. */
const MASCOT_PENDING_KEY = 'darsplay_mascot_pending_v2';
let mascotRemoteOn = false;
const mapMascotRow = (r) => ({ name: r.name, color: r.color, kind: MASCOT_KINDS[r.kind] ? r.kind : 'bori', xp: r.xp, log: Array.isArray(r.log) ? r.log : [], wear: Array.isArray(r.wear) ? r.wear : null });
function mascotPending(list) {
  if (list) { try { localStorage.setItem(MASCOT_PENDING_KEY, JSON.stringify(list.slice(-200))); } catch { /* */ } return list; }
  try { return JSON.parse(localStorage.getItem(MASCOT_PENDING_KEY) || '[]') || []; } catch { return []; }
}
async function mascotRpcAdd(id, n, reason) {
  const { data, error } = await supabase.rpc('mascot_add', { p_class: id, p_n: n, p_reason: reason || '' });
  if (error) throw error;
  return data;
}
async function mascotFlush() {
  const list = mascotPending();
  if (!list.length) return;
  const left = [];
  for (const it of list) {
    try { await mascotRpcAdd(it.id, it.n, it.r); } catch { left.push(it); }
  }
  mascotPending(left);
}
/** Kirgandan keyin: bazadagi maskotlarni yuklaydi, faqat shu kompyuterda bo‘lganlarini bazaga ko‘chiradi. */
async function mascotRemoteSync(classIds = []) {
  if (!REMOTE) return;
  mascotRemoteOn = true;
  try {
    await mascotFlush();
    const { data, error } = await supabase.from('class_mascots').select('*');
    if (error) throw error;
    const have = new Set((data || []).map((r) => r.class_id));
    const local = mascotDb;
    const next = { ...local };
    (data || []).forEach((r) => { next[r.class_id] = mapMascotRow(r); });
    for (const id of classIds) {
      const m = local[id];
      if (!have.has(id) && m && (m.xp > 0 || (m.name && m.name !== MASCOT_DEFAULT_NAME) || (m.color && m.color !== 'kulrang'))) {
        const row = { class_id: id, name: (m.name || MASCOT_DEFAULT_NAME).slice(0, 18), color: MASCOT_COLORS[m.color] ? m.color : 'kulrang', kind: MASCOT_KINDS[m.kind] ? m.kind : 'bori', xp: Math.max(0, m.xp | 0), log: (m.log || []).slice(0, 30), wear: Array.isArray(m.wear) ? m.wear : null };
        const { error: e2 } = await supabase.from('class_mascots').upsert(row, { onConflict: 'class_id', ignoreDuplicates: true });
        if (!e2) next[id] = mapMascotRow(row);
      }
    }
    mascotDb = next;
    try { localStorage.setItem(MASCOT_KEY, JSON.stringify(mascotDb)); } catch { /* */ }
    mascotListeners.forEach((f) => f());
  } catch (e) { console.warn('Maskot sinxronlash:', errText(e)); }
}
/** Bitta sinf maskotini bazadan yangilash (sahna ochilganda — boshqa o‘qituvchi qo‘shgan yulduzlar ham ko‘rinsin). */
async function mascotRefresh(id) {
  if (!REMOTE || !mascotRemoteOn || !id) return;
  try {
    await mascotFlush();
    const { data, error } = await supabase.from('class_mascots').select('*').eq('class_id', id).maybeSingle();
    if (!error && data) mascotSave(id, mapMascotRow(data));
  } catch { /* oflayn */ }
}

function mascotUpdate(id, patch) {
  if (!id) return;
  const m = { ...mascotOf(id), ...patch };
  mascotSave(id, m);
  if (REMOTE && mascotRemoteOn) {
    (async () => {
      try {
        const { data, error } = await supabase.from('class_mascots').update({ name: m.name, color: m.color, kind: m.kind || 'bori', wear: Array.isArray(m.wear) ? m.wear : null, updated_at: new Date().toISOString() }).eq('class_id', id).select('class_id');
        if (error) throw error;
        if (!data?.length) await supabase.from('class_mascots').insert({ class_id: id, name: m.name, color: m.color, kind: m.kind || 'bori', wear: Array.isArray(m.wear) ? m.wear : null });
      } catch (e) { console.warn('Maskot saqlash:', errText(e)); }
    })();
  }
}
/** Sinf maskotiga yulduz qo‘shadi. */
function mascotAdd(id, n, reason, label) {
  if (!id || !n) return;
  const m = mascotOf(id);
  const before = mascotStage(m.xp);
  const xp = Math.max(0, m.xp + n);
  const log = [{ n, r: reason, t: Date.now() }, ...(m.log || [])].slice(0, 30);
  mascotSave(id, { ...m, xp, log });
  if (REMOTE && mascotRemoteOn) {
    mascotRpcAdd(id, n, reason)
      .then((row) => { if (row) mascotSave(id, mapMascotRow(row)); })
      .catch(() => { mascotPending([...mascotPending(), { id, n, r: reason }]); });
  }
  const after = mascotStage(xp);
  const newItems = mascotItemsFor(m.kind).filter((it) => m.xp < it.at && xp >= it.at);
  mascotEventListeners.forEach((f) => f({ id, n, reason, label, name: m.name, color: m.color, kind: m.kind, xp, wear: mascotWorn({ ...m, xp }), newItems, stage: after, levelUp: after > before }));
}
function useMascot(id) {
  const [, set] = useState(0);
  useEffect(() => { const f = () => set((x) => x + 1); mascotListeners.add(f); return () => mascotListeners.delete(f); }, []);
  return mascotOf(id);
}

/** «Bek» bo‘ri rasmi (o‘zimiz chizgan SVG). wear — kiyilgan buyumlar ro‘yxati. */
function MascotArt({ stage = 0, color = 'kulrang', mood = 'idle', wear = [], size = 200, className = '', style, kind = 'bori' }) {
  const K = mascotKind(kind);
  if (K.img) return <MascotImg K={K} kindId={kind} stage={stage} mood={mood} size={size} className={className} style={style} wear={wear} />;
  const c = MASCOT_COLORS[color] || MASCOT_COLORS.kulrang;
  const w = new Set(wear);
  const happy = mood === 'happy';
  const sad = mood === 'sad';
  const sleep = stage === 0 && !happy && !sad;
  const sc = [0.64, 0.72, 0.8, 0.87, 0.93, 1, 1, 1][stage] ?? 1;
  const uid = `w${stage}${color}`;
  const tailBig = stage >= 4;

  const eyes = sleep ? (
    <g stroke="#1B2440" strokeWidth="4" strokeLinecap="round" fill="none"><path d="M79 85 q7 6 14 0" /><path d="M107 85 q7 6 14 0" /></g>
  ) : happy ? (
    <g stroke="#1B2440" strokeWidth="5" strokeLinecap="round" fill="none"><path d="M79 87 q7 -9 14 0" /><path d="M107 87 q7 -9 14 0" /></g>
  ) : sad ? (
    <g>
      <circle cx="86" cy="86" r="5.5" fill="#1B2440" /><circle cx="114" cy="86" r="5.5" fill="#1B2440" />
      <circle cx="87.5" cy="84" r="1.6" fill="#fff" /><circle cx="115.5" cy="84" r="1.6" fill="#fff" />
      <path d="M78 74 L94 78 M122 74 L106 78" stroke="#1B2440" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M120 92 q3 6 0 9 q-3 -3 0 -9 Z" fill="#7FB2FF" />
    </g>
  ) : (
    <g className="dp-mblink" style={{ transformOrigin: '100px 84px' }}>
      <circle cx="86" cy="84" r="7.5" fill="#E9A23B" /><circle cx="114" cy="84" r="7.5" fill="#E9A23B" />
      <circle cx="86" cy="84" r="5" fill="#1B2440" /><circle cx="114" cy="84" r="5" fill="#1B2440" />
      <circle cx="88.2" cy="81.5" r="2" fill="#fff" /><circle cx="116.2" cy="81.5" r="2" fill="#fff" />
    </g>
  );

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={{ overflow: 'visible', ...style }} aria-hidden="true">
      <defs>
        <pattern id={`${uid}ikat`} width="16" height="24" patternUnits="userSpaceOnUse">
          <rect width="16" height="24" fill="#1E4E9C" />
          <path d="M0 0 L4 6 L0 12 L4 18 L0 24 L8 24 L12 18 L8 12 L12 6 L8 0 Z" fill="#E2463F" />
          <path d="M8 0 L12 6 L8 12 L12 18 L8 24 L16 24 L16 0 Z" fill="#F2C14E" />
          <path d="M3 4 L5 6 L3 8 Z M11 16 L13 18 L11 20 Z" fill="#fff" opacity=".8" />
        </pattern>
        <radialGradient id={`${uid}aura`}><stop offset="0" stopColor="#7FB2FF" stopOpacity=".85" /><stop offset="1" stopColor="#7FB2FF" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${uid}gold`}><stop offset="0" stopColor="#F7D774" stopOpacity=".8" /><stop offset="1" stopColor="#F7D774" stopOpacity="0" /></radialGradient>
      </defs>

      {/* orqa nur: Bek — oltin, Ko‘kbo‘ri — ko‘k nur, oy va yulduzlar */}
      {stage >= 6 && !w.has('aura') && <circle cx="100" cy="112" r="92" fill={`url(#${uid}gold)`} />}
      {w.has('aura') && (
        <g>
          <circle cx="100" cy="108" r="98" fill={`url(#${uid}aura)`} />
          <path d="M150 22 a22 22 0 1 0 18 34 a17 17 0 1 1 -18 -34 Z" fill="#F7D774" opacity=".9" />
          <g className="dp-spin-slow" style={{ transformOrigin: '100px 110px', animationDuration: '20s' }}>
            {Array.from({ length: 8 }, (_, k) => {
              const a = (k / 8) * Math.PI * 2;
              return <path key={k} transform={`translate(${100 + Math.cos(a) * 94} ${112 + Math.sin(a) * 40})`} d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#DCEBFF" />;
            })}
          </g>
        </g>
      )}

      <ellipse cx="100" cy="190" rx={60 * sc} ry="7" fill="rgba(0,0,0,.18)" />
      <g transform={`translate(${100 - 100 * sc} ${190 - 190 * sc}) scale(${sc})`}>
        <g className={happy ? 'dp-mjump' : sad ? 'dp-mshake' : sleep ? '' : 'dp-mbob'} style={{ transformOrigin: '100px 190px' }}>
          {/* dum */}
          <g className={happy ? 'dp-mwag' : ''} style={{ transformOrigin: '136px 172px' }}>
            <path d={tailBig ? 'M132 178 C176 182, 196 136, 174 98 C170 124, 158 144, 130 150 Z' : 'M132 178 C166 180, 182 146, 166 116 C160 136, 150 148, 130 152 Z'} fill={c.body} stroke={c.dark} strokeWidth="2" />
            <path d={tailBig ? 'M174 98 C186 120, 182 140, 170 152 C172 134, 170 116, 174 98 Z' : 'M166 116 C176 132, 174 146, 164 156 C166 142, 165 128, 166 116 Z'} fill={c.light} />
          </g>
          {/* tana */}
          <path d="M60 186 C50 158, 62 122, 100 118 C138 122, 150 158, 140 186 Z" fill={c.body} stroke={c.dark} strokeWidth="2" />
          <path d="M78 142 L86 133 L93 142 L100 131 L107 142 L114 133 L122 142 C127 160 127 176 125 186 L75 186 C73 176 73 160 78 142 Z" fill={c.light} />
          {/* chopon (atlas) */}
          {w.has('chopon') && (
            <g>
              <path d="M58 186 C48 158, 60 122, 94 118 L88 186 Z" fill={`url(#${uid}ikat)`} stroke="#B98222" strokeWidth="2.5" />
              <path d="M142 186 C152 158, 140 122, 106 118 L112 186 Z" fill={`url(#${uid}ikat)`} stroke="#B98222" strokeWidth="2.5" />
              <path d="M94 118 L88 186 M106 118 L112 186" stroke="#F2C14E" strokeWidth="4" />
            </g>
          )}
          {/* belbog‘ */}
          {w.has('belbog') && (
            <g>
              <path d="M57 156 Q100 168 143 156 L144 168 Q100 180 56 168 Z" fill="#C8302A" />
              <path d="M57 162 Q100 174 143 162" stroke="#F2C14E" strokeWidth="2" strokeDasharray="5 4" fill="none" />
              <path d="M112 168 l-4 20 l7 -3 l3 4 l2 -21 Z" fill="#C8302A" />
              <path d="M120 167 l6 18 l5 -5 l4 2 l-6 -17 Z" fill="#A9241F" />
            </g>
          )}
          {/* oyoqlar */}
          <g fill={c.light} stroke={c.dark} strokeWidth="2">
            <ellipse cx="84" cy="184" rx="13" ry="8" /><ellipse cx="116" cy="184" rx="13" ry="8" />
          </g>
          <g stroke={c.dark} strokeWidth="1.6" strokeLinecap="round"><path d="M80 182 v5 M86 182 v5 M112 182 v5 M118 182 v5" /></g>
          {/* tumor */}
          {w.has('tumor') && (
            <g>
              <path d="M76 120 Q100 136 124 120" stroke="#7A4A22" strokeWidth="2.5" fill="none" />
              <path d="M92 128 L108 128 L100 144 Z" fill="#C8302A" stroke="#F2C14E" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="100" cy="134" r="2.6" fill="#F2C14E" />
            </g>
          )}
          {/* quloqlar */}
          <path d="M64 70 L66 26 L92 52 Z" fill={c.body} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
          <path d="M136 70 L134 26 L108 52 Z" fill={c.body} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
          <path d="M70 62 L70 38 L85 53 Z" fill="#F4B7B0" />
          <path d="M130 62 L130 38 L115 53 Z" fill="#F4B7B0" />
          {/* bosh */}
          <path d="M58 88 C56 60, 76 44, 100 44 C124 44, 144 60, 142 88 L152 98 L139 100 L144 111 L128 108 C120 118, 80 118, 72 108 L56 111 L61 100 L48 98 Z" fill={c.body} stroke={c.dark} strokeWidth="2" strokeLinejoin="round" />
          <path d="M74 88 C74 72, 92 68, 100 78 C108 68, 126 72, 126 88 C126 104, 112 113, 100 113 C88 113, 74 104, 74 88 Z" fill={c.light} />
          <path d="M100 50 L106 62 L100 74 L94 62 Z" fill={c.dark} opacity=".8" />
          {eyes}
          <ellipse cx="100" cy="101" rx="14" ry="10" fill="#FFF8EE" />
          <path d="M93 96 Q100 93 107 96 Q104 102 100 103 Q96 102 93 96 Z" fill="#1B2440" />
          {sad ? (
            <path d="M92 110 Q100 103 108 110" stroke="#1B2440" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          ) : happy || stage === 0 ? (
            <path d="M93 105 Q100 113 107 105 Q100 108 93 105 Z" fill="#E2665F" stroke="#1B2440" strokeWidth="1.5" />
          ) : (
            <path d="M100 103 v3 M100 106 q-5 4 -9 1 M100 106 q5 4 9 1" stroke="#1B2440" strokeWidth="2" strokeLinecap="round" fill="none" />
          )}
          <g fill="#F28B82" opacity=".5"><ellipse cx="74" cy="100" rx="6" ry="3.5" /><ellipse cx="126" cy="100" rx="6" ry="3.5" /></g>
          {/* do‘ppi yoki salla */}
          {w.has('salla') ? (
            <g transform="translate(100 50)">
              <path d="M0 -8 C 6 -22, 20 -30, 28 -40 C 22 -26, 12 -16, 4 -6 Z" fill="#F2C14E" stroke="#B98222" strokeWidth="1.5" />
              <path d="M-36 10 C -38 -14, -18 -22, 0 -22 C 18 -22, 38 -14, 36 10 Q 0 20 -36 10 Z" fill="#FBF7EF" stroke="#D8CBB2" strokeWidth="2" />
              <path d="M-30 -4 Q 0 -14 30 -4 M-34 4 Q 0 -6 34 4" stroke="#D8CBB2" strokeWidth="2" fill="none" />
              <path d="M-36 10 Q 0 20 36 10 L 35 4 Q 0 14 -35 4 Z" fill="#F2C14E" />
              <circle cx="0" cy="-6" r="5" fill="#C8302A" stroke="#F2C14E" strokeWidth="2" />
            </g>
          ) : w.has('doppi') && (
            <g transform="translate(100 52)">
              <path d="M-25 10 L-21 -10 Q0 -17 21 -10 L25 10 Q0 15 -25 10 Z" fill="#1B2440" />
              <path d="M-25 10 Q0 15 25 10" stroke="#F4EEE2" strokeWidth="2" fill="none" />
              {[-12, 0, 12].map((x) => <path key={x} d={`M${x} -6 c 4 2 4 8 0 10 c -2 -2 -4 -6 0 -10 Z`} fill="#F4EEE2" />)}
            </g>
          )}
          {/* dutor */}
          {w.has('dutor') && (
            <g transform="translate(146 166) rotate(26)">
              <rect x="-2.5" y="-92" width="5" height="80" rx="2" fill="#8B5A2B" />
              {[-84, -70, -56, -42, -28].map((y) => <rect key={y} x="-3.5" y={y} width="7" height="1.6" fill="#F2C14E" />)}
              <rect x="-4" y="-102" width="8" height="12" rx="2" fill="#6B4220" />
              <circle cx="-6" cy="-98" r="2.2" fill="#F2C14E" /><circle cx="6" cy="-96" r="2.2" fill="#F2C14E" />
              <ellipse cx="0" cy="0" rx="14" ry="18" fill="#C27C3A" stroke="#7A4A22" strokeWidth="2" />
              <ellipse cx="0" cy="2" rx="8" ry="11" fill="#A6652B" />
              <path d="M-1 -92 V12 M1 -92 V12" stroke="#FBF7EF" strokeWidth=".8" />
            </g>
          )}
          {sleep && (
            <g fill="#9FB3D9" fontWeight="900" fontFamily="system-ui">
              <text x="136" y="50" fontSize="18" className="dp-zzz">z</text>
              <text x="150" y="34" fontSize="24" className="dp-zzz" style={{ animationDelay: '.6s' }}>z</text>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
}

/** Buyum belgisi (sovg‘alar panelida). */
function MascotItemIcon({ id, size = 34 }) {
  const box = { width: size, height: size };
  const icons = {
    tumor: <><path d="M6 6 Q20 16 34 6" stroke="#7A4A22" strokeWidth="2.5" fill="none" /><path d="M12 14 L28 14 L20 32 Z" fill="#C8302A" stroke="#F2C14E" strokeWidth="2" /></>,
    doppi: <><path d="M5 30 L9 10 Q20 4 31 10 L35 30 Q20 34 5 30 Z" fill="#1B2440" />{[12, 20, 28].map((x) => <path key={x} d={`M${x} 14 c 3 2 3 7 0 9 c -2 -2 -3 -6 0 -9 Z`} fill="#F4EEE2" />)}</>,
    belbog: <><path d="M3 14 Q20 20 37 14 L37 24 Q20 30 3 24 Z" fill="#C8302A" /><path d="M24 26 l-2 12 l5 -2 l2 -10 Z" fill="#C8302A" /></>,
    chopon: <><path d="M8 36 L6 10 Q20 2 34 10 L32 36 Z" fill="#1E4E9C" /><path d="M12 36 L14 8 M28 36 L26 8" stroke="#F2C14E" strokeWidth="3" /><path d="M16 36 L18 10 L22 10 L24 36 Z" fill="#E2463F" /></>,
    dutor: <g transform="translate(20 22) rotate(30)"><rect x="-1.5" y="-20" width="3" height="18" fill="#8B5A2B" /><ellipse cx="0" cy="4" rx="7" ry="9" fill="#C27C3A" /></g>,
    salla: <><path d="M4 26 C2 8, 38 8, 36 26 Q20 32 4 26 Z" fill="#FBF7EF" stroke="#D8CBB2" strokeWidth="2" /><path d="M20 14 C24 6, 30 4, 34 0" stroke="#F2C14E" strokeWidth="3" fill="none" /><circle cx="20" cy="16" r="3.5" fill="#C8302A" /></>,
    nishon: <><path d={starPath(16)} transform="translate(20 20)" fill="#E8C673" stroke="#8A5A14" strokeWidth="1.5" /><path d={starPath(8, 0.6)} transform="translate(20 20) rotate(22.5)" fill="#2A4C9A" /><circle cx="20" cy="20" r="2.5" fill="#7FCFC4" /></>,
    kozoynak: <><circle cx="12" cy="21" r="7" fill="rgba(180,220,255,.5)" stroke="#1B2440" strokeWidth="2.5" /><circle cx="28" cy="21" r="7" fill="rgba(180,220,255,.5)" stroke="#1B2440" strokeWidth="2.5" /><path d="M19 19 q1 -2 2 0" stroke="#1B2440" strokeWidth="2.5" fill="none" /></>,
    plash: <><path d="M12 6 L28 6 L36 36 Q20 39 4 36 Z" fill="#7A2E55" /><path d="M16 7 L12 36 M24 7 L28 36" stroke="#E8C673" strokeWidth="3" /><path d="M20 7 L20 37" stroke="#C4503F" strokeWidth="3" /></>,
    medal: <><path d="M12 2 L20 20 L28 2" stroke="#233F84" strokeWidth="5" fill="none" /><circle cx="20" cy="26" r="10" fill="#E8C673" stroke="#8A5A14" strokeWidth="2" /><path d={starPath(5, 0.45, 5)} transform="translate(20 26)" fill="#FFF8DE" /></>,
    toj: <><path d="M5 32 L5 16 L12 22 L16 8 L20 18 L24 8 L28 22 L35 16 L35 32 Z" fill="#E8C673" stroke="#8A5A14" strokeWidth="2" strokeLinejoin="round" /><rect x="5" y="27" width="30" height="5" fill="#C4503F" /><circle cx="20" cy="29.5" r="2" fill="#FFF4C2" /></>,
    aura: <><circle cx="20" cy="20" r="16" fill="#7FB2FF" opacity=".5" /><path d="M24 6 a10 10 0 1 0 8 16 a8 8 0 1 1 -8 -16 Z" fill="#F7D774" /></>,
  };
  return <svg viewBox="0 0 40 40" style={box} aria-hidden="true">{icons[id]}</svg>;
}

/** Kichik maskot kartochkasi (bosh sahifa uchun). */
/* Rasmli maskotlar uchun kiyiladigan mukofotlar (2026-12-13).
   Har bir rasm uchun bosh, ko‘z, bo‘yin, ko‘krak, yelka nuqtalari (rasm eni/bo‘yiga nisbatan). */
const MASCOT_ITEMS_IMG = [
  { id: 'tumor', n: 'Tumor', at: 10, d: 'Bo‘yinda — omad tumori' },
  { id: 'nishon', n: 'Bilimdon nishoni', at: 30, d: 'Ko‘krakda oltin girih nishon' },
  { id: 'kozoynak', n: 'Ko‘zoynak', at: 60, d: 'Kitobxon ko‘zoynagi' },
  { id: 'plash', n: 'Atlas plash', at: 100, d: 'Yelkada ipak atlas' },
  { id: 'medal', n: 'A’lochi medali', at: 160, d: 'Oltin medal' },
  { id: 'toj', n: 'Oltin toj', at: 250, d: 'Sinf begi toji' },
  { id: 'aura', n: 'Afsonaviy nur', at: 400, d: 'Yulduzli nur' },
];
const MASCOT_ANCHORS = {
  qoplon: { w: 395, h: 520, head: [0.48, 0.035, 0.42], eyes: [0.49, 0.18, 0.3], neck: [0.47, 0.31], chest: [0.4, 0.43], sh: [0.24, 0.7, 0.33], bottom: 0.8 },
  burgut: { w: 502, h: 502, head: [0.65, 0.02, 0.22], eyes: [0.66, 0.075, 0.13], neck: [0.58, 0.25], chest: [0.52, 0.4], sh: [0.4, 0.7, 0.27], bottom: 0.78 },
  alabay: { w: 353, h: 520, head: [0.52, 0.012, 0.42], eyes: [0.51, 0.135, 0.28], neck: [0.52, 0.31], chest: [0.48, 0.44], sh: [0.24, 0.84, 0.34], bottom: 0.82 },
  bugu: { w: 271, h: 520, head: [0.45, 0.17, 0.32], eyes: [0.45, 0.245, 0.26], neck: [0.46, 0.38], chest: [0.46, 0.49], sh: [0.26, 0.72, 0.42], bottom: 0.84 },
  jayron: { w: 277, h: 520, head: [0.52, 0.12, 0.3], eyes: [0.52, 0.215, 0.28], neck: [0.52, 0.36], chest: [0.52, 0.48], sh: [0.36, 0.72, 0.42], bottom: 0.78 },
  lochin: { w: 426, h: 507, head: [0.37, 0.02, 0.36], eyes: [0.38, 0.165, 0.27], neck: [0.42, 0.31], chest: [0.42, 0.41], sh: [0.16, 0.66, 0.34], bottom: 0.8 },
  silovsin: { w: 309, h: 516, head: [0.5, 0.15, 0.5], eyes: [0.52, 0.25, 0.38], neck: [0.5, 0.4], chest: [0.45, 0.51], sh: [0.14, 0.86, 0.45], bottom: 0.82 },
  ayiq: { w: 347, h: 520, head: [0.48, 0.015, 0.5], eyes: [0.48, 0.18, 0.32], neck: [0.48, 0.37], chest: [0.48, 0.48], sh: [0.08, 0.9, 0.41], bottom: 0.86 },
  tulki: { w: 353, h: 502, head: [0.45, 0.1, 0.42], eyes: [0.43, 0.25, 0.3], neck: [0.45, 0.42], chest: [0.45, 0.53], sh: [0.2, 0.72, 0.46], bottom: 0.84 },
  boyqush: { w: 303, h: 478, head: [0.52, 0.02, 0.62], eyes: null, neck: [0.5, 0.43], chest: [0.5, 0.53], sh: [0.1, 0.92, 0.46], bottom: 0.88 },
};
const mascotItemsFor = (kind) => (mascotKind(kind).img ? MASCOT_ITEMS_IMG : MASCOT_ITEMS);

const starPath = (R, k = 0.62, n = 8) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? R * k : R;
  return `${i ? 'L' : 'M'}${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
}).join(' ') + 'Z';

/** Plash — rasm orqasida chiziladi */
function MascotCape({ A }) {
  const { w, h } = A;
  const [x1, x2, y] = A.sh;
  const L = x1 * w; const R = x2 * w; const T = y * h; const B = A.bottom * h; const sp = (R - L) * 0.22;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <pattern id={`ikat-${w}`} width="36" height="60" patternUnits="userSpaceOnUse">
          <rect width="36" height="60" fill="#7A2E55" />
          <path d="M0 0 h9 v60 h-9z" fill="#C4503F" /><path d="M18 0 h9 v60 h-9z" fill="#E8C673" />
          <path d="M9 10 q4.5 10 0 20 q-4.5 10 0 20" stroke="#2A9D8F" strokeWidth="4" fill="none" />
          <path d="M27 0 q4.5 10 0 20 q-4.5 10 0 20 q4.5 10 0 20" stroke="#FBF7EF" strokeWidth="3" fill="none" />
        </pattern>
        <linearGradient id={`capeShade-${w}`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".35" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
      </defs>
      <g className="dp-cape">
        <path d={`M${L},${T} C${L - sp},${T + (B - T) * 0.4} ${L - sp * 1.6},${B * 0.95} ${L - sp * 1.4},${B} Q${(L + R) / 2},${B + h * 0.04} ${R + sp * 1.4},${B} C${R + sp * 1.6},${B * 0.95} ${R + sp},${T + (B - T) * 0.4} ${R},${T} Z`} fill={`url(#ikat-${w})`} stroke="#5A1F3D" strokeWidth="3" />
        <path d={`M${L},${T} C${L - sp},${T + (B - T) * 0.4} ${L - sp * 1.6},${B * 0.95} ${L - sp * 1.4},${B} Q${(L + R) / 2},${B + h * 0.04} ${R + sp * 1.4},${B} C${R + sp * 1.6},${B * 0.95} ${R + sp},${T + (B - T) * 0.4} ${R},${T} Z`} fill={`url(#capeShade-${w})`} />
      </g>
    </svg>
  );
}

/** Rasm ustidagi mukofotlar */
function MascotOverlay({ A, worn }) {
  const { w, h } = A;
  const u = A.head[2] * w; // bosh eni, piksel
  const [nx, ny] = [A.neck[0] * w, A.neck[1] * h];
  const [cx, cy] = [A.chest[0] * w, A.chest[1] * h];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="mGold" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#FFF4C2" /><stop offset=".45" stopColor="#E8C673" /><stop offset="1" stopColor="#A8761E" /></radialGradient>
      </defs>
      {worn.has('medal') && (
        <g className="dp-item-in">
          <path d={`M${nx - u * 0.16},${ny - u * 0.02} L${cx - u * 0.05},${cy + h * 0.05} L${cx + u * 0.05},${cy + h * 0.05} L${nx + u * 0.16},${ny - u * 0.02}`} fill="none" stroke="#233F84" strokeWidth={u * 0.07} strokeLinejoin="round" />
          <path d={`M${nx - u * 0.16},${ny - u * 0.02} L${cx - u * 0.05},${cy + h * 0.05} M${nx + u * 0.16},${ny - u * 0.02} L${cx + u * 0.05},${cy + h * 0.05}`} fill="none" stroke="#E8C673" strokeWidth={u * 0.022} />
          <g transform={`translate(${cx} ${cy + h * 0.05 + u * 0.13})`}>
            <circle r={u * 0.15} fill="url(#mGold)" stroke="#8A5A14" strokeWidth={u * 0.02} />
            <path d={starPath(u * 0.09, 0.45, 5)} fill="#FFF8DE" opacity=".95" />
          </g>
        </g>
      )}
      {worn.has('tumor') && (
        <g className="dp-item-in"><g transform={`translate(${nx} ${ny + h * 0.022}) scale(${u / 100})`}>
          <path d="M-30,-14 Q0,16 30,-14" fill="none" stroke="#7A1F1F" strokeWidth="4" strokeLinecap="round" />
          <path d="M-13,2 L13,2 L0,28 Z" fill="url(#mGold)" stroke="#8A5A14" strokeWidth="2" />
          <path d="M-6,6 L6,6 L0,18 Z" fill="#C4503F" />
          <circle cy="2" r="3.2" fill="#2A9D8F" />
          <path d="M-3,28 L-5,40 M3,28 L5,40 M0,28 L0,42" stroke="#C4503F" strokeWidth="2.6" strokeLinecap="round" />
        </g></g>
      )}
      {worn.has('nishon') && (
        <g className="dp-item-in"><g transform={`translate(${cx - u * 0.32} ${cy - h * 0.01})`}>
          <path d={starPath(u * 0.13)} fill="url(#mGold)" stroke="#8A5A14" strokeWidth={u * 0.015} />
          <path d={starPath(u * 0.07, 0.6)} fill="#2A4C9A" transform="rotate(22.5)" />
          <circle r={u * 0.025} fill="#7FCFC4" />
        </g></g>
      )}
      {worn.has('kozoynak') && A.eyes && (() => {
        const ex = A.eyes[0] * w; const ey = A.eyes[1] * h; const ew = A.eyes[2] * w; const r = ew * 0.21; const d = ew * 0.26;
        return (
          <g className="dp-item-in" fill="rgba(210,235,255,.28)" stroke="#1B2440" strokeWidth={Math.max(2, r * 0.2)}>
            <circle cx={ex - d} cy={ey} r={r} /><circle cx={ex + d} cy={ey} r={r} />
            <path d={`M${ex - d + r},${ey - r * 0.15} Q${ex},${ey - r * 0.55} ${ex + d - r},${ey - r * 0.15}`} fill="none" />
            <path d={`M${ex - d - r * 0.7},${ey - r * 0.55} l${r * 0.35},${r * 0.2}`} stroke="#fff" strokeWidth={r * 0.14} strokeLinecap="round" />
          </g>
        );
      })()}
      {worn.has('toj') && (() => {
        const hx = A.head[0] * w; const hy = A.head[1] * h + h * 0.035; const cw = u * 0.62; const ch = cw * 0.55;
        return (
          <g className="dp-item-in"><g transform={`translate(${hx} ${hy})`}>
            <path d={`M${-cw / 2},0 L${-cw / 2},${-ch * 0.55} L${-cw * 0.28},${-ch * 0.25} L${-cw * 0.14},${-ch} L0,${-ch * 0.35} L${cw * 0.14},${-ch} L${cw * 0.28},${-ch * 0.25} L${cw / 2},${-ch * 0.55} L${cw / 2},0 Z`} fill="url(#mGold)" stroke="#8A5A14" strokeWidth={cw * 0.03} strokeLinejoin="round" />
            <rect x={-cw / 2} y={-ch * 0.16} width={cw} height={ch * 0.2} fill="#C4503F" opacity=".85" />
            {[-0.3, 0, 0.3].map((k) => <circle key={k} cx={cw * k} cy={-ch * 0.06} r={cw * 0.05} fill={k ? '#2A9D8F' : '#FFF4C2'} />)}
            {[-0.14, 0.14].map((k) => <circle key={k} cx={cw * k} cy={-ch} r={cw * 0.045} fill="#FFF4C2" />)}
          </g></g>
        );
      })()}
    </svg>
  );
}

/** Rasmli maskot: darajaga qarab o‘sadi, ochilgan mukofotlarni kiyadi; kayfiyatga qarab sakraydi/chayqaladi. */
function MascotImg({ K, kindId, stage = 0, mood = 'idle', size = 200, className = '', style, wear = [] }) {
  const A = MASCOT_ANCHORS[kindId] || { w: 400, h: 520, head: [0.5, 0.05, 0.4], eyes: null, neck: [0.5, 0.3], chest: [0.5, 0.42], sh: [0.25, 0.75, 0.33], bottom: 0.8 };
  const worn = new Set(wear || []);
  const sleep = stage === 0 && mood === 'idle';
  const sc = [0.66, 0.72, 0.78, 0.84, 0.89, 0.94, 0.98, 1][stage] ?? 1;
  const anim = mood === 'happy' ? 'dp-mjump' : mood === 'sad' ? 'dp-mshake' : 'dp-mbob';
  const box = size ? { width: size, height: size } : {};
  return (
    <span className={`relative inline-flex select-none items-end justify-center ${size ? '' : 'aspect-square'} ${className}`} style={{ ...box, ...style }}>
      {worn.has('aura') && (
        <>
          <span className="dp-glow-soft pointer-events-none absolute inset-[8%] rounded-full bg-sky-400/50 blur-2xl" />
          <span className="dp-spin-slow pointer-events-none absolute inset-[2%] rounded-full border-2 border-dashed border-sky-300/60" />
          <span className="dp-orbit-ring pointer-events-none absolute inset-[4%]">
            {[['50%', '0%'], ['6%', '72%'], ['94%', '72%']].map(([l, t]) => <span key={l + t} className="absolute -translate-x-1/2 -translate-y-1/2 text-[clamp(.7rem,10%,1.6rem)] leading-none text-amber-200 drop-shadow" style={{ left: l, top: t }}>✦</span>)}
          </span>
        </>
      )}
      {!worn.has('aura') && stage >= 5 && <span className="dp-glow-soft pointer-events-none absolute inset-[14%] rounded-full bg-amber-300/40 blur-2xl" />}
      <span className="relative block h-full" style={{ aspectRatio: `${A.w} / ${A.h}`, maxWidth: '100%', transform: `scale(${sc})`, transformOrigin: 'bottom center', transition: 'transform .6s cubic-bezier(.3,1.4,.5,1)' }}>
        <span className={`relative block h-full w-full ${anim}`} style={{ transformOrigin: 'bottom center', filter: 'drop-shadow(0 10px 14px rgba(27,36,64,.28))' }}>
          {worn.has('plash') && <MascotCape A={A} />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={K.img} alt={K.name} draggable={false} loading="lazy"
            className={`relative block h-full w-full object-contain object-bottom ${sleep ? 'brightness-95 saturate-[.6]' : ''} ${mood === 'sad' ? 'saturate-[.7]' : ''}`} />
          <MascotOverlay A={A} worn={worn} />
        </span>
      </span>
      {sleep && <span className="dp-zzz pointer-events-none absolute right-[6%] top-[4%] text-[clamp(.8rem,12%,1.6rem)] font-black text-sky-300">z z</span>}
      {mood === 'sad' && <span className="pointer-events-none absolute left-[18%] top-[20%] text-[clamp(.8rem,10%,1.6rem)]">💧</span>}
    </span>
  );
}

function MascotThumb({ cls, onOpen, rank }) {
  const m = useMascot(cls.id);
  const st = mascotStage(m.xp);
  const next = MASCOT_STAGES[st + 1];
  const pct = next ? ((m.xp - MASCOT_STAGES[st].at) / (next.at - MASCOT_STAGES[st].at)) * 100 : 100;
  return (
    <button onClick={() => onOpen(cls)} className="dp-sticker dp-sticker-hover group relative w-40 shrink-0 rounded-2xl bg-paper p-3 text-left">
      {rank != null && rank < 3 && m.xp > 0 && <span className="absolute left-2 top-2 text-xl">{['🥇', '🥈', '🥉'][rank]}</span>}
      <div className="flex justify-center"><MascotArt stage={st} color={m.color} kind={m.kind} wear={mascotWorn(m)} size={92} className="transition group-hover:scale-110" /></div>
      <div className="mt-1 truncate text-base font-black text-ink">{classLabel(cls)} • {m.name}</div>
      <div className="truncate text-xs font-bold text-slate-500">{mascotStageInfo(m, st).n}</div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} /></div>
      <div className="mt-1 text-xs font-black text-amber-700">⭐ {m.xp}</div>
    </button>
  );
}

/** Maskot sahnasi — proyektor uchun bitta ekranga sig‘adigan katta sahna. */
function MascotStage({ cls, classes = [], onClose, canEdit = true }) {
  const m = useMascot(cls.id);
  const st = mascotStage(m.xp);
  const cur = mascotStageInfo(m, st);
  const next = MASCOT_STAGES[st + 1] && mascotStageInfo(m, st + 1);
  const pct = next ? ((m.xp - cur.at) / (next.at - cur.at)) * 100 : 100;
  const worn = mascotWorn(m);
  const isImg = mascotIsImg(m);
  const [pickKind, setPickKind] = useState(false);
  const [mood, setMood] = useState('idle');
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(m.name);
  const moodT = useRef(0);
  useEffect(() => { mascotRefresh(cls.id); }, [cls.id]);
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape' && !editing) onClose(); };
    window.addEventListener('keydown', h);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = prev; };
  }, [onClose, editing]);
  const joy = (ms = 1400) => { setMood('happy'); clearTimeout(moodT.current); moodT.current = setTimeout(() => setMood('idle'), ms); };
  const cheer = (n) => { if (!canEdit) return; mascotAdd(cls.id, n, 'Ustoz rag‘bati', 'silent'); playSound('correct'); joy(); };
  const pet = () => { playSound('flip'); joy(1200); };
  const toggleWear = (id) => {
    if (!canEdit) return;
    const set = new Set(worn);
    if (set.has(id)) set.delete(id); else set.add(id);
    mascotUpdate(cls.id, { wear: [...set] });
    joy(900);
  };
  const ranking = classes.map((c) => ({ c, m: mascotOf(c.id) })).sort((a, b) => b.m.xp - a.m.xp);
  const ago = (t) => { const d = Math.round((Date.now() - t) / 60000); return d < 1 ? 'hozir' : d < 60 ? `${d} daq` : d < 1440 ? `${Math.round(d / 60)} soat` : `${Math.round(d / 1440)} kun`; };
  const panel = 'rounded-[1.6rem] bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur';

  return (
    <div role="dialog" aria-modal="true" aria-label="Sinf maskoti" className="fixed inset-0 z-[80] overflow-y-auto bg-ink text-white lg:overflow-hidden">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full blur-3xl" style={{ background: `${(MASCOT_COLORS[m.color] || MASCOT_COLORS.kulrang).body}55` }} />
        <div className="absolute -bottom-48 -right-32 h-[34rem] w-[34rem] rounded-full bg-amber-400/20 blur-3xl" />
        <div className="dp-girih absolute inset-0 opacity-20" />
      </div>
      <div className="relative mx-auto flex min-h-full max-w-[1500px] flex-col px-4 py-4 md:px-6 lg:h-full">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-amber-400 text-2xl">{isImg ? <MascotArt kind={m.kind} stage={3} size={44} /> : '🐺'}</span>
            <div>
              <div className="text-2xl font-black">{classLabel(cls)} sinf maskoti</div>
              <div className="text-sm font-semibold text-blue-100">To‘g‘ri javob • tinchlik • rag‘bat → yulduz → yangi daraja va milliy kiyimlar</div>
            </div>
          </div>
          <button onClick={onClose} aria-label="Yopish" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 hover:bg-white/20"><X size={26} /></button>
        </div>

        <div className="mt-4 grid min-h-0 flex-1 gap-4 lg:grid-cols-[290px_minmax(0,1fr)_400px]">
          {/* Chap: poyga va so‘nggi yulduzlar */}
          <div className="order-3 flex min-h-0 flex-col gap-4 lg:order-1">
            <div className={`${panel} flex min-h-0 flex-1 flex-col`}>
              <div className="dp-kicker text-amber-300">Maskotlar poygasi</div>
              <ol className="mt-2 min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
                {ranking.map(({ c, m: mm }, i) => (
                  <li key={c.id} className={`flex items-center gap-2 rounded-xl px-2 py-1.5 ${c.id === cls.id ? 'bg-amber-400/25 ring-1 ring-amber-300/50' : 'bg-white/5'}`}>
                    <span className="w-7 text-center text-lg font-black">{i < 3 && mm.xp > 0 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span>
                    <MascotArt stage={mascotStage(mm.xp)} color={mm.color} kind={mm.kind} wear={mascotWorn(mm)} size={38} />
                    <span className="min-w-0 flex-1 truncate text-sm font-black">{classLabel(c)} • {mm.name}</span>
                    <span className="text-sm font-black text-amber-300">⭐{mm.xp}</span>
                  </li>
                ))}
                {ranking.length <= 1 && <li className="text-sm text-blue-200">Boshqa sinflar qo‘shilsa, poyga shu yerda ko‘rinadi.</li>}
              </ol>
            </div>
            <div className={panel}>
              <div className="dp-kicker text-amber-300">So‘nggi yulduzlar</div>
              <ul className="mt-2 space-y-1">
                {(m.log || []).slice(0, 4).map((l, i) => (
                  <li key={i} className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate font-semibold">{l.r}</span>
                    <span className={`shrink-0 font-black ${l.n > 0 ? 'text-amber-300' : 'text-anor-400'}`}>{l.n > 0 ? '+' : ''}{l.n}⭐ <span className="font-semibold text-blue-200">{ago(l.t)}</span></span>
                  </li>
                ))}
                {!(m.log || []).length && <li className="text-sm text-blue-200">Hali yulduz yo‘q. Birinchi o‘yinni o‘ynang!</li>}
              </ul>
            </div>
          </div>

          {/* O‘rta: bo‘ri */}
          <div className="order-1 flex min-h-0 flex-col items-center justify-center lg:order-2">
            <button onClick={pet} aria-label="Maskotni erkalash" title="Bosing — Bek quvonadi" className="flex min-h-0 w-full flex-1 items-center justify-center">
              <MascotArt stage={st} color={m.color} kind={m.kind} mood={mood} wear={worn} size={null} className="h-auto w-[min(100%,52vh,460px)] drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]" />
            </button>
            <div className="mt-1 flex items-center gap-3">
              {editing ? (
                <form onSubmit={(e) => { e.preventDefault(); const v = name.trim().slice(0, 18) || MASCOT_DEFAULT_NAME; mascotUpdate(cls.id, { name: v }); setName(v); setEditing(false); }} className="flex gap-2">
                  <input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={18} className="w-56 rounded-xl bg-white px-3 py-2 text-2xl font-black text-ink outline-none" />
                  <button className="rounded-xl bg-amber-400 px-4 text-lg font-black text-ink">Saqlash</button>
                </form>
              ) : (
                <>
                  <span className="text-5xl font-black tracking-tight">{m.name}</span>
                  {canEdit && <button onClick={() => { setName(m.name); setEditing(true); }} aria-label="Ismini o‘zgartirish" data-tip="Ismini o‘zgartirish" className="rounded-xl bg-white/10 p-2 ring-1 ring-white/15 hover:bg-white/20"><Pencil size={20} /></button>}
                </>
              )}
            </div>
            <div className="mt-2 rounded-full bg-amber-400 px-4 py-1.5 text-lg font-black text-ink">{st + 1}-daraja • {cur.n}</div>
            <p className="mt-1.5 max-w-md text-center text-base font-semibold text-blue-100">{cur.hint}</p>
          </div>

          {/* O‘ng: yulduzlar, kiyimlar, rang */}
          <div className="order-2 flex min-h-0 flex-col gap-4 lg:order-3">
            <div className={panel}>
              <div className="flex items-end justify-between">
                <div><div className="dp-kicker text-amber-300">Yulduzlar</div><div className="text-5xl font-black tabular-nums text-amber-300">⭐ {m.xp}</div></div>
                {next ? <div className="text-right text-sm font-bold text-blue-100">Keyingi: <b className="text-white">{next.n}</b><br />yana {next.at - m.xp} ⭐</div> : <div className="text-lg font-black text-amber-300">Eng yuqori! 🏆</div>}
              </div>
              <div className="mt-3 h-4 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-amber-500 transition-[width] duration-700" style={{ width: `${pct}%` }} />
              </div>
              {canEdit ? <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => cheer(1)} className="dp-btn rounded-2xl bg-amber-400 px-5 py-2.5 text-xl font-black text-ink hover:bg-amber-300">+1 ⭐</button>
                <button onClick={() => cheer(5)} className="dp-btn rounded-2xl bg-amber-400 px-5 py-2.5 text-xl font-black text-ink hover:bg-amber-300">+5 ⭐</button>
                <button onClick={() => mascotAdd(cls.id, -1, 'Tuzatish', 'silent')} disabled={!m.xp} className="rounded-2xl bg-white/10 px-4 py-2.5 text-lg font-black ring-1 ring-white/15 hover:bg-white/20 disabled:opacity-40">−1</button>
              </div> : (
                <div className="mt-3 flex items-start gap-2 rounded-2xl bg-white/10 px-3 py-2.5 text-sm font-bold text-blue-100 ring-1 ring-white/15">
                  <Lock size={16} className="mt-0.5 shrink-0 text-amber-300" /> Faqat ko‘rish. Bekni shu sinfda dars o‘tadigan ustoz o‘zgartira oladi.
                </div>
              )}
              <div className="mt-2 text-xs font-semibold text-blue-200">O‘yinda har 10 ball = 1 ⭐ • «Sinf tinchligi»da 30 soniya jimlik = 1 ⭐</div>
            </div>

            <div className={`${panel} min-h-0 flex-1 overflow-y-auto`}>
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <div className="dp-kicker text-amber-300">Maskot turi</div>
                  <div className="text-lg font-black">{mascotKind(m.kind).name} <span className="text-sm font-semibold text-blue-200">• {mascotKind(m.kind).sub}</span></div>
                </div>
                {canEdit && <button onClick={() => setPickKind((v) => !v)} className="shrink-0 rounded-xl bg-amber-400 px-3 py-2 text-sm font-black text-ink hover:bg-amber-300">{pickKind ? 'Yopish' : 'Almashtirish'}</button>}
              </div>
              {pickKind && canEdit && (
                <div className="dp-pop mb-4 grid grid-cols-4 gap-2">
                  {MASCOT_KIND_IDS.map((k) => (
                    <button key={k} onClick={() => {
                      const prev = mascotKind(m.kind);
                      const patch = { kind: k };
                      if (!m.name || m.name === prev.def || m.name === MASCOT_DEFAULT_NAME) { patch.name = MASCOT_KINDS[k].def; setName(MASCOT_KINDS[k].def); }
                      mascotUpdate(cls.id, patch); setPickKind(false); joy(1200);
                    }} className={`flex flex-col items-center rounded-xl p-1 text-center transition ${m.kind === k ? 'bg-amber-400 text-ink' : 'bg-white/10 hover:bg-white/20'}`}>
                      <MascotArt kind={k} stage={4} color="kokbori" wear={mascotUnlocked(100, k)} size={58} />
                      <span className="mt-0.5 text-[11px] font-black leading-tight">{MASCOT_KINDS[k].name}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="dp-kicker text-amber-300">{isImg ? 'Kiyim va mukofotlar' : 'Milliy kiyimlar'}</div>
                <div className="text-xs font-bold text-blue-200">{canEdit ? 'Ochilganini bosib kiydiring/yeching' : 'Faqat ko‘rish'}</div>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {mascotItemsFor(m.kind).map((it) => {
                  const open = m.xp >= it.at;
                  const on = worn.includes(it.id);
                  return (
                    <button key={it.id} disabled={!open || !canEdit} onClick={() => toggleWear(it.id)} aria-pressed={on} title={it.d || it.n}
                      className={`flex flex-col items-center rounded-xl p-1.5 text-center transition ${open ? (on ? 'bg-amber-400 text-ink ring-2 ring-amber-200' : 'bg-white/15 text-white hover:bg-white/25') : 'bg-white/5 text-blue-200 ring-1 ring-white/10'}`}>
                      <span className={open ? '' : 'opacity-30 grayscale'}><MascotItemIcon id={it.id} /></span>
                      <span className="mt-0.5 text-[11px] font-black leading-tight">{it.n}</span>
                      <span className="text-[10px] font-bold">{open ? (on ? 'kiyilgan' : 'yechilgan') : <><Lock size={10} className="inline" /> {it.at} ⭐</>}</span>
                    </button>
                  );
                })}
              </div>
              {!isImg && <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-blue-100">Rangi:</span>
                {Object.entries(MASCOT_COLORS).filter(([k]) => canEdit || k === m.color).map(([k, v]) => (
                  <button key={k} aria-label={v.name} data-tip={v.name} disabled={!canEdit} onClick={() => canEdit && mascotUpdate(cls.id, { color: k })}
                    className={`h-9 w-9 rounded-full ring-offset-2 ring-offset-ink transition ${m.color === k ? 'ring-4 ring-amber-300' : 'ring-1 ring-white/30'}`} style={{ background: v.body }} />
                ))}
              </div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** O‘yin paytida ekran burchagidagi Bek: to‘g‘ri javobda quvonadi, xatoda xafa bo‘ladi. */
const BEK_HAPPY = ['Barakalla!', 'Zo‘r!', 'Ofarin!', 'Qoyil!', 'Yasha!', 'Aqlli sinf!', 'Super!'];
const BEK_SAD = ['Hechqisi yo‘q!', 'Yana urinib ko‘r!', 'Keyingisi albatta!', 'Shoshmang, o‘ylang!', 'Xato — o‘rganish!'];
function MascotCorner({ cls, total = 0, onOpen }) {
  const m = useMascot(cls.id);
  const st = mascotStage(m.xp);
  const [mood, setMood] = useState('idle');
  const [say, setSay] = useState('');
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem('darsplay_bek_corner') === 'off'; } catch { return false; } });
  const t = useRef(0);
  const last = useRef('');
  useEffect(() => {
    const f = (kind) => {
      const pool = kind === 'happy' ? BEK_HAPPY : BEK_SAD;
      let msg = pool[Math.floor(Math.random() * pool.length)];
      if (msg === last.current) msg = pool[(pool.indexOf(msg) + 1) % pool.length];
      last.current = msg;
      setMood(kind); setSay(msg);
      clearTimeout(t.current);
      t.current = setTimeout(() => { setMood('idle'); setSay(''); }, kind === 'happy' ? 1800 : 2000);
    };
    mascotReactListeners.add(f);
    return () => { mascotReactListeners.delete(f); clearTimeout(t.current); };
  }, []);
  const hide = (v) => { setHidden(v); try { localStorage.setItem('darsplay_bek_corner', v ? 'off' : 'on'); } catch { /* */ } };
  const est = total > 0 ? Math.max(1, Math.min(30, Math.round(total / 10))) : 0;
  if (hidden) {
    return (
      <button onClick={() => hide(false)} aria-label={`${m.name}ni ko‘rsatish`} data-tip={`${m.name}ni ko‘rsatish`}
        className="fixed bottom-4 left-4 z-[60] flex h-14 w-14 items-center justify-center rounded-2xl bg-ink shadow-xl ring-1 ring-white/10">
        <MascotArt stage={st} color={m.color} kind={m.kind} wear={mascotWorn(m)} size={46} />
      </button>
    );
  }
  return (
    <div className="pointer-events-none fixed bottom-3 left-3 z-[60]" aria-live="polite">
      {say && (
        <div key={say} className={`dp-pop absolute bottom-full left-6 mb-1 whitespace-nowrap rounded-2xl rounded-bl-sm px-3.5 py-2 text-lg font-black shadow-xl ${mood === 'happy' ? 'bg-amber-400 text-ink' : 'bg-white text-ink ring-1 ring-line'}`}>{say}</div>
      )}
      <div className="pointer-events-auto relative">
        <button onClick={() => onOpen?.(cls)} aria-label={`${m.name} — maskot sahnasini ochish`} title="Bosing — maskot sahnasi">
          <MascotArt stage={st} color={m.color} kind={m.kind} mood={mood} wear={mascotWorn(m)} size={[150, 138, 128, 120, 114, 110, 110, 110][st]} className="drop-shadow-[0_14px_18px_rgba(27,36,64,.35)]" />
        </button>
        <button onClick={() => hide(true)} aria-label="Yashirish" data-tip="Yashirish" className="absolute -right-3 bottom-6 flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-white ring-1 ring-white/20 hover:bg-ink"><X size={14} /></button>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-xs font-black text-amber-300 ring-1 ring-white/10">
          {m.name} ⭐{m.xp}{est ? <span className="text-firuza-300"> +{est}</span> : null}
        </div>
      </div>
    </div>
  );
}

/** Yulduz qo‘shilganda chiqadigan bildirishnoma va yangi daraja tabrigi. */
function MascotToastHost({ onOpen }) {
  const [toast, setToast] = useState(null);
  const [level, setLevel] = useState(null);
  const tRef = useRef(0);
  useEffect(() => {
    const f = (ev) => {
      if (ev.levelUp) { setLevel(ev); playSound('win'); return; }
      if (ev.label === 'silent' || ev.n <= 0) return;
      setToast(ev);
      clearTimeout(tRef.current);
      tRef.current = setTimeout(() => setToast(null), 4200);
    };
    mascotEventListeners.add(f);
    return () => mascotEventListeners.delete(f);
  }, []);
  return (
    <>
      {toast && (
        <div className="dp-pop fixed bottom-5 left-5 z-[85] flex items-center gap-3 rounded-[1.6rem] bg-ink py-2 pl-2 pr-5 text-white shadow-2xl ring-1 ring-white/10">
          <MascotArt stage={toast.stage} color={toast.color} kind={toast.kind} wear={toast.wear} mood="happy" size={76} />
          <div>
            <div className="text-2xl font-black text-amber-300">+{toast.n} ⭐</div>
            <div className="text-sm font-bold text-blue-100">{toast.name} — {toast.reason}</div>
          </div>
          {onOpen && <button onClick={() => { setToast(null); onOpen(toast.id); }} className="ml-2 rounded-xl bg-white/10 px-3 py-2 text-sm font-black ring-1 ring-white/15 hover:bg-white/20">Ko‘rish</button>}
        </div>
      )}
      {level && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/85 p-4 backdrop-blur">
          <div className="dp-pop relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 p-1.5">
            <div className="relative overflow-hidden rounded-[2.1rem] bg-ink px-8 py-8 text-center text-white md:px-14">
              <div className="dp-rays pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-40" />
              <div className="relative">
                <div className="dp-kicker text-amber-300">Yangi daraja!</div>
                <MascotArt stage={level.stage} color={level.color} kind={level.kind} wear={level.wear} mood="happy" size={300} className="mx-auto" />
                <div className="text-5xl font-black">{level.name} — {mascotStageInfo(level, level.stage).n}</div>
                {level.newItems?.length > 0 && (
                  <div className="mt-3 flex items-center justify-center gap-2 text-2xl font-black text-amber-300">
                    Yangi sovg‘a: {level.newItems.map((it) => <span key={it.id} className="inline-flex items-center gap-1"><MascotItemIcon id={it.id} size={36} /> {it.n}</span>)}
                  </div>
                )}
                <p className="mx-auto mt-2 max-w-md text-lg font-semibold text-blue-100">{mascotStageInfo(level, level.stage).hint}</p>
                <button onClick={() => setLevel(null)} className="dp-btn mt-6 rounded-2xl bg-amber-400 px-10 py-4 text-2xl font-black text-ink hover:bg-amber-300">Zo‘r! 🎉</button>
              </div>
              <Confetti count={90} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ============================================================
   SINF TINCHLIGI O‘LCHAGICHI — mikrofon orqali shovqin darajasi.
   Ekranning o‘ng tomonida turadi; sinf jim tursa, yulduz yig‘iladi.
   Ovoz yozilmaydi va hech qayerga yuborilmaydi — faqat daraja o‘lchanadi.
   ============================================================ */
let noiseOpenState = false;
const noiseListeners = new Set();
function setNoiseOpen(v) { noiseOpenState = v; noiseListeners.forEach((f) => f(v)); }
function useNoiseOpen() {
  const [v, setV] = useState(false);
  useEffect(() => { setV(noiseOpenState); noiseListeners.add(setV); return () => noiseListeners.delete(setV); }, []);
  return v;
}
const NOISE_KEY = 'darsplay_noise_v1';
const NOISE_STAR_SEC = 30;
const NOISE_LEVELS = [
  { id: 'jim', name: 'Jim-jit', limit: 35 },
  { id: 'past', name: 'Past ovoz', limit: 55 },
  { id: 'guruh', name: 'Guruh ishi', limit: 72 },
];
function NoiseMeterHost() {
  const open = useNoiseOpen();
  return open ? <NoiseMeter onClose={() => setNoiseOpen(false)} /> : null;
}
function NoiseMeter({ onClose }) {
  const [status, setStatus] = useState('idle'); // idle | loading | on | error
  const [err, setErr] = useState('');
  const [level, setLevel] = useState(0);
  const [peak, setPeak] = useState(0);
  const [modeId, setModeId] = useState(() => { try { return JSON.parse(localStorage.getItem(NOISE_KEY) || '{}').mode || 'past'; } catch { return 'past'; } });
  const [sens, setSens] = useState(() => { try { return JSON.parse(localStorage.getItem(NOISE_KEY) || '{}').sens ?? 50; } catch { return 50; } });
  const [stars, setStars] = useState(0);
  const [quietMs, setQuietMs] = useState(0);
  const [loud, setLoud] = useState(false);
  const [mini, setMini] = useState(false);
  const [paused, setPaused] = useState(false);
  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(0);
  const st = useRef({ smooth: 0, quietStart: 0, loudSince: 0, lastWarn: 0, peakT: 0, peak: 0, lastUi: 0 });
  const limit = NOISE_LEVELS.find((m) => m.id === modeId)?.limit ?? 55;
  const cfg = useRef({ limit, sens, paused });
  cfg.current = { limit, sens, paused };

  useEffect(() => { try { localStorage.setItem(NOISE_KEY, JSON.stringify({ mode: modeId, sens })); } catch { /* */ } }, [modeId, sens]);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    try { ctxRef.current?.close(); } catch { /* */ }
    ctxRef.current = null;
  }, []);
  useEffect(() => stop, [stop]);

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia) { setStatus('error'); setErr('Bu brauzer mikrofonni qo‘llamaydi. Chrome yoki Edge’da oching.'); return; }
    setStatus('loading');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      streamRef.current = stream;
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      ctxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 2048;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      const s0 = st.current;
      s0.quietStart = performance.now();
      const loop = () => {
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let k = 0; k < buf.length; k++) sum += buf[k] * buf[k];
        const rms = Math.sqrt(sum / buf.length);
        // sezgirlik: 0..100 → -75..-45 dB oralig‘i 0 ga to‘g‘ri keladi
        const floor = -45 - (cfg.current.sens / 100) * 30;
        const db = 20 * Math.log10(rms + 1e-8);
        const raw = Math.max(0, Math.min(100, ((db - floor) / 45) * 100));
        s0.smooth = raw > s0.smooth ? s0.smooth * 0.6 + raw * 0.4 : s0.smooth * 0.92 + raw * 0.08;
        const now = performance.now();
        if (s0.smooth > s0.peak || now - s0.peakT > 1500) { s0.peak = s0.smooth; s0.peakT = now; }
        if (!cfg.current.paused) {
          if (s0.smooth > cfg.current.limit) {
            if (!s0.loudSince) s0.loudSince = now;
            if (now - s0.loudSince > 1200) {
              s0.quietStart = now;
              if (now - s0.lastWarn > 6000) { s0.lastWarn = now; playSound('wrong'); }
            }
          } else {
            s0.loudSince = 0;
            if (now - s0.quietStart >= NOISE_STAR_SEC * 1000) {
              s0.quietStart = now;
              setStars((x) => x + 1);
              playSound('correct');
              if (mascotActiveClass) mascotAdd(mascotActiveClass, 1, 'Sinf tinchligi', 'silent');
            }
          }
        } else s0.quietStart = now;
        if (now - s0.lastUi > 80) {
          s0.lastUi = now;
          setLevel(s0.smooth); setPeak(s0.peak);
          setLoud(!!s0.loudSince && now - s0.loudSince > 1200);
          setQuietMs(now - s0.quietStart);
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
      setStatus('on');
    } catch (e) {
      setStatus('error');
      setErr(e?.name === 'NotAllowedError' ? 'Mikrofonga ruxsat berilmadi. Manzil satridagi belgini bosib, mikrofonga ruxsat bering.' : e?.name === 'NotFoundError' ? 'Mikrofon topilmadi. Noutbuk mikrofoni yoki tashqi mikrofonni ulang.' : 'Mikrofonni yoqib bo‘lmadi.');
    }
  };

  const tone = loud ? 'loud' : level > limit * 0.8 ? 'warn' : 'ok';
  const face = { ok: '😊', warn: '🤫', loud: '🙉' }[tone];
  const label = { ok: 'Tinch', warn: 'Ovoz ko‘tarilmoqda', loud: 'Juda shovqin!' }[tone];
  const progress = Math.min(1, quietMs / (NOISE_STAR_SEC * 1000));
  const H = 260;

  if (mini) {
    return (
      <div className="fixed right-3 top-1/2 z-[75] -translate-y-1/2">
        <button onClick={() => setMini(false)} aria-label="Tinchlik o‘lchagichini kattalashtirish"
          className={`dp-sticker flex flex-col items-center gap-2 rounded-[1.6rem] px-2.5 py-3 text-white ${tone === 'loud' ? 'bg-anor-500' : 'bg-ink'}`}>
          <span className="text-3xl">{face}</span>
          <span className="relative h-32 w-3 overflow-hidden rounded-full bg-white/15">
            <span className="absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-100" style={{ height: `${level}%`, background: tone === 'ok' ? '#2A9D8F' : tone === 'warn' ? '#DCAE4A' : '#fff' }} />
          </span>
          <span className="text-lg font-black tabular-nums">⭐{stars}</span>
        </button>
      </div>
    );
  }

  return (
    <aside aria-label="Sinf tinchligi o‘lchagichi" className="fixed right-3 top-1/2 z-[75] w-[248px] -translate-y-1/2">
      <div className={`dp-sticker relative overflow-hidden rounded-[2rem] p-4 text-white transition-colors ${tone === 'loud' ? 'bg-anor-600' : 'bg-ink'}`}>
        <div className="dp-girih pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div className="dp-kicker text-amber-300">Sinf tinchligi</div>
            <div className="flex gap-1">
              <button onClick={() => setMini(true)} aria-label="Kichraytirish" data-tip="Kichraytirish" className="rounded-lg p-1.5 text-blue-100 hover:bg-white/15"><ChevronsRight size={18} /></button>
              <button onClick={onClose} aria-label="Yopish" data-tip="Yopish" className="rounded-lg p-1.5 text-blue-100 hover:bg-white/15"><X size={18} /></button>
            </div>
          </div>

          {status !== 'on' ? (
            <div className="mt-3 text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/15">
                {status === 'loading' ? <GirihLoader size={44} /> : status === 'error' ? <MicOff size={40} className="text-anor-400" /> : <Ear size={40} className="text-amber-300" />}
              </span>
              <p className="mt-3 text-base font-semibold text-blue-100">
                {status === 'error' ? err : 'Mikrofon sinfdagi shovqin darajasini o‘lchaydi. Ovoz yozilmaydi.'}
              </p>
              <button onClick={start} disabled={status === 'loading'} className="dp-btn mt-4 w-full rounded-2xl bg-amber-400 px-4 py-3.5 text-lg font-black text-ink hover:bg-amber-300 disabled:opacity-60">
                {status === 'error' ? 'Qayta urinish' : 'Mikrofonni yoqish'}
              </button>
            </div>
          ) : (
            <>
              <div className="mt-3 flex items-stretch gap-4">
                {/* vertikal shkala */}
                <div className="relative w-14 shrink-0 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15" style={{ height: H }}>
                  <div className="absolute inset-x-0 bottom-0 transition-[height] duration-100"
                    style={{ height: `${level}%`, background: 'linear-gradient(to top, #2A9D8F 0%, #2A9D8F 45%, #DCAE4A 70%, #E2463F 100%)', backgroundSize: `100% ${H}px`, backgroundPosition: 'bottom' }} />
                  <div className="absolute inset-x-1 h-1 rounded-full bg-white/80 transition-[bottom] duration-300" style={{ bottom: `calc(${peak}% - 2px)` }} />
                  <div className="absolute inset-x-0 border-t-2 border-dashed border-white" style={{ bottom: `${limit}%` }}>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded bg-white px-1 text-[10px] font-black text-ink">chegara</span>
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-center justify-between text-center">
                  <div className={`text-6xl ${tone === 'loud' ? 'dp-wiggle' : ''}`}>{face}</div>
                  <div className="text-lg font-black leading-tight">{paused ? 'Pauza' : label}</div>
                  <div className="relative h-20 w-20">
                    <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                      <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="8" />
                      <circle cx="40" cy="40" r="34" fill="none" stroke="#DCAE4A" strokeWidth="8" strokeLinecap="round" strokeDasharray={2 * Math.PI * 34} strokeDashoffset={2 * Math.PI * 34 * (1 - progress)} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-2xl">⭐</div>
                  </div>
                  <div className="text-sm font-bold text-blue-100">{NOISE_STAR_SEC} soniya jim = 1 yulduz{mascotActiveClass ? ' (maskotga)' : ''}</div>
                  <div className="text-4xl font-black tabular-nums text-amber-300">{stars}</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-1">
                {NOISE_LEVELS.map((m) => (
                  <button key={m.id} onClick={() => setModeId(m.id)} className={`rounded-xl px-1 py-2 text-xs font-black leading-tight ${modeId === m.id ? 'bg-amber-400 text-ink' : 'bg-white/10 ring-1 ring-white/15 hover:bg-white/20'}`}>{m.name}</button>
                ))}
              </div>
              <label className="mt-3 block text-xs font-bold text-blue-100">
                Sezgirlik
                <input type="range" min="0" max="100" value={sens} onChange={(e) => setSens(+e.target.value)} className="mt-1 w-full accent-amber-400" />
              </label>
              <div className="mt-2 flex gap-1.5">
                <button onClick={() => setPaused(!paused)} className="flex-1 rounded-xl bg-white/10 px-2 py-2 text-sm font-black ring-1 ring-white/15 hover:bg-white/20">{paused ? <><Play size={14} className="inline" /> Davom</> : <><Pause size={14} className="inline" /> Pauza</>}</button>
                <button onClick={() => { setStars(0); st.current.quietStart = performance.now(); }} className="flex-1 rounded-xl bg-white/10 px-2 py-2 text-sm font-black ring-1 ring-white/15 hover:bg-white/20"><RotateCcw size={14} className="inline" /> Nol</button>
                <button onClick={() => { stop(); setStatus('idle'); setLevel(0); }} aria-label="Mikrofonni o‘chirish" data-tip="Mikrofonni o‘chirish" className="rounded-xl bg-white/10 px-2.5 py-2 ring-1 ring-white/15 hover:bg-white/20"><MicOff size={16} /></button>
              </div>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}

/* ---------- Real vaqt soati ---------- */
const UZ_WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
function useNow(interval = 1000) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}
const uzDate = (d) => `${UZ_WEEKDAYS[d.getDay()]}, ${d.getDate()}-${UZ_MONTHS[d.getMonth()]}`;
/** Kichik analog siferblat (sarlavha uchun) */
function MiniDial({ d, size = 26 }) {
  const h = d.getHours() % 12; const m = d.getMinutes(); const sec = d.getSeconds();
  const ha = (h + m / 60) * 30; const ma = (m + sec / 60) * 6;
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#1B2440" />
      <circle cx="20" cy="20" r="18" fill="none" stroke="#E8C673" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={20 + Math.sin((i * Math.PI) / 6) * 14} cy={20 - Math.cos((i * Math.PI) / 6) * 14} r={i % 3 ? 0.9 : 1.6} fill={i % 3 ? '#7FCFC4' : '#E8C673'} />)}
      <line x1="20" y1="20" x2={20 + Math.sin((ha * Math.PI) / 180) * 8} y2={20 - Math.cos((ha * Math.PI) / 180) * 8} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="20" y1="20" x2={20 + Math.sin((ma * Math.PI) / 180) * 12} y2={20 - Math.cos((ma * Math.PI) / 180) * 12} stroke="#E8C673" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="20" cy="20" r="2" fill="#E8C673" />
    </svg>
  );
}

function HeaderClock({ className = '' }) {
  const now = useNow();
  const [big, setBig] = useState(false);
  if (!now) return <span className={`h-11 w-[124px] ${className}`} />;
  const hh = pad2(now.getHours()); const mm = pad2(now.getMinutes());
  return (
    <>
      <button type="button" onClick={() => setBig(true)} className={`group h-11 items-center gap-2 rounded-xl border border-line bg-white pl-1.5 pr-3 transition hover:border-amber-400 hover:bg-amber-50 ${className}`} data-tip={`${uzDate(now)} • katta soat`} aria-label={`Soat ${hh}:${mm} — katta soatni ochish`}>
        <MiniDial d={now} size={30} />
        <span className="flex flex-col items-start leading-none">
          <span className="text-lg font-black tabular-nums text-ink">{hh}<span className="dp-blink">:</span>{mm}<span className="ml-0.5 text-xs font-bold text-slate-400">{pad2(now.getSeconds())}</span></span>
          <span className="mt-0.5 text-[10px] font-bold text-slate-500">{UZ_WEEKDAYS[now.getDay()]}, {now.getDate()}-{UZ_MONTHS[now.getMonth()].slice(0, 3)}</span>
        </span>
      </button>
      {big && typeof document !== 'undefined' && createPortal(<BigClock onClose={() => setBig(false)} />, document.body)}
    </>
  );
}

/** Proyektor uchun katta soat: milliy siferblat, raqamli vaqt, sana va tezkor taymer */
const BIG_TIMERS = [1, 3, 5, 10, 15, 20];
function BigClock({ onClose }) {
  const [now, setNow] = useState(() => new Date());
  const [end, setEnd] = useState(null); // taymer tugash vaqti (ms)
  const [total, setTotal] = useState(0);
  const [done, setDone] = useState(false);
  const boxRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => { setNow(new Date()); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = prev; };
  }, [onClose]);
  const left = end ? Math.max(0, end - now.getTime()) : 0;
  const lastSec = useRef(-1);
  useEffect(() => {
    if (!end) return;
    const sLeft = Math.ceil(left / 1000);
    if (sLeft !== lastSec.current) {
      lastSec.current = sLeft;
      if (sLeft <= 5 && sLeft > 0) playSound('tick');
      if (sLeft === 0 && !done) { setDone(true); playSound('boom'); setTimeout(() => playSound('win'), 500); }
    }
  }, [left, end, done]);
  const start = (min) => { setTotal(min * 60000); setEnd(Date.now() + min * 60000); setDone(false); lastSec.current = -1; };
  const add = (sec) => { if (end) { setEnd((e) => e + sec * 1000); setTotal((t) => t + sec * 1000); setDone(false); } };
  const stop = () => { setEnd(null); setDone(false); };
  const full = () => { const el = boxRef.current; if (document.fullscreenElement) document.exitFullscreen?.(); else el?.requestFullscreen?.().catch(() => {}); };

  const ms = now.getMilliseconds(); const sec = now.getSeconds() + ms / 1000; const min = now.getMinutes() + sec / 60; const hr = (now.getHours() % 12) + min / 60;
  const R = 200; const C = 220;
  const hand = (deg, len, w, color, back = 0) => {
    const a = (deg * Math.PI) / 180;
    return <line x1={C - Math.sin(a) * back} y1={C + Math.cos(a) * back} x2={C + Math.sin(a) * len} y2={C - Math.cos(a) * len} stroke={color} strokeWidth={w} strokeLinecap="round" />;
  };
  const frac = end && total ? left / total : 0;
  const ringR = R + 11; const ringL = 2 * Math.PI * ringR;
  const lm = Math.floor(left / 60000); const ls = Math.ceil((left % 60000) / 1000) % 60;
  const leftStr = `${lm}:${pad2(ls === 0 && left % 60000 > 0 ? 0 : ls)}`;
  const warn = end && left <= 10000;
  return (
    <div ref={boxRef} role="dialog" aria-modal="true" aria-label="Katta soat" className={`fixed inset-0 z-[86] overflow-y-auto text-white ${done ? 'bg-anor-600' : 'bg-ink'}`}>
      <div className="fixed inset-0"><ShaderBackdrop quality={0.4} colors={done ? ['#C4503F', '#7A2E55', '#E8C673'] : ['#2A4C9A', '#2A9D8F', '#E8C673']} bg={done ? '#4A1420' : '#0F1733'} /></div>
      <div className="dp-girih pointer-events-none fixed inset-0 opacity-20" />
      <div className="relative mx-auto flex min-h-full max-w-7xl flex-col px-4 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <span className="text-lg font-black text-amber-300">Katta soat</span>
          <span className="text-sm font-semibold text-blue-100">Proyektorda vaqtni ko‘rsatish va taymer</span>
          <button onClick={full} className="ml-auto flex h-12 items-center gap-2 rounded-2xl bg-white/10 px-4 text-base font-black ring-1 ring-white/20 hover:bg-white/20"><Maximize size={20} /> To‘liq ekran</button>
          <button onClick={onClose} aria-label="Yopish" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 hover:bg-white/20"><X size={26} /></button>
        </div>
        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-[auto_1fr]">
          <svg viewBox="0 0 440 440" className={`mx-auto w-[min(86vw,62vh,520px)] drop-shadow-[0_30px_50px_rgba(0,0,0,.45)] ${warn ? 'dp-mshake' : ''}`}>
            <defs>
              <radialGradient id="bcFace" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#24346B" /><stop offset="1" stopColor="#101B3D" /></radialGradient>
              <linearGradient id="bcGold" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#FFF0B8" /><stop offset=".5" stopColor="#E8C673" /><stop offset="1" stopColor="#A8761E" /></linearGradient>
            </defs>
            <circle cx={C} cy={C} r={R + 12} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="10" />
            {end && <circle cx={C} cy={C} r={ringR} fill="none" stroke={warn ? '#F27A6B' : '#7FCFC4'} strokeWidth="12" strokeLinecap="round" strokeDasharray={ringL} strokeDashoffset={ringL * (1 - frac)} transform={`rotate(-90 ${C} ${C})`} />}
            <circle cx={C} cy={C} r={R} fill="url(#bcFace)" stroke="url(#bcGold)" strokeWidth="8" />
            <g opacity=".18" transform={`translate(${C} ${C})`}>
              {Array.from({ length: 8 }).map((_, i) => <path key={i} d={starPath(150, 0.62)} transform={`rotate(${i * 5.6})`} fill="none" stroke="#E8C673" strokeWidth="1.2" />)}
            </g>
            {Array.from({ length: 60 }).map((_, i) => {
              const a = (i * 6 * Math.PI) / 180; const big = i % 5 === 0;
              return <line key={i} x1={C + Math.sin(a) * (R - (big ? 26 : 14))} y1={C - Math.cos(a) * (R - (big ? 26 : 14))} x2={C + Math.sin(a) * (R - 8)} y2={C - Math.cos(a) * (R - 8)} stroke={big ? '#E8C673' : 'rgba(255,255,255,.45)'} strokeWidth={big ? 4 : 1.6} strokeLinecap="round" />;
            })}
            {[12, 3, 6, 9].map((n, i) => { const a = (i * 90 * Math.PI) / 180; return <text key={n} x={C + Math.sin(a) * (R - 56)} y={C - Math.cos(a) * (R - 56) + 15} textAnchor="middle" fontSize="42" fontWeight="900" fill="#FBF7EF" fontFamily="Nunito Variable, Nunito, sans-serif">{n}</text>; })}
            {[1, 2, 4, 5, 7, 8, 10, 11].map((n) => { const a = (n * 30 * Math.PI) / 180; return <path key={n} d={starPath(9, 0.55)} transform={`translate(${C + Math.sin(a) * (R - 52)} ${C - Math.cos(a) * (R - 52)})`} fill="#7FCFC4" opacity=".85" />; })}
            {hand(hr * 30, 110, 14, '#FBF7EF', 18)}
            {hand(min * 6, 160, 9, 'url(#bcGold)', 22)}
            {hand(sec * 6, 175, 3.5, '#F27A6B', 34)}
            <circle cx={C} cy={C} r="14" fill="url(#bcGold)" /><circle cx={C} cy={C} r="5" fill="#F27A6B" />
          </svg>
          <div className="text-center lg:text-left">
            {end ? (
              <>
                <div className="text-lg font-black uppercase tracking-widest text-firuza-300">{done ? 'Vaqt tugadi!' : 'Taymer'}</div>
                <div className={`text-[clamp(4.5rem,13vw,11rem)] font-black leading-none tabular-nums ${warn ? 'text-anor-100' : 'text-white'} ${done ? 'dp-blink' : ''}`}>{leftStr}</div>
                <div className="mt-2 text-2xl font-bold tabular-nums text-blue-100">Hozir {pad2(now.getHours())}:{pad2(now.getMinutes())}</div>
              </>
            ) : (
              <>
                <div className="text-[clamp(4.5rem,13vw,11rem)] font-black leading-none tabular-nums">{pad2(now.getHours())}<span className="dp-blink text-amber-300">:</span>{pad2(now.getMinutes())}<span className="ml-2 text-[0.38em] text-amber-300">{pad2(now.getSeconds())}</span></div>
                <div className="mt-3 text-3xl font-black text-amber-200">{UZ_WEEKDAYS[now.getDay()]}</div>
                <div className="text-2xl font-bold text-blue-100">{now.getDate()}-{UZ_MONTHS[now.getMonth()]}, {now.getFullYear()}-yil</div>
              </>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {BIG_TIMERS.map((m) => (
                <button key={m} onClick={() => start(m)} className="dp-btn rounded-2xl bg-white/10 px-5 py-3 text-xl font-black ring-1 ring-white/20 hover:bg-white/20">{m} daq</button>
              ))}
            </div>
            {end && (
              <div className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
                <button onClick={() => add(-30)} className="rounded-2xl bg-white/10 px-4 py-2.5 text-lg font-black ring-1 ring-white/20 hover:bg-white/20">−30 s</button>
                <button onClick={() => add(30)} className="rounded-2xl bg-white/10 px-4 py-2.5 text-lg font-black ring-1 ring-white/20 hover:bg-white/20">+30 s</button>
                <button onClick={stop} className="rounded-2xl bg-amber-400 px-5 py-2.5 text-lg font-black text-ink hover:bg-amber-300">Taymerni to‘xtatish</button>
              </div>
            )}
          </div>
        </div>
        {done && <Confetti count={80} />}
      </div>
    </div>
  );
}

/** «Asboblar» — sarlavhadagi kichik tugmalar bitta menyuga yig‘ilgan (2026-12-15) */
function ToolsMenu({ sound, bigCur, noise, isFs, toggleFs, onHelp }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  const Row = ({ icon: I, label, hint, on, onClick, tone = 'text-blue-700', aria }) => (
    <button type="button" role="menuitemcheckbox" aria-checked={on === undefined ? undefined : !!on} aria-label={aria || label} onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-amber-50">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${on ? 'bg-firuza-500 text-white' : `bg-ganch ${tone}`}`}><I size={19} /></span>
      <span className="min-w-0 flex-1"><span className="block text-base font-black text-ink">{label}</span>{hint && <span className="block truncate text-xs font-semibold text-slate-500">{hint}</span>}</span>
      {on !== undefined && <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${on ? 'bg-firuza-500' : 'bg-slate-300'}`}><span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? 'left-[1.375rem]' : 'left-0.5'}`} /></span>}
    </button>
  );
  const dot = !sound ? 'bg-anor-500' : noise ? 'bg-firuza-500' : null;
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open} aria-label="Asboblar" data-tip="Asboblar"
        className={`relative inline-flex h-11 items-center gap-2 rounded-xl border bg-white px-3 text-base font-black text-ink transition hover:border-amber-400 ${open ? 'border-amber-400' : 'border-line'}`}>
        <SlidersHorizontal size={20} className="text-blue-700" /> <span className="hidden md:inline">Asboblar</span>
        {dot && <span className={`absolute -right-1 -top-1 h-3 w-3 rounded-full ring-2 ring-white ${dot}`} />}
      </button>
      {open && (
        <div role="menu" className="dp-pop absolute right-0 top-[calc(100%+8px)] z-50 w-80 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgba(27,36,64,.45)]">
          <div className="px-3 pb-1 pt-1.5 text-xs font-black uppercase tracking-widest text-slate-400">Sinf uchun</div>
          <Row icon={Ear} label="Sinf tinchligi" hint="Mikrofon shovqinni o‘lchaydi" on={noise} onClick={() => setNoiseOpen(!noise)} tone="text-firuza-700" />
          <Row icon={isFs ? Minimize : Maximize} label={isFs ? 'To‘liq ekrandan chiqish' : 'To‘liq ekran'} hint="Proyektor uchun" onClick={() => { setOpen(false); toggleFs?.(); }} />
          <Row icon={MousePointer2} label="Katta kursor" hint="Proyektorda sichqoncha yaxshi ko‘rinadi" on={bigCur} onClick={() => setBigCursor(!bigCur)} />
          <Row icon={HandHeart} label="Chapak" hint="Butun sinf olqishi — o‘quvchini rag‘batlang" onClick={() => { if (!soundOn) setSoundOn(true); playSound('chapak'); }} tone="text-anor-600" />
          <Row icon={sound ? Volume2 : VolumeX} label="Ovoz" hint={sound ? 'O‘yin ovozlari yoqilgan' : 'Ovozlar o‘chirilgan'} on={sound} onClick={() => setSoundOn(!sound)} aria={sound ? 'Ovozni o‘chirish' : 'Ovozni yoqish'} />
          <div className="my-1 border-t border-line" />
          <div className="px-3 pb-1 pt-1.5 text-xs font-black uppercase tracking-widest text-slate-400">Alifbo</div>
          <div className="px-2 pb-2"><AlphabetSwitch size="sm" className="w-full [&>button]:flex-1" /></div>
          {onHelp && (
            <>
              <div className="my-1 border-t border-line" />
              <Row icon={CircleHelp} label="Qo‘llanma" hint="Dars play qanday ishlaydi" onClick={() => { setOpen(false); onHelp(); }} />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Header({ teacher, crumbs, onHome, onLogout, isFs, toggleFs, onHelp, onBoard, onSubs, guest }) {
  const sound = useSoundOn();
  const bigCur = useBigCursor();
  const noise = useNoiseOpen();
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    if (!menu) return undefined;
    const close = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false); };
    const esc = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [menu]);
  const ex = teacher && onSubs ? expiryInfo(teacher) : null;
  const exCls = ex && { none: 'text-slate-500', ok: 'text-firuza-700', soon: 'text-amber-700', expired: 'text-rose-600' }[ex.tone];
  const iconBtn = 'flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-amber-50 hover:text-ink';
  const item = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-base font-bold text-ink transition hover:bg-amber-50';
  const run = (fn) => () => { setMenu(false); fn?.(); };
  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-3 md:px-8">
        <button onClick={onHome} aria-label="Bosh sahifa" className="shrink-0">
          <Logo size={38} textClass="text-xl" />
        </button>

        {crumbs.length > 0 && (
          <nav aria-label="Joylashuv" className="ml-2 hidden min-w-0 flex-1 items-center border-l border-line pl-4 2xl:flex">
            <ol className="flex min-w-0 items-center gap-1.5 text-base">
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={i} className={`flex min-w-0 items-center gap-1.5 ${last ? 'shrink' : 'shrink-0'}`}>
                    {i > 0 && <ChevronRight size={16} className="shrink-0 text-slate-300" strokeWidth={3} />}
                    <span className={`truncate ${last ? 'font-extrabold text-ink' : 'font-semibold text-slate-500'}`} title={c}>{c}</span>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <HeaderClock className="hidden xl:inline-flex" />
          {onBoard && (
            <button onClick={onBoard} aria-label="Doska" data-tip="Doska"
              className={`dp-btn ${guest ? 'hidden sm:inline-flex' : 'inline-flex'} h-11 items-center gap-2 rounded-xl bg-firuza-500 px-3 text-base font-black text-white hover:bg-firuza-600 md:px-4`}>
              <PenLine size={20} /> <span className="hidden md:inline">Doska</span>
            </button>
          )}

          <ToolsMenu sound={sound} bigCur={bigCur} noise={noise} isFs={isFs} toggleFs={toggleFs} onHelp={onHelp} />

          {guest ? (
            <>
              <span className="hidden h-11 items-center rounded-xl border border-amber-300 bg-amber-50 px-3 text-sm font-extrabold text-amber-800 xl:inline-flex">Mehmon rejimi</span>
              <button onClick={onLogout} aria-label="Kirish" className="dp-btn inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-3 text-base font-black text-white hover:bg-blue-700 sm:px-4">
                <LogIn size={20} /> <span className="hidden sm:inline">Kirish</span>
              </button>
            </>
          ) : teacher && teacher.name && (
            <div ref={menuRef} className="relative">
              <button type="button" onClick={() => setMenu((v) => !v)} aria-haspopup="menu" aria-expanded={menu}
                className={`flex h-11 items-center gap-2 rounded-xl border bg-white pl-1.5 pr-2 text-left transition hover:border-amber-400 ${menu ? 'border-amber-400' : 'border-line'}`}>
                <DoppiIcon size={34} className="shrink-0" />
                <span className="hidden max-w-[11rem] leading-tight md:block">
                  <span className="block truncate text-sm font-extrabold text-ink">{teacher.name}</span>
                  {ex ? <span className={`block truncate text-xs font-bold ${exCls}`}>Obuna: {ex.text}</span> : <span className="block truncate text-xs text-slate-500">{teacher.school}</span>}
                </span>
                <ChevronDown size={18} className={`shrink-0 text-slate-400 transition ${menu ? 'rotate-180' : ''}`} />
              </button>
              {menu && (
                <div role="menu" className="dp-pop absolute right-0 top-[calc(100%+8px)] w-72 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-20px_rgba(27,36,64,.45)]">
                  <div className="rounded-xl bg-paper px-3 py-3">
                    <div className="truncate text-base font-black text-ink">{teacher.name}</div>
                    <div className="truncate text-sm text-slate-500">{teacher.school}</div>
                    {ex && <div className={`mt-1 text-sm font-bold ${exCls}`}>Obuna: {ex.text}</div>}
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {onSubs && <button role="menuitem" onClick={run(onSubs)} className={item}><CalendarDays size={20} className="text-amber-600" /> Obunalarim</button>}
                  </div>
                  <div className="my-1 border-t border-line" />
                  <button role="menuitem" onClick={run(onLogout)} className={`${item} text-rose-600 hover:bg-rose-50`}><LogOut size={20} /> Chiqish</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="dp-atlas-thin" aria-hidden="true" />
    </header>
  );
}

/* ============================================================
   4. MA’LUMOTLAR OMBORI (mock), KIRISH VA ADMIN PANELI
   ------------------------------------------------------------
   Hozircha barcha ma’lumot brauzerning localStorage’ida saqlanadi
   (bitta kompyuter ichida umumiy). Supabase ulanganda faqat
   loadDb / saveDb funksiyalari almashtiriladi. Taxminiy jadvallar:
     teachers(id, login unique, password_hash, name, school, region, subject, created_at)
     classes(id, school, grade, letter, students text[], created_by → teachers.id, updated_at,
             unique(school, grade, letter))
   ============================================================ */

const DB_KEY = 'darsplay_db_v1';
const SESSION_KEY = 'darsplay_session_v1';
const CLASS_LETTERS = ['A', 'B', 'V', 'G', 'D', 'E', 'J', 'Z'];

const normSchool = (s = '') => s.trim().toLowerCase().replace(/\s+/g, ' ');
const classLabel = (c) => (c ? `${c.grade}-${c.letter}` : '');
const uid = (p) => `${p}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;

function genPassword() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  return Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

const CYR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm',
  н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 's', ч: 'ch', ш: 'sh', щ: 'sh',
  ъ: '', ь: '', ы: 'i', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'q', ғ: 'g', ҳ: 'h',
};

function suggestLogin(name = '') {
  const s = [...name.toLowerCase()].map((ch) => (CYR[ch] !== undefined ? CYR[ch] : ch)).join('');
  const parts = s.replace(/[^a-z\s-]/g, '').split(/[\s-]+/).filter(Boolean);
  if (!parts.length) return '';
  return (parts[0] + (parts[1] ? '.' + parts[1][0] : '')).slice(0, 20);
}

function seedDb() {
  const teacher = {
    id: 't_demo', login: 'demo', password: 'demo123', name: 'Karimova Dilfuza',
    school: '45-maktab', region: 'Toshkent shahri', subject: DEFAULT_PACKAGE, createdAt: 0,
  };
  return {
    version: 1,
    admin: { login: 'admin', password: 'admin123' },
    teachers: [teacher],
    classes: [
      { id: 'c_demo', school: '45-maktab', grade: 8, letter: 'A', students: [...DEFAULT_ROSTER], createdBy: 't_demo', createdByName: teacher.name, updatedAt: 0 },
    ],
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      if (d && d.admin && Array.isArray(d.teachers) && Array.isArray(d.classes)) return d;
    }
  } catch { /* localStorage mavjud emas */ }
  return seedDb();
}

function saveDb(d) {
  try { localStorage.setItem(DB_KEY, JSON.stringify(d)); } catch { /* */ }
}

function parseStudents(text) {
  return Array.from(new Set(text.split('\n').map((s) => s.trim()).filter(Boolean)));
}

function copyText(text) {
  try { navigator.clipboard?.writeText(text); return true; } catch { return false; }
}

/* ---------- Supabase (ulangan bo‘lsa) ---------- */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const LOGIN_DOMAIN = 'darsplay.uz';
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const REMOTE = !!supabase; // false bo‘lsa — demo rejim (localStorage)

const loginToEmail = (login) => `${login.trim().toLowerCase()}@${LOGIN_DOMAIN}`;
const errText = (e) => e?.message || String(e || 'Noma’lum xato');
const mapTeacherRow = (r) => ({
  id: r.id, login: r.login, name: r.name, school: r.school, region: r.region || '',
  subject: r.subject || '', grades: Array.isArray(r.grades) ? r.grades.map(Number) : null,
  access: r.access && typeof r.access === 'object' ? r.access : null, expiresAt: r.expires_at || null,
  role: r.role, createdAt: Date.parse(r.created_at) || 0,
});
const mapClassRow = (r) => ({
  id: r.id, school: r.school, grade: r.grade, letter: r.letter, students: r.students || [], seating: r.seating || null,
  createdBy: r.created_by, createdByName: r.created_by_name, updatedAt: Date.parse(r.updated_at) || 0,
});

const mapSetRow = (r) => ({
  id: r.id, ownerId: r.owner_id, ownerName: r.owner_name, school: r.school, subject: r.subject, grade: r.grade,
  title: r.title, shared: r.shared, data: r.data || {}, updatedAt: Date.parse(r.updated_at) || 0,
});

async function remoteProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) throw error;
  return data;
}

async function remoteLoadData(profile) {
  const { data: classes, error: cErr } = await supabase.from('classes').select('*').order('grade').order('letter');
  if (cErr) throw cErr;
  let teachers = [mapTeacherRow(profile)];
  if (profile.role === 'admin') {
    const { data, error } = await supabase.from('profiles').select('*').eq('role', 'teacher').order('school').order('name');
    if (error) throw error;
    teachers = data.map(mapTeacherRow);
  }
  const { data: sets, error: sErr } = await supabase.from('custom_sets').select('*').order('updated_at', { ascending: false });
  if (sErr) throw sErr;
  let myClasses = null;
  if (profile.role !== 'admin') {
    const { data: ct, error: ctErr } = await supabase.from('class_teachers').select('class_id').eq('teacher_id', profile.id);
    myClasses = ctErr ? null : (ct || []).map((r) => r.class_id); // null — jadval yo‘q/xato: cheklamaymiz
    mascotRemoteSync((classes || []).filter((c) => !myClasses || myClasses.includes(c.id) || c.created_by === profile.id).map((c) => c.id));
  }
  return {
    version: 1,
    admin: { login: profile.role === 'admin' ? profile.login : 'admin', password: '' },
    teachers,
    classes: (classes || []).map(mapClassRow),
    customSets: (sets || []).map(mapSetRow),
    myClasses,
  };
}

// Administrator amallari — bazadagi himoyalangan funksiyalar (RPC) orqali.
// Har bir funksiya ichida chaqiruvchi admin ekani tekshiriladi; maxfiy kalit kerak emas.
async function adminApi(action, p = {}) {
  const calls = {
    createTeacher: () => supabase.rpc('admin_create_teacher', {
      p_login: p.login, p_password: p.password, p_name: p.name, p_school: p.school,
      p_region: p.region || null, p_subject: p.subject || null, p_grades: Array.isArray(p.grades) ? p.grades : null,
      p_access: p.access || null, p_expires_at: p.expiresAt || null,
    }),
    updateTeacher: () => supabase.rpc('admin_update_teacher', {
      p_id: p.id, p_login: p.login, p_name: p.name, p_school: p.school,
      p_region: p.region || null, p_subject: p.subject || null, p_password: p.password || null,
      p_grades: Array.isArray(p.grades) ? p.grades : null,
      p_access: p.access || null, p_expires_at: p.expiresAt || null,
    }),
    resetPassword: () => supabase.rpc('admin_reset_password', { p_id: p.id, p_password: p.password }),
    deleteTeacher: () => supabase.rpc('admin_delete_teacher', { p_id: p.id }),
  };
  if (!calls[action]) throw new Error('Noma’lum amal');
  const { data, error } = await calls[action]();
  if (error) throw new Error(/fetch|network/i.test(error.message) ? 'Serverga ulanib bo‘lmadi' : error.message);
  return data;
}

const inputCls = 'w-full rounded-2xl border-2 border-slate-200 bg-white px-5 py-4 text-xl text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100';

function Field({ label, children, error }) {
  return (
    <div>
      <label className="mb-2 block text-lg font-bold text-blue-950">{label}</label>
      {children}
      {error && <p data-err="1" className="mt-1 text-base font-semibold text-rose-600">{error}</p>}
    </div>
  );
}

/* ---------- Kirish ekrani ---------- */
/* ---------- Bosh sahifa (kirishdan oldin) — «Butun dars — bitta ekranda» (2026-12) ---------- */
function useCountUp(target, ms = 1400) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf; const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function SectionHead({ kicker, title, sub, light }) {
  return (
    <div className="dp-reveal mx-auto max-w-3xl text-center">
      <span className={`dp-kicker inline-flex items-center gap-2 ${light ? 'text-amber-300' : 'text-amber-600'}`}><Doodle kind="sparkle" size={18} color={light ? '#E8C673' : '#C8962F'} /> {kicker}</span>
      <h2 className={`mt-3 text-3xl md:text-5xl font-black leading-tight tracking-tight ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      <KoshinDivider light={light} className="mt-5" />
      {sub && <p className={`mt-5 text-lg md:text-xl font-semibold ${light ? 'text-blue-100' : 'text-slate-600'}`}>{sub}</p>}
    </div>
  );
}

function HeroStat({ value, suffix = '', label }) {
  const v = useCountUp(value);
  return (
    <div className="px-4 first:pl-0 sm:px-6">
      <div className="text-3xl font-black tabular-nums leading-none text-ink sm:text-4xl">{v}{suffix}</div>
      <div className="mt-1.5 text-sm font-bold leading-tight text-slate-500">{label}</div>
    </div>
  );
}

/* 45 daqiqalik dars bosqichlari — hero’dagi «dars lentasi» */
const LESSON_PHASES = [
  { id: 'explain', t: 'Tushuntirish', m: 15, icon: Presentation, color: '#233F84' },
  { id: 'ask', t: 'Savol-javob', m: 8, icon: MessageCircleQuestion, color: '#2A9D8F' },
  { id: 'pick', t: 'Tanlash', m: 4, icon: Disc3, color: '#C8962F' },
  { id: 'practice', t: 'Mustahkamlash', m: 13, icon: Users, color: '#C4503F' },
  { id: 'result', t: 'Natija', m: 5, icon: Trophy, color: '#775C9E' },
];
const REEL_MS = 4600;

function ReelScreen({ id }) {
  if (id === 'explain') {
    return (
      <div className="flex h-full">
        <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-7">
          <span className="dp-kicker text-amber-600">Ona tili • 8-sinf</span>
          <div className="mt-1 text-2xl font-black leading-tight text-ink sm:text-4xl">Undalma</div>
          <div className="dp-reel-up mt-2 rounded-xl border-l-4 border-amber-400 bg-amber-50 px-3 py-2 text-[11px] font-bold leading-snug text-amber-900 sm:mt-4 sm:text-base" style={{ animationDelay: '.15s' }}>
            <b className="font-black">Qoida:</b> nutq qaratilgan shaxsni bildiruvchi so‘z — undalma. U vergul bilan ajratiladi.
          </div>
          <div className="mt-2 space-y-1 text-xs font-bold text-slate-700 sm:mt-4 sm:space-y-2 sm:text-lg">
            <p className="dp-reel-up" style={{ animationDelay: '.55s' }}><span className="dp-reel-hl">Do‘stim</span>, kitobni o‘qib chiqdingmi?</p>
            <p className="dp-reel-up" style={{ animationDelay: '.85s' }}>Vaqtni qadrla, <span className="dp-reel-hl" style={{ animationDelay: '1.5s' }}>o‘g‘lim</span>.</p>
          </div>
        </div>
        <div className="hidden w-[40%] shrink-0 items-center p-4 pl-0 sm:flex"><Scene id="maktub" className="w-full" /></div>
      </div>
    );
  }
  if (id === 'ask') {
    return (
      <div className="flex h-full flex-col justify-center p-4 sm:p-7">
        <span className="dp-kicker text-firuza-600">Sinf ovoz beradi</span>
        <div className="mt-1 text-lg font-black leading-tight text-ink sm:text-3xl">Qaysi yozuv to‘g‘ri?</div>
        <div className="mt-3 space-y-2 sm:mt-5 sm:space-y-3">
          {[['A', 'Do‘stim, bu yoqqa kel!', 78, true], ['B', 'Do‘stim bu yoqqa kel!', 22, false]].map(([l, t, p, ok], n) => (
            <div key={l} className={`relative overflow-hidden rounded-xl border bg-white ${ok ? 'border-firuza-300' : 'border-line'}`}>
              <div className={`dp-reel-grow absolute inset-y-0 left-0 ${ok ? 'bg-firuza-100' : 'bg-slate-100'}`} style={{ width: `${p}%`, animationDelay: `${0.3 + n * 0.15}s` }} />
              <div className="relative flex items-center gap-2 px-2.5 py-1.5 sm:gap-3 sm:px-4 sm:py-3">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black sm:h-8 sm:w-8 sm:text-base ${ok ? 'bg-firuza-500 text-white' : 'bg-slate-200 text-slate-600'}`}>{l}</span>
                <span className="min-w-0 flex-1 truncate text-xs font-extrabold text-ink sm:text-lg">{t}</span>
                <span className="text-xs font-black tabular-nums text-slate-600 sm:text-lg">{p}%</span>
                {ok && <CheckCircle2 size={20} className="dp-reel-pop shrink-0 text-firuza-600" style={{ animationDelay: '1.3s' }} />}
              </div>
            </div>
          ))}
        </div>
        <div className="dp-reel-up mt-3 flex items-start gap-2 rounded-xl bg-ink px-3 py-2 text-[11px] font-bold leading-snug text-amber-200 sm:mt-4 sm:text-sm" style={{ animationDelay: '1.7s' }}>
          <Lightbulb size={16} className="mt-0.5 shrink-0" /> Undalma gap boshida kelsa, undan keyin vergul qo‘yiladi.
        </div>
      </div>
    );
  }
  if (id === 'pick') {
    const cols = ['#233F84', '#DCAE4A', '#2A9D8F', '#C4503F', '#3D60B0', '#E8C673', '#1E6964', '#775C9E'];
    const grad = `conic-gradient(${cols.map((c, n) => `${c} ${n * 45}deg ${(n + 1) * 45}deg`).join(',')})`;
    return (
      <div className="relative flex h-full items-center justify-center gap-5 overflow-hidden bg-ink p-4 sm:gap-10">
        <div className="dp-girih pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute left-1/4 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="relative shrink-0">
          <div className="absolute -top-1.5 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[9px] border-t-[16px] border-x-transparent border-t-amber-300" />
          <div className="dp-reel-wheel relative h-28 w-28 rounded-full ring-4 ring-amber-300/80 sm:h-48 sm:w-48" style={{ background: grad }}>
            <div className="absolute inset-0 m-auto h-8 w-8 rounded-full bg-paper ring-2 ring-amber-300 sm:h-12 sm:w-12" />
          </div>
        </div>
        <div className="relative text-white">
          <div className="flex flex-wrap gap-1">
            {PICKERS.map((pk, n) => (
              <span key={pk.id} className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black sm:text-xs ${n === 0 ? 'bg-amber-300 text-ink' : 'bg-white/10 text-blue-100'}`}><pk.icon size={12} /> {pk.name}</span>
            ))}
          </div>
          <div className="mt-3 text-xs font-bold text-blue-200 sm:mt-5 sm:text-base">Javob beradi:</div>
          <div className="dp-reel-pop text-3xl font-black text-amber-300 sm:text-5xl" style={{ animationDelay: '2.4s' }}>Madina!</div>
          <div className="dp-reel-up mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-blue-100 sm:text-xs" style={{ animationDelay: '2.7s' }}><Check size={12} strokeWidth={3} /> Takrorlanmasin</div>
        </div>
      </div>
    );
  }
  if (id === 'practice') {
    return (
      <div className="flex h-full flex-col p-3 sm:p-6">
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center justify-between rounded-xl bg-blue-50 px-3 py-1.5 ring-2 ring-blue-500 sm:py-2.5">
            <span className="text-xs font-extrabold text-blue-700 sm:text-base">Lochinlar</span><span className="text-lg font-black tabular-nums text-blue-900 sm:text-3xl">50</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-rose-50 px-3 py-1.5 sm:py-2.5">
            <span className="text-xs font-extrabold text-rose-600 sm:text-base">Burgutlar</span><span className="text-lg font-black tabular-nums text-rose-700 sm:text-3xl">35</span>
          </div>
        </div>
        <div className="dp-girih relative mt-2 flex flex-1 flex-col items-center justify-center rounded-2xl bg-blue-700 p-3 text-center text-white sm:mt-3">
          <div className="text-[11px] font-bold text-blue-100 sm:text-base">Gapdagi undalmani toping</div>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-sm font-black sm:mt-4 sm:gap-2 sm:text-2xl">
            {['Ustoz,', 'bugun', 'test', 'bo‘ladimi?'].map((w, n) => (
              <span key={w} className={`rounded-lg px-2 py-1 sm:px-3 sm:py-1.5 ${n === 0 ? 'dp-reel-right' : 'bg-white/10'}`}>{w}</span>
            ))}
          </div>
          <div className="dp-reel-pop mt-2 rounded-full bg-amber-300 px-3 py-0.5 text-xs font-black text-ink sm:mt-4 sm:text-base" style={{ animationDelay: '1.2s' }}>+10 ball • Lochinlar</div>
        </div>
      </div>
    );
  }
  const podium = [['Burgutlar', 62, 'bg-blue-500', 2], ['Lochinlar', 88, 'bg-amber-400', 1], ['Laylaklar', 44, 'bg-firuza-500', 3]];
  return (
    <div className="relative flex h-full items-end justify-center gap-3 bg-gradient-to-b from-amber-50 to-paper px-4 pt-4 sm:gap-8">
      <div className="mb-3 flex flex-col items-center self-center">
        <MascotArt stage={3} color="kokbori" mood="happy" wear={mascotUnlocked(MASCOT_STAGES[3].at)} size={150} className="h-24 w-24 sm:h-40 sm:w-40" />
        <span className="dp-reel-pop -mt-1 rounded-full bg-ink px-3 py-1 text-[10px] font-black text-amber-300 sm:text-sm" style={{ animationDelay: '.9s' }}>+3 ⭐ sinf yulduzi</span>
      </div>
      <div className="flex h-[78%] items-end gap-1.5 sm:gap-2.5">
        {podium.map(([n, h, bg, place], i) => (
          <div key={n} className="flex h-full w-14 flex-col items-center justify-end sm:w-24">
            {place === 1 && <Crown size={22} className="dp-reel-pop mb-1 text-amber-500" style={{ animationDelay: '1s' }} />}
            <span className="mb-1 truncate text-[10px] font-black text-ink sm:text-sm">{n}</span>
            <div className={`dp-reel-grow-y flex w-full justify-center rounded-t-xl pt-1.5 text-lg font-black text-white sm:text-3xl ${bg}`} style={{ height: `${h}%`, animationDelay: `${0.15 + i * 0.12}s` }}>{place}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LessonReel() {
  const [i, setI] = useState(0);
  const [k, setK] = useState(0);
  const [hover, setHover] = useState(false);
  const [seen, setSeen] = useState(true);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([en]) => setSeen(en.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const go = (n) => { setI(n); setK((x) => x + 1); };
  const next = () => go((i + 1) % LESSON_PHASES.length);
  const ph = LESSON_PHASES[i];
  const start = LESSON_PHASES.slice(0, i).reduce((a, p) => a + p.m, 0);
  const paused = hover || !seen;
  return (
    <div ref={ref} className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative rounded-[1.9rem] bg-ink p-2 shadow-[0_50px_90px_-40px_rgba(16,28,59,.7)] ring-1 ring-black/5 sm:p-2.5">
        <div className="flex items-center gap-2 px-3 pb-2 pt-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-anor-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-firuza-500" />
          <span className="ml-2 truncate text-[11px] font-bold text-slate-400 sm:text-xs">Proyektor • 8-A sinf • {ph.t}</span>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-black tabular-nums text-amber-300 sm:text-xs"><Clock size={12} /> {start}–{start + ph.m} daq</span>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-paper">
          <div key={`${i}-${k}`} className="dp-reel-in absolute inset-0"><ReelScreen id={ph.id} /></div>
        </div>
      </div>
      <div className="mt-5 flex gap-1.5 sm:gap-2" role="tablist" aria-label="Dars bosqichlari">
        {LESSON_PHASES.map((p, n) => (
          <button key={p.id} type="button" role="tab" aria-selected={n === i} onClick={() => go(n)} style={{ flexGrow: p.m + 4, flexBasis: 0 }} className="group min-w-0 text-left">
            <div className="relative h-1.5 overflow-hidden rounded-full bg-ink/10 transition group-hover:bg-ink/20">
              {n < i && <div className="absolute inset-0 rounded-full" style={{ background: p.color }} />}
              {n === i && (
                <div key={k} onAnimationEnd={next} className="dp-reel-bar absolute inset-0 rounded-full"
                  style={{ background: p.color, animationDuration: `${REEL_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
              )}
            </div>
            <div className={`mt-2 flex items-center gap-1 text-[11px] font-extrabold sm:text-sm ${n === i ? 'text-ink' : 'text-slate-400 group-hover:text-slate-600'}`}>
              <p.icon size={14} className="hidden shrink-0 sm:block" style={n === i ? { color: p.color } : undefined} /><span className="truncate">{p.t}</span>
            </div>
            <div className="hidden text-[11px] font-bold text-slate-400 sm:block">{p.m} daqiqa</div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* Darslikdagi haqiqiy mavzular — cheksiz lenta */
function TopicMarquee() {
  const rows = useMemo(() => {
    const all = [];
    SUBJECTS.forEach((sj) => Object.entries(CONTENT[sj.id] || {}).forEach(([g, arr]) => arr.forEach((t) => {
      if (!t.title || /BSB|CHSB|summativ|Mustahkamlash|Takrorlash|tahlil|Nazorat/i.test(t.title) || t.title.length > 46) return;
      all.push({ id: `${sj.id}-${t.id}`, g, s: sj.name, t: t.title, e: t.theme?.emoji || '📘' });
    })));
    const pick = (off) => all.filter((_, n) => n % 7 === off).slice(0, 24);
    return [pick(2), pick(5)];
  }, []);
  return (
    <div className="dp-marquee-wrap dp-fade-x space-y-3 overflow-hidden py-1">
      {rows.map((row, r) => (
        <div key={r} className={`dp-marquee ${r ? 'rev' : ''}`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-3 pr-3" aria-hidden={dup ? 'true' : undefined}>
              {row.map((x) => (
                <span key={x.id} className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-base font-bold text-ink shadow-[0_6px_16px_-12px_rgba(27,36,64,.4)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ganch text-lg">{x.e}</span>
                  <span className="whitespace-nowrap">{x.t}</span>
                  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-black ${x.s === 'Adabiyot' ? 'bg-anor-100 text-anor-600' : 'bg-blue-50 text-blue-700'}`}>{x.s} • {x.g}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* Bento: «Slaydlar» kartasidagi namunalar */
const SLIDE_KINDS = [
  { id: 'rule', t: 'Qoida', icon: Lightbulb },
  { id: 'table', t: 'Jadval', icon: Grid3x3 },
  { id: 'audio', t: 'Audiomatn', icon: Headphones },
  { id: 'task', t: 'Topshiriq', icon: Timer },
];
function SlideSample({ id }) {
  if (id === 'rule') {
    return (
      <div className="p-5 sm:p-7">
        <span className="dp-kicker text-amber-600">8-sinf • Gap bo‘laklari</span>
        <div className="mt-1 text-2xl font-black text-ink sm:text-3xl">Kirish so‘zlar</div>
        <div className="mt-4 rounded-xl border-l-4 border-amber-400 bg-amber-50 px-4 py-3 text-base font-bold text-amber-900">So‘zlovchining fikrga munosabatini bildiradi va vergul bilan ajratiladi.</div>
        <div className="mt-4 space-y-2 text-lg font-bold text-slate-700">
          <p><span className="dp-marker">Albatta</span>, bu ishni birga bajaramiz.</p>
          <p>Bugun, <span className="dp-marker">shubhasiz</span>, havo iliq bo‘ladi.</p>
        </div>
      </div>
    );
  }
  if (id === 'table') {
    return (
      <div className="p-5 sm:p-7">
        <span className="dp-kicker text-amber-600">Takrorlaymiz</span>
        <div className="mt-1 text-2xl font-black text-ink sm:text-3xl">Gap bo‘laklari</div>
        <div className="mt-4 overflow-hidden rounded-xl border border-line text-base">
          <div className="grid grid-cols-2 bg-blue-700 font-black text-white"><span className="px-4 py-2">Bo‘lak</span><span className="px-4 py-2">So‘rog‘i</span></div>
          {[['Ega', 'kim? nima?'], ['Kesim', 'nima qildi? qanday?'], ['To‘ldiruvchi', 'kimni? nimaga?'], ['Hol', 'qayerda? qachon?']].map(([a, b], n) => (
            <div key={a} className={`grid grid-cols-2 font-bold ${n % 2 ? 'bg-paper' : 'bg-white'}`}><span className="px-4 py-2 text-ink">{a}</span><span className="px-4 py-2 text-slate-600">{b}</span></div>
          ))}
        </div>
      </div>
    );
  }
  if (id === 'audio') {
    return (
      <div className="p-5 sm:p-7">
        <span className="dp-kicker text-amber-600">Tinglab tushunish</span>
        <div className="mt-1 text-2xl font-black text-ink sm:text-3xl">Darslikdagi audiomatn</div>
        <div className="dp-girih-ink mt-5 flex items-center gap-4 rounded-2xl bg-ink p-4 text-white">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber-400 text-ink"><Pause size={26} /></span>
          <div className="min-w-0 flex-1">
            <div className="text-base font-black">Darslik, 44-bet • 3-audio</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full w-2/5 rounded-full bg-amber-300" /></div>
            <div className="mt-1.5 flex justify-between text-xs font-bold text-slate-300"><span>1:12</span><span>0.75× • 1× • 1.25×</span><span>2:58</span></div>
          </div>
          <span className="hidden h-7 items-end gap-1 sm:flex">{[0, 1, 2, 3].map((n) => <span key={n} className="dp-eq w-1.5 rounded-full bg-firuza-300" style={{ animationDelay: `${n * 0.15}s` }} />)}</span>
        </div>
        <p className="mt-4 text-base font-semibold text-slate-500">Audio darslikning rasmiy manbasidan ijro etiladi — qo‘shimcha dastur kerak emas.</p>
      </div>
    );
  }
  return (
    <div className="p-5 sm:p-7">
      <span className="dp-kicker text-amber-600">Jamoaviy topshiriq</span>
      <div className="mt-1 text-2xl font-black text-ink sm:text-3xl">3 daqiqada bajaring</div>
      <div className="mt-4 flex items-center gap-5">
        <div className="relative h-24 w-24 shrink-0">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="#E2D7C2" strokeWidth="9" /><circle cx="50" cy="50" r="42" fill="none" stroke="#C4503F" strokeWidth="9" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="92" /></svg>
          <span className="absolute inset-0 flex items-center justify-center text-xl font-black tabular-nums text-ink">1:57</span>
        </div>
        <p className="text-lg font-bold text-slate-700">Har jamoa kirish so‘z qatnashgan 3 ta gap tuzadi va doskaga yozadi.</p>
      </div>
    </div>
  );
}

function SlidesTile() {
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold) return undefined;
    const t = setInterval(() => setCur((c) => (c + 1) % SLIDE_KINDS.length), 3600);
    return () => clearInterval(t);
  }, [hold]);
  return (
    <div className="flex h-full flex-col" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="flex flex-wrap gap-2">
        {SLIDE_KINDS.map((s, n) => (
          <button key={s.id} type="button" onClick={() => setCur(n)} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-black transition ${cur === n ? 'bg-ink text-amber-300' : 'bg-ganch text-slate-600 hover:bg-amber-100'}`}><s.icon size={15} /> {s.t}</button>
        ))}
      </div>
      <div className="relative mt-5 flex flex-1 flex-col">
        <div className="dp-girih-ink relative flex min-h-[17rem] flex-1 flex-col overflow-hidden rounded-[1.4rem] border border-line bg-paper">
          <div className="dp-atlas-thin" aria-hidden="true" />
          <div className="flex flex-1 items-center p-3 md:p-5">
            <div key={cur} className="dp-reel-in w-full overflow-hidden rounded-2xl bg-white shadow-[0_18px_36px_-24px_rgba(27,36,64,.55)] ring-1 ring-line"><SlideSample id={SLIDE_KINDS[cur].id} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BentoTile({ className = '', dark = false, icon: I, kicker, title, text, children }) {
  return (
    <div className={`dp-sticker dp-sticker-hover relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 md:p-7 ${dark ? 'bg-ink text-white' : 'bg-white text-ink'} ${className}`}>
      {dark && <div className="dp-girih pointer-events-none absolute inset-0 opacity-30" />}
      <div className="relative flex items-center gap-3">
        {I && <span className={`dp-bounce flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${dark ? 'bg-amber-400 text-ink' : 'bg-ganch text-blue-700'}`}><I size={22} /></span>}
        {kicker && <span className={`dp-kicker ${dark ? 'text-amber-300' : 'text-amber-600'}`}>{kicker}</span>}
      </div>
      <h3 className="relative mt-4 text-2xl font-black leading-tight">{title}</h3>
      {text && <p className={`relative mt-2 text-base font-semibold leading-relaxed ${dark ? 'text-blue-100' : 'text-slate-600'}`}>{text}</p>}
      {children && <div className="relative mt-5 flex-1">{children}</div>}
    </div>
  );
}

/* Mundarija — darslik va taqvim-mavzu reja bo‘yicha haqiqiy darslar */
const SYL_GRADES = [5, 6, 7, 8, 9, 10, 11];
function SyllabusExplorer({ onGuest }) {
  const count = (s, g) => (CONTENT[s]?.[g] || []).length;
  const firstGrade = (s) => (count(s, 8) ? 8 : SYL_GRADES.find((g) => count(s, g)) || 8);
  const [sid, setSid] = useState(SUBJECTS[0]?.id);
  const [grade, setGrade] = useState(() => firstGrade(SUBJECTS[0]?.id));
  const [part, setPart] = useState(0);
  const list = CONTENT[sid]?.[grade] || [];
  const groups = useMemo(() => {
    const m = new Map();
    list.forEach((t, n) => {
      const key = (t.source || '').split(' • ')[0].trim() || 'Takrorlash';
      if (!m.has(key)) m.set(key, []);
      m.get(key).push({ ...t, n: n + 1 });
    });
    return [...m.entries()];
  }, [list]);
  const cur = groups[Math.min(part, Math.max(0, groups.length - 1))];
  const subj = SUBJECTS.find((s) => s.id === sid) || SUBJECTS[0];
  const pickSubject = (s) => { setSid(s); if (!count(s, grade)) setGrade(firstGrade(s)); setPart(0); };
  const pickGrade = (g) => { setGrade(g); setPart(0); };
  return (
    <div className="dp-reveal mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.4fr]">
      <div className="dp-sticker flex flex-col rounded-[2rem] bg-white p-6 md:p-8">
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-ganch p-1">
          {SUBJECTS.map((s) => (
            <button key={s.id} type="button" onClick={() => pickSubject(s.id)} className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-lg font-black transition ${sid === s.id ? 'bg-white text-ink shadow-[0_6px_16px_-10px_rgba(27,36,64,.5)]' : 'text-slate-500 hover:text-ink'}`}><s.icon size={20} /> {s.name}</button>
          ))}
        </div>
        <div className="mt-6 text-sm font-black uppercase tracking-wider text-slate-400">Sinfni tanlang</div>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-4">
          {SYL_GRADES.map((g) => {
            const c = count(sid, g);
            const on = g === grade;
            return (
              <button key={g} type="button" disabled={!c} onClick={() => pickGrade(g)}
                className={`flex flex-col items-center rounded-2xl border py-2.5 transition ${on ? 'border-blue-700 bg-blue-700 text-white' : c ? 'border-line bg-white text-ink hover:border-amber-400 hover:bg-amber-50' : 'cursor-not-allowed border-dashed border-line bg-paper text-slate-300'}`}>
                <span className="text-2xl font-black leading-none">{g}</span>
                <span className={`mt-1 text-[11px] font-bold ${on ? 'text-blue-100' : c ? 'text-slate-500' : 'text-slate-400'}`}>{c ? `${c} dars` : 'tez orada'}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-firuza-50 p-4"><div className="text-3xl font-black tabular-nums text-firuza-700">{list.length}</div><div className="text-sm font-bold text-firuza-700">tayyor dars</div></div>
          <div className="rounded-2xl bg-amber-50 p-4"><div className="text-3xl font-black tabular-nums text-amber-700">{groups.length}</div><div className="text-sm font-bold text-amber-700">bo‘lim</div></div>
        </div>
        <p className="mt-5 text-base font-semibold text-slate-500">Mavzular tartibi — yillik taqvim-mavzu reja bo‘yicha, mazmuni — darslik asosida.</p>
        {onGuest && (
          <button type="button" onClick={onGuest} className="dp-btn mt-auto inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-4 text-lg font-black text-ink hover:bg-amber-300 lg:mt-6">
            <BookOpen size={22} /> Kirmasdan ochib ko‘rish <ArrowRight size={20} />
          </button>
        )}
      </div>

      <div className="dp-sticker relative flex min-h-[32rem] overflow-hidden rounded-[2rem] bg-white">
        <div className="dp-girih relative w-4 shrink-0 bg-blue-700 sm:w-6" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="border-b border-line px-5 pb-4 pt-5 sm:px-7">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white ${subj.color}`}><subj.icon size={22} /></span>
              <div className="min-w-0">
                <div className="text-xl font-black text-ink">{subj.name} • {grade}-sinf</div>
                <div className="text-sm font-bold text-slate-500">Mundarija</div>
              </div>
            </div>
            {groups.length > 1 && (
              <div className="-mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1 pb-1">
                {groups.map(([name], n) => (
                  <button key={name} type="button" onClick={() => setPart(n)} title={name}
                    className={`max-w-[15rem] shrink-0 truncate rounded-full px-3.5 py-1.5 text-sm font-black transition ${n === part ? 'bg-ink text-amber-300' : 'bg-ganch text-slate-600 hover:bg-amber-100'}`}>{name}</button>
                ))}
              </div>
            )}
          </div>
          <ol key={`${sid}-${grade}-${part}`} className="dp-reel-in max-h-[26rem] flex-1 divide-y divide-line/70 overflow-y-auto px-3 py-2 sm:px-5">
            {(cur?.[1] || []).map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-paper">
                <span className="w-8 shrink-0 text-right text-sm font-black tabular-nums text-slate-400">{t.n}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ganch text-lg">{t.theme?.emoji || '📘'}</span>
                <span className="min-w-0 flex-1 text-base font-bold leading-snug text-ink">{t.title}</span>
                {t.n <= GUEST_FREE_LESSONS
                  ? <span className="shrink-0 rounded-full bg-firuza-100 px-2.5 py-0.5 text-xs font-black text-firuza-700">Bepul</span>
                  : <Lock size={15} className="shrink-0 text-slate-300" aria-label="Obuna bilan" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Tayyor sinflar oralig‘i, masalan «8–10-sinflar». */
function readyGradeSpan() {
  const g = [...new Set(SUBJECTS.flatMap((sj) => Object.keys(CONTENT[sj.id] || {}).map(Number)))].sort((a, b) => a - b);
  if (!g.length) return 'tez orada';
  return g.length === 1 ? `${g[0]}-sinf` : `${g[0]}–${g[g.length - 1]}-sinflar`;
}

/** Tayyor fan va sinflar matni, masalan: «Ona tili — 8, 9, 10-sinf; Adabiyot — 8, 9-sinf» */
function readyText() {
  return SUBJECTS.map((sj) => {
    const g = Object.keys(CONTENT[sj.id] || {}).map(Number).sort((a, b) => a - b);
    return g.length ? `${sj.name} — ${g.join(', ')}-sinf` : null;
  }).filter(Boolean).join('; ');
}

/** Fan × sinf bo‘yicha tayyor darslar soni (yangiliklar xaritasi uchun). */
function readinessRows() {
  return SUBJECTS.map((sj) => ({ id: sj.id, name: sj.name, counts: Object.fromEntries(Object.entries(CONTENT[sj.id] || {}).map(([g, arr]) => [g, arr.length])) }));
}

const LANDING_FAQ = [
  ['O‘quvchilarga telefon kerakmi?', 'Yo‘q. Hamma narsa o‘qituvchi kompyuteri va proyektor (yoki interaktiv doska) orqali ishlaydi. O‘quvchilar jamoa bo‘lib doskaga chiqib javob beradi.'],
  ['Qaysi fan va sinflar tayyor?', `Hozir tayyor: ${readyText()}. Darslar darslik va taqvim-mavzu reja asosida tuzilgan. Boshqa sinflar va fanlar bosqichma-bosqich qo‘shiladi. O‘qituvchi o‘z savollarini ham qo‘sha oladi.`],
  ['Narxi qancha?', `1 fan, 1 sinf — ${formatSum(PRICE_TIERS[0].price)} / yil. 2 sinf — ${formatSum(PRICE_TIERS[1].price)}, 3 sinf — ${formatSum(PRICE_TIERS[2].price)}, keyingi har bir sinf — yana ${formatSum(EXTRA_GRADE_PRICE)}. Ona tili va Adabiyot alohida fanlar: ikkalasi 1 sinf uchun — ${formatSum(PRICE_TIERS[0].price * 2)}.`],
  ['Login va parolni qayerdan olaman?', `Telegram'da @${TELEGRAM_USER} ga yozing: fan va sinflarni tanlaysiz, to‘lovdan keyin login va parol yuboriladi. Ommaviy ro‘yxatdan o‘tish yopiq — bu o‘quvchilar ma’lumotlarini himoya qiladi.`],
  ['Obuna muddati tugasa nima bo‘ladi?', `Obuna ${SUBSCRIPTION_MONTHS} oyga beriladi. Tugashiga ${EXPIRY_WARN_DAYS} kun qolganda eslatma chiqadi. Muddat tugagach darslar yopiladi, lekin sinflaringiz va natijalaringiz saqlanib qoladi — uzaytirsangiz, hammasi joyida.`],
  ['Internet bo‘lmasa ishlaydimi?', 'Sahifa bir marta ochilgach, darslar va o‘yinlar brauzerda ishlaydi. Natijalar, reyting, maskot yulduzlari va doska bulutda saqlanadi — internet uzilsa, yulduzlar navbatda turib, keyin yuboriladi.'],
  ['O‘quvchini qanday tanlayman?', `${PICKERS.length} usul bor: ${PICKERS.map((p) => p.name).join(', ')}.` + ' Hammasi to‘liq ekranli sahnada ochiladi, «Takrorlanmasin» yoqilsa bir o‘quvchi qayta chiqmaydi. Ro‘yxat bo‘yicha bir bosishda jamoalarga bo‘lish ham bor.'],
  ['Sinf maskoti nima?', 'Har sinfning o‘z «Bek» bo‘risi bor. To‘g‘ri javoblar, sinf tinchligi va ustoz rag‘bati yulduz beradi. Yulduzlar bilan bo‘ri bolasi 8 darajada Afsonaviy Ko‘kbo‘rigacha o‘sadi va milliy kiyimlar ochiladi: tumor, Chust do‘ppisi, belbog‘, atlas chopon, dutor, Bek sallasi. O‘yin paytida Bek burchakda turib, javoblarga quvonadi yoki dalda beradi.'],
  ['Kirmasdan nimalarni ko‘rsa bo‘ladi?', `«Kirmasdan darslarni ko‘rish» tugmasi orqali barcha sinflar mundarijasi ochiq. Har sinfda ${GUEST_FREE_LESSONS} ta dars va ${GUEST_FREE_GAMES} ta o‘yin bepul — darsda qanday ishlashini sinab ko‘rasiz.`],
  ['Yangi alifboda ko‘rsatish mumkinmi?', 'Ha. Yuqoridagi «O‘zbek | Özbek» tugmasi butun saytni amaldagi yoki yangi lotin alifbosida (Ö, Ğ, Ş, Ç) ko‘rsatadi. Imlo o‘yinlari darslikka mos qoladi.'],
  ['O‘zim savol qo‘sha olamanmi?', 'Ha. «O‘z to‘plamim» bo‘limida juftliklar, test, savol-javoblarni kiritasiz — ular barcha o‘yinlarda ishlaydi.'],
];

/* ---------- Mehmon rejimi: obunaga taklif oynasi ---------- */
function GuestWall({ what, onClose, onLogin }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 p-4" onClick={onClose}>
      <div className="dp-pop dp-sticker relative w-full max-w-lg overflow-hidden rounded-[2rem] bg-white p-7 text-center" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onClose} aria-label="Yopish" className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-100"><X size={24} /></button>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400 text-ink"><Lock size={32} /></div>
        <h3 className="mt-4 text-2xl font-black text-ink">{what || 'Bu bo‘lim'} obuna bilan ochiladi</h3>
        <p className="mt-2 text-lg font-semibold text-slate-600">Mehmon rejimida har sinfda {GUEST_FREE_LESSONS} ta dars va {GUEST_FREE_GAMES} ta o‘yin bepul. Barcha darslar va o‘yinlar uchun obuna oling — 1 fan, 1 sinf {formatSum(PRICE_TIERS[0].price)} / yil.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={telegramLink('Assalomu alaykum! Dars play obunasini olmoqchiman.')} target="_blank" rel="noopener noreferrer"
            className="dp-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-4 text-lg font-black text-ink hover:bg-amber-300"><Send size={20} /> Obuna olish</a>
          <button type="button" onClick={onLogin} className="dp-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-lg font-black text-white hover:bg-blue-700"><LogIn size={20} /> Login bilan kirish</button>
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-400">Telegram: @{TELEGRAM_USER}</p>
      </div>
    </div>
  );
}

function GuestBanner({ onLogin }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4">
      <Gift size={24} className="shrink-0 text-amber-700" />
      <span className="min-w-[15rem] flex-1 text-lg font-bold text-amber-900">Mehmon rejimi: mundarija to‘liq ochiq, har sinfda {GUEST_FREE_LESSONS}-dars va {GUEST_FREE_GAMES} ta o‘yin bepul. Qolganlari obuna bilan.</span>
      <a href={telegramLink('Assalomu alaykum! Dars play obunasini olmoqchiman.')} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-amber-400 px-4 py-2 text-base font-black text-ink hover:bg-amber-300">Obuna olish</a>
      <button type="button" onClick={onLogin} className="rounded-xl bg-white px-4 py-2 text-base font-black text-blue-800 hover:bg-blue-50">Kirish</button>
    </div>
  );
}

/* ---------- Tariflar bo‘limi (landing) ---------- */
function PricingSection() {
  const [pick, setPick] = useState({ 'ona-tili': [9], adabiyot: [9] });
  const total = accessPrice(pick);
  const lines = SUBJECTS.filter((sj) => pick[sj.id]?.length).map((sj) => {
    const g = pick[sj.id];
    const soon = g.filter((x) => !CONTENT[sj.id]?.[x]);
    return `${sj.name} — ${g.join(', ')}-sinf${soon.length ? ` (${soon.join(', ')}-sinf tez orada)` : ''}`;
  });
  const msg = lines.length
    ? `Assalomu alaykum! Dars play obunasini olmoqchiman.\n${lines.join('\n')}\nJami: ${formatSum(total)} (1 yil)`
    : 'Assalomu alaykum! Dars play obunasi haqida bilmoqchiman.';
  const perGrade = (t) => (t.all ? null : Math.round(t.price / t.n));
  return (
    <section id="tariflar" className="scroll-mt-24 border-t border-line px-4 py-14 md:px-8 md:py-20">
      <SectionHead kicker="Tariflar" title="Faqat kerakli sinflaringiz uchun to‘lang" sub={`Narx — 1 fan uchun, 1 yilga (${SUBSCRIPTION_MONTHS} oy). Ona tili va Adabiyot — alohida fanlar.`} />

      <div className="dp-reveal dp-reveal-stagger mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {PRICE_TIERS.map((t, i) => (
          <div key={t.n} className={`${i === PRICE_TIERS.length - 1 ? 'col-span-2 mx-auto w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-auto' : ''} dp-arch dp-arch-line dp-sticker relative flex flex-col items-center overflow-hidden px-3 pb-6 pt-12 text-center sm:px-6 sm:pb-7 sm:pt-14 ${t.all ? 'bg-blue-700 text-white' : 'bg-white text-ink'}`}>
            {t.all && <span className="dp-girih pointer-events-none absolute inset-0 opacity-70" />}
            {t.all && <span className="relative mb-2 rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black text-amber-950">Eng foydali</span>}
            <span className={`relative text-2xl font-black ${t.all ? 'text-white' : 'text-ink'}`}>{t.label}</span>
            <span className={`relative mt-1 text-sm font-bold ${t.all ? 'text-blue-100' : 'text-slate-500'}`}>{t.all ? '4 va undan ko‘p sinf' : '1 fan'}</span>
            <span className={`relative mt-4 text-3xl font-black tabular-nums sm:mt-5 sm:text-4xl ${t.all ? 'text-amber-300' : 'text-ink'}`}>{formatSum(t.price).replace(' so‘m', '')}</span>
            <span className={`relative text-base font-bold ${t.all ? 'text-blue-100' : 'text-slate-500'}`}>so‘m / yil</span>
            <span className={`relative mt-4 rounded-lg px-3 py-1 text-sm font-extrabold ${t.all ? 'bg-white/15 text-white' : i === 0 ? 'bg-slate-100 text-slate-600' : 'bg-firuza-50 text-firuza-700'}`}>
              {t.all ? '5–11-sinflar, bitta fan' : i === 0 ? `oyiga ~${formatSum(Math.round(t.price / 12 / 10) * 10)}` : `har sinf ${formatSum(perGrade(t))}`}
            </span>
          </div>
        ))}
      </div>
      <p className="dp-reveal mx-auto mt-6 max-w-3xl text-center text-lg font-semibold text-slate-600">
        3 tadan ko‘p sinf kerak bo‘lsa, har bir qo‘shimcha sinf — yana <b className="text-ink">{formatSum(EXTRA_GRADE_PRICE)}</b>. Ikkala fan kerak bo‘lsa, narxlar qo‘shiladi: masalan, 1 sinf Ona tili + Adabiyot — <b className="text-ink">{formatSum(PRICE_TIERS[0].price * 2)}</b> / yil.
      </p>

      {/* Kalkulyator */}
      <div className="dp-reveal mx-auto mt-12 grid max-w-6xl gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="dp-sticker rounded-[2rem] bg-white p-6 md:p-8">
          <h3 className="flex items-center gap-2 text-2xl font-black text-ink"><Calculator size={26} className="text-blue-600" /> Narxni hisoblang</h3>
          <p className="mt-1 text-base font-semibold text-slate-500">Fan va sinflarni belgilang — narx darhol chiqadi.</p>
          <div className="mt-5">
            <AccessPicker value={pick} onChange={setPick} title="Qaysi fan va sinflar kerak?" compact />
          </div>
        </div>
        <div className="dp-sticker relative flex flex-col overflow-hidden rounded-[2rem] bg-blue-700 p-6 text-white md:p-8">
          <div className="dp-girih pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative">
            <span className="dp-kicker text-amber-300">Sizning tanlovingiz</span>
            <div className="mt-3 space-y-1 text-lg font-bold text-blue-50">
              {lines.length ? lines.map((l) => <div key={l}>• {l}</div>) : <div>Hali hech narsa tanlanmadi</div>}
            </div>
            <div className="mt-6 text-base font-bold text-blue-100">Jami, 1 yilga:</div>
            <div className="text-5xl font-black tabular-nums text-amber-300">{formatSum(total)}</div>
            <a href={telegramLink(msg)} target="_blank" rel="noopener noreferrer"
              className="dp-btn dp-aura mt-7 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-amber-400 px-6 py-4 text-xl font-black text-ink hover:bg-amber-300">
              <Send size={24} /> Telegram orqali buyurtma
            </a>
            <p className="mt-3 text-center text-base font-semibold text-blue-100">@{TELEGRAM_USER}</p>
          </div>
          <ol className="relative mt-7 space-y-3 border-t border-white/15 pt-6 text-base font-semibold text-blue-50">
            {['Fan va sinflarni tanlang', `Telegram'da @${TELEGRAM_USER} ga yozing`, 'To‘lovdan keyin login va parol olasiz', `${SUBSCRIPTION_MONTHS} oy davomida foydalanasiz`].map((t, i) => (
              <li key={t} className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-300 font-black text-ink">{i + 1}</span>{t}</li>
            ))}
          </ol>
        </div>
      </div>
      <p className="dp-reveal mx-auto mt-6 max-w-3xl text-center text-base font-semibold text-slate-500">
        Hozir tayyor: {readyText()}. Boshqa sinflar tayyor bo‘lishi bilan obunangizda ochiladi. Avval kirmasdan bepul ko‘rib chiqing — har sinfda 1 dars ochiq.
      </p>
    </section>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`rounded-2xl bg-white transition ${open ? 'dp-sticker' : 'dp-sticker-soft'}`}>
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
        <span className="text-lg md:text-xl font-extrabold text-ink">{q}</span>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition ${open ? 'rotate-180 bg-amber-400' : 'bg-firuza-100'}`}><ChevronDown size={22} strokeWidth={3} /></span>
      </button>
      {open && <p className="dp-pop px-6 pb-6 text-lg text-slate-600">{a}</p>}
    </div>
  );
}

function LoginCard({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const attempt = async (l, p) => {
    if (busy) return;
    if (!l.trim() || !p.trim()) { setError('Login va parolni kiriting'); setShakeKey((k) => k + 1); return; }
    setBusy(true);
    const err = await onLogin(l, p);
    setBusy(false);
    if (err) { setError(err); setShakeKey((k) => k + 1); } else setError('');
  };
  const submit = (e) => { e.preventDefault(); attempt(login, password); };
  const noAuto = { autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false };
  return (
    <form onSubmit={submit} noValidate className="dp-sticker dp-tape dp-tape-gold relative rounded-[2rem] bg-white p-8 shadow-[0_14px_30px_-16px_rgba(27,36,64,.35)] md:p-10">
      <Doodle kind="burst" size={54} color="#F5BF1F" className="absolute -right-6 -top-7" />
      <div className="flex items-center gap-3">
        <GirihMark size={52} />
        <div>
          <h3 className="text-3xl font-black text-ink"><span className="dp-marker">Tizimga kirish</span></h3>
          <p className="text-base text-slate-500">O‘qituvchi yoki administrator</p>
        </div>
      </div>
      <div className="mt-6 space-y-5">
        <Field label="Login">
          <input className={inputCls} value={login} onChange={(e) => { setLogin(e.target.value); setError(''); }} autoComplete="username" placeholder="masalan: karimova.d" {...noAuto} />
        </Field>
        <Field label="Parol">
          <div className="relative">
            <input className={`${inputCls} pr-16`} type={show ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} autoComplete="current-password" placeholder="••••••••" {...noAuto} />
            <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Parolni ko‘rsatish">
              {show ? <EyeOff size={24} /> : <Eye size={24} />}
            </button>
          </div>
        </Field>
        {error && <p key={shakeKey} className="dp-shake rounded-2xl bg-rose-50 px-4 py-3 text-lg font-semibold text-rose-700">{error}</p>}
        <button type="submit" className="dp-btn inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl md:text-2xl font-black text-white hover:bg-blue-700">
          {busy ? <GirihLoader size={28} /> : <>Kirish <LogIn size={28} /></>}
        </button>
      </div>
      {!REMOTE && <div className="mt-6 rounded-2xl border border-dashed border-line/40 bg-paper p-4 text-ink">
        <div className="flex items-start gap-3"><KeyRound size={22} className="mt-0.5 shrink-0" /><p className="text-base">Sinov uchun tayyor hisoblar — bir bosishda kiring:</p></div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <button type="button" onClick={() => attempt('demo', 'demo123')} className="dp-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-base font-extrabold text-ink hover:bg-amber-50"><User size={20} /> Demo o‘qituvchi</button>
          <button type="button" onClick={() => attempt('admin', 'admin123')} className="dp-btn inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-base font-extrabold text-ink hover:bg-amber-50"><ShieldCheck size={20} /> Bosh administrator</button>
        </div>
        <p className="mt-2 text-sm text-blue-800">Qo‘lda: demo / demo123 yoki admin / admin123. Bu demo rejim — ma’lumotlar shu brauzerda saqlanadi.</p>
      </div>}
      {REMOTE && <p className="mt-6 flex items-start gap-2 rounded-2xl bg-blue-50 p-4 text-base text-blue-900"><KeyRound size={20} className="mt-0.5 shrink-0" /> <span>Login yo‘qmi? Telegram'da yozing: <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-black underline">@{TELEGRAM_USER}</a> — tarifni tanlab, login va parol olasiz.</span></p>}
    </form>
  );
}

const LANDING_COMPARE = [
  ['Mavzu tushuntirilmaydi — faqat savollar', 'Har mavzu darslik asosida tushuntiriladi: qoida, jadval, misollar'],
  ['Savollarni o‘qituvchi o‘zi tuzadi', 'Tayyor darslar yillik taqvim-mavzu reja tartibida'],
  ['Ko‘pincha o‘quvchiga telefon kerak', 'Faqat o‘qituvchi kompyuteri va proyektor'],
  ['O‘quvchi tanlash va jamoalar alohida', 'Baraban, kamera, jamoalarga bo‘lish — shu yerning o‘zida'],
  ['Natija o‘yin tugashi bilan yo‘qoladi', 'Sinf reytingi, natijalar tarixi va Bek maskoti'],
];

function LoginScreen({ onLogin, onGuest }) {
  const topicCount = useMemo(() => SUBJECTS.map((x) => CONTENT[x.id] || {}).reduce((a, g) => a + Object.values(g).reduce((b, arr) => b + arr.length, 0), 0), []);
  const readyGrades = [...new Set(SUBJECTS.flatMap((sj) => Object.keys(CONTENT[sj.id] || {}).map(Number)))].length;
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef(null);
  const nav = [['yangiliklar', 'Yangiliklar'], ['imkoniyatlar', 'Imkoniyatlar'], ['mundarija', 'Mundarija'], ['qanday', 'Qanday ishlaydi'], ['tariflar', 'Tariflar'], ['savollar', 'Savollar']];
  const go = (id) => { setMenu(false); if (id === 'yangiliklar') { window.location.href = '/yangiliklar/'; return; } scrollToId(id); };
  const readiness = useMemo(() => readinessRows(), []);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
        setScrolled(h.scrollTop > 16);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  const steps = [
    { icon: BookOpen, t: 'Sinf va mavzuni tanlang', d: 'Mundarija darslik va taqvim-reja tartibida. Kerakli dars 3 bosishda ochiladi.' },
    { icon: Presentation, t: 'Slaydlar bilan tushuntiring', d: 'Qoida, misol, jadval va audiomatn — proyektorda katta shriftda.' },
    { icon: Trophy, t: 'Mustahkamlang va baholang', d: 'O‘quvchini tanlang, jamoalar bellashsin. Ball va reyting o‘zi saqlanadi.' },
  ];
  const chips = [
    [ListPlus, 'O‘z savollaringiz'], [Languages, 'O‘zbek | Özbek alifbosi'], [MousePointer2, 'Katta kursor va lazer'],
    [Clock, 'Real soat va taymer'], [Maximize, 'To‘liq ekran'], [Volume2, 'Ovoz effektlari'], [PhoneOff, 'Telefonsiz'], [ShieldCheck, 'Har maktab — alohida'],
  ];

  return (
    <div className="-mb-16 overflow-x-hidden">
      {/* Navigatsiya — suzuvchi panel */}
      <div className="sticky top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
        <div className={`relative mx-auto max-w-7xl overflow-hidden rounded-2xl border transition-all duration-300 ${scrolled || menu ? 'border-line bg-paper/90 shadow-[0_14px_34px_-18px_rgba(27,36,64,.45)] backdrop-blur-md' : 'border-transparent bg-transparent'}`}>
          <div className="flex h-16 items-center gap-3 px-3 sm:px-4">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Yuqoriga" className="shrink-0"><Logo size={38} textClass="text-xl" /></button>
            <nav className="ml-4 hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
              {nav.filter(([id]) => id !== 'qanday').map(([id, t]) => (
                <button key={id} onClick={() => go(id)} className="whitespace-nowrap rounded-xl px-3.5 py-2 text-[15px] font-bold text-slate-600 transition hover:bg-white hover:text-ink">{t}</button>
              ))}
            </nav>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <AlphabetSwitch className="hidden sm:inline-flex" />
              {onGuest && (
                <button onClick={onGuest} className="hidden h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-white px-4 text-base font-black text-ink transition hover:border-amber-400 hover:bg-amber-50 md:inline-flex"><BookOpen size={18} /> Darslarni ko‘rish</button>
              )}
              <button onClick={() => go('kirish')} className="dp-btn inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-ink px-3 text-base font-black text-white hover:bg-blue-900 sm:px-5" aria-label="Kirish"><LogIn size={18} /> <span className="hidden sm:inline">Kirish</span></button>
              <button onClick={() => setMenu((m) => !m)} className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-ink xl:hidden" aria-label="Menyu" aria-expanded={menu}>{menu ? <X size={22} /> : <List size={22} />}</button>
            </div>
          </div>
          {menu && (
            <div className="dp-pop border-t border-line px-3 py-3 xl:hidden">
              {nav.map(([id, t]) => <button key={id} onClick={() => go(id)} className="block w-full rounded-xl px-3 py-3 text-left text-lg font-bold text-ink hover:bg-amber-50">{t}</button>)}
              <div className="px-3 py-2 sm:hidden"><AlphabetSwitch size="sm" /></div>
              {onGuest && <button onClick={() => { setMenu(false); onGuest(); }} className="mt-1 block w-full rounded-xl bg-amber-100 px-3 py-3 text-left text-lg font-black text-ink hover:bg-amber-200">Kirmasdan darslarni ko‘rish</button>}
            </div>
          )}
          <div ref={barRef} className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-firuza-500 via-amber-400 to-anor-500" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
        </div>
      </div>

      {/* Hero */}
      <section className="relative -mt-[4.75rem] overflow-hidden pt-[4.75rem]">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[40rem] w-[40rem] rounded-full bg-firuza-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-48 top-56 h-[34rem] w-[34rem] rounded-full bg-amber-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-48 -top-10 hidden h-[720px] w-[720px] opacity-90 lg:block"><Hero3D className="h-full w-full" /></div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-8 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:pb-20 lg:pt-14">
          <div className="min-w-0">
            <HolidayRibbon className="mb-4" />
            <div className="mb-2"><NewsTicker onOpen={() => go('yangiliklar')} /></div>
            <h1 className="mt-6 text-[2.7rem] font-black leading-[1.02] tracking-tight text-ink sm:text-6xl xl:text-[4.6rem]">
              Butun dars —<br />
              <span className="dp-hand relative inline-block pb-2 italic text-blue-700">
                bitta ekranda
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path className="dp-draw" d="M4 9 C 60 2, 120 13, 170 7 S 260 3, 296 9" stroke="#DCAE4A" strokeWidth="4" fill="none" strokeLinecap="round" /></svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-relaxed text-slate-600 md:text-xl">
              Darslik asosidagi tayyor darslar: qoida va misollar, savol-javob, o‘quvchi tanlash, jamoaviy mustahkamlash va baholash. Kompyuter va proyektor yetarli — <span className="dp-marker text-ink">telefon kerak emas</span>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {onGuest && (
                <button onClick={onGuest} className="dp-btn dp-aura inline-flex items-center gap-3 rounded-2xl bg-amber-400 px-7 py-4 text-xl font-black text-ink hover:bg-amber-300"><BookOpen size={24} /> Darslarni bepul ko‘rish</button>
              )}
              <button onClick={() => go('kirish')} className="dp-btn inline-flex items-center gap-3 rounded-2xl bg-ink px-7 py-4 text-xl font-black text-white hover:bg-blue-900"><LogIn size={24} /> Kirish</button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-base font-semibold text-slate-500"><Gift size={18} className="text-anor-500" /> Ro‘yxatdan o‘tmasdan — har sinfda {GUEST_FREE_LESSONS} ta dars ochiq</p>
            <div className="mt-10 flex divide-x divide-line">
              <HeroStat value={topicCount} suffix="+" label="tayyor dars" />
              <HeroStat value={readyGrades} label={`sinf (${readyGradeSpan().replace(/-sinf(lar)?$/, '')})`} />
              <HeroStat value={PICKERS.length} label="tanlash usuli" />
            </div>
          </div>
          <div className="relative">
            <LessonReel />
          </div>
        </div>

        {/* Mavzular lentasi */}
        <div className="relative bg-paper/70 py-6">
          <div className="dp-adras absolute inset-x-0 top-0" aria-hidden="true" />
          <div className="dp-adras absolute inset-x-0 bottom-0" aria-hidden="true" />
          <div className="mb-4 text-center text-sm font-black uppercase tracking-[0.2em] text-slate-400">Darslikdagi har bir mavzu — tayyor dars</div>
          <TopicMarquee />
        </div>
      </section>

      {/* Imkoniyatlar — bento */}
      <section id="imkoniyatlar" className="scroll-mt-24 px-4 py-14 md:px-8 md:py-20">
        <SectionHead kicker="Bir dars ichida" title="Faqat o‘yin emas — butun dars uchun" sub="Mavzuni tushuntirishdan tortib baholashgacha hamma narsa tayyor. O‘qituvchi tayyorgarlikka vaqt sarflamaydi." />
        <div className="dp-reveal dp-reveal-stagger mx-auto mt-10 grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-6">
          <BentoTile className="md:col-span-2 lg:col-span-4 lg:row-span-2" icon={Presentation} kicker="Tushuntirish" title="Darslik asosidagi slaydlar"
            text="Har mavzu qoida, jadval, misollar, audiomatn va topshiriqlarga bo‘lingan. Illyustratsiyalar, bosib ochiladigan javoblar, taymerli topshiriqlar bilan.">
            <SlidesTile />
          </BentoTile>

          <BentoTile className="lg:col-span-2" icon={MessageCircleQuestion} kicker="Savol-javob" title="Butun sinf ishtirok etadi" text="Ovoz berish, «rostmi-yolg‘onmi», bosib ochiladigan javoblar.">
            <div className="space-y-2">
              {[['A', 72, true], ['B', 28, false]].map(([l, p, ok]) => (
                <div key={l} className="flex items-center gap-2">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-black ${ok ? 'bg-firuza-500 text-white' : 'bg-slate-200 text-slate-600'}`}>{l}</span>
                  <div className="h-7 flex-1 overflow-hidden rounded-lg bg-ganch"><div className={`h-full rounded-lg ${ok ? 'bg-firuza-300' : 'bg-slate-300'}`} style={{ width: `${p}%` }} /></div>
                  <span className="w-10 text-right text-sm font-black tabular-nums text-slate-600">{p}%</span>
                </div>
              ))}
            </div>
          </BentoTile>

          <BentoTile className="lg:col-span-2" icon={UserCheck} kicker="Adolatli tanlash" title={`${PICKERS.length} usulda o‘quvchi tanlash`} text={`${PICKERS.map((p) => p.name).join(', ')}. Bir bosishda jamoalarga bo‘lish.`}>
            <div className="relative mx-auto h-44 w-44">
              <div className="absolute inset-5 rounded-full border border-dashed border-line-strong" />
              <div className="dp-orbit-ring absolute inset-0">
                {PICKERS.map((pk, n) => {
                  const a = (n * 360) / PICKERS.length;
                  return (
                    <div key={pk.id} className="absolute left-1/2 top-1/2" style={{ transform: `rotate(${a}deg) translateY(-67px) rotate(${-a}deg)` }}>
                      <span title={pk.name} className={`dp-orbit-counter -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${pk.grad}`}><pk.icon size={19} /></span>
                    </div>
                  );
                })}
              </div>
              <div className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-2xl font-black text-ink shadow-[0_10px_24px_-10px_rgba(200,150,47,.9)]">?</div>
            </div>
          </BentoTile>

          <BentoTile className="lg:col-span-3" icon={PenLine} kicker="Har ekranda" title="Elektron doska" text="Qalam, shakllar, yopishqoq qog‘oz, rag‘bat muhrlari, rasm, taymer. Dars slaydi ustiga ham chizish mumkin.">
            <div className="relative h-44 overflow-hidden rounded-2xl bg-[#1F4A3F] ring-1 ring-black/10">
              <svg viewBox="0 0 320 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <text x="26" y="62" fill="#F4EEE2" fontFamily="Lora, Georgia, serif" fontStyle="italic" fontWeight="600" fontSize="30">Ega + kesim</text>
                <path className="dp-scribble" style={{ '--len': 260 }} d="M128 30 C 196 18, 228 44, 214 68 C 200 88, 132 86, 118 64 C 108 46, 140 30, 176 32" stroke="#E8C673" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path className="dp-scribble" style={{ '--len': 140, animationDelay: '.8s' }} d="M40 118 C 80 108, 120 124, 168 112" stroke="#7FCFC4" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path className="dp-scribble" style={{ '--len': 90, animationDelay: '1.2s' }} d="M176 112 L 232 104 M 222 96 L 233 104 L 222 113" stroke="#7FCFC4" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                <text x="242" y="112" fill="#F4EEE2" fontFamily="Lora, Georgia, serif" fontStyle="italic" fontSize="22">gap</text>
              </svg>
              <div className="absolute right-3 top-3 rounded-md bg-amber-200 px-3 py-2 text-xs font-black text-amber-900 shadow-md">Uyda tayyorlab,<br />maktabda oching</div>
              <span className="absolute bottom-3 right-4 text-2xl">⭐</span>
            </div>
          </BentoTile>

          <BentoTile className="lg:col-span-3" icon={Ear} kicker="Intizom" title="Sinf tinchligi" text="Mikrofon shovqin darajasini ko‘rsatadi. Sinf 30 soniya jim tursa — 1 yulduz. Ovoz yozilmaydi.">
            <div className="rounded-2xl bg-ganch p-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">🤫</span>
                <div className="relative h-6 flex-1 overflow-hidden rounded-full bg-white ring-1 ring-line">
                  <div className="dp-meter-h absolute inset-y-0 left-0 rounded-full" style={{ background: 'linear-gradient(90deg,#2A9D8F 0%,#2A9D8F 50%,#DCAE4A 72%,#C4503F 100%)', backgroundSize: '320px 100%' }} />
                  <div className="absolute inset-y-0 border-l-2 border-dashed border-ink/60" style={{ left: '55%' }} />
                </div>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-sm font-black text-ink">⭐ 3</span>
              </div>
              <div className="mt-3 flex justify-between text-xs font-black text-slate-500"><span>Jim-jit</span><span>Past ovoz</span><span>Guruh ishi</span></div>
            </div>
          </BentoTile>

          <BentoTile className="lg:col-span-2" icon={Users} kicker="Mustahkamlash" title="Jamoaviy bellashuv" text="Mavzu savollari 2–4 jamoa bellashuviga aylanadi. Ball va g‘olib avtomatik.">
            <div className="space-y-2">
              {[['Lochinlar', 86, 0], ['Burgutlar', 70, 1], ['Laylaklar', 54, 2], ['Turnalar', 40, 3]].map(([n, w, s]) => (
                <div key={n} className="flex items-center gap-2">
                  <span className="w-20 shrink-0 truncate text-sm font-black text-ink">{n}</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-ganch"><div className={`h-full rounded-full ${TEAM_STYLES[s].bg}`} style={{ width: `${w}%` }} /></div>
                </div>
              ))}
            </div>
          </BentoTile>

          <BentoTile dark className="lg:col-span-2" kicker="Sinf maskoti" title="Har sinfning o‘z «Bek»i" text="Yulduzlar bilan bo‘ri bolasi Ko‘kbo‘rigacha o‘sadi, milliy kiyimlar ochiladi.">
            <div className="flex justify-center">
              <MascotArt stage={5} color="kokbori" mood="happy" wear={mascotUnlocked(MASCOT_STAGES[5].at)} size={170} className="h-40 w-40" />
            </div>
          </BentoTile>

          <BentoTile className="lg:col-span-2" icon={Medal} kicker="Natijalar" title="Reyting va tarix" text="Har o‘yin natijasi sinf bo‘yicha saqlanadi: kim, qachon, qancha ball.">
            <div className="space-y-2">
              {[['8-A', 245, 'bg-amber-400 text-ink'], ['8-B', 210, 'bg-slate-300 text-ink'], ['8-V', 188, 'bg-anor-400 text-white']].map(([c, s, b], n) => (
                <div key={c} className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2 ring-1 ring-line">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-black ${b}`}>{n + 1}</span>
                  <span className="flex-1 text-base font-black text-ink">{c} sinf</span>
                  <span className="text-base font-black tabular-nums text-slate-600">{s} ⭐</span>
                </div>
              ))}
            </div>
          </BentoTile>
        </div>
        <div className="dp-reveal mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-2.5">
          {chips.map(([I, t]) => (
            <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-base font-bold text-ink"><I size={17} className="text-blue-700" /> {t}</span>
          ))}
        </div>
      </section>

      {/* Yangiliklar */}
      <section id="yangiliklar" className="scroll-mt-24 relative overflow-hidden px-4 py-14 md:px-8 md:py-20">
        <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-blue-300/15 blur-3xl" />
        <div className="relative">
          <SectionHead kicker="Yangiliklar" title="Dars play har hafta o‘sib boryapti" sub="Yangi darslar, o‘yinlar va imkoniyatlar — barchasi obunangizga qo‘shimcha to‘lovsiz qo‘shiladi." />
          <NewsBoard compact readiness={readiness} onGuest={onGuest} />
          <div className="mt-8 text-center">
            <a href="/yangiliklar/" className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-ink px-6 py-3.5 text-lg font-black text-white hover:bg-blue-950"><Newspaper size={20} className="text-amber-300" /> «Dars play gazetasi»ni o‘qish <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>

      {/* Mundarija */}
      <section id="mundarija" className="scroll-mt-24 relative overflow-hidden border-y border-line bg-paper px-4 py-14 md:px-8 md:py-20">
        <div className="dp-girih-ink pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative">
          <SectionHead kicker="Mundarija" title="Darslikning har bir mavzusi — tayyor" sub="Sinfni tanlang va qaysi darslar borligini o‘zingiz ko‘ring. Kontentsiz sinflar «tez orada» deb belgilangan." />
          <SyllabusExplorer onGuest={onGuest} />
        </div>
      </section>

      {/* Qanday ishlaydi */}
      <section id="qanday" className="scroll-mt-24 px-4 py-14 md:px-8 md:py-20">
        <SectionHead kicker="Qanday ishlaydi" title="Darsga tayyorlanish — 1 daqiqa" sub="Qolgan vaqt — o‘quvchilar bilan." />
        <div className="relative mx-auto mt-12 max-w-6xl">
          <svg className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-6 w-[68%] md:block" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
            <path className="dp-dash-flow" d="M0 12 C 150 -6, 300 30, 600 12" stroke="#CDBB98" strokeWidth="2.5" strokeDasharray="8 10" fill="none" />
          </svg>
          <div className="dp-reveal dp-reveal-stagger relative grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <div key={s.t} className="text-center">
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  <StarTile size={96} color={['#233F84', '#2A9D8F', '#C8962F'][i]} className="absolute inset-0" />
                  <s.icon size={36} className="relative text-white" />
                  <span className="dp-hand absolute -right-3 -top-2 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-2xl text-anor-500">{i + 1}</span>
                </div>
                <h3 className="mt-6 text-2xl font-black text-ink">{s.t}</h3>
                <p className="mx-auto mt-2 max-w-xs text-lg font-semibold text-slate-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tariflar */}
      <PricingSection />

      {/* Savollar */}
      <section id="savollar" className="scroll-mt-24 border-t border-line bg-paper/60 px-4 py-14 md:px-8 md:py-20">
        <SectionHead kicker="Savol-javob" title="Ko‘p beriladigan savollar" />
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-3 lg:grid-cols-2">
          {[0, 1].map((col) => (
            <div key={col} className="space-y-3">
              {LANDING_FAQ.filter((_, n) => n % 2 === col).map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}
            </div>
          ))}
        </div>
      </section>

      {/* Kirish */}
      <section id="kirish" className="scroll-mt-24 relative overflow-hidden bg-blue-800 px-4 py-14 md:px-8 md:py-20">
        <div className="dp-adras absolute inset-x-0 top-0 z-10" aria-hidden="true" />
        <div className="dp-girih pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-950/80 via-transparent to-firuza-700/40" />
        <Rosette size={300} color="#E8C673" inner="#7FCFC4" className="dp-spin-slow absolute -bottom-36 -left-28" opacity={0.5} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div className="text-white">
            <h2 className="text-4xl font-black leading-tight md:text-6xl">Ertangi darsni <span className="dp-hand italic text-amber-300">bugun</span> tayyorlang</h2>
            <p className="mt-5 text-xl text-blue-100">Kiring, fan va sinfni tanlang — bir daqiqada dars proyektorda.</p>
            <ul className="mt-8 space-y-3 text-lg font-semibold">
              {[`${topicCount}+ tayyor dars — darslik asosida`, 'Slaydlar, savol-javob va mustahkamlash', `${PICKERS.length} usulda o‘quvchi tanlash`, 'Sinf reytingi va Bek maskoti'].map((t) => (
                <li key={t} className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-ink"><Check size={18} strokeWidth={3} /></span>{t}</li>
              ))}
            </ul>
            {onGuest && (
              <button onClick={onGuest} className="mt-8 inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-5 py-3 text-lg font-black text-white hover:bg-white/20">
                <BookOpen size={22} /> Avval kirmasdan ko‘rish <ArrowRight size={20} />
              </button>
            )}
          </div>
          <LoginCard onLogin={onLogin} />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-ink px-4 pb-12 pt-16 text-slate-300 md:px-8">
        <div className="dp-atlas absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <Logo size={40} showText={false} />
            <div>
              <div className="text-xl font-extrabold text-white">Dars play</div>
              <div className="text-sm">O‘zbekiston maktablari uchun interaktiv darslar • Ona tili va adabiyot</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-base font-semibold">
            {nav.map(([id, t]) => <button key={id} onClick={() => go(id)} className="hover:text-white">{t}</button>)}
            <a href={NEWS_CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-sky-500/20 px-3 py-1.5 font-bold text-white hover:bg-sky-500/30"><Send size={16} /> Kanal: @{NEWS_CHANNEL}</a>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-1.5 font-bold text-white hover:bg-white/20"><Send size={16} /> @{TELEGRAM_USER}</a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 pt-6 text-center text-sm">© {new Date().getFullYear()} Dars play. Darslik materiallari O‘zbekiston Respublikasi umumiy o‘rta ta’lim darsliklari asosida tayyorlangan.</div>
      </footer>
    </div>
  );
}

/* ---------- Admin paneli ---------- */
function StatCard({ icon: I, label, value }) {
  const v = useCountUp(Number(value) || 0, 900);
  return (
    <div className="dp-sticker dp-spot flex items-center gap-4 rounded-[1.6rem] bg-white p-5">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-amber-300"><I size={28} /></div>
      <div>
        <div className="text-3xl font-black text-ink tabular-nums">{typeof value === 'number' ? v : value}</div>
        <div className="text-base font-semibold text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function CredentialsCard({ name, login, password, onClose }) {
  const [copied, setCopied] = useState(false);
  const text = `Dars play\nO‘qituvchi: ${name}\nLogin: ${login}\nParol: ${password}`;
  return (
    <div className="dp-pop rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-emerald-700"><CheckCircle2 size={24} /> Ma’lumotlar tayyor — o‘qituvchiga bering</div>
          <div className="mt-3 text-xl text-slate-700">{name}</div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl bg-white px-4 py-3"><span className="text-sm font-bold text-slate-400">LOGIN</span><div className="text-2xl font-extrabold text-blue-950">{login}</div></div>
            <div className="rounded-2xl bg-white px-4 py-3"><span className="text-sm font-bold text-slate-400">PAROL</span><div className="font-mono text-2xl font-extrabold text-blue-950">{password}</div></div>
          </div>
        </div>
        <button type="button" onClick={onClose} className="rounded-full p-2 text-emerald-700 hover:bg-emerald-100" aria-label="Yopish"><X size={24} /></button>
      </div>
      <button
        type="button"
        onClick={() => setCopied(copyText(text))}
        className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-lg font-bold text-white hover:bg-emerald-700"
      >
        <Copy size={20} /> {copied ? 'Nusxalandi' : 'Nusxa olish'}
      </button>
    </div>
  );
}

/** Fan va sinflarni belgilash: har bir fanga alohida sinflar. Narx avtomatik hisoblanadi. */
function AccessPicker({ value = {}, onChange, error, title = 'Ochiladigan fan va sinflar (sotib olingan)', compact = false }) {
  const toggle = (sid, g) => {
    const cur = value[sid] || [];
    const next = cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g].sort((a, b) => a - b);
    const out = { ...value, [sid]: next };
    if (!next.length) delete out[sid];
    onChange(out);
  };
  const setAll = (sid) => {
    const out = { ...value };
    if ((value[sid] || []).length === GRADES.length) delete out[sid]; else out[sid] = [...GRADES];
    onChange(out);
  };
  const total = accessPrice(value);
  return (
    <Field label={title} error={error}>
      <div className="space-y-3">
        {SUBJECTS.map((sj) => {
          const sel = value[sj.id] || [];
          return (
            <div key={sj.id} className="rounded-2xl border-2 border-slate-100 bg-slate-50/60 p-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-lg font-extrabold text-ink"><span className={`flex h-8 w-8 items-center justify-center rounded-lg ${sj.color} text-white`}><sj.icon size={18} /></span>{sj.name}</span>
                <span className="text-sm font-bold text-slate-500">{sel.length ? `${sel.length} ta sinf • ${formatSum(subjectPrice(sel.length))}` : 'olinmagan'}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {GRADES.map((g) => {
                  const on = sel.includes(g);
                  const ready = !!CONTENT[sj.id]?.[g];
                  return (
                    <button key={g} type="button" aria-pressed={on} onClick={() => toggle(sj.id, g)} title={ready ? 'Darslari tayyor' : 'Tez orada'}
                      className={`relative ${compact ? 'h-12 min-w-12 text-lg' : 'h-14 min-w-14 text-xl'} rounded-2xl border-2 px-3 font-extrabold transition ${on ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-400'}`}>
                      {g}
                      {ready && <span className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white ${on ? 'bg-amber-300' : 'bg-firuza-500'}`} />}
                    </button>
                  );
                })}
                <button type="button" onClick={() => setAll(sj.id)} className={`${compact ? 'h-12' : 'h-14'} rounded-2xl border-2 border-dashed border-blue-300 px-3 text-sm font-bold text-blue-800 hover:bg-blue-50`}>
                  {sel.length === GRADES.length ? 'Tozalash' : 'Hammasi'}
                </button>
              </div>
            </div>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-amber-50 px-4 py-3">
          <span className="text-base font-bold text-amber-900">Narx (1 yil):</span>
          <span className="text-2xl font-black text-ink tabular-nums">{formatSum(total)}</span>
        </div>
        <p className="text-sm font-semibold text-slate-500"><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-firuza-500 align-middle" /> — darslari tayyor sinf. Qolganlari tayyor bo‘lishi bilan ochiladi.</p>
      </div>
    </Field>
  );
}

function ExpiryChip({ t }) {
  const { tone, text } = expiryInfo(t);
  const cls = { none: 'bg-slate-100 text-slate-600', ok: 'bg-emerald-50 text-emerald-700', soon: 'bg-amber-100 text-amber-900', expired: 'bg-rose-100 text-rose-700' }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-xl px-3 py-1 font-bold ${cls}`}><CalendarDays size={16} /> {text}</span>;
}

function TeachersTab({ db, api }) {
  const empty = { name: '', school: '', region: '', access: {}, expires: addMonthsInput(Date.now(), SUBSCRIPTION_MONTHS), login: '', password: genPassword() };
  const [form, setForm] = useState(empty);
  const [loginTouched, setLoginTouched] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(null);
  const [query, setQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('');
  const [onlyExpiring, setOnlyExpiring] = useState(false);
  const [reveal, setReveal] = useState({});
  const [confirmDel, setConfirmDel] = useState(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState('');

  const schools = useMemo(() => {
    const m = new Map();
    [...db.teachers.map((t) => t.school), ...db.classes.map((c) => c.school)].forEach((s) => s && !m.has(normSchool(s)) && m.set(normSchool(s), s));
    return [...m.values()].sort();
  }, [db]);

  const set = (k, v) => {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === 'name' && !loginTouched && !editingId) next.login = suggestLogin(v);
      return next;
    });
  };

  const formRef = useRef(null);
  const resultRef = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    let login = form.login.trim().toLowerCase();
    // Login bo‘sh yoki avtomatik bo‘lsa — o‘zimiz yaratamiz va bandligini tekshiramiz
    if (!editingId && (!login || !loginTouched)) {
      const base = suggestLogin(form.name) || 'oqituvchi';
      login = base.length >= 3 ? base : base + 'oq';
      const taken = (l) => db.teachers.some((t) => t.login.toLowerCase() === l) || l === db.admin.login.toLowerCase();
      let n = 2;
      const root = login;
      while (taken(login)) { login = `${root}${n}`; n += 1; }
    }
    const errs = {};
    if (form.name.trim().length < 3) errs.name = 'Ism-familiyani kiriting';
    if (!form.school.trim()) errs.school = 'Maktabni kiriting';
    if (!Object.values(form.access || {}).some((g) => g.length)) errs.access = 'Kamida bitta fan va sinfni belgilang';
    if (!/^[a-z0-9._-]{3,30}$/.test(login)) errs.login = 'Kamida 3 ta belgi: lotin harflari, raqam, nuqta, chiziqcha';
    else if (db.teachers.some((t) => t.login.toLowerCase() === login && t.id !== editingId) || login === db.admin.login.toLowerCase()) errs.login = 'Bu login band';
    const pw = form.password.trim();
    if (editingId ? pw && pw.length < 6 : pw.length < 6) errs.password = 'Parol kamida 6 ta belgidan iborat bo‘lsin';
    setErrors(errs);
    if (Object.keys(errs).length) {
      setCreated(null);
      setTimeout(() => {
        const el = formRef.current?.querySelector('[data-err="1"]');
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
      return;
    }

    const access = {};
    SUBJECTS.forEach((sj) => { const g = (form.access?.[sj.id] || []).filter((x) => GRADES.includes(x)); if (g.length) access[sj.id] = [...g].sort((a, b) => a - b); });
    const ids = Object.keys(access);
    const data = {
      name: form.name.trim(), school: form.school.trim(), region: form.region, login, password: pw,
      access, expiresAt: dateInputToIso(form.expires),
      // eski ustunlar bilan moslik: paket va sinflar ham yoziladi
      subject: ids.length === 2 ? 'ona-tili-adabiyot' : ids[0] || '', grades: null,
    };
    setBusy(true);
    const err = await api.saveTeacher(editingId, data);
    setBusy(false);
    if (err) { setErrors({ login: err === 'Bu login band' ? err : undefined, form: err }); return; }
    setCreated({ name: data.name, login: data.login, password: data.password || '(o‘zgarmadi)' });
    setEditingId(null);
    setLoginTouched(false);
    setForm({ ...empty, school: data.school, region: data.region, password: genPassword() });
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30);
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setLoginTouched(true);
    setErrors({});
    setCreated(null);
    setForm({ name: t.name, school: t.school, region: t.region || '', access: rawAccess(t), expires: t.expiresAt ? toDateInput(Date.parse(t.expiresAt)) : '', login: t.login, password: t.password || '' });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetPassword = async (t) => {
    const password = genPassword();
    setActionError('');
    const err = await api.resetPassword(t, password);
    if (err) { setActionError(err); return; }
    setCreated({ name: t.name, login: t.login, password });
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30);
  };

  const remove = async (t) => {
    setActionError('');
    const err = await api.deleteTeacher(t);
    if (err) setActionError(err);
    setConfirmDel(null);
  };

  const expiringCount = db.teachers.filter((t) => ['soon', 'expired'].includes(expiryInfo(t).tone)).length;
  const list = db.teachers
    .filter((t) => !onlyExpiring || ['soon', 'expired'].includes(expiryInfo(t).tone))
    .filter((t) => !schoolFilter || normSchool(t.school) === schoolFilter)
    .filter((t) => [t.name, t.school, t.login, t.region || ''].join(' ').toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => a.school.localeCompare(b.school) || a.name.localeCompare(b.name));

  return (
    <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
      <div className="h-fit space-y-4">
      <form ref={formRef} onSubmit={submit} noValidate className="space-y-4 rounded-3xl border-2 border-blue-100 bg-white p-6">
        <h3 className="flex items-center gap-2 text-2xl font-extrabold text-blue-950">
          {editingId ? <Pencil size={26} /> : <UserPlus size={26} />} {editingId ? 'O‘qituvchini tahrirlash' : 'Yangi o‘qituvchi'}
        </h3>
        <Field label="Ism va familiya *" error={errors.name}>
          <input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Karimova Dilfuza" />
        </Field>
        <Field label="Maktab *" error={errors.school}>
          <input className={inputCls} list="dp-schools" value={form.school} onChange={(e) => set('school', e.target.value)} placeholder="45-maktab" />
          <datalist id="dp-schools">{schools.map((s) => <option key={s} value={s} />)}</datalist>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Field label="Hudud">
            <select className={inputCls} value={form.region} onChange={(e) => set('region', e.target.value)}>
              <option value="">Tanlang...</option>
              {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
        </div>
        <AccessPicker value={form.access} onChange={(v) => set('access', v)} error={errors.access} />
        <Field label="Obuna tugash sanasi">
          <input type="date" className={inputCls} value={form.expires || ''} onChange={(e) => set('expires', e.target.value)} />
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => set('expires', addMonthsInput(Date.now(), SUBSCRIPTION_MONTHS))} className="rounded-xl border-2 border-blue-100 px-3 py-1.5 text-sm font-bold text-blue-800 hover:bg-blue-50">Bugundan 12 oy</button>
            <button type="button" onClick={() => { const cur = form.expires ? Date.parse(`${form.expires}T12:00:00`) : Date.now(); set('expires', addMonthsInput(Math.max(cur, Date.now()), SUBSCRIPTION_MONTHS)); }} className="rounded-xl border-2 border-blue-100 px-3 py-1.5 text-sm font-bold text-blue-800 hover:bg-blue-50">+12 oy uzaytirish</button>
            <button type="button" onClick={() => set('expires', '')} className="rounded-xl border-2 border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-50">Muddatsiz</button>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-500">{form.expires ? `Shu kuni oxirigacha ochiq. Tugashiga ${EXPIRY_WARN_DAYS} kun qolganda o‘qituvchiga eslatma chiqadi.` : 'Muddatsiz — obuna o‘z-o‘zidan yopilmaydi.'}</p>
        </Field>
        <Field label="Login (avtomatik, o‘zgartirish mumkin)" error={errors.login}>
          <input className={inputCls} value={form.login} onChange={(e) => { setLoginTouched(true); set('login', e.target.value); }} placeholder="bo‘sh qolsa — avtomatik" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
        </Field>
        <Field label={editingId && REMOTE ? 'Yangi parol (bo‘sh qolsa — o‘zgarmaydi)' : 'Parol *'} error={errors.password}>
          <div className="flex gap-2">
            <input className={`${inputCls} font-mono`} value={form.password} onChange={(e) => set('password', e.target.value)} />
            <button type="button" onClick={() => set('password', genPassword())} title="Yangi parol yaratish" className="shrink-0 rounded-2xl border-2 border-blue-200 px-4 text-blue-800 hover:bg-blue-50">
              <RefreshCw size={24} />
            </button>
          </div>
        </Field>
        {Object.values(errors).some(Boolean) && (
          <div className="rounded-2xl bg-rose-50 px-4 py-3 text-base font-semibold text-rose-700">
            {errors.form ? errors.form : `Formani to‘ldiring: ${Object.values(errors).filter(Boolean).join('; ')}`}
          </div>
        )}
        <div className="flex flex-wrap gap-3 pt-2">
          <button type="submit" disabled={busy} className="inline-flex flex-1 items-center justify-center gap-3 rounded-2xl bg-blue-600 px-8 py-4 text-xl font-extrabold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700 active:scale-95 disabled:opacity-60">
            {busy ? <GirihLoader size={26} /> : <>{editingId ? 'Saqlash' : 'Yaratish'} {editingId ? <Save size={26} /> : <UserPlus size={26} />}</>}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setLoginTouched(false); setErrors({}); setForm(empty); }} className="rounded-2xl border-2 border-slate-200 px-5 text-lg font-bold text-slate-600 hover:bg-slate-50">
              Bekor qilish
            </button>
          )}
        </div>
      </form>
      <div ref={resultRef}>
        {created && <CredentialsCard {...created} onClose={() => setCreated(null)} />}
      </div>
      </div>

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_260px]">
          <div className="relative">
            <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className={`${inputCls} pl-12`} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ism, maktab, hudud yoki login" />
          </div>
          <select className={inputCls} value={schoolFilter} onChange={(e) => setSchoolFilter(e.target.value)}>
            <option value="">Barcha maktablar</option>
            {schools.map((sc) => <option key={sc} value={normSchool(sc)}>{sc}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-base font-semibold text-slate-500">{list.length} ta o‘qituvchi</p>
          {(expiringCount > 0 || onlyExpiring) && (
            <button type="button" onClick={() => setOnlyExpiring((v) => !v)} className={`rounded-xl px-3 py-1.5 text-sm font-bold ${onlyExpiring ? 'bg-anor-500 text-white' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'}`}>
              {onlyExpiring ? 'Hammasini ko‘rsatish' : `Muddati tugayotganlar: ${expiringCount}`}
            </button>
          )}
        </div>
        {actionError && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-base font-semibold text-rose-700">{actionError}</p>}
        {list.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-blue-200 bg-white p-10 text-center text-xl text-slate-500">O‘qituvchilar topilmadi</div>
        ) : (
          list.map((t) => {
            const classCount = db.classes.filter((c) => c.createdBy === t.id).length;
            return (
              <div key={t.id} className="flex flex-wrap items-center gap-4 rounded-3xl border-2 border-blue-100 bg-white p-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-900 text-lg font-bold text-white">{initials(t.name)}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-xl font-extrabold text-blue-950">{t.name}</div>
                  <div className="text-base text-slate-500">
                    {t.school}{t.region ? ` • ${t.region}` : ''} • {classCount} ta sinf kiritgan
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-base">
                    <span className="rounded-xl bg-firuza-50 px-3 py-1 font-bold text-firuza-700">{accessSummary(rawAccess(t))}</span>
                    <ExpiryChip t={t} />
                    <span className="rounded-xl bg-amber-50 px-3 py-1 font-bold text-amber-800">{formatSum(accessPrice(rawAccess(t)))} / yil</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-base">
                    <span className="rounded-xl bg-blue-50 px-3 py-1 font-bold text-blue-800">Login: {t.login}</span>
                    {t.password ? (
                      <button onClick={() => setReveal((r) => ({ ...r, [t.id]: !r[t.id] }))} className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1 font-mono font-bold text-slate-700">
                        Parol: {reveal[t.id] ? t.password : '••••••'} {reveal[t.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1 font-semibold text-slate-500"><Lock size={16} /> Parol shifrlangan</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => startEdit(t)} className="inline-flex items-center gap-1 rounded-xl border-2 border-blue-100 px-3 py-2 font-bold text-blue-800 hover:bg-blue-50"><Pencil size={18} /> Tahrirlash</button>
                  <button onClick={() => resetPassword(t)} className="inline-flex items-center gap-1 rounded-xl border-2 border-blue-100 px-3 py-2 font-bold text-blue-800 hover:bg-blue-50"><KeyRound size={18} /> Yangi parol</button>
                  {confirmDel === t.id ? (
                    <button onClick={() => remove(t)} className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 font-bold text-white"><Trash2 size={18} /> Tasdiqlash</button>
                  ) : (
                    <button onClick={() => setConfirmDel(t.id)} className="inline-flex items-center gap-1 rounded-xl border-2 border-rose-200 px-3 py-2 font-bold text-rose-600 hover:bg-rose-50"><Trash2 size={18} /> O‘chirish</button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

function ClassesTab({ db, api }) {
  const [open, setOpen] = useState(null);
  const [schoolFilter, setSchoolFilter] = useState('');
  const [confirmDel, setConfirmDel] = useState(null);
  const groups = useMemo(() => {
    const m = new Map();
    db.classes.forEach((c) => {
      const k = normSchool(c.school);
      if (!m.has(k)) m.set(k, { name: c.school, classes: [] });
      m.get(k).classes.push(c);
    });
    return [...m.values()]
      .map((g) => ({ ...g, classes: g.classes.sort((a, b) => a.grade - b.grade || a.letter.localeCompare(b.letter)) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [db.classes]);

  if (!groups.length) {
    return <div className="rounded-3xl border-2 border-dashed border-blue-200 bg-white p-10 text-center text-xl text-slate-500">Hali sinf kiritilmagan. Sinflarni o‘qituvchilar birinchi darsda yaratadi.</div>;
  }

  const shown = schoolFilter ? groups.filter((g) => normSchool(g.name) === schoolFilter) : groups;
  return (
    <div className="space-y-6">
      <select className={`${inputCls} max-w-sm`} value={schoolFilter} onChange={(e) => setSchoolFilter(e.target.value)}>
        <option value="">Barcha maktablar ({groups.length})</option>
        {groups.map((g) => <option key={g.name} value={normSchool(g.name)}>{g.name}</option>)}
      </select>
      {shown.map((g) => (
        <section key={g.name} className="rounded-3xl border-2 border-blue-100 bg-white p-6">
          <h3 className="flex items-center gap-2 text-2xl font-extrabold text-blue-950"><Building2 size={26} /> {g.name} <span className="text-lg font-semibold text-slate-400">({g.classes.length} ta sinf)</span></h3>
          <div className="mt-4 space-y-3">
            {g.classes.map((c) => (
              <div key={c.id} className="rounded-2xl border-2 border-blue-50 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-2xl bg-blue-600 px-4 py-2 text-2xl font-extrabold text-white">{classLabel(c)}</span>
                  <span className="flex-1 text-lg text-slate-600">{c.students.length} nafar o‘quvchi • kiritgan: {c.createdByName || '—'}</span>
                  <button onClick={() => setOpen(open === c.id ? null : c.id)} className="inline-flex items-center gap-1 rounded-xl border-2 border-blue-100 px-3 py-2 font-bold text-blue-800 hover:bg-blue-50">
                    <ChevronDown size={18} className={open === c.id ? 'rotate-180' : ''} /> Ro‘yxat
                  </button>
                  {confirmDel === c.id ? (
                    <button onClick={async () => { await api.deleteClass(c); setConfirmDel(null); }} className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-2 font-bold text-white"><Trash2 size={18} /> Tasdiqlash</button>
                  ) : (
                    <button onClick={() => setConfirmDel(c.id)} className="inline-flex items-center gap-1 rounded-xl border-2 border-rose-200 px-3 py-2 font-bold text-rose-600 hover:bg-rose-50"><Trash2 size={18} /> O‘chirish</button>
                  )}
                </div>
                {open === c.id && (
                  <ol className="mt-3 grid list-decimal gap-1 pl-8 text-lg text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
                    {c.students.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function SettingsTab({ db, api }) {
  const [form, setForm] = useState({ current: '', login: db.admin.login, password: '' });
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    if (form.password.trim().length < 6) { setMsg({ ok: false, t: 'Yangi parol kamida 6 ta belgi' }); return; }
    if (!REMOTE && form.login.trim().length < 3) { setMsg({ ok: false, t: 'Login kamida 3 ta belgi' }); return; }
    const err = await api.changeAdmin(form);
    if (err) { setMsg({ ok: false, t: err }); return; }
    setForm({ current: '', login: form.login.trim(), password: '' });
    setMsg({ ok: true, t: 'Saqlandi. Keyingi safar yangi parol bilan kiring.' });
  };
  return (
    <form onSubmit={submit} className="max-w-xl space-y-4 rounded-3xl border-2 border-blue-100 bg-white p-6">
      <h3 className="flex items-center gap-2 text-2xl font-extrabold text-blue-950"><Settings size={26} /> Administrator paroli</h3>
      <p className="text-base text-slate-500">
        {REMOTE ? 'Supabase rejimi: login — «admin», parol Supabase Auth’da shifrlangan holda saqlanadi.' : 'Demo rejim: ma’lumotlar shu brauzerda saqlanadi.'}
      </p>
      <Field label="Joriy parol"><input type="password" className={inputCls} value={form.current} onChange={(e) => setForm({ ...form, current: e.target.value })} /></Field>
      {!REMOTE && <Field label="Yangi login"><input className={inputCls} value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} /></Field>}
      <Field label="Yangi parol"><input type="password" className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></Field>
      {msg && <p className={`rounded-2xl px-4 py-3 text-lg font-semibold ${msg.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>{msg.t}</p>}
      <PrimaryButton icon={Save}>Saqlash</PrimaryButton>
    </form>
  );
}

function AdminPanel({ db, api, loadGlobal }) {
  const [tab, setTab] = useState('teachers');
  const schoolCount = new Set([...db.teachers.map((t) => normSchool(t.school)), ...db.classes.map((c) => normSchool(c.school))]).size;
  const studentCount = db.classes.reduce((n, c) => n + c.students.length, 0);
  const tabs = [
    { id: 'teachers', label: 'O‘qituvchilar', icon: Users },
    { id: 'classes', label: 'Sinflar', icon: School },
    { id: 'rating', label: 'Reyting', icon: Trophy },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
  ];
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <PageTitle title="Bosh admin paneli" subtitle="Barcha maktablar: o‘qituvchilarga login-parol berish, sinflar va o‘quvchilarni boshqarish" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="O‘qituvchilar" value={db.teachers.length} />
        <StatCard icon={Building2} label="Maktablar" value={schoolCount} />
        <StatCard icon={School} label="Sinflar" value={db.classes.length} />
        <StatCard icon={GraduationCap} label="O‘quvchilar" value={studentCount} />
      </div>
      <div className="my-6 flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: I }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-lg font-bold transition ${tab === id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'border-2 border-blue-100 bg-white text-blue-900 hover:bg-blue-50'}`}
          >
            <I size={22} /> {label}
          </button>
        ))}
      </div>
      <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${REMOTE ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
        <span className={`h-2.5 w-2.5 rounded-full ${REMOTE ? 'bg-emerald-500' : 'bg-amber-500'}`} />
        {REMOTE ? 'Supabase ulangan — ma’lumotlar bulutda' : 'Demo rejim — ma’lumotlar faqat shu brauzerda'}
      </div>
      {tab === 'teachers' && <TeachersTab db={db} api={api} />}
      {tab === 'classes' && <ClassesTab db={db} api={api} />}
      {tab === 'rating' && <AdminRatingTab loadGlobal={loadGlobal} />}
      {tab === 'settings' && <SettingsTab db={db} api={api} />}
    </div>
  );
}

/* ---------- Sinf (harf) tanlash / yaratish ---------- */
function ClassScreen({ teacher, grade, schoolClasses, onPick, onCreate, onBack }) {
  const list = schoolClasses.filter((c) => c.grade === grade).sort((a, b) => a.letter.localeCompare(b.letter));
  const [creating, setCreating] = useState(list.length === 0);
  const [letter, setLetter] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const usedLetters = list.map((c) => c.letter);
  const students = parseStudents(text);

  const [saving, setSaving] = useState(false);
  const save = async () => {
    if (saving) return;
    const L = letter.trim().toUpperCase();
    if (!L) { setError('Sinf harfini tanlang'); return; }
    if (usedLetters.includes(L)) { setError(`${grade}-${L} sinfi allaqachon bor — uni ro‘yxatdan tanlang`); return; }
    if (students.length < 2) { setError('Kamida 2 ta o‘quvchi kiriting (har qatorda bitta)'); return; }
    setSaving(true);
    const err = await onCreate(L, students);
    setSaving(false);
    if (err) setError(err);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <PageTitle title={`${grade}-sinflar`} subtitle={`Qaysi sinfga dars berasiz? • ${teacher?.school}`} onBack={onBack} />

      {list.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {list.map((c) => (
            <button
              key={c.id}
              onClick={() => onPick(c.id)}
              className="flex flex-col items-center gap-2 rounded-3xl border-2 border-blue-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl active:scale-95"
            >
              <span className="text-5xl md:text-6xl font-extrabold text-blue-900">{classLabel(c)}</span>
              <span className="text-lg font-bold text-slate-600">{c.students.length} nafar o‘quvchi</span>
              <span className="text-sm text-slate-400">kiritgan: {c.createdBy === teacher?.id ? 'siz' : c.createdByName}</span>
            </button>
          ))}
          {!creating && (
            <button
              onClick={() => setCreating(true)}
              className="flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-blue-300 bg-blue-50/50 p-6 text-blue-700 transition hover:border-blue-500 hover:bg-blue-50"
            >
              <Plus size={48} />
              <span className="text-xl font-extrabold">Yangi sinf qo‘shish</span>
            </button>
          )}
        </div>
      )}

      {creating && (
        <div className="mt-6 rounded-3xl border-2 border-blue-100 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-extrabold text-blue-950">Yangi sinf yaratish</h2>
          <p className="mt-1 text-lg text-slate-500">
            Sinf bir marta kiritiladi. {teacher?.school}dagi boshqa o‘qituvchilar ham shu sinf ro‘yxatini tayyor holda ko‘radi.
          </p>
          <div className="mt-5">
            <div className="mb-2 text-lg font-bold text-blue-950">Sinf harfi</div>
            <div className="flex flex-wrap items-center gap-2">
              {CLASS_LETTERS.map((L) => {
                const used = usedLetters.includes(L);
                return (
                  <button
                    key={L}
                    disabled={used}
                    onClick={() => { setLetter(L); setError(''); }}
                    className={`h-16 min-w-16 rounded-2xl border-2 px-4 text-2xl font-extrabold transition disabled:cursor-not-allowed disabled:opacity-30 ${letter === L ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 text-slate-700 hover:border-blue-400'}`}
                  >
                    {grade}-{L}
                  </button>
                );
              })}
              <input
                value={CLASS_LETTERS.includes(letter) ? '' : letter}
                onChange={(e) => { setLetter(e.target.value.toUpperCase().slice(0, 3)); setError(''); }}
                placeholder="boshqa"
                className="h-16 w-28 rounded-2xl border-2 border-slate-200 px-3 text-center text-xl font-bold uppercase outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div className="mt-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-lg font-bold text-blue-950">O‘quvchilar ro‘yxati — har qatorda bitta ({students.length} nafar)</span>
              <button onClick={() => setText(DEFAULT_ROSTER.join('\n'))} className="text-base font-bold text-blue-700 hover:underline">Namuna ro‘yxatni qo‘yish</button>
            </div>
            <textarea
              value={text}
              onChange={(e) => { setText(e.target.value); setError(''); }}
              rows={10}
              placeholder={'Abdullayev Sardor\nAliyeva Madina\n...'}
              className="w-full rounded-2xl border-2 border-slate-200 p-4 text-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
          {error && <p className="mt-3 rounded-2xl bg-rose-50 px-4 py-3 text-lg font-semibold text-rose-700">{error}</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            <PrimaryButton onClick={save} icon={Save}>Saqlash va davom etish</PrimaryButton>
            {list.length > 0 && (
              <button onClick={() => setCreating(false)} className="rounded-2xl border-2 border-slate-200 px-6 py-4 text-xl font-bold text-slate-600 hover:bg-slate-50">Bekor qilish</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   O‘QITUVCHI UCHUN QO‘LLANMA
   ============================================================ */
const GUIDE_KEY = 'darsplay_guide_seen_v1';

const GUIDE_STEPS = [
  {
    icon: Play, color: 'bg-blue-600', title: 'Darsni boshlash',
    text: 'Bosh sahifada «Darsni boshlash» → fan → sinf (raqam) → sinf harfi → mavzu.',
    tips: [
      'Sinf birinchi marta kiritilganda o‘quvchilar ro‘yxatini yozasiz yoki nusxalab qo‘yasiz (har qatorda bitta ism).',
      'Ro‘yxat maktabingizdagi boshqa o‘qituvchilarga ham tayyor holda chiqadi — qayta yozish shart emas.',
    ],
  },
  {
    icon: BookOpen, color: 'bg-indigo-600', title: 'Mavzu va dars',
    text: 'Mavzular boblar bo‘yicha yig‘ilgan. Bob nomini bossangiz ochiladi yoki yopiladi, yuqorida qidiruv bor.',
    tips: [
      '«Darsni boshlash» — darslik asosidagi tushuntirish slaydlari. «Keyingi» tugmasi yoki yon paneldan slayd tanlanadi.',
      'Proyektorda yuqoridagi to‘liq ekran tugmasini bosing — matn kattaroq va aniqroq ko‘rinadi.',
    ],
  },
  {
    icon: LayoutGrid, color: 'bg-violet-600', title: 'O‘yin tanlash',
    text: 'Har bir darsga 5 ta o‘yin taklif qilinadi va ular darsdan darsga almashib turadi. Qolganlari «Boshqa o‘yinlar»da.',
    tips: [
      '«Tasodifiy o‘yin» tugmasi o‘yinni o‘zi tanlab beradi.',
      'Jami 25 ta o‘yin: Test, Rostmi?, Millioner, Savol-javob, Moslashtirish, Harflar, Xotira, Yashirin so‘z, Joyda, Portlash, Poyga hamda fikrlash o‘yinlari — Voqealar zanjiri, Ortiqchasini top, Bahs maydoni, Ijodiy topshiriq (adabiyot darslarida), «O‘yin bekatlari» (adabiyot: 4–8 xil bekat, baraban va blits, bitta o‘yinda savol takrorlanmaydi), imlo o‘yinlari — Qaysi harf?, Imlo bellashuvi (9-sinf ona tili) va so‘z o‘yinlari — Krossvord, So‘ztop, Yettilik, Guruhlar, Tugunlar (barcha sinf va fanlarda, so‘zlar dars materialidan olinadi).',
    ],
  },
  {
    icon: Users, color: 'bg-emerald-600', title: 'Jamoalar',
    text: 'O‘yindan oldin yakka yoki 2–4 jamoa tanlanadi. «Ro‘yxat» bo‘limida sinf avtomatik ravishda teng jamoalarga bo‘linadi.',
    tips: [
      'Jamoalarga bo‘lsangiz, ballar har bir o‘quvchining reytingiga ham yoziladi.',
      'O‘yin paytida jamoa ballarini +5 / −5 tugmalari bilan qo‘lda tuzatish mumkin.',
    ],
  },
  {
    icon: UserCheck, color: 'bg-amber-500', title: 'O‘quvchi tanlash',
    text: `Javob beruvchini tanlashning ${PICKERS.length} usuli: ${PICKERS.map((p) => p.name).join(', ')}. Hammasi to‘liq ekranli sahnada ochiladi.`,
    tips: [
      '«Sehrli kartalar»da kartalar aralashadi va o‘quvchining o‘zi bittasini ochadi. «Orbita»da ismlar aylanib, biri markazga tortiladi.',
      '«Ot poygasi»da 8 tagacha o‘quvchi yo‘lakda chopadi, «Lotereya»da sharlar barabandan chiqadi, «Bek sakraydi»da sinf maskoti ismlar ustida sakrab yuradi.',
      '«Partalar»da sinf xaritasini bir marta tuzasiz: tanlangan o‘quvchining partasi yonadi, jamoalar esa qatorlar bo‘yicha bo‘linadi.',
      '«Takrorlanmasin» yoqilsa, bir marta chiqqan o‘quvchi qayta chiqmaydi.',
      'Kamera faqat Chrome yoki Edge’da, ruxsat berilganda ishlaydi. Ishlamasa, «Kamerasiz tanlash» tugmasi bor.',
      'Tanlangan o‘quvchi topgan ball uning «shaxsiy» baliga qo‘shiladi.',
    ],
  },
  {
    icon: Trophy, color: 'bg-orange-500', title: 'Natijalar va reyting',
    text: 'O‘yin oxirigacha o‘ynalsa, natija o‘zi saqlanadi. Reyting uch darajada: sinf, butun maktab va maktablararo.',
    tips: [
      'Bosh sahifada sinf nomini bossangiz — shu sinf reytingi va o‘yinlar tarixi ochiladi.',
      'Maktablararo reytingda o‘quvchilarning ismlari ko‘rsatilmaydi, faqat maktab va sinf natijalari.',
    ],
  },
  {
    icon: NotebookPen, color: 'bg-fuchsia-600', title: 'O‘z savollaringiz',
    text: 'Mavzular sahifasidagi «O‘z savollarim» tugmasi orqali test, juftlik, savol-javob va guruhlash savollarini qo‘shasiz.',
    tips: [
      'Pastdagi panelda qaysi o‘yinlar ochilishi ko‘rinib turadi.',
      'To‘plamni maktabingizdagi hamkasblarga ko‘rsatish yoki faqat o‘zingiz uchun saqlash mumkin.',
    ],
  },
  {
    icon: PenLine, color: 'bg-teal-600', title: 'Doska va soat',
    text: 'Sarlavhadagi «Doska» tugmasi istalgan joyda elektron doskani ochadi: qalam, marker, shakllar, matn, katak/chiziqli fon, taymer va soat.',
    tips: [
      'Doskani rasm sifatida saqlab olish yoki to‘liq ekranda ochish mumkin. Dars slaydi ustiga ham chizsa bo‘ladi.',
      'Sarlavhada va doskada aniq vaqt ko‘rinib turadi — darsning tugashiga qancha qolganini kuzatish oson.',
      'Quloq belgisi — «Sinf tinchligi»: mikrofon shovqinni o‘lchaydi, ekranning o‘ng tomonida shkala turadi. Sinf 30 soniya jim tursa — 1 yulduz. Ovoz yozilmaydi.',
    ],
  },
  {
    icon: CalendarDays, color: 'bg-rose-600', title: 'Obuna va sozlamalar',
    text: 'Ism kartochkangizni bossangiz menyu ochiladi: «Obunalarim», alifbo, katta kursor va chiqish.',
    tips: [
      '«Obunalarim»da ochiq fan va sinflar, muddati va «Uzaytirish» / «Sinf qo‘shish» tugmalari bor (Telegram @dars_play_admin).',
      '«O‘zbek | Özbek» — butun saytni amaldagi yoki yangi alifboda (Ö, Ğ, Ş, Ç) ko‘rsatadi. Imlo o‘yinlari darslikka mos qoladi.',
      'Sichqoncha belgisi — «Katta kursor»: proyektorda kursor yaxshi ko‘rinadi. Dars slaydlarida kursor lazer nuqtaga aylanadi.',
    ],
  },
];

const GUIDE_FAQ = [
  ['Bugun kelmagan o‘quvchilarni qanday belgilayman?', 'Mavzular sahifasida yoki o‘yin oldidagi «O‘quvchilar va jamoalar» sahifasida «Davomat» tugmasini bosing va kelmaganlarni belgilang. Ular shu kuni baraban, kartalar, partalar va jamoalarga tushmaydi. Ertasi kuni ro‘yxat yana to‘liq bo‘ladi.'],
  ['Krossvord, So‘ztop va boshqa so‘z o‘yinlari qayerda?', 'Har bir darsning «O‘yinlar» oynasida («Boshqa o‘yinlar» ichida ham). So‘zlar va izohlar shu darsning test, juftlik va guruhlash materialidan avtomatik olinadi; yetmasa, shu sinfning yaqin darslaridan qo‘shiladi. Yettilikda lug‘atda yo‘q so‘zni ustoz «Ha, qabul» tugmasi bilan qabul qiladi.'],
  ['Parolimni unutdim', `Telegram'da @${TELEGRAM_USER} ga yozing — yangi parol yuboriladi.`],
  ['Sinf ro‘yxatini o‘zgartirmoqchiman', 'O‘yin oldidagi «Jamoalar va o‘quvchilar» sahifasida ro‘yxatni tahrirlab, saqlang. O‘zgarish maktabingizdagi barcha o‘qituvchilarda ko‘rinadi.'],
  ['Kamera ishlamayapti', 'Saytni Chrome yoki Edge’da oching. Manzil satridagi qulf belgisini bosib, kameraga ruxsat bering va sahifani yangilang. Kamera Zoom yoki Telegram’da ochiq bo‘lsa, o‘sha dasturni yoping.'],
  ['Ovoz kerak emas', 'Yuqoridagi karnay belgisini bosing — ovoz o‘chadi. Qayta bossangiz yoqiladi.'],
  ['Reytingda o‘quvchilar bali 0', 'Ballar o‘quvchiga yozilishi uchun o‘yin oldidan jamoalarga bo‘ling yoki o‘yin paytida «O‘quvchi tanlash»dan foydalaning.'],
  ['Obunamni qanday uzaytiraman?', `Ism kartochkangiz → «Obunalarim» → «Uzaytirish». Telegram'da @${TELEGRAM_USER} ochiladi, xabar tayyor bo‘ladi. Muddat tugashiga ${EXPIRY_WARN_DAYS} kun qolganda bosh sahifada eslatma ham chiqadi.`],
  ['Yangi alifboda ko‘rsatish mumkinmi?', 'Ha. Sarlavhadagi (telefonda — menyudagi) «Özbek» tugmasini bosing. Qaytarish uchun «O‘zbek»ni bosing. Tanlov eslab qolinadi.'],
  ['Sinf maskoti nima?', 'Har sinfning o‘z «Bek» bo‘risi bor (bosh sahifa → «Sinf maskotlari»). O‘yindagi har 10 ball = 1 yulduz, «Sinf tinchligi»da 30 soniya jimlik = 1 yulduz, ustoz +1/+5 bilan rag‘batlantirishi ham mumkin. Yulduzlar bilan bo‘ri bolasi Afsonaviy Ko‘kbo‘rigacha 8 darajada o‘sadi, milliy kiyimlar ochiladi: tumor, Chust do‘ppisi, belbog‘, atlas chopon, dutor, Bek sallasi. Ochilgan kiyimni bosib kiydirish yoki yechish mumkin. O‘yin paytida Bek ekranning pastki chap burchagida turadi: to‘g‘ri javobda quvonadi, xatoda xafa bo‘ladi (× bilan yashirsa bo‘ladi). Ismi va rangini o‘zgartirsa bo‘ladi. Maskot bulutda saqlanadi — maktabdagi boshqa o‘qituvchilar va boshqa kompyuterda ham ko‘rinadi.'],
  ['Proyektorda kursor ko‘rinmayapti', 'Sarlavhadagi sichqoncha belgisini bosing — «Katta kursor» yoqiladi.'],
];

function GuideScreen({ onBack, onStart }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
      <PageTitle title="Qo‘llanma" subtitle={`Dars play’dan foydalanish — ${GUIDE_STEPS.length} qadamda`} onBack={onBack} />

      <div className="mb-6 rounded-[2rem] bg-blue-900 p-6 text-white md:p-8">
        <h2 className="text-2xl md:text-3xl font-extrabold">Bir darsning tartibi</h2>
        <div className="mt-5 flex flex-wrap items-center gap-2 text-lg font-bold">
          {['Fan va sinf', 'Mavzu', 'Tushuntirish', 'O‘yin', 'Jamoalar', 'Natija'].map((t, i, arr) => (
            <span key={t} className="flex items-center gap-2">
              <span className="rounded-2xl bg-white/15 px-4 py-2">{i + 1}. {t}</span>
              {i < arr.length - 1 && <ChevronRight size={22} className="text-blue-300" />}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {GUIDE_STEPS.map((s, i) => {
          const I = s.icon;
          const isOpen = open === i;
          return (
            <section key={s.title} className="rounded-3xl border-2 border-blue-100 bg-white">
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center gap-4 rounded-3xl p-5 text-left hover:bg-blue-50/50" aria-expanded={isOpen}>
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${s.color} text-white`}><I size={30} /></div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold uppercase tracking-wide text-slate-400">{i + 1}-qadam</div>
                  <div className="text-2xl font-extrabold text-blue-950">{s.title}</div>
                </div>
                <ChevronDown size={28} className={`shrink-0 text-blue-700 transition ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              {isOpen && (
                <div className="dp-pop px-5 pb-6 md:pl-[5.75rem]">
                  <p className="text-xl text-slate-700">{s.text}</p>
                  <ul className="mt-3 space-y-2">
                    {s.tips.map((t) => (
                      <li key={t} className="flex items-start gap-2 text-lg text-slate-600"><CheckCircle2 size={22} className="mt-0.5 shrink-0 text-emerald-500" /> {t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </div>

      <h2 className="mb-3 mt-10 flex items-center gap-2 text-2xl font-extrabold text-blue-950"><CircleHelp size={28} /> Ko‘p beriladigan savollar</h2>
      <div className="space-y-2">
        {GUIDE_FAQ.map(([q, a]) => (
          <details key={q} className="rounded-2xl border-2 border-blue-100 bg-white p-4">
            <summary className="cursor-pointer text-xl font-bold text-blue-900">{q}</summary>
            <p className="mt-2 text-lg text-slate-600">{a}</p>
          </details>
        ))}
      </div>

      {onStart && (
        <div className="mt-10 text-center">
          <PrimaryButton onClick={onStart} icon={Play}>Darsni boshlash</PrimaryButton>
        </div>
      )}
    </div>
  );
}

function WelcomeModal({ name, onGuide, onClose }) {
  return (
    <Modal onClose={onClose}>
      <div className="text-center">
        <div className="mx-auto w-fit"><Logo size={64} showText={false} /></div>
        <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-blue-950">Xush kelibsiz{name ? `, ${name}` : ''}!</h2>
        <p className="mx-auto mt-3 max-w-lg text-xl text-slate-600">
          Dars play — darslik mavzularini tushuntirish va sinf bilan o‘yin o‘ynash uchun. Qisqa qo‘llanma bilan 2 daqiqada tanishib chiqing.
        </p>
        <div className="mt-6 grid gap-3 text-left sm:grid-cols-3">
          {[[BookOpen, 'Tushuntirish', 'darslik asosida slaydlar'], [LayoutGrid, '17 ta o‘yin', '2–4 jamoa bilan'], [Trophy, 'Reyting', 'sinf va maktab bo‘yicha']].map(([I, t, d]) => (
            <div key={t} className="rounded-2xl bg-blue-50 p-4">
              <I size={28} className="text-blue-700" />
              <div className="mt-2 text-lg font-extrabold text-blue-950">{t}</div>
              <div className="text-base text-slate-500">{d}</div>
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <PrimaryButton onClick={onGuide} icon={CircleHelp}>Qo‘llanmani ochish</PrimaryButton>
          <button onClick={onClose} className="rounded-2xl border-2 border-blue-200 px-6 py-4 text-xl font-bold text-blue-900 hover:bg-blue-50">Keyinroq</button>
        </div>
      </div>
    </Modal>
  );
}

/* ============================================================
   DOSKA — interaktiv doska / slayd ustiga chizish
   ============================================================ */
const BOARD_KEY = 'darsplay_board_v1';
const BOARD_BGS = [
  { id: 'white', name: 'Oq', dark: false, css: { background: '#ffffff' } },
  { id: 'grid', name: 'Katak', dark: false, css: { backgroundColor: '#ffffff', backgroundImage: 'linear-gradient(#dbeafe 1px, transparent 1px), linear-gradient(90deg, #dbeafe 1px, transparent 1px)', backgroundSize: '40px 40px' } },
  { id: 'lines', name: 'Chiziqli', dark: false, css: { backgroundColor: '#fffdf5', backgroundImage: 'linear-gradient(#bfdbfe 1px, transparent 1px)', backgroundSize: '100% 48px' } },
  { id: 'chalk', name: 'Yashil doska', dark: true, css: { backgroundColor: '#1f4d3a', backgroundImage: 'radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px)', backgroundSize: '6px 6px' } },
  { id: 'black', name: 'Qora', dark: true, css: { background: '#0f172a' } },
  { id: 'dots', name: 'Nuqtali', dark: false, css: { backgroundColor: '#ffffff', backgroundImage: 'radial-gradient(#94a3b8 1.4px, transparent 1.6px)', backgroundSize: '32px 32px' } },
  { id: 'husnixat', name: 'Husnixat', dark: false, css: { backgroundColor: '#fffdf5', backgroundImage: 'linear-gradient(#93c5fd 2px, transparent 2px), repeating-linear-gradient(90deg, #fca5a5 0 10px, transparent 10px 20px), linear-gradient(#93c5fd 2px, transparent 2px)', backgroundSize: '100% 96px, 100% 96px, 100% 96px', backgroundPosition: '0 24px, 0 47px, 0 70px', backgroundRepeat: 'repeat-y, repeat-y, repeat-y' } },
  { id: 'coord', name: 'Koordinata', dark: false, css: { backgroundColor: '#ffffff', backgroundImage: 'linear-gradient(90deg, transparent calc(50% - 1px), #334155 calc(50% - 1px), #334155 calc(50% + 1px), transparent calc(50% + 1px)), linear-gradient(transparent calc(50% - 1px), #334155 calc(50% - 1px), #334155 calc(50% + 1px), transparent calc(50% + 1px)), linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)', backgroundSize: '100% 100%, 100% 100%, 40px 40px, 40px 40px', backgroundPosition: '0 0, 0 0, center, center' } },
  { id: 'koshin', name: 'Lojuvard', dark: true, css: { backgroundColor: '#1B2440', backgroundImage: 'radial-gradient(rgba(242,207,122,.08) 1.5px, transparent 1.6px)', backgroundSize: '28px 28px' } },
];
const BOARD_SHAPES = [
  { id: 'line', name: 'To‘g‘ri chiziq', icon: Minus, key: 'l' },
  { id: 'arrow', name: 'Strelka', icon: MoveUpRight, key: 'a' },
  { id: 'rect', name: 'To‘rtburchak', icon: Square, key: 'r' },
  { id: 'ellipse', name: 'Doira', icon: Circle, key: 'o' },
  { id: 'tri', name: 'Uchburchak', icon: Triangle, key: 'y' },
];
const BOARD_STAMPS = ['⭐', '✅', '❌', '❓', '❗', '👍', '👏', '🏆', '💡', '❤️', '😊', '🔥', '1️⃣', '2️⃣', '3️⃣', '➕'];
const NOTE_COLORS = ['#FDE68A', '#BBF7D0', '#BFDBFE', '#FBCFE8', '#FED7AA'];
const BOARD_IMG = new Map();
const boardImgListeners = new Set();
function boardImage(src) {
  let im = BOARD_IMG.get(src);
  if (!im) {
    im = new Image();
    im.onload = () => boardImgListeners.forEach((f) => f());
    im.src = src;
    BOARD_IMG.set(src, im);
  }
  return im;
}
function boardWrap(ctx, text, maxW) {
  const out = [];
  String(text).split('\n').forEach((para) => {
    let line = '';
    para.split(' ').forEach((w) => {
      const t = line ? `${line} ${w}` : w;
      if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t;
    });
    out.push(line);
  });
  return out;
}
/** Obyekt chegarasi — tanlash va siljitish uchun. */
function boardBBox(o) {
  if (o.pts) {
    let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
    for (let k = 0; k < o.pts.length; k += 2) { x0 = Math.min(x0, o.pts[k]); x1 = Math.max(x1, o.pts[k]); y0 = Math.min(y0, o.pts[k + 1]); y1 = Math.max(y1, o.pts[k + 1]); }
    const p = o.w / 2 + 4;
    return [x0 - p, y0 - p, x1 + p, y1 + p];
  }
  if ('x1' in o) return [Math.min(o.x1, o.x2) - 6, Math.min(o.y1, o.y2) - 6, Math.max(o.x1, o.x2) + 6, Math.max(o.y1, o.y2) + 6];
  if (o.t === 'text') return [o.x - 4, o.y - 4, o.x + (o.wd || 200) + 4, o.y + o.size * 1.2 * String(o.text).split('\n').length + 4];
  return [o.x, o.y, o.x + (o.w || 0), o.y + (o.h || 0)];
}
function boardMove(o, dx, dy) {
  if (o.pts) return { ...o, pts: o.pts.map((v, k) => v + (k % 2 ? dy : dx)) };
  if ('x1' in o) return { ...o, x1: o.x1 + dx, x2: o.x2 + dx, y1: o.y1 + dy, y2: o.y2 + dy };
  return { ...o, x: o.x + dx, y: o.y + dy };
}
const BOARD_COLORS_LIGHT = ['#0f172a', '#2563eb', '#dc2626', '#16a34a', '#f59e0b', '#9333ea', '#ec4899', '#0891b2'];
const BOARD_COLORS_DARK = ['#ffffff', '#93c5fd', '#fca5a5', '#86efac', '#fde047', '#d8b4fe', '#f9a8d4', '#67e8f9'];
const BOARD_SIZES = [
  { id: 's', name: 'Ingichka', pen: 3, er: 24, font: 28 },
  { id: 'm', name: 'O‘rta', pen: 6, er: 48, font: 40 },
  { id: 'l', name: 'Qalin', pen: 12, er: 90, font: 64 },
];
const BOARD_TOOLS = [
  { id: 'pen', name: 'Qalam', icon: Pencil, key: 'p' },
  { id: 'hl', name: 'Marker', icon: Highlighter, key: 'm' },
  { id: 'laser', name: 'Lazer ko‘rsatkich', icon: Wand2, key: 'k' },
  { id: 'shape', name: 'Shakllar', icon: Shapes, key: 's' },
  { id: 'text', name: 'Matn', icon: Type, key: 't' },
  { id: 'note', name: 'Yopishqoq qog‘oz', icon: StickyNote, key: 'n' },
  { id: 'stamp', name: 'Muhr (rag‘bat belgisi)', icon: Stamp, key: 'b' },
  { id: 'move', name: 'Tanlash va siljitish', icon: Move, key: 'v' },
  { id: 'eraser', name: 'O‘chirg‘ich', icon: Eraser, key: 'e' },
];

function boardDraw(ctx, o) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = o.color;
  ctx.fillStyle = o.color;
  ctx.lineWidth = o.w;
  if (o.t === 'pen' || o.t === 'hl' || o.t === 'eraser') {
    if (o.t === 'eraser') { ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; ctx.fillStyle = '#000'; }
    if (o.t === 'hl') ctx.globalAlpha = 0.35;
    const p = o.pts;
    if (p.length < 3) {
      ctx.beginPath(); ctx.arc(p[0], p[1], o.w / 2, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      for (let k = 2; k < p.length - 2; k += 2) {
        const mx = (p[k] + p[k + 2]) / 2;
        const my = (p[k + 1] + p[k + 3]) / 2;
        ctx.quadraticCurveTo(p[k], p[k + 1], mx, my);
      }
      ctx.lineTo(p[p.length - 2], p[p.length - 1]);
      ctx.stroke();
    }
  } else if (o.t === 'line' || o.t === 'arrow') {
    ctx.beginPath(); ctx.moveTo(o.x1, o.y1); ctx.lineTo(o.x2, o.y2); ctx.stroke();
    if (o.t === 'arrow') {
      const ang = Math.atan2(o.y2 - o.y1, o.x2 - o.x1);
      const len = Math.max(18, o.w * 4);
      ctx.beginPath();
      ctx.moveTo(o.x2, o.y2);
      ctx.lineTo(o.x2 - len * Math.cos(ang - 0.45), o.y2 - len * Math.sin(ang - 0.45));
      ctx.lineTo(o.x2 - len * Math.cos(ang + 0.45), o.y2 - len * Math.sin(ang + 0.45));
      ctx.closePath(); ctx.fill();
    }
  } else if (o.t === 'rect' || o.t === 'ellipse' || o.t === 'tri') {
    ctx.beginPath();
    const x = Math.min(o.x1, o.x2); const y = Math.min(o.y1, o.y2); const w = Math.abs(o.x2 - o.x1); const h = Math.abs(o.y2 - o.y1);
    if (o.t === 'rect') ctx.rect(x, y, w, h);
    else if (o.t === 'ellipse') ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    else { ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); }
    if (o.fill) { ctx.globalAlpha = 0.28; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.stroke();
  } else if (o.t === 'note') {
    ctx.shadowColor = 'rgba(15,23,42,.25)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
    ctx.fillStyle = o.bg; ctx.fillRect(o.x, o.y, o.w, o.h);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(0,0,0,.06)'; ctx.fillRect(o.x, o.y, o.w, 18);
    ctx.fillStyle = '#1B2440';
    ctx.font = `700 ${o.size}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textBaseline = 'top';
    boardWrap(ctx, o.text, o.w - 28).forEach((ln, k) => { if (28 + (k + 1) * o.size * 1.25 < o.h + o.size) ctx.fillText(ln, o.x + 14, o.y + 28 + k * o.size * 1.25); });
  } else if (o.t === 'stamp') {
    ctx.font = `${o.h}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    ctx.textBaseline = 'top';
    ctx.fillText(o.e, o.x, o.y);
  } else if (o.t === 'img') {
    const im = boardImage(o.src);
    if (im.complete && im.naturalWidth) ctx.drawImage(im, o.x, o.y, o.w, o.h);
    else { ctx.strokeStyle = '#94a3b8'; ctx.setLineDash([8, 6]); ctx.lineWidth = 2; ctx.strokeRect(o.x, o.y, o.w, o.h); }
  } else if (o.t === 'text') {
    ctx.font = `700 ${o.size}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textBaseline = 'top';
    String(o.text).split('\n').forEach((ln, k) => ctx.fillText(ln, o.x, o.y + k * o.size * 1.2));
  }
  ctx.restore();
}

/* Doska bazada: teacher_boards (har o‘qituvchiga bitta yozuv). Lokal nusxa ham saqlanadi. */
async function boardSession() {
  if (!REMOTE) return null;
  try { const { data } = await supabase.auth.getSession(); return data?.session?.user?.id || null; } catch { return null; }
}
async function boardRemoteLoad() {
  const uid = await boardSession();
  if (!uid) return null;
  const { data, error } = await supabase.from('teacher_boards').select('data, updated_at').eq('teacher_id', uid).maybeSingle();
  if (error || !data || !Array.isArray(data.data?.pages)) return null;
  return { ...data.data, ts: Date.parse(data.updated_at) || 0 };
}
async function boardRemoteSave(payload) {
  const uid = await boardSession();
  if (!uid) return false;
  const { error } = await supabase.from('teacher_boards').upsert({ teacher_id: uid, data: { bg: payload.bg, pages: payload.pages }, updated_at: new Date(payload.ts).toISOString() }, { onConflict: 'teacher_id' });
  if (error) console.warn('Doska saqlash:', errText(error));
  return !error;
}

function loadBoard() {
  try {
    const d = JSON.parse(localStorage.getItem(BOARD_KEY) || 'null');
    if (d && Array.isArray(d.pages) && d.pages.length) return d;
  } catch { /* bo‘sh */ }
  return null;
}

/* ---------- Doska vidjetlari: soat va taymer ---------- */
/** Sudrab ko‘chiriladigan vidjet qobig‘i (tugmalardan tashqari joydan ushlanadi). */
function BoardWidget({ at, children }) {
  const [off, setOff] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  return (
    <div
      className="pointer-events-auto absolute touch-none"
      style={{ ...at, transform: `translate(${off.x}px, ${off.y}px)`, cursor: 'grab' }}
      title="Sudrab joyini o‘zgartiring"
      onPointerDown={(e) => {
        if (e.target.closest('button')) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX - off.x, y: e.clientY - off.y };
      }}
      onPointerMove={(e) => { if (drag.current) setOff({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }); }}
      onPointerUp={() => { drag.current = null; }}
      onPointerCancel={() => { drag.current = null; }}
    >
      {children}
    </div>
  );
}
function BoardClock({ onClose }) {
  const now = useNow();
  const [analog, setAnalog] = useState(false);
  if (!now) return null;
  const h = now.getHours(); const m = now.getMinutes(); const sec = now.getSeconds();
  return (
    <div className="dp-sticker pointer-events-auto relative min-w-[300px] overflow-hidden rounded-[2rem] bg-ink px-7 py-5 text-center text-white">
      <div className="dp-girih pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative">
        {analog ? (
          <svg viewBox="0 0 200 200" className="mx-auto h-48 w-48">
            <circle cx="100" cy="100" r="94" fill="#fff" stroke="#DCAE4A" strokeWidth="6" />
            {Array.from({ length: 60 }, (_, k) => (
              <line key={k} x1="100" y1={k % 5 ? 12 : 10} x2="100" y2={k % 5 ? 18 : 26} stroke="#1B2440" strokeWidth={k % 5 ? 1.5 : 4} transform={`rotate(${k * 6} 100 100)`} strokeLinecap="round" />
            ))}
            {[12, 3, 6, 9].map((n, k) => <text key={n} x={100 + 62 * Math.sin(k * Math.PI / 2)} y={100 - 62 * Math.cos(k * Math.PI / 2) + 8} textAnchor="middle" fontSize="22" fontWeight="900" fill="#1B2440">{n}</text>)}
            <line x1="100" y1="100" x2="100" y2="52" stroke="#1B2440" strokeWidth="8" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m / 2} 100 100)`} />
            <line x1="100" y1="100" x2="100" y2="30" stroke="#1B2440" strokeWidth="5" strokeLinecap="round" transform={`rotate(${m * 6 + sec / 10} 100 100)`} />
            <line x1="100" y1="116" x2="100" y2="24" stroke="#E2463F" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${sec * 6} 100 100)`} />
            <circle cx="100" cy="100" r="7" fill="#E2463F" />
          </svg>
        ) : (
          <div className="text-7xl font-black tabular-nums tracking-tight md:text-8xl">
            {pad2(h)}<span className="dp-blink text-amber-300">:</span>{pad2(m)}<span className="ml-2 text-3xl text-blue-200 md:text-4xl">{pad2(sec)}</span>
          </div>
        )}
        <div className="mt-1 text-lg font-bold text-amber-200">{uzDate(now)}</div>
        <div className="mt-3 flex justify-center gap-2">
          <button onClick={() => setAnalog(!analog)} className="rounded-xl bg-white/10 px-3 py-2 text-base font-bold ring-1 ring-white/15 hover:bg-white/20">{analog ? 'Raqamli' : 'Siferblat'}</button>
          <button onClick={onClose} aria-label="Soatni yopish" className="rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 hover:bg-white/20"><X size={18} /></button>
        </div>
      </div>
    </div>
  );
}

const TIMER_PRESETS = [1, 3, 5, 10, 15];
function BoardTimer({ onClose }) {
  const [total, setTotal] = useState(5 * 60);
  const [left, setLeft] = useState(5 * 60);
  const [run, setRun] = useState(false);
  const endRef = useRef(0);
  useEffect(() => {
    if (!run) return undefined;
    endRef.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setLeft(l);
      if (l <= 5 && l > 0) playSound('tick');
      if (l === 0) { setRun(false); playSound('boom'); }
    }, 250);
    return () => clearInterval(id);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (min) => { setRun(false); setTotal(min * 60); setLeft(min * 60); };
  const add = (sec) => { const v = Math.max(10, left + sec); setLeft(v); setTotal(Math.max(total, v)); if (run) endRef.current += sec * 1000; };
  const pct = total ? left / total : 0;
  const done = left === 0;
  const R = 54; const C = 2 * Math.PI * R;
  return (
    <div className={`dp-sticker pointer-events-auto relative overflow-hidden rounded-[2rem] px-6 py-5 text-white ${done ? 'animate-pulse bg-anor-500' : 'bg-ink'}`}>
      <div className="dp-girih pointer-events-none absolute inset-0 opacity-25" />
      <div className="relative flex items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="10" />
            <circle cx="60" cy="60" r={R} fill="none" stroke={left <= 10 ? '#E2463F' : '#DCAE4A'} strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} style={{ transition: 'stroke-dashoffset .3s linear' }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-3xl font-black tabular-nums">{pad2(Math.floor(left / 60))}:{pad2(left % 60)}</div>
        </div>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {TIMER_PRESETS.map((m) => (
              <button key={m} onClick={() => set(m)} className={`rounded-xl px-3 py-2 text-base font-black ring-1 ring-white/15 ${total === m * 60 && !run ? 'bg-amber-400 text-ink' : 'bg-white/10 hover:bg-white/20'}`}>{m} daq</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => (done ? set(total / 60) : setRun(!run))} className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-lg font-black text-ink hover:bg-amber-300">
              {run ? <><Pause size={20} /> Pauza</> : done ? <><RotateCcw size={20} /> Qayta</> : <><Play size={20} /> Boshlash</>}
            </button>
            <button onClick={() => add(-30)} className="rounded-xl bg-white/10 px-3 py-2 text-base font-bold ring-1 ring-white/15 hover:bg-white/20">−30s</button>
            <button onClick={() => add(30)} className="rounded-xl bg-white/10 px-3 py-2 text-base font-bold ring-1 ring-white/15 hover:bg-white/20">+30s</button>
            <button onClick={() => set(total / 60)} aria-label="Taymerni qayta boshlash" className="rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 hover:bg-white/20"><RotateCcw size={18} /></button>
            <button onClick={onClose} aria-label="Taymerni yopish" className="rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 hover:bg-white/20"><X size={18} /></button>
          </div>
          {done && <div className="text-xl font-black">Vaqt tugadi!</div>}
        </div>
      </div>
    </div>
  );
}

/*
  mode="board"   — to‘liq doska (fon bilan, sahifalar, saqlanadi)
  mode="overlay" — joriy ekran ustiga shaffof chizish (initial/onChange orqali)
*/
function Whiteboard({ mode = 'board', onClose, initial, onChange, onPrev, onNext, label, slideKey }) {
  const overlay = mode === 'overlay';
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const laserRef = useRef(null);
  const cacheRef = useRef(null);
  const pagesRef = useRef(null);
  const draftRef = useRef(null);
  const laserPts = useRef([]);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const [, setTick] = useState(0);
  const rerender = () => setTick((x) => x + 1);

  if (pagesRef.current === null) {
    if (overlay) {
      pagesRef.current = [{ items: initial || [], past: [], future: [] }];
    } else {
      const saved = typeof window !== 'undefined' ? loadBoard() : null;
      pagesRef.current = saved ? saved.pages.map((items) => ({ items, past: [], future: [] })) : [{ items: [], past: [], future: [] }];
    }
  }
  const [page, setPage] = useState(0);
  const pageRef = useRef(0); pageRef.current = page;
  const [bg, setBg] = useState(() => (overlay ? null : (typeof window !== 'undefined' && loadBoard()?.bg) || 'grid'));
  const dark = !overlay && !!BOARD_BGS.find((b) => b.id === bg)?.dark;
  const colors = dark ? BOARD_COLORS_DARK : BOARD_COLORS_LIGHT;
  const [tool, setTool] = useState('pen');
  const [colorIdx, setColorIdx] = useState(overlay ? 2 : 0);
  const [sizeId, setSizeId] = useState('m');
  const [textDraft, setTextDraft] = useState(null);
  const [menu, setMenu] = useState(null); // 'bg' | 'clear'
  const [shapeId, setShapeId] = useState('rect');
  const [fill, setFill] = useState(false);
  const [stampIdx, setStampIdx] = useState(0);
  const [noteIdx, setNoteIdx] = useState(0);
  const [widgets, setWidgets] = useState({ clock: false, timer: false });
  const noiseOpen = useNoiseOpen();
  const [sel, setSel] = useState(-1);
  const selRef = useRef(-1); selRef.current = sel;
  const dragRef = useRef(null);
  const fileRef = useRef(null);
  const color = colors[colorIdx];
  const size = BOARD_SIZES.find((s) => s.id === sizeId);
  const cur = pagesRef.current[Math.min(page, pagesRef.current.length - 1)];

  /* ---- chizish ---- */
  const rebuildCache = useCallback(() => {
    const { w, h, dpr } = sizeRef.current;
    if (!w) return;
    if (!cacheRef.current) cacheRef.current = document.createElement('canvas');
    const c = cacheRef.current;
    c.width = w * dpr; c.height = h * dpr;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    pagesRef.current[Math.min(page, pagesRef.current.length - 1)].items.forEach((o) => boardDraw(ctx, o));
  }, [page]);

  const paint = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const { w, h, dpr } = sizeRef.current;
    const ctx = cv.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (cacheRef.current) ctx.drawImage(cacheRef.current, 0, 0);
    if (draftRef.current) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      boardDraw(ctx, draftRef.current);
    }
    const it = pagesRef.current[Math.min(pageRef.current, pagesRef.current.length - 1)]?.items[selRef.current];
    if (it) {
      const [a, b, c2, d] = boardBBox(it);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.setLineDash([10, 6]); ctx.lineWidth = 2.5; ctx.strokeStyle = '#2563eb';
      ctx.strokeRect(a, b, c2 - a, d - b);
      ctx.setLineDash([]);
    }
  }, []);

  const resize = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = el.clientWidth;
    const h = el.clientHeight;
    sizeRef.current = { w, h, dpr };
    [canvasRef.current, laserRef.current].forEach((cv) => {
      if (!cv) return;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = `${w}px`; cv.style.height = `${h}px`;
    });
    rebuildCache();
    paint();
  }, [rebuildCache, paint]);

  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  useEffect(() => { rebuildCache(); paint(); }, [page, rebuildCache, paint]);
  useEffect(() => {
    const f = () => { rebuildCache(); paint(); };
    boardImgListeners.add(f);
    return () => boardImgListeners.delete(f);
  }, [rebuildCache, paint]);
  useEffect(() => { setSel(-1); }, [tool, page]);
  useEffect(() => { paint(); }, [sel, paint]);

  // overlay: slayd almashganda o‘sha slayd chizmalarini ko‘rsatish
  const firstSlide = useRef(true);
  useEffect(() => {
    if (!overlay) return;
    if (firstSlide.current) { firstSlide.current = false; return; }
    draftRef.current = null;
    setTextDraft(null);
    pagesRef.current = [{ items: initial || [], past: [], future: [] }];
    rebuildCache(); paint(); rerender();
  }, [slideKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // body skrollini to‘xtatish
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  /* ---- saqlash ---- */
  const remoteT = useRef(0);
  const remotePayload = useRef(null);
  const [cloud, setCloud] = useState(REMOTE && !overlay ? 'idle' : null); // idle | saving | saved | error
  const flushRemote = useCallback(async () => {
    clearTimeout(remoteT.current);
    const pl = remotePayload.current;
    if (!pl) return;
    remotePayload.current = null;
    setCloud('saving');
    const ok = await boardRemoteSave(pl);
    setCloud(ok ? 'saved' : 'error');
  }, []);
  const persist = useCallback(() => {
    if (overlay) { onChange?.(pagesRef.current[0].items); return; }
    const payload = { bg, pages: pagesRef.current.map((p) => p.items), ts: Date.now() };
    try {
      localStorage.setItem(BOARD_KEY, JSON.stringify(payload));
    } catch { /* joy tugagan bo‘lishi mumkin */ }
    if (REMOTE) {
      remotePayload.current = payload;
      clearTimeout(remoteT.current);
      remoteT.current = setTimeout(flushRemote, 1500);
    }
  }, [overlay, onChange, bg, flushRemote]);
  // yopilganda saqlanmagan o‘zgarishni darhol yuborish
  useEffect(() => () => { if (remotePayload.current) flushRemote(); }, [flushRemote]);
  // ochilganda bazadagi nusxa yangiroq bo‘lsa — o‘shani ko‘rsatish
  useEffect(() => {
    if (overlay || !REMOTE) return;
    let alive = true;
    (async () => {
      const remote = await boardRemoteLoad();
      if (!alive) return;
      const local = loadBoard();
      const localTs = local?.ts || 0;
      if (remote && remote.ts > localTs) {
        pagesRef.current = remote.pages.map((items) => ({ items: items || [], past: [], future: [] }));
        if (!pagesRef.current.length) pagesRef.current = [{ items: [], past: [], future: [] }];
        try { localStorage.setItem(BOARD_KEY, JSON.stringify({ bg: remote.bg || 'grid', pages: remote.pages, ts: remote.ts })); } catch { /* */ }
        if (remote.bg) setBg(remote.bg);
        setPage(0);
        rebuildCache(); paint(); rerender();
        setCloud('saved');
      } else if (local && localTs > (remote?.ts || 0) && (local.pages || []).some((pg) => pg?.length)) {
        remotePayload.current = { bg: local.bg || 'grid', pages: local.pages, ts: localTs || Date.now() };
        flushRemote();
      } else if (remote) setCloud('saved');
    })();
    return () => { alive = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const firstBg = useRef(true);
  useEffect(() => { if (firstBg.current) { firstBg.current = false; return; } persist(); }, [bg]); // eslint-disable-line react-hooks/exhaustive-deps

  const commit = (o) => {
    cur.past.push(cur.items);
    if (cur.past.length > 100) cur.past.shift();
    cur.items = [...cur.items, o];
    cur.future = [];
    rebuildCache(); paint(); persist(); rerender();
  };
  const undo = () => {
    if (!cur.past.length) return;
    cur.future.push(cur.items); cur.items = cur.past.pop();
    rebuildCache(); paint(); persist(); rerender();
  };
  const redo = () => {
    if (!cur.future.length) return;
    cur.past.push(cur.items); cur.items = cur.future.pop();
    rebuildCache(); paint(); persist(); rerender();
  };
  const clearPage = () => {
    if (!cur.items.length) return;
    cur.past.push(cur.items); cur.items = []; cur.future = [];
    rebuildCache(); paint(); persist(); setMenu(null);
  };

  const removeSel = () => {
    if (sel < 0 || !cur.items[sel]) return;
    cur.past.push(cur.items);
    cur.items = cur.items.filter((_, k) => k !== sel);
    cur.future = [];
    setSel(-1);
    rebuildCache(); paint(); persist(); rerender();
  };
  const measure = (txt, size0) => {
    const c = document.createElement('canvas').getContext('2d');
    c.font = `700 ${size0}px "Plus Jakarta Sans", system-ui, sans-serif`;
    return Math.max(...String(txt).split('\n').map((l) => c.measureText(l).width), 20);
  };

  /* ---- rasm qo‘yish ---- */
  const addImage = (file) => {
    if (!file || !file.type?.startsWith('image/')) return;
    const rd = new FileReader();
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const max = 1400;
        const k = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        const src = c.toDataURL('image/jpeg', 0.85);
        const { w, h } = sizeRef.current;
        const f = Math.min(1, (w * 0.6) / c.width, (h * 0.6) / c.height);
        const ow = c.width * f; const oh = c.height * f;
        commit({ t: 'img', src, x: (w - ow) / 2, y: (h - oh) / 2, w: ow, h: oh });
        setTool('move');
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  };
  useEffect(() => {
    const h = (e) => {
      const f = [...(e.clipboardData?.items || [])].find((x) => x.type.startsWith('image/'));
      if (f) { e.preventDefault(); addImage(f.getAsFile()); }
    };
    window.addEventListener('paste', h);
    return () => window.removeEventListener('paste', h);
  });

  /* ---- sahifalar ---- */
  const addPage = () => {
    pagesRef.current.splice(page + 1, 0, { items: [], past: [], future: [] });
    setPage(page + 1); persist();
  };
  const delPage = () => {
    if (pagesRef.current.length === 1) { clearPage(); return; }
    pagesRef.current.splice(page, 1);
    setPage(Math.max(0, page - 1)); persist(); setMenu(null);
  };

  /* ---- lazer ---- */
  useEffect(() => {
    let raf;
    const loop = () => {
      const cv = laserRef.current;
      if (cv) {
        const { dpr } = sizeRef.current;
        const ctx = cv.getContext('2d');
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        const now = performance.now();
        laserPts.current = laserPts.current.filter((p) => now - p.t < 700);
        const pts = laserPts.current;
        if (pts.length) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.lineCap = 'round'; ctx.lineJoin = 'round';
          for (let k = 1; k < pts.length; k++) {
            if (pts[k].brk) continue;
            const a = 1 - (now - pts[k].t) / 700;
            ctx.strokeStyle = `rgba(239,68,68,${a})`;
            ctx.shadowColor = 'rgba(239,68,68,.9)'; ctx.shadowBlur = 16;
            ctx.lineWidth = 8 * a + 2;
            ctx.beginPath(); ctx.moveTo(pts[k - 1].x, pts[k - 1].y); ctx.lineTo(pts[k].x, pts[k].y); ctx.stroke();
          }
          const l = pts[pts.length - 1];
          ctx.fillStyle = '#ef4444'; ctx.shadowBlur = 24;
          ctx.beginPath(); ctx.arc(l.x, l.y, 9, 0, Math.PI * 2); ctx.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* ---- ko‘rsatkich hodisalari ---- */
  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return [Math.round((e.clientX - r.left) * 10) / 10, Math.round((e.clientY - r.top) * 10) / 10];
  };
  const down = (e) => {
    if (e.button !== undefined && e.button > 0 && e.pointerType === 'mouse') return;
    setMenu(null);
    const [x, y] = pos(e);
    if (tool === 'text' || tool === 'note') {
      e.preventDefault();
      if (textDraft) { commitText(); return; }
      setTextDraft({ x, y, value: '', kind: tool });
      return;
    }
    if (tool === 'stamp') {
      const hh = sizeId === 's' ? 64 : sizeId === 'l' ? 150 : 100;
      commit({ t: 'stamp', e: BOARD_STAMPS[stampIdx], x: x - hh / 2, y: y - hh / 2, w: hh * 1.1, h: hh });
      playSound('flip');
      return;
    }
    if (tool === 'move') {
      const items = cur.items;
      let hit = -1;
      for (let k = items.length - 1; k >= 0; k--) {
        if (items[k].t === 'eraser') continue;
        const [a, b, c2, d] = boardBBox(items[k]);
        if (x >= a && x <= c2 && y >= b && y <= d) { hit = k; break; }
      }
      setSel(hit);
      if (hit >= 0) {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        cur.past.push(cur.items); cur.items = [...cur.items]; cur.future = [];
        dragRef.current = { idx: hit, x, y, orig: cur.items[hit], moved: false };
      }
      return;
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (tool === 'laser') { laserPts.current.push({ x, y, t: performance.now(), brk: true }); draftRef.current = { t: 'laser' }; return; }
    if (tool === 'pen' || tool === 'hl' || tool === 'eraser') {
      draftRef.current = { t: tool, color, w: tool === 'eraser' ? size.er : tool === 'hl' ? size.pen * 4 : size.pen, pts: [x, y] };
    } else {
      draftRef.current = { t: tool === 'shape' ? shapeId : tool, color, w: size.pen, fill, x1: x, y1: y, x2: x, y2: y };
    }
    paint();
  };
  const move = (e) => {
    const d = draftRef.current;
    const [x, y] = pos(e);
    if (dragRef.current) {
      const g = dragRef.current;
      g.moved = true;
      cur.items[g.idx] = boardMove(g.orig, x - g.x, y - g.y);
      rebuildCache(); paint();
      return;
    }
    if (tool === 'laser' && (d || e.pointerType === 'mouse')) {
      const lp = laserPts.current[laserPts.current.length - 1];
      laserPts.current.push({ x, y, t: performance.now(), brk: !lp || Math.hypot(lp.x - x, lp.y - y) > 120 });
      return;
    }
    if (!d) return;
    if (d.pts) {
      const n = d.pts.length;
      if (Math.abs(d.pts[n - 2] - x) + Math.abs(d.pts[n - 1] - y) < 1.5) return;
      d.pts.push(x, y);
    } else { d.x2 = x; d.y2 = y; }
    paint();
  };
  const up = () => {
    if (dragRef.current) {
      const g = dragRef.current;
      dragRef.current = null;
      if (!g.moved) cur.past.pop(); else persist();
      rerender();
      return;
    }
    const d = draftRef.current;
    draftRef.current = null;
    if (!d || d.t === 'laser') return;
    if (!d.pts && Math.hypot(d.x2 - d.x1, d.y2 - d.y1) < 4) { paint(); return; }
    commit(d);
  };
  const commitText = () => {
    const td = textDraft;
    setTextDraft(null);
    if (!td || !td.value.trim()) return;
    if (td.kind === 'note') {
      const fs = Math.round(size.font * 0.75);
      commit({ t: 'note', x: td.x, y: td.y, w: fs * 9, h: fs * 7, bg: NOTE_COLORS[noteIdx], text: td.value, size: fs });
    } else commit({ t: 'text', x: td.x, y: td.y, text: td.value, color, size: size.font, wd: measure(td.value, size.font) });
  };

  /* ---- klaviatura ---- */
  const keyRef = useRef(null);
  keyRef.current = (e) => {
    if (textDraft) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); redo(); return; }
    if (e.key === 'Escape') { e.stopImmediatePropagation(); if (menu) setMenu(null); else onClose(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if ((e.key === 'Delete' || e.key === 'Backspace') && selRef.current >= 0) { e.preventDefault(); e.stopImmediatePropagation(); removeSel(); return; }
    const t = BOARD_TOOLS.find((x) => x.key === k);
    const sh = BOARD_SHAPES.find((x) => x.key === k);
    if (t) setTool(t.id);
    if (sh) { setTool('shape'); setShapeId(sh.id); }
    if (t || sh) e.stopImmediatePropagation();
  };
  useEffect(() => {
    const h = (e) => keyRef.current(e);
    window.addEventListener('keydown', h, true);
    return () => window.removeEventListener('keydown', h, true);
  }, []);

  /* ---- PNG yuklab olish ---- */
  const download = () => {
    const { w, h, dpr } = sizeRef.current;
    const out = document.createElement('canvas');
    out.width = w * dpr; out.height = h * dpr;
    const ctx = out.getContext('2d');
    const b = BOARD_BGS.find((x) => x.id === bg) || BOARD_BGS[0];
    ctx.fillStyle = b.css.backgroundColor || b.css.background || '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (b.id === 'grid' || b.id === 'lines') {
      ctx.strokeStyle = b.id === 'grid' ? '#dbeafe' : '#bfdbfe'; ctx.lineWidth = 1;
      const step = b.id === 'grid' ? 40 : 48;
      for (let y = step - 0.5; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      if (b.id === 'grid') for (let x = step - 0.5; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (cacheRef.current) ctx.drawImage(cacheRef.current, 0, 0);
    const a = document.createElement('a');
    a.download = `doska-${page + 1}.png`;
    a.href = out.toDataURL('image/png');
    a.click();
  };

  const cursor = tool === 'text' || tool === 'note' ? 'var(--cur-text)' : tool === 'laser' ? 'none' : tool === 'eraser' ? 'var(--cur-eraser)' : tool === 'hl' ? 'var(--cur-marker)' : tool === 'move' ? (dragRef.current ? 'grabbing' : 'var(--cur-pointer)') : tool === 'stamp' ? 'var(--cur-star)' : 'var(--cur-pen)';
  const bgCss = overlay ? { background: 'transparent' } : (BOARD_BGS.find((b) => b.id === bg) || BOARD_BGS[0]).css;
  const barCls = 'pointer-events-auto rounded-3xl bg-white/95 p-2 shadow-2xl shadow-slate-900/20 ring-1 ring-slate-200 backdrop-blur';
  const btn = (active) => `flex h-14 w-14 items-center justify-center rounded-2xl transition active:scale-90 ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'text-slate-700 hover:bg-blue-50'}`;
  const pageCount = pagesRef.current.length;

  return (
    <div className="fixed inset-0 z-[70] select-none" style={overlay ? { background: 'rgba(15,23,42,.04)' } : undefined}>
      <div ref={wrapRef} className="absolute inset-0" style={bgCss}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0"
          style={{ touchAction: 'none', cursor }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse' && !draftRef.current) laserPts.current.push({ x: -99, y: -99, t: performance.now(), brk: true }); }}
        />
        <canvas ref={laserRef} className="pointer-events-none absolute inset-0" />
        {textDraft && (
          <textarea
            autoFocus
            value={textDraft.value}
            onChange={(e) => setTextDraft({ ...textDraft, value: e.target.value })}
            onBlur={commitText}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && textDraft.kind !== 'note') { e.preventDefault(); commitText(); }
              if (e.key === 'Escape') setTextDraft(null);
            }}
            placeholder="Matn yozing…"
            rows={Math.max(1, textDraft.value.split('\n').length)}
            className={`absolute resize-none rounded-lg border-2 border-dashed border-blue-400 px-1 outline-none ${textDraft.kind === 'note' ? 'shadow-xl' : 'bg-white/60'}`}
            style={textDraft.kind === 'note'
              ? { left: textDraft.x, top: textDraft.y, width: Math.round(size.font * 0.75) * 9, height: Math.round(size.font * 0.75) * 7, padding: '24px 12px 8px', background: NOTE_COLORS[noteIdx], color: '#1B2440', font: `700 ${Math.round(size.font * 0.75)}px "Plus Jakarta Sans", system-ui, sans-serif`, lineHeight: 1.25 }
              : { left: textDraft.x - 6, top: textDraft.y - 4, color, font: `700 ${size.font}px "Plus Jakarta Sans", system-ui, sans-serif`, lineHeight: 1.2, minWidth: 220 }}
          />
        )}
      </div>

      {/* Asboblar — chapda */}
      <div className="pointer-events-none absolute left-3 top-1/2 z-20 flex -translate-y-1/2 items-center gap-2">
        <div className={`${barCls} flex max-h-[calc(100vh-11rem)] flex-col gap-1 overflow-y-auto`}>
          {BOARD_TOOLS.map((t) => (
            <button key={t.id} title={`${t.name} (${t.key.toUpperCase()})`} aria-label={t.name} onClick={() => { setTool(t.id); setMenu(null); }} className={btn(tool === t.id)}>
              {t.id === 'shape' ? (() => { const I = BOARD_SHAPES.find((x) => x.id === shapeId).icon; return <I size={28} />; })() : <t.icon size={28} />}
            </button>
          ))}
          {!overlay && (
            <>
              <span className="mx-2 my-0.5 h-px bg-slate-200" />
              <button title="Rasm qo‘yish (yoki Ctrl+V)" aria-label="Rasm qo‘yish" onClick={() => fileRef.current?.click()} className={btn(false)}><ImagePlus size={28} /></button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { addImage(e.target.files?.[0]); e.target.value = ''; }} />
            </>
          )}
        </div>
        {tool === 'shape' && (
          <div className={`${barCls} flex flex-col gap-1`}>
            {BOARD_SHAPES.map((sh) => (
              <button key={sh.id} title={`${sh.name} (${sh.key.toUpperCase()})`} aria-label={sh.name} onClick={() => setShapeId(sh.id)} className={btn(shapeId === sh.id)}><sh.icon size={26} /></button>
            ))}
            <span className="mx-2 my-0.5 h-px bg-slate-200" />
            <button title={fill ? 'Ichi bo‘yalgan' : 'Faqat chegara'} aria-label="Ichini bo‘yash" aria-pressed={fill} onClick={() => setFill(!fill)} className={btn(fill)}><PaintBucket size={26} /></button>
          </div>
        )}
        {tool === 'stamp' && (
          <div className={`${barCls} grid grid-cols-4 gap-1`}>
            {BOARD_STAMPS.map((em, k) => (
              <button key={em} aria-label={`Muhr ${em}`} onClick={() => setStampIdx(k)} className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl transition active:scale-90 ${stampIdx === k ? 'bg-blue-100 ring-2 ring-blue-500' : 'hover:bg-blue-50'}`}>{em}</button>
            ))}
          </div>
        )}
        {tool === 'note' && (
          <div className={`${barCls} flex flex-col gap-1.5 p-3`}>
            {NOTE_COLORS.map((c, k) => (
              <button key={c} aria-label={`Qog‘oz rangi ${k + 1}`} onClick={() => setNoteIdx(k)} className={`h-12 w-12 rounded-lg shadow transition active:scale-90 ${noteIdx === k ? 'ring-4 ring-blue-500' : 'ring-1 ring-black/10'}`} style={{ background: c }} />
            ))}
          </div>
        )}
        {tool === 'move' && sel >= 0 && (
          <div className={`${barCls} flex flex-col gap-1`}>
            <button title="Tanlanganni o‘chirish (Delete)" aria-label="Tanlanganni o‘chirish" onClick={removeSel} className={`${btn(false)} text-rose-600 hover:bg-rose-50`}><Trash2 size={26} /></button>
          </div>
        )}
      </div>

      {/* Rang va qalinlik — pastda */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3">
        <div className={`${barCls} flex flex-wrap items-center justify-center gap-2`}>
          {colors.map((c, k) => (
            <button
              key={c}
              aria-label={`Rang ${k + 1}`}
              onClick={() => { setColorIdx(k); if (tool === 'eraser' || tool === 'laser') setTool('pen'); }}
              className={`h-12 w-12 rounded-full ring-offset-2 transition active:scale-90 ${colorIdx === k ? 'ring-4 ring-blue-500' : 'ring-1 ring-slate-300'}`}
              style={{ background: c }}
            />
          ))}
          <span className="mx-1 h-10 w-px bg-slate-200" />
          {BOARD_SIZES.map((s) => (
            <button key={s.id} title={s.name} aria-label={s.name} onClick={() => setSizeId(s.id)} className={btn(sizeId === s.id)}>
              <span className="rounded-full" style={{ width: s.pen * 2 + 4, height: s.pen * 2 + 4, background: sizeId === s.id ? '#fff' : '#334155' }} />
            </button>
          ))}
          <span className="mx-1 h-10 w-px bg-slate-200" />
          <button title="Bekor qilish (Ctrl+Z)" aria-label="Bekor qilish" onClick={undo} disabled={!cur.past.length} className={`${btn(false)} disabled:opacity-30`}><Undo2 size={28} /></button>
          <button title="Qaytarish (Ctrl+Y)" aria-label="Qaytarish" onClick={redo} disabled={!cur.future.length} className={`${btn(false)} disabled:opacity-30`}><Redo2 size={28} /></button>
          <div className="relative">
            <button title="Tozalash" aria-label="Tozalash" onClick={() => setMenu(menu === 'clear' ? null : 'clear')} className={`${btn(false)} text-rose-600 hover:bg-rose-50`}><Trash2 size={28} /></button>
            {menu === 'clear' && (
              <div className="absolute bottom-16 right-0 w-64 rounded-2xl bg-white p-3 shadow-2xl ring-1 ring-slate-200">
                <button onClick={clearPage} className="w-full rounded-xl bg-rose-600 px-4 py-3 text-lg font-extrabold text-white hover:bg-rose-700">Sahifani tozalash</button>
                {!overlay && pageCount > 1 && (
                  <button onClick={delPage} className="mt-2 w-full rounded-xl border-2 border-rose-200 px-4 py-3 text-lg font-bold text-rose-700 hover:bg-rose-50">Sahifani o‘chirish</button>
                )}
                <p className="mt-2 text-center text-sm text-slate-500">Xato bossangiz — «Bekor qilish» qaytaradi</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Yuqori o‘ng — sahifa, fon, saqlash, yopish */}
      <div className="pointer-events-none absolute right-3 top-3 z-20 flex max-w-[calc(100%-1.5rem)] flex-wrap items-start justify-end gap-2">
        {overlay ? (
          <div className={`${barCls} flex items-center gap-1`}>
            {onPrev && <button title="Oldingi slayd (←)" aria-label="Oldingi slayd" onClick={onPrev} className={btn(false)}><ChevronLeft size={30} /></button>}
            {label && <span className="px-2 text-lg font-extrabold text-blue-900 tabular-nums">{label}</span>}
            {onNext && <button title="Keyingi slayd (→)" aria-label="Keyingi slayd" onClick={onNext} className={btn(false)}><ChevronRight size={30} /></button>}
          </div>
        ) : (
          <>
            <div className={`${barCls} flex items-center gap-1`}>
              <button aria-label="Oldingi sahifa" onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className={`${btn(false)} disabled:opacity-30`}><ChevronLeft size={30} /></button>
              <span className="px-1 text-xl font-extrabold text-blue-900 tabular-nums">{page + 1}/{pageCount}</span>
              <button aria-label="Keyingi sahifa" onClick={() => setPage(Math.min(pageCount - 1, page + 1))} disabled={page >= pageCount - 1} className={`${btn(false)} disabled:opacity-30`}><ChevronRight size={30} /></button>
              <button title="Yangi sahifa" aria-label="Yangi sahifa" onClick={addPage} className={btn(false)}><FilePlus2 size={28} /></button>
              {cloud && (
                <span title={{ idle: 'Bulutga saqlanadi', saving: 'Saqlanmoqda…', saved: 'Bulutda saqlangan — boshqa kompyuterda ham ochiladi', error: 'Bulutga saqlab bo‘lmadi (internetni tekshiring). Shu kompyuterda saqlangan.' }[cloud]}
                  className={`flex h-14 w-10 items-center justify-center ${cloud === 'error' ? 'text-rose-500' : cloud === 'saving' ? 'animate-pulse text-blue-400' : 'text-firuza-600'}`}>
                  {cloud === 'error' ? <CloudOff size={24} /> : <Cloud size={24} />}
                </span>
              )}
            </div>
            <div className="relative">
              <div className={`${barCls} flex items-center gap-1`}>
                <button title="Fon" aria-label="Fon" onClick={() => setMenu(menu === 'bg' ? null : 'bg')} className={btn(menu === 'bg')}><Palette size={28} /></button>
                <button title="Rasm sifatida yuklab olish" aria-label="Yuklab olish" onClick={download} className={btn(false)}><Download size={28} /></button>
              </div>
              {menu === 'bg' && (
                <div className="pointer-events-auto absolute right-0 top-20 grid w-72 grid-cols-2 gap-2 rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-slate-200">
                  {BOARD_BGS.map((b) => (
                    <button key={b.id} onClick={() => { setBg(b.id); setColorIdx(0); setMenu(null); }} className={`overflow-hidden rounded-2xl text-left ring-2 transition ${bg === b.id ? 'ring-blue-500' : 'ring-slate-200 hover:ring-blue-300'}`}>
                      <span className="block h-14" style={b.css} />
                      <span className="block px-3 py-1.5 text-base font-bold text-slate-700">{b.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
        <div className={`${barCls} flex items-center gap-1`}>
          <button title="Soat" aria-label="Soat" aria-pressed={widgets.clock} onClick={() => setWidgets((w) => ({ ...w, clock: !w.clock }))} className={btn(widgets.clock)}><Clock size={28} /></button>
          <button title="Taymer" aria-label="Taymer" aria-pressed={widgets.timer} onClick={() => setWidgets((w) => ({ ...w, timer: !w.timer }))} className={btn(widgets.timer)}><Hourglass size={28} /></button>
          <button title="Sinf tinchligi" aria-label="Sinf tinchligi" aria-pressed={noiseOpen} onClick={() => setNoiseOpen(!noiseOpen)} className={btn(noiseOpen)}><Ear size={28} /></button>
        </div>
        <button
          onClick={onClose}
          className="pointer-events-auto inline-flex h-[4.5rem] items-center gap-2 rounded-3xl bg-slate-900 px-5 text-lg font-extrabold text-white shadow-2xl transition hover:bg-slate-800 active:scale-95"
        >
          <X size={26} /> {overlay ? 'Tugatish' : 'Yopish'}
        </button>
      </div>

      {(widgets.clock || widgets.timer) && (
        <>
          {widgets.clock && <BoardWidget at={{ right: 24, top: 104 }}><BoardClock onClose={() => setWidgets((w) => ({ ...w, clock: false }))} /></BoardWidget>}
          {widgets.timer && <BoardWidget at={widgets.clock ? { right: 24, bottom: 110 } : { right: 24, top: 104 }}><BoardTimer onClose={() => setWidgets((w) => ({ ...w, timer: false }))} /></BoardWidget>}
        </>
      )}

      {!overlay && !cur.items.length && !textDraft && (
        <div className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 ${dark ? 'text-white/30' : 'text-slate-300'}`}>
          <PenLine size={64} />
          <p className="px-24 text-center text-2xl font-extrabold md:text-3xl">Doska tayyor — yozishni boshlang</p>
          <p className="hidden text-lg font-semibold md:block">Qalam (P) • Shakl (S) • Matn (T) • Qog‘oz (N) • Muhr (B) • Siljitish (V) • Rasm — Ctrl+V</p>
        </div>
      )}
    </div>
  );
}

const RECENT_KEY = 'darsplay_recent_v1';
function loadRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
}
function pushRecent(item) {
  try {
    const pr = loadProgress();
    pr[`${item.classId}|${item.subjectId}`] = { topicId: item.topicId, at: Date.now() };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(pr));
  } catch { /* */ }
  try {
    const list = loadRecent().filter((r) => !(r.topicId === item.topicId && r.classId === item.classId));
    localStorage.setItem(RECENT_KEY, JSON.stringify([{ ...item, at: Date.now() }, ...list].slice(0, 8)));
  } catch { /* localStorage yopiq bo‘lishi mumkin */ }
}
function timeAgo(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  if (m < 1) return 'hozirgina';
  if (m < 60) return `${m} daqiqa oldin`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} soat oldin`;
  const d = Math.round(h / 24);
  return d === 1 ? 'kecha' : `${d} kun oldin`;
}
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
const UZ_DAYS = ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'];
const HOME_TIPS = [
  ['Baraban', 'O‘quvchini tanlashda barabandan foydalaning — tanlangan o‘quvchini doiradan olib tashlash mumkin, hamma navbat bilan chiqadi.'],
  ['To‘liq ekran', 'Proyektorda yuqoridagi to‘liq ekran tugmasini bosing — shriftlar yanada katta ko‘rinadi.'],
  ['Tasodifiy o‘yin', 'O‘yinni tanlashga vaqt yo‘qmi? «Tasodifiy o‘yin» tugmasi mavzuga mosini o‘zi tanlaydi.'],
  ['O‘z savollaringiz', 'Mavzular sahifasidagi «O‘z savollarim» orqali o‘z testingizni qo‘shing — u barcha o‘yinlarda ishlaydi.'],
  ['Reyting', 'Har darsdan keyin natijalar saqlanadi. Sinf reytingini oy oxirida o‘quvchilarga ko‘rsating — bu katta rag‘bat.'],
  ['Imlo o‘yinlari', 'Ona tili darslarida «Qaysi harf?» va «Imlo bellashuvi» bor — qiyin so‘zlar banki bilan. Dars boshida 5 daqiqalik isinish uchun ideal.'],
  ['Partalar', 'O‘quvchilarni bir marta partalarga joylashtirib qo‘ying — keyin tanlashda o‘sha partadagi o‘quvchi qo‘l ko‘taradi, jamoalar qatorlar bo‘yicha tuziladi.'],
  ['Ballar doskasi', 'Chorak oxiridagi takrorlash darsini «Ballar doskasi» bilan o‘tkazing: jamoalar 10 dan 50 ballgacha savollarni o‘zi tanlaydi.'],
  ['So‘z o‘yinlari', 'Krossvord, So‘ztop, Yettilik, Guruhlar va Tugunlar — mavzu so‘zlari bilan. Darsning oxirgi 7 daqiqasi uchun qulay.'],
  ['Sinf tinchligi', 'Guruh ishida quloq tugmasi bilan shovqin o‘lchagichini yoqing — 30 soniya jimlik sinf maskotiga yulduz beradi.'],
  ['Gap laboratoriyasi', 'Ona tili o‘yinlari ichida «Gap laboratoriyasi» bor: bloklardan gap tuzing yoki bo‘laklarni bo‘yang — oxirida gap daraxti va tagiga chizish belgilari chiqadi.'],
  ['Katta soat', 'Sarlavhadagi soatni bosing — katta siferblat va taymer chiqadi. Mustaqil ish vaqtini proyektorda ko‘rsating.'],
];

function HomeStat({ icon: I, value, suffix = '', label, tone }) {
  const v = useCountUp(typeof value === 'number' ? value : 0, 1100);
  return (
    <div data-tilt className="dp-sticker flex items-center gap-3 rounded-[1.4rem] bg-white p-4">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}><I size={24} /></span>
      <span className="min-w-0">
        <span className={`block font-black leading-none tabular-nums text-ink ${typeof value === 'number' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>{typeof value === 'number' ? v : value}{suffix}</span>
        <span className="mt-1 block truncate text-sm font-bold text-slate-500">{label}</span>
      </span>
    </div>
  );
}

function readyBooks(allowed, access = null) {
  const out = [];
  SUBJECTS.filter((s) => !allowed || allowed.includes(s.id)).forEach((s) => Object.entries(CONTENT[s.id] || {}).forEach(([g, arr]) => {
    if (!access || (access[s.id] || []).includes(Number(g))) out.push({ s, g: Number(g), n: arr.length });
  }));
  return out;
}

/** «Obunalarim» — o‘qituvchining ochiq fan/sinflari, muddati va uzaytirish tugmalari. */
function SubscriptionsPanel({ teacher }) {
  const acc = rawAccess(teacher);
  const ex = expiryInfo(teacher);
  const end = expiresAtMs(teacher);
  const left = daysLeft(teacher);
  const total = accessPrice(acc);
  const subjects = SUBJECTS.filter((sj) => acc[sj.id]?.length);
  const startMs = end != null ? new Date(end).setMonth(new Date(end).getMonth() - SUBSCRIPTION_MONTHS) : null;
  const pct = end != null ? Math.max(0, Math.min(100, ((end - Date.now()) / (end - startMs)) * 100)) : 100;
  const listText = subjects.map((sj) => `${sj.name} — ${acc[sj.id].join(', ')}-sinf`).join('; ');
  const renewMsg = `Assalomu alaykum! Dars play obunamni uzaytirmoqchiman.\nLogin: ${teacher?.login || ''}\n${listText}${end != null ? `\nAmal qiladi: ${fmtDay(end)} gacha` : ''}`;
  const addMsg = `Assalomu alaykum! Dars play obunamga yangi sinf yoki fan qo‘shmoqchiman.\nLogin: ${teacher?.login || ''}\nHozir: ${listText || 'yo‘q'}`;
  const tone = {
    none: { bar: 'bg-firuza-500', chip: 'bg-firuza-50 text-firuza-700', label: 'Faol • muddatsiz' },
    ok: { bar: 'bg-firuza-500', chip: 'bg-firuza-50 text-firuza-700', label: 'Faol' },
    soon: { bar: 'bg-amber-400', chip: 'bg-amber-100 text-amber-900', label: 'Tugash arafasida' },
    expired: { bar: 'bg-rose-500', chip: 'bg-rose-100 text-rose-700', label: 'Muddati tugagan' },
  }[subjects.length ? ex.tone : 'expired'];
  return (
    <section id="obunalarim" className="dp-sticker-soft scroll-mt-28 rounded-[2rem] bg-white p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-2xl font-black text-ink"><CalendarDays size={26} className="text-amber-600" /> <span className="dp-marker">Obunalarim</span></h2>
        <span className={`rounded-lg px-2.5 py-1 text-sm font-extrabold ${tone.chip}`}>{subjects.length ? tone.label : 'Obuna yo‘q'}</span>
      </div>

      {subjects.length ? (
        <>
          <div className="mt-5 space-y-3">
            {subjects.map((sj) => (
              <div key={sj.id} className="rounded-2xl border border-line bg-paper p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-lg font-black text-ink"><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${sj.color} text-white`}><sj.icon size={20} /></span>{sj.name}</span>
                  <span className="text-sm font-bold text-slate-500">{formatSum(subjectPrice(acc[sj.id].length))}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {acc[sj.id].map((g) => {
                    const ready = !!CONTENT[sj.id]?.[g];
                    return (
                      <span key={g} className={`rounded-lg border px-2.5 py-1 text-sm font-extrabold ${ready ? 'border-firuza-300 bg-firuza-50 text-firuza-700' : 'border-slate-200 bg-white text-slate-400'}`}>
                        {g}-sinf{ready ? '' : ' • tez orada'}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-line p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-base font-bold text-slate-500">Amal qiladi</span>
              <span className="text-lg font-black text-ink">{end != null ? `${fmtDay(end)} gacha` : 'muddatsiz'}</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-2 text-sm font-bold text-slate-500">
              {end == null ? 'Obuna o‘z-o‘zidan yopilmaydi.' : ex.tone === 'expired' ? 'Darslar yopilgan. Uzaytirsangiz, sinflar va natijalaringiz joyida qoladi.' : left === 0 ? 'Bugun oxirgi kun.' : `${left} kun qoldi`}
            </div>
            {total > 0 && <div className="mt-1 text-sm font-semibold text-slate-400">Yillik narx: {formatSum(total)}</div>}
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a href={telegramLink(renewMsg)} target="_blank" rel="noopener noreferrer"
              className={`dp-btn inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-base font-black ${ex.tone === 'soon' || ex.tone === 'expired' ? 'bg-amber-400 text-ink hover:bg-amber-300' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              <RefreshCw size={18} /> Uzaytirish
            </a>
            <a href={telegramLink(addMsg)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-100 px-4 py-3 text-base font-black text-blue-800 hover:bg-blue-50">
              <Plus size={18} /> Sinf qo‘shish
            </a>
          </div>
        </>
      ) : (
        <div className="mt-4 space-y-3">
          <p className="text-base font-semibold text-slate-600">Hisobingizga hali fan yoki sinf biriktirilmagan. Narxlar: 1 fan, 1 sinf — {formatSum(PRICE_TIERS[0].price)} / yil.</p>
          <a href={telegramLink(`Assalomu alaykum! Dars play obunasini olmoqchiman.\nLogin: ${teacher?.login || ''}`)} target="_blank" rel="noopener noreferrer"
            className="dp-btn inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-3 text-base font-black text-ink hover:bg-amber-300">
            <Send size={18} /> Obuna olish — @{TELEGRAM_USER}
          </a>
        </div>
      )}
      <p className="mt-4 text-center text-sm font-semibold text-slate-400">Savollar bo‘yicha: <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-700 underline">@{TELEGRAM_USER}</a></p>
    </section>
  );
}

/* ============================================================
   HAFTA YULDUZLARI (2026-12)
   ============================================================ */
const PROGRESS_KEY = 'darsplay_progress_v1';
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}') || {}; } catch { return {}; }
}
/* ---------- Hafta va oy yulduzlari (faqat o‘z maktabi ichida ko‘rinadi) ---------- */
const startOfWeek = (d = new Date()) => { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - k); return x; };
const startOfMonth = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);
const daysSince = (t) => (Date.now() - t.getTime()) / 864e5;
const fmtShortDay = (d) => `${d.getDate()}-${UZ_MONTHS[d.getMonth()]}`;

function calcStars(results, schoolClasses) {
  const cmap = new Map(schoolClasses.map((c) => [c.id, c]));
  const byClass = new Map();
  (results || []).forEach((r) => { if (!cmap.has(r.classId)) return; if (!byClass.has(r.classId)) byClass.set(r.classId, []); byClass.get(r.classId).push(r); });
  const students = [...byClass.entries()]
    .flatMap(([cid, list]) => computeRating(list, []).map((s) => ({ ...s, cls: cmap.get(cid) })))
    .filter((s) => s.total > 0)
    .sort((a, b) => b.total - a.total || b.wins - a.wins);
  const classes = [...byClass.entries()]
    .map(([cid, list]) => ({ cls: cmap.get(cid), points: list.reduce((a, r) => a + teamPoints(r), 0), games: list.length }))
    .filter((x) => x.points > 0)
    .sort((a, b) => b.points - a.points);
  return { students, classes };
}

function useSchoolStars(loadSchoolResults, schoolClasses, mode) {
  const ids = schoolClasses.map((c) => c.id).sort().join(',');
  const from = mode === 'month' ? startOfMonth() : startOfWeek();
  const { data, err } = useAsync(() => (schoolClasses.length ? loadSchoolResults(schoolClasses.map((c) => c.id), daysSince(from)) : Promise.resolve([])), [ids, mode]);
  const stars = useMemo(() => (data ? calcStars(data, schoolClasses) : null), [data, schoolClasses]);
  return { stars, err, from };
}

const PLACE_STYLE = [
  { ring: 'ring-amber-300', bg: 'from-amber-300 to-amber-500', medal: '🥇', h: 'h-40 md:h-52' },
  { ring: 'ring-slate-200', bg: 'from-slate-200 to-slate-400', medal: '🥈', h: 'h-28 md:h-40' },
  { ring: 'ring-[#E9A06B]', bg: 'from-[#F3C29B] to-[#D98A4F]', medal: '🥉', h: 'h-24 md:h-32' },
];

/** Ekranga chiqariladigan tantanali e’lon: hafta/oy yulduzlari */
function StarsCeremony({ loadSchoolResults, schoolClasses, school, initialMode = 'week', onClose }) {
  const [mode, setMode] = useState(initialMode);
  const { stars, err, from } = useSchoolStars(loadSchoolResults, schoolClasses, mode);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    setShown(0);
    if (!stars) return undefined;
    const ts = [setTimeout(() => setShown(1), 500), setTimeout(() => setShown(2), 1300), setTimeout(() => { setShown(3); playSound('win'); }, 2200), setTimeout(() => playSound('chapak'), 2900)];
    return () => ts.forEach(clearTimeout);
  }, [stars]);
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  const top = stars?.students.slice(0, 3) || [];
  const bestCls = stars?.classes[0];
  const bm = bestCls ? mascotOf(bestCls.cls.id) : null;
  const order = [1, 0, 2].filter((i) => top[i]);
  const reveal = { 0: 3, 1: 2, 2: 1 };
  return (
    <div role="dialog" aria-modal="true" aria-label="Yulduzlar e’loni" className="fixed inset-0 z-[90] overflow-y-auto bg-ink text-white">
      <div className="fixed inset-0"><ShaderBackdrop quality={0.45} colors={['#2A4C9A', '#775C9E', '#E8C673']} bg="#0F1733" /></div>
      <div className="dp-girih pointer-events-none fixed inset-0 opacity-20" />
      <div className="relative mx-auto flex min-h-full max-w-6xl flex-col px-4 py-6 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-2xl bg-white/10 p-1 ring-1 ring-white/15">
            {[['week', 'Hafta'], ['month', 'Oy']].map(([id, l]) => (
              <button key={id} onClick={() => setMode(id)} className={`rounded-xl px-5 py-2 text-lg font-black ${mode === id ? 'bg-amber-400 text-ink' : 'text-white hover:bg-white/10'}`}>{l}</button>
            ))}
          </div>
          <span className="text-base font-bold text-blue-100">{school} • {fmtShortDay(from)} — bugun</span>
          <button onClick={onClose} aria-label="Yopish" className="ml-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 hover:bg-white/20"><X size={26} /></button>
        </div>
        <div className="mt-6 text-center">
          <div className="dp-kicker text-amber-300">Maktab e’loni</div>
          <h2 className="mt-1 text-5xl font-black tracking-tight md:text-7xl"><ShinyText>{mode === 'week' ? 'Haftaning yulduzlari' : 'Oyning yulduzlari'}</ShinyText></h2>
        </div>
        {err && <p className="mt-10 text-center text-xl font-bold text-anor-100">Natijalarni yuklab bo‘lmadi: {err}</p>}
        {!stars && !err && <div className="mt-20 flex justify-center"><GirihLoader size={64} /></div>}
        {stars && !top.length && (
          <p className="mx-auto mt-16 max-w-xl text-center text-2xl font-bold text-blue-100">Bu {mode === 'week' ? 'haftada' : 'oyda'} hali ballar o‘quvchilarga bog‘lanmagan. Jamoalarga bo‘lib yoki «O‘quvchi tanlash» bilan o‘ynang — ismlar shu yerda chiqadi.</p>
        )}
        {top.length > 0 && (
          <div className="mt-8 flex flex-1 items-end justify-center gap-3 md:gap-6">
            {order.map((i) => {
              const s = top[i]; const st = PLACE_STYLE[i]; const on = shown >= reveal[i];
              return (
                <div key={s.name + s.cls?.id} className={`flex w-[30%] max-w-[260px] flex-col items-center transition-all duration-700 ${on ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <div className="text-5xl md:text-6xl">{st.medal}</div>
                  <div className={`mt-2 w-full rounded-2xl bg-white/10 px-3 py-3 text-center ring-2 ${st.ring} backdrop-blur`}>
                    <div className="text-xl font-black leading-tight md:text-3xl">{s.name}</div>
                    <div className="text-base font-bold text-amber-200">{classLabel(s.cls)} sinf • {s.total} ball</div>
                  </div>
                  <div className={`mt-3 w-full rounded-t-2xl bg-gradient-to-b ${st.bg} ${st.h} flex items-start justify-center pt-3 text-5xl font-black text-ink/80`}>{i + 1}</div>
                </div>
              );
            })}
          </div>
        )}
        {bestCls && shown >= 3 && (
          <div className="dp-pop mx-auto mt-8 flex items-center gap-4 rounded-[1.75rem] bg-white/10 px-5 py-3 ring-1 ring-white/20 backdrop-blur">
            <MascotArt stage={mascotStage(bm.xp)} color={bm.color} kind={bm.kind} wear={mascotWorn(bm)} mood="happy" size={90} />
            <div>
              <div className="text-sm font-black uppercase tracking-wider text-amber-300">{mode === 'week' ? 'Haftaning' : 'Oyning'} eng kuchli sinfi</div>
              <div className="text-3xl font-black">{classLabel(bestCls.cls)} sinf <span className="text-xl text-blue-100">• {bestCls.points} ball • {bestCls.games} o‘yin</span></div>
            </div>
          </div>
        )}
        {shown >= 3 && top.length > 0 && <Confetti count={110} />}
      </div>
    </div>
  );
}

/** Bosh sahifadagi kichik «yulduzlar» kartasi */
function StarsCard({ loadSchoolResults, schoolClasses, onCeremony }) {
  const [mode, setMode] = useState('week');
  const { stars, err } = useSchoolStars(loadSchoolResults, schoolClasses, mode);
  const top = stars?.students.slice(0, 5) || [];
  return (
    <section className="dp-sticker relative overflow-hidden rounded-[1.75rem] bg-white">
      <div className="dp-banner dp-banner-sm px-5 pb-6 pt-4">
        <div className="relative flex items-center gap-2">
          <Medal size={24} className="text-amber-300" />
          <h2 className="flex-1 text-xl font-black">{mode === 'week' ? 'Haftaning' : 'Oyning'} yulduzlari</h2>
          <div className="inline-flex rounded-xl bg-white/10 p-0.5 ring-1 ring-white/15">
            {[['week', 'Hafta'], ['month', 'Oy']].map(([id, l]) => (
              <button key={id} onClick={() => setMode(id)} className={`rounded-lg px-2.5 py-1 text-sm font-black ${mode === id ? 'bg-amber-400 text-ink' : 'text-white'}`}>{l}</button>
            ))}
          </div>
        </div>
        <p className="relative mt-1 text-xs font-semibold text-blue-100">Faqat sizning maktabingiz ichida ko‘rinadi</p>
      </div>
      <div className="p-4">
        {err ? <p className="text-base font-semibold text-anor-600">Yuklab bo‘lmadi</p>
          : !stars ? <div className="flex justify-center py-6"><GirihLoader size={36} /></div>
            : !top.length ? <p className="py-3 text-base font-semibold text-slate-500">Hali ball to‘planmagan. Jamoalarga bo‘lib o‘ynang — eng faol o‘quvchilar shu yerda chiqadi.</p>
              : (
                <ol className="space-y-1.5">
                  {top.map((s, k) => (
                    <li key={s.name + s.cls?.id} className={`flex items-center gap-3 rounded-xl px-2.5 py-2 ${k === 0 ? 'bg-amber-50 ring-1 ring-amber-200' : ''}`}>
                      <span className="w-7 text-center text-xl">{['🥇', '🥈', '🥉'][k] || <span className="text-base font-black text-slate-400">{k + 1}</span>}</span>
                      <span className="min-w-0 flex-1 truncate text-lg font-black text-ink">{s.name}</span>
                      <span className="rounded-md bg-ganch px-2 py-0.5 text-sm font-black text-slate-600">{classLabel(s.cls)}</span>
                      <span className="w-12 text-right text-lg font-black tabular-nums text-blue-700">{s.total}</span>
                    </li>
                  ))}
                </ol>
              )}
        <button onClick={() => onCeremony(mode)} className="dp-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-3 text-lg font-black text-ink hover:bg-amber-300">
          <Projector size={20} /> Ekranga e’lon qilish
        </button>
      </div>
    </section>
  );
}

function HomeScreen({ teacher, allowed = [], access = {}, onStart, schoolClasses = [], onClassResults, onRating, onQuick, onResume, onGuide, onBoard, onMascot, loadSchoolResults, onCeremony }) {
  const now = new Date();
  const h = now.getHours();
  const greet = h < 11 ? 'Xayrli tong' : h < 17 ? 'Xayrli kun' : 'Xayrli kech';
  const dateStr = `${now.getDate()}-${UZ_MONTHS[now.getMonth()]}, ${UZ_DAYS[now.getDay()]}`;
  const [recent] = useState(() => loadRecent().filter((r) => (access[r.subjectId] || []).includes(Number(r.grade)) && schoolClasses.some((c) => c.id === r.classId)).slice(0, 4));
  const exp = expiryInfo(teacher);
  const [tipIdx, setTipIdx] = useState(() => now.getDate() % HOME_TIPS.length);
  const tip = HOME_TIPS[tipIdx];
  const [newsOpen, setNewsOpen] = useState(null);
  const { unread: unreadNews } = useNewsSeen();
  const readiness = useMemo(() => readinessRows(), []);
  const books = readyBooks(allowed, access);
  const classes = [...schoolClasses].sort((a, b) => a.grade - b.grade || a.letter.localeCompare(b.letter));
  const myGrades = new Set(Object.values(access).flat());
  const mine = classes.filter((c) => myGrades.has(c.grade));
  const mascotList = [...(mine.length ? mine : classes)].sort((a, b) => mascotOf(b.id).xp - mascotOf(a.id).xp);
  const lessonTotal = books.reduce((a, b) => a + b.n, 0);
  const studentTotal = mine.reduce((a, c) => a + (c.students?.length || 0), 0);
  const left = daysLeft(teacher);
  const quick = [
    [Play, 'Darsni boshlash', onStart, 'bg-amber-400 text-ink hover:bg-amber-300', !allowed.length],
    [PenLine, 'Doska', onBoard, 'bg-white text-ink hover:bg-paper'],
    [Trophy, 'Reyting', () => onRating?.('school'), 'bg-white text-ink hover:bg-paper'],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <HolidayRibbon className="mb-5" />
      {/* Bosh panel */}
      <div className="dp-banner rounded-[2rem]">
        <Rosette size={300} color="#E8C673" inner="#7FCFC4" className="dp-spin-slow pointer-events-none absolute -bottom-36 -left-24" opacity={0.3} />
        <div className="relative grid items-center gap-6 p-5 pb-8 md:px-10 md:py-8 md:pb-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-extrabold ring-1 ring-white/20"><CalendarDays size={16} /> {dateStr}</span>
            <h1 className="mt-3 text-[2rem] font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">{greet},<br /><ShinyText className="text-amber-300">{teacher?.name || 'Ustoz'}</ShinyText>!</h1>
            <p className="mt-2 text-lg font-semibold text-blue-100">{teacher?.school}</p>
            {allowed.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {SUBJECTS.filter((sj) => access[sj.id]).map((sj) => (
                  <span key={sj.id} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-base font-extrabold ring-1 ring-white/20"><sj.icon size={17} className="text-amber-300" /> {sj.name}: {gradesLabel(access[sj.id])}</span>
                ))}
                {exp.tone !== 'none' && <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-base font-bold ring-1 ${exp.tone === 'soon' ? 'bg-amber-300 text-ink ring-amber-200' : 'bg-white/10 ring-white/20'}`}><CalendarDays size={17} /> Obuna: {exp.text}</span>}
              </div>
            ) : (
              <p className="mt-4 rounded-2xl bg-anor-500 px-4 py-3 text-lg font-bold">
                {exp.tone === 'expired' ? `Obunangiz muddati tugagan (${fmtDay(expiresAtMs(teacher))}).` : 'Hisobingizga hali fan biriktirilmagan.'} Telegram: <a href={telegramLink(`Assalomu alaykum! Dars play. Login: ${teacher?.login || ''}`)} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4">@{TELEGRAM_USER}</a>
              </p>
            )}
            {exp.tone === 'soon' && allowed.length > 0 && (
              <a href={telegramLink(`Assalomu alaykum! Dars play obunamni uzaytirmoqchiman. Login: ${teacher?.login || ''}`)} target="_blank" rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-amber-300 px-4 py-2.5 text-base font-black text-ink hover:bg-amber-200">
                {daysLeft(teacher) === 0 ? 'Obuna bugun tugaydi' : `Obuna tugashiga ${daysLeft(teacher)} kun`} — uzaytirish
              </a>
            )}
            {unreadNews.length > 0 && (
              <button type="button" onClick={() => { window.location.href = '/yangiliklar/'; }} className="group mt-4 flex max-w-full items-center gap-2 rounded-2xl bg-white/10 py-1.5 pl-1.5 pr-3 text-left ring-1 ring-white/20 transition hover:bg-white/20">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-anor-500 px-2.5 py-1 text-sm font-black"><Bell size={15} /> {unreadNews.length} yangilik</span>
                <span className="min-w-0 truncate text-base font-bold text-blue-50">{unreadNews[0].title}</span>
                <ArrowRight size={17} className="shrink-0 transition group-hover:translate-x-0.5" />
              </button>
            )}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {quick.map(([I, l, fn, cls, dis], k) => (
                <button key={l} onClick={fn} disabled={!!dis} className={`dp-btn inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-base font-black sm:px-5 sm:py-3 sm:text-lg disabled:pointer-events-none disabled:opacity-40 ${k === 0 ? 'dp-aura sm:text-xl' : ''} ${cls}`}>
                  <I size={k === 0 ? 24 : 20} className={k === 0 ? 'fill-ink' : ''} /> {l}
                </button>
              ))}
            </div>
            {onGuide && <button type="button" onClick={onGuide} className="mt-3 inline-flex items-center gap-1.5 text-base font-bold text-blue-100 underline-offset-4 hover:text-white hover:underline"><CircleHelp size={17} /> Qo‘llanma: Dars play qanday ishlaydi</button>}
          </div>
          <div className="relative -my-4 hidden h-[300px] md:block md:h-[340px]">
            <Hero3D className="absolute inset-0" />
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-blue-100 ring-1 ring-white/15">Sudrab aylantiring • bosing</div>
          </div>
        </div>
      </div>

      {allowed.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          <HomeStat icon={BookOpen} value={lessonTotal} label="ochiq dars" tone="bg-blue-600 text-white" />
          <HomeStat icon={Users} value={mine.length} label="sinf guruhi" tone="bg-firuza-500 text-white" />
          <HomeStat icon={GraduationCap} value={studentTotal} label="o‘quvchi" tone="bg-amber-400 text-ink" />
          <HomeStat icon={CalendarDays} value={left == null ? 'Muddatsiz' : left} suffix={left == null ? '' : ' kun'} label={left == null ? 'obuna' : 'obuna qoldi'} tone={left != null && left <= 14 ? 'bg-anor-500 text-white' : 'bg-ink text-amber-300'} />
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {recent.length === 0 && books.length > 0 && (
            <section className="dp-sticker dp-tint dp-tint-anor relative overflow-hidden rounded-[1.75rem] bg-white p-5 md:p-6">
              <Scene id="registon" rounded className="pointer-events-none absolute right-5 top-5 hidden w-48 overflow-hidden rounded-2xl shadow-md ring-1 ring-line md:block" />
              <h2 className="relative flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico"><Rocket size={22} /></span> Birinchi darsni boshlang</h2>
              <p className="relative mt-1 max-w-md text-base font-semibold text-slate-500">Ochilgan darslaringiz shu yerda «Davom ettirish» ro‘yxati bo‘lib turadi.</p>
              <ol className="relative mt-6 grid gap-3 sm:grid-cols-3">
                {[[BookOpen, 'Sinf va mavzuni tanlang', 'Darslik tartibida'], [Users, 'O‘quvchilar ro‘yxatini kiriting', 'Bir marta, nusxalab qo‘yish mumkin'], [Play, 'Dars va o‘yinni boshlang', 'Proyektorda to‘liq ekran']].map(([I, t, d], i) => (
                  <li key={t} className="flex items-start gap-3 rounded-2xl bg-white/90 p-3.5 shadow-sm ring-1 ring-line backdrop-blur">
                    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-amber-300"><I size={21} /><span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-ink">{i + 1}</span></span>
                    <span><span className="block text-base font-black leading-snug text-ink">{t}</span><span className="block text-sm font-semibold text-slate-500">{d}</span></span>
                  </li>
                ))}
              </ol>
              <button type="button" onClick={onStart} className="dp-btn mt-4 inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-lg font-black text-ink hover:bg-amber-300"><Play size={20} className="fill-ink" /> Darsni boshlash</button>
            </section>
          )}
          {recent.length > 0 && (
            <section className="dp-sticker dp-tint dp-tint-anor rounded-[1.75rem] bg-white p-5 md:p-6">
              <h2 className="flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico"><History size={22} /></span> Davom ettirish</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {recent.map((r) => {
                  const subj = SUBJECTS.find((s) => s.id === r.subjectId);
                  const cls = schoolClasses.find((c) => c.id === r.classId);
                  const I = subj?.icon || BookOpen;
                  return (
                    <button key={r.topicId + r.classId} onClick={() => onResume(r)} className="group flex items-center gap-3 rounded-2xl bg-paper p-3.5 text-left ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-amber-300">
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${subj?.color || 'bg-blue-600'} text-white`}><I size={24} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-lg font-black text-ink">{r.title}</span>
                        <span className="block text-sm font-semibold text-slate-500">{subj?.name} • {classLabel(cls)} • {timeAgo(r.at)}</span>
                      </span>
                      <ArrowRight size={22} className="shrink-0 text-ink transition group-hover:translate-x-1" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {books.length > 0 && (
            <section className="dp-sticker dp-tint dp-tint-firuza relative overflow-hidden rounded-[1.75rem] bg-white p-5 md:p-6">
              <Scene id="kitob" rounded className="pointer-events-none absolute right-5 top-4 hidden w-28 overflow-hidden rounded-2xl shadow-md ring-1 ring-line md:block" />
              <h2 className="relative flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico"><BookOpen size={22} /></span> Darslarim</h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">Sinfni bosing — mavzular ochiladi. Raqam ostida tayyor darslar soni.</p>
              <div className="mt-4 space-y-4">
                {SUBJECTS.filter((sj) => books.some((b) => b.s.id === sj.id)).map((sj) => (
                  <div key={sj.id} className="relative flex flex-wrap items-center gap-3 rounded-2xl bg-paper/80 p-2.5 ring-1 ring-line">
                    <span className="flex w-32 shrink-0 items-center gap-2 text-base font-black text-ink"><span className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${sj.color}`}><sj.icon size={18} /></span>{sj.name}</span>
                    <div className="flex flex-1 flex-wrap gap-2">
                      {books.filter((b) => b.s.id === sj.id).map(({ s: bs, g, n }) => (
                        <button key={bs.id + g} type="button" onClick={() => onQuick(bs.id, g)}
                          className="dp-arch-sm group flex w-16 flex-col items-center bg-white pb-2 pt-3 shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:bg-amber-50 hover:shadow-md hover:ring-amber-300">
                          <span className="text-2xl font-black leading-none text-ink">{g}</span>
                          <span className="mt-1 text-[11px] font-bold text-slate-400">{n} dars</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {mascotList.length > 0 && onMascot && (
            <section className="dp-sticker dp-tint dp-tint-zafaron relative overflow-hidden rounded-[1.75rem] bg-white">
              <div className="flex flex-wrap items-end justify-between gap-2 px-5 pt-5 md:px-6">
                <div>
                  <h2 className="flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico"><Sparkles size={22} /></span> Sinf maskotlari poygasi</h2>
                  <p className="mt-1 text-sm font-semibold text-slate-500">To‘g‘ri javob va sinf tinchligi bilan o‘sadi. Maskotni bosing — turini tanlash, yulduz berish.</p>
                </div>
              </div>
              <div className="mt-2 flex gap-3 overflow-x-auto px-5 pb-5 pt-2 md:px-6">
                {mascotList.map((c, i) => <MascotThumb key={c.id} cls={c} onOpen={onMascot} rank={i} />)}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <NewsCard access={access} onAll={(id) => { window.location.href = id ? `/yangiliklar/#news-${id}` : '/yangiliklar/'; }} />
          {schoolClasses.length > 0 && loadSchoolResults && <StarsCard loadSchoolResults={loadSchoolResults} schoolClasses={schoolClasses} onCeremony={onCeremony} />}

          <section className="dp-sticker relative overflow-hidden rounded-[1.75rem] bg-white">
            <div className="dp-banner dp-banner-sm px-5 pb-5 pt-4">
              <h2 className="flex items-center gap-2 text-xl font-black"><Trophy size={22} className="text-amber-300" /> Sinflar reytingi</h2>
              <p className="mt-0.5 text-sm font-semibold text-blue-100">Maskot yulduzlari bo‘yicha • sinfni bosing — natijalar tarixi</p>
            </div>
            <div className="p-5 pt-4">
              {classes.length ? (() => {
                const ranked = [...classes].map((c) => ({ c, xp: mascotOf(c.id).xp || 0 })).sort((a, b) => b.xp - a.xp || a.c.grade - b.c.grade);
                const top = Math.max(1, ranked[0].xp);
                const medal = ['dp-lagan text-ink [--lg-c:#E8C673] [--lg-r:#2E4FA0]', 'dp-lagan text-ink [--lg-c:#E2E6EE] [--lg-r:#1E7A6E]', 'dp-lagan text-white [--lg-c:#DC7468] [--lg-r:#B3263E]'];
                return (
                  <ol className="space-y-2">
                    {ranked.slice(0, 5).map(({ c, xp }, n) => (
                      <li key={c.id}>
                        <button type="button" onClick={() => onClassResults?.(c)} className="group flex w-full items-center gap-3 rounded-2xl bg-paper px-3 py-2.5 text-left ring-1 ring-line transition hover:ring-amber-300">
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${medal[n] || 'bg-ganch text-slate-500'}`}>{n + 1}</span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-2"><span className="truncate text-base font-black text-ink">{classLabel(c)} sinf</span><span className="shrink-0 text-sm font-black tabular-nums text-slate-600">{xp} ⭐</span></span>
                            <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-ganch"><span className="block h-full rounded-full bg-gradient-to-r from-firuza-500 to-amber-400 transition-all" style={{ width: `${Math.max(4, (xp / top) * 100)}%` }} /></span>
                          </span>
                          <ChevronRight size={18} className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5" />
                        </button>
                      </li>
                    ))}
                    {ranked.every((r) => !r.xp) && <li className="px-1 pt-1 text-sm font-semibold text-slate-500">Hali yulduz yo‘q — o‘yin o‘ynang yoki sinf tinchligini yoqing.</li>}
                  </ol>
                );
              })() : <p className="text-base text-slate-500">Hali sinf yo‘q.</p>}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button onClick={() => onRating?.('school')} className="dp-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-2 py-2.5 text-base font-black text-ink hover:bg-amber-300"><School size={18} /> Maktab</button>
                <button onClick={() => onRating?.('global')} className="dp-btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-2 py-2.5 text-base font-black text-ink ring-1 ring-line hover:bg-amber-50"><Building2 size={18} /> Maktablararo</button>
              </div>
            </div>
          </section>


          <section className="relative overflow-hidden rounded-[1.75rem] bg-amber-100 p-5 ring-1 ring-amber-200">
            <div className="flex items-start justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-black text-ink"><Lightbulb size={22} className="shrink-0 text-amber-600" /> Kun maslahati: {tip[0]}</h2>
              <div className="flex shrink-0 gap-1">
                <button type="button" aria-label="Oldingi maslahat" onClick={() => setTipIdx((i) => (i - 1 + HOME_TIPS.length) % HOME_TIPS.length)} className="rounded-lg p-1 text-ink/70 hover:bg-amber-200"><ChevronLeft size={20} /></button>
                <button type="button" aria-label="Keyingi maslahat" onClick={() => setTipIdx((i) => (i + 1) % HOME_TIPS.length)} className="rounded-lg p-1 text-ink/70 hover:bg-amber-200"><ChevronRight size={20} /></button>
              </div>
            </div>
            <p key={tipIdx} className="dp-rise mt-1.5 text-base font-semibold leading-snug text-ink/80">{tip[1]}</p>
            <div className="mt-3 flex gap-1">{HOME_TIPS.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all ${i === tipIdx ? 'w-5 bg-amber-600' : 'w-1.5 bg-amber-300'}`} />)}</div>
          </section>

        </div>
      </div>
      {newsOpen && <NewsModal access={access} readiness={readiness} focusId={typeof newsOpen === 'string' ? newsOpen : null} onClose={() => setNewsOpen(null)} />}
    </div>
  );
}

/* ---------- Qadamlar paneli ---------- */
function StepBar({ items, current, onJump }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-5 md:px-8">
      <ol className="dp-sticker-soft flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2">
        {items.map((it, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={it.key} className="flex items-center gap-2">
              <button
                disabled={!done}
                onClick={() => onJump(it.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-base font-extrabold transition ${active ? 'border border-line bg-amber-400 text-ink' : done ? 'bg-firuza-50 text-ink hover:bg-firuza-100' : 'text-slate-400'}`}
              >
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${active ? 'border border-line bg-white text-ink' : done ? 'bg-firuza-500 text-white' : 'bg-slate-100 text-slate-400'}`}>{done ? <Check size={16} /> : i + 1}</span>
                <span className="whitespace-nowrap">{done && it.value ? it.value : it.label}</span>
              </button>
              {i < items.length - 1 && <ChevronRight size={18} strokeWidth={3} className="text-amber-500" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ============================================================
   5. TANLOV BOSQICHLARI: FAN → SINF → MAVZU → DARS
   ============================================================ */

function SubjectScreen({ onPick, onBack, onQuick, onQuickClass, allowed = [], gradesOf = null, schoolClasses = [], guestNote = null, isGuest = false }) {
  const mine = SUBJECTS.filter((s) => allowed.includes(s.id));
  const books = mine.map((s) => {
    const own = gradesOf ? gradesOf(s.id) : Object.keys(CONTENT[s.id] || {}).map(Number);
    return { s, grades: own.filter((g) => (CONTENT[s.id]?.[g] || []).length).sort((a, b) => a - b) };
  }).filter((b) => b.grades.length);
  const total = books.reduce((a, b) => a + b.grades.length, 0);
  const bands = { 'ona-tili': 'from-blue-600 to-blue-900', adabiyot: 'from-firuza-500 to-firuza-700' };
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <PageTitle title={isGuest ? 'Fan va sinfni tanlang' : 'Darslarim'}
        subtitle={isGuest ? 'Har sinfda 1 ta dars bepul ochiq' : `Obunangizdagi ${total} ta sinf. Sinf guruhini bossangiz, to‘g‘ri mavzularga o‘tasiz.`} onBack={onBack} />
      {guestNote}
      <div className="space-y-10">
        {books.map(({ s, grades }) => (
          <section key={s.id}>
            {books.length > 1 && (
              <div className="mb-4 flex items-center gap-3">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl text-white ${s.color}`}><s.icon size={24} /></span>
                <h2 className="text-2xl font-black text-ink md:text-3xl">{s.name}</h2>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-slate-500 ring-1 ring-line">{grades.length} sinf</span>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {grades.map((g) => {
                const n = CONTENT[s.id][g].length;
                const cls = schoolClasses.filter((c) => c.grade === g).sort((a, b) => a.letter.localeCompare(b.letter));
                return (
                  <div key={g} className="dp-sticker dp-sticker-hover flex flex-col overflow-hidden rounded-[1.75rem] bg-white">
                    <button type="button" onClick={() => onQuick(s.id, g)} className={`relative flex items-end justify-between gap-3 overflow-hidden bg-gradient-to-br px-5 pb-4 pt-5 text-left text-white ${bands[s.id] || 'from-blue-600 to-blue-900'}`}>
                      <span className="dp-girih pointer-events-none absolute inset-0 opacity-50" />
                      <span className="relative">
                        <span className="block text-sm font-black uppercase tracking-wider text-white/75">{s.name}</span>
                        <span className="mt-1 flex items-baseline gap-2"><span className="text-6xl font-black leading-none">{g}</span><span className="text-xl font-bold text-white/85">sinf</span></span>
                      </span>
                      <span className="relative rounded-full bg-amber-300 px-3 py-1 text-sm font-black text-ink">{n} mavzu</span>
                    </button>
                    <div className="dp-adras" aria-hidden="true" />
                    <div className="flex flex-1 flex-col p-4">
                      {!isGuest && cls.length > 0 && (
                        <>
                          <div className="mb-2 text-xs font-black uppercase tracking-wider text-slate-400">Sinf guruhi</div>
                          <div className="flex flex-wrap gap-2">
                            {cls.map((c) => (
                              <button key={c.id} type="button" onClick={() => onQuickClass(s.id, g, c.id)}
                                className="dp-btn inline-flex items-center gap-1.5 rounded-xl bg-ganch px-4 py-2.5 text-lg font-black text-ink hover:bg-amber-100">
                                {classLabel(c)} <span className="text-xs font-bold text-slate-500">{c.students.length}</span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                      {!isGuest && !cls.length && <p className="mb-3 text-sm font-semibold text-slate-500">Sinf guruhi hali yo‘q — birinchi darsda o‘quvchilar ro‘yxatini kiritasiz.</p>}
                      <button type="button" onClick={() => onQuick(s.id, g)}
                        className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-black transition ${!isGuest && cls.length ? 'mt-3 text-blue-700 hover:bg-blue-50' : 'dp-btn bg-blue-600 text-white hover:bg-blue-700'}`}>
                        {isGuest ? <><BookOpen size={20} /> Mavzularni ko‘rish</> : cls.length ? <><Plus size={18} /> Yangi sinf guruhi</> : <><Play size={20} /> Boshlash</>}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      {!books.length && (
        <p className="rounded-3xl border-2 border-rose-200 bg-rose-50 p-6 text-xl font-bold text-rose-800">Hisobingizda ochiq sinf yo‘q (biriktirilmagan yoki obuna muddati tugagan). Telegram: <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">@{TELEGRAM_USER}</a></p>
      )}
    </div>
  );
}

function GradeScreen({ subject, onPick, onBack, schoolClasses = [], allowedGrades = GRADES }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <PageTitle title="Sinfni tanlang" subtitle={subject?.name} onBack={onBack} />
      <div className="dp-reveal dp-reveal-stagger grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-7">
        {GRADES.filter((g) => allowedGrades.includes(g)).map((g) => {
          const locked = !allowedGrades.includes(g);
          const arr = locked ? null : CONTENT[subject?.id]?.[g];
          const cls = schoolClasses.filter((c) => c.grade === g).length;
          if (locked) {
            return (
              <div key={g} title="Bu sinf hisobingizga ochilmagan" aria-disabled="true"
                className="dp-arch dp-arch-line dp-sticker-soft relative flex cursor-not-allowed select-none flex-col items-center justify-end gap-1 overflow-hidden bg-slate-100 px-4 pb-6 pt-12 text-slate-400 opacity-70">
                <Lock size={26} className="absolute left-1/2 top-4 -translate-x-1/2" />
                <span className="relative text-6xl font-black leading-none">{g}</span>
                <span className="relative text-lg font-bold">sinf</span>
                <span className="mt-2 whitespace-nowrap text-sm font-bold">ochilmagan</span>
              </div>
            );
          }
          return (
            <button
              key={g}
              onClick={() => onPick(g)}
              className={`dp-arch dp-arch-line group relative flex flex-col items-center justify-end gap-1 overflow-hidden px-4 pb-6 pt-12 transition ${arr ? 'dp-sticker dp-sticker-hover bg-gradient-to-b from-blue-600 to-blue-900 text-white' : 'dp-sticker-soft dp-sticker-hover bg-paper text-ink'}`}
            >
              {arr && <span className="dp-girih pointer-events-none absolute inset-0 opacity-80" />}
              {arr && <StarTile size={30} color="#DCAE4A" className="absolute left-1/2 top-4 -translate-x-1/2 transition group-hover:rotate-45" />}
              <span className="relative text-6xl font-black leading-none">{g}</span>
              <span className={`relative text-lg font-bold ${arr ? 'text-blue-100' : 'text-slate-400'}`}>sinf</span>
              {arr ? (
                <span className="relative mt-2 whitespace-nowrap rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black text-amber-950">{arr.length} mavzu</span>
              ) : (
                <span className="mt-2 text-sm font-semibold text-slate-400">tez orada</span>
              )}
              {cls > 0 && <span className={`absolute right-1/2 top-[3.2rem] hidden translate-x-1/2 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold ${arr ? 'bg-white/15 text-white' : 'bg-blue-50 text-blue-700'}`}><Users size={12} /> {cls}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TopicRow({ t, i, onPick, onEditSet, onDeleteSet, locked, free, onLocked, current }) {
  const [confirmDel, setConfirmDel] = useState(false);
  const num = t.custom ? <NotebookPen size={22} /> : i + 1;
  if (locked) {
    return (
      <button type="button" onClick={() => onLocked?.(t)} className="flex w-full items-center gap-4 rounded-2xl bg-white/60 px-4 py-3 text-left ring-1 ring-line transition hover:bg-white">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg font-black text-slate-400">{num}</span>
        <span className="min-w-0 flex-1 text-lg font-bold text-slate-500 md:text-xl">{t.title}</span>
        <Lock size={20} className="shrink-0 text-slate-400" />
      </button>
    );
  }
  return (
    <div data-tilt className={`group relative rounded-2xl bg-white px-4 py-3 ring-1 transition hover:shadow-[0_14px_30px_-18px_rgba(27,36,64,.45)] ${current ? 'ring-2 ring-amber-400' : 'ring-line hover:ring-amber-300'}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-black ${t.custom ? 'bg-violet-600 text-white' : current ? 'bg-amber-400 text-ink' : 'bg-gradient-to-br from-firuza-500 to-firuza-700 text-white shadow-[inset_0_-3px_0_rgba(0,0,0,.18)]'}`}>{num}</span>
        {!t.custom && artOf(t) && <Scene id={artOf(t)} slice className="hidden h-12 w-20 shrink-0 overflow-hidden rounded-xl ring-1 ring-line md:block" />}
        <div className="min-w-0 flex-1 basis-56">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black leading-snug text-ink md:text-xl">{t.title}</h3>
            {free && <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-black text-ink">Bepul</span>}
            {current && <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-800">Oxirgi ochilgan</span>}
          </div>
          {t.short && <p className="mt-0.5 line-clamp-1 text-base text-slate-500">{t.short}</p>}
        </div>
        <div className="flex shrink-0 gap-2">
          {!t.custom && (
            <button type="button" onClick={() => onPick(t.id, 'lesson')} className="dp-btn inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-base font-black text-white hover:bg-blue-700 md:px-5 md:text-lg">
              <Presentation size={20} /> Dars
            </button>
          )}
          <button type="button" onClick={() => onPick(t.id, 'game')} className={`dp-btn inline-flex items-center gap-2 rounded-xl px-4 py-3 text-base font-black md:px-5 md:text-lg ${t.custom ? 'bg-violet-600 text-white hover:bg-violet-700' : 'bg-amber-400 text-ink hover:bg-amber-300'}`}>
            <Play size={20} /> O‘yin
          </button>
          {t.custom && t.mine && !confirmDel && (
            <>
              <button type="button" onClick={() => onEditSet(t)} title="Tahrirlash" className="rounded-xl px-3 text-violet-700 ring-1 ring-violet-200 hover:bg-violet-50"><Pencil size={20} /></button>
              <button type="button" onClick={() => setConfirmDel(true)} title="O‘chirish" className="rounded-xl px-3 text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"><Trash2 size={20} /></button>
            </>
          )}
        </div>
      </div>
      {confirmDel && (
        <div className="dp-pop mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-rose-50 p-3">
          <span className="flex-1 text-lg font-bold text-rose-800">To‘plam o‘chirilsinmi?</span>
          <button type="button" onClick={() => onDeleteSet(t)} className="rounded-xl bg-rose-600 px-4 py-2 text-lg font-bold text-white hover:bg-rose-700">Ha, o‘chirish</button>
          <button type="button" onClick={() => setConfirmDel(false)} className="rounded-xl bg-white px-4 py-2 text-lg font-bold text-slate-700 hover:bg-slate-100">Yo‘q</button>
        </div>
      )}
    </div>
  );
}

/** Mavzular choraklarga: manbada «I chorak» bo‘lsa o‘shandan, aks holda CHSB (chorak summativ) darslari bo‘yicha,
    ular bo‘lmasa o‘quv yili haftalari ulushida (9 / 7 / 10 / 8 hafta). */
const ROMAN_Q = { I: 1, II: 2, III: 3, IV: 4 };
function chorakOf(list) {
  const parsed = list.map((t) => { const m = (t.source || '').match(/^(IV|I{1,3})\s*chorak/i); return m ? ROMAN_Q[m[1].toUpperCase()] : null; });
  if (parsed.length && parsed.every(Boolean)) return { q: parsed, native: true };
  const isChsb = (t) => /chsb/i.test(t?.id || '') || /summativ/i.test(t?.title || '');
  const ends = list.map((t, i) => isChsb(t) && !isChsb(list[i + 1]));
  if (ends.filter(Boolean).length >= 3) {
    let q = 1;
    return { q: list.map((t, i) => { const r = Math.min(4, q); if (ends[i]) q += 1; return r; }), native: false };
  }
  const n = list.length;
  const cut = [9, 16, 26].map((w) => Math.round((n * w) / 34));
  return { q: list.map((_, i) => (i < cut[0] ? 1 : i < cut[1] ? 2 : i < cut[2] ? 3 : 4)), native: false };
}
const Q_NAMES = { 1: 'I chorak', 2: 'II chorak', 3: 'III chorak', 4: 'IV chorak' };

function TopicScreen({ subject, grade, topics, onPick, onBack, lastTopicId, classInfo, onResults, onNewSet, onEditSet, onDeleteSet, freeIds = null, onLocked, guestNote, attendance = null }) {
  const storeKey = `darsplay_topic_part_${subject?.id}_${grade}`;
  const [query, setQuery] = useState('');
  const regular = useMemo(() => topics.filter((t) => !t.custom && !t.extra), [topics]);
  const qInfo = useMemo(() => chorakOf(regular), [regular]);
  const [groupBy, setGroupBy] = useState(() => { try { return localStorage.getItem('darsplay_topic_groupby') || 'bob'; } catch { return 'bob'; } });
  const byQ = groupBy === 'chorak' && !qInfo.native;
  const chooseGroupBy = (v) => { setGroupBy(v); try { localStorage.setItem('darsplay_topic_groupby', v); } catch { /* */ } };
  const groups = useMemo(() => {
    const list = [];
    const customN = topics.filter((x) => x.custom).length;
    const qMap = new Map(regular.map((t, k) => [t.id, qInfo.q[k]]));
    topics.forEach((t, i) => {
      if (t.extra) return;
      const name = t.custom ? 'Mening savollarim' : byQ ? Q_NAMES[qMap.get(t.id)] || 'Takrorlash' : t.source ? t.source.split(' • ')[0] : 'Takrorlash';
      let g = list.find((x) => x.name === name);
      if (!g) { g = { name, items: [], custom: !!t.custom }; list.push(g); }
      g.items.push({ t, i: t.custom ? -1 : i - customN });
    });
    return list;
  }, [topics, byQ, regular, qInfo]);
  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const [part, setPart] = useState(() => {
    const withLast = groups.find((g) => g.items.some(({ t }) => t.id === lastTopicId));
    if (withLast) return withLast.name;
    try { const v = localStorage.getItem(storeKey); if (v && groups.some((g) => g.name === v)) return v; } catch { /* */ }
    return groups.find((g) => !g.custom)?.name || groups[0]?.name;
  });
  const choose = (name) => { setPart(name); try { localStorage.setItem(storeKey, name); } catch { /* */ } };
  useEffect(() => {
    if (groups.some((g) => g.name === part)) return;
    const withLast = groups.find((g) => g.items.some(({ t }) => t.id === lastTopicId));
    setPart((withLast || groups.find((g) => !g.custom) || groups[0])?.name);
  }, [groups]); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = groups.find((g) => g.name === part) || groups[0];
  const q = query.trim().toLowerCase();
  const found = q ? flat.filter(({ t }) => `${t.title} ${t.short || ''}`.toLowerCase().includes(q)) : null;
  const isLocked = (t) => !!freeIds && !freeIds.includes(t.id);
  const lastIdx = flat.findIndex(({ t }) => t.id === lastTopicId);
  const last = lastIdx >= 0 ? flat[lastIdx] : null;
  const next = lastIdx >= 0 ? flat.slice(lastIdx + 1).find(({ t }) => !t.custom) : null;
  const regularCount = flat.filter(({ t }) => !t.custom && !t.general).length;
  const row = ({ t, i }) => (
    <TopicRow key={t.id} t={t} i={i} onPick={onPick} onEditSet={onEditSet} onDeleteSet={onDeleteSet} current={t.id === lastTopicId}
      locked={isLocked(t)} free={!!freeIds && freeIds.includes(t.id)} onLocked={onLocked} />
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <PageTitle
        title={`${subject?.name || ''} • ${grade}-sinf`}
        subtitle={`${classInfo ? `${classInfo} sinf • ` : ''}${regularCount} ta mavzu`}
        onBack={onBack}
        right={(onResults || attendance) && (
          <div className="flex flex-wrap gap-2">
            {attendance && <AttendanceButton {...attendance} />}
            {onResults && (
              <button type="button" onClick={onResults} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-lg font-black text-ink hover:bg-amber-50">
                <Trophy size={22} className="text-amber-500" /> Natijalar
              </button>
            )}
          </div>
        )}
      />
      {guestNote}

      {last && !q && !isLocked(last.t) && (
        <div className="dp-sticker relative mb-6 overflow-hidden rounded-[1.75rem] bg-ink p-5 text-white md:p-6">
          <div className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
          <div className={`relative grid gap-4 ${next ? 'md:grid-cols-2' : ''}`}>
            {[[last, 'Oxirgi dars', 'Davom ettirish'], next && !isLocked(next.t) ? [next, 'Keyingi mavzu', 'Boshlash'] : null].filter(Boolean).map(([it, label, btn], k) => (
              <div key={label} className={`flex items-center gap-4 rounded-2xl p-3 ${k ? 'bg-amber-400/15 ring-1 ring-amber-300/40' : 'bg-white/5 ring-1 ring-white/10'}`}>
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-black ${k ? 'bg-amber-400 text-ink' : 'bg-white/10'}`}>{it.i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-black uppercase tracking-wider text-amber-300">{label}</div>
                  <div className="truncate text-lg font-black">{it.t.title}</div>
                </div>
                <button type="button" onClick={() => onPick(it.t.id, 'lesson')} className={`dp-btn shrink-0 rounded-xl px-4 py-2.5 text-base font-black ${k ? 'bg-amber-400 text-ink hover:bg-amber-300' : 'bg-white text-ink hover:bg-paper'}`}>{btn}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[16rem] flex-1">
          <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Mavzuni qidirish..."
            className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-12 text-lg font-semibold outline-none focus:border-amber-400" />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Tozalash" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"><X size={20} /></button>}
        </div>
        {!qInfo.native && regular.length > 4 && (
          <div className="inline-flex rounded-2xl bg-white p-1 ring-1 ring-line" role="tablist" aria-label="Guruhlash">
            {[['bob', 'Bob bo‘yicha'], ['chorak', 'Chorak bo‘yicha']].map(([id, l]) => (
              <button key={id} type="button" role="tab" aria-selected={groupBy === id} onClick={() => chooseGroupBy(id)}
                className={`rounded-xl px-4 py-2.5 text-base font-black transition ${groupBy === id ? 'bg-ink text-amber-300' : 'text-slate-600 hover:bg-ganch'}`}>{l}</button>
            ))}
          </div>
        )}
        {onNewSet && (
          <button type="button" onClick={onNewSet} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-lg font-black text-violet-700 hover:bg-violet-50">
            <ListPlus size={22} /> O‘z savollarim
          </button>
        )}
      </div>

      {regularCount === 0 && !topics.some((t) => t.custom) && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-lg text-blue-900">
          <Lightbulb size={24} className="mt-0.5 shrink-0" /> Bu sinf uchun darslik mavzulari tez orada qo‘shiladi.
        </div>
      )}

      {found ? (
        <div>
          <div className="mb-3 text-base font-bold text-slate-500">«{query}» bo‘yicha {found.length} ta mavzu</div>
          {found.length ? <div className="space-y-2.5">{found.map(row)}</div>
            : <div className="rounded-3xl border-2 border-dashed border-line bg-white p-10 text-center text-xl text-slate-500">Mavzu topilmadi</div>}
        </div>
      ) : groups.length > 0 && (
        <div className="grid items-start gap-5 lg:grid-cols-[300px_1fr]">
          <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:sticky lg:top-24 lg:mx-0 lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:overflow-y-auto lg:px-0 lg:pb-0" aria-label="Bo‘limlar">
            {groups.map((g) => {
              const on = g === cur;
              const nums = g.items.filter(({ i }) => i >= 0).map(({ i }) => i + 1);
              return (
                <button key={g.name} type="button" onClick={() => choose(g.name)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition lg:w-full ${on ? 'bg-ink text-white shadow-[0_14px_30px_-18px_rgba(27,36,64,.8)]' : 'bg-white text-ink ring-1 ring-line hover:ring-amber-300'}`}>
                  <span className="min-w-0 flex-1">
                    <span className="block max-w-[14rem] truncate text-base font-black lg:max-w-none lg:whitespace-normal lg:leading-snug">{g.custom ? '⭐ ' : ''}{g.name}</span>
                    <span className={`block text-xs font-bold ${on ? 'text-amber-300' : 'text-slate-500'}`}>{g.items.length} mavzu{nums.length > 1 && nums[nums.length - 1] - nums[0] + 1 === nums.length ? ` • ${nums[0]}–${nums[nums.length - 1]}` : ''}</span>
                  </span>
                  {on && <ChevronRight size={20} className="hidden shrink-0 text-amber-300 lg:block" />}
                </button>
              );
            })}
          </nav>
          <div>
            <h2 className="mb-3 text-xl font-black text-ink md:text-2xl">{cur?.name}</h2>
            <div key={cur?.name} className="dp-pop space-y-2.5">{(cur?.items || []).map(row)}</div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   O‘QITUVCHINING O‘Z SAVOLLARI
   ============================================================ */
const emptyQuiz = () => ({ q: '', options: ['', '', '', ''], answer: 0 });

function customSetToTopic(s, meId) {
  const d = s.data || {};
  const mine = s.ownerId === meId;
  const counts = [];
  if (d.quiz?.length) counts.push(`${d.quiz.length} test`);
  if (d.pairs?.length) counts.push(`${d.pairs.length} juftlik`);
  if (d.qa?.length) counts.push(`${d.qa.length} savol-javob`);
  if (d.sort?.items?.length) counts.push(`${d.sort.items.length} guruhlash`);
  return {
    id: `custom-${s.id}`, customId: s.id, custom: true, mine, shared: s.shared, ownerName: s.ownerName,
    title: s.title, short: counts.join(' • ') || 'Savollar to‘plami', source: null, lesson: [],
    pairs: d.pairs || [], quiz: d.quiz || [], qa: d.qa || [], sort: d.sort && d.sort.items?.length ? d.sort : null,
  };
}

function cleanSetData(st) {
  const quiz = st.quiz
    .map((x) => ({ q: x.q.trim(), options: x.options.map((o) => o.trim()), answer: x.answer }))
    .filter((x) => x.q && x.options[x.answer] && x.options.filter(Boolean).length >= 2)
    .map((x) => {
      const opts = x.options.map((o, i) => ({ o, i })).filter(({ o }) => o);
      return { q: x.q, options: opts.map(({ o }) => o), answer: opts.findIndex(({ i }) => i === x.answer) };
    });
  const pairs = st.pairs.map(([a, b]) => [a.trim(), b.trim()]).filter(([a, b]) => a && b);
  const qa = st.qa.map((x) => ({ q: x.q.trim(), a: x.a.trim() })).filter((x) => x.q && x.a);
  const cats = st.sort.categories.map((c) => c.trim());
  const items = st.sort.items.map((x) => ({ text: x.text.trim(), cat: x.cat })).filter((x) => x.text && cats[x.cat]);
  const sort = cats.filter(Boolean).length >= 2 && items.length >= 2 ? { categories: cats, items } : null;
  return { quiz, pairs, qa, sort };
}

function parseLines(text) {
  return text.split('\n').map((l) => l.trim()).filter(Boolean)
    .map((l) => l.split(/\s+[—–-]\s+|\s*[|;]\s*|\t/))
    .filter((p) => p.length >= 2 && p[0] && p[1])
    .map((p) => [p[0].trim(), p.slice(1).join(' — ').trim()]);
}

function EditorSection({ icon: I, title, hint, count, children, color = 'bg-blue-600' }) {
  return (
    <section className="rounded-3xl border-2 border-blue-100 bg-white p-5 md:p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color} text-white`}><I size={26} /></div>
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold text-blue-950">{title} <span className="text-lg font-semibold text-slate-400">({count})</span></h2>
          <p className="text-base text-slate-500">{hint}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

const edInputCls = 'w-full rounded-xl border-2 border-blue-100 bg-white px-3 py-2.5 text-lg outline-none focus:border-blue-500';

function CustomSetEditor({ initial, subject, grade, onSave, onCancel }) {
  const d = initial?.data || {};
  const [title, setTitle] = useState(initial?.title || '');
  const [shared, setShared] = useState(initial ? initial.shared : true);
  const [quiz, setQuiz] = useState(d.quiz?.length ? d.quiz.map((x) => ({ q: x.q, options: [...x.options, '', '', '', ''].slice(0, 4), answer: x.answer })) : [emptyQuiz()]);
  const [pairs, setPairs] = useState(d.pairs?.length ? d.pairs.map((p) => [...p]) : [['', ''], ['', ''], ['', '']]);
  const [qa, setQa] = useState(d.qa?.length ? d.qa.map((x) => ({ ...x })) : [{ q: '', a: '' }]);
  const [sort, setSort] = useState(d.sort?.categories ? { categories: [...d.sort.categories], items: d.sort.items.map((x) => ({ ...x })) } : { categories: ['', ''], items: [{ text: '', cat: 0 }, { text: '', cat: 1 }] });
  const [bulk, setBulk] = useState({ pairs: '', qa: '' });
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(false);

  const cleaned = cleanSetData({ quiz, pairs, qa, sort });
  const preview = { ...cleaned, sort: cleaned.sort };
  const available = GAMES.filter((g) => !g.disabled && gameAvailable(g.id, preview));

  const upd = (setter, i, fn) => setter((arr) => arr.map((x, k) => (k === i ? fn(x) : x)));
  const del = (setter, i) => setter((arr) => arr.filter((_, k) => k !== i));

  const save = async () => {
    if (!title.trim()) { setErr('To‘plam nomini yozing'); return; }
    if (!available.length) { setErr('Kamida bitta o‘yin ochilishi uchun savollar yetarli emas: masalan, 3 ta juftlik yoki 1 ta test savoli kiriting'); return; }
    setSaving(true);
    setErr('');
    const e = await onSave({ title: title.trim(), shared, data: cleaned });
    setSaving(false);
    if (e) setErr(e);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
      <PageTitle title={initial ? 'To‘plamni tahrirlash' : 'O‘z savollaringiz'} subtitle={`${subject?.name}, ${grade}-sinf`} onBack={onCancel} />

      <div className="space-y-5">
        <section className="rounded-3xl border-2 border-violet-200 bg-violet-50/50 p-5 md:p-6">
          <label className="text-lg font-bold text-violet-900">To‘plam nomi</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="masalan: Fe’l mavzusi bo‘yicha takrorlash" className={`${edInputCls} mt-2 text-xl`} />
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-lg text-violet-900">
            <input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} className="h-6 w-6 accent-violet-600" />
            Maktabimdagi boshqa o‘qituvchilar ham ko‘rsin va o‘ynasin
          </label>
        </section>

        <EditorSection icon={ListChecks} title="Test savollari" hint="To‘g‘ri javob oldidagi doirachani belgilang. Kamida 2 ta variant." count={cleaned.quiz.length} color="bg-sky-600">
          <div className="space-y-4">
            {quiz.map((x, i) => (
              <div key={i} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 text-xl font-extrabold text-slate-400">{i + 1}</span>
                  <input value={x.q} onChange={(e) => upd(setQuiz, i, (y) => ({ ...y, q: e.target.value }))} placeholder="Savol" className={edInputCls} />
                  <button onClick={() => del(setQuiz, i)} className="rounded-xl p-2 text-rose-600 hover:bg-rose-50" title="O‘chirish"><Trash2 size={22} /></button>
                </div>
                <div className="mt-3 grid gap-2 pl-10 md:grid-cols-2">
                  {x.options.map((o, k) => (
                    <label key={k} className={`flex items-center gap-2 rounded-xl border-2 px-2 ${x.answer === k ? 'border-emerald-400 bg-emerald-50' : 'border-transparent'}`}>
                      <input type="radio" name={`ans-${i}`} checked={x.answer === k} onChange={() => upd(setQuiz, i, (y) => ({ ...y, answer: k }))} className="h-5 w-5 accent-emerald-600" />
                      <input value={o} onChange={(e) => upd(setQuiz, i, (y) => ({ ...y, options: y.options.map((z, j) => (j === k ? e.target.value : z)) }))} placeholder={`${k + 1}-variant${k === x.answer ? ' (to‘g‘ri)' : ''}`} className="w-full bg-transparent py-2 text-lg outline-none" />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => setQuiz((a) => [...a, emptyQuiz()])} className="mt-4 inline-flex items-center gap-2 rounded-2xl border-2 border-sky-200 px-4 py-2.5 text-lg font-bold text-sky-800 hover:bg-sky-50"><Plus size={22} /> Savol qo‘shish</button>
        </EditorSection>

        <EditorSection icon={Shuffle} title="Juftliklar" hint="Atama va uning izohi. Moslashtirish, Xotira, Harflar, Rostmi? o‘yinlari uchun (kamida 3 ta)." count={cleaned.pairs.length}>
          <div className="space-y-2">
            {pairs.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-8 text-lg font-extrabold text-slate-400">{i + 1}</span>
                <input value={p[0]} onChange={(e) => upd(setPairs, i, (y) => [e.target.value, y[1]])} placeholder="Atama (masalan: kitob)" className={edInputCls} />
                <input value={p[1]} onChange={(e) => upd(setPairs, i, (y) => [y[0], e.target.value])} placeholder="Izoh / jufti" className={edInputCls} />
                <button onClick={() => del(setPairs, i)} className="rounded-xl p-2 text-rose-600 hover:bg-rose-50" title="O‘chirish"><Trash2 size={22} /></button>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button onClick={() => setPairs((a) => [...a, ['', '']])} className="inline-flex items-center gap-2 rounded-2xl border-2 border-blue-200 px-4 py-2.5 text-lg font-bold text-blue-800 hover:bg-blue-50"><Plus size={22} /> Juftlik qo‘shish</button>
          </div>
          <details className="mt-4 rounded-2xl bg-slate-50 p-4">
            <summary className="cursor-pointer text-lg font-bold text-blue-900">Tez kiritish: ro‘yxatni nusxalab qo‘ying</summary>
            <p className="mt-2 text-base text-slate-500">Har qatorda bitta juftlik: <b>atama — izoh</b> (tire, | yoki tab bilan ajrating).</p>
            <textarea value={bulk.pairs} onChange={(e) => setBulk((b) => ({ ...b, pairs: e.target.value }))} rows={5} className={`${edInputCls} mt-2 font-mono`} placeholder={'olma — meva\nsabzi — sabzavot'} />
            <button
              onClick={() => { const add = parseLines(bulk.pairs); if (add.length) { setPairs((a) => [...a.filter(([x, y]) => x.trim() || y.trim()), ...add]); setBulk((b) => ({ ...b, pairs: '' })); } }}
              className="mt-2 rounded-xl bg-blue-600 px-4 py-2 text-lg font-bold text-white hover:bg-blue-700"
            >
              Qo‘shish ({parseLines(bulk.pairs).length})
            </button>
          </details>
        </EditorSection>

        <EditorSection icon={MessageCircleQuestion} title="Savol-javob" hint="Og‘zaki savollar: javob ekranda keyin ochiladi. Portlash o‘yinida ham ishlatiladi." count={cleaned.qa.length} color="bg-amber-500">
          <div className="space-y-2">
            {qa.map((x, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-8 text-lg font-extrabold text-slate-400">{i + 1}</span>
                <input value={x.q} onChange={(e) => upd(setQa, i, (y) => ({ ...y, q: e.target.value }))} placeholder="Savol" className={edInputCls} />
                <input value={x.a} onChange={(e) => upd(setQa, i, (y) => ({ ...y, a: e.target.value }))} placeholder="Javob" className={edInputCls} />
                <button onClick={() => del(setQa, i)} className="rounded-xl p-2 text-rose-600 hover:bg-rose-50" title="O‘chirish"><Trash2 size={22} /></button>
              </div>
            ))}
          </div>
          <button onClick={() => setQa((a) => [...a, { q: '', a: '' }])} className="mt-4 inline-flex items-center gap-2 rounded-2xl border-2 border-amber-200 px-4 py-2.5 text-lg font-bold text-amber-800 hover:bg-amber-50"><Plus size={22} /> Savol qo‘shish</button>
          <details className="mt-4 rounded-2xl bg-slate-50 p-4">
            <summary className="cursor-pointer text-lg font-bold text-blue-900">Tez kiritish</summary>
            <p className="mt-2 text-base text-slate-500">Har qatorda: <b>savol — javob</b></p>
            <textarea value={bulk.qa} onChange={(e) => setBulk((b) => ({ ...b, qa: e.target.value }))} rows={4} className={`${edInputCls} mt-2 font-mono`} />
            <button
              onClick={() => { const add = parseLines(bulk.qa).map(([q, a]) => ({ q, a })); if (add.length) { setQa((arr) => [...arr.filter((x) => x.q.trim() || x.a.trim()), ...add]); setBulk((b) => ({ ...b, qa: '' })); } }}
              className="mt-2 rounded-xl bg-blue-600 px-4 py-2 text-lg font-bold text-white hover:bg-blue-700"
            >
              Qo‘shish ({parseLines(bulk.qa).length})
            </button>
          </details>
        </EditorSection>

        <EditorSection icon={Target} title="Guruhlash (Joyda o‘yini)" hint="2–3 ta guruh nomi va har bir so‘zning guruhi. Ixtiyoriy." count={cleaned.sort ? cleaned.sort.items.length : 0} color="bg-emerald-600">
          <div className="flex flex-wrap gap-2">
            {sort.categories.map((c, k) => (
              <input key={k} value={c} onChange={(e) => setSort((s) => ({ ...s, categories: s.categories.map((x, j) => (j === k ? e.target.value : x)) }))} placeholder={`${k + 1}-guruh nomi`} className={`${edInputCls} max-w-xs`} />
            ))}
            {sort.categories.length < 3 && (
              <button onClick={() => setSort((s) => ({ ...s, categories: [...s.categories, ''] }))} className="rounded-xl border-2 border-emerald-200 px-3 text-lg font-bold text-emerald-800 hover:bg-emerald-50">+ 3-guruh</button>
            )}
          </div>
          <div className="mt-4 space-y-2">
            {sort.items.map((x, i) => (
              <div key={i} className="flex items-center gap-2">
                <input value={x.text} onChange={(e) => setSort((s) => ({ ...s, items: s.items.map((y, j) => (j === i ? { ...y, text: e.target.value } : y)) }))} placeholder="So‘z yoki ibora" className={edInputCls} />
                <select value={x.cat} onChange={(e) => setSort((s) => ({ ...s, items: s.items.map((y, j) => (j === i ? { ...y, cat: Number(e.target.value) } : y)) }))} className="rounded-xl border-2 border-blue-100 bg-white px-3 py-2.5 text-lg">
                  {sort.categories.map((c, k) => <option key={k} value={k}>{c || `${k + 1}-guruh`}</option>)}
                </select>
                <button onClick={() => setSort((s) => ({ ...s, items: s.items.filter((_, j) => j !== i) }))} className="rounded-xl p-2 text-rose-600 hover:bg-rose-50" title="O‘chirish"><Trash2 size={22} /></button>
              </div>
            ))}
          </div>
          <button onClick={() => setSort((s) => ({ ...s, items: [...s.items, { text: '', cat: 0 }] }))} className="mt-4 inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-200 px-4 py-2.5 text-lg font-bold text-emerald-800 hover:bg-emerald-50"><Plus size={22} /> So‘z qo‘shish</button>
        </EditorSection>

        <section className="sticky bottom-3 z-10 rounded-3xl border-2 border-blue-200 bg-white/95 p-4 shadow-xl backdrop-blur">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex-1">
              <div className="text-base font-bold text-slate-500">Ochiladigan o‘yinlar: {available.length} ta</div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {available.length ? available.map((g) => <span key={g.id} className={`rounded-full ${g.color} px-2.5 py-0.5 text-sm font-bold text-white`}>{g.name}</span>) : <span className="text-base text-rose-600">Hali o‘yin ochilmadi</span>}
              </div>
            </div>
            <button onClick={onCancel} className="rounded-2xl border-2 border-blue-200 px-5 py-3 text-lg font-bold text-blue-900 hover:bg-blue-50">Bekor qilish</button>
            <PrimaryButton onClick={save} disabled={saving} icon={saving ? Loader2 : Save}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</PrimaryButton>
          </div>
          {err && <p className="mt-2 text-lg font-semibold text-rose-600">{err}</p>}
        </section>
      </div>
    </div>
  );
}

/* ============================================================
   NATIJALAR TARIXI VA REYTING
   ============================================================ */
const mapResultRow = (r) => ({
  id: r.id, classId: r.class_id, teacherId: r.teacher_id, teacherName: r.teacher_name, subject: r.subject, grade: r.grade,
  topicId: r.topic_id, topicTitle: r.topic_title, gameId: r.game_id, gameName: r.game_name,
  teams: r.teams || [], students: r.students || {}, playedAt: Date.parse(r.played_at) || 0,
});

function computeRating(results, roster) {
  const map = new Map();
  const get = (n) => { if (!map.has(n)) map.set(n, { name: n, team: 0, solo: 0, wins: 0, games: 0 }); return map.get(n); };
  roster.forEach((n) => get(n));
  results.forEach((r) => {
    const teams = r.teams || [];
    const max = Math.max(0, ...teams.map((t) => t.score || 0));
    const winners = teams.length > 1 && max > 0 && teams.filter((t) => t.score === max).length === 1 ? teams.filter((t) => t.score === max) : [];
    // 2026-12-14: jamoaviy o‘yinda ball faqat eng baland ball olgan jamoa(lar) a’zolariga yoziladi
    const gets = (t) => teams.length <= 1 || (max > 0 && (t.score || 0) === max);
    const seen = new Set();
    teams.forEach((t) => {
      (t.members || []).forEach((m) => {
        const s = get(m);
        if (gets(t)) s.team += t.score || 0;
        if (winners.includes(t)) s.wins += 1;
        seen.add(m);
      });
    });
    Object.entries(r.students || {}).forEach(([m, pts]) => { get(m).solo += pts; seen.add(m); });
    seen.forEach((m) => { get(m).games += 1; });
  });
  return [...map.values()].map((s) => ({ ...s, total: s.team + s.solo })).sort((a, b) => b.total - a.total || b.wins - a.wins || a.name.localeCompare(b.name));
}

const fmtDate = (ms) => {
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

const PERIODS = [['week', 'Bu hafta'], ['month', 'Bu oy'], ['all', 'Hammasi']];
const periodDays = (p) => {
  if (p === 'week') { const d = new Date(); const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((d.getDay() + 6) % 7)); return (Date.now() - x.getTime()) / 864e5; }
  if (p === 'month') { const d = new Date(); return (Date.now() - new Date(d.getFullYear(), d.getMonth(), 1).getTime()) / 864e5; }
  return null;
};
const teamPoints = (r) => (r.teams || []).reduce((a, t) => a + (Number(t.score) || 0), 0);
const MEDAL = ['border-2 border-line bg-amber-400 text-ink', 'border-2 border-line bg-slate-300 text-ink', 'border-2 border-line bg-[#E9A06B] text-ink'];

/* ---------- Shohsupa: yuqori 3 o‘rin ---------- */
const PODIUM = [
  { place: 1, block: 'bg-amber-400', avatar: 'bg-amber-300', h: 'h-44 md:h-56', title: 'Oltin', delay: 900, shadow: 'shadow-[0_18px_34px_-18px_rgba(27,36,64,.45)]' },
  { place: 2, block: 'bg-slate-300', avatar: 'bg-slate-200', h: 'h-32 md:h-44', title: 'Kumush', delay: 450, shadow: 'shadow-[0_18px_34px_-18px_rgba(27,36,64,.45)]' },
  { place: 3, block: 'bg-[#E9A06B]', avatar: 'bg-[#F6C9A6]', h: 'h-28 md:h-32', title: 'Bronza', delay: 0, shadow: 'shadow-[0_18px_34px_-18px_rgba(27,36,64,.45)]' },
];

function Podium({ items, unit = 'ball', title, icon: TitleIcon = Trophy }) {
  const top = items.slice(0, 3);
  if (!top.length) return null;
  // Ko‘rinish tartibi: 2 — 1 — 3
  const order = [1, 0, 2].filter((i) => top[i]);
  return (
    <section className="dp-sticker relative mb-8 overflow-hidden rounded-[2rem] bg-blue-800 px-4 pt-6 text-white md:px-10 md:pt-8">
      <div className="dp-girih pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-950/70 via-transparent to-firuza-700/30" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[38rem] max-w-full -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(255,212,92,.35),transparent_65%)]" />
      <Doodle kind="sparkle" size={38} color="#FFD45C" className="dp-float absolute left-[12%] top-10 hidden md:block" />
      <Doodle kind="burst" size={46} color="#6BDDD3" className="dp-float2 absolute right-[10%] top-8 hidden md:block" />
      <Doodle kind="sparkle" size={26} color="#FFFFFF" className="dp-float2 absolute right-[24%] top-28 hidden md:block" />
      {title && (
        <h3 className="relative flex items-center justify-center gap-2 text-center text-2xl md:text-3xl font-black">
          <TitleIcon size={30} className="text-amber-300" /> <span className="">{title}</span>
        </h3>
      )}
      <div className="relative mx-auto mt-4 grid max-w-4xl items-end gap-3 md:gap-5" style={{ gridTemplateColumns: `repeat(${order.length}, minmax(0, 1fr))` }}>
        {order.map((i) => {
          const it = top[i];
          const p = PODIUM[i];
          return (
            <div key={it.id} className="flex min-w-0 flex-col items-center">
              {/* Ishtirokchi */}
              <div className="dp-drop relative flex w-full flex-col items-center text-center" style={{ animationDelay: `${p.delay + 450}ms` }}>
                {i === 0 && <Crown size={46} className="dp-wiggle -mb-2 fill-amber-300 text-ink" strokeWidth={2} />}
                <div className={`relative flex items-center justify-center rounded-full border border-line ${p.avatar} font-black text-ink shadow-[0_14px_30px_-16px_rgba(27,36,64,.35)] ${i === 0 ? 'h-24 w-24 text-3xl md:h-28 md:w-28 md:text-4xl' : 'h-16 w-16 text-xl md:h-20 md:w-20 md:text-2xl'}`}>
                  {it.art ? <span className="absolute inset-x-[-18%] bottom-[-6%] top-[-30%] flex items-end justify-center">{it.art}</span> : (it.badge || initials(it.name))}
                  <span className={`absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border border-line ${p.block} text-base font-black text-ink`}>{p.place}</span>
                </div>
                <div className={`mt-3 line-clamp-2 w-full px-1 font-black leading-tight md:line-clamp-none md:truncate ${i === 0 ? 'text-2xl md:text-3xl text-amber-300' : 'text-lg md:text-2xl'}`} title={it.name}>{it.name}</div>
                {it.sub && <div className="hidden w-full truncate px-1 text-sm md:block md:text-base font-semibold text-blue-100">{it.sub}</div>}
                <div className={`mt-2 inline-flex items-baseline gap-1 rounded-lg border border-line bg-paper px-3 py-0.5 font-black text-ink ${i === 0 ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>
                  <span className="tabular-nums">{it.value}</span><span className="dp-hand text-lg md:text-xl text-slate-600">{unit}</span>
                </div>
              </div>
              {/* Pog‘ona */}
              <div
                className={`dp-rise relative mt-4 w-full overflow-hidden rounded-t-2xl border border-b-0 border-line ${p.block} ${p.h} ${i === 0 ? 'dp-shine' : ''}`}
                style={{ animationDelay: `${p.delay}ms` }}
              >
                <div className="dp-girih-ink pointer-events-none absolute inset-0 opacity-90" />
                <div className="absolute inset-x-0 top-0 h-3 border-b border-line/40 bg-white/40" />
                <div className="relative flex h-full flex-col items-center justify-center text-ink">
                  <span className={`font-black leading-none [text-shadow:3px_3px_0_rgba(255,255,255,.6)] ${i === 0 ? 'text-7xl md:text-8xl' : 'text-5xl md:text-6xl'}`}>{p.place}</span>
                  <span className="dp-hand text-xl md:text-2xl">{p.title}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="dp-atlas relative -mx-4 md:-mx-10" aria-hidden="true" />
    </section>
  );
}

function RankBadge({ k, active = true }) {
  return (
    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-black ${k < 3 && active ? MEDAL[k] : 'border border-line/20 bg-paper text-slate-500'}`}>{k + 1}</span>
  );
}

function EmptyBox({ text }) {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center">
      <Trophy size={56} className="mx-auto text-amber-400" />
      <p className="mt-3 text-xl text-slate-500">{text}</p>
    </div>
  );
}

function Loading() {
  return <div className="flex items-center justify-center gap-3 py-16 text-xl text-blue-900"><GirihLoader size={36} /> Yuklanmoqda...</div>;
}

function useAsync(fn, deps) {
  const [state, setState] = useState({ data: null, err: '' });
  useEffect(() => {
    let alive = true;
    setState({ data: null, err: '' });
    fn().then((data) => alive && setState({ data, err: '' })).catch((e) => alive && setState({ data: null, err: errText(e) }));
    return () => { alive = false; };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return state;
}

/* ---- 1) Sinf reytingi ---- */
function ClassRatingPanel({ cls, period, loadResults }) {
  const [tab, setTab] = useState('rating');
  const { data: results, err } = useAsync(() => loadResults(cls.id), [cls.id]);
  const since = periodDays(period) ? Date.now() - periodDays(period) * 864e5 : 0;
  const list = (results || []).filter((r) => r.playedAt >= since);
  const rating = computeRating(list, cls.students || []);
  const totalPts = list.reduce((s, r) => s + teamPoints(r), 0);

  if (err) return <div className="rounded-2xl bg-rose-50 p-4 text-lg font-semibold text-rose-700">Natijalarni yuklab bo‘lmadi: {err}</div>;
  if (!results) return <Loading />;
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={Trophy} label="O‘ynalgan o‘yinlar" value={list.length} />
        <StatCard icon={Star} label="Jami to‘plangan ball" value={totalPts} />
        <StatCard icon={Users} label="Sinfdagi o‘quvchilar" value={(cls.students || []).length} />
      </div>
      <div className="mb-6 inline-flex gap-2">
        {[['rating', 'O‘quvchilar reytingi', Medal], ['history', 'O‘yinlar tarixi', History]].map(([id, label, I]) => (
          <button key={id} onClick={() => setTab(id)} className={`dp-btn inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-lg font-black ${tab === id ? 'bg-amber-400 text-ink' : 'bg-white text-ink hover:bg-amber-50'}`}>
            <I size={22} /> {label}
          </button>
        ))}
      </div>

      {tab === 'rating' && (list.length === 0 ? (
        <EmptyBox text="Hali natija yo‘q. O‘yin oxirigacha o‘ynalganda natijalar shu yerda avtomatik saqlanadi." />
      ) : (
        <>
        <Podium title={`${classLabel(cls)} sinf yulduzlari`} items={rating.filter((x) => x.total > 0).map((x) => ({ id: x.name, name: x.name, sub: `${x.wins} g‘alaba • ${x.games} o‘yin`, value: x.total }))} />
        <div className="dp-sticker-soft overflow-hidden rounded-3xl bg-white">
          {rating.every((x) => x.total === 0) && (
            <div className="flex items-start gap-3 border-b border-amber-100 bg-amber-50 px-4 py-3 text-lg text-amber-900">
              <Lightbulb size={22} className="mt-1 shrink-0" />
              O‘yinlar saqlangan, lekin ballar hali o‘quvchilarga bog‘lanmagan. O‘yin oldidan «Ro‘yxat» orqali jamoalarga avtomatik bo‘ling yoki o‘yin paytida «O‘quvchi tanlash» tugmasidan foydalaning.
            </div>
          )}
          <div className="grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-2 border-b border-line bg-amber-100 px-4 py-3 text-sm font-black uppercase tracking-wide text-ink md:grid-cols-[4rem_1fr_repeat(4,7rem)] md:text-base">
            <span>#</span><span>O‘quvchi</span><span className="text-right">Ball</span><span className="hidden text-right md:block">Jamoa</span><span className="hidden text-right md:block">Shaxsiy</span><span className="hidden text-right md:block">G‘alaba</span>
          </div>
          {rating.map((s, k) => (
            <div key={s.name} className={`grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-2 border-t border-dashed border-line/15 px-4 py-3 md:grid-cols-[4rem_1fr_repeat(4,7rem)] ${k < 3 && s.total > 0 ? 'bg-amber-50' : k % 2 ? 'bg-paper/60' : ''}`}>
              <RankBadge k={k} active={s.total > 0} />
              <span className="min-w-0"><span className="block truncate text-xl font-bold text-ink">{s.name}</span><ScoreBar value={s.total} max={rating[0]?.total || 0} tone="from-firuza-300 to-blue-500" /></span>
              <span className="text-right text-2xl font-black text-blue-700 tabular-nums">{s.total}</span>
              <span className="hidden text-right text-lg text-slate-600 tabular-nums md:block">{s.team}</span>
              <span className="hidden text-right text-lg text-slate-600 tabular-nums md:block">{s.solo}</span>
              <span className="hidden text-right text-lg text-slate-600 tabular-nums md:block">{s.wins}</span>
            </div>
          ))}
          <p className="border-t border-blue-50 px-4 py-3 text-base text-slate-500">
            <b>Jamoa</b> — o‘quvchi a’zo bo‘lgan jamoaning bali; <b>Shaxsiy</b> — «O‘quvchi tanlash» orqali chiqib, o‘zi topgan ball.
          </p>
        </div>
        </>
      ))}

      {tab === 'history' && (list.length === 0 ? (
        <EmptyBox text="Bu davrda o‘yin o‘ynalmagan" />
      ) : (
        <div className="space-y-3">
          {list.map((r) => {
            const sorted = [...(r.teams || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
            const top = sorted[0];
            const tie = sorted.length > 1 && sorted[1].score === top?.score;
            return (
              <div key={r.id} className="dp-sticker-soft rounded-3xl bg-white p-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-base font-bold text-blue-800"><CalendarDays size={16} /> {fmtDate(r.playedAt)}</span>
                  <span className="text-xl font-black text-ink">{r.gameName}</span>
                  <span className="text-lg text-slate-500">• {r.topicTitle}</span>
                  <span className="ml-auto text-base text-slate-400">{r.teacherName}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {sorted.map((t, k) => (
                    <span key={k} className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-lg font-bold ${k === 0 && !tie && sorted.length > 1 ? 'border border-line bg-amber-300 text-ink' : 'bg-slate-100 text-slate-700'}`}>
                      {k === 0 && !tie && sorted.length > 1 && <Crown size={18} />} {t.name}: <span className="tabular-nums">{t.score}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}

/* ---- 2) Maktab reytingi ---- */
function SchoolRatingPanel({ school, schoolClasses, period, loadSchoolResults }) {
  const ids = schoolClasses.map((c) => c.id).sort().join(',');
  const { data: results, err } = useAsync(() => loadSchoolResults(schoolClasses.map((c) => c.id), periodDays(period)), [ids, period]);
  const byClass = useMemo(() => {
    const map = new Map(schoolClasses.map((c) => [c.id, { cls: c, games: 0, points: 0, list: [] }]));
    (results || []).forEach((r) => {
      const e = map.get(r.classId);
      if (!e) return;
      e.games += 1;
      e.points += teamPoints(r);
      e.list.push(r);
    });
    return [...map.values()].sort((a, b) => b.points - a.points || b.games - a.games);
  }, [results, schoolClasses]);
  const topStudents = useMemo(() => byClass
    .flatMap((e) => computeRating(e.list, []).map((s) => ({ ...s, label: classLabel(e.cls) })))
    .filter((s) => s.total > 0)
    .sort((a, b) => b.total - a.total || b.wins - a.wins)
    .slice(0, 20), [byClass]);
  const totalGames = byClass.reduce((a, e) => a + e.games, 0);
  const totalPts = byClass.reduce((a, e) => a + e.points, 0);

  if (err) return <div className="rounded-2xl bg-rose-50 p-4 text-lg font-semibold text-rose-700">Natijalarni yuklab bo‘lmadi: {err}</div>;
  if (!results) return <Loading />;
  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard icon={School} label={`${school} sinflari`} value={schoolClasses.length} />
        <StatCard icon={Trophy} label="O‘ynalgan o‘yinlar" value={totalGames} />
        <StatCard icon={Star} label="Jami to‘plangan ball" value={totalPts} />
      </div>
      {totalGames === 0 ? <EmptyBox text="Maktabda bu davrda hali o‘yin o‘ynalmagan" /> : (
        <>
        <Podium title="Maktabning eng kuchli sinflari" icon={School} items={byClass.filter((e) => e.points > 0).map((e) => ({ id: e.cls.id, name: `${classLabel(e.cls)} sinf`, badge: classLabel(e.cls), art: (() => { const mm = mascotOf(e.cls.id); return <MascotArt stage={Math.max(2, mascotStage(mm.xp))} color={mm.color} kind={mm.kind} wear={mascotWorn(mm)} mood="happy" size={null} className="h-full" />; })(), sub: `${e.games} o‘yin • ${e.cls.students.length} o‘quvchi`, value: e.points }))} />
        {topStudents.length > 0 && <Podium title="Maktab yulduzlari" icon={Medal} items={topStudents.map((s) => ({ id: `${s.label}-${s.name}`, name: s.name, sub: `${s.label} sinf`, value: s.total }))} />}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="dp-sticker-soft overflow-hidden rounded-3xl bg-white">
            <h3 className="flex items-center gap-2 border-b border-line bg-amber-100 px-5 py-3 text-xl font-black text-ink"><School size={22} /> Sinflar reytingi</h3>
            {byClass.map((e, k) => { const mm = mascotOf(e.cls.id); return (
              <div key={e.cls.id} className={`flex items-center gap-3 border-t border-dashed border-line/15 px-5 py-3 ${k < 3 && e.points > 0 ? 'bg-amber-50' : ''}`}>
                <RankBadge k={k} active={e.points > 0} />
                <MascotArt stage={mascotStage(mm.xp)} color={mm.color} kind={mm.kind} wear={mascotWorn(mm)} size={44} />
                <span className="min-w-0 flex-1"><span className="block text-xl font-black text-ink">{classLabel(e.cls)} <span className="text-base font-semibold text-slate-400">• {e.cls.students.length} o‘quvchi</span></span><ScoreBar value={e.points} max={byClass[0]?.points || 0} /></span>
                <span className="text-base text-slate-500">{e.games} o‘yin</span>
                <span className="w-20 text-right text-2xl font-black text-blue-700 tabular-nums">{e.points}</span>
              </div>
            ); })}
          </div>
          <div className="dp-sticker-soft overflow-hidden rounded-3xl bg-white">
            <h3 className="flex items-center gap-2 border-b border-line bg-firuza-100 px-5 py-3 text-xl font-black text-ink"><Medal size={22} /> Maktabning eng faol o‘quvchilari</h3>
            {topStudents.length === 0 ? (
              <p className="px-5 py-6 text-lg text-slate-500">Ballar hali o‘quvchilarga bog‘lanmagan. Jamoalarga bo‘lib yoki «O‘quvchi tanlash» bilan o‘ynang.</p>
            ) : topStudents.map((s, k) => (
              <div key={`${s.label}-${s.name}`} className={`flex items-center gap-3 border-t border-dashed border-line/15 px-5 py-3 ${k < 3 ? 'bg-amber-50' : ''}`}>
                <RankBadge k={k} />
                <span className="min-w-0 flex-1 truncate text-xl font-bold text-ink">{s.name}</span>
                <span className="rounded-md border border-line/70 bg-firuza-50 px-2 py-0.5 text-base font-extrabold text-ink">{s.label}</span>
                <span className="w-16 text-right text-2xl font-black text-blue-700 tabular-nums">{s.total}</span>
              </div>
            ))}
          </div>
        </div>
        </>
      )}
    </>
  );
}

/* ---- 3) Maktablararo reyting ---- */
function GlobalRatingPanel({ mySchool, period, loadGlobal }) {
  const [sortBy, setSortBy] = useState('points');
  const { data, err } = useAsync(() => loadGlobal(periodDays(period)), [period]);
  if (err) return <div className="rounded-2xl bg-rose-50 p-4 text-lg font-semibold text-rose-700">Reytingni yuklab bo‘lmadi: {err}</div>;
  if (!data) return <Loading />;
  const schools = [...data.schools].map((s) => ({ ...s, avg: s.games ? Math.round(s.points / s.games) : 0 }))
    .sort((a, b) => (sortBy === 'avg' ? b.avg - a.avg : b.points - a.points) || b.games - a.games);
  const mine = normSchool(mySchool || '');
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <p className="flex-1 text-lg text-slate-500">Barcha maktablar bo‘yicha jamlangan natijalar. O‘quvchilarning ismlari bu yerda ko‘rsatilmaydi.</p>
        <div className="inline-flex rounded-2xl border border-line bg-white p-1">
          {[['points', 'Jami ball'], ['avg', 'O‘rtacha ball']].map(([id, label]) => (
            <button key={id} onClick={() => setSortBy(id)} className={`rounded-xl px-4 py-2 text-base font-black ${sortBy === id ? 'bg-firuza-500 text-white' : 'text-ink hover:bg-firuza-50'}`}>{label}</button>
          ))}
        </div>
      </div>
      {schools.length === 0 ? <EmptyBox text="Bu davrda hali hech qaysi maktabda o‘yin o‘ynalmagan" /> : (
        <>
        <Podium title="Eng faol maktablar" icon={Building2} unit={sortBy === 'avg' ? 'o‘rtacha' : 'ball'} items={schools.filter((s) => (sortBy === 'avg' ? s.avg : s.points) > 0).map((s) => ({ id: s.school, name: s.school, badge: (s.school.match(/\d+/) || [initials(s.school)])[0], sub: `${s.games} o‘yin • ${s.classes} sinf${normSchool(s.school) === mine ? ' • sizning maktab' : ''}`, value: sortBy === 'avg' ? s.avg : s.points }))} />
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="dp-sticker-soft overflow-hidden rounded-3xl bg-white">
            <h3 className="flex items-center gap-2 border-b border-line bg-amber-100 px-5 py-3 text-xl font-black text-ink"><Building2 size={22} /> Maktablar reytingi</h3>
            {schools.map((s, k) => {
              const isMine = normSchool(s.school) === mine;
              return (
                <div key={s.school} className={`flex items-center gap-3 border-t border-dashed border-line/15 px-5 py-3 ${isMine ? 'bg-firuza-50 ring-2 ring-inset ring-firuza-500' : k < 3 ? 'bg-amber-50' : ''}`}>
                  <RankBadge k={k} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xl font-black text-ink">{s.school}{isMine && <span className="ml-2 rounded-md border border-line bg-firuza-500 px-2 py-0.5 text-sm text-white">Sizning maktab</span>}</div>
                    <div className="text-base text-slate-500">{s.games} o‘yin • {s.classes} sinf • {s.teachers} o‘qituvchi • o‘rtacha {s.avg}</div>
                    <ScoreBar value={sortBy === 'avg' ? s.avg : s.points} max={sortBy === 'avg' ? schools[0]?.avg : schools[0]?.points} />
                  </div>
                  <span className="text-2xl font-black text-blue-700 tabular-nums">{sortBy === 'avg' ? s.avg : s.points}</span>
                </div>
              );
            })}
          </div>
          <div className="dp-sticker-soft overflow-hidden rounded-3xl bg-white">
            <h3 className="flex items-center gap-2 border-b border-line bg-firuza-100 px-5 py-3 text-xl font-black text-ink"><School size={22} /> Eng faol sinflar</h3>
            {data.classes.slice(0, 20).map((c, k) => (
              <div key={`${c.school}-${c.grade}-${c.letter}`} className={`flex items-center gap-3 border-t border-dashed border-line/15 px-5 py-3 ${k < 3 ? 'bg-amber-50' : ''}`}>
                <RankBadge k={k} />
                <div className="min-w-0 flex-1">
                  <div className="text-xl font-black text-ink">{c.grade}-{c.letter}</div>
                  <div className="truncate text-base text-slate-500">{c.school} • {c.games} o‘yin</div>
                  <ScoreBar value={c.points} max={data.classes[0]?.points || 0} tone="from-firuza-300 to-blue-500" />
                </div>
                <span className="text-2xl font-black text-blue-700 tabular-nums">{c.points}</span>
              </div>
            ))}
          </div>
        </div>
        </>
      )}
    </>
  );
}

function ScoreBar({ value, max, tone = 'from-amber-300 to-amber-500' }) {
  const pct = max > 0 ? Math.max(3, (value / max) * 100) : 0;
  return <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-ganch"><span className={`block h-full rounded-full bg-gradient-to-r ${tone} transition-[width] duration-700`} style={{ width: `${pct}%` }} /></span>;
}

function RatingScreen({ cls, school, schoolClasses, initialScope, loadResults, loadSchoolResults, loadGlobal, onBack, onCeremony }) {
  const scopes = [
    cls && ['class', `${classLabel(cls)} sinf`, Users],
    school && ['school', 'Butun maktab', School],
    ['global', 'Maktablararo', Building2],
  ].filter(Boolean);
  const [scope, setScope] = useState(initialScope && scopes.some((s) => s[0] === initialScope) ? initialScope : scopes[0][0]);
  const [period, setPeriod] = useState('all');
  const sub = scope === 'global' ? 'Barcha maktablar • o‘quvchi ismlari ko‘rsatilmaydi' : scope === 'school' ? `${school} • faqat sizning maktabingiz ko‘radi` : `${school || ''} • ${classLabel(cls)} sinf`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <div className="dp-banner relative mb-6 rounded-[2rem] pb-2">
        <div className="dp-girih pointer-events-none absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute -right-44 -top-24 hidden h-[380px] w-[480px] opacity-45 lg:block"><Hero3D variant="rating" className="h-full w-full" /></div>
        <div className="relative p-5 md:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={onBack} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-lg font-black ring-1 ring-white/20 hover:bg-white/20"><ArrowLeft size={20} /> Orqaga</button>
            <div className="min-w-0 flex-1">
              <h1 className="flex items-center gap-2 text-3xl font-black md:text-4xl"><Trophy size={32} className="text-amber-300" /> <ShinyText>Natijalar va reyting</ShinyText></h1>
              <p className="text-base font-semibold text-blue-100">{sub}</p>
            </div>
            {scope !== 'global' && school && onCeremony && (
              <button onClick={() => onCeremony(period === 'month' ? 'month' : 'week')} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-lg font-black text-ink hover:bg-amber-300"><Projector size={22} /> Yulduzlarni e’lon qilish</button>
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/15">
              {scopes.map(([id, label, I]) => (
                <button key={id} onClick={() => setScope(id)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-lg font-black transition ${scope === id ? 'bg-white text-ink' : 'text-white hover:bg-white/10'}`}>
                  <I size={20} /> {label}
                </button>
              ))}
            </div>
            <div className="ml-auto inline-flex rounded-2xl bg-white/10 p-1.5 ring-1 ring-white/15">
              {PERIODS.map(([id, label]) => (
                <button key={id} onClick={() => setPeriod(id)} className={`rounded-xl px-4 py-2.5 text-base font-black transition ${period === id ? 'bg-amber-400 text-ink' : 'text-white hover:bg-white/10'}`}>{label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div key={scope + period} className="dp-pop">
        {scope === 'class' && cls && <ClassRatingPanel cls={cls} period={period} loadResults={loadResults} />}
        {scope === 'school' && <SchoolRatingPanel school={school} schoolClasses={schoolClasses} period={period} loadSchoolResults={loadSchoolResults} />}
        {scope === 'global' && <GlobalRatingPanel mySchool={school} period={period} loadGlobal={loadGlobal} />}
      </div>
    </div>
  );
}

function AdminRatingTab({ loadGlobal }) {
  const [period, setPeriod] = useState('all');
  return (
    <div>
      <div className="mb-5 inline-flex rounded-2xl border border-line bg-white p-1">
        {PERIODS.map(([id, label]) => (
          <button key={id} onClick={() => setPeriod(id)} className={`rounded-xl px-4 py-2 text-base font-black ${period === id ? 'bg-amber-400 text-ink' : 'text-ink/70 hover:bg-amber-50'}`}>{label}</button>
        ))}
      </div>
      <GlobalRatingPanel mySchool="" period={period} loadGlobal={loadGlobal} />
    </div>
  );
}

/* ---------- Slayd uchun qo‘shimcha kreativ elementlar ---------- */
const X_TONES = [
  { bg: 'bg-amber-50', ring: 'ring-amber-200', text: 'text-amber-900', chip: 'bg-amber-500' },
  { bg: 'bg-rose-50', ring: 'ring-rose-200', text: 'text-rose-900', chip: 'bg-rose-500' },
  { bg: 'bg-emerald-50', ring: 'ring-emerald-200', text: 'text-emerald-900', chip: 'bg-emerald-500' },
  { bg: 'bg-sky-50', ring: 'ring-sky-200', text: 'text-sky-900', chip: 'bg-sky-500' },
  { bg: 'bg-violet-50', ring: 'ring-violet-200', text: 'text-violet-900', chip: 'bg-violet-500' },
  { bg: 'bg-orange-50', ring: 'ring-orange-200', text: 'text-orange-900', chip: 'bg-orange-500' },
];

function XReveal({ q, a, k }) {
  const [open, setOpen] = useState(false);
  const tone = X_TONES[k % X_TONES.length];
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className={`group relative min-h-[150px] w-full rounded-3xl p-5 text-left ring-2 transition active:scale-[.98] ${open ? `${tone.bg} ${tone.ring}` : 'bg-slate-900 ring-slate-900 hover:-translate-y-0.5 hover:shadow-xl'}`}
    >
      <span className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide ${open ? 'bg-white text-slate-500' : 'bg-white/15 text-white/80'}`}>
        {open ? 'Javob' : 'Bosing'}
      </span>
      <span className={`block pr-16 text-xl md:text-2xl font-extrabold leading-snug ${open ? 'text-slate-500 text-lg md:text-xl' : 'text-white'}`}>{q}</span>
      {open && <span className={`mt-3 block text-xl md:text-2xl font-bold leading-relaxed ${tone.text}`}>{a}</span>}
      {!open && <span className="mt-4 inline-flex items-center gap-2 text-base font-bold text-amber-300"><Sparkles size={18} /> javobni ochish</span>}
    </button>
  );
}

function XVote({ vs }) {
  const [votes, setVotes] = useState([0, 0]);
  const total = votes[0] + votes[1];
  const side = (k, d) => (
    <div className={`flex flex-col rounded-3xl p-5 ring-2 ${k === 0 ? 'bg-sky-50 ring-sky-200' : 'bg-rose-50 ring-rose-200'}`}>
      <div className={`text-2xl font-black ${k === 0 ? 'text-sky-900' : 'text-rose-900'}`}>{d.t}</div>
      <ul className="mt-3 flex-1 space-y-2">
        {(d.pts || []).map((p) => (
          <li key={p} className="flex gap-2 text-lg md:text-xl leading-relaxed text-slate-700"><span className={k === 0 ? 'text-sky-500' : 'text-rose-500'}>●</span>{p}</li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3">
        <button onClick={() => setVotes((v) => v.map((x, j) => (j === k ? x + 1 : x)))} className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-lg font-extrabold text-white shadow active:scale-95 ${k === 0 ? 'bg-sky-600 hover:bg-sky-700' : 'bg-rose-600 hover:bg-rose-700'}`}>
          <ThumbsUp size={22} /> Qo‘l ko‘tardi
        </button>
        <span className={`text-4xl font-black tabular-nums ${k === 0 ? 'text-sky-700' : 'text-rose-700'}`}>{votes[k]}</span>
      </div>
    </div>
  );
  return (
    <div className="mt-6">
      {vs.q && <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1.5 text-base font-extrabold text-white"><Scale size={18} /> {vs.q}</div>}
      <div className="grid gap-4 md:grid-cols-2">{side(0, vs.a)}{side(1, vs.b)}</div>
      {total > 0 && (
        <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-slate-100">
          <div className="bg-sky-500 transition-all" style={{ width: `${(votes[0] / total) * 100}%` }} />
          <div className="bg-rose-500 transition-all" style={{ width: `${(votes[1] / total) * 100}%` }} />
        </div>
      )}
    </div>
  );
}

function XMission({ m }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    if (left === null || left <= 0) return undefined;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const mm = left === null ? null : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  return (
    <div className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-900 p-6 text-white shadow-xl">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1 text-base font-black text-amber-950"><Target size={18} /> {m.t || 'Topshiriq'}</span>
        {m.who && <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-white/80">{m.who}</span>}
      </div>
      <p className="mt-3 text-xl md:text-2xl font-semibold leading-relaxed">{m.d}</p>
      {m.sec && (
        <div className="mt-4 flex items-center gap-4">
          <button onClick={() => setLeft(m.sec)} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-lg font-extrabold text-indigo-900 active:scale-95"><Timer size={22} /> {left === null ? `${Math.round(m.sec / 60 * 10) / 10} daqiqa — boshlash` : 'Qayta boshlash'}</button>
          {mm && <span className={`text-4xl font-black tabular-nums ${left === 0 ? 'text-rose-300' : 'text-amber-300'}`}>{left === 0 ? 'Vaqt tugadi!' : mm}</span>}
        </div>
      )}
    </div>
  );
}

function fmtTime(t) {
  if (!Number.isFinite(t) || t < 0) return '0:00';
  const m = Math.floor(t / 60);
  return `${m}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
}

const AUDIO_SPEEDS = [0.75, 1, 1.25];

function XAudio({ a }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [state, setState] = useState('idle'); // idle | loading | ready | error

  useEffect(() => () => { if (ref.current) ref.current.pause(); }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      setState((st) => (st === 'ready' ? st : 'loading'));
      el.play().catch(() => setState('error'));
    } else {
      el.pause();
    }
  };
  const jump = (d) => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min((el.duration || 0), el.currentTime + d));
  };
  const nextSpeed = () => {
    const ns = AUDIO_SPEEDS[(AUDIO_SPEEDS.indexOf(speed) + 1) % AUDIO_SPEEDS.length];
    setSpeed(ns);
    if (ref.current) ref.current.playbackRate = ns;
  };
  const pct = dur ? Math.min(100, (cur / dur) * 100) : 0;

  return (
    <div className="dp-sticker relative mt-6 overflow-hidden rounded-[2rem] bg-ink p-5 text-white md:p-6">
      <div className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-firuza-500/30 blur-3xl" />
      <div className="relative">
      <audio
        ref={ref}
        src={a.src}
        preload="metadata"
        onLoadedMetadata={(e) => { setDur(e.currentTarget.duration); e.currentTarget.playbackRate = speed; }}
        onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)}
        onPlaying={() => { setPlaying(true); setState('ready'); }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onWaiting={() => setState('loading')}
        onError={() => { setPlaying(false); setState('error'); }}
      />
      <div className="flex items-center gap-2 text-sm md:text-base font-extrabold uppercase tracking-wide text-amber-300">
        <Headphones size={20} /> {a.label || 'Audiomatn'}{a.page ? ` • ${a.page}-bet` : ''}
        {playing && (
          <span className="ml-1 flex h-4 items-end gap-0.5" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => <span key={i} className="dp-eq w-1 rounded-full bg-firuza-400" style={{ animationDelay: `${i * 120}ms` }} />)}
          </span>
        )}
      </div>
      {a.title && <div className="mt-1 text-xl md:text-2xl font-black leading-snug">{a.title}</div>}

      <div className="mt-4 flex flex-wrap items-center gap-3 md:gap-4">
        <button
          onClick={toggle}
          aria-label={playing ? 'To‘xtatish' : 'Tinglash'}
          className="dp-btn flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-amber-400 text-ink shadow-[0_16px_34px_-14px_rgba(220,174,74,.9)] transition hover:bg-amber-300 active:scale-95"
        >
          {state === 'loading' && !playing ? <GirihLoader size={38} /> : playing ? <Pause size={40} fill="currentColor" /> : <Play size={40} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={() => jump(-10)} className="inline-flex items-center gap-1 rounded-2xl bg-white/10 px-4 py-3 text-lg font-extrabold ring-1 ring-white/15 hover:bg-white/20 active:scale-95">
          <RotateCcw size={22} /> 10 s
        </button>
        <button onClick={nextSpeed} className="rounded-2xl bg-white/10 px-4 py-3 text-lg font-extrabold tabular-nums ring-1 ring-white/15 hover:bg-white/20 active:scale-95">
          {speed}×
        </button>
        <div className="min-w-[12rem] flex-1">
          <input
            type="range"
            min={0}
            max={dur || 0}
            step={0.1}
            value={Math.min(cur, dur || 0)}
            onChange={(e) => { if (ref.current) ref.current.currentTime = Number(e.target.value); }}
            className="dp-range h-3 w-full cursor-pointer accent-amber-400"
            style={{ background: `linear-gradient(to right, #DCAE4A ${pct}%, rgba(255,255,255,.18) ${pct}%)`, borderRadius: 999, appearance: 'none' }}
            aria-label="Audio vaqt chizig‘i"
          />
          <div className="mt-1 flex justify-between text-base font-bold tabular-nums text-blue-100">
            <span>{fmtTime(cur)}</span><span>{fmtTime(dur)}</span>
          </div>
        </div>
      </div>

      {state === 'error' && (
        <div className="mt-4 rounded-2xl bg-anor-500/20 p-4 text-lg font-semibold ring-1 ring-anor-500/30">
          Audio ochilmadi. Internetni tekshiring
          {a.href && <> yoki <a href={a.href} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4">{a.hrefText || 'RTM sahifasida oching'}</a></>}.
        </div>
      )}
      {a.credit && <div className="mt-3 text-sm font-semibold text-blue-200/80">Manba: {a.credit}</div>}
      </div>
    </div>
  );
}

const cfThumb = (id, t = 20) => `https://videodelivery.net/${id}/thumbnails/thumbnail.jpg?time=${t}s&height=540`;
const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const vThumb = (v) => (v.yt ? ytThumb(v.yt) : cfThumb(v.cf, v.thumb ?? 20));

function fmtDur(sec) {
  if (!sec) return '';
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = Math.floor(sec % 60);
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s2).padStart(2, '0')}` : `${m}:${String(s2).padStart(2, '0')}`;
}

/** Sayt ichida ochiladigan video (Cloudflare Stream pleyeri). Fayl nusxalanmaydi — RTM oqimidan ijro. */
function XVideoEmbed({ v }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const full = () => {
    const el = boxRef.current;
    if (el && el.requestFullscreen) el.requestFullscreen().catch(() => {});
  };
  return (
    <div className="dp-sticker relative mt-6 overflow-hidden rounded-[2rem] bg-ink p-4 text-white md:p-5">
      <div className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
          <span className="text-sm md:text-base font-extrabold uppercase tracking-wide text-amber-300">{v.label || 'Darslik videosi'}{v.page ? ` • ${v.page}-bet` : ''}{v.dur ? ` • ${fmtDur(v.dur)}` : ''}</span>
          {v.title && <span className="w-full text-xl md:text-2xl font-black leading-snug">{v.title}</span>}
        </div>
        <div ref={boxRef} className="relative aspect-video w-full overflow-hidden rounded-3xl bg-black ring-1 ring-white/10">
          {open ? (
            <iframe
              src={v.yt ? `https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0${v.start ? `&start=${v.start}` : ''}` : `https://iframe.videodelivery.net/${v.cf}?autoplay=true&preload=auto&poster=${encodeURIComponent(cfThumb(v.cf, v.thumb ?? 20))}`}
              title={v.title || 'Video'}
              className="absolute inset-0 h-full w-full border-0"
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setOpen(true)} className="group absolute inset-0 block h-full w-full" aria-label="Videoni ko‘rish">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={vThumb(v)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
              <span className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-anor-500 text-white shadow-[0_18px_40px_-12px_rgba(226,70,63,.95)] transition group-hover:scale-110">
                <Play size={46} fill="currentColor" className="ml-1.5" />
              </span>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-5 py-2 text-lg font-extrabold">Videoni ko‘rish</span>
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3 px-1">
          {open && (
            <button type="button" onClick={full} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-base font-extrabold ring-1 ring-white/15 hover:bg-white/20">
              <Maximize size={20} /> To‘liq ekran
            </button>
          )}
          {open && (
            <button type="button" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-base font-extrabold ring-1 ring-white/15 hover:bg-white/20">
              <X size={20} /> Yopish
            </button>
          )}
          {v.href && (
            <a href={v.href} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-blue-200 underline-offset-4 hover:text-white hover:underline">
              {v.hrefText || 'Ochilmasa: RTM sahifasida'} <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function XVideoLink({ v }) {
  if (v.cf || v.yt) return <XVideoEmbed v={v} />;
  return (
    <a
      href={v.href}
      target="_blank"
      rel="noopener noreferrer"
      className="dp-sticker dp-sticker-hover group relative mt-6 flex items-center gap-4 overflow-hidden rounded-[2rem] bg-ink p-5 text-white md:p-6"
    >
      <span className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
      <span className="pointer-events-none absolute -left-12 -bottom-16 h-48 w-48 rounded-full bg-anor-500/30 blur-3xl" />
      <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-anor-500 text-white shadow-[0_14px_30px_-12px_rgba(226,70,63,.9)] transition group-hover:scale-110"><Play size={30} fill="currentColor" className="ml-1" /></span>
      <span className="relative flex-1">
        <span className="block text-sm md:text-base font-extrabold uppercase tracking-wide text-amber-300">{v.label || 'Darslik videosi'}{v.page ? ` • ${v.page}-bet` : ''}</span>
        <span className="block text-xl md:text-2xl font-black leading-snug">{v.title || 'Videoni ochish'}</span>
      </span>
      <ExternalLink size={26} className="relative shrink-0 text-blue-200 transition group-hover:text-white" />
    </a>
  );
}

/** Dars illyustratsiyasi: matn yonida (o‘ngda) turadi, bosilsa kattalashadi. */
function ArtFigure({ id, title }) {
  const [big, setBig] = useState(false);
  if (!id) return null;
  return (
    <figure className={`dp-artfig dp-reveal relative mb-5 ${big ? 'w-full' : 'w-full md:float-right md:ml-8 md:w-[44%]'}`}>
      <button
        type="button"
        onClick={() => setBig((v) => !v)}
        className="dp-sticker dp-sticker-hover dp-arch-line group block w-full overflow-hidden rounded-[1.75rem] bg-paper p-2"
        aria-label={big ? 'Rasmni kichraytirish' : 'Rasmni kattalashtirish'}
        data-tip={big ? 'Kichraytirish' : 'Kattalashtirish'}
      >
        <Scene id={id} title={title} className="block h-auto w-full" />
      </button>
    </figure>
  );
}

function SlideExtras({ s }) {
  const audios = s.audio ? (Array.isArray(s.audio) ? s.audio : [s.audio]) : [];
  const videos = s.video ? (Array.isArray(s.video) ? s.video : [s.video]) : [];
  return (
    <>
      {s.art && <ArtFigure id={s.art} title={s.title} />}
      {audios.map((a) => <XAudio key={a.src} a={a} />)}
      {videos.map((v) => <XVideoLink key={v.href} v={v} />)}

      {s.quote && (
        <figure className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-stone-50 to-amber-50 p-6 md:p-8 ring-2 ring-amber-100">
          <Quote size={80} className="absolute -right-2 -top-2 text-amber-200" />
          <blockquote className="relative text-2xl md:text-3xl font-bold leading-snug text-stone-800">«{s.quote.text}»</blockquote>
          {s.quote.by && <figcaption className="relative mt-3 text-lg font-extrabold text-amber-700">— {s.quote.by}</figcaption>}
        </figure>
      )}

      {s.facts?.length > 0 && (
        <div className={`mt-6 grid gap-3 ${s.facts.length >= 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 md:grid-cols-3'}`}>
          {s.facts.map((f, k) => {
            const tone = X_TONES[k % X_TONES.length];
            return (
              <div key={k} className={`rounded-3xl p-5 text-center ring-2 ${tone.bg} ${tone.ring}`}>
                <div className={`text-4xl md:text-5xl font-black tabular-nums ${tone.text}`}>{f.n}</div>
                <div className="mt-1 text-base md:text-lg font-semibold leading-snug text-slate-600">{f.l}</div>
              </div>
            );
          })}
        </div>
      )}

      {s.cards?.length > 0 && (
        <div className={`mt-6 grid gap-4 ${s.cards.length === 2 ? 'md:grid-cols-2' : s.cards.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {s.cards.map((c, k) => {
            const tone = X_TONES[k % X_TONES.length];
            return (
              <div key={k} className={`rounded-3xl p-5 ring-2 transition hover:-translate-y-0.5 hover:shadow-lg ${tone.bg} ${tone.ring}`}>
                <div className="flex items-center gap-3">
                  {c.e && <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">{c.e}</span>}
                  <span className={`text-xl md:text-2xl font-black leading-tight ${tone.text}`}>{c.t}</span>
                </div>
                {c.d && <p className="mt-3 text-lg md:text-xl leading-relaxed text-slate-700">{c.d}</p>}
              </div>
            );
          })}
        </div>
      )}

      {s.steps?.length > 0 && (
        <ol className="relative mt-6 space-y-4 pl-2">
          <span className="absolute bottom-6 left-[1.6rem] top-6 w-1 rounded-full bg-gradient-to-b from-amber-300 via-rose-300 to-violet-300" />
          {s.steps.map((st, k) => {
            const tone = X_TONES[k % X_TONES.length];
            return (
              <li key={k} className="relative flex gap-4">
                <span className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl font-black text-white shadow-lg ${tone.chip}`}>{st.e || k + 1}</span>
                <div className={`flex-1 rounded-2xl p-4 ring-2 ${tone.bg} ${tone.ring}`}>
                  <div className={`text-xl md:text-2xl font-extrabold ${tone.text}`}>{st.t}</div>
                  {st.d && <p className="mt-1 text-lg md:text-xl leading-relaxed text-slate-700">{st.d}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {s.chat?.length > 0 && (
        <div className="mt-6 space-y-3 rounded-3xl bg-slate-50 p-4 md:p-6 ring-2 ring-slate-100">
          {s.chat.map((m, k) => {
            const right = m.side === 'r';
            return (
              <div key={k} className={`flex items-end gap-3 ${right ? 'flex-row-reverse' : ''}`}>
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl shadow ${right ? 'bg-rose-100' : 'bg-sky-100'}`}>{m.e || (right ? '🙂' : '🙂')}</span>
                <div className={`max-w-[80%] rounded-3xl px-5 py-3 shadow-sm ${right ? 'rounded-br-md bg-rose-600 text-white' : 'rounded-bl-md bg-white text-slate-800 ring-1 ring-slate-200'}`}>
                  <div className={`text-sm font-extrabold uppercase tracking-wide ${right ? 'text-rose-100' : 'text-sky-600'}`}>{m.who}</div>
                  <div className="text-lg md:text-xl leading-relaxed">{m.text}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {s.doc && (
        <div className="relative mt-6  rounded-2xl bg-[#fdf6e3] p-6 md:p-8 shadow-xl ring-1 ring-amber-200" style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 38px, rgba(180,140,60,.15) 39px)' }}>
          <div className="mb-2 flex items-center gap-2 text-base font-black uppercase tracking-widest text-amber-800"><Mail size={20} /> {s.doc.title}</div>
          <p className="font-serif text-2xl md:text-3xl italic leading-[39px] text-stone-800">{s.doc.text}</p>
          {s.doc.from && <p className="mt-3 text-right text-lg font-bold text-amber-800">— {s.doc.from}</p>}
        </div>
      )}

      <GrammarBlocks s={s} />

      {s.sim && <FizSim sim={s.sim} />}
      {s.calc && <FizCalc calc={s.calc} />}
      {s.experiment && <FizExperiment ex={s.experiment} />}
      {s.lab && <FizLab lab={s.lab} />}

      {s.vs && <XVote vs={s.vs} />}

      {s.reveal?.length > 0 && (
        <div className="mt-6">
          <div className="mb-3 inline-flex items-center gap-2 text-base font-extrabold uppercase tracking-wide text-slate-400"><Eye size={18} /> Avval o‘ylang, keyin oching</div>
          <div className={`grid gap-4 ${s.reveal.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {s.reveal.map((r, k) => <XReveal key={k} k={k} q={r.q} a={r.a} />)}
          </div>
        </div>
      )}

      {s.mission && <XMission m={s.mission} />}
    </>
  );
}

/** Qoida kartasi: oltin hoshiya, «Yodlab oldik» belgisi */
function RuleCard({ label, text }) {
  const [got, setGot] = useState(false);
  return (
    <div className={`relative mt-6 overflow-hidden rounded-[1.6rem] p-5 ring-2 transition md:p-6 ${got ? 'bg-firuza-50 ring-firuza-300' : 'bg-gradient-to-br from-amber-50 to-paper ring-amber-300'}`}>
      <div className="dp-girih-ink pointer-events-none absolute inset-y-0 right-0 w-40 opacity-40" />
      <div className="relative mb-2 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 text-sm font-black uppercase tracking-wide text-amber-300"><Lightbulb size={16} /> {label || 'Qoida'}</span>
        <button type="button" onClick={() => { setGot((v) => !v); if (!got) playSound('correct'); }}
          className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-black ring-1 transition ${got ? 'bg-firuza-500 text-white ring-firuza-600' : 'bg-white text-slate-600 ring-line hover:bg-firuza-50'}`}>
          <Check size={15} strokeWidth={3} /> {got ? 'Yodlab oldik!' : 'Yodladikmi?'}
        </button>
      </div>
      <p className="relative text-xl font-semibold leading-relaxed text-ink md:text-2xl">{text}</p>
    </div>
  );
}

function ExampleChips({ items }) {
  const [on, setOn] = useState(() => new Set());
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((ex, k) => {
        const a = on.has(k);
        return (
          <button type="button" key={k} onClick={() => setOn((p) => { const n = new Set(p); if (n.has(k)) n.delete(k); else n.add(k); return n; })}
            className={`rounded-2xl px-4 py-2 text-left text-lg font-bold ring-2 transition md:text-xl ${a ? 'scale-[1.03] bg-amber-400 text-ink ring-amber-500 shadow-[0_10px_24px_-12px_rgba(200,150,47,.9)]' : 'bg-white text-ink ring-line hover:ring-amber-300'}`}>
            {ex}
          </button>
        );
      })}
    </div>
  );
}

function SlideBody({ s }) {
  return (
    <>
      {s.text && <p className="mt-5 text-xl md:text-2xl leading-relaxed text-slate-700">{s.text}</p>}

      {s.rule && <RuleCard label={s.ruleLabel} text={s.rule} />}

      {s.poem?.lines?.length > 0 && (
        <figure className="mt-6 rounded-2xl border-l-8 border-violet-500 bg-violet-50 p-5 md:p-6">
          <div className="space-y-1 text-xl md:text-2xl font-semibold italic leading-relaxed text-violet-950">
            {s.poem.lines.map((l, k) => <p key={k}>{l}</p>)}
          </div>
          {s.poem.author && <figcaption className="mt-3 text-lg font-bold text-violet-700">— {s.poem.author}</figcaption>}
        </figure>
      )}

      {s.list?.length > 0 && (
        <ul className="mt-6 space-y-3">
          {s.list.map((item, k) => (
            <li key={k} className="flex gap-3 rounded-2xl px-2 py-1 text-xl md:text-2xl leading-relaxed text-slate-800 transition hover:bg-ganch">
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink text-base font-extrabold text-amber-300">{k + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {s.table && (
        <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-line">
          <table className="w-full border-collapse text-left text-lg md:text-xl">
            {s.table.head.some(Boolean) && (
              <thead>
                <tr className="bg-ink text-white">
                  {s.table.head.map((h, k) => <th key={k} className="px-4 py-3 font-extrabold">{h}</th>)}
                </tr>
              </thead>
            )}
            <tbody>
              {s.table.rows.map((row, r) => (
                <tr key={r} className={`transition hover:bg-amber-50 ${r % 2 ? 'bg-paper' : 'bg-white'}`}>
                  {row.map((cell, c) => (
                    <td key={c} className={`border-t border-line px-4 py-3 align-top ${c === 0 ? 'font-bold text-ink' : 'text-slate-700'}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {s.examples?.length > 0 && (
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 text-base font-bold uppercase tracking-wide text-slate-400"><Sparkles size={16} className="text-amber-500" /> Misollar <span className="normal-case tracking-normal text-slate-400">— bosib belgilang</span></div>
          <ExampleChips items={s.examples} />
        </div>
      )}

      <SlideExtras s={s} />

      {s.note && (
        <div className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-5 text-lg md:text-xl leading-relaxed text-amber-900 ring-1 ring-amber-200">
          <BookOpen size={26} className="mt-0.5 shrink-0" />
          <p>{s.note}</p>
        </div>
      )}
    </>
  );
}

const LESSON_CHEERS = ['Zo‘r ketyapmiz!', 'Diqqat — muhim joy!', 'Savolingiz bormi?', 'Yana bir qadam!', 'Ajoyib sinf!', 'Fikrlaymiz, topamiz!'];
function lessonTip(s, i, n) {
  if (i === 0) return 'Yangi mavzu! Diqqat bilan tinglaymiz.';
  if (i === n - 1) return 'Barakalla! Endi o‘yinda mustahkamlaymiz.';
  if (s.rule) return 'Bu qoidani daftarga yozib oling!';
  if (s.reveal?.length) return 'Avval o‘ylang, keyin oching!';
  if (s.vs) return 'Qaysi tomondasiz? Qo‘l ko‘taring!';
  if (s.mission) return 'Topshiriq vaqti! Taymerni boshlang.';
  if (s.poem) return 'Ifodali o‘qiymiz — ovoz chiqarib!';
  if (s.audio) return 'Diqqat bilan tinglaymiz!';
  if (s.table) return 'Jadvalni birga ko‘rib chiqamiz.';
  if (s.examples?.length) return 'Misollarga o‘xshash gap tuzing!';
  if (s.quote) return 'Bu so‘zlar haqida o‘ylab ko‘ring.';
  return LESSON_CHEERS[i % LESSON_CHEERS.length];
}

/** Dars davomida pastki chiziqda yuradigan sinf maskoti */
function LessonWalker({ cls, i, n, s, onJump }) {
  const m = useMascot(cls?.id || '__none');
  const st = cls ? mascotStage(m.xp) : 3;
  const kind = cls ? m.kind : 'bori';
  const [walking, setWalking] = useState(false);
  const [mood, setMood] = useState('idle');
  const [say, setSay] = useState(() => lessonTip(s, i, n));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    setWalking(true);
    setSay(lessonTip(s, i, n));
    const t = setTimeout(() => setWalking(false), 750);
    return () => clearTimeout(t);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const poke = () => {
    setMood('happy'); playSound('flip');
    setSay(LESSON_CHEERS[Math.floor(Math.random() * LESSON_CHEERS.length)]);
    setTimeout(() => setMood('idle'), 1200);
  };
  const pct = n > 1 ? (i / (n - 1)) * 100 : 0;
  return (
    <div className="relative mx-3 h-[78px] md:mx-5">
      <div className="absolute inset-x-0 bottom-2 h-2 rounded-full bg-ganch ring-1 ring-line" />
      <div className="absolute bottom-2 left-0 h-2 rounded-full bg-gradient-to-r from-firuza-300 via-amber-300 to-amber-500 transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
      {Array.from({ length: n }).map((_, k) => (
        <button key={k} type="button" onClick={() => onJump(k)} aria-label={`${k + 1}-slayd`}
          className={`absolute bottom-[3px] h-4 w-4 -translate-x-1/2 rounded-full ring-2 transition ${k === i ? 'scale-125 bg-amber-400 ring-white' : k < i ? 'bg-firuza-500 ring-white' : 'bg-white ring-line hover:bg-amber-100'}`}
          style={{ left: `${n > 1 ? (k / (n - 1)) * 100 : 0}%` }} />
      ))}
      <div className="absolute bottom-3 z-10 -translate-x-1/2 transition-[left] duration-700 ease-out" style={{ left: `${pct}%` }}>
        {say && (
          <div key={say} className={`dp-pop absolute bottom-full mb-1 w-max max-w-[13rem] rounded-2xl px-3 py-1.5 text-sm font-black leading-tight shadow-lg ring-1 md:max-w-none md:whitespace-nowrap md:text-base ${pct > 70 ? 'right-1/2 rounded-br-sm' : 'left-1/2 rounded-bl-sm'} ${mood === 'happy' ? 'bg-amber-400 text-ink ring-amber-500' : 'bg-white text-ink ring-line'}`}>{say}</div>
        )}
        <button type="button" onClick={poke} aria-label="Maskot" className={walking ? 'dp-walk block' : 'block'}>
          <MascotArt kind={kind} stage={st} color={cls ? m.color : 'kokbori'} wear={cls ? mascotWorn(m) : []} mood={walking ? 'idle' : mood} size={64} />
        </button>
      </div>
    </div>
  );
}

function LessonScreen({ topic, onBack, onGames, mascotCls = null }) {
  const [i, setI] = useState(0);
  const slides = topic.lesson;
  const s = slides[i];
  const last = i === slides.length - 1;
  const topRef = useRef(null);
  const [draw, setDraw] = useState(false);
  const [focus, setFocus] = useState(false);
  const notes = useRef({});
  const labIdx = slides.findIndex((sl) => sl.lab);
  const th = topic.theme || { grad: 'from-blue-700 via-blue-600 to-firuza-500', emoji: '📘', tag: 'Dars' };
  const prevI = useRef(i);
  const slideDir = i >= prevI.current ? 'dp-slide-next' : 'dp-slide-prev';
  useEffect(() => { prevI.current = i; }, [i]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') setI((x) => Math.min(x + 1, slides.length - 1));
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') setI((x) => Math.max(x - 1, 0));
      if (e.key === 'f' || e.key === 'F') setFocus((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length]);

  useEffect(() => {
    if (topRef.current && topRef.current.getBoundingClientRect().top < 0) {
      topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [i]);

  const kinds = [s.rule && 'Qoida', s.table && 'Jadval', s.examples?.length && 'Misollar', s.poem && 'She’r', s.audio && 'Audio', s.video && 'Video', s.reveal?.length && 'Savol', s.vs && 'Bahs', s.mission && 'Topshiriq'].filter(Boolean);

  return (
    <div data-cursor="laser" className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      {/* Dars sarlavhasi */}
      <div className="dp-banner relative mb-6 rounded-[2rem]">
        <span className="pointer-events-none absolute -right-4 -top-10 select-none text-[10rem] leading-none opacity-15">{th.emoji}</span>
        <div className="relative flex flex-wrap items-center gap-4 p-5 pb-7 md:p-6 md:pb-8">
          <button onClick={onBack} className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-2.5 text-lg font-black ring-1 ring-white/25 backdrop-blur hover:bg-white/25"><ArrowLeft size={20} /> Orqaga</button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-extrabold uppercase tracking-widest text-amber-300">{th.tag}{topic.source ? ` • ${topic.source}` : ''}</div>
            <h1 className="text-2xl font-black leading-tight md:text-4xl">{topic.title}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {labIdx >= 0 && (
              <button onClick={() => setI(labIdx)} className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-2.5 text-base font-black ring-1 ring-white/25 hover:bg-white/25"><FlaskConical size={20} /> Laboratoriya</button>
            )}
            <button onClick={() => setFocus((v) => !v)} data-tip="F tugmasi" className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-2.5 text-base font-black ring-1 ring-white/25 hover:bg-white/25">{focus ? <Minimize size={20} /> : <Maximize size={20} />} {focus ? 'Reja' : 'Fokus'}</button>
            <button onClick={() => setDraw(true)} className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-base font-black text-ink hover:bg-paper"><PenLine size={20} /> Chizish</button>
            <button onClick={onGames} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-4 py-2.5 text-base font-black text-ink hover:bg-amber-300"><Play size={20} /> O‘yinlar</button>
          </div>
        </div>
      </div>

      <div ref={topRef} className={`grid gap-6 ${focus ? '' : 'lg:grid-cols-[270px_1fr]'}`}>
        {!focus && (
          <aside className="dp-sticker hidden h-fit overflow-hidden rounded-[1.75rem] bg-white lg:sticky lg:top-24 lg:block">
            <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-3">
              <span className="text-lg font-black text-ink">Dars rejasi</span>
              <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-black text-amber-300">{i + 1}/{slides.length}</span>
            </div>
            <ol className="max-h-[calc(100vh-12rem)] space-y-0.5 overflow-y-auto p-2">
              {slides.map((sl, k) => (
                <li key={k}>
                  <button onClick={() => setI(k)}
                    className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left text-[15px] font-bold leading-snug transition ${k === i ? 'bg-ink text-white' : k < i ? 'text-ink hover:bg-ganch' : 'text-slate-500 hover:bg-ganch'}`}>
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${k === i ? 'bg-amber-400 text-ink' : k < i ? 'bg-firuza-500 text-white' : 'bg-ganch text-slate-500'}`}>{k < i ? <Check size={13} strokeWidth={3} /> : k + 1}</span>
                    <span>{sl.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        )}

        <div className="min-w-0">
          <div key={i} className={`${slideDir} dp-sticker overflow-hidden rounded-[2rem] bg-white`}>
            <div className="flex flex-wrap items-center gap-3 border-b border-line bg-paper px-6 py-3 md:px-10">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl ring-1 ring-line">{s.emoji || th.emoji}</span>
              <span className="text-base font-black text-slate-500">{i + 1}-slayd / {slides.length}</span>
              <div className="ml-auto flex flex-wrap gap-1.5">
                {kinds.map((k) => <span key={k} className="rounded-full bg-white px-2.5 py-0.5 text-xs font-black text-slate-600 ring-1 ring-line">{k}</span>)}
              </div>
            </div>
            <div className="dp-floatwrap dp-stagger flow-root min-h-[400px] p-6 md:p-10">
              {i === 0 && !s.art && <ArtFigure id={artOf(topic)} title={topic.title} />}
              <h2 className="text-3xl font-black leading-tight text-ink md:text-[2.6rem]"><span className="dp-marker">{s.title}</span></h2>
              <SlideBody s={s} />
            </div>
          </div>

          <div className="dp-sticker sticky bottom-3 z-10 mt-6 flex items-end gap-2 rounded-[1.75rem] bg-paper/95 p-2.5 backdrop-blur md:gap-3">
            <button onClick={() => setI((x) => Math.max(x - 1, 0))} disabled={i === 0} aria-label="Oldingi"
              className="dp-btn inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white px-4 py-4 text-xl font-black text-ink hover:bg-amber-50 disabled:opacity-40 md:px-6">
              <ChevronLeft size={28} /> <span className="hidden md:inline">Oldingi</span>
            </button>
            <div className="min-w-0 flex-1"><LessonWalker cls={mascotCls} i={i} n={slides.length} s={s} onJump={setI} /></div>
            <div className="shrink-0">
              {last ? (
                <PrimaryButton onClick={onGames} icon={Play}>O‘yinlar</PrimaryButton>
              ) : (
                <PrimaryButton onClick={() => setI((x) => x + 1)} icon={ChevronRight}>Keyingi</PrimaryButton>
              )}
            </div>
          </div>
        </div>
      </div>
      {draw && (
        <Whiteboard
          mode="overlay"
          slideKey={i}
          initial={notes.current[i]}
          onChange={(items) => { notes.current[i] = items; }}
          onPrev={i > 0 ? () => setI((x) => Math.max(x - 1, 0)) : null}
          onNext={i < slides.length - 1 ? () => setI((x) => Math.min(x + 1, slides.length - 1)) : null}
          label={`${i + 1} / ${slides.length}`}
          onClose={() => setDraw(false)}
        />
      )}
    </div>
  );
}

const GAME_CATS = [
  { id: 'all', name: 'Hammasi' },
  { id: 'team', name: 'Jamoaviy', ids: ['stations', 'boom', 'race'] },
  { id: 'know', name: 'Bilim', ids: ['quiz', 'truefalse', 'millioner', 'qa'] },
  { id: 'word', name: 'So‘z', ids: ['match', 'anagram', 'memory', 'hangman', 'sort'] },
  { id: 'think', name: 'Fikrlash', ids: ['sequence', 'odd', 'debate', 'creative'] },
  { id: 'spell', name: 'Imlo', ids: ['letters', 'spell'] },
  { id: 'puzzle', name: 'Jumboq', ids: ['crossword', 'wordle', 'bee', 'groups', 'strands'] },
  { id: 'fiz', name: 'Fizika', ids: ['units'] },
];
const GAME_HEX = {
  'bg-amber-600': ['#C8962F', '#86601D'], 'bg-blue-600': ['#3D60B0', '#1D336C'], 'bg-indigo-600': ['#5262A3', '#2D375E'], 'bg-sky-600': ['#2F8FC4', '#1D5F86'],
  'bg-emerald-600': ['#2E9E6E', '#1D6A4A'], 'bg-amber-500': ['#DCAE4A', '#A87A22'], 'bg-rose-500': ['#DC6A72', '#A63E4A'], 'bg-violet-600': ['#775C9E', '#43335C'],
  'bg-teal-600': ['#2A9D8F', '#1E6964'], 'bg-fuchsia-600': ['#B3507E', '#82335A'], 'bg-indigo-800': ['#364273', '#1B2440'], 'bg-orange-500': ['#E08A3C', '#A85E1E'],
  'bg-cyan-600': ['#2A97A8', '#1C6672'], 'bg-teal-700': ['#1E6964', '#123F3C'], 'bg-violet-700': ['#634A88', '#382B4C'], 'bg-emerald-700': ['#1D6A4A', '#0F3E2B'],
  'bg-cyan-700': ['#1C6672', '#0F3D45'], 'bg-blue-700': ['#233F84', '#101C3B'], 'bg-firuza-600': ['#23827A', '#1E6964'], 'bg-fuchsia-700': ['#82335A', '#55203A'],
  'bg-anor-500': ['#C4503F', '#A63E30'],
};
/* O‘yin rangi = o‘yin turi (2026-12-14): faqat koshin palitrasi, tasodifiy kamalak emas */
const GAME_FAMILY = {
  team: ['#D0604E', '#8E2F22'], know: ['#3D60B0', '#1D336C'], word: ['#2A9D8F', '#1E5F5A'], spell: ['#2A9D8F', '#1E5F5A'],
  think: ['#DCAE4A', '#9A6E1C'], puzzle: ['#3A4677', '#1B2440'], fiz: ['#3D60B0', '#1D336C'],
};
const gameFamily = (g) => (g.id === 'board' ? 'team' : (GAME_CATS.find((c) => c.ids?.includes(g.id))?.id || 'know'));
const gameGrad = (g) => { const [a, b] = GAME_FAMILY[gameFamily(g)] || GAME_FAMILY.know; return `linear-gradient(135deg, ${a}, ${b})`; };

function GameTile({ g, n, onPick, big = false, locked, onLocked }) {
  const I = g.icon;
  return (
    <button type="button" data-tilt onClick={() => (locked ? onLocked?.(g) : onPick(g.id))}
      className={`group relative flex flex-col overflow-hidden rounded-[1.6rem] bg-white text-left ring-1 ring-line transition hover:-translate-y-1 hover:shadow-[0_24px_44px_-22px_rgba(27,36,64,.55)] ${big ? '' : ''}`}>
      <div className={`relative flex items-center justify-between overflow-hidden ${big ? 'h-32 px-6' : 'h-24 px-5'}`} style={{ background: gameGrad(g) }}>
        <span className="dp-ikat-soft pointer-events-none absolute inset-0" />
        <span className={`pointer-events-none absolute -right-6 -bottom-8 text-white/10 transition group-hover:scale-110`}><I size={big ? 150 : 110} /></span>
        <span className={`relative flex items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-sm transition group-hover:scale-110 ${big ? 'h-16 w-16' : 'h-12 w-12'}`}><I size={big ? 34 : 26} /></span>
        {n && <span className="dp-hand relative text-5xl leading-none text-white/80">{n}</span>}
        {(g.hot) && !n && <span className="relative rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-black text-ink">Sevimli</span>}
      </div>
      <div className={`flex flex-1 flex-col ${big ? 'p-5' : 'p-4'}`}>
        <div className={`font-black text-ink ${big ? 'text-2xl' : 'text-lg'}`}>{g.name}</div>
        <div className={`mt-1 text-slate-500 ${big ? 'text-base' : 'text-sm'} line-clamp-2`}>{g.desc}</div>
        {big && (
          <span className="mt-4 inline-flex items-center gap-1.5 self-start rounded-xl bg-ganch px-3 py-2 text-base font-black text-ink transition group-hover:bg-amber-400">
            <Play size={18} /> Boshlash
          </span>
        )}
      </div>
      {locked && <span className="absolute inset-0 flex items-start justify-end bg-white/55 p-4"><span className="inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1 text-sm font-black text-white"><Lock size={14} /> Obuna bilan</span></span>}
    </button>
  );
}

function GameSelectScreen({ topic, topicIndex, onPick, onBack, freeLimit = null, onLocked }) {
  const featuredIds = useMemo(() => featuredGames(topic, topicIndex), [topic, topicIndex]);
  const freeIds = freeLimit == null ? null : featuredIds.filter((id) => gameAvailable(id, topic)).slice(0, freeLimit);
  const isLocked = (id) => !!freeIds && !freeIds.includes(id);
  const featured = featuredIds.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean);
  const others = GAMES.filter((g) => !g.disabled && !featuredIds.includes(g.id) && gameAvailable(g.id, topic));
  const cats = GAME_CATS.filter((c) => c.id === 'all' || others.some((g) => c.ids.includes(g.id)));
  const [cat, setCat] = useState('all');
  const shown = cat === 'all' ? others : others.filter((g) => GAME_CATS.find((c) => c.id === cat)?.ids.includes(g.id));
  const random = () => {
    if (freeIds) { if (freeIds.length) onPick(freeIds[0]); return; }
    const pool = featuredIds.length ? featuredIds : others.map((g) => g.id);
    if (pool.length) onPick(pool[Math.floor(Math.random() * pool.length)]);
  };
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <PageTitle title="O‘yinni tanlang" subtitle={topic?.title} onBack={onBack}
        right={(
          <button type="button" onClick={random} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-lg font-black text-ink hover:bg-amber-300">
            <Dices size={22} /> Tasodifiy o‘yin
          </button>
        )} />
      {freeIds && (
        <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-lg font-bold text-amber-900">
          <Gift size={22} className="shrink-0" /> Mehmon rejimida {GUEST_FREE_GAMES} ta o‘yin bepul: «{GAMES.find((g) => g.id === freeIds[0])?.name || '—'}». Qolgan o‘yinlar obuna bilan ochiladi.
        </div>
      )}
      {featured.length > 0 && (
        <section>
          <div className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-amber-600"><Sparkles size={18} /> Bu dars uchun tavsiya</div>
          <div className={`dp-reveal dp-reveal-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${featured.length === 4 ? 'xl:grid-cols-4' : featured.length === 5 ? 'xl:grid-cols-5' : ''}`}>
            {featured.map((g, i) => <GameTile key={g.id} g={g} n={i + 1} big onPick={onPick} locked={isLocked(g.id)} onLocked={onLocked} />)}
          </div>
        </section>
      )}
      {others.length > 0 && (
        <section className="mt-10">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h2 className="mr-2 text-2xl font-black text-ink">Boshqa o‘yinlar</h2>
            <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 ring-1 ring-line">
              {cats.map((c) => (
                <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-base font-black transition ${cat === c.id ? 'bg-ink text-amber-300' : 'text-slate-600 hover:bg-ganch'}`}>{GAME_FAMILY[c.id] && <span className="h-2.5 w-2.5 rounded-full" style={{ background: GAME_FAMILY[c.id][0] }} />}{c.name}</button>
              ))}
            </div>
          </div>
          <div key={cat} className="dp-pop grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {shown.map((g) => <GameTile key={g.id} g={g} onPick={onPick} locked={isLocked(g.id)} onLocked={onLocked} />)}
          </div>
        </section>
      )}
      {!featured.length && !others.length && (
        <div className="rounded-3xl border-2 border-dashed border-line bg-white p-10 text-center text-xl text-slate-500">Bu mavzu uchun o‘yinlar tez orada qo‘shiladi.</div>
      )}
    </div>
  );
}

/* ============================================================
   6. O‘QUVCHI TANLASH VOSITALARI
   ============================================================ */

function cameraErrorText(err) {
  const n = err?.name || '';
  if (typeof window !== 'undefined' && window.isSecureContext === false) return 'Kamera faqat xavfsiz (https://) manzilda ishlaydi. Saytni https:// bilan oching.';
  if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError')
    return 'Kameraga ruxsat berilmagan. Manzil satridagi qulf (yoki kamera) belgisini bosing, «Kamera → Ruxsat berish»ni tanlang va sahifani yangilang.';
  if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError')
    return 'Kamera topilmadi. Kamera ulanganini tekshiring yoki ro‘yxatdan boshqa kamerani tanlang.';
  if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError')
    return 'Kamera boshqa dastur tomonidan band (Zoom, Telegram, Teams va h.k.). O‘sha dasturni yopib, qayta urinib ko‘ring.';
  return `Kamerani yoqib bo‘lmadi (${n || 'noma’lum xato'}). Sahifani yangilab, qayta urinib ko‘ring.`;
}

function CameraPicker({ students, onPicked }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | loading | on | error | nocam
  const [errorMsg, setErrorMsg] = useState('');
  const [scanning, setScanning] = useState(false);
  const [box, setBox] = useState({ x: 40, y: 30 });
  const [flash, setFlash] = useState('');
  const [result, setResult] = useState(null); // { name, img }
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState('');

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);
  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    clearTimeout(timeoutRef.current);
    stopStream();
  }, [stopStream]);

  useEffect(() => stop, [stop]);

  // Oqim tayyor bo‘lganda videoga ulab, ijroni boshlaymiz
  useEffect(() => {
    const v = videoRef.current;
    if (status !== 'on' || !v || !streamRef.current) return;
    if (v.srcObject !== streamRef.current) v.srcObject = streamRef.current;
    const playIt = () => v.play().catch(() => {});
    if (v.readyState >= 1) playIt(); else v.onloadedmetadata = playIt;
  }, [status]);

  const start = async (wantedId = deviceId) => {
    setResult(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setStatus('error');
      setErrorMsg(typeof window !== 'undefined' && window.isSecureContext === false
        ? 'Kamera faqat xavfsiz (https://) manzilda ishlaydi.'
        : 'Bu brauzer kamerani qo‘llab-quvvatlamaydi. Chrome yoki Edge’dan foydalaning.');
      return;
    }
    stopStream();
    setStatus('loading');
    const attempts = wantedId
      ? [{ video: { deviceId: { exact: wantedId } } }, { video: true }]
      : [{ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } }, { video: true }];
    let lastErr = null;
    for (const constraints of attempts) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ ...constraints, audio: false });
        streamRef.current = stream;
        setStatus('on');
        try {
          const list = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'videoinput');
          setDevices(list);
          const cur = stream.getVideoTracks()[0]?.getSettings?.().deviceId;
          if (cur) setDeviceId(cur);
        } catch { /* ro‘yxat ixtiyoriy */ }
        return;
      } catch (err) {
        lastErr = err;
        if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') break;
      }
    }
    setStatus('error');
    setErrorMsg(cameraErrorText(lastErr));
  };

  const pick = () => {
    if (scanning || students.length === 0) return;
    setResult(null);
    setScanning(true);
    intervalRef.current = setInterval(() => {
      setBox({ x: 8 + Math.random() * 64, y: 8 + Math.random() * 56 });
      setFlash(students[Math.floor(Math.random() * students.length)]);
    }, 130);
    timeoutRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);
      const name = students[Math.floor(Math.random() * students.length)];
      let img = null;
      const v = videoRef.current;
      const c = canvasRef.current;
      if (v && c && v.videoWidth) {
        c.width = v.videoWidth;
        c.height = v.videoHeight;
        const ctx = c.getContext('2d');
        ctx.save();
        ctx.translate(c.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(v, 0, 0, c.width, c.height);
        ctx.restore();
        img = c.toDataURL('image/jpeg', 0.85);
      }
      setFlash('');
      setScanning(false);
      setResult({ name, img });
      onPicked && onPicked(name);
    }, 2600);
  };

  const corners = (cls) => (
    <>
      <span className={`absolute left-0 top-0 h-8 w-8 rounded-tl-xl border-l-4 border-t-4 ${cls}`} />
      <span className={`absolute right-0 top-0 h-8 w-8 rounded-tr-xl border-r-4 border-t-4 ${cls}`} />
      <span className={`absolute bottom-0 left-0 h-8 w-8 rounded-bl-xl border-b-4 border-l-4 ${cls}`} />
      <span className={`absolute bottom-0 right-0 h-8 w-8 rounded-br-xl border-b-4 border-r-4 ${cls}`} />
    </>
  );
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="relative mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-[2rem] bg-black/40 ring-1 ring-white/15">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`absolute inset-0 h-full w-full object-cover transition-opacity ${status === 'on' && !result?.img ? 'opacity-100' : 'opacity-0'}`}
          style={{ transform: 'scaleX(-1)' }}
        />
        {result?.img && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={result.img} alt="Tanlangan lahza" className="absolute inset-0 h-full w-full object-cover" />
        )}
        {/* ko‘zgu ramkasi */}
        <div className="pointer-events-none absolute inset-4">{corners('border-amber-300/80')}</div>
        {status === 'on' && (
          <div className="pointer-events-none absolute left-6 top-5 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-sm font-black text-white">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-anor-500" /> JONLI
          </div>
        )}
        {status !== 'on' && status !== 'nocam' && !result?.img && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
            <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20">
              {status === 'loading' ? <GirihLoader size={56} /> : status === 'error' ? <CameraOff size={52} className="text-anor-400" /> : <Camera size={52} className="text-amber-300" />}
            </span>
            <p className="max-w-lg text-xl font-semibold text-blue-100">
              {status === 'error' ? errorMsg : status === 'loading' ? 'Kamera yoqilmoqda...' : 'Kamerani yoqing va sinfni ekranga oling'}
            </p>
          </div>
        )}
        {status === 'nocam' && !scanning && !result && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white">
            <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20"><Users size={52} className="text-amber-300" /></span>
            <p className="max-w-lg text-xl font-semibold text-blue-100">Kamerasiz rejim: tugmani bosing — o‘quvchi tasodifiy tanlanadi</p>
          </div>
        )}
        {scanning && (
          <>
            <div className="dp-scanline pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-firuza-400/30 to-transparent" />
            <div className="absolute h-1/3 w-1/4 shadow-[0_0_0_9999px_rgba(10,16,36,0.45)] transition-all duration-100" style={{ left: `${box.x}%`, top: `${box.y}%` }}>
              {corners('border-amber-300 drop-shadow-[0_0_10px_rgba(242,207,122,.9)]')}
              <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-anor-500 ring-4 ring-anor-500/30" />
            </div>
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-2xl bg-ink/85 px-6 py-3 text-2xl font-black text-amber-300 ring-1 ring-amber-300/40 backdrop-blur">{flash}</div>
          </>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <div className="space-y-4">
        {status !== 'on' && status !== 'nocam' ? (
          <>
            <StageBtn icon={Camera} onClick={() => start()} disabled={status === 'loading'} className="w-full py-5 text-2xl">{status === 'error' ? 'Qayta urinish' : 'Kamerani yoqish'}</StageBtn>
            <StageBtn tone="glass" icon={Users} onClick={() => setStatus('nocam')} className="w-full">Kamerasiz tanlash</StageBtn>
          </>
        ) : (
          <>
            <StageBtn icon={UserCheck} onClick={pick} disabled={scanning || students.length === 0} className="w-full py-5 text-2xl">
              {scanning ? 'Qidirilmoqda...' : result ? 'Yana tanlash' : 'O‘quvchini tanlash'}
            </StageBtn>
            {status === 'on' && devices.length > 1 && (
              <select value={deviceId} onChange={(e) => { setDeviceId(e.target.value); start(e.target.value); }} title="Kamerani tanlash"
                className="w-full rounded-2xl bg-white/10 px-4 py-3.5 text-lg font-bold text-white ring-1 ring-white/20 [&>option]:text-ink">
                {devices.map((d, i) => <option key={d.deviceId || i} value={d.deviceId}>{d.label || `Kamera ${i + 1}`}</option>)}
              </select>
            )}
            <StageBtn tone="glass" icon={status === 'nocam' ? Camera : CameraOff} onClick={() => { stop(); setStatus('idle'); setResult(null); }} className="w-full">
              {status === 'nocam' ? 'Kamerani qayta yoqish' : 'Kamerani o‘chirish'}
            </StageBtn>
          </>
        )}
        {result && !scanning && <WinnerReveal name={result.name} compact />}
        {students.length === 0 && <p className="rounded-2xl bg-anor-500/20 p-4 text-lg font-bold text-anor-100">Avval sinf ro‘yxatini kiriting.</p>}
      </div>
    </div>
  );
}

/* ---------- Tanlash sahnasi: umumiy bo‘laklar ---------- */
const STAGE_COLORS = ['#2F4C9A', '#2A9D8F', '#C8962F', '#E2463F', '#5B4BB7', '#1E7A6E', '#B3741E', '#3D60B0', '#A83A55', '#3E8E5A'];

function StageBtn({ children, onClick, disabled, icon: Icon, tone = 'gold', className = '' }) {
  const tones = {
    gold: 'bg-amber-400 text-ink hover:bg-amber-300 shadow-[0_18px_40px_-16px_rgba(220,174,74,.8)]',
    glass: 'bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20',
    light: 'bg-white text-ink hover:bg-paper',
  };
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`dp-btn inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-lg md:text-xl font-black transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${tones[tone]} ${className}`}>
      {Icon && <Icon size={24} />} {children}
    </button>
  );
}

function StageToggle({ checked, onChange, children }) {
  return (
    <label className="inline-flex cursor-pointer select-none items-center gap-3 text-base font-bold text-blue-100">
      <span className={`relative h-7 w-12 rounded-full transition ${checked ? 'bg-firuza-500' : 'bg-white/20'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-6' : 'left-1'}`} />
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {children}
    </label>
  );
}

/** Tanlangan ism: harflar birma-bir tushadi, orqada nur aylanadi. */
function WinnerReveal({ name, onRemove, onAgain, removeLabel = 'Ro‘yxatdan chiqarish', againLabel = 'Yana tanlash', compact = false }) {
  useEffect(() => { playSound('win'); }, [name]);
  const words = String(name || '').split(' ').filter(Boolean);
  let li = 0;
  return (
    <div className="dp-pop relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 p-1">
      <div className="relative overflow-hidden rounded-[1.8rem] bg-ink px-6 py-8 text-center">
        <div className="dp-rays pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-40" />
        <div className="dp-girih pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative">
          <div className="dp-kicker text-amber-300">Javob beradi</div>
          <div className={`mt-3 flex flex-wrap justify-center gap-x-[0.3em] font-black leading-tight text-white ${compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-6xl'}`} aria-label={name}>
            {words.map((w, wi) => (
              <span key={wi} className="inline-flex whitespace-nowrap">
                {Array.from(w).map((ch) => { const n = li++; return <span key={n} className="dp-letter inline-block" style={{ animationDelay: `${n * 45}ms` }}>{ch}</span>; })}
              </span>
            ))}
          </div>
          {(onRemove || onAgain) && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {onAgain && <StageBtn tone="gold" icon={RotateCcw} onClick={onAgain}>{againLabel}</StageBtn>}
              {onRemove && <StageBtn tone="glass" icon={Trash2} onClick={onRemove}>{removeLabel}</StageBtn>}
            </div>
          )}
        </div>
      </div>
      <Confetti count={70} />
    </div>
  );
}

/* ---------- 1. Ro‘yxat: yorug‘lik nuri ismlar ustida yuguradi ---------- */
function ListPicker({ students, teamCount, onGroups, onPicked }) {
  const [highlight, setHighlight] = useState(null);
  const [picked, setPicked] = useState(null);
  const [noRepeat, setNoRepeat] = useState(true);
  const [used, setUsed] = useState([]);
  const [running, setRunning] = useState(false);
  const [localGroups, setLocalGroups] = useState(null);
  const [saved, setSaved] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const pool = noRepeat ? students.filter((s) => !used.includes(s)) : students;

  const pickRandom = () => {
    if (running || pool.length === 0) return;
    setRunning(true); setPicked(null); setLocalGroups(null);
    const final = pool[Math.floor(Math.random() * pool.length)];
    const steps = 22;
    let delay = 0;
    for (let i = 0; i < steps; i++) {
      delay += 45 + i * i * 0.9;
      const isLast = i === steps - 1;
      const name = isLast ? final : pool[Math.floor(Math.random() * pool.length)];
      timers.current.push(setTimeout(() => {
        setHighlight(name);
        playSound('tick');
        if (isLast) {
          setPicked(final); setRunning(false);
          setUsed((u) => (u.includes(final) ? u : [...u, final]));
          onPicked && onPicked(final);
        }
      }, delay));
    }
  };
  const split = () => {
    const n = teamCount;
    const g = Array.from({ length: n }, () => []);
    shuffle(students).forEach((s, i) => g[i % n].push(s));
    setLocalGroups(g); setSaved(false); setPicked(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <StageBtn icon={Shuffle} onClick={pickRandom} disabled={running || pool.length === 0}>{running ? 'Tanlanmoqda…' : 'Tasodifiy tanlash'}</StageBtn>
        <StageBtn tone="glass" icon={Users} onClick={split} disabled={teamCount < 2 || students.length < teamCount}>{teamCount}ta guruhga bo‘lish</StageBtn>
        <div className="ml-auto flex flex-wrap items-center gap-4">
          <StageToggle checked={noRepeat} onChange={setNoRepeat}>Takrorlanmasin</StageToggle>
          {used.length > 0 && <button type="button" onClick={() => { setUsed([]); setPicked(null); setHighlight(null); }} className="inline-flex items-center gap-1 text-base font-bold text-amber-300 hover:underline"><RotateCcw size={18} /> Tozalash ({used.length})</button>}
        </div>
      </div>
      {teamCount < 2 && <p className="mt-2 text-sm font-semibold text-blue-200">Guruhlarga bo‘lish uchun 2–4 jamoa rejimini tanlang.</p>}

      {picked && <div className="mt-6"><WinnerReveal name={picked} onAgain={pickRandom} /></div>}

      {localGroups ? (
        <div className="mt-6">
          <div className={`grid gap-4 ${localGroups.length === 2 ? 'md:grid-cols-2' : localGroups.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'}`}>
            {localGroups.map((g, i) => (
              <div key={i} className="dp-pop rounded-3xl bg-white/[.06] p-4 ring-1 ring-white/15" style={{ animationDelay: `${i * 90}ms` }}>
                <div className="mb-3 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xl font-black text-white" style={{ background: STAGE_COLORS[i] }}>
                  <Users size={22} /> {i + 1}-jamoa • {g.length}
                </div>
                <ul className="space-y-1.5">
                  {g.map((s, k) => <li key={s} className="dp-letter flex items-center gap-2 text-lg font-bold text-white" style={{ animationDelay: `${(i * 4 + k) * 25}ms` }}><span className="h-2 w-2 rounded-full" style={{ background: STAGE_COLORS[i] }} />{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <StageBtn icon={saved ? CheckCircle2 : Save} onClick={() => { onGroups(localGroups); setSaved(true); }}>{saved ? 'Saqlandi' : 'Guruhlarni saqlash'}</StageBtn>
            <StageBtn tone="glass" icon={RotateCcw} onClick={split}>Qayta bo‘lish</StageBtn>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {students.map((s) => {
            const isHi = highlight === s;
            const isUsed = noRepeat && used.includes(s) && picked !== s;
            return (
              <div key={s}
                className={`relative overflow-hidden rounded-2xl px-4 py-3 text-lg font-bold transition-all duration-150 ${isHi ? 'z-10 scale-[1.08] bg-amber-400 text-ink shadow-[0_0_0_4px_rgba(220,174,74,.35),0_20px_50px_-10px_rgba(220,174,74,.8)]' : isUsed ? 'bg-white/[.03] text-white/25 line-through' : 'bg-white/[.07] text-white ring-1 ring-white/10'}`}>
                <span className="relative">{s}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- 2. Baraban: koshin doira, chiroqli gardish ---------- */
function WheelPicker({ students, onPicked }) {
  const [removed, setRemoved] = useState([]);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const names = students.filter((s) => !removed.includes(s));
  const n = names.length;
  const seg = n > 0 ? 360 / n : 360;
  const size = 560; const cx = size / 2; const cy = size / 2; const r = size / 2 - 34;
  const pt = (deg, rad) => { const a = (deg * Math.PI) / 180; return [cx + rad * Math.sin(a), cy - rad * Math.cos(a)]; };

  const spin = () => {
    if (spinning || n < 2) return;
    setWinner(null); setSpinning(true);
    const next = rotation + 360 * 7 + Math.random() * 360;
    setRotation(next);
    // pasayib boruvchi «chiq-chiq» ovozi
    let t = 0;
    for (let i = 0; i < 26; i++) { t += 40 + i * i * 0.55; if (t > 4500) break; timers.current.push(setTimeout(() => playSound('tick'), t)); }
    timers.current.push(setTimeout(() => {
      const pointerAngle = (360 - (next % 360)) % 360;
      const idx = Math.floor(pointerAngle / seg) % n;
      setWinner(names[idx]); setSpinning(false);
      onPicked && onPicked(names[idx]);
    }, 5200));
  };
  const fontSize = n > 24 ? 13 : n > 16 ? 15 : n > 10 ? 18 : 22;
  const bulbs = 24;

  if (n < 2) {
    return (
      <div className="rounded-3xl border-2 border-dashed border-white/20 p-10 text-center">
        <p className="text-xl font-bold text-blue-100">Baraban uchun kamida 2 ta o‘quvchi kerak.</p>
        {removed.length > 0 && <StageBtn className="mt-4" icon={RotateCcw} onClick={() => setRemoved([])}>Barchasini qaytarish</StageBtn>}
      </div>
    );
  }
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_360px]">
      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="pointer-events-none absolute inset-6 rounded-full bg-amber-400/25 blur-3xl" />
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-2 drop-shadow-[0_6px_10px_rgba(0,0,0,.45)]">
          <svg width="56" height="64" viewBox="0 0 56 64" aria-hidden="true">
            <path d="M28 60 L8 14 Q28 -2 48 14 Z" fill="#DCAE4A" stroke="#1B2440" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="28" cy="18" r="7" fill="#E2463F" stroke="#FBF7EF" strokeWidth="2.5" />
          </svg>
        </div>
        <svg viewBox={`0 0 ${size} ${size}`} className="relative h-auto w-full">
          <circle cx={cx} cy={cy} r={size / 2 - 4} fill="#1B2440" stroke="#DCAE4A" strokeWidth="6" />
          {Array.from({ length: bulbs }, (_, i) => {
            const [bx, by] = pt((360 / bulbs) * i, size / 2 - 18);
            return <circle key={i} cx={bx} cy={by} r="6" className={spinning ? (i % 2 ? 'dp-bulb-a' : 'dp-bulb-b') : ''} fill={i % 2 ? '#F2CF7A' : '#FBF7EF'} />;
          })}
          <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: `${cx}px ${cy}px`, transition: spinning ? 'transform 5s cubic-bezier(0.12, 0.7, 0.08, 1)' : 'none' }}>
            {names.map((name, i) => {
              const a0 = i * seg; const a1 = (i + 1) * seg;
              const [x0, y0] = pt(a0, r); const [x1, y1] = pt(a1, r);
              const mid = a0 + seg / 2;
              const label = name.length > 14 ? `${name.slice(0, 13)}…` : name;
              const ty = cy - r + 22; const flip = mid > 180;
              const isWin = winner === name && !spinning;
              return (
                <g key={name}>
                  <path d={`M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${seg > 180 ? 1 : 0} 1 ${x1},${y1} Z`} fill={STAGE_COLORS[i % STAGE_COLORS.length]} stroke="#F4EEE2" strokeOpacity=".55" strokeWidth="1.5" style={isWin ? { filter: 'brightness(1.35)' } : undefined} />
                  <g transform={`rotate(${mid} ${cx} ${cy})`}>
                    <text x={cx} y={ty} transform={`rotate(${flip ? 90 : -90} ${cx} ${ty})`} textAnchor={flip ? 'start' : 'end'} dominantBaseline="middle" fill="#fff" fontSize={fontSize} fontWeight="800">{label}</text>
                  </g>
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#DCAE4A" strokeWidth="3" />
          </g>
          <g transform={`translate(${cx} ${cy})`}>
            <circle r="52" fill="#FBF7EF" stroke="#DCAE4A" strokeWidth="5" />
            <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#DCAE4A" transform="rotate(45)" />
            <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#2F4C9A" />
            <path d="M-8 -14 L16 0 L-8 14 Z" fill="#FBF7EF" />
          </g>
        </svg>
      </div>
      <div className="space-y-4">
        <StageBtn icon={Disc3} onClick={spin} disabled={spinning} className="w-full py-5 text-2xl">{spinning ? 'Aylanmoqda…' : 'Aylantirish'}</StageBtn>
        {winner && !spinning && <WinnerReveal name={winner} onRemove={() => { setRemoved((x) => [...x, winner]); setWinner(null); }} removeLabel="Barabandan olib tashlash" />}
        <div className="rounded-2xl bg-white/[.07] p-4 text-lg font-bold text-blue-100 ring-1 ring-white/10">
          Barabanda: <b className="text-white">{n}</b> ta o‘quvchi
          {removed.length > 0 && <button type="button" onClick={() => setRemoved([])} className="ml-2 font-black text-amber-300 underline">qaytarish ({removed.length})</button>}
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Sehrli kartalar: aralashtiriladi, o‘quvchi kartani o‘zi tanlaydi ---------- */
function CardsPicker({ students, onPicked }) {
  const [noRepeat, setNoRepeat] = useState(true);
  const [used, setUsed] = useState([]);
  const pool = noRepeat ? students.filter((s) => !used.includes(s)) : students;
  const [deck, setDeck] = useState(() => shuffle(pool));
  const [flipped, setFlipped] = useState(null);
  const [shuffling, setShuffling] = useState(false);
  const [round, setRound] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const reshuffle = (list = pool) => {
    setFlipped(null); setShuffling(true);
    let k = 0;
    const tick = () => { playSound('tick'); if (++k < 6) timer.current = setTimeout(tick, 120); };
    tick();
    timer.current = setTimeout(() => { setDeck(shuffle(list)); setRound((r) => r + 1); setShuffling(false); }, 900);
  };
  useEffect(() => { reshuffle(noRepeat ? students.filter((s) => !used.includes(s)) : students); }, [noRepeat]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (i) => {
    if (flipped !== null || shuffling) return;
    setFlipped(i); playSound('flip');
    const name = deck[i];
    timer.current = setTimeout(() => {
      onPicked && onPicked(name);
      if (noRepeat) setUsed((u) => (u.includes(name) ? u : [...u, name]));
    }, 650);
  };
  const next = () => {
    const rest = noRepeat ? students.filter((s) => !used.includes(s)) : students;
    reshuffle(rest);
  };
  const cols = deck.length > 16 ? 'grid-cols-4 sm:grid-cols-6 lg:grid-cols-8' : deck.length > 8 ? 'grid-cols-4 sm:grid-cols-5 lg:grid-cols-6' : 'grid-cols-3 sm:grid-cols-4';

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <StageBtn icon={Shuffle} onClick={next} disabled={shuffling || pool.length === 0}>{shuffling ? 'Aralashtirilmoqda…' : 'Aralashtirish'}</StageBtn>
        <span className="text-lg font-bold text-blue-100">Bitta kartani bosing — kim chiqadi?</span>
        <div className="ml-auto flex items-center gap-4">
          <StageToggle checked={noRepeat} onChange={setNoRepeat}>Takrorlanmasin</StageToggle>
          {used.length > 0 && <button type="button" onClick={() => { setUsed([]); reshuffle(students); }} className="inline-flex items-center gap-1 text-base font-bold text-amber-300 hover:underline"><RotateCcw size={18} /> Tozalash ({used.length})</button>}
        </div>
      </div>
      {pool.length === 0 ? (
        <div className="mt-6 rounded-3xl border-2 border-dashed border-white/20 p-10 text-center text-xl font-bold text-blue-100">Hamma o‘quvchi tanlandi. «Tozalash»ni bosing.</div>
      ) : (
        <div className={`mt-6 grid gap-3 [perspective:1200px] ${cols}`}>
          {deck.map((name, i) => {
            const open = flipped === i;
            const dim = flipped !== null && !open;
            return (
              <button key={`${round}-${i}`} type="button" onClick={() => pick(i)} disabled={shuffling}
                className={`group relative aspect-[4/5] w-full ${shuffling ? 'dp-shuffle' : 'dp-deal'} ${dim ? 'opacity-40' : ''}`}
                style={{ animationDelay: shuffling ? `${(i % 7) * 40}ms` : `${i * 28}ms`, '--sx': `${((i * 37) % 9) - 4}`, '--sr': `${((i * 53) % 21) - 10}deg` }}
                aria-label={open ? name : `${i + 1}-karta`}>
                <span className={`absolute inset-0 rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] ${open ? '[transform:rotateY(180deg)]' : 'group-hover:-translate-y-1.5'}`}>
                  <span className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-2xl border-2 border-amber-300/70 bg-blue-800 [backface-visibility:hidden]">
                    <span className="dp-girih absolute inset-0 opacity-80" />
                    <span className="absolute inset-2 rounded-xl border border-amber-300/50" />
                    <StarTile size={42} color="#DCAE4A" className="relative transition group-hover:rotate-45" />
                    <span className="absolute bottom-2 right-3 text-sm font-black text-amber-200/80">{i + 1}</span>
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-amber-300 bg-paper p-2 text-center text-base font-black leading-tight text-ink [backface-visibility:hidden] [transform:rotateY(180deg)] md:text-lg">
                    {name}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
      {flipped !== null && deck[flipped] && (
        <div className="mt-6"><WinnerReveal name={deck[flipped]} onAgain={next} againLabel="Keyingi karta" /></div>
      )}
    </div>
  );
}

/* ---------- 4. Orbita: ismlar quyosh atrofida aylanadi, biri markazga tortiladi ---------- */
function OrbitPicker({ students, onPicked }) {
  const [noRepeat, setNoRepeat] = useState(true);
  const [used, setUsed] = useState([]);
  const pool = noRepeat ? students.filter((s) => !used.includes(s)) : students;
  const [phase, setPhase] = useState('idle'); // idle | spin | pull | done
  const [chosen, setChosen] = useState(null);
  const [pulledIdx, setPulledIdx] = useState(null);
  const wrapRef = useRef(null);
  const pills = useRef([]);
  const state = useRef({ angle: 0, speed: 0.12, target: 0.12, raf: 0, last: 0 });

  const rings = useMemo(() => {
    const list = pool.map((name, i) => ({ name, i }));
    const ringCount = list.length > 18 ? 3 : list.length > 8 ? 2 : 1;
    const out = Array.from({ length: ringCount }, () => []);
    list.forEach((x, k) => out[k % ringCount].push(x));
    const radii = ringCount === 1 ? [0.7] : ringCount === 2 ? [0.5, 0.92] : [0.36, 0.65, 0.94];
    return out.map((items, ri) => ({ items, radius: radii[ri], dir: ri % 2 ? -1 : 1 }));
  }, [pool.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const st = state.current;
    const loop = (t) => {
      const dt = st.last ? Math.min(48, t - st.last) : 16;
      st.last = t;
      st.speed += (st.target - st.speed) * 0.035;
      st.angle += st.speed * dt * 0.06;
      const w = wrapRef.current;
      if (w) {
        const Rx = w.clientWidth / 2 - 70;
        const Ry = w.clientHeight / 2 - 22;
        rings.forEach((ring, ri) => {
          ring.items.forEach((it, k) => {
            const el = pills.current[it.i];
            if (!el || el.dataset.pulled === '1') return;
            const a = ((st.angle * ring.dir) + (360 / ring.items.length) * k + ri * 17) * (Math.PI / 180);
            el.style.transform = `translate(-50%, -50%) translate(${Math.cos(a) * Rx * ring.radius}px, ${Math.sin(a) * Ry * ring.radius}px)`;
          });
        });
      }
      st.raf = requestAnimationFrame(loop);
    };
    st.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(st.raf);
  }, [rings]);

  const start = () => {
    if (phase === 'spin' || phase === 'pull' || pool.length === 0) return;
    pills.current.forEach((el) => { if (el) { el.dataset.pulled = ''; el.style.transition = ''; } });
    setChosen(null); setPulledIdx(null); setPhase('spin');
    const st = state.current;
    st.target = 2.6;
    let k = 0;
    const ticker = setInterval(() => { playSound('tick'); if (++k > 14) clearInterval(ticker); }, 180);
    setTimeout(() => { st.target = 0.05; }, 1700);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * pool.length);
      const el = pills.current[idx];
      setPhase('pull'); setPulledIdx(idx);
      if (el) {
        el.dataset.pulled = '1';
        el.style.transition = 'transform 1s cubic-bezier(.2,.9,.25,1.2)';
        el.style.transform = 'translate(-50%, -50%) translate(0px, 0px) scale(1.9)';
      }
      setTimeout(() => {
        const name = pool[idx];
        setChosen(name); setPhase('done'); state.current.target = 0.12;
        onPicked && onPicked(name);
      }, 1050);
    }, 3300);
  };
  const removeChosen = () => {
    if (!chosen) return;
    setUsed((u) => (u.includes(chosen) ? u : [...u, chosen]));
    setChosen(null); setPulledIdx(null); setPhase('idle');
  };

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1fr_340px]">
      <div ref={wrapRef} className="relative mx-auto aspect-[4/3] w-full max-w-[760px] select-none">
        {rings.map((ring, ri) => (
          <div key={ri} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-amber-200/25"
            style={{ width: `calc((100% - 140px) * ${ring.radius})`, height: `calc((100% - 44px) * ${ring.radius})` }} />
        ))}
        <div className={`absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${phase === 'spin' ? 'dp-sun-fast' : 'dp-sun'}`}>
          <span className="absolute inset-0 rounded-full bg-amber-400/40 blur-2xl" />
          <Rosette size={112} color="#F2CF7A" inner="#7FCFC4" className={phase === 'spin' ? 'dp-spin-fast' : 'dp-spin-slow'} />
        </div>
        {pool.map((name, i) => (
          <span key={name} ref={(el) => { pills.current[i] = el; }}
            className={`absolute left-1/2 top-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-black text-white shadow-[0_0_24px_-4px_currentColor] ${pulledIdx === i ? 'dp-orbit-win z-20' : phase === 'pull' || phase === 'done' ? 'dp-orbit-fade' : ''}`}
            style={{ background: STAGE_COLORS[i % STAGE_COLORS.length], color: '#fff' }}>
            {name}
          </span>
        ))}
        {pool.length === 0 && <div className="absolute inset-0 flex items-center justify-center text-center text-xl font-bold text-blue-100">Hamma tanlandi — «Tozalash»</div>}
      </div>
      <div className="space-y-4">
        <StageBtn icon={Orbit} onClick={start} disabled={phase === 'spin' || phase === 'pull' || pool.length === 0} className="w-full py-5 text-2xl">
          {phase === 'spin' ? 'Aylanmoqda…' : phase === 'pull' ? 'Tortilmoqda…' : 'Orbitani boshlash'}
        </StageBtn>
        <StageToggle checked={noRepeat} onChange={(v) => { setNoRepeat(v); setChosen(null); setPhase('idle'); }}>Takrorlanmasin</StageToggle>
        {chosen && <WinnerReveal name={chosen} onRemove={noRepeat ? removeChosen : null} removeLabel="Orbitadan chiqarish" onAgain={() => { if (noRepeat) removeChosen(); setTimeout(start, 50); }} />}
        <div className="rounded-2xl bg-white/[.07] p-4 text-lg font-bold text-blue-100 ring-1 ring-white/10">
          Orbitada: <b className="text-white">{pool.length}</b> ta o‘quvchi
          {used.length > 0 && <button type="button" onClick={() => { setUsed([]); setChosen(null); setPhase('idle'); }} className="ml-2 font-black text-amber-300 underline">qaytarish ({used.length})</button>}
        </div>
      </div>
    </div>
  );
}

/* ---------- Yangi tanlash usullari (2026-12): Ot poygasi, Lotereya, Bek sakraydi ---------- */
function usePickPool(students) {
  const [noRepeat, setNoRepeat] = useState(true);
  const [used, setUsed] = useState([]);
  const pool = noRepeat ? students.filter((s) => !used.includes(s)) : students;
  const markUsed = (n) => setUsed((u) => (u.includes(n) ? u : [...u, n]));
  return { noRepeat, setNoRepeat, used, setUsed, pool, markUsed };
}

function PickSide({ P, label, btnIcon, btnText, busy, onStart, chosen, onAgain, removeLabel, onReset }) {
  return (
    <div className="space-y-4">
      <StageBtn icon={btnIcon} onClick={onStart} disabled={busy || P.pool.length === 0} className="w-full py-5 text-2xl">{btnText}</StageBtn>
      <StageToggle checked={P.noRepeat} onChange={(v) => { P.setNoRepeat(v); onReset(); }}>Takrorlanmasin</StageToggle>
      {chosen && !busy && <WinnerReveal name={chosen} compact onAgain={onAgain} removeLabel={removeLabel} />}
      <div className="rounded-2xl bg-white/[.07] p-4 text-lg font-bold text-blue-100 ring-1 ring-white/10">
        {label}: <b className="text-white">{P.pool.length}</b> ta o‘quvchi
        {P.used.length > 0 && <button type="button" onClick={() => { P.setUsed([]); onReset(); }} className="ml-2 font-black text-amber-300 underline">qaytarish ({P.used.length})</button>}
      </div>
      {P.pool.length === 0 && <p className="rounded-2xl bg-anor-500/20 p-4 text-lg font-bold text-anor-100">{students0(P)}</p>}
    </div>
  );
}
const students0 = (P) => (P.used.length ? 'Hamma tanlandi — «qaytarish»ni bosing.' : 'Avval sinf ro‘yxatini kiriting.');

/* Ot poygasi: 8 tagacha o‘quvchi yo‘lakda chopadi, birinchi marraga yetgan javob beradi */
const RACE_MAX = 8;
const RACE_COLORS = ['#DCAE4A', '#2A9D8F', '#3D60B0', '#C4503F', '#775C9E', '#E08A3C', '#1E7A6E', '#B3507E'];
function RacePicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [runners, setRunners] = useState(() => shuffle(P.pool).slice(0, RACE_MAX));
  const [phase, setPhase] = useState('idle');
  const [chosen, setChosen] = useState(null);
  const [winIdx, setWinIdx] = useState(-1);
  const refs = useRef([]);
  const raf = useRef(0);
  const poolKey = P.pool.join('|');
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => { if (phase !== 'run') { setRunners(shuffle(P.pool).slice(0, RACE_MAX)); setWinIdx(-1); } }, [poolKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const place = (i, p) => { const el = refs.current[i]; if (el) { el.style.left = `${p * 100}%`; el.style.transform = `translate(-${p * 100}%, -50%)`; } };
  const reset = () => { setChosen(null); setPhase('idle'); setWinIdx(-1); runners.forEach((_, i) => place(i, 0)); };
  const start = (list = runners) => {
    if (phase === 'run' || !list.length) return;
    list.forEach((_, i) => place(i, 0));
    const w = Math.floor(Math.random() * list.length);
    const T = list.map((_, i) => (i === w ? 4300 : 5300 + Math.random() * 2800));
    const seeds = list.map(() => Math.random() * 6.28);
    setPhase('run'); setChosen(null); setWinIdx(-1);
    let ticks = 0;
    const tk = setInterval(() => { playSound('tick'); if (++ticks > 18) clearInterval(tk); }, 230);
    const t0 = performance.now();
    const step = (t) => {
      const el = t - t0;
      list.forEach((_, i) => {
        const k = Math.min(1, el / T[i]);
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        place(i, Math.max(0, Math.min(1, e + Math.sin(k * 9 + seeds[i]) * 0.05 * k * (1 - k) * 4)));
      });
      if (el < T[w]) raf.current = requestAnimationFrame(step);
      else {
        clearInterval(tk); place(w, 1);
        setWinIdx(w); setPhase('done'); setChosen(list[w]); onPicked && onPicked(list[w]);
      }
    };
    raf.current = requestAnimationFrame(step);
  };
  const again = () => {
    let next = runners;
    if (P.noRepeat && chosen) { P.markUsed(chosen); next = shuffle(P.pool.filter((x) => x !== chosen)).slice(0, RACE_MAX); setRunners(next); }
    setChosen(null); setPhase('idle');
    setTimeout(() => start(next), 80);
  };
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="rounded-[2rem] bg-[#2B5A3F] p-3 ring-1 ring-white/15 md:p-4">
        <div className="space-y-2">
          {runners.map((name, i) => (
            <div key={name} className="relative h-14 overflow-hidden rounded-xl bg-[#3C7A55] md:h-16">
              <div className="absolute inset-y-0 left-0 w-10 border-r-2 border-dashed border-white/40 bg-black/10 text-center text-lg font-black leading-[3.5rem] text-white/70 md:leading-[4rem]">{i + 1}</div>
              <div className="absolute inset-y-0 right-0 w-5" style={{ backgroundImage: 'repeating-conic-gradient(#fff 0 25%, #1B2440 0 50%)', backgroundSize: '10px 10px' }} />
              <div className="absolute inset-y-0 left-12 right-7">
                <span ref={(el) => { refs.current[i] = el; }} className={`absolute top-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 text-base font-black text-white shadow-lg md:text-lg ${winIdx === i ? 'ring-4 ring-amber-300' : ''}`}
                  style={{ left: 0, transform: 'translate(0, -50%)', background: RACE_COLORS[i % RACE_COLORS.length] }}>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-xl ${phase === 'run' ? 'dp-gallop' : ''}`}>🐎</span>{name}
                </span>
              </div>
            </div>
          ))}
          {!runners.length && <div className="p-10 text-center text-xl font-bold text-white/80">{students0(P)}</div>}
        </div>
        {P.pool.length > RACE_MAX && <p className="mt-3 text-center text-sm font-bold text-white/70">Har poygaga {RACE_MAX} ta o‘quvchi tasodifiy chiqadi</p>}
      </div>
      <PickSide P={P} label="Poygada qatnashadi" btnIcon={Flag} btnText={phase === 'run' ? 'Chopmoqda…' : 'Poygani boshlash'} busy={phase === 'run'}
        onStart={() => start()} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* Lotereya: sharlar baraban ichida aralashadi, bittasi tashqariga chiqadi */
function LotteryPicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [phase, setPhase] = useState('idle');
  const [chosen, setChosen] = useState(null);
  const [out, setOut] = useState(-1);
  const boxRef = useRef(null);
  const refs = useRef([]);
  const sim = useRef({ balls: [], energy: 0.6, raf: 0 });
  const poolKey = P.pool.join('|');
  useEffect(() => {
    sim.current.balls = P.pool.map(() => ({ x: (Math.random() - 0.5) * 120, y: (Math.random() - 0.5) * 120, vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2 }));
    setOut(-1);
  }, [poolKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const st = sim.current;
    const loop = () => {
      const box = boxRef.current;
      if (box) {
        const R = box.clientWidth / 2 - 30;
        st.balls.forEach((b, i) => {
          if (b.out) return;
          b.vx += (Math.random() - 0.5) * st.energy; b.vy += (Math.random() - 0.5) * st.energy + (st.energy < 1 ? 0.08 : 0);
          b.vx *= 0.97; b.vy *= 0.97; b.x += b.vx; b.y += b.vy;
          const d = Math.hypot(b.x, b.y);
          if (d > R) {
            const nx = b.x / d; const ny = b.y / d;
            b.x = nx * R; b.y = ny * R;
            const dot = b.vx * nx + b.vy * ny;
            b.vx -= 1.8 * dot * nx; b.vy -= 1.8 * dot * ny;
          }
          const el = refs.current[i];
          if (el) el.style.transform = `translate(-50%, -50%) translate(${b.x}px, ${b.y}px)`;
        });
      }
      st.raf = requestAnimationFrame(loop);
    };
    st.raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(st.raf);
  }, []);
  const reset = () => { setChosen(null); setPhase('idle'); setOut(-1); sim.current.balls.forEach((b) => { b.out = false; }); };
  const start = () => {
    if (phase === 'mix' || !P.pool.length) return;
    reset();
    setPhase('mix');
    const st = sim.current;
    st.energy = 7;
    let ticks = 0;
    const tk = setInterval(() => { playSound('tick'); if (++ticks > 12) clearInterval(tk); }, 190);
    setTimeout(() => {
      st.energy = 0.6;
      const idx = Math.floor(Math.random() * P.pool.length);
      const b = st.balls[idx]; const el = refs.current[idx];
      if (b) b.out = true;
      if (el) {
        const h = boxRef.current ? boxRef.current.clientWidth / 2 : 200;
        el.style.transition = 'transform .9s cubic-bezier(.3,1.3,.5,1)';
        el.style.transform = `translate(-50%, -50%) translate(0px, ${h + 46}px) scale(1.5)`;
        setTimeout(() => { if (el) el.style.transition = ''; }, 950);
      }
      setOut(idx);
      setTimeout(() => { const name = P.pool[idx]; setChosen(name); setPhase('done'); onPicked && onPicked(name); }, 950);
    }, 2500);
  };
  const again = () => { if (P.noRepeat && chosen) P.markUsed(chosen); setChosen(null); setPhase('idle'); setTimeout(start, 120); };
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="relative mx-auto w-full max-w-[460px] pb-24">
        <div ref={boxRef} className={`relative aspect-square w-full rounded-full bg-gradient-to-br from-white/15 to-white/[.03] ring-[10px] ring-amber-300/70 ${phase === 'mix' ? 'dp-shake-soft' : ''}`}
          style={{ boxShadow: 'inset 0 0 60px rgba(255,255,255,.12), 0 30px 60px -30px rgba(0,0,0,.6)' }}>
          <div className="pointer-events-none absolute left-[18%] top-[12%] h-[22%] w-[30%] rounded-full bg-white/15 blur-md" />
          {P.pool.map((name, i) => (
            <span key={name} ref={(el) => { refs.current[i] = el; }} title={name}
              className={`absolute left-1/2 top-1/2 flex h-14 w-14 items-center justify-center rounded-full text-center text-[11px] font-black leading-tight text-white shadow-[inset_-6px_-8px_12px_rgba(0,0,0,.25),0_6px_12px_-6px_rgba(0,0,0,.6)] ${out === i ? 'z-20 ring-4 ring-amber-300' : ''} ${out >= 0 && out !== i ? 'opacity-50' : ''}`}
              style={{ background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,.55), transparent 40%), ${STAGE_COLORS[i % STAGE_COLORS.length]}` }}>
              <span className="max-w-[3rem] truncate px-0.5">{name.split(' ')[0]}</span>
            </span>
          ))}
        </div>
        <div className="absolute bottom-6 left-1/2 h-16 w-20 -translate-x-1/2 rounded-b-2xl bg-white/10 ring-1 ring-white/20" />
      </div>
      <PickSide P={P} label="Barabanda" btnIcon={Dices} btnText={phase === 'mix' ? 'Aralashmoqda…' : 'Sharni chiqarish'} busy={phase === 'mix'}
        onStart={start} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* ============================================================
   Yangi tanlash usullari (2026-12-15): Omad avtomati, Sharlar, Yong‘oq tushadi
   ============================================================ */

/* Omad avtomati: o‘rtadagi baraban ismlar bo‘ylab aylanadi, yon barabanlar «omad» belgilarini aylantiradi */
const SLOT_ICONS = ['⭐', '🍇', '🍉', '🌙', '🍎', '🔔', '💎', '🍒'];
const SLOT_H = 96;
function SlotPicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [phase, setPhase] = useState('idle');
  const [chosen, setChosen] = useState(null);
  const [strip, setStrip] = useState([]);
  const [pos, setPos] = useState(0);
  const [dur, setDur] = useState(0);
  const [side, setSide] = useState([0, 3]);
  const [lever, setLever] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { if (phase === 'idle') { setStrip(P.pool.length ? [...P.pool] : []); setPos(0); setDur(0); } }, [P.pool.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => { setChosen(null); setPhase('idle'); setDur(0); setPos(0); setStrip([...P.pool]); };
  const start = () => {
    if (phase === 'spin' || !P.pool.length) return;
    setChosen(null); setPhase('spin'); setLever(true);
    timers.current.push(setTimeout(() => setLever(false), 450));
    const N = P.pool.length;
    const win = Math.floor(Math.random() * N);
    const loops = Math.max(4, Math.ceil(36 / N));
    const base = shuffle(P.pool.filter((_, i) => i !== win));
    const seq = [];
    for (let l = 0; l < loops; l++) seq.push(...shuffle(P.pool));
    seq.push(...base.slice(0, 2), P.pool[win], ...base.slice(2, 4));
    const target = seq.length - 3;
    setStrip(seq); setDur(0); setPos(0);
    requestAnimationFrame(() => requestAnimationFrame(() => { setDur(3600); setPos(target); }));
    let t = 0;
    for (let k = 0; k < 26; k++) { t += 40 + k * k * 0.32; timers.current.push(setTimeout(() => playSound('tick'), t)); }
    const jackpot = Math.random() < 0.5;
    timers.current.push(setTimeout(() => setSide([Math.floor(Math.random() * 8), Math.floor(Math.random() * 8)]), 1500));
    timers.current.push(setTimeout(() => setSide(jackpot ? [0, 0] : [Math.floor(Math.random() * 8), Math.floor(Math.random() * 8)]), 3000));
    timers.current.push(setTimeout(() => { const name = P.pool[win]; setChosen(name); setPhase('done'); onPicked && onPicked(name); }, 3750));
  };
  const again = () => { if (P.noRepeat && chosen) P.markUsed(chosen); setChosen(null); setPhase('idle'); timers.current.push(setTimeout(start, 140)); };
  const Side = ({ k }) => (
    <div className="flex h-[96px] w-20 items-center justify-center rounded-xl bg-white text-5xl shadow-inner ring-2 ring-amber-700/40">
      <span key={`${k}-${side[k]}-${phase}`} className={phase === 'spin' ? 'dp-slot-blur' : 'dp-pop'}>{SLOT_ICONS[side[k] % SLOT_ICONS.length]}</span>
    </div>
  );
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="relative mx-auto w-full max-w-[640px]">
        <div className="relative rounded-[2.5rem] bg-gradient-to-b from-anor-500 to-anor-600 p-5 pt-3 shadow-[0_30px_60px_-25px_rgba(0,0,0,.7),inset_0_2px_0_rgba(255,255,255,.3)] ring-4 ring-amber-300">
          <div className="mb-3 flex items-center justify-center gap-2">
            {Array.from({ length: 9 }, (_, i) => <span key={i} className={`h-3 w-3 rounded-full ${phase === 'spin' ? (i % 2 ? 'dp-bulb-a' : 'dp-bulb-b') : ''} bg-amber-200 shadow-[0_0_10px_rgba(253,224,71,.9)]`} />)}
          </div>
          <div className="mb-3 text-center text-2xl font-black tracking-widest text-amber-200 drop-shadow">OMAD AVTOMATI</div>
          <div className="flex items-center gap-3 rounded-[1.75rem] bg-ink/90 p-3 ring-4 ring-amber-400/80">
            <Side k={0} />
            <div className="relative h-[96px] flex-1 overflow-hidden rounded-xl bg-white shadow-inner ring-2 ring-amber-700/40">
              <div style={{ transform: `translateY(${-pos * SLOT_H}px)`, transition: dur ? `transform ${dur}ms cubic-bezier(.12,.72,.18,1)` : 'none' }}>
                {strip.map((n, i) => (
                  <div key={i} className={`flex h-[96px] items-center justify-center px-3 text-center text-3xl font-black md:text-4xl ${phase === 'done' && i === pos ? 'text-anor-600' : 'text-ink'}`}>
                    <span className="truncate">{seatShort(n)}</span>
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/25 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/25 to-transparent" />
            </div>
            <Side k={1} />
          </div>
          {phase === 'done' && side[0] === 0 && side[1] === 0 && <div className="dp-pop mt-3 text-center text-xl font-black text-amber-200">⭐ JEKPOT! ⭐ Ikki yulduz — bonus savol!</div>}
          <div className="mt-4 flex justify-center"><div className="h-4 w-40 rounded-full bg-ink/60 ring-2 ring-amber-300/60" /></div>
        </div>
        <button type="button" onClick={start} disabled={phase === 'spin' || !P.pool.length} aria-label="Dastakni tortish"
          className="absolute -right-3 top-16 hidden h-48 w-10 origin-bottom md:block">
          <span className={`absolute bottom-0 left-1/2 h-40 w-3 -translate-x-1/2 rounded-full bg-gradient-to-b from-slate-200 to-slate-500 transition-transform duration-300 ${lever ? 'scale-y-50' : ''}`} style={{ transformOrigin: 'bottom' }} />
          <span className={`absolute left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-anor-500 ring-4 ring-amber-300 transition-all duration-300 ${lever ? 'top-[5.5rem]' : 'top-0'}`} />
        </button>
      </div>
      <PickSide P={P} label="Avtomatda" btnIcon={Gem} btnText={phase === 'spin' ? 'Aylanmoqda…' : 'Dastakni tortish'} busy={phase === 'spin'}
        onStart={start} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* Sharlar: ismli sharlar osmonda suzadi, nishon ular ustida yuradi va bittasini yoradi */
const BALLOON_COLORS = ['#C4503F', '#2A9D8F', '#DCAE4A', '#3D60B0', '#B3507E', '#E08A3C', '#1E7A6E', '#775C9E'];
function BalloonPicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [phase, setPhase] = useState('idle');
  const [chosen, setChosen] = useState(null);
  const [aim, setAim] = useState(-1);
  const [popped, setPopped] = useState(-1);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const list = P.pool.slice(0, 30);
  const layout = useMemo(() => {
    const n = list.length; const cols = n <= 8 ? 4 : n <= 15 ? 5 : 6; const rows = Math.ceil(n / cols);
    return list.map((name, i) => {
      const c = i % cols; const r = Math.floor(i / cols);
      return { name, x: ((c + 0.5) / cols) * 100 + (r % 2 ? 4 : -4) + (Math.random() - 0.5) * 3, y: ((r + 0.5) / rows) * 82 + 4 + (Math.random() - 0.5) * 4, d: (i * 0.37) % 3, col: BALLOON_COLORS[i % BALLOON_COLORS.length] };
    });
  }, [list.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => { setChosen(null); setPhase('idle'); setAim(-1); setPopped(-1); };
  const start = () => {
    if (phase === 'aim' || !list.length) return;
    reset(); setPhase('aim');
    const win = Math.floor(Math.random() * list.length);
    let t = 0; const steps = 18;
    for (let k = 0; k < steps; k++) {
      t += 110 + k * k * 2.2;
      const last = k === steps - 1;
      const idx = last ? win : Math.floor(Math.random() * list.length);
      timers.current.push(setTimeout(() => { setAim(idx); playSound('tick'); }, t));
    }
    timers.current.push(setTimeout(() => { setPopped(win); playSound('pop'); }, t + 550));
    timers.current.push(setTimeout(() => { const name = list[win]; setChosen(name); setPhase('done'); onPicked && onPicked(name); }, t + 1100));
  };
  const again = () => { if (P.noRepeat && chosen) P.markUsed(chosen); reset(); timers.current.push(setTimeout(start, 140)); };
  const a = aim >= 0 ? layout[aim] : null;
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-300 via-sky-200 to-amber-100 ring-4 ring-white/20">
        <div className="pointer-events-none absolute left-[8%] top-[10%] h-10 w-28 rounded-full bg-white/80 blur-[2px]" />
        <div className="pointer-events-none absolute right-[12%] top-[22%] h-8 w-20 rounded-full bg-white/70 blur-[2px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-t from-firuza-600/60 to-transparent" />
        {layout.map((b, i) => (
          <div key={b.name} className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%`, transform: 'translate(-50%,-50%)' }}>
            {popped === i ? (
              <div className="relative">
                {Array.from({ length: 12 }, (_, k) => <span key={k} className="dp-burst absolute left-1/2 top-1/2 h-3 w-3 rounded-sm" style={{ background: b.col, '--bx': `${Math.cos(k / 12 * 6.28) * 90}px`, '--by': `${Math.sin(k / 12 * 6.28) * 90}px` }} />)}
                <span className="dp-pop block whitespace-nowrap rounded-2xl bg-white px-4 py-2 text-2xl font-black text-ink shadow-xl ring-4 ring-amber-300">{seatShort(b.name)}</span>
              </div>
            ) : (
              <div className={`dp-bob flex flex-col items-center transition ${popped >= 0 ? 'opacity-40' : ''}`} style={{ animationDelay: `${-b.d}s` }}>
                <div className="relative flex h-[4.5rem] w-16 items-center justify-center rounded-[50%_50%_48%_48%] text-center shadow-[inset_-8px_-10px_14px_rgba(0,0,0,.2)]" style={{ background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.7), transparent 32%), ${b.col}` }}>
                  <span className="max-w-[3.6rem] truncate px-1 text-xs font-black leading-tight text-white drop-shadow">{personParts(b.name).first}</span>
                  <span className="absolute -bottom-1.5 left-1/2 h-2 w-2.5 -translate-x-1/2 rotate-45" style={{ background: b.col }} />
                </div>
                <svg width="10" height="30" viewBox="0 0 10 30" className="opacity-60"><path d="M5 0 Q0 8 5 15 Q10 22 5 30" stroke="#1B2440" strokeWidth="1.2" fill="none" /></svg>
              </div>
            )}
          </div>
        ))}
        {a && popped < 0 && (
          <div className="pointer-events-none absolute z-10 transition-all duration-150" style={{ left: `${a.x}%`, top: `${a.y}%`, transform: 'translate(-50%,-62%)' }}>
            <svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="34" fill="none" stroke="#C4503F" strokeWidth="4" /><circle cx="46" cy="46" r="6" fill="#C4503F" /><path d="M46 2 V22 M46 70 V90 M2 46 H22 M70 46 H90" stroke="#C4503F" strokeWidth="4" strokeLinecap="round" /></svg>
          </div>
        )}
      </div>
      <PickSide P={P} label="Osmonda" btnIcon={Crosshair} btnText={phase === 'aim' ? 'Nishonga olinmoqda…' : 'Sharni yorish'} busy={phase === 'aim'}
        onStart={start} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* Yong‘oq tushadi (Plinko): yong‘oq mixlar orasidan sakrab tushadi va bitta uyachaga tushadi.
   Adolatli: ismlar har gal uyachalarga tasodifiy joylanadi. */
const PLINKO_SLOTS = 8;
function PlinkoPicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [phase, setPhase] = useState('idle');
  const [chosen, setChosen] = useState(null);
  const [slots, setSlots] = useState(() => shuffle(P.pool).slice(0, PLINKO_SLOTS));
  const [hit, setHit] = useState(-1);
  const cvs = useRef(null);
  const st = useRef({ raf: 0, ball: null });
  const W = 640; const H = 520;
  const pegs = useMemo(() => {
    const out = []; const rows = 9; const gap = W / (PLINKO_SLOTS + 1);
    for (let r = 0; r < rows; r++) {
      const n = r % 2 ? PLINKO_SLOTS : PLINKO_SLOTS + 1; const off = r % 2 ? gap : gap / 2;
      for (let k = 0; k < n; k++) out.push({ x: off + k * gap, y: 70 + r * 40 });
    }
    return out;
  }, []);
  useEffect(() => { if (phase === 'idle') setSlots(shuffle(P.pool).slice(0, PLINKO_SLOTS)); }, [P.pool.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const draw = (ball) => {
    const c = cvs.current; if (!c) return; const g = c.getContext('2d');
    g.clearRect(0, 0, W, H);
    pegs.forEach((p) => { g.beginPath(); g.arc(p.x, p.y, 6, 0, 7); g.fillStyle = '#E8C673'; g.fill(); g.beginPath(); g.arc(p.x - 1.5, p.y - 1.5, 2.2, 0, 7); g.fillStyle = '#FFF6D8'; g.fill(); });
    const sw = W / PLINKO_SLOTS;
    for (let k = 0; k <= PLINKO_SLOTS; k++) { g.fillStyle = '#E8C673'; g.fillRect(k * sw - 2, H - 92, 4, 92); }
    if (ball) {
      g.save(); g.translate(ball.x, ball.y); g.rotate(ball.a);
      g.beginPath(); g.ellipse(0, 0, 13, 11, 0, 0, 7); g.fillStyle = '#9A6A35'; g.fill();
      g.strokeStyle = '#6B4522'; g.lineWidth = 2; g.beginPath(); g.moveTo(-10, 0); g.quadraticCurveTo(0, -6, 10, 0); g.stroke();
      g.beginPath(); g.moveTo(-8, 5); g.quadraticCurveTo(0, 0, 8, 5); g.stroke(); g.restore();
    }
  };
  useEffect(() => { draw(null); return () => cancelAnimationFrame(st.current.raf); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => { cancelAnimationFrame(st.current.raf); setChosen(null); setPhase('idle'); setHit(-1); setSlots(shuffle(P.pool).slice(0, PLINKO_SLOTS)); draw(null); };
  const start = () => {
    if (phase === 'drop' || !P.pool.length) return;
    cancelAnimationFrame(st.current.raf);
    const order = shuffle(P.pool).slice(0, PLINKO_SLOTS);
    setSlots(order); setChosen(null); setHit(-1); setPhase('drop');
    const ball = { x: W / 2 + (Math.random() - 0.5) * 60, y: 20, vx: (Math.random() - 0.5) * 1.5, vy: 0, a: 0 };
    let lastTick = 0;
    const step = (now) => {
      for (let s = 0; s < 2; s++) {
        ball.vy += 0.16; ball.x += ball.vx; ball.y += ball.vy; ball.a += ball.vx * 0.05;
        if (ball.x < 14) { ball.x = 14; ball.vx = Math.abs(ball.vx) * 0.6; }
        if (ball.x > W - 14) { ball.x = W - 14; ball.vx = -Math.abs(ball.vx) * 0.6; }
        pegs.forEach((p) => {
          const dx = ball.x - p.x; const dy = ball.y - p.y; const d = Math.hypot(dx, dy);
          if (d < 19 && d > 0) {
            const nx = dx / d; const ny = dy / d; ball.x = p.x + nx * 19; ball.y = p.y + ny * 19;
            const dot = ball.vx * nx + ball.vy * ny; ball.vx = (ball.vx - 1.6 * dot * nx) * 0.82 + (Math.random() - 0.5) * 0.8; ball.vy = (ball.vy - 1.6 * dot * ny) * 0.6;
            if (now - lastTick > 70) { playSound('peg'); lastTick = now; }
          }
        });
        if (ball.y > H - 92) {
          const sw = W / PLINKO_SLOTS; const k = Math.floor(ball.x / sw); const left = k * sw + 2; const right = (k + 1) * sw - 2;
          if (ball.x < left + 13) { ball.x = left + 13; ball.vx = Math.abs(ball.vx) * 0.4; }
          if (ball.x > right - 13) { ball.x = right - 13; ball.vx = -Math.abs(ball.vx) * 0.4; }
        }
        if (ball.y > H - 14) { ball.y = H - 14; ball.vy = 0; ball.vx *= 0.8; }
      }
      draw(ball);
      if (ball.y >= H - 14 && Math.abs(ball.vx) < 0.15) {
        const k = Math.min(PLINKO_SLOTS - 1, Math.max(0, Math.floor(ball.x / (W / PLINKO_SLOTS))));
        const name = order[k % order.length];
        setHit(k); playSound('win');
        setTimeout(() => { setChosen(name); setPhase('done'); onPicked && onPicked(name); }, 500);
        return;
      }
      st.current.raf = requestAnimationFrame(step);
    };
    st.current.raf = requestAnimationFrame(step);
  };
  const again = () => { if (P.noRepeat && chosen) P.markUsed(chosen); setChosen(null); setPhase('idle'); setTimeout(start, 140); };
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div className="relative mx-auto w-full max-w-[640px] overflow-hidden rounded-[2rem] bg-gradient-to-b from-blue-900 to-ink p-3 ring-4 ring-amber-300/70">
        <canvas ref={cvs} width={W} height={H} className="block h-auto w-full" />
        <div className="absolute inset-x-3 bottom-3 grid" style={{ gridTemplateColumns: `repeat(${PLINKO_SLOTS}, 1fr)` }}>
          {Array.from({ length: PLINKO_SLOTS }, (_, k) => {
            const n = slots[k % Math.max(1, slots.length)];
            return (
              <div key={k} className={`mx-0.5 flex h-[4.5rem] items-end justify-center rounded-b-xl pb-1.5 transition ${hit === k ? 'bg-amber-300/90' : 'bg-white/5'}`}>
                <span className={`max-w-full truncate px-0.5 text-center text-[11px] font-black leading-tight md:text-sm ${hit === k ? 'text-ink' : 'text-blue-100'}`} style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', maxHeight: '4rem' }}>{n ? personParts(n).first : ''}</span>
              </div>
            );
          })}
        </div>
      </div>
      <PickSide P={P} label="O‘yinda" btnIcon={Nut} btnText={phase === 'drop' ? 'Tushmoqda…' : 'Yong‘oqni tashlash'} busy={phase === 'drop'}
        onStart={start} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* Bek sakraydi: sinf maskoti ismlar ustida sakrab yuradi va bittasida to‘xtaydi */
function BekPicker({ students, onPicked }) {
  const P = usePickPool(students);
  const [phase, setPhase] = useState('idle');
  const [at, setAt] = useState(-1);
  const [hop, setHop] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [pos, setPos] = useState(null);
  const wrapRef = useRef(null);
  const tiles = useRef([]);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const el = tiles.current[at]; const w = wrapRef.current;
    if (!el || !w) { setPos(null); return; }
    const a = el.getBoundingClientRect(); const b = w.getBoundingClientRect();
    setPos({ x: a.left - b.left + a.width / 2, y: a.top - b.top });
  }, [at, hop]);
  const reset = () => { timers.current.forEach(clearTimeout); setChosen(null); setPhase('idle'); setAt(-1); };
  const start = () => {
    if (phase === 'hop' || !P.pool.length) return;
    setChosen(null); setPhase('hop');
    const n = P.pool.length;
    const target = Math.floor(Math.random() * n);
    const hops = n === 1 ? 1 : 14 + Math.floor(Math.random() * 5);
    let cur = at >= 0 && at < n ? at : Math.floor(Math.random() * n);
    let t = 0;
    for (let k = 0; k < hops; k++) {
      let nx = k === hops - 1 ? target : Math.floor(Math.random() * n);
      if (n > 1 && nx === cur && k !== hops - 1) nx = (nx + 1) % n;
      if (n > 1 && k === hops - 2 && nx === target) nx = (target + 1) % n;
      cur = nx;
      t += 110 + Math.pow(k / hops, 2.2) * 520;
      const val = nx;
      timers.current.push(setTimeout(() => { setAt(val); setHop((h) => h + 1); playSound('tick'); }, t));
    }
    timers.current.push(setTimeout(() => {
      const name = P.pool[target];
      setPhase('done'); setChosen(name); onPicked && onPicked(name);
    }, t + 450));
  };
  const again = () => { if (P.noRepeat && chosen) { P.markUsed(chosen); setAt(-1); } setChosen(null); setPhase('idle'); setTimeout(start, 120); };
  const cols = P.pool.length > 24 ? 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-6' : P.pool.length > 12 ? 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-5' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div ref={wrapRef} className="relative pt-16">
        <div className={`grid gap-2.5 ${cols}`}>
          {P.pool.map((name, i) => (
            <div key={name} ref={(el) => { tiles.current[i] = el; }}
              className={`flex h-16 items-center justify-center rounded-2xl px-2 text-center text-base font-black transition md:text-lg ${at === i ? (phase === 'done' ? 'scale-105 bg-amber-400 text-ink shadow-[0_0_40px_-6px_rgba(232,198,115,.9)]' : 'bg-amber-200 text-ink') : 'bg-white/10 text-white ring-1 ring-white/15'}`}>
              <span className="line-clamp-2 leading-tight">{name}</span>
            </div>
          ))}
        </div>
        {pos && (
          <div className="pointer-events-none absolute z-10 transition-all duration-200 ease-out" style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -88%)' }}>
            <div key={hop} className="dp-hop">
              <MascotArt stage={2} color="kokbori" mood={phase === 'done' ? 'happy' : 'idle'} size={84} className="h-20 w-20" />
            </div>
          </div>
        )}
        {!pos && P.pool.length > 0 && (
          <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"><MascotArt stage={2} color="kokbori" mood="idle" size={70} className="h-16 w-16" /></div>
        )}
        {!P.pool.length && <div className="p-10 text-center text-xl font-bold text-blue-100">{students0(P)}</div>}
      </div>
      <PickSide P={P} label="Maydonda" btnIcon={Star} btnText={phase === 'hop' ? 'Bek sakramoqda…' : 'Bekni yuborish'} busy={phase === 'hop'}
        onStart={start} chosen={chosen} onAgain={again} onReset={reset} />
    </div>
  );
}

/* ---------- Partalar xaritasi (2026-12-14): sinf o‘rindiqlari, tanlanganda parta yonadi, qatorlar bo‘yicha jamoa ---------- */
const SEAT_KEY = (c, r, s) => `${c}-${r}-${s}`;
// Ro‘yxatlar ko‘pincha «Familiya Ism» tartibida: familiya qo‘shimchasidan qaysi so‘z ism ekanini aniqlaymiz
const SURNAME_RE = /(ov|ova|ev|eva|yev|yeva|iy|iyev|iyeva|ovich|evich|ovna|evna|zoda)$/i;
const personParts = (n) => {
  const p = String(n).trim().split(/\s+/).filter(Boolean);
  const clean = (w) => w.replace(/[‘’'`ʻʼ]/g, '');
  if (p.length < 2) return { first: p[0] || '', last: '' };
  if (SURNAME_RE.test(clean(p[0])) && !SURNAME_RE.test(clean(p[1]))) return { first: p[1], last: p[0] };
  if (SURNAME_RE.test(clean(p[1]))) return { first: p[0], last: p[1] };
  return { first: p[1], last: p[0] }; // sinf jurnallari odatda «Familiya Ism»
};
const seatShort = (n) => { const { first, last } = personParts(n); return last ? `${first} ${last[0]}.` : first; };
function normSeating(seating, students) {
  const cols = Math.min(4, Math.max(2, Number(seating?.cols) || 3));
  const need = Math.ceil(students.length / (cols * 2));
  const rows = Math.min(8, Math.max(2, Number(seating?.rows) || Math.max(4, need)));
  const seats = {};
  const seen = new Set();
  Object.entries(seating?.seats || {}).forEach(([k, n]) => {
    const [c, r, s] = k.split('-').map(Number);
    if (c < cols && r < rows && s < 2 && students.includes(n) && !seen.has(n)) { seats[k] = n; seen.add(n); }
  });
  return { cols, rows, seats };
}
function autoSeat(lay, list) {
  const seats = {};
  let i = 0;
  for (let r = 0; r < lay.rows; r++) for (let c = 0; c < lay.cols; c++) for (let s = 0; s < 2; s++) { if (i < list.length) seats[SEAT_KEY(c, r, s)] = list[i++]; }
  return { ...lay, seats };
}

/* Sinfxona sahnasi (2026-12-14): o‘qituvchi ko‘zi bilan — har o‘rinda kichik odamcha, tepasida ismi */
const SEAT_SKINS = ['#F3CDA6', '#E9B98D', '#D7A274', '#C68E62'];
const SEAT_HAIRS = ['#2A1B12', '#3B2618', '#1A1310', '#5B3A21', '#4A2E1C'];
const SEAT_VESTS = ['#1E3A8A', '#334155', '#1F5135', '#7A2430', '#3F3F46', '#3B2F6B'];
const seatHash = (s) => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const SEAT_GIRLS = new Set(['nilufar', 'sevinch', 'mohinur', 'gulnor', 'shahnoz', 'dildor', 'nigor', 'mehrinoz', 'dilfuza', 'oydin', 'ruxsor', 'gulsanam', 'sitora', 'charos', 'durdona', 'feruza', 'mohigul', 'nozima', 'zilola', 'shohsanam', 'marjona', 'sarvinoz', 'ruxshona', 'mehribon', 'dilorom', 'gulchehra']);
function seatIsGirl(name) {
  const pp = personParts(name);
  const p = [pp.first, pp.last].map((w) => w.toLowerCase().replace(/[‘’'`ʻʼ]/g, ''));
  const sur = p[1] || '';
  if (/(ova|eva|yeva|ovna|evna)$/.test(sur)) return true;
  if (/(ov|ev|yev|ovich|evich)$/.test(sur)) return false;
  const f = p[0] || '';
  return SEAT_GIRLS.has(f) || /(a|oy|gul|xon|bonu|niso|noz|zod[a])$/.test(f);
}

function SeatKid({ cx, name, state, vest }) {
  const h = seatHash(name);
  const girl = seatIsGirl(name);
  const skin = SEAT_SKINS[h % 4];
  const hair = SEAT_HAIRS[(h >> 3) % 5];
  const v = vest || SEAT_VESTS[(h >> 6) % 6];
  const alt = (h >> 9) % 2;
  const win = state === 'win';
  const lit = state === 'hi' || win;
  const delay = `${-((h % 3000) / 1000)}s`;
  return (
    <g opacity={state === 'done' ? 0.42 : 1} style={state === 'done' ? { filter: 'grayscale(1)' } : undefined}>
      {lit && <ellipse cx={cx} cy={86} rx={48} ry={58} fill="url(#dpSeatGlow)" />}
      <g className={win ? 'dp-kid-win' : 'dp-kid'} style={win ? undefined : { animationDelay: delay }}>
        {/* orqa sochlar */}
        {girl && !alt && <path d={`M${cx - 24} 58 C${cx - 28} 27 ${cx + 28} 27 ${cx + 24} 58 L${cx + 26} 98 C${cx + 18} 102 ${cx + 13} 95 ${cx + 13} 82 L${cx - 13} 82 C${cx - 13} 95 ${cx - 18} 102 ${cx - 26} 98 Z`} fill={hair} />}
        {girl && alt === 1 && <><circle cx={cx - 27} cy={66} r={9} fill={hair} /><circle cx={cx + 27} cy={66} r={9} fill={hair} /></>}
        {!girl && <><circle cx={cx - 21.5} cy={61} r={4.5} fill={skin} /><circle cx={cx + 21.5} cy={61} r={4.5} fill={skin} /></>}
        {/* tana: oq ko‘ylak + maktab nimchasi */}
        <path d={`M${cx - 25} 134 C${cx - 27} 97 ${cx - 20} 85 ${cx} 84 C${cx + 20} 85 ${cx + 27} 97 ${cx + 25} 134 Z`} fill={v} />
        <path d={`M${cx - 10} 85 L${cx} 101 L${cx + 10} 85 Z`} fill="#F8FAFC" />
        {girl
          ? <path d={`M${cx - 10} 86 q5 5 10 0 q5 5 10 0`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
          : <path d={`M${cx - 2.5} 89 h5 l1.5 10 l-4 4 l-4 -4 Z`} fill="#9F1D2B" />}
        <rect x={cx - 5} y={75} width={10} height={11} rx={3} fill={skin} />
        {/* bosh */}
        <circle cx={cx} cy={58} r={22} fill={skin} />
        {/* old sochlar */}
        {girl
          ? <path d={`M${cx - 22.5} 57 C${cx - 23} 31 ${cx + 23} 31 ${cx + 22.5} 57 C${cx + 15} 44 ${cx + 5} 42 ${cx} 46 C${cx - 6} 42 ${cx - 16} 44 ${cx - 22.5} 57 Z`} fill={hair} />
          : alt
            ? <path d={`M${cx - 22} 56 L${cx - 21} 38 L${cx - 13} 41 L${cx - 7} 32 L${cx} 39 L${cx + 7} 31 L${cx + 12} 40 L${cx + 20} 37 L${cx + 22} 56 C${cx + 16} 46 ${cx - 14} 46 ${cx - 22} 56 Z`} fill={hair} />
            : <path d={`M${cx - 22} 58 C${cx - 25} 30 ${cx + 25} 30 ${cx + 22} 58 C${cx + 20} 48 ${cx + 12} 42 ${cx + 2} 46 C${cx - 6} 40 ${cx - 16} 44 ${cx - 22} 58 Z`} fill={hair} />}
        {girl && (alt
          ? <g fill="#fff" stroke="#E5E7EB" strokeWidth={1}><path d={`M${cx - 27} 55 l-8 -6 v12 z M${cx - 27} 55 l8 -6 v12 z`} /><path d={`M${cx + 27} 55 l-8 -6 v12 z M${cx + 27} 55 l8 -6 v12 z`} /></g>
          : <g fill="#fff" stroke="#E5E7EB" strokeWidth={1}><path d={`M${cx + 13} 37 l-10 -7 v14 z M${cx + 13} 37 l10 -7 v14 z`} /><circle cx={cx + 13} cy={37} r={3} /></g>)}
        {/* yuz */}
        <g className="dp-kid-eyes">
          <ellipse cx={cx - 7.5} cy={61} rx={2.7} ry={3.1} fill="#2A1D15" />
          <ellipse cx={cx + 7.5} cy={61} rx={2.7} ry={3.1} fill="#2A1D15" />
          <circle cx={cx - 6.6} cy={59.8} r={0.9} fill="#fff" /><circle cx={cx + 8.4} cy={59.8} r={0.9} fill="#fff" />
        </g>
        <ellipse cx={cx - 12.5} cy={68} rx={3.6} ry={2.2} fill="#F28B82" opacity={0.5} />
        <ellipse cx={cx + 12.5} cy={68} rx={3.6} ry={2.2} fill="#F28B82" opacity={0.5} />
        {lit
          ? <path d={`M${cx - 5.5} 69 Q${cx} 77 ${cx + 5.5} 69 Z`} fill="#8B2E2E" />
          : <path d={`M${cx - 4} 70 Q${cx} 73.5 ${cx + 4} 70`} fill="none" stroke="#7A3B2E" strokeWidth={1.8} strokeLinecap="round" />}
        {/* qo‘llar */}
        <path d={`M${cx - 21} 95 Q${cx - 27} 113 ${cx - 15} 127`} fill="none" stroke="#F1F5F9" strokeWidth={9} strokeLinecap="round" />
        <circle cx={cx - 13} cy={128} r={5.5} fill={skin} />
        {win ? (
          <g className="dp-kid-arm">
            <path d={`M${cx + 20} 93 Q${cx + 31} 72 ${cx + 29} 47`} fill="none" stroke="#F1F5F9" strokeWidth={9} strokeLinecap="round" />
            <circle cx={cx + 29} cy={41} r={6.5} fill={skin} />
          </g>
        ) : (
          <>
            <path d={`M${cx + 21} 95 Q${cx + 27} 113 ${cx + 15} 127`} fill="none" stroke="#F1F5F9" strokeWidth={9} strokeLinecap="round" />
            <circle cx={cx + 13} cy={128} r={5.5} fill={skin} />
          </>
        )}
      </g>
    </g>
  );
}

function SeatsRoom({ lay, mode, hi, winner, sel, used, noRepeat, teamsView, colTeam, onSeatClick, onDropName, absent = [] }) {
  const { cols, rows } = lay;
  const unitW = Math.min(240, 900 / (cols * 1.12));
  const sp = unitW * 1.12;
  const sc = (k) => (rows <= 1 ? 1 : 0.68 + (0.32 * k) / (rows - 1)); // k=0 — eng orqa
  const xOf = (c, s) => 500 + (c - (cols - 1) / 2) * sp * s;
  const wallH = 150;
  const units = [];
  let y = wallH - unitW * sc(0) * 0.32;
  for (let k = 0; k < rows; k++) {
    const s = sc(k); const w = unitW * s;
    units.push({ k, r: rows - 1 - k, s, w, y });
    y += unitW * ((sc(k) + sc(Math.min(rows - 1, k + 1))) / 2) * 0.5;
  }
  const last = units[units.length - 1];
  const labelsY = last.y + last.w + 28;
  const H = Math.round(labelsY + 140);
  const s0 = sc(0);
  const bL = xOf(0, s0) - unitW * s0 * 0.85;
  const bR = xOf(cols - 1, s0) + unitW * s0 * 0.85;
  const sideAt = (t, left) => ({ x: left ? bL + (-260 - bL) * t : bR + (1260 - bR) * t, b: wallH + (H - wallH) * t });
  const winQuad = (t1, t2, left, f1 = 0.16, f2 = 0.56) => {
    const a = sideAt(t1, left); const b = sideAt(t2, left);
    return `${a.x},${a.b * f1} ${b.x},${b.b * f1} ${b.x},${b.b * f2} ${a.x},${a.b * f2}`;
  };
  const firsts = {};
  Object.values(lay.seats).forEach((n) => { const f = personParts(n).first; firsts[f] = (firsts[f] || 0) + 1; });
  const tagOf = (n) => { const f = personParts(n).first; return firsts[f] > 1 ? seatShort(n) : f; };
  const cqw = (u) => `${u / 10}cqw`;

  return (
    <div className="relative mx-auto overflow-hidden rounded-[2rem] ring-1 ring-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,.8)]"
      style={{ containerType: 'inline-size', aspectRatio: `1000 / ${H}`, width: `min(100%, calc((100dvh - 250px) * ${(1000 / H).toFixed(3)}))`, minWidth: 'min(100%, 560px)' }}>
      {/* Xona: devorlar, derazalar, pol */}
      <svg viewBox={`0 0 1000 ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="dpRoomFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B87A35" /><stop offset="1" stopColor="#D69A4E" /></linearGradient>
          <linearGradient id="dpRoomSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8DB8E8" /><stop offset="1" stopColor="#DCEBFA" /></linearGradient>
          <radialGradient id="dpRoomShine" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1000" height={H} fill="#EEE9DF" />
        {/* yon devorlar */}
        <polygon points={`-260,0 ${bL},0 ${bL},${wallH} -260,${H}`} fill="#E6E0D3" />
        <polygon points={`${bL},${wallH * 0.62} ${bL},${wallH} -260,${H} -260,${H * 0.6}`} fill="#E3D3AF" />
        <polygon points={`1260,0 ${bR},0 ${bR},${wallH} 1260,${H}`} fill="#ECE6DA" />
        <polygon points={`${bR},${wallH * 0.62} ${bR},${wallH} 1260,${H} 1260,${H * 0.6}`} fill="#E8D8B5" />
        {/* chap devordagi derazalar */}
        {[[0.12, 0.3], [0.45, 0.68]].map(([a, b], i) => {
          const p1 = sideAt(a, true); const p2 = sideAt(b, true); const pm = sideAt((a + b) / 2, true);
          return (
            <g key={i}>
              <polygon points={winQuad(a, b, true)} fill="url(#dpRoomSky)" stroke="#fff" strokeWidth={7} strokeLinejoin="round" />
              <line x1={pm.x} y1={pm.b * 0.16} x2={pm.x} y2={pm.b * 0.56} stroke="#fff" strokeWidth={5} />
              <polygon points={winQuad(b - (b - a) * 0.28, b, true, 0.14, 0.6)} fill="#fff" opacity=".55" />
              <polygon points={`${p1.x},${p1.b * 0.58} ${p2.x},${p2.b * 0.58} ${p2.x},${p2.b * 0.6} ${p1.x},${p1.b * 0.6}`} fill="#fff" />
            </g>
          );
        })}
        {/* o‘ng devor: «Sinf burchagi» */}
        <polygon points={winQuad(0.14, 0.34, false, 0.2, 0.5)} fill="#F4FBF2" stroke="#3F8F4A" strokeWidth={6} />
        <polygon points={winQuad(0.5, 0.62, false, 0.24, 0.46)} fill="#fff" stroke="#C9A227" strokeWidth={4} />
        {/* orqa devor */}
        <rect x={bL} y={0} width={bR - bL} height={wallH} fill="#F7F4EE" />
        <rect x={bL} y={wallH * 0.62} width={bR - bL} height={wallH * 0.38} fill="#EDDFC2" />
        {/* shkaf, globus, bayroqlar */}
        <rect x={bL + 14} y={wallH * 0.2} width={Math.min(96, (bR - bL) * 0.22)} height={wallH * 0.8} rx={3} fill="#D7AE78" stroke="#B48850" strokeWidth={2} />
        {[0.42, 0.62, 0.82].map((f) => <line key={f} x1={bL + 18} x2={bL + 10 + Math.min(96, (bR - bL) * 0.22)} y1={wallH * f} y2={wallH * f} stroke="#B48850" strokeWidth={2} />)}
        <rect x={bL + 22} y={wallH * 0.45} width={12} height={wallH * 0.15} fill="#3B82F6" /><rect x={bL + 36} y={wallH * 0.47} width={10} height={wallH * 0.13} fill="#EF4444" /><rect x={bL + 48} y={wallH * 0.44} width={9} height={wallH * 0.16} fill="#10B981" />
        <circle cx={bL + 40} cy={wallH * 0.12} r={14} fill="#60A5FA" stroke="#C49A5A" strokeWidth={3} /><path d={`M${bL + 30} ${wallH * 0.1} q6 -6 12 0 q4 6 10 2`} fill="none" stroke="#34D399" strokeWidth={4} />
        <g transform={`translate(${bL + 70} ${wallH * 0.05})`}><line x1="0" y1="0" x2="0" y2="26" stroke="#8B6A45" strokeWidth="2" /><rect x="1" y="0" width="18" height="4" fill="#0EA5E9" /><rect x="1" y="4" width="18" height="4" fill="#fff" /><rect x="1" y="8" width="18" height="4" fill="#16A34A" /></g>
        {/* dunyo xaritasi */}
        <rect x={500 - 70} y={wallH * 0.28} width={140} height={wallH * 0.5} rx={3} fill="#7CC0E8" stroke="#E7D9B8" strokeWidth={5} />
        <path d={`M${445} ${wallH * 0.42} q12 -10 24 0 t20 6 l-6 14 q-18 4 -30 -6 Z M${500} ${wallH * 0.4} q14 -6 30 2 l6 18 q-20 8 -30 -4 Z M${540} ${wallH * 0.55} q10 -4 18 4 l-4 10 q-12 -2 -14 -14 Z`} fill="#86C27A" />
        {/* soat */}
        <circle cx={bR - 60} cy={wallH * 0.24} r={18} fill="#fff" stroke="#334155" strokeWidth={3} /><line x1={bR - 60} y1={wallH * 0.24} x2={bR - 60} y2={wallH * 0.24 - 11} stroke="#334155" strokeWidth={2.5} strokeLinecap="round" /><line x1={bR - 60} y1={wallH * 0.24} x2={bR - 52} y2={wallH * 0.24 + 4} stroke="#334155" strokeWidth={2.5} strokeLinecap="round" />
        {/* gul */}
        <path d={`M${bR - 26} ${wallH} l-6 -22 h24 l-6 22 Z`} fill="#C2410C" /><path d={`M${bR - 26} ${wallH - 22} q-16 -22 -6 -40 M${bR - 26} ${wallH - 22} q4 -30 16 -36 M${bR - 26} ${wallH - 22} q-2 -26 2 -46`} fill="none" stroke="#3F8F4A" strokeWidth={5} strokeLinecap="round" />
        {/* pol (parket) */}
        <polygon points={`${bL},${wallH} ${bR},${wallH} 1260,${H} -260,${H}`} fill="url(#dpRoomFloor)" />
        {Array.from({ length: 23 }).map((_, i) => {
          const t = i / 22;
          return <line key={i} x1={bL + (bR - bL) * t} y1={wallH} x2={-260 + 1520 * t} y2={H} stroke="#8A5A24" strokeOpacity=".28" strokeWidth={2} />;
        })}
        {[0.12, 0.3, 0.52, 0.78].map((f) => { const yy = wallH + (H - wallH) * f * f; return <line key={f} x1={0} x2={1000} y1={yy} y2={yy} stroke="#8A5A24" strokeOpacity=".12" strokeWidth={1.5} />; })}
        <ellipse cx={500} cy={wallH + (H - wallH) * 0.45} rx={420} ry={(H - wallH) * 0.35} fill="url(#dpRoomShine)" />
        {/* jamoa gilamchalari */}
        {teamsView && Array.from({ length: cols }).map((_, c) => {
          const t = colTeam(c); if (t < 0) return null;
          const a = units[0]; const z = last;
          const xa = xOf(c, a.s); const xz = xOf(c, z.s);
          return <polygon key={c} points={`${xa - a.w * 0.52},${a.y + a.w * 0.62} ${xa + a.w * 0.52},${a.y + a.w * 0.62} ${xz + z.w * 0.55},${z.y + z.w + 8} ${xz - z.w * 0.55},${z.y + z.w + 8}`} fill={STAGE_COLORS[t]} opacity=".38" />;
        })}
        {/* qator nomlari */}
        {Array.from({ length: cols }).map((_, c) => {
          const t = teamsView ? colTeam(c) : -1;
          return <text key={c} x={xOf(c, last.s)} y={labelsY} textAnchor="middle" fontWeight="900" fill={t >= 0 ? STAGE_COLORS[t] : '#6B4A24'} stroke="#FFF8EC" strokeWidth={t >= 0 ? 6 : 0} strokeLinejoin="round" style={{ letterSpacing: '.06em', paintOrder: 'stroke' }}><tspan fontSize="24">{`${c + 1}-QATOR`}</tspan>{t >= 0 && <tspan x={xOf(c, last.s)} dy="26" fontSize="20">{`${t + 1}-JAMOA`}</tspan>}</text>;
        })}
        {/* ustoz stoli */}
        <polygon points={`330,${H - 70} 670,${H - 70} 700,${H - 40} 300,${H - 40}`} fill="#C9965A" />
        <rect x={300} y={H - 40} width={400} height={44} fill="#A97A43" />
        <rect x={420} y={H - 96} width={70} height={30} rx={3} fill="#334155" /><rect x={410} y={H - 68} width={90} height={6} rx={2} fill="#64748B" />
        <rect x={560} y={H - 80} width={44} height={10} rx={2} fill="#2563EB" /><rect x={564} y={H - 90} width={40} height={10} rx={2} fill="#DC2626" />
        <text x={500} y={H - 12} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FCE7C3" style={{ letterSpacing: '.08em' }}>USTOZ STOLI • DOSKA SHU TOMONDA</text>
      </svg>

      {/* Partalar va o‘quvchilar */}
      {units.map(({ k, r, s, w, y: uy }) => Array.from({ length: cols }).map((_, c) => {
        const x = xOf(c, s) - w / 2;
        return (
          <div key={`${c}-${r}`} className="absolute" style={{ left: cqw(x), top: cqw(uy), width: cqw(w), height: cqw(w), zIndex: 10 + k }}>
            <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id="dpSeatGlow"><stop offset="0" stopColor="#FCD34D" stopOpacity=".95" /><stop offset=".6" stopColor="#FBBF24" stopOpacity=".35" /><stop offset="1" stopColor="#FBBF24" stopOpacity="0" /></radialGradient>
                <linearGradient id="dpSeatCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FEF3C7" stopOpacity="0" /><stop offset="1" stopColor="#FDE68A" stopOpacity=".55" /></linearGradient>
              </defs>
              {[0, 1].map((st) => {
                const key = SEAT_KEY(c, r, st); const n = lay.seats[key]; const cx = st ? 148 : 52;
                const isWin = mode === 'pick' && hi === key && winner && n === winner;
                return isWin ? <polygon key={`cone${st}`} points={`${cx - 14},-600 ${cx + 14},-600 ${cx + 56},138 ${cx - 56},138`} fill="url(#dpSeatCone)" /> : null;
              })}
              {[0, 1].map((st) => {
                const key = SEAT_KEY(c, r, st); const n = lay.seats[key]; const cx = st ? 148 : 52;
                const isHi = mode === 'pick' && hi === key;
                const isWin = isHi && winner && n === winner;
                const done = mode === 'pick' && n && ((noRepeat && used.includes(n)) || absent.includes(n)) && !isWin;
                const t = teamsView ? colTeam(c) : -1;
                return (
                  <g key={st}>
                    <rect x={cx - 29} y={68} width={5} height={66} rx={2} fill="#2E6B3C" /><rect x={cx + 24} y={68} width={5} height={66} rx={2} fill="#2E6B3C" />
                    <rect x={cx - 27} y={70} width={54} height={34} rx={7} fill="#C9965A" stroke="#8B6232" strokeWidth={2} />
                    {n
                      ? <SeatKid cx={cx} name={n} vest={t >= 0 ? STAGE_COLORS[t] : null} state={isWin ? 'win' : isHi ? 'hi' : done ? 'done' : 'idle'} />
                      : mode === 'edit' && <g><circle cx={cx} cy={92} r={17} fill="rgba(255,255,255,.35)" stroke="#fff" strokeWidth={2.5} strokeDasharray="5 4" /><path d={`M${cx - 7} 92 h14 M${cx} 85 v14`} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" /></g>}
                    {mode === 'edit' && sel && n === sel && <ellipse cx={cx} cy={84} rx={34} ry={50} fill="none" stroke="#2DD4BF" strokeWidth={4} strokeDasharray="8 6" />}
                  </g>
                );
              })}
              {/* parta */}
              <path d="M5 124 H195 L200 138 H0 Z" fill="#E8B77D" />
              <path d="M8 126 H120" stroke="#fff" strokeOpacity=".35" strokeWidth={2} strokeLinecap="round" />
              <rect x={0} y={138} width={200} height={6} fill="#AE7B44" />
              <rect x={14} y={144} width={172} height={30} rx={2} fill="#D59C60" />
              <rect x={8} y={140} width={7} height={56} fill="#2E6B3C" /><rect x={185} y={140} width={7} height={56} fill="#2E6B3C" />
              <rect x={2} y={193} width={20} height={6} rx={2} fill="#24552F" /><rect x={178} y={193} width={20} height={6} rx={2} fill="#24552F" />
            </svg>
            {[0, 1].map((st) => {
              const key = SEAT_KEY(c, r, st); const n = lay.seats[key];
              const isHi = mode === 'pick' && hi === key;
              const isWin = isHi && winner && n === winner;
              const done = mode === 'pick' && n && ((noRepeat && used.includes(n)) || absent.includes(n)) && !isWin;
              const isSel = mode === 'edit' && sel && n === sel;
              const t = teamsView ? colTeam(c) : -1;
              return (
                <Fragment key={st}>
                  {n && (
                    <span className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-full px-[.55em] py-[.12em] font-black leading-tight shadow-[0_3px_8px_rgba(0,0,0,.35)] transition-transform duration-200 ${
                      isWin ? 'bg-amber-400 text-ink ring-2 ring-white' : isHi ? 'bg-amber-200 text-ink' : isSel ? 'bg-teal-300 text-ink' : t >= 0 ? 'text-white' : 'bg-white text-ink'
                    } ${done ? 'opacity-50' : ''}`}
                      style={{ left: st ? '74%' : '26%', bottom: '83%', fontSize: cqw(w * 0.082), transform: `translateX(-50%) scale(${isWin ? 1.4 : isHi ? 1.18 : 1})`, transformOrigin: '50% 100%', background: t >= 0 && !isHi && !isSel ? STAGE_COLORS[t] : undefined }}>
                      {tagOf(n)}
                    </span>
                  )}
                  <button type="button" title={n || (mode === 'edit' ? 'Bo‘sh o‘rin' : undefined)} aria-label={n || 'Bo‘sh o‘rin'}
                    onClick={() => onSeatClick(key)}
                    onDragOver={(e) => { if (mode === 'edit') e.preventDefault(); }}
                    onDrop={(e) => { e.preventDefault(); const name = e.dataTransfer.getData('text/plain'); if (name) onDropName(key, name); }}
                    draggable={mode === 'edit' && !!n} onDragStart={(e) => n && e.dataTransfer.setData('text/plain', n)}
                    className={`absolute z-30 rounded-2xl bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${mode === 'edit' ? 'cursor-pointer hover:bg-white/10' : 'cursor-default'}`}
                    style={{ left: st ? '50%' : '0%', top: '10%', width: '50%', height: '58%' }} />
                </Fragment>
              );
            })}
          </div>
        );
      }))}
    </div>
  );
}

function SeatsPicker({ students, seating, onSave, teamCount, onGroups, onPicked, absent = [] }) {
  const [lay, setLay] = useState(() => {
    const n = normSeating(seating, students);
    return Object.keys(n.seats).length ? n : autoSeat(n, [...students].sort((a, b) => a.localeCompare(b)));
  });
  const [mode, setMode] = useState(() => (seating && Object.keys(seating.seats || {}).length ? 'pick' : 'edit'));
  const [sel, setSel] = useState(null); // tanlangan ism (joylash uchun)
  const [dirty, setDirty] = useState(!(seating && Object.keys(seating.seats || {}).length));
  const [hi, setHi] = useState(null);
  const [winner, setWinner] = useState(null);
  const [running, setRunning] = useState(false);
  const [noRepeat, setNoRepeat] = useState(true);
  const [used, setUsed] = useState([]);
  const [teamsView, setTeamsView] = useState(false);
  const [savedGroups, setSavedGroups] = useState(false);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const placed = new Set(Object.values(lay.seats));
  const unplaced = students.filter((n) => !placed.has(n));
  const update = (next) => { setLay(next); setDirty(true); setWinner(null); setTeamsView(false); };
  const resize = (dc, dr) => update(normSeating({ ...lay, cols: lay.cols + dc, rows: lay.rows + dr }, students));
  const putAt = (key, name) => {
    const seats = { ...lay.seats };
    const from = Object.keys(seats).find((k) => seats[k] === name);
    const prev = seats[key];
    if (from) delete seats[from];
    if (prev && from) seats[from] = prev; // joy almashtirish
    seats[key] = name;
    update({ ...lay, seats });
  };
  const clickSeat = (key) => {
    if (mode !== 'edit') return;
    const who = lay.seats[key];
    if (sel) { putAt(key, sel); setSel(null); return; }
    if (who) setSel(who);
  };
  const removeSel = () => {
    if (!sel) return;
    const seats = { ...lay.seats };
    Object.keys(seats).forEach((k) => { if (seats[k] === sel) delete seats[k]; });
    update({ ...lay, seats }); setSel(null);
  };
  const save = () => { onSave?.({ cols: lay.cols, rows: lay.rows, seats: lay.seats }); setDirty(false); setMode('pick'); };

  // Jamoa: har bir qator (ustun) bitta jamoaga
  const colTeam = (c) => (teamCount >= 2 ? c % teamCount : -1);
  const groups = useMemo(() => {
    if (teamCount < 2) return null;
    const g = Array.from({ length: teamCount }, () => []);
    for (let c = 0; c < lay.cols; c++) for (let r = 0; r < lay.rows; r++) for (let s = 0; s < 2; s++) { const n = lay.seats[SEAT_KEY(c, r, s)]; if (n && !absent.includes(n)) g[colTeam(c)].push(n); }
    unplaced.filter((n) => !absent.includes(n)).forEach((n, i) => { g[i % teamCount].push(n); });
    return g;
  }, [lay, teamCount, absent]); // eslint-disable-line react-hooks/exhaustive-deps

  const occupied = Object.keys(lay.seats).filter((k) => !absent.includes(lay.seats[k]) && (!noRepeat || !used.includes(lay.seats[k])));
  const pick = () => {
    if (running || !occupied.length) return;
    setRunning(true); setWinner(null); setTeamsView(false);
    const final = occupied[Math.floor(Math.random() * occupied.length)];
    const steps = 20; let delay = 0;
    for (let i = 0; i < steps; i++) {
      delay += 60 + i * i * 1.1;
      const last = i === steps - 1;
      const k = last ? final : occupied[Math.floor(Math.random() * occupied.length)];
      timers.current.push(setTimeout(() => {
        setHi(k); playSound('tick');
        if (last) {
          const name = lay.seats[final];
          setRunning(false); setWinner(name);
          setUsed((u) => (u.includes(name) ? u : [...u, name]));
          onPicked && onPicked(name);
        }
      }, delay));
    }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
      <div>
        <div className="mb-3 inline-flex rounded-2xl bg-white/[.07] p-1 ring-1 ring-white/10">
          {[['pick', 'Tanlash va jamoa'], ['edit', 'Joylashtirish']].map(([id, l]) => (
            <button key={id} type="button" onClick={() => { setMode(id); setSel(null); setHi(null); setWinner(null); }}
              className={`rounded-xl px-4 py-2 text-base font-black ${mode === id ? 'bg-amber-400 text-ink' : 'text-blue-100 hover:bg-white/10'}`}>{l}</button>
          ))}
        </div>
        <SeatsRoom lay={lay} mode={mode} hi={hi} winner={winner} sel={sel} used={used} noRepeat={noRepeat} absent={absent} teamsView={teamsView} colTeam={colTeam}
          onSeatClick={clickSeat} onDropName={(key, name) => { putAt(key, name); setSel(null); }} />
      </div>

      <div className="space-y-4">
        {mode === 'pick' ? (
          <>
            <StageBtn icon={Shuffle} onClick={pick} disabled={running || !occupied.length} className="w-full py-5 text-2xl">{running ? 'Tanlanmoqda…' : 'Partadan tanlash'}</StageBtn>
            <StageToggle checked={noRepeat} onChange={(v) => { setNoRepeat(v); setUsed([]); }}>Takrorlanmasin</StageToggle>
            {winner && !running && <WinnerReveal name={winner} compact onAgain={pick} />}
            {teamCount >= 2 ? (
              <div className="rounded-2xl bg-white/[.07] p-4 ring-1 ring-white/10">
                <div className="text-base font-black">Qatorlar bo‘yicha {teamCount} ta jamoa</div>
                <p className="mt-1 text-sm font-semibold text-blue-200">{lay.cols === teamCount ? 'Har bir qator — bitta jamoa.' : `${lay.cols} ta qator ${teamCount} ta jamoaga navbat bilan bo‘linadi.`}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StageBtn tone="glass" icon={Users} onClick={() => { setTeamsView((v) => !v); setSavedGroups(false); setHi(null); setWinner(null); }}>{teamsView ? 'Ranglarni yashirish' : 'Jamoalarni ko‘rsatish'}</StageBtn>
                  {teamsView && groups && <StageBtn icon={savedGroups ? CheckCircle2 : Save} onClick={() => { onGroups(groups); setSavedGroups(true); }}>{savedGroups ? 'Saqlandi' : 'Jamoalarni saqlash'}</StageBtn>}
                </div>
                {teamsView && groups && (
                  <div className="mt-3 space-y-1">
                    {groups.map((g, i) => <div key={i} className="flex items-center gap-2 text-sm font-bold"><span className="h-3 w-3 rounded-full" style={{ background: STAGE_COLORS[i] }} />{i + 1}-jamoa: {g.length} o‘quvchi</div>)}
                  </div>
                )}
              </div>
            ) : <p className="text-sm font-semibold text-blue-200">Qatorlar bo‘yicha jamoaga bo‘lish uchun 2–4 jamoa rejimini tanlang.</p>}
            {unplaced.length > 0 && <p className="rounded-2xl bg-amber-400/15 p-3 text-sm font-bold text-amber-200 ring-1 ring-amber-300/30">{unplaced.length} o‘quvchi partaga joylanmagan — «Joylashtirish»da qo‘ying.</p>}
          </>
        ) : (
          <>
            <div className="rounded-2xl bg-white/[.07] p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-2 text-base font-black">
                <span>Qatorlar</span>
                <span className="flex items-center gap-2"><button type="button" onClick={() => resize(-1, 0)} disabled={lay.cols <= 2} className="h-9 w-9 rounded-lg bg-white/10 text-xl disabled:opacity-30">−</button><span className="w-6 text-center tabular-nums">{lay.cols}</span><button type="button" onClick={() => resize(1, 0)} disabled={lay.cols >= 4} className="h-9 w-9 rounded-lg bg-white/10 text-xl disabled:opacity-30">+</button></span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 text-base font-black">
                <span>Har qatorda parta</span>
                <span className="flex items-center gap-2"><button type="button" onClick={() => resize(0, -1)} disabled={lay.rows <= 2} className="h-9 w-9 rounded-lg bg-white/10 text-xl disabled:opacity-30">−</button><span className="w-6 text-center tabular-nums">{lay.rows}</span><button type="button" onClick={() => resize(0, 1)} disabled={lay.rows >= 8} className="h-9 w-9 rounded-lg bg-white/10 text-xl disabled:opacity-30">+</button></span>
              </div>
              <div className="mt-1 text-xs font-semibold text-blue-200">{lay.cols * lay.rows * 2} o‘rin • {students.length} o‘quvchi</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <StageBtn tone="glass" icon={List} onClick={() => update(autoSeat(lay, [...students].sort((a, b) => a.localeCompare(b))))}>Alifbo bo‘yicha</StageBtn>
              <StageBtn tone="glass" icon={Shuffle} onClick={() => update(autoSeat(lay, shuffle(students)))}>Aralashtirib</StageBtn>
              <StageBtn tone="glass" icon={Trash2} onClick={() => update({ ...lay, seats: {} })}>Tozalash</StageBtn>
            </div>
            <p className="text-sm font-semibold text-blue-200">Ismni partaga sudrang yoki avval ismni, keyin o‘rinni bosing. Band o‘ringa qo‘ysangiz — joy almashadi.</p>
            {sel && (
              <div className="flex items-center gap-2 rounded-2xl bg-firuza-500/20 p-3 text-sm font-bold ring-1 ring-firuza-300/40">
                Tanlandi: <b className="text-firuza-100">{sel}</b>
                <button type="button" onClick={removeSel} className="ml-auto rounded-lg bg-white/10 px-2 py-1 text-xs font-black hover:bg-white/20">Partadan olish</button>
                <button type="button" onClick={() => setSel(null)} className="rounded-lg bg-white/10 px-2 py-1 text-xs font-black hover:bg-white/20">Bekor</button>
              </div>
            )}
            <div>
              <div className="mb-2 text-sm font-black uppercase tracking-wider text-blue-200">Joylanmagan ({unplaced.length})</div>
              <div className="flex max-h-56 flex-wrap gap-1.5 overflow-y-auto">
                {unplaced.map((n) => (
                  <button key={n} type="button" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', n)} onClick={() => setSel(sel === n ? null : n)}
                    className={`rounded-lg px-2.5 py-1.5 text-sm font-black transition ${sel === n ? 'bg-firuza-300 text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>{n}</button>
                ))}
                {!unplaced.length && <span className="text-sm font-semibold text-blue-200">Hammasi joyida ✓</span>}
              </div>
            </div>
            <StageBtn icon={Save} onClick={save} className="w-full py-4 text-xl">{dirty ? 'Xaritani saqlash' : 'Saqlangan'}</StageBtn>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Sahna (modal) ---------- */
function PickerModal({ initialTab, students, teamCount, onGroups, onClose, onContinue, context, seating = null, onSaveSeating, allStudents = null, absent = [] }) {
  const [tab, setTab] = useState(initialTab || 'wheel');
  const [picked, setPicked] = useState(null);
  const continueLabel = context === 'play' ? 'O‘yinga qaytish' : 'O‘yinni boshlash';
  const current = PICKERS.find((p) => p.id === tab) || PICKERS[0];
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink text-white" role="dialog" aria-modal="true" aria-label="O‘quvchi tanlash">
      <div className="pointer-events-none absolute inset-0">
        <div className="dp-girih absolute inset-0 opacity-25" />
        <div className="dp-aurora absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-blue-600/40 blur-3xl" />
        <div className="dp-aurora2 absolute -bottom-48 -right-32 h-[560px] w-[560px] rounded-full bg-firuza-500/30 blur-3xl" />
        <div className="dp-aurora absolute left-1/2 top-1/3 h-[360px] w-[360px] rounded-full bg-amber-400/15 blur-3xl" />
      </div>

      <div className="relative flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-3 md:px-8">
        <div className="mr-2 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-ink"><Sparkles size={24} /></span>
          <div className="leading-tight">
            <div className="text-xl font-black md:text-2xl">O‘quvchi tanlash</div>
            <div className="text-sm font-semibold text-blue-200">{students.length} nafar • {current.desc}</div>
          </div>
        </div>
        <div className="order-3 flex w-full gap-1.5 overflow-x-auto rounded-2xl bg-white/[.06] p-1.5 ring-1 ring-white/10 md:order-none md:ml-auto md:w-auto">
          {PICKERS.map((p) => {
            const I = p.icon; const on = tab === p.id;
            return (
              <button key={p.id} type="button" onClick={() => setTab(p.id)} aria-pressed={on}
                className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-base font-black transition ${on ? 'bg-amber-400 text-ink shadow-[0_10px_30px_-10px_rgba(220,174,74,.9)]' : 'text-blue-100 hover:bg-white/10 hover:text-white'}`}>
                <I size={20} /> {p.name}
                {p.fresh && !on && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-anor-500 ring-2 ring-ink" />}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={onClose} aria-label="Yopish" className="ml-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20 md:ml-2"><X size={24} /></button>
      </div>

      <div className="relative flex-1 overflow-y-auto px-4 py-6 md:px-8">
        <div key={tab} className="dp-pop mx-auto max-w-6xl">
          {tab === 'camera' && <CameraPicker students={students} onPicked={setPicked} />}
          {tab === 'list' && <ListPicker students={students} teamCount={teamCount} onGroups={onGroups} onPicked={setPicked} />}
          {tab === 'wheel' && <WheelPicker students={students} onPicked={setPicked} />}
          {tab === 'cards' && <CardsPicker students={students} onPicked={setPicked} />}
          {tab === 'orbit' && <OrbitPicker students={students} onPicked={setPicked} />}
          {tab === 'race' && <RacePicker students={students} onPicked={setPicked} />}
          {tab === 'lottery' && <LotteryPicker students={students} onPicked={setPicked} />}
          {tab === 'bek' && <BekPicker students={students} onPicked={setPicked} />}
          {tab === 'slot' && <SlotPicker students={students} onPicked={setPicked} />}
          {tab === 'balloons' && <BalloonPicker students={students} onPicked={setPicked} />}
          {tab === 'plinko' && <PlinkoPicker students={students} onPicked={setPicked} />}
          {tab === 'seats' && <SeatsPicker students={allStudents || students} absent={absent} seating={seating} onSave={onSaveSeating} teamCount={teamCount} onGroups={onGroups} onPicked={setPicked} />}
        </div>
      </div>

      <div className="relative flex flex-wrap items-center gap-4 border-t border-white/10 bg-ink/80 px-4 py-4 backdrop-blur md:px-8">
        <div className="min-w-0 flex-1 text-lg font-semibold text-blue-100 md:text-xl">
          {picked ? <span>Javob beradi: <b className="text-2xl text-amber-300 md:text-3xl">{picked}</b></span> : <span>O‘quvchini tanlang yoki to‘g‘ridan-to‘g‘ri davom eting</span>}
        </div>
        <StageBtn icon={Play} onClick={() => onContinue(picked)} className="px-8">{continueLabel}</StageBtn>
      </div>
    </div>
  );
}

function PickerSetupScreen({ game, topic, classInfo, students, onSaveStudents, teamCount, setTeamCount, groups, onOpenPicker, onStart, onBack, attendance = null }) {
  const [showRoster, setShowRoster] = useState(false);
  const [draft, setDraft] = useState(students.join('\n'));
  const [saved, setSaved] = useState(false);
  useEffect(() => { setDraft(students.join('\n')); }, [students]);
  const modes = [
    { n: 1, label: 'Yakka', icon: User },
    { n: 2, label: '2 jamoa', icon: Users },
    { n: 3, label: '3 jamoa', icon: Users },
    { n: 4, label: '4 jamoa', icon: Users },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <PageTitle title="O‘quvchilar va jamoalar" subtitle={`${game?.name} • ${topic?.title}`} onBack={onBack} right={attendance && <AttendanceButton {...attendance} />} />

      <section className="dp-sticker dp-tint dp-tint-lojuvard rounded-[1.75rem] bg-white p-6">
        <h2 className="flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico"><Users size={22} /></span> O‘yin rejimi</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {modes.map(({ n, label, icon: I }) => (
            <button
              key={n}
              onClick={() => setTeamCount(n)}
              className={`dp-btn flex items-center justify-center gap-3 rounded-2xl px-4 py-5 text-2xl font-black transition active:scale-95 ${teamCount === n ? 'bg-amber-400 text-ink ring-2 ring-amber-500' : 'bg-paper text-ink ring-1 ring-line hover:bg-amber-50 hover:ring-amber-300'}`}
            >
              <I size={28} /> {label}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-4 flex items-center gap-3 text-2xl font-black text-ink"><span className="dp-ico" style={{ '--tc': '#2A9D8F' }}><UserCheck size={22} /></span> O‘quvchi tanlash usuli</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {PICKERS.map((p, i) => {
            const I = p.icon;
            return (
              <button key={p.id} onClick={() => onOpenPicker(p.id)}
                className="group dp-sticker dp-sticker-hover relative flex flex-col items-start gap-3 overflow-hidden rounded-3xl bg-white p-5 text-left">
                <span className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${p.grad} opacity-15 blur-xl transition group-hover:scale-150 group-hover:opacity-30`} />
                <span className="absolute right-4 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-ganch text-sm font-black text-slate-500">{i + 1}</span>
                <span className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${p.grad} text-white shadow-[0_14px_28px_-12px_rgba(27,36,64,.6)] transition group-hover:-rotate-6 group-hover:scale-110`}>
                  <I size={32} />
                </span>
                <span className="relative text-xl font-black text-ink">{p.name}</span>
                <span className="relative text-sm font-semibold text-slate-500">{p.desc}</span>
                {p.fresh && <span className="absolute left-4 top-4 rounded-full bg-anor-500 px-2 py-0.5 text-xs font-black text-white">Yangi</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section className="dp-sticker dp-tint dp-tint-zafaron mt-6 rounded-[1.75rem] bg-white p-6">
        <button onClick={() => setShowRoster((v) => !v)} className="flex w-full items-center justify-between gap-3 text-left">
          <span className="flex items-center gap-3 text-2xl font-black text-ink">
            <span className="dp-ico"><ListChecks size={22} /></span><span className="rounded-xl bg-ink px-3 py-1 text-amber-300">{classInfo}</span> sinf ro‘yxati ({students.length} nafar)
          </span>
          <span className="rounded-xl bg-ganch px-4 py-2 text-lg font-black text-ink ring-1 ring-line">{showRoster ? 'Yopish' : 'Ko‘rish / tahrirlash'}</span>
        </button>
        {showRoster && (
          <div className="mt-4">
            <p className="mb-2 text-base text-slate-500">Har qatorda bitta o‘quvchi. O‘zgarishlar shu sinfga dars beradigan barcha o‘qituvchilarda ko‘rinadi.</p>
            <textarea
              value={draft}
              onChange={(e) => { setDraft(e.target.value); setSaved(false); }}
              rows={10}
              className="w-full rounded-2xl border-2 border-slate-200 p-4 text-lg outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
            <button
              onClick={() => { const list = parseStudents(draft); if (list.length >= 2) { onSaveStudents(list); setSaved(true); } }}
              disabled={parseStudents(draft).length < 2}
              className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-lg font-bold text-white hover:bg-blue-700 disabled:bg-slate-300"
            >
              {saved ? <CheckCircle2 size={22} /> : <Save size={22} />} {saved ? 'Saqlandi' : 'Ro‘yxatni saqlash'}
            </button>
          </div>
        )}
        {groups && groups.length === teamCount && teamCount > 1 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {groups.map((g, i) => (
              <span key={i} className={`rounded-xl ${TEAM_STYLES[i].light} ${TEAM_STYLES[i].text} px-4 py-2 text-lg font-bold`}>
                {i + 1}-jamoa: {g.length} nafar
              </span>
            ))}
          </div>
        )}
      </section>

      <div className="mt-8 flex justify-end">
        <PrimaryButton onClick={onStart} icon={Play}>O‘yinni boshlash</PrimaryButton>
      </div>
    </div>
  );
}

/* ============================================================
   7. O‘YINLAR
   ============================================================ */

function FeedbackBadge({ ok, text }) {
  useEffect(() => { playSound(ok ? 'correct' : 'wrong'); }, [ok]);
  return (
    <div className={`dp-pop inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xl font-extrabold ${ok ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
      {ok ? <CheckCircle2 size={26} /> : <X size={26} />} {text}
    </div>
  );
}

/* 1) Moslashtirish */
function MatchGame({ topic, award, nextTurn, onFinish }) {
  const left = useMemo(() => shuffle(topic.pairs.map((p, i) => ({ id: i, text: p[0] }))), [topic]);
  const right = useMemo(() => shuffle(topic.pairs.map((p, i) => ({ id: i, text: p[1] }))), [topic]);
  const [sel, setSel] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);
  const [fb, setFb] = useState(null);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);

  const chooseRight = (id) => {
    if (sel === null || matched.includes(id) || wrong) return;
    if (id === sel) {
      const nm = [...matched, id];
      setMatched(nm);
      setSel(null);
      award(10);
      setFb({ ok: true, text: 'To‘g‘ri! +10' });
      nextTurn();
      if (nm.length === topic.pairs.length) t.current = setTimeout(onFinish, 900);
    } else {
      setWrong({ l: sel, r: id });
      setFb({ ok: false, text: 'Noto‘g‘ri' });
      t.current = setTimeout(() => { setWrong(null); setSel(null); nextTurn(); }, 900);
    }
  };

  const cardBase = 'w-full rounded-2xl border-2 px-5 py-4 text-left text-xl md:text-2xl font-bold transition active:scale-[0.98]';
  return (
    <div>
      <div className="mb-4 flex min-h-[56px] items-center justify-center">
        {fb ? <FeedbackBadge {...fb} key={matched.length + (wrong ? 'w' : '')} /> : <p className="text-xl text-slate-500">Chapdan atamani, so‘ng o‘ngdan mos ta’rifni tanlang</p>}
      </div>
      <div className="grid grid-cols-2 gap-4 md:gap-8">
        <div className="space-y-3">
          {left.map((c) => {
            const done = matched.includes(c.id);
            const isSel = sel === c.id;
            const isWrong = wrong?.l === c.id;
            return (
              <button
                key={c.id}
                disabled={done}
                onClick={() => !wrong && setSel(c.id)}
                className={`${cardBase} ${done ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-70' : isWrong ? 'dp-shake border-rose-400 bg-rose-50 text-rose-700' : isSel ? 'border-blue-600 bg-blue-600 text-white shadow-lg' : 'border-blue-100 bg-white text-blue-950 hover:border-blue-400'}`}
              >
                {done && <Check className="mr-2 inline" size={24} />}{c.text}
              </button>
            );
          })}
        </div>
        <div className="space-y-3">
          {right.map((c) => {
            const done = matched.includes(c.id);
            const isWrong = wrong?.r === c.id;
            return (
              <button
                key={c.id}
                disabled={done}
                onClick={() => chooseRight(c.id)}
                className={`${cardBase} ${done ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-70' : isWrong ? 'dp-shake border-rose-400 bg-rose-50 text-rose-700' : sel !== null ? 'border-blue-200 bg-blue-50 text-blue-950 hover:border-blue-500' : 'border-slate-200 bg-white text-slate-700'}`}
              >
                {c.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* 2) Xotira */
function MemoryGame({ topic, award, nextTurn, onFinish }) {
  const cards = useMemo(
    () =>
      shuffle(
        topic.pairs.flatMap((p, i) => [
          { key: `${i}a`, pair: i, text: p[0], kind: 'term' },
          { key: `${i}b`, pair: i, text: p[1], kind: 'def' },
        ])
      ),
    [topic]
  );
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [lock, setLock] = useState(false);
  const t = useRef(null);
  useEffect(() => () => clearTimeout(t.current), []);

  const flip = (idx) => {
    if (lock || open.includes(idx) || matched.includes(cards[idx].pair)) return;
    const next = [...open, idx];
    setOpen(next);
    if (next.length === 2) {
      setLock(true);
      const [a, b] = next;
      const ok = cards[a].pair === cards[b].pair;
      t.current = setTimeout(() => {
        if (ok) {
          const nm = [...matched, cards[a].pair];
          setMatched(nm);
          award(10);
          if (nm.length === topic.pairs.length) onFinish();
        } else {
          nextTurn();
        }
        setOpen([]);
        setLock(false);
      }, ok ? 700 : 1300);
    }
  };

  return (
    <div>
      <p className="mb-4 text-center text-xl text-slate-500">Ikkita kartani oching: atama va uning ta’rifi. Topsangiz — navbat sizda qoladi!</p>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-4 md:gap-4">
        {cards.map((c, idx) => {
          const isOpen = open.includes(idx) || matched.includes(c.pair);
          const isDone = matched.includes(c.pair);
          return (
            <button
              key={c.key}
              onClick={() => flip(idx)}
              className={`flex aspect-[4/3] md:aspect-[2/1] items-center justify-center rounded-2xl border-2 p-3 text-center text-lg md:text-2xl font-extrabold transition active:scale-95 ${isDone ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : isOpen ? (c.kind === 'term' ? 'border-blue-600 bg-blue-600 text-white' : 'border-blue-300 bg-white text-blue-950') : 'border-blue-900 bg-blue-900 text-white hover:bg-blue-800'}`}
            >
              {isOpen ? c.text : <span className="text-5xl text-blue-300">?</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* 3) Test */
/** Takrorlash savoli belgisi (oldingi mavzudan). */
function RevTag({ q, dark = false }) {
  if (!q?.rev) return null;
  return (
    <div className={`mx-auto mb-3 flex w-fit max-w-full items-center gap-2 rounded-full px-4 py-1.5 text-base md:text-lg font-bold ${dark ? 'bg-white/15 text-amber-200' : 'bg-amber-100 text-amber-800'}`}>
      <History size={20} /> <span className="truncate">Takrorlash: {q.rev}</span>
    </div>
  );
}

function QuizGame({ topic, award, nextTurn, onFinish }) {
  const questions = useMemo(
    // Mavzuda 30+ tayyor test bo‘lsa — faqat ulardan: 3 o‘yin ketma-ket takrorsiz
    () => ((topic.quiz || []).length >= 30
      ? prepQuiz(topic, 10, { filter: (q) => q.src === 'quiz' })
      : prepQuiz(topic, 10, { prefer: ['quiz', 'pairs', 'sort'] })),
    [topic]
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const q = questions[idx];
  const letters = ['A', 'B', 'C', 'D'];
  const colors = ['bg-blue-600', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500'];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (q.opts[i].correct) award(10);
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= questions.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };

  return (
    <div>
      <div className="mb-3 text-center text-xl font-bold text-blue-600">Savol {idx + 1} / {questions.length}</div>
      <RevTag q={q} />
      <h2 key={idx} className="dp-pop dp-girih-ink mb-6 rounded-3xl border border-dashed border-line/40 bg-paper p-6 text-center text-3xl md:text-4xl font-black text-ink">{q.q}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {q.opts.map((o, i) => {
          const reveal = picked !== null;
          const state = !reveal ? '' : o.correct ? 'ring-8 ring-emerald-300' : picked === i ? 'opacity-50 ring-8 ring-rose-300' : 'opacity-40';
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`dp-btn flex items-center gap-4 rounded-3xl ${colors[i]} px-6 py-6 text-left text-2xl md:text-3xl font-black text-white ${state}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-2xl text-ink">{letters[i]}</span>
              <span className="flex-1">{o.text}</span>
              {reveal && o.correct && <CheckCircle2 size={36} />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <FeedbackBadge ok={q.opts[picked].correct} text={q.opts[picked].correct ? 'To‘g‘ri! +10' : 'Noto‘g‘ri'} />
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= questions.length ? 'Natijalar' : 'Keyingi savol'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* Birlik o‘tkazish (fizika) — Test dvigateli, topic.units savollari bilan */
function UnitsGame(props) {
  const t = useMemo(() => ({ ...props.topic, quiz: props.topic.units || [] }), [props.topic]);
  return <QuizGame {...props} topic={t} />;
}

/* 4) Joyda */
function SortGame({ topic, award, nextTurn, onFinish }) {
  const items = useMemo(() => shuffle(topic.sort.items), [topic]);
  const cats = topic.sort.categories;
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [placed, setPlaced] = useState(cats.map(() => []));
  const item = items[idx];
  const catColors = ['bg-blue-600', 'bg-emerald-500', 'bg-amber-500'];

  const choose = (c) => {
    if (answer !== null) return;
    setAnswer(c);
    if (c === item.cat) award(10);
    setPlaced((p) => p.map((arr, i) => (i === item.cat ? [...arr, { text: item.text, ok: c === item.cat }] : arr)));
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= items.length) onFinish();
    else { setIdx(idx + 1); setAnswer(null); }
  };

  return (
    <div>
      <div className="mb-3 text-center text-xl font-bold text-blue-600">{idx + 1} / {items.length}</div>
      <div key={idx} className="dp-pop mx-auto mb-6 max-w-3xl rounded-3xl border-4 border-dashed border-blue-300 bg-white p-8 text-center text-3xl md:text-5xl font-extrabold text-blue-950">
        {item.text}
      </div>
      <div className={`grid gap-4 ${cats.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        {cats.map((c, i) => {
          const isRight = answer !== null && i === item.cat;
          const isWrong = answer === i && i !== item.cat;
          return (
            <div key={c} className="flex flex-col gap-3">
              <button
                onClick={() => choose(i)}
                className={`rounded-3xl ${catColors[i]} px-6 py-6 text-2xl md:text-3xl font-extrabold text-white shadow-lg transition active:scale-95 ${isRight ? 'ring-8 ring-emerald-300' : ''} ${isWrong ? 'dp-shake ring-8 ring-rose-300' : ''}`}
              >
                {c}
              </button>
              <div className="min-h-[90px] rounded-2xl border-2 border-blue-100 bg-white p-3">
                <div className="flex flex-wrap gap-2">
                  {placed[i].map((p, k) => (
                    <span key={k} className={`rounded-xl px-3 py-1 text-base font-bold ${p.ok ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>{p.text}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {answer !== null && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <FeedbackBadge ok={answer === item.cat} text={answer === item.cat ? 'To‘g‘ri joy! +10' : `To‘g‘ri javob: ${cats[item.cat]}`} />
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= items.length ? 'Natijalar' : 'Keyingisi'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 5) Savol - javob */
function QAGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(() => shuffle(topic.qa), [topic]);
  const LIMIT = 30;
  const [idx, setIdx] = useState(0);
  const [show, setShow] = useState(false);
  const [time, setTime] = useState(LIMIT);
  const [running, setRunning] = useState(true);
  const card = cards[idx];

  useEffect(() => {
    if (!running || show) return;
    if (time <= 0) { setShow(true); return; }
    const id = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [time, running, show]);

  const judge = (ok) => {
    if (ok) award(10);
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else { setIdx(idx + 1); setShow(false); setTime(LIMIT); setRunning(true); }
  };

  const pct = (time / LIMIT) * 100;
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">Savol {idx + 1} / {cards.length}</span>
        <button onClick={() => setRunning((r) => !r)} className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2 text-2xl font-extrabold ${time <= 10 ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-800'}`}>
          <Timer size={28} /> {time} s {!running && '(pauza)'}
        </button>
      </div>
      <div className="mb-6 h-3 overflow-hidden rounded-full bg-blue-100">
        <div className={`h-full transition-all duration-1000 ${time <= 10 ? 'bg-rose-500' : 'bg-blue-600'}`} style={{ width: `${pct}%` }} />
      </div>
      <div key={idx} className="dp-pop rounded-[2rem] bg-blue-900 p-8 md:p-12 text-center text-white shadow-xl">
        <div className="text-lg font-semibold text-blue-200">Javob beradi: {teamName}</div>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold leading-tight">{card.q}</h2>
      </div>
      {show ? (
        <div className="dp-pop mt-6 rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6 text-center">
          <div className="text-lg font-bold text-emerald-700">To‘g‘ri javob</div>
          <div className="mt-1 text-2xl md:text-3xl font-extrabold text-emerald-900">{card.a}</div>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button onClick={() => judge(true)} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-8 py-4 text-2xl font-extrabold text-white shadow-lg active:scale-95">
              <Check size={30} /> To‘g‘ri (+10)
            </button>
            <button onClick={() => judge(false)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-500 px-8 py-4 text-2xl font-extrabold text-white shadow-lg active:scale-95">
              <X size={30} /> Noto‘g‘ri
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 text-center">
          <PrimaryButton onClick={() => setShow(true)} icon={Eye}>Javobni ko‘rsatish</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 6) Portlash — raqamli qutilar (Baamboozle uslubida) */
const BOOM_SPECIALS = {
  bomb: { title: 'BOMBA!', desc: 'Jamoa 20 ball yo‘qotadi', icon: Bomb, bg: 'bg-rose-500' },
  gift: { title: 'Sovg‘a!', desc: 'Jamoaga 20 ball sovg‘a qilinadi', icon: Gift, bg: 'bg-emerald-500' },
  swap: { title: 'Almashtirish!', desc: 'Ballar yetakchi jamoa bilan almashadi', icon: Repeat, bg: 'bg-violet-600' },
};

function buildBoomTiles(topic) {
  const questions = shuffle([
    ...drawQuestions(topic, 11, { prefer: ['sort', 'seq', 'odd', 'lesson'] }).map((x) => ({ q: x.q, options: x.options, answer: x.answer, rev: x.rev })),
    ...shuffle(topic.qa || []).slice(0, 4).map((x) => ({ q: x.q, a: x.a })),
  ]);
  // Bir xil savol takrorlanmasin (umumiy mavzuda quiz va qa bir xil savollardan iborat)
  const seen = new Set();
  const unique = questions.filter((x) => (seen.has(x.q) ? false : (seen.add(x.q), true))).slice(0, 15);
  const points = [10, 15, 20, 25];
  const items = unique.map((q) => ({ type: 'q', q, points: points[Math.floor(Math.random() * points.length)], double: false }));
  if (items.length) {
    const d = items[Math.floor(Math.random() * items.length)];
    d.double = true;
    d.points *= 2;
  }
  const specials = ['bomb', 'gift', 'swap'];
  if (items.length >= 12) specials.push('bomb');
  return shuffle([...items, ...specials.map((type) => ({ type }))]).map((t, i) => ({
    ...t,
    n: i + 1,
    opened: false,
    owner: null, // jamoa indeksi (to‘g‘ri javob) | -1 (noto‘g‘ri) | 'special'
    opts: t.type === 'q' && t.q.options ? shuffle(t.q.options.map((o, k) => ({ text: o, correct: k === t.q.answer }))) : null,
  }));
}

function BoomGame({ topic, award, nextTurn, onFinish, teams, turn, updateTeams }) {
  const [tiles, setTiles] = useState(() => buildBoomTiles(topic));
  const [active, setActive] = useState(null); // ochilgan quti indeksi
  const [picked, setPicked] = useState(null); // tanlangan variant indeksi
  const [revealed, setRevealed] = useState(false); // ochiq savolda javob ko‘rsatildi
  const [result, setResult] = useState(null); // 'ok' | 'bad' | 'special'
  const [specialText, setSpecialText] = useState('');
  const [time, setTime] = useState(20);
  const tile = active !== null ? tiles[active] : null;
  const teamName = teams[turn]?.name || '';

  // Savol taymeri
  useEffect(() => {
    if (!tile || tile.type !== 'q' || result) return;
    if (time <= 0) { setRevealed(true); return; }
    const id = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [tile, time, result]);

  const applySpecial = (type) => {
    playSound(type === 'bomb' ? 'boom' : type === 'gift' ? 'gift' : 'flip');
    if (type === 'bomb') {
      updateTeams((ts) => ts.map((t, i) => (i === turn ? { ...t, score: Math.max(0, t.score - 20) } : t)));
      setSpecialText(`${teamName} 20 ball yo‘qotdi`);
    } else if (type === 'gift') {
      award(20);
      setSpecialText(`${teamName} +20 ball oldi`);
    } else if (type === 'swap') {
      if (teams.length < 2) {
        award(10);
        setSpecialText('Yakka o‘yinda almashtirish o‘rniga +10 ball');
      } else {
        let leader = -1;
        teams.forEach((t, i) => { if (i !== turn && (leader < 0 || t.score > teams[leader].score)) leader = i; });
        const mine = teams[turn].score;
        const theirs = teams[leader].score;
        updateTeams((ts) => ts.map((t, i) => (i === turn ? { ...t, score: theirs } : i === leader ? { ...t, score: mine } : t)));
        setSpecialText(`${teamName} va ${teams[leader].name} ballari almashdi (${mine} ↔ ${theirs})`);
      }
    }
  };

  const open = (idx) => {
    if (active !== null || tiles[idx].opened) return;
    setActive(idx);
    setPicked(null);
    setRevealed(false);
    setTime(20);
    if (tiles[idx].type === 'q') {
      setResult(null);
    } else {
      setResult('special');
      applySpecial(tiles[idx].type);
    }
  };

  const chooseOption = (i) => {
    if (picked !== null || !tile?.opts) return;
    setPicked(i);
    const ok = tile.opts[i].correct;
    if (ok) award(tile.points);
    setResult(ok ? 'ok' : 'bad');
  };

  const judgeOpen = (ok) => {
    if (ok) award(tile.points);
    setResult(ok ? 'ok' : 'bad');
  };

  const close = () => {
    const owner = result === 'special' ? 'special' : result === 'ok' ? turn : -1;
    const next = tiles.map((t, i) => (i === active ? { ...t, opened: true, owner } : t));
    setTiles(next);
    setActive(null);
    setResult(null);
    nextTurn();
    if (next.every((t) => t.opened)) onFinish();
  };

  const left = tiles.filter((t) => !t.opened).length;
  const cols = tiles.length > 12 ? 'grid-cols-4 md:grid-cols-6' : 'grid-cols-3 md:grid-cols-4';

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl text-slate-500">
          <b className="text-blue-900">{teamName}</b>, qutini tanlang! Ichida savol, bomba yoki sovg‘a bo‘lishi mumkin.
        </p>
        <span className="rounded-2xl bg-blue-50 px-4 py-2 text-lg font-bold text-blue-800">Qoldi: {left} ta</span>
      </div>

      <div className={`grid ${cols} gap-3 md:gap-4`}>
        {tiles.map((t, i) => {
          if (!t.opened) {
            return (
              <button
                key={t.n}
                onClick={() => open(i)}
                className="flex aspect-square md:aspect-[4/3] items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-blue-800 text-5xl md:text-6xl font-extrabold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-1 hover:from-blue-400 active:scale-95"
              >
                {t.n}
              </button>
            );
          }
          if (t.owner === 'special') {
            const sp = BOOM_SPECIALS[t.type];
            const SI = sp.icon;
            return (
              <div key={t.n} className={`flex aspect-square md:aspect-[4/3] flex-col items-center justify-center gap-1 rounded-3xl ${sp.bg} text-white opacity-60`}>
                <SI size={40} />
                <span className="text-sm font-bold">{sp.title}</span>
              </div>
            );
          }
          const st = typeof t.owner === 'number' && t.owner >= 0 ? TEAM_STYLES[t.owner] : null;
          return (
            <div
              key={t.n}
              className={`flex aspect-square md:aspect-[4/3] flex-col items-center justify-center rounded-3xl border-2 ${st ? `${st.border} ${st.light} ${st.text}` : 'border-slate-200 bg-slate-100 text-slate-400'}`}
            >
              {st ? <Check size={40} /> : <X size={40} />}
              <span className="mt-1 text-base font-extrabold">{st ? `+${t.points}` : '0'}</span>
            </div>
          );
        })}
      </div>

      {/* Ochilgan quti */}
      {tile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/60 p-4 backdrop-blur-sm">
          <div className="dp-pop max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-white p-6 md:p-10 shadow-2xl">
            {tile.type !== 'q' ? (
              (() => {
                const sp = BOOM_SPECIALS[tile.type];
                const SI = sp.icon;
                return (
                  <div className="text-center">
                    <div className={`dp-boom mx-auto flex h-40 w-40 items-center justify-center rounded-full ${sp.bg} text-white shadow-2xl`}>
                      <SI size={90} />
                    </div>
                    <h2 className="mt-6 text-5xl md:text-7xl font-extrabold text-blue-950">{sp.title}</h2>
                    <p className="mt-3 text-2xl text-slate-600">{sp.desc}</p>
                    <p className="mt-4 text-2xl font-extrabold text-blue-700">{specialText}</p>
                    <PrimaryButton onClick={close} icon={ArrowRight} className="mt-8">Davom etish</PrimaryButton>
                  </div>
                );
              })()
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-2xl bg-blue-900 px-4 py-2 text-xl font-extrabold text-white">{tile.n}-quti</span>
                    <span className="rounded-2xl bg-amber-100 px-4 py-2 text-xl font-extrabold text-amber-700">{tile.points} ball</span>
                    {tile.double && (
                      <span className="inline-flex items-center gap-1 rounded-2xl bg-rose-500 px-4 py-2 text-xl font-extrabold text-white">
                        <Zap size={22} /> Ikki baravar!
                      </span>
                    )}
                  </div>
                  {!result && (
                    <span className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-2xl font-extrabold ${time <= 5 ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-800'}`}>
                      <Timer size={26} /> {time} s
                    </span>
                  )}
                </div>
                <p className="mt-6 text-lg font-semibold text-slate-500">Javob beradi: {teamName}</p>
                <h2 className="mt-1 text-3xl md:text-5xl font-extrabold leading-tight text-blue-950">{tile.q.q}</h2>

                {tile.opts ? (
                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {tile.opts.map((o, i) => {
                      const colors = ['bg-blue-600', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500'];
                      const done = picked !== null || (revealed && result === null);
                      const state = !done ? '' : o.correct ? 'ring-8 ring-emerald-300' : picked === i ? 'opacity-50 ring-8 ring-rose-300' : 'opacity-40';
                      return (
                        <button
                          key={i}
                          onClick={() => chooseOption(i)}
                          disabled={picked !== null}
                          className={`flex items-center gap-4 rounded-3xl ${colors[i]} px-6 py-5 text-left text-2xl md:text-3xl font-extrabold text-white shadow-lg transition active:scale-[0.98] ${state}`}
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/25">{'ABCD'[i]}</span>
                          <span className="flex-1">{o.text}</span>
                          {done && o.correct && <CheckCircle2 size={34} />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-8">
                    {revealed || result ? (
                      <div className="rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6 text-center">
                        <div className="text-lg font-bold text-emerald-700">To‘g‘ri javob</div>
                        <div className="mt-1 text-2xl md:text-3xl font-extrabold text-emerald-900">{tile.q.a}</div>
                        {!result && (
                          <div className="mt-6 flex flex-wrap justify-center gap-4">
                            <button onClick={() => judgeOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-8 py-4 text-2xl font-extrabold text-white shadow-lg active:scale-95">
                              <Check size={30} /> To‘g‘ri (+{tile.points})
                            </button>
                            <button onClick={() => judgeOpen(false)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-500 px-8 py-4 text-2xl font-extrabold text-white shadow-lg active:scale-95">
                              <X size={30} /> Noto‘g‘ri
                            </button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center">
                        <PrimaryButton onClick={() => setRevealed(true)} icon={Eye}>Javobni ko‘rsatish</PrimaryButton>
                      </div>
                    )}
                  </div>
                )}

                {/* Variantli savolda vaqt tugasa */}
                {tile.opts && revealed && result === null && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <FeedbackBadge ok={false} text="Vaqt tugadi" />
                    <PrimaryButton onClick={close} icon={ArrowRight}>Davom etish</PrimaryButton>
                  </div>
                )}

                {result && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <FeedbackBadge ok={result === 'ok'} text={result === 'ok' ? `To‘g‘ri! +${tile.points}` : 'Ball berilmadi'} />
                    <PrimaryButton onClick={close} icon={ArrowRight}>Davom etish</PrimaryButton>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   8. O‘YIN EKRANI, HISOB VA NATIJA
   ============================================================ */

/* ---------- Yangi o‘yinlar uchun yordamchilar ---------- */

const APOS_RE = /[‘’'ʻʼ`]/;

/** So‘zni o‘zbek harflariga ajratadi: o‘, g‘, sh, ch — bitta harf. */
function splitLetters(word) {
  const out = [];
  for (let i = 0; i < word.length; i++) {
    const c = word[i];
    const n = word[i + 1];
    const lc = c.toLowerCase();
    if ((lc === 'o' || lc === 'g') && n && APOS_RE.test(n)) { out.push(c + '‘'); i++; continue; }
    if ((lc === 's' || lc === 'c') && n && n.toLowerCase() === 'h') { out.push(c + n); i++; continue; }
    out.push(c);
  }
  return out;
}

const isLetterTok = (t) => /\p{L}/u.test(t);

/** Mavzudan so‘z topish o‘yinlari uchun «so‘z + izoh» kartalari. */
function wordCards(topic) {
  const seen = new Set();
  const out = [];
  const add = (word, hint) => {
    if (!word || !hint) return;
    const w = String(word).replace(/\(.*?\)/g, '').replace(/[.,!?«»"“”:;]/g, '').trim().replace(/^-+|-+$/g, '').trim().toLowerCase();
    if (!w || /\d/.test(w)) return;
    if (!/^[\p{L}‘’'ʻʼ`\- ]+$/u.test(w)) return;
    if (w.split(/\s+/).length > 2) return;
    const letters = splitLetters(w).filter(isLetterTok);
    if (letters.length < 3 || letters.length > 12) return;
    if (seen.has(w)) return;
    seen.add(w);
    out.push({ word: w, hint: String(hint) });
  };
  (topic.pairs || []).forEach(([a, b]) => { add(a, b); add(b, a); });
  (topic.quiz || []).forEach((q) => add(q.options[q.answer], q.q));
  (topic.qa || []).forEach((x) => add(x.a, x.q));
  return out;
}

/* ============================================================
   SAVOLLAR BANKI
   Muammo (ustozlar fikri): bitta mavzudagi barcha o‘yinlarda bir xil 6–7 ta test savoli aylanardi.
   Yechim: mavzuning boshqa materiallaridan ham (juftliklar, guruhlash, savol-javob, voqealar tartibi,
   ortiqchasini top, dars slaydlaridagi savollar) avtomatik test savollari yasaladi va o‘yinlar
   bankdan oldin chiqmagan savollarni oladi.
   ============================================================ */
const qClip = (t) => String(t ?? '').replace(/\s+/g, ' ').trim();
const qFits = (t, n) => { const v = qClip(t); return v.length > 0 && v.length <= n; };
/** Matnni «» ichiga oladi (agar o‘zi qo‘shtirnoqda bo‘lmasa). */
const qQuote = (t) => { const v = qClip(t); return /^[«"“].*[»"”]$/.test(v) ? v : `«${v}»`; };

/** Matn «shakli»: chiziqcha bilan boshlanadimi (qo‘shimcha), raqammi, katta harfmi va h.k. */
const qShape = (t) => {
  const v = qClip(t);
  if (/^[-–]/.test(v)) return 'suffix';
  if (/^\d/.test(v)) return 'num';
  if (/^[«"“]/.test(v)) return 'quote';
  if (/^\p{Lu}/u.test(v)) return 'upper';
  return 'lower';
};

/** To‘g‘ri javobga shakli va uzunligi o‘xshash noto‘g‘ri variantlarni tanlaydi (aldamchi, lekin adolatli). */
function qDistractors(correct, pool, k = 3) {
  const c = qClip(correct);
  const seen = new Set([c.toLowerCase()]);
  const shape = qShape(c);
  const len = Math.max(1, c.length);
  const words = c.split(' ').length;
  const cands = [];
  pool.forEach((x) => {
    const v = qClip(x);
    const key = v.toLowerCase();
    if (!v || seen.has(key)) return;
    seen.add(key);
    const ratio = Math.max(len, v.length) / Math.max(1, Math.min(len, v.length));
    const score = (qShape(v) === shape ? 0 : 3) + Math.min(3, ratio - 1) + Math.min(2, Math.abs(v.split(' ').length - words) / 3) + Math.random() * 1.2;
    cands.push({ v, score });
  });
  return cands.sort((a, b) => a.score - b.score).slice(0, k).map((o) => o.v);
}

function qMake(key, q, correct, distractors, src, min = 3, extra = {}) {
  const options = [qClip(correct), ...distractors];
  if (!options[0] || options.length < min) return null;
  return { key, q: qClip(q), options, answer: 0, src, ...extra };
}

const QUESTION_BANK_CACHE = new WeakMap();

/** Mavzudagi barcha materiallardan yig‘ilgan test savollari (to‘g‘ri javob indeksi `answer`da). */
function questionBank(topic) {
  if (!topic) return [];
  if (QUESTION_BANK_CACHE.has(topic)) return QUESTION_BANK_CACHE.get(topic);
  const out = [];
  const seenPair = new Set();
  const seenText = new Set();
  const push = (x, { uniqueText = false } = {}) => {
    if (!x || !x.q) return;
    const t = x.q.toLowerCase();
    const k = `${t}|${qClip(x.options[x.answer]).toLowerCase()}`;
    if (seenPair.has(k) || (uniqueText && seenText.has(t))) return;
    seenPair.add(k);
    seenText.add(t);
    out.push(x);
  };

  // 1) Ustoz/darslik test savollari — asosiy manba
  (topic.quiz || []).forEach((x, i) => {
    if (!x || !x.q || !Array.isArray(x.options) || x.options.filter(Boolean).length < 2) return;
    push({ key: `quiz:${i}`, q: qClip(x.q), options: x.options, answer: x.answer ?? 0, src: 'quiz', fact: `q:${i}` });
  });

  // 2) Juftliklar — ikki yo‘nalishda
  const pairs = (topic.pairs || []).filter((p) => Array.isArray(p) && qClip(p[0]) && qClip(p[1]));
  if (pairs.length >= 3) {
    pairs.forEach(([a, b], i) => {
      const others = pairs.filter((_, j) => j !== i);
      if (qFits(a, 70) && qFits(b, 120)) push(qMake(`pa:${i}`, `${qQuote(a)} — unga qaysi javob mos keladi?`, b, qDistractors(b, others.map((p) => p[1])), 'pairs', 3, { fact: `p:${i}` }));
      if (qFits(a, 60) && qFits(b, 120)) push(qMake(`pb:${i}`, `Qaysi biri bunga mos keladi: ${qQuote(b)}?`, a, qDistractors(a, others.map((p) => p[0])), 'pairs', 3, { fact: `p:${i}` }));
    });
  }

  // 3) Guruhlash
  const sort = topic.sort;
  if (sort && Array.isArray(sort.categories) && sort.categories.length >= 2 && (sort.items || []).length >= 4) {
    sort.categories.forEach((cat, ci) => {
      const inCat = sort.items.filter((x) => x.cat === ci).map((x) => x.text);
      const outCat = sort.items.filter((x) => x.cat !== ci).map((x) => x.text);
      if (outCat.length < 2) return;
      inCat.forEach((t, k) => push(qMake(`so:${ci}:${k}`, `Qaysi biri ${qQuote(cat)} guruhiga kiradi?`, t, qDistractors(t, outCat), 'sort', 3, { fact: `s:${qClip(t).toLowerCase()}` })));
    });
    sort.items.forEach((it, k) => {
      const cat = sort.categories[it.cat];
      if (!cat || !qFits(it.text, 80)) return;
      push(qMake(`sg:${k}`, `${qQuote(it.text)} qaysi guruhga kiradi?`, cat, qDistractors(cat, sort.categories), 'sort', 2, { fact: `s:${qClip(it.text).toLowerCase()}` }));
    });
  }

  // 4) Savol-javob: to‘g‘ri javob + shu mavzudagi boshqa javoblar
  const qa = (topic.qa || []).filter((x) => x && qClip(x.q) && qClip(x.a));
  if (qa.length >= 3) {
    qa.forEach((x, i) => {
      if (!qFits(x.a, 120)) return;
      const others = qa.filter((_, j) => j !== i).map((y) => y.a).filter((a) => qFits(a, 120));
      push(qMake(`qa:${i}`, x.q, x.a, qDistractors(x.a, others), 'qa'), { uniqueText: true });
    });
  }

  // 5) Voqealar tartibi
  (topic.sequences || []).forEach((sq, si) => {
    const items = (sq.items || []).map(qClip).filter(Boolean);
    if (items.length < 4) return;
    push(qMake(`sf:${si}`, `${qClip(sq.title) || 'Tartib'}: qaysi biri eng birinchi keladi?`, items[0], qDistractors(items[0], items.slice(1)), 'seq'));
    push(qMake(`sl:${si}`, `${qClip(sq.title) || 'Tartib'}: qaysi biri eng oxirida keladi?`, items[items.length - 1], qDistractors(items[items.length - 1], items.slice(0, -1)), 'seq'));
    items.slice(0, -1).forEach((it, k) => {
      if (!qFits(it, 110)) return;
      const next = items[k + 1];
      push(qMake(`sn:${si}:${k}`, `${qQuote(it)} — bundan keyin nima keladi?`, next, qDistractors(next, items.filter((_, j) => j !== k && j !== k + 1)), 'seq'));
    });
  });

  // 6) Ortiqchasini top
  (topic.odd || []).forEach((o, i) => {
    const items = (o.items || []).map(qClip).filter(Boolean);
    if (items.length < 3 || o.answer == null || !items[o.answer]) return;
    const right = items[o.answer];
    push(qMake(`od:${i}`, 'Qaysi biri ortiqcha?', right, items.filter((_, k) => k !== o.answer), 'odd', 3, { why: o.why }));
  });

  // 7) Dars slaydlaridagi «bosib ochiladigan» savollar
  const reveals = [];
  (Array.isArray(topic.lesson) ? topic.lesson : []).forEach((sl) => (Array.isArray(sl?.reveal) ? sl.reveal : []).forEach((r) => {
    if (r && qClip(r.q) && qFits(r.a, 120)) reveals.push(r);
  }));
  if (reveals.length >= 3) {
    reveals.forEach((r, i) => push(qMake(`rv:${i}`, r.q, r.a, qDistractors(r.a, reveals.filter((_, j) => j !== i).map((y) => y.a)), 'lesson'), { uniqueText: true }));
  }

  QUESTION_BANK_CACHE.set(topic, out);
  return out;
}

/** Qaysi savol necha marta chiqqani (mavzu bo‘yicha).
 *  2026-12-02: sessionStorage o‘rniga localStorage — ertangi darsda ham hisob davom etadi
 *  (ustozlar: «savollar takrorlanyapti»). Har mavzuda `_a` — to‘g‘ri javoblar hisobi: bitta faktning
 *  boshqa shakldagi savoli (test, juftlik, saralash) ham yaqinda chiqqan bo‘lsa, keyinga suriladi. */
const Q_USED_KEY = 'darsplay_q_used_v2';
const Q_USED_OLD_KEY = 'darsplay_q_used_v1';
let Q_USED = null;
function qUsedStore() {
  if (Q_USED) return Q_USED;
  Q_USED = {};
  try { Q_USED = JSON.parse(localStorage.getItem(Q_USED_KEY) || '{}') || {}; } catch { Q_USED = {}; }
  try {
    const old = JSON.parse(sessionStorage.getItem(Q_USED_OLD_KEY) || 'null');
    if (old && typeof old === 'object') {
      Object.entries(old).forEach(([id, m]) => { if (!Q_USED[id]) Q_USED[id] = m; });
      sessionStorage.removeItem(Q_USED_OLD_KEY);
    }
  } catch { /* yopiq bo‘lishi mumkin */ }
  return Q_USED;
}
function qUsedSave() {
  try {
    const ids = Object.keys(Q_USED || {});
    // Juda ko‘p mavzu yig‘ilsa, eng eskilarini tashlaymiz (localStorage to‘lib qolmasin)
    if (ids.length > 600) ids.sort((a, b) => (Q_USED[a]._t || 0) - (Q_USED[b]._t || 0)).slice(0, ids.length - 600).forEach((k) => { delete Q_USED[k]; });
    localStorage.setItem(Q_USED_KEY, JSON.stringify(Q_USED || {}));
  } catch { /* localStorage yopiq bo‘lishi mumkin */ }
}
/** Mavzu bo‘yicha hisob obyekti (savol kalitlari, `_a` javoblar, `_i` boshqa o‘yin bandlari, `_t` vaqt). */
function qUsedTopic(topic) {
  const store = qUsedStore();
  const id = String(topic?.id || topic?.title || 'mavzu');
  const used = store[id] || (store[id] = {});
  used._t = Date.now();
  return used;
}

/**
 * Oddiy ro‘yxatdan (harf, imlo, ortiqchasi) n ta band oladi: avval kam chiqqanlari.
 * Natija aralashtirilgan; hisob localStorage'da.
 */
function drawItems(topic, kind, list, n, keyOf = (x) => JSON.stringify(x)) {
  const arr = Array.isArray(list) ? list : [];
  if (!arr.length) return [];
  const used = qUsedTopic(topic);
  const m = used._i || (used._i = {});
  const picked = arr
    .map((x) => ({ x, k: `${kind}:${keyOf(x)}` }))
    .map((o) => ({ ...o, s: (m[o.k] || 0) + Math.random() * 0.9 }))
    .sort((a, b) => a.s - b.s)
    .slice(0, n);
  picked.forEach((o) => { m[o.k] = (m[o.k] || 0) + 1; });
  qUsedSave();
  return shuffle(picked.map((o) => o.x));
}

/**
 * Bankdan n ta savol oladi: avval hali chiqmaganlari, keyin kamroq chiqqanlari.
 * prefer — shu manbalar biroz oldinroq keladi (masalan Millioner uchun ['quiz', 'qa']).
 */
/**
 * TAKRORLASH (2026-12-08): oldingi mavzular.
 * Shu sinf/fandagi oldingi darslar, eng yaqini birinchi (hali o‘tilmagan keyingi darslar olinmaydi).
 */
function prevTopics(topic, max = 8) {
  const place = WG_PLACE.get(topic);
  if (!place) return [];
  const out = [];
  for (let j = place.i - 1; j >= 0 && out.length < max; j--) {
    const t = place.arr[j];
    if (t && questionBank(t).length) out.push(t);
  }
  return out;
}

/**
 * Savollar: shu mavzudan + oldingi mavzulardan takrorlash.
 * Odatda o‘yinning ~30% i takrorlash; shu mavzuning hali chiqmagan savollari kamaysa, ulushi oshadi
 * (lekin kamida yarmi doim shu mavzudan). Har bir takrorlash savoli o‘z mavzusining hisobiga yoziladi —
 * u yerda ham takrorlanmaydi. Takrorlash savolida `rev` (mavzu nomi) bor — o‘yinda belgi chiqadi.
 */
function drawQuestions(topic, n, opts = {}) {
  const prev = opts.noRev ? [] : prevTopics(topic);
  if (!prev.length || n < 3) return drawOwnQuestions(topic, n, opts);
  let own = questionBank(topic);
  if (opts.filter) own = own.filter(opts.filter);
  const used = qUsedTopic(topic);
  const unused = own.filter((x) => !(used[x.key] || 0)).length;
  let rev = Math.round(n * 0.3);
  const ownMin = Math.ceil(n / 2);
  if (unused < n - rev) rev = n - Math.max(ownMin, Math.min(unused, n - rev));
  rev = Math.max(0, Math.min(rev, n - Math.min(ownMin, own.length)));
  const mine = drawOwnQuestions(topic, n - rev, opts);
  const answers = new Set(mine.map((x) => qClip(x.options[x.answer]).toLowerCase()));
  const texts = new Set(mine.map((x) => x.q.toLowerCase()));
  const extra = [];
  // Yaqin darslar ko‘proq, lekin uzoqroqlari ham goh-goh chiqadi
  const order = shuffle(prev.map((t, k) => ({ t, w: Math.random() * (1 + k * 0.6) }))).sort((a, b) => a.w - b.w).map((o) => o.t);
  for (let round = 0; extra.length < rev && round < 3; round++) {
    for (const t of order) {
      if (extra.length >= rev) break;
      const got = drawOwnQuestions(t, 1, { ...opts, noRev: true, skip: (x) => answers.has(qClip(x.options[x.answer]).toLowerCase()) || texts.has(x.q.toLowerCase()) })[0];
      if (!got) continue;
      answers.add(qClip(got.options[got.answer]).toLowerCase());
      texts.add(got.q.toLowerCase());
      extra.push({ ...got, rev: t.title, key: `rev:${t.id}:${got.key}` });
    }
  }
  // Takrorlash yetmasa — shu mavzudan to‘ldiramiz
  const more = extra.length < rev ? drawOwnQuestions(topic, rev - extra.length, { ...opts, skip: (x) => mine.includes(x) }) : [];
  return shuffle([...mine, ...more.filter((x) => !mine.includes(x)), ...extra]);
}

function drawOwnQuestions(topic, n, { filter, prefer = [], skip } = {}) {
  let bank = questionBank(topic);
  if (skip) bank = bank.filter((x) => !skip(x));
  if (filter) bank = bank.filter(filter);
  if (!bank.length) return [];
  const used = qUsedTopic(topic);
  const ans = used._a || (used._a = {});
  const ansKey = (x) => qClip(x.options[x.answer]).toLowerCase();
  const order = bank
    .map((x) => ({ x, s: (used[x.key] || 0) * 100 + (ans[ansKey(x)] || 0) * 4 + (prefer.includes(x.src) ? 0 : 1) + Math.random() * 1.5 }))
    .sort((a, b) => a.s - b.s)
    .map((o) => o.x);
  // Bir o‘yinda bitta faktni ikki xil so‘rash bo‘lmasin: to‘g‘ri javoblari bir xil savollar birga tushmaydi
  const ranked = [];
  const answers = new Set();
  const texts = {};
  const srcN = {};
  // Savol-javobdan yasalgan testlarda variantlar osonroq topiladi — bitta o‘yinda ko‘pi bilan 2 tasi
  const SRC_CAP = { qa: 2, odd: 2, lesson: 3 };
  // Bitta fakt (juftlik ikki yo‘nalishda, guruhlashdagi bitta so‘z) bir o‘yinda bir marta so‘raladi;
  // oldingi savol javobi keyingi savol matnida bo‘lsa (yoki aksincha) — bu ham takror/ishora, olinmaydi
  const facts = new Set();
  const overlaps = (x) => {
    const t = x.q.toLowerCase();
    const a = qClip(x.options[x.answer]).toLowerCase();
    return ranked.some((y) => {
      const ya = qClip(y.options[y.answer]).toLowerCase();
      return (ya.length >= 4 && t.includes(ya)) || (a.length >= 4 && y.q.toLowerCase().includes(a));
    });
  };
  const take = (x, strict) => {
    if (ranked.length >= n || ranked.includes(x)) return;
    const a = qClip(x.options[x.answer]).toLowerCase();
    const t = x.q.toLowerCase();
    if (strict && (answers.has(a) || (srcN[x.src] || 0) >= (SRC_CAP[x.src] ?? n))) return;
    if ((texts[t] || 0) >= 1 || (x.fact && facts.has(x.fact)) || (strict !== 0 && overlaps(x))) return;
    if (x.fact) facts.add(x.fact);
    answers.add(a);
    texts[t] = (texts[t] || 0) + 1;
    srcN[x.src] = (srcN[x.src] || 0) + 1;
    ranked.push(x);
  };
  // Avval hali eng kam so‘ralgan savollar (takrorsiz), faqat ular tugasa — oldin chiqqanlari
  const minUse = Math.min(...order.map((x) => used[x.key] || 0));
  const fresh = order.filter((x) => (used[x.key] || 0) === minUse);
  fresh.forEach((x) => take(x, true));
  fresh.forEach((x) => take(x, false));
  fresh.forEach((x) => take(x, 0)); // takrordan ko‘ra kichik ishora afzal
  order.forEach((x) => take(x, true));
  // Yetmasa: avval faktlari takrorlanmaydiganlar, keyin qolganlari
  if (ranked.length < n) order.forEach((x) => { if (ranked.length < n && !ranked.includes(x) && !(x.fact && facts.has(x.fact))) { if (x.fact) facts.add(x.fact); ranked.push(x); } });
  if (ranked.length < n) order.forEach((x) => { if (ranked.length < n && !ranked.includes(x)) ranked.push(x); });
  ranked.forEach((x) => { used[x.key] = (used[x.key] || 0) + 1; const a = ansKey(x); ans[a] = (ans[a] || 0) + 1; });
  qUsedSave();
  return shuffle(ranked);
}

/** «Rostmi?» o‘yini uchun to‘g‘ri/noto‘g‘ri tasdiqlar. */
function tfCards(topic) {
  const out = [];
  const allPairs = topic.pairs || [];
  // Har safar juftliklarning bir qismi — kartalar bir xil bo‘lib qolmasin
  const pairs = shuffle(allPairs).slice(0, 6);
  pairs.forEach((p) => {
    const others = allPairs.filter((x) => x !== p);
    if (others.length && Math.random() < 0.5) {
      const o = others[Math.floor(Math.random() * others.length)];
      out.push({ a: p[0], b: o[1], ok: false, right: p[1] });
    } else {
      out.push({ a: p[0], b: p[1], ok: true, right: p[1] });
    }
  });
  drawQuestions(topic, 8, { filter: (q) => q.src !== 'odd' && q.src !== 'seq' && q.src !== 'pairs' }).forEach((q) => {
    const right = q.options[q.answer];
    if (Math.random() < 0.5) out.push({ q: q.q, b: right, ok: true, right });
    else {
      const wrong = q.options.filter((_, k) => k !== q.answer);
      out.push({ q: q.q, b: wrong[Math.floor(Math.random() * wrong.length)], ok: false, right });
    }
  });
  return shuffle(out).slice(0, 12);
}

function prepQuiz(topic, n = 10, opts = {}) {
  return drawQuestions(topic, n, opts).map((q) => ({
    ...q,
    opts: shuffle(q.options.map((o, i) => ({ text: o, correct: i === q.answer })).filter((o) => qClip(o.text))),
  }));
}

/** Kichik taymer hook: `running` bo‘lsa har soniyada kamayadi. */
function useCountdown(limit, running, resetKey, onEnd) {
  const [time, setTime] = useState(limit);
  const endRef = useRef(onEnd);
  endRef.current = onEnd;
  useEffect(() => { setTime(limit); }, [resetKey, limit]);
  useEffect(() => {
    if (!running) return;
    if (time <= 0) { endRef.current?.(); return; }
    const id = setTimeout(() => setTime((x) => x - 1), 1000);
    return () => clearTimeout(id);
  }, [time, running]);
  return time;
}

function TimerPill({ time, limit }) {
  const low = time <= Math.max(3, Math.round(limit / 3));
  useEffect(() => { if (time > 0 && time <= 3) playSound('tick'); }, [time]);
  return (
    <div className={`inline-flex items-center gap-2 rounded-2xl px-5 py-2 text-2xl font-extrabold ${low ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-800'}`}>
      <Timer size={28} /> {time} s
    </div>
  );
}

/* 7) Rostmi? — tez to‘g‘ri/noto‘g‘ri */
function TrueFalseGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(() => tfCards(topic), [topic]);
  const LIMIT = 10;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null); // true | false | 'time'
  const [streak, setStreak] = useState(0);
  const card = cards[idx];
  const time = useCountdown(LIMIT, picked === null, idx, () => { setPicked('time'); setStreak(0); });

  const answer = (v) => {
    if (picked !== null) return;
    setPicked(v);
    if (v === card.ok) {
      const bonus = time >= 7 ? 5 : 0;
      award(10 + bonus);
      setStreak((s) => s + 1);
    } else setStreak(0);
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };
  const correct = picked !== null && picked !== 'time' && picked === card.ok;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <div className="flex items-center gap-3">
          {streak >= 2 && <span className="dp-pop rounded-2xl bg-amber-100 px-4 py-2 text-xl font-extrabold text-amber-700">🔥 {streak} ketma-ket</span>}
          <TimerPill time={time} limit={LIMIT} />
        </div>
      </div>
      <div key={idx} className="dp-pop rounded-[2rem] dp-banner pb-10 p-8 md:p-12 text-center text-white shadow-xl">
        <div className="text-xl font-black uppercase tracking-widest text-amber-300">Bu rostmi?</div>
        {card.q ? (
          <>
            <h2 className="mt-3 text-2xl md:text-4xl font-extrabold leading-tight">{card.q}</h2>
            <div className="mt-6 inline-block rounded-3xl bg-white/15 px-8 py-4 text-3xl md:text-5xl font-extrabold">Javob: {card.b}</div>
          </>
        ) : (
          <div className="mt-4 flex flex-col items-center gap-3">
            <span className="rounded-3xl bg-white/15 px-8 py-4 text-3xl md:text-5xl font-extrabold">{card.a}</span>
            <span className="text-4xl font-extrabold text-violet-200">=</span>
            <span className="rounded-3xl bg-white/15 px-8 py-4 text-2xl md:text-4xl font-extrabold">{card.b}</span>
          </div>
        )}
      </div>
      {picked === null ? (
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button onClick={() => answer(true)} className="flex items-center justify-center gap-3 rounded-3xl bg-emerald-500 py-8 text-3xl md:text-4xl font-extrabold text-white shadow-lg transition active:scale-95 hover:bg-emerald-600">
            <ThumbsUp size={44} /> ROST
          </button>
          <button onClick={() => answer(false)} className="flex items-center justify-center gap-3 rounded-3xl bg-rose-500 py-8 text-3xl md:text-4xl font-extrabold text-white shadow-lg transition active:scale-95 hover:bg-rose-600">
            <ThumbsDown size={44} /> YOLG‘ON
          </button>
        </div>
      ) : (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
          <div>
            <FeedbackBadge ok={correct} text={picked === 'time' ? 'Vaqt tugadi!' : correct ? 'To‘g‘ri!' : 'Noto‘g‘ri'} />
            {!card.ok && <div className="mt-3 text-xl font-bold text-slate-700">To‘g‘risi: <span className="text-emerald-700">{card.right}</span></div>}
          </div>
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 8) Harflar — aralash harflardan so‘z yig‘ish */
function AnagramGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(() => shuffle(wordCards(topic)).slice(0, 8), [topic]);
  const [idx, setIdx] = useState(0);
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else setIdx(idx + 1);
  };
  return <AnagramRound key={idx} card={cards[idx]} idx={idx} total={cards.length} award={award} onNext={next} teamName={teamName} />;
}

function AnagramRound({ card, idx, total, award, onNext, teamName }) {
  const tokens = useMemo(() => splitLetters(card.word), [card]);
  const letters = useMemo(() => tokens.map((t, i) => ({ t, i })).filter((x) => isLetterTok(x.t)), [tokens]);
  const tiles = useMemo(() => {
    let s = shuffle(letters);
    for (let k = 0; k < 5 && letters.length > 1 && s.every((x, j) => x.t === letters[j].t); k++) s = shuffle(letters);
    return s.map((x, j) => ({ id: j, t: x.t }));
  }, [letters]);
  const [chosen, setChosen] = useState([]); // tile id lar
  const [status, setStatus] = useState(null); // null | 'ok' | 'bad' | 'shown'
  const [hintUsed, setHintUsed] = useState(false);

  const target = letters.map((x) => x.t.toLowerCase()).join('|');
  const attempt = chosen.map((id) => tiles[id].t.toLowerCase()).join('|');

  useEffect(() => {
    if (status || chosen.length !== letters.length) return;
    if (attempt === target) { setStatus('ok'); award(hintUsed ? 5 : 10); }
    else { setStatus('bad'); const t = setTimeout(() => setStatus(null), 900); return () => clearTimeout(t); }
  }, [chosen, letters.length, attempt, target, status, award, hintUsed]);

  const pick = (id) => { if (!status && !chosen.includes(id)) setChosen((c) => [...c, id]); };
  const unpick = (pos) => { if (!status || status === 'bad') setChosen((c) => c.filter((_, k) => k !== pos)); };
  const hint = () => {
    // Birinchi noto‘g‘ri joyni to‘g‘ri harf bilan almashtiradi
    const correctPrefix = [];
    for (let k = 0; k < letters.length; k++) {
      const want = letters[k].t.toLowerCase();
      if (chosen[k] !== undefined && tiles[chosen[k]].t.toLowerCase() === want) correctPrefix.push(chosen[k]);
      else {
        const tile = tiles.find((x) => x.t.toLowerCase() === want && !correctPrefix.includes(x.id));
        if (tile) correctPrefix.push(tile.id);
        break;
      }
    }
    setChosen(correctPrefix);
    setHintUsed(true);
  };
  const next = onNext;
  const cards = { length: total };

  // Javob katakchalari (bo‘sh joy va chiziqcha ko‘rsatiladi)
  let li = 0;
  const slots = tokens.map((t, k) => {
    if (!isLetterTok(t)) return <span key={k} className="flex h-16 w-6 items-end justify-center text-4xl font-extrabold text-slate-400">{t === ' ' ? '' : t}</span>;
    const pos = li++;
    const id = chosen[pos];
    const shown = status === 'shown';
    return (
      <button
        key={k}
        onClick={() => id !== undefined && unpick(pos)}
        className={`flex h-16 min-w-[3.5rem] items-center justify-center rounded-2xl border-4 px-2 text-3xl md:text-4xl font-extrabold uppercase transition ${
          status === 'ok' ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : status === 'bad' ? 'border-rose-400 bg-rose-50 text-rose-700' : id !== undefined || shown ? 'border-blue-500 bg-blue-50 text-blue-900' : 'border-dashed border-blue-200 bg-white text-transparent'
        }`}
      >
        {shown ? t : id !== undefined ? tiles[id].t : '·'}
      </button>
    );
  });

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">So‘z {idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <span className="rounded-2xl bg-blue-50 px-4 py-2 text-lg font-bold text-blue-800">{letters.length} ta harf</span>
      </div>
      <div className="rounded-3xl bg-amber-50 p-6 text-center">
        <div className="text-lg font-bold text-amber-700">Izoh</div>
        <div className="mt-1 text-2xl md:text-3xl font-extrabold text-amber-950">{card.hint}</div>
      </div>
      <div className={`mt-8 flex flex-wrap justify-center gap-2 ${status === 'bad' ? 'dp-shake' : ''}`}>{slots}</div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {tiles.map((x) => {
          const used = chosen.includes(x.id);
          return (
            <button
              key={x.id}
              disabled={used || !!status}
              onClick={() => pick(x.id)}
              className="h-20 min-w-[4.5rem] rounded-2xl bg-blue-600 px-3 text-4xl font-extrabold uppercase text-white shadow-lg transition enabled:hover:-translate-y-1 enabled:active:scale-90 disabled:opacity-20"
            >
              {x.t}
            </button>
          );
        })}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {status === 'ok' || status === 'shown' ? (
          <>
            <FeedbackBadge ok={status === 'ok'} text={status === 'ok' ? `To‘g‘ri! +${hintUsed ? 5 : 10}` : 'Javob ko‘rsatildi'} />
            <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi so‘z'}</PrimaryButton>
          </>
        ) : (
          <>
            <button onClick={() => setChosen([])} className="inline-flex items-center gap-2 rounded-2xl border-2 border-blue-200 bg-white px-5 py-3 text-xl font-bold text-blue-900 hover:bg-blue-50">
              <RotateCcw size={24} /> Tozalash
            </button>
            <button onClick={hint} className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-xl font-bold text-amber-950 hover:bg-amber-300">
              <Lightbulb size={24} /> Yordam (−5)
            </button>
            <button onClick={() => setStatus('shown')} className="inline-flex items-center gap-2 rounded-2xl bg-slate-200 px-5 py-3 text-xl font-bold text-slate-700 hover:bg-slate-300">
              <Eye size={24} /> Javob
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/* 9) Yashirin so‘z — harflarni topib so‘zni ochish */
const UZ_KEYS = ['a', 'b', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'x', 'y', 'z', 'o‘', 'g‘', 'sh', 'ch'];

function HangmanGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(() => shuffle(wordCards(topic)).slice(0, 6), [topic]);
  const [idx, setIdx] = useState(0);
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else setIdx(idx + 1);
  };
  return <HangmanRound key={idx} card={cards[idx]} idx={idx} total={cards.length} award={award} onNext={next} teamName={teamName} />;
}

function HangmanRound({ card, idx, total, award, onNext, teamName }) {
  const LIVES = 6;
  const [guessed, setGuessed] = useState([]);
  const tokens = useMemo(() => splitLetters(card.word).map((t) => (isLetterTok(t) ? t.toLowerCase().replace(APOS_RE, '‘') : t)), [card]);
  const letterSet = useMemo(() => new Set(tokens.filter(isLetterTok)), [tokens]);
  const misses = guessed.filter((g) => !letterSet.has(g)).length;
  const won = [...letterSet].every((l) => guessed.includes(l));
  const lost = !won && misses >= LIVES;
  const done = won || lost;
  const extraKeys = [...letterSet].filter((l) => !UZ_KEYS.includes(l));
  const keys = [...UZ_KEYS, ...extraKeys];

  const awardedRef = useRef(false);
  useEffect(() => {
    if (won && !awardedRef.current) { awardedRef.current = true; award(10 + (LIVES - misses) * 2); }
  }, [won, misses, award]);

  const guess = (k) => { if (!done && !guessed.includes(k)) setGuessed((g) => [...g, k]); };
  const next = onNext;
  const cards = { length: total };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">So‘z {idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <div className="flex gap-1">
          {Array.from({ length: LIVES }, (_, k) => (
            <Heart key={k} size={34} className={k < LIVES - misses ? 'fill-rose-500 text-rose-500' : 'text-slate-300'} />
          ))}
        </div>
      </div>
      <div className="rounded-3xl bg-amber-50 p-6 text-center">
        <div className="text-lg font-bold text-amber-700">Izoh</div>
        <div className="mt-1 text-2xl md:text-3xl font-extrabold text-amber-950">{card.hint}</div>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {tokens.map((t, k) =>
          !isLetterTok(t) ? (
            <span key={k} className="flex h-20 w-6 items-end justify-center text-4xl font-extrabold text-slate-400">{t === ' ' ? '' : t}</span>
          ) : (
            <span
              key={k}
              className={`flex h-20 min-w-[3.75rem] items-center justify-center border-b-8 px-2 text-4xl md:text-5xl font-extrabold uppercase ${
                guessed.includes(t) ? 'border-blue-600 text-blue-950' : lost ? 'border-rose-400 text-rose-500' : 'border-slate-300 text-transparent'
              }`}
            >
              {guessed.includes(t) || lost ? t : '_'}
            </span>
          )
        )}
      </div>
      {done ? (
        <div className="dp-pop mt-8 flex flex-wrap items-center justify-center gap-4">
          <FeedbackBadge ok={won} text={won ? `Topdingiz! +${10 + (LIVES - misses) * 2}` : `So‘z: ${card.word}`} />
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi so‘z'}</PrimaryButton>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {keys.map((k) => {
            const used = guessed.includes(k);
            const hit = used && letterSet.has(k);
            return (
              <button
                key={k}
                disabled={used}
                onClick={() => guess(k)}
                className={`h-16 min-w-[3.75rem] rounded-2xl px-2 text-2xl md:text-3xl font-extrabold uppercase shadow transition active:scale-90 ${
                  hit ? 'bg-emerald-500 text-white' : used ? 'bg-slate-200 text-slate-400' : 'bg-white text-blue-900 ring-2 ring-blue-200 hover:bg-blue-50'
                }`}
              >
                {k}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* 10) Millioner — narvon bo‘ylab ko‘tarilish */
function MillionerGame({ topic, award, nextTurn, onFinish, teamName }) {
  const questions = useMemo(() => {
    const four = prepQuiz(topic, 10, { filter: (q) => q.options.filter(Boolean).length >= 4, prefer: ['quiz', 'pairs'] });
    return four.length >= 5 ? four : prepQuiz(topic, 10, { filter: (q) => q.options.filter(Boolean).length >= 3, prefer: ['quiz'] });
  }, [topic]);
  const LIMIT = 30;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [hidden, setHidden] = useState([]);
  const [poll, setPoll] = useState(null);
  const [used, setUsed] = useState({ fifty: false, poll: false });
  const q = questions[idx];
  const value = (k) => (k + 1) * 10;
  const time = useCountdown(LIMIT, picked === null, idx, () => setPicked(-1));
  const letters = ['A', 'B', 'C', 'D'];

  useEffect(() => { setHidden([]); setPoll(null); }, [idx]);

  const choose = (i) => {
    if (picked !== null || hidden.includes(i)) return;
    setPicked(i);
    if (q.opts[i].correct) award(value(idx));
  };
  const fifty = () => {
    const wrong = q.opts.map((o, i) => (!o.correct ? i : -1)).filter((i) => i >= 0);
    setHidden(shuffle(wrong).slice(0, Math.max(0, q.opts.length - 2)));
    setUsed((u) => ({ ...u, fifty: true }));
  };
  const askClass = () => {
    const correctI = q.opts.findIndex((o) => o.correct);
    const raw = q.opts.map((_, i) => (hidden.includes(i) ? 0 : i === correctI ? 45 + Math.random() * 30 : Math.random() * 25));
    const sum = raw.reduce((a, b) => a + b, 0) || 1;
    setPoll(raw.map((x) => Math.round((x / sum) * 100)));
    setUsed((u) => ({ ...u, poll: true }));
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= questions.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };
  const ok = picked !== null && picked >= 0 && q.opts[picked].correct;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_220px]">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xl font-bold text-blue-600">Javob beradi: {teamName}</span>
          <div className="flex flex-wrap items-center gap-2">
            <button disabled={used.fifty || picked !== null} onClick={fifty} className="rounded-2xl bg-amber-400 px-4 py-2 text-xl font-extrabold text-amber-950 disabled:opacity-30">50 : 50</button>
            <button disabled={used.poll || picked !== null} onClick={askClass} className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-4 py-2 text-xl font-extrabold text-white disabled:opacity-30"><Users size={22} /> Sinf yordami</button>
            <TimerPill time={time} limit={LIMIT} />
          </div>
        </div>
        <div key={idx} className="dp-pop rounded-[2rem] bg-gradient-to-br from-indigo-900 to-blue-800 p-8 text-center text-white shadow-xl">
          <RevTag q={q} dark />
          <div className="text-lg font-bold text-amber-300">{value(idx)} ballik savol</div>
          <h2 className="mt-2 text-2xl md:text-4xl font-extrabold leading-tight">{q.q}</h2>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {q.opts.map((o, i) => {
            const reveal = picked !== null;
            const gone = hidden.includes(i);
            const cls = reveal ? (o.correct ? 'bg-emerald-500 text-white' : picked === i ? 'bg-rose-500 text-white' : 'bg-indigo-50 text-indigo-300') : 'bg-indigo-50 text-indigo-950 hover:bg-amber-100';
            return (
              <button
                key={i}
                disabled={gone || reveal}
                onClick={() => choose(i)}
                className={`relative flex items-center gap-3 overflow-hidden rounded-full border-4 border-indigo-200 px-6 py-5 text-left text-xl md:text-2xl font-extrabold transition ${cls} ${gone ? 'invisible' : ''}`}
              >
                {poll && <span className="absolute inset-y-0 left-0 bg-sky-300/40" style={{ width: `${poll[i]}%` }} />}
                <span className="relative text-amber-500">{letters[i]}:</span>
                <span className="relative flex-1">{o.text}</span>
                {poll && <span className="relative text-lg text-sky-700">{poll[i]}%</span>}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <FeedbackBadge ok={ok} text={picked === -1 ? 'Vaqt tugadi!' : ok ? `To‘g‘ri! +${value(idx)}` : 'Noto‘g‘ri'} />
            <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= questions.length ? 'Natijalar' : 'Keyingi savol'}</PrimaryButton>
          </div>
        )}
      </div>
      <ol className="flex flex-col-reverse gap-1 self-start rounded-3xl bg-indigo-950 p-3">
        {questions.map((_, k) => (
          <li
            key={k}
            className={`flex items-center justify-between rounded-xl px-4 py-2 text-lg font-extrabold ${
              k === idx ? 'bg-amber-400 text-indigo-950' : k < idx ? 'text-emerald-300' : 'text-indigo-200'
            }`}
          >
            <span>{k + 1}</span>
            <span className="flex items-center gap-1">{k === questions.length - 1 && <Crown size={18} />}{value(k)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* 11) Poyga — jamoalar marraga qarab yuguradi */
function RaceGame({ topic, award, nextTurn, onFinish, teams, turn }) {
  const TRACK = teams.length > 1 ? 6 : 8;
  const questions = useMemo(() => {
    const qs = prepQuiz(topic, 12, { prefer: ['pairs', 'sort', 'seq'] });
    const tf = tfCards(topic).map((c) => ({
      q: c.q ? `${c.q} — «${c.b}». Bu to‘g‘rimi?` : `«${c.a}» = «${c.b}». Bu to‘g‘rimi?`,
      opts: [{ text: 'Ha, to‘g‘ri', correct: c.ok }, { text: 'Yo‘q, noto‘g‘ri', correct: !c.ok }],
    }));
    return [...qs, ...tf];
  }, [topic]);
  const [pos, setPos] = useState(() => teams.map(() => 0));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [winner, setWinner] = useState(null);
  const q = questions[idx];
  const colors = ['bg-blue-600', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500'];

  const choose = (i) => {
    if (picked !== null || winner !== null) return;
    setPicked(i);
    if (q.opts[i].correct) {
      award(10);
      const n = pos.map((x, k) => (k === turn ? Math.min(TRACK, x + 1) : x));
      setPos(n);
      if (n[turn] >= TRACK) setWinner(turn);
    }
  };
  const next = () => {
    if (winner !== null || idx + 1 >= questions.length) { onFinish(); return; }
    nextTurn();
    setIdx(idx + 1);
    setPicked(null);
  };

  return (
    <div>
      <div className="space-y-3 rounded-3xl bg-slate-50 p-4">
        {teams.map((t, k) => (
          <div key={k} className={`flex items-center gap-3 rounded-2xl p-2 ${k === turn ? 'bg-white ring-4 ' + TEAM_STYLES[k].ring : ''}`}>
            <span className={`w-28 shrink-0 truncate text-lg font-extrabold ${TEAM_STYLES[k].text}`}>{t.name}</span>
            <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: `repeat(${TRACK + 1}, minmax(0, 1fr))` }}>
              {Array.from({ length: TRACK + 1 }, (_, c) => (
                <div key={c} className={`flex h-14 items-center justify-center rounded-xl ${c === TRACK ? 'bg-slate-800 text-white' : c < pos[k] ? TEAM_STYLES[k].light : 'bg-white border-2 border-slate-200'}`}>
                  {c === pos[k] ? (
                    <span className={`dp-pop flex h-11 w-11 items-center justify-center rounded-full ${TEAM_STYLES[k].bg} text-white shadow-lg`}><Rocket size={24} /></span>
                  ) : c === TRACK ? <Flag size={24} /> : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {winner !== null ? (
        <div className="dp-pop mt-6 rounded-[2rem] bg-amber-100 p-8 text-center">
          <Trophy size={64} className="mx-auto text-amber-500" />
          <div className="mt-2 text-4xl font-extrabold text-amber-900">{teams[winner].name} marraga yetdi!</div>
          <div className="mt-6"><PrimaryButton onClick={next} icon={ArrowRight}>Natijalar</PrimaryButton></div>
        </div>
      ) : (
        <>
          <h2 key={idx} className="dp-pop mt-6 rounded-3xl bg-blue-50 p-6 text-center text-2xl md:text-4xl font-extrabold text-blue-950">
            <span className={`mr-2 ${TEAM_STYLES[turn].text}`}>{teams[turn]?.name}:</span>{q.q}
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {q.opts.map((o, i) => {
              const reveal = picked !== null;
              const st = !reveal ? '' : o.correct ? 'ring-8 ring-emerald-300' : picked === i ? 'opacity-50 ring-8 ring-rose-300' : 'opacity-40';
              return (
                <button key={i} onClick={() => choose(i)} className={`rounded-3xl ${colors[i % 4]} px-6 py-5 text-left text-xl md:text-2xl font-extrabold text-white shadow-lg transition active:scale-[0.98] ${st}`}>
                  {o.text}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <FeedbackBadge ok={q.opts[picked].correct} text={q.opts[picked].correct ? 'Bir qadam oldinga! +10' : 'Joyida qoldi'} />
              <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= questions.length ? 'Natijalar' : 'Keyingi jamoa'}</PrimaryButton>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Scoreboard({ teams, turn, adjust }) {
  return (
    <div className={`grid gap-3 ${teams.length === 1 ? 'grid-cols-1' : teams.length === 2 ? 'grid-cols-2' : teams.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
      {teams.map((t, i) => {
        const st = TEAM_STYLES[i];
        const active = i === turn && teams.length > 1;
        return (
          <div key={i} className={`relative flex items-center gap-3 rounded-2xl p-3 transition ${active ? `dp-sticker ${st.light} -translate-y-1` : 'border-2 border-line/25 bg-white'}`}>
            {active && <Doodle kind="sparkle" size={26} color="#F5BF1F" className="dp-wiggle absolute -right-2 -top-3" />}
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line ${st.bg} text-white`}>
              {teams.length === 1 ? <User size={26} /> : <Users size={26} />}
            </div>
            <div className="min-w-0 flex-1">
              <div className={`truncate text-lg font-extrabold ${st.text}`}>{t.name}</div>
              {active && <div className="text-sm font-bold text-slate-500">Navbat shu jamoada</div>}
            </div>
            <div key={t.score} className="dp-pop text-4xl font-black text-ink tabular-nums">{t.score}</div>
            <div className="flex flex-col gap-1">
              <button onClick={() => adjust(i, 5)} className="rounded-lg bg-slate-100 p-1 text-slate-600 hover:bg-slate-200" title="+5"><Plus size={16} /></button>
              <button onClick={() => adjust(i, -5)} className="rounded-lg bg-slate-100 p-1 text-slate-600 hover:bg-slate-200" title="−5"><Minus size={16} /></button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ResultModal({ teams, onReplay, onOtherGame, onTopics, saveState }) {
  const sorted = [...teams].map((t, i) => ({ ...t, i })).sort((a, b) => b.score - a.score);
  const top = sorted[0];
  const tie = sorted.length > 1 && sorted[1].score === top.score;
  return (
    <Modal>
      <Confetti />
      <KarnaySurnay />
      <div className="relative text-center">
        <div className="dp-seal-in relative mx-auto h-28 w-28">
          <NonMuhri size={112} label="Barakalla muhri" />
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-anor-500 px-3 py-0.5 text-sm font-black text-white shadow">{top.score > 0 ? 'Barakalla!' : 'Yaxshi urinish!'}</span>
        </div>
        <h2 className="mt-5 text-4xl font-black text-ink">O‘yin tugadi!</h2>
        <p className="mt-2 text-2xl font-black text-firuza-600">
          {teams.length === 1 ? `Natija: ${top.score} ball` : tie ? 'Durang!' : `G‘olib: ${top.name}`}
        </p>
        {teams.length > 1 && top.score > 0 && (() => {
          const tops = sorted.filter((t) => t.score === top.score);
          const n = tops.reduce((a, t) => a + (t.members || []).length, 0);
          return n > 0 ? (
            <p className="mx-auto mt-3 max-w-md rounded-2xl bg-amber-50 px-4 py-2 text-lg font-bold text-amber-800 ring-1 ring-amber-200">
              {tie ? 'Teng kelgan jamoalarning' : `«${top.name}»ning`} har bir a’zosiga <b>+{top.score} ball</b> ({n} o‘quvchi). Qolgan jamoalarga ball yozilmaydi.
            </p>
          ) : null;
        })()}
      </div>
      {teams.length > 1 && (
        <div className="mt-6 space-y-3">
          {sorted.map((t, k) => (
            <div key={t.i} className={`flex items-center gap-4 rounded-2xl ${TEAM_STYLES[t.i].light} p-4`}>
              <span className="w-8 text-2xl font-extrabold text-slate-400">{k + 1}</span>
              <span className={`flex-1 text-2xl font-extrabold ${TEAM_STYLES[t.i].text}`}>{t.name}</span>
              <span className="text-3xl font-black text-ink">{t.score}</span>
            </div>
          ))}
        </div>
      )}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <button onClick={onReplay} className="dp-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-4 text-lg font-black text-ink hover:bg-amber-300">
          <RotateCcw size={22} /> Qayta o‘ynash
        </button>
        <button onClick={onOtherGame} className="dp-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-paper px-4 py-4 text-lg font-black text-ink ring-1 ring-line hover:bg-amber-50">
          <LayoutGrid size={22} /> Boshqa o‘yin
        </button>
        <button onClick={onTopics} className="dp-btn inline-flex items-center justify-center gap-2 rounded-2xl bg-paper px-4 py-4 text-lg font-black text-ink ring-1 ring-line hover:bg-amber-50">
          <BookOpen size={22} /> Mavzular
        </button>
      </div>
      {saveState && (
        <p className={`mt-4 text-center text-base font-semibold ${saveState === 'error' ? 'text-rose-600' : 'text-slate-500'}`}>
          {saveState === 'saving' ? 'Natija saqlanmoqda...' : saveState === 'saved' ? '✓ Natija sinf reytingiga saqlandi' : 'Natijani saqlab bo‘lmadi'}
        </p>
      )}
    </Modal>
  );
}

/* ============================================================
   Fikrlash o‘yinlari: Voqealar zanjiri, Ortiqchasini top, Bahs, Ijodiy topshiriq
   ============================================================ */

/* 12) Voqealar zanjiri — voqealarni to‘g‘ri tartibda joylash */
function SequenceGame({ topic, award, nextTurn, onFinish, teamName }) {
  const rounds = useMemo(() => (topic.sequences || []).filter((s) => (s.items || []).length >= 3), [topic]);
  const [round, setRound] = useState(0);
  const next = () => {
    nextTurn();
    if (round + 1 >= rounds.length) onFinish();
    else setRound(round + 1);
  };
  if (!rounds.length) return null;
  return <SequenceRound key={round} seq={rounds[round]} idx={round} total={rounds.length} award={award} onNext={next} teamName={teamName} last={round + 1 >= rounds.length} />;
}

function SequenceRound({ seq, idx, total, award, onNext, teamName, last }) {
  const cards = useMemo(() => {
    let s = shuffle(seq.items.map((text, order) => ({ text, order })));
    // Tasodifan to‘g‘ri tartib chiqib qolmasin
    if (s.every((c, i) => c.order === i) && s.length > 1) s = [...s.slice(1), s[0]];
    return s;
  }, [seq]);
  const [placed, setPlaced] = useState([]); // order raqamlari
  const [wrong, setWrong] = useState(null);
  const [mistakes, setMistakes] = useState(0);
  const done = placed.length === seq.items.length;
  const bonusGiven = useRef(false);

  useEffect(() => {
    if (done && !bonusGiven.current) {
      bonusGiven.current = true;
      if (mistakes === 0) award(10);
      playSound('win');
    }
  }, [done, mistakes, award]);

  const pick = (c) => {
    if (done || placed.includes(c.order)) return;
    if (c.order === placed.length) {
      setPlaced((p) => [...p, c.order]);
      award(5);
    } else {
      setWrong(c.order);
      setMistakes((m) => m + 1);
      playSound('wrong');
      setTimeout(() => setWrong(null), 600);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{total > 1 ? `${idx + 1} / ${total} • ` : ''}Navbat: {teamName}</span>
        <span className="rounded-2xl bg-rose-50 px-4 py-2 text-lg font-bold text-rose-600">Xato: {mistakes}</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">{seq.title || 'Voqealarni tartib bilan joylang'}</h2>
      <p className="mt-1 text-lg text-slate-500">Qaysi voqea birinchi bo‘lgan? Kartalarni tartib bilan bosing.</p>

      <ol className="mt-5 space-y-2">
        {seq.items.map((text, i) => {
          const ok = i < placed.length;
          return (
            <li key={i} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-lg md:text-2xl font-bold transition ${ok ? 'dp-pop border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-dashed border-slate-200 bg-slate-50 text-slate-300'}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-extrabold ${ok ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>{i + 1}</span>
              {ok ? text : '...'}
            </li>
          );
        })}
      </ol>

      {!done ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {cards.filter((c) => !placed.includes(c.order)).map((c) => (
            <button
              key={c.order}
              onClick={() => pick(c)}
              className={`rounded-2xl border-2 p-4 text-left text-lg md:text-2xl font-bold shadow-sm transition active:scale-95 ${wrong === c.order ? 'dp-shake border-rose-400 bg-rose-50 text-rose-700' : 'border-blue-200 bg-white text-blue-950 hover:border-blue-500 hover:bg-blue-50'}`}
            >
              {c.text}
            </button>
          ))}
        </div>
      ) : (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-emerald-50 p-5">
          <div className="text-2xl font-extrabold text-emerald-700">
            Zanjir tiklandi! {mistakes === 0 ? '🌟 Xatosiz: +10 bonus' : `Xatolar: ${mistakes}`}
          </div>
          <PrimaryButton onClick={onNext} icon={ArrowRight}>{last ? 'Natijalar' : 'Keyingi zanjir'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 13) Ortiqchasini top — mantiqiy guruhlash */
function OddGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(
    () => drawItems(topic, 'odd', topic.odd, 8, (c) => (c.items || []).join('|')).map((c) => ({ ...c, opts: shuffle(c.items.map((text, i) => ({ text, odd: i === c.answer }))) })),
    [topic],
  );
  const LIMIT = 25;
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null); // indeks | 'time'
  const card = cards[idx];
  const time = useCountdown(LIMIT, picked === null, idx, () => setPicked('time'));
  if (!card) return null;

  const choose = (k) => {
    if (picked !== null) return;
    setPicked(k);
    if (card.opts[k].odd) award(10 + (time >= 15 ? 5 : 0));
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };
  const ok = picked !== null && picked !== 'time' && card.opts[picked].odd;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <TimerPill time={time} limit={LIMIT} />
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-teal-600 to-cyan-700 p-6 text-center text-white shadow-xl">
        <div className="text-2xl md:text-3xl font-extrabold">Qaysi biri ortiqcha?</div>
        <p className="mt-1 text-lg text-teal-100">Uchtasini nima birlashtiradi? Bittasi bu guruhga kirmaydi.</p>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {card.opts.map((o, k) => {
          let cls = 'border-teal-200 bg-white text-blue-950 hover:border-teal-500 hover:bg-teal-50';
          if (picked !== null) {
            if (o.odd) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            else if (k === picked) cls = 'border-rose-400 bg-rose-50 text-rose-700';
            else cls = 'border-slate-200 bg-white text-slate-400';
          }
          return (
            <button key={k} onClick={() => choose(k)} disabled={picked !== null} className={`min-h-[96px] rounded-3xl border-4 p-5 text-2xl md:text-3xl font-extrabold transition active:scale-95 ${cls}`}>
              {o.text}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
          <div className="min-w-0 flex-1">
            <FeedbackBadge ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? 'To‘g‘ri!' : 'Noto‘g‘ri'} />
            <p className="mt-3 text-xl font-semibold text-slate-700"><Lightbulb size={22} className="mr-1 inline text-amber-500" />{card.why}</p>
          </div>
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 16) Qaysi harf? — tushirib qoldirilgan harfni topish (x/h, q/k, b/p ...) */
const LETTER_LIMIT = 15;
function fillWord(w, a) {
  const v = a === 'qo‘shib' ? '' : a;
  return w.replace('…', v);
}
function LetterGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(() => mixImlo(topic, 'letters', topic.letters, HARD_LETTERS, 8, (c) => c.w).map((c) => ({ ...c, opts: shuffle(c.opts) })), [topic]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null); // variant | 'time'
  const card = cards[idx];
  const time = useCountdown(LETTER_LIMIT, picked === null, idx, () => { setPicked('time'); playSound('wrong'); });
  if (!card) return null;
  const choose = (o) => {
    if (picked !== null) return;
    setPicked(o);
    if (o === card.a) award(10 + (time >= 10 ? 5 : 0));
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };
  const ok = picked === card.a;
  const [left, right] = card.w.split('…');
  const shown = picked === null ? null : card.a === 'qo‘shib' ? '' : card.a;
  return (
    <div data-noconv="1" className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <TimerPill time={time} limit={LETTER_LIMIT} />
      </div>
      <div className="rounded-[2rem] dp-banner pb-10 p-6 text-center text-white shadow-xl">
        <div className="text-xl font-bold text-violet-100">Nuqtalar o‘rniga qaysi harf yoziladi?</div>
        <div className="mt-4 select-none break-all text-5xl md:text-7xl font-black tracking-wide">
          {left}
          <span className={`mx-1 inline-block min-w-[1.2em] rounded-2xl px-2 ${picked === null ? 'bg-white/20 text-white/80' : ok ? 'bg-emerald-400 text-white' : 'bg-amber-300 text-indigo-900'}`}>
            {picked === null ? '?' : shown || '·'}
          </span>
          {right}
        </div>
      </div>
      <div className={`mt-6 grid gap-4 ${card.opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {card.opts.map((o) => {
          let cls = 'border-violet-200 bg-white text-indigo-900 hover:border-violet-500 hover:bg-violet-50';
          if (picked !== null) {
            if (o === card.a) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700';
            else if (o === picked) cls = 'border-rose-400 bg-rose-50 text-rose-600';
            else cls = 'border-slate-200 bg-white text-slate-300';
          }
          return (
            <button key={o} onClick={() => choose(o)} disabled={picked !== null} className={`min-h-[120px] rounded-3xl border-4 text-5xl md:text-6xl font-black transition active:scale-95 ${cls}`}>
              {o === 'qo‘shib' ? <span className="text-3xl">qo‘shib</span> : o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
          <div className="min-w-0 flex-1">
            <FeedbackBadge ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? 'To‘g‘ri!' : 'Noto‘g‘ri'} />
            <p className="mt-3 text-2xl font-bold text-slate-700">To‘g‘ri yozilishi: <span className="text-emerald-700">{fillWord(card.w, card.a)}</span></p>
          </div>
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 17) Imlo bellashuvi — ikki yozilishdan to‘g‘risini topish */
const SPELL_LIMIT = 10;
function SpellGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cards = useMemo(
    () => mixImlo(topic, 'spell', topic.spell, HARD_SPELL, 8, (c) => (c.opts || []).join('|')).map((c) => {
      const right = c.opts[c.a];
      return { right, opts: shuffle(c.opts) };
    }),
    [topic],
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [streak, setStreak] = useState(0);
  const card = cards[idx];
  const time = useCountdown(SPELL_LIMIT, picked === null, idx, () => { setPicked('time'); setStreak(0); playSound('wrong'); });
  if (!card) return null;
  const choose = (o) => {
    if (picked !== null) return;
    setPicked(o);
    if (o === card.right) { award(10 + (streak >= 2 ? 5 : 0)); setStreak((s) => s + 1); } else setStreak(0);
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= cards.length) onFinish();
    else { setIdx(idx + 1); setPicked(null); }
  };
  const ok = picked === card.right;
  return (
    <div data-noconv="1" className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{idx + 1} / {cards.length} • Javob beradi: {teamName}</span>
        <div className="flex items-center gap-3">
          {streak >= 2 && <span className="rounded-full bg-orange-100 px-4 py-2 text-lg font-extrabold text-orange-600"><Zap size={20} className="mr-1 inline" />{streak} ketma-ket</span>}
          <TimerPill time={time} limit={SPELL_LIMIT} />
        </div>
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-center text-white shadow-xl">
        <div className="text-2xl md:text-3xl font-extrabold">Qaysi biri to‘g‘ri yozilgan?</div>
        <p className="mt-1 text-lg text-emerald-100">10 soniya ichida tanlang. 3 ta ketma-ket to‘g‘ri javob — bonus!</p>
      </div>
      <div className={`mt-6 grid gap-4 ${card.opts.length > 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {card.opts.map((o) => {
          let cls = 'border-emerald-200 bg-white text-blue-950 hover:border-emerald-500 hover:bg-emerald-50';
          if (picked !== null) {
            if (o === card.right) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700';
            else if (o === picked) cls = 'border-rose-400 bg-rose-50 text-rose-600 line-through';
            else cls = 'border-slate-200 bg-white text-slate-300 line-through';
          }
          return (
            <button key={o} onClick={() => choose(o)} disabled={picked !== null} className={`min-h-[130px] break-words rounded-3xl border-4 p-5 text-3xl md:text-5xl font-black transition active:scale-95 ${cls}`}>
              {o}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
          <FeedbackBadge ok={ok} text={picked === 'time' ? `Vaqt tugadi! To‘g‘risi: ${card.right}` : ok ? 'To‘g‘ri!' : `Noto‘g‘ri. To‘g‘risi: ${card.right}`} />
          <PrimaryButton onClick={next} icon={ArrowRight}>{idx + 1 >= cards.length ? 'Natijalar' : 'Keyingi'}</PrimaryButton>
        </div>
      )}
    </div>
  );
}

/* 14) Bahs maydoni — tanqidiy fikrlash, ikki tomon dalillari */
const DEBATE_TIME = 60;
function DebateGame({ topic, nextTurn, onFinish, teams, turn, updateTeams }) {
  const claims = useMemo(() => shuffle(topic.debate || []), [topic]);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | pro | con | judge
  const [hint, setHint] = useState(false);
  const [given, setGiven] = useState({ pro: null, con: null });
  const claim = claims[idx];
  const multi = teams.length > 1;
  const proIdx = turn;
  const conIdx = multi ? (turn + 1) % teams.length : turn;
  const proName = multi ? teams[proIdx]?.name : 'Qo‘shiluvchilar';
  const conName = multi ? teams[conIdx]?.name : 'Qarshi chiquvchilar';
  const running = phase === 'pro' || phase === 'con';
  const time = useCountdown(DEBATE_TIME, running, `${idx}-${phase}`, () => {
    playSound('flip');
    setHint(false);
    setPhase((p) => (p === 'pro' ? 'con' : 'judge'));
  });
  if (!claim) return null;

  const give = (side, pts) => {
    if (given[side] !== null) return;
    setGiven((g) => ({ ...g, [side]: pts }));
    if (pts > 0) {
      playSound('correct');
      const ti = side === 'pro' ? proIdx : conIdx;
      updateTeams((ts) => ts.map((t, i) => (i === ti ? { ...t, score: t.score + pts } : t)));
    }
  };
  const next = () => {
    nextTurn();
    if (idx + 1 >= claims.length) onFinish();
    else { setIdx(idx + 1); setPhase('ready'); setHint(false); setGiven({ pro: null, con: null }); }
  };
  const skip = () => { setHint(false); setPhase((p) => (p === 'pro' ? 'con' : 'judge')); };

  const Side = ({ side, name, active }) => (
    <div className={`rounded-3xl border-4 p-5 transition ${active ? (side === 'pro' ? 'border-emerald-400 bg-emerald-50 shadow-lg' : 'border-rose-400 bg-rose-50 shadow-lg') : 'border-slate-100 bg-white opacity-70'}`}>
      <div className={`flex items-center gap-2 text-xl font-extrabold ${side === 'pro' ? 'text-emerald-700' : 'text-rose-700'}`}>
        {side === 'pro' ? <ThumbsUp size={26} /> : <ThumbsDown size={26} />} {side === 'pro' ? 'Qo‘shilaman' : 'Qarshiman'}
      </div>
      <div className="mt-1 truncate text-2xl font-extrabold text-blue-950">{name}</div>
      {phase === 'judge' && (
        <div className="mt-4">
          <div className="mb-2 text-base font-bold text-slate-500">Dalillar kuchi:</div>
          <div className="flex flex-wrap gap-2">
            {[0, 5, 10, 15].map((p) => (
              <button
                key={p}
                onClick={() => give(side, p)}
                disabled={given[side] !== null}
                className={`rounded-2xl px-4 py-3 text-xl font-extrabold transition active:scale-95 ${given[side] === p ? 'bg-blue-600 text-white' : given[side] !== null ? 'bg-slate-100 text-slate-300' : 'bg-white text-blue-900 ring-2 ring-blue-200 hover:bg-blue-50'}`}
              >
                {p === 0 ? '0' : `+${p}`}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">Bahs {idx + 1} / {claims.length}</span>
        {running && <TimerPill time={time} limit={DEBATE_TIME} />}
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-amber-500 to-orange-600 p-6 md:p-10 text-center text-white shadow-xl">
        <div className="flex items-center justify-center gap-2 text-lg font-bold uppercase tracking-wide text-amber-100"><Scale size={24} /> Bahs mavzusi</div>
        <h2 className="mt-3 text-2xl md:text-4xl font-extrabold leading-tight">«{claim.claim}»</h2>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Side side="pro" name={proName} active={phase === 'pro' || phase === 'judge'} />
        <Side side="con" name={conName} active={phase === 'con' || phase === 'judge'} />
      </div>

      <div className="mt-5 rounded-3xl bg-slate-50 p-5">
        {phase === 'ready' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl text-slate-700">Har bir tomonga <b>{DEBATE_TIME} soniya</b>. Avval qo‘shiluvchilar, keyin qarshi tomon dalil keltiradi. O‘qituvchi oxirida ball beradi.</p>
            <PrimaryButton onClick={() => setPhase('pro')} icon={Play}>Bahsni boshlash</PrimaryButton>
          </div>
        )}
        {running && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="text-2xl font-extrabold text-blue-950">
                So‘z navbati: <span className={phase === 'pro' ? 'text-emerald-600' : 'text-rose-600'}>{phase === 'pro' ? proName : conName}</span>
              </div>
              {hint ? (
                <p className="dp-pop mt-2 text-xl text-slate-700"><Lightbulb size={22} className="mr-1 inline text-amber-500" />{phase === 'pro' ? claim.pro : claim.con}</p>
              ) : (
                (phase === 'pro' ? claim.pro : claim.con) && (
                  <button onClick={() => setHint(true)} className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-100 px-4 py-2 text-lg font-bold text-amber-800 hover:bg-amber-200">
                    <Lightbulb size={20} /> Yordamchi dalil
                  </button>
                )
              )}
            </div>
            <button onClick={skip} className="inline-flex items-center gap-2 rounded-2xl border-2 border-blue-200 px-5 py-3 text-lg font-bold text-blue-900 hover:bg-blue-50">
              Tugatdik <ArrowRight size={22} />
            </button>
          </div>
        )}
        {phase === 'judge' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl text-slate-700">Har bir tomonning dalillarini baholang: aniq misol, mantiq va asardan dalil uchun ko‘proq ball.</p>
            <PrimaryButton onClick={next} disabled={given.pro === null || given.con === null} icon={ArrowRight}>
              {idx + 1 >= claims.length ? 'Natijalar' : 'Keyingi bahs'}
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}

/* 15) Ijodiy topshiriq — yopiq kartalar, taymer va yulduzli baho */
function CreativeGame({ topic, award, nextTurn, onFinish, teamName }) {
  const deck = useMemo(() => shuffle(topic.creative || []).slice(0, 6), [topic]);
  const [used, setUsed] = useState([]);
  const [open, setOpen] = useState(null);
  const [phase, setPhase] = useState('pick'); // pick | show | run | rate
  const task = open !== null ? deck[open] : null;
  const limit = task?.time || 90;
  const time = useCountdown(limit, phase === 'run', `${open}-${phase === 'run'}`, () => { playSound('flip'); setPhase('rate'); });

  const flip = (k) => {
    if (phase !== 'pick' || used.includes(k)) return;
    playSound('flip');
    setOpen(k);
    setPhase('show');
  };
  const rate = (stars) => {
    if (stars > 0) award(stars * 10);
    const nu = [...used, open];
    setUsed(nu);
    nextTurn();
    if (nu.length >= deck.length) { onFinish(); return; }
    setOpen(null);
    setPhase('pick');
  };

  if (phase === 'pick') {
    return (
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 text-xl font-bold text-blue-600">Navbat: {teamName} • Kartani tanlang</div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {deck.map((_, k) => (
            <button
              key={k}
              onClick={() => flip(k)}
              disabled={used.includes(k)}
              className={`flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-3xl text-white shadow-lg transition active:scale-95 ${used.includes(k) ? 'bg-slate-200 text-slate-400 shadow-none' : 'bg-gradient-to-br from-fuchsia-500 to-violet-700 hover:scale-[1.02]'}`}
            >
              {used.includes(k) ? <Check size={44} /> : <Palette size={48} />}
              <span className="text-3xl font-extrabold">{k + 1}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">{used.length + 1} / {deck.length} • Bajaradi: {teamName}</span>
        {phase === 'run' && <TimerPill time={time} limit={limit} />}
      </div>
      <div key={open} className="dp-pop rounded-[2rem] dp-banner pb-10 p-8 md:p-12 text-center text-white shadow-xl">
        <div className="flex items-center justify-center gap-2 text-lg font-bold uppercase tracking-wide text-fuchsia-100"><Sparkles size={22} /> Ijodiy topshiriq</div>
        <h2 className="mt-4 text-2xl md:text-4xl font-extrabold leading-snug">{task.task}</h2>
        <div className="mt-4 text-lg text-fuchsia-100">Vaqt: {limit} soniya</div>
      </div>
      <div className="mt-6 rounded-3xl bg-slate-50 p-5">
        {phase === 'show' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl text-slate-700">Jamoa tayyor bo‘lsa, taymerni ishga tushiring.</p>
            <PrimaryButton onClick={() => setPhase('run')} icon={Timer}>Boshlash</PrimaryButton>
          </div>
        )}
        {phase === 'run' && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xl font-bold text-slate-700">Jamoa ishlamoqda...</p>
            <button onClick={() => setPhase('rate')} className="inline-flex items-center gap-2 rounded-2xl border-2 border-blue-200 px-5 py-3 text-lg font-bold text-blue-900 hover:bg-blue-50">
              Tayyor <Check size={22} />
            </button>
          </div>
        )}
        {phase === 'rate' && (
          <div>
            <p className="mb-3 text-xl font-bold text-slate-700">Ijodkorlikni baholang:</p>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3].map((s) => (
                <button key={s} onClick={() => rate(s)} className="inline-flex items-center gap-1 rounded-2xl bg-amber-400 px-5 py-4 text-2xl font-extrabold text-amber-950 shadow transition hover:bg-amber-300 active:scale-95">
                  {Array.from({ length: s }).map((_, i) => <Star key={i} size={26} fill="currentColor" />)}
                  <span className="ml-2 text-lg">+{s * 10}</span>
                </button>
              ))}
              <button onClick={() => rate(0)} className="rounded-2xl border-2 border-slate-200 px-5 py-4 text-lg font-bold text-slate-500 hover:bg-white">Bajarilmadi</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   16) O‘YIN BEKATLARI — Adabiyot (6–10-sinflar) uchun jamoaviy «bekatlar» o‘yini.
   Bir o‘yinda 4–8 xil bekat: Test, Blits (kim tezroq), Topqirlar (javobni yozish),
   Og‘zaki savol, Voqealar zanjiri, Saralash, Ortiqchasini top, Jonli topshiriq.
   Asosiy qoida (ustoz talabi, 2026-12-07): bitta o‘yinda hech bir savol (va bitta fakt) ikki marta chiqmaydi;
   keyingi o‘yinlarda avval hali chiqmagan savollar olinadi (hisob `qUsedTopic`da, boshqa o‘yinlar bilan umumiy).
   ============================================================ */
let ADAB_TOPIC_SET = null;
const STATIONS_READY = new WeakMap();
/** Adabiyot darsi va kamida 3 ta bekatga material bormi (natija keshlanadi). */
function stationsReady(topic) {
  if (!isAdabTopic(topic)) return false;
  if (!STATIONS_READY.has(topic)) STATIONS_READY.set(topic, stationsPlan(topic, 2).length >= 3);
  return STATIONS_READY.get(topic);
}
function isAdabTopic(topic) {
  if (!ADAB_TOPIC_SET) ADAB_TOPIC_SET = new Set(Object.values(CONTENT.adabiyot || {}).flat());
  return ADAB_TOPIC_SET.has(topic);
}

const stNorm = (s) => qClip(s).toLowerCase().replace(/[‘’ʻʼ`'´]/g, '\'').replace(/[«»"“”.,!?:;()]/g, '').replace(/\s+/g, ' ').trim();

const ST_STOP = new Set(['qaysi', 'javob', 'keladi', 'unga', 'bunga', 'biri', 'nima', 'nega', 'necha', 'qanday', 'qayerda', 'qachon', 'haqida', 'bilan', 'uchun', 'emas', 'asar', 'asarda', 'asarning', 'nomi', 'kimning', 'toping', 'ayting', 'qilgan', 'bolgan', 'degan', 'deyiladi', 'ataladi', 'nimani', 'qaysisi', 'shunday', 'mumkin']);
/** Savol/javobdagi mazmunli so‘z o‘zaklari (5 harfgacha) — bitta faktni boshqa shaklda so‘rashni aniqlash uchun. */
function stStems(t) {
  return new Set(stNorm(t).replace(/['-]/g, '').split(/[^\p{L}\d]+/u).filter((w) => w.length >= 4 && !ST_STOP.has(w)).map((w) => w.slice(0, 5)));
}
/** a ning javobi b ning savol+javobida to‘liq bor bo‘lsa (yoki aksincha) — bu bitta faktning takrori. */
function stSameFact(a, b) {
  const sub = (x, y) => x.size > 0 && [...x].every((w) => y.has(w));
  return sub(a.ansS, b.allS) || sub(b.ansS, a.allS);
}

/** Kalit bo‘yicha kam chiqqanlarini oldin beradi (hisobni o‘zgartirmaydi). */
function stRank(topic, kind, list, keyOf) {
  const used = qUsedTopic(topic);
  const m = used._i || {};
  return (Array.isArray(list) ? list : [])
    .map((x) => ({ x, k: `${kind}:${keyOf(x)}` }))
    .map((o) => ({ ...o, s: (m[o.k] || 0) + Math.random() * 0.9 }))
    .sort((a, b) => a.s - b.s);
}

/** Bekatda ko‘rsatilgan bandni «chiqdi» deb belgilaydi — keyingi o‘yinlarda orqaga suriladi. */
function stMark(topic, entry) {
  if (!entry) return;
  const used = qUsedTopic(topic);
  if (entry.bank) {
    const x = entry.bank;
    used[x.key] = (used[x.key] || 0) + 1;
    const ans = used._a || (used._a = {});
    const a = qClip(x.options[x.answer]).toLowerCase();
    ans[a] = (ans[a] || 0) + 1;
  } else if (entry.k) {
    const m = used._i || (used._i = {});
    m[entry.k] = (m[entry.k] || 0) + 1;
  }
  qUsedSave();
}

const STATION_TYPES = {
  test: { name: 'Test bekati', desc: '4 variantdan to‘g‘risini tanlang', icon: ListChecks, grad: 'from-sky-500 to-blue-700', pts: 10 },
  blits: { name: 'Blits: kim tezroq?', desc: 'Birinchi bosgan jamoa javob beradi: rostmi yoki yolg‘on? Xato — minus!', icon: Zap, grad: 'from-amber-400 to-orange-600', pts: 15 },
  topqir: { name: 'Topqirlar', desc: 'Variant yo‘q — javobni o‘zingiz yozasiz', icon: PenLine, grad: 'from-fuchsia-500 to-violet-700', pts: 20 },
  oral: { name: 'Og‘zaki savol', desc: 'Jamoa og‘zaki javob beradi, ustoz baholaydi', icon: MessageCircleQuestion, grad: 'from-firuza-500 to-teal-700', pts: 15 },
  zanjir: { name: 'Voqealar zanjiri', desc: 'Voqealarni to‘g‘ri tartibda tering', icon: ListOrdered, grad: 'from-cyan-500 to-blue-800', pts: 20 },
  saralash: { name: 'Saralash', desc: 'Har bir bandni o‘z guruhiga joylang', icon: Target, grad: 'from-emerald-500 to-teal-700', pts: 10 },
  ortiqcha: { name: 'Ortiqchasini top', desc: 'To‘rttadan bittasi guruhga kirmaydi', icon: Shapes, grad: 'from-teal-500 to-cyan-700', pts: 15 },
  jonli: { name: 'Jonli topshiriq', desc: 'Ijodiy vazifa, taymer va ustoz bahosi', icon: Palette, grad: 'from-rose-500 to-fuchsia-700', pts: 10 },
};

/** O‘yin rejasi: har bekatga o‘z savollari, hech biri takrorlanmaydi. */
function stationsPlan(topic, teamN) {
  const T = Math.max(1, teamN || 1);
  const per = T === 1 ? 4 : Math.min(8, T * 2); // bitta bekatda nechta navbat
  const minN = Math.max(2, Math.min(T, 3));
  const seen = new Set(); // savol matnlari va to‘g‘ri javoblar (normallashgan)
  const facts = new Set();
  const out = {};
  const clash = (...texts) => texts.some((t) => { const v = stNorm(t); return v && seen.has(v); });
  const keep = (...texts) => texts.forEach((t) => { const v = stNorm(t); if (v) seen.add(v); });

  // 1) Bank tashqarisidagi bekatlar — avval ular o‘z bandlarini band qiladi
  const seqs = stRank(topic, 'st-seq', (topic.sequences || []).filter((s) => (s.items || []).length >= 3 && s.items.length <= 8), (s) => `${s.title}|${s.items.join('|')}`)
    .filter((o) => !clash(o.x.title + o.x.items.join('|')))
    .slice(0, Math.min(T, 4));
  if (seqs.length) {
    out.zanjir = seqs.map((o) => ({ k: o.k, seq: o.x }));
    seqs.forEach((o) => keep(...o.x.items));
  }

  const sort = topic.sort;
  if (sort && Array.isArray(sort.categories) && sort.categories.length >= 2 && (sort.items || []).length >= 3) {
    const items = stRank(topic, 'st-sort', sort.items.filter((it) => qClip(it.text) && sort.categories[it.cat]), (it) => it.text)
      .filter((o) => !clash(o.x.text)).slice(0, per);
    if (items.length >= minN) {
      out.saralash = items.map((o) => ({ k: o.k, text: o.x.text, cat: o.x.cat, cats: sort.categories }));
      items.forEach((o) => keep(o.x.text));
    }
  }

  const odds = stRank(topic, 'st-odd', (topic.odd || []).filter((o) => (o.items || []).length >= 3 && o.items[o.answer]), (o) => o.items.join('|'))
    .slice(0, per);
  if (odds.length >= Math.min(minN, 2)) {
    out.ortiqcha = odds.map((o) => ({ k: o.k, odd: o.x }));
  }

  const taken = []; // {ansS, allS} — mazmun bo‘yicha takrorni tekshirish uchun
  const fact = (q, a) => ({ ansS: stStems(a), allS: new Set([...stStems(q), ...stStems(a)]) });
  const qa = stRank(topic, 'st-qa', (topic.qa || []).filter((x) => qClip(x.q) && qClip(x.a)), (x) => x.q)
    .filter((o) => !clash(o.x.q));
  const oralN = Math.min(per, Math.max(minN, Math.floor(qa.length / 2)));
  if (qa.length >= minN) {
    const pick = [];
    const pickF = [];
    qa.forEach((o) => {
      if (pick.length >= oralN || clash(o.x.q, o.x.a)) return;
      const f = fact(o.x.q, o.x.a);
      if (pickF.some((y) => stSameFact(f, y))) return;
      pick.push(o); pickF.push(f);
    });
    if (pick.length >= minN) {
      out.oral = pick.map((o) => ({ k: o.k, q: o.x.q, a: o.x.a }));
      pick.forEach((o) => keep(o.x.q, o.x.a));
      taken.push(...pickF);
    }
  }

  const live = [
    ...(topic.creative || []).filter((c) => qClip(c.task)).map((c) => ({ task: c.task, time: c.time || 60 })),
    ...(topic.debate || []).filter((d) => qClip(d.claim)).map((d) => ({ task: `Fikrni dalillang yoki rad eting: ${qQuote(d.claim)}`, time: 60 })),
    ...(topic.lesson || []).filter((s) => s && s.mission && qClip(s.mission.t) && (s.mission.sec || 0) <= 300).map((s) => ({ task: qClip(s.mission.d) ? `${qClip(s.mission.t)}. ${qClip(s.mission.d)}` : qClip(s.mission.t), time: Math.max(45, Math.min(180, s.mission.sec || 90)) })),
  ];
  const lv = stRank(topic, 'st-live', live, (x) => x.task).filter((o) => !clash(o.x.task)).slice(0, Math.min(T, 4));
  if (lv.length) {
    out.jonli = lv.map((o) => ({ k: o.k, task: o.x.task, time: o.x.time }));
    lv.forEach((o) => keep(o.x.task));
  }

  // 2) Savollar banki — Test, Blits va Topqirlar uchun bitta takrorsiz hovuz
  const used = qUsedTopic(topic);
  const ans = used._a || {};
  const skipSrc = new Set([out.zanjir && 'seq', out.saralash && 'sort', out.ortiqcha && 'odd', out.oral && 'qa'].filter(Boolean));
  const ranked = questionBank(topic)
    .filter((x) => !skipSrc.has(x.src) && x.options.filter((o) => qClip(o)).length >= 2)
    .map((x) => ({ x, s: (used[x.key] || 0) * 100 + (ans[qClip(x.options[x.answer]).toLowerCase()] || 0) * 4 + Math.random() * 1.5 }))
    .sort((a, b) => a.s - b.s)
    .map((o) => o.x);
  const pool = [];
  ranked.forEach((x) => {
    const right = x.options[x.answer];
    if (clash(x.q, right) || (x.fact && facts.has(x.fact))) return;
    // Oldingi savol javobi bu savol matnida bo‘lsa (yoki aksincha) — bu ham ishora/takror
    const t = stNorm(x.q);
    const a = stNorm(right);
    if (pool.some((y) => { const ya = stNorm(y.options[y.answer]); return (ya.length >= 4 && t.includes(ya)) || (a.length >= 4 && stNorm(y.q).includes(a)); })) return;
    // Bitta faktni boshqa shaklda so‘rash ham takror: «Zulxumorning otasi kim?» va «Avazxonning qizi — kim?»
    const f = fact(x.q, right);
    if (taken.some((y) => stSameFact(f, y))) return;
    taken.push(f);
    pool.push(x);
    keep(x.q, right);
    if (x.fact) facts.add(x.fact);
  });

  const short = (x) => {
    const a = qClip(x.options[x.answer]);
    return x.src !== 'odd' && x.src !== 'sort' && a.length >= 3 && a.length <= 28 && a.split(' ').length <= 3 && !/[«»"“”]/.test(a) && !/^[-–]/.test(a);
  };
  const buckets = { topqir: [], test: [], blits: [] };
  pool.forEach((x) => {
    if (short(x) && buckets.topqir.length < per && buckets.topqir.length <= buckets.test.length) { buckets.topqir.push(x); return; }
    const canBlits = x.src !== 'odd' && qClip(x.options[x.answer]).length <= 90;
    const target = canBlits && buckets.blits.length < buckets.test.length ? 'blits' : 'test';
    if (buckets[target].length < per) buckets[target].push(x);
    else if (canBlits && buckets.blits.length < per) buckets.blits.push(x);
    else if (short(x) && buckets.topqir.length < per) buckets.topqir.push(x);
  });
  if (buckets.test.length >= minN) {
    out.test = buckets.test.map((x) => ({ bank: x, opts: shuffle(x.options.map((o, i) => ({ text: o, correct: i === x.answer })).filter((o) => qClip(o.text))) }));
  }
  if (buckets.blits.length >= minN) {
    out.blits = buckets.blits.map((x) => {
      const right = x.options[x.answer];
      const wrong = x.options.filter((o, i) => i !== x.answer && qClip(o));
      const truth = !wrong.length || Math.random() < 0.5;
      return { bank: x, q: x.q, shown: truth ? right : wrong[Math.floor(Math.random() * wrong.length)], ok: truth, right };
    });
  }
  if (buckets.topqir.length >= minN) {
    out.topqir = buckets.topqir.map((x) => ({ bank: x, q: x.q, a: x.options[x.answer] }));
  }

  const order = ['test', 'blits', 'topqir', 'oral', 'zanjir', 'saralash', 'ortiqcha', 'jonli'];
  return order.filter((id) => out[id] && out[id].length).map((id) => ({ id, ...STATION_TYPES[id], rounds: out[id] }));
}


function StationsGame({ topic, award, nextTurn, onFinish, teams, turn, updateTeams }) {
  const teamN = teams.length;
  const plan = useMemo(() => stationsPlan(topic, teamN), [topic, teamN]);
  const [done, setDone] = useState({});
  const [active, setActive] = useState(null);
  const [hot, setHot] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const left = plan.filter((s) => !done[s.id]);

  const start = (id) => { playSound('flip'); setHot(null); setActive(id); };
  const spin = () => {
    if (spinning || !left.length) return;
    setSpinning(true);
    const ids = left.map((s) => s.id);
    const stop = 10 + Math.floor(Math.random() * ids.length) + ids.length;
    let k = 0;
    const tick = () => {
      const id = ids[k % ids.length];
      setHot(id);
      playSound('tick');
      k += 1;
      if (k <= stop) setTimeout(tick, 60 + k * 12);
      else setTimeout(() => { setSpinning(false); start(id); }, 650);
    };
    tick();
  };

  if (!plan.length) return <p className="text-xl text-slate-500">Bu darsda bekatlar uchun material yetarli emas.</p>;

  if (active) {
    const st = plan.find((s) => s.id === active);
    return (
      <StationRun
        key={active}
        topic={topic}
        station={st}
        teams={teams}
        turn={turn}
        award={award}
        nextTurn={nextTurn}
        updateTeams={updateTeams}
        onExit={() => setActive(null)}
        onDone={() => { setDone((d) => ({ ...d, [active]: true })); setActive(null); playSound('win'); }}
      />
    );
  }

  const total = plan.reduce((a, s) => a + s.rounds.length, 0);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="dp-kicker text-amber-700">{plan.length} bekat • {total} ta topshiriq • savollar takrorlanmaydi</div>
          <h2 className="text-2xl md:text-3xl font-black text-ink">
            {left.length ? <>Bekatni tanlang <span className="text-lg font-bold text-slate-500">• navbat: <b className={TEAM_STYLES[turn]?.text}>{teams[turn]?.name}</b></span></> : 'Barcha bekatlar o‘ynaldi!'}
          </h2>
        </div>
        {left.length > 0 && (
          <button onClick={spin} disabled={spinning} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3 text-lg font-black text-amber-950 hover:bg-amber-300 disabled:opacity-60">
            <Disc3 size={24} className={spinning ? 'animate-spin' : ''} /> Barabanni aylantir
          </button>
        )}
        <button onClick={onFinish} className={`dp-btn inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-lg font-black ${left.length ? 'border-2 border-line bg-white text-ink hover:bg-paper' : 'bg-blue-700 text-white hover:bg-blue-800'}`}>
          <Trophy size={24} /> {left.length ? 'Yakunlash' : 'Natijalar'}
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plan.map((s, i) => {
          const Icon = s.icon;
          const isDone = !!done[s.id];
          return (
            <button
              key={s.id}
              onClick={() => !isDone && !spinning && start(s.id)}
              disabled={isDone || spinning}
              className={`relative flex min-h-[200px] flex-col overflow-hidden rounded-3xl text-left text-white shadow-lg transition active:scale-95 ${isDone ? 'bg-slate-300 text-slate-500 shadow-none' : `bg-gradient-to-br ${s.grad} hover:-translate-y-1`} ${hot === s.id ? 'scale-105 ring-8 ring-amber-300' : ''}`}
            >
              <span className="absolute right-4 top-4 rounded-full bg-white/25 px-3 py-1 text-base font-black">{i + 1}-bekat</span>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">{isDone ? <Check size={34} /> : <Icon size={32} />}</div>
                <div className="text-2xl font-black leading-tight">{s.name}</div>
                <div className="text-base font-semibold opacity-90">{s.desc}</div>
                <div className="mt-auto text-base font-black opacity-90">{isDone ? 'O‘ynaldi' : `${s.rounds.length} ta topshiriq`}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StationRun({ topic, station, teams, turn, award, nextTurn, updateTeams, onExit, onDone }) {
  const [idx, setIdx] = useState(0);
  const item = station.rounds[idx];
  useEffect(() => { stMark(topic, item); }, [topic, item]);
  const last = idx + 1 >= station.rounds.length;
  const next = (rotate = true) => {
    if (rotate) nextTurn();
    if (last) onDone();
    else setIdx(idx + 1);
  };
  const Icon = station.icon;
  const teamName = teams[turn]?.name;
  const teamStyle = TEAM_STYLES[turn] || TEAM_STYLES[0];
  const props = { item, award, onNext: next, last, teamName, teamStyle, teams, updateTeams, solo: teams.length === 1 };
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button onClick={onExit} className="inline-flex items-center gap-2 rounded-2xl border-2 border-line bg-white px-4 py-2 text-lg font-bold text-ink hover:bg-paper">
          <ArrowLeft size={22} /> Bekatlar
        </button>
        <div className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${station.grad} px-4 py-2 text-lg font-black text-white`}>
          <Icon size={22} /> {station.name}
        </div>
        <span className="text-lg font-bold text-slate-500">{idx + 1} / {station.rounds.length}</span>
      </div>
      <div className="mb-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full bg-gradient-to-r ${station.grad} transition-all`} style={{ width: `${(idx / station.rounds.length) * 100}%` }} />
      </div>
      <div key={idx} className="dp-pop">
        {station.id === 'test' && <StTest {...props} />}
        {station.id === 'blits' && <StBlits {...props} />}
        {station.id === 'topqir' && <StTopqir {...props} />}
        {station.id === 'oral' && <StOral {...props} />}
        {station.id === 'zanjir' && <StZanjir {...props} />}
        {station.id === 'saralash' && <StSaralash {...props} />}
        {station.id === 'ortiqcha' && <StOrtiqcha {...props} />}
        {station.id === 'jonli' && <StJonli {...props} />}
      </div>
    </div>
  );
}

function StWho({ teamName, teamStyle, solo, extra }) {
  if (solo) return null;
  return (
    <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xl font-black text-white ${teamStyle.bg}`}>
      <Users size={22} /> Navbat: {teamName}{extra ? <span className="font-bold opacity-90"> • {extra}</span> : null}
    </div>
  );
}

function StNext({ ok, text, onNext, last, children }) {
  return (
    <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
      <div className="min-w-0 flex-1">
        {ok !== null && ok !== undefined && <FeedbackBadge ok={ok} text={text} />}
        {children}
      </div>
      <PrimaryButton onClick={() => onNext()} icon={ArrowRight}>{last ? 'Bekatni yakunlash' : 'Davom'}</PrimaryButton>
    </div>
  );
}

function StQuestion({ children, small }) {
  return (
    <div className="rounded-[2rem] bg-gradient-to-br from-blue-700 to-indigo-800 p-6 md:p-10 text-center text-white shadow-xl">
      {small && <div className="mb-2 text-lg font-bold text-blue-200">{small}</div>}
      <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">{children}</h2>
    </div>
  );
}

/* Test: 30 soniya, 4 variant */
function StTest({ item, award, onNext, last, ...p }) {
  const LIMIT = 30;
  const [picked, setPicked] = useState(null);
  const time = useCountdown(LIMIT, picked === null, 0, () => setPicked('time'));
  const choose = (k) => {
    if (picked !== null) return;
    setPicked(k);
    if (item.opts[k].correct) award(STATION_TYPES.test.pts + (time >= 20 ? 5 : 0));
  };
  const ok = picked !== null && picked !== 'time' && item.opts[picked].correct;
  const right = item.opts.find((o) => o.correct)?.text;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} /><TimerPill time={time} limit={LIMIT} /></div>
      <StQuestion>{item.bank.q}</StQuestion>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {item.opts.map((o, k) => {
          let cls = 'border-blue-200 bg-white text-blue-950 hover:border-blue-500 hover:bg-blue-50';
          if (picked !== null) {
            if (o.correct) cls = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            else if (k === picked) cls = 'border-rose-400 bg-rose-50 text-rose-700';
            else cls = 'border-slate-200 bg-white text-slate-400';
          }
          return (
            <button key={k} onClick={() => choose(k)} disabled={picked !== null} className={`flex min-h-[84px] items-center gap-3 rounded-3xl border-4 p-4 text-left text-xl md:text-2xl font-extrabold transition active:scale-95 ${cls}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg text-slate-600">{'ABCD'[k] || k + 1}</span>{o.text}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <StNext ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? 'To‘g‘ri!' : 'Noto‘g‘ri'} onNext={onNext} last={last}>
          {!ok && <div className="mt-2 text-xl font-bold text-slate-700">To‘g‘ri javob: <span className="text-emerald-700">{right}</span></div>}
        </StNext>
      )}
    </div>
  );
}

/* Blits: barcha jamoalar birga — birinchi bosgan javob beradi. To‘g‘ri +15, xato −5. */
function StBlits({ item, onNext, last, teams, updateTeams, solo, award }) {
  const [who, setWho] = useState(solo ? 0 : null);
  const [res, setRes] = useState(null); // true | false | 'skip'
  const answer = (v) => {
    if (res !== null || who === null) return;
    const ok = v === item.ok;
    setRes(ok);
    if (solo) { if (ok) award(STATION_TYPES.blits.pts); return; }
    updateTeams((ts) => ts.map((t, i) => (i === who ? { ...t, score: Math.max(0, t.score + (ok ? STATION_TYPES.blits.pts : -5)) } : t)));
  };
  return (
    <div>
      <div className="rounded-[2rem] bg-gradient-to-br from-amber-500 to-orange-700 p-6 md:p-10 text-center text-white shadow-xl">
        <div className="text-lg font-bold text-amber-100">{solo ? 'Rostmi yoki yolg‘on?' : 'Jamoa tugmasini birinchi bo‘lib bosing! To‘g‘ri +15, xato −5'}</div>
        <h2 className="mt-3 text-2xl md:text-4xl font-extrabold leading-snug">{item.q}</h2>
        <div className="mt-5 inline-block rounded-3xl bg-white/20 px-8 py-4 text-2xl md:text-4xl font-extrabold">Javob: {item.shown}</div>
      </div>
      {who === null && (
        <div className="mt-5 grid gap-3" style={{ gridTemplateColumns: `repeat(${teams.length}, minmax(0, 1fr))` }}>
          {teams.map((t, j) => (
            <button key={j} onClick={() => { playSound('flip'); setWho(j); }} className={`rounded-3xl py-8 text-2xl md:text-3xl font-black text-white shadow-lg transition active:scale-95 ${TEAM_STYLES[j].bg}`}>
              <Zap size={32} className="mx-auto mb-1" />{t.name}
            </button>
          ))}
        </div>
      )}
      {who !== null && res === null && (
        <div className="mt-5">
          {!solo && <div className={`mb-3 inline-flex rounded-full px-5 py-2 text-xl font-black text-white ${TEAM_STYLES[who].bg}`}>Javob beradi: {teams[who].name}</div>}
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => answer(true)} className="flex items-center justify-center gap-3 rounded-3xl bg-emerald-500 py-8 text-3xl font-extrabold text-white shadow-lg transition active:scale-95 hover:bg-emerald-600"><ThumbsUp size={40} /> ROST</button>
            <button onClick={() => answer(false)} className="flex items-center justify-center gap-3 rounded-3xl bg-rose-500 py-8 text-3xl font-extrabold text-white shadow-lg transition active:scale-95 hover:bg-rose-600"><ThumbsDown size={40} /> YOLG‘ON</button>
          </div>
        </div>
      )}
      {who === null && res === null && (
        <div className="mt-4 text-right">
          <button onClick={() => setRes('skip')} className="rounded-2xl border-2 border-line px-4 py-2 text-lg font-bold text-slate-500 hover:bg-paper">Hech kim bilmadi</button>
        </div>
      )}
      {res !== null && (
        <StNext ok={res === 'skip' ? null : res} text={res ? `To‘g‘ri! ${solo ? '' : `${teams[who].name}: +15`}` : `Noto‘g‘ri. ${solo ? '' : `${teams[who].name}: −5`}`} onNext={() => onNext(false)} last={last}>
          <div className="mt-2 text-xl font-bold text-slate-700">Bu fikr — <b>{item.ok ? 'rost' : 'yolg‘on'}</b>.{!item.ok && <> To‘g‘ri javob: <span className="text-emerald-700">{item.right}</span></>}</div>
        </StNext>
      )}
    </div>
  );
}

/* Topqirlar: javobni klaviaturada yozish; imlo farqi bo‘lsa ustoz qabul qila oladi */
function StTopqir({ item, award, onNext, last, ...p }) {
  const [val, setVal] = useState('');
  const [res, setRes] = useState(null); // true | false
  const [hint, setHint] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
  const pts = STATION_TYPES.topqir.pts - (hint ? 10 : 0);
  const check = () => {
    if (res !== null || !val.trim()) return;
    const ok = stNorm(val) === stNorm(item.a) || stNorm(val).replace(/\s/g, '') === stNorm(item.a).replace(/\s/g, '');
    setRes(ok);
    if (ok) award(pts);
  };
  const accept = () => { setRes(true); award(pts); };
  const first = splitLetters(qClip(item.a))[0] || '';
  return (
    <div>
      <StWho {...p} />
      <StQuestion small="Javobni o‘zingiz yozing">{item.q}</StQuestion>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <input
          ref={inputRef}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') check(); }}
          disabled={res !== null}
          autoComplete="off" spellCheck={false} aria-label="Javob"
          className="min-w-0 flex-1 rounded-2xl border-4 border-fuchsia-200 bg-white px-5 py-4 text-2xl md:text-3xl font-extrabold text-ink focus:border-fuchsia-500"
          placeholder="Javob..."
        />
        <PrimaryButton onClick={check} disabled={res !== null || !val.trim()} icon={Check}>Tekshirish</PrimaryButton>
        {res === null && !hint && (
          <button onClick={() => setHint(true)} className="rounded-2xl border-2 border-line px-4 py-3 text-lg font-bold text-slate-600 hover:bg-paper"><Lightbulb size={20} className="mr-1 inline" />Yordam (−10)</button>
        )}
      </div>
      {hint && res === null && <div className="mt-3 text-xl font-bold text-fuchsia-700">Birinchi harf: «{first.toUpperCase()}», harflar soni: {splitLetters(qClip(item.a)).filter(isLetterTok).length}</div>}
      {res !== null && (
        <StNext ok={res} text={res ? `To‘g‘ri! +${pts}` : 'Noto‘g‘ri'} onNext={onNext} last={last}>
          <div className="mt-2 text-xl font-bold text-slate-700">Javob: <span className="text-emerald-700">{item.a}</span></div>
          {res === false && (
            <button onClick={accept} className="mt-3 rounded-2xl border-2 border-emerald-300 bg-white px-4 py-2 text-lg font-bold text-emerald-700 hover:bg-emerald-50">Imlo farqi — ustoz qabul qiladi</button>
          )}
        </StNext>
      )}
    </div>
  );
}

/* Og‘zaki savol: 45 soniya o‘ylash, javobni ustoz ochadi va baholaydi */
function StOral({ item, award, onNext, last, ...p }) {
  const LIMIT = 45;
  const [shown, setShown] = useState(false);
  const [res, setRes] = useState(null);
  const time = useCountdown(LIMIT, !shown, 0, () => setShown(true));
  const rate = (ok) => { setRes(ok); if (ok === true) award(STATION_TYPES.oral.pts); if (ok === 'half') award(Math.round(STATION_TYPES.oral.pts / 2)); };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} />{!shown && <TimerPill time={time} limit={LIMIT} />}</div>
      <div className="rounded-[2rem] bg-gradient-to-br from-firuza-500 to-teal-700 p-6 md:p-10 text-center text-white shadow-xl">
        <div className="mb-2 text-lg font-bold text-teal-50">Jamoa maslahatlashib, og‘zaki javob beradi</div>
        <h2 className="text-2xl md:text-4xl font-extrabold leading-snug">{item.q}</h2>
      </div>
      {!shown ? (
        <div className="mt-5 text-right"><PrimaryButton onClick={() => setShown(true)} icon={Eye}>Javobni ko‘rsatish</PrimaryButton></div>
      ) : (
        <div className="dp-pop mt-5 rounded-3xl border-2 border-emerald-200 bg-emerald-50 p-5 text-xl md:text-2xl font-bold text-emerald-900">
          <span className="text-emerald-600">Namuna javob:</span> {item.a}
        </div>
      )}
      {shown && res === null && (
        <div className="mt-4 flex flex-wrap gap-3">
          <button onClick={() => rate(true)} className="rounded-2xl bg-emerald-500 px-6 py-4 text-xl font-black text-white hover:bg-emerald-600">To‘liq to‘g‘ri +{STATION_TYPES.oral.pts}</button>
          <button onClick={() => rate('half')} className="rounded-2xl bg-amber-400 px-6 py-4 text-xl font-black text-amber-950 hover:bg-amber-300">Qisman +{Math.round(STATION_TYPES.oral.pts / 2)}</button>
          <button onClick={() => rate(false)} className="rounded-2xl border-2 border-line bg-white px-6 py-4 text-xl font-black text-slate-600 hover:bg-paper">Javob berilmadi</button>
        </div>
      )}
      {res !== null && <StNext onNext={onNext} last={last} />}
    </div>
  );
}

/* Voqealar zanjiri: xatosiz 20, har xato −5 */
function StZanjir({ item, award, onNext, last, ...p }) {
  const items = item.seq.items;
  const cards = useMemo(() => {
    let s = shuffle(items.map((text, order) => ({ text, order })));
    if (s.length > 1 && s.every((c, i) => c.order === i)) s = [...s.slice(1), s[0]];
    return s;
  }, [items]);
  const [placed, setPlaced] = useState(0);
  const [err, setErr] = useState(0);
  const [bad, setBad] = useState(null);
  const done = placed === items.length;
  const pts = Math.max(0, STATION_TYPES.zanjir.pts - err * 5);
  const pick = (c) => {
    if (done) return;
    if (c.order === placed) {
      const np = placed + 1;
      setPlaced(np);
      playSound('flip');
      if (np === items.length && pts > 0) award(pts);
    } else {
      setErr((e) => e + 1);
      setBad(c.order);
      playSound('wrong');
      setTimeout(() => setBad(null), 500);
    }
  };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} /><span className="rounded-2xl bg-rose-50 px-4 py-2 text-lg font-bold text-rose-600">Xato: {err}</span></div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950">{item.seq.title || 'Voqealarni tartib bilan joylang'}</h2>
      <p className="mt-1 text-lg text-slate-500">Birinchisidan boshlab tartib bilan bosing. Xatosiz — {STATION_TYPES.zanjir.pts} ball, har xato −5.</p>
      <ol className="mt-4 space-y-2">
        {items.map((t, i) => (
          <li key={i} className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-lg md:text-2xl font-bold ${i < placed ? 'dp-pop border-emerald-300 bg-emerald-50 text-emerald-900' : 'border-dashed border-slate-200 bg-slate-50 text-slate-300'}`}>
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold ${i < placed ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>{i + 1}</span>
            {i < placed ? t : '...'}
          </li>
        ))}
      </ol>
      {!done ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {cards.filter((c) => c.order >= placed).map((c) => (
            <button key={c.order} onClick={() => pick(c)} className={`rounded-2xl border-2 p-4 text-left text-lg md:text-2xl font-bold transition active:scale-95 ${bad === c.order ? 'dp-shake border-rose-400 bg-rose-50 text-rose-700' : 'border-blue-200 bg-white text-blue-950 hover:border-blue-500 hover:bg-blue-50'}`}>{c.text}</button>
          ))}
        </div>
      ) : (
        <StNext ok={pts > 0} text={`Zanjir tiklandi! +${pts}`} onNext={onNext} last={last} />
      )}
    </div>
  );
}

/* Saralash: bitta band — guruhni tanlang */
function StSaralash({ item, award, onNext, last, ...p }) {
  const LIMIT = 20;
  const [picked, setPicked] = useState(null);
  const time = useCountdown(LIMIT, picked === null, 0, () => setPicked('time'));
  const choose = (k) => { if (picked !== null) return; setPicked(k); if (k === item.cat) award(STATION_TYPES.saralash.pts); };
  const ok = picked === item.cat;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} /><TimerPill time={time} limit={LIMIT} /></div>
      <StQuestion small="Bu qaysi guruhga kiradi?">{item.text}</StQuestion>
      <div className={`mt-5 grid gap-3 ${item.cats.length > 2 ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>
        {item.cats.map((c, k) => {
          let cls = 'border-emerald-200 bg-white text-blue-950 hover:border-emerald-500 hover:bg-emerald-50';
          if (picked !== null) cls = k === item.cat ? 'border-emerald-400 bg-emerald-50 text-emerald-800' : k === picked ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white text-slate-400';
          return <button key={k} onClick={() => choose(k)} disabled={picked !== null} className={`min-h-[90px] rounded-3xl border-4 p-4 text-xl md:text-2xl font-extrabold transition active:scale-95 ${cls}`}>{c}</button>;
        })}
      </div>
      {picked !== null && <StNext ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? 'To‘g‘ri!' : `Noto‘g‘ri — «${item.cats[item.cat]}»`} onNext={onNext} last={last} />}
    </div>
  );
}

/* Ortiqchasini top */
function StOrtiqcha({ item, award, onNext, last, ...p }) {
  const LIMIT = 25;
  const opts = useMemo(() => shuffle(item.odd.items.map((text, i) => ({ text, odd: i === item.odd.answer }))), [item]);
  const [picked, setPicked] = useState(null);
  const time = useCountdown(LIMIT, picked === null, 0, () => setPicked('time'));
  const choose = (k) => { if (picked !== null) return; setPicked(k); if (opts[k].odd) award(STATION_TYPES.ortiqcha.pts); };
  const ok = picked !== null && picked !== 'time' && opts[picked].odd;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} /><TimerPill time={time} limit={LIMIT} /></div>
      <StQuestion small="Uchtasini nima birlashtiradi?">Qaysi biri ortiqcha?</StQuestion>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {opts.map((o, k) => {
          let cls = 'border-teal-200 bg-white text-blue-950 hover:border-teal-500 hover:bg-teal-50';
          if (picked !== null) cls = o.odd ? 'border-emerald-400 bg-emerald-50 text-emerald-800' : k === picked ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white text-slate-400';
          return <button key={k} onClick={() => choose(k)} disabled={picked !== null} className={`min-h-[90px] rounded-3xl border-4 p-4 text-xl md:text-2xl font-extrabold transition active:scale-95 ${cls}`}>{o.text}</button>;
        })}
      </div>
      {picked !== null && (
        <StNext ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? 'To‘g‘ri!' : 'Noto‘g‘ri'} onNext={onNext} last={last}>
          {item.odd.why && <div className="mt-2 text-lg font-bold text-slate-600">{item.odd.why}</div>}
        </StNext>
      )}
    </div>
  );
}

/* Jonli topshiriq: taymer, ustoz 0–3 yulduz qo‘yadi */
function StJonli({ item, award, onNext, last, ...p }) {
  const limit = item.time || 60;
  const [run, setRun] = useState(false);
  const [over, setOver] = useState(false);
  const time = useCountdown(limit, run && !over, 0, () => { setOver(true); playSound('flip'); });
  const rate = (s) => { if (s > 0) award(s * STATION_TYPES.jonli.pts); onNext(); };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><StWho {...p} />{run && <TimerPill time={time} limit={limit} />}</div>
      <div className="rounded-[2rem] bg-gradient-to-br from-rose-500 to-fuchsia-700 p-6 md:p-10 text-center text-white shadow-xl">
        <div className="flex items-center justify-center gap-2 text-lg font-bold uppercase tracking-wide text-rose-100"><Sparkles size={22} /> Jonli topshiriq • {limit} soniya</div>
        <h2 className="mt-3 text-2xl md:text-4xl font-extrabold leading-snug">{item.task}</h2>
      </div>
      <div className="mt-5 rounded-3xl bg-slate-50 p-5">
        {!run ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xl text-slate-700">Jamoa tayyor bo‘lsa, vaqtni boshlang.</p>
            <PrimaryButton onClick={() => setRun(true)} icon={Timer}>Vaqtni boshlash</PrimaryButton>
          </div>
        ) : (
          <div>
            <p className="mb-3 text-xl font-bold text-slate-700">{over ? 'Vaqt tugadi! Ustoz bahosi:' : 'Jamoa ishlamoqda... Ustoz bahosi:'}</p>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3].map((s) => (
                <button key={s} onClick={() => rate(s)} className="inline-flex items-center gap-1 rounded-2xl bg-amber-400 px-5 py-4 text-2xl font-extrabold text-amber-950 shadow hover:bg-amber-300 active:scale-95">
                  {Array.from({ length: s }).map((_, i) => <Star key={i} size={24} fill="currentColor" />)}<span className="ml-2 text-lg">+{s * STATION_TYPES.jonli.pts}</span>
                </button>
              ))}
              <button onClick={() => rate(0)} className="rounded-2xl border-2 border-line bg-white px-5 py-4 text-lg font-bold text-slate-500 hover:bg-paper">Bajarilmadi</button>
            </div>
            {last && <p className="mt-3 text-base text-slate-500">Baho qo‘yilgach, bekat yakunlanadi.</p>}
          </div>
        )}
      </div>
    </div>
  );
}

/* 19) Egizak so‘zlar — omonim, ko‘p ma’noli, sinonim va antonim so‘zlar: 6 xil rejim */
const TWIN_MODES = [
  { id: 'sirli', name: 'Sirli so‘z', desc: 'Ikki rasm va ikki ma’no — ularni birlashtiruvchi bitta so‘zni toping', color: 'from-blue-600 to-indigo-700', need: 'dual' },
  { id: 'yoz', name: 'Yozib top', desc: 'Variant yo‘q: so‘zni harflardan yig‘ing. «Harf och» yordam beradi', color: 'from-anor-500 to-rose-700', need: 'dual' },
  { id: 'juft', name: 'Egizagini top', desc: '12 ta rasm aralashgan. Bir-biriga tegishli ikkitasini juftlang', color: 'from-firuza-500 to-firuza-700', need: 'any' },
  { id: 'qaysi', name: 'Qaysi ma’no?', desc: 'Gapda so‘z qaysi ma’noda kelgan? To‘g‘ri rasmni tanlang', color: 'from-amber-500 to-orange-600', need: 'dual' },
  { id: 'tugun', name: 'To‘rt tugun', desc: 'Markazda so‘z. To‘rt tugundan uning ikki ma’nosini belgilang', color: 'from-violet-600 to-fuchsia-700', need: 'dual' },
  { id: 'zid', name: 'Juftini top', desc: 'Sinonim yoki antonimini to‘rt variantdan tanlang', color: 'from-emerald-600 to-teal-700', need: 'pair' },
];
const TWIN_ROUNDS = { sirli: 10, yoz: 8, qaysi: 10, tugun: 8, zid: 10 };
const twinIsDual = (x) => x.k === 'om' || x.k === 'kp';
/** «U [tom] ma’nodagi…» — qavs ichidagi qism ajratib ko‘rsatiladi. */
function TwinSentence({ s, className = '' }) {
  const parts = String(s || '').split(/\[(.+?)\]/);
  return (
    <span className={className}>
      {parts.map((p, i) => (i % 2 ? <mark key={i} className="rounded-lg bg-anor-500 px-2 font-black text-white">{p}</mark> : <span key={i}>{p}</span>))}
    </span>
  );
}
/** O‘zbek so‘zini harflarga ajratadi: o‘ va g‘ bitta harf. */
function twinLetters(w) {
  const out = [];
  const s = String(w);
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if ((c === 'o' || c === 'g') && s[i + 1] === '‘') { out.push(c + '‘'); i++; } else out.push(c);
  }
  return out;
}
const TWIN_EXTRA_LETTERS = ['a', 'o', 'i', 'u', 'e', 'r', 'l', 'm', 'n', 's', 't', 'k', 'q', 'b', 'd', 'y', 'z', 'o‘', 'g‘', 'x', 'h', 'p'];

function TwinCard({ pic, label, tone = 'a', sub, className = '' }) {
  return (
    <div className={`flex flex-col items-center gap-3 rounded-3xl border-2 p-3 text-center ${tone === 'b' ? 'border-anor-400 bg-anor-100/60' : 'border-blue-200 bg-blue-50'} ${className}`}>
      <div className="aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl border border-line bg-white"><TwinPic pic={pic} label={label} tone={tone} /></div>
      <div className="text-xl md:text-2xl font-extrabold leading-snug text-ink">{label}</div>
      {sub && <div className="text-base font-bold text-slate-500">{sub}</div>}
    </div>
  );
}

function TwinExplain({ x }) {
  if (!x) return null;
  if (!twinIsDual(x)) return <span><b>{x.w}</b> {x.k === 'sn' ? '≈' : '↔'} <b>{x.x}</b> — {TWIN_KINDS[x.k].name.toLowerCase()}</span>;
  return (
    <span className="block space-y-1">
      <span className="block"><b className="text-anor-600">{x.w}</b> — {TWIN_KINDS[x.k].name.toLowerCase()}:</span>
      <span className="block">1) «{x.a}»: <TwinSentence s={x.sa} /></span>
      <span className="block">2) «{x.b}»: <TwinSentence s={x.sb} /></span>
    </span>
  );
}

function TwinGame({ topic, award, nextTurn, onFinish, teamName }) {
  const all = topic.twins || [];
  const dual = useMemo(() => all.filter(twinIsDual), [all]);
  const pairs = useMemo(() => all.filter((x) => !twinIsDual(x)), [all]);
  const ok = (m) => (m.need === 'dual' ? dual.length >= 4 : m.need === 'pair' ? pairs.length >= 4 : all.length >= 6);
  const [mode, setMode] = useState(null);
  const hero = useMemo(() => {
    const weak = ['breath', 'calm', 'star', 'check', 'speech', 'circle'];
    const good = (x) => x.pa && x.pb && !weak.includes(x.pa) && !weak.includes(x.pb);
    return dual.find(good) || all.find(good) || all[0];
  }, [dual, all]);
  const counts = ['om', 'kp', 'sn', 'an'].map((k) => [k, all.filter((x) => x.k === k).length]).filter(([, n]) => n);

  if (!mode) {
    return (
      <div data-noconv="1" className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink via-blue-900 to-blue-700 p-6 md:p-8 text-white">
          <div className="dp-girih-ink pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-24 w-24 -rotate-6 overflow-hidden rounded-2xl border-2 border-white/60 bg-white"><TwinPic pic={hero?.pa} label={hero?.a || hero?.w} /></div>
              <div className="z-10 -mx-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-amber-400 text-3xl font-black text-ink">?</div>
              <div className="h-24 w-24 rotate-6 overflow-hidden rounded-2xl border-2 border-white/60 bg-white"><TwinPic pic={hero?.pb} label={hero?.b || hero?.x} tone="b" /></div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="dp-kicker text-amber-300">Bir so‘z — ikki dunyo</div>
              <h2 className="mt-1 text-3xl md:text-4xl font-black">Egizak so‘zlar</h2>
              <p className="mt-2 text-lg text-blue-100">Rejimni tanlang. Navbat jamoalar o‘rtasida almashadi: hozir <b className="text-amber-300">{teamName}</b>.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {counts.map(([k, n]) => <span key={k} className="rounded-full bg-white/15 px-3 py-1 text-base font-bold">{TWIN_KINDS[k].name}: {n}</span>)}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TWIN_MODES.map((m, i) => {
            const can = ok(m);
            return (
              <button key={m.id} disabled={!can} onClick={() => { playSound('flip'); setMode(m.id); }}
                className={`group relative min-h-[150px] overflow-hidden rounded-3xl bg-gradient-to-br p-5 text-left text-white shadow-[0_14px_30px_-18px_rgba(27,36,64,.7)] ring-1 ring-black/10 transition hover:-translate-y-0.5 hover:saturate-125 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 ${m.color}`}>
                <span className="rounded-full bg-black/25 px-3 py-1 text-sm font-black">{i + 1}-rejim</span>
                <div className="mt-2 text-2xl md:text-3xl font-black">{m.name}</div>
                <p className="mt-1 text-base md:text-lg leading-snug text-white/90">{can ? m.desc : m.need === 'pair' ? 'Bu mavzuda sinonim/antonim juftliklari yo‘q' : 'Bu mavzuda omonim yoki ko‘p ma’noli so‘zlar yetarli emas'}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  const props = { topic, award, nextTurn, onFinish, teamName, dual, pairs, all, back: () => setMode(null) };
  return (
    <div data-noconv="1">
      {mode === 'sirli' && <TwinGuess {...props} />}
      {mode === 'yoz' && <TwinType {...props} />}
      {mode === 'juft' && <TwinMemory {...props} />}
      {mode === 'qaysi' && <TwinMeaning {...props} />}
      {mode === 'tugun' && <TwinNodes {...props} />}
      {mode === 'zid' && <TwinPairs {...props} />}
    </div>
  );
}

function TwinHead({ idx, total, teamName, title, back }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <button onClick={back} className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-lg font-bold text-slate-700 hover:bg-slate-200"><ArrowLeft size={20} /> Rejimlar</button>
      <span className="text-xl font-bold text-blue-600">{title} • {idx + 1} / {total} • Javob beradi: {teamName}</span>
    </div>
  );
}
function TwinNext({ ok, text, onNext, last, detail }) {
  return (
    <div className="dp-pop mt-6 rounded-3xl bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FeedbackBadge ok={ok} text={text} />
        <PrimaryButton onClick={onNext} icon={ArrowRight}>{last ? 'Natijalar' : 'Keyingi'}</PrimaryButton>
      </div>
      {detail && <div className="mt-4 text-lg md:text-xl leading-relaxed text-slate-700">{detail}</div>}
    </div>
  );
}
function useTwinRounds(topic, kind, list, n) {
  return useMemo(() => drawItems(topic, `twins-${kind}`, list, n, (x) => `${x.k}:${x.w}:${x.a || x.x}`), [topic, kind, list, n]);
}
function twinNext(idx, setIdx, total, nextTurn, onFinish, reset) {
  nextTurn();
  if (idx + 1 >= total) onFinish();
  else { setIdx(idx + 1); reset(); }
}

/* 1-rejim: Sirli so‘z */
function TwinGuess({ topic, award, nextTurn, onFinish, teamName, dual, all, back }) {
  const rounds = useTwinRounds(topic, 'sirli', dual, TWIN_ROUNDS.sirli);
  const words = useMemo(() => [...new Set(all.filter(twinIsDual).map((x) => x.w))], [all]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const x = rounds[idx];
  const opts = useMemo(() => (x ? shuffle([x.w, ...shuffle(words.filter((w) => w !== x.w)).slice(0, 3)]) : []), [x, words]);
  if (!x) return null;
  const choose = (w) => { if (picked) return; setPicked(w); if (w === x.w) award(10); };
  const right = picked === x.w;
  return (
    <div className="mx-auto max-w-5xl">
      <TwinHead idx={idx} total={rounds.length} teamName={teamName} title="Sirli so‘z" back={back} />
      <p className="text-center text-2xl md:text-3xl font-black text-ink">Ikki ma’noni qaysi bitta so‘z birlashtiradi?</p>
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-stretch gap-3 md:gap-5">
        <TwinCard pic={x.pa} label={x.a} />
        <div className={`flex min-w-[96px] md:min-w-[160px] items-center justify-center rounded-3xl border-4 border-dashed px-2 text-center text-3xl md:text-5xl font-black transition ${picked ? (right ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-rose-400 bg-rose-50 text-rose-600') : 'border-amber-400 bg-amber-50 text-amber-500'}`}>{picked ? x.w : '?'}</div>
        <TwinCard pic={x.pb} label={x.b} tone="b" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {opts.map((w) => {
          let cls = 'border-blue-200 bg-white text-ink hover:border-blue-500 hover:bg-blue-50';
          if (picked) cls = w === x.w ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : w === picked ? 'border-rose-400 bg-rose-50 text-rose-600 line-through' : 'border-slate-200 bg-white text-slate-300';
          return <button key={w} disabled={!!picked} onClick={() => choose(w)} className={`min-h-[90px] rounded-3xl border-4 p-3 text-3xl md:text-4xl font-black transition active:scale-95 ${cls}`}>{w}</button>;
        })}
      </div>
      {picked && <TwinNext ok={right} text={right ? 'To‘g‘ri! +10' : `To‘g‘risi: ${x.w}`} last={idx + 1 >= rounds.length} detail={<TwinExplain x={x} />}
        onNext={() => twinNext(idx, setIdx, rounds.length, nextTurn, onFinish, () => setPicked(null))} />}
    </div>
  );
}

/* 2-rejim: Yozib top — harflardan so‘z yig‘ish (klaviatura ham ishlaydi) */
function TwinType({ topic, award, nextTurn, onFinish, teamName, dual, back }) {
  const rounds = useTwinRounds(topic, 'yoz', dual, TWIN_ROUNDS.yoz);
  const [idx, setIdx] = useState(0);
  const x = rounds[idx];
  const letters = useMemo(() => (x ? twinLetters(x.w) : []), [x]);
  const tiles = useMemo(() => {
    if (!x) return [];
    const extra = shuffle(TWIN_EXTRA_LETTERS.filter((l) => !letters.includes(l))).slice(0, Math.max(3, 8 - letters.length));
    return shuffle([...letters, ...extra].map((l, i) => ({ id: i, l })));
  }, [x, letters]);
  const [filled, setFilled] = useState([]); // tile id lar
  const [hints, setHints] = useState(0);
  const [done, setDone] = useState(null); // null | 'ok' | 'bad'
  const reset = () => { setFilled([]); setHints(0); setDone(null); };
  const check = (ids, h) => {
    const word = ids.map((id) => tiles.find((t) => t.id === id).l).join('');
    if (word === letters.join('')) { setDone('ok'); award(h ? 5 : 10); } else { setDone('bad'); playSound('wrong'); }
  };
  const put = (t) => {
    if (done || filled.includes(t.id) || filled.length >= letters.length) return;
    playSound('flip');
    const n = [...filled, t.id];
    setFilled(n);
    if (n.length === letters.length) check(n, hints);
  };
  const removeAt = (i) => { if (done || i < hints) return; setFilled(filled.slice(0, i)); };
  const hint = () => {
    if (done || hints >= letters.length - 1) return;
    // to‘g‘ri harflarni boshidan qo‘yamiz
    const used = [];
    const ids = letters.slice(0, hints + 1).map((l) => { const t = tiles.find((tt) => tt.l === l && !used.includes(tt.id)); used.push(t.id); return t.id; });
    setHints(hints + 1);
    setFilled(ids);
    playSound('flip');
  };
  useEffect(() => {
    const onKey = (e) => {
      if (done) return;
      if (e.key === 'Backspace') { setFilled((f) => (f.length > hints ? f.slice(0, -1) : f)); return; }
      const k = e.key.toLowerCase();
      const want = k === '‘' || k === '\'' || k === '`' ? '‘' : k;
      // o‘ / g‘ : avval o yoki g bosiladi, keyin apostrof
      const free = tiles.filter((t) => !filled.includes(t.id));
      if (want === '‘') {
        const last = filled[filled.length - 1];
        const lt = tiles.find((t) => t.id === last);
        if (lt && (lt.l === 'o' || lt.l === 'g')) {
          const alt = free.find((t) => t.l === `${lt.l}‘`);
          if (alt) { const n = [...filled.slice(0, -1), alt.id]; setFilled(n); if (n.length === letters.length) check(n, hints); }
        }
        return;
      }
      const t = free.find((tt) => tt.l === want) || free.find((tt) => tt.l === `${want}‘`);
      if (t) put(t);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  if (!x) return null;
  return (
    <div className="mx-auto max-w-5xl">
      <TwinHead idx={idx} total={rounds.length} teamName={teamName} title="Yozib top" back={back} />
      <div className="grid grid-cols-2 gap-3 md:gap-5">
        <TwinCard pic={x.pa} label={x.a} />
        <TwinCard pic={x.pb} label={x.b} tone="b" />
      </div>
      <p className="mt-5 text-center text-xl font-bold text-slate-600">So‘z {letters.length} ta harfdan iborat (o‘ va g‘ — bitta harf). Harflarni bosing yoki klaviaturada yozing.</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {letters.map((l, i) => {
          const t = tiles.find((tt) => tt.id === filled[i]);
          const show = done === 'bad' ? l : t?.l;
          return (
            <button key={i} onClick={() => removeAt(i)} className={`flex h-16 w-14 md:h-20 md:w-16 items-center justify-center rounded-2xl border-4 text-3xl md:text-4xl font-black transition ${done === 'ok' ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : done === 'bad' ? 'border-rose-400 bg-rose-50 text-rose-600' : i < hints ? 'border-amber-400 bg-amber-100 text-amber-700' : t ? 'border-blue-500 bg-white text-ink' : 'border-dashed border-slate-300 bg-white'}`}>{show || ''}</button>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {tiles.map((t) => (
          <button key={t.id} disabled={!!done || filled.includes(t.id)} onClick={() => put(t)}
            className="dp-btn h-16 min-w-16 md:h-20 md:min-w-20 rounded-2xl bg-blue-600 px-3 text-3xl md:text-4xl font-black text-white transition hover:bg-blue-700 active:scale-95 disabled:opacity-20">{t.l}</button>
        ))}
      </div>
      {!done && (
        <div className="mt-5 flex justify-center gap-3">
          <button onClick={hint} className="inline-flex items-center gap-2 rounded-2xl bg-amber-100 px-5 py-3 text-lg font-extrabold text-amber-800 hover:bg-amber-200"><Lightbulb size={22} /> Harf och (−5 ball)</button>
          <button onClick={() => setFilled(filled.slice(0, hints))} className="rounded-2xl bg-slate-100 px-5 py-3 text-lg font-bold text-slate-700 hover:bg-slate-200">Tozalash</button>
        </div>
      )}
      {done && <TwinNext ok={done === 'ok'} text={done === 'ok' ? `To‘g‘ri! +${hints ? 5 : 10}` : `To‘g‘risi: ${x.w}`} last={idx + 1 >= rounds.length} detail={<TwinExplain x={x} />}
        onNext={() => twinNext(idx, setIdx, rounds.length, nextTurn, onFinish, reset)} />}
    </div>
  );
}

/* 3-rejim: Egizagini top — 6 juftlik, 3 tur */
function TwinMemory({ topic, award, nextTurn, onFinish, teamName, all, back }) {
  const sets = useMemo(() => {
    const pool = drawItems(topic, 'twins-juft', all, 18, (x) => `${x.k}:${x.w}:${x.a || x.x}`);
    const out = [];
    for (let i = 0; i + 6 <= pool.length && out.length < 3; i += 6) out.push(pool.slice(i, i + 6));
    if (!out.length) out.push(pool);
    return out.map((s) => shuffle(s.flatMap((x, j) => [
      { key: `${j}a`, j, pic: x.pa, label: twinIsDual(x) ? x.a : x.w, x, tone: 'a' },
      { key: `${j}b`, j, pic: x.pb, label: twinIsDual(x) ? x.b : x.x, x, tone: 'b' },
    ])));
  }, [topic, all]);
  const [round, setRound] = useState(0);
  const [sel, setSel] = useState(null);
  const [found, setFound] = useState([]);
  const [bad, setBad] = useState([]);
  const [last, setLast] = useState(null);
  const tiles = sets[round] || [];
  const total = tiles.length / 2;
  const tap = (t) => {
    if (bad.length || found.includes(t.j)) return;
    if (!sel) { setSel(t); playSound('flip'); return; }
    if (sel.key === t.key) { setSel(null); return; }
    if (sel.j === t.j) {
      const f = [...found, t.j];
      setFound(f); setSel(null); setLast(t.x); award(5);
      if (f.length === total) {
        setTimeout(() => {
          if (round + 1 >= sets.length) onFinish();
          else { setRound(round + 1); setFound([]); setLast(null); }
        }, 1400);
      }
    } else {
      setBad([sel.key, t.key]); setSel(null); playSound('wrong');
      setTimeout(() => { setBad([]); nextTurn(); }, 900);
    }
  };
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button onClick={back} className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-2 text-lg font-bold text-slate-700 hover:bg-slate-200"><ArrowLeft size={20} /> Rejimlar</button>
        <span className="text-xl font-bold text-blue-600">Egizagini top • {round + 1}-tur / {sets.length} • Juftlar: {found.length}/{total} • Navbat: {teamName}</span>
      </div>
      <p className="mb-4 text-center text-lg md:text-xl font-bold text-slate-600">Bitta so‘zga tegishli ikki ma’noni yoki sinonim/antonim juftini ketma-ket bosing. Xato bo‘lsa, navbat keyingi jamoaga o‘tadi.</p>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {tiles.map((t) => {
          const isF = found.includes(t.j);
          const isS = sel?.key === t.key;
          const isB = bad.includes(t.key);
          return (
            <button key={t.key} onClick={() => tap(t)} disabled={isF}
              className={`flex flex-col items-center gap-2 rounded-2xl border-4 p-2 text-center transition active:scale-95 ${isF ? 'border-emerald-400 bg-emerald-50 opacity-70' : isB ? 'border-rose-400 bg-rose-50' : isS ? 'scale-[1.04] border-amber-400 bg-amber-50' : 'border-line bg-white hover:border-blue-400'}`}>
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-line bg-white"><TwinPic pic={t.pic} label={t.label} tone={t.tone} /></div>
              <div className="text-base md:text-lg font-extrabold leading-tight text-ink">{t.label}</div>
              {isF && <div className="rounded-full bg-emerald-600 px-3 py-0.5 text-base font-black text-white">{twinIsDual(t.x) ? t.x.w : TWIN_KINDS[t.x.k].name}</div>}
            </button>
          );
        })}
      </div>
      {last && <div className="dp-pop mt-5 rounded-3xl bg-emerald-50 p-4 text-lg md:text-xl text-emerald-900"><TwinExplain x={last} /></div>}
    </div>
  );
}

/* 4-rejim: Qaysi ma’no? */
function TwinMeaning({ topic, award, nextTurn, onFinish, teamName, dual, back }) {
  const rounds = useMemo(() => {
    const base = drawItems(topic, 'twins-qaysi', dual, TWIN_ROUNDS.qaysi, (x) => `${x.k}:${x.w}:${x.a}`);
    return base.map((x) => ({ x, side: Math.random() < 0.5 ? 'a' : 'b', order: shuffle(['a', 'b']) }));
  }, [topic, dual]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const r = rounds[idx];
  if (!r) return null;
  const { x, side, order } = r;
  const choose = (k) => { if (picked) return; setPicked(k); if (k === side) award(10); };
  return (
    <div className="mx-auto max-w-5xl">
      <TwinHead idx={idx} total={rounds.length} teamName={teamName} title="Qaysi ma’no?" back={back} />
      <div className="rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-50 p-6 text-center ring-2 ring-amber-200">
        <div className="text-lg font-bold text-amber-700">Ajratilgan so‘z bu gapda qaysi ma’noda kelgan?</div>
        <TwinSentence s={x[`s${side}`]} className="mt-3 block text-3xl md:text-4xl font-black leading-snug text-ink" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {order.map((k) => (
          <button key={k} disabled={!!picked} onClick={() => choose(k)}
            className={`rounded-3xl border-4 transition active:scale-[.98] ${picked ? (k === side ? 'border-emerald-500' : k === picked ? 'border-rose-400 opacity-80' : 'border-transparent opacity-50') : 'border-transparent hover:border-blue-400'}`}>
            <TwinCard pic={x[`p${k}`]} label={x[k]} tone={k} className="border-0" />
          </button>
        ))}
      </div>
      {picked && <TwinNext ok={picked === side} text={picked === side ? 'To‘g‘ri! +10' : 'Boshqa ma’nosi edi'} last={idx + 1 >= rounds.length}
        detail={<span>Bu gapda <b>{x.w}</b> — «{x[side]}» ma’nosida. {x.k === 'kp' ? (side === 'b' ? 'Bu — ko‘chma ma’no.' : 'Bu — so‘zning o‘z ma’nosi.') : 'Ikki ma’no o‘zaro bog‘liq emas — omonim.'}</span>}
        onNext={() => twinNext(idx, setIdx, rounds.length, nextTurn, onFinish, () => setPicked(null))} />}
    </div>
  );
}

/* 5-rejim: To‘rt tugun */
function TwinNodes({ topic, award, nextTurn, onFinish, teamName, dual, back }) {
  const rounds = useMemo(() => {
    const base = drawItems(topic, 'twins-tugun', dual, TWIN_ROUNDS.tugun, (x) => `${x.k}:${x.w}:${x.a}`);
    return base.map((x) => {
      const other = shuffle(dual.filter((y) => y.w !== x.w)).slice(0, 2);
      const nodes = shuffle([
        { t: x.a, p: x.pa, yes: true }, { t: x.b, p: x.pb, yes: true },
        { t: other[0].a, p: other[0].pa, yes: false }, { t: other[1].b, p: other[1].pb, yes: false },
      ]);
      return { x, nodes };
    });
  }, [topic, dual]);
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState([]);
  const [done, setDone] = useState(null);
  const [warn, setWarn] = useState(false);
  const r = rounds[idx];
  if (!r) return null;
  const toggle = (i) => { if (done) return; playSound('flip'); setWarn(false); setSel(sel.includes(i) ? sel.filter((k) => k !== i) : [...sel, i]); };
  const check = () => {
    if (sel.length !== 2) { setWarn(true); return; }
    const good = sel.every((i) => r.nodes[i].yes);
    setDone(good ? 'ok' : 'bad');
    if (good) award(10);
  };
  const pos = ['md:col-start-1 md:row-start-1', 'md:col-start-3 md:row-start-1', 'md:col-start-1 md:row-start-3', 'md:col-start-3 md:row-start-3'];
  return (
    <div className="mx-auto max-w-5xl">
      <TwinHead idx={idx} total={rounds.length} teamName={teamName} title="To‘rt tugun" back={back} />
      <p className="text-center text-2xl md:text-3xl font-black text-ink">«{r.x.w}» so‘zining ikki ma’nosini belgilang</p>
      <div className="relative mt-5 grid grid-cols-2 gap-4 md:grid-cols-[1fr_auto_1fr] md:grid-rows-[auto_auto_auto]">
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M25 25 L50 50 L75 25 M25 75 L50 50 L75 75" stroke="#DCAE4A" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
        </svg>
        {r.nodes.map((n, i) => {
          const s = sel.includes(i);
          let cls = s ? 'border-amber-400 bg-amber-50 scale-[1.02]' : 'border-line bg-white hover:border-violet-400';
          if (done) cls = n.yes ? (s ? 'border-emerald-500 bg-emerald-50' : 'border-dashed border-emerald-500 bg-white') : s ? 'border-rose-400 bg-rose-50' : 'border-line bg-white opacity-50';
          return (
            <button key={i} onClick={() => toggle(i)} className={`relative z-10 flex items-center gap-3 rounded-3xl border-4 p-3 text-left transition ${cls} ${pos[i]}`}>
              <div className="h-20 w-20 md:h-24 md:w-24 shrink-0 overflow-hidden rounded-2xl border border-line bg-white"><TwinPic pic={n.p} label={n.t} tone={i % 2 ? 'b' : 'a'} /></div>
              <span className="text-lg md:text-xl font-extrabold leading-snug text-ink">{n.t}</span>
            </button>
          );
        })}
        <div className="relative z-10 col-span-2 flex items-center justify-center md:col-span-1 md:col-start-2 md:row-start-2">
          <div className="dp-arch dp-arch-line flex min-h-[110px] min-w-[180px] items-center justify-center bg-gradient-to-br from-violet-600 to-fuchsia-700 px-6 py-4 text-4xl md:text-5xl font-black text-white">{r.x.w}</div>
        </div>
      </div>
      {!done && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <PrimaryButton onClick={check} icon={CheckCircle2}>Tekshirish</PrimaryButton>
          {warn && <span className="text-lg font-bold text-rose-600">Aynan 2 ta tugunni tanlang</span>}
        </div>
      )}
      {done && <TwinNext ok={done === 'ok'} text={done === 'ok' ? 'Ikkalasi ham to‘g‘ri! +10' : 'Yashil chiziqli tugunlar to‘g‘ri edi'} last={idx + 1 >= rounds.length} detail={<TwinExplain x={r.x} />}
        onNext={() => twinNext(idx, setIdx, rounds.length, nextTurn, onFinish, () => { setSel([]); setDone(null); setWarn(false); })} />}
    </div>
  );
}

/* 6-rejim: Juftini top — sinonim / antonim */
function TwinPairs({ topic, award, nextTurn, onFinish, teamName, pairs, back }) {
  const rounds = useMemo(() => {
    const base = drawItems(topic, 'twins-zid', pairs, TWIN_ROUNDS.zid, (x) => `${x.k}:${x.w}:${x.x}`);
    return base.map((x) => {
      const flip = Math.random() < 0.35;
      const ask = flip ? x.x : x.w;
      const ans = flip ? x.w : x.x;
      const words = [...new Set(pairs.filter((y) => y !== x).flatMap((y) => [y.w, y.x]))].filter((w) => w !== ask && w !== ans);
      return { x, ask, ans, askPic: flip ? x.pb : x.pa, opts: shuffle([ans, ...shuffle(words).slice(0, 3)]) };
    });
  }, [topic, pairs]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const r = rounds[idx];
  if (!r) return null;
  const sn = r.x.k === 'sn';
  const choose = (w) => { if (picked) return; setPicked(w); if (w === r.ans) award(10); };
  return (
    <div className="mx-auto max-w-5xl">
      <TwinHead idx={idx} total={rounds.length} teamName={teamName} title="Juftini top" back={back} />
      <div className={`flex flex-wrap items-center justify-center gap-6 rounded-[2rem] p-6 text-white ${sn ? 'bg-gradient-to-br from-emerald-600 to-teal-700' : 'bg-gradient-to-br from-anor-500 to-rose-700'}`}>
        <div className="h-28 w-28 overflow-hidden rounded-2xl border-2 border-white/70 bg-white"><TwinPic pic={r.askPic} label={r.ask} tone={sn ? 'c' : 'b'} /></div>
        <div className="text-center">
          <div className="text-xl font-bold text-white/85">{sn ? 'Sinonimini (ma’nodoshini) toping' : 'Antonimini (zid ma’nolisini) toping'}</div>
          <div className="mt-1 text-4xl md:text-6xl font-black">{r.ask}</div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {r.opts.map((w) => {
          let cls = 'border-emerald-200 bg-white text-ink hover:border-emerald-500 hover:bg-emerald-50';
          if (picked) cls = w === r.ans ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : w === picked ? 'border-rose-400 bg-rose-50 text-rose-600 line-through' : 'border-slate-200 bg-white text-slate-300';
          return <button key={w} disabled={!!picked} onClick={() => choose(w)} className={`min-h-[96px] rounded-3xl border-4 p-4 text-2xl md:text-4xl font-black transition active:scale-95 ${cls}`}>{w}</button>;
        })}
      </div>
      {picked && <TwinNext ok={picked === r.ans} text={picked === r.ans ? 'To‘g‘ri! +10' : `To‘g‘risi: ${r.ans}`} last={idx + 1 >= rounds.length} detail={<TwinExplain x={r.x} />}
        onNext={() => twinNext(idx, setIdx, rounds.length, nextTurn, onFinish, () => setPicked(null))} />}
    </div>
  );
}

const WG_GAME_VIEWS = { crossword: CrosswordGame, wordle: WordleGame, bee: BeeGame, groups: GroupsGame, strands: StrandsGame };
const WG_KIT = { PrimaryButton, FeedbackBadge, playSound };

/* 26) Ballar doskasi (2026-12-14) — «Jeopardy» uslubida: 5 bo‘lim × 5 katak (10–50 ball).
   Qimmatroq katak — qiyinroq savol. Javob beradigan jamoa navbat bo‘yicha almashadi. */
const BOARD_VALUES = [10, 20, 30, 40, 50];
const BOARD_LIMIT = 30;
const boardHard = (x) => (x.q || '').length + (x.options || []).reduce((n, o) => n + String(o || '').length, 0) * 1.5;
function boardQ(x, extra = {}) {
  return { q: x.q, options: x.options, answer: x.answer, rev: x.rev, ...extra };
}
function boardColumns(topic, dry = false) {
  const bank = questionBank(topic);
  const isOna = ONA_GRADE.has(topic);
  const cols = [];
  const pick = (list, n = 5) => (dry ? list.slice(0, n) : list);
  const fromBank = (title, f) => {
    const all = bank.filter(f);
    if (all.length < 5) return;
    if (dry) { cols.push({ title, cells: all.slice(0, 5) }); return; }
    const got = drawOwnQuestions(topic, 5, { filter: f, noRev: true });
    if (got.length < 5) return;
    cols.push({ title, cells: got.sort((a, b) => boardHard(a) - boardHard(b)).map((x) => boardQ(x)) });
  };
  fromBank('Test', (x) => x.src === 'quiz');
  if (isOna) {
    const sp = pick(dry ? HARD_SPELL : drawItems(IMLO_BANK_TOPIC, 'spell', hardPool(HARD_SPELL, topic), 5, (c) => c.opts.join('|')));
    cols.push({ title: 'Imlo', cells: sp.slice(0, 5).sort((a, b) => (a.lv || 1) - (b.lv || 1)).map((c) => ({ q: 'Qaysi biri to‘g‘ri yozilgan?', options: c.opts, answer: c.a, big: true })) });
    const le = pick(dry ? HARD_LETTERS : drawItems(IMLO_BANK_TOPIC, 'letters', hardPool(HARD_LETTERS, topic), 5, (c) => c.w));
    cols.push({ title: 'Qaysi harf?', cells: le.slice(0, 5).sort((a, b) => (a.lv || 1) - (b.lv || 1)).map((c) => ({ q: 'Nuqtalar o‘rniga nima yoziladi?', word: c.w, options: c.opts, answer: c.opts.indexOf(c.a), fill: fillWord(c.w, c.a), big: true })) });
  }
  fromBank('Atamalar', (x) => x.src === 'pairs');
  fromBank('Dars bo‘yicha', (x) => x.src !== 'quiz' && x.src !== 'pairs');
  // Takrorlash — oldingi darslardan
  const prev = prevTopics(topic, 8);
  if (prev.length) {
    if (dry) { if (prev.reduce((n, t) => n + questionBank(t).length, 0) >= 5) cols.push({ title: 'Takrorlash', cells: [1, 2, 3, 4, 5] }); }
    else {
      const out = [];
      for (let r = 0; out.length < 5 && r < 3; r++) for (const t of prev) {
        if (out.length >= 5) break;
        const got = drawOwnQuestions(t, 1, { noRev: true, skip: (x) => out.some((y) => y.q === x.q) })[0];
        if (got) out.push(boardQ(got, { rev: t.title }));
      }
      if (out.length >= 5) cols.push({ title: 'Takrorlash', cells: out.sort((a, b) => boardHard(a) - boardHard(b)) });
    }
  }
  const qa = (topic.qa || []).filter((x) => x && x.q && x.a);
  if (qa.length >= 5) cols.push({ title: 'Savol-javob', cells: (dry ? qa : shuffle(qa)).slice(0, 5).map((x) => ({ q: x.q, open: x.a })) });
  if (dry) return cols.slice(0, 5);
  // Variantlar aralashtiriladi (bankda to‘g‘ri javob ko‘pincha birinchi turadi)
  return cols.slice(0, 5).map((col) => ({
    ...col,
    cells: col.cells.map((x) => {
      if (!x.options) return x;
      const opts = x.options.map((o, i) => ({ o, ok: i === x.answer })).filter((y) => y.o != null && y.o !== '');
      const mixed = shuffle(opts);
      return { ...x, options: mixed.map((y) => y.o), answer: mixed.findIndex((y) => y.ok) };
    }),
  }));
}
function boardAvailable(topic) {
  try { return boardColumns(topic, true).length >= 3; } catch (e) { return false; }
}

function BoardGame({ topic, award, nextTurn, onFinish, teamName }) {
  const cols = useMemo(() => boardColumns(topic), [topic]);
  const [opened, setOpened] = useState({});
  const [cur, setCur] = useState(null); // { c, r }
  const [picked, setPicked] = useState(null); // index | 'time' | 'open'
  const [shown, setShown] = useState(false);
  const cell = cur ? cols[cur.c].cells[cur.r] : null;
  const value = cur ? BOARD_VALUES[cur.r] : 0;
  const answered = picked !== null;
  const time = useCountdown(BOARD_LIMIT, !!cur && !answered && !shown, cur ? `${cur.c}-${cur.r}` : 'x', () => { setPicked('time'); setShown(true); playSound('wrong'); });
  const total = cols.length * BOARD_VALUES.length;
  const doneN = Object.keys(opened).length;
  const open = (c, r) => { if (opened[`${c}-${r}`]) return; setCur({ c, r }); setPicked(null); setShown(false); playSound('flip'); };
  const choose = (i) => {
    if (answered) return;
    setPicked(i);
    setShown(true);
    if (i === cell.answer) award(value);
  };
  const judge = (ok) => { setPicked(ok ? 'ok' : 'no'); if (ok) award(value); };
  const back = () => {
    const key = `${cur.c}-${cur.r}`;
    const next = { ...opened, [key]: true };
    setOpened(next);
    setCur(null);
    nextTurn();
    if (Object.keys(next).length >= total) onFinish();
  };
  if (cols.length < 3) return <p className="text-xl text-slate-500">Bu mavzuda doska uchun savol yetarli emas.</p>;

  if (cell) {
    const ok = picked === cell.answer || picked === 'ok';
    return (
      <div data-noconv="1" className="mx-auto max-w-4xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-2xl bg-blue-900 px-5 py-2 text-xl font-black text-white">{cols[cur.c].title} • {value} ball</span>
          <span className="text-xl font-bold text-blue-600">Javob beradi: {teamName}</span>
          {!answered && !shown && <TimerPill time={time} limit={BOARD_LIMIT} />}
        </div>
        <div className="rounded-[2rem] bg-gradient-to-br from-blue-700 to-indigo-800 p-6 text-center text-white shadow-xl md:p-8">
          {cell.rev && <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-base font-bold"><History size={18} /> Takrorlash: {cell.rev}</div>}
          <div className="text-2xl font-extrabold leading-snug md:text-4xl">{cell.q}</div>
          {cell.word && <div className="mt-4 select-none break-all text-5xl font-black tracking-wide md:text-7xl">{answered ? cell.fill : cell.word}</div>}
        </div>
        {cell.options ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {cell.options.map((o, i) => {
              let cls = 'border-blue-200 bg-white text-blue-950 hover:border-blue-500 hover:bg-blue-50';
              if (answered) {
                if (i === cell.answer) cls = 'border-emerald-400 bg-emerald-50 text-emerald-700';
                else if (i === picked) cls = 'border-rose-400 bg-rose-50 text-rose-600 line-through';
                else cls = 'border-slate-200 bg-white text-slate-300';
              }
              return (
                <button key={i} onClick={() => choose(i)} disabled={answered} className={`min-h-[96px] break-words rounded-3xl border-4 p-4 font-black transition active:scale-95 ${cell.big ? 'text-3xl md:text-5xl' : 'text-xl md:text-2xl'} ${cls}`}>
                  {o === 'qo‘shib' ? 'qo‘shib (belgisiz)' : o}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl bg-slate-50 p-6 text-center">
            {!shown ? (
              <PrimaryButton onClick={() => setShown(true)} icon={Eye}>Javobni ko‘rsatish</PrimaryButton>
            ) : (
              <>
                <p className="text-2xl font-bold text-slate-700">Javob: <span className="text-emerald-700">{cell.open}</span></p>
                {picked === null && (
                  <div className="mt-5 flex flex-wrap justify-center gap-4">
                    <button onClick={() => judge(true)} className="dp-btn rounded-2xl bg-emerald-600 px-6 py-3 text-xl font-black text-white">To‘g‘ri aytdi (+{value})</button>
                    <button onClick={() => judge(false)} className="dp-btn rounded-2xl bg-slate-500 px-6 py-3 text-xl font-black text-white">Aytolmadi</button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
        {answered && (
          <div className="dp-pop mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-slate-50 p-5">
            <FeedbackBadge ok={ok} text={picked === 'time' ? 'Vaqt tugadi!' : ok ? `To‘g‘ri! +${value}` : 'Noto‘g‘ri'} />
            <PrimaryButton onClick={back} icon={ArrowRight}>{doneN + 1 >= total ? 'Natijalar' : 'Doskaga qaytish'}</PrimaryButton>
          </div>
        )}
      </div>
    );
  }

  return (
    <div data-noconv="1">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xl font-bold text-blue-600">Katakni tanlaydi: {teamName}</span>
        <span className="text-lg font-bold text-slate-500">{doneN} / {total} ochildi</span>
      </div>
      <div className="rounded-[2rem] bg-gradient-to-br from-sky-400 to-blue-500 p-3 md:p-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,.18) 0 40px, transparent 41px), radial-gradient(circle at 75% 65%, rgba(255,255,255,.14) 0 55px, transparent 56px), linear-gradient(135deg, #38bdf8, #2563eb)' }}>
        <div className="grid gap-2 md:gap-3" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))` }}>
          {cols.map((col) => (
            <div key={col.title} className="flex min-h-[72px] items-center justify-center rounded-xl bg-slate-800/85 p-2 text-center text-base font-bold leading-tight text-white md:min-h-[88px] md:text-xl">{col.title}</div>
          ))}
          {BOARD_VALUES.map((v, r) => cols.map((col, c) => {
            const done = opened[`${c}-${r}`];
            return (
              <button
                key={`${c}-${r}`}
                onClick={() => open(c, r)}
                disabled={done}
                className={`min-h-[64px] rounded-xl text-3xl font-black transition md:min-h-[84px] md:text-5xl ${done ? 'bg-blue-800/40 text-white/25' : 'bg-blue-600 text-white shadow-md hover:-translate-y-0.5 hover:bg-blue-500 active:scale-95'}`}
              >
                {v}
              </button>
            );
          }))}
        </div>
      </div>
      {doneN > 0 && doneN < total && (
        <div className="mt-4 text-right"><button onClick={onFinish} className="text-lg font-bold text-slate-500 underline underline-offset-4">O‘yinni yakunlash</button></div>
      )}
    </div>
  );
}

function PlayScreen({ game, topic, teams, turn, award, nextTurn, adjust, gameKey, onFinish, onBack, onOpenPicker, pickedStudent, updateTeams }) {
  const props = { topic, award, nextTurn, onFinish };
  const GameIcon = game.icon;
  return (
    <div data-cursor="game" className="mx-auto max-w-7xl px-4 py-6 md:px-8">
      <div className="mb-5 flex flex-wrap items-center gap-4">
        <BackButton onClick={onBack} />
        <div className="flex flex-1 items-center gap-3 min-w-0">
          <div className={`flex h-14 w-14 shrink-0  items-center justify-center rounded-2xl border border-line ${game.color} text-white`}><GameIcon size={30} /></div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl md:text-3xl font-black text-ink">{game.name}</h1>
            <p className="truncate text-lg text-slate-500">{topic.title}</p>
          </div>
        </div>
        <button
          onClick={onOpenPicker}
          className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-firuza-500 px-5 py-3 text-lg font-black text-white hover:bg-firuza-600"
        >
          <UserCheck size={24} /> O‘quvchi tanlash
        </button>
      </div>
      <Scoreboard teams={teams} turn={turn} adjust={adjust} />
      {pickedStudent && (
        <div className="dp-pop mt-3 inline-flex items-center gap-3 rounded-2xl bg-amber-100 px-5 py-2 text-xl font-bold text-amber-800">
          <UserCheck size={24} /> Javob beradi: <span className="font-extrabold text-amber-900">{pickedStudent}</span>
        </div>
      )}
      {teams[turn]?.members?.length > 0 && teams.length > 1 && (
        <p className="mt-2 truncate text-base text-slate-500">
          <b className={TEAM_STYLES[turn].text}>{teams[turn].name}:</b> {teams[turn].members.join(', ')}
        </p>
      )}
      <div className="dp-sticker relative mt-6 rounded-[2rem] bg-white p-5 pt-8 md:p-8 md:pt-10">
        <div className="dp-atlas-thin absolute inset-x-0 top-0 rounded-t-[1.8rem]" aria-hidden="true" />
        {game.id === 'match' && <MatchGame key={gameKey} {...props} />}
        {game.id === 'memory' && <MemoryGame key={gameKey} {...props} />}
        {game.id === 'quiz' && <QuizGame key={gameKey} {...props} />}
        {game.id === 'sort' && <SortGame key={gameKey} {...props} />}
        {game.id === 'qa' && <QAGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'boom' && <BoomGame key={gameKey} {...props} teams={teams} turn={turn} updateTeams={updateTeams} />}
        {game.id === 'truefalse' && <TrueFalseGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'anagram' && <AnagramGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'hangman' && <HangmanGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'millioner' && <MillionerGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'race' && <RaceGame key={gameKey} {...props} teams={teams} turn={turn} />}
        {game.id === 'sequence' && <SequenceGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'odd' && <OddGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'debate' && <DebateGame key={gameKey} {...props} teams={teams} turn={turn} updateTeams={updateTeams} />}
        {game.id === 'letters' && <LetterGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'spell' && <SpellGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'creative' && <CreativeGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'units' && <UnitsGame key={gameKey} {...props} />}
        {game.id === 'twins' && <TwinGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {WG_GAME_VIEWS[game.id] && (() => { const View = WG_GAME_VIEWS[game.id]; return <View key={gameKey} {...props} data={wordGameData(topic)} teamName={teams[turn]?.name} kit={WG_KIT} />; })()}
        {game.id === 'stations' && <StationsGame key={gameKey} {...props} teams={teams} turn={turn} updateTeams={updateTeams} />}
        {game.id === 'board' && <BoardGame key={gameKey} {...props} teamName={teams[turn]?.name} />}
        {game.id === 'gaplab' && <GapLabGame key={gameKey} {...props} grade={ONA_GRADE.get(topic) || 8} teamName={teams[turn]?.name} kit={WG_KIT} />}
      </div>
    </div>
  );
}

/* ============================================================
   9. ASOSIY ILOVA
   ============================================================ */

export default function DarsPlayApp({ contentIndex = null }) {
  initContent(contentIndex);
  useInteractiveFx();
  const [history, setHistory] = useState(['login']);
  const step = history[history.length - 1];
  const go = useCallback((s) => setHistory((h) => [...h, s]), []);
  const back = useCallback(() => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h)), []);
  const resetTo = useCallback((list) => setHistory(list), []);

  const [db, setDb] = useState(seedDb);
  const [boardOpen, setBoardOpen] = useState(false);
  const [session, setSession] = useState(null); // { role: 'teacher', id } | { role: 'admin' }
  const [subjectId, setSubjectId] = useState(null);
  const [grade, setGrade] = useState(null);
  const [classId, setClassId] = useState(null);
  const [topicId, setTopicId] = useState(null);
  const [gameId, setGameId] = useState(null);

  const [teamCount, setTeamCountRaw] = useState(2);
  const [groups, setGroups] = useState(null);
  const [teams, setTeams] = useState([]);
  const [turn, setTurn] = useState(0);
  const turnRef = useRef(0);
  const teamsLenRef = useRef(1);
  const [gameKey, setGameKey] = useState(0);
  const [finished, setFinished] = useState(false);
  const [pickerTab, setPickerTab] = useState(null);
  const [pickedStudent, setPickedStudent] = useState(null);
  const pickedRef = useRef(null);
  const [studentScores, setStudentScores] = useState({});
  const [saveState, setSaveState] = useState(null);
  const savedKeyRef = useRef(-1);
  const [editingSet, setEditingSet] = useState(null);
  const [ratingScope, setRatingScope] = useState('class');
  const [showWelcome, setShowWelcome] = useState(false);
  const [isFs, setIsFs] = useState(false);

  const [booting, setBooting] = useState(REMOTE);
  const [dataError, setDataError] = useState('');
  const profileRef = useRef(null);

  // Ma’lumotlar ombori va sessiyani yuklash
  useEffect(() => {
    if (REMOTE) {
      (async () => {
        try {
          const { data: { session: s } } = await supabase.auth.getSession();
          if (s?.user) {
            const profile = await remoteProfile(s.user.id);
            profileRef.current = profile;
            setDb(await remoteLoadData(profile));
            setSubjectId(packageOf(profile.subject)?.subjects[0] || null);
            setSession(profile.role === 'admin' ? { role: 'admin', id: profile.id } : { role: 'teacher', id: profile.id });
            setHistory([profile.role === 'admin' ? 'admin' : 'home']);
          } else {
            setDb({ version: 1, admin: { login: 'admin', password: '' }, teachers: [], classes: [] });
          }
        } catch (e) {
          setDataError(errText(e));
        } finally {
          setBooting(false);
        }
      })();
      return;
    }
    const d = loadDb();
    setDb(d);
    saveDb(d);
    try {
      const sess = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (sess?.role === 'admin') { setSession(sess); setHistory(['admin']); }
      else if (sess?.role === 'teacher' && d.teachers.some((t) => t.id === sess.id)) { setSession(sess); setHistory(['home']); }
    } catch { /* */ }
  }, []);

  const dbRef = useRef(db);
  dbRef.current = db;
  useEffect(() => { pickedRef.current = pickedStudent; }, [pickedStudent]);

  const updateDb = useCallback((fn) => {
    setDb((d) => { const n = fn(d); if (!REMOTE) saveDb(n); return n; });
  }, []);

  const reloadRemote = useCallback(async () => {
    if (!REMOTE || !profileRef.current) return;
    try { setDb(await remoteLoadData(profileRef.current)); setDataError(''); } catch (e) { setDataError(errText(e)); }
  }, []);

  const startSession = (sess, firstStep) => {
    setSession(sess);
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(sess)); } catch { /* */ }
    resetTo([firstStep]);
  };

  const isGuest = session?.role === 'guest';
  const teacher = isGuest ? GUEST_TEACHER : session?.role === 'teacher' ? db.teachers.find((t) => t.id === session.id) || null : null;
  const isAdmin = session?.role === 'admin';
  const [guestRoster, setGuestRoster] = useState(DEFAULT_ROSTER);
  const [guestWall, setGuestWall] = useState(null);
  const startGuest = () => {
    setSession({ role: 'guest' });
    setGroups(null);
    setClassId(GUEST_CLASS_ID);
    setSubjectId(null);
    resetTo(['login', 'subject']);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
  };
  const guestToLogin = () => {
    setGuestWall(null);
    setSession(null);
    resetTo(['login']);
    setTimeout(() => scrollToId('kirish'), 150);
  };
  const access = useMemo(() => teacherAccess(teacher), [teacher]);
  const [ceremony, setCeremony] = useState(null);
  const allowed = useMemo(() => Object.keys(access), [access]);
  const gradesOf = (sid) => access[sid] || [];
  // «Darslarim» ekrani (SubjectScreen) — faqat obunadagi fan va sinflar, sinf guruhlari bilan
  const flowStart = isGuest ? ['login', 'subject'] : ['home', 'subject'];
  const startLesson = () => resetTo(['home', 'subject']);
  const schoolClasses = useMemo(
    () => (teacher && !teacher.guest ? db.classes.filter((c) => normSchool(c.school) === normSchool(teacher.school)) : []),
    [db.classes, teacher]
  );
  const selectedClass = isGuest
    ? (classId === GUEST_CLASS_ID ? { id: GUEST_CLASS_ID, school: '', grade, letter: 'A', students: guestRoster } : null)
    : schoolClasses.find((c) => c.id === classId) || null;

  useEffect(() => { setMascotActiveClass(!isGuest && selectedClass ? selectedClass.id : null); }, [isGuest, selectedClass?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [mascotCls, setMascotCls] = useState(null);

  // Birinchi kirishda qo‘llanmani taklif qilamiz (har bir o‘qituvchi uchun bir marta)
  useEffect(() => {
    if (!teacher || teacher.guest || step !== 'home') return;
    try { if (!localStorage.getItem(`${GUIDE_KEY}_${teacher.id}`)) setShowWelcome(true); } catch { /* */ }
  }, [teacher?.id, step]); // eslint-disable-line react-hooks/exhaustive-deps
  const markGuideSeen = () => {
    setShowWelcome(false);
    try { if (teacher) localStorage.setItem(`${GUIDE_KEY}_${teacher.id}`, '1'); } catch { /* */ }
  };

  // Admin o‘qituvchini o‘chirib yuborsa — sessiyani yopamiz
  useEffect(() => {
    if (session?.role === 'teacher' && !db.teachers.some((t) => t.id === session.id)) {
      setSession(null);
      try { localStorage.removeItem(SESSION_KEY); } catch { /* */ }
      setHistory(['login']);
    }
  }, [db.teachers, session]);

  useEffect(() => {
    const onFs = () => setIsFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => { turnRef.current = turn; }, [turn]);
  useEffect(() => { teamsLenRef.current = teams.length || 1; }, [teams.length]);

  const toggleFs = () => {
    try {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    } catch { /* qo‘llab-quvvatlanmaydi */ }
  };

  const students = useMemo(() => selectedClass?.students || [], [selectedClass]);
  /* Davomat: bugun kelmaganlar (sinf bo‘yicha, shu kun) */
  const [absentRaw, setAbsentRaw] = useState([]);
  const [attendOpen, setAttendOpen] = useState(false);
  useEffect(() => { setAbsentRaw(isGuest ? [] : loadAbsent(selectedClass?.id)); }, [selectedClass?.id, isGuest]);
  const absent = useMemo(() => absentRaw.filter((n) => students.includes(n)), [absentRaw, students]);
  const presentStudents = useMemo(() => students.filter((n) => !absent.includes(n)), [students, absent]);
  const saveAttendance = (names) => { setAbsentRaw(names); if (!isGuest) saveAbsent(selectedClass?.id, names); };
  const attendance = selectedClass && students.length ? { absentCount: absent.length, total: students.length, onClick: () => setAttendOpen(true) } : null;

  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const customTopics = useMemo(() => {
    if (!subject || !grade || isGuest) return [];
    return (db.customSets || [])
      .filter((x) => x.subject === subject.id && Number(x.grade) === Number(grade) && (x.ownerId === teacher?.id || x.shared))
      .map((x) => customSetToTopic(x, teacher?.id));
  }, [db.customSets, subject, grade, teacher, isGuest]);
  /* Sinf kontenti talab bo‘yicha yuklanadi */
  const contentVer = useContentVersion();
  const [gradeLoadErr, setGradeLoadErr] = useState(null);
  const gradeReady = !subjectId || !grade || !CONTENT[subjectId]?.[grade] || isGradeLoaded(subjectId, grade);
  useEffect(() => {
    if (!subjectId || !grade || !CONTENT[subjectId]?.[grade] || isGradeLoaded(subjectId, grade)) return;
    setGradeLoadErr(null);
    loadGrade(subjectId, grade).catch(() => setGradeLoadErr(`${subjectId}/${grade}`));
  }, [subjectId, grade, gradeLoadErr === null]); // eslint-disable-line react-hooks/exhaustive-deps
  const topics = useMemo(() => {
    if (!subject || !grade) return [];
    if (teacher && !(teacherAccess(teacher)[subject.id] || []).includes(Number(grade))) return []; // ruxsat berilmagan sinf yoki obuna tugagan
    return [...customTopics, ...(CONTENT[subject.id]?.[grade] || []), makeGeneralTopic(subject), CONTENT[subject.id]?.[grade] ? makeTwinTopic(subject, grade) : null].filter(Boolean);
  }, [subject, grade, customTopics, teacher, contentVer]);
  const guestFree = useMemo(() => (isGuest && subject && grade ? guestFreeTopicIds(subject.id, grade) : null), [isGuest, subject, grade]);
  const topicAll = topics.find((t) => t.id === topicId);
  const topic = guestFree && topicAll && !guestFree.includes(topicAll.id) ? null : topicAll; // mehmon faqat bepul darsni ocha oladi
  const game = GAMES.find((g) => g.id === gameId);

  const setTeamCount = (n) => {
    setTeamCountRaw(n);
    setGroups((g) => (g && g.length === n ? g : null));
  };

  const award = useCallback((points) => {
    const idx = turnRef.current;
    if (points > 0) playSound('correct');
    setTeams((ts) => ts.map((t, i) => (i === idx ? { ...t, score: t.score + points } : t)));
    const who = pickedRef.current;
    if (who && points) setStudentScores((m) => ({ ...m, [who]: (m[who] || 0) + points }));
  }, []);

  const nextTurn = useCallback(() => {
    setTurn((t) => {
      const n = (t + 1) % Math.max(1, teamsLenRef.current);
      turnRef.current = n;
      return n;
    });
  }, []);
  const adjust = (i, d) => setTeams((ts) => ts.map((t, k) => (k === i ? { ...t, score: Math.max(0, t.score + d) } : t)));

  const buildTeams = () =>
    Array.from({ length: teamCount }, (_, i) => ({
      name: teamLabel(teamCount, i),
      score: 0,
      members: ((groups && groups.length === teamCount && groups[i]) || []).filter((n) => !absent.includes(n)),
    }));

  const startGame = (name = null) => {
    const ts = buildTeams();
    const found = name ? ts.findIndex((t) => t.members.includes(name)) : -1;
    const first = found >= 0 ? found : 0;
    teamsLenRef.current = ts.length;
    turnRef.current = first;
    setPickedStudent(name || null);
    pickedRef.current = name || null;
    setStudentScores({});
    setSaveState(null);
    setTeams(ts);
    setTurn(first);
    setFinished(false);
    setGameKey((k) => k + 1);
    go('play');
  };

  const replay = () => {
    setStudentScores({});
    setSaveState(null);
    setTeams((ts) => ts.map((t) => ({ ...t, score: 0 })));
    turnRef.current = 0;
    setTurn(0);
    setFinished(false);
    setGameKey((k) => k + 1);
  };

  const logout = () => {
    if (REMOTE) { supabase.auth.signOut(); profileRef.current = null; }
    try { localStorage.removeItem(SESSION_KEY); } catch { /* */ }
    setSession(null);
    setClassId(null);
    setGroups(null);
    resetTo(['login']);
  };

  const goHome = () => {
    if (isGuest) resetTo(['login', 'subject']);
    else if (teacher) resetTo(['home']);
    else if (isAdmin) resetTo(['admin']);
  };

  // Bitta kirish: avval o‘qituvchi, keyin administrator hisobi tekshiriladi.
  // Login katta-kichik harfga va chetdagi bo‘sh joylarga sezgir emas (telefon/doska klaviaturalari uchun).
  const doLogin = async (rawLogin, rawPassword) => {
    const login = rawLogin.trim().toLowerCase();
    const password = rawPassword.trim();
    if (REMOTE) {
      const { data, error } = await supabase.auth.signInWithPassword({ email: loginToEmail(login), password });
      if (error) {
        if (/fetch|network/i.test(error.message)) return 'Serverga ulanib bo‘lmadi. Internetni tekshiring.';
        return 'Login yoki parol noto‘g‘ri. Katta-kichik harflarni tekshiring.';
      }
      try {
        const profile = await remoteProfile(data.user.id);
        profileRef.current = profile;
        setDb(await remoteLoadData(profile));
        setSubjectId(packageOf(profile.subject)?.subjects[0] || null);
        startSession({ role: profile.role === 'admin' ? 'admin' : 'teacher', id: profile.id }, profile.role === 'admin' ? 'admin' : 'home');
        return null;
      } catch (e) {
        await supabase.auth.signOut();
        return 'Hisob topildi, lekin profil yo‘q. Administratorga murojaat qiling. (' + errText(e) + ')';
      }
    }
    const t = db.teachers.find((x) => x.login.trim().toLowerCase() === login);
    if (t && t.password.trim() === password) {
      setSubjectId(packageOf(t.subject)?.subjects[0] || null);
      startSession({ role: 'teacher', id: t.id }, 'home');
      return null;
    }
    if (login === db.admin.login.trim().toLowerCase() && password === db.admin.password.trim()) {
      startSession({ role: 'admin' }, 'admin');
      return null;
    }
    if (t) return 'Parol noto‘g‘ri. Katta-kichik harflarni tekshiring.';
    return 'Bunday login topilmadi. Administratordan olgan loginni tekshiring.';
  };

  // O‘yin tugaganda natijani sinf tarixiga saqlash
  useEffect(() => {
    if (!finished || savedKeyRef.current === gameKey) return;
    savedKeyRef.current = gameKey;
    const total = teams.reduce((a, t) => a + (t.score || 0), 0);
    if (isGuest || !selectedClass || !teacher || !topic || !game || total <= 0) { setSaveState(null); return; }
    mascotAdd(selectedClass.id, Math.max(1, Math.min(30, Math.round(total / 10))), `«${game.name}» o‘yini`);
    const row = {
      class_id: selectedClass.id, teacher_id: teacher.id, teacher_name: teacher.name, subject: subjectId, grade,
      topic_id: topic.id, topic_title: topic.title, game_id: game.id, game_name: game.name,
      teams: teams.map(({ name, score, members }) => ({ name, score, members: members || [] })),
      students: studentScores,
    };
    setSaveState('saving');
    (async () => {
      if (REMOTE) {
        const { error } = await supabase.from('game_results').insert(row);
        setSaveState(error ? 'error' : 'saved');
      } else {
        const r = mapResultRow({ ...row, id: uid('r'), played_at: new Date().toISOString() });
        updateDb((d) => ({ ...d, results: [r, ...(d.results || [])].slice(0, 1000) }));
        setSaveState('saved');
      }
    })();
  }, [finished, gameKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadResults = useCallback(async (cid) => {
    if (REMOTE) {
      const { data, error } = await supabase.from('game_results').select('*').eq('class_id', cid).order('played_at', { ascending: false }).limit(500);
      if (error) throw error;
      return (data || []).map(mapResultRow);
    }
    return (dbRef.current.results || []).filter((r) => r.classId === cid).sort((a, b) => b.playedAt - a.playedAt);
  }, []);

  const loadSchoolResults = useCallback(async (ids, days) => {
    if (!ids.length) return [];
    const since = days ? Date.now() - days * 864e5 : 0;
    if (REMOTE) {
      let q = supabase.from('game_results').select('*').in('class_id', ids).order('played_at', { ascending: false }).limit(5000);
      if (since) q = q.gte('played_at', new Date(since).toISOString());
      const { data, error } = await q;
      if (error) throw error;
      return (data || []).map(mapResultRow);
    }
    return (dbRef.current.results || []).filter((r) => ids.includes(r.classId) && r.playedAt >= since);
  }, []);

  const loadGlobal = useCallback(async (days) => {
    if (REMOTE) {
      const [a, b] = await Promise.all([
        supabase.rpc('school_leaderboard', { p_days: days ? Math.max(1, Math.ceil(days)) : null }),
        supabase.rpc('class_leaderboard', { p_days: days ? Math.max(1, Math.ceil(days)) : null }),
      ]);
      if (a.error) throw a.error;
      if (b.error) throw b.error;
      const num = (x) => Number(x) || 0;
      return {
        schools: (a.data || []).map((r) => ({ school: r.school, games: num(r.games), points: num(r.points), classes: num(r.classes), teachers: num(r.teachers) })),
        classes: (b.data || []).map((r) => ({ school: r.school, grade: r.grade, letter: r.letter, games: num(r.games), points: num(r.points) })),
      };
    }
    const since = days ? Date.now() - days * 864e5 : 0;
    const d = dbRef.current;
    const cmap = new Map(d.classes.map((c) => [c.id, c]));
    const schools = new Map();
    const classes = new Map();
    (d.results || []).filter((r) => r.playedAt >= since && cmap.has(r.classId)).forEach((r) => {
      const c = cmap.get(r.classId);
      const pts = teamPoints(r);
      const k = normSchool(c.school);
      if (!schools.has(k)) schools.set(k, { school: c.school, games: 0, points: 0, cls: new Set(), tch: new Set() });
      const sc = schools.get(k);
      sc.games += 1; sc.points += pts; sc.cls.add(c.id); sc.tch.add(r.teacherId);
      if (!classes.has(c.id)) classes.set(c.id, { school: c.school, grade: c.grade, letter: c.letter, games: 0, points: 0 });
      const cc = classes.get(c.id);
      cc.games += 1; cc.points += pts;
    });
    return {
      schools: [...schools.values()].map(({ cls, tch, ...x }) => ({ ...x, classes: cls.size, teachers: tch.size })).sort((a, b) => b.points - a.points),
      classes: [...classes.values()].sort((a, b) => b.points - a.points),
    };
  }, []);

  const saveCustomSet = async ({ title, shared, data }) => {
    const editingId = editingSet?.id;
    let m;
    if (REMOTE) {
      const payload = { title, shared, data, subject: subjectId, grade };
      const q = editingId
        ? supabase.from('custom_sets').update(payload).eq('id', editingId)
        : supabase.from('custom_sets').insert({ ...payload, owner_id: teacher.id, owner_name: teacher.name, school: teacher.school });
      const { data: row, error } = await q.select().single();
      if (error) return 'Saqlab bo‘lmadi: ' + errText(error);
      m = mapSetRow(row);
    } else {
      m = {
        ...(editingSet || {}), id: editingId || uid('s'), ownerId: teacher.id, ownerName: teacher.name, school: teacher.school,
        subject: subjectId, grade, title, shared, data, updatedAt: Date.now(),
      };
    }
    updateDb((d) => ({
      ...d,
      customSets: editingId ? (d.customSets || []).map((x) => (x.id === editingId ? m : x)) : [m, ...(d.customSets || [])],
    }));
    setTopicId(`custom-${m.id}`);
    back();
    return null;
  };

  const deleteCustomSet = async (t) => {
    if (REMOTE) {
      const { error } = await supabase.from('custom_sets').delete().eq('id', t.customId);
      if (error) { setDataError('O‘chirib bo‘lmadi: ' + errText(error)); return; }
    }
    updateDb((d) => ({ ...d, customSets: (d.customSets || []).filter((x) => x.id !== t.customId) }));
  };

  /** O‘qituvchi shu sinfda dars o‘tadimi: sinfni yaratgan yoki shu sinfni tanlab dars boshlagan. Faqat shunday ustoz Bekni o‘zgartiradi. */
  const teachesClass = (c) => {
    if (!c || !teacher || isGuest) return false;
    if (c.createdBy === teacher.id) return true;
    if (REMOTE) return db.myClasses == null ? true : db.myClasses.includes(c.id);
    return (db.classTeachers || []).some((x) => x.c === c.id && x.t === teacher.id);
  };
  const joinClass = (c) => {
    if (!c || !teacher || isGuest || teachesClass(c)) return;
    if (!Object.values(access).some((gs) => (gs || []).includes(c.grade))) return;
    if (REMOTE) {
      updateDb((d) => ({ ...d, myClasses: [...(d.myClasses || []), c.id] }));
      supabase.from('class_teachers').insert({ class_id: c.id, teacher_id: teacher.id }).then(({ error }) => {
        if (error && error.code !== '23505') console.warn('Sinfga qo‘shilish:', errText(error));
      });
    } else updateDb((d) => ({ ...d, classTeachers: [...(d.classTeachers || []), { c: c.id, t: teacher.id }] }));
  };
  useEffect(() => { if (selectedClass) joinClass(selectedClass); }, [selectedClass?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const createClass = async (letter, list) => {
    let c;
    if (REMOTE) {
      const { data, error } = await supabase.from('classes').insert({
        school: teacher.school, grade, letter, students: list, created_by: teacher.id, created_by_name: teacher.name,
      }).select().single();
      if (error) {
        if (error.code === '23505') { await reloadRemote(); return `${grade}-${letter} sinfi allaqachon kiritilgan — ro‘yxatdan tanlang`; }
        return 'Saqlab bo‘lmadi: ' + errText(error);
      }
      c = mapClassRow(data);
    } else {
      c = {
        id: uid('c'), school: teacher.school, grade, letter, students: list,
        createdBy: teacher.id, createdByName: teacher.name, updatedAt: Date.now(),
      };
    }
    updateDb((d) => ({ ...d, classes: [...d.classes, c] }));
    setClassId(c.id);
    setGroups(null);
    go('topic');
    return null;
  };

  const saveSeating = async (seating) => {
    if (!selectedClass || isGuest) return;
    if (REMOTE) {
      const { error } = await supabase.from('classes').update({ seating }).eq('id', selectedClass.id);
      if (error) { setDataError('Partalar xaritasini saqlab bo‘lmadi: ' + errText(error)); return; }
    }
    updateDb((d) => ({ ...d, classes: d.classes.map((c) => (c.id === selectedClass.id ? { ...c, seating, updatedAt: Date.now() } : c)) }));
  };

  const saveStudents = async (list) => {
    if (!selectedClass) return;
    if (isGuest) { setGuestRoster(list); setGroups(null); return; }
    if (REMOTE) {
      const { error } = await supabase.from('classes').update({ students: list }).eq('id', selectedClass.id);
      if (error) { setDataError('Ro‘yxatni saqlab bo‘lmadi: ' + errText(error)); return; }
    }
    updateDb((d) => ({ ...d, classes: d.classes.map((c) => (c.id === selectedClass.id ? { ...c, students: list, updatedAt: Date.now() } : c)) }));
    setGroups(null);
  };

  // Administrator amallari: demo rejimda localStorage, Supabase rejimida server API orqali
  const adminActions = {
    saveTeacher: async (editingId, data) => {
      if (REMOTE) {
        try { await adminApi(editingId ? 'updateTeacher' : 'createTeacher', { id: editingId, ...data }); await reloadRemote(); return null; }
        catch (e) { return errText(e); }
      }
      if (editingId) {
        updateDb((d) => ({ ...d, teachers: d.teachers.map((t) => (t.id === editingId ? { ...t, ...data, password: data.password || t.password } : t)) }));
      } else {
        updateDb((d) => ({ ...d, teachers: [...d.teachers, { id: uid('t'), ...data, createdAt: Date.now() }] }));
      }
      return null;
    },
    resetPassword: async (t, password) => {
      if (REMOTE) {
        try { await adminApi('resetPassword', { id: t.id, password }); return null; } catch (e) { return errText(e); }
      }
      updateDb((d) => ({ ...d, teachers: d.teachers.map((x) => (x.id === t.id ? { ...x, password } : x)) }));
      return null;
    },
    deleteTeacher: async (t) => {
      if (REMOTE) {
        try { await adminApi('deleteTeacher', { id: t.id }); await reloadRemote(); return null; } catch (e) { return errText(e); }
      }
      updateDb((d) => ({ ...d, teachers: d.teachers.filter((x) => x.id !== t.id) }));
      return null;
    },
    deleteClass: async (c) => {
      if (REMOTE) {
        const { error } = await supabase.from('classes').delete().eq('id', c.id);
        if (error) return errText(error);
        await reloadRemote();
        return null;
      }
      updateDb((d) => ({ ...d, classes: d.classes.filter((x) => x.id !== c.id) }));
      return null;
    },
    changeAdmin: async ({ current, login, password }) => {
      if (REMOTE) {
        const { error: authErr } = await supabase.auth.signInWithPassword({ email: loginToEmail(db.admin.login), password: current.trim() });
        if (authErr) return 'Joriy parol noto‘g‘ri';
        const { error } = await supabase.auth.updateUser({ password: password.trim() });
        return error ? errText(error) : null;
      }
      if (current !== db.admin.password) return 'Joriy parol noto‘g‘ri';
      updateDb((d) => ({ ...d, admin: { login: login.trim(), password: password.trim() } }));
      return null;
    },
  };

  // Navigatsiya holatiga mos "yo‘l" (breadcrumb)
  const crumbs = [];
  if (['grade', 'class', 'topic', 'lesson', 'game', 'picker', 'play'].includes(step) && subject) crumbs.push(subject.name);
  if (['class'].includes(step) && grade) crumbs.push(`${grade}-sinf`);
  if (['topic', 'lesson', 'game', 'picker', 'play'].includes(step) && selectedClass) crumbs.push(isGuest ? `${grade}-sinf` : `${classLabel(selectedClass)} sinf`);
  if (['lesson', 'game', 'picker', 'play'].includes(step) && topic) crumbs.push(topic.title);
  if (['picker', 'play'].includes(step) && game) crumbs.push(game.name);
  if (step === 'custom') crumbs.push('O‘z savollarim');
  if (step === 'results') crumbs.push('Reyting');
  if (step === 'guide') crumbs.push('Qo‘llanma');

  // Mavzu topilmasa (masalan, sahifa holati buzilsa) xavfsiz qaytish
  const teacherSteps = ['home', 'subject', 'grade', 'class', 'topic', 'lesson', 'game', 'picker', 'play', 'custom', 'results'];
  const needsTopic = ['lesson', 'game', 'picker', 'play'].includes(step);
  const needsClass = ['topic', 'lesson', 'game', 'picker', 'play', 'custom'].includes(step);
  const quickOpen = (sid, g) => {
    if (!gradesOf(sid).includes(Number(g))) return;
    setSubjectId(sid); setGrade(g);
    if (isGuest) { setClassId(GUEST_CLASS_ID); resetTo([...flowStart, 'grade', 'topic']); } else resetTo([...flowStart, 'grade', 'class']);
  };
  const quickOpenClass = (sid, g, cid) => {
    if (!gradesOf(sid).includes(Number(g))) return;
    if (cid !== classId) setGroups(null);
    setSubjectId(sid); setGrade(g); setClassId(cid);
    resetTo([...flowStart, 'grade', 'class', 'topic']);
  };
  const resumeRecent = (r) => { if (!gradesOf(r.subjectId).includes(Number(r.grade))) return; setSubjectId(r.subjectId); setGrade(r.grade); setClassId(r.classId); setTopicId(r.topicId); setGroups(null); resetTo([...flowStart, 'grade', 'class', 'topic', 'lesson']); };
  const FLOW = ['subject', 'grade', 'class', 'topic'];
  const jumpTo = (key) => setHistory((h) => { const i = h.lastIndexOf(key); return i >= 0 ? h.slice(0, i + 1) : h; });
  let safeStep = step;
  if (booting) safeStep = 'boot';
  else if (isGuest && ['home', 'results', 'custom', 'guide'].includes(step)) safeStep = 'subject';
  else if (isGuest && step === 'class') safeStep = 'grade';
  else if (teacherSteps.includes(step) && !teacher) safeStep = 'login';
  else if (!['home', 'subject', 'results'].includes(step) && teacherSteps.includes(step) && !allowed.includes(subjectId)) safeStep = 'home';
  else if (step === 'admin' && !isAdmin) safeStep = 'login';
  else if (step === 'guide' && !teacher && !isAdmin) safeStep = 'login';
  else if (needsClass && !selectedClass) safeStep = grade ? 'class' : 'home';
  else if ((needsTopic || step === 'topic') && !gradeReady) safeStep = 'loadingGrade';
  else if (needsTopic && !topic) safeStep = 'home';
  else if (step === 'play' && !game) safeStep = 'game';

  return (
    <div className="dp-paper min-h-screen text-ink">
      <AlphabetConverter />
      <CursorPrefs />
      <NoiseMeterHost />
      {safeStep === 'play' && !isGuest && selectedClass && !finished && <MascotCorner cls={selectedClass} total={teams.reduce((a, t) => a + (t.score || 0), 0)} onOpen={(c) => setMascotCls(c)} />}
      {!isGuest && teacher && <MascotToastHost onOpen={(id) => { const c = schoolClasses.find((x) => x.id === id); if (c) setMascotCls(c); }} />}
      {mascotCls && <MascotStage cls={mascotCls} classes={schoolClasses} canEdit={teachesClass(mascotCls)} onClose={() => setMascotCls(null)} />}
      {ceremony && teacher && !isGuest && <StarsCeremony loadSchoolResults={loadSchoolResults} schoolClasses={schoolClasses} school={teacher.school} initialMode={ceremony} onClose={() => setCeremony(null)} />}
      <ClickSparks />
      <Tilt3D />
      <style>{`
        @keyframes dpPop { from { opacity: 0; transform: scale(.96) translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes dpShake { 0%,100% { transform: translateX(0); } 20%,60% { transform: translateX(-8px); } 40%,80% { transform: translateX(8px); } }
        .dp-pop { animation: dpPop .28s ease-out; }
        .dp-shake { animation: dpShake .4s ease-in-out; }
        @keyframes dpBoom { 0% { transform: scale(.2) rotate(-20deg); opacity: 0; } 60% { transform: scale(1.25) rotate(8deg); opacity: 1; } 100% { transform: scale(1) rotate(0); } }
        .dp-boom { animation: dpBoom .6s cubic-bezier(.2,.9,.3,1.3); }
        @keyframes dpFall { 0% { transform: translateY(0) rotate(0); opacity: 1; } 100% { transform: translateY(110vh) rotate(760deg); opacity: .85; } }
        @keyframes dpFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .dp-float { animation: dpFloat 4s ease-in-out infinite; }
        .dp-float2 { animation: dpFloat 5s ease-in-out infinite .8s; }
        @keyframes dpGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(251,191,36,.55); } 50% { box-shadow: 0 0 0 14px rgba(251,191,36,0); } }
        .dp-glow { animation: dpGlow 2.4s ease-out infinite; }
        .dp-grid { background-image: linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px); background-size: 44px 44px; mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%); }
        html { scroll-behavior: smooth; }
        .dp-confetti { animation-name: dpFall; animation-timing-function: linear; animation-fill-mode: forwards; }
      `}</style>

      {safeStep !== 'login' && <Header
        teacher={teacher || (isAdmin ? { name: 'Bosh administrator', school: 'Barcha maktablar' } : null)}
        crumbs={crumbs}
        onHome={goHome}
        onLogout={isGuest ? guestToLogin : logout}
        isFs={isFs}
        toggleFs={toggleFs}
        onHelp={(teacher && !isGuest) || isAdmin ? () => { markGuideSeen(); if (step !== 'guide') go('guide'); } : null}
        onBoard={teacher || isAdmin ? () => setBoardOpen(true) : null}
        onSubs={teacher && !isGuest ? () => { resetTo(['home']); setTimeout(() => scrollToId('obunalarim'), 120); } : null}
        guest={isGuest}
      />}
      {guestWall && <GuestWall what={guestWall} onClose={() => setGuestWall(null)} onLogin={guestToLogin} />}
      {boardOpen && <Whiteboard onClose={() => setBoardOpen(false)} />}

      <main className="min-h-[calc(100vh-9rem)] pb-16">
        <div key={safeStep} className="dp-screen3d">
        {FLOW.includes(safeStep) && (
          <StepBar
            current={FLOW.indexOf(safeStep)}
            onJump={jumpTo}
            items={[
              { key: 'subject', label: 'Fan', value: subject?.name },
              { key: 'grade', label: 'Sinf', value: grade ? `${grade}-sinf` : '' },
              isGuest ? { key: 'class', label: 'Rejim', value: 'Mehmon' } : { key: 'class', label: 'Sinf guruhi', value: selectedClass ? classLabel(selectedClass) : '' },
              { key: 'topic', label: 'Mavzu' },
            ]}
          />
        )}
        {dataError && (
          <div className="mx-auto mt-4 max-w-6xl px-4 md:px-8">
            <div className="flex items-start justify-between gap-3 rounded-2xl bg-rose-50 px-5 py-3 text-base font-semibold text-rose-700">
              <span>Ma’lumotlar bilan ishlashda xato: {dataError}</span>
              <button onClick={() => setDataError('')} aria-label="Yopish"><X size={20} /></button>
            </div>
          </div>
        )}
        {booting && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-blue-900">
            <GirihLoader size={48} />
            <p className="text-xl font-semibold">Yuklanmoqda...</p>
          </div>
        )}
        {safeStep === 'login' && <LoginScreen onLogin={doLogin} onGuest={startGuest} />}

        {safeStep === 'admin' && <AdminPanel db={db} api={adminActions} loadGlobal={loadGlobal} />}

        {safeStep === 'home' && (
          <HomeScreen
            teacher={teacher}
            schoolClasses={schoolClasses}
            allowed={allowed}
            access={access}
            onStart={startLesson}
            onClassResults={(c) => { setClassId(c.id); setGrade(c.grade); setRatingScope('class'); go('results'); }}
            onMascot={(c) => setMascotCls(c)}
            onRating={(scope) => { setRatingScope(scope); go('results'); }}
            onQuick={quickOpen}
            onResume={resumeRecent}
            onGuide={() => { markGuideSeen(); go('guide'); }}
            onBoard={() => setBoardOpen(true)}
            loadSchoolResults={loadSchoolResults}
            onCeremony={(m) => setCeremony(m || 'week')}
          />
        )}

        {safeStep === 'guide' && (
          <GuideScreen onBack={back} onStart={teacher && allowed.length ? startLesson : null} />
        )}

        {showWelcome && safeStep === 'home' && (
          <WelcomeModal name={teacher?.name} onClose={markGuideSeen} onGuide={() => { markGuideSeen(); go('guide'); }} />
        )}

        {safeStep === 'results' && (
          <RatingScreen
            key={ratingScope + (selectedClass?.id || '')}
            cls={selectedClass}
            school={teacher?.school}
            schoolClasses={schoolClasses}
            initialScope={ratingScope}
            loadResults={loadResults}
            loadSchoolResults={loadSchoolResults}
            loadGlobal={loadGlobal}
            onBack={back}
            onCeremony={teacher && !isGuest ? (m) => setCeremony(m) : null}
          />
        )}

        {safeStep === 'custom' && (
          <CustomSetEditor
            key={editingSet?.id || 'new'}
            initial={editingSet}
            subject={subject}
            grade={grade}
            onSave={saveCustomSet}
            onCancel={back}
          />
        )}

        {safeStep === 'subject' && (
          <SubjectScreen allowed={allowed} gradesOf={gradesOf} schoolClasses={schoolClasses} isGuest={isGuest} guestNote={isGuest ? <GuestBanner onLogin={guestToLogin} /> : null} onBack={back} onPick={(id) => { if (allowed.includes(id)) { setSubjectId(id); go('grade'); } }} onQuick={quickOpen} onQuickClass={quickOpenClass} />
        )}

        {safeStep === 'grade' && (
          <GradeScreen subject={subject} schoolClasses={schoolClasses} allowedGrades={gradesOf(subject?.id)} onBack={back}
            onPick={(g) => { if (!gradesOf(subject?.id).includes(g)) return; setGrade(g); if (isGuest) { setClassId(GUEST_CLASS_ID); go('topic'); } else go('class'); }} />
        )}

        {safeStep === 'class' && (
          <ClassScreen
            key={grade}
            teacher={teacher}
            grade={grade}
            schoolClasses={schoolClasses}
            onBack={back}
            onPick={(id) => { if (id !== classId) setGroups(null); setClassId(id); go('topic'); }}
            onCreate={createClass}
          />
        )}

        {safeStep === 'topic' && (
          <TopicScreen
            key={`${subjectId}-${grade}`}
            subject={subject}
            grade={grade}
            topics={topics}
            lastTopicId={topicId}
            classInfo={isGuest ? null : classLabel(selectedClass)}
            attendance={isGuest ? null : attendance}
            onBack={back}
            onPick={(id, mode) => {
              if (guestFree && !guestFree.includes(id)) { setGuestWall('Bu dars'); return; }
              setTopicId(id); const tp = topics.find((x) => x.id === id);
              if (tp && classId && !isGuest) pushRecent({ subjectId, grade, classId, topicId: id, title: tp.title });
              go(mode === 'lesson' ? 'lesson' : 'game');
            }}
            onResults={isGuest ? null : () => { setRatingScope('class'); go('results'); }}
            onNewSet={isGuest ? null : () => { setEditingSet(null); go('custom'); }}
            freeIds={guestFree}
            onLocked={() => setGuestWall('Bu dars')}
            guestNote={isGuest ? <GuestBanner onLogin={guestToLogin} /> : null}
            onEditSet={(t) => { setEditingSet((db.customSets || []).find((x) => x.id === t.customId) || null); go('custom'); }}
            onDeleteSet={deleteCustomSet}
          />
        )}

        {safeStep === 'loadingGrade' && (
          <div className="flex min-h-[55vh] flex-col items-center justify-center gap-4 px-4 text-center">
            {gradeLoadErr ? (
              <>
                <p className="text-2xl font-black text-ink">Darslar yuklanmadi</p>
                <p className="max-w-md text-lg font-semibold text-slate-500">Internet aloqasini tekshirib, qayta urinib ko‘ring.</p>
                <button type="button" onClick={() => setGradeLoadErr(null)} className="dp-btn inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3 text-lg font-black text-ink hover:bg-amber-300"><RefreshCw size={20} /> Qayta urinish</button>
              </>
            ) : (
              <>
                <GirihLoader size={72} />
                <p className="text-xl font-black text-ink">{subject?.name} • {grade}-sinf darslari ochilmoqda…</p>
              </>
            )}
          </div>
        )}

        {safeStep === 'lesson' && topic && (
          <LessonScreen topic={topic} onBack={back} onGames={() => go('game')} mascotCls={!isGuest ? selectedClass : null} />
        )}

        {safeStep === 'game' && topic && (
          <GameSelectScreen topic={topic} topicIndex={topics.findIndex((t) => t.id === topicId)} onBack={back}
            freeLimit={isGuest ? GUEST_FREE_GAMES : null} onLocked={(g) => setGuestWall(`«${g.name}» o‘yini`)}
            onPick={(id) => {
              if (isGuest) {
                const free = featuredGames(topic, topics.findIndex((t) => t.id === topicId)).filter((x) => gameAvailable(x, topic)).slice(0, GUEST_FREE_GAMES);
                if (!free.includes(id)) { setGuestWall('Bu o‘yin'); return; }
              }
              setGameId(id); go('picker');
            }} />
        )}

        {safeStep === 'picker' && topic && (
          <PickerSetupScreen
            game={game}
            topic={topic}
            classInfo={classLabel(selectedClass)}
            students={students}
            attendance={attendance}
            onSaveStudents={saveStudents}
            teamCount={teamCount}
            setTeamCount={setTeamCount}
            groups={groups}
            onOpenPicker={(tab) => setPickerTab(tab)}
            onStart={() => startGame()}
            onBack={back}
          />
        )}

        {safeStep === 'play' && topic && game && (
          <PlayScreen
            game={game}
            topic={topic}
            teams={teams}
            turn={turn}
            award={award}
            nextTurn={nextTurn}
            adjust={adjust}
            gameKey={gameKey}
            onFinish={() => setFinished(true)}
            pickedStudent={pickedStudent}
            updateTeams={setTeams}
            onBack={back}
            onOpenPicker={() => setPickerTab('wheel')}
          />
        )}
        </div>
      </main>

      {attendOpen && selectedClass && (
        <AttendanceModal classInfo={classLabel(selectedClass)} students={students} absent={absent} onSave={saveAttendance} onClose={() => setAttendOpen(false)} />
      )}
      {pickerTab && (
        <PickerModal
          initialTab={pickerTab}
          students={presentStudents}
          allStudents={students}
          absent={absent}
          teamCount={teamCount}
          seating={selectedClass?.seating || null}
          onSaveSeating={saveSeating}
          onGroups={(g) => {
            setGroups(g);
            if (step === 'play') {
              setTeams((ts) => ts.map((t, i) => ({ ...t, members: g[i] || t.members })));
            }
          }}
          onClose={() => setPickerTab(null)}
          context={step === 'play' ? 'play' : 'setup'}
          onContinue={(name) => {
            setPickerTab(null);
            if (step === 'play') {
              if (name) {
                setPickedStudent(name);
                const idx = teams.findIndex((t) => t.members.includes(name));
                if (idx >= 0) { turnRef.current = idx; setTurn(idx); }
              }
            } else {
              startGame(name);
            }
          }}
        />
      )}

      {finished && safeStep === 'play' && (
        <ResultModal
          teams={teams}
          saveState={saveState}
          onReplay={replay}
          onOtherGame={() => { setFinished(false); back(); back(); }}
          onTopics={() => { setFinished(false); resetTo(isGuest ? ['login', 'subject', 'grade', 'topic'] : ['home', 'subject', 'grade', 'class', 'topic']); }}
        />
      )}

      {safeStep !== 'login' && <footer className="relative bg-paper pb-5 pt-7 text-center text-base font-semibold text-slate-500"><div className="dp-adras absolute inset-x-0 top-0" aria-hidden="true" />
        <span className="inline-flex items-center gap-2"><School size={18} /> Dars play — O‘zbekiston maktablari uchun interaktiv darslar</span>
        <span className="mx-3">•</span>
        <span className="inline-flex items-center gap-2"><GraduationCap size={18} /> Ona tili va adabiyot • {readyGradeSpan()}</span>
      </footer>}
    </div>
  );
}
