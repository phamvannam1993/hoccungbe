import './globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Nunito, Baloo_2, Quicksand, Andika } from 'next/font/google';
import SiteShell from './components/SiteShell';
import { CaiDatProvider } from './components/CaiDatProvider';
import { layCaiDat } from './lib/caiDat';
import PWARegister from './components/PWARegister';
import { DEFAULT_LOGO, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from './lib/seo';

// Tăng số này mỗi khi đổi favicon/icon để ép trình duyệt tải icon mới (chống cache).
const ICON_VER = '20260828';

const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

const baloo2 = Baloo_2({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-baloo2',
  display: 'swap',
});

// Font chữ cho bé: 'a' một tầng (ɑ), 'g' một tầng — đúng kiểu chữ mẫu tập đọc.
const quicksand = Quicksand({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-quicksand',
  display: 'swap',
});

// CHỮ MẪU TẬP ĐỌC. Andika là font do SIL làm riêng cho người MỚI học đọc: 'a' và
// 'g' một tầng, 'l' có chân, 'I'/'l'/'1' không lẫn nhau — đúng dạng chữ bé được
// dạy viết ở lớp 1. Chỉ dùng cho những chỗ TRÌNH BÀY CHỮ CÁI/TỪ để bé nhận mặt
// chữ (vòng tròn âm vần, bước đánh vần), không thay font toàn site.
const andika = Andika({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '700'],
  variable: '--font-chu-mau-src',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      'Bé Hay Học – Game học toán, trò chơi giáo dục cho bé 3-10 tuổi miễn phí',
    template: '%s | Bé Hay Học',
  },

  description:
    'Bé Hay Học – nền tảng game học toán cho bé, trò chơi giáo dục cho trẻ 3-10 tuổi miễn phí. Game đếm số, học chữ cái, tư duy logic, ghi nhớ. Phụ huynh theo dõi tiến độ học tập dễ dàng.',

  keywords: [
    // Brand
    'Bé Hay Học',
    'behayhoc',
    // Toán học
    'học toán lớp 1',
    'học toán lớp 2',
    'toán tư duy cho trẻ em',
    'trò chơi toán học',
    'phép cộng cho bé',
    'phép trừ cho bé',
    'bảng cửu chương',
    'game học toán cho bé',
    'trò chơi giáo dục cho bé',
    'game đếm số cho bé',
    // Tiếng Việt
    'học chữ cái tiếng Việt',
    'tập đánh vần cho bé',
    'học đọc cho bé',
    'học viết chữ cho bé',
    'tiếng Việt lớp 1',
    // Tiếng Anh
    'học tiếng Anh cho bé',
    'từ vựng tiếng Anh cho trẻ em',
    'học tiếng Anh lớp 1',
    'trò chơi tiếng Anh cho bé',
    'học phát âm tiếng Anh cho trẻ em',
    // Tư duy
    'trò chơi trí tuệ cho trẻ em',
    'trò chơi tư duy logic',
    'câu đố cho trẻ em',
    'bài tập IQ cho bé',
    'phát triển tư duy cho trẻ em',
    // Phụ huynh tìm
    'ứng dụng học tập cho trẻ em',
    'website học tập cho trẻ em',
    'học online miễn phí cho bé',
    'học tại nhà cho trẻ em',
    'chương trình học cho bé 5 tuổi',
    'chương trình học cho bé 6 tuổi',
    'chương trình học cho bé 7 tuổi',
  ],

  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  alternates: {
    canonical: '/',
  },

  // iOS: khi "Thêm vào Màn hình chính" sẽ mở toàn màn hình như app.
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'default',
  },

  icons: {
    icon: [
      { url: `/favicon.ico?v=${ICON_VER}` },
      { url: `/icon.ico?v=${ICON_VER}`, sizes: '100x100', type: 'image/x-icon' },
      { url: `/icon-16x16.png?v=${ICON_VER}`, sizes: '16x16', type: 'image/png' },
      { url: `/icon-32x32.png?v=${ICON_VER}`, sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      {
        url: `/apple-touch-icon.png?v=${ICON_VER}`,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    shortcut: [`/favicon.ico?v=${ICON_VER}`],
  },

  openGraph: {
    title:
      'Bé Hay Học - Nền tảng học tập & trò chơi giáo dục cho bé 3-10 tuổi',
    description:
      'Giúp bé học chữ, toán, tiếng Anh và tư duy qua trò chơi giáo dục ngắn, vui, trực quan; phụ huynh dễ dàng theo dõi tiến độ học tập mỗi ngày.',
    url: SITE_URL,
    siteName: 'Bé Hay Học',
    locale: 'vi_VN',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Bé Hay Học - Nền tảng học tập và trò chơi giáo dục cho bé 3-10 tuổi',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'Bé Hay Học - Nền tảng học tập & trò chơi giáo dục cho bé 3-10 tuổi',
    description:
      'Trò chơi giáo dục, bài học ngắn và báo cáo tiến độ rõ ràng giúp bé học vui mỗi ngày.',
    images: [DEFAULT_OG_IMAGE],
  },

  category: 'education',
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const caiDat = await layCaiDat();
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: 'Bé Hay Học',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(DEFAULT_LOGO),
      width: 1000,
      height: 250,
    },
    description: 'Nền tảng học tập và trò chơi giáo dục cho trẻ em 3-10 tuổi tại Việt Nam',
    inLanguage: 'vi-VN',
    areaServed: { '@type': 'Country', name: 'Vietnam' },
    sameAs: [
      'https://www.facebook.com/profile.php?id=61593302216660',
      'https://www.youtube.com/@behayhoc',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'behayhoc@gmail.com',
      availableLanguage: 'Vietnamese',
    },
  };

  return (
    <html lang="vi" className={`${nunito.variable} ${baloo2.variable} ${quicksand.variable} ${andika.variable}`}>
      <head>
        {/* <head> CHỈ để thẻ AdSense: adsbygoogle.js tự chèn thêm <script show_ads_impl…> lên đầu <head>, nhiều khi trước khi
            React hydrate xong → React so nhầm thẻ đó với script của mình trong <head> và báo "A tree hydrated but some
            attributes … didn't match". Script cài app và JSON-LD vì vậy đặt ở đầu <body> (Next vẫn tự đưa beforeInteractive lên chạy sớm;
            Google đọc JSON-LD ở đâu cũng được).
            AdSense: thẻ <script> thật trong <head> như Google hướng dẫn. next/script afterInteractive chỉ chèn thẻ
            bằng JS sau khi tải trang → HTML gốc không có, bot xác minh AdSense báo "Không thể xác minh trang web". */}
        {/* Bật / tắt ở /admin/cai-dat (cài đặt "Quảng cáo AdSense") */}
        {caiDat.quangCao && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7120599053969205"
            crossOrigin="anonymous"
          />
        )}
      </head>
      {/* Nền sáng thay cho teal: bản thiết kế mới là nền trắng, và nền teal chính
          là thứ lộ ra thành "vệt xanh" mỗi khi một trang con không phủ kín chiều cao. */}
      <body className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 antialiased">
        {/* Bắt sớm sự kiện cài app của Chrome/Android: nó thường bắn TRƯỚC khi React chạy xong,
            nếu chỉ nghe trong PWARegister thì hay bị lỡ → nút "Cài App" không cài thẳng được.
            Dùng next/script beforeInteractive: thẻ <script> thường trong component làm React báo lỗi
            "Encountered a script tag" (React không chạy script khi render ở trình duyệt). */}
        <Script
          id="bhh-bat-cai-app"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__bhhInstall=e;window.dispatchEvent(new Event('bhh:install-ready'))});window.addEventListener('appinstalled',function(){window.__bhhInstall=null})",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <CaiDatProvider value={caiDat}>
          <SiteShell>{children}</SiteShell>
        </CaiDatProvider>
        <PWARegister />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0SJ6BCCVGN"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0SJ6BCCVGN');
          `}
        </Script>
      </body>
    </html>
  );
}
