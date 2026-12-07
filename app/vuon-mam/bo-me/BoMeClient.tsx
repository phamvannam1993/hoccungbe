'use client';

// Góc bố mẹ của Vườn Mầm, sau "cổng bố mẹ" (giữ nút 3 giây — bé 3–6 tuổi khó vô tình vào).
// Báo cáo 7 ngày theo 5 lĩnh vực của Chương trình GDMN, giới hạn phút/ngày, đổi lớp, gợi ý chơi cùng con, phiếu in.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { BAI, CHU_DE, chuDeTheoThang, LINH_VUC, LOP_MN, tenLopMN } from '../../lib/vuonMam';
import { datChuDe, datGioiHan, phutHomNay, thongKeTuan } from '../../lib/vuonMamTienDo';
import { useBeVuonMam } from '../_tro/useBeVuonMam';
import MoiNhomZalo from '../../components/MoiNhomZalo';

const GIU_MS = 3000;
const MAU_LV = ['var(--hue-purple)', 'var(--hue-pink)', 'var(--hue-teal)', 'var(--hue-orange)', 'var(--hue-amber)'];

function CongBoMe({ onMo }: { onMo: () => void }) {
  const [phan, setPhan] = useState(0);
  const dangGiu = useRef(false);
  const batDau = useRef<number | null>(null);
  const raf = useRef(0);
  // Mốc thời gian lấy từ requestAnimationFrame (không gọi performance.now trong thân component).
  const chay = (t: number) => {
    if (!dangGiu.current) return;
    if (batDau.current == null) batDau.current = t;
    const p = Math.min(1, (t - batDau.current) / GIU_MS);
    setPhan(p);
    if (p >= 1) { dangGiu.current = false; onMo(); return; }
    raf.current = requestAnimationFrame(chay);
  };
  const giu = () => { if (dangGiu.current) return; dangGiu.current = true; batDau.current = null; raf.current = requestAnimationFrame(chay); };
  const tha = () => { dangGiu.current = false; cancelAnimationFrame(raf.current); setPhan(0); };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <div className="rounded-[28px] bg-white p-6 text-center">
      <p className="kid-display text-2xl font-black text-slate-800">Dành cho bố mẹ</p>
      <p className="mt-1 font-bold text-slate-500">Giữ nút dưới đây 3 giây để vào.</p>
      <button
        type="button"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); giu(); }}
        onPointerUp={tha}
        onPointerCancel={tha}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') giu(); }}
        onKeyUp={tha}
        className="relative mx-auto mt-5 block min-h-[64px] w-full max-w-xs overflow-hidden rounded-full bg-slate-900 px-6 text-lg font-black text-white select-none touch-none"
        aria-label="Giữ 3 giây để vào Góc bố mẹ"
      >
        <span className="absolute inset-y-0 left-0 bg-white/25" style={{ width: `${phan * 100}%` }} aria-hidden />
        <span className="relative">{phan > 0 ? 'Giữ tiếp…' : 'Giữ 3 giây để vào'}</span>
      </button>
    </div>
  );
}

