'use client';
// Nút In cho tài khoản admin trên trang làm từng đề /thi-lop-1…5/{slug}: in riêng tờ đề này, cỡ y như bản xem trên màn
// (xem BanInPhieu), có thể kèm trang đáp án. Khách thường không thấy nút — muốn in thì mua gói (PackUpsell bên dưới).
// Nhận biết admin bằng token đăng nhập trang quản trị (bhh_admin_token, chỉ lưu khi role = admin) còn hạn.
// Trang đã được máy chủ kiểm quyền admin (đề sách /thi-lop-1/sach/n) thì truyền daKiemAdmin để luôn hiện nút.
import { useCallback, useEffect, useMemo, useState } from 'react';
import BanInPhieu from './BanInPhieu';
import type { Phieu } from './kieu';

export function laAdmin(): boolean {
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
  const xong = useCallback(() => setKemDapAn(null), []);
  const ds = useMemo(() => [phieu], [phieu]);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage chỉ đọc được ở trình duyệt
  useEffect(() => setAdmin(daKiemAdmin || laAdmin()), [daKiemAdmin]);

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
      {kemDapAn !== null ? <BanInPhieu ds={ds} kemDapAn={kemDapAn} xong={xong} /> : null}
    </>
  );
}
