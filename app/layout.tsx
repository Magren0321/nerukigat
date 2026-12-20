import { BranchTexture } from '@/components/layout/BranchTexture';
import { Header } from '@/components/layout/header/Header';
import { blog, getShareMetadata } from '@/utils/metadata';
import { Analytics } from '@vercel/analytics/react';
import { Agentation } from 'agentation';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const openHuninn = localFont({
  src: '../public/fonts/jf-openhuninn-2.1.ttf',
  display: 'swap',
  fallback: [
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'Noto Sans',
    'sans-serif',
    'Apple Color Emoji',
    'Segoe UI Emoji',
    'Segoe UI Symbol',
    'Noto Color Emoji',
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(blog.url),
  ...getShareMetadata(),
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': [{ url: '/feed.xml', title: 'RSS' }],
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={openHuninn.className}>
        <BranchTexture />
        <Analytics mode={'production'} />
        <div>
          <Header />
          <main>{children}</main>
        </div>
        {process.env.NODE_ENV === 'development' && <Agentation />}
      </body>
    </html>
  );
}
