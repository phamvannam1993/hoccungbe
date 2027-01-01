'use client';

// Tám màn của "Tiếng Anh 1 kỳ 2" (Unit 9–16). Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.
// Chạm vào tranh thì nghe tên tiếng Anh (không tính sai); chỉ bấm chọn sai mới là sai.

import { useRef, useState, type ReactNode } from 'react';
import { cx, khungCss, type PropsMan } from '../_khung/KhungTroChoi';
import { buildEnImageIndex, isImageUrl } from '../../components/edu/utils/vocabImages';
import { speakEnglish, speakEnglishSlow } from '../../components/edu/utils/speech';
import {
  SO_EN, TEN10, TEN11, TEN12, TEN13, TEN16, TEN9, hoa,
  type Cham15, type CauChu, type CauCuaHang, type CauGau, type CauHo, type CauKe, type CauKhay, type CauNha,
  type CauSoThu, type Do14, type Do16, type Mon13, type Vat10, type Vat12, type Vat9,
} from './data';
import {
  Bong2, BongDa, BeChay, ButChi, ButMuc, QuyenSach, Ca, Chim, Chuot, ConQuay, CuaSo, Defs, DongHo, Ech, GauBong, GioChanh, Ho, INK, KhoaO,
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
function TheSo({ chon, dung, goiY, khoa, onDung, onSai, hienSo = 1 }: { chon: number[]; dung: number; goiY: number; khoa: boolean; onDung: () => void; onSai: () => void; hienSo?: number }) {
  const [bo, setBo] = useState<number[]>([]);
  return (
    <div className={cx(s.cotChon, chon.length === 4 && s.cotChon4)}>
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
          {goiY >= hienSo && <small>{n}</small>}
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
  const cot = cau.ke.length / 2;
  const w = cot === 5 ? 64 : 56;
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
            const x = cot === 5 ? 44 + (i % 5) * 68 : 36 + (i % cot) * 57.6;
            const y = i < cot ? 112 : 236;
            const so = dem.indexOf(i);
            const Ve = VE9[v];
            return (
              <g key={i} className={s.chamDuoc} onClick={() => cham(i, v)}>
                <rect x={x - w / 2} y={y - 86} width={w} height="86" fill="transparent" />
                {so >= 0 && <rect x={x - w / 2 + 2} y={y - 76} width={w - 4} height="74" rx="14" fill="#fff3b0" />}
                <g transform={`translate(${x} ${y}) scale(${cot === 5 ? 1.12 : 0.9})`}>
                  <Ve />
                </g>
                {so >= 0 && (
                  <g pointerEvents="none">
                    <circle cx={x + w / 2 - 10} cy={y - 76} r="13" fill="#ff5c92" stroke="#fff" strokeWidth="2.5" />
                    <text x={x + w / 2 - 10} y={y - 75} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize="15" fontWeight="900">{so + 1}</text>
                  </g>
                )}
                {goiY >= 3 && v === cau.hoi && so < 0 && <Vong x={x} y={y - 38} rx={w / 2} ry={40} loai="chi" />}
              </g>
            );
          })}
        </svg>
        <TheSo chon={cau.chon} dung={cau.dung} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} hienSo={cau.bac === 3 ? 2 : 1} />
      </div>
    </div>
  );
}

/* ─────────── 2. Unit 10 — There's a monkey ─────────── */

/** Đồ Unit 9 vẽ đáy ở y = 0 → dời lên cho vào giữa thẻ. */
const giua = (Ve: () => ReactNode) => function DoGiua() {
  return <g transform="translate(0 34) scale(1.1)"><Ve /></g>;
};
const VE10: Record<Vat10, () => ReactNode> = {
  monkey: Khi, mouse: Chuot, mango: Xoai, mother: Me, horse: Ngua,
  clock: giua(DongHo), lock: giua(KhoaO), mop: giua(LauNha), pot: giua(NoiNau),
};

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
      <div className={cx(s.hangThe, cau.the.length === 4 && s.hangThe4, cau.the.length === 2 && s.hangThe2)}>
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

