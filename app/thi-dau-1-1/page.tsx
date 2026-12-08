import type { Metadata } from 'next';
import DauTruongClient from './DauTruongClient';
import { tachSlug } from '../components/thi-dau/chonKhoa';

export const metadata: Metadata = {
  title: 'Đấu trường — đua 1 đấu 1 với bạn cùng lớp',
  description: 'Đấu trường Bé Hay Học: đua xe trả lời câu hỏi Toán, Tiếng Việt, Tiếng Anh lớp 1–5 với bạn cùng lớp. Trả lời đúng là xe chạy lên, đúng liền nhiều câu nổ combo.',
  alternates: { canonical: '/thi-dau-1-1' },
};

type Props = { searchParams: Promise<{ khoa?: string }> };

export default async function Page({ searchParams }: Props) {
  const { khoa } = await searchParams;
  const { mon, lop } = tachSlug(khoa);
  return <DauTruongClient monDau={mon} lopDau={lop} />;
}
