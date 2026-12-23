'use client';

/* Ô "Bảng xếp hạng" ở cột phải trang khoá học: top 5 của kỳ + dòng hạng của con (luôn hiện kể cả ngoài top). */
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCurrentChildId } from '../../lib/childData';
import { anhMacDinh, dinhDiem, layXepHang, TEN_KY, type BangXepHang, type DongXepHang, type KyXepHang } from '../../lib/thiDau';

const MAU_HANG = ['#ca8a04', '#64748b', '#b45309'];
const NEN_HANG = ['#fff7d6', '#eef2f7', '#fdeee2'];

export function AnhBe({ ten, url, size = 40 }: { ten: string; url: string | null; size?: number }) {
  const src = url || anhMacDinh(ten);
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized={!!url}
      className="rounded-full object-cover shrink-0 border-2 border-white"
      style={{ width: size, height: size, boxShadow: '0 2px 0 rgba(0,0,0,0.08)' }}
    />
  );
}

function Dong({ d }: { d: DongXepHang }) {
  const top = d.hang <= 3;
  return (
    <li
      className="grid items-center gap-2.5 rounded-2xl px-2.5 py-2"
      style={{
        gridTemplateColumns: '28px 40px minmax(0,1fr) auto',
        background: d.laToi ? '#e6f7f5' : top ? NEN_HANG[d.hang - 1] : '#f8fafc',
        outline: d.laToi ? '2px solid #0f766e' : undefined,
      }}
    >
      <span className="text-center text-lg font-black kid-display" style={{ color: d.laToi ? '#0f766e' : top ? MAU_HANG[d.hang - 1] : '#94a3b8' }}>
        {d.hang}
      </span>
      <AnhBe ten={d.ten} url={d.avatarUrl} />
      <span className="min-w-0">
        <b className="block truncate text-sm font-black text-slate-800">{d.laToi ? `${d.ten} (con)` : d.ten}</b>
        <small className="text-xs text-slate-500">{d.soBaiTap} bài tập</small>
      </span>
      <span className="text-base font-black kid-display tabular-nums" style={{ color: d.laToi ? '#0f766e' : '#334155' }}>{dinhDiem(d.diem)}</span>
    </li>
  );
}

export default function BangXepHangKhoa({ slug, title }: { slug: string; title: string }) {
  const [ky, setKy] = useState<KyXepHang>('tuan');
  const [bang, setBang] = useState<BangXepHang | null>(null);
  const [loi, setLoi] = useState(false);

  useEffect(() => {
    let huy = false;
    layXepHang(slug, ky, getCurrentChildId(), 5)
      .then((b) => { if (!huy) { setBang(b); setLoi(false); } })
      .catch(() => { if (!huy) setLoi(true); });
    return () => { huy = true; };
  }, [slug, ky]);

  const toiNgoaiTop = bang?.toi && !bang.items.some((x) => x.laToi);

  return (
    <section className="bg-white rounded-3xl border-4 border-amber-200 overflow-hidden" style={{ boxShadow: '0 8px 30px rgba(255,159,69,0.18)' }} aria-labelledby="bxh-khoa">
      <div className="px-4 pt-4 pb-3" style={{ background: 'linear-gradient(135deg, #FF9F45, #FF6B9D)' }}>
        <p className="text-[11px] font-black uppercase tracking-widest text-white/90 kid-display">Bảng xếp hạng</p>
        <h2 id="bxh-khoa" className="text-lg font-black kid-display text-white leading-tight">{title}</h2>
        <div className="mt-2.5 flex gap-1.5" role="group" aria-label="Kỳ xếp hạng">
          {(['tuan', 'moi'] as KyXepHang[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKy(k)}
              aria-pressed={ky === k}
              className="rounded-full px-3 py-1 text-xs font-black transition"
              style={ky === k ? { background: '#fff', color: '#d6336c' } : { background: 'rgba(255,255,255,0.22)', color: '#fff' }}
            >
              {TEN_KY[k]}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3">
        {loi ? (
          <p className="px-2 py-6 text-center text-sm text-slate-500">Chưa tải được bảng xếp hạng. Thử lại sau nhé.</p>
        ) : !bang ? (
          <ul className="grid gap-1.5" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => <li key={i} className="h-14 rounded-2xl bg-slate-100 animate-pulse" />)}
          </ul>
        ) : bang.items.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-slate-500">
            {ky === 'tuan' ? 'Tuần này chưa bạn nào làm bài. Làm một bài tập là con đứng đầu bảng!' : 'Chưa có bạn nào làm bài trong khoá này.'}
          </p>
        ) : (
          <ol className="grid gap-1.5">
            {bang.items.map((d) => <Dong key={`${d.hang}-${d.ten}-${d.diem}`} d={d} />)}
            {toiNgoaiTop && bang.toi && (
              <>
                <li aria-hidden className="text-center text-xs font-black tracking-[0.3em] text-slate-400">• • •</li>
                <Dong d={{ ...bang.toi, laToi: true }} />
              </>
            )}
          </ol>
        )}

        {bang?.toi && bang.toi.banTren && (
          <p className="mt-2 px-1 text-xs font-bold text-teal-700">Còn {dinhDiem(bang.toi.conThieu)} điểm là vượt {bang.toi.banTren}.</p>
        )}
        {bang && !bang.toi && bang.items.length > 0 && (
          <p className="mt-2 px-1 text-xs font-bold text-slate-500">Con làm bài tập trong khoá là có tên trên bảng.</p>
        )}

        <div className="mt-3 flex items-center justify-between gap-2 px-1">
          <span className="text-xs text-slate-400">{bang && bang.tong >= 5 ? `${bang.tong} bạn` : ''}</span>
          <Link href={`/xep-hang?khoa=${encodeURIComponent(slug)}`} className="text-sm font-black text-purple-700 underline-offset-2 hover:underline">
            Xem bảng đầy đủ →
          </Link>
        </div>
      </div>
    </section>
  );
}
