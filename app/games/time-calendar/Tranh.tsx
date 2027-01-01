// Hình vẽ SVG của trò "Giờ và lịch" theo bản vẽ kỳ 2: đồng hồ viền tím (kim dài mực, kim ngắn hồng),
// tờ lịch, đầu tàu, tranh việc trong ngày. Không dùng hook để BieuTuongMan chạy được ở server.

import type { PointerEvent as PE } from 'react';

const INK = '#2b2140';
/** Làm tròn toạ độ: tránh lệch số lẻ giữa server và trình duyệt (lỗi hydrate). */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Gradient dùng chung — mỗi SVG tự khai báo (id trùng nhau nhưng giống hệt nhau nên không sao). */
function Defs() {
  return (
    <defs>
      <linearGradient id="tcPur" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#c39af5" />
        <stop offset="1" stopColor="#8a4fd2" />
      </linearGradient>
      <linearGradient id="tcPink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff95ba" />
        <stop offset="1" stopColor="#ff4f88" />
      </linearGradient>
      <linearGradient id="tcGloss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".6" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="tcMat" cx=".4" cy=".35" r=".75">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#f3edfb" />
      </radialGradient>
    </defs>
  );
}

type PropsDongHo = {
  /** Giờ kim ngắn đang chỉ (có thể lẻ khi đang kéo), 1–12. */
  gio: number;
  size?: number;
  /** Số được khoanh nhấp nháy (gợi ý mức 3). */
  sang?: number | null;
  /** Kim ngắn nhấp nháy (gợi ý mức 1). */
  kimSang?: boolean;
  /** Bản nhỏ (màn Một ngày): số to hơn so với mặt, bỏ vạch phút. */
  nho?: boolean;
  /** Có thì đồng hồ kéo/chạm được: trả về giờ (số lẻ) theo hướng ngón tay. */
  onKeo?: (gio: number) => void;
  onTha?: () => void;
  dangKeo?: boolean;
  lopKimSang?: string;
  lopSoSang?: string;
  /** Chỉ ghi số 12, 3, 6, 9; các giờ khác là vạch đậm. */
  itSo?: boolean;
  /** Không ghi số nào, chỉ có 12 vạch giờ (vạch 12 dày gấp đôi để biết hướng trên). */
  khongSo?: boolean;
  /** Hai kim cùng màu mực: chỉ phân biệt bằng độ dài (bậc Khó). */
  donSac?: boolean;
  /** Kim đổi chỗ (đồng hồ nhiễu): kim dài chỉ số giờ, kim ngắn chỉ số 12. */
  doiKim?: boolean;
};

/** Góc (độ, tính từ số 12 theo chiều kim đồng hồ) của kim ngắn và kim dài — dùng chung cho hình và cho script kiểm. */
export function gocKim(gio: number, doiKim = false): { ngan: number; dai: number } {
  const g = (gio % 12) * 30;
  return doiKim ? { ngan: 0, dai: g } : { ngan: g, dai: 0 };
}