/** Từ ôn Unit 9–10 (bậc Khó): tranh đặt giữa cảnh trời – đồi. */
const VE11: Partial<Record<CauChu['tu'], ReactNode>> = {
  clock: <g transform="translate(180 168) scale(2)"><DongHo /></g>,
  lock: <g transform="translate(180 164) scale(2.2)"><KhoaO /></g>,
  mop: <g transform="translate(180 170) scale(1.8)"><LauNha /></g>,
  pot: <g transform="translate(180 166) scale(2)"><NoiNau /></g>,
  monkey: <g transform="translate(180 100) scale(1.55)"><Khi /></g>,
  mouse: <g transform="translate(180 104) scale(1.7)"><Chuot /></g>,
  mango: <g transform="translate(180 100) scale(1.5)"><Xoai /></g>,
  horse: <g transform="translate(176 98) scale(1.6)"><Ngua /></g>,
  mother: <g transform="translate(180 98) scale(1.55)"><Me /></g>,
};

function CanhXe({ tu }: { tu: CauChu['tu'] }) {
  const ve = VE11[tu];
  if (ve) {
    return (
      <svg viewBox="0 0 360 200" className={cx(s.canh, s.canhHep)} role="img" aria-label={TEN11[tu].vi} onClick={() => speakEnglish(tu)}>
        <Defs />
        <rect width="360" height="200" fill="url(#e2sky)" />
        <path d="M0 150 Q90 126 180 144 T360 138 V200 H0Z" fill="url(#e2h2)" />
        <path d="M0 166 Q110 146 220 162 T360 158 V200 H0Z" fill="url(#e2h1)" />
        <g transform="translate(316 38)"><MatTroi r={12} /></g>
        {ve}
      </svg>
    );
  }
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
      <div className={cx(k.hangNgang, cau.chon.length === 4 && s.hangChu4)}>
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
  // chiMot (bậc Khó): chỉ thứ Hổ nói mới đúng; không có thì mọi thứ chữ L đều đúng.
  const laDung = (v: Vat12) => (cau.chiMot ? TEN12[v].en === cau.chiMot : TEN12[v].L);
  const canTim = cau.co.filter(laDung);
  const cham = (v: Vat12) => {
    if (khoa || xong.current) return;
    const t = TEN12[v];
    if (laDung(v)) {
      speakEnglish(t.cau ?? t.en);
      if (tim.includes(v)) return;
      const moi = [...tim, v];
      setTim(moi);
      if (moi.length === canTim.length) {
        xong.current = true;
        window.setTimeout(onDung, 1100);
      }
    } else {
      speakEnglish(t.en);
      if (!sai.includes(v)) setSai((x) => [...x, v]);
      onSai();
    }
  };
  const vatKhac = cau.co.filter((v): v is Exclude<Vat12, 'lake'> => v !== 'lake');
  return (
    <div className={k.manCot}>
      {cau.chiMot ? (
        <HangDe loi={<>Nghe câu, chạm <b>đúng thứ đó</b>{canTim.length > 1 ? ` (${tim.length}/${canTim.length})` : ''}.</>} en={cau.en} />
      ) : (
        <HangDe loi={<>Tìm chữ <b>L</b>: đã thấy {tim.length}/{canTim.length}</>}>
          <span className={s.oChuL}>Ll</span>
        </HangDe>
      )}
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
        {sai.includes('lake') && <Nhan x={320} y={246} chu="lake" mau="#9d94ad" />}
        {goiY >= 3 && laDung('lake') && !tim.includes('lake') && <Vong x={200} y={216} rx={186} ry={42} loai="chi" />}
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
              {goiY >= 3 && laDung(v) && !daTim && <Vong x={o.x} y={o.y + (o.vong.dy ?? 0)} rx={o.vong.rx} ry={o.vong.ry} loai="chi" />}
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
  const [tim, setTim] = useState<Mon13[]>([]);
  const [rung, setRung] = useState<Mon13 | null>(null);
  const xong = useRef(false);
  const chon = (m: Mon13) => {
    if (khoa || xong.current || bo.includes(m) || tim.includes(m)) return;
    if (cau.dung.includes(m)) {
      const moi = [...tim, m];
      setTim(moi);
      if (moi.length === cau.dung.length) {
        xong.current = true;
        if (cau.dung.length > 1) window.setTimeout(onDung, 500);
        else onDung();
      } else speakEnglish(m);
    } else {
      setBo((b) => [...b, m]);
      setRung(m);
      window.setTimeout(() => setRung(null), 500);
      onSai();
    }
  };
  const hai = cau.dung.length > 1;
  return (
    <div className={k.manCot}>
      <HangDe loi={hai ? <>Nghe câu, chạm đủ <b>hai món</b> ({tim.length}/2).</> : 'Nghe câu, chạm đúng món trên khay.'} en={cau.en} />
      <div className={cx(s.khay, cau.khay.length === 5 && s.khay5, cau.khay.length === 3 && s.khay3)}>
        {cau.khay.map((m) => {
          const daTim = tim.includes(m) || (khoa && cau.dung.includes(m));
          return (
            <button
              key={m}
              type="button"
              disabled={khoa || bo.includes(m)}
              className={cx(s.mon, bo.includes(m) && k.mo, rung === m && k.rung, goiY >= 3 && cau.dung.includes(m) && !daTim && k.chiRa, daTim && k.dung)}
              onClick={() => chon(m)}
              aria-label={TEN13[m].vi}
            >
              <MonAn mon={m} />
              <span className={cx(s.nhanThe, !(bo.includes(m) || daTim) && s.nhanAn)}>{m}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── 6. Unit 14 — I can see a turtle ─────────── */

/** Đồ chơi đứng trên kệ (đáy ở y = 0), đã phóng to sẵn. Xe, khỉ, chuột (ôn Unit 10–11) vẽ tâm ở giữa nên dời lên. */
const VE14: Record<Do14, ReactNode> = {
  'teddy bear': <g transform="scale(1.55)"><GauBong /></g>,
  top: <g transform="scale(1.55)"><ConQuay /></g>,
  tiger: <g transform="scale(1.55)"><Ho /></g>,
  turtle: <g transform="scale(1.55)"><Rua /></g>,
  ball: <g transform="scale(1.55) translate(0 -17)"><Bong2 r={17} /></g>,
  car: <g transform="scale(1.55)"><OTo /></g>,
  bus: <g transform="translate(0 -32) scale(.62)"><XeBuyt /></g>,
  truck: <g transform="translate(0 -32) scale(.62)"><XeTai /></g>,
  monkey: <g transform="translate(0 -44) scale(1.1)"><Khi /></g>,
  mouse: <g transform="translate(0 -40) scale(1.25)"><Chuot /></g>,
};

export function ManCuaHang({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauCuaHang>) {
  const [bo, setBo] = useState<Do14[]>([]);
  const [lac, setLac] = useState<{ d: Do14; lan: number } | null>(null);
  const motHang = cau.ke.length <= 3;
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
      <svg viewBox={`0 0 400 ${motHang ? 152 : 296}`} className={cx(s.canh, motHang && s.canhHep)} role="img" aria-label="Cửa hàng đồ chơi">
        <Defs />
        <rect width="400" height={motHang ? 152 : 296} fill="url(#e2skytinh)" />
        <path d="M0 0 h400 v26 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0 q-25 16 -50 0z" fill="url(#e2tpink)" />
        {(motHang ? [134] : [134, 278]).map((y) => (
          <g key={y}>
            <rect x="8" y={y + 3} width="384" height="12" rx="4" fill="rgba(60,20,80,.18)" />
            <rect x="8" y={y} width="384" height="12" rx="4" fill="url(#e2wood)" />
          </g>
        ))}
        {cau.ke.map((d, i) => {
          const x = 72 + (i % 3) * 128;
          const y = i < 3 ? 134 : 278;
          const daCham = bo.includes(d) || (khoa && d === cau.dung);
          return (
            <g key={d}>
              <g className={cx(s.chamDuoc, bo.includes(d) && s.moSvg)} onClick={() => chon(d)}>
                <rect x={x - 56} y={y - 96} width="112" height="96" fill="transparent" />
                <g transform={`translate(${x} ${y})`}>
                  <g key={lac?.d === d ? lac.lan : 0} className={cx(lac?.d === d && s.lac)}>
                    {VE14[d]}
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

type Vung = Cham15 | 'body';
const NHAN15: Record<Cham15, { x: number; y: number }> = {
  hair: { x: 232, y: 24 },
  head: { x: 58, y: 100 },
  face: { x: 150, y: 176 },
  hand: { x: 68, y: 298 },
  foot: { x: 150, y: 372 },
  football: { x: 252, y: 310 },
};
const VONG15: Record<Cham15, { x: number; y: number; rx: number; ry: number }[]> = {
  ...VONG_GAU,
  football: [{ x: 266, y: 352, rx: 30, ry: 30 }],
};

export function ManGau({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauGau>) {
  const [tim, setTim] = useState<Cham15[]>([]);
  const [sai, setSai] = useState<Cham15 | null>(null);
  const xong = useRef(false);
  const bam = (v: Vung) => {
    if (khoa || xong.current) return;
    if (v === 'body') {
      nhac('Đây là bụng của bạn gấu. Con nghe lại câu nhé.');
      return;
    }
    // Hỏi "head" mà bé chạm mặt / tóc cũng đúng (đều ở trên đầu). Câu có head không bao giờ đi cùng face / hair.
    const trung: Cham15 | undefined = cau.dung.includes(v) ? v : (v === 'face' || v === 'hair') && cau.dung.includes('head') ? 'head' : undefined;
    if (!trung) {
      setSai(v);
      speakEnglish(v);
      onSai();
      return;
    }
    setSai(null);
    if (tim.includes(trung)) return;
    const moi = [...tim, trung];
    setTim(moi);
    if (moi.length === cau.dung.length) {
      xong.current = true;
      if (cau.dung.length > 1) window.setTimeout(onDung, 500);
      else onDung();
    } else speakEnglish(trung);
  };
  const vung = (v: Vung, node: ReactNode) => (
    <g className={s.chamDuoc} onClick={() => bam(v)}>{node}</g>
  );
  const nhieu = cau.dung.length > 1;
  return (
    <div className={k.manCot}>
      <HangDe
        loi={nhieu ? <>Nghe lệnh, chạm đủ <b>{cau.dung.length} chỗ</b> ({tim.length}/{cau.dung.length}).</> : 'Nghe lệnh, chạm đúng chỗ trên người bạn gấu.'}
        en={cau.en}
      />
      <svg viewBox="-10 0 320 392" className={cx(s.canh, s.canhGau)} role="img" aria-label="Bạn gấu">
        <Defs />
        <rect x="-10" width="320" height="392" rx="18" fill="url(#e2skydo)" />
        <path d="M-10 300 Q80 280 150 296 T310 290 V392 H-10Z" fill="url(#e2h2)" />
        <path d="M-10 330 Q100 314 190 328 T310 324 V392 H-10Z" fill="url(#e2h1)" />
        <ellipse cx="150" cy="362" rx="100" ry="12" fill="rgba(70,30,90,.16)" />
        {vung('football', (
          <g>
            <circle cx="266" cy="352" r="32" fill="transparent" />
            <g transform="translate(266 352)"><BongDa r={22} /></g>
          </g>
        ))}
        {vung('foot', VUNG_GAU.foot)}
        {vung('body', VUNG_GAU.body)}
        {vung('hand', VUNG_GAU.hand)}
        {vung('head', VUNG_GAU.head)}
        {vung('hair', VUNG_GAU.hair)}
        {vung('face', VUNG_GAU.face)}
        {goiY >= 3 && !khoa && cau.dung.filter((c) => !tim.includes(c)).flatMap((c) => VONG15[c].map((o, i) => <Vong key={`${c}${i}`} x={o.x} y={o.y} rx={o.rx} ry={o.ry} loai="chi" />))}
        {tim.flatMap((c) => VONG15[c].map((o, i) => <Vong key={`t${c}${i}`} x={o.x} y={o.y} rx={o.rx} ry={o.ry} loai="dung" />))}
        {tim.map((c) => <Nhan key={`n${c}`} x={NHAN15[c].x} y={NHAN15[c].y} chu={c} />)}
        {sai && !tim.includes(sai) && <Nhan key={`s${sai}`} x={NHAN15[sai].x} y={NHAN15[sai].y} chu={sai} mau="#9d94ad" />}
      </svg>
    </div>
  );
}

/* ─────────── 8. Unit 16 — How many windows? ─────────── */

/** Ảnh kho từ vựng cho đồ trên bàn học (Unit 16) — khoá đúng từng từ, không tra mờ. */
const KHOA16: Record<Do16, string> = {
  pen: 'do-dung-hoc-tap:pen',
  pencil: 'do-dung-hoc-tap:pencil',
  book: 'do-dung-hoc-tap:book',
  clock: 'do-trong-nha:clock',
};
const VE16: Record<Do16, ReactNode> = {
  pen: <ButMuc />,
  pencil: <ButChi />,
  book: <QuyenSach />,
  clock: <g transform="translate(0 30) scale(1.1)"><DongHo /></g>,
};

function BanHoc({ cau, goiY, khoa, anh, nhac }: { cau: CauNha; goiY: number; khoa: boolean; anh: Record<string, string>; nhac: (t: string) => void }) {
  const [dem, setDem] = useState<number[]>([]);
  const luoi = cau.luoi ?? [];
  const canDem = luoi.map((d, i) => (d === cau.vat ? i : -1)).filter((i) => i >= 0);
  const chuaDem = canDem.filter((i) => !dem.includes(i));
  const cham = (i: number, d: Do16) => {
    if (khoa) return;
    if (d !== cau.vat) {
      nhac(`Đây là ${TEN16[d].vi}: ${d}. Con chỉ đếm ${TEN16[cau.vat].vi} thôi nhé.`);
      return;
    }
    if (dem.includes(i)) return;
    const moi = [...dem, i];
    setDem(moi);
    speakEnglish(SO_EN[moi.length]);
  };
  return (
    <div className={cx(s.banHoc, luoi.length > 10 && s.banHoc5)} role="group" aria-label="Bàn học">
      {luoi.map((d, i) => {
        const url = anh[KHOA16[d]];
        const so = dem.indexOf(i);
        const chi = goiY >= 3 && so < 0 && d === cau.vat;
        return (
          <button key={i} type="button" className={cx(s.oDo, so >= 0 && s.oDoDem, chi && k.chiRa)} onClick={() => cham(i, d)} aria-label={TEN16[d].vi}>
            {url && isImageUrl(url) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={url} alt="" draggable={false} />
            ) : (
              <svg viewBox="-44 -46 88 92" aria-hidden>
                <Defs />
                {VE16[d]}
              </svg>
            )}
            {so >= 0 && <span className={s.soDem}>{so + 1}</span>}
            {chi && <span className={s.soMo}>{dem.length + chuaDem.indexOf(i) + 1}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function ManNha({ cau, goiY, khoa, onDung, onSai, anh, nhac }: PropsMan<CauNha>) {
  if (cau.vat !== 'window') {
    return (
      <div className={k.manCot}>
        <HangDe loi={<>Chạm từng <b>{TEN16[cau.vat].vi}</b> để đếm, rồi chọn số.</>} en={cau.en} />
        <div className={s.vungChoi}>
          <BanHoc cau={cau} goiY={goiY} khoa={khoa} anh={anh} nhac={nhac} />
          <TheSo chon={cau.chon} dung={cau.so} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} hienSo={cau.bac === 3 ? 2 : 1} />
        </div>
      </div>
    );
  }
  return <NhaCuaSo cau={cau} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} />;
}

function NhaCuaSo({ cau, goiY, khoa, onDung, onSai }: { cau: CauNha; goiY: number; khoa: boolean; onDung: () => void; onSai: () => void }) {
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
        <TheSo chon={cau.chon} dung={cau.so} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} hienSo={cau.bac === 3 ? 2 : 1} />
      </div>
    </div>
  );
}
