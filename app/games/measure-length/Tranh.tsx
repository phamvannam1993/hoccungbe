// Hình vẽ SVG của trò "Đo độ dài", theo bản vẽ "Trò chơi kỳ 2 lớp 1" (nhóm Đo lường, Chủ đề 6):
// bút chì, kẹp giấy, con sâu, thước kẻ, gang tay, bàn/ghế/bảng, cây, bạn nhỏ, ruy băng, kéo.
// Không dùng hook để BieuTuongMan dùng được ở server.

import type { ReactNode } from 'react';
import type { DoVat, Mau } from './data';

export const INK = '#2b2140';
const FONT = "'Baloo 2', Nunito, sans-serif";

/** Bảng màu gradient của bản vẽ — gắn vào mỗi SVG (id trùng nhau giữa các SVG cũng không sao: cùng nội dung). */
export function Defs() {
  const doc = (id: string, a: string, b: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
  const tron = (id: string, a: string, m: string, b: string) => (
    <radialGradient id={id} cx=".35" cy=".3" r=".75">
      <stop offset="0" stopColor={a} />
      <stop offset=".6" stopColor={m} />
      <stop offset="1" stopColor={b} />
    </radialGradient>
  );
  return (
    <defs>
      {doc('dd-bg', '#c9f3e2', '#f3fffa')}
      {doc('dd-wall', '#fff1df', '#ffe6cc')}
      {doc('dd-wood', '#d49a5e', '#a86b36')}
      {doc('dd-h1', '#8fdc6c', '#5fb944')}
      {doc('dd-tpink', '#ff95ba', '#ff4f88')}
      {doc('dd-tpur', '#c39af5', '#8a4fd2')}
      {doc('dd-tblue', '#7bc9ff', '#2a8be6')}
      {doc('dd-tsun', '#ffe07a', '#ffb21a')}
      {doc('dd-tmint', '#6fe6c2', '#16ad80')}
      {doc('dd-tor', '#ffab88', '#ff6233')}
      <linearGradient id="dd-gloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".6" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      {tron('dd-rG', '#9df07a', '#4fbf3a', '#2f8f25')}
      {tron('dd-rO', '#ffd27a', '#ff9a1f', '#e06b00')}
      {tron('dd-rP', '#ffc0d6', '#ff7aa6', '#e0457c')}
      {tron('dd-rB', '#d9a06a', '#b57a45', '#9a6234')}
    </defs>
  );
}

export const Chu = ({ x, y, children, size = 16, fill = INK, anchor = 'middle' }: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end';
}) => (
  <text x={x} y={y} fontFamily={FONT} fontSize={size} fontWeight={800} fill={fill} textAnchor={anchor} dominantBaseline="central">
    {children}
  </text>
);

const Bong = ({ x, y, w, o = 0.14 }: { x: number; y: number; w: number; o?: number }) => (
  <ellipse cx={x} cy={y} rx={w} ry={Math.max(3, w * 0.08)} fill={`rgba(70,30,90,${o})`} />
);

const Mat = ({ x, y, r = 3 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <circle cx={x + r * 0.25} cy={y + r * 0.15} r={r * 0.55} fill={INK} />
    <circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.2} fill="#fff" />
  </g>
);

/* ─────────── bút chì nằm ngang: x là đầu tẩy, dai là cả cây tính tới đầu nhọn ─────────── */

