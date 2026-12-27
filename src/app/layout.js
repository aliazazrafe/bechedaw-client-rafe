
import './globals.css';
import { Fraunces, Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import ThemeProvider from '@/components/theme-provider';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata = {
  title: 'Bechedaw.com — Community Buy & Sell Marketplace',
  description: 'Buy and sell pre-owned goods with verified sellers and secure payments.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <ChatWidget />
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
