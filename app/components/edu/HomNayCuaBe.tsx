'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { gradeHref, type Grade } from '../../lib/catalog';
import { childHistory, createChild, getCurrentChildId, listChildren, setCurrentChildId, type Child } from '../../lib/childData';
import { baiCuaTuan, baiTheoLop, tuanHoc } from '../../lib/giaDinh';
import { setLopCuaBe, useLopCuaBe } from '../../lib/lopCuaBe';

// "Hôm nay của bé" trên trang chủ.
// - Chưa có bé: VÀO HỌC TRONG 30 GIÂY — dùng lớp đã chọn ở ô chọn lớp phía trên, một nút "Học ngay" tạo hồ sơ
//   tạm tên "Bé" rồi mở thẳng bài Toán đúng tuần trên lớp. Trước đây phải điền hồ sơ trước: 74% tài khoản dừng ở bước đó (dữ liệu 02/12/2026).
// - Bé tên tạm đã học ≥ 2 bài: mời đặt tên để lưu tiến độ cho đúng bé.
// - Đã có bé: khối Hôm nay nằm ở HomNayDauTrang (ngay dưới banner).
// Máy chủ luôn vẽ bản "chưa có bé" để không lệch hydrate.

const TEN_TAM = 'Bé';

export default function HomNayCuaBe() {
  const router = useRouter();
  const [lop] = useLopCuaBe(); // lớp chọn ở ô "Bé đang học lớp mấy?" ngay phía trên
  const [child, setChild] = useState<Child | null>(null);
  const [daHoc, setDaHoc] = useState(0);
  const [dangMo, setDangMo] = useState<Grade | null>(null);
  const [loi, setLoi] = useState('');
  const [daDoc, setDaDoc] = useState(false); // đọc xong danh sách bé — trước đó khoá nút để không tạo bé trùng

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const kids = await listChildren();
        // Máy chưa nhớ bé nào (đăng nhập máy mới…) mà tài khoản đã có bé → chọn bé đầu, không tạo bé trùng.
        let id = getCurrentChildId();
        if (!kids.some((k) => k.id === id) && kids[0]) {
          id = kids[0].id;
          setCurrentChildId(id);
        }
        const c = kids.find((k) => k.id === id) ?? null;
        if (!alive || !c) return;
        setChild(c);
        const ls = c.fullName === TEN_TAM ? await childHistory(id, 5).catch(() => []) : [];
        if (!alive) return;
        setDaHoc(ls.length);
      } catch {
        /* khối phụ — lỗi thì giữ bản mời học */
      } finally {
        if (alive) setDaDoc(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const vaoHoc = async (lop: Grade) => {
    setDangMo(lop);
    setLoi('');
    try {
      const be = await createChild({ fullName: TEN_TAM, currentLevel: String(lop) });
      setCurrentChildId(be.id);
      setLopCuaBe(lop);
      const { toan, tv } = await baiTheoLop(String(lop));
      const bai = baiCuaTuan(toan, tuanHoc()) ?? baiCuaTuan(tv, tuanHoc());
      router.push(bai?.href ?? gradeHref(lop));
    } catch (e) {
      setLoi(e instanceof Error ? e.message : 'Chưa mở được bài, thử lại nhé');
      setDangMo(null);
    }
  };

  if (!child) {
    const coLop = lop != null && lop >= 1;
    return (
      <section aria-labelledby="vao-hoc-nhanh" className="flex flex-col gap-3 rounded-[28px] border-2 border-orange-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-50 text-2xl" aria-hidden>
          ☀️
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="vao-hoc-nhanh" className="kid-display text-lg font-black text-slate-900 sm:text-xl">
            {coLop ? `Học ngay bài tuần này · Lớp ${lop}` : 'Học ngay, không cần điền hồ sơ'}
          </h2>
          <p className="text-sm text-slate-600">
            {coLop ? 'Mở thẳng bài đúng tuần trên lớp, khoảng 5 phút. Hồ sơ bé điền sau cũng được.' : lop === 0 ? 'Mẫu giáo: chơi mà học với chữ cái, đếm số.' : 'Chọn lớp của bé ở ô phía trên rồi bấm Học ngay.'}
          </p>
          {loi && (
            <p role="alert" className="mt-1 text-sm font-bold text-rose-700">
              {loi}
            </p>
          )}
        </div>
        {coLop ? (
          <button
            type="button"
            disabled={dangMo !== null || !daDoc}
            onClick={() => void vaoHoc(lop)}
            className="kid-display min-h-12 shrink-0 rounded-full bg-orange-500 px-6 text-base font-black text-white shadow-[0_3px_0_#c2410c] hover:bg-orange-600 disabled:opacity-60"
          >
            {dangMo !== null ? 'Đang mở…' : 'Học ngay →'}
          </button>
        ) : lop === 0 ? (
          <Link href={gradeHref(0)} className="kid-display shrink-0 rounded-full bg-orange-500 px-6 py-3 text-base font-black text-white shadow-[0_3px_0_#c2410c]">
            Vào học →
          </Link>
        ) : (
          <a href="#chon-lop" className="kid-display shrink-0 rounded-full bg-slate-100 px-5 py-3 text-sm font-black text-slate-700">
            ↑ Chọn lớp
          </a>
        )}
      </section>
    );
  }

  // Đã có bé: khối "Hôm nay" đầy đủ nằm ngay dưới banner (HomNayDauTrang) — ở đây chỉ còn lời mời đặt tên cho bé tên tạm.
  if (child.fullName === TEN_TAM && daHoc >= 2)
    return (
      <Link href="/ho-so-be" className="flex items-center justify-between gap-3 rounded-2xl bg-violet-50 px-4 py-3 text-sm font-bold text-violet-800">
        <span>Con đã học {daHoc} bài rồi! Đặt tên cho bé để lưu tiến độ và nhận báo cáo.</span>
        <span aria-hidden>→</span>
      </Link>
    );
  return null;
}