export function ButChi({ x, y, dai, mau = 'sun', h = 28 }: { x: number; y: number; dai: number; mau?: Mau; h?: number }) {
  const tl = h * 0.9;
  const b = dai - tl;
  const g = tl * 0.36;
  return (
    <g>
      <Bong x={x + dai / 2} y={y + h + 5} w={dai / 2} o={0.1} />
      <rect x={x} y={y} width={b} height={h} rx={4} fill={`url(#dd-t${mau})`} />
      <rect x={x + h * 0.8} y={y + h * 0.36} width={Math.max(0, b - h * 0.9)} height={1.6} fill="rgba(0,0,0,.12)" />
      <rect x={x} y={y + 2} width={b} height={h * 0.3} rx={3} fill="url(#dd-gloss)" />
      <rect x={x} y={y} width={h * 0.55} height={h} rx={4} fill="#ff95ba" />
      <rect x={x + h * 0.55} y={y} width={h * 0.22} height={h} fill="#c9c2d4" />
      <path d={`M${x + b} ${y} L${x + dai} ${y + h / 2} L${x + b} ${y + h}Z`} fill="#f6d3a4" />
      <path d={`M${x + dai - g} ${y + h / 2 - (h / 2) * (g / tl)} L${x + dai} ${y + h / 2} L${x + dai - g} ${y + h / 2 + (h / 2) * (g / tl)}Z`} fill={INK} />
    </g>
  );
}

/* ─────────── kẹp giấy nằm ngang, chiếm đúng khung rộng w ─────────── */

const MAU_KEP = ['#2f93ea', '#ff5c92', '#1fb487', '#ff8a3d', '#9157d6'];

export function KepGiay({ x, y, w = 40, i = 0, sang = false }: { x: number; y: number; w?: number; i?: number; sang?: boolean }) {
  const k = w / 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {sang && <rect x="0" y="-3" width="40" height="20" rx="6" fill="rgba(255,197,49,.45)" />}
      <path
        d="M5 1.5 H34 A5.5 5.5 0 0 1 34 12.5 H6 A4 4 0 0 1 6 4.5 H31 A2.5 2.5 0 0 1 31 9.5 H12"
        fill="none" stroke={MAU_KEP[i % MAU_KEP.length]} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"
      />
    </g>
  );
}

/* ─────────── con sâu: đầu tròn bên trái ở x, đuôi ở x + dai, y là đường giữa thân ─────────── */

const MAU_SAU = { g: 'url(#dd-rG)', o: 'url(#dd-rO)', p: 'url(#dd-rP)' } as const;
const VIEN_SAU = { g: '#2f7e27', o: '#c25a00', p: '#c22c63' } as const;

export function ConSau({ x, y, dai, mau = 'g' }: { x: number; y: number; dai: number; mau?: 'g' | 'o' | 'p' }) {
  const r = 11;
  const rh = 14;
  const a = x + rh + 8;
  const b = x + dai - r;
  const k = Math.max(1, Math.round((b - a) / (r * 1.3)));
  const tam = Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);
  return (
    <g>
      <Bong x={x + dai / 2} y={y + r + 6} w={dai / 2} o={0.12} />
      {[...tam].reverse().map((cx, i) => (
        <g key={i}>
          <line x1={cx - 3} y1={y + r - 2} x2={cx - 5} y2={y + r + 4} stroke={VIEN_SAU[mau]} strokeWidth={2} strokeLinecap="round" />
          <circle cx={cx} cy={y} r={r} fill={MAU_SAU[mau]} />
          <circle cx={cx - 3.5} cy={y - 4} r={3.2} fill="rgba(255,255,255,.5)" />
        </g>
      ))}
      <path d={`M${x + rh - 5} ${y - rh + 2} q-4 -10 -10 -11 M${x + rh + 5} ${y - rh + 2} q3 -10 9 -12`} stroke={VIEN_SAU[mau]} strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={x + rh - 9.5} cy={y - rh - 8} r={2.6} fill={VIEN_SAU[mau]} />
      <circle cx={x + rh + 14} cy={y - rh - 10} r={2.6} fill={VIEN_SAU[mau]} />
      <circle cx={x + rh} cy={y} r={rh} fill={MAU_SAU[mau]} />
      <Mat x={x + rh - 5} y={y - 3} r={4} />
      <Mat x={x + rh + 5} y={y - 3} r={4} />
      <path d={`M${x + rh - 5} ${y + 6} q5 4 10 0`} stroke={VIEN_SAU[mau]} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      <ellipse cx={x + rh - 9} cy={y + 4} rx={3} ry={2} fill="rgba(255,110,150,.55)" />
      <ellipse cx={x + rh + 9} cy={y + 4} rx={3} ry={2} fill="rgba(255,110,150,.55)" />
    </g>
  );
}

