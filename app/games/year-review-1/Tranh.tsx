// Hình vẽ SVG của trò "Ôn tập cuối năm lớp 1", theo bản vẽ "Trò chơi kỳ 2 lớp 1": quả, bạn nhỏ, xe buýt,
// đồ vật trong phòng, hình phẳng, thước, đồng hồ, rương báu. Không dùng hook để dùng được ở server.

import type { ReactNode } from 'react';
import type { DoVat, Hinh, Qua } from './data';

export const INK = '#2b2140';
export const HO = '/icons/khao_sat/15_tiger_mascot.webp';

/** Bộ gradient dùng chung (id có tiền tố yr- để khỏi trùng trò khác). */
export function Defs() {
  const lin = (id: string, a: string, b: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
  const rad = (id: string, a: string, b: string, c: string) => (
    <radialGradient id={id} cx=".35" cy=".3" r=".75">
      <stop offset="0" stopColor={a} />
      <stop offset=".6" stopColor={b} />
      <stop offset="1" stopColor={c} />
    </radialGradient>
  );
  return (
    <defs>
      {lin('yr-pink', '#ff95ba', '#ff4f88')}
      {lin('yr-pur', '#c39af5', '#8a4fd2')}
      {lin('yr-blue', '#7bc9ff', '#2a8be6')}
      {lin('yr-sun', '#ffe07a', '#ffb21a')}
      {lin('yr-mint', '#6fe6c2', '#16ad80')}
      {lin('yr-or', '#ffab88', '#ff6233')}
      {lin('yr-grey', '#c9c2d4', '#9d94ad')}
      {lin('yr-wood', '#d49a5e', '#a86b36')}
      {lin('yr-wall', '#fff1df', '#ffe6cc')}
      {lin('yr-water', '#8fd3ff', '#4fb0f0')}
      {lin('yr-h1', '#8fdc6c', '#5fb944')}
      {lin('yr-sky', '#c8e6ff', '#f4faff')}
      <linearGradient id="yr-gloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".6" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      {rad('yr-rA', '#ff8a7a', '#e8382f', '#b81f1a')}
      {rad('yr-rO', '#ffd27a', '#ff9a1f', '#e06b00')}
      {rad('yr-rY', '#fff3a0', '#ffd84d', '#e0b000')}
      {rad('yr-rG', '#9df07a', '#4fbf3a', '#2f8f25')}
      {rad('yr-rBl', '#8fd0ff', '#4aa6f0', '#2a86dc')}
      {rad('yr-rB', '#d9a06a', '#b67a44', '#9a6234')}
    </defs>
  );
}
export const G = (id: string) => `url(#yr-${id})`;

const bong = (x: number, y: number, w: number, o = 0.16) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill={`rgba(70,30,90,${o})`} />;

/* ─────────── quả ─────────── */

export function QuaSvg({ loai, x, y, k = 1, mo = false }: { loai: Qua; x: number; y: number; k?: number; mo?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={mo ? 0.28 : 1}>
      {loai === 'tao' && (
        <>
          <circle r="9" fill={G('rA')} />
          <path d="M0 -8 q1 -5 4 -6" stroke="#6b3d1a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <ellipse cx="5" cy="-11" rx="4" ry="2" fill="#5cbf4a" transform="rotate(-25 5 -11)" />
        </>
      )}
      {loai === 'cam' && (
        <>
          <circle r="9" fill={G('rO')} />
          <ellipse cx="3" cy="-9" rx="3.5" ry="1.8" fill="#5cbf4a" />
        </>
      )}
      {loai === 'chanh' && (
        <>
          <ellipse rx="10" ry="8" fill={G('rY')} />
          <ellipse cx="10" rx="2.5" ry="2" fill="#e0b000" />
          <ellipse cx="-2" cy="-8" rx="3.5" ry="1.6" fill="#5cbf4a" transform="rotate(-20 -2 -8)" />
        </>
      )}
      <ellipse cx="-3" cy="-3" rx="2.6" ry="1.7" fill="rgba(255,255,255,.7)" />
    </g>
  );
}

/** Xếp n quả thành đống trong ô rộng w: hàng dưới cùng có tâm ở y, các hàng chồng dần lên. */
export function DongQua({ loai, n, x, y, w, k = 1.3, moTu = 99 }: { loai: Qua; n: number; x: number; y: number; w: number; k?: number; moTu?: number }) {
  const buoc = 22 * k;
  const moiHang = Math.max(1, Math.floor(w / buoc));
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <QuaSvg key={i} loai={loai} k={k} mo={i >= moTu} x={x + (i % moiHang) * buoc + buoc / 2} y={y - Math.floor(i / moiHang) * (buoc - 2)} />
      ))}
    </>
  );
}

