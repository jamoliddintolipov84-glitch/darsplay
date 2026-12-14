import '@fontsource/playfair-display/latin-700.css';
import '@fontsource/playfair-display/latin-ext-700.css';
import '@fontsource/playfair-display/latin-900.css';
import '@fontsource/playfair-display/latin-ext-900.css';
import '@fontsource/pt-serif/latin-400.css';
import '@fontsource/pt-serif/latin-ext-400.css';
import '@fontsource/pt-serif/latin-400-italic.css';
import '@fontsource/pt-serif/latin-ext-400-italic.css';
import '@fontsource/pt-serif/latin-700.css';
import '@fontsource/pt-serif/latin-ext-700.css';
import './gazeta.css';
import GazetaPage from '../gazeta';

export const metadata = {
  title: 'Yangiliklar — Dars play gazetasi',
  description: 'Dars play gazetasi: yangi darslar, o‘yinlar va imkoniyatlar haqida to‘liq maqolalar. O‘qituvchilar uchun.',
  alternates: { canonical: '/yangiliklar/' },
};

export default function Page() {
  return <GazetaPage />;
}
