// Hình vẽ SVG cho trò "Cộng trừ đến 100", theo nét của bản vẽ "Trò chơi kỳ 2 lớp 1":
// bó que (6 que + dây đỏ), que rời vàng/hồng, túi mười màu tím, kẹo, bóng bay, quả nặng, cân.
// Không dùng hook để BieuTuongMan dùng được ở server.

export const HO = '/icons/khao_sat/15_tiger_mascot.webp';
const INK = '#2b2140';
const P = 'asb-'; // tiền tố id gradient

export type Mau = 'pink' | 'pur' | 'blue' | 'sun' | 'mint' | 'or';
const g = (id: string) => `url(#${P}${id})`;

/** Các gradient dùng chung, đặt một lần trên trang (ẩn, nhưng không display:none để id vẫn dùng được). */
export function DinhNghiaMau() {
  const doc = (id: string, a: string, b: string) => (
    <linearGradient id={P + id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={a} />
      <stop offset="1" stopColor={b} />
    </linearGradient>
  );
  return (
    <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden focusable="false">
      <defs>
        {doc('tpink', '#ff95ba', '#ff4f88')}
        {doc('tpur', '#c39af5', '#8a4fd2')}
        {doc('tblue', '#7bc9ff', '#2a8be6')}
        {doc('tsun', '#ffe07a', '#ffb21a')}
        {doc('tmint', '#6fe6c2', '#16ad80')}
        {doc('tor', '#ffab88', '#ff6233')}
        {doc('wood', '#d49a5e', '#a86b36')}
        <linearGradient id={`${P}gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Bó 10 que: 6 que sát nhau, buộc dây đỏ. */
export function Bo({ h = 72 }: { h?: number }) {
  return (
    <svg width={h * 0.42} height={h} viewBox="0 0 27 64" aria-hidden>
      {Array.from({ length: 6 }, (_, k) => (
        <rect key={k} x={3 + k * 3.5} y={1 + (k % 2)} width="3.4" height="61" rx="1.6" fill={k % 2 ? '#ffc531' : '#ffd866'} stroke="#d9a400" strokeWidth=".5" />
      ))}
      <rect x="0.5" y="26" width="26" height="8" rx="3" fill="#e8432f" />
      <rect x="2" y="27" width="23" height="2.4" rx="1.2" fill="#fff" opacity=".35" />
    </svg>
  );
}

/** Một que rời: vàng (que có sẵn) hoặc hồng (que thêm vào). */
export function Que({ h = 72, hong = false }: { h?: number; hong?: boolean }) {
  return (
    <svg width={h * 0.11} height={h} viewBox="0 0 7 64" aria-hidden>
      <rect x="1" y="1" width="5" height="62" rx="2.5" fill={hong ? '#ffb3cb' : '#ffd866'} stroke={hong ? '#ff5c92' : '#d9a400'} strokeWidth=".9" />
      <rect x="2.2" y="4" width="1.4" height="50" rx=".7" fill="#fff" opacity=".55" />
    </svg>
  );
}

/** Túi mười cái kẹo (màu tím, ghi 10). */
export function TuiMuoi({ h = 76 }: { h?: number }) {
  return (
    <svg width={h * 0.62} height={h} viewBox="0 0 30 48" aria-hidden>
      <rect x="3" y="12" width="24" height="35" rx="7" fill="rgba(60,20,80,.2)" />
      <rect x="3" y="9" width="24" height="36" rx="7" fill={g('tpur')} />
      <rect x="8" y="3" width="14" height="9" rx="3" fill="#c39af5" />
      <rect x="6" y="11" width="18" height="10" rx="4" fill={g('gloss')} />
      <text x="15" y="31" textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontSize="12" fontWeight="800" fill="#fff">10</text>
    </svg>
  );
}

export function Keo({ mau = 'pink', size = 44 }: { mau?: Mau; size?: number }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="-15 -9 30 18" aria-hidden>
      <path d="M-7 0 l-7 -6 v12z" fill={g('t' + mau)} />
      <path d="M7 0 l7 -6 v12z" fill={g('t' + mau)} />
      <ellipse cx="0" cy="0" rx="8" ry="6.5" fill={g('t' + mau)} />
      <ellipse cx="-2" cy="-2.5" rx="3" ry="1.6" fill="rgba(255,255,255,.6)" />
    </svg>
  );
}

export function BongBay({ mau = 'pink', w = 46, day = true }: { mau?: Mau; w?: number; day?: boolean }) {
  return (
    <svg width={w} height={w * (day ? 1.9 : 1.35)} viewBox={`-20 -24 40 ${day ? 76 : 54}`} aria-hidden>
      {day && <path d="M0 22 q-5 14 3 28" stroke="#9d94ad" strokeWidth="1.2" fill="none" />}
      <ellipse cx="0" cy="0" rx="17" ry="21" fill={g('t' + mau)} />
      <ellipse cx="-6" cy="-8" rx="4" ry="7" fill="rgba(255,255,255,.5)" />
      <path d="M-3 20 h6 l-3 4z" fill={g('t' + mau)} />
    </svg>
  );
}

function HinhQuaNang({ so, mau }: { so: number | string; mau: Mau }) {
  return (
    <>
      <path d="M14 9 a6 6 0 0 1 12 0" stroke="#6c6282" strokeWidth="3" fill="none" />
      <path d="M7 12 h26 l5 21 h-36z" fill="rgba(60,20,80,.22)" transform="translate(0 2)" />
      <path d="M7 10 h26 l5 23 q0 2 -2 2 h-32 q-2 0 -2 -2z" fill={g('t' + mau)} />
      <path d="M9 12 h22 l1.5 7 h-25z" fill={g('gloss')} />
      <text x="20" y="25" textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontSize={String(so).length > 2 ? 11 : 14} fontWeight="800" fill="#fff">{so}</text>
    </>
  );
}

/** Bóng bay vẽ trong SVG khác: tâm (x, y), dây kéo tới (dx, dy). */
function BongG({ x, y, mau, dx, dy }: { x: number; y: number; mau: Mau; dx: number; dy: number }) {
  return (
    <g>
      <path d={`M${x} ${y + 22} Q${x + (dx - x) * 0.2 - 4} ${y + (dy - y) * 0.6} ${dx} ${dy}`} stroke="#9d94ad" strokeWidth="1.3" fill="none" />
      <ellipse cx={x} cy={y} rx="17" ry="21" fill={g('t' + mau)} />
      <ellipse cx={x - 6} cy={y - 8} rx="4" ry="7" fill="rgba(255,255,255,.5)" />
      <path d={`M${x - 3} ${y + 20} h6 l-3 4z`} fill={g('t' + mau)} />
    </g>
  );
}

/** Cảnh "Bóng bay bay mất": Hổ cầm chùm bóng (số conLai), chùm bóng bay đi (số bayDi). */
export function CanhBongBay({ cam, bayDi, lopBay }: { cam: number | string; bayDi: number | string; lopBay?: string }) {
  const chum: [number, number, Mau][] = [[38, 40, 'pink'], [70, 30, 'sun'], [102, 38, 'mint'], [54, 66, 'pur'], [88, 64, 'or']];
  const bay: [number, number, Mau][] = [[272, 34, 'blue'], [304, 26, 'pur'], [292, 58, 'or']];
  const the = (x: number, y: number, so: number | string, mau: string) => (
    <g>
      <rect x={x - 26} y={y + 3} width="52" height="30" rx="12" fill="rgba(60,20,80,.15)" />
      <rect x={x - 26} y={y} width="52" height="30" rx="12" fill="#fff" />
      <text x={x} y={y + 16} textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontSize="22" fontWeight="800" fill={mau}>{so}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 360 220" width="100%" style={{ maxWidth: 560, display: 'block', margin: '0 auto', overflow: 'visible' }} aria-hidden>
      <g opacity=".95">
        <ellipse cx="300" cy="150" rx="22" ry="9" fill="#fff" />
        <circle cx="292" cy="144" r="10" fill="#fff" />
        <circle cx="306" cy="141" r="12" fill="#fff" />
      </g>
      <path d="M-300 192 Q-210 178 -120 190 T60 190 T240 188 T420 190 T600 186 V230 H-300Z" fill="#a3df82" />
      <path d="M-300 206 Q-190 194 -80 204 T140 202 T360 200 T580 204 V230 H-300Z" fill="#5fb944" />
      <path d="M130 118 Q200 96 250 70" stroke="#9157d6" strokeWidth="2.4" fill="none" strokeDasharray="5 6" strokeLinecap="round" />
      <path d="M244 68 l8 0 l-4 8" stroke="#9157d6" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {chum.map(([x, y, m]) => <BongG key={x} x={x} y={y} mau={m} dx={86} dy={150} />)}
      {the(70, 104, cam, INK)}
      <image href={HO} x="40" y="128" width="92" height="92" />
      <g className={lopBay}>
        {bay.map(([x, y, m]) => <BongG key={x} x={x} y={y} mau={m} dx={290} dy={112} />)}
        {the(290, 92, bayDi, '#6d2fc4')}
      </g>
    </svg>
  );
}

/** Quả nặng mang số (khay chọn). */
export function QuaNang({ so, mau = 'blue', w = 64 }: { so: number | string; mau?: Mau; w?: number }) {
  return (
    <svg width={w} height={w * 0.9} viewBox="0 0 40 36" aria-hidden>
      <HinhQuaNang so={so} mau={mau} />
    </svg>
  );
}

/** Quả nặng vẽ trong SVG khác: đáy ở y = 0, tâm ở x; k = độ phóng. */
export function QuaNangG({ so, mau = 'blue', x = 0, k = 1.5 }: { so: number | string; mau?: Mau; x?: number; k?: number }) {
  return (
    <g transform={`translate(${x - 20 * k} ${-35 * k}) scale(${k})`}>
      <HinhQuaNang so={so} mau={mau} />
    </g>
  );
}

/** Chỗ trống trên đĩa cân (viền hồng nét đứt). */
export function ChoTrongG({ x = 0, k = 1.5, chiRa = false }: { x?: number; k?: number; chiRa?: boolean }) {
  return (
    <g transform={`translate(${x - 20 * k} ${-35 * k}) scale(${k})`}>
      <rect x="4" y="8" width="32" height="26" rx="6" fill="#fff" stroke={chiRa ? '#f59e0b' : '#ff5c92'} strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="20" y="21" textAnchor="middle" dominantBaseline="central" fontFamily="'Baloo 2',Nunito,sans-serif" fontSize="14" fontWeight="800" fill="#d61f63">?</text>
    </g>
  );
}

/** Cân đĩa. nghieng > 0: bên phải thấp xuống (độ). trai/phai: nội dung SVG đặt trên mỗi đĩa (toạ độ gốc ở tâm đĩa). */
export function CanDia({ nghieng, trai, phai }: { nghieng: number; trai: React.ReactNode; phai: React.ReactNode }) {
  const L = 104; // nửa đòn cân
  const rad = (nghieng * Math.PI) / 180;
  const dy = L * Math.sin(rad);
  const dx = L * (1 - Math.cos(rad));
  const chuyen = { transition: 'transform .8s cubic-bezier(.34,1.4,.64,1)' };
  const dia = (x: number, noiDung: React.ReactNode, dich: [number, number]) => (
    <g style={{ ...chuyen, transform: `translate(${dich[0]}px, ${dich[1]}px)` }}>
      <line x1={x} y1="62" x2={x - 44} y2="132" stroke="#6c6282" strokeWidth="1.6" />
      <line x1={x} y1="62" x2={x + 44} y2="132" stroke="#6c6282" strokeWidth="1.6" />
      <path d={`M${x - 48} 130 h96 q-6 18 -48 18 q-42 0 -48 -18z`} fill={g('tsun')} />
      <path d={`M${x - 42} 132 h84 q-3 5 -12 7 h-60 q-9 -2 -12 -7z`} fill={g('gloss')} />
      <g transform={`translate(${x} 130)`}>{noiDung}</g>
    </g>
  );
  return (
    <svg viewBox="0 0 360 230" width="100%" style={{ maxWidth: 560, display: 'block', overflow: 'visible' }} aria-hidden>
      <rect x="0" y="196" width="360" height="34" rx="10" fill={g('wood')} />
      <ellipse cx="180" cy="200" rx="46" ry="8" fill="rgba(70,30,90,.16)" />
      <rect x="171" y="70" width="18" height="128" rx="5" fill={g('tsun')} />
      <path d="M146 200 h68 l-10 -14 h-48z" fill={g('tsun')} />
      {/* đĩa treo: trái đi lên/xuống ngược với phải */}
      {dia(76, trai, [dx, -dy])}
      {dia(284, phai, [-dx, dy])}
      <g style={{ ...chuyen, transform: `rotate(${nghieng}deg)`, transformOrigin: '180px 62px' }}>
        <line x1={180 - L} y1="62" x2={180 + L} y2="62" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <circle cx={180 - L} cy="62" r="4" fill={INK} />
        <circle cx={180 + L} cy="62" r="4" fill={INK} />
      </g>
      <circle cx="180" cy="62" r="11" fill={g('tsun')} stroke="#e09a00" strokeWidth="1.5" />
      <path d="M180 48 l-6 -10 h12z" fill={Math.abs(nghieng) < 0.5 ? '#1fb487' : '#ff8a3d'} style={{ transition: 'fill .4s' }} />
    </svg>
  );
}

/** Biểu tượng nhỏ cho trang chọn màn. */
export function BieuTuongMan({ ma }: { ma: string }) {
  const hang = (children: React.ReactNode) => <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end' }}>{children}</div>;
  switch (ma) {
    case 'them-que':
      return hang(<><Bo h={52} /><Bo h={52} /><Que h={52} /><Que h={52} /><Que h={52} hong /><Que h={52} hong /></>);
    case 'tron-chuc':
      return hang(<><Bo h={46} /><Bo h={46} /><Bo h={46} /><span style={{ font: '900 20px Nunito', color: INK, alignSelf: 'center' }}>+</span><Bo h={46} /><Bo h={46} /></>);
    case 'cot-tinh':
      return (
        <svg viewBox="0 0 70 64" width="70" height="64" aria-hidden>
          <rect x="18" y="2" width="22" height="60" rx="6" fill="rgba(145,87,214,.18)" />
          <rect x="42" y="2" width="22" height="60" rx="6" fill="rgba(255,92,146,.18)" />
          {[['3', '4', 18], ['2', '5', 36]].map(([c, d, y]) => (
            <g key={String(y)} fontFamily="'Baloo 2',Nunito,sans-serif" fontWeight="800" fontSize="17" fill={INK} textAnchor="middle" dominantBaseline="central">
              <text x="29" y={Number(y)}>{c}</text><text x="53" y={Number(y)}>{d}</text>
            </g>
          ))}
          <text x="9" y="36" fontFamily="Nunito" fontWeight="900" fontSize="17" fill={INK} textAnchor="middle" dominantBaseline="central">+</text>
          <rect x="4" y="46" width="60" height="2.5" rx="1" fill={INK} />
          <text x="53" y="56" fontFamily="'Baloo 2',Nunito,sans-serif" fontWeight="800" fontSize="15" fill="#d61f63" textAnchor="middle" dominantBaseline="central">9</text>
        </svg>
      );
    case 'hu-keo':
      return hang(<><TuiMuoi h={56} /><TuiMuoi h={56} /><div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, auto)' }}><Keo size={26} /><Keo mau="sun" size={26} /><Keo mau="mint" size={26} /><Keo mau="blue" size={26} /></div></>);
    case 'bong-bay':
      return hang(<><BongBay mau="pink" w={26} /><BongBay mau="sun" w={26} /><BongBay mau="mint" w={26} /><div style={{ opacity: 0.45, marginBottom: 18 }}><BongBay mau="blue" w={22} /></div></>);
    case 'thap-cong':
      return (
        <svg viewBox="0 0 84 64" width="84" height="64" aria-hidden>
          {[[30, 2, 'w'], [18, 23, 'pur'], [42, 23, 'w'], [6, 44, 'pink'], [30, 44, 'pink'], [54, 44, 'pink']].map(([x, y, c], k) => (
            <rect key={k} x={Number(x)} y={Number(y)} width="24" height="18" rx="5" fill={c === 'w' ? '#fff' : g('t' + c)} stroke={c === 'w' ? '#ff5c92' : 'none'} strokeWidth="1.6" strokeDasharray="3 3" />
          ))}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 90 60" width="90" height="60" aria-hidden>
          <rect x="41" y="14" width="8" height="42" rx="3" fill={g('tsun')} />
          <line x1="10" y1="16" x2="80" y2="12" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M2 34 h30 q-3 8 -15 8 q-12 0 -15 -8z" fill={g('tsun')} />
          <path d="M58 30 h30 q-3 8 -15 8 q-12 0 -15 -8z" fill={g('tsun')} />
          <line x1="17" y1="16" x2="17" y2="34" stroke={INK} strokeWidth="1" />
          <line x1="73" y1="12" x2="73" y2="30" stroke={INK} strokeWidth="1" />
          <rect x="8" y="22" width="18" height="12" rx="3" fill={g('tpur')} />
          <rect x="64" y="18" width="18" height="12" rx="3" fill={g('tblue')} />
          <circle cx="45" cy="14" r="4" fill={g('tsun')} />
        </svg>
      );
  }
}
