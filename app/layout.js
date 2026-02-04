import { Inter, Caveat } from 'next/font/google';
import './globals.css';
import Sidebar from './components/Sidebar';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-geist-sans',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-handwritten',
});

export const metadata = {
  title: 'La Otra Sala - Coworking Creativo Barcelona',
  description: 'No es solo un espacio. Es la otra sala de tu casa, de tu cabeza. Coworking creativo en Barcelona.',
  keywords: 'coworking, barcelona, creative space, espacios creativos, la otra sala',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${caveat.variable} antialiased bg-cream min-h-screen`}>
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-screen">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
