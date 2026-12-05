import type { Metadata } from 'next';
import PhieuInClient from './PhieuInClient';

export const metadata: Metadata = {
  title: 'Phiếu in Vườn Mầm theo chủ đề',
  description: 'Hai trang A4 theo chủ đề bé đang học ở trường mầm non: đếm và khoanh số, nối hình giống nhau, tô màu, tìm hình khác loại.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PhieuInClient />;
}
