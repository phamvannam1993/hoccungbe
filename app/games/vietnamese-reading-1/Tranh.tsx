// Hình vẽ SVG cho trò "Vần khó và đọc hiểu" — theo bộ nét của bản vẽ kỳ 2: đồ vật bo tròn, gradient,
// vệt sáng, bóng đổ mềm. Không dùng hook để BieuTuongMan chạy được ở server.

import type { ReactNode } from 'react';
import type { MaSvg, Tranh } from './data';

const INK = '#2b2140';

/** Gradient dùng chung (id cố định, trùng id giữa các SVG vẫn trỏ cùng một định nghĩa). */
export function Defs() {
  return (
    <defs>
      <linearGradient id="vr-pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff95ba" /><stop offset="1" stopColor="#ff4f88" /></linearGradient>
      <linearGradient id="vr-pur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c39af5" /><stop offset="1" stopColor="#8a4fd2" /></linearGradient>
      <linearGradient id="vr-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7bc9ff" /><stop offset="1" stopColor="#2a8be6" /></linearGradient>
      <linearGradient id="vr-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe07a" /><stop offset="1" stopColor="#ffb21a" /></linearGradient>
      <linearGradient id="vr-mint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fe6c2" /><stop offset="1" stopColor="#16ad80" /></linearGradient>
      <linearGradient id="vr-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffab88" /><stop offset="1" stopColor="#ff6233" /></linearGradient>
      <linearGradient id="vr-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d49a5e" /><stop offset="1" stopColor="#a86b36" /></linearGradient>
      <linearGradient id="vr-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <linearGradient id="vr-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd3ff" /><stop offset="1" stopColor="#4fb0f0" /></linearGradient>
      <radialGradient id="vr-rO" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#ffd27a" /><stop offset=".6" stopColor="#ff9a1f" /><stop offset="1" stopColor="#e06b00" /></radialGradient>
      <radialGradient id="vr-rG" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#9df07a" /><stop offset=".6" stopColor="#4fbf3a" /><stop offset="1" stopColor="#2f8f25" /></radialGradient>
      <radialGradient id="vr-rW" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e9e1ef" /></radialGradient>
      <radialGradient id="vr-rB" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#d9a06a" /><stop offset="1" stopColor="#9a6234" /></radialGradient>
      <radialGradient id="vr-rBl" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#8fd0ff" /><stop offset="1" stopColor="#2a86dc" /></radialGradient>
      <radialGradient id="vr-rP" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffc0d6" /><stop offset="1" stopColor="#e0457c" /></radialGradient>
      <radialGradient id="vr-rY" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff2a8" /><stop offset=".6" stopColor="#ffc531" /><stop offset="1" stopColor="#e89a00" /></radialGradient>
    </defs>
  );
}

const g = (id: string) => `url(#vr-${id})`;
const Bong = ({ x, y, w, o = 0.16 }: { x: number; y: number; w: number; o?: number }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill={`rgba(70,30,90,${o})`} />
);
const Mat = ({ x, y, r = 3 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <circle cx={x + r * 0.25} cy={y + r * 0.15} r={r * 0.55} fill={INK} />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.2} fill="#fff" />
  </g>
);

function Hoa({ mau = 'pink' }: { mau?: string }) {
  return (
    <g>
      <Bong x={50} y={92} w={22} />
      <path d="M50 50 V90" stroke="#3f9e36" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx={38} cy={76} rx={12} ry={5.5} fill={g('rG')} transform="rotate(-30 38 76)" />
      <ellipse cx={62} cy={70} rx={11} ry={5} fill={g('rG')} transform="rotate(30 62 70)" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={50} cy={24} rx={11} ry={16} fill={g(mau)} transform={`rotate(${a} 50 40)`} />
      ))}
      <circle cx={50} cy={40} r={10} fill={g('sun')} />
      <ellipse cx={46} cy={36} rx={3.5} ry={2.2} fill="rgba(255,255,255,.7)" />
    </g>
  );
}

function Hue() {
  return (
    <g>
      <Bong x={50} y={94} w={20} />
      <path d="M50 30 V92" stroke="#3f9e36" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 92 q-22 -20 -18 -44 q8 18 18 40z" fill={g('rG')} />
      {[[50, 22, 0], [36, 44, -30], [64, 50, 30]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 14 q-14 -8 -10 -22 q6 6 10 6 q4 0 10 -6 q4 14 -10 22z" fill={g('rW')} stroke="#d9cde2" strokeWidth="1.2" />
          <circle cx={0} cy={4} r={2.2} fill="#ffc531" />
        </g>
      ))}
    </g>
  );
}

