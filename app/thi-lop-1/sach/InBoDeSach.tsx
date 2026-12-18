'use client';
// In cả bộ 20 đề sách cuối kì 1 (chỉ admin): tải lần lượt từng đề qua /api/admin/de-sach (máy chủ kiểm quyền), dựng bìa +
// 20 đề, mỗi đề bắt đầu trang mới, cỡ y như bản xem; kèm đáp án thì xếp sau cả bộ — như bản in các gói đề. Mỗi đề dùng seed cố định = số đề nên
// in lại nhiều lần vẫn ra cùng một bộ.
import { useCallback, useState } from 'react';
import BanInPhieu from '../BanInPhieu';
import type { Phieu } from '../kieu';
import { goiDeSach } from './token';

const SO_DE = 20;

async function taiCaBo(baoTien: (n: number) => void): Promise<Phieu[]> {
  const ds: Phieu[] = new Array(SO_DE);
  let xong = 0;
  let tiep = 1;
  // 4 đề một lúc: mỗi đề nhúng tranh nên khá nặng, gọi dồn 20 cái cùng lúc dễ chậm cả trang
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (tiep <= SO_DE) {
        const n = tiep++;
        const d = await goiDeSach<{ seed: number; phieu: Phieu }>(`?n=${n}&seed=${n}`);
        if (!d) throw new Error(`Không tải được đề ${n}`);
        ds[n - 1] = d.phieu;
        baoTien(++xong);
      }
    }),
  );
  return ds;
}

export default function InBoDeSach({ className = '' }: { className?: string }) {
  const [ban, setBan] = useState<{ ds: Phieu[]; kemDapAn: boolean } | null>(null);
  const [dang, setDang] = useState<number | null>(null); // số đề đã tải, null = không tải
  const [loi, setLoi] = useState('');
  const xong = useCallback(() => setBan(null), []);

  const bam = (kemDapAn: boolean) => {
    if (dang !== null) return;
    setLoi('');
    setDang(0);
    taiCaBo(setDang).then(
      (ds) => {
        setDang(null);
        setBan({ ds, kemDapAn });
      },
      (e: unknown) => {
        setDang(null);
        setLoi(e instanceof Error ? e.message : 'Không tải được bộ đề');
      },
    );
  };

  return (
    <>
      <div className={`flex flex-wrap items-center gap-2 print:hidden ${className}`}>
        <button
          type="button"
          disabled={dang !== null}
          onClick={() => bam(false)}
          className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-violet-700 disabled:opacity-60"
        >
          🖨️ In cả bộ {SO_DE} đề
        </button>
        <button
          type="button"
          disabled={dang !== null}
          onClick={() => bam(true)}
          className="rounded-xl border border-violet-300 bg-white px-4 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50 disabled:opacity-60"
        >
          In cả bộ kèm đáp án
        </button>
        {dang !== null ? <span className="text-sm font-semibold text-violet-700">Đang chuẩn bị bản in… {dang}/{SO_DE} đề</span> : null}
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
              <h1 style={{ marginTop: 16, fontSize: 30, fontWeight: 900, color: '#1e293b' }}>Đề kiểm tra cuối kì 1</h1>
              <p style={{ marginTop: 6, fontSize: 22, fontWeight: 700, color: '#475569' }}>Tiếng Việt lớp 1 – bản sách</p>
              <p style={{ marginTop: 24, fontSize: 16 }}>{SO_DE} đề{ban.kemDapAn ? ' · đáp án ở cuối bộ' : ''}</p>
            </div>
          }
        />
      ) : null}
    </>
  );
}
