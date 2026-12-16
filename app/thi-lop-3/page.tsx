import Link from 'next/link';
import { NHOM_DE, THI_LOP_3, TO_THEO_GOI_L3 } from './de';
import { taoBo } from '../thi-lop-1/boDe';
import DanhSachDe from '../thi-lop-1/DanhSachDe';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://behayhoc.com';

/** Khu thi riêng cho lớp 3: 5 đề Toán giữa kì 1 và 20 đề kiểm tra học kì 1 — chấm điểm ngay trên trang. */
export default function ThiLop3Page() {
  const soToan = THI_LOP_3.filter((e) => e.mon === 'toan').length;
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Thi thử lớp 3 – Toán',
    numberOfItems: THI_LOP_3.length,
    itemListElement: THI_LOP_3.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.title, url: `${SITE}/thi-lop-3/${e.slug}` })),
  };

  return (
    <div className="kid-bg relative min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <div className="relative mx-auto max-w-4xl px-4 pb-2 pt-4 sm:px-6">
        <nav className="flex items-center gap-1.5 text-sm font-bold">
          <Link href="/" className="text-pink-600 hover:text-pink-700">🏠 Trang chủ</Link>
          <span className="text-purple-400">›</span>
          <Link href="/lop-3" className="text-pink-600 hover:text-pink-700">Lớp 3</Link>
          <span className="text-purple-400">›</span>
          <span className="text-purple-700">Thi thử</span>
        </nav>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 py-4 sm:px-6">
        <div className="mb-4 rounded-[28px] border-4 border-pink-200 bg-white p-4 sm:p-6" style={{ boxShadow: '0 8px 30px rgba(255,107,157,0.20)' }}>
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl" aria-hidden>🏆</span>
            <h1
              className="text-xl font-black kid-display sm:text-3xl"
              style={{ background: 'linear-gradient(135deg, #FF6B9D, #A06CD5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Thi thử lớp 3 – Toán
            </h1>
          </div>
          <p className="mt-2 text-sm font-medium leading-6 text-purple-700/90">
            <strong>{soToan} đề Toán lớp 3</strong>: 5 đề kiểm tra giữa kì 1 (Kết nối tri thức) và 20 đề kiểm tra học kì 1 — trình bày như tờ đề giấy. Bé làm thẳng trên tờ đề, nộp bài là có điểm và đáp án từng ô.
          </p>
        </div>

        {THI_LOP_3.some((e) => e.mon === 'tieng-anh') ? (
          <p className="mb-3 text-sm font-semibold text-purple-700">
            🌍 Có thêm <strong>{THI_LOP_3.filter((e) => e.mon === 'tieng-anh').length} đề Tiếng Anh lớp 3</strong> theo sách Global Success — đủ nghe, đọc, viết, nói; bài nghe bấm phát ngay trên đề.
          </p>
        ) : null}
        <DanhSachDe bo={taoBo(NHOM_DE, TO_THEO_GOI_L3)} base="/thi-lop-3" spot="thi-lop-3-hub" />

        <p className="py-8 text-center text-sm font-semibold text-purple-600">
          Muốn thêm đề có chấm điểm cho các lớp khác? Xem <Link href="/de-thi" className="underline">kho đề thi</Link>.
        </p>
      </div>
    </div>
  );
}
