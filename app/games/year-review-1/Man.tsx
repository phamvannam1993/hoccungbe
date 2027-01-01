'use client';

// Năm màn của "Ôn tập cuối năm lớp 1". Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useEffect, useRef, useState } from 'react';
import { BanPhim, cx, type PropsMan } from '../_khung/KhungTroChoi';
import { speakText } from '../../components/edu/utils/speech';
import { HINH_CUA, TEN_HINH, TRAM, type CauChoQua, type CauDao, type CauLeoThap, type CauSanHinh, type CauXeBuyt, type Hinh } from './data';
import {
  Ban, BienBen, Defs, DongHo, DongQua, G, HO, HinhPhang, INK, MAU_BAN, Ruong, Thuoc, Tho, VE_DO_VAT, XeBuyt, duongSao,
} from './Tranh';
import s from './YearReview1Game.module.css';

/** Nút chọn đáp án dạng viên thuốc (như bản vẽ). */
function NutChon({ nhan, bo, chi, dung, khoa, onClick, nho }: { nhan: React.ReactNode; bo: boolean; chi: boolean; dung: boolean; khoa: boolean; onClick: () => void; nho?: boolean }) {
  return (
    <button
      type="button"
      disabled={khoa || bo}
      className={cx(s.vien, nho && s.vienNho, bo && s.mo, chi && s.chiRa, dung && s.vienDung)}
      onClick={onClick}
    >
      {nhan}
    </button>
  );
}

/** Chọn một trong các đáp án; sai thì mờ nút đó đi. */
function useChon<T>(dungLa: T, onDung: () => void, onSai: () => void, khoa: boolean) {
  const [bo, setBo] = useState<T[]>([]);
  const [da, setDa] = useState<T | null>(null);
  const chon = (x: T) => {
    if (khoa || bo.includes(x) || da !== null) return;
    if (x === dungLa) {
      setDa(x);
      onDung();
    } else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };
  return { bo, da, chon };
}

/* ─────────── 1. Leo tháp 10 tầng ─────────── */

const MAU_TANG_HEX = ['#ff5c92', '#9157d6', '#2f93ea', '#ffc531', '#1fb487', '#ff8a3d'];

