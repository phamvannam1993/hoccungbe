'use client';
// Bản in dựng ngoài màn hình rồi mở hộp in — dùng chung cho nút In một đề (InDeAdmin) và In cả bộ đề sách (InBoDeSach).
// Mỗi tờ vừa một trang A4 như bản in gói đề; đáp án (nếu có) xếp sau tất cả các tờ đề. Đóng hộp in thì gọi xong() để gỡ.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import PhieuThi from './PhieuThi';
import type { Phieu } from './kieu';

export default function BanInPhieu({ ds, kemDapAn, bia, xong }: { ds: Phieu[]; kemDapAn: boolean; bia?: React.ReactNode; xong: () => void }) {
  const goc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.addEventListener('afterprint', xong);
    const t = setTimeout(() => {
      // Mỗi tờ vừa một trang A4 (cao 297 − 24mm lề, chừa chút sai số khi in): đo tờ đã dựng ngoài màn hình, dài quá thì thu nhỏ lại
      const mm = 96 / 25.4;
      goc.current?.querySelectorAll<HTMLElement>('.in-to > div').forEach((el) => {
        el.style.zoom = '';
        const cao = el.getBoundingClientRect().height;
        if (cao > 258 * mm) el.style.zoom = String(Math.max(0.55, (258 * mm) / cao));
      });
      window.print();
    }, 400 + 30 * ds.length);
    return () => {
      clearTimeout(t);
      window.removeEventListener('afterprint', xong);
    };
  }, [ds, kemDapAn, xong]);

  return createPortal(
    <div id="in-de-admin" ref={goc}>
      <style>{`
        #in-de-admin { position: fixed; left: -10000px; top: 0; width: 180mm; visibility: hidden; background: #fff; }
        #in-de-admin .no-print { display: none !important; }
        #in-de-admin .in-to > div { width: 100% !important; max-width: 100% !important; box-sizing: border-box;
          font-size: 12.5px !important; padding: 0 !important; box-shadow: none !important; border-radius: 0 !important; }
        #in-de-admin .in-to img { max-height: 5.5rem !important; }
        @media print {
          @page { size: A4; margin: 12mm 15mm; }
          html, body { min-width: 0 !important; overflow: visible !important; background: #fff !important; }
          body > *:not(#in-de-admin) { display: none !important; }
          #in-de-admin { position: static; visibility: visible; margin: 0 auto; }
          #in-de-admin .in-to + .in-to { break-before: page; }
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