export function Tho({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  const v = { fill: '#fff', stroke: '#d9cde2', strokeWidth: 1.2 };
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {bong(0, 20, 13)}
      <ellipse cy="10" rx="12" ry="11" {...v} />
      <ellipse cx="-5" cy="-14" rx="3.6" ry="11" {...v} />
      <ellipse cx="5" cy="-14" rx="3.6" ry="11" {...v} />
      <ellipse cx="-5" cy="-14" rx="1.6" ry="7" fill="#ffc2d6" />
      <ellipse cx="5" cy="-14" rx="1.6" ry="7" fill="#ffc2d6" />
      <circle cy="-2" r="10" {...v} />
      <circle cx="-3.5" cy="-3" r="1.6" fill={INK} />
      <circle cx="3.5" cy="-3" r="1.6" fill={INK} />
      <ellipse cy="1" rx="1.8" ry="1.3" fill="#ff7aa6" />
    </g>
  );
}

/* ─────────── bạn nhỏ + xe buýt ─────────── */

export const MAU_BAN = ['#ff8fb2', '#c39af5', '#7bc9ff', '#ffab88', '#6fe6c2', '#ffd84d'];

/** Một bạn nhỏ đứng, chân ở (x, y). */
export function Ban({ x, y, mau, k = 1 }: { x: number; y: number; mau: string; k?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {bong(0, 0, 9)}
      <rect x="-7" y="-20" width="14" height="18" rx="6" fill={mau} />
      <circle cy="-28" r="8" fill="#ffe3cc" />
      <path d="M-8 -30 q8 -10 16 0 q-8 -5 -16 0z" fill={INK} />
      <circle cx="-3" cy="-28" r="1.2" fill={INK} />
      <circle cx="3" cy="-28" r="1.2" fill={INK} />
      <path d="M-3 -24 q3 2 6 0" stroke={INK} strokeWidth="1" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Xe buýt vàng dài 200, mũi xe bên phải. Mỗi cửa sổ có 2 chỗ: tối đa 10 bạn. */
export function XeBuyt({ so }: { so: number }) {
  return (
    <g>
      {bong(100, 92, 96, 0.2)}
      <rect x="0" y="0" width="200" height="82" rx="16" fill={G('sun')} />
      <rect x="0" y="0" width="200" height="24" rx="16" fill="rgba(255,255,255,.28)" />
      <rect x="170" y="14" width="26" height="40" rx="6" fill="#d6f0ff" stroke="#e09a00" strokeWidth="2" />
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i}>
          <rect x={10 + i * 31} y="12" width="27" height="30" rx="5" fill="#d6f0ff" />
          {[0, 1].map((k) => {
            const thu = i * 2 + k;
            return thu < so ? (
              <g key={k}>
                <circle cx={17 + i * 31 + k * 13} cy="38" r="6" fill={MAU_BAN[thu % MAU_BAN.length]} />
                <circle cx={17 + i * 31 + k * 13} cy="28" r="5.5" fill="#ffe3cc" />
                <path d={`M${11.5 + i * 31 + k * 13} 27 q5.5 -8 11 0 q-5.5 -4 -11 0z`} fill={INK} />
              </g>
            ) : null;
          })}
        </g>
      ))}
      <rect x="6" y="52" width="160" height="6" rx="3" fill="#ff8a3d" />
      <rect x="186" y="60" width="12" height="8" rx="3" fill="#fff6c2" />
      {[44, 156].map((x) => (
        <g key={x}>
          <circle cx={x} cy="82" r="15" fill="#3a2f4c" />
          <circle cx={x} cy="82" r="6" fill="#c9bfd6" />
        </g>
      ))}
    </g>
  );
}

export function BienBen({ x, y, ten }: { x: number; y: number; ten: string }) {
  return (
    <g>
      <rect x={x - 2.5} y={y} width="5" height="70" rx="2" fill="#6c6282" />
      <rect x={x - 30} y={y - 26} width="60" height="30" rx="10" fill={G('blue')} />
      <rect x={x - 27} y={y - 24} width="54" height="10" rx="5" fill={G('gloss')} />
      <text x={x} y={y - 10} textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" fill="#fff" fontFamily="Baloo 2, Nunito, sans-serif">{ten}</text>
    </g>
  );
}

