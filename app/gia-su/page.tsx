import type { Metadata } from 'next';
import GiaSuClient from './GiaSuClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

export const metadata: Metadata = {
  title: 'Gia sư Hổ Con — gợi ý từng bước',
  description: 'Bé làm toán, sai thì Hổ Con gợi ý từng bước theo cột đặt tính, không nói đáp án.',
  alternates: { canonical: '/gia-su' },
};

export default function Page() {
  return (
    <>
      <GiaSuClient />
      <GioiThieuTrang trang="gia-su" />
    </>
  );
}