function Loa() {
  return (
    <g>
      <Bong x={46} y={88} w={26} />
      <path d="M14 38 h16 l26 -22 v68 l-26 -22 h-16 z" fill={g('blue')} stroke="#1f6fc0" strokeWidth="2" strokeLinejoin="round" />
      <path d="M18 41 h10 l20 -16 v12 h-30z" fill={g('gloss')} />
      {[14, 26].map((r) => (
        <path key={r} d={`M64 ${50 - r} a${r} ${r} 0 0 1 0 ${r * 2}`} stroke="#2f93ea" strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
}

function Tau() {
  return (
    <g>
      <Bong x={50} y={88} w={40} />
      <rect x={6} y={84} width={88} height={4} rx={2} fill="#8a6a52" />
      <rect x={12} y={36} width={76} height={40} rx={9} fill={g('pink')} />
      <rect x={16} y={38} width={68} height={12} rx={6} fill={g('gloss')} />
      {[20, 42, 64].map((x) => <rect key={x} x={x} y={46} width={16} height={14} rx={3} fill="#cfefff" />)}
      {[26, 74].map((x) => (
        <g key={x}><circle cx={x} cy={80} r={8} fill="#4a3a5a" /><circle cx={x} cy={80} r={3} fill="#c9bfd6" /></g>
      ))}
    </g>
  );
}

function Thuyen() {
  return (
    <g>
      <rect x={0} y={74} width={100} height={26} fill={g('water')} />
      <path d="M4 80 q12 -5 24 0 t24 0 t24 0 t24 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
      <path d="M14 66 h72 l-12 18 h-48z" fill={g('wood')} />
      <path d="M50 66 V14" stroke="#8a5a2e" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M53 18 v46 h30z" fill="#fff" stroke="#e6dcf2" strokeWidth="1.5" />
      <path d="M47 24 v40 h-26z" fill={g('pink')} />
    </g>
  );
}

function TauThuy() {
  return (
    <g>
      <rect x={0} y={72} width={100} height={28} fill={g('water')} />
      <path d="M8 56 h84 l-10 24 h-64z" fill={g('blue')} />
      <rect x={24} y={38} width={48} height={20} rx={4} fill="#fff" stroke="#e6dcf2" />
      {[30, 44, 58].map((x) => <circle key={x} cx={x + 4} cy={48} r={3.5} fill="#7bc9ff" />)}
      <rect x={56} y={20} width={12} height={20} rx={2} fill={g('or')} />
      <path d="M10 62 h80" stroke="#fff" strokeWidth="2" opacity=".6" />
    </g>
  );
}

function Khoai() {
  return (
    <g>
      <Bong x={50} y={84} w={30} />
      <path d="M16 56 q4 -26 34 -26 q34 2 36 28 q-2 22 -36 22 q-36 0 -34 -24z" fill="#a0523f" />
      <path d="M22 52 q6 -16 28 -16" stroke="rgba(255,255,255,.35)" strokeWidth="5" fill="none" strokeLinecap="round" />
      {[[34, 60], [58, 50], [66, 66]].map(([x, y]) => <path key={x} d={`M${x} ${y} q4 -2 8 0`} stroke="#6b2f22" strokeWidth="1.6" fill="none" />)}
      <path d="M84 50 q8 -4 10 -12" stroke="#6b3d1a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Xoai() {
  return (
    <g>
      <Bong x={50} y={88} w={28} />
      <path d="M50 20 q34 4 30 40 q-4 26 -32 26 q-28 -2 -26 -28 q2 -20 14 -28 q6 -6 14 -10z" fill={g('rY')} />
      <ellipse cx={42} cy={40} rx={7} ry={4} fill="rgba(255,255,255,.6)" transform="rotate(-30 42 40)" />
      <path d="M50 20 q2 -8 8 -10" stroke="#6b3d1a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <ellipse cx={64} cy={12} rx={10} ry={4.5} fill={g('rG')} transform="rotate(-20 64 12)" />
    </g>
  );
}

function HoaSi() {
  return (
    <g>
      <Bong x={50} y={88} w={32} />
      <path d="M50 18 q36 0 38 30 q2 22 -20 22 q-8 0 -8 8 q0 10 -12 10 q-34 0 -34 -34 q0 -36 36 -36z" fill="#ffe6c4" stroke="#d9b48a" strokeWidth="2" />
      <ellipse cx={62} cy={62} rx={6} ry={5} fill="#fff" />
      {[[30, 40, 'pink'], [44, 30, 'blue'], [62, 32, 'mint'], [74, 46, 'sun'], [32, 58, 'pur']].map(([x, y, c]) => (
        <circle key={String(c)} cx={Number(x)} cy={Number(y)} r={7} fill={g(String(c))} />
      ))}
      <path d="M86 12 L58 56" stroke="#a86b36" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 56 l-4 8 l8 -4z" fill={g('pink')} />
    </g>
  );
}

function Ao() {
  return (
    <g>
      <Bong x={50} y={92} w={30} />
      <path d="M34 14 l-24 14 l8 22 l10 -4 v42 h44 v-42 l10 4 l8 -22 l-24 -14 q-6 10 -16 10 q-10 0 -16 -10z" fill={g('or')} stroke="#d8501f" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 24 V88" stroke="#d8501f" strokeWidth="2" />
      {[40, 54, 68].map((y) => <circle key={y} cx={50} cy={y} r={2.6} fill="#fff" />)}
      <rect x={32} y={60} width={12} height={10} rx={2} fill="rgba(0,0,0,.12)" />
      <rect x={56} y={60} width={12} height={10} rx={2} fill="rgba(0,0,0,.12)" />
    </g>
  );
}

function Star({ cx, cy, r, fill }: { cx: number; cy: number; r: number; fill: string }) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += `${i ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }
  return <path d={`${d}Z`} fill={fill} strokeLinejoin="round" />;
}

function HuyHieu() {
  return (
    <g>
      <path d="M38 8 l-8 30 h10 l6 -30z M62 8 l8 30 h-10 l-6 -30z" fill={g('blue')} />
      <Bong x={50} y={92} w={22} />
      <circle cx={50} cy={60} r={28} fill={g('rY')} stroke="#d99400" strokeWidth="2" />
      <circle cx={50} cy={60} r={20} fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />
      <Star cx={50} cy={60} r={14} fill="#fff" />
    </g>
  );
}

function Trang() {
  return (
    <g>
      <rect x={0} y={0} width={100} height={100} rx={16} fill="#3b3470" />
      {[[16, 20], [82, 18], [76, 80], [20, 78], [88, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.8} fill="#fff" />)}
      <path d="M58 14 a36 36 0 1 0 0 72 a28 28 0 1 1 0 -72z" fill={g('sun')} />
      <ellipse cx={34} cy={40} rx={4} ry={7} fill="rgba(255,255,255,.5)" transform="rotate(20 34 40)" />
    </g>
  );
}

function Tuyet() {
  return (
    <g>
      <circle cx={50} cy={50} r={44} fill="#e7f4ff" />
      <g stroke="#2f93ea" strokeWidth="4.5" strokeLinecap="round">
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a} 50 50)`}>
            <path d="M50 14 V86" />
            <path d="M42 22 L50 30 L58 22 M42 78 L50 70 L58 78" fill="none" />
          </g>
        ))}
      </g>
      <circle cx={50} cy={50} r={6} fill="#fff" stroke="#2f93ea" strokeWidth="3" />
    </g>
  );
}