export function DongHo({ gio, size = 260, sang, kimSang, nho, onKeo, onTha, dangKeo, lopKimSang, lopSoSang, itSo, khongSo, donSac, doiKim }: PropsDongHo) {
  const { ngan: goc, dai: gocDai } = gocKim(gio, doiKim);
  const vach = itSo || khongSo;
  const theoNgon = (e: PE<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 200 - 100;
    const y = ((e.clientY - r.top) / r.height) * 210 - 100;
    if (Math.hypot(x, y) < 12) return;
    let a = (Math.atan2(x, -y) * 180) / Math.PI;
    if (a < 0) a += 360;
    onKeo?.(a / 30 || 12);
  };
  const keo = !!onKeo;
  return (
    <svg
      width={size}
      height={size * 1.05}
      viewBox="0 0 200 210"
      role="img"
      aria-label={`Đồng hồ chỉ ${Math.round(gio) % 12 || 12} giờ`}
      style={{ touchAction: keo ? 'none' : undefined, cursor: keo ? 'grab' : undefined, display: 'block', maxWidth: '100%' }}
      onPointerDown={keo ? (e) => { e.currentTarget.setPointerCapture(e.pointerId); theoNgon(e); } : undefined}
      onPointerMove={keo ? (e) => { if (dangKeo) theoNgon(e); } : undefined}
      onPointerUp={keo ? () => onTha?.() : undefined}
      onPointerCancel={keo ? () => onTha?.() : undefined}
    >
      <Defs />
      <ellipse cx="100" cy="201" rx="62" ry="8" fill="rgba(70,30,90,.16)" />
      <circle cx="100" cy="100" r="96" fill="url(#tcPur)" />
      <path d="M22 78 A80 80 0 0 1 178 78 A88 70 0 0 0 22 78Z" fill="url(#tcGloss)" opacity=".7" />
      <circle cx="100" cy="100" r="81" fill="url(#tcMat)" />
      {vach &&
        Array.from({ length: 12 }, (_, i) => {
          if (itSo && i % 3 === 0) return null;
          const a = (i * Math.PI) / 6;
          return (
            <line key={`v${i}`} x1={r2(100 + 56 * Math.sin(a))} y1={r2(100 - 56 * Math.cos(a))} x2={r2(100 + 70 * Math.sin(a))} y2={r2(100 - 70 * Math.cos(a))}
              stroke={i === 0 ? INK : '#9d94ad'} strokeWidth={i === 0 ? 10 : 5} strokeLinecap="round" />
          );
        })}
      {!nho &&
        Array.from({ length: 60 }, (_, i) => {
          const a = (i * Math.PI) / 30;
          const dai = i % 5 === 0;
          const r1 = dai ? 72 : 76;
          return (
            <line
              key={i}
              x1={r2(100 + r1 * Math.sin(a))}
              y1={r2(100 - r1 * Math.cos(a))}
              x2={r2(100 + 79 * Math.sin(a))}
              y2={r2(100 - 79 * Math.cos(a))}
              stroke={dai ? '#9d94ad' : '#ddd5e8'}
              strokeWidth={dai ? 2.4 : 1.2}
              strokeLinecap="round"
            />
          );
        })}
      {Array.from({ length: 12 }, (_, i) => {
        const n = i + 1;
        const a = (n * Math.PI) / 6;
        const rr = nho ? 61 : 60;
        const x = r2(100 + rr * Math.sin(a));
        const y = r2(100 - rr * Math.cos(a));
        return (
          <g key={n}>
            {sang === n && <circle cx={x} cy={y} r="15" fill="#fff3d1" stroke="#ff8a3d" strokeWidth="3" strokeDasharray="5 4" className={lopSoSang} style={{ transformOrigin: `${x}px ${y}px` }} />}
            {!khongSo && (!itSo || n % 3 === 0) && <text x={x} y={y + 1} fontFamily="'Baloo 2', Nunito, sans-serif" fontSize={nho ? 24 : 21} fontWeight="800" fill={INK} textAnchor="middle" dominantBaseline="central">
              {n}
            </text>}
          </g>
        );
      })}
      {/* kim dài: giờ đúng thì chỉ số 12 (đồng hồ nhiễu "đổi kim" thì chỉ số giờ) */}
      <line x1="100" y1="100" x2="100" y2={nho ? 53 : 51} stroke={INK} strokeWidth={nho ? 7 : 6} strokeLinecap="round"
        transform={gocDai ? `rotate(${gocDai} 100 100)` : undefined} />
      {/* kim ngắn màu hồng (bậc Khó: cùng màu mực, chỉ ngắn và to hơn) */}
      <g style={{ transform: `rotate(${goc}deg)`, transformOrigin: '100px 100px', transition: dangKeo ? 'none' : 'transform .35s ease' }}>
        {keo && <circle cx="100" cy={nho ? 70 : 68} r="16" fill={donSac ? 'rgba(43,33,64,.1)' : 'rgba(255,92,146,.16)'} />}
        <line x1="100" y1="100" x2="100" y2={nho ? 70 : 68} stroke={donSac ? INK : '#ff5c92'} strokeWidth={nho ? 12 : 11} strokeLinecap="round" className={kimSang ? lopKimSang : undefined} />
      </g>
      <circle cx="100" cy="100" r="8" fill={INK} />
      <circle cx="100" cy="100" r="3" fill="#fff" />
    </svg>
  );
}