/* ─────────── thước kẻ: vạch 0 ở x0, mỗi xăng-ti-mét rộng u ─────────── */

export function Thuoc({ x0, y, u, soVach, sang = -1 }: { x0: number; y: number; u: number; soVach: number; sang?: number }) {
  return (
    <g>
      <Bong x={x0 + (soVach * u) / 2} y={y + 50} w={(soVach * u) / 2 + 14} o={0.1} />
      <rect x={x0 - 14} y={y} width={soVach * u + 28} height={46} rx={5} fill="url(#dd-tsun)" stroke="#e09a00" strokeWidth={1.2} />
      <rect x={x0 - 12} y={y + 2} width={soVach * u + 24} height={10} rx={4} fill="url(#dd-gloss)" />
      {Array.from({ length: soVach * 2 + 1 }, (_, i) => {
        const cm = i % 2 === 0;
        const xx = x0 + (i * u) / 2;
        return <line key={i} x1={xx} y1={y} x2={xx} y2={y + (cm ? 15 : 9)} stroke={INK} strokeWidth={cm ? 1.8 : 1.2} />;
      })}
      {Array.from({ length: soVach + 1 }, (_, i) => (
        <g key={i}>
          {i === sang && <circle cx={x0 + i * u} cy={y + 29} r={12} fill="#fff" stroke="#ff8a3d" strokeWidth={2.5} />}
          <Chu x={x0 + i * u} y={y + 29} size={i === sang ? 17 : 15} fill={i === sang ? '#c2410c' : INK}>{i}</Chu>
        </g>
      ))}
      <Chu x={x0 + soVach * u + 4} y={y + 40} size={10} fill="#8a5a00" anchor="end">cm</Chu>
    </g>
  );
}

/* ─────────── gang tay: bàn tay xoè, ngón cái ở x, ngón út ở x + w ─────────── */

export function GangTay({ x, y, w = 44, so, sang = false }: { x: number; y: number; w?: number; so?: number; sang?: boolean }) {
  const k = w / 44;
  const ngon: [number, number, number, number][] = [
    [16, 27, 2, 21], // cái
    [18, 20, 13, 4],
    [23, 19, 23, 1],
    [28, 20, 32, 4],
    [31, 24, 42, 14], // út
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {sang && <rect x="-1" y="-3" width="46" height="42" rx="10" fill="rgba(255,197,49,.5)" />}
      {ngon.map(([a, b, c, d], i) => <line key={`v${i}`} x1={a} y1={b} x2={c} y2={d} stroke="#d79a74" strokeWidth={i === 0 ? 8.4 : 7.6} strokeLinecap="round" />)}
      <ellipse cx="24" cy="27" rx="11.5" ry="9.5" fill="#ffd9bf" stroke="#d79a74" strokeWidth="1.3" />
      {ngon.map(([a, b, c, d], i) => <line key={`n${i}`} x1={a} y1={b} x2={c} y2={d} stroke="#ffd9bf" strokeWidth={i === 0 ? 6 : 5.2} strokeLinecap="round" />)}
      <ellipse cx="24" cy="27" rx="10" ry="8" fill="#ffd9bf" />
      {so !== undefined && <Chu x={24} y={28} size={13} fill="#b45309">{so}</Chu>}
    </g>
  );
}

/* ─────────── cảnh căn phòng + đồ vật để đo bằng gang tay ─────────── */

