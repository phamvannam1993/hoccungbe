'use client';

// Thẻ thói quen bé ngoan: mỗi tối bố mẹ cùng bé chạm các việc tốt đã làm hôm nay (đọc to tên việc).
// Đủ cả 6 việc trong ngày → +1 sao. Một tuần (thứ Hai → Chủ nhật) có ≥ 5 ngày đủ việc → nhận một sticker vào sổ.
// Lưu ở máy theo từng bé (vuonMamTienDo). Sửa được ngày hôm qua (hay quên tick buổi tối), không sửa ngày cũ hơn.

import Link from 'next/link';
import { useState } from 'react';
import { speakText, unlockAudio } from '../../components/edu/utils/speech';
import { datThoiQuen, ngayCua, nhanThuongTuan } from '../../lib/vuonMamTienDo';
import { useBeVuonMam } from '../_tro/useBeVuonMam';
import { HinhVM } from '../_tro/chung';

const VIEC = [
  { ma: 'danh-rang', ten: 'Đánh răng', anh: 'rang' },
  { ma: 'rua-tay', ten: 'Rửa tay trước khi ăn', anh: 'khan' },
  { ma: 'an-com', ten: 'Ăn hết suất cơm', anh: 'com' },
  { ma: 'cat-do-choi', ten: 'Cất đồ chơi', anh: 'xep-hinh' },
  { ma: 'chao-hoi', ten: 'Chào ông bà, bố mẹ', anh: 'ba' },
  { ma: 'di-ngu', ten: 'Đi ngủ đúng giờ', anh: 'giuong' },
] as const;
const DU_NGAY_TUAN = 5;
const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

/** 7 ngày của tuần chứa `d` (thứ Hai trước). */
function tuanCua(d: Date): Date[] {
  const thu = (d.getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() - thu + k));
}

export default function ThoiQuenClient() {
  const { childId, tienDo, sanSang } = useBeVuonMam();
  const [homNay] = useState(() => new Date());
  const [ngay, setNgay] = useState(() => ngayCua());
  const [qua, setQua] = useState<string | null>(null);
  if (!sanSang || !tienDo) return <div className="h-80 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải" />;

  const tuan = tuanCua(homNay);
  const maTuan = ngayCua(tuan[0]);
  const homQua = ngayCua(new Date(homNay.getFullYear(), homNay.getMonth(), homNay.getDate() - 1));
  const sua = ngay === ngayCua(homNay) || ngay === homQua;
  const daLam = new Set(tienDo.thoiQuen?.[ngay] ?? []);
  const duNgay = (n: string) => (tienDo.thoiQuen?.[n]?.length ?? 0) >= VIEC.length;
  const soNgayDu = tuan.filter((d) => duNgay(ngayCua(d))).length;
  const daNhan = tienDo.tuanThuong?.includes(maTuan);

  const bam = (v: (typeof VIEC)[number]) => {
    if (!sua) return;
    unlockAudio();
    const co = !daLam.has(v.ma);
    const { duNgay: vuaDu } = datThoiQuen(childId, ngay, v.ma, co, VIEC.length);
    speakText(vuaDu ? 'Hoan hô! Hôm nay bé làm đủ việc tốt rồi! Bé được một ngôi sao.' : co ? `${v.ten}. Giỏi lắm!` : v.ten);
  };

  return (
    <div className="grid gap-4">
      <section className="rounded-[28px] bg-white p-4 sm:p-6">
        <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Các ngày trong tuần">
          {tuan.map((d, k) => {
            const n = ngayCua(d);
            const tuongLai = d > homNay;
            const so = tienDo.thoiQuen?.[n]?.length ?? 0;
            return (
              <button
                key={n}
                type="button"
                disabled={tuongLai}
                onClick={() => setNgay(n)}
                aria-pressed={ngay === n}
                aria-label={`${THU[k]} ngày ${d.getDate()}: ${so}/${VIEC.length} việc`}
                className={`flex flex-col items-center gap-0.5 rounded-2xl border-2 py-2 text-xs font-black disabled:opacity-30 ${ngay === n ? 'border-slate-800' : 'border-transparent'} ${duNgay(n) ? 'bg-green-100 text-green-800' : 'bg-slate-50 text-slate-600'}`}
              >
                <span>{THU[k]}</span>
                <span className="text-base">{d.getDate()}</span>
                {duNgay(n) ? <HinhVM x="/icons/10_ngoi_sao_vua.png" className="h-5 w-5" /> : <span className="h-5 tabular-nums">{so ? `${so}/${VIEC.length}` : ''}</span>}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-center text-sm font-bold text-slate-500">
          Tuần này đủ việc {soNgayDu}/{DU_NGAY_TUAN} ngày{soNgayDu >= DU_NGAY_TUAN ? ' — bé nhận quà được rồi!' : ` — còn ${DU_NGAY_TUAN - soNgayDu} ngày nữa được sticker.`}
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Việc tốt">
        {VIEC.map((v) => {
          const co = daLam.has(v.ma);
          return (
            <button
              key={v.ma}
              type="button"
              onClick={() => bam(v)}
              disabled={!sua}
              aria-pressed={co}
              className={`relative flex min-h-[132px] flex-col items-center justify-center gap-2 rounded-[24px] border-4 p-3 shadow-[0_4px_0_#e2e8f0] active:translate-y-1 disabled:opacity-60 ${co ? 'vm-nay border-green-400 bg-green-50' : 'border-slate-200 bg-white'}`}
            >
              <HinhVM x={v.anh} className="h-16 w-16" />
              <span className="kid-display text-center text-base font-black leading-tight text-slate-800">{v.ten}</span>
              {co && <HinhVM x="/icons/05_nut_dau_tich.png" className="absolute right-2 top-2 h-8 w-8" alt="Đã làm" />}
            </button>
          );
        })}
      </section>
      {!sua && <p className="text-center text-sm font-bold text-slate-500">Chỉ sửa được hôm nay và hôm qua.</p>}

      {soNgayDu >= DU_NGAY_TUAN && !daNhan && (
        <button
          type="button"
          onClick={() => {
            const s = nhanThuongTuan(childId, maTuan);
            setQua(s ?? '');
            speakText(s ? 'Hoan hô! Bé được một sticker mới vì ngoan cả tuần!' : 'Hoan hô! Bé ngoan cả tuần!');
          }}
          className="kid-display mx-auto flex min-h-[64px] items-center gap-3 rounded-full px-8 text-xl font-black text-white"
          style={{ background: 'var(--brand-grad)' }}
        >
          <HinhVM x="/icons/09_hop_qua_xanh.png" className="h-10 w-10" /> Nhận quà tuần này
        </button>
      )}
      {qua !== null && (
        <div className="flex flex-col items-center gap-2 rounded-[28px] bg-white p-5 text-center">
          <HinhVM x={qua || '/icons/10_ngoi_sao_vua.png'} className="vm-nay h-28 w-28" alt="Quà tuần" />
          <p className="kid-display text-2xl font-black text-slate-800">Bé ngoan cả tuần!</p>
          <Link href="/vuon-mam/sticker" className="font-bold text-slate-600 underline">Xem sổ sticker</Link>
        </div>
      )}
      {daNhan && qua === null && <p className="text-center text-sm font-bold text-green-700">Tuần này bé đã nhận quà rồi. Giỏi lắm!</p>}
    </div>
  );
}
