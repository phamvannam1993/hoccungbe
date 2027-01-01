'use client';
// In cả một bộ đề trên trang danh sách /thi-lop-1…5 (chỉ admin, mọi môn kể cả Tiếng Anh), không cần mua gói / nhập mã.
// Dữ liệu đề nạp lười bằng import() khi bấm — khách thường không tải thêm gì. Bìa + từng đề sang trang mới, đáp án xếp sau cả bộ.
import { useCallback, useEffect, useState } from 'react';
import BanInPhieu from './BanInPhieu';
import { laAdmin } from './InDeAdmin';
import type { Phieu } from './kieu';

type TimDe = (slug: string) => Phieu | null;

const NAP: Record<string, () => Promise<TimDe>> = {
  '/thi-lop-1': () => import('./de').then((m) => m.deTheoSlug),
  '/thi-lop-2': () => import('../thi-lop-2/de').then((m) => m.deTheoSlug),
  '/thi-lop-3': () => import('../thi-lop-3/de').then((m) => m.deTheoSlug),
  '/thi-lop-4': () => import('../thi-lop-4/de').then((m) => m.deTheoSlug),
  '/thi-lop-5': () => import('../thi-lop-5/de').then((m) => m.deTheoSlug),
};

export default function InBoAdmin({ base, slugs, ten }: { base: string; slugs: string[]; ten: string }) {
  const [admin, setAdmin] = useState(false);
  const [ban, setBan] = useState<{ ds: Phieu[]; kemDapAn: boolean } | null>(null);
  const [dang, setDang] = useState(false);
  const [loi, setLoi] = useState('');
  const xong = useCallback(() => setBan(null), []);

  useEffect(() => setAdmin(laAdmin()), []);

  if (!admin || !NAP[base] || !slugs.length) return null;

  const bam = async (kemDapAn: boolean) => {
    if (dang) return;
    setDang(true);
    setLoi('');
    try {
      const tim = await NAP[base]();
      const ds = slugs.map(tim).filter((p): p is Phieu => !!p);
      if (!ds.length) throw new Error('Không tìm thấy đề');
      setBan({ ds, kemDapAn });
    } catch (e) {
      setLoi(e instanceof Error ? e.message : 'Không tải được bộ đề');
    } finally {
      setDang(false);
    }
  };

  return (
    <>
      <div className="mt-3 flex flex-wrap items-center gap-2 print:hidden">
        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-700">Admin</span>
        <button
          type="button"
          disabled={dang}
          onClick={() => bam(false)}
          className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-violet-700 disabled:opacity-60"
        >
          🖨️ In cả bộ {slugs.length} đề
        </button>
        <button
          type="button"
          disabled={dang}
          onClick={() => bam(true)}
          className="rounded-xl border border-violet-300 bg-white px-4 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50 disabled:opacity-60"
        >
          In cả bộ kèm đáp án
        </button>
        {dang ? <span className="text-sm font-semibold text-violet-700">Đang chuẩn bị bản in…</span> : null}
        {loi ? <span className="text-sm font-semibold text-rose-600">{loi} — bấm lại thử.</span> : null}
      </div>
      {ban ? (
        <BanInPhieu
          ds={ban.ds}
          kemDapAn={ban.kemDapAn}
          xong={xong}
          bia={
            <div style={{ paddingTop: '60mm', textAlign: 'center' }}>
              <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.3em', color: '#ec4899' }}>BÉ HAY HỌC</p>
              <h1 style={{ marginTop: 16, fontSize: 28, fontWeight: 900, color: '#1e293b' }}>{ten}</h1>
              <p style={{ marginTop: 24, fontSize: 16 }}>{ban.ds.length} đề{ban.kemDapAn ? ' · đáp án ở cuối bộ' : ''}</p>
            </div>
          }
        />
      ) : null}
    </>
  );
}
