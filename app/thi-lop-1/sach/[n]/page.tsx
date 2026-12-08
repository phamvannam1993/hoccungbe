// /thi-lop-1/sach/[n]: đề sách cuối kì 1 số n — chỉ admin (nội dung tải sau khi kiểm quyền, xem LamDeSach).
// Không có danh sách tĩnh, không vào sitemap, chặn Google lập chỉ mục.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LamDeSach from '../LamDeSach';

export const metadata: Metadata = { title: 'Đề thi lớp 1', robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const n = Number((await params).n);
  if (!Number.isInteger(n) || n < 1 || n > 20) notFound();
  return (
    <div className="kid-bg min-h-screen pb-32">
      <LamDeSach n={n} />
    </div>
  );
}
