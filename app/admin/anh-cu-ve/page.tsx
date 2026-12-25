'use client';

/* eslint-disable @next/next/no-img-element -- ảnh S3 xem trước, không qua next/image */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { apiFetch } from '../lib/api';
import { lamMoiTrangTuVung } from './actions';

type Loai = 'cu' | 've';
interface Anh {
  id: string;
  nhom: number;
  nhan: string;
  dungO: string;
  urlCu: string;
  urlVe: string;
  dangDung: Loai;
}
interface KetQua {
  doi: number;
  giuNguyen: number;
  dongNoiDung: number;
}

const TEN_NHOM: Record<number, string> = { 1: 'Ảnh nghi bản quyền', 2: 'Ảnh chụp lấy từ mạng' };
const MOI_LUOT = 40;

export default function AnhCuVePage() {
  const [ds, setDs] = useState<Anh[]>([]);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState('');
  const [tim, setTim] = useState('');
  const [nhom, setNhom] = useState(0);
  const [loc, setLoc] = useState<'' | Loai>('');
  const [dangDoi, setDangDoi] = useState<Set<string>>(new Set());
  const [tienDo, setTienDo] = useState<{ xong: number; tong: number } | null>(null);

  const tai = useCallback(() => {
    apiFetch<{ items: Anh[] }>('/anh-thay-the')
      .then((r) => setDs(r.items ?? []))
      .catch((e) => setLoi(e instanceof Error ? e.message : 'Không tải được danh sách'))
      .finally(() => setDangTai(false));
  }, []);
  useEffect(tai, [tai]);

  const q = tim.trim().toLowerCase();
  const hien = useMemo(
    () =>
      ds.filter(
        (a) =>
          (!nhom || a.nhom === nhom) &&
          (!loc || a.dangDung === loc) &&
          (!q || `${a.nhan} ${a.dungO}`.toLowerCase().includes(q)),
      ),
    [ds, nhom, loc, q],
  );
  const soVe = ds.filter((a) => a.dangDung === 've').length;

  async function chon(a: Anh, loai: Loai) {
    if (a.dangDung === loai || dangDoi.has(a.id) || tienDo) return;
    setDangDoi((s) => new Set(s).add(a.id));
    try {
      await apiFetch<KetQua>(`/anh-thay-the/${a.id}`, { method: 'PATCH', body: JSON.stringify({ dangDung: loai }) });
      setDs((cu) => cu.map((x) => (x.id === a.id ? { ...x, dangDung: loai } : x)));
      await lamMoiTrangTuVung();
      toast.success(`"${a.nhan}": đang dùng ${loai === 've' ? 'ảnh vẽ' : 'ảnh cũ'}`);
    } catch (e) {
      toast.error('Đổi ảnh thất bại: ' + (e instanceof Error ? e.message : ''));
    } finally {
      setDangDoi((s) => {
        const n = new Set(s);
        n.delete(a.id);
        return n;
      });
    }
  }

  async function chonHet(loai: Loai) {
    const can = hien.filter((a) => a.dangDung !== loai);
    if (!can.length) return toast.info(`Các ảnh đang lọc đều đã dùng ${loai === 've' ? 'ảnh vẽ' : 'ảnh cũ'}`);
    if (!confirm(`Đổi ${can.length} ảnh đang lọc sang ${loai === 've' ? 'ẢNH VẼ' : 'ẢNH CŨ'}?`)) return;
    setTienDo({ xong: 0, tong: can.length });
    let xong = 0;
    try {
      for (let i = 0; i < can.length; i += MOI_LUOT) {
        const ids = can.slice(i, i + MOI_LUOT).map((a) => a.id);
        await apiFetch<KetQua>('/anh-thay-the/chon-nhieu', { method: 'POST', body: JSON.stringify({ ids, dangDung: loai }) });
        const daDoi = new Set(ids);
        setDs((cu) => cu.map((x) => (daDoi.has(x.id) ? { ...x, dangDung: loai } : x)));
        xong += ids.length;
        setTienDo({ xong, tong: can.length });
      }
      toast.success(`Đã đổi ${xong} ảnh sang ${loai === 've' ? 'ảnh vẽ' : 'ảnh cũ'}`);
    } catch (e) {
      toast.error(`Dừng ở ${xong}/${can.length} ảnh: ` + (e instanceof Error ? e.message : ''));
    } finally {
      await lamMoiTrangTuVung().catch(() => undefined);
      setTienDo(null);
    }
  }

  const nut = (on: boolean) =>
    `rounded-lg px-3 py-1.5 text-sm font-semibold ${on ? 'bg-[#1ea3cf] text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'}`;

  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-4">
        <h1 className="text-[28px] font-black leading-tight text-slate-900">Ảnh cũ / ảnh vẽ</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-500">
          Mỗi ảnh có hai bản: <b>ảnh cũ</b> (ảnh gốc) và <b>ảnh vẽ</b> (vẽ lại, không vướng bản quyền). Bấm vào bản muốn dùng: từ vựng, câu hỏi,
          đề thi và icon đang dùng ảnh đó sẽ đổi theo ngay.
        </p>
        <p className="mt-1 text-sm font-semibold text-emerald-600">
          Đang dùng ảnh vẽ: {soVe}/{ds.length} · ảnh cũ: {ds.length - soVe}
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={tim}
          onChange={(e) => setTim(e.target.value)}
          placeholder="Tìm theo từ, mã câu hỏi…"
          className="w-full max-w-xs rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1ea3cf]/40"
        />
        {[0, 1, 2].map((n) => (
          <button key={n} type="button" className={nut(nhom === n)} onClick={() => setNhom(n)}>
            {n ? TEN_NHOM[n] : 'Tất cả nhóm'}
          </button>
        ))}
        <span className="mx-1 h-6 w-px bg-slate-200" />
        {(['', 'cu', 've'] as const).map((l) => (
          <button key={l} type="button" className={nut(loc === l)} onClick={() => setLoc(l)}>
            {l === '' ? 'Mọi lựa chọn' : l === 'cu' ? 'Đang dùng ảnh cũ' : 'Đang dùng ảnh vẽ'}
          </button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
        <span className="text-sm text-slate-600">{hien.length} ảnh đang lọc:</span>
        <button
          type="button"
          disabled={!!tienDo}
          onClick={() => chonHet('cu')}
          className="rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 hover:bg-slate-100 disabled:opacity-50"
        >
          Dùng ảnh cũ cho tất cả
        </button>
        <button
          type="button"
          disabled={!!tienDo}
          onClick={() => chonHet('ve')}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          Dùng ảnh vẽ cho tất cả
        </button>
        {tienDo && (
          <span className="text-sm font-semibold text-[#0f6f8f]">
            Đang đổi {tienDo.xong}/{tienDo.tong}… đừng đóng trang
          </span>
        )}
      </div>

      {loi && (
        <p className="mb-4 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-200">
          Chưa tải được danh sách ({loi}). Kiểm tra backend đã có API <code>/api/anh-thay-the</code> và bảng anh_thay_the chưa.
        </p>
      )}

      {dangTai ? (
        <p className="text-slate-500">Đang tải…</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {hien.map((a) => {
            const ban = dangDoi.has(a.id);
            return (
              <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
                <div className="grid grid-cols-2 gap-2">
                  {(['cu', 've'] as const).map((l) => {
                    const on = a.dangDung === l;
                    return (
                      <button
                        key={l}
                        type="button"
                        disabled={ban || !!tienDo}
                        onClick={() => chon(a, l)}
                        title={on ? 'Đang dùng' : `Bấm để dùng ${l === 've' ? 'ảnh vẽ' : 'ảnh cũ'}`}
                        className={`relative overflow-hidden rounded-lg p-1 transition ${
                          on ? 'ring-[3px] ring-emerald-500' : 'opacity-60 ring-1 ring-slate-200 hover:opacity-100 hover:ring-slate-400'
                        } ${ban ? 'animate-pulse' : ''}`}
                      >
                        <div className="flex aspect-square items-center justify-center bg-[repeating-conic-gradient(#f3f4f6_0_25%,#fff_0_50%)] bg-[length:16px_16px]">
                          <img src={l === 'cu' ? a.urlCu : a.urlVe} alt="" loading="lazy" className="max-h-full max-w-full object-contain" />
                        </div>
                        <span
                          className={`mt-1 block rounded py-0.5 text-[11px] font-bold ${
                            on ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {l === 'cu' ? 'Ảnh cũ' : 'Ảnh vẽ'}
                          {on ? ' · đang dùng' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 text-sm font-bold text-slate-900">{a.nhan}</div>
                <div className="truncate text-xs text-slate-500" title={a.dungO}>
                  {a.dungO || 'chưa thấy dùng ở đâu'}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-6 text-xs text-slate-400">
        Đề in Tiếng Anh lớp 1–5 giữ ảnh trong file tĩnh: sau khi đổi, chạy <code>scripts/ta-de/cap-nhat-kho-anh.ts</code> (và tạo lại bản in) để đề
        theo ảnh mới.
      </p>
    </div>
  );
}