/* ─────────── đồ vật trong phòng (khung 100×100, tâm 0,0, đáy y = 50) ─────────── */

const khung = (w: number, h: number, mau: string, trong: ReactNode, nen = '#fff') => (
  <g>
    <rect x={-w / 2} y={50 - h + 3} width={w} height={h} rx="6" fill="rgba(60,20,80,.18)" />
    <rect x={-w / 2} y={50 - h} width={w} height={h} rx="6" fill={mau} />
    <rect x={-w / 2 + 7} y={50 - h + 7} width={w - 14} height={h - 14} rx="3" fill={nen} />
    {trong}
  </g>
);

const nui = (w: number, h: number) => {
  const x0 = -w / 2 + 7; const y1 = 50 - 7; const x1 = w / 2 - 7; const y0 = 50 - h + 7;
  return (
    <>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#cfeaff" />
      <circle cx={x1 - 14} cy={y0 + 14} r="7" fill="#ffd84d" />
      <path d={`M${x0} ${y1} L${x0 + (x1 - x0) * 0.35} ${y0 + (y1 - y0) * 0.35} L${x0 + (x1 - x0) * 0.6} ${y1 - (y1 - y0) * 0.3} L${x0 + (x1 - x0) * 0.75} ${y0 + (y1 - y0) * 0.55} L${x1} ${y1} Z`} fill="#5fb944" />
    </>
  );
};

