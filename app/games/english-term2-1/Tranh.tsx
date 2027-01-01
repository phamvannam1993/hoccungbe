// Hình vẽ SVG cho trò "Tiếng Anh 1 kỳ 2", vẽ theo bản vẽ "Trò chơi kỳ 2 lớp 1" (mảng TA): nền pastel,
// đồ vật bo tròn, bóng đổ mềm, vệt sáng. Mỗi đồ vật vẽ quanh gốc (0, 0) để đặt bằng <g transform>.
// Không dùng hook để BieuTuongMan dùng được ở server.

import type { ReactNode } from 'react';

export const INK = '#2b2140';
const G = (id: string) => `url(#e2${id})`;

/** Bảng màu chuyển sắc dùng chung. Đặt trong mỗi SVG có dùng G(...). */
export function Defs() {
  const lin = (id: string, a: string, b: string) => (
    <linearGradient id={`e2${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
  const rad = (id: string, a: string, m: string | null, b: string) => (
    <radialGradient id={`e2${id}`} cx=".35" cy=".3" r=".8">
      <stop offset="0" stopColor={a} />
      {m && <stop offset=".58" stopColor={m} />}
      <stop offset="1" stopColor={b} />
    </radialGradient>
  );
  return (
    <defs>
      {lin('tpink', '#ff95ba', '#ff4f88')}
      {lin('tpur', '#c39af5', '#8a4fd2')}
      {lin('tblue', '#7bc9ff', '#2a8be6')}
      {lin('tsun', '#ffe07a', '#ffb21a')}
      {lin('tmint', '#6fe6c2', '#16ad80')}
      {lin('tor', '#ffab88', '#ff6233')}
      {lin('tgrey', '#c9c2d4', '#9d94ad')}
      {lin('wood', '#d49a5e', '#a86b36')}
      {lin('water', '#8fd3ff', '#4fb0f0')}
      {lin('h1', '#8fdc6c', '#5fb944')}
      {lin('h2', '#c8efaa', '#a3df82')}
      {lin('wall', '#fff1df', '#ffe6cc')}
      {lin('sky', '#c8e6ff', '#f4faff')}
      {lin('skyso', '#ffd6e6', '#fff6fa')}
      {lin('skytinh', '#e2d4ff', '#fbf8ff')}
      {lin('skydo', '#c9f3e2', '#f3fffa')}
      <linearGradient id="e2gloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".6" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      {rad('rA', '#ff8a7a', '#e8382f', '#b81f1a')}
      {rad('rO', '#ffd27a', '#ff9a1f', '#e06b00')}
      {rad('rG', '#9df07a', '#4fbf3a', '#2f8f25')}
      {rad('rW', '#ffffff', null, '#e9e1ef')}
      {rad('rB', '#d9a06a', null, '#9a6234')}
      {rad('rBl', '#8fd0ff', null, '#2a86dc')}
    </defs>
  );
}

export const Bong = ({ x = 0, y = 0, w }: { x?: number; y?: number; w: number }) => (
  <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill="rgba(70,30,90,.16)" />
);

const Mat = ({ x, y, r = 3 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <circle cx={x + r * 0.25} cy={y + r * 0.15} r={r * 0.55} fill={INK} />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.2} fill="#fff" />
  </g>
);
const Ma = ({ x, y }: { x: number; y: number }) => <ellipse cx={x} cy={y} rx={3.5} ry={2.2} fill="rgba(255,110,150,.55)" />;

/* ═══════════ Unit 9: đồ trên kệ (đáy ở y = 0) ═══════════ */

export function DongHo() {
  const r = 22;
  return (
    <g>
      <Bong y={0} w={18} />
      <path d="M-14 -4 l-5 5 M14 -4 l5 5" stroke="#8a4fd2" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-15" cy="-44" r="6" fill={G('tsun')} />
      <circle cx="15" cy="-44" r="6" fill={G('tsun')} />
      <circle cx="0" cy={-r - 4} r={r} fill={G('tpur')} />
      <circle cx="0" cy={-r - 4} r={r - 4.5} fill="#fff" />
      {[0, 3, 6, 9].map((i) => (
        <circle key={i} cx={13 * Math.sin((i * Math.PI) / 6)} cy={-r - 4 - 13 * Math.cos((i * Math.PI) / 6)} r="1.7" fill="#9d94ad" />
      ))}
      <line x1="0" y1={-r - 4} x2="0" y2={-r - 18} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="0" y1={-r - 4} x2="8" y2={-r - 8} stroke="#ff5c92" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy={-r - 4} r="2.6" fill={INK} />
      <ellipse cx="-8" cy={-r - 16} rx="6" ry="3" fill="#fff" opacity=".6" />
    </g>
  );
}

export function LauNha() {
  return (
    <g>
      <Bong y={0} w={16} />
      <line x1="0" y1="-64" x2="0" y2="-16" stroke="#a86b36" strokeWidth="5" strokeLinecap="round" />
      <line x1="-1" y1="-60" x2="-1" y2="-22" stroke="#e0b27e" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M-11 -18 h22 l5 9 h-32z" fill="#2f93ea" />
      {[-12, -6, 0, 6, 12].map((x) => (
        <path key={x} d={`M${x} -9 q1 5 ${x / 4} 9`} stroke="#8fd0ff" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      ))}
    </g>
  );
}

export function NoiNau() {
  return (
    <g>
      <Bong y={0} w={22} />
      <path d="M-24 -26 q-6 0 -6 5 M24 -26 q6 0 6 5" stroke="#8b829a" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M-22 -28 h44 q0 28 -22 28 q-22 0 -22 -28z" fill={G('tgrey')} />
      <rect x="-25" y="-32" width="50" height="7" rx="3" fill="#8b829a" />
      <path d="M-20 -32 q20 -14 40 0z" fill="#b3aac2" />
      <circle cx="0" cy="-40" r="4" fill="#8b829a" />
      <path d="M-16 -20 q2 12 12 14" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".55" />
    </g>
  );
}

export function KhoaO() {
  return (
    <g>
      <Bong y={0} w={16} />
      <path d="M-11 -26 v-10 a11 11 0 0 1 22 0 v10" stroke="#9d94ad" strokeWidth="5.5" fill="none" />
      <rect x="-18" y="-28" width="36" height="28" rx="6" fill={G('tsun')} />
      <rect x="-15" y="-26" width="30" height="9" rx="4" fill={G('gloss')} />
      <circle cx="0" cy="-15" r="4" fill="#a86b00" />
      <rect x="-1.6" y="-14" width="3.2" height="8" rx="1.5" fill="#a86b00" />
    </g>
  );
}

/* ═══════════ Unit 10: con vật, người (tâm ở 0,0; cỡ ~ 80) ═══════════ */

export function Khi() {
  return (
    <g>
      <Bong y={38} w={24} />
      <path d="M22 26 q24 0 16 -22 q-4 -10 -10 -4" stroke="#8a5530" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="0" cy="22" rx="20" ry="18" fill={G('rB')} />
      <ellipse cx="0" cy="25" rx="12" ry="11" fill="#f6d6b0" />
      <circle cx="-24" cy="-10" r="10" fill={G('rB')} />
      <circle cx="24" cy="-10" r="10" fill={G('rB')} />
      <circle cx="-24" cy="-10" r="5" fill="#f6d6b0" />
      <circle cx="24" cy="-10" r="5" fill="#f6d6b0" />
      <circle cx="0" cy="-8" r="23" fill={G('rB')} />
      <ellipse cx="0" cy="-1" rx="16" ry="12" fill="#f6d6b0" />
      <ellipse cx="-7" cy="-13" rx="7" ry="7.5" fill="#f6d6b0" />
      <ellipse cx="7" cy="-13" rx="7" ry="7.5" fill="#f6d6b0" />
      <Mat x={-7} y={-13} r={3.6} />
      <Mat x={7} y={-13} r={3.6} />
      <path d="M-6 3 q6 5 12 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Ma x={-12} y={0} />
      <Ma x={12} y={0} />
    </g>
  );
}

export function Chuot() {
  return (
    <g>
      <Bong y={26} w={24} />
      <path d="M18 14 q26 2 14 24" stroke="#b9b1c6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="-15" cy="-16" r="13" fill="#c9c2d4" />
      <circle cx="15" cy="-16" r="13" fill="#c9c2d4" />
      <circle cx="-15" cy="-16" r="7.5" fill="#ffc2d6" />
      <circle cx="15" cy="-16" r="7.5" fill="#ffc2d6" />
      <ellipse cx="0" cy="4" rx="21" ry="20" fill={G('rW')} stroke="#cfc6dc" strokeWidth="1.5" />
      <Mat x={-7} y={0} r={3.4} />
      <Mat x={7} y={0} r={3.4} />
      <circle cx="0" cy="9" r="3.4" fill="#ff7aa6" />
      <path d="M-5 9 l-14 -3 M-5 11 l-14 3 M5 9 l14 -3 M5 11 l14 3" stroke="#9d94ad" strokeWidth="1.2" />
      <Ma x={-12} y={10} />
      <Ma x={12} y={10} />
    </g>
  );
}

export function Xoai() {
  return (
    <g>
      <Bong y={30} w={24} />
      <path d="M-6 -30 q-26 14 -18 40 q10 22 32 14 q20 -10 12 -34 q-8 -20 -26 -20z" fill={G('tsun')} />
      <path d="M-6 -30 q-26 14 -18 40 q10 22 32 14 q-24 -4 -14 -54z" fill="#ff9a1f" opacity=".45" />
      <ellipse cx="-10" cy="-12" rx="4" ry="8" fill="#fff" opacity=".55" transform="rotate(20 -10 -12)" />
      <path d="M-4 -30 q2 -8 6 -10" stroke="#6b3d1a" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M2 -38 q16 -10 26 0 q-14 8 -26 0z" fill={G('rG')} />
    </g>
  );
}

export function Me() {
  return (
    <g>
      <Bong y={40} w={26} />
      <path d="M-26 40 q0 -24 26 -24 q26 0 26 24z" fill={G('tpink')} />
      <path d="M-24 -6 q-8 30 4 40 h40 q12 -10 4 -40z" fill="#7a4a22" />
      <circle cx="0" cy="-8" r="21" fill="#ffd9bf" />
      <path d="M-22 -10 q2 -26 24 -24 q22 2 20 26 q-12 -4 -20 -16 q-8 12 -24 14z" fill="#8a5530" />
      <Mat x={-7} y={-6} r={3.2} />
      <Mat x={7} y={-6} r={3.2} />
      <path d="M-6 4 q6 5 12 0" stroke="#c2413f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <Ma x={-12} y={2} />
      <Ma x={12} y={2} />
    </g>
  );
}

export function Ngua() {
  return (
    <g>
      <Bong y={38} w={24} />
      <path d="M-8 38 q-6 -30 2 -44 l-6 -12 q10 -10 22 -2 l18 20 q6 8 -2 14 q-8 4 -14 -2 l-4 -4 q2 18 6 30z" fill={G('rB')} />
      <path d="M-6 -6 q-8 -10 -4 -22 q6 6 4 10 q4 -8 10 -8 q-2 8 -4 12z" fill="#5a3418" />
      <path d="M-12 -18 l-2 -12 l8 8z" fill="#8a5530" />
      <ellipse cx="22" cy="14" rx="7" ry="6" fill="#e8b987" />
      <circle cx="24" cy="13" r="1.6" fill={INK} />
      <Mat x={6} y={-6} r={3.2} />
    </g>
  );
}

/* ═══════════ Unit 11: xe, mặt trời, bé chạy (tâm 0,0; rộng ~ 160) ═══════════ */

export function XeBuyt() {
  return (
    <g>
      <Bong y={44} w={76} />
      <rect x="-76" y="-34" width="152" height="70" rx="16" fill={G('tsun')} />
      <rect x="-76" y="-34" width="152" height="20" rx="14" fill="#fff" opacity=".25" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-64 + i * 32} y="-22" width="24" height="24" rx="5" fill="#d6f0ff" />
      ))}
      <rect x="-76" y="12" width="152" height="6" fill="#ff8a3d" />
      <rect x="64" y="-6" width="10" height="8" rx="2" fill="#fff6c8" />
      <circle cx="-44" cy="38" r="13" fill="#3a2f4c" />
      <circle cx="-44" cy="38" r="5" fill="#c9bfd6" />
      <circle cx="44" cy="38" r="13" fill="#3a2f4c" />
      <circle cx="44" cy="38" r="5" fill="#c9bfd6" />
    </g>
  );
}

export function XeTai() {
  return (
    <g>
      <Bong y={44} w={76} />
      <rect x="-78" y="-38" width="100" height="70" rx="8" fill={G('tblue')} />
      <rect x="-74" y="-34" width="92" height="16" rx="6" fill={G('gloss')} />
      <path d="M26 -14 h28 l22 24 v22 h-50z" fill={G('tor')} />
      <path d="M32 -8 h18 l14 16 h-32z" fill="#d6f0ff" />
      <circle cx="-48" cy="38" r="13" fill="#3a2f4c" />
      <circle cx="-48" cy="38" r="5" fill="#c9bfd6" />
      <circle cx="-14" cy="38" r="13" fill="#3a2f4c" />
      <circle cx="-14" cy="38" r="5" fill="#c9bfd6" />
      <circle cx="52" cy="38" r="13" fill="#3a2f4c" />
      <circle cx="52" cy="38" r="5" fill="#c9bfd6" />
    </g>
  );
}

export function MatTroi({ r = 30 }: { r?: number }) {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return (
          <line key={i} x1={Math.cos(a) * (r + 7)} y1={Math.sin(a) * (r + 7)} x2={Math.cos(a) * (r * 1.45 + 6)} y2={Math.sin(a) * (r * 1.45 + 6)} stroke="#ffb21a" strokeWidth="5" strokeLinecap="round" />
        );
      })}
      <circle r={r + 6} fill="rgba(255,216,77,.3)" />
      <circle r={r} fill={G('tsun')} />
      <Mat x={-r * 0.3} y={-r * 0.12} r={r * 0.12} />
      <Mat x={r * 0.3} y={-r * 0.12} r={r * 0.12} />
      <path d={`M${-r * 0.3} ${r * 0.25} q${r * 0.3} ${r * 0.25} ${r * 0.6} 0`} stroke="#c2570c" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <Ma x={-r * 0.55} y={r * 0.2} />
      <Ma x={r * 0.55} y={r * 0.2} />
    </g>
  );
}

export function BeChay() {
  return (
    <g>
      <Bong y={48} w={34} />
      <path d="M-4 18 l-20 14 l-10 14" stroke="#4a3a5a" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M4 18 l14 12 l18 -4" stroke="#4a3a5a" strokeWidth="9" strokeLinecap="round" fill="none" />
      <ellipse cx="-36" cy="48" rx="9" ry="5" fill="#ff5c92" />
      <ellipse cx="40" cy="26" rx="9" ry="5" fill="#ff5c92" transform="rotate(-20 40 26)" />
      <path d="M-14 -10 l-18 14 M14 -12 l16 -14" stroke="#ffd9bf" strokeWidth="8" strokeLinecap="round" />
      <rect x="-16" y="-22" width="32" height="44" rx="12" fill={G('tmint')} />
      <circle cx="0" cy="-42" r="18" fill="#ffd9bf" />
      <path d="M-18 -44 q2 -20 20 -18 q16 2 16 16 q-10 -8 -22 -4 q-6 -4 -14 6z" fill="#5a3418" />
      <Mat x={-6} y={-42} r={2.8} />
      <Mat x={6} y={-42} r={2.8} />
      <path d="M-5 -33 q5 4 10 0" stroke="#c2413f" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M-44 -30 h-16 M-40 -18 h-22 M-44 -6 h-14" stroke="#9fd3ff" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  );
}

/* ═══════════ Unit 12: cảnh hồ ═══════════ */

export function La({ k = 1, rot = 0 }: { k?: number; rot?: number }) {
  return (
    <g transform={`rotate(${rot}) scale(${k})`}>
      <path d="M-14 0 q14 -14 28 0 q-14 14 -28 0z" fill={G('rG')} />
      <line x1="-14" y1="0" x2="14" y2="0" stroke="#2f7e27" strokeWidth="1.4" />
      <path d="M-4 0 l4 -5 M4 0 l4 -4 M-4 0 l4 5 M4 0 l4 4" stroke="#2f7e27" strokeWidth="1" />
      <path d="M14 0 l6 0" stroke="#2f7e27" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export function QuaChanh({ k = 1 }: { k?: number }) {
  return (
    <g transform={`scale(${k})`}>
      <ellipse cx="0" cy="0" rx="12" ry="8.5" fill={G('tsun')} stroke="#e39a00" strokeWidth="1.2" />
      <ellipse cx="12" cy="0" rx="3" ry="2.4" fill="#ffb21a" />
      <ellipse cx="-12" cy="0" rx="2" ry="1.8" fill="#ffb21a" />
      <ellipse cx="-3.5" cy="-3" rx="3.6" ry="1.8" fill="#fff" opacity=".65" />
    </g>
  );
}

export function GioChanh() {
  return (
    <g>
      <Bong y={22} w={34} />
      <g transform="translate(-15 -5) rotate(-12)"><QuaChanh k={1.2} /></g>
      <g transform="translate(15 -5) rotate(10)"><QuaChanh k={1.2} /></g>
      <g transform="translate(0 -18)"><QuaChanh k={1.2} /></g>
      <path d="M-32 -2 h64 l-8 24 h-48z" fill={G('wood')} />
      <rect x="-34" y="-6" width="68" height="8" rx="4" fill="#9a6234" />
      {[-18, -6, 6, 18].map((x) => (
        <line key={x} x1={x} y1="3" x2={x * 0.8} y2="20" stroke="#8a552a" strokeWidth="1.4" opacity=".6" />
      ))}
    </g>
  );
}

export function Vit() {
  return (
    <g>
      <path d="M-22 4 q0 16 22 16 q24 0 26 -16 q-6 4 -14 2 q-4 -8 -14 -8 q-10 0 -20 6z" fill={G('rW')} stroke="#e2d6ea" />
      <path d="M-22 4 l-8 -8 q4 10 8 14z" fill={G('rW')} stroke="#e2d6ea" />
      <circle cx="14" cy="-8" r="11" fill={G('rW')} stroke="#e2d6ea" />
      <path d="M24 -8 l12 2 l-12 5z" fill="#ffa41b" />
      <Mat x={16} y={-11} r={2.6} />
      <path d="M-8 6 q8 8 16 0" stroke="#d9cde2" strokeWidth="2" fill="none" />
    </g>
  );
}

export function Ca() {
  return (
    <g>
      <path d="M14 0 l14 -10 v20z" fill={G('tor')} />
      <ellipse cx="0" cy="0" rx="18" ry="12" fill={G('rO')} />
      <path d="M-4 -11 q6 -8 12 0z" fill={G('tor')} />
      <Mat x={-8} y={-2} r={3.4} />
      <path d="M-17 3 q3 2 5 0" stroke="#a84a00" strokeWidth="1.4" fill="none" />
    </g>
  );
}

export function Chim() {
  return (
    <g>
      <circle r="12" fill={G('rBl')} />
      <ellipse cx="-2" cy="3" rx="6" ry="4" fill="rgba(0,0,0,.12)" />
      <path d="M10 -1 l9 3 l-9 3z" fill="#ffa41b" />
      <Mat x={4} y={-3} r={2.8} />
      <path d="M-11 -2 l-8 -5 l2 9z" fill={G('rBl')} />
    </g>
  );
}

export function Ech() {
  return (
    <g>
      <Bong y={14} w={18} />
      <ellipse cx="0" cy="4" rx="17" ry="12" fill={G('rG')} />
      <ellipse cx="0" cy="8" rx="10" ry="6" fill="#c9f5a8" />
      <circle cx="-8" cy="-7" r="7" fill={G('rG')} />
      <circle cx="8" cy="-7" r="7" fill={G('rG')} />
      <Mat x={-8} y={-7} r={4.5} />
      <Mat x={8} y={-7} r={4.5} />
      <path d="M-6 3 q6 5 12 0" stroke="#1f6b17" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <Ma x={-11} y={2} />
      <Ma x={11} y={2} />
    </g>
  );
}

export function Bong2({ r = 13 }: { r?: number }) {
  return (
    <g>
      <circle r={r} fill={G('rBl')} />
      <path d={`M${-r} 0 q${r} ${-r * 0.7} ${r * 2} 0`} stroke="#fff" strokeWidth="2.2" fill="none" />
      <path d={`M0 ${-r} q${-r * 0.6} ${r} 0 ${r * 2}`} stroke="#fff" strokeWidth="1.6" fill="none" opacity=".7" />
      <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.22} fill="rgba(255,255,255,.7)" />
    </g>
  );
}

/* ═══════════ Unit 13: món ăn (mỗi món trong viewBox 120 × 100) ═══════════ */

export function MonAn({ mon }: { mon: 'noodles' | 'nuts' | 'bananas' | 'chips' | 'mango' }) {
  return (
    <svg viewBox="0 0 120 100" width="100%" height="100%" aria-hidden>
      <Defs />
      <ellipse cx="60" cy="80" rx="50" ry="13" fill="#fff" stroke="#e6dcf0" strokeWidth="2" />
      <ellipse cx="60" cy="78" rx="36" ry="7" fill="#f7f2fb" />
      {mon === 'noodles' && (
        <g>
          {[-12, -3, 6].map((d) => (
            <path key={d} d={`M${60 + d} 50 q4 -8 0 -13 q-4 -5 0 -11`} stroke="#f2c35a" strokeWidth="3" fill="none" strokeLinecap="round" />
          ))}
          <path d="M30 50 h60 q-2 28 -30 28 q-28 0 -30 -28z" fill={G('tblue')} />
          <path d="M34 56 q26 6 52 0" stroke="#fff" strokeWidth="2" fill="none" opacity=".5" />
          <ellipse cx="60" cy="50" rx="30" ry="7" fill="#ffe6a8" />
          <path d="M44 48 q6 -4 12 0 q6 4 12 0 q6 -4 10 0" stroke="#f2c35a" strokeWidth="2.6" fill="none" />
          <line x1="66" y1="48" x2="92" y2="16" stroke="#a86b36" strokeWidth="3.4" strokeLinecap="round" />
          <line x1="72" y1="50" x2="100" y2="22" stroke="#a86b36" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}
      {mon === 'nuts' && (
        <g>
          {[[42, 70, 20], [60, 73, -10], [78, 70, 30], [50, 60, -30], [70, 60, 15], [60, 50, 60], [86, 61, -20], [34, 61, 40]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <ellipse cx="-5" cy="0" rx="7" ry="6" fill="#e6b877" stroke="#b98445" strokeWidth="1" />
              <ellipse cx="5" cy="0" rx="6.4" ry="5.6" fill="#e6b877" stroke="#b98445" strokeWidth="1" />
              <ellipse cx="0" cy="0" rx="3" ry="4.2" fill="#e6b877" />
              <path d="M-8 -1 h2 M-4 2 h2 M3 -2 h2 M6 2 h2" stroke="#b98445" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          ))}
        </g>
      )}
      {mon === 'bananas' && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${60 + (i - 1) * 6} ${50 + i * 9}) rotate(${(i - 1) * 8}) scale(1.7)`}>
              <path d="M-16 -8 q16 14 32 -2 q-2 16 -16 17 q-15 0 -16 -15z" fill={G('tsun')} stroke="#d99a00" strokeWidth=".8" />
              <path d="M-11 -1 q11 8 22 -1" stroke="#fff" strokeWidth="1.2" fill="none" opacity=".6" />
              <path d="M16 -8 l2 -3" stroke="#8a5a2e" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="-16" cy="-6" r="1.4" fill="#6b3d1a" />
            </g>
          ))}
        </g>
      )}
      {mon === 'mango' && <g transform="translate(60 46) scale(.95)"><Xoai /></g>}
      {mon === 'chips' && (
        <g>
          {[-14, -7, 0, 7, 14, -10, 4, 11].map((d, i) => (
            <rect key={i} x={60 + d - 3} y={i < 5 ? 18 + (i % 2) * 6 : 26} width="6" height="34" rx="2" fill={i % 2 ? '#ffd24d' : '#ffe07a'} stroke="#e0a000" strokeWidth=".8" transform={`rotate(${d} ${60 + d} 50)`} />
          ))}
          <path d="M36 44 h48 l-8 34 h-32z" fill={G('tpink')} />
          <path d="M40 48 h40 l-2 8 h-36z" fill={G('gloss')} />
          <circle cx="60" cy="64" r="7" fill="#fff" opacity=".85" />
          <path d="M57 62 q3 5 6 0" stroke="#ff4f88" strokeWidth="1.6" fill="none" />
        </g>
      )}
    </svg>
  );
}