export function Phong({ w, h, san, cuaSo = true }: { w: number; h: number; san: number; cuaSo?: boolean }) {
  return (
    <g>
      <rect x="0" y="0" width={w} height={h} fill="url(#dd-wall)" />
      {cuaSo && (
        <g>
          <rect x={w - 104} y={16} width={80} height={60} rx={6} fill="#bfe6ff" stroke="#fff" strokeWidth={5} />
          <line x1={w - 64} y1={16} x2={w - 64} y2={76} stroke="#fff" strokeWidth={4} />
          <line x1={w - 104} y1={46} x2={w - 24} y2={46} stroke="#fff" strokeWidth={4} />
          <ellipse cx={w - 84} cy={34} rx={10} ry={4} fill="#fff" opacity={0.85} />
          <circle cx={w - 40} cy={30} r={7} fill="#ffd84d" />
          <rect x={30} y={22} width={44} height={36} rx={4} fill="#fff" stroke="#e8bf93" strokeWidth={3} />
          <path d="M34 54 l12 -14 l10 10 l6 -6 l8 10z" fill="#8fdc6c" />
          <circle cx={62} cy={32} r={4} fill="#ffb21a" />
        </g>
      )}
      <rect x="0" y={san} width={w} height={h - san} fill="#f1cfa6" />
      <rect x="0" y={san - 2} width={w} height={5} fill="#e8bf93" />
      {Array.from({ length: Math.ceil(w / 70) + 1 }, (_, i) => (
        <line key={i} x1={i * 70} y1={san} x2={i * 70 - 18} y2={h} stroke="#e2b98c" />
      ))}
    </g>
  );
}

/** Đồ vật dài `dai` bắt đầu ở x; trả mặt trên (yMat) để đặt gang tay. */
export const Y_MAT: Record<DoVat, number> = { ban: 112, ghe: 136, bang: 38, ke: 96, tham: 168, giuong: 126 };

