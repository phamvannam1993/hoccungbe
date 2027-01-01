'use client';

// Năm màn của Chủ đề 6 (Bài 25–28). Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BanPhim, cx, khungCss as k, type PropsMan } from '../_khung/KhungTroChoi';
import { speakText } from '../../components/edu/utils/speech';
import { tenDoVat, type CauButChi, type CauDoan, type CauKepGiay, type CauRuyBang, type CauThuoc, type KieuSai } from './data';
import {
  BanNho, ButChi, Cay, Chu, ConSau, Defs, DoVatDo, GangTay, KepGiay, Keo, Ngoac, Phong, RuyBang, Thuoc, Y_MAT,
} from './Tranh';
import s from './MeasureLengthGame.module.css';

/** Khung cảnh SVG dùng chung. */
function Canh({ w = 360, h, children, nho = false }: { w?: number; h: number; children: ReactNode; nho?: boolean }) {
  return (
    <span className={cx(s.canh, nho && s.canhNho)} style={nho ? undefined : { maxWidth: Math.round(w * 1.9) }}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-hidden>
        <Defs />
        <rect x="0" y="0" width={w} height={h} fill="url(#dd-bg)" />
        {children}
      </svg>
    </span>
  );
}

/** Viền quanh vật: nhấp nháy cam khi Hổ chỉ (goiY ≥ 3), xanh khi đúng. */
function Vien({ x, y, w, h, kieu }: { x: number; y: number; w: number; h: number; kieu: 'chi' | 'dung' }) {
  return (
    <rect
      x={x} y={y} width={w} height={h} rx={12}
      fill={kieu === 'dung' ? 'rgba(34,197,94,.12)' : 'rgba(255,197,49,.18)'}
      stroke={kieu === 'dung' ? '#22c55e' : '#f59e0b'} strokeWidth={3.5}
      strokeDasharray={kieu === 'chi' ? '8 6' : undefined}
      className={kieu === 'chi' ? s.nhapNhay : undefined}
    />
  );
}

/** Hàng thẻ số to để chạm chọn. */
function TheSo({ so, dung, goiY, khoa, daChon, onChon, bo }: {
  so: number[]; dung: number; goiY: number; khoa: boolean; daChon: number | null; onChon: (x: number) => void; bo: number[];
}) {
  return (
    <div className={s.hangThe}>
      {so.map((x) => (
        <button
          key={x}
          type="button"
          disabled={khoa || bo.includes(x)}
          className={cx(s.the, bo.includes(x) && k.mo, goiY >= 3 && x === dung && !khoa && k.chiRa, daChon === x && k.dung)}
          onClick={() => onChon(x)}
        >
          {x}
        </button>
      ))}
    </div>
  );
}

/* ─────────── 1. Bút chì nào dài nhất ─────────── */

