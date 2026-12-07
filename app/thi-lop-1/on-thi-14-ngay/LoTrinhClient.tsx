'use client';

// Màn Lộ trình ôn thi cuối kì 1 (14 ngày). Chưa có lộ trình: bố mẹ chọn ngày thi. Có rồi: đếm ngược, lưới 14 ngày,
// việc của ngày đang làm (bấm để làm ngay trên trang), dạng bài con hay sai. Dữ liệu bài do page.tsx dựng sẵn.

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getCurrentChildId } from '../../lib/childData';
import PhieuThi from '../PhieuThi';
import { conLai, dangHaySai, docLoTrinh, doiNgayThi, ghiKetQua, LO_TRINH_EVENT, ngayCua, SO_NGAY, taoLoTrinh, viecCuaNgay, xoaLoTrinh, type LoTrinh, type MaViec, type NgayDe } from './loTrinh';

const fmt = (x: number) => (Math.round(x * 100) / 100).toLocaleString('vi-VN');
const sau = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return ngayCua(d);
};
const vn = (s: string) => s.split('-').reverse().join('/');

export default function LoTrinhClient({ ngay }: { ngay: NgayDe[] }) {
  const [id, setId] = useState(0);
  const [t, setT] = useState<LoTrinh | null | undefined>(undefined);
  const [chon, setChon] = useState<number | null>(null); // ngày đang xem
  const [lam, setLam] = useState<MaViec | null>(null); // việc đang làm
  const [ngayThi, setNgayThi] = useState('');
  const [vuaXong, setVuaXong] = useState<number | null>(null); // ngày vừa xong (hiện lời chúc)
  const [xoa, setXoa] = useState(false);
  const vungLam = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const doc = () => {
      const i = getCurrentChildId();
      setId(i);
      setT(docLoTrinh(i));
    };
    queueMicrotask(() => {
      doc();
      setNgayThi(sau(SO_NGAY));
    });
    window.addEventListener(LO_TRINH_EVENT, doc);
    return () => window.removeEventListener(LO_TRINH_EVENT, doc);
  }, []);

  if (t === undefined) return <div className="mx-auto h-72 max-w-4xl animate-pulse rounded-[28px] bg-white/70" aria-label="Đang tải lộ trình" />;

  /* ─── Chưa có lộ trình: chọn ngày thi ─── */
  if (!t)
    return (
      <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
        <div className="rounded-[28px] border-4 border-pink-200 bg-white p-5 sm:p-7" style={{ boxShadow: '0 8px 30px rgba(255,107,157,0.20)' }}>
          <h1 className="kid-display text-2xl font-black text-purple-800 sm:text-3xl">Ôn thi cuối kì 1 trong 14 ngày</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Mỗi ngày khoảng 15 phút: <b>3 câu Toán</b>, <b>một bài đọc hiểu Tiếng Việt</b> và <b>làm lại câu sai</b> hôm trước. Ba ngày cuối bé làm <b>đề trọn vẹn</b> có chấm điểm như ngày thi thật. Xong mỗi ngày được một ngôi sao.
          </p>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
            <li className="rounded-2xl bg-pink-50 p-3"><b className="block text-pink-700">Ngày 1–11</b>3 câu Toán + đọc hiểu + câu sai</li>
            <li className="rounded-2xl bg-amber-50 p-3"><b className="block text-amber-700">Ngày 12–14</b>Đề Toán, đề Tiếng Việt, đề Toán</li>
            <li className="rounded-2xl bg-violet-50 p-3"><b className="block text-violet-700">Bố mẹ xem</b>Dạng bài con hay sai để ôn thêm</li>
          </ul>
          <form
            className="mt-5 flex flex-wrap items-end gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!ngayThi) return;
              setT(taoLoTrinh(id, ngayThi));
              setChon(null);
            }}
          >
            <label className="grid gap-1 text-sm font-bold text-slate-700" htmlFor="ngay-thi">
              Ngày con thi cuối kì 1
              <input id="ngay-thi" type="date" required min={sau(1)} value={ngayThi} onChange={(e) => setNgayThi(e.target.value)} className="min-h-[48px] rounded-2xl border-2 border-purple-200 px-3 font-bold" />
            </label>
            <button type="submit" className="kid-display min-h-[48px] rounded-full px-6 text-lg font-black text-white" style={{ background: 'var(--brand-grad)' }}>
              Bắt đầu lộ trình
            </button>
          </form>
          {ngayThi && conLai(ngayThi) < SO_NGAY ? (
            <p className="mt-2 text-sm font-semibold text-amber-700">
              Còn {conLai(ngayThi)} ngày — lộ trình bắt đầu từ ngày {SO_NGAY - Math.max(3, conLai(ngayThi)) + 1}, vẫn giữ đủ 3 ngày làm đề trọn vẹn.
            </p>
          ) : null}
        </div>
      </div>
    );

  /* ─── Có lộ trình ─── */
  const viecNgay = (n: number) => viecCuaNgay(t, ngay[n - 1], ngay[n - 2]);
  const xongNgay = (n: number) => {
    const v = viecNgay(n);
    return v.length > 0 && v.every((x) => t.kq[`${n}:${x.ma}`]);
  };
  const dauTien = Array.from({ length: SO_NGAY - t.batDau + 1 }, (_, i) => t.batDau + i).find((n) => !xongNgay(n)) ?? SO_NGAY;
  const n = chon ?? dauTien;
  const d = ngay[n - 1];
  const viec = viecNgay(n);
  const con = conLai(t.ngayThi);
  const soXong = t.sao.length;
  const sai = dangHaySai(t);
  const dangLam = viec.find((v) => v.ma === lam);
  // Theo lịch: hôm nay nên làm tới ngày nào (lộ trình kết thúc trước ngày thi một ngày)
  const nenLam = Math.min(SO_NGAY, Math.max(t.batDau, SO_NGAY - con + 1));

  return (
    <div className="mx-auto grid max-w-4xl gap-4 px-4 py-4 sm:px-6">
      <section className="rounded-[28px] border-4 border-pink-200 bg-white p-4 sm:p-6" style={{ boxShadow: '0 8px 30px rgba(255,107,157,0.20)' }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="kid-display text-2xl font-black text-purple-800 sm:text-3xl">Ôn thi cuối kì 1</h1>
            <p className="text-sm font-semibold text-slate-500">
              Ngày thi {vn(t.ngayThi)} · đã xong {soXong}/{SO_NGAY - t.batDau + 1} ngày · ⭐ {soXong}
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 px-4 py-2 text-center text-white">
            <div className="kid-display text-3xl font-black leading-none">{con > 0 ? con : 0}</div>
            <div className="text-xs font-bold">{con > 0 ? 'ngày nữa thi' : con === 0 ? 'Hôm nay thi!' : 'Đã thi xong'}</div>
          </div>
        </div>

        <ol className="mt-4 grid grid-cols-7 gap-1.5" aria-label="14 ngày ôn thi">
          {ngay.map((x) => {
            const boQua = x.ngay < t.batDau;
            const xong = !boQua && xongNgay(x.ngay);
            const dang = x.ngay === n;
            const de = !!x.de;
            return (
              <li key={x.ngay}>
                <button
                  type="button"
                  disabled={boQua}
                  onClick={() => {
                    setChon(x.ngay);
                    setLam(null);
                    setVuaXong(null);
                  }}
                  aria-current={dang ? 'step' : undefined}
                  aria-label={`Ngày ${x.ngay}${xong ? ', đã xong' : ''}${de ? ', làm đề trọn vẹn' : ''}`}
                  className={`flex aspect-square w-full flex-col items-center justify-center rounded-xl text-xs font-black transition disabled:opacity-30 sm:text-sm ${
                    xong ? 'bg-emerald-500 text-white' : dang ? 'bg-pink-500 text-white ring-4 ring-pink-200' : de ? 'bg-amber-100 text-amber-800' : 'bg-slate-50 text-slate-600 ring-1 ring-slate-200'
                  }`}
                >
                  {x.ngay}
                  <span className="text-[10px] font-bold leading-none">{xong ? '✓' : de ? 'đề' : x.ngay === nenLam && !xong ? 'hôm nay' : ''}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="rounded-[28px] border-4 border-purple-100 bg-white p-4 sm:p-6">
        <h2 className="kid-display text-xl font-black text-purple-800">
          Ngày {n}
          {d.de ? ' · làm đề trọn vẹn' : ''}
          {n === nenLam ? <span className="ml-2 rounded-full bg-pink-100 px-2 py-0.5 align-middle text-xs text-pink-700">theo lịch hôm nay</span> : null}
        </h2>
        {vuaXong === n ? (
          <p className="mt-2 rounded-2xl bg-emerald-50 px-3 py-2 font-bold text-emerald-800">🎉 Bé xong ngày {n} rồi! {id ? 'Được thêm 1 ngôi sao.' : ''} Mai làm tiếp nhé.</p>
        ) : null}
        <ul className="mt-3 grid gap-2">
          {viec.map((v) => {
            const kq = t.kq[`${n}:${v.ma}`];
            return (
              <li key={v.ma}>
                <button
                  type="button"
                  onClick={() => {
                    setChon(n); // giữ màn ở ngày này khi làm xong (không tự nhảy sang ngày sau)
                    setLam(v.ma);
                    setTimeout(() => vungLam.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
                  }}
                  className={`flex min-h-[56px] w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition ${lam === v.ma ? 'bg-purple-600 text-white' : kq ? 'bg-emerald-50 text-emerald-900' : 'bg-slate-50 text-slate-800 hover:bg-purple-50'}`}
                >
                  <span className={`grid h-8 w-8 flex-none place-items-center rounded-lg text-base ${kq ? 'bg-emerald-500 text-white' : 'bg-white ring-2 ring-slate-200'}`} aria-hidden>
                    {kq ? '✓' : ''}
                  </span>
                  <span className="min-w-0 flex-1 font-bold">{v.ten}</span>
                  <span className="shrink-0 text-sm font-black">{kq ? `${fmt(kq.diem)}/${fmt(kq.max)} điểm · làm lại` : 'Làm ngay →'}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {d.de?.mon === 'tieng-viet' ? <p className="mt-2 text-xs text-slate-500">Phần đọc thành tiếng và chính tả bố mẹ nghe bé đọc, đọc cho bé viết rồi chấm thêm.</p> : null}
      </section>

      <div ref={vungLam} className="scroll-mt-4">
        {dangLam ? (
          <div key={`${n}-${dangLam.ma}`} className="-mx-4 sm:mx-0">
            <PhieuThi
              phieu={dangLam.phieu}
              onNop={(kq) => {
                const r = ghiKetQua(id, t, d, dangLam.ma, dangLam.phieu, kq, viecNgay(n).map((x) => x.ma));
                setT(r.t);
                if (r.xongNgay) setVuaXong(d.ngay);
              }}
            />
          </div>
        ) : null}
      </div>

      {sai.length ? (
        <section className="rounded-[28px] border-4 border-amber-100 bg-white p-4 sm:p-6">
          <h2 className="kid-display text-lg font-black text-amber-800">Dạng bài con hay sai</h2>
          <p className="text-sm text-slate-500">Tính trên mọi bài con đã làm trong lộ trình. Dạng đứng đầu nên ôn thêm.</p>
          <ul className="mt-3 grid gap-2">
            {sai.slice(0, 5).map((x) => (
              <li key={x.dang} className="grid grid-cols-[minmax(0,10rem)_1fr_3.5rem] items-center gap-2 text-sm font-bold text-slate-700">
                <span className="truncate">{x.dang}</span>
                <span className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <span className="block h-full rounded-full" style={{ width: `${Math.round(x.tiLe * 100)}%`, background: x.tiLe < 0.6 ? '#f43f5e' : x.tiLe < 0.85 ? '#f59e0b' : '#10b981' }} />
                </span>
                <span className="text-right tabular-nums">{Math.round(x.tiLe * 100)}%</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-500">Phần trăm = số ô làm đúng / số ô đã làm của dạng đó.</p>
        </section>
      ) : null}

      <section className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2 font-semibold text-slate-600" htmlFor="doi-ngay-thi">
          Đổi ngày thi
          <input
            id="doi-ngay-thi"
            type="date"
            value={t.ngayThi}
            onChange={(e) => e.target.value && setT(doiNgayThi(id, t, e.target.value))}
            className="rounded-xl border-2 border-slate-200 px-2 py-1"
          />
        </label>
        {xoa ? (
          <span className="flex items-center gap-2">
            <span className="font-semibold text-rose-700">Xoá hết tiến độ và làm lại từ đầu?</span>
            <button type="button" onClick={() => { xoaLoTrinh(id); setT(null); setXoa(false); setChon(null); setLam(null); }} className="rounded-full bg-rose-600 px-3 py-1 font-bold text-white">Xoá</button>
            <button type="button" onClick={() => setXoa(false)} className="rounded-full border-2 border-slate-200 px-3 py-1 font-bold text-slate-600">Thôi</button>
          </span>
        ) : (
          <button type="button" onClick={() => setXoa(true)} className="font-semibold text-slate-500 underline">Làm lại lộ trình từ đầu</button>
        )}
        <Link href="/thi-lop-1" className="ml-auto font-semibold text-purple-700 underline">Tất cả đề thi lớp 1</Link>
      </section>
    </div>
  );
}