/* ═══════════ Unit 14: đồ chơi (đáy ở y = 0, cao ~ 56) ═══════════ */

export function GauBong() {
  return (
    <g>
      <Bong y={0} w={22} />
      <ellipse cx="-12" cy="-4" rx="8" ry="6" fill={G('rB')} />
      <ellipse cx="12" cy="-4" rx="8" ry="6" fill={G('rB')} />
      <ellipse cx="0" cy="-18" rx="17" ry="16" fill={G('rB')} />
      <ellipse cx="0" cy="-15" rx="9" ry="10" fill="#f6d6b0" />
      <ellipse cx="-17" cy="-22" rx="6" ry="9" fill={G('rB')} transform="rotate(30 -17 -22)" />
      <ellipse cx="17" cy="-22" rx="6" ry="9" fill={G('rB')} transform="rotate(-30 17 -22)" />
      <circle cx="-12" cy="-52" r="6" fill={G('rB')} />
      <circle cx="12" cy="-52" r="6" fill={G('rB')} />
      <circle cx="-12" cy="-52" r="3" fill="#f1c79b" />
      <circle cx="12" cy="-52" r="3" fill="#f1c79b" />
      <circle cx="0" cy="-42" r="15" fill={G('rB')} />
      <ellipse cx="0" cy="-37" rx="8" ry="6" fill="#f6d6b0" />
      <ellipse cx="0" cy="-39" rx="3" ry="2.2" fill={INK} />
      <circle cx="-6" cy="-45" r="2" fill={INK} />
      <circle cx="6" cy="-45" r="2" fill={INK} />
      <path d="M-8 -28 l8 4 l8 -4 l-2 8 l-6 -3 l-6 3z" fill="#ff5c92" />
    </g>
  );
}