export function ManButChi({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauButChi>) {
  const [bo, setBo] = useState<number[]>([]);
  const chon = (i: number) => {
    if (khoa || bo.includes(i)) return;
    if (i === cau.dung) onDung();
    else {
      setBo((b) => [...b, i]);
      onSai();
    }
  };
  const vat = (i: number, hop: [number, number, number, number], ve: ReactNode) => (
    <g
      key={i}
      role="button"
      tabIndex={0}
      aria-label={`Vật thứ ${i + 1}`}
      className={cx(s.vat, bo.includes(i) && s.vatMo)}
      onClick={() => chon(i)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && chon(i)}
    >
      {khoa && i === cau.dung && <Vien x={hop[0]} y={hop[1]} w={hop[2]} h={hop[3]} kieu="dung" />}
      {!khoa && goiY >= 3 && i === cau.dung && <Vien x={hop[0]} y={hop[1]} w={hop[2]} h={hop[3]} kieu="chi" />}
      <rect x={hop[0]} y={hop[1]} width={hop[2]} height={hop[3]} fill="transparent" />
      {ve}
    </g>
  );

  if (cau.vat === 'but') {
    const h = cau.do.length * 58 + 16;
    return (
      <div className={k.manCot}>
        <Canh h={h}>
          <line x1="24" y1="6" x2="24" y2={h - 6} stroke="#6c6282" strokeWidth="1.8" strokeDasharray="5 5" />
          {cau.do.map((d, i) =>
            vat(i, [12, 8 + i * 58, 340, 50], <ButChi x={24} y={18 + i * 58} dai={d} mau={cau.mau[i]} h={30} />),
          )}
          {goiY >= 2 && !khoa && cau.do.map((d, i) => (
            <line key={`t${i}`} x1={24 + d} y1={6} x2={24 + d} y2={h - 6} stroke="#ff8a3d" strokeWidth="1.2" strokeDasharray="3 4" opacity=".7" />
          ))}
        </Canh>
        <p className={k.chuThich}>Các bút chì xếp thẳng đầu ở vạch đứt.</p>
      </div>
    );
  }

  const yDat = 186;
  const buoc = 360 / (cau.do.length + 1);
  return (
    <div className={k.manCot}>
      <Canh h={210}>
        <path d={`M0 ${yDat - 4} Q90 ${yDat - 14} 180 ${yDat - 4} T360 ${yDat - 6} V210 H0Z`} fill="url(#dd-h1)" />
        <circle cx="330" cy="28" r="15" fill="#ffd84d" />
        <circle cx="330" cy="28" r="22" fill="rgba(255,216,77,.25)" />
        {goiY >= 2 && !khoa && cau.do.map((d, i) => (
          <line key={`t${i}`} x1={0} y1={yDat - d} x2={360} y2={yDat - d} stroke="#ff8a3d" strokeWidth="1.2" strokeDasharray="4 4" opacity=".75" />
        ))}
        {cau.do.map((d, i) => {
          const x = buoc * (i + 1);
          return vat(i, [x - 46, yDat - d - 10, 92, d + 18], cau.vat === 'cay'
            ? <Cay x={x} yDat={yDat} cao={d} />
            : <BanNho x={x} yDat={yDat} cao={d} i={i + (cau.mau[0] === 'sun' ? 1 : 0)} />);
        })}
      </Canh>
      <p className={k.chuThich}>{cau.vat === 'cay' ? 'Các cây cùng mọc trên mặt đất.' : 'Hai bạn đứng trên cùng mặt đất.'}</p>
    </div>
  );
}

/* ─────────── 2. Đo bằng kẹp giấy ─────────── */

const U_KEP = 40;
const X0 = 30;

/** Vị trí các kẹp theo từng cách xếp (đúng / để hở / chồng lên / lệch đầu). */
function viTriKep(n: number, kieu: 'dung' | KieuSai): number[] {
  const dai = n * U_KEP;
  if (kieu === 'dung') return Array.from({ length: n }, (_, i) => X0 + i * U_KEP);
  if (kieu === 'ho') {
    const out: number[] = [];
    for (let x = X0; x + U_KEP <= X0 + dai + 2; x += U_KEP + 14) out.push(x);
    return out;
  }
  if (kieu === 'chong') {
    const out: number[] = [];
    for (let x = X0; x + U_KEP <= X0 + dai + 2; x += U_KEP - 14) out.push(x);
    return out;
  }
  return Array.from({ length: n }, (_, i) => X0 + 20 + i * U_KEP);
}

export function ManKepGiay(p: PropsMan<CauKepGiay>) {
  return p.cau.kieu === 'dem' ? <KepDem {...p} /> : <KepCachDo {...p} />;
}

function KepDem({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauKepGiay>) {
  const [da, setDa] = useState<number[]>([]);
  const [bo, setBo] = useState<number[]>([]);
  const [daChon, setDaChon] = useState<number | null>(null);
  const dai = cau.n * U_KEP;
  const cham = (i: number) => {
    if (khoa) return;
    if (!da.includes(i)) setDa((d) => [...d, i]);
    speakText(String(i + 1));
  };
  const chon = (x: number) => {
    if (khoa || bo.includes(x)) return;
    if (x === cau.n) { setDaChon(x); onDung(); } else { setBo((b) => [...b, x]); onSai(); }
  };
  const w = Math.max(250, X0 + dai + 36);
  return (
    <div className={k.manCot}>
      <Canh w={w} h={150}>
        <line x1={X0} y1="10" x2={X0} y2="132" stroke="#6c6282" strokeWidth="1.6" strokeDasharray="4 4" />
        {goiY >= 1 && <line x1={X0 + dai} y1="10" x2={X0 + dai} y2="132" stroke="#ff8a3d" strokeWidth="1.6" strokeDasharray="4 4" />}
        <ButChi x={X0} y={22} dai={dai} mau={cau.mau} h={32} />
        {Array.from({ length: cau.n }, (_, i) => (
          <g key={i} role="button" tabIndex={0} aria-label={`Kẹp giấy thứ ${i + 1}`} className={s.vat}
            onClick={() => cham(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && cham(i)}>
            <rect x={X0 + i * U_KEP} y={70} width={U_KEP} height={64} fill="transparent" />
            <KepGiay x={X0 + i * U_KEP} y={84} w={U_KEP} i={i} sang={da.includes(i)} />
            {(da.includes(i) || goiY >= 2 || khoa) && <Chu x={X0 + i * U_KEP + U_KEP / 2} y={118} size={17} fill="#0f8a66">{i + 1}</Chu>}
          </g>
        ))}
      </Canh>
      <p className={s.cauHoi}>Bút chì dài mấy kẹp giấy?</p>
      <TheSo so={cau.chon} dung={cau.n} goiY={goiY} khoa={khoa} daChon={daChon} onChon={chon} bo={bo} />
    </div>
  );
}

function KepCachDo({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauKepGiay>) {
  const [bo, setBo] = useState<number[]>([]);
  const dai = cau.n * U_KEP;
  const chon = (i: number) => {
    if (khoa || bo.includes(i)) return;
    if (cau.cach[i] === 'dung') onDung(); else { setBo((b) => [...b, i]); onSai(); }
  };
  return (
    <div className={k.manCot}>
      <div className={s.luoiCach}>
        {cau.cach.map((c, i) => {
          const vt = viTriKep(cau.n, c);
          return (
            <button
              key={i}
              type="button"
              disabled={khoa || bo.includes(i)}
              className={cx(s.theCach, bo.includes(i) && k.mo, goiY >= 3 && c === 'dung' && !khoa && k.chiRa, khoa && c === 'dung' && k.dung)}
              onClick={() => chon(i)}
            >
              <span className={s.nhanCach}>Cách {i + 1}</span>
              <Canh w={Math.max(250, X0 + dai + 56)} h={112} nho>
                <line x1={X0} y1="8" x2={X0} y2="104" stroke="#6c6282" strokeWidth="1.6" strokeDasharray="4 4" />
                <ButChi x={X0} y={18} dai={dai} mau={cau.mau} h={30} />
                {vt.map((x, j) => (
                  <g key={j} transform={c === 'chong' && j % 2 ? 'translate(0 7)' : undefined}>
                    <KepGiay x={x} y={70} w={U_KEP} i={j} />
                  </g>
                ))}
              </Canh>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── 3. Thước đo con sâu ─────────── */

const U_CM = 25;

export function ManThuoc({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauThuoc>) {
  const [o, setO] = useState('');
  const xDuoi = X0 + cau.n * U_CM;
  const soVach = Math.min(12, Math.max(8, cau.n + 2));
  const w = X0 + soVach * U_CM + 30;
  const xong = () => {
    if (khoa) return;
    if (!o) { nhac('Con bấm số để điền vào ô trống nhé.'); return; }
    if (o === String(cau.n)) onDung(); else { setO(''); onSai(); }
  };
  return (
    <div className={k.manCot}>
      <Canh w={w} h={150}>
        <line x1={X0} y1="22" x2={X0} y2="80" stroke="#6c6282" strokeWidth="1.6" strokeDasharray="4 4" />
        <line x1={xDuoi} y1="22" x2={xDuoi} y2="80" stroke={goiY >= 3 || khoa ? '#ff8a3d' : '#6c6282'} strokeWidth={goiY >= 3 || khoa ? 3 : 1.6} strokeDasharray="4 4" />
        <ConSau x={X0} y={50} dai={cau.n * U_CM} mau={cau.mau} />
        <Thuoc x0={X0} y={80} u={U_CM} soVach={soVach} sang={goiY >= 3 || khoa ? cau.n : goiY >= 1 ? 0 : -1} />
        {goiY >= 2 && !khoa && Array.from({ length: cau.n }, (_, i) => (
          <path key={i} d={`M${X0 + i * U_CM + 3} 78 q${U_CM / 2 - 3} -9 ${U_CM - 6} 0`} stroke="#ff5c92" strokeWidth="1.8" fill="none" />
        ))}
      </Canh>
      <div className={s.phepDien}>
        Con sâu dài
        <span className={cx(k.oSo, k.oDang)}>{o || (goiY >= 3 ? <i>{cau.n}</i> : '')}</span>
        cm
      </div>
      <BanPhim onSo={(d) => !khoa && setO((x) => (x.length < 2 ? (x === '0' ? d : x + d) : x))} onXoa={() => setO((x) => x.slice(0, -1))} khoa={khoa} />
      <button type="button" className={cx(k.nutTo, k.nutXanh)} disabled={khoa} onClick={xong}>Xong</button>
    </div>
  );
}

/* ─────────── 4. Đoán rồi đo ─────────── */

const U_TAY = 44;
const SO_DOAN = [2, 3, 4, 5, 6, 7, 8];

export function ManDoan({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauDoan>) {
  const [doan, setDoan] = useState<number | null>(null);
  const [hien, setHien] = useState(-1); // -1: chưa đo; 0..n: số tay đã đặt
  const [cham, setCham] = useState<number[]>([]);
  const [bo, setBo] = useState<number[]>([]);
  const [daChon, setDaChon] = useState<number | null>(null);
  const hen = useRef<number | undefined>(undefined);
  const x0 = Math.round((360 - cau.n * U_TAY) / 2);
  const ten = tenDoVat(cau.vat);
  const daDoXong = hien >= cau.n;

  useEffect(() => () => window.clearInterval(hen.current), []);

  const chonDoan = (x: number) => {
    if (khoa || hien >= 0) return;
    setDoan(x);
    nhac(`Con đoán ${x} gang tay. Giờ bấm Đo để xem nhé!`);
  };
  const doDi = () => {
    if (khoa || hien >= 0) return;
    if (doan === null) { nhac('Con đoán trước đã: chạm vào một số nhé.'); return; }
    setHien(0);
    let dem = 0;
    hen.current = window.setInterval(() => {
      dem += 1;
      setHien(dem);
      speakText(String(dem));
      if (dem >= cau.n) {
        window.clearInterval(hen.current);
        const lech = Math.abs(doan - cau.n);
        window.setTimeout(() => nhac(
          lech === 0 ? 'Con đoán đúng luôn, giỏi quá! Giờ chọn số gang tay đo được nhé.'
            : lech === 1 ? 'Con đoán rất gần rồi! Giờ chọn số gang tay đo được nhé.'
              : 'Đo rồi mới biết chính xác. Con đếm bàn tay rồi chọn số nhé.',
        ), 500);
      }
    }, 650);
  };
  const chamTay = (i: number) => {
    if (khoa) return;
    if (!cham.includes(i)) setCham((c) => [...c, i]);
    speakText(String(i + 1));
  };
  const chon = (x: number) => {
    if (khoa || bo.includes(x)) return;
    if (x === cau.n) { setDaChon(x); onDung(); } else { setBo((b) => [...b, x]); onSai(); }
  };

  const yTay = cau.vat === 'bang' ? 46 : Y_MAT[cau.vat] - 33;
  return (
    <div className={k.manCot}>
      <Canh h={210}>
        <Phong w={360} h={210} san={150} cuaSo={cau.vat !== 'bang'} />
        <DoVatDo vat={cau.vat} x={x0} dai={cau.n * U_TAY} />
        {Array.from({ length: Math.max(0, Math.min(hien, cau.n)) }, (_, i) => (
          <g key={i} role="button" tabIndex={0} aria-label={`Gang tay thứ ${i + 1}`} className={cx(s.vat, s.hienTay)}
            onClick={() => chamTay(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && chamTay(i)}>
            <rect x={x0 + i * U_TAY} y={yTay - 6} width={U_TAY} height={48} fill="transparent" />
            <GangTay x={x0 + i * U_TAY} y={yTay} w={U_TAY} sang={cham.includes(i)}
              so={cham.includes(i) || goiY >= 2 || khoa ? i + 1 : undefined} />
          </g>
        ))}
        {doan !== null && (
          <g>
            <rect x="132" y="3" width="96" height="25" rx="12.5" fill="#fff" stroke="#9157d6" strokeWidth="2" />
            <Chu x={180} y={15.5} size={15} fill="#6d2fc4">Đoán: {doan}</Chu>
          </g>
        )}
      </Canh>

      {hien < 0 ? (
        <>
          <p className={s.cauHoi}>Con đoán {ten} dài mấy gang tay?</p>
          <div className={s.hangThe}>
            {SO_DOAN.map((x) => (
              <button key={x} type="button" className={cx(s.the, s.theNho, doan === x && s.theChon)} disabled={khoa} onClick={() => chonDoan(x)}>{x}</button>
            ))}
          </div>
          <button type="button" className={cx(k.nutTo, k.nutXanh, doan === null && k.nutMo, s.nutDo)} disabled={khoa} onClick={doDi}>Đo</button>
        </>
      ) : daDoXong ? (
        <>
          <p className={s.cauHoi}>Đo được {ten} dài mấy gang tay?</p>
          <div className={s.hangThe}>
            {SO_DOAN.map((x) => (
              <button
                key={x}
                type="button"
                disabled={khoa || bo.includes(x)}
                className={cx(s.the, s.theNho, bo.includes(x) && k.mo, goiY >= 3 && x === cau.n && !khoa && k.chiRa, daChon === x && k.dung)}
                onClick={() => chon(x)}
              >
                {x}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className={s.cauHoi}>Đang đặt bàn tay nối tiếp nhau…</p>
      )}
    </div>
  );
}

/* ─────────── 5. Nối ruy băng ─────────── */

export function ManRuyBang({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauRuyBang>) {
  const [dau, setDau] = useState<'+' | '−' | null>(null);
  const [o, setO] = useState('');
  const dauDung = cau.kieu === 'noi' ? '+' : '−';
  const tong = cau.kieu === 'noi' ? cau.a + cau.b : cau.a;
  const ti = 300 / tong;
  const wa = Math.max(24, cau.a * ti);
  const wb = Math.max(24, cau.b * ti);

  const xong = () => {
    if (khoa) return;
    if (!dau) { nhac('Con chọn dấu cộng hay dấu trừ trước nhé.'); return; }
    if (!o) { nhac('Con bấm số để viết kết quả nhé.'); return; }
    if (dau !== dauDung) { setDau(null); onSai(); return; }
    if (o !== String(cau.kq)) { setO(''); onSai(); return; }
    onDung();
  };

  let tranh: ReactNode;
  if (cau.kieu === 'noi') {
    const xb = X0 + wa;
    tranh = (
      <>
        <Ngoac x1={X0} x2={xb} y={44} chu={`${cau.a} cm`} duoi={false} mau="#d61f63" />
        <Ngoac x1={xb} x2={xb + wb} y={44} chu={`${cau.b} cm`} duoi={false} mau="#6d2fc4" />
        <RuyBang x={X0} y={56} dai={wa} mau="pink" />
        <RuyBang x={xb} y={56} dai={wb} mau="pur" />
        <Ngoac x1={X0} x2={xb + wb} y={102} chu={khoa ? `${cau.kq} cm` : '? cm'} mau="#0f8a66" />
      </>
    );
  } else {
    const wCon = Math.max(24, (cau.a - cau.b) * ti);
    const xCat = X0 + wCon;
    const wCat = Math.max(24, wa - wCon);
    tranh = (
      <>
        <Ngoac x1={X0} x2={xCat + wCat} y={34} chu={`${cau.a} cm`} duoi={false} mau="#d61f63" />
        <RuyBang x={X0} y={56} dai={wCon} mau="pink" />
        <RuyBang x={xCat} y={56} dai={wCat} mau="pink" mo />
        <Keo x={xCat} y={72} />
        <Ngoac x1={X0} x2={xCat} y={102} chu={khoa ? `${cau.kq} cm` : '? cm'} mau="#0f8a66" />
        <Ngoac x1={xCat} x2={xCat + wCat} y={102} chu={`cắt ${cau.b} cm`} mau="#6c6282" />
      </>
    );
  }

  return (
    <div className={k.manCot}>
      <Canh h={136}>{tranh}</Canh>
      <div className={s.phepDien}>
        <span className={k.oSo}>{cau.a}</span>
        <span className={cx(k.oSo, !dau && k.oDang)}>{dau || (goiY >= 3 ? <i>{dauDung}</i> : '')}</span>
        <span className={k.oSo}>{cau.b}</span>
        =
        <span className={cx(k.oSo, k.oRong, !!dau && k.oDang)}>{o || (goiY >= 3 ? <i>{cau.kq}</i> : '')}</span>
        cm
      </div>
      <div className={k.hangNgang}>
        {(['+', '−'] as const).map((d) => (
          <button
            key={d}
            type="button"
            disabled={khoa}
            className={cx(s.the, s.theDau, dau === d && s.theChon, goiY >= 3 && d === dauDung && !dau && k.chiRa)}
            onClick={() => setDau(d)}
            aria-label={d === '+' ? 'dấu cộng' : 'dấu trừ'}
          >
            {d}
          </button>
        ))}
      </div>
      <BanPhim onSo={(d) => !khoa && setO((x) => (x.length < 2 ? (x === '0' ? d : x + d) : x))} onXoa={() => setO((x) => x.slice(0, -1))} khoa={khoa} />
      <button type="button" className={cx(k.nutTo, k.nutXanh)} disabled={khoa} onClick={xong}>Xong</button>
    </div>
  );
}
