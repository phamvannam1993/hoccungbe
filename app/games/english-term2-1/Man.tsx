'use client';

// Tám màn của "Tiếng Anh 1 kỳ 2" (Unit 9–16). Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.
// Chạm vào tranh thì nghe tên tiếng Anh (không tính sai); chỉ bấm chọn sai mới là sai.

import { useRef, useState, type ReactNode } from 'react';
import { cx, khungCss, type PropsMan } from '../_khung/KhungTroChoi';
import { buildEnImageIndex, isImageUrl } from '../../components/edu/utils/vocabImages';
import { speakEnglish, speakEnglishSlow } from '../../components/edu/utils/speech';
import {
  SO_EN, TEN10, TEN11, TEN12, TEN13, TEN9, hoa,
  type BoPhan, type CauChu, type CauCuaHang, type CauGau, type CauHo, type CauKe, type CauKhay, type CauNha,
  type CauSoThu, type Do14, type Mon13, type Vat10, type Vat12, type Vat9,
} from './data';
import {
  Bong2, BongDa, BeChay, Ca, Chim, Chuot, ConQuay, CuaSo, Defs, DongHo, Ech, GauBong, GioChanh, Ho, INK, KhoaO,
  Khi, La, LauNha, MatTroi, Me, MonAn, NhaNen, NoiNau, Ngua, OTo, Rua, RuaNho, VONG_GAU, VUNG_GAU, Vit, XeBuyt,
  XeTai, Xoai, viTriCuaSo,
} from './Tranh';
import s from './EnglishTerm2Game.module.css';

const k = khungCss;

/** Tra ảnh kho từ vựng theo tên tiếng Anh. Khoá kho dạng 'dong-vat:monkey' nên tra cả phần sau dấu ':'. */
function timAnh(anh: Record<string, string>, en: string): string | undefined {
  for (const [khoa, url] of Object.entries(anh)) {
    if (khoa.slice(khoa.indexOf(':') + 1) === en && isImageUrl(url)) return url;
  }
  return buildEnImageIndex(anh)(en);
}

/** Dòng trên cùng của màn: lời dặn tiếng Việt + nút con rùa nghe chậm câu tiếng Anh. */
function HangDe({ loi, en, children }: { loi: ReactNode; en?: string; children?: ReactNode }) {
  return (
    <div className={s.hangDe}>
      {children}
      <p className={k.chuThich}>{loi}</p>
      {en && (
        <button type="button" className={s.nutRua} onClick={() => speakEnglishSlow(en)} aria-label="Nghe chậm">
          <RuaNho size={34} />
          <span>Nghe chậm</span>
        </button>
      )}
    </div>
  );
}

/** Nhãn chữ tiếng Anh nổi trên tranh SVG. */
function Nhan({ x, y, chu, mau = '#1fb487' }: { x: number; y: number; chu: string; mau?: string }) {
  const w = chu.length * 10.5 + 20;
  return (
    <g className={s.hienSvg} pointerEvents="none">
      <rect x={x - w / 2} y={y - 14} width={w} height="28" rx="14" fill="#fff" stroke={mau} strokeWidth="3" />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="900" fill={INK} fontFamily="Nunito, Arial, sans-serif">
        {chu}
      </text>
    </g>
  );
}

/** Vòng đánh dấu: nét đứt cam khi Hổ chỉ, xanh khi đúng. */
function Vong({ x, y, rx, ry, loai }: { x: number; y: number; rx: number; ry?: number; loai: 'chi' | 'dung' }) {
  return (
    <ellipse
      cx={x} cy={y} rx={rx} ry={ry ?? rx}
      fill="none"
      stroke={loai === 'chi' ? '#f59e0b' : '#22c55e'}
      strokeWidth={loai === 'chi' ? 4 : 5}
      strokeDasharray={loai === 'chi' ? '9 7' : undefined}
      className={loai === 'chi' ? s.vongChi : undefined}
      pointerEvents="none"
    />
  );
}

