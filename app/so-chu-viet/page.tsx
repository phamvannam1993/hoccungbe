import type { Metadata } from 'next';
import SoChuVietClient from './SoChuVietClient';

export const metadata: Metadata = {
  title: 'So chữ viết với ô li',
  description: 'Bố mẹ chụp vở của con, khớp lưới ô li và mốc chiều cao chữ theo mẫu chữ tiểu học để thấy chữ nào cao thấp chưa đúng.',
  alternates: { canonical: '/so-chu-viet' },
};

export default function Page() {
  return <SoChuVietClient />;
}