export function ManLeoThap({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauLeoThap>) {
  const [truot, setTruot] = useState(false);
  // Bậc Khó có câu che số thứ hai (a ± ? = kq): đáp án là b.
  const dapAn = cau.an ? cau.b : cau.kq;
  const { bo, da, chon } = useChon(dapAn, onDung, () => {
    setTruot(true);
    window.setTimeout(() => setTruot(false), 500);
    onSai();
  }, khoa);
  const leo = da !== null;
  const oTraLoi = <span className={cx(s.oTraLoi, leo && s.oTraLoiXong)}>{leo ? dapAn : goiY >= 3 ? <i>{dapAn}</i> : '?'}</span>;
  const tangHo = cau.tang + (leo ? 1 : 0);
  const xong = leo && cau.tang === cau.soTang - 1;

  return (
    <div className={s.leoThap}>
      <svg className={s.nenThap} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden>
        <Defs />
        <ellipse cx="330" cy="26" rx="30" ry="11" fill="#fff" />
        <ellipse cx="316" cy="18" rx="14" ry="11" fill="#fff" />
        <ellipse cx="60" cy="40" rx="24" ry="9" fill="#fff" opacity=".9" />
        <path d="M0 86 Q80 64 180 82 T400 76 V120 H0Z" fill="#c8efaa" />
        <path d="M0 100 Q110 84 230 98 T400 94 V120 H0Z" fill={G('h1')} />
      </svg>
      <div className={s.cotThap} style={{ ['--so' as string]: cau.soTang }}>
        <div className={s.dinhThap}>
          <svg viewBox="0 0 60 60" className={cx(s.co, xong && s.coCam)} aria-hidden>
            <line x1="14" y1="4" x2="14" y2="58" stroke="#8a5a2e" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 6 q14 6 30 0 v20 q-16 6 -30 0z" fill="#ffc531" stroke="#e0a000" strokeWidth="1.5" />
            <path d={duongSao(30, 16, 6)} fill="#ff5c92" />
          </svg>
        </div>
        <div className={s.thap}>
          {Array.from({ length: cau.soTang }, (_, k) => cau.soTang - 1 - k).map((i) => (
            <div
              key={i}
              className={cx(s.tang, i < tangHo && s.tangQua, i === cau.tang && !leo && s.tangDang)}
              style={{ ['--mau' as string]: MAU_TANG_HEX[i % MAU_TANG_HEX.length] }}
            >
              <span>{i + 1}</span>
            </div>
          ))}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HO}
          alt="Hổ con đang leo tháp"
          className={cx(s.hoLeo, truot && s.rung, xong && s.hoDinh)}
          style={{ bottom: `calc(${tangHo} * var(--cao))` }}
          draggable={false}
        />
      </div>
      <div className={s.hoiThap}>
        <p className={s.nhanTang}>Tầng {cau.tang + 1} / {cau.soTang}</p>
        <div className={s.bangPhep}>
          {cau.a} {cau.dau} {cau.an ? oTraLoi : cau.b} = {cau.an ? cau.kq : oTraLoi}
        </div>
        <div className={cx(s.hangVien, cau.chon.length > 3 && s.hangVien4)}>
          {cau.chon.map((x) => (
            <NutChon key={x} nhan={x} bo={bo.includes(x)} chi={goiY >= 3 && x === dapAn} dung={da === x} khoa={khoa} onClick={() => chon(x)} />
          ))}
        </div>
        {xong && <p className={cx(s.loiDinh, s.hienRa)}>Lên tới đỉnh rồi! Cắm cờ!</p>}
      </div>
    </div>
  );
}

/* ─────────── 2. Chợ quả của Hổ con ─────────── */

