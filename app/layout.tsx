import type { Metadata } from 'next';
import { Archivo, Source_Sans_3, Noto_Nastaliq_Urdu } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-archivo',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-source-sans',
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-noto-urdu',
});

export const metadata: Metadata = {
  title: 'Alvi Construction Company | Karachi Builder, Developer & Civil Contractor',
  description:
    'Design, grey structure and turnkey finishing under engineer supervision in Karachi. Led by Engineer Rizwan Mahmood Alvi (NED University). Book a free site visit.',
  openGraph: {
    title: 'Alvi Construction Company | Your Plot. Our Construction.',
    description:
      'Design, grey structure and turnkey finishing under engineer supervision. See your drawings and BOQ before we build.',
    type: 'website',
    locale: 'en_PK',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${sourceSans.variable} ${notoUrdu.variable}`}>
      <body className="bg-warmWhite text-navy font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
