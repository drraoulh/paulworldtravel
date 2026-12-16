import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

const poppins = Poppins({ variable: '--font-poppins', subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Préparation au Goethe-Zertifikat A1 à B2 | Paul World Travel', template: '%s | Paul World Travel Deutsch' },
  description: 'Préparez le Goethe-Zertifikat A1, A2, B1 ou B2 en ligne ou à Douala et Yaoundé : fiches de cours, exercices, examens blancs chronométrés et suivi de progression.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} antialiased`}>
        <div className="flex min-h-screen flex-col">
          <p className="bg-navy-deep px-4 py-1.5 text-center text-xs text-white">Site d’apprentissage complémentaire, <strong>non affilié au Goethe-Institut</strong>.</p>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
