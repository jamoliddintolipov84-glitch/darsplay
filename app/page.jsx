/**
 * Server qobig‘i (2026-12-14): build paytida kontent ro‘yxatini (sarlavhalar, sonlar) hisoblab,
 * brauzer ilovasiga beradi. To‘liq darslar brauzerga faqat sinf ochilganda yuklanadi.
 * Ilovaning o‘zi: app/DarsPlayApp.jsx.
 */
import DarsPlayApp from './DarsPlayApp';
import { buildContentIndex } from './content/index-server';

export default function Page() {
  return <DarsPlayApp contentIndex={buildContentIndex()} />;
}
