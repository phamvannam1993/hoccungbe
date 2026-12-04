'use client';

import { isImageUrl, useVocabImages } from '../../components/edu/utils/vocabImages';
import { CAM_XUC, MAU, VAT } from '../../lib/vuonMam';
import { tenAmVan } from '../../lib/vuonMamKho';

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
    // Ô màu trắng: viền xám, nếu không sẽ lẫn vào nền thẻ.
    const trang = x === 'mau:trang';
    return <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} block rounded-full border-4 shadow-[0_3px_0_#0f172a1f] ${trang ? 'border-slate-300' : 'border-white'}`} style={{ background: m?.hex ?? '#cbd5e1' }} />;
  }
  if (x.startsWith('hinh:')) {
    const h = x.slice(5);
    return (
      <svg viewBox="0 0 100 100" className={className} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
        {h === 'tron' && <circle cx="50" cy="50" r="42" fill="#3b82f6" />}
        {h === 'vuong' && <rect x="10" y="10" width="80" height="80" rx="6" fill="#ef4444" />}
        {h === 'tam-giac' && <polygon points="50,8 94,90 6,90" fill="#22c55e" strokeLinejoin="round" />}
        {h === 'chu-nhat' && <rect x="4" y="24" width="92" height="52" rx="6" fill="#a855f7" />}
      </svg>
    );
  }
  if (x.startsWith('so:'))
    return (
      <span role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} grid place-items-center font-bold leading-none text-slate-800`} style={{ fontFamily: 'var(--font-chu-mau)', fontSize: 'clamp(2.5rem, 12vw, 4.5rem)' }}>
        {x.slice(3)}
      </span>
    );
  if (x.startsWith('co:')) {
    // Cùng một hình, cỡ khác nhau (bài To hay nhỏ): khung giữ nguyên, hình co theo phần trăm.
    const [, pt, id] = x.split(':');
    return (
      <span className={`${className} grid place-items-center`}>
        <span className="grid place-items-center" style={{ width: `${pt}%`, height: `${pt}%` }}>
          <HinhVM x={id} className="h-full w-full" alt={alt} />
        </span>
      </span>
    );
  }
  if (x.startsWith('kho:')) {
    const url = kho[x.slice(4)];
    if (isImageUrl(url))
      // eslint-disable-next-line @next/next/no-img-element -- ảnh kho admin (S3)
      return <img src={url} alt={alt} className={`${className} rounded-2xl object-contain`} draggable={false} loading="lazy" />;
    return <span className={`${className} grid place-items-center text-center text-sm font-black text-slate-600`}>{tenAmVan(x.slice(4))}</span>;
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

/** Chữ cái đứng riêng trong câu ("chữ ă", "Chữ a, ă, â", "Tô chữ o") vẽ bằng phông chữ mẫu Andika — 'a' một tầng như bé được dạy;
 *  phần còn lại giữ phông hiển thị của app (Baloo vẽ 'a' hai tầng — sai mẫu chữ). */
// Chỉ 29 chữ cái không dấu thanh — từ một chữ có dấu như "ở" (Con mèo ở đâu) giữ phông thường.
const CHU_LE = /(^|[\s"“(])([abcdđeghiklmnopqrstuvxyăâêôơư])(?=[\s,.!?:;)"”]|$)/giu;
export function CoChuMau({ text }: { text: string }) {
  const phan: (string | { chu: string })[] = [];
  let cuoi = 0;
  for (const m of text.normalize('NFC').matchAll(CHU_LE)) {
    const dau = (m.index ?? 0) + m[1].length;
    phan.push(text.normalize('NFC').slice(cuoi, dau), { chu: m[2] });
    cuoi = dau + m[2].length;
  }
  phan.push(text.normalize('NFC').slice(cuoi));
  // Một <span> bọc ngoài: đặt trong khung flex có gap (tiêu đề bài) thì vẫn là MỘT khối, không bị giãn giữa các mảnh.
  return (
    <span>
      {phan.map((p, k) =>
        typeof p === 'string' ? (
          p
        ) : (
          <span key={k} className="font-bold" style={{ fontFamily: 'var(--font-chu-mau)' }}>
            {p.chu}
          </span>
        ),
      )}
    </span>
  );
}
