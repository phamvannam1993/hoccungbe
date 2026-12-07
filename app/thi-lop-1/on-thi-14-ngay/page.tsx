import type { Metadata } from 'next';
import Link from 'next/link';
import { deTheoSlug } from '../de';
import { catPhieu, type Phieu } from '../kieu';
import LoTrinhClient from './LoTrinhClient';
import { CAU_TOAN, CAU_TV, NGAY_LUYEN, SO_NGAY, type NgayDe } from './loTrinh';

export const metadata: Metadata = {
  title: 'Lộ trình ôn thi cuối kì 1 lớp 1 – 14 ngày, mỗi ngày 15 phút',
  description: 'Ôn thi cuối học kì 1 lớp 1 trong 14 ngày: mỗi ngày 3 câu Toán, một bài đọc hiểu Tiếng Việt và làm lại câu sai; 3 ngày cuối làm đề trọn vẹn có chấm điểm.',
  alternates: { canonical: '/thi-lop-1/on-thi-14-ngay' },
};

const lay = (slug: string): Phieu => {
  const p = deTheoSlug(slug);
  if (!p) throw new Error(`Thiếu đề ${slug}`);
  return p;
};

/** Bài của 14 ngày dựng sẵn ở máy chủ (tờ con của đề có sẵn) — trình duyệt chỉ vẽ và chấm. */
function dungNgay(): NgayDe[] {
  return Array.from({ length: SO_NGAY }, (_, i) => {
    const n = i + 1;
    if (n <= NGAY_LUYEN)
      return {
        ngay: n,
        toan: catPhieu(lay(`toan-hoc-ki-1-de-${n}`), CAU_TOAN[i], [`ÔN THI CUỐI KÌ 1 – NGÀY ${n}`, 'MÔN: TOÁN – 3 câu', '']),
        tv: catPhieu(lay(`tieng-viet-cuoi-ki-1-de-${n}`), CAU_TV, [`ÔN THI CUỐI KÌ 1 – NGÀY ${n}`, 'TIẾNG VIỆT – Đọc hiểu', '']),
      };
    // 3 ngày cuối: Toán – Tiếng Việt – Toán, đề chưa dùng ở các ngày luyện
    const mon = n === NGAY_LUYEN + 2 ? 'tieng-viet' : 'toan';
    const de = lay(mon === 'toan' ? `toan-hoc-ki-1-de-${n}` : `tieng-viet-cuoi-ki-1-de-${n}`);
    return { ngay: n, de, mon };
  });
}

export default function Page() {
  const ngay = dungNgay();
  return (
    <div className="kid-bg relative min-h-screen">
      <div className="mx-auto max-w-4xl px-4 pb-2 pt-4 sm:px-6">
        <nav className="flex items-center gap-1.5 text-sm font-bold">
          <Link href="/" className="text-pink-600 hover:text-pink-700">🏠 Trang chủ</Link>
          <span className="text-purple-400">›</span>
          <Link href="/thi-lop-1" className="text-pink-600 hover:text-pink-700">Thi thử lớp 1</Link>
          <span className="text-purple-400">›</span>
          <span className="text-purple-700">Ôn thi 14 ngày</span>
        </nav>
      </div>
      <LoTrinhClient ngay={ngay} />
    </div>
  );
}
