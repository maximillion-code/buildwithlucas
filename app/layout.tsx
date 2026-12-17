import { Inter, Playfair_Display } from 'next/font/google';
import { Metadata } from 'next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '700', '900'],
});
export const metadata: Metadata = {
  title: 'BUILD WITH LUCAS - Building Hope. Changing Lives.',
  description: 'International humanitarian organisation supporting communities through education, healthcare, and sustainable development.',
  openGraph: {
    title: 'BUILD WITH LUCAS',
    description: 'Building Hope. Changing Lives. Creating a Better World.',
    images: ['/og-image.jpg'],
    url: 'https://buildwithlucas.org',
  },
  twitter: {
    title: 'BUILD WITH LUCAS',
    description: 'Building Hope. Changing Lives. Creating a Better World.',
  },
  metadataBase: new URL('https://buildwithlucas.org'),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-light-background min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}