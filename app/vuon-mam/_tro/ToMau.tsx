'use client';

// Tô màu tranh: bé chọn một tranh, chọn màu ở hộp bút rồi chạm vùng để đổ màu (tô thoải mái, không có đúng/sai).
// Tô hết các vùng thì nút "Xong rồi" sáng lên. Có nút gợi ý màu (tô sẵn theo màu gợi ý) cho bé nhỏ.

import { useEffect, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { MAU } from '../../lib/vuonMam';
import { TRANH, type HinhSvg, type Tranh } from '../../lib/vuonMamTranh';
import { NutLoa } from './chung';

const BUT = ['do', 'cam', 'vang', 'xanh-la', 'xanh-duong', 'tim', 'hong', 'nau', 'trang', 'den'] as const;

function Hinh({ h, ...p }: { h: HinhSvg } & React.SVGProps<SVGElement>) {
  const q = p as Record<string, unknown>;
  if (h.k === 'ellipse') return <ellipse cx={h.cx} cy={h.cy} rx={h.rx} ry={h.ry} {...q} />;
  if (h.k === 'circle') return <circle cx={h.cx} cy={h.cy} r={h.r} {...q} />;
  if (h.k === 'rect') return <rect x={h.x} y={h.y} width={h.w} height={h.h} rx={h.rx} {...q} />;
  if (h.k === 'polygon') return <polygon points={h.points} {...q} />;
  return <path d={h.d} {...q} />;
}

export function VeTranh({ t, mau, onCham, className }: { t: Tranh; mau: Record<string, string>; onCham?: (id: string) => void; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`Tranh ${t.ten}`}>
      {t.vung.map((v) => (
        <Hinh
          key={v.id}
          h={v}
          fill={mau[v.id] ?? '#ffffff'}
          stroke="#1e293b"
          strokeWidth={2.5}
          strokeLinejoin="round"
          onClick={onCham ? () => onCham(v.id) : undefined}
          style={onCham ? { cursor: 'pointer' } : undefined}
        />
      ))}
      {t.net?.map((n, k) => <Hinh key={k} h={n} fill={n.to ? '#1e293b' : 'none'} stroke="#1e293b" strokeWidth={2.5} strokeLinecap="round" pointerEvents="none" />)}
    </svg>
  );
}

export function ToMau({ tranh, onXong }: { tranh: string[]; onXong: () => void }) {
  const ds = TRANH.filter((t) => tranh.includes(t.ma));
  const [t, setT] = useState<Tranh | null>(null);
  const [but, setBut] = useState<string>('do');
  const [mau, setMau] = useState<Record<string, string>>({});
  const loi = t ? `Bé chọn màu rồi chạm vào tranh ${t.ten} để tô nhé!` : 'Bé thích tô tranh nào?';
  useEffect(() => {
    const x = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(x);
  }, [loi]);

  if (!t)
    return (
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <NutLoa onClick={() => speakText(loi)} />
          <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Bé chọn tranh</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {ds.map((x) => (
            <button key={x.ma} type="button" onClick={() => setT(x)} aria-label={`Tô ${x.ten}`} className="rounded-[24px] border-4 border-slate-200 bg-white p-2 shadow-[0_4px_0_#e2e8f0] active:translate-y-1">
              <VeTranh t={x} mau={{}} className="aspect-square w-full" />
            </button>
          ))}
        </div>
      </div>
    );

  const daTo = t.vung.filter((v) => mau[v.id]).length;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display flex-1 rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800">Tô {t.ten}</p>
        <button
          type="button"
          onClick={() => setMau(Object.fromEntries(t.vung.map((v) => [v.id, mau[v.id] ?? v.goiY])))}
          className="min-h-[56px] rounded-full border-2 border-amber-300 bg-amber-50 px-4 text-sm font-black text-amber-800"
        >
          Gợi ý màu
        </button>
      </div>
      <VeTranh
        t={t}
        mau={mau}
        onCham={(id) => {
          setMau((m) => ({ ...m, [id]: MAU[but].hex }));
        }}
        className="mx-auto aspect-square w-full max-w-sm rounded-[24px] bg-white shadow-[0_6px_0_#e2e8f0]"
      />
      <div className="flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Hộp bút màu">
        {BUT.map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={but === b}
            aria-label={MAU[b].ten}
            onClick={() => {
              setBut(b);
              speakText(MAU[b].ten);
            }}
            className={`h-14 w-14 rounded-full border-4 shadow-[0_3px_0_#0f172a1f] ${but === b ? 'scale-110 border-slate-800' : b === 'trang' ? 'border-slate-300' : 'border-white'}`}
            style={{ background: MAU[b].hex }}
          />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => setMau({})} className="min-h-[56px] rounded-full border-2 border-slate-200 bg-white px-5 font-black text-slate-600">
          Tô lại
        </button>
        <button
          type="button"
          disabled={daTo < t.vung.length}
          onClick={() => {
            speakText('Đẹp quá! Bé tô xong rồi!');
            setTimeout(onXong, 1200);
          }}
          className="kid-display min-h-[56px] rounded-full px-8 text-lg font-black text-white disabled:opacity-40"
          style={{ background: 'var(--brand-grad)' }}
        >
          Xong rồi ({daTo}/{t.vung.length})
        </button>
      </div>
    </div>
  );
}
