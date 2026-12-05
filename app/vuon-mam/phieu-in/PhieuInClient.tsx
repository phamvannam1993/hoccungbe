'use client';

// Phiếu in Vườn Mầm: 2 trang A4 theo chủ đề đang học (bố mẹ chọn ở Góc bố mẹ, mặc định theo tháng) và lớp của bé.
// Trang 1: đếm rồi khoanh số · nối hai hình giống nhau. Trang 2: tô màu tranh · khoanh hình khác loại.
// Hình lấy từ kho ảnh sẵn có (HinhVM). Ngẫu nhiên có hạt theo (chủ đề, lần đổi) → in lại vẫn ra đúng phiếu đang xem.

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CHU_DE, chuDeTheoMa, chuDeTheoThang, tenLopMN, tron, type LopMN } from '../../lib/vuonMam';
import { VAT, type NhomVat } from '../../lib/vuonMamKho';
import { TRANH } from '../../lib/vuonMamTranh';
import { useBeVuonMam } from '../_tro/useBeVuonMam';
import { HinhVM } from '../_tro/chung';
import { VeTranh } from '../_tro/ToMau';

const PRINT_CSS = `
.phieu, .phieu * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
@media print {
  header, footer, nav, [data-nosnippet] { display: none !important; }
  .no-print { display: none !important; }
  main { padding: 0 !important; }
  body { background: #fff !important; }
  .trang { box-shadow: none !important; margin: 0 !important; border-radius: 0 !important; }
  .trang + .trang { break-before: page; }
  .giu { break-inside: avoid; }
  @page { size: A4; margin: 12mm; }
}
`;

/** Nhóm hình theo chủ đề: hình chính + nhóm khác để làm "hình khác loại". */
const NHOM_CHU_DE: Record<string, { chinh: NhomVat[]; khac: NhomVat[] }> = {
  truong: { chinh: ['do-hoc', 'do-choi'], khac: ['qua', 'rung'] },
  'ban-than': { chinh: ['co-the', 'quan-ao'], khac: ['xe', 'qua'] },
  'gia-dinh': { chinh: ['do-nha', 'gia-dinh'], khac: ['rung', 'xe'] },
  nghe: { chinh: ['nghe', 'xe'], khac: ['qua', 'nuoi'] },
  tet: { chinh: ['qua', 'rau'], khac: ['xe', 'do-hoc'] },
  'thuc-vat': { chinh: ['qua', 'rau'], khac: ['nuoi', 'xe'] },
  'dong-vat': { chinh: ['nuoi', 'rung', 'nuoc', 'bay'], khac: ['xe', 'qua'] },
  'giao-thong': { chinh: ['xe'], khac: ['nuoi', 'qua'] },
  'tu-nhien': { chinh: ['nuoc', 'thien-nhien', 'quan-ao'], khac: ['do-hoc', 'xe'] },
  he: { chinh: ['do-choi', 'qua', 'nuoc'], khac: ['do-hoc', 'do-nha'] },
};
const TOI_DA: Record<LopMN, number> = { mam: 3, choi: 5, la: 8 };
const TRANH_CHU_DE: Record<string, string> = { 'dong-vat': 'ca', 'thuc-vat': 'hoa', 'gia-dinh': 'nha', 'giao-thong': 'o-to', 'tu-nhien': 'mat-troi', tet: 'bong-bay', he: 'mat-troi' };