const cuaSo = (w: number, h: number) => (
  <g>
    <rect x={-w / 2} y={50 - h} width={w} height={h} rx="6" fill="#fff" />
    <rect x={-w / 2 + 6} y={50 - h + 6} width={w - 12} height={h - 12} rx="3" fill="#bfe6ff" />
    <path d={`M${-w / 2 + 12} ${50 - h + 30} l${w * 0.3} ${-18}`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    <rect x="-3" y={50 - h} width="6" height={h} fill="#fff" />
    <rect x={-w / 2} y={50 - h / 2 - 3} width={w} height="6" fill="#fff" />
  </g>
);

export const VE_DO_VAT: Record<DoVat, () => ReactNode> = {
  dongHo: () => (
    <g>
      <circle cy="8" r="43" fill="rgba(60,20,80,.15)" />
      <circle cy="5" r="43" fill={G('pur')} />
      <circle cy="5" r="35" fill="#fff" />
      {[0, 3, 6, 9].map((i) => <circle key={i} cx={27 * Math.sin((i * Math.PI) / 6)} cy={5 - 27 * Math.cos((i * Math.PI) / 6)} r="3" fill="#9d94ad" />)}
      <line x1="0" y1="5" x2="0" y2="-22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="5" x2="17" y2="5" stroke="#ff5c92" strokeWidth="5" strokeLinecap="round" />
      <circle cy="5" r="4" fill={INK} />
    </g>
  ),
  guong: () => (
    <g>
      <circle cy="8" r="44" fill="rgba(60,20,80,.15)" />
      <circle cy="5" r="44" fill={G('wood')} />
      <circle cy="5" r="36" fill="#dff3ff" />
      <path d="M-18 -12 l22 -12 M-20 2 l32 -18" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  cuaSoTron: () => (
    <g>
      <circle cy="4" r="46" fill="#fff" />
      <circle cy="4" r="38" fill="#bfe6ff" />
      <rect x="-3" y="-42" width="6" height="92" fill="#fff" />
      <rect x="-46" y="1" width="92" height="6" fill="#fff" />
      <path d="M-24 -14 l14 -12" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
    </g>
  ),
  dia: () => (
    <g>
      {bong(0, 50, 36)}
      <circle cy="8" r="42" fill="#fff" stroke="#e6dcf2" strokeWidth="3" />
      <circle cy="8" r="27" fill="#f7f2fb" stroke="#ffb3c8" strokeWidth="3" strokeDasharray="6 5" />
    </g>
  ),
  bong: () => (
    <g>
      {bong(0, 50, 36)}
      <circle cy="8" r="42" fill={G('rBl')} />
      <path d="M-42 8 q42 -30 84 0" stroke="#fff" strokeWidth="5" fill="none" />
      <path d="M-36 30 q36 -22 72 0" stroke="#ffd84d" strokeWidth="5" fill="none" />
      <circle cx="-14" cy="-12" r="8" fill="rgba(255,255,255,.6)" />
    </g>
  ),
  banhXe: () => (
    <g>
      {bong(0, 50, 36)}
      <circle cy="8" r="42" fill="#3a2f4c" />
      <circle cy="8" r="24" fill="#c9bfd6" />
      <circle cy="8" r="9" fill="#6c6282" />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={33 * Math.cos((i * Math.PI) / 3)} cy={8 + 33 * Math.sin((i * Math.PI) / 3)} r="3" fill="#6c6282" />)}
    </g>
  ),
  tranhVuong: () => khung(86, 86, G('pink'), nui(86, 86)),
  cuaSoVuong: () => cuaSo(96, 96),
  hopQua: () => (
    <g>
      {bong(0, 50, 40)}
      <rect x="-38" y="-26" width="76" height="76" rx="6" fill={G('pink')} />
      <rect x="-35" y="-24" width="70" height="20" rx="5" fill={G('gloss')} />
      <rect x="-6" y="-26" width="12" height="76" fill={G('sun')} />
      <rect x="-38" y="6" width="76" height="12" fill={G('sun')} />
    </g>
  ),
  khoi: () => (
    <g>
      {bong(0, 50, 38)}
      <rect x="-36" y="-22" width="72" height="72" rx="8" fill={G('mint')} />
      <rect x="-33" y="-20" width="66" height="20" rx="6" fill={G('gloss')} />
      <rect x="-24" y="-10" width="48" height="48" rx="6" fill="none" stroke="#fff" strokeWidth="4" />
    </g>
  ),
  co: () => (
    <g>
      <line x1="-48" y1="-42" x2="48" y2="-42" stroke="#8a5a2e" strokeWidth="3" strokeLinecap="round" />
      <path d="M-40 -40 L40 -40 L0 46 Z" fill="rgba(60,20,80,.15)" transform="translate(0 3)" />
      <path d="M-40 -40 L40 -40 L0 46 Z" fill={G('or')} strokeLinejoin="round" />
      <path d="M-28 -34 L22 -34 L-2 14 Z" fill={G('gloss')} />
    </g>
  ),
  non: () => (
    <g>
      {bong(0, 50, 36)}
      <path d="M-38 50 L38 50 L0 -44 Z" fill={G('pur')} />
      <path d="M-24 18 L24 18" stroke="#ffd84d" strokeWidth="6" />
      <path d="M-11 -14 L11 -14" stroke="#ffd84d" strokeWidth="6" />
      <path d="M-4 -30 L-14 10" stroke="rgba(255,255,255,.45)" strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
  banhMi: () => (
    <g>
      {bong(0, 50, 38)}
      <path d="M-44 50 L44 50 L-44 -34 Z" fill="#f0c27a" stroke="#c98b3d" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-34 40 L26 40 L-34 -12 Z" fill="#fff4dc" />
      <path d="M-34 40 L26 40" stroke="#5cbf4a" strokeWidth="5" />
    </g>
  ),
  leu: () => (
    <g>
      {bong(0, 50, 44)}
      <path d="M-48 50 L48 50 L0 -40 Z" fill={G('blue')} strokeLinejoin="round" />
      <path d="M-16 50 L16 50 L0 14 Z" fill="#1d5fa8" />
      <path d="M-6 -22 L-30 30" stroke="rgba(255,255,255,.4)" strokeWidth="6" strokeLinecap="round" />
    </g>
  ),
  tranhNgang: () => (
    <g transform="translate(0 -14)">{khung(100, 58, G('blue'), nui(100, 58))}</g>
  ),
  cuaSoNgang: () => <g transform="translate(0 -12)">{cuaSo(104, 62)}</g>,
  sach: () => (
    <g>
      {bong(0, 50, 30)}
      <rect x="-24" y="-40" width="48" height="90" rx="4" fill={G('or')} />
      <rect x="-24" y="-40" width="9" height="90" rx="3" fill="#d8501f" />
      <rect x="-9" y="-24" width="26" height="12" rx="3" fill="#fff" />
    </g>
  ),
  hopDoChoi: () => (
    <g>
      {bong(0, 50, 48)}
      <rect x="-48" y="-6" width="96" height="56" rx="6" fill={G('wood')} />
      <rect x="-45" y="-4" width="90" height="14" rx="5" fill={G('gloss')} />
      <rect x="-12" y="8" width="24" height="8" rx="4" fill="#8a552a" />
    </g>
  ),
  lich: () => (
    <g>
      <rect x="-30" y="-34" width="60" height="84" rx="5" fill="rgba(60,20,80,.15)" transform="translate(0 3)" />
      <rect x="-30" y="-34" width="60" height="84" rx="5" fill="#fff" />
      <rect x="-30" y="-34" width="60" height="22" rx="5" fill={G('pink')} />
      <text x="0" y="16" textAnchor="middle" dominantBaseline="central" fontSize="34" fontWeight="900" fill={INK} fontFamily="Baloo 2, Nunito, sans-serif">18</text>
    </g>
  ),
};

/* ─────────── hình phẳng ─────────── */

export function HinhPhang({ hinh, size = 90, mau }: { hinh: Hinh; size?: number; mau?: string }) {
  const f = mau || { tron: G('pink'), vuong: G('blue'), tamGiac: G('sun'), chuNhat: G('mint') }[hinh];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <Defs />
      {hinh === 'tron' && <circle cx="50" cy="52" r="40" fill={f} />}
      {hinh === 'vuong' && <rect x="14" y="16" width="72" height="72" rx="4" fill={f} />}
      {hinh === 'tamGiac' && <path d="M50 12 L90 88 L10 88 Z" fill={f} strokeLinejoin="round" />}
      {hinh === 'chuNhat' && <rect x="4" y="30" width="92" height="48" rx="4" fill={f} />}
      <ellipse cx="38" cy="38" rx="10" ry="6" fill="rgba(255,255,255,.45)" />
    </svg>
  );
}