export default function BoMeClient() {
  const { child, childId, lop, tienDo, sanSang, chonLop } = useBeVuonMam();
  const [mo, setMo] = useState(false);
  if (!sanSang || !tienDo) return <div className="h-80 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải Góc bố mẹ" />;
  if (!mo) return <CongBoMe onMo={() => setMo(true)} />;

  const tk = thongKeTuan(tienDo);
  const toiDa = Math.max(1, ...Object.values(tk));
  const ten = child?.nickname || child?.fullName || 'Bé';
  const daChoi = BAI.filter((b) => tienDo.xong[b.ma]);

  return (
    <div className="grid gap-4">
      <MoiNhomZalo kieu="the" spot="goc-bo-me-vuon-mam" />
      <section className="rounded-[24px] bg-white p-5">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">7 ngày qua</p>
        <p className="kid-display mt-1 text-2xl font-black text-slate-800">{ten}{lop ? ` — ${tenLopMN(lop)}` : ''}</p>
        <p className="mt-1 text-sm font-bold text-slate-500">
          Hôm nay chơi {phutHomNay(tienDo)} phút · đã chơi {daChoi.length}/{BAI.length} trò · {tienDo.sticker.length} sticker
        </p>
        <h2 className="mt-4 text-sm font-black text-slate-600">Số trò đã xong theo 5 lĩnh vực của Chương trình Giáo dục mầm non</h2>
        <ul className="mt-2 grid gap-2">
          {LINH_VUC.map((lv, k) => (
            <li key={lv.ma} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-2 text-sm font-bold text-slate-700">
              <span>{lv.ten}</span>
              <span className="h-3 overflow-hidden rounded-full bg-slate-100">
                <span className="block h-full rounded-full" style={{ width: `${(tk[lv.ma] / toiDa) * 100}%`, background: MAU_LV[k] }} />
              </span>
              <span className="text-right tabular-nums text-slate-500">{tk[lv.ma]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="chu-de" className="rounded-[24px] bg-white p-5">
        <h2 className="kid-display text-lg font-black text-slate-800">Chủ đề đang học</h2>
        <p className="text-sm font-bold text-slate-500">
          3 trò hôm nay ưu tiên bài theo chủ đề. Mặc định theo tháng như lịch trường mầm non ({chuDeTheoThang().ten}); bố mẹ chọn khác nếu lớp bé học chủ đề khác.
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chủ đề">
          <button
            type="button"
            aria-pressed={!tienDo.chuDe}
            onClick={() => datChuDe(childId, null)}
            className={`min-h-[44px] rounded-full border-2 px-4 text-sm font-black ${!tienDo.chuDe ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
          >
            Theo tháng
          </button>
          {CHU_DE.map((c) => (
            <button
              key={c.ma}
              type="button"
              aria-pressed={tienDo.chuDe === c.ma}
              onClick={() => datChuDe(childId, c.ma)}
              className={`min-h-[44px] rounded-full border-2 px-4 text-sm font-black ${tienDo.chuDe === c.ma ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
            >
              {c.ten}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] bg-white p-5">
        <h2 className="kid-display text-lg font-black text-slate-800">Giới hạn mỗi ngày</h2>
        <p className="text-sm font-bold text-slate-500">Hết số phút này, Vườn Mầm mời bé nghỉ mắt tới ngày mai.</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Giới hạn phút mỗi ngày">
          {[10, 15, 20, 30, null].map((p) => (
            <button
              key={String(p)}
              type="button"
              aria-pressed={tienDo.gioiHanPhut === p}
              onClick={() => datGioiHan(childId, p)}
              className={`min-h-[48px] rounded-full border-2 px-4 font-black ${tienDo.gioiHanPhut === p ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}
            >
              {p == null ? 'Không giới hạn' : `${p} phút`}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] bg-white p-5">
        <h2 className="kid-display text-lg font-black text-slate-800">Lớp của bé</h2>
        <p className="text-sm font-bold text-slate-500">
          {child?.currentLevel && !LOP_MN.some((l) => l.ma === child.currentLevel)
            ? <>Hồ sơ đang ghi lớp {child.currentLevel}; chọn ở đây chỉ dùng cho Vườn Mầm. Đổi lớp trong <Link href="/ho-so-be" className="underline">Hồ sơ bé</Link>.</>
            : 'Chọn lớp mẫu giáo của bé — lưu vào Hồ sơ bé.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Lớp mẫu giáo">
          {LOP_MN.map((l) => (
            <button key={l.ma} type="button" aria-pressed={lop === l.ma} onClick={() => chonLop(l.ma)} className={`min-h-[48px] rounded-full border-2 px-4 font-black ${lop === l.ma ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              {l.ten} · {l.tuoi}
            </button>
          ))}
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/choi-cung-con" className="rounded-[24px] p-4" style={{ background: 'var(--hue-green-soft)' }}>
          <span className="kid-display block text-lg font-black text-slate-800">Chơi cùng con tối nay</span>
          <span className="text-sm font-bold text-slate-500">Trò 5 phút bố mẹ chơi với con, không cần màn hình.</span>
        </Link>
        <Link href="/vuon-mam/thoi-quen" className="rounded-[24px] p-4" style={{ background: 'var(--hue-sky-soft)' }}>
          <span className="kid-display block text-lg font-black text-slate-800">Thẻ thói quen bé ngoan</span>
          <span className="text-sm font-bold text-slate-500">Mỗi tối tick việc tốt; đủ 5 ngày trong tuần được quà.</span>
        </Link>
        <Link href="/vuon-mam/phieu-in" className="rounded-[24px] p-4" style={{ background: 'var(--hue-amber-soft)' }}>
          <span className="kid-display block text-lg font-black text-slate-800">Phiếu in theo chủ đề</span>
          <span className="text-sm font-bold text-slate-500">2 trang A4 theo chủ đề đang học cho bé làm cuối tuần.</span>
        </Link>
        <Link href="/luyen-viet-chu-dep" className="rounded-[24px] p-4" style={{ background: 'var(--hue-pink-soft)' }}>
          <span className="kid-display block text-lg font-black text-slate-800">In phiếu tập tô</span>
          <span className="text-sm font-bold text-slate-500">Vở ô li nét cơ bản, chữ cái cho bé tô ở nhà.</span>
        </Link>
      </div>
    </div>
  );
}
