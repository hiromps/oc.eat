import './globals.css';
import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import Header from '@/components/header';
import Footer from '@/components/footer';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
  preload: true,
});

export const metadata: Metadata = {
  title: 'おっしー【関西グルメ】- 関西の美味しいお店を紹介',
  description: '関西グルメインフルエンサー「おっしー」が関西の美味しいお店を紹介します。Instagram、TikTok、Lemon8で最新のグルメ情報を発信中。店舗PR、商品紹介、写真撮影などのサービスも提供しています。',
  keywords: ['関西グルメ', 'おっしー', 'グルメインフルエンサー', '大阪グルメ', '関西ランチ', '食べ歩き', 'Instagram', 'TikTok'],
  authors: [{ name: 'おっしー' }],
  creator: 'おっしー',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    title: 'おっしー【関西グルメ】- 関西の美味しいお店を紹介',
    description: '関西グルメインフルエンサー「おっしー」が関西の美味しいお店を紹介します。',
    siteName: 'おっしー【関西グルメ】',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'おっしー【関西グルメ】- 関西の美味しいお店を紹介',
    description: '関西グルメインフルエンサー「おっしー」が関西の美味しいお店を紹介します。',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${notoSansJP.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main>{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
