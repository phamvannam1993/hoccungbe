'use client';

// Khối Vườn Mầm ở trang chủ — hiện thay "Hôm nay của bé / 3 môn / Sắp thi" khi bé chọn Mẫu giáo (HomeTheoLop).
// Bấm Mầm / Chồi / Lá: ghi lớp đã chọn cho Vườn Mầm (như chọn ở màn chọn lớp) rồi mở /vuon-mam.

import Link from 'next/link';
import { getCurrentChildId } from '../../lib/childData';
import { GOC, LINH_VAT, LOP_MN, type LopMN } from '../../lib/vuonMam';
import { datLopChon } from '../../lib/vuonMamTienDo';
import { HinhVM } from '../../vuon-mam/_tro/chung';

const MAU_NEN: Record<string, string> = {
  pink: 'var(--hue-pink-soft)', purple: 'var(--hue-purple-soft)', sky: 'var(--hue-sky-soft)',
  orange: 'var(--hue-orange-soft)', amber: 'var(--hue-amber-soft)', green: 'var(--hue-green-soft)',
};

export default function VuonMamTrangChu() {
  const chon = (l: LopMN) => datLopChon(getCurrentChildId(), l);
  return (
    <section className="rounded-[28px] p-5 sm:p-7" style={{ background: 'linear-gradient(135deg,#eaf6ff 0%,#eefbf2 100%)' }} aria-labelledby="vuon-mam-h">
      {/* Điện thoại: hổ con + chữ thành hai cột, nút xuống dòng; màn rộng: một hàng. */}
      <div className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-3 sm:flex sm:gap-4">
        <HinhVM x={LINH_VAT} className="h-16 w-16 flex-none" />
        <div className="min-w-0 sm:flex-1">
          <h2 id="vuon-mam-h" className="kid-display text-2xl font-black text-slate-900 sm:text-3xl">Vườn Mầm cho bé 3–6 tuổi</h2>
          <p className="mt-1 max-w-2xl text-sm font-semibold leading-6 text-slate-600">
            Mỗi ngày 3 trò ngắn theo chủ đề tháng: nghe và chạm hình, đếm, lật thẻ, mê cung, tô màu, gõ trống theo đồng dao… Câu hỏi được đọc to — bé không cần biết chữ.
          </p>
        </div>
        <Link href="/vuon-mam" className="kid-display col-span-2 justify-self-start rounded-full px-5 py-2.5 text-base font-black text-white shadow-[0_4px_0_#7c3aed33] sm:shrink-0" style={{ background: 'var(--brand-grad)' }}>
          Vào Vườn Mầm →
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3" role="group" aria-label="Chọn lớp mẫu giáo">
        {LOP_MN.map((l) => (
          <Link key={l.ma} href="/vuon-mam" onClick={() => chon(l.ma)} className="flex min-h-[80px] items-center gap-3 rounded-3xl bg-white p-3 shadow-[0_3px_0_#e2e8f0] hover:-translate-y-0.5">
            <HinhVM x={l.anh} className="h-14 w-14 flex-none rounded-2xl" />
            <span>
              <span className="kid-display block text-xl font-black text-slate-800">{l.ten}</span>
              <span className="text-sm font-bold text-slate-500">{l.tuoi}</span>
            </span>
          </Link>
        ))}
      </div>

      <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8" aria-label="Các góc chơi của Vườn Mầm">
        {GOC.map((g) => (
          <li key={g.ma}>
            <Link href="/vuon-mam" className="flex min-h-[84px] flex-col items-center justify-center gap-1 rounded-3xl p-2" style={{ background: MAU_NEN[g.mau] }}>
              <HinhVM x={g.anh} className="h-10 w-10" />
              <span className="kid-display text-center text-xs font-black leading-tight text-slate-700 sm:text-sm">{g.ten}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
