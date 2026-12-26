import type { Metadata } from 'next';
import TapTrungClient from './TapTrungClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

export const metadata: Metadata = {
  title: 'Phiên tập trung 10 phút cho bé',
  description: 'Ba trò luyện chú ý ngắn — bảng số, nghe lệnh, tìm hình khác — và theo dõi bé tập trung được bao lâu.',
  alternates: { canonical: '/tap-trung' },
};

export default function Page() {
  return (
    <>
      <TapTrungClient />
      <GioiThieuTrang trang="tap-trung" />
    </>
  );
}
