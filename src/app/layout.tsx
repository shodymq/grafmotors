import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GRAFMOTORS KZO | Автосалон Қызылорда',
  description:
    'GRAFMOTORS KZO — автосалон нового уровня в Қызылорде. Продажа авто, автокредит, сақтандыру. Changan Eado Plus, Chevrolet Monza.',
  keywords: 'автосалон Кызылорда, GRAFMOTORS, Changan, Chevrolet, автокредит',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="bg-[#050505] text-[#f5f7fa] font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
