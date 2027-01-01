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
    default: {
      const m = canhMoi(canh);
      if (m) {
        nen = m.nen;
        noi = m.noi;
      }
    }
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

/* ─────────── nét thêm cho cảnh và truyện mới ─────────── */

function Duck({ x, y, k = 1, con = false }: { x: number; y: number; k?: number; con?: boolean }) {
  const f = con ? g('Sun') : g('W');
  const vien = con ? 'none' : '#e2d6ea';
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M13 2 l8 -6 l-1 9z" fill={f} stroke={vien} />
      <ellipse cx={3} cy={5} rx={14} ry={9} fill={f} stroke={vien} />
      <circle cx={-8} cy={-7} r={7.5} fill={f} stroke={vien} />
      <path d="M-15 -7 q-8 -1 -10 2 q4 3 10 1z" fill="#ff8a3d" />
      <Eye x={-9} y={-9} r={2.2} />
      <path d="M-1 3 q6 5 13 0" fill="none" stroke={con ? '#e0a100' : '#d9cde2'} strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function Turtle({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Sh x={0} y={9} w={18} />
      <ellipse cx={-10} cy={7} rx={4.5} ry={3} fill="#8fdc6c" />
      <ellipse cx={10} cy={7} rx={4.5} ry={3} fill="#8fdc6c" />
      <circle cx={19} cy={0} r={6} fill="#8fdc6c" />
      <Eye x={21} y={-1} r={1.9} />
      <path d="M-17 6 q0 -21 17 -21 q17 0 17 21z" fill={g('G')} stroke="#2f7e27" strokeWidth="1.5" />
      <path d="M-6 -4 l6 -5 l6 5 v6 h-12z M-6 2 l-7 3 M6 2 l7 3" fill="none" stroke="#2f7e27" strokeWidth="1.3" />
    </g>
  );
}

function Kite({ x, y, k = 1, rot = 0 }: { x: number; y: number; k?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <path d="M0 18 q-6 8 2 14 q-6 6 0 12" fill="none" stroke="#9157d6" strokeWidth="1.5" />
      <path d="M-3 28 l6 -3 v6z M-3 38 l6 -3 v6z" fill="#ffc531" />
      <path d="M0 -14 L11 0 L0 18 L-11 0Z" fill={g('Pink')} />
      <path d="M0 -14 L11 0 L0 0Z M0 0 L-11 0 L0 18Z" fill="rgba(255,255,255,.3)" />
      <path d="M0 -14 V18 M-11 0 H11" stroke="#c2185b" strokeWidth="1" />
    </g>
  );
}

function Nest({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-20 -2 q20 22 40 0z" fill="#a86b36" />
      <path d="M-20 -2 q20 8 40 0" fill="none" stroke="#7a4a22" strokeWidth="2" />
      <path d="M-16 4 q14 6 30 -2 M-12 9 q12 4 24 -3" fill="none" stroke="#d49a5e" strokeWidth="1.4" />
    </g>
  );
}

function Tadpole({ x, y, k = 1, chan = false }: { x: number; y: number; k?: number; chan?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M4 0 q8 -6 14 0 t12 0" fill="none" stroke="#3d4a3a" strokeWidth="3" strokeLinecap="round" />
      {chan && <path d="M4 4 l5 7 M-1 5 l-3 7" stroke="#3d4a3a" strokeWidth="2.2" strokeLinecap="round" />}
      <ellipse cx={0} cy={0} rx={7} ry={6} fill="#3d4a3a" />
      <circle cx={-3} cy={-2} r={1.6} fill="#fff" />
    </g>
  );
}

function Moon({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return <path d={`M${x} ${y - r} a${r} ${r} 0 1 0 ${r * 0.9} ${r * 1.45} a${r * 0.8} ${r * 0.8} 0 1 1 ${-r * 0.9} ${-r * 1.45}z`} fill="#fff1a8" />;
}

function Star({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.45 : r;
    d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1);
  }
  return <path d={d + 'Z'} fill="#ffe07a" />;
}

function Bee({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={-2} cy={-7} rx={4} ry={6} fill="rgba(255,255,255,.85)" stroke="#bfe3ff" transform="rotate(-20 -2 -7)" />
      <ellipse cx={4} cy={-7} rx={4} ry={6} fill="rgba(255,255,255,.85)" stroke="#bfe3ff" transform="rotate(20 4 -7)" />
      <ellipse cx={0} cy={0} rx={8} ry={6} fill={g('Sun')} />
      <path d="M-2 -5.5 v11 M3 -5 v10" stroke={INK} strokeWidth="2" />
      <circle cx={-7} cy={-1} r={1.3} fill={INK} />
    </g>
  );
}

function Hive({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <line x1={0} y1={-18} x2={0} y2={-12} stroke="#7a4a22" strokeWidth="2" />
      {[-10, -3, 4, 11].map((yy, i) => <ellipse key={yy} cx={0} cy={yy} rx={[7, 11, 12, 9][i]} ry={4.5} fill={g('Sun')} stroke="#d99a10" />)}
      <ellipse cx={0} cy={6} rx={3} ry={2.5} fill="#7a4a22" />
    </g>
  );
}

function OpenBook({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 -2 q-12 -6 -24 -2 v20 q12 -4 24 2z" fill="#fff" stroke="#9157d6" strokeWidth="1.6" />
      <path d="M0 -2 q12 -6 24 -2 v20 q-12 -4 -24 2z" fill="#fff" stroke="#9157d6" strokeWidth="1.6" />
      <path d="M-19 4 h13 M-19 9 h13 M6 4 h13 M6 9 h13" stroke="#c9bfd6" strokeWidth="1.4" />
    </g>
  );
}

function WateringCan({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M8 -2 l16 -10 l2 3 l-15 11z" fill={g('Blue')} />
      <rect x={-12} y={-8} width={22} height={18} rx={4} fill={g('Blue')} />
      <path d="M-12 -4 q-10 2 -6 12" fill="none" stroke="#2a8be6" strokeWidth="3" />
      {[0, 1, 2].map((i) => <circle key={i} cx={30 + i * 4} cy={-6 + i * 7} r={1.8} fill="#4fb0f0" />)}
    </g>
  );
}

function TrafficLight({ x, y, xanh }: { x: number; y: number; xanh: boolean }) {
  return (
    <g>
      <rect x={x - 2} y={y + 20} width={4} height={40} fill="#5d647a" />
      <rect x={x - 9} y={y - 14} width={18} height={36} rx={5} fill="#3a3f52" />
      <circle cx={x} cy={y - 5} r={6} fill={xanh ? '#5d2a2a' : '#ff4f4f'} />
      <circle cx={x} cy={y + 12} r={6} fill={xanh ? '#3ee08a' : '#1f4a33'} />
    </g>
  );
}

function Tree({ x, y, k = 1, children }: { x: number; y: number; k?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Sh x={0} y={40} w={20} />
      <rect x={-5} y={0} width={10} height={40} rx={3} fill="#8a5a2e" />
      <circle cx={0} cy={-10} r={28} fill={g('G')} />
      <ellipse cx={-10} cy={-24} rx={9} ry={5} fill="rgba(255,255,255,.3)" />
      {children}
    </g>
  );
}

function BearBody({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Sh x={0} y={36} w={18} />
      <ellipse cx={0} cy={22} rx={15} ry={15} fill={g('B')} />
      <ellipse cx={0} cy={25} rx={8} ry={8} fill="#f6d6b0" />
      <Bear x={0} y={0} />
    </g>
  );
}

function HoneyPot({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-10 -8 q-6 10 0 20 h20 q6 -10 0 -20z" fill={g('Sun')} stroke="#d99a10" />
      <rect x={-11} y={-11} width={22} height={5} rx={2} fill="#d99a10" />
      <path d="M-6 -6 q1 6 3 4 q1 -3 2 0" fill="#ffb21a" />
    </g>
  );
}

function Tank({ x, y, w = 60, h = 40 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <Sh x={x} y={y + h / 2 + 4} w={w / 2} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="rgba(143,211,255,.55)" stroke="#7bc9ff" strokeWidth="2" />
      <rect x={x - w / 2 + 2} y={y - h / 2 + 8} width={w - 4} height={h - 10} rx={4} fill={g('Water')} opacity=".6" />
      <path d={`M${x - w / 2 + 8} ${y + h / 2 - 2} q2 -12 -2 -18 M${x + w / 2 - 10} ${y + h / 2 - 2} q-3 -10 2 -14`} stroke="#2f9e44" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Hand({ x, y, ban = false }: { x: number; y: number; ban?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={9} ry={11} fill="#ffd9bf" stroke="#e9b99a" />
      {[-6, -2, 2, 6].map((d) => <rect key={d} x={x + d - 1.6} y={y - 18} width={3.2} height={10} rx={1.6} fill="#ffd9bf" stroke="#e9b99a" strokeWidth=".6" />)}
      {ban && [[-3, -2], [3, 4], [-4, 6], [4, -6]].map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r={2} fill="#8a5a2e" opacity=".8" />)}
    </g>
  );
}

function Bud({ x, y, mo }: { x: number; y: number; mo: number }) {
  return (
    <g>
      <path d={`M${x} ${y} V${y + 44}`} stroke="#3f9e36" strokeWidth="3" />
      <Leaf x={x - 11} y={y + 28} k={0.8} rot={-25} />
      <Leaf x={x + 11} y={y + 20} k={0.8} rot={25} />
      {mo === 0 && <ellipse cx={x} cy={y - 6} rx={6} ry={10} fill={g('Pink')} />}
      {mo === 1 && [-30, 0, 30].map((a) => <ellipse key={a} cx={x} cy={y - 9} rx={6} ry={11} fill={g('Pink')} transform={`rotate(${a} ${x} ${y})`} />)}
      <path d={`M${x - 7} ${y} q7 -8 14 0 q-7 4 -14 0z`} fill={g('G')} />
    </g>
  );
}

/** Tranh (100×100) cho các truyện mới; trả null nếu không phải truyện ở đây. */
function truyenMoi(truyen: string, b: number): { nen: string; noi: ReactNode } | null {
  const co = <rect x="0" y="84" width="100" height="16" fill={g('H1')} />;
  const nuoc = (y: number) => <rect x="0" y={y} width="100" height={100 - y} fill={g('Water')} />;
  switch (truyen) {
    case 'hoa-no':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {co}
            {b <= 1 && <Bud x={50} y={40} mo={b} />}
            {b >= 2 && <Flower x={50} y={40} k={1.7} />}
            {b === 3 && <><Bee x={78} y={24} k={1.3} /><path d="M60 30 q8 -14 14 -8" fill="none" stroke="#9d94ad" strokeWidth="1.3" strokeDasharray="2 3" /></>}
          </>
        ),
      };
    case 'ngay-dem':
      if (b === 3) {
        return {
          nen: 'BgHinh',
          noi: (
            <>
              <rect width="100" height="100" fill="#2e3566" />
              <Moon x={70} y={24} r={12} />
              {[[18, 18], [34, 34], [50, 14], [24, 52], [86, 50], [60, 44]].map(([x, y]) => <Star key={x} x={x} y={y} r={3.5} />)}
              <path d="M0 80 Q30 70 60 78 T100 76 V100 H0Z" fill="#2f5a3a" />
            </>
          ),
        };
      }
      return {
        nen: b === 0 ? 'BgSo' : 'BgHinh',
        noi: (
          <>
            {b === 2 && <rect width="100" height="100" fill={g('Or')} opacity=".55" />}
            {b === 0 && <Sun x={18} y={76} r={14} />}
            {b === 1 && <><Sun x={50} y={24} r={15} />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={50 + 21 * Math.cos(a)} y1={24 + 21 * Math.sin(a)} x2={50 + 28 * Math.cos(a)} y2={24 + 28 * Math.sin(a)} stroke="#ffc531" strokeWidth="3" strokeLinecap="round" />; })}</>}
            {b === 2 && <><circle cx={80} cy={76} r={14} fill="#ff6233" /><Cloud x={30} y={30} s={0.7} /></>}
            {b === 0 && <Cloud x={70} y={26} s={0.7} />}
            <path d="M0 80 Q30 70 60 78 T100 76 V100 H0Z" fill={g('H1')} />
          </>
        ),
      };
    case 'qua-tao':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {co}
            <Tree x={b === 3 ? 38 : 50} y={46} k={1.05}>
              {b === 0 && [[-14, -18], [8, -26], [14, -4], [-6, -2], [-18, 2]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={4} fill="#fff" /><circle cx={x} cy={y} r={1.6} fill="#ffc531" /></g>)}
              {b === 1 && [[-12, -16], [10, -22], [12, -2], [-6, 0]].map(([x, y]) => <Apple key={x} x={x} y={y} k={0.5} xanh />)}
              {b >= 2 && [[-12, -16], [10, -22], [12, -2], [-6, 0]].slice(0, b === 3 ? 3 : 4).map(([x, y]) => <Apple key={x} x={x} y={y} k={0.6} />)}
            </Tree>
            {b === 3 && (
              <>
                <Kid x={76} y={52} k={0.9} />
                <path d="M62 84 h24 l-3 12 h-18z" fill={g('Wood')} />
                <Apple x={70} y={82} k={0.5} />
                <Apple x={78} y={81} k={0.5} />
              </>
            )}
          </>
        ),
      };
    case 'ech-con':
      return {
        nen: 'BgHinh',
        noi: (
          <>
            {nuoc(30)}
            <path d="M0 34 q12 -5 25 0 t25 0 t25 0 t25 0" stroke="#fff" strokeWidth="1.5" fill="none" opacity=".7" />
            {b === 0 && (
              <>
                {[[40, 66], [48, 62], [56, 67], [44, 74], [52, 74], [60, 74], [48, 82]].map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r={4.5} fill="rgba(255,255,255,.75)" /><circle cx={x} cy={y} r={1.7} fill="#2b2140" /></g>)}
                <Frog x={22} y={44} s={0.9} />
              </>
            )}
            {b === 1 && <><Tadpole x={30} y={58} /><Tadpole x={56} y={72} k={0.9} /><Tadpole x={40} y={84} k={0.8} /></>}
            {b === 2 && <><Tadpole x={38} y={62} k={1.5} chan /><Tadpole x={60} y={82} k={1} chan /></>}
            {b === 3 && <><ellipse cx="50" cy="70" rx="30" ry="9" fill={g('G')} /><Frog x={50} y={58} s={1.2} /></>}
          </>
        ),
      };
    case 'dieu':
      return {
        nen: b >= 2 ? 'BgHinh' : b === 0 ? 'BgTinh' : 'BgDo',
        noi: (
          <>
            {b === 0 ? <rect x="0" y="86" width="100" height="14" fill="#f1cfa6" /> : co}
            {b === 0 && <><Kid x={26} y={48} k={1} /><rect x="46" y="66" width="48" height="6" rx="2" fill={g('Wood')} /><rect x="50" y="72" width="4" height="16" fill="#a86b36" /><rect x="86" y="72" width="4" height="16" fill="#a86b36" /><Kite x={70} y={58} k={0.7} rot={90} /></>}
            {b === 1 && <><Kid x={40} y={48} k={1} /><Kite x={62} y={58} k={0.8} rot={20} /><path d="M12 60 h12 M8 68 h14" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>}
            {b === 2 && <><Kid x={24} y={52} k={0.9} /><Kite x={62} y={40} k={0.8} rot={15} /><path d="M32 60 Q48 56 60 56" stroke="#9d94ad" strokeWidth="1" fill="none" /><path d="M70 66 q8 -2 14 2 M74 74 q8 -2 14 2" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" /></>}
            {b === 3 && <><Kid x={20} y={60} k={0.7} /><Kite x={76} y={16} k={0.55} rot={15} /><path d="M26 66 Q56 48 76 26" stroke="#9d94ad" strokeWidth="1" fill="none" /><Cloud x={40} y={20} s={0.7} /></>}
          </>
        ),
      };
    case 'rua-tay':
      return {
        nen: b === 0 ? 'BgDo' : 'BgTinh',
        noi: (
          <>
            {b === 0 && <>{co}<ellipse cx="70" cy="90" rx="20" ry="5" fill="#8a5a2e" opacity=".6" /><Kid x={40} y={44} k={1.05} /><Hand x={20} y={78} ban /><Hand x={60} y={78} ban /></>}
            {b >= 1 && b <= 2 && (
              <>
                <rect x="0" y="80" width="100" height="20" fill="#e6dcf2" />
                <path d="M14 74 h72 l-6 14 h-60z" fill="#fff" stroke="#c9c2d4" strokeWidth="2" />
                <path d="M46 16 h20 v8 h-6 v6 h-8 v-6 h-6z" fill={g('Grey')} />
              </>
            )}
            {b === 1 && <><path d="M56 30 v36" stroke="#4fb0f0" strokeWidth="6" strokeLinecap="round" opacity=".8" /><circle cx="62" cy="20" r="5" fill="#ff5c92" /><Hand x={40} y={62} /></>}
            {b === 2 && <><Hand x={42} y={60} /><Hand x={60} y={60} />{[[34, 48], [48, 44], [66, 48], [40, 66], [56, 68], [70, 60], [30, 58]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={4} fill="rgba(255,255,255,.9)" stroke="#bfe3ff" />)}<rect x="74" y="66" width="14" height="8" rx="3" fill="#ffc2d6" /></>}
            {b === 3 && (
              <>
                <rect x="0" y="86" width="100" height="14" fill="#f1cfa6" />
                <Kid x={30} y={44} k={1} />
                <rect x="44" y="66" width="52" height="6" rx="2" fill={g('Wood')} />
                <path d="M58 56 q12 14 24 0z" fill="#fff" stroke="#c9c2d4" strokeWidth="1.5" />
                <ellipse cx="70" cy="56" rx="12" ry="4" fill="#fffdf6" />
                <path d="M80 44 l8 12 M84 42 l8 12" stroke="#a86b36" strokeWidth="1.6" />
                <Hand x={14} y={74} /><Hand x={46} y={76} />
              </>
            )}
          </>
        ),
      };
    case 'ca-vang':
      return {
        nen: 'BgTinh',
        noi: (
          <>
            <rect x="0" y="86" width="100" height="14" fill="#f1cfa6" />
            {b === 0 && (
              <>
                <Kid x={28} y={38} k={1.35} />
                <Kid x={74} y={52} k={0.95} />
                <path d="M44 50 q-6 18 8 22 q14 -4 8 -22z" fill="rgba(143,211,255,.6)" stroke="#7bc9ff" />
                <Fish x={52} y={64} k={0.35} />
              </>
            )}
            {b >= 1 && <Tank x={50} y={64} w={70} h={40} />}
            {b === 1 && <><path d="M58 24 q-6 16 6 20 q12 -2 8 -20z" fill="rgba(143,211,255,.6)" stroke="#7bc9ff" transform="rotate(30 64 34)" /><Fish x={48} y={54} k={0.35} /></>}
            {b === 2 && <><Fish x={42} y={68} k={0.4} /><Hand x={62} y={24} />{[[52, 40], [58, 46], [64, 42], [56, 52]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={1.6} fill="#a86b36" />)}</>}
            {b === 3 && <><Fish x={36} y={64} k={0.45} /><Fish x={64} y={72} k={0.35} flip />{[[44, 52], [48, 46], [70, 58], [73, 52]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={2} fill="none" stroke="#fff" />)}</>}
          </>
        ),
      };
    case 'tho-rua':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <path d="M0 74 Q50 66 100 74 V100 H0Z" fill={g('H1')} />
            <path d="M0 86 Q50 80 100 86" stroke="#f1cfa6" strokeWidth="8" fill="none" />
            {b === 0 && (
              <>
                {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60} y={62 + i * 6} width={5} height={6} fill={i % 2 ? '#fff' : INK} />)}
                <Rabbit x={40} y={66} s={0.9} />
                <Turtle x={30} y={88} k={0.7} />
              </>
            )}
            {b === 1 && (
              <>
                <Tree x={66} y={40} k={0.8} />
                <g transform="translate(60 76) rotate(-80)"><Rabbit x={0} y={0} s={0.8} /></g>
                <text x="78" y="62" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="12" fill="#9157d6">z z</text>
                <Turtle x={14} y={90} k={0.45} />
              </>
            )}
            {b === 2 && (
              <>
                <Tree x={14} y={40} k={0.6} />
                <g transform="translate(18 76) rotate(-80)"><Rabbit x={0} y={0} s={0.55} /></g>
                <Turtle x={60} y={86} k={0.9} />
                <path d="M34 90 h6 M26 92 h6" stroke="#8a5a2e" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
            {b === 3 && (
              <>
                <rect x="70" y="40" width="3" height="50" fill="#5d647a" />
                <path d="M73 40 h18 l-4 6 l4 6 h-18z" fill={g('Pink')} />
                <Turtle x={80} y={90} k={0.75} />
                <Rabbit x={24} y={68} s={0.7} />
                <path d="M6 64 h8 M4 72 h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </>
        ),
      };
    case 'meo-ca':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {b <= 2 ? <><rect x="0" y="62" width="48" height="38" fill={g('H1')} />{<rect x="48" y="66" width="52" height="34" fill={g('Water')} />}</> : co}
            {b === 0 && <Cat x={26} y={52} s={0.8} />}
            {b >= 1 && b <= 2 && (
              <>
                <Cat x={22} y={52} s={0.8} />
                <path d="M14 50 L62 18" stroke="#8a5a2e" strokeWidth="2.2" strokeLinecap="round" />
                <path d={b === 1 ? 'M62 18 V82' : 'M62 18 Q66 50 70 72'} stroke="#9d94ad" strokeWidth="1" fill="none" />
              </>
            )}
            {b === 1 && <circle cx="62" cy="82" r="2.2" fill="#ff5c92" />}
            {b === 2 && <><Fish x={76} y={76} k={0.55} /><path d="M84 66 l4 -6 M90 70 l6 -3 M66 66 l-4 -6" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></>}
            {b === 3 && (
              <>
                <Cat x={46} y={66} s={0.9} />
                <path d="M34 60 L78 30" stroke="#8a5a2e" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M78 30 V46" stroke="#9d94ad" strokeWidth="1" />
                <g transform="translate(78 56) rotate(90)"><Fish x={0} y={0} k={0.5} /></g>
                <path d="M8 40 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" />
              </>
            )}
          </>
        ),
      };
    case 'chim-to':
      return {
        nen: 'BgHinh',
        noi: (
          <>
            {b >= 1 && <path d="M0 66 Q40 58 100 70" stroke="#8a5a2e" strokeWidth="5" fill="none" strokeLinecap="round" />}
            {b >= 1 && <Leaf x={86} y={60} k={0.9} rot={-20} />}
            {b === 0 && <><Cloud x={24} y={24} s={0.8} /><Bird x={52} y={50} k={1.6} /><path d="M78 52 l12 -4 M78 54 l12 2 M79 53 l10 6" stroke="#c99a4a" strokeWidth="1.6" strokeLinecap="round" /></>}
            {b === 1 && <><Nest x={48} y={60} k={1.1} /><Bird x={78} y={46} k={1.1} /><path d="M86 48 l8 -2" stroke="#c99a4a" strokeWidth="1.6" /></>}
            {b === 2 && <><ellipse cx="42" cy="56" rx="5" ry="6.5" fill={g('W')} /><ellipse cx="52" cy="55" rx="5" ry="6.5" fill={g('W')} /><ellipse cx="47" cy="58" rx="5" ry="6.5" fill={g('W')} /><Nest x={48} y={60} k={1.1} /><Bird x={62} y={32} k={1} /></>}
            {b === 3 && (
              <>
                {[38, 48, 58].map((x) => <g key={x}><circle cx={x} cy={54} r={6} fill={g('Sun')} /><path d={`M${x - 3} ${48} l3 -6 l3 6z`} fill="#ff8a3d" /><Eye x={x - 2} y={54} r={1.6} /></g>)}
                <Nest x={48} y={60} k={1.1} />
                <Bird x={74} y={34} k={1} />
                <path d="M84 36 q2 4 -2 6" stroke="#8a5a2e" strokeWidth="1.5" fill="none" />
              </>
            )}
          </>
        ),
      };
    case 'qua-duong': {
      const vach = [0, 1, 2, 3, 4].map((i) => <rect key={i} x={20 + i * 14} y={60} width={8} height={22} fill="#fff" />);
      return {
        nen: 'BgHinh',
        noi: (
          <>
            <rect x="0" y="48" width="100" height="12" fill="#d6d0df" />
            <rect x="0" y="60" width="100" height="22" fill="#6b6f80" />
            <rect x="0" y="82" width="100" height="18" fill="#d6d0df" />
            {vach}
            {b === 0 && <><TrafficLight x={88} y={18} xanh={false} /><Kid x={30} y={28} k={0.65} /></>}
            {b === 1 && <><rect x="0" y="0" width="100" height="48" fill={g('Sky')} /><TrafficLight x={50} y={18} xanh /><path d="M50 26 m-2 -3 a2 2 0 1 0 0.1 0 M48 27 l-3 6 M50 27 l3 6" stroke="#0b3" strokeWidth="1" fill="none" /></>}
            {b === 2 && <><TrafficLight x={88} y={18} xanh /><Kid x={48} y={44} k={0.65} /></>}
            {b === 3 && <><TrafficLight x={88} y={18} xanh /><Kid x={62} y={66} k={0.65} /><path d="M72 58 l6 -6" stroke="#ffd9bf" strokeWidth="3" strokeLinecap="round" /></>}
          </>
        ),
      };
    }
    case 'vit-con':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <rect x="0" y="66" width="100" height="34" fill={g('H1')} />
            <path d="M52 66 Q60 60 100 62 V100 H60 Q50 84 52 66Z" fill={g('Water')} />
            {b === 0 && <><Duck x={30} y={70} k={1} /><Duck x={50} y={78} k={0.6} con /><Duck x={66} y={82} k={0.55} con /></>}
            {b === 1 && <><Duck x={34} y={76} k={0.8} con /><path d="M24 58 q2 -4 4 0 M42 56 q2 -4 4 0" stroke="#4fb0f0" strokeWidth="1.8" fill="none" /><text x="22" y="52" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="14" fill="#9157d6">?</text></>}
            {b === 2 && <><Duck x={28} y={74} k={0.6} con /><Duck x={76} y={76} k={1} /><path d="M86 84 q6 2 10 0" stroke="#fff" strokeWidth="1.6" fill="none" /></>}
            {b === 3 && <><Duck x={66} y={74} k={0.95} /><Duck x={86} y={84} k={0.6} con /><path d="M60 86 q6 2 10 0 M80 92 q4 2 8 0" stroke="#fff" strokeWidth="1.6" fill="none" /></>}
          </>
        ),
      };
    case 'gau-mat':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {co}
            {b === 0 && <><BearBody x={46} y={44} k={1.1} /><path d="M72 60 q4 -3 8 0 M74 68 q4 -3 8 0" stroke="#9d94ad" strokeWidth="1.8" fill="none" /><path d="M62 90 q8 -10 16 0z" fill="#fff" stroke="#c9c2d4" /></>}
            {b >= 1 && b <= 2 && (
              <>
                <rect x="66" y="10" width="10" height="76" rx="3" fill="#8a5a2e" />
                <circle cx="72" cy="12" r="20" fill={g('G')} />
                <Hive x={60} y={34} k={0.9} />
                <Bee x={44} y={20} k={0.8} />
              </>
            )}
            {b === 1 && <BearBody x={30} y={50} k={0.9} />}
            {b === 2 && <BearBody x={74} y={50} k={0.75} />}
            {b === 3 && <><BearBody x={40} y={44} k={1.1} /><HoneyPot x={70} y={76} k={1.2} /><path d="M62 18 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" /></>}
          </>
        ),
      };
  }
  return null;
}