/** Ba thẻ số tiếng Anh (Unit 9, 16). Sai một lần thì hiện chữ số nhỏ để bé đọc được. */
function TheSo({ chon, dung, goiY, khoa, onDung, onSai }: { chon: number[]; dung: number; goiY: number; khoa: boolean; onDung: () => void; onSai: () => void }) {
  const [bo, setBo] = useState<number[]>([]);
  return (
    <div className={s.cotChon}>
      {chon.map((n) => (
        <button
          key={n}
          type="button"
          disabled={khoa || bo.includes(n)}
          className={cx(s.nutChon, bo.includes(n) && k.mo, goiY >= 3 && n === dung && k.chiRa, khoa && n === dung && k.dung)}
          onClick={() => {
            if (n === dung) onDung();
            else {
              setBo((b) => [...b, n]);
              onSai();
            }
          }}
        >
          <b>{hoa(SO_EN[n])}</b>
          {goiY >= 1 && <small>{n}</small>}
        </button>
      ))}
    </div>
  );
}

/* ─────────── 1. Unit 9 — How many clocks? ─────────── */

const VE9: Record<Vat9, () => ReactNode> = { clock: DongHo, mop: LauNha, pot: NoiNau, lock: KhoaO };

export function ManKe({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauKe>) {
  const [dem, setDem] = useState<number[]>([]);
  const t = TEN9[cau.hoi];
  const cham = (i: number, v: Vat9) => {
    if (khoa) return;
    if (v !== cau.hoi) {
      nhac(`Đây là ${TEN9[v].vi}. Con chỉ đếm ${t.vi} thôi nhé.`);
      return;
    }
    if (dem.includes(i)) return;
    const moi = [...dem, i];
    setDem(moi);
    speakEnglish(SO_EN[moi.length]);
  };
  return (
    <div className={k.manCot}>
      <HangDe loi={<>Đếm <b>{t.vi}</b> trên kệ, rồi chọn số.</>} en={cau.en} />
      <div className={s.vungChoi}>
        <svg viewBox="0 0 360 252" className={s.canh} role="img" aria-label="Kệ hàng">
          <Defs />
          <rect width="360" height="252" fill="url(#e2wall)" />
          <rect x="8" y="8" width="344" height="236" rx="14" fill="#f6e3cc" />
          {[112, 236].map((y) => (
            <g key={y}>
              <rect x="4" y={y + 3} width="352" height="12" rx="4" fill="rgba(60,20,80,.18)" />
              <rect x="4" y={y} width="352" height="12" rx="4" fill="url(#e2wood)" />
            </g>
          ))}
          {cau.ke.map((v, i) => {
            if (!v) return null;
            const x = 44 + (i % 5) * 68;
            const y = i < 5 ? 112 : 236;
            const so = dem.indexOf(i);
            const Ve = VE9[v];
            return (
              <g key={i} className={s.chamDuoc} onClick={() => cham(i, v)}>
                <rect x={x - 32} y={y - 86} width="64" height="86" fill="transparent" />
                {so >= 0 && <rect x={x - 30} y={y - 76} width="60" height="74" rx="14" fill="#fff3b0" />}
                <g transform={`translate(${x} ${y}) scale(1.12)`}>
                  <Ve />
                </g>
                {so >= 0 && (
                  <g pointerEvents="none">
                    <circle cx={x + 22} cy={y - 76} r="13" fill="#ff5c92" stroke="#fff" strokeWidth="2.5" />
                    <text x={x + 22} y={y - 75} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="15" fontWeight="900">{so + 1}</text>
                  </g>
                )}
                {goiY >= 3 && v === cau.hoi && so < 0 && <Vong x={x} y={y - 38} rx={32} ry={40} loai="chi" />}
              </g>
            );
          })}
        </svg>
        <TheSo chon={cau.chon} dung={cau.dung} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} />
      </div>
    </div>
  );
}

/* ─────────── 2. Unit 10 — There's a monkey ─────────── */

const VE10: Record<Vat10, () => ReactNode> = { monkey: Khi, mouse: Chuot, mango: Xoai, mother: Me, horse: Ngua };

