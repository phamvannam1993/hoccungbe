import type { Metadata } from 'next';
import XepHangClient from './XepHangClient';
import { tachSlug } from '../components/thi-dau/chonKhoa';

export const metadata: Metadata = {
  title: 'Bảng xếp hạng các khoá học',
  description: 'Bảng xếp hạng tuần, tháng và mọi lúc của từng khoá Toán, Tiếng Việt, Tiếng Anh lớp 1–5 trên Bé Hay Học. Chỉ hiện biệt danh của bé.',
  alternates: { canonical: '/xep-hang' },
};

type Props = { searchParams: Promise<{ khoa?: string }> };

export default async function Page({ searchParams }: Props) {
  const { khoa } = await searchParams;
  const { mon, lop } = tachSlug(khoa);
  return <XepHangClient monDau={mon} lopDau={lop} />;
}
