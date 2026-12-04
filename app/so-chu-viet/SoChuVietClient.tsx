'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * So chữ viết với ô li — KHÔNG dùng AI: bố mẹ chụp trang vở, khớp lưới ô li lên dòng kẻ của vở,
 * chạm vào dòng con viết để hiện các mốc 2 / 3 / 4 / 5 li theo mẫu chữ tiểu học, rồi tự so.
 * "Viết chữ" là điểm yếu phụ huynh chọn nhiều thứ hai (32/128, 02/12/2026). Ảnh chỉ xử lý trên máy.
 */

const MOC = [
  { li: 2, mau: '#16a34a', chu: 'a ă â c e ê i m n o ô ơ u ư v x (r, s nhỉnh hơn 2 li)' },
  { li: 3, mau: '#0891b2', chu: 't' },
  { li: 4, mau: '#7c3aed', chu: 'd đ p q' },
  { li: 5, mau: '#db2777', chu: 'b g h k l y (và chữ hoa)' },
];

export default function SoChuVietClient() {
  const [anh, setAnh] = useState<string | null>(null);
  const [li, setLi] = useState(14); // khoảng cách 1 li (px trên ảnh hiển thị)
  const [lech, setLech] = useState(0); // dịch lưới lên/xuống
  const [dong, setDong] = useState<number | null>(null); // y của dòng kẻ chân đã chọn
  const [cao, setCao] = useState(0);
  const khung = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => () => {
    if (anh) URL.revokeObjectURL(anh);
  }, [anh]);

  const chon = (f?: File) => {
    if (!f) return;
    setAnh(URL.createObjectURL(f));
    setDong(null);
  };

  // Chạm vào ảnh → bắt dòng kẻ gần nhất của lưới làm dòng kẻ chân.
  const cham = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = khung.current?.getBoundingClientRect();
    if (!r) return;
    const y = e.clientY - r.top;
    const k = Math.round((y - lech) / li);
    setDong(lech + k * li);
  };

  const soDong = cao ? Math.ceil(cao / li) + 2 : 0;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-6">
      <header className="flex flex-col gap-1">
        <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Dành cho bố mẹ</span>
        <h1 className="kid-display text-3xl font-black text-slate-900">So chữ viết với ô li</h1>
        <p className="text-slate-600">Chụp thẳng trang vở của con, khớp lưới với dòng kẻ trong vở rồi chạm vào dòng con viết để xem chữ nào cao thấp chưa đúng.</p>
      </header>

      <label className="flex min-h-14 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50 font-extrabold text-pink-800">
        <input type="file" accept="image/*" capture="environment" className="sr-only" onChange={(e) => chon(e.target.files?.[0])} />
        📷 {anh ? 'Chụp / chọn ảnh khác' : 'Chụp trang vở'}
      </label>

      {anh && (
        <>
          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm font-bold text-slate-700" htmlFor="ol-li">
              Độ rộng 1 li: {li}px
              <input id="ol-li" type="range" min={4} max={48} step={0.5} value={li} onChange={(e) => setLi(Number(e.target.value))} />
            </label>
            <label className="flex flex-col gap-1 text-sm font-bold text-slate-700" htmlFor="ol-lech">
              Dịch lưới lên / xuống
              <input id="ol-lech" type="range" min={0} max={li * 4} step={0.5} value={lech} onChange={(e) => setLech(Number(e.target.value))} />
            </label>
            <p className="text-xs text-slate-500 sm:col-span-2">Kéo hai thanh cho các đường xanh nhạt trùng dòng kẻ trong vở (mỗi đường đậm cách nhau 4 li). Rồi chạm vào đường kẻ dưới chân chữ.</p>
          </div>

          <div ref={khung} onClick={cham} className="relative w-full cursor-crosshair overflow-hidden rounded-2xl border border-slate-200 bg-white" role="img" aria-label="Ảnh trang vở có lưới ô li">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={img} src={anh} alt="" className="block w-full select-none" onLoad={(e) => setCao(e.currentTarget.clientHeight)} draggable={false} />
            <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
              {Array.from({ length: soDong }, (_, k) => {
                const y = lech + k * li;
                const dam = k % 4 === 0;
                return <line key={k} x1="0" x2="100%" y1={y} y2={y} stroke={dam ? '#0ea5e9' : '#7dd3fc'} strokeOpacity={dam ? 0.9 : 0.55} strokeWidth={dam ? 1.6 : 0.8} />;
              })}
              {dong !== null && (
                <>
                  <line x1="0" x2="100%" y1={dong} y2={dong} stroke="#0f172a" strokeWidth={2} />
                  {MOC.map((m) => (
                    <g key={m.li}>
                      <line x1="0" x2="100%" y1={dong - m.li * li} y2={dong - m.li * li} stroke={m.mau} strokeWidth={2} strokeDasharray="6 4" />
                      <text x="6" y={dong - m.li * li - 3} fill={m.mau} fontSize="12" fontWeight="800" style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 3 }}>
                        {m.li} li
                      </text>
                    </g>
                  ))}
                </>
              )}
            </svg>
          </div>
        </>
      )}

      <section className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-4" aria-labelledby="ol-mau">
        <h2 id="ol-mau" className="font-extrabold">
          Chiều cao chữ thường theo mẫu chữ tiểu học
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm">
          {MOC.map((m) => (
            <li key={m.li} className="flex items-baseline gap-2">
              <span className="inline-block w-12 shrink-0 font-extrabold" style={{ color: m.mau }}>
                {m.li} li
              </span>
              <span>{m.chu}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500">Dấu thanh và dấu mũ nằm trên đầu chữ, không chạm vào dòng kẻ trên. Mỗi chữ cách nhau khoảng 1 thân chữ o. Khi cô có hướng dẫn riêng thì theo hướng dẫn của cô.</p>
      </section>
    </div>
  );
}
