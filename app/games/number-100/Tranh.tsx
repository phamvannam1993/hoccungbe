// Hình vẽ SVG dùng trong trò "Số đến 100": que tính, bó que, lá, lá sen, miệng cá sấu, đầu tàu, sao, loa.

import type { Dau } from './data';

export function Que({ h = 64 }: { h?: number }) {
  return (
    <svg width={h * 0.18} height={h} viewBox="0 0 12 64" aria-hidden>
      <rect x="2" y="1" width="8" height="62" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.6" />
      <rect x="4" y="4" width="2" height="54" rx="1" fill="#fde68a" />
    </svg>
  );
}

export function BoQue({ h = 64 }: { h?: number }) {
  return (
    <svg width={h * 0.62} height={h} viewBox="0 0 40 64" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={3 + i * 3.2} y={1 + (i % 2)} width="5" height="61" rx="2.5" fill={i % 2 ? '#f59e0b' : '#fbbf24'} stroke="#b45309" strokeWidth="1" />
      ))}
      <rect x="1" y="27" width="38" height="9" rx="3" fill="#ef4444" stroke="#991b1b" strokeWidth="1.2" />
      <circle cx="20" cy="31.5" r="3" fill="#fecaca" />
    </svg>
  );
}

export function La({ sang = false }: { sang?: boolean }) {
  return (
    <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden>
      <path d="M8 52 C4 26 22 6 54 6 C56 36 38 56 8 52 Z" fill={sang ? '#4ade80' : '#22c55e'} stroke="#166534" strokeWidth="2.5" />
      <path d="M10 50 C22 38 34 24 50 10" stroke="#166534" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M22 38 L20 26 M30 30 L30 18 M28 34 L40 34 M36 24 L46 24" stroke="#15803d" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function LaSen() {
  return (
    <svg viewBox="0 0 100 60" width="100%" height="100%" aria-hidden>
      <ellipse cx="50" cy="32" rx="47" ry="25" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
      <path d="M50 32 L82 14 L88 24 Z" fill="#7dd3fc" />
      <ellipse cx="50" cy="29" rx="40" ry="19" fill="#22c55e" opacity="0.55" />
    </svg>
  );
}

/** Miệng cá sấu thay cho dấu: há về phía số lớn hơn. */
export function MiengCaSau({ dau, size = 64 }: { dau: Dau; size?: number }) {
  if (dau === '=') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label="bằng">
        <rect x="8" y="18" width="48" height="10" rx="5" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
        <rect x="8" y="36" width="48" height="10" rx="5" fill="#16a34a" stroke="#14532d" strokeWidth="2" />
      </svg>
    );
  }
  const lat = dau === '<'; // '<' há sang phải
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-label={dau === '>' ? 'lớn hơn' : 'bé hơn'}>
      <g transform={lat ? 'translate(64 0) scale(-1 1)' : undefined}>
        {/* hàm trên & hàm dưới, khép ở bên phải, há sang trái */}
        <path d="M58 32 L6 8 L10 18 L46 32 Z" fill="#16a34a" stroke="#14532d" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M58 32 L6 56 L10 46 L46 32 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2.5" strokeLinejoin="round" />
        {/* răng */}
        <path d="M14 18 l4 5 l2 -3 l4 5 l2 -3 l4 5 l2 -3 l4 4" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
        <path d="M14 46 l4 -5 l2 3 l4 -5 l2 3 l4 -5 l2 3 l4 -4" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinejoin="round" />
        {/* mắt */}
        <circle cx="40" cy="14" r="6" fill="#fff" stroke="#14532d" strokeWidth="2" />
        <circle cx="38.5" cy="14" r="2.6" fill="#111827" />
      </g>
    </svg>
  );
}