export function DoVatDo({ vat, x, dai }: { vat: DoVat; x: number; dai: number }) {
  if (vat === 'ban') {
    return (
      <g>
        <Bong x={x + dai / 2} y={196} w={dai / 2 + 8} />
        <rect x={x + 12} y={126} width={12} height={70} rx={3} fill="#a86b36" />
        <rect x={x + dai - 24} y={126} width={12} height={70} rx={3} fill="#a86b36" />
        <rect x={x + 18} y={150} width={dai - 36} height={8} rx={3} fill="#b97b43" />
        <rect x={x} y={112} width={dai} height={18} rx={5} fill="url(#dd-wood)" />
        <rect x={x + 4} y={113} width={dai - 8} height={5} rx={3} fill="url(#dd-gloss)" />
      </g>
    );
  }
  if (vat === 'ke') {
    // giá sách thấp hai tầng, sách màu đứng san sát
    const sach = ['#ff5c92', '#2f93ea', '#ffc531', '#1fb487', '#9157d6', '#ff8a3d'];
    const tang = [104, 150];
    return (
      <g>
        <Bong x={x + dai / 2} y={197} w={dai / 2 + 8} />
        <rect x={x} y={96} width={dai} height={100} rx={6} fill="url(#dd-wood)" />
        <rect x={x + 4} y={97} width={dai - 8} height={5} rx={3} fill="url(#dd-gloss)" />
        {tang.map((ty) => (
          <g key={ty}>
            <rect x={x + 8} y={ty} width={dai - 16} height={38} rx={3} fill="#7a4a22" />
            {Array.from({ length: Math.floor((dai - 20) / 13) }, (_, i) => (
              <rect key={i} x={x + 11 + i * 13} y={ty + 6 + ((i * 7) % 3) * 3} width={10} height={32 - ((i * 7) % 3) * 3} rx={2} fill={sach[(i + ty) % sach.length]} />
            ))}
          </g>
        ))}
      </g>
    );
  }
  if (vat === 'giuong') {
    return (
      <g>
        <Bong x={x + dai / 2} y={197} w={dai / 2 + 8} />
        <rect x={x - 8} y={96} width={10} height={100} rx={4} fill="#a86b36" />
        <rect x={x + dai - 2} y={116} width={10} height={80} rx={4} fill="#a86b36" />
        <rect x={x} y={146} width={dai} height={20} rx={4} fill="url(#dd-wood)" />
        <rect x={x} y={126} width={dai} height={22} rx={8} fill="url(#dd-tblue)" />
        <rect x={x + 4} y={127} width={dai - 8} height={6} rx={3} fill="url(#dd-gloss)" />
        <rect x={x + 6} y={112} width={44} height={16} rx={8} fill="#fff" stroke="#c9c2d4" strokeWidth={1.5} />
      </g>
    );
  }
  if (vat === 'tham') {
    return (
      <g>
        <Bong x={x + dai / 2} y={182} w={dai / 2 + 6} />
        <rect x={x} y={168} width={dai} height={12} rx={4} fill="url(#dd-tpink)" />
        <rect x={x + 3} y={169} width={dai - 6} height={4} rx={2} fill="url(#dd-gloss)" />
        {Array.from({ length: Math.floor(dai / 10) }, (_, i) => (
          <line key={i} x1={x + 5 + i * 10} y1={180} x2={x + 5 + i * 10} y2={186} stroke="#ff4f88" strokeWidth={2} strokeLinecap="round" />
        ))}
      </g>
    );
  }
  if (vat === 'ghe') {
    return (
      <g>
        <Bong x={x + dai / 2} y={196} w={dai / 2 + 8} />
        <rect x={x + 10} y={144} width={10} height={52} rx={3} fill="#2a8be6" />
        <rect x={x + dai - 20} y={144} width={10} height={52} rx={3} fill="#2a8be6" />
        <rect x={x} y={136} width={dai} height={14} rx={5} fill="url(#dd-tblue)" />
        <rect x={x + 4} y={137} width={dai - 8} height={4} rx={2} fill="url(#dd-gloss)" />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - 6} y={30} width={dai + 12} height={96} rx={8} fill="url(#dd-wood)" />
      <rect x={x} y={38} width={dai} height={80} rx={4} fill="#2f7a5f" />
      <path d={`M${x + 20} 92 q20 -16 40 0 t40 0`} stroke="rgba(255,255,255,.45)" strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={x + 10} y={124} width={dai - 20} height={8} rx={3} fill="#a86b36" />
      <rect x={x + dai - 50} y={120} width={22} height={6} rx={2} fill="#fff" />
    </g>
  );
}

/* ─────────── cây và bạn nhỏ (so cao, thấp) — đứng trên mặt đất ở yDat ─────────── */

export function Cay({ x, yDat, cao }: { x: number; yDat: number; cao: number }) {
  const tan = Math.min(36, Math.max(18, cao * 0.27));
  const than = cao - tan * 1.6;
  return (
    <g>
      <Bong x={x} y={yDat + 2} w={tan * 0.9} />
      <rect x={x - 6} y={yDat - than - tan * 0.4} width={12} height={than + tan * 0.4} rx={4} fill="#8a5a2e" />
      <circle cx={x} cy={yDat - cao + tan} r={tan} fill="url(#dd-rG)" />
      <circle cx={x - tan * 0.6} cy={yDat - cao + tan * 1.5} r={tan * 0.6} fill="url(#dd-rG)" />
      <circle cx={x + tan * 0.6} cy={yDat - cao + tan * 1.5} r={tan * 0.6} fill="url(#dd-rG)" />
      <circle cx={x - tan * 0.35} cy={yDat - cao + tan * 0.6} r={tan * 0.22} fill="rgba(255,255,255,.35)" />
    </g>
  );
}

const AO = ['#ff5c92', '#2f93ea', '#1fb487', '#ff8a3d', '#9157d6', '#ffc531'];

