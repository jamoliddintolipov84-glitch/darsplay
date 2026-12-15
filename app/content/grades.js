/**
 * Kontent sinf bo‘yicha bo‘laklarga ajratilgan (2026-12-14): har sinf alohida JS bo‘lagi,
 * o‘qituvchi o‘sha sinfni ochgandagina yuklanadi. Ro‘yxat (sarlavhalar, sonlar) esa app/page.jsx
 * (server) da build paytida app/content/index-server.js orqali hisoblanib, ilovaga beriladi.
 *
 * YANGI SINF YOKI FAN QO‘SHISH: 1) app/content/g/<nom>.js yarating (export default [...mavzular]);
 * 2) shu GRADE_LOADERS ga qator qo‘shing; 3) index-server.js dagi GRADE_MODULES ga ham qo‘shing.
 */
export const GRADE_LOADERS = {
  'ona-tili': {
    5: () => import('./g/ot5'),
    6: () => import('./g/ot6'),
    7: () => import('./g/ot7'),
    8: () => import('./g/ot8'),
    9: () => import('./g/ot9'),
    10: () => import('./g/ot10'),
  },
  adabiyot: {
    5: () => import('./g/ad5'),
    6: () => import('./g/ad6'),
    7: () => import('./g/ad7'),
    8: () => import('./g/ad8'),
    9: () => import('./g/ad9'),
    10: () => import('./g/ad10'),
  },
  fizika: {
    9: () => import('./g/fz9'),
  },
};