export function ManChoQua({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauChoQua>) {
  const [buoc, setBuoc] = useState<0 | 1 | 2>(0);
  const [bo, setBo] = useState<string[]>([]);
  const [so, setSo] = useState('');
  const can = String(cau.kq);
  const cong = cau.kieu === 'them' || cau.kieu === 'gop';
  const quaKq = cau.kieu === 'tach' && cau.qua2 ? cau.qua2 : cau.qua;

  const chonPhep = (p: string) => {
    if (khoa || buoc !== 0 || bo.includes(p)) return;
    if (p === cau.dung) {
      setBuoc(1);
      nhac(`Đúng rồi, ${cong ? 'tính cộng' : 'tính trừ'}: ${p.replace('−', 'trừ').replace('+', 'cộng')}. Bây giờ con điền đáp số.`);
    } else {
      setBo((b) => [...b, p]);
      onSai();
    }
  };
  const dien = (d: string) => {
    if (khoa || buoc !== 1) return;
    const moi = (so + d).slice(0, 2);
    setSo(moi);
    if (moi.length < can.length) return;
    if (moi === can) {
      setBuoc(2);
      onDung();
    } else {
      setSo('');
      onSai();
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.truyen}>
        {/* tranh 1: Hổ và số quả lúc đầu */}
        <figure className={s.tranhTruyen}>
          <svg viewBox="0 0 160 120" aria-hidden>
            <Defs />
            <rect width="160" height="120" rx="14" fill="#fbf8ff" />
            <image href={HO} x="0" y="44" width="54" height="54" />
            <path d="M60 74 h96 l-9 34 h-78z" fill={G('wood')} />
            {cau.kieu === 'tach' ? (
              // Tách: chỉ biết tổng số quả trong rổ (không vẽ từng quả để bé phải tính).
              <>
                <rect x="66" y="22" width="84" height="40" rx="14" fill="#fff3e0" stroke="#ffb46b" strokeWidth="2" />
                <text x="108" y="43" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="900" fill="#c2570c" fontFamily="Baloo 2, Nunito, sans-serif">{cau.a} quả</text>
              </>
            ) : (
              <DongQua loai={cau.qua} n={cau.a} x={62} y={64} w={94} k={1.05} />
            )}
            <rect x="56" y="68" width="104" height="9" rx="4.5" fill="#9a6234" />
          </svg>
          <figcaption>{cau.truyen[0]}</figcaption>
        </figure>
        {/* tranh 2: thêm vào / bớt đi */}
        <figure className={s.tranhTruyen}>
          <svg viewBox="0 0 160 120" aria-hidden>
            <Defs />
            <rect width="160" height="120" rx="14" fill="#fbf8ff" />
            {cau.kieu === 'tach' ? (
              <>
                <DongQua loai={cau.qua} n={cau.b} x={14} y={cau.b > 5 ? 74 : 66} w={132} k={1.2} />
                <rect x="36" y="10" width="88" height="26" rx="13" fill="#e9ddff" />
                <text x="80" y="23" textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" fill="#6d2fc4" fontFamily="Baloo 2, Nunito, sans-serif">{cau.b} quả</text>
              </>
            ) : cong ? (
              <>
                <path d="M30 80 h100 l-10 30 h-80z" fill={G('wood')} opacity=".9" />
                <DongQua loai={cau.kieu === 'gop' && cau.qua2 ? cau.qua2 : cau.qua} n={cau.b} x={36} y={68} w={88} k={1.15} />
                <rect x="26" y="74" width="108" height="9" rx="4.5" fill="#9a6234" />
                <rect x="44" y="10" width="72" height="26" rx="13" fill="#e9ddff" />
                <text x="80" y="23" textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" fill="#6d2fc4" fontFamily="Baloo 2, Nunito, sans-serif">{cau.kieu === 'gop' ? '' : '+'}{cau.b} quả</text>
              </>
            ) : (
              <>
                <DongQua loai={cau.qua} n={cau.a} x={8} y={cau.a > 5 ? 96 : 80} w={cau.truyen[1].includes('Thỏ') ? 100 : 144} k={1.15} moTu={cau.a - cau.b} />
                {cau.truyen[1].includes('Thỏ') && <Tho x={134} y={74} k={1.3} />}
                <rect x="44" y="10" width="72" height="26" rx="13" fill="#ffe4d1" />
                <text x="80" y="23" textAnchor="middle" dominantBaseline="central" fontSize="16" fontWeight="900" fill="#c2570c" fontFamily="Baloo 2, Nunito, sans-serif">−{cau.b} quả</text>
              </>
            )}
          </svg>
          <figcaption>{cau.truyen[1]}</figcaption>
        </figure>
        {/* tranh 3: câu hỏi */}
        <figure className={s.tranhTruyen}>
          <svg viewBox="0 0 160 120" aria-hidden>
            <Defs />
            <rect width="160" height="120" rx="14" fill="#fbf8ff" />
            {buoc === 2 ? (
              <>
                <DongQua loai={quaKq} n={cau.kq} x={14} y={cau.kq > 5 ? 74 : 60} w={132} k={1.2} />
                <text x="80" y="100" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="900" fill="#1fb487" fontFamily="Baloo 2, Nunito, sans-serif">{cau.kq} quả</text>
              </>
            ) : (
              <>
                <text x="80" y="52" textAnchor="middle" dominantBaseline="central" fontSize="64" fontWeight="900" fill="#ff5c92" fontFamily="Baloo 2, Nunito, sans-serif">?</text>
                <text x="80" y="100" textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="800" fill="#6c6282" fontFamily="Nunito, sans-serif">{cong ? 'tất cả?' : cau.kieu === 'tach' ? 'quả kia?' : 'còn lại?'}</text>
              </>
            )}
          </svg>
          <figcaption>{cau.truyen[2]}</figcaption>
        </figure>
      </div>

      {buoc === 0 && (
        <>
          <p className={s.chuThich}>Chọn phép tính đúng:</p>
          <div className={s.hangVien}>
            {cau.chon.map((p) => (
              <NutChon key={p} nhan={p} bo={bo.includes(p)} chi={goiY >= 3 && p === cau.dung} dung={false} khoa={khoa} onClick={() => chonPhep(p)} />
            ))}
          </div>
        </>
      )}
      {buoc >= 1 && (
        <div className={cx(s.bangPhep, s.hienRa)}>
          {cau.dung} = <span className={cx(s.oTraLoi, buoc === 1 && s.oDang, buoc === 2 && s.oTraLoiXong)}>{so || (goiY >= 3 ? <i>{cau.kq}</i> : '')}</span>
        </div>
      )}
      {buoc === 1 && <BanPhim onSo={dien} onXoa={() => setSo('')} khoa={khoa} />}
      {buoc === 2 && <p className={cx(s.traLoi, s.hienRa)}>Trả lời: {cau.traLoi}</p>}
    </div>
  );
}

/* ─────────── 3. Xe buýt lên xuống ─────────── */

const VI_TRI_XE = [10, 144, 470];
const COT_BEN = [404, 730];

export function ManXeBuyt({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauXeBuyt>) {
  const [ben, setBen] = useState(0);
  const [daDen, setDaDen] = useState(false);
  const [hoi, setHoi] = useState<0 | 1 | null>(null);
  const [bo, setBo] = useState<number[]>([]);
  const [daDung, setDaDung] = useState<[boolean, boolean]>([false, false]);
  const hen = useRef<number[]>([]);

  const diToi = (b: number) => {
    setBen(b);
    setDaDen(false);
    setHoi(null);
    setBo([]);
    hen.current.push(
      window.setTimeout(() => setDaDen(true), 1350),
      window.setTimeout(() => setHoi((b - 1) as 0 | 1), 2100),
    );
  };
  const diToiRef = useRef(diToi);
  useEffect(() => {
    diToiRef.current = diToi;
  });
  useEffect(() => {
    const ds = hen.current;
    ds.push(window.setTimeout(() => diToiRef.current(1), 700));
    return () => ds.forEach((t) => window.clearTimeout(t));
  }, []);

  const soTren = ben === 0 ? cau.dau : ben === 1 ? (daDen ? cau.buoc[0] : cau.dau) : daDen ? cau.buoc[1] : cau.buoc[0];
  const truoc = [cau.dau, cau.buoc[0]];

  const chon = (x: number) => {
    if (khoa || hoi === null || bo.includes(x)) return;
    if (x === cau.buoc[hoi]) {
      const moi: [boolean, boolean] = hoi === 0 ? [true, false] : [true, true];
      setDaDung(moi);
      if (hoi === 0) {
        nhac(`Đúng, trên xe có ${x} bạn. Xe chạy tới bến 2 nào!`);
        setHoi(null);
        hen.current.push(window.setTimeout(() => diToiRef.current(2), 1400));
      } else {
        setHoi(null);
        onDung();
      }
    } else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };

  /** Các bạn đứng ở bến k: chờ lên (chưa lên xe) hoặc vừa xuống xe. */
  const banOBen = (k: number) => {
    const b = cau.ben[k];
    const toi = ben === k + 1 && daDen;
    const qua = ben > k + 1;
    if (b.dau === '+') {
      if (qua || toi) {
        return toi ? Array.from({ length: b.so }, (_, i) => (
          <g key={i} className={s.lenXe} style={{ animationDelay: `${i * 0.12}s` }}>
            <Ban x={COT_BEN[k] - 24 - i * 26} y={112} k={1.3} mau={MAU_BAN[(i + 3) % MAU_BAN.length]} />
          </g>
        )) : null;
      }
      return Array.from({ length: b.so }, (_, i) => <Ban key={i} x={COT_BEN[k] - 24 - i * 26} y={112} k={1.3} mau={MAU_BAN[(i + 3) % MAU_BAN.length]} />);
    }
    if (!(toi || qua)) return null;
    return Array.from({ length: b.so }, (_, i) => (
      <g key={i} className={s.xuongXe} style={{ animationDelay: `${i * 0.12}s` }}>
        <Ban x={COT_BEN[k] - 24 - i * 26} y={112} k={1.3} mau={MAU_BAN[(i + 1) % MAU_BAN.length]} />
      </g>
    ));
  };

  const phep = (k: 0 | 1) => `${truoc[k]} ${cau.ben[k].dau} ${cau.ben[k].so}`;
  const loiBen = (k: 0 | 1) => `Bến ${k + 1}: ${cau.ben[k].dau === '+' ? 'lên' : 'xuống'} ${cau.ben[k].so} bạn`;

  return (
    <div className={s.manCot}>
      <div className={s.hangNgang}>
        <span className={s.the}>Lúc đầu: {cau.dau} bạn</span>
        {[0, 1].map((k) => (
          <span key={k} className={cx(s.the, cau.ben[k].dau === '+' ? s.theLen : s.theXuong, ben === k + 1 && s.theDang)}>{loiBen(k as 0 | 1)}</span>
        ))}
      </div>
      <div className={s.khungXe} style={{ ['--dich' as string]: `${[0, -13, -47.4][ben]}%` }}>
      <svg viewBox="0 0 760 262" className={s.canhXe} aria-label={`Xe buýt đang có ${soTren} bạn`}>
        <Defs />
        <rect width="760" height="262" fill={G('sky')} />
        <ellipse cx="90" cy="34" rx="30" ry="12" fill="#fff" />
        <ellipse cx="560" cy="30" rx="36" ry="13" fill="#fff" />
        <rect y="96" width="760" height="20" fill="#e6dcf2" />
        <rect y="112" width="760" height="150" fill="#8f8aa0" />
        <path d="M0 252 h760" stroke="#fff" strokeWidth="4" strokeDasharray="24 18" />
        <BienBen x={COT_BEN[0]} y={40} ten="Bến 1" />
        <BienBen x={COT_BEN[1]} y={40} ten="Bến 2" />
        {banOBen(0)}
        {banOBen(1)}
        <g style={{ transform: `translate(${VI_TRI_XE[ben]}px, 120px) scale(1.3)`, transition: 'transform 1.3s ease-in-out' }}>
          <g className={cx(ben > 0 && !daDen && s.xeNhun)}>
            <XeBuyt so={soTren} />
          </g>
        </g>
      </svg>
      </div>

      <div className={s.bieuThuc}>
        <span className={cx(hoi === 0 && s.gachDang)}>{cau.dau} {cau.ben[0].dau} {cau.ben[0].so}</span>
        <span className={cx(hoi === 1 && s.gachDang)}> {cau.ben[1].dau} {cau.ben[1].so}</span>
        <span> = </span>
        <span className={cx(s.oTraLoi, daDung[1] && s.oTraLoiXong)}>{daDung[1] ? cau.buoc[1] : '?'}</span>
      </div>
      {daDung[0] && (
        <p className={s.chuThich}>
          {phep(0)} = {cau.buoc[0]}
          {daDung[1] && `, ${phep(1)} = ${cau.buoc[1]}`}
        </p>
      )}
      {hoi !== null && (
        <div className={cx(s.manCot, s.hienRa)}>
          <div className={s.bangPhep}>
            {phep(hoi)} = <span className={cx(s.oTraLoi, s.oDang)}>{goiY >= 3 ? <i>{cau.buoc[hoi]}</i> : '?'}</span>
          </div>
          <div className={s.hangVien}>
            {cau.chon[hoi].map((x) => (
              <NutChon key={x} nhan={x} bo={bo.includes(x)} chi={goiY >= 3 && x === cau.buoc[hoi]} dung={false} khoa={khoa} onClick={() => chon(x)} />
            ))}
          </div>
        </div>
      )}
      {hoi === null && !daDung[1] && <p className={s.chuThich}>Xe đang chạy…</p>}
    </div>
  );
}

/* ─────────── 4. Săn hình trong phòng ─────────── */

const CHO_VE = [
  { cx: 82, cy: 60, s: 84 },
  { cx: 240, cy: 62, s: 112 },
  { cx: 398, cy: 60, s: 84 },
  { cx: 60, cy: 143, s: 70 },
  { cx: 150, cy: 143, s: 70 },
  { cx: 214, cy: 242, s: 76 },
  { cx: 318, cy: 244, s: 80 },
  { cx: 424, cy: 242, s: 76 },
];

export function ManSanHinh({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauSanHinh>) {
  const [tim, setTim] = useState<number[]>([]);
  const [rung, setRung] = useState<number | null>(null);
  const dich = cau.doVat.map((d, i) => (HINH_CUA[d] === cau.hinh ? i : -1)).filter((i) => i >= 0);

  const cham = (i: number) => {
    if (khoa || tim.includes(i)) return;
    if (HINH_CUA[cau.doVat[i]] === cau.hinh) {
      const moi = [...tim, i];
      setTim(moi);
      if (moi.length === dich.length) onDung();
      else speakText(`${moi.length}`);
    } else {
      setRung(i);
      window.setTimeout(() => setRung(null), 500);
      nhac(`Cái này là ${TEN_HINH[HINH_CUA[cau.doVat[i]]]}.`);
      onSai();
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.hangNgang}>
        <span className={s.theTim}>
          Tìm: <HinhPhang hinh={cau.hinh} size={40} /> {TEN_HINH[cau.hinh]}
        </span>
        <span className={s.demTim} aria-label={`Đã tìm ${tim.length} trên ${dich.length}`}>
          {dich.map((_, k) => <span key={k} className={cx(k < tim.length && s.demXong)} />)}
        </span>
      </div>
      <svg viewBox="0 0 480 300" className={s.phong}>
        <Defs />
        <rect width="480" height="200" fill={G('wall')} />
        <rect y="200" width="480" height="100" fill="#f1cfa6" />
        {[0, 80, 160, 240, 320, 400, 480].map((x) => <line key={x} x1={x} y1="202" x2={x - 30} y2="300" stroke="#e2b98c" strokeWidth="2" />)}
        <rect y="196" width="480" height="8" fill="#e8bf93" />
        <rect x="12" y="178" width="190" height="10" rx="4" fill={G('wood')} />
        <rect x="30" y="188" width="8" height="12" fill="#a86b36" />
        <rect x="176" y="188" width="8" height="12" fill="#a86b36" />
        {cau.doVat.map((d, i) => {
          const c = CHO_VE[i];
          const k = c.s / 100;
          const xong = tim.includes(i);
          const chi = goiY >= 3 && !xong && dich.includes(i);
          return (
            <g key={i} transform={`translate(${c.cx} ${c.cy}) scale(${k})`}>
              <g
                className={cx(s.doVat, rung === i && s.rungSvg)}
                role="button"
                tabIndex={0}
                aria-label={`Đồ vật ${i + 1}`}
                onClick={() => cham(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') cham(i); }}
              >
                <rect x="-54" y="-54" width="108" height="108" fill="transparent" />
                {VE_DO_VAT[d]()}
                {xong && <rect x="-56" y="-56" width="112" height="112" rx="14" fill="rgba(34,197,94,.12)" stroke="#22c55e" strokeWidth={5 / k} />}
                {chi && <rect x="-56" y="-56" width="112" height="112" rx="14" fill="none" stroke="#f59e0b" strokeWidth={5 / k} strokeDasharray={`${10 / k} ${7 / k}`} className={s.vongChi} />}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ─────────── 5. Đảo kho báu ─────────── */

const DIEM = [
  { x: 70, y: 168 },
  { x: 178, y: 128 },
  { x: 290, y: 164 },
  { x: 398, y: 124 },
  { x: 488, y: 162 },
];
const RUONG = { x: 560, y: 118 };

function KyHieuTram({ kieu, x, y }: { kieu: string; x: number; y: number }) {
  const chu = (t: string, z = 17, mau = '#fff') => (
    <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize={z} fontWeight="900" fill={mau} fontFamily="Baloo 2, Nunito, sans-serif">{t}</text>
  );
  switch (kieu) {
    case 'so':
      return <>{<rect x={x - 17} y={y - 13} width="34" height="26" rx="7" fill={G('pink')} />}{chu('45', 15)}</>;
    case 'tinh':
      return <><circle cx={x} cy={y} r="15" fill={G('pur')} />{chu('+', 22)}</>;
    case 'hinh':
      return <path d={`M${x} ${y - 15} L${x + 16} ${y + 12} L${x - 16} ${y + 12} Z`} fill={G('sun')} />;
    case 'do':
      return (
        <>
          <rect x={x - 19} y={y - 8} width="38" height="16" rx="3" fill="#fff7d6" stroke="#e0b000" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x - 15 + i * 7.5} y1={y - 8} x2={x - 15 + i * 7.5} y2={y - (i % 2 ? 3 : 0)} stroke={INK} strokeWidth="1.3" />)}
        </>
      );
    default:
      return (
        <>
          <circle cx={x} cy={y} r="15" fill={G('pur')} />
          <circle cx={x} cy={y} r="11" fill="#fff" />
          <line x1={x} y1={y} x2={x} y2={y - 8} stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1={x} y1={y} x2={x + 6} y2={y + 2} stroke="#ff5c92" strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
  }
}

export function ManDao({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauDao>) {
  const { bo, da, chon } = useChon(cau.dung, onDung, onSai, khoa);
  const qua = cau.tram + (da !== null ? 1 : 0); // số trạm đã qua
  const moRuong = qua >= DIEM.length;
  const viTriHo = moRuong ? RUONG : DIEM[Math.min(qua, DIEM.length - 1)];
  const chonHinh = cau.tranh.t === 'hinh' && cau.tranh.hinh.length > 1;

  const diem = [...DIEM, RUONG];
  return (
    <div className={s.manCot}>
      <svg viewBox="0 0 620 230" className={s.banDo} aria-label={`Đã qua ${qua} trên 5 trạm`}>
        <Defs />
        <rect width="620" height="230" fill={G('water')} />
        <path d="M20 40 q14 -6 28 0 t28 0 M520 30 q14 -6 28 0 t28 0 M30 214 q14 -6 28 0 t28 0 M470 218 q14 -6 28 0 t28 0" stroke="#fff" strokeWidth="3" fill="none" opacity=".6" />
        <ellipse cx="312" cy="150" rx="300" ry="70" fill="#4fa13a" />
        <ellipse cx="312" cy="144" rx="296" ry="66" fill={G('h1')} />
        <ellipse cx="312" cy="150" rx="304" ry="76" fill="none" stroke="#ffe7a8" strokeWidth="8" opacity=".8" />
        {/* cây dừa */}
        {[[240, 90], [452, 86]].map(([x, y]) => (
          <g key={x}>
            <path d={`M${x} ${y + 40} q-4 -22 4 -40`} stroke="#a86b36" strokeWidth="6" fill="none" strokeLinecap="round" />
            {[-60, -20, 20, 60].map((a) => <ellipse key={a} cx={x + 4} cy={y} rx="20" ry="6" fill={G('rG')} transform={`rotate(${a} ${x + 4} ${y})`} />)}
          </g>
        ))}
        {diem.slice(0, -1).map((p, i) => {
          const q = diem[i + 1];
          const d = `M${p.x} ${p.y} Q${(p.x + q.x) / 2} ${Math.min(p.y, q.y) - 26} ${q.x} ${q.y}`;
          return (
            <g key={i}>
              <path d={d} stroke="#fff" strokeWidth="6" fill="none" strokeDasharray="2 12" strokeLinecap="round" />
              {i < qua && <path d={d} stroke="#ffd84d" strokeWidth="7" fill="none" strokeLinecap="round" className={cx(i === qua - 1 && da !== null && s.duongSang)} pathLength={1} />}
            </g>
          );
        })}
        {DIEM.map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y + 20} rx="26" ry="6" fill="rgba(70,30,90,.18)" />
            <circle cx={p.x} cy={p.y} r="26" fill="#fff" stroke={i < qua ? '#ffc531' : i === cau.tram ? '#ff5c92' : '#d9cde2'} strokeWidth="5" className={cx(i === cau.tram && da === null && s.tramDang)} />
            <KyHieuTram kieu={TRAM[i].kieu} x={p.x} y={p.y} />
            {i < qua && <path d={duongSao(p.x + 20, p.y - 20, 11)} fill="#ffd84d" stroke="#e0a000" strokeWidth="1.5" className={s.hienRaSvg} />}
            <text x={p.x} y={p.y + 40} textAnchor="middle" dominantBaseline="central" fontSize="13" fontWeight="900" fill="#1d5a14" fontFamily="Nunito, sans-serif">{TRAM[i].ten}</text>
          </g>
        ))}
        <Ruong x={RUONG.x} y={RUONG.y} mo={moRuong} lopNap={cx(s.nap, moRuong && s.napMo)} lopSang={s.hienRaSvg} />
        <g style={{ transform: `translate(${viTriHo.x - 26}px, ${viTriHo.y - 82}px)`, transition: 'transform 1s ease-in-out' }}>
          <image href={HO} width="52" height="52" className={cx(da !== null && s.hoNhay)} />
        </g>
      </svg>

      <div className={s.theTram}>
        <p className={s.tenTram}>Trạm {cau.tram + 1}: {TRAM[cau.tram].ten}</p>
        <p className={s.hoiTram}>{cau.hoi}</p>
        {cau.tranh.t === 'so' && cau.tranh.so.length === 1 && <div className={s.soTo}>{cau.tranh.so[0]}</div>}
        {cau.tranh.t === 'phep' && <div className={s.bangPhep}>{cau.tranh.phep.replace('?', da !== null ? cau.dung : '?')}</div>}
        {cau.tranh.t === 'hinh' && !chonHinh && <HinhPhang hinh={cau.tranh.hinh[0]} size={110} />}
        {cau.tranh.t === 'thuoc' && <Thuoc cm={cau.tranh.cm} />}
        {cau.tranh.t === 'dongHo' && <DongHo gio={cau.tranh.gio} size={140} />}
        {cau.tranh.t === 'lich' && (
          <div className={s.toLich}>
            <span>Hôm nay</span>
            <b>{cau.tranh.thu}</b>
          </div>
        )}
        <div className={s.hangVien}>
          {cau.chon.map((x) => (
            <NutChon
              key={x}
              nhan={chonHinh ? <HinhPhang hinh={x as Hinh} size={64} /> : x}
              bo={bo.includes(x)}
              chi={goiY >= 3 && x === cau.dung}
              dung={da === x}
              khoa={khoa}
              onClick={() => chon(x)}
              nho={cau.chon.some((c) => c.length > 6)}
            />
          ))}
        </div>
        {moRuong && <p className={cx(s.loiDinh, s.hienRa)}>Mở rương báu rồi! Con ôn xong cả năm!</p>}
      </div>
    </div>
  );
}