export function BanNho({ x, yDat, cao, i = 0 }: { x: number; yDat: number; cao: number; i?: number }) {
  const r = cao * 0.15;
  const dau = yDat - cao + r;
  const vai = dau + r + 2;
  const hong = yDat - cao * 0.38;
  const ao = AO[i % AO.length];
  return (
    <g>
      <Bong x={x} y={yDat + 2} w={r * 1.6} />
      <rect x={x - r * 0.75} y={hong - 2} width={r * 0.6} height={yDat - hong} rx={r * 0.3} fill="#4a3a5a" />
      <rect x={x + r * 0.15} y={hong - 2} width={r * 0.6} height={yDat - hong} rx={r * 0.3} fill="#4a3a5a" />
      <ellipse cx={x - r * 0.5} cy={yDat - 1} rx={r * 0.45} ry={r * 0.22} fill="#2b2140" />
      <ellipse cx={x + r * 0.5} cy={yDat - 1} rx={r * 0.45} ry={r * 0.22} fill="#2b2140" />
      <rect x={x - r * 1.35} y={vai} width={r * 0.55} height={(hong - vai) * 0.9} rx={r * 0.27} fill={ao} />
      <rect x={x + r * 0.8} y={vai} width={r * 0.55} height={(hong - vai) * 0.9} rx={r * 0.27} fill={ao} />
      <rect x={x - r} y={vai - 2} width={r * 2} height={hong - vai + 6} rx={r * 0.6} fill={ao} />
      <rect x={x - r * 0.8} y={vai} width={r * 1.6} height={(hong - vai) * 0.35} rx={r * 0.4} fill="url(#dd-gloss)" />
      <circle cx={x} cy={dau} r={r} fill="#ffe3cc" />
      {i % 2 === 1 && (
        <g fill="#3a2a20">
          <circle cx={x - r * 1.05} cy={dau + r * 0.1} r={r * 0.38} />
          <circle cx={x + r * 1.05} cy={dau + r * 0.1} r={r * 0.38} />
        </g>
      )}
      <path
        d={`M${x - r * 1.04} ${dau + r * 0.15} A${r * 1.04} ${r * 1.04} 0 0 1 ${x + r * 1.04} ${dau + r * 0.15} Q${x + r * 0.55} ${dau - r * 0.55} ${x} ${dau - r * 0.3} Q${x - r * 0.55} ${dau - r * 0.6} ${x - r * 1.04} ${dau + r * 0.15}Z`}
        fill={i % 2 ? '#3a2a20' : '#5a3a22'}
      />
      <circle cx={x - r * 0.38} cy={dau + r * 0.1} r={r * 0.13} fill={INK} />
      <circle cx={x + r * 0.38} cy={dau + r * 0.1} r={r * 0.13} fill={INK} />
      <path d={`M${x - r * 0.3} ${dau + r * 0.45} q${r * 0.3} ${r * 0.25} ${r * 0.6} 0`} stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <ellipse cx={x - r * 0.62} cy={dau + r * 0.4} rx={r * 0.18} ry={r * 0.12} fill="rgba(255,110,150,.55)" />
      <ellipse cx={x + r * 0.62} cy={dau + r * 0.4} rx={r * 0.18} ry={r * 0.12} fill="rgba(255,110,150,.55)" />
    </g>
  );
}

/* ─────────── ruy băng và cái kéo ─────────── */

export function RuyBang({ x, y, dai, mau, nhan, mo = false }: { x: number; y: number; dai: number; mau: 'pink' | 'pur'; nhan?: string; mo?: boolean }) {
  return (
    <g opacity={mo ? 0.35 : 1}>
      {!mo && <Bong x={x + dai / 2} y={y + 32} w={dai / 2} o={0.1} />}
      <rect x={x} y={y} width={dai} height={26} rx={4} fill={`url(#dd-t${mau})`} strokeDasharray={mo ? '5 4' : undefined} stroke={mo ? '#d61f63' : 'none'} strokeWidth={1.6} />
      <rect x={x + 2} y={y + 2} width={Math.max(0, dai - 4)} height={8} rx={3} fill="url(#dd-gloss)" />
      {nhan && dai >= 44 && <Chu x={x + dai / 2} y={y + 14} size={14} fill="#fff">{nhan}</Chu>}
    </g>
  );
}

