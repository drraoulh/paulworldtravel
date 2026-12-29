import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

const poppins = Poppins({ variable: '--font-poppins', subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Cours d’italien et préparation à la CILS | Paul World Travel', template: '%s | Paul World Travel Italiano' },
  description: 'Apprenez l’italien de l’A1 au B2 et préparez la CILS, dont le B1 Cittadinanza, en ligne ou à Douala et Yaoundé : cours progressifs, exercices, examens blancs chronométrés et suivi de progression.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} antialiased`}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
