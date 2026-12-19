import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

/**
 * Typography System (strictly two font families):
 * - Display: Bricolage Grotesque (Bold/ExtraBold) for chunky, playful headlines & stat numbers
 * - Body:    Plus Jakarta Sans (Regular/Medium/SemiBold) for clean mobile-first legibility
 */
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KOFiA — Independent Creative Studio',
  description:
    'An independent creative studio specializing in brand identity, web design, motion, and illustration.',
  icons: {
    icon: '/assets/aistudio/1797693010604_f029d87f.png',
    shortcut: '/assets/aistudio/1797693010604_f029d87f.png',
    apple: '/assets/aistudio/1797693010604_f029d87f.png',
  },
  openGraph: {
    title: 'KOFiA — Independent Creative Studio',
    description:
      'An independent creative studio specializing in brand identity, web design, motion, and illustration.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KOFiA — Independent Creative Studio',
    description:
      'An independent creative studio specializing in brand identity, web design, motion, and illustration.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <body className="font-sans bg-[#0A0A0A] text-[#FFFFFF] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