/** mulberry32 — ngẫu nhiên có hạt. */
function rngTu(hat: number) {
  let a = hat >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const bam = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
const theoNhom = (ns: NhomVat[]) => Object.keys(VAT).filter((k) => VAT[k].nhom.some((n) => ns.includes(n)));

function taoPhieu(maCD: string, lop: LopMN, lan: number) {
  const r = rngTu(bam(`${maCD}|${lop}|${lan}`));
  const n = NHOM_CHU_DE[maCD] ?? NHOM_CHU_DE.truong;
  const chinh = tron(theoNhom(n.chinh), r);
  const khac = tron(theoNhom(n.khac).filter((k) => !chinh.includes(k)), r);
  const toiDa = TOI_DA[lop];
  const so = tron(Array.from({ length: toiDa }, (_, k) => k + 1), r);
  const dem = chinh.slice(0, 4).map((x, k) => ({ x, so: so[k % so.length] }));
  const noi = chinh.slice(4, 8);
  // Mỗi hàng: 3 hình cùng MỘT nhóm của chủ đề + 1 hình nhóm khác (khác hẳn chủ đề) → "không cùng loại" rõ ràng
  const loaiKhac = Array.from({ length: 3 }, (_, k) => {
    const nhom = n.chinh[k % n.chinh.length];
    const cung = tron(theoNhom([nhom]).filter((x) => !VAT[x].nhom.some((m) => n.khac.includes(m))), r).slice(0, 3);
    return tron([...cung, khac[k]], r);
  });
  const tranh = TRANH.find((t) => t.ma === TRANH_CHU_DE[maCD]) ?? TRANH[Math.floor(r() * TRANH.length)];
  return { dem, noi, noiPhai: tron(noi, r), loaiKhac, khac: khac.slice(0, 3), tranh, soChon: Array.from({ length: toiDa }, (_, k) => k + 1) };
}

function Dau({ so, ten }: { so: number; ten: string }) {
  return (
    <h2 className="mt-5 flex items-center gap-2 text-lg font-black text-slate-900">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-900 text-sm text-white">{so}</span>
      {ten}
    </h2>
  );
}

export default function PhieuInClient() {
  const { lop, tienDo, sanSang } = useBeVuonMam();
  const [chon, setChon] = useState<string | null>(null);
  const [lan, setLan] = useState(0);
  const lopIn: LopMN = lop ?? 'choi';
  const cd = chuDeTheoMa(chon) ?? chuDeTheoMa(tienDo?.chuDe) ?? chuDeTheoThang();
  const p = useMemo(() => taoPhieu(cd.ma, lopIn, lan), [cd.ma, lopIn, lan]);
  if (!sanSang) return <div className="mx-auto h-80 max-w-3xl animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải" />;


  return (
    <div className="phieu mx-auto w-full max-w-[794px] px-4 pb-24 pt-4 print:p-0">
      <style>{PRINT_CSS}</style>
      <div className="no-print mb-4 grid gap-3 rounded-[24px] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href="/vuon-mam" className="text-sm font-bold text-slate-500 underline">← Vườn Mầm</Link>
          <span className="text-sm font-bold text-slate-500">{tenLopMN(lopIn)}{lop ? '' : ' (mặc định — chọn lớp ở Vườn Mầm)'}</span>
        </div>
        <h1 className="kid-display text-2xl font-black text-slate-900">Phiếu in theo chủ đề</h1>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Chủ đề">
          {CHU_DE.map((c) => (
            <button key={c.ma} type="button" aria-pressed={cd.ma === c.ma} onClick={() => setChon(c.ma)} className={`min-h-[40px] rounded-full border-2 px-3 text-sm font-black ${cd.ma === c.ma ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
              {c.ten}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => window.print()} className="kid-display min-h-[48px] rounded-full px-6 font-black text-white" style={{ background: 'var(--brand-grad)' }}>
            In 2 trang A4
          </button>
          <button type="button" onClick={() => setLan((n) => n + 1)} className="min-h-[48px] rounded-full border-2 border-slate-200 bg-white px-5 font-black text-slate-700">
            Đổi phiếu khác
          </button>
        </div>
      </div>

      <section className="trang rounded-[20px] bg-white p-6 text-slate-900 shadow-lg sm:p-8" aria-label="Trang 1">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-slate-900 pb-2">
          <p className="text-xl font-black">Phiếu bé làm · Chủ đề: {cd.ten}</p>
          <p className="font-bold">Bé: ………………………… · {tenLopMN(lopIn)}</p>
        </div>

        <Dau so={1} ten="Đếm rồi khoanh vào số đúng" />
        <div className="mt-2 grid gap-2">
          {p.dem.map((d, k) => (
            <div key={k} className="giu flex items-center justify-between gap-3 rounded-xl border-2 border-slate-300 p-2">
              <div className="flex flex-wrap gap-1">
                {Array.from({ length: d.so }, (_, j) => (
                  <HinhVM key={j} x={d.x} className="h-11 w-11" />
                ))}
              </div>
              <div className="flex flex-none gap-1.5">
                {p.soChon.map((s) => (
                  <span key={s} className="grid h-8 w-8 place-items-center rounded-md border-2 border-slate-400 text-lg font-bold" style={{ fontFamily: 'var(--font-chu-mau)' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Dau so={2} ten="Nối hai hình giống nhau" />
        <div className="giu mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-y-3 rounded-xl border-2 border-slate-300 p-3">
          {p.noi.map((x, k) => (
            <div key={k} className="contents">
              <div className="flex items-center justify-start gap-2">
                <HinhVM x={x} className="h-16 w-16" />
                <span className="h-3 w-3 rounded-full bg-slate-900" />
              </div>
              <span className="w-24 sm:w-40" />
              <div className="flex items-center justify-end gap-2">
                <span className="h-3 w-3 rounded-full bg-slate-900" />
                <HinhVM x={p.noiPhai[k]} className="h-16 w-16" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="trang mt-6 rounded-[20px] bg-white p-6 text-slate-900 shadow-lg sm:p-8" aria-label="Trang 2">
        <Dau so={3} ten={`Tô màu ${p.tranh.ten}`} />
        <div className="giu mt-2 grid place-items-center rounded-xl border-2 border-slate-300 p-2">
          <VeTranh t={p.tranh} mau={{}} className="aspect-square w-full max-w-[440px]" />
        </div>

        <Dau so={4} ten="Khoanh vào hình không cùng loại" />
        <div className="mt-2 grid gap-2">
          {p.loaiKhac.map((hang, k) => (
            <div key={k} className="giu grid grid-cols-4 gap-2 rounded-xl border-2 border-slate-300 p-2">
              {hang.map((x, j) => (
                <span key={j} className="grid place-items-center">
                  <HinhVM x={x} className="h-16 w-16" />
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-500">Bé Hay Học · Vườn Mầm — bố mẹ đọc đề cho bé, khen bé khi làm xong nhé.</p>
      </section>
    </div>
  );
}
