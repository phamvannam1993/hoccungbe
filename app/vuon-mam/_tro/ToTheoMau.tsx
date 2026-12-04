'use client';

// Dạng bài "Tô theo mẫu": nét cơ bản (đường SVG của Luyện viết chữ — NET_CO_BAN) hoặc chữ cái (phông chữ mẫu Andika)
// hiện mờ, bé dùng ngón tay tô lên. Tô phủ ≥ 70% hình mẫu và không lem quá nhiều ra ngoài thì tính là xong.

import { useCallback, useEffect, useRef, useState } from 'react';
import { speakText } from '../../components/edu/utils/speech';
import { NET_CO_BAN } from '../../lib/luyenViet';
import type { MauTo } from '../../lib/vuonMam';
import { ChamTienDo, CoChuMau, NutLoa } from './chung';

const KT = 600; // cạnh canvas (điểm ảnh bên trong)
const BUT = 46; // độ dày nét bút của bé
const NET_MAU = 0.34; // độ dày dải mẫu, tính theo ô li
const PHU_DU = 0.7; // phủ bao nhiêu phần hình mẫu thì xong
const LEM_TOI_DA = 0.35; // phần tô ra ngoài / diện tích ngoài hình tối đa
const MAU_BUT = ['#ff6b9d', '#a06cd5', '#4ecdc4', '#ff9f45'];

