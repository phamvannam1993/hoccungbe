// Tranh SVG của trò "Viết câu và kể chuyện" — vẽ theo bộ nét của bản vẽ kỳ 2 (thỏ, cà rốt, cá, chim, ếch, gấu,
// cây qua 4 giai đoạn, giỏ mây…): màu pastel, bo tròn, bóng đổ mềm, vệt sáng. Không dùng hook để dùng được ở server.

import type { ReactNode } from 'react';

const INK = '#2b2140';

/** Bộ gradient dùng chung — mỗi SVG tự kèm một bản (trùng id vẫn đúng màu). */
export function Defs() {
  const lin = (id: string, a: string, b: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
  );
  const rad = (id: string, a: string, m: string | null, b: string) => (
    <radialGradient id={id} cx=".35" cy=".3" r=".75">
      <stop offset="0" stopColor={a} />
      {m && <stop offset=".6" stopColor={m} />}
      <stop offset="1" stopColor={b} />
    </radialGradient>
  );
  return (
    <defs>
      {lin('vwBgSo', '#ffd6e6', '#fff6fa')}
      {lin('vwBgTinh', '#e2d4ff', '#fbf8ff')}
      {lin('vwBgHinh', '#c8e6ff', '#f4faff')}
      {lin('vwBgDo', '#c9f3e2', '#f3fffa')}
      {lin('vwH1', '#8fdc6c', '#5fb944')}
      {lin('vwH2', '#c8efaa', '#a3df82')}
      {lin('vwWood', '#d49a5e', '#a86b36')}
      {lin('vwGloss', 'rgba(255,255,255,.6)', 'rgba(255,255,255,0)')}
      {lin('vwWater', '#8fd3ff', '#4fb0f0')}
      {lin('vwPink', '#ff95ba', '#ff4f88')}
      {lin('vwPur', '#c39af5', '#8a4fd2')}
      {lin('vwBlue', '#7bc9ff', '#2a8be6')}
      {lin('vwSun', '#ffe07a', '#ffb21a')}
      {lin('vwMint', '#6fe6c2', '#16ad80')}
      {lin('vwOr', '#ffab88', '#ff6233')}
      {lin('vwGrey', '#c9c2d4', '#9d94ad')}
      {lin('vwSky', '#9bd6ff', '#e6f5ff')}
      {lin('vwDark', '#8c93a8', '#5d647a')}
      {rad('vwA', '#ff8a7a', '#e8382f', '#b81f1a')}
      {rad('vwAg', '#c8f59a', '#7fcf45', '#4f9e22')}
      {rad('vwO', '#ffd27a', '#ff9a1f', '#e06b00')}
      {rad('vwG', '#9df07a', '#4fbf3a', '#2f8f25')}
      {rad('vwW', '#ffffff', null, '#e9e1ef')}
      {rad('vwB', '#d9a06a', null, '#9a6234')}
      {rad('vwBl', '#8fd0ff', null, '#2a86dc')}
      {rad('vwCat', '#ffd29a', null, '#f0a04a')}
    </defs>
  );
}

const g = (id: string) => `url(#vw${id})`;

/* ─────────── bộ nét ─────────── */

const Sh = ({ x, y, w, o = 0.16 }: { x: number; y: number; w: number; o?: number }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill={`rgba(70,30,90,${o})`} />
);
const Eye = ({ x, y, r = 3 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <circle cx={x + r * 0.25} cy={y + r * 0.15} r={r * 0.55} fill={INK} />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.2} fill="#fff" />
  </g>
);
const Cheek = ({ x, y }: { x: number; y: number }) => <ellipse cx={x} cy={y} rx={3.5} ry={2.2} fill="rgba(255,110,150,.55)" />;

export const Cloud = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g opacity=".95">
    <ellipse cx={x} cy={y} rx={18 * s} ry={8 * s} fill="#fff" />
    <circle cx={x - 6 * s} cy={y - 5 * s} r={8 * s} fill="#fff" />
    <circle cx={x + 6 * s} cy={y - 7 * s} r={10 * s} fill="#fff" />
  </g>
);
export const Hills = () => (
  <g>
    <path d="M0 122 Q50 104 110 118 T240 112 V150 H0Z" fill={g('H2')} />
    <path d="M0 134 Q70 118 140 132 T240 128 V150 H0Z" fill={g('H1')} />
  </g>
);
export const Sun = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.45} fill="rgba(255,216,77,.28)" />
    <circle cx={x} cy={y} r={r} fill="#ffd84d" />
  </g>
);