/** Cảnh mới cho màn "Hoàn thành câu" (240×150); trả null nếu không có. */
function canhMoi(canh: string): { nen: string; noi: ReactNode } | null {
  switch (canh) {
    case 'ga-moi':
      return {
        nen: 'BgSo',
        noi: (
          <>
            <rect x="0" y="100" width="240" height="50" fill="#f1cfa6" />
            <Chicken x={70} y={96} k={2.4} />
            {[[140, 120], [166, 112], [192, 122], [216, 110]].map(([x, y]) => <Chick key={x} x={x} y={y} k={1.3} />)}
            {[[100, 136], [116, 132], [124, 140], [150, 140], [180, 142], [206, 136]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={2.6} ry={1.6} fill="#d99a10" />)}
          </>
        ),
      };
    case 'buom-hoa':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <Hills />
            <Flower x={96} y={64} k={2.2} />
            <Flower x={186} y={96} k={1.2} />
            <Butterfly x={160} y={46} k={1.6} />
            <path d="M120 60 q14 -30 30 -14" fill="none" stroke="#9d94ad" strokeWidth="1.6" strokeDasharray="3 4" />
          </>
        ),
      };
    case 'sau-la':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <Leaf x={120} y={90} k={6} rot={-8} />
            <circle cx={186} cy={80} r={14} fill="#e9fbf3" />
            <circle cx={176} cy={94} r={10} fill="#e9fbf3" />
            <g transform="translate(150 78) scale(1.8)"><Caterpillar x={0} y={0} /></g>
          </>
        ),
      };
    case 'be-doc':
      return {
        nen: 'BgTinh',
        noi: (
          <>
            <rect x="0" y="118" width="240" height="32" fill="#f1cfa6" />
            <Kid x={120} y={60} k={1.7} />
            <OpenBook x={120} y={104} k={1.7} />
            <Cloud x={200} y={30} s={0.8} />
          </>
        ),
      };
    case 'be-tuoi':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <Hills />
            <Kid x={74} y={70} k={1.6} />
            <WateringCan x={116} y={96} k={1.3} />
            <Plant x={188} y={112} st={2} k={1.2} />
            <Sun x={212} y={26} />
          </>
        ),
      };
    case 'mua-roi':
      return {
        nen: 'BgTinh',
        noi: (
          <>
            <Hills />
            <DarkCloud x={80} y={40} s={1.9} />
            <DarkCloud x={172} y={34} s={1.6} />
            {Array.from({ length: 16 }, (_, i) => {
              const x = 30 + i * 12;
              const y = 70 + (i % 4) * 10;
              return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 12} stroke="#2f93ea" strokeWidth="3" strokeLinecap="round" />;
            })}
            <ellipse cx="120" cy="138" rx="40" ry="5" fill="#8fd3ff" />
          </>
        ),
      };
    case 'cau-vong':
      return {
        nen: 'BgHinh',
        noi: (
          <>
            <g transform="translate(120 120) scale(2)"><Rainbow x={0} y={0} /></g>
            <Hills />
            <Cloud x={44} y={114} s={1.3} />
            <Cloud x={196} y={114} s={1.3} />
            <Sun x={212} y={24} />
          </>
        ),
      };
    case 'dem-chim':
      return {
        nen: 'BgHinh',
        noi: (
          <>
            <path d="M0 96 Q120 80 240 98" stroke="#8a5a2e" strokeWidth="7" fill="none" strokeLinecap="round" />
            <Leaf x={30} y={106} k={1.1} rot={20} />
            <Leaf x={226} y={108} k={1.1} rot={-20} />
            {[40, 82, 124, 166, 208].map((x, i) => <Bird key={x} x={x} y={76 + (i % 2) * 2} k={1.25} />)}
            <Cloud x={60} y={30} />
            <Cloud x={180} y={24} s={0.8} />
          </>
        ),
      };
  }
  return null;
}