export function ConQuay() {
  return (
    <g>
      <Bong y={0} w={14} />
      <line x1="0" y1="-38" x2="0" y2="-54" stroke="#8a5a2e" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M-24 -34 q24 -14 48 0 l-24 32z" fill={G('tpink')} />
      <path d="M-24 -34 q24 10 48 0 q-24 5 -48 0z" fill={G('tsun')} />
      <path d="M-14 -24 q14 6 28 0 l-5 7 q-9 4 -18 0z" fill={G('tblue')} />
      <path d="M-14 -38 q8 -5 16 -5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

export function Ho() {
  return (
    <g>
      <Bong y={0} w={22} />
      <ellipse cx="0" cy="-14" rx="20" ry="14" fill={G('rO')} />
      <path d="M-8 -26 l3 10 M0 -28 l0 10 M8 -26 l-3 10" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="-11" cy="-2" rx="6" ry="4" fill={G('rO')} />
      <ellipse cx="11" cy="-2" rx="6" ry="4" fill={G('rO')} />
      <path d="M20 -14 q14 -4 10 -18" stroke="#ff9a1f" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="-14" cy="-52" r="6" fill={G('rO')} />
      <circle cx="14" cy="-52" r="6" fill={G('rO')} />
      <circle cx="-14" cy="-52" r="3" fill="#fff3e0" />
      <circle cx="14" cy="-52" r="3" fill="#fff3e0" />
      <circle cx="0" cy="-40" r="17" fill={G('rO')} />
      <path d="M0 -57 v6 M-7 -55 l2 5 M7 -55 l-2 5 M-17 -42 h6 M17 -42 h-6" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="0" cy="-33" rx="10" ry="7" fill="#fff3e0" />
      <ellipse cx="0" cy="-36" rx="3" ry="2.2" fill={INK} />
      <Mat x={-6} y={-43} r={2.8} />
      <Mat x={6} y={-43} r={2.8} />
    </g>
  );
}

export function Rua() {
  return (
    <g>
      <Bong y={0} w={26} />
      <circle cx="26" cy="-12" r="8" fill={G('rG')} />
      <Mat x={28} y={-14} r={2.6} />
      <ellipse cx="-14" cy="-3" rx="6" ry="5" fill={G('rG')} />
      <ellipse cx="14" cy="-3" rx="6" ry="5" fill={G('rG')} />
      <path d="M-26 -14 l-6 2" stroke="#4fbf3a" strokeWidth="4" strokeLinecap="round" />
      <path d="M-24 -6 q24 -40 48 0z" fill={G('tmint')} />
      <path d="M-11 -20 l11 -7 l11 7 l-5 8 h-12z" fill="rgba(255,255,255,.28)" />
      <rect x="-25" y="-9" width="50" height="5" rx="2.5" fill="#0f8a66" />
    </g>
  );
}

export function OTo() {
  return (
    <g>
      <Bong y={0} w={26} />
      <path d="M-14 -22 q4 -14 16 -14 h8 q10 0 14 14z" fill={G('tpink')} />
      <path d="M-8 -22 q2 -9 9 -9 h2 v9z M7 -31 h2 q7 0 9 9 h-11z" fill="#d6f0ff" />
      <rect x="-28" y="-24" width="56" height="16" rx="7" fill={G('tpink')} />
      <rect x="22" y="-20" width="6" height="4" rx="1.5" fill="#fff6c8" />
      <circle cx="-15" cy="-7" r="7" fill="#3a2f4c" />
      <circle cx="-15" cy="-7" r="2.6" fill="#c9bfd6" />
      <circle cx="15" cy="-7" r="7" fill="#3a2f4c" />
      <circle cx="15" cy="-7" r="2.6" fill="#c9bfd6" />
    </g>
  );
}

export function BongDa({ r = 16 }: { r?: number }) {
  const dinh = Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return [Math.cos(a), Math.sin(a)];
  });
  return (
    <g>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth="1.8" />
      <path d={dinh.map(([c, s], i) => `${i ? 'L' : 'M'}${(c * r * 0.38).toFixed(1)} ${(s * r * 0.38).toFixed(1)}`).join('') + 'Z'} fill={INK} />
      {dinh.map(([c, s], i) => (
        <line key={i} x1={c * r * 0.38} y1={s * r * 0.38} x2={c * r} y2={s * r} stroke={INK} strokeWidth="1.5" />
      ))}
    </g>
  );
}

