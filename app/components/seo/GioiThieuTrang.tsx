// Phần giới thiệu viết sẵn (render ở server) cho các trang trò chơi / công cụ chạy bằng JavaScript:
// bố mẹ đọc được cách dùng, Google đọc được trang này dạy gì — thay vì chỉ thấy một khung trống trước khi game tải.
import { GIOI_THIEU, type GioiThieu } from '../../lib/gioiThieuTrang';

export default function GioiThieuTrang({ trang, className = '' }: { trang: keyof typeof GIOI_THIEU; className?: string }) {
  const g: GioiThieu = GIOI_THIEU[trang];
  return (
    <section className={`mx-auto w-full max-w-3xl px-4 py-8 text-slate-700 ${className}`} aria-labelledby={`gt-${trang}`}>
      <h2 id={`gt-${trang}`} className="text-xl font-black text-slate-900">
        {g.tieuDe}
      </h2>
      {g.moDau.map((p, i) => (
        <p key={i} className="mt-3 leading-7">
          {p}
        </p>
      ))}
      <h3 className="mt-6 text-lg font-bold text-slate-900">Cách chơi</h3>
      <ol className="mt-2 list-decimal space-y-1.5 pl-6 leading-7">
        {g.cachChoi.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ol>
      <h3 className="mt-6 text-lg font-bold text-slate-900">Bé học được gì</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-6 leading-7">
        {g.beHoc.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
      <h3 className="mt-6 text-lg font-bold text-slate-900">Gợi ý cho bố mẹ</h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-6 leading-7">
        {g.goiY.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </section>
  );
}
