import './globals.css';
import type { Metadata } from 'next';
import { Urbanist } from 'next/font/google';
import { Providers } from './(site)/providers';

const font = Urbanist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'AstraSpace — Explorers of the Infinite',
    template: '%s — AstraSpace',
  },
  description: 'A modern dark-themed space agency website. Missions, research, and the future of space exploration.',
  metadataBase: new URL('https://agentic-f3cf43c2.vercel.app'),
  openGraph: {
    title: 'AstraSpace — Explorers of the Infinite',
    description: 'Missions, research, and the future of space exploration.',
    url: 'https://agentic-f3cf43c2.vercel.app',
    siteName: 'AstraSpace',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'AstraSpace' },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AstraSpace — Explorers of the Infinite',
    description: 'Missions, research, and the future of space exploration.',
    images: ['/og.png'],
  },
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${font.className} body-bg`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