/* ─────────── thước + bút chì ─────────── */

export function Thuoc({ cm }: { cm: number }) {
  const o = 28; // 1 cm = 28 đơn vị vẽ
  const x0 = 20;
  return (
    <svg viewBox="0 0 340 120" width="100%" style={{ maxWidth: 420 }} aria-hidden>
      <Defs />
      <g>
        <rect x={x0} y="14" width={cm * o - 22} height="26" rx="4" fill={G('sun')} />
        <rect x={x0} y="16" width={cm * o - 22} height="7" rx="3" fill={G('gloss')} />
        <rect x={x0} y="14" width="16" height="26" rx="3" fill="#ff95ba" />
        <rect x={x0 + 16} y="14" width="6" height="26" fill="#c9c2d4" />
        <path d={`M${x0 + cm * o - 22} 14 L${x0 + cm * o} 27 L${x0 + cm * o - 22} 40 Z`} fill="#f6d3a4" />
        <path d={`M${x0 + cm * o - 7} 22.5 L${x0 + cm * o} 27 L${x0 + cm * o - 7} 31.5 Z`} fill={INK} />
      </g>
      <rect x="8" y="52" width="324" height="56" rx="8" fill="#fff7d6" stroke="#e0b000" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={x0 + i * o} y1="52" x2={x0 + i * o} y2="72" stroke={INK} strokeWidth="2" />
          {i < 10 && <line x1={x0 + i * o + o / 2} y1="52" x2={x0 + i * o + o / 2} y2="62" stroke={INK} strokeWidth="1.2" />}
          <text x={x0 + i * o} y="88" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="800" fill={INK} fontFamily="Nunito, sans-serif">{i}</text>
        </g>
      ))}
      <text x="316" y="100" textAnchor="end" fontSize="11" fontWeight="800" fill="#6c6282" fontFamily="Nunito, sans-serif">cm</text>
    </svg>
  );
}

/* ─────────── đồng hồ ─────────── */

export function DongHo({ gio, size = 150 }: { gio: number; size?: number }) {
  const a = ((gio % 12) * Math.PI) / 6;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <Defs />
      <circle cx="60" cy="62" r="54" fill="rgba(60,20,80,.15)" />
      <circle cx="60" cy="58" r="54" fill={G('pur')} />
      <circle cx="60" cy="58" r="46" fill="#fff" />
      {Array.from({ length: 12 }, (_, i) => {
        const g = ((i + 1) * Math.PI) / 6;
        return (
          <text key={i} x={60 + 37 * Math.sin(g)} y={58 - 37 * Math.cos(g)} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="900" fill={INK} fontFamily="Nunito, sans-serif">{i + 1}</text>
        );
      })}
      <line x1="60" y1="58" x2="60" y2="29" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="58" x2={60 + 19 * Math.sin(a)} y2={58 - 19 * Math.cos(a)} stroke="#ff5c92" strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="58" r="4.5" fill={INK} />
    </svg>
  );
}

/* ─────────── ngôi sao, cờ, rương báu ─────────── */

