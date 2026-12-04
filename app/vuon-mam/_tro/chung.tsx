'use client';

import { isImageUrl, useVocabImages } from '../../components/edu/utils/vocabImages';
import { CAM_XUC, MAU, VAT } from '../../lib/vuonMam';

// Mảnh giao diện dùng chung cho các dạng bài Vườn Mầm. Ô chạm ≥ 72px, không chữ phải đọc.

export function NutLoa({ onClick, nhan = 'Nghe lại' }: { onClick: () => void; nhan?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={nhan}
      className="grid h-[72px] w-[72px] flex-none place-items-center rounded-full text-3xl text-white shadow-[0_5px_0_#7c3aed40] active:translate-y-1"
      style={{ background: 'var(--brand-grad)' }}
    >
      <span aria-hidden>🔊</span>
    </button>
  );
}

/** Chấm tiến độ trong một bài: chấm dài là câu đang làm. */
export function ChamTienDo({ tong, hienTai }: { tong: number; hienTai: number }) {
  return (
    <div className="flex justify-center gap-2" aria-label={`Câu ${hienTai + 1} trên ${tong}`}>
      {Array.from({ length: tong }, (_, k) => (
        <span
          key={k}
          className={`h-3 rounded-full ${k === hienTai ? 'w-8' : 'w-3'}`}
          style={{ background: k < hienTai ? 'var(--hue-green)' : k === hienTai ? 'var(--brand-pink)' : 'var(--line)' }}
        />
      ))}
    </div>
  );
}

/** Hình của Vườn Mầm — chỉ dùng ẢNH SẴN CÓ của app (xem VAT trong app/lib/vuonMam.ts):
 *  "/…" ảnh tĩnh trong public · id của VAT / "cx:<id>" ảnh kho admin (GET /api/vocab-images; chưa tải được thì emoji dự phòng)
 *  · "mau:<id>" ô màu · "hinh:<id>" hình học vẽ SVG. */
export function HinhVM({ x, className = 'h-16 w-16', alt = '' }: { x: string; className?: string; alt?: string }) {
  const kho = useVocabImages();
  if (x.startsWith('/'))
    // eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh trong /public, như KidIcon
    return <img src={x} alt={alt} className={`${className} object-contain`} draggable={false} />;
  if (x.startsWith('mau:')) {
    const m = MAU[x.slice(4)];
    return <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} block rounded-full border-4 border-white shadow-[0_3px_0_#0f172a1f]`} style={{ background: m?.hex ?? '#cbd5e1' }} />;
  }
  if (x.startsWith('hinh:')) {
    const h = x.slice(5);
    return (
      <svg viewBox="0 0 100 100" className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
        {h === 'tron' && <circle cx="50" cy="50" r="42" fill="#3b82f6" />}
        {h === 'vuong' && <rect x="10" y="10" width="80" height="80" rx="6" fill="#ef4444" />}
        {h === 'tam-giac' && <polygon points="50,8 94,90 6,90" fill="#22c55e" strokeLinejoin="round" />}
      </svg>
    );
  }
  const v = x.startsWith('cx:') ? CAM_XUC[x.slice(3)] : VAT[x];
  const url = v ? kho[v.anh] : undefined;
  if (v && isImageUrl(url))
    // eslint-disable-next-line @next/next/no-img-element -- ảnh kho admin (S3), cùng cách hiển thị với từ vựng tiếng Anh
    return <img src={url} alt={alt} className={`${className} rounded-2xl object-contain`} draggable={false} loading="lazy" />;
  return (
    <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-items-center text-5xl leading-none`}>
      <span aria-hidden>{v?.emoji ?? x}</span>
    </span>
  );
}