/** Đồng hồ số (điện tử) chỉ giờ đúng: "7:00". */
export function DongHoSo({ gio, size = 150 }: { gio: number; size?: number }) {
  return (
    <svg viewBox="0 0 160 76" width={size} height={size * 0.475} role="img" aria-label={`Đồng hồ số chỉ ${gio} giờ`} style={{ display: 'block', maxWidth: '100%' }}>
      <ellipse cx="80" cy="72" rx="56" ry="4" fill="rgba(70,30,90,.16)" />
      <rect x="4" y="4" width="152" height="64" rx="16" fill="url(#tcPurSo)" />
      <defs>
        <linearGradient id="tcPurSo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c39af5" />
          <stop offset="1" stopColor="#8a4fd2" />
        </linearGradient>
      </defs>
      <rect x="14" y="13" width="132" height="46" rx="9" fill="#1d2b22" />
      <text x="80" y="37" fontFamily="'Courier New', monospace" fontSize="38" fontWeight="900" fill="#7dffb4" textAnchor="middle" dominantBaseline="central">
        {gio}:00
      </text>
    </svg>
  );
}

/** Tranh trời: ban ngày (mặt trời, trời xanh) hoặc buổi tối (trăng, sao, trời tím sẫm). */
export function Troi({ dem, size = 64 }: { dem: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 64 44" width={size} height={size * 0.69} aria-label={dem ? 'Trời tối' : 'Trời sáng'} role="img">
      <rect x="0" y="0" width="64" height="44" rx="10" fill={dem ? '#2b2160' : '#9fdcff'} />
      {dem ? (
        <>
          <circle cx="44" cy="16" r="9" fill="#ffe27a" />
          <circle cx="48" cy="13" r="8" fill="#2b2160" />
          {[[12, 10], [22, 20], [30, 8], [16, 30]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill="#fff" />)}
        </>
      ) : (
        <>
          <circle cx="46" cy="15" r="8" fill="#ffd84d" />
          <circle cx="46" cy="15" r="12" fill="rgba(255,216,77,.35)" />
          <ellipse cx="18" cy="20" rx="10" ry="5" fill="#fff" />
        </>
      )}
      <path d="M0 34 Q16 28 32 34 T64 33 V44 H0Z" fill={dem ? '#1d4a3a' : '#5fcf8f'} />
    </svg>
  );
}

/** Đầu tàu hồng như bản vẽ. */
export function DauTau() {
  return (
    <svg viewBox="0 0 60 64" width="100%" height="100%" aria-hidden>
      <Defs />
      <rect x="12" y="2" width="14" height="18" rx="3" fill="#4a3a5a" />
      <rect x="9" y="0" width="20" height="6" rx="3" fill="#6c6282" />
      <rect x="4" y="16" width="52" height="38" rx="10" fill="url(#tcPink)" />
      <rect x="8" y="18" width="44" height="14" rx="7" fill="url(#tcGloss)" />
      <rect x="28" y="22" width="20" height="16" rx="4" fill="#cfefff" stroke="#fff" strokeWidth="2" />
      <rect x="0" y="50" width="60" height="7" rx="3.5" fill="#4a3a5a" />
      <circle cx="16" cy="58" r="6" fill="#4a3a5a" />
      <circle cx="16" cy="58" r="2.4" fill="#c9bfd6" />
      <circle cx="44" cy="58" r="6" fill="#4a3a5a" />
      <circle cx="44" cy="58" r="2.4" fill="#c9bfd6" />
    </svg>
  );
}

/** Tranh dự phòng cho việc trong ngày (khi ảnh kho chưa tải). */
export function HinhViec({ ve, size = 64 }: { ve: string; size?: number }) {
  const inner = (() => {
    switch (ve) {
      case 'hoc':
        return (
          <>
            <circle cx="32" cy="32" r="12" fill="#ffd84d" />
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return <line key={i} x1={r2(32 + 17 * Math.cos(a))} y1={r2(32 + 17 * Math.sin(a))} x2={r2(32 + 24 * Math.cos(a))} y2={r2(32 + 24 * Math.sin(a))} stroke="#ffb21a" strokeWidth="4" strokeLinecap="round" />;
            })}
          </>
        );
      case 'ngu':
        return (
          <>
            <circle cx="30" cy="32" r="20" fill="#ffd84d" />
            <circle cx="40" cy="25" r="18" fill="#fff" />
            <circle cx="50" cy="14" r="2" fill="#ffc531" />
          </>
        );
      case 'an':
        return (
          <>
            <path d="M8 30 h48 q-3 22 -24 22 q-21 0 -24 -22z" fill="#2f93ea" />
            <ellipse cx="32" cy="30" rx="24" ry="6" fill="#fff" />
            <path d="M40 8 l10 20 M46 6 l8 20" stroke="#a86b36" strokeWidth="3" strokeLinecap="round" />
          </>
        );
      case 'bong':
        return (
          <>
            <circle cx="32" cy="34" r="22" fill="#2f93ea" />
            <path d="M10 34 q22 -16 44 0" stroke="#fff" strokeWidth="3.5" fill="none" />
            <circle cx="24" cy="24" r="5" fill="rgba(255,255,255,.7)" />
          </>
        );
      case 'sach':
        return (
          <>
            <path d="M6 16 q13 -6 26 2 v36 q-13 -8 -26 -2z" fill="#ff5c92" />
            <path d="M58 16 q-13 -6 -26 2 v36 q13 -8 26 -2z" fill="#9157d6" />
            <path d="M12 24 q8 -3 16 1 M12 32 q8 -3 16 1 M36 25 q8 -4 16 -1" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d="M18 10 q14 -6 28 0 q6 14 0 26 l-4 20 q-3 4 -6 0 l-4 -14 l-4 14 q-3 4 -6 0 l-4 -20 q-6 -12 0 -26z" fill="#fff" stroke="#c9bfd6" strokeWidth="2.5" />
            <path d="M24 16 q4 -2 8 0" stroke="#e9e1ef" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        );
    }
  })();
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden>
      {inner}
    </svg>
  );
}