export const Rabbit = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sh x={0} y={20} w={13} />
    <ellipse cx={0} cy={10} rx={12} ry={11} fill={g('W')} stroke="#d9cde2" strokeWidth="1.2" />
    <ellipse cx={-5} cy={-14} rx={3.6} ry={11} fill={g('W')} stroke="#d9cde2" strokeWidth="1.2" />
    <ellipse cx={5} cy={-14} rx={3.6} ry={11} fill={g('W')} stroke="#d9cde2" strokeWidth="1.2" />
    <ellipse cx={-5} cy={-14} rx={1.6} ry={7} fill="#ffc2d6" />
    <ellipse cx={5} cy={-14} rx={1.6} ry={7} fill="#ffc2d6" />
    <circle cx={0} cy={-2} r={10} fill={g('W')} stroke="#d9cde2" strokeWidth="1.2" />
    <circle cx={-3.5} cy={-3} r={1.6} fill={INK} />
    <circle cx={3.5} cy={-3} r={1.6} fill={INK} />
    <ellipse cx={0} cy={1} rx={1.8} ry={1.3} fill="#ff7aa6" />
    <Cheek x={-6} y={2} />
    <Cheek x={6} y={2} />
  </g>
);
export const Carrot = ({ x, y, k = 1, rot = 0 }: { x: number; y: number; k?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-6 0 L6 0 L0 28 Z" fill={g('Or')} />
    {[0, 1, 2].map((i) => <line key={i} x1={-4 + i * 2} y1={6 + i * 6} x2={1 + i} y2={6 + i * 6} stroke="#d8501f" strokeWidth="1.2" />)}
    <path d="M0 0 q-6 -10 -2 -14 q2 6 2 8 q1 -8 5 -10 q0 8 -3 16z" fill="#5cbf4a" />
  </g>
);
export const Fish = ({ x, y, k = 1, flip = false }: { x: number; y: number; k?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`}>
    <path d="M14 0 l14 -10 v20z" fill={g('Or')} />
    <ellipse cx={0} cy={0} rx={18} ry={12} fill={g('O')} />
    <path d="M-4 -11 q6 -8 12 0z" fill={g('Or')} />
    <Eye x={-8} y={-2} r={3.4} />
    <path d="M-17 3 q3 2 5 0" fill="none" stroke="#a84a00" strokeWidth="1.4" />
  </g>
);
export const Bird = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx={0} cy={0} r={11} fill={g('Bl')} />
    <ellipse cx={-2} cy={3} rx={6} ry={4} fill="rgba(0,0,0,.12)" />
    <path d="M9 -1 l8 3 l-8 3z" fill="#ffa41b" />
    <Eye x={4} y={-3} r={2.6} />
    <path d="M-10 -2 l-7 -4 l2 8z" fill={g('Bl')} />
    <ellipse cx={-3} cy={-7} rx={8} ry={4.5} fill="#5fb0ef" transform="rotate(-40 -3 -7)" />
  </g>
);
export const Chicken = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Sh x={0} y={17} w={15} />
    <path d="M14 2 q10 -8 8 6" fill="none" stroke="#e2d6ea" strokeWidth="4" strokeLinecap="round" />
    <ellipse cx={2} cy={6} rx={15} ry={12} fill={g('W')} stroke="#e2d6ea" />
    <circle cx={-8} cy={-6} r={9} fill={g('W')} stroke="#e2d6ea" />
    <path d="M-13 -14 q1 -6 5 -2 q2 -6 5 0 q3 -3 3 2z" fill="#e8432f" />
    <path d="M-16 -6 l-7 2 l7 2z" fill="#ffa41b" />
    <Eye x={-9} y={-8} r={2.4} />
    <Cheek x={-5} y={-3} />
  </g>
);
export const Chick = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Sh x={0} y={12} w={10} />
    <ellipse cx={2} cy={4} rx={10} ry={8} fill={g('Sun')} />
    <circle cx={-5} cy={-5} r={6.5} fill={g('Sun')} />
    <path d="M-11 -5 l-5 1.5 l5 1.5z" fill="#ff8a3d" />
    <Eye x={-6} y={-6} r={2} />
    <path d="M4 2 q6 -4 8 2" fill="none" stroke="#e0a100" strokeWidth="1.4" />
  </g>
);
export const Frog = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sh x={0} y={13} w={18} />
    <ellipse cx={0} cy={4} rx={17} ry={12} fill={g('G')} />
    <ellipse cx={0} cy={8} rx={10} ry={6} fill="#c9f5a8" />
    <circle cx={-8} cy={-7} r={7} fill={g('G')} />
    <circle cx={8} cy={-7} r={7} fill={g('G')} />
    <Eye x={-8} y={-7} r={4.5} />
    <Eye x={8} y={-7} r={4.5} />
    <path d="M-6 3 q6 5 12 0" fill="none" stroke="#1f6b17" strokeWidth="1.8" strokeLinecap="round" />
    <Cheek x={-11} y={2} />
    <Cheek x={11} y={2} />
  </g>
);
export const Bear = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-11} cy={-11} r={6} fill={g('B')} />
    <circle cx={11} cy={-11} r={6} fill={g('B')} />
    <circle cx={-11} cy={-11} r={3} fill="#f1c79b" />
    <circle cx={11} cy={-11} r={3} fill="#f1c79b" />
    <circle cx={0} cy={0} r={15} fill={g('B')} />
    <ellipse cx={0} cy={6} rx={8} ry={6} fill="#f6d6b0" />
    <ellipse cx={0} cy={3} rx={3} ry={2.2} fill={INK} />
    <circle cx={-6} cy={-3} r={2} fill={INK} />
    <circle cx={6} cy={-3} r={2} fill={INK} />
    <Cheek x={-9} y={4} />
    <Cheek x={9} y={4} />
  </g>
);
export const Apple = ({ x, y, k = 1, xanh = false }: { x: number; y: number; k?: number; xanh?: boolean }) => (
  <g>
    <circle cx={x} cy={y} r={9 * k} fill={g(xanh ? 'Ag' : 'A')} />
    <path d={`M${x} ${y - 8 * k} q1 -5 4 -6`} fill="none" stroke="#6b3d1a" strokeWidth={1.6 * k} strokeLinecap="round" />
    <ellipse cx={x + 5 * k} cy={y - 11 * k} rx={4 * k} ry={2 * k} fill="#5cbf4a" transform={`rotate(-25 ${x + 5 * k} ${y - 11 * k})`} />
    <ellipse cx={x - 3 * k} cy={y - 3 * k} rx={2.6 * k} ry={1.8 * k} fill="rgba(255,255,255,.7)" />
  </g>
);
export const Orange = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g>
    <circle cx={x} cy={y} r={9 * k} fill={g('O')} />
    <ellipse cx={x + 3 * k} cy={y - 9 * k} rx={3.5 * k} ry={1.8 * k} fill="#5cbf4a" />
    <ellipse cx={x - 3 * k} cy={y - 3 * k} rx={2.5 * k} ry={1.6 * k} fill="rgba(255,255,255,.6)" />
  </g>
);
export const Cat = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sh x={0} y={14} w={26} />
    <path d="M22 8 q14 -2 10 -14" fill="none" stroke="#f0a04a" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx={4} cy={4} rx={24} ry={12} fill={g('Cat')} />
    <circle cx={-16} cy={0} r={11} fill={g('Cat')} />
    <path d="M-25 -6 l2 -12 l8 7z M-7 -6 l-2 -12 l-8 7z" fill="#f0a04a" />
    <path d="M-21 0 q3 2 6 0 M-14 0 q3 2 6 0" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    <ellipse cx={-14} cy={5} rx={1.6} ry={1.1} fill="#ff7aa6" />
    <Cheek x={-22} y={4} />
    <path d="M0 -4 q4 6 0 14 M10 -6 q4 6 0 16" fill="none" stroke="#e08a32" strokeWidth="2" strokeLinecap="round" />
  </g>
);
const Leaf = ({ x, y, k = 1, rot = 0 }: { x: number; y: number; k?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-12 0 q12 -12 24 0 q-12 12 -24 0z" fill={g('G')} />
    <line x1={-12} y1={0} x2={12} y2={0} stroke="#2f7e27" strokeWidth="1.2" />
  </g>
);
const Flower = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M0 0 v26" stroke="#3f9e36" strokeWidth="3" />
    <ellipse cx={-7} cy={16} rx={7} ry={3.5} fill={g('G')} transform="rotate(-30 -7 16)" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-9} rx={6} ry={9} fill={g('Pink')} transform={`rotate(${a})`} />)}
    <circle cx={0} cy={0} r={5.5} fill={g('Sun')} />
  </g>
);
/** Chậu cây qua 4 giai đoạn: 0 hạt, 1 mầm, 2 cây, 3 cây ra quả. */
export const Plant = ({ x, y, st, k = 1 }: { x: number; y: number; st: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Sh x={0} y={19} w={16} />
    <path d="M-14 0 h28 l-4 18 h-20z" fill={g('Or')} />
    <rect x={-15} y={-3} width={30} height={5} rx={2.5} fill="#e8622f" />
    {st === 0 && <ellipse cx={0} cy={-5} rx={5} ry={3} fill="#8a5a2e" />}
    {st === 1 && (
      <g>
        <line x1={0} y1={-2} x2={0} y2={-18} stroke="#3f9e36" strokeWidth="2.5" />
        <ellipse cx={-7} cy={-18} rx={7} ry={3.5} fill={g('G')} transform="rotate(-25 -7 -18)" />
        <ellipse cx={7} cy={-19} rx={7} ry={3.5} fill={g('G')} transform="rotate(25 7 -19)" />
      </g>
    )}
    {st >= 2 && (
      <g>
        <rect x={-2.5} y={-26} width={5} height={26} rx={2} fill="#8a5a2e" />
        <circle cx={0} cy={-36} r={17} fill={g('G')} />
        <ellipse cx={-6} cy={-44} rx={6} ry={3.5} fill="rgba(255,255,255,.35)" />
      </g>
    )}
    {st === 3 && (
      <g>
        <Apple x={-7} y={-38} k={0.45} />
        <Apple x={7} y={-32} k={0.45} />
        <Apple x={4} y={-46} k={0.45} />
      </g>
    )}
  </g>
);

/* ─────────── ảnh dự phòng cho màn "Điền âm, vần" ─────────── */

export function HinhTu({ ten }: { ten: string }) {
  const noi: Record<string, ReactNode> = {
    tho: <><Hills /><Rabbit x={60} y={68} s={1.9} /></>,
    ca: <><rect x="0" y="60" width="120" height="60" fill={g('Water')} /><Fish x={60} y={62} k={1.8} /></>,
    ga: <><Hills /><Chicken x={60} y={66} k={2} /></>,
    gau: <><Hills /><Bear x={60} y={58} s={2} /></>,
    cam: <><Orange x={60} y={62} k={3.4} /></>,
    ech: <><rect x="0" y="70" width="120" height="50" fill={g('Water')} /><ellipse cx="60" cy="88" rx="40" ry="11" fill={g('G')} /><Frog x={60} y={70} s={1.8} /></>,
  };
  return (
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden>
      <Defs />
      <rect width="120" height="120" fill={g('BgSo')} />
      {noi[ten] ?? (
        <g>
          <rect x="22" y="22" width="76" height="76" rx="16" fill="#fff" stroke="#e6dcf2" strokeWidth="3" />
          <circle cx="48" cy="50" r="8" fill="#ffd84d" />
          <path d="M28 90 l22 -26 l14 14 l10 -10 l18 22z" fill={g('G')} />
        </g>
      )}
    </svg>
  );
}

/* ─────────── cảnh cho màn "Hoàn thành câu" (240×150) ─────────── */

export function CanhCau({ canh }: { canh: string }) {
  let noi: ReactNode = null;
  let nen = 'BgSo';
  switch (canh) {
    case 'tho-an':
      noi = <><Hills /><Sun x={206} y={26} /><Cloud x={150} y={28} /><Rabbit x={100} y={82} s={2} /><Carrot x={140} y={74} k={1.3} rot={-35} /></>;
      break;
    case 'chim-bay':
      nen = 'BgHinh';
      noi = <><Cloud x={50} y={40} s={1.3} /><Cloud x={190} y={30} /><Cloud x={170} y={110} s={1.1} /><Bird x={120} y={74} k={2.6} /><path d="M40 90 q20 -10 40 0" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".8" /></>;
      break;
    case 'ca-boi':
      nen = 'BgHinh';
      noi = (
        <>
          <rect x="0" y="30" width="240" height="120" fill={g('Water')} />
          <path d="M0 36 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".7" />
          <Fish x={80} y={80} k={1.6} />
          <Fish x={160} y={110} k={1.2} flip />
          <Fish x={180} y={62} k={0.9} />
          {[40, 130, 210].map((x) => <circle key={x} cx={x} cy={60 + (x % 30)} r={4} fill="none" stroke="#fff" strokeWidth="1.5" opacity=".8" />)}
          <path d="M20 150 q4 -30 -4 -50 M30 150 q-4 -26 6 -44" stroke="#2f9e44" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'ech-la':
      nen = 'BgDo';
      noi = (
        <>
          <rect x="0" y="70" width="240" height="80" fill={g('Water')} />
          <ellipse cx="120" cy="114" rx="62" ry="17" fill="#3f9e36" />
          <ellipse cx="120" cy="111" rx="62" ry="17" fill={g('G')} />
          <path d="M120 111 l44 -12 l0 14z" fill="#8fd3ff" />
          <Frog x={116} y={90} s={1.9} />
          <ellipse cx="40" cy="128" rx="24" ry="7" fill={g('G')} />
          <Flower x={206} y={96} k={0.9} />
        </>
      );
      break;
    case 'ba-tao':
      nen = 'BgSo';
      noi = (
        <>
          <rect x="0" y="100" width="240" height="50" fill={g('Wood')} />
          <Sh x={120} y={112} w={70} />
          <ellipse cx="120" cy="102" rx="70" ry="18" fill="#fff" stroke="#eadcf2" strokeWidth="2.5" />
          <ellipse cx="120" cy="99" rx="50" ry="11" fill="#f7f2fb" />
          <Apple x={88} y={80} k={2} />
          <Apple x={120} y={76} k={2} />
          <Apple x={152} y={80} k={2} />
        </>
      );
      break;
    case 'cam-vang':
      nen = 'BgDo';
      noi = (
        <>
          <Hills />
          <rect x="114" y="56" width="12" height="70" rx="5" fill="#8a5a2e" />
          <circle cx="120" cy="50" r="46" fill={g('G')} />
          <Orange x={96} y={44} k={1.6} />
          <Orange x={140} y={38} k={1.6} />
          <Orange x={124} y={70} k={1.6} />
          <Orange x={92} y={72} k={1.3} />
        </>
      );
      break;
    case 'be-sua':
      nen = 'BgTinh';
      noi = (
        <>
          <rect x="0" y="112" width="240" height="38" fill="#f1cfa6" />
          <Sh x={120} y={126} w={30} />
          <path d="M96 40 h48 l-6 86 h-36z" fill="#fff" stroke="#c9c2d4" strokeWidth="3" />
          <path d="M99 60 h42 l-4.5 64 h-33z" fill="#fffdf6" />
          <path d="M100 60 q20 6 40 0" fill="none" stroke="#e6dcf2" strokeWidth="2" />
          <rect x="102" y="46" width="8" height="70" rx="4" fill="rgba(255,255,255,.7)" />
          <Kid x={190} y={80} k={1.3} />
          <path d="M132 50 l22 -30" stroke="#ff5c92" strokeWidth="5" strokeLinecap="round" />
        </>
      );
      break;
    case 'mat-troi':
      nen = 'BgHinh';
      noi = (
        <>
          <Hills />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <line key={i} x1={120 + 40 * Math.cos(a)} y1={62 + 40 * Math.sin(a)} x2={120 + 56 * Math.cos(a)} y2={62 + 56 * Math.sin(a)} stroke="#ffc531" strokeWidth="5" strokeLinecap="round" />;
          })}
          <Sun x={120} y={62} r={30} />
          <Eye x={110} y={58} r={3.5} />
          <Eye x={130} y={58} r={3.5} />
          <path d="M110 72 q10 8 20 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <Cloud x={40} y={36} />
        </>
      );
      break;
    case 'meo-ngu':
      nen = 'BgTinh';
      noi = (
        <>
          <rect x="0" y="108" width="240" height="42" fill="#f1cfa6" />
          <ellipse cx="120" cy="112" rx="70" ry="16" fill={g('Pink')} />
          <ellipse cx="120" cy="108" rx="62" ry="11" fill="#ffc2d6" />
          <Cat x={124} y={94} s={1.7} />
          <text x="170" y="40" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="22" fill="#9157d6">z</text>
          <text x="184" y="26" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="16" fill="#9157d6">z</text>
          <circle cx="40" cy="30" r="14" fill="#fff6c2" />
          <circle cx="46" cy="26" r="12" fill={g('BgTinh')} />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 240 150" width="100%" height="100%" aria-hidden preserveAspectRatio="xMidYMid slice">
      <Defs />
      <rect width="240" height="150" fill={g(nen)} />
      {noi}
    </svg>
  );
}

/* ─────────── tranh truyện (100×100), 4 bước mỗi truyện ─────────── */

function Egg({ x, y, nut = 0 }: { x: number; y: number; nut?: number }) {
  return (
    <g>
      <Sh x={x} y={y + 22} w={16} />
      <ellipse cx={x} cy={y} rx={16} ry={21} fill={g('W')} stroke="#e6dcf2" strokeWidth="1.5" />
      <ellipse cx={x - 6} cy={y - 8} rx={4} ry={6} fill="rgba(255,255,255,.8)" />
      {nut === 1 && <path d={`M${x - 14} ${y - 2} l6 -5 l5 6 l5 -7 l5 6 l7 -4`} fill="none" stroke="#9d94ad" strokeWidth="2" strokeLinejoin="round" />}
    </g>
  );
}

function Rainbow({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" strokeWidth="5">
      {['#ff5c92', '#ff8a3d', '#ffc531', '#1fb487', '#2f93ea', '#9157d6'].map((c, i) => (
        <path key={c} d={`M${x - 40 + i * 5} ${y} a${40 - i * 5} ${40 - i * 5} 0 0 1 ${80 - i * 10} 0`} stroke={c} />
      ))}
    </g>
  );
}

function DarkCloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={22 * s} ry={10 * s} fill={g('Dark')} />
      <circle cx={x - 8 * s} cy={y - 6 * s} r={10 * s} fill={g('Dark')} />
      <circle cx={x + 8 * s} cy={y - 9 * s} r={12 * s} fill={g('Dark')} />
    </g>
  );
}

function Caterpillar({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={x - 18 + i * 9} cy={y - (i % 2) * 2} r={6} fill={g('G')} />)}
      <circle cx={x + 18} cy={y - 4} r={7.5} fill={g('G')} />
      <Eye x={x + 20} y={y - 6} r={2.4} />
      <path d={`M${x + 16} ${y - 11} l-2 -6 M${x + 21} ${y - 11} l2 -6`} stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function Butterfly({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={-10} cy={-7} rx={11} ry={9} fill={g('Pur')} />
      <ellipse cx={10} cy={-7} rx={11} ry={9} fill={g('Pur')} />
      <ellipse cx={-8} cy={7} rx={8} ry={7} fill={g('Pink')} />
      <ellipse cx={8} cy={7} rx={8} ry={7} fill={g('Pink')} />
      <circle cx={-10} cy={-7} r={3} fill="#fff" opacity=".7" />
      <circle cx={10} cy={-7} r={3} fill="#fff" opacity=".7" />
      <rect x={-2} y={-12} width={4} height={24} rx={2} fill={INK} />
      <path d="M-1 -12 q-4 -7 -7 -8 M1 -12 q4 -7 7 -8" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

function Balloon({ x, y, r, day = false }: { x: number; y: number; r: number; day?: boolean }) {
  return (
    <g>
      {day && <path d={`M${x} ${y + r * 1.2} q-6 14 2 30`} stroke="#9d94ad" strokeWidth="1.5" fill="none" />}
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill={g('Pink')} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.22} ry={r * 0.4} fill="rgba(255,255,255,.55)" />
      <path d={`M${x - 3} ${y + r * 1.2} h6 l-3 4z`} fill="#ff4f88" />
    </g>
  );
}

/** Em bé đơn giản (đầu tròn, tóc, áo). */
function Kid({ x, y, k = 1, children }: { x: number; y: number; k?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Sh x={0} y={40} w={14} />
      <path d="M-12 38 v-18 q0 -10 12 -10 q12 0 12 10 v18z" fill={g('Blue')} />
      <circle cx={0} cy={-2} r={12} fill="#ffd9bf" />
      <path d="M-12 -4 q2 -14 12 -13 q10 -1 12 13 q-6 -6 -12 -6 q-6 0 -12 6z" fill="#3a2a2a" />
      <circle cx={-4} cy={-1} r={1.6} fill={INK} />
      <circle cx={4} cy={-1} r={1.6} fill={INK} />
      <Cheek x={-7} y={3} />
      <Cheek x={7} y={3} />
      <path d="M-3 5 q3 2 6 0" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      {children}
    </g>
  );
}

export function TranhTruyen({ truyen, buoc }: { truyen: string; buoc: number }) {
  let nen = 'BgSo';
  let noi: ReactNode = null;
  if (truyen === 'cay') {
    nen = 'BgDo';
    noi = (
      <>
        <rect x="0" y="84" width="100" height="16" fill={g('H1')} />
        <Plant x={50} y={68} st={buoc} k={1.15} />
        {buoc === 0 && <path d="M68 40 q4 10 -6 18" stroke="#8a5a2e" strokeWidth="2" fill="none" strokeDasharray="3 3" />}
      </>
    );
  } else if (truyen === 'ga') {
    nen = 'BgSo';
    noi = (
      <>
        <rect x="0" y="80" width="100" height="20" fill="#f1cfa6" />
        {buoc === 0 && <><ellipse cx="50" cy="80" rx="34" ry="8" fill="#e0b35a" /><Chicken x={50} y={58} k={1.9} /></>}
        {buoc === 1 && <><ellipse cx="50" cy="82" rx="30" ry="7" fill="#e0b35a" /><Egg x={50} y={58} nut={1} /></>}
        {buoc === 2 && (
          <>
            <ellipse cx="50" cy="82" rx="30" ry="7" fill="#e0b35a" />
            <path d="M32 66 q18 22 36 0 l-5 -6 l-5 5 l-6 -6 l-6 6 l-5 -5 l-5 6z" fill={g('W')} stroke="#e6dcf2" />
            <Chick x={50} y={54} k={1.5} />
          </>
        )}
        {buoc === 3 && <><Chicken x={36} y={58} k={1.3} /><Chick x={70} y={70} k={1} /><Chick x={86} y={74} k={0.8} /></>}
      </>
    );
  } else if (truyen === 'mua') {
    nen = buoc === 1 || buoc === 2 ? 'BgTinh' : 'BgHinh';
    noi = (
      <>
        <path d="M0 80 Q30 70 60 78 T100 76 V100 H0Z" fill={g('H1')} />
        {buoc === 0 && <><Sun x={50} y={38} r={16} /><Cloud x={80} y={22} s={0.7} /></>}
        {buoc === 1 && <><Sun x={74} y={30} r={10} /><DarkCloud x={40} y={34} s={1.1} /><path d="M70 44 l-8 6" stroke="#9d94ad" strokeWidth="2" strokeDasharray="2 3" /></>}
        {buoc === 2 && (
          <>
            <DarkCloud x={50} y={28} s={1.3} />
            {[20, 34, 48, 62, 76, 28, 56, 70].map((x, i) => <line key={i} x1={x} y1={46 + (i % 3) * 8} x2={x - 4} y2={56 + (i % 3) * 8} stroke="#2f93ea" strokeWidth="2.5" strokeLinecap="round" />)}
          </>
        )}
        {buoc === 3 && <><Rainbow x={50} y={74} /><Sun x={84} y={20} r={9} /><Cloud x={22} y={26} s={0.7} /></>}
      </>
    );
  } else if (truyen === 'buom') {
    nen = 'BgDo';
    noi = (
      <>
        {buoc <= 2 && <path d="M0 30 q50 -10 100 6" stroke="#8a5a2e" strokeWidth="5" fill="none" strokeLinecap="round" />}
        {buoc === 0 && <><Leaf x={50} y={56} k={2.2} rot={10} /><Caterpillar x={48} y={50} /></>}
        {buoc === 1 && <><line x1="52" y1="31" x2="52" y2="40" stroke="#8a5a2e" strokeWidth="2" /><ellipse cx="52" cy="60" rx="11" ry="22" fill={g('Sun')} /><path d="M43 50 q9 4 18 0 M42 62 q10 4 20 0 M44 74 q8 3 16 0" stroke="#d99a10" strokeWidth="1.6" fill="none" /></>}
        {buoc === 2 && <><line x1="30" y1="28" x2="30" y2="36" stroke="#8a5a2e" strokeWidth="2" /><path d="M22 36 q8 -4 16 0 v30 q-8 8 -16 0z" fill={g('Sun')} opacity=".8" /><Butterfly x={62} y={62} k={1.3} /></>}
        {buoc === 3 && <><rect x="0" y="82" width="100" height="18" fill={g('H1')} /><Flower x={28} y={62} k={1.1} /><Flower x={74} y={68} k={0.9} /><Butterfly x={54} y={30} k={1.1} /></>}
      </>
    );
  } else if (truyen === 'bong') {
    nen = 'BgTinh';
    noi = (
      <>
        <rect x="0" y="86" width="100" height="14" fill="#f1cfa6" />
        {buoc === 0 && <Kid x={34} y={44} k={1.1}><Balloon x={22} y={-4} r={5} /></Kid>}
        {buoc === 1 && <Kid x={30} y={44} k={1.1}><Balloon x={32} y={-14} r={19} /></Kid>}
        {buoc === 2 && <><Kid x={34} y={44} k={1.1} /><Balloon x={70} y={36} r={14} /><path d="M70 53 q-8 10 -26 14" stroke="#9d94ad" strokeWidth="1.6" fill="none" /><path d="M68 56 l4 -2" stroke="#ff5c92" strokeWidth="3" strokeLinecap="round" /></>}
        {buoc === 3 && <><path d="M0 86 Q40 76 100 84 V100 H0Z" fill={g('H1')} /><Kid x={40} y={48} k={1} /><Balloon x={70} y={22} r={12} day /><Sun x={16} y={16} r={8} /></>}
      </>
    );
  }
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
      <Defs />
      <rect width="100" height="100" fill={g(nen)} />
      {noi}
    </svg>
  );
}

/* ─────────── giỏ mây + sticker ─────────── */

export function Gio({ mau = 'Wood' }: { mau?: string }) {
  return (
    <svg viewBox="0 0 120 70" width="100%" height="100%" aria-hidden>
      <Defs />
      <Sh x={60} y={64} w={50} />
      <path d="M8 14 h104 l-12 52 h-80z" fill={g(mau)} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={20 + i * 16} y1={16} x2={26 + i * 13.5} y2={64} stroke="#8a552a" strokeWidth="1.6" opacity=".55" />)}
      <path d="M12 36 h96 M16 52 h88" stroke="#8a552a" strokeWidth="1.4" opacity=".4" />
      <rect x="2" y="8" width="116" height="12" rx="6" fill="#a86b36" />
      <rect x="6" y="9" width="108" height="4" rx="2" fill="rgba(255,255,255,.3)" />
    </svg>
  );
}

export function Sticker({ size = 56 }: { size?: number }) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 11 : 24;
    d += (i ? 'L' : 'M') + (30 + r * Math.cos(a)).toFixed(1) + ' ' + (30 + r * Math.sin(a)).toFixed(1);
  }
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} aria-hidden>
      <Defs />
      <circle cx="30" cy="30" r="28" fill="#fff" stroke="#ffc531" strokeWidth="3" />
      <path d={d + 'Z'} fill={g('Sun')} stroke="#e0a100" strokeWidth="1.5" strokeLinejoin="round" />
      <Eye x={25} y={29} r={2.2} />
      <Eye x={35} y={29} r={2.2} />
      <path d="M26 36 q4 3 8 0" fill="none" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Mic({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────── biểu tượng màn (trang chọn màn) ─────────── */

export function BieuTuongMan({ ma }: { ma: string }) {
  const F = 'Baloo 2,Nunito,sans-serif';
  const chu = (x: number, y: number, s: string, z = 16, c = INK) => (
    <text x={x} y={y} fontFamily={F} fontSize={z} fontWeight={800} fill={c} textAnchor="middle" dominantBaseline="central">{s}</text>
  );
  let noi: ReactNode = null;
  switch (ma) {
    case 'dien-am-van':
      noi = <><Rabbit x={22} y={34} s={1} />{chu(58, 32, 'th', 17)}<rect x="70" y="20" width="20" height="24" rx="6" fill="#fff" stroke="#ff5c92" strokeWidth="2" strokeDasharray="4 3" />{chu(80, 32, 'ỏ', 16, '#d61f63')}</>;
      break;
    case 'xep-cau':
      noi = <><rect x="4" y="18" width="28" height="24" rx="7" fill={g('Pink')} />{chu(18, 30, 'Bé', 13, '#fff')}<rect x="36" y="18" width="24" height="24" rx="7" fill={g('Blue')} />{chu(48, 30, 'đi', 13, '#fff')}<rect x="64" y="18" width="30" height="24" rx="7" fill={g('Pur')} />{chu(79, 30, 'học', 13, '#fff')}{chu(97, 34, '.', 20)}</>;
      break;
    case 'hoan-thanh-cau':
      noi = <><Rabbit x={22} y={34} s={0.95} /><Carrot x={40} y={30} k={0.7} rot={-35} /><rect x="54" y="10" width="40" height="22" rx="11" fill={g('Pink')} />{chu(74, 21, 'ăn', 13, '#fff')}<rect x="54" y="36" width="40" height="22" rx="11" fill="#fff" stroke="#e6dcf2" />{chu(74, 47, 'uống', 11)}</>;
      break;
    case 'gio-tu':
      noi = <><g transform="translate(6 24) scale(.7)"><path d="M8 14 h104 l-12 52 h-80z" fill={g('Wood')} /><rect x="2" y="8" width="116" height="12" rx="6" fill="#a86b36" /></g><rect x="22" y="4" width="36" height="20" rx="6" fill={g('Blue')} />{chu(40, 14, 'ông', 12, '#fff')}<rect x="62" y="12" width="32" height="20" rx="6" fill={g('Sun')} />{chu(78, 22, 'vở', 12, '#fff')}</>;
      break;
    case 'ke-chuyen':
      noi = <>{[2, 0, 3, 1].map((st, i) => <g key={i}><rect x={2 + i * 24} y={6} width={22} height={50} rx={5} fill="#fff" stroke="#e6dcf2" /><Plant x={13 + i * 24} y={40} st={st} k={0.42} /></g>)}</>;
      break;
    case 'to-chu-hoa':
      noi = (
        <>
          <rect x="4" y="4" width="92" height="56" rx="8" fill="#fff" />
          {[14, 24, 34, 44, 54].map((y) => <line key={y} x1="8" y1={y} x2="92" y2={y} stroke={y === 54 || y === 14 ? '#9fc8ef' : '#dbe9f7'} strokeWidth="1" />)}
          <path d="M28 54 L44 14 L60 54 M34 40 H54" stroke="#c9bfd6" strokeWidth="3" fill="none" strokeDasharray="4 3" strokeLinecap="round" />
          <path d="M28 54 L37 32" stroke="#ff5c92" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <circle cx="28" cy="54" r="3.5" fill="#1fb487" />
          {chu(78, 30, 'Ă', 18)}
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 100 64" width="100" height="64" aria-hidden>
      <Defs />
      {noi}
    </svg>
  );
}
