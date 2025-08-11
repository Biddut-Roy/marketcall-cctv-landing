import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Professional Home Security Systems & CCTV Installation | 24/7 Protection',
    template: '%s | Home Security Solutions'
  },
  description: 'Protect your home with professional CCTV systems and security solutions. Free consultation, expert installation, 24/7 monitoring. Get your quote today!',
  keywords: 'home security, CCTV installation, security cameras, home protection, security system, surveillance cameras, home monitoring, professional installation',
  authors: [{ name: 'Home Security Solutions' }],
  creator: 'Home Security Solutions',
  publisher: 'Home Security Solutions',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Professional Home Security Systems & CCTV Installation',
    description: 'Protect your home with professional CCTV systems and security solutions. Free consultation and expert installation.',
    siteName: 'Home Security Solutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Professional Home Security Systems & CCTV Installation',
    description: 'Protect your home with professional CCTV systems and security solutions.',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://yourdomain.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1e3a8a" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}