/** Tờ lịch nhỏ (biểu tượng). */
function LichNho({ mau, tren, so }: { mau: string; tren: string; so: string }) {
  return (
    <svg viewBox="0 0 64 70" width="60" height="64" aria-hidden>
      <rect x="4" y="8" width="56" height="60" rx="7" fill="#fff" stroke="#eadcf2" strokeWidth="2.5" />
      <rect x="4" y="8" width="56" height="18" rx="7" fill={mau} />
      <rect x="4" y="20" width="56" height="6" fill={mau} />
      <circle cx="18" cy="8" r="3.5" fill="#6c6282" />
      <circle cx="46" cy="8" r="3.5" fill="#6c6282" />
      <text x="32" y="18" fontSize="10" fontWeight="800" fill="#fff" textAnchor="middle" dominantBaseline="central">{tren}</text>
      <text x="32" y="48" fontSize="26" fontWeight="900" fill={INK} textAnchor="middle" dominantBaseline="central">{so}</text>
    </svg>
  );
}

export function BieuTuongMan(ma: string) {
  switch (ma) {
    case 'dong-ho':
      return <DongHo gio={3} size={62} nho />;
    case 'mot-ngay':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <DongHo gio={7} size={46} nho />
          <HinhViec ve="hoc" size={40} />
        </div>
      );
    case 'to-lich':
      return <LichNho mau="#e8432f" tren="Thứ Ba" so="12" />;
    case 'tau-bay-ngay':
      return (
        <svg viewBox="0 0 96 50" width="96" height="50" aria-hidden>
          <Defs />
          <rect x="2" y="14" width="22" height="26" rx="5" fill="url(#tcPink)" />
          <rect x="5" y="6" width="8" height="10" rx="2" fill="#4a3a5a" />
          {['#ffc531', '#1fb487', '#2f93ea'].map((c, i) => (
            <g key={c}>
              <rect x={28 + i * 22} y="18" width="19" height="22" rx="5" fill={c} />
              <circle cx={32 + i * 22} cy="43" r="3.5" fill="#4a3a5a" />
              <circle cx={43 + i * 22} cy="43" r="3.5" fill="#4a3a5a" />
            </g>
          ))}
          <circle cx="8" cy="43" r="3.5" fill="#4a3a5a" />
          <circle cx="19" cy="43" r="3.5" fill="#4a3a5a" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 80 64" width="80" height="62" aria-hidden>
          <rect x="2" y="2" width="76" height="60" rx="8" fill="#fff" stroke="#c9f3e2" strokeWidth="2" />
          <rect x="2" y="2" width="76" height="14" rx="8" fill="#1fb487" />
          <rect x="2" y="10" width="76" height="6" fill="#1fb487" />
          <text x="40" y="9.5" fontSize="8" fontWeight="800" fill="#fff" textAnchor="middle" dominantBaseline="central">Tháng 5</text>
          {Array.from({ length: 21 }, (_, i) => (
            <circle key={i} cx={10 + (i % 7) * 10} cy={25 + Math.floor(i / 7) * 12} r="3" fill={i % 7 === 6 ? '#e8432f' : i === 16 ? '#ff5c92' : '#c9bfd6'} />
          ))}
        </svg>
      );
  }
}