function Huou() {
  return (
    <g>
      <Bong x={50} y={92} w={30} />
      {[34, 44, 62, 72].map((x) => <rect key={x} x={x} y={62} width={6} height={28} rx={3} fill="#9a6234" />)}
      <ellipse cx={52} cy={60} rx={28} ry={16} fill={g('rB')} />
      {[[40, 56], [56, 52], [64, 62]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.6} fill="#f6d6b0" />)}
      <path d="M72 52 q6 -14 4 -26" stroke="#9a6234" strokeWidth="10" strokeLinecap="round" fill="none" />
      <ellipse cx={80} cy={24} rx={10} ry={8} fill={g('rB')} />
      <path d="M74 16 l-6 -12 M72 10 l-6 2 M86 16 l4 -12 M88 8 l6 0" stroke="#6b3d1a" strokeWidth="2.4" strokeLinecap="round" />
      <Mat x={82} y={22} r={2.6} />
      <circle cx={89} cy={27} r={2.2} fill={INK} />
    </g>
  );
}

function Chim({ than = 'rBl', bung = '#fff' }: { than?: string; bung?: string }) {
  return (
    <g>
      <path d="M20 86 h60" stroke="#8a5a2e" strokeWidth="4" strokeLinecap="round" />
      <Bong x={50} y={84} w={20} o={0.1} />
      <path d="M28 56 l-20 -8 l8 18z" fill={g(than)} />
      <ellipse cx={48} cy={58} rx={24} ry={20} fill={g(than)} />
      <ellipse cx={52} cy={66} rx={14} ry={10} fill={bung} />
      <path d="M36 52 q10 -6 18 6 q-12 4 -18 -6z" fill="rgba(0,0,0,.15)" />
      <path d="M70 48 l14 4 l-14 6z" fill="#ffa41b" />
      <Mat x={62} y={46} r={4} />
      <path d="M44 78 v8 M54 78 v8" stroke="#ffa41b" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

function DienThoai() {
  return (
    <g>
      <Bong x={50} y={94} w={22} />
      <rect x={28} y={8} width={44} height={82} rx={9} fill={g('pur')} />
      <rect x={32} y={16} width={36} height={60} rx={4} fill="#eaf6ff" />
      <rect x={34} y={18} width={32} height={20} rx={3} fill={g('gloss')} />
      <circle cx={50} cy={83} r={3.5} fill="#fff" opacity=".8" />
      <path d="M44 44 q2 -4 6 -2 l2 4 q-1 3 -3 3 q2 5 6 7 q1 -2 3 -3 l4 2 q2 4 -2 6 q-10 0 -16 -17z" fill="#1fb487" />
    </g>
  );
}

/* ─── thêm cho bậc Vừa/Khó (từ chưa có ảnh trong kho) ─── */

function CanhDao() {
  return (
    <g>
      <circle cx={50} cy={50} r={46} fill="#fff1f6" />
      <path d="M10 82 Q40 62 60 44 T92 14" stroke="#8a5a2e" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M44 56 q-6 -14 -20 -16" stroke="#8a5a2e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {[[26, 40], [48, 50], [64, 38], [80, 24], [36, 66], [72, 52]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={x} cy={y - 6} rx={4.2} ry={6} fill={g('pink')} transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <circle cx={x} cy={y} r={2.6} fill="#ffc531" />
        </g>
      ))}
      <ellipse cx={56} cy={62} rx={7} ry={3.2} fill={g('rG')} transform="rotate(-30 56 62)" />
    </g>
  );
}

function Dem() {
  return (
    <g>
      <rect x={0} y={0} width={100} height={100} rx={16} fill="#2c2760" />
      {[[14, 16], [40, 10], [86, 30], [70, 12], [20, 44]].map(([x, y]) => <Star key={`${x}-${y}`} cx={x} cy={y} r={3.6} fill="#ffe07a" />)}
      <circle cx={74} cy={46} r={14} fill={g('sun')} />
      <circle cx={80} cy={41} r={12} fill="#2c2760" />
      <path d="M8 96 V62 l18 -14 l18 14 V96z" fill="#4b4390" />
      <path d="M50 96 V68 l16 -12 l16 12 V96z" fill="#5a51a6" />
      <rect x={18} y={70} width={10} height={10} rx={2} fill="#ffd84d" />
      <rect x={60} y={76} width={9} height={9} rx={2} fill="#3b3470" />
    </g>
  );
}

function ChongChong() {
  const canh = [['pink', 0], ['blue', 90], ['sun', 180], ['mint', 270]] as const;
  return (
    <g>
      <Bong x={50} y={94} w={16} />
      <path d="M50 50 V94" stroke="#a86b36" strokeWidth="4.5" strokeLinecap="round" />
      {canh.map(([c, a]) => (
        <path key={a} d="M50 50 L50 14 Q70 22 50 50z" fill={g(c)} transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx={50} cy={50} r={5} fill="#fff" stroke="#d9cde2" strokeWidth="1.5" />
      <path d="M78 20 q8 6 6 16 M22 80 q-8 -6 -6 -16" stroke="#9157d6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function BangToan() {
  return (
    <g>
      <Bong x={50} y={92} w={36} />
      <rect x={8} y={14} width={84} height={64} rx={8} fill="#a86b36" />
      <rect x={13} y={19} width={74} height={54} rx={5} fill="#2f7d5b" />
      <text x={50} y={48} textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontWeight={800} fontSize={24} fill="#fff">1 + 2 = 3</text>
      <rect x={60} y={80} width={20} height={5} rx={2} fill="#fff" />
    </g>
  );
}

function Quat() {
  const mau = ['pink', 'sun', 'blue', 'mint', 'pur', 'or'];
  return (
    <g>
      <Bong x={50} y={92} w={18} />
      {mau.map((c, i) => (
        <path key={c} d="M50 84 L30 18 Q40 12 50 12 z" fill={g(c)} stroke="#fff" strokeWidth="1.5" transform={`rotate(${-50 + i * 20} 50 84)`} />
      ))}
      <circle cx={50} cy={84} r={5} fill="#8a5a2e" />
    </g>
  );
}

function ChoAnh() {
  return (
    <g>
      <rect x={8} y={8} width={84} height={84} rx={18} fill="#f4eefb" />
      <circle cx={36} cy={38} r={8} fill="#e1d3f2" />
      <path d="M16 80 l22 -24 l14 14 l12 -10 l20 20z" fill="#e1d3f2" />
    </g>
  );
}

export function HinhSvg({ ma, size = 90 }: { ma?: MaSvg; size?: number }) {
  const ve = () => {
    switch (ma) {
      case 'hoa': return <Hoa />;
      case 'hue': return <Hue />;
      case 'loa': return <Loa />;
      case 'tau': return <Tau />;
      case 'thuyen': return <Thuyen />;
      case 'tauThuy': return <TauThuy />;
      case 'khoai': return <Khoai />;
      case 'xoai': return <Xoai />;
      case 'hoaSi': return <HoaSi />;
      case 'ao': return <Ao />;
      case 'huyHieu': return <HuyHieu />;
      case 'trang': return <Trang />;
      case 'tuyet': return <Tuyet />;
      case 'huou': return <Huou />;
      case 'chim': return <Chim than="pur" bung="#fff" />;
      case 'chimXanh': return <Chim than="rG" bung="#fff2a8" />;
      case 'dienThoai': return <DienThoai />;
      case 'canhDao': return <CanhDao />;
      case 'dem': return <Dem />;
      case 'chongChong': return <ChongChong />;
      case 'bangToan': return <BangToan />;
      case 'quat': return <Quat />;
      default: return <ChoAnh />;
    }
  };
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <Defs />
      {ve()}
    </svg>
  );
}

/** Ảnh kho từ vựng nếu có (nền trắng → đặt trên nền trắng), không thì SVG. */
export function AnhTranh({ tranh, anh, size = 90, className }: { tranh: Tranh; anh: Record<string, string>; size?: number; className?: string }) {
  const url = tranh.anh ? anh[tranh.anh] : undefined;
  if (url && /^https?:\/\//i.test(url)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={url} alt={tranh.ten} width={size} height={size} className={className} style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} draggable={false} />
    );
  }
  return <HinhSvg ma={tranh.svg} size={size} />;
}

/* ─────────── đồ vật của màn ─────────── */

const MAU_CA: [string, string][] = [['rO', 'or'], ['rP', 'pink'], ['rBl', 'blue'], ['rY', 'sun'], ['rG', 'mint']];

export function Ca({ mau = 0, size = 96 }: { mau?: number; size?: number }) {
  const [than, duoi] = MAU_CA[mau % MAU_CA.length];
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 100 62" aria-hidden>
      <Defs />
      <Bong x={46} y={56} w={30} o={0.12} />
      <path d="M72 30 l24 -18 v36z" fill={g(duoi)} />
      <ellipse cx={44} cy={30} rx={34} ry={22} fill={g(than)} />
      <path d="M36 9 q12 -12 24 0z" fill={g(duoi)} />
      <ellipse cx={38} cy={20} rx={14} ry={5} fill="rgba(255,255,255,.35)" />
      <Mat x={24} y={26} r={6} />
      <path d="M12 36 q5 4 9 0" stroke="rgba(0,0,0,.35)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M52 22 q6 8 0 16 M62 24 q5 6 0 12" stroke="rgba(255,255,255,.5)" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function LoaTo({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <Defs />
      <Loa />
    </svg>
  );
}

export function Mic({ size = 70, dangNghe = false }: { size?: number; dangNghe?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <Defs />
      <rect x={34} y={8} width={32} height={52} rx={16} fill={g(dangNghe ? 'mint' : 'pink')} />
      <rect x={39} y={12} width={11} height={20} rx={5} fill={g('gloss')} />
      <path d="M24 44 q0 30 26 30 q26 0 26 -30" stroke="#6c6282" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x={47} y={72} width={6} height={14} rx={2} fill="#6c6282" />
      <rect x={32} y={84} width={36} height={7} rx={3.5} fill="#6c6282" />
    </svg>
  );
}

export function TaiNghe({ size = 70 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <Defs />
      <path d="M16 60 a34 34 0 0 1 68 0" stroke="#9157d6" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x={8} y={52} width={20} height={36} rx={9} fill={g('pur')} />
      <rect x={72} y={52} width={20} height={36} rx={9} fill={g('pur')} />
      <rect x={11} y={55} width={8} height={14} rx={4} fill={g('gloss')} />
    </svg>
  );
}

/** Cổng chính tả: hai cột, vòm và biển tròn mang chữ (k, c, gh…). */
export function Cong({ chu, mau, size = 150 }: { chu: string; mau: 'pink' | 'blue'; size?: number }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 120 96" aria-hidden>
      <Defs />
      <Bong x={60} y={92} w={50} o={0.12} />
      <rect x={12} y={36} width={14} height={56} rx={4} fill={g(mau)} />
      <rect x={94} y={36} width={14} height={56} rx={4} fill={g(mau)} />
      <rect x={15} y={38} width={5} height={50} rx={2} fill={g('gloss')} />
      <path d="M8 42 q52 -46 104 0 v10 q-52 -38 -104 0z" fill={g(mau)} />
      <circle cx={60} cy={22} r={20} fill={g(mau)} stroke="#fff" strokeWidth="3" />
      <text x={60} y={23} textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontWeight={800} fontSize={chu.length > 2 ? 18 : 24} fill="#fff">{chu}</text>
    </svg>
  );
}

/** Tay chỉ (bản vẽ: finger) — dùng cho gợi ý. */
export function NgonTay({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <circle cx={12} cy={12} r={11} fill="rgba(255,92,146,.22)" />
      <circle cx={12} cy={12} r={6} fill="rgba(255,92,146,.4)" />
      <path d="M16 16 l10 3 q6 2 4 8 l-3 9 q-2 5 -8 4 l-8 -2 q-4 -1 -3 -5 z" fill="#ffd9bf" stroke="#d79a74" strokeWidth="1.2" />
    </svg>
  );
}

/* ─────────── biểu tượng trang chọn màn ─────────── */

export function BieuTuongMan(ma: string) {
  const khung = (inner: ReactNode, vb = '0 0 100 64') => (
    <svg width={100} height={64} viewBox={vb} aria-hidden>
      <Defs />
      {inner}
    </svg>
  );
  const o = (x: number, y: number, w: number, h: number, mau: string, chu: string, z = 20) => (
    <g>
      <rect x={x} y={y + 3} width={w} height={h} rx={8} fill="rgba(60,20,80,.2)" />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={g(mau)} />
      <rect x={x + 3} y={y + 2} width={w - 6} height={h * 0.4} rx={6} fill={g('gloss')} />
      <text x={x + w / 2} y={y + h / 2 + 1} textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontWeight={800} fontSize={z} fill="#fff">{chu}</text>
    </g>
  );
  switch (ma) {
    case 'ghep-van':
      return khung(<>{o(4, 14, 26, 32, 'pink', 'h')}<text x={38} y={31} fontSize={18} fontWeight={800} fill={INK} textAnchor="middle" dominantBaseline="central">+</text>{o(46, 14, 34, 32, 'blue', 'oa', 17)}<g transform="translate(78 8) scale(.34)"><Hoa /></g></>);
    case 'cau-ca':
      return khung(<><rect x={0} y={30} width={100} height={34} rx={8} fill={g('water')} /><path d="M20 4 L70 2 M70 2 V34" stroke="#8a5a2e" strokeWidth="2.5" /><g transform="translate(44 30) scale(.5)"><path d="M72 30 l24 -18 v36z" fill={g('or')} /><ellipse cx={44} cy={30} rx={34} ry={22} fill={g('rO')} /><Mat x={24} y={26} r={6} /></g><rect x={4} y={8} width={30} height={14} rx={7} fill="#fff" /><text x={19} y={15.5} fontSize={9} fontWeight={800} fill="#c2570c" textAnchor="middle" dominantBaseline="central">oa</text></>);
    case 'nghe-van':
      return khung(<><g transform="translate(0 6) scale(.5)"><Loa /></g><rect x={50} y={8} width={46} height={48} rx={8} fill="#fff" stroke="#ff5c92" strokeWidth="2.5" /><g transform="translate(51 10) scale(.44)"><Thuyen /></g></>);
    case 'doc-doan':
      return khung(<><rect x={6} y={4} width={88} height={34} rx={8} fill="#fff" /><rect x={12} y={12} width={50} height={6} rx={3} fill="#ffb27a" /><rect x={12} y={24} width={70} height={6} rx={3} fill="#d9cde2" /><rect x={10} y={44} width={38} height={16} rx={8} fill={g('pink')} /><rect x={54} y={44} width={38} height={16} rx={8} fill="#fff" /></>);
    case 'be-doc':
      return khung(<><g transform="translate(0 0) scale(.64)"><rect x={34} y={8} width={32} height={52} rx={16} fill={g('pink')} /><path d="M24 44 q0 30 26 30 q26 0 26 -30" stroke="#6c6282" strokeWidth="5" fill="none" /><rect x={47} y={72} width={6} height={14} fill="#6c6282" /></g><rect x={50} y={10} width={48} height={40} rx={8} fill="#fff" /><text x={62} y={24} fontSize={12} fontWeight={800} fill="#16ad80" textAnchor="middle" dominantBaseline="central">bà</text><text x={84} y={24} fontSize={12} fontWeight={800} fill="#ff9a1f" textAnchor="middle" dominantBaseline="central">bé</text><path d="M76 33 h16" stroke="#ff9a1f" strokeWidth="2.5" strokeDasharray="3 3" /></>);
    case 'nghe-viet':
      return khung(<><rect x={30} y={4} width={66} height={40} rx={7} fill="#fff" />{[14, 24, 34].map((y) => <line key={y} x1={34} y1={y} x2={92} y2={y} stroke="#dbe9f7" />)}<line x1={42} y1={6} x2={42} y2={42} stroke="#ffb3c8" /><text x={66} y={25} fontSize={14} fontWeight={800} fill="#2f5fae" textAnchor="middle" dominantBaseline="central">chợ</text><g transform="translate(-2 18) scale(.36)"><path d="M16 60 a34 34 0 0 1 68 0" stroke="#9157d6" strokeWidth="8" fill="none" /><rect x={8} y={52} width={20} height={36} rx={9} fill={g('pur')} /><rect x={72} y={52} width={20} height={36} rx={9} fill={g('pur')} /></g>{o(34, 48, 26, 14, 'mint', 'chợ', 9)}{o(66, 48, 26, 14, 'sun', 'trợ', 9)}</>);
    case 'cong-chinh-ta':
      return khung(<><g transform="translate(0 2) scale(.42)"><rect x={12} y={36} width={14} height={56} rx={4} fill={g('pink')} /><rect x={94} y={36} width={14} height={56} rx={4} fill={g('pink')} /><path d="M8 42 q52 -46 104 0 v10 q-52 -38 -104 0z" fill={g('pink')} /><circle cx={60} cy={22} r={20} fill={g('pink')} /><text x={60} y={23} textAnchor="middle" dominantBaseline="central" fontSize={24} fontWeight={800} fill="#fff">k</text></g><g transform="translate(50 2) scale(.42)"><rect x={12} y={36} width={14} height={56} rx={4} fill={g('blue')} /><rect x={94} y={36} width={14} height={56} rx={4} fill={g('blue')} /><path d="M8 42 q52 -46 104 0 v10 q-52 -38 -104 0z" fill={g('blue')} /><circle cx={60} cy={22} r={20} fill={g('blue')} /><text x={60} y={23} textAnchor="middle" dominantBaseline="central" fontSize={24} fontWeight={800} fill="#fff">c</text></g></>);
    default:
      return null;
  }
}
