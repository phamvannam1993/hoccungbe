import type { Metadata } from 'next';
import ChamDocClient from './ChamDocClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

export const metadata: Metadata = {
  title: 'Chấm đọc tiếng Việt',
  description: 'Bé đọc to bài tập đọc, Hổ Con nghe và tô màu từng tiếng đọc rõ, chỉ ra tiếng cần đọc lại.',
  alternates: { canonical: '/cham-doc' },
};

export default function Page() {
  return (
    <>
      <ChamDocClient />
      <GioiThieuTrang trang="cham-doc" />
    </>
  );
}
