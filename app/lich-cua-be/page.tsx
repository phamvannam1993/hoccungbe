import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL, canonical } from '../lib/seo';
import { KidShell } from '../components/seo/kid';
import { PageHeader, HocTiep } from '../components/khung';
import LichClient from './LichClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

const TITLE = 'Lịch của bé – học các ngày trong tuần lớp 1';
const DESCRIPTION =
  'Tờ lịch hôm nay, lịch một tuần từ thứ Hai đến Chủ nhật và 10 câu đố đọc to: hôm nay thứ mấy, ngày mai, hôm qua, còn mấy ngày đến Chủ nhật, đọc tờ lịch. Bố mẹ thêm ngày đặc biệt để bé đếm ngày.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: canonical('/lich-cua-be') },
  openGraph: { title: `${TITLE} | ${SITE_NAME}`, description: DESCRIPTION, url: canonical('/lich-cua-be'), type: 'website', siteName: SITE_NAME, locale: 'vi_VN', images: [{ url: `${SITE_URL}/og-home.jpg`, width: 1200, height: 630, alt: TITLE }] },
};

export default function Page() {
  return (
    <KidShell max="4xl">
      <PageHeader
        href="/lich-cua-be"
        crumbLabel="Lịch của bé"
        emoji="📅"
        eyebrow="Toán · Thời gian"
        title="Lịch của bé – các ngày trong tuần"
        description={<>Bài <strong>Các ngày trong tuần lễ</strong> của Toán lớp 1: đọc tờ lịch, biết hôm nay, ngày mai, hôm qua là thứ mấy và đếm ngày trên lịch tuần.</>}
      />
      <LichClient />
      <GioiThieuTrang trang="lich-cua-be" className="px-0" />
      <HocTiep
        href="/lich-cua-be"
        links={[
          { href: '/xem-dong-ho', label: 'Xem đồng hồ – kéo kim để học giờ', emoji: '🕐' },
          { href: '/tien-viet-nam', label: 'Tiền Việt Nam', emoji: '💵' },
          { href: '/thi-lop-1', label: 'Thi thử lớp 1', emoji: '🏆' },
        ]}
      />
    </KidShell>
  );
}
