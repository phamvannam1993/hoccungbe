'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCurrentChildId } from '../../lib/childData';
import { batDongBoVi } from '../../lib/dongBoVi';
import { CAI_DAT_EVENT, caiDatTrenMay, docCaiDat, type CaiDat } from '../../lib/giaDinh';
import CongBoMe from './CongBoMe';

/**
 * Chạy nền trên mọi trang của bé:
 *  - đồng bộ ví sao lên máy chủ (tài khoản);
 *  - nhắc nghỉ mắt khi học quá số phút bố mẹ đặt cho MỘT lần học;
 *  - sau giờ đi ngủ (tới 6:00 sáng) chỉ mở truyện nghe.
 * Bố mẹ qua được cả hai màn chặn bằng cổng bố mẹ.
 */

const NGHI_PHUT = 5;
/**
 * Màn "Nghỉ mắt một chút nhé! Con đã học 20 phút…" — TẮT (người dùng 11/12/2026: bỏ popup học 20 phút).
 * Mặc định 20 phút nên bé nào cũng bị chặn giữa bài. Bật lại: đổi thành true (ô cài đặt ở /gia-dinh hiện lại theo).
 */
export const NHAC_NGHI_MAT = false;
const CHO_PHEP_KHI_NGU = ['/nghe-truyen', '/truyen-co-tich', '/gia-dinh', '/login', '/dong-dao-ca-dao'];
const KHOA_PHIEN = 'bhh_phien';

type Phien = { giay: number; nghiDen?: number; boQuaNgu?: string };

function docPhien(): Phien {
  try {
    return JSON.parse(sessionStorage.getItem(KHOA_PHIEN) || '{"giay":0}') as Phien;
  } catch {
    return { giay: 0 };
  }
}
function ghiPhien(p: Phien) {
  try {
    sessionStorage.setItem(KHOA_PHIEN, JSON.stringify(p));
  } catch {
    /* bỏ qua */
  }
}

function hhmm(d = new Date()) {
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/** Đang trong giờ ngủ: từ giờ đi ngủ tới 06:00 (qua nửa đêm). */
export function dangGioNgu(gioDiNgu: string | null, bay = hhmm()): boolean {
  if (!gioDiNgu) return false;
  return gioDiNgu > '06:00' ? bay >= gioDiNgu || bay < '06:00' : bay >= gioDiNgu && bay < '06:00';
}

export default function GiaDinhNen() {
  const path = usePathname();
  const [cd, setCd] = useState<CaiDat | null>(null);
  const [phien, setPhien] = useState<Phien>({ giay: 0 });
  const [hoiBoMe, setHoiBoMe] = useState(false);
  const [bay, setBay] = useState(() => Date.now());

  useEffect(() => batDongBoVi(), []);

  useEffect(() => {
    const nap = () => {
      const id = getCurrentChildId();
      setCd(id ? caiDatTrenMay(id) : null);
    };
    nap();
    const id = getCurrentChildId();
    if (id) void docCaiDat(id).then(nap);
    setPhien(docPhien());
    window.addEventListener(CAI_DAT_EVENT, nap);
    return () => window.removeEventListener(CAI_DAT_EVENT, nap);
  }, []);

  // Đếm giây học khi trang đang hiện (tab ẩn / máy khoá không tính).
  useEffect(() => {
    const t = setInterval(() => {
      setBay(Date.now());
      if (document.visibilityState !== 'visible') return;
      const p = docPhien();
      if (p.nghiDen && Date.now() < p.nghiDen) return;
      if (p.nghiDen) {
        p.nghiDen = undefined;
        p.giay = 0;
      }
      p.giay += 15;
      // Chạm ngưỡng phút bố mẹ đặt → bắt đầu nghỉ (không tính khi bố mẹ đang ở khu Gia đình).
      const han = NHAC_NGHI_MAT ? caiDatTrenMay(getCurrentChildId()).phutMoiLan : 0;
      if (han && p.giay >= han * 60 && !location.pathname.startsWith('/gia-dinh')) p.nghiDen = Date.now() + NGHI_PHUT * 60_000;
      ghiPhien(p);
      setPhien(p);
    }, 15_000);
    return () => clearInterval(t);
  }, []);

  if (!cd) return null;

  const ngu = dangGioNgu(cd.gioDiNgu, hhmm(new Date(bay))) && phien.boQuaNgu !== new Date(bay).toDateString() && !CHO_PHEP_KHI_NGU.some((p) => path.startsWith(p));
  const hetGio = NHAC_NGHI_MAT && !!cd.phutMoiLan && !!phien.nghiDen && bay < phien.nghiDen && !path.startsWith('/gia-dinh');
  if (!ngu && !hetGio) return null;

  const conLai = phien.nghiDen ? Math.max(0, Math.ceil((phien.nghiDen - bay) / 60_000)) : NGHI_PHUT;
  const moTiep = () => {
    const p: Phien = ngu ? { ...docPhien(), boQuaNgu: new Date().toDateString() } : { giay: 0 };
    ghiPhien(p);
    setPhien(p);
    setHoiBoMe(false);
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="gd-nen-tieu-de" className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-slate-900/70 p-4 backdrop-blur-sm">
      {hoiBoMe ? (
        <CongBoMe tieuDe={ngu ? 'Bố mẹ cho con thức thêm' : 'Bố mẹ cho con học tiếp'} onMo={moTiep} onHuy={() => setHoiBoMe(false)} />
      ) : (
        <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-3xl bg-white p-6 text-center shadow-xl">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-orange-100 text-4xl" aria-hidden>
            {ngu ? '🌙' : '👀'}
          </span>
          <h2 id="gd-nen-tieu-de" className="kid-display text-2xl font-black text-slate-900">
            {ngu ? 'Đến giờ đi ngủ rồi!' : 'Nghỉ mắt một chút nhé!'}
          </h2>
          <p className="text-slate-600">
            {ngu
              ? 'Hổ Con cũng đi ngủ đây. Con nghe một truyện rồi ngủ ngon nha.'
              : `Con đã học ${cd.phutMoiLan} phút. Nhìn ra xa, uống nước, vươn vai — ${conLai} phút nữa mình học tiếp.`}
          </p>
          {ngu && (
            <Link href="/nghe-truyen" className="kid-display min-h-12 w-full rounded-2xl bg-violet-600 px-4 py-3 font-black text-white">
              Nghe truyện trước khi ngủ
            </Link>
          )}
          <button type="button" onClick={() => setHoiBoMe(true)} className="min-h-11 text-sm font-bold text-slate-500 underline">
            Bố mẹ mở
          </button>
        </div>
      )}
    </div>
  );
}