/* ═══════════ biểu tượng màn (trang chọn màn) ═══════════ */

function Nho({ children, vb = '-40 -40 80 80' }: { children: ReactNode; vb?: string }) {
  return (
    <svg viewBox={vb} width="64" height="64" aria-hidden>
      <Defs />
      {children}
    </svg>
  );
}

export function BieuTuongMan({ ma }: { ma: string }) {
  switch (ma) {
    case 'u9-clocks':
      return <Nho><g transform="translate(0 30) scale(1.2)"><DongHo /></g></Nho>;
    case 'u10-monkey':
      return <Nho><g transform="translate(0 -4) scale(.9)"><Khi /></g></Nho>;
    case 'u11-bus':
      return <Nho><g transform="translate(0 0) scale(.45)"><XeBuyt /></g></Nho>;
    case 'u12-lemons':
      return <Nho><g transform="translate(0 4) scale(1.1)"><GioChanh /></g></Nho>;
    case 'u13-noodles':
      return <MonAn mon="noodles" />;
    case 'u14-turtle':
      return <Nho><g transform="translate(-2 20) scale(1.2)"><Rua /></g></Nho>;
    case 'u15-hand':
      return <Nho vb="0 0 300 380"><GauDung /></Nho>;
    case 'u16-windows':
      return <Nho vb="0 0 360 300"><NhaNen so={6} /></Nho>;
    default:
      return null;
  }
}