/** Vẽ hình mẫu lên ctx: `dac` = tô đặc (làm mặt nạ chấm điểm), không thì vẽ mờ + viền chấm cho bé nhìn. */
function veMau(ctx: CanvasRenderingContext2D, mau: MauTo, phong: string, dac: boolean) {
  ctx.save();
  if (mau.kieu === 'net') {
    const net = NET_CO_BAN.find((n) => n.ma === mau.ma);
    if (!net) return ctx.restore();
    const s = 220;
    ctx.setTransform(s, 0, 0, s, (KT - net.rong * s) / 2, KT / 2 + s);
    const p = new Path2D(net.d);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = NET_MAU;
    ctx.strokeStyle = dac ? '#000' : '#fde68a';
    ctx.stroke(p);
    if (!dac) {
      ctx.lineWidth = 0.03;
      ctx.setLineDash([0.07, 0.09]);
      ctx.strokeStyle = '#a16207';
      ctx.stroke(p);
      const m = net.d.match(/M\s*([-\d.]+)\s+([-\d.]+)/);
      if (m) {
        ctx.setLineDash([]);
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(Number(m[1]), Number(m[2]), 0.09, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    ctx.font = `400 400px ${phong}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const d = ctx.measureText(mau.chu);
    const y = KT / 2 + (d.actualBoundingBoxAscent - d.actualBoundingBoxDescent) / 2;
    ctx.fillStyle = dac ? '#000' : '#fde68a';
    ctx.fillText(mau.chu, KT / 2, y);
    if (!dac) {
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 9]);
      ctx.strokeStyle = '#a16207';
      ctx.strokeText(mau.chu, KT / 2, y);
    }
  }
  ctx.restore();
}

export function ToTheoMau({ mau, onXong }: { mau: MauTo[]; onXong: () => void }) {
  const [i, setI] = useState(0);
  const [mauBut, setMauBut] = useState(MAU_BUT[0]);
  const [xong, setXong] = useState(false);
  const nen = useRef<HTMLCanvasElement>(null);
  const to = useRef<HTMLCanvasElement>(null);
  const matNa = useRef<Uint8Array | null>(null);
  const dangTo = useRef<{ x: number; y: number } | null>(null);
  const m = mau[i];
  const loi = m.kieu === 'net' ? `Bé tô ${m.ten} nhé. Bắt đầu từ chấm xanh.` : `Bé tô ${m.ten} nhé.`;

  const ve = useCallback(async () => {
    const c = nen.current;
    const t = to.current;
    if (!c || !t) return;
    const phong = getComputedStyle(document.documentElement).getPropertyValue('--font-chu-mau').trim() || 'sans-serif';
    if (m.kieu === 'chu') await document.fonts?.load(`400 400px ${phong}`, m.chu).catch(() => undefined);
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, KT, KT);
    veMau(ctx, m, phong, false);
    t.getContext('2d')!.clearRect(0, 0, KT, KT);
    const an = document.createElement('canvas');
    an.width = an.height = KT;
    const actx = an.getContext('2d')!;
    veMau(actx, m, phong, true);
    const du = actx.getImageData(0, 0, KT, KT).data;
    const mn = new Uint8Array(KT * KT);
    for (let k = 0; k < mn.length; k++) mn[k] = du[k * 4 + 3] > 40 ? 1 : 0;
    matNa.current = mn;
  }, [m]);

  useEffect(() => {
    void ve();
    const t = setTimeout(() => speakText(loi), 250);
    return () => clearTimeout(t);
  }, [ve, m, loi]);

  const diem = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * KT, y: ((e.clientY - r.top) / r.height) * KT };
  };
  const net = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ctx = to.current!.getContext('2d')!;
    ctx.strokeStyle = mauBut;
    ctx.lineWidth = BUT;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };
  const cham = () => {
    const mn = matNa.current;
    const t = to.current;
    if (!mn || !t || xong) return;
    const du = t.getContext('2d')!.getImageData(0, 0, KT, KT).data;
    let trong = 0, phu = 0, ngoai = 0, toNgoai = 0;
    for (let y = 0; y < KT; y += 4)
      for (let x = 0; x < KT; x += 4) {
        const k = y * KT + x;
        const daTo = du[k * 4 + 3] > 40;
        if (mn[k]) { trong++; if (daTo) phu++; } else { ngoai++; if (daTo) toNgoai++; }
      }
    const tyPhu = trong ? phu / trong : 0;
    if (tyPhu >= PHU_DU && toNgoai / Math.max(ngoai, 1) <= LEM_TOI_DA) {
      setXong(true);
      speakText('Đẹp quá! Bé tô giỏi lắm!');
      setTimeout(() => {
        if (i + 1 < mau.length) {
          setXong(false);
          setI(i + 1);
        } else onXong();
      }, 1800);
    } else if (toNgoai / Math.max(ngoai, 1) > LEM_TOI_DA) {
      speakText('Mình tô vào trong hình thôi nhé. Bấm Tô lại để thử lần nữa.');
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <NutLoa onClick={() => speakText(loi)} />
        <p className="kid-display rounded-3xl border-2 border-slate-200 bg-white px-4 py-3 text-xl font-black text-slate-800 sm:text-2xl">
          <CoChuMau text={`Tô ${m.ten}`} />
        </p>
      </div>
      <div className={`relative mx-auto aspect-square w-full max-w-[420px] rounded-[32px] border-4 border-dashed bg-white ${xong ? 'vm-nay border-green-400' : 'border-amber-200'}`}>
        <canvas ref={nen} width={KT} height={KT} className="absolute inset-0 h-full w-full" aria-hidden />
        <canvas
          ref={to}
          width={KT}
          height={KT}
          className="absolute inset-0 h-full w-full touch-none"
          aria-label={`Bảng tô ${m.ten}. Dùng ngón tay hoặc chuột tô theo hình mờ.`}
          role="img"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const p = diem(e);
            dangTo.current = p;
            net(p, p);
          }}
          onPointerMove={(e) => {
            if (!dangTo.current) return;
            const p = diem(e);
            net(dangTo.current, p);
            dangTo.current = p;
          }}
          onPointerUp={() => {
            dangTo.current = null;
            cham();
          }}
          onPointerCancel={() => (dangTo.current = null)}
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {MAU_BUT.map((c) => (
          <button
            key={c}
            type="button"
            aria-label="Đổi màu bút"
            aria-pressed={mauBut === c}
            onClick={() => setMauBut(c)}
            className={`h-12 w-12 rounded-full border-4 ${mauBut === c ? 'border-slate-700' : 'border-white'} shadow`}
            style={{ background: c }}
          />
        ))}
        <button type="button" onClick={() => void ve()} className="kid-display ml-2 min-h-[48px] rounded-full border-2 border-slate-200 bg-white px-5 text-lg font-black text-slate-700">
          Tô lại
        </button>
      </div>
      <ChamTienDo tong={mau.length} hienTai={i} />
    </div>
  );
}
