import type { Metadata } from 'next';
import OnThiClient from './OnThiClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

export const metadata: Metadata = {
  title: 'Ôn thi theo vòng — Toán qua mạng, Trạng Nguyên, IOE',
  description: 'Bé ôn thi đúng dạng câu của các sân chơi Toán, Tiếng Việt, Tiếng Anh, khó dần từng vòng, có tính giờ.',
  alternates: { canonical: '/on-thi' },
};

export default function Page() {
  return (
    <>
      <OnThiClient />
      <GioiThieuTrang trang="on-thi" />
    </>
  );
}