/* ═══════════ Unit 15: gấu đứng (viewBox 0 0 300 380) ═══════════ */

/** Các vùng trên người gấu; `Gau` trong Man.tsx bọc mỗi vùng thành chỗ chạm. */
export const VUNG_GAU = {
  hair: <path d="M124 46 q2 -30 22 -14 q6 -28 24 -6 q16 -16 18 12 q-8 2 -14 4 q-24 -10 -50 4z" fill="#7a4a22" />,
  head: (
    <g>
      <circle cx="94" cy="60" r="24" fill={G('rB')} />
      <circle cx="206" cy="60" r="24" fill={G('rB')} />
      <circle cx="94" cy="60" r="12" fill="#f1c79b" />
      <circle cx="206" cy="60" r="12" fill="#f1c79b" />
      <circle cx="150" cy="104" r="64" fill={G('rB')} />
    </g>
  ),
  face: (
    <g>
      <ellipse cx="150" cy="114" rx="46" ry="40" fill="#f6d6b0" />
      <Mat x={132} y={100} r={7} />
      <Mat x={168} y={100} r={7} />
      <ellipse cx="150" cy="120" rx="9" ry="6.5" fill={INK} />
      <path d="M138 132 q12 10 24 0" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="120" cy="124" rx="8" ry="5" fill="rgba(255,110,150,.55)" />
      <ellipse cx="180" cy="124" rx="8" ry="5" fill="rgba(255,110,150,.55)" />
    </g>
  ),
  body: (
    <g>
      <ellipse cx="150" cy="248" rx="64" ry="72" fill={G('rB')} />
      <ellipse cx="150" cy="256" rx="38" ry="46" fill="#f6d6b0" />
    </g>
  ),
  hand: (
    <g>
      <ellipse cx="90" cy="220" rx="17" ry="42" fill={G('rB')} transform="rotate(30 90 220)" />
      <ellipse cx="210" cy="220" rx="17" ry="42" fill={G('rB')} transform="rotate(-30 210 220)" />
      <circle cx="68" cy="252" r="20" fill="#f6d6b0" stroke="#d9a06a" strokeWidth="2" />
      <circle cx="232" cy="252" r="20" fill="#f6d6b0" stroke="#d9a06a" strokeWidth="2" />
      <path d="M58 246 v8 M66 242 v10 M74 244 v8 M226 244 v8 M234 242 v10 M242 246 v8" stroke="#d9a06a" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  foot: (
    <g>
      <ellipse cx="118" cy="318" rx="24" ry="28" fill={G('rB')} />
      <ellipse cx="182" cy="318" rx="24" ry="28" fill={G('rB')} />
      <ellipse cx="110" cy="348" rx="32" ry="17" fill={G('rB')} />
      <ellipse cx="190" cy="348" rx="32" ry="17" fill={G('rB')} />
      <ellipse cx="108" cy="350" rx="16" ry="9" fill="#f6d6b0" />
      <ellipse cx="192" cy="350" rx="16" ry="9" fill="#f6d6b0" />
    </g>
  ),
};

/** Tâm + bán kính vòng chỉ cho từng bộ phận (vòng nét đứt khi gợi ý, vòng xanh khi đúng). */
export const VONG_GAU: Record<'hair' | 'head' | 'face' | 'hand' | 'foot', { x: number; y: number; rx: number; ry: number }[]> = {
  hair: [{ x: 152, y: 34, rx: 40, ry: 24 }],
  head: [{ x: 150, y: 96, rx: 92, ry: 76 }],
  face: [{ x: 150, y: 114, rx: 54, ry: 48 }],
  hand: [{ x: 68, y: 252, rx: 28, ry: 28 }, { x: 232, y: 252, rx: 28, ry: 28 }],
  foot: [{ x: 110, y: 346, rx: 40, ry: 26 }, { x: 190, y: 346, rx: 40, ry: 26 }],
};

export function GauDung() {
  return (
    <g>
      <ellipse cx="150" cy="362" rx="100" ry="14" fill="rgba(70,30,90,.16)" />
      {VUNG_GAU.foot}
      {VUNG_GAU.body}
      {VUNG_GAU.hand}
      {VUNG_GAU.head}
      {VUNG_GAU.hair}
      {VUNG_GAU.face}
    </g>
  );
}

/* ═══════════ Unit 16: ngôi nhà (viewBox 0 0 360 300) ═══════════ */

/** Vị trí cửa sổ: 2 cửa ở tầng trệt hai bên cửa ra vào, phần còn lại chia 2 hàng trên. */
export function viTriCuaSo(so: number): { x: number; y: number }[] {
  const tren = so - 2;
  const hang = [Math.floor(tren / 2), Math.ceil(tren / 2)];
  const out: { x: number; y: number }[] = [];
  const W = 40;
  hang.forEach((k, h) => {
    const buoc = Math.min(58, 230 / k);
    const dau = 180 - ((k - 1) * buoc) / 2;
    for (let i = 0; i < k; i++) out.push({ x: dau + i * buoc - W / 2, y: 112 + h * 56 });
  });
  out.push({ x: 92 - W / 2, y: 228 }, { x: 268 - W / 2, y: 228 });
  return out;
}

export function NhaNen({ so, children }: { so: number; children?: ReactNode }) {
  return (
    <g>
      <ellipse cx="180" cy="288" rx="150" ry="12" fill="rgba(70,30,90,.16)" />
      <rect x="244" y="30" width="26" height="50" rx="4" fill="#a86b36" />
      <rect x="40" y="96" width="280" height="190" rx="10" fill="#fffaf2" stroke="#ff5c92" strokeWidth="5" />
      <rect x="40" y="214" width="280" height="5" fill="#ffd6e6" />
      <path d="M18 100 L180 20 L342 100 Z" fill={G('tpink')} stroke="#e23a78" strokeWidth="3" strokeLinejoin="round" />
      <path d="M60 92 L180 34 L300 92" stroke="#fff" strokeWidth="3" fill="none" opacity=".35" />
      <rect x="156" y="216" width="48" height="70" rx="8" fill={G('wood')} />
      <circle cx="194" cy="254" r="3.4" fill="#ffd84d" />
      {children ?? viTriCuaSo(so).map((p, i) => <CuaSo key={i} x={p.x} y={p.y} />)}
    </g>
  );
}

export function CuaSo({ x, y, sang = false }: { x: number; y: number; sang?: boolean }) {
  return (
    <g>
      <rect x={x - 3} y={y + 40} width="46" height="6" rx="3" fill="#e8bf93" />
      <rect x={x} y={y} width="40" height="40" rx="5" fill={sang ? '#ffe07a' : '#bfe6ff'} stroke="#2f93ea" strokeWidth="3" />
      <line x1={x + 20} y1={y} x2={x + 20} y2={y + 40} stroke="#fff" strokeWidth="3" />
      <line x1={x} y1={y + 20} x2={x + 40} y2={y + 20} stroke="#fff" strokeWidth="3" />
      {!sang && <path d={`M${x + 5} ${y + 14} l8 -8`} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".8" />}
    </g>
  );
}

/* ═══════════ Unit 16: đồ trên bàn học (tâm 0,0; cao ~ 80) — dự phòng khi ảnh kho chưa tải ═══════════ */

/** Bút mực: thân xanh, nắp có kẹp, ngòi kim loại. */
export function ButMuc() {
  return (
    <g transform="rotate(35)">
      <rect x="-7" y="-36" width="14" height="52" rx="5" fill={G('tblue')} />
      <rect x="-8" y="-40" width="16" height="20" rx="5" fill="#1d6fc4" />
      <rect x="6" y="-38" width="3" height="18" rx="1.5" fill="#c9c2d4" />
      <path d="M-7 16 h14 l-4 12 h-6z" fill="#e8e2f0" />
      <path d="M-2 28 h4 l-2 8z" fill="#8b829a" />
      <rect x="-5" y="-14" width="3" height="26" rx="1.5" fill="#fff" opacity=".5" />
    </g>
  );
}

/** Bút chì: thân vàng lục giác, đầu gọt gỗ, ruột chì đen, tẩy hồng. */
export function ButChi() {
  return (
    <g transform="rotate(35)">
      <rect x="-7" y="-40" width="14" height="10" rx="3" fill="#ff95ba" />
      <rect x="-7" y="-31" width="14" height="5" fill="#c9c2d4" />
      <rect x="-7" y="-26" width="14" height="42" fill={G('tsun')} />
      <rect x="-2" y="-26" width="4" height="42" fill="#ffd24d" />
      <path d="M-7 16 h14 l-7 18z" fill="#f1c79b" />
      <path d="M-2.6 27 h5.2 l-2.6 7z" fill={INK} />
    </g>
  );
}

/** Quyển sách mở hai trang. */
export function QuyenSach() {
  return (
    <g>
      <Bong y={30} w={30} />
      <path d="M0 -20 q-18 -10 -36 -4 v46 q18 -6 36 4z" fill="#fff" stroke="#9157d6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 -20 q18 -10 36 -4 v46 q-18 -6 -36 4z" fill="#fff" stroke="#9157d6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M-28 -12 q12 -4 22 0 M-28 -2 q12 -4 22 0 M-28 8 q12 -4 22 0 M6 -12 q12 -4 22 0 M6 -2 q12 -4 22 0 M6 8 q12 -4 22 0" stroke="#c39af5" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1="0" y1="-20" x2="0" y2="26" stroke="#9157d6" strokeWidth="3" />
    </g>
  );
}

/* ═══════════ nút nghe chậm (con rùa) ═══════════ */

export function RuaNho({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-34 -30 68 44" aria-hidden>
      <Defs />
      <Rua />
    </svg>
  );
}
