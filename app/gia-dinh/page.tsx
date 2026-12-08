import type { Metadata } from 'next';
import GiaDinhClient from './GiaDinhClient';

export const metadata: Metadata = {
  title: 'Gia đình',
  description: 'Khu bố mẹ: giờ học, giờ ngủ, báo cáo tối, giao bài, quà thật và dữ liệu của con.',
  alternates: { canonical: '/gia-dinh' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <GiaDinhClient />;
}
