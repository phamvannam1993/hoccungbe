'use client';

// Màn chơi một bài Vườn Mầm: /vuon-mam/choi?bai=<mã>. Đọc mã từ location (khỏi bọc Suspense như useSearchParams).
// Đếm giây chơi (chỉ khi tab đang hiện) cho giới hạn phút/ngày; hết giờ thì mời nghỉ. Xong bài: +1 sao, sticker mới.

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { speakText, stopSpeaking } from '../../components/edu/utils/speech';
import { baiTheoMa, cauCuaBai, luotDem, troHomNay, type Bai, type CauNghe } from '../../lib/vuonMam';
import { congGiay, docTienDo, ghiXongBai, hetGio, ngayCua } from '../../lib/vuonMamTienDo';
import { DemVaoGio } from '../_tro/DemVaoGio';
import { NgheCham } from '../_tro/NgheCham';
import { ToTheoMau } from '../_tro/ToTheoMau';
import { useBeVuonMam } from '../_tro/useBeVuonMam';
import { CoChuMau, HinhVM } from '../_tro/chung';

const NHIP = 15; // giây

export default function ChoiClient() {
  const { childId, lop, tienDo, sanSang } = useBeVuonMam();
  const router = useRouter();
  const [bai, setBai] = useState<Bai | null | undefined>(undefined);
  // Đề của lần chơi này (bốc / sinh ngẫu nhiên) — tạo MỘT lần khi mở bài, không tạo lại mỗi lần vẽ.
  const [de, setDe] = useState<{ cau?: CauNghe[]; dem?: { vat: string; so: number }[] }>({});
  const moBai = (b: Bai | null) => {
    setBai(b);
    setDe(b?.loai === 'nghe-cham' ? { cau: cauCuaBai(b) } : b?.loai === 'dem' ? { dem: luotDem(b) } : {});
  };
  const [xong, setXong] = useState<{ sticker: string | null } | null>(null);
  const [luot, setLuot] = useState(0);

  useEffect(() => {
    const ma = new URLSearchParams(window.location.search).get('bai') ?? '';
    queueMicrotask(() => moBai(baiTheoMa(ma) ?? null));
  }, []);

  useEffect(() => {
    if (!sanSang || xong) return;
    const t = setInterval(() => {
      if (document.visibilityState === 'visible') congGiay(childId, NHIP);
    }, NHIP * 1000);
    return () => clearInterval(t);
  }, [childId, sanSang, xong]);

  useEffect(() => () => stopSpeaking(), []);

  if (!sanSang || bai === undefined || !tienDo) return <div className="h-80 animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải trò chơi" />;
  if (!bai)
    return (
      <p className="rounded-3xl bg-white p-6 text-center font-bold text-slate-600">
        Không tìm thấy trò này. <Link href="/vuon-mam" className="underline">Về Vườn Mầm</Link>
      </p>
    );
  if (hetGio(tienDo) && !xong)
    return (
      <div className="rounded-[28px] bg-white p-8 text-center">
        <HinhVM x="/icons/12_dam_may.png" className="mx-auto h-24 w-24" />
        <p className="kid-display mt-3 text-2xl font-black text-slate-800">Hôm nay bé chơi đủ {tienDo.gioiHanPhut} phút rồi.</p>
        <p className="mt-2 font-bold text-slate-500">Nghỉ mắt, ra chơi với bố mẹ nhé. Mai mình chơi tiếp!</p>
        <Link href="/vuon-mam" className="kid-display mt-5 inline-flex min-h-[56px] items-center rounded-full px-6 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>Về Vườn Mầm</Link>
      </div>
    );

  if (xong) {
    const daXong = new Set(docTienDo(childId).nhatKy.filter((x) => x.ngay === ngayCua()).map((x) => x.ma));
    const tiep = lop ? troHomNay(lop).find((b) => !daXong.has(b.ma)) : undefined;
    return (
      <div className="rounded-[28px] bg-white p-6 text-center sm:p-8">
        <div className="vm-nay mx-auto grid h-36 w-36 place-items-center overflow-hidden rounded-[32px] bg-white shadow-[0_6px_0_#e2e8f0]">
          <HinhVM x={xong.sticker ?? '/icons/10_ngoi_sao_vua.png'} className="h-32 w-32" alt="Sticker mới" />
        </div>
        <p className="kid-display mt-3 text-3xl font-black text-slate-800">Bé giỏi quá!</p>
        <p className="mt-2 font-bold text-slate-500">
          {xong.sticker ? 'Bé được thêm một sticker vào sổ.' : 'Bé chơi lại rất giỏi.'}
          {childId ? ' +1 ⭐' : ''}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {tiep && (
            <button
              type="button"
              onClick={() => {
                router.replace(`/vuon-mam/choi?bai=${tiep.ma}`);
                moBai(tiep);
                setXong(null);
                setLuot((n) => n + 1);
              }}
              className="kid-display inline-flex min-h-[56px] items-center gap-2 rounded-full px-6 text-lg font-black text-white"
              style={{ background: 'var(--brand-grad)' }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white"><HinhVM x={tiep.anh} className="h-7 w-7" /></span> Trò tiếp: <CoChuMau text={tiep.ten} />
            </button>
          )}
          <Link href="/vuon-mam" className="kid-display inline-flex min-h-[56px] items-center rounded-full border-2 border-slate-200 bg-white px-6 text-lg font-black text-slate-700">Về Vườn Mầm</Link>
          <Link href="/vuon-mam/sticker" className="kid-display inline-flex min-h-[56px] items-center rounded-full border-2 border-slate-200 bg-white px-6 text-lg font-black text-slate-700">Sổ sticker</Link>
        </div>
      </div>
    );
  }

  const xongBai = () => {
    const sticker = ghiXongBai(childId, bai);
    setXong({ sticker });
    speakText(sticker ? 'Hoan hô! Bé được thêm một sticker mới!' : 'Hoan hô! Bé giỏi quá!');
  };

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between gap-3">
        <Link href="/vuon-mam" aria-label="Về Vườn Mầm" className="grid h-14 w-14 place-items-center rounded-full bg-white text-2xl shadow-[0_4px_0_#e2e8f0]">
          <HinhVM x="/icons/01_trang_chu.png" className="h-9 w-9" />
        </Link>
        <p className="kid-display flex items-center gap-2 text-xl font-black text-slate-700">
          <HinhVM x={bai.anh} className="h-10 w-10" />
          <CoChuMau text={bai.ten} />
        </p>
        <span className="w-14" aria-hidden />
      </div>
      <div key={`${bai.ma}-${luot}`} className="rounded-[28px] bg-white/80 p-4 sm:p-6">
        {bai.loai === 'nghe-cham' && de.cau && <NgheCham cau={de.cau} onXong={xongBai} />}
        {bai.loai === 'dem' && de.dem && <DemVaoGio luot={de.dem} onXong={xongBai} />}
        {bai.loai === 'to' && <ToTheoMau mau={bai.mau} onXong={xongBai} />}
      </div>
    </div>
  );
}
