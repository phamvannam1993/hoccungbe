import type { Metadata } from 'next';
import SoChuVietClient from './SoChuVietClient';
import GioiThieuTrang from '../components/seo/GioiThieuTrang';

export const metadata: Metadata = {
  title: 'So chữ viết với ô li',
  description: 'Bố mẹ chụp vở của con, khớp lưới ô li và mốc chiều cao chữ theo mẫu chữ tiểu học để thấy chữ nào cao thấp chưa đúng.',
  alternates: { canonical: '/so-chu-viet' },
};

export default function Page() {
  return (
    <>
      <SoChuVietClient />
      <GioiThieuTrang trang="so-chu-viet" />
    </>
  );
}
