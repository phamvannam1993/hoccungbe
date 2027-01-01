'use client';
// Bản in dựng ngoài màn hình rồi mở hộp in — dùng chung cho nút In một đề (InDeAdmin) và In cả bộ đề sách (InBoDeSach).
// In GIỐNG BẢN XEM: tờ đề rộng đúng vùng in A4 (180mm ≈ 680px, bằng tờ đề trên màn 736px trừ lề 2×32px) nên chữ, tranh,
// khung giữ nguyên cỡ như trên màn — không ép chữ nhỏ / thu tranh / thu cả tờ cho vừa một trang (cách cũ làm bản in nhỏ hơn
// bản xem). Đề dài thì sang trang sau, không cắt ngang một bài. Mỗi đề bắt đầu trang mới; đáp án (nếu có) xếp sau cả bộ.
// Đóng hộp in thì gọi xong() để gỡ.
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import PhieuThi from './PhieuThi';
import type { Phieu } from './kieu';

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://behayhoc.com').replace(/\/$/, '');

/**
 * Chrome tự in tiêu đề + địa chỉ trang (vd "localhost:3001/thi-lop-1" khi in ở máy chạy thử) ở lề trên/dưới.
 * Khai báo hộp lề @page thì Chrome bỏ phần tự in đó → ghi địa chỉ behayhoc.com và số trang của mình.
 */
const chuoiCss = (s: string) => `"${s.replace(/["\\\n]/g, '')}"`;

export default function BanInPhieu({ ds, kemDapAn, bia, xong }: { ds: Phieu[]; kemDapAn: boolean; bia?: React.ReactNode; xong: () => void }) {
  useEffect(() => {
    window.addEventListener('afterprint', xong);
    // Chờ tranh (data: URI) giải mã xong rồi mới mở hộp in, kẻo bản in thiếu tranh
    const t = setTimeout(() => window.print(), 400 + 30 * ds.length);
    return () => {
      clearTimeout(t);
      window.removeEventListener('afterprint', xong);
    };
  }, [ds, kemDapAn, xong]);

  return createPortal(
    <div id="in-de-admin">
      <style>{`
        #in-de-admin { position: fixed; left: -10000px; top: 0; width: 180mm; visibility: hidden; background: #fff; }
        #in-de-admin .no-print { display: none !important; }
        #in-de-admin .in-to > div { width: 100% !important; max-width: 100% !important; box-sizing: border-box;
          padding: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
        @media print {
          @page { size: A4; margin: 12mm 15mm;
            @top-left { content: "Bé Hay Học"; font: 700 9px sans-serif; color: #ec4899; }
            @bottom-left { content: ${chuoiCss(SITE + (typeof window === 'undefined' ? '' : window.location.pathname))}; font: 9px sans-serif; color: #94a3b8; }
            @bottom-right { content: "Trang " counter(page); font: 9px sans-serif; color: #94a3b8; } }
          html, body { min-width: 0 !important; overflow: visible !important; background: #fff !important; }
          body > *:not(#in-de-admin) { display: none !important; }
          #in-de-admin { position: static; visibility: visible; margin: 0 auto; }
          #in-de-admin .in-to + .in-to { break-before: page; }
          #in-de-admin .in-to section, #in-de-admin .in-to img { break-inside: avoid; }
          #in-de-admin .in-to h2, #in-de-admin .in-to h3 { break-after: avoid; }
          #in-de-admin * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
      {bia ? <section className="in-to"><div>{bia}</div></section> : null}
      {ds.map((p, i) => (
        <section key={`de-${i}`} className="in-to" data-kieu={p.kieu}>
          <PhieuThi phieu={p} mode="in" />
        </section>
      ))}
      {kemDapAn && ds.length > 1 ? (
        <section className="in-to">
          <div style={{ paddingTop: '30mm', textAlign: 'center' }}>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: '#047857' }}>ĐÁP ÁN</h2>
          </div>
        </section>
      ) : null}
      {kemDapAn
        ? ds.map((p, i) => (
            <section key={`da-${i}`} className="in-to" data-kieu={p.kieu}>
              <PhieuThi phieu={p} mode="dap-an" />
            </section>
          ))
        : null}
    </div>,
    document.body,
  );
}