/* ─────────── nét cho nhóm truyện thứ hai ─────────── */

function Ant({ x, y, k = 1, rot = 0, lat = false }: { x: number; y: number; k?: number; rot?: number; lat?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lat ? -k : k} ${k})`}>
      <path d="M-6 2 l-4 5 M0 2 l0 6 M6 2 l4 5 M-6 -1 l-4 -5 M6 -1 l4 -5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx={-7} cy={0} rx={4.5} ry={3.5} fill="#4a2f2f" />
      <ellipse cx={0} cy={0} rx={3} ry={2.6} fill="#4a2f2f" />
      <circle cx={6} cy={-1} r={3.4} fill="#4a2f2f" />
      <path d="M7 -4 q2 -5 5 -5 M5 -4 q0 -5 2 -6" stroke={INK} strokeWidth="1" fill="none" />
      <circle cx={7} cy={-1.5} r={0.9} fill="#fff" />
    </g>
  );
}

function Crow({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Sh x={0} y={16} w={12} />
      <path d="M-12 4 l-10 4 l10 4z" fill="#3a3550" />
      <ellipse cx={0} cy={5} rx={13} ry={10} fill="#4a4560" />
      <circle cx={9} cy={-6} r={7.5} fill="#4a4560" />
      <path d="M16 -7 l9 3 l-9 3z" fill="#ffb21a" />
      <Eye x={11} y={-8} r={2.2} />
      <ellipse cx={-2} cy={3} rx={8} ry={5} fill="#3a3550" transform="rotate(-15 -2 3)" />
      <path d="M-3 14 v5 M3 14 v5" stroke="#ffb21a" strokeWidth="1.6" />
    </g>
  );
}

function Jar({ x, y, muc }: { x: number; y: number; muc: number }) {
  // muc: mực nước 0..1 tính từ đáy
  const h = 36;
  return (
    <g>
      <Sh x={x} y={y + h / 2 + 2} w={16} />
      <path d={`M${x - 8} ${y - h / 2} h16 v4 q10 6 10 18 v${h / 2 - 8} q0 6 -6 6 h-24 q-6 0 -6 -6 v${-(h / 2 - 8)} q0 -12 10 -18z`} fill="rgba(255,255,255,.55)" stroke="#9d94ad" strokeWidth="1.6" />
      <rect x={x - 17} y={y + h / 2 - 2 - (h - 8) * muc} width={34} height={(h - 8) * muc} rx={4} fill={g('Water')} opacity=".8" />
    </g>
  );
}

function Cake({ x, y, nen = 0, cat = false }: { x: number; y: number; nen?: number; cat?: boolean }) {
  return (
    <g>
      <Sh x={x} y={y + 16} w={26} />
      <rect x={x - 24} y={y - 4} width={48} height={18} rx={4} fill={g('Pink')} />
      <path d={`M${x - 24} ${y} q6 6 12 0 q6 6 12 0 q6 6 12 0 q6 6 12 0`} fill="none" stroke="#fff" strokeWidth="3" />
      {cat && <path d={`M${x + 6} ${y - 4} l10 0 l-4 18 l-10 0z`} fill="#fff6fa" />}
      {[-12, 0, 12].map((d) => (
        <g key={d}>
          <rect x={x + d - 2} y={y - 16} width={4} height={12} rx={1} fill={g('Blue')} />
          {nen === 1 && <path d={`M${x + d} ${y - 24} q4 4 0 7 q-4 -3 0 -7z`} fill="#ffb21a" />}
          {nen === 2 && <path d={`M${x + d} ${y - 18} q3 -4 0 -8 q-3 -4 0 -8`} stroke="#c9c2d4" strokeWidth="1.2" fill="none" />}
        </g>
      ))}
    </g>
  );
}

function PaperPlane({ x, y, k = 1, rot = 0 }: { x: number; y: number; k?: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
      <path d="M-18 0 L18 -8 L-6 8z" fill="#fff" stroke="#9157d6" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M18 -8 L-8 2 L-6 8z" fill="#e2d4ff" stroke="#9157d6" strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  );
}

function Broom({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-1.5} y={-30} width={3} height={30} fill="#a86b36" />
      <path d="M-8 14 L-3 0 h6 L8 14z" fill="#e0b35a" />
      <path d="M-5 13 L-1 2 M0 13 V2 M5 13 L1 2" stroke="#b8862a" strokeWidth="1" />
    </g>
  );
}

function Radish({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-3 -8 q-8 -14 -4 -18 q4 8 5 10 q0 -12 5 -14 q2 10 -1 16 q6 -8 10 -6 q-4 8 -10 12z" fill="#5cbf4a" />
      <path d="M-10 -6 q10 -6 20 0 q0 18 -10 28 q-10 -10 -10 -28z" fill="#fff" stroke="#e2d6ea" />
      <path d="M-6 0 h4 M3 6 h4 M-4 12 h4" stroke="#e2d6ea" strokeWidth="1.2" />
    </g>
  );
}

function truyenMoi2(truyen: string, b: number): { nen: string; noi: ReactNode } | null {
  const co = <rect x="0" y="84" width="100" height="16" fill={g('H1')} />;
  const san = <rect x="0" y="86" width="100" height="14" fill="#f1cfa6" />;
  switch (truyen) {
    case 'tho-ca-rot':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <rect x="0" y="70" width="100" height="30" fill="#c99a6a" />
            {b === 0 && <><Rabbit x={32} y={50} s={1} />{[56, 68, 80].map((x) => <ellipse key={x} cx={x} cy={74} rx={2.5} ry={1.6} fill="#5a3a1a" />)}<path d="M44 52 q10 8 14 18" stroke="#8a5a2e" strokeWidth="1.2" strokeDasharray="2 3" fill="none" /></>}
            {b === 1 && [30, 50, 70].map((x) => <path key={x} d={`M${x} 70 q-5 -8 -2 -12 M${x} 70 q5 -8 2 -12`} stroke="#5cbf4a" strokeWidth="3" fill="none" strokeLinecap="round" />)}
            {b === 2 && [30, 50, 70].map((x) => <g key={x}><path d={`M${x} 72 q-10 -20 -4 -26 M${x} 72 q0 -22 2 -28 M${x} 72 q10 -20 6 -26`} stroke="#5cbf4a" strokeWidth="4" fill="none" strokeLinecap="round" /><path d={`M${x - 6} 72 h12 l-6 8z`} fill={g('Or')} /></g>)}
            {b === 3 && <><Rabbit x={40} y={48} s={1} /><Carrot x={66} y={46} k={1.3} rot={-20} /><Carrot x={76} y={60} k={1} rot={-40} /><path d="M66 66 q4 -4 10 0" stroke="#5a3a1a" strokeWidth="2" fill="none" /></>}
          </>
        ),
      };
    case 'ong-mat':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {b <= 1 && <>{co}<Flower x={50} y={46} k={1.6} /></>}
            {b === 0 && <><Bee x={20} y={24} k={1.2} /><path d="M30 26 q10 -4 14 8" stroke="#9d94ad" strokeWidth="1.2" strokeDasharray="2 3" fill="none" /></>}
            {b === 1 && <Bee x={52} y={30} k={1.3} />}
            {b >= 2 && <><path d="M60 0 v20" stroke="#8a5a2e" strokeWidth="4" /><Hive x={60} y={44} k={1.6} /></>}
            {b === 2 && <><Bee x={24} y={60} k={1.2} /><path d="M34 58 q10 -4 16 -10" stroke="#9d94ad" strokeWidth="1.2" strokeDasharray="2 3" fill="none" /></>}
            {b === 3 && <>{san}<HoneyPot x={24} y={76} k={1.3} /><path d="M56 58 q2 10 0 20" stroke="#ffb21a" strokeWidth="4" strokeLinecap="round" /><Bee x={86} y={24} k={0.9} /></>}
          </>
        ),
      };
    case 'cay-heo':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {san}
            {b === 0 && (
              <g>
                <path d="M36 74 h28 l-4 18 h-20z" fill={g('Or')} />
                <path d="M50 74 q0 -16 -8 -26 M50 66 q8 -4 12 4" stroke="#a8a060" strokeWidth="3" fill="none" />
                <ellipse cx="40" cy="50" rx="6" ry="3" fill="#c8b060" transform="rotate(60 40 50)" />
                <ellipse cx="62" cy="72" rx="6" ry="3" fill="#c8b060" transform="rotate(30 62 72)" />
                <Sun x={82} y={18} r={10} />
              </g>
            )}
            {b === 1 && <><Kid x={24} y={46} k={0.9} /><WateringCan x={46} y={58} k={0.8} /><Plant x={74} y={74} st={1} k={1} /></>}
            {b === 2 && <Plant x={50} y={74} st={2} k={1.2} />}
            {b === 3 && <><Plant x={50} y={74} st={2} k={1.2} /><Flower x={42} y={28} k={0.6} /><Flower x={58} y={26} k={0.6} /><Flower x={50} y={20} k={0.6} /></>}
          </>
        ),
      };
    case 'quet-nha':
      return {
        nen: 'BgTinh',
        noi: (
          <>
            <rect x="0" y="76" width="100" height="24" fill="#f1cfa6" />
            {b <= 1 && [[20, 88], [40, 92], [62, 86], [78, 94]].map(([x, y]) => <path key={x} d={`M${x} ${y} l4 -3 l3 3 l-3 2z`} fill="#a89a80" />)}
            {b === 0 && <><Kid x={50} y={40} k={1} /><path d="M40 20 q2 -6 6 -2" stroke="#9d94ad" strokeWidth="1.6" fill="none" /></>}
            {b === 1 && <><Kid x={36} y={40} k={1} /><Broom x={56} y={70} rot={-25} /></>}
            {b === 2 && (
              <>
                <Kid x={30} y={40} k={1} />
                <path d="M62 60 h24 l-3 26 h-18z" fill={g('Mint')} />
                <rect x="60" y="56" width="28" height="5" rx="2" fill="#16ad80" />
                <path d="M44 52 l14 6" stroke="#a86b36" strokeWidth="3" />
                <path d="M58 54 l12 -2 l-2 8z" fill="#c9c2d4" />
              </>
            )}
            {b === 3 && <><Kid x={32} y={40} k={1} /><Kid x={70} y={30} k={1.3} /><path d="M46 14 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" /><path d="M12 92 l4 -4 M86 90 l4 -4" stroke="#fff" strokeWidth="2" /></>}
          </>
        ),
      };
    case 'sinh-nhat':
      return {
        nen: 'BgSo',
        noi: (
          <>
            <rect x="0" y="70" width="100" height="30" fill={g('Wood')} />
            {b === 0 && <><Cake x={50} y={60} /><Balloon x={16} y={24} r={8} day /><Balloon x={86} y={20} r={7} day /></>}
            {b === 1 && <><Cake x={50} y={60} nen={1} /><path d="M30 30 l-6 -6 M70 30 l6 -6 M50 24 v-8" stroke="#ffc531" strokeWidth="2" strokeLinecap="round" /></>}
            {b === 2 && <><Cake x={62} y={60} nen={2} /><Kid x={20} y={34} k={0.9} /><path d="M32 36 q6 -2 12 0 M32 40 q6 0 12 2" stroke="#9bd6ff" strokeWidth="1.8" fill="none" strokeLinecap="round" /></>}
            {b === 3 && <><Cake x={44} y={60} nen={2} cat /><path d="M78 70 q0 -8 8 -8 q8 0 8 8z" fill="#fff" stroke="#c9c2d4" /><path d="M80 64 l6 -4 l6 4z" fill={g('Pink')} /><path d="M62 34 l8 -16" stroke="#c9c2d4" strokeWidth="2.5" strokeLinecap="round" /></>}
          </>
        ),
      };
    case 'may-bay':
      return {
        nen: b === 3 ? 'BgHinh' : 'BgTinh',
        noi: (
          <>
            {b === 3 ? co : <rect x="0" y="70" width="100" height="30" fill={g('Wood')} />}
            {b === 0 && <rect x="26" y="34" width="48" height="34" fill="#fff" stroke="#c9c2d4" strokeWidth="1.5" transform="rotate(-6 50 50)" />}
            {b === 1 && <><path d="M26 66 h48 l-24 -30z" fill="#fff" stroke="#c9c2d4" strokeWidth="1.5" /><path d="M50 36 v30" stroke="#c9c2d4" strokeDasharray="3 3" /><path d="M78 46 q6 6 0 12" stroke="#9157d6" strokeWidth="1.6" fill="none"/></>}
            {b === 2 && <PaperPlane x={50} y={54} k={1.6} />}
            {b === 3 && <><Kid x={22} y={52} k={0.9} /><PaperPlane x={74} y={24} k={1} rot={-15} /><path d="M34 46 q18 -10 30 -18" stroke="#9d94ad" strokeWidth="1.2" strokeDasharray="2 3" fill="none" /><Cloud x={50} y={14} s={0.6} /></>}
          </>
        ),
      };
    case 'kien-tha':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {co}
            {b === 3 && <path d="M74 84 q12 -16 24 0z" fill="#a86b36" />}
            {b === 0 && <><ellipse cx="60" cy="80" rx="10" ry="5" fill="#fffdf6" stroke="#e6dcf2" /><Ant x={30} y={80} k={1.3} /><text x="38" y="62" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="14" fill="#9157d6">!</text></>}
            {b === 1 && <><ellipse cx="54" cy="80" rx="10" ry="5" fill="#fffdf6" stroke="#e6dcf2" /><Ant x={40} y={80} k={1.3} /><path d="M24 74 q2 -4 4 0 M20 80 q2 -4 4 0" stroke="#4fb0f0" strokeWidth="1.6" fill="none" /></>}
            {b === 2 && <><Ant x={30} y={80} k={1.2} /><Ant x={60} y={78} k={1} lat /><Ant x={76} y={80} k={1} lat /><Ant x={88} y={76} k={0.9} lat /><path d="M40 60 q6 -6 12 0" stroke="#9157d6" strokeWidth="1.6" fill="none" /></>}
            {b === 3 && <>{[30, 42, 54, 66].map((x, i) => <Ant key={x} x={x} y={82 + (i % 2) * 2} k={0.9} />)}<ellipse cx="48" cy="70" rx="14" ry="6" fill="#fffdf6" stroke="#e6dcf2" /></>}
          </>
        ),
      };
    case 'bong-lan':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <rect x="0" y="70" width="100" height="30" fill={g('H1')} />
            <path d="M50 74 Q62 66 100 68 V100 H58 Q46 86 50 74Z" fill={g('Water')} />
            {b === 0 && <><Kid x={24} y={44} k={0.9} /><circle cx="42" cy="82" r="6" fill={g('Pink')} /><path d="M48 80 h8" stroke="#fff" strokeWidth="2" /></>}
            {b === 1 && <><Kid x={24} y={44} k={0.9} /><circle cx="76" cy="80" r="6" fill={g('Pink')} /><text x="36" y="34" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="14" fill="#9157d6">?</text></>}
            {b === 2 && <><Kid x={24} y={44} k={0.9} /><Duck x={80} y={80} k={0.8} /><circle cx="64" cy="82" r="6" fill={g('Pink')} /></>}
            {b === 3 && <><Kid x={30} y={44} k={0.9} /><circle cx="44" cy="70" r="6" fill={g('Pink')} /><Duck x={74} y={80} k={0.8} /><path d="M50 30 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" /></>}
          </>
        ),
      };
    case 'ga-lac':
      return {
        nen: 'BgDo',
        noi: (
          <>
            {co}
            {b === 0 && <><Chicken x={20} y={70} k={0.9} /><Chick x={70} y={78} k={0.9} /><Butterfly x={86} y={60} k={0.5} /></>}
            {b === 1 && <><Chick x={50} y={74} k={1.4} /><path d="M42 70 q-2 6 0 8" stroke="#4fb0f0" strokeWidth="2" fill="none" /><text x="60" y="52" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="16" fill="#9157d6">?</text><Tree x={16} y={42} k={0.6} /><Tree x={86} y={44} k={0.5} /></>}
            {b === 2 && <><Duck x={40} y={74} k={0.9} /><Chick x={68} y={80} k={0.9} /><path d="M30 60 l-10 -4" stroke="#9157d6" strokeWidth="2" strokeLinecap="round" /></>}
            {b === 3 && <><Chicken x={40} y={70} k={1.1} /><Chick x={68} y={80} k={0.9} /><path d="M62 52 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" /></>}
          </>
        ),
      };
    case 'qua-nuoc':
      return {
        nen: 'BgSo',
        noi: (
          <>
            {san}
            {b === 0 && <><Crow x={50} y={58} k={1.3} /><Sun x={82} y={18} r={10} /><path d="M24 44 q2 -6 4 0" stroke="#4fb0f0" strokeWidth="2" fill="none" /></>}
            {b >= 1 && <Jar x={60} y={68} muc={b === 3 ? 0.85 : b === 2 ? 0.5 : 0.25} />}
            {b === 1 && <><Crow x={24} y={60} k={1} /><text x="40" y="36" fontFamily="Baloo 2,Nunito,sans-serif" fontWeight="800" fontSize="14" fill="#9157d6">?</text></>}
            {b === 2 && <><Crow x={28} y={50} k={1} /><circle cx="56" cy="80" r="3.5" fill="#9d94ad" /><circle cx="64" cy="82" r="3.5" fill="#9d94ad" /><circle cx="52" cy="46" r="3" fill="#9d94ad" />{[[14, 90], [20, 92], [26, 90]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={3} fill="#9d94ad" />)}</>}
            {b === 3 && <><g transform="rotate(30 36 52)"><Crow x={36} y={52} k={1} /></g><circle cx="56" cy="80" r="3.5" fill="#9d94ad" /></>}
          </>
        ),
      };
    case 'chim-kien':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <rect x="0" y="52" width="100" height="48" fill={g('Water')} />
            <path d="M0 56 q12 -4 25 0 t25 0 t25 0 t25 0" stroke="#fff" strokeWidth="1.5" fill="none" opacity=".7" />
            <rect x="0" y="40" width="30" height="16" fill={g('H1')} />
            {b <= 2 && <path d="M60 0 q10 20 40 24" stroke="#8a5a2e" strokeWidth="4" fill="none" />}
            {b === 0 && <><Ant x={56} y={70} k={1.2} rot={20} /><circle cx="56" cy="70" r="12" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".8" /><Bird x={82} y={20} k={1} /></>}
            {b === 1 && <><Bird x={82} y={20} k={1} /><Leaf x={60} y={44} k={1} rot={30} /><path d="M72 26 q-8 6 -10 14" stroke="#9d94ad" strokeWidth="1.2" strokeDasharray="2 3" fill="none" /><Ant x={50} y={74} k={1} /></>}
            {b === 2 && <><Bird x={82} y={20} k={1} /><Leaf x={56} y={64} k={1.5} /><Ant x={56} y={60} k={1} /></>}
            {b === 3 && <><Leaf x={66} y={60} k={1.3} /><Ant x={16} y={36} k={1.1} /><Bird x={54} y={22} k={1.1} /><path d="M30 20 q4 -6 8 0 q4 -6 8 0 q-8 10 -8 10 q0 0 -8 -10z" fill="#ff5c92" /></>}
          </>
        ),
      };
    case 'cu-cai':
      return {
        nen: 'BgDo',
        noi: (
          <>
            <rect x="0" y="70" width="100" height="30" fill="#c99a6a" />
            {b === 0 && <><Kid x={30} y={36} k={1} /><path d="M30 14 q-10 -2 -12 8 q2 -6 12 -6 q10 0 12 6 q-2 -10 -12 -8z" fill="#ddd" /><path d="M60 70 q-4 -8 -1 -12 M60 70 q4 -8 1 -12" stroke="#5cbf4a" strokeWidth="3" fill="none" /></>}
            {b === 1 && <Radish x={50} y={64} k={1.8} />}
            {b === 2 && <><Radish x={70} y={66} k={1.5} /><Kid x={36} y={38} k={1} /><path d="M36 16 q-10 -2 -12 8 q2 -6 12 -6 q10 0 12 6 q-2 -10 -12 -8z" fill="#ddd" /><path d="M48 50 l14 -14" stroke="#ffd9bf" strokeWidth="4" strokeLinecap="round" /></>}
            {b === 3 && <><Radish x={82} y={46} k={1.2} /><Kid x={60} y={46} k={0.75} /><Kid x={40} y={50} k={0.7} /><Kid x={20} y={54} k={0.6} /><path d="M10 80 l6 -6 M90 78 l4 -6" stroke="#fff" strokeWidth="2" /></>}
          </>
        ),
      };
  }
  return null;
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
  } else {
    const m = truyenMoi(truyen, buoc) ?? truyenMoi2(truyen, buoc);
    if (m) {
      nen = m.nen;
      noi = m.noi;
    }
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