export function duongSao(cx: number, cy: number, r: number) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
  }
  return d + 'Z';
}

/** Rương báu: nắp là nhóm con có lớp `nap` để màn mở nắp bằng CSS. */
export function Ruong({ x, y, mo, lopNap, lopSang }: { x: number; y: number; mo: boolean; lopNap: string; lopSang: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {mo && (
        <g className={lopSang}>
          <circle cx="0" cy="-10" r="44" fill="rgba(255,216,77,.45)" />
          {[-34, -12, 14, 34].map((dx, i) => <path key={i} d={duongSao(dx, -40 - (i % 2) * 14, 7)} fill="#ffd84d" stroke="#e0a000" strokeWidth="1" />)}
        </g>
      )}
      {bong(0, 30, 34, 0.22)}
      <rect x="-30" y="-4" width="60" height="34" rx="5" fill={G('wood')} />
      {mo && <ellipse cx="0" cy="-4" rx="26" ry="6" fill="#ffd84d" />}
      {mo && [-14, 0, 14].map((dx) => <circle key={dx} cx={dx} cy="-6" r="5" fill={G('sun')} stroke="#e0a000" />)}
      <rect x="-30" y="-2" width="60" height="5" rx="1" fill="#ffc531" />
      <rect x="-5" y="-2" width="10" height="13" rx="2" fill="#ffc531" />
      <g className={lopNap}>
        <path d="M-30 -4 q30 -28 60 0z" fill="#a86b36" />
        <path d="M-30 -4 h60" stroke="#ffc531" strokeWidth="4" />
        <path d="M-4 -20 h8 v14 h-8z" fill="#ffc531" />
      </g>
    </g>
  );
}

/* ─────────── biểu tượng trang chọn màn ─────────── */

export function BieuTuongMan({ ma }: { ma: string }) {
  const svg = (inner: ReactNode) => (
    <svg width="96" height="64" viewBox="0 0 96 64" aria-hidden>
      <Defs />
      {inner}
    </svg>
  );
  switch (ma) {
    case 'leo-thap':
      return svg(
        <>
          {['pink', 'pur', 'blue', 'sun', 'mint'].map((c, i) => <rect key={c} x="30" y={52 - i * 10} width="36" height="9" rx="3" fill={G(c)} />)}
          <line x1="48" y1="4" x2="48" y2="16" stroke="#8a5a2e" strokeWidth="2" />
          <path d="M49 4 q6 2 12 0 v7 q-6 2 -12 0z" fill="#ffc531" />
          <image href={HO} x="2" y="26" width="30" height="30" />
        </>,
      );
    case 'cho-qua':
      return svg(
        <>
          <path d="M14 34 h68 l-8 26 h-52z" fill={G('wood')} />
          <rect x="10" y="30" width="76" height="7" rx="3.5" fill="#9a6234" />
          {[24, 40, 56, 72, 32, 48, 64].map((x, i) => <QuaSvg key={i} loai="cam" x={x} y={i < 4 ? 26 : 14} k={0.85} />)}
        </>,
      );
    case 'xe-buyt':
      return svg(
        <g transform="translate(4 8) scale(.44)">
          <XeBuyt so={5} />
        </g>,
      );
    case 'san-hinh':
      return svg(
        <>
          <rect x="0" y="0" width="96" height="64" rx="10" fill={G('wall')} />
          <rect x="0" y="46" width="96" height="18" fill="#f1cfa6" />
          <circle cx="22" cy="22" r="13" fill="#fff" stroke="#9157d6" strokeWidth="3" />
          <rect x="52" y="8" width="32" height="26" rx="3" fill="#bfe6ff" stroke="#fff" strokeWidth="3" />
          <path d="M40 58 l10 -18 l10 18z" fill={G('mint')} />
          <circle cx="76" cy="52" r="9" fill={G('rBl')} />
        </>,
      );
    default:
      return svg(
        <>
          <rect x="0" y="36" width="96" height="28" rx="6" fill={G('water')} />
          <ellipse cx="48" cy="44" rx="44" ry="15" fill={G('h1')} />
          <path d="M12 46 Q30 34 46 46 T84 40" stroke="#fff" strokeWidth="3" fill="none" strokeDasharray="1 6" strokeLinecap="round" />
          <g transform="translate(74 38) scale(.55)">
            <Ruong x={0} y={0} mo={false} lopNap="" lopSang="" />
          </g>
          <path d={duongSao(22, 20, 8)} fill="#ffd84d" />
        </>,
      );
  }
}
