import Link from 'next/link';
import { NHOM_DE, THI_LOP_1, TO_THEO_GOI } from './de';
import { taoBo } from './boDe';
import DanhSachDe from './DanhSachDe';
import DanhSachDeSach from './sach/DanhSachDeSach';

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://behayhoc.com';

/** Thứ tự bộ đề trên trang (đề cuối kì lên đầu) và tên tab ngắn. */
const THU_TU = ['toan-hoc-ki-1', 'toan-on-tap', 'toan-giua-ki-1', 'tieng-viet-cuoi-ki-1', 'tieng-viet-luyen-cuoi-ki-1', 'tieng-viet-hk1', 'tieng-viet', 'tieng-anh-cuoi-hk1', 'tieng-anh-giua-hk1', 'tieng-anh-cuoi-hk2', 'tieng-anh-giua-hk2'];
const TEN_TAB: Record<string, string> = {
  'toan-hoc-ki-1': 'Cuối học kì 1',
  'toan-on-tap': 'Ôn tập học kì 1',
  'toan-giua-ki-1': 'Giữa kì 1',
  'tieng-viet-cuoi-ki-1': 'Cuối kì 1',
  'tieng-viet-luyen-cuoi-ki-1': 'Luyện cuối kì 1',
  'tieng-viet-hk1': 'Học kì 1',
  'tieng-viet': 'Chính tả, ôn giữa kì',
};

/** Khu thi riêng cho lớp 1: đề Toán giữa kì 1, phiếu ôn tập học kì 1 và bài Tiếng Việt — chấm điểm ngay trên trang. */
export default function ThiLop1Page() {
  const soToan = THI_LOP_1.filter((e) => e.mon === 'toan').length;
  const soTV = THI_LOP_1.filter((e) => e.mon === 'tieng-viet').length;
  const bo = taoBo(NHOM_DE, TO_THEO_GOI, { thuTu: THU_TU, tenTab: TEN_TAB });
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Thi thử lớp 1 – Toán và Tiếng Việt',
    numberOfItems: THI_LOP_1.length,
    itemListElement: THI_LOP_1.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.title, url: `${SITE}/thi-lop-1/${e.slug}` })),
  };

  return (
    <div className="kid-bg relative min-h-screen overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <div className="relative mx-auto max-w-4xl px-4 pb-2 pt-4 sm:px-6">
        <nav className="flex items-center gap-1.5 text-sm font-bold">
          <Link href="/" className="text-pink-600 hover:text-pink-700">🏠 Trang chủ</Link>
          <span className="text-purple-400">›</span>
          <Link href="/lop-1" className="text-pink-600 hover:text-pink-700">Lớp 1</Link>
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
              Thi thử lớp 1 – Toán và Tiếng Việt
            </h1>
          </div>
          <p className="mt-2 text-sm font-medium leading-6 text-purple-700/90">
            <strong>{soToan} đề Toán</strong> và <strong>{soTV} đề Tiếng Việt</strong> trình bày như tờ đề giấy. Bé làm thẳng trên tờ đề, nộp bài là có điểm và đáp án từng ô.
          </p>
        </div>

        <Link
          href="/thi-lop-1/on-thi-14-ngay"
          className="mb-4 flex items-center gap-3 rounded-[24px] bg-gradient-to-r from-rose-400 to-pink-500 p-4 text-white shadow-md transition hover:-translate-y-0.5"
        >
          <span className="text-3xl" aria-hidden>🗓️</span>
          <span className="min-w-0 flex-1">
            <span className="kid-display block text-lg font-black leading-tight">Lộ trình ôn thi cuối kì 1 – 14 ngày</span>
            <span className="text-sm font-semibold text-white/90">Mỗi ngày 15 phút: 3 câu Toán, đọc hiểu, làm lại câu sai; 3 ngày cuối làm đề trọn vẹn.</span>
          </span>
          <span className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-black text-pink-600">Bắt đầu →</span>
        </Link>

        <DanhSachDeSach />

        {THI_LOP_1.some((e) => e.mon === 'tieng-anh') ? (
          <p className="mb-3 text-sm font-semibold text-purple-700">
            🌍 Có thêm <strong>{THI_LOP_1.filter((e) => e.mon === 'tieng-anh').length} đề Tiếng Anh lớp 1</strong> theo sách Global Success — đủ nghe, đọc, viết, nói; bài nghe bấm phát ngay trên đề.
          </p>
        ) : null}
        <DanhSachDe bo={bo} />

        <p className="py-8 text-center text-sm font-semibold text-purple-600">
          Muốn thêm đề có chấm điểm cho các lớp khác? Xem <Link href="/de-thi" className="underline">kho đề thi</Link>.
        </p>
      </div>
    </div>
  );
}
