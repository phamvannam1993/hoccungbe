'use client';
// Nút In cho tài khoản admin trên trang làm từng đề /thi-lop-1…5/{slug}: in riêng tờ đề này (một trang A4, giống bản in
// của gói đề), có thể kèm trang đáp án. Khách thường không thấy nút — muốn in thì mua gói (PackUpsell bên dưới).
// Nhận biết admin bằng token đăng nhập trang quản trị (bhh_admin_token, chỉ lưu khi role = admin) còn hạn.
// Trang đã được máy chủ kiểm quyền admin (đề sách /thi-lop-1/sach/n) thì truyền daKiemAdmin để luôn hiện nút.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PhieuThi from './PhieuThi';
import type { Phieu } from './kieu';

function laAdmin(): boolean {
  const token = localStorage.getItem('bhh_admin_token');
  if (!token) return false;
  try {
    const p = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (p.role && p.role !== 'admin') return false;
    return !p.exp || p.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export default function InDeAdmin({ phieu, daKiemAdmin = false }: { phieu: Phieu; daKiemAdmin?: boolean }) {
  const [admin, setAdmin] = useState(daKiemAdmin);
  const [kemDapAn, setKemDapAn] = useState<boolean | null>(null); // null = không in
  const goc = useRef<HTMLDivElement>(null);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage chỉ đọc được ở trình duyệt
  useEffect(() => setAdmin(daKiemAdmin || laAdmin()), [daKiemAdmin]);

  // Dựng xong bản in rồi mới mở hộp in; đóng hộp in thì gỡ bản in đi
  useEffect(() => {
    if (kemDapAn === null) return;
    const xong = () => setKemDapAn(null);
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
    }, 400);
    return () => {
      clearTimeout(t);
      window.removeEventListener('afterprint', xong);
    };
  }, [kemDapAn]);

  if (!admin) return null;

  return (
    <>
      <div className="mx-auto mt-3 flex w-full max-w-3xl flex-wrap items-center gap-2 px-4 print:hidden">
        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">Admin</span>
        <button
          type="button"
          onClick={() => setKemDapAn(false)}
          className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-violet-700"
        >
          🖨️ In đề này
        </button>
        <button
          type="button"
          onClick={() => setKemDapAn(true)}
          className="rounded-xl border border-violet-300 bg-white px-4 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50"
        >
          In kèm đáp án
        </button>
      </div>

      {kemDapAn !== null
        ? createPortal(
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
              <section className="in-to" data-kieu={phieu.kieu}>
                <PhieuThi phieu={phieu} mode="in" />
              </section>
              {kemDapAn ? (
                <section className="in-to" data-kieu={phieu.kieu}>
                  <PhieuThi phieu={phieu} mode="dap-an" />
                </section>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
