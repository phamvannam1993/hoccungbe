import type { Metadata } from 'next';
import { KidCrumb, KidShell } from '../components/seo/kid';
import { SITE_NAME, SITE_URL, canonical } from '../lib/seo';
import VuonMamClient from './VuonMamClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

const title = 'Vườn Mầm: bé mẫu giáo 3–6 tuổi học qua nghe, chạm và tô';
const description =
  'Khu học cho bé lớp Mầm, Chồi, Lá: câu hỏi được đọc to, bé chạm hình, đếm vào giỏ, tô nét và chữ cái. Mỗi ngày 3 trò ngắn, có sổ sticker và góc bố mẹ.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: canonical('/vuon-mam') },
  openGraph: {
    title: `${title} | ${SITE_NAME}`, description, url: canonical('/vuon-mam'),
    type: 'website', siteName: SITE_NAME, locale: 'vi_VN',
    images: [{ url: `${SITE_URL}/og-home.jpg`, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/og-home.jpg`] },
};

export default function Page() {
  return (
    <KidShell max="5xl">
      <KidCrumb items={[{ label: 'Trang chủ', href: '/' }, { label: 'Mẫu giáo', href: '/lop/mau-giao' }, { label: 'Vườn Mầm' }]} />
      <h1 className="kid-display mb-4 text-3xl font-black text-slate-900 sm:text-4xl">Vườn Mầm</h1>
      <VuonMamClient />
      <GioiThieuTrang trang="vuon-mam" className="px-0" />
    </KidShell>
  );
}