export function DauTau() {
  return (
    <svg viewBox="0 0 120 90" width="100%" height="100%" aria-hidden>
      <rect x="62" y="6" width="16" height="22" rx="3" fill="#374151" />
      <ellipse cx="70" cy="6" rx="12" ry="5" fill="#9ca3af" />
      <rect x="8" y="12" width="44" height="50" rx="8" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" />
      <rect x="16" y="20" width="28" height="20" rx="4" fill="#bae6fd" stroke="#7f1d1d" strokeWidth="2.5" />
      <rect x="48" y="30" width="66" height="32" rx="10" fill="#ef4444" stroke="#7f1d1d" strokeWidth="3" />
      <circle cx="112" cy="46" r="5" fill="#fde047" stroke="#7f1d1d" strokeWidth="2" />
      <rect x="4" y="60" width="112" height="8" rx="3" fill="#7f1d1d" />
      {[24, 64, 96].map((x) => (
        <g key={x}>
          <circle cx={x} cy="74" r="12" fill="#1f2937" />
          <circle cx={x} cy="74" r="4.5" fill="#d1d5db" />
        </g>
      ))}
    </svg>
  );
}

export function BanhXe() {
  return (
    <svg viewBox="0 0 100 24" width="100%" height="24" aria-hidden>
      {[24, 76].map((x) => (
        <g key={x}>
          <circle cx={x} cy="12" r="10" fill="#1f2937" />
          <circle cx={x} cy="12" r="4" fill="#d1d5db" />
        </g>
      ))}
    </svg>
  );
}

export function Sao({ sang, size = 34 }: { sang: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path
        d="M12 2.2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6L2.5 9.1l6.6-.8z"
        fill={sang ? '#facc15' : '#e5e7eb'}
        stroke={sang ? '#ca8a04' : '#cbd5e1'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Loa({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Ech() {
  return (
    <svg viewBox="0 0 80 64" width="100%" height="100%" aria-hidden>
      <ellipse cx="40" cy="42" rx="30" ry="18" fill="#4ade80" stroke="#166534" strokeWidth="3" />
      <circle cx="24" cy="20" r="11" fill="#4ade80" stroke="#166534" strokeWidth="3" />
      <circle cx="56" cy="20" r="11" fill="#4ade80" stroke="#166534" strokeWidth="3" />
      <circle cx="24" cy="20" r="5.5" fill="#fff" /><circle cx="25" cy="21" r="3" fill="#111827" />
      <circle cx="56" cy="20" r="5.5" fill="#fff" /><circle cx="57" cy="21" r="3" fill="#111827" />
      <path d="M28 44 Q40 52 52 44" stroke="#166534" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="22" cy="40" rx="4" ry="2.5" fill="#f9a8d4" /><ellipse cx="58" cy="40" rx="4" ry="2.5" fill="#f9a8d4" />
    </svg>
  );
}

/** Biểu tượng nhỏ cho từng màn ở trang chọn màn. */
export function BieuTuongMan({ ma }: { ma: string }) {
  switch (ma) {
    case 'bo-que':
      return <div style={{ display: 'flex', gap: 4, alignItems: 'end' }}><BoQue h={56} /><Que h={56} /><Que h={56} /></div>;
    case 'the-doc':
      return (
        <svg viewBox="0 0 90 60" width="90" height="60" aria-hidden>
          <rect x="4" y="8" width="40" height="46" rx="8" fill="#fff" stroke="#db2777" strokeWidth="3" />
          <text x="24" y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill="#be185d">41</text>
          <rect x="50" y="14" width="36" height="12" rx="6" fill="#fce7f3" />
          <rect x="50" y="32" width="28" height="12" rx="6" fill="#fce7f3" />
        </svg>
      );
    case 'ca-sau':
      return <MiengCaSau dau=">" size={60} />;
    case 'toa-tau':
      return <div style={{ width: 92, height: 62 }}><DauTau /></div>;
    case 'bang-so':
      return <div style={{ width: 60, height: 60 }}><La sang /></div>;
    default:
      return <div style={{ width: 70, height: 56 }}><Ech /></div>;
  }
}