export function ManSoThu({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauSoThu>) {
  const [bo, setBo] = useState<Vat10[]>([]);
  const [nhay, setNhay] = useState<{ v: Vat10; lan: number } | null>(null);
  const cham = (v: Vat10) => {
    if (khoa || bo.includes(v)) return;
    setNhay((n) => ({ v, lan: (n?.lan ?? 0) + 1 }));
    if (v === cau.dung) onDung();
    else {
      setBo((b) => [...b, v]);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <HangDe loi="Nghe câu, chạm đúng tranh." en={cau.en} />
      <div className={s.hangThe}>
        {cau.the.map((v) => {
          const url = timAnh(anh, v);
          const Ve = VE10[v];
          const daCham = bo.includes(v) || (khoa && v === cau.dung);
          return (
            <button
              key={v}
              type="button"
              disabled={khoa || bo.includes(v)}
              className={cx(s.theAnh, bo.includes(v) && k.mo, goiY >= 3 && v === cau.dung && k.chiRa, khoa && v === cau.dung && k.dung)}
              onClick={() => cham(v)}
              aria-label={TEN10[v].vi}
            >
              <span key={nhay?.v === v ? nhay.lan : 0} className={cx(s.hinhThe, nhay?.v === v && s.nhay)}>
                {url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={url} alt="" draggable={false} />
                ) : (
                  <svg viewBox="-44 -46 88 92" aria-hidden>
                    <Defs />
                    <Ve />
                  </svg>
                )}
              </span>
              <span className={cx(s.nhanThe, !daCham && s.nhanAn)}>{v}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── 3. Unit 11 — Look at the bus ─────────── */

function CanhXe({ tu }: { tu: CauChu['tu'] }) {
  const duong = tu === 'bus' || tu === 'truck';
  return (
    <svg viewBox="0 0 360 200" className={cx(s.canh, s.canhHep)} role="img" aria-label={TEN11[tu].vi} onClick={() => speakEnglish(tu)}>
      <Defs />
      <rect width="360" height="200" fill="url(#e2sky)" />
      {duong ? (
        <g>
          <rect y="142" width="360" height="58" fill="#8f8aa0" />
          <path d="M0 176 h360" stroke="#fff" strokeWidth="4" strokeDasharray="22 16" />
          <rect x="316" y="58" width="6" height="86" rx="3" fill="#6c6282" />
          <rect x="298" y="40" width="42" height="30" rx="8" fill={tu === 'bus' ? '#2f93ea' : '#9d94ad'} />
          <text x="319" y="56" textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="13" fontWeight="900">BUS</text>
          <g transform={`translate(160 ${tu === 'bus' ? 108 : 106})`}>{tu === 'bus' ? <XeBuyt /> : <XeTai />}</g>
        </g>
      ) : (
        <g>
          <path d="M0 150 Q90 126 180 144 T360 138 V200 H0Z" fill="url(#e2h2)" />
          <path d="M0 166 Q110 146 220 162 T360 158 V200 H0Z" fill="url(#e2h1)" />
          {tu === 'sun' ? (
            <g transform="translate(180 84)"><MatTroi r={40} /></g>
          ) : (
            <g>
              <g transform="translate(300 40)"><MatTroi r={16} /></g>
              <g transform="translate(180 110) scale(1.2)"><BeChay /></g>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

export function ManChu({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauChu>) {
  const [bo, setBo] = useState<string[]>([]);
  const [rung, setRung] = useState(0);
  const dung = cau.tu[cau.che];
  const chon = (x: string) => {
    if (khoa || bo.includes(x)) return;
    if (x === dung) onDung();
    else {
      setBo((b) => [...b, x]);
      setRung((r) => r + 1);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <HangDe loi="Nghe câu, điền chữ còn thiếu." en={cau.en} />
      <CanhXe tu={cau.tu} />
      <div key={rung} className={cx(s.tuChu, rung > 0 && k.rung)} aria-label="Từ còn thiếu chữ">
        {cau.tu.split('').map((c, i) =>
          i === cau.che ? (
            <span key={i} className={cx(s.oChu, s.oTrong, khoa && s.oChuXong)}>
              {khoa ? c : goiY >= 3 ? <i>{c}</i> : ''}
            </span>
          ) : (
            <span key={i} className={s.oChu}>{c}</span>
          ),
        )}
      </div>
      <div className={k.hangNgang}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            disabled={khoa || bo.includes(x)}
            className={cx(s.nutChu, bo.includes(x) && k.mo, goiY >= 3 && x === dung && k.chiRa, khoa && x === dung && k.dung)}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 4. Unit 12 — Look at the lemons ─────────── */

type Vat = { x: number; y: number; vong: { rx: number; ry?: number; dy?: number }; nhanY: number; nhanX?: number; ve: ReactNode };
const VAT12: Record<Exclude<Vat12, 'lake'>, Vat> = {
  leaf1: { x: 108, y: 214, vong: { rx: 30, ry: 22 }, nhanY: 182, ve: <La k={1.7} rot={-15} /> },
  leaf2: { x: 336, y: 156, vong: { rx: 30, ry: 22 }, nhanY: 124, nhanX: 352, ve: <La k={1.7} rot={25} /> },
  lemons: { x: 80, y: 146, vong: { rx: 46, ry: 40, dy: -4 }, nhanY: 96, ve: <g transform="scale(1.25)"><GioChanh /></g> },
  duck: { x: 280, y: 206, vong: { rx: 44, ry: 30 }, nhanY: 166, ve: <g transform="scale(1.35)"><Vit /></g> },
  fish: { x: 196, y: 226, vong: { rx: 34, ry: 26 }, nhanY: 192, ve: <g transform="rotate(-20) scale(1.25)"><Ca /></g> },
  sun: { x: 56, y: 48, vong: { rx: 40 }, nhanY: 50, nhanX: 130, ve: <MatTroi r={22} /> },
  bird: { x: 318, y: 58, vong: { rx: 28 }, nhanY: 20, ve: <g transform="scale(1.5)"><Chim /></g> },
  frog: { x: 224, y: 150, vong: { rx: 32, ry: 28 }, nhanY: 112, ve: <g transform="scale(1.35)"><Ech /></g> },
  ball: { x: 160, y: 152, vong: { rx: 24 }, nhanY: 118, ve: <Bong2 r={15} /> },
};

export function ManHo({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauHo>) {
  const [tim, setTim] = useState<Vat12[]>([]);
  const [sai, setSai] = useState<Vat12[]>([]);
  const xong = useRef(false);
  const canTim = cau.co.filter((v) => TEN12[v].L);
  const cham = (v: Vat12) => {
    if (khoa || xong.current) return;
    const t = TEN12[v];
    if (t.L) {
      speakEnglish(t.cau ?? t.en);
      if (tim.includes(v)) return;
      const moi = [...tim, v];
      setTim(moi);
      if (moi.length === canTim.length) {
        xong.current = true;
        window.setTimeout(onDung, 1100);
      }
    } else {
      if (!sai.includes(v)) setSai((x) => [...x, v]);
      onSai();
    }
  };
  const vatKhac = cau.co.filter((v): v is Exclude<Vat12, 'lake'> => v !== 'lake');
  return (
    <div className={k.manCot}>
      <HangDe loi={<>Tìm chữ <b>L</b>: đã thấy {tim.length}/{canTim.length}</>}>
        <span className={s.oChuL}>Ll</span>
      </HangDe>
      <svg viewBox="0 0 400 264" className={s.canh} role="img" aria-label="Cảnh hồ nước">
        <Defs />
        <rect width="400" height="264" fill="url(#e2sky)" />
        <path d="M0 132 Q100 106 200 126 T400 120 V264 H0Z" fill="url(#e2h2)" />
        <path d="M0 150 Q120 130 240 146 T400 140 V264 H0Z" fill="url(#e2h1)" />
        <g className={s.chamDuoc} onClick={() => cham('lake')}>
          <ellipse cx="200" cy="216" rx="196" ry="50" fill="url(#e2water)" />
          <path d="M60 212 q12 -5 24 0 M150 236 q12 -5 24 0 M300 236 q12 -5 24 0 M250 196 q10 -4 20 0" stroke="#fff" strokeWidth="2.4" fill="none" opacity=".7" />
        </g>
        {tim.includes('lake') && (
          <>
            <Vong x={200} y={216} rx={186} ry={42} loai="dung" />
            <Nhan x={320} y={246} chu="lake" />
          </>
        )}
        {goiY >= 3 && !tim.includes('lake') && <Vong x={200} y={216} rx={186} ry={42} loai="chi" />}
        {vatKhac.map((v) => {
          const o = VAT12[v];
          const daTim = tim.includes(v);
          return (
            <g key={v}>
              <g className={s.chamDuoc} onClick={() => cham(v)}>
                <ellipse cx={o.x} cy={o.y + (o.vong.dy ?? 0)} rx={o.vong.rx} ry={o.vong.ry ?? o.vong.rx} fill="transparent" />
                <g transform={`translate(${o.x} ${o.y})`}>{o.ve}</g>
              </g>
              {daTim && <Vong x={o.x} y={o.y + (o.vong.dy ?? 0)} rx={o.vong.rx} ry={o.vong.ry} loai="dung" />}
              {goiY >= 3 && TEN12[v].L && !daTim && <Vong x={o.x} y={o.y + (o.vong.dy ?? 0)} rx={o.vong.rx} ry={o.vong.ry} loai="chi" />}
              {(daTim || sai.includes(v)) && <Nhan x={o.nhanX ?? o.x} y={o.nhanY} chu={TEN12[v].en} mau={daTim ? '#1fb487' : '#9d94ad'} />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────── 5. Unit 13 — I like noodles ─────────── */

export function ManKhay({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauKhay>) {
  const [bo, setBo] = useState<Mon13[]>([]);
  const [rung, setRung] = useState<Mon13 | null>(null);
  const chon = (m: Mon13) => {
    if (khoa || bo.includes(m)) return;
    if (m === cau.dung) onDung();
    else {
      setBo((b) => [...b, m]);
      setRung(m);
      window.setTimeout(() => setRung(null), 500);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <HangDe loi="Nghe câu, chạm đúng món trên khay." en={cau.en} />
      <div className={s.khay}>
        {cau.khay.map((m) => (
          <button
            key={m}
            type="button"
            disabled={khoa || bo.includes(m)}
            className={cx(s.mon, bo.includes(m) && k.mo, rung === m && k.rung, goiY >= 3 && m === cau.dung && k.chiRa, khoa && m === cau.dung && k.dung)}
            onClick={() => chon(m)}
            aria-label={TEN13[m].vi}
          >
            <MonAn mon={m} />
            <span className={cx(s.nhanThe, !(bo.includes(m) || (khoa && m === cau.dung)) && s.nhanAn)}>{m}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 6. Unit 14 — I can see a turtle ─────────── */

const VE14: Record<Do14, () => ReactNode> = { 'teddy bear': GauBong, top: ConQuay, tiger: Ho, turtle: Rua, ball: () => <g transform="translate(0 -17)"><Bong2 r={17} /></g>, car: OTo };

export function ManCuaHang({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauCuaHang>) {
  const [bo, setBo] = useState<Do14[]>([]);
  const [lac, setLac] = useState<{ d: Do14; lan: number } | null>(null);
  const chon = (d: Do14) => {
    if (khoa || bo.includes(d)) return;
    setLac((l) => ({ d, lan: (l?.lan ?? 0) + 1 }));
    if (d === cau.dung) onDung();
    else {
      setBo((b) => [...b, d]);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <HangDe loi="Nghe câu, tìm và chạm đồ chơi trên kệ." en={cau.en} />
      <svg viewBox="0 0 400 296" className={s.canh} role="img" aria-label="Cửa hàng đồ chơi">
        <Defs />
        <rect width="400" height="296" fill="url(#e2skytinh)" />
        <path d="M0 0 h400 v26 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0z" fill="url(#e2tpink)" />
        {[134, 278].map((y) => (
          <g key={y}>
            <rect x="8" y={y + 3} width="384" height="12" rx="4" fill="rgba(60,20,80,.18)" />
            <rect x="8" y={y} width="384" height="12" rx="4" fill="url(#e2wood)" />
          </g>
        ))}
        {cau.ke.map((d, i) => {
          const x = 72 + (i % 3) * 128;
          const y = i < 3 ? 134 : 278;
          const Ve = VE14[d];
          const daCham = bo.includes(d) || (khoa && d === cau.dung);
          return (
            <g key={d}>
              <g className={cx(s.chamDuoc, bo.includes(d) && s.moSvg)} onClick={() => chon(d)}>
                <rect x={x - 56} y={y - 96} width="112" height="96" fill="transparent" />
                <g transform={`translate(${x} ${y})`}>
                  <g key={lac?.d === d ? lac.lan : 0} className={cx(lac?.d === d && s.lac)}>
                    <g transform="scale(1.55)"><Ve /></g>
                  </g>
                </g>
              </g>
              {goiY >= 3 && d === cau.dung && !khoa && <Vong x={x} y={y - 44} rx={56} ry={50} loai="chi" />}
              {khoa && d === cau.dung && <Vong x={x} y={y - 44} rx={56} ry={50} loai="dung" />}
              {daCham && <Nhan x={x} y={y - 104} chu={d} mau={d === cau.dung ? '#1fb487' : '#9d94ad'} />}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────── 7. Unit 15 — Point to your hand ─────────── */

type Vung = BoPhan | 'body';
const NHAN15: Record<BoPhan, { x: number; y: number }> = {
  hair: { x: 232, y: 24 },
  head: { x: 58, y: 100 },
  face: { x: 150, y: 176 },
  hand: { x: 68, y: 298 },
  foot: { x: 150, y: 372 },
};

export function ManGau({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauGau>) {
  const [cham, setCham] = useState<BoPhan | null>(null);
  const bam = (v: Vung) => {
    if (khoa) return;
    if (v === 'body') {
      nhac('Đây là bụng của bạn gấu. Con nghe lại câu nhé.');
      return;
    }
    setCham(v);
    const dung = v === cau.dung || (cau.dung === 'head' && (v === 'face' || v === 'hair'));
    if (dung) onDung();
    else onSai();
  };
  const vung = (v: Vung, node: ReactNode) => (
    <g className={s.chamDuoc} onClick={() => bam(v)}>{node}</g>
  );
  return (
    <div className={k.manCot}>
      <HangDe loi="Nghe lệnh, chạm đúng chỗ trên người bạn gấu." en={cau.en} />
      <svg viewBox="-10 0 320 392" className={cx(s.canh, s.canhGau)} role="img" aria-label="Bạn gấu">
        <Defs />
        <rect x="-10" width="320" height="392" rx="18" fill="url(#e2skydo)" />
        <path d="M-10 300 Q80 280 150 296 T310 290 V392 H-10Z" fill="url(#e2h2)" />
        <path d="M-10 330 Q100 314 190 328 T310 324 V392 H-10Z" fill="url(#e2h1)" />
        <g transform="translate(270 358)"><BongDa r={18} /></g>
        <ellipse cx="150" cy="362" rx="100" ry="12" fill="rgba(70,30,90,.16)" />
        {vung('foot', VUNG_GAU.foot)}
        {vung('body', VUNG_GAU.body)}
        {vung('hand', VUNG_GAU.hand)}
        {vung('head', VUNG_GAU.head)}
        {vung('hair', VUNG_GAU.hair)}
        {vung('face', VUNG_GAU.face)}
        {goiY >= 3 && !khoa && VONG_GAU[cau.dung].map((o, i) => <Vong key={i} x={o.x} y={o.y} rx={o.rx} ry={o.ry} loai="chi" />)}
        {khoa && cham && VONG_GAU[cham].map((o, i) => <Vong key={i} x={o.x} y={o.y} rx={o.rx} ry={o.ry} loai="dung" />)}
        {cham && <Nhan key={cham} x={NHAN15[cham].x} y={NHAN15[cham].y} chu={cham} mau={khoa ? '#1fb487' : '#9d94ad'} />}
      </svg>
    </div>
  );
}

/* ─────────── 8. Unit 16 — How many windows? ─────────── */

export function ManNha({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauNha>) {
  const [dem, setDem] = useState<number[]>([]);
  const vt = viTriCuaSo(cau.so);
  const chuaDem = vt.map((_, i) => i).filter((i) => !dem.includes(i));
  const cham = (i: number) => {
    if (khoa || dem.includes(i)) return;
    const moi = [...dem, i];
    setDem(moi);
    speakEnglish(SO_EN[moi.length]);
  };
  return (
    <div className={k.manCot}>
      <HangDe loi="Chạm từng cửa sổ để đếm, rồi chọn số." en={cau.en} />
      <div className={s.vungChoi}>
        <svg viewBox="0 0 360 300" className={s.canh} role="img" aria-label="Ngôi nhà">
          <Defs />
          <rect width="360" height="300" fill="url(#e2skyso)" />
          <path d="M0 262 Q90 246 180 258 T360 252 V300 H0Z" fill="url(#e2h1)" />
          <NhaNen so={cau.so}>
            {vt.map((p, i) => {
              const so = dem.indexOf(i);
              return (
                <g key={i} className={s.chamDuoc} onClick={() => cham(i)}>
                  <CuaSo x={p.x} y={p.y} sang={so >= 0} />
                  {so >= 0 ? (
                    <g pointerEvents="none">
                      <circle cx={p.x + 38} cy={p.y + 2} r="12" fill="#ff5c92" stroke="#fff" strokeWidth="2.5" />
                      <text x={p.x + 38} y={p.y + 3} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="14" fontWeight="900">{so + 1}</text>
                    </g>
                  ) : (
                    goiY >= 3 && (
                      <text x={p.x + 20} y={p.y + 21} textAnchor="middle" dominantBaseline="central" fill="#f59e0b" opacity=".85" fontSize="20" fontWeight="900" pointerEvents="none">{dem.length + chuaDem.indexOf(i) + 1}</text>
                    )
                  )}
                </g>
              );
            })}
          </NhaNen>
        </svg>
        <TheSo chon={cau.chon} dung={cau.so} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} />
      </div>
    </div>
  );
}