export function Keo({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-2 0 L14 -30" stroke="#9d94ad" strokeWidth={4} strokeLinecap="round" />
      <path d="M2 0 L-14 -30" stroke="#c9c2d4" strokeWidth={4} strokeLinecap="round" />
      <circle cx="-7" cy="9" r="7" fill="none" stroke="#ff5c92" strokeWidth={4} />
      <circle cx="7" cy="9" r="7" fill="none" stroke="#ff5c92" strokeWidth={4} />
      <circle cx="0" cy="-1" r="2" fill={INK} />
    </g>
  );
}

/** Ngoặc đo một đoạn: `duoi` = nằm dưới đoạn (vạch chĩa lên, chữ ở dưới), ngược lại nằm trên. */
export function Ngoac({ x1, x2, y, chu, duoi = true, mau = '#d61f63' }: { x1: number; x2: number; y: number; chu: string; duoi?: boolean; mau?: string }) {
  const d = duoi ? -7 : 7;
  return (
    <g>
      <path d={`M${x1} ${y + d} V${y} H${x2} V${y + d}`} stroke={mau} strokeWidth={2} fill="none" />
      {chu && <Chu x={Math.min(322, Math.max(38, (x1 + x2) / 2))} y={duoi ? y + 14 : y - 14} size={15} fill={mau}>{chu}</Chu>}
    </g>
  );
}

/* ─────────── biểu tượng nhỏ ở trang chọn màn ─────────── */

export function BieuTuongMan({ ma }: { ma: string }) {
  const bo = (inner: ReactNode) => (
    <svg viewBox="0 0 96 64" width="96" height="64" aria-hidden>
      <Defs />
      {inner}
    </svg>
  );
  switch (ma) {
    case 'but-chi':
      return bo(<>
        <line x1="8" y1="4" x2="8" y2="60" stroke="#6c6282" strokeWidth="1.4" strokeDasharray="3 3" />
        <ButChi x={8} y={6} dai={58} mau="sun" h={13} />
        <ButChi x={8} y={25} dai={84} mau="mint" h={13} />
        <ButChi x={8} y={44} dai={40} mau="blue" h={13} />
      </>);
    case 'kep-giay':
      return bo(<>
        <ButChi x={6} y={12} dai={84} mau="pink" h={15} />
        {[0, 1, 2, 3].map((i) => <KepGiay key={i} x={6 + i * 21} y={40} w={21} i={i} />)}
      </>);
    case 'thuoc-sau':
      return bo(<>
        <g transform="scale(.42)"><ConSau x={20} y={50} dai={150} /><Thuoc x0={20} y={78} u={25} soVach={7} /></g>
      </>);
    case 'doan-do':
      return bo(<>
        <rect x="4" y="40" width="88" height="9" rx="3" fill="url(#dd-wood)" />
        <rect x="10" y="48" width="6" height="14" rx="2" fill="#a86b36" />
        <rect x="80" y="48" width="6" height="14" rx="2" fill="#a86b36" />
        {[0, 1, 2, 3].map((i) => <GangTay key={i} x={4 + i * 22} y={23} w={22} />)}
      </>);
    default:
      return bo(<>
        <RuyBang x={4} y={14} dai={54} mau="pink" nhan="12" />
        <RuyBang x={58} y={14} dai={30} mau="pur" />
        <Ngoac x1={4} x2={88} y={46} chu="" />
        <Chu x={46} y={56} size={11} fill="#d61f63">? cm</Chu>
      </>);
  }
}
