'use client';

// Bảy màn của Chủ đề 7. Mỗi màn lo một câu: bé làm đúng → onDung, sai → onSai.
// goiY = số lần sai ở câu (0–3); từ 3 trở lên màn tự chỉ ra đáp án (số mờ màu cam, viền nhấp nháy).

import { useEffect, useRef, useState } from 'react';
import { BanPhim, cx, khungCss as k, type PropsMan } from '../_khung/KhungTroChoi';
import {
  cachTinhOThap, chuc, dauDoc, dauViet, dv, giaTriThap, tinh,
  type CauBongBay, type CauCanBang, type CauCotTinh, type CauHuKeo, type CauThapCong, type CauThemQue, type CauTronChuc, type OThap, type Phep,
} from './data';
import { Bo, CanDia, CanhBongBay, ChoTrongG, HO, Keo, QuaNang, QuaNangG, Que, TuiMuoi, type Mau } from './Tranh';
import s from './AddSub100Game.module.css';

/** Hẹn giờ tự huỷ khi màn bị gỡ (sang câu khác). */
function useHen() {
  const ds = useRef<number[]>([]);
  useEffect(() => () => ds.current.forEach((t) => window.clearTimeout(t)), []);
  return (f: () => void, ms: number) => { ds.current.push(window.setTimeout(f, ms)); };
}

/** Ô điền số: hiện chữ bé gõ, hoặc số mờ khi màn chỉ đáp án. */
function O({ gt, dang, goi, rong, tieu }: { gt: string; dang: boolean; goi?: number | false; rong?: boolean; tieu?: boolean }) {
  return (
    <span className={cx(k.oSo, rong && k.oRong, dang && k.oDang, tieu && s.oTieu)}>
      {gt || (goi !== false && goi !== undefined ? <i>{goi}</i> : '')}
    </span>
  );
}

/* ─────────── 1. Thêm que rời ─────────── */

export function ManThemQue({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauThemQue>) {
  const c = chuc(cau.a);
  const d = dv(cau.a);
  const kq = cau.a + cau.b;
  const [gop, setGop] = useState(false);
  const [o, setO] = useState('');
  const [rung, setRung] = useState(false);
  const daGop = !cau.tim && (gop || goiY >= 1 || khoa);
  // Bậc Khó (tim): a + ? = kq, đáp án là số que thêm b (một chữ số).
  const dapAn = cau.tim ? cau.b : kq;
  const dai = String(dapAn).length;

  const dien = (ch: string) => {
    const moi = (o + ch).slice(0, dai);
    setO(moi);
    if (moi.length < dai) return;
    if (Number(moi) === dapAn) onDung();
    else {
      onSai();
      setO('');
      setRung(true);
      window.setTimeout(() => setRung(false), 500);
    }
  };

  return (
    <div className={k.manCot}>
      <div className={s.bang}>
        <div className={s.hangQue}>
          <div className={s.nhomBo} aria-label={`${c} bó`}>
            {Array.from({ length: c }, (_, i) => <Bo key={i} h={84} />)}
          </div>
          <div className={cx(s.queRoi, daGop && s.queRoiGop)}>
            {Array.from({ length: d }, (_, i) => <Que key={i} h={84} />)}
            {daGop && Array.from({ length: cau.b }, (_, i) => <span key={i} className={s.queBay}><Que h={84} hong /></span>)}
          </div>
          {!daGop && (
            <>
              <span className={s.dauLon}>+</span>
              {cau.tim && !khoa ? (
                <span className={s.boHoi}>?</span>
              ) : (
                <div className={cx(s.queRoi, s.queThem)}>
                  {Array.from({ length: cau.b }, (_, i) => <Que key={i} h={84} hong />)}
                </div>
              )}
            </>
          )}
        </div>
        {(!cau.itGoiY || goiY >= 1 || khoa) && (
          <div className={s.nhanDuoi}>
            <span className={s.nhanTim}>{c} bó = {c} chục</span>
            <span className={s.nhanHong}>
              {cau.tim ? `${d} que rời, cần có ${dv(kq)} que rời` : daGop ? `${d} + ${cau.b} = ${d + cau.b} que rời` : `${d} que rời + ${cau.b} que`}
            </span>
          </div>
        )}
      </div>
      {!daGop && !cau.tim && (
        <button type="button" className={cx(k.nutTo, s.nutHong)} disabled={khoa} onClick={() => { setGop(true); nhac(d === 0 ? `Các bó giữ nguyên. Thêm ${cau.b} que rời.` : `Các bó giữ nguyên. Gộp que rời: ${d} que và ${cau.b} que.`); }}>
          Gộp que rời
        </button>
      )}
      <div className={cx(s.phepTinh, rung && k.rung)}>
        {cau.tim
          ? <>{cau.a} + <O gt={o} dang goi={goiY >= 3 && cau.b} /> = {kq}</>
          : <>{cau.a} + {cau.b} = <O gt={o} dang goi={goiY >= 3 && kq} rong /></>}
      </div>
      <BanPhim onSo={dien} onXoa={() => setO(o.slice(0, -1))} khoa={khoa} />
    </div>
  );
}

/* ─────────── 2. Cộng, trừ số tròn chục ─────────── */

/** Số vẽ bằng bó chục và que rời. bot: số bó cuối tô mờ (đã bớt đi). */
function SoQue({ n, bot = 0, them }: { n: number; bot?: number; them?: boolean }) {
  const c = chuc(n);
  return (
    <div className={cx(s.nhomBo, them && s.nhomThem)}>
      {Array.from({ length: c }, (_, i) => (
        <span key={i} className={cx(i >= c - bot && s.boBot)}><Bo h={84} /></span>
      ))}
      {Array.from({ length: dv(n) }, (_, i) => <Que key={`q${i}`} h={84} />)}
    </div>
  );
}

export function ManTronChuc({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauTronChuc>) {
  const kq = tinh(cau.phep, cau.a, cau.b);
  const an: 'a' | 'b' | 'kq' = cau.timA ? 'a' : cau.tim ? 'b' : 'kq';
  // Bước 1: số chục ở ô trống; bước 2: cả số ở ô trống.
  const giaTri = { a: cau.a, b: cau.b, kq };
  const can1 = chuc(giaTri[an]);
  const can2 = giaTri[an];
  const dai2 = String(can2).length;
  const [o1, setO1] = useState('');
  const [o2, setO2] = useState('');
  const [rung, setRung] = useState(false);
  const buoc = o1 === '' ? 1 : 2;
  const lac = () => { setRung(true); window.setTimeout(() => setRung(false), 500); };
  const d = dauViet(cau.phep);
  const cong = cau.phep === '+';

  const dien = (ch: string) => {
    if (buoc === 1) {
      if (Number(ch) === can1) setO1(ch);
      else { onSai(); lac(); }
      return;
    }
    const moi = (o2 + ch).slice(0, dai2);
    setO2(moi);
    if (moi.length < dai2) return;
    if (Number(moi) === can2) onDung();
    else { onSai(); setO2(''); lac(); }
  };

  const hoi = <span className={s.boHoi}>?</span>;
  const hien = (x: 'a' | 'b') => an !== x || khoa;
  // Dòng chục và dòng số: ô trống nằm đúng chỗ số cần tìm.
  const dong = (vai: 'a' | 'b' | 'kq', b1: boolean) => {
    if (vai !== an) return b1 ? <>{chuc(giaTri[vai])} chục</> : <>{giaTri[vai]}</>;
    return b1
      ? <><O gt={o1} dang={buoc === 1} goi={goiY >= 3 && buoc === 1 && can1} /> chục</>
      : <O gt={o2} dang={buoc === 2} goi={goiY >= 3 && buoc === 2 && can2} rong />;
  };

  return (
    <div className={k.manCot}>
      <div className={s.bang}>
        <div className={s.hangQue}>
          {cong ? (
            <>
              {hien('a') ? <SoQue n={cau.a} /> : hoi}
              <span className={s.dauLon}>+</span>
              {hien('b') ? <SoQue n={cau.b} them /> : hoi}
            </>
          ) : an === 'a' && !khoa ? (
            <>
              {hoi}
              <span className={s.dauLon}>−</span>
              <SoQue n={cau.b} them />
            </>
          ) : (
            <SoQue n={cau.a} bot={hien('b') ? chuc(cau.b) : 0} />
          )}
        </div>
        <div className={s.nhanDuoi}>
          {an === 'kq' ? (
            <><span className={s.nhanTim}>{chuc(cau.a)} bó{dv(cau.a) ? ` ${dv(cau.a)} que` : ''}</span>
              <span className={s.nhanHong}>{cong ? `thêm ${chuc(cau.b)} bó${dv(cau.b) ? ` ${dv(cau.b)} que` : ''}` : `bớt ${chuc(cau.b)} bó`}</span></>
          ) : an === 'b' ? (
            <><span className={s.nhanTim}>có {chuc(cau.a)} bó{dv(cau.a) ? ` ${dv(cau.a)} que` : ''}</span>
              <span className={s.nhanHong}>{cong ? `thêm ? bó, có ${chuc(kq)} bó` : `bớt ? bó, còn ${chuc(kq)} bó`}{dv(kq) ? ` ${dv(kq)} que` : ''}</span></>
          ) : (
            <><span className={s.nhanTim}>lúc đầu ? bó</span>
              <span className={s.nhanHong}>{cong ? 'thêm' : 'bớt'} {chuc(cau.b)} bó, {cong ? 'có' : 'còn'} {chuc(kq)} bó{dv(kq) ? ` ${dv(kq)} que` : ''}</span></>
          )}
        </div>
      </div>
      <div className={cx(s.phepTinh, s.phepNho, buoc === 1 && rung && k.rung)}>
        {dong('a', true)} {d} {dong('b', true)} = {dong('kq', true)}
      </div>
      <div className={cx(s.phepTinh, buoc === 1 && k.mo, buoc === 2 && rung && k.rung)}>
        {dong('a', false)} {d} {dong('b', false)} = {dong('kq', false)}
      </div>
      <BanPhim onSo={dien} onXoa={() => (buoc === 2 && o2 ? setO2(o2.slice(0, -1)) : undefined)} khoa={khoa} />
    </div>
  );
}

/* ─────────── Cột tính (dùng cho màn 3 và 5) ─────────── */

function CotTinh({
  phep, a, b, goiY, khoa, onXong, onSai, nhac, anMuiTen = false,
}: { phep: Phep; a: number; b: number; goiY: number; khoa: boolean; onXong: () => void; onSai: () => void; nhac: (t: string) => void; anMuiTen?: boolean }) {
  const kq = tinh(phep, a, b);
  const [oDv, setODv] = useState('');
  const [oChuc, setOChuc] = useState('');
  const [rung, setRung] = useState(false);
  const dang: 'dv' | 'chuc' | 'xong' = oDv === '' ? 'dv' : oChuc === '' ? 'chuc' : 'xong';
  const lac = () => { setRung(true); window.setTimeout(() => setRung(false), 500); };

  const dien = (ch: string) => {
    if (dang === 'dv') {
      if (Number(ch) === dv(kq)) setODv(ch);
      else { onSai(); lac(); }
    } else if (dang === 'chuc') {
      if (Number(ch) === chuc(kq)) { setOChuc(ch); onXong(); }
      else {
        onSai();
        lac();
        if (goiY < 2) nhac(`Thử lại nhé. Hàng chục, cột tím: ${chuc(a)} ${dauDoc(phep)} ${chuc(b)}.`);
      }
    }
  };
  const xoa = () => { if (dang === 'chuc') setODv(''); };
  const soi = (cot: 'dv' | 'chuc') => goiY >= 1 && dang === cot;

  return (
    <div className={cx(k.manCot, s.rong)}>
      <div className={s.cotKhung}>
        <div className={s.cot}>
          <span />
          <span className={s.tenChuc}>chục</span>
          <span className={s.tenDv}>đơn vị</span>

          <span />
          <span className={cx(s.chuSo, s.oChuc, soi('chuc') && s.soi)}>{chuc(a)}</span>
          <span className={cx(s.chuSo, s.oDv, soi('dv') && s.soi)}>{dv(a)}</span>

          <span className={s.dauCot}>{dauViet(phep)}</span>
          <span className={cx(s.chuSo, s.oChuc, soi('chuc') && s.soi)}>{chuc(b) > 0 ? chuc(b) : ''}</span>
          <span className={cx(s.chuSo, s.oDv, soi('dv') && s.soi)}>{dv(b)}</span>

          <span className={s.gach} />

          <span />
          <button type="button" className={cx(s.oKq, s.oKqChuc, dang === 'chuc' && s.oKqDang, rung && dang === 'chuc' && k.rung)} disabled={khoa}
            onClick={() => dang === 'dv' && nhac('Tính hàng đơn vị trước nhé, ở cột màu hồng.')} aria-label="Ô hàng chục">
            {oChuc || (goiY >= 3 && dang === 'chuc' ? <i>{chuc(kq)}</i> : '')}
          </button>
          <button type="button" className={cx(s.oKq, s.oKqDv, dang === 'dv' && s.oKqDang, rung && dang === 'dv' && k.rung)} disabled={khoa} aria-label="Ô hàng đơn vị">
            {oDv || (goiY >= 3 && dang === 'dv' ? <i>{dv(kq)}</i> : '')}
          </button>
        </div>
        <div className={cx(s.muiTen, dang !== 'dv' && s.muiTenChuc, anMuiTen && goiY < 1 && s.anMuiTen)} aria-hidden>
          <svg width="44" height="24" viewBox="0 0 44 24"><path d="M40 12 H6 M14 4 L6 12 L14 20" stroke="#d61f63" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span>{dang === 'dv' ? 'trước' : 'sau'}</span>
        </div>
      </div>
      <BanPhim onSo={dien} onXoa={xoa} khoa={khoa || dang === 'xong'} />
    </div>
  );
}

export function ManCotTinh({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauCotTinh>) {
  return <CotTinh phep={cau.phep} a={cau.a} b={cau.b} goiY={goiY} khoa={khoa} onXong={onDung} onSai={onSai} nhac={nhac} anMuiTen={cau.itGoiY} />;
}

/* ─────────── 4. Hũ kẹo bớt đi ─────────── */

const MAU_KEO: Mau[] = ['pink', 'sun', 'mint', 'blue'];

export function ManHuKeo({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauHuKeo>) {
  const c = chuc(cau.a);
  const d = dv(cau.a);
  const kq = cau.a - cau.b;
  const [lay, setLay] = useState<number[]>([]);
  const [o, setO] = useState('');
  const [rung, setRung] = useState(false);
  // Bậc Khó (tim): biết còn lại, hỏi Hổ lấy mấy cái; chạm kẹo chỉ để đếm, không bắt buộc.
  const xongLay = cau.tim || lay.length >= cau.b;
  const dapAn = cau.tim ? cau.b : kq;
  const dai = String(dapAn).length;

  const layKeo = (i: number) => {
    if (khoa) return;
    if (cau.tim) { setLay(lay.includes(i) ? lay.filter((x) => x !== i) : [...lay, i]); return; }
    if (lay.includes(i)) return;
    if (xongLay) { nhac(`Hổ chỉ lấy ${cau.b} cái thôi. Giờ con viết số kẹo còn lại nhé.`); return; }
    setLay([...lay, i]);
  };
  const dien = (ch: string) => {
    if (!xongLay) { nhac(`Con chạm ${cau.b} cái kẹo rời cho Hổ lấy trước nhé.`); return; }
    const moi = (o + ch).slice(0, dai);
    setO(moi);
    if (moi.length < dai) return;
    if (Number(moi) === dapAn) onDung();
    else { onSai(); setO(''); setRung(true); window.setTimeout(() => setRung(false), 500); }
  };
  // Mức 3: chỉ các kẹo rời cuối cùng cho bé chạm.
  const canChi = (i: number) => goiY >= 3 && !cau.tim && !xongLay && !lay.includes(i) && i >= d - (cau.b - lay.length);

  return (
    <div className={k.manCot}>
      <div className={cx(s.bang, s.bangHong)}>
        <div className={s.hangKeo}>
          <div className={s.nhomTui}>
            {Array.from({ length: c }, (_, i) => (
              <button key={i} type="button" className={s.tui} disabled={khoa} onClick={() => nhac('Túi mười giữ nguyên. Hổ chỉ lấy kẹo rời thôi.')} aria-label="Túi mười cái kẹo">
                <TuiMuoi h={78} />
              </button>
            ))}
          </div>
          <div className={s.keoRoi}>
            {Array.from({ length: d }, (_, i) => (
              <button key={i} type="button" className={cx(s.keo, lay.includes(i) && s.keoDaLay, canChi(i) && k.chiRa)} disabled={khoa} onClick={() => layKeo(i)} aria-label="Kẹo rời">
                <Keo mau={MAU_KEO[i % 4]} size={50} />
              </button>
            ))}
          </div>
          <div className={s.hoLay}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={HO} alt="Hổ con" draggable={false} />
            <div className={s.tayHo}>
              {lay.map((i) => <span key={i} className={k.hienRa}><Keo mau={MAU_KEO[i % 4]} size={30} /></span>)}
            </div>
          </div>
        </div>
        {(!cau.itGoiY || goiY >= 1 || khoa) && (
          <div className={s.nhanDuoi}>
            <span className={s.nhanTim}>{c} túi = {c} chục</span>
            <span className={s.nhanHong}>{cau.tim ? `${d} kẹo rời, còn lại ${dv(kq)} kẹo rời` : `${d} kẹo rời${lay.length ? `, Hổ lấy ${lay.length}` : ''}`}</span>
          </div>
        )}
      </div>
      <div className={cx(s.phepTinh, !xongLay && k.mo, rung && k.rung)}>
        {cau.tim
          ? <>{cau.a} − <O gt={o} dang goi={goiY >= 3 && cau.b} /> = {kq}</>
          : <>{cau.a} − {cau.b} = <O gt={o} dang={xongLay} goi={goiY >= 3 && xongLay && kq} rong /></>}
      </div>
      <BanPhim onSo={dien} onXoa={() => setO(o.slice(0, -1))} khoa={khoa} />
    </div>
  );
}

/* ─────────── 5. Bóng bay bay mất ─────────── */

export function ManBongBay({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauBongBay>) {
  const [chonDung, setChonDung] = useState(false);
  const [bo, setBo] = useState<string[]>([]);
  const [xong, setXong] = useState(false);
  const kq = cau.a - cau.b;
  const hoiBay = cau.hoi === 'bay';
  const hoiDau = cau.hoi === 'dau';
  // Hỏi số bay mất: tính a − (số còn lại); hỏi số còn lại: tính a − b; hỏi lúc đầu: tính (còn lại) + b.
  const tru = hoiBay ? kq : cau.b;
  const dung = hoiDau ? `${kq} + ${cau.b}` : `${cau.a} − ${tru}`;
  const hen = useHen();

  const chon = (x: string) => {
    if (khoa || chonDung || bo.includes(x)) return;
    if (x === dung) {
      setChonDung(true);
      nhac(hoiDau
        ? `Đúng rồi, lúc đầu là số còn lại gộp với số bay mất. Giờ con đặt tính ${kq} cộng ${cau.b}, đơn vị trước nhé.`
        : hoiBay
          ? `Đúng rồi, số bay mất là lúc đầu bớt đi số còn lại. Giờ con đặt tính ${cau.a} trừ ${tru}, đơn vị trước nhé.`
          : `Đúng rồi, bay mất là bớt đi. Giờ con đặt tính ${cau.a} trừ ${tru}, đơn vị trước nhé.`);
    }
    else { setBo([...bo, x]); onSai(); }
  };

  return (
    <div className={k.manCot}>
      <div className={cx(s.bang, s.bangTroi)}>
        <CanhBongBay cam={hoiDau ? (xong ? cau.a : '?') : xong ? kq : cau.a} bayDi={hoiBay && !xong ? '?' : cau.b} lopBay={s.bayDi} />
      </div>

      {!chonDung ? (
        <>
          <p className={k.chuThich}>Con chọn phép tính đúng:</p>
          <div className={k.hangNgang}>
            {cau.chon.map((x) => (
              <button key={x} type="button" disabled={khoa || bo.includes(x)}
                className={cx(s.theChon, bo.includes(x) && k.mo, goiY >= 3 && x === dung && k.chiRa)} onClick={() => chon(x)}>
                {x}
              </button>
            ))}
          </div>
        </>
      ) : (
        <CotTinh phep={hoiDau ? '+' : '-'} a={hoiDau ? kq : cau.a} b={tru} goiY={goiY} khoa={khoa || xong} nhac={nhac} onSai={onSai}
          onXong={() => { setXong(true); hen(onDung, 350); }} />
      )}
      {xong && (
        <p className={cx(s.phepTinh, s.phepNho, k.hienRa)}>
          {hoiDau ? <>Lúc đầu Hổ có <b className={s.soKq}>{cau.a}</b> quả bóng.</> : hoiBay ? <>Có <b className={s.soKq}>{cau.b}</b> quả bóng bay mất.</> : <>Hổ còn lại <b className={s.soKq}>{kq}</b> quả bóng.</>}
        </p>
      )}
    </div>
  );
}

/* ─────────── 6. Tháp cộng ─────────── */

const HANG_THAP: OThap[][] = [['dinh'], ['g0', 'g1'], ['d0', 'd1', 'd2']];
const MAU_HANG = ['sun', 'pur', 'pink'];

export function ManThapCong({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauThapCong>) {
  const v = giaTriThap(cau.day);
  const [giai, setGiai] = useState<OThap[]>([]);
  const chuaGiai = cau.an.filter((o) => !giai.includes(o));
  const [chonO, setChonO] = useState<OThap | null>(null);
  const dang: OThap | undefined = chonO && chuaGiai.includes(chonO) ? chonO : chuaGiai[0];
  const [rung, setRung] = useState(false);

  const chonSo = (n: number) => {
    if (khoa || !dang) return;
    if (n === v[dang]) {
      const moi = [...giai, dang];
      setGiai(moi);
      setChonO(null);
      if (moi.length === cau.an.length) onDung();
      else nhac(cau.an.length - moi.length === 1 ? 'Đúng! Còn một viên nữa.' : `Đúng! Còn ${cau.an.length - moi.length} viên nữa.`);
    } else {
      onSai();
      setRung(true);
      window.setTimeout(() => setRung(false), 500);
      if (giai.length > 0 && goiY < 2) nhac(`Thử lại nhé. ${cachTinhOThap(dang, v, cau.an)}`);
    }
  };

  return (
    <div className={k.manCot}>
      <div className={cx(s.bang, s.bangDoi)}>
        <div className={s.thap}>
          {HANG_THAP.map((hang, h) => (
            <div key={h} className={s.hangThap}>
              {hang.map((o) => {
                const an = cau.an.includes(o) && !giai.includes(o);
                if (!an) {
                  return (
                    <span key={o} className={cx(s.vien, s[`vien_${MAU_HANG[h]}`], giai.includes(o) && k.hienRa)}>
                      {v[o]}
                    </span>
                  );
                }
                return (
                  <button key={o} type="button" disabled={khoa} onClick={() => setChonO(o)}
                    className={cx(s.vien, s.vienTrong, dang === o && s.vienDang, dang === o && rung && k.rung)} aria-label="Viên trống">
                    {goiY >= 3 && dang === o ? <i>{v[o]}</i> : '?'}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className={k.chuThich}>Chạm viên trống, rồi chọn số:</p>
      <div className={s.luoiSo} style={{ gridTemplateColumns: `repeat(${cau.chon.length > 6 ? 4 : 3}, 1fr)` }}>
        {cau.chon.map((n) => (
          <button key={n} type="button" disabled={khoa} className={cx(s.theSoChon, goiY >= 3 && dang && n === v[dang] && k.chiRa)} onClick={() => chonSo(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 7. Cân thăng bằng ─────────── */

export function ManCanBang({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauCanBang>) {
  const [dat, setDat] = useState<number | null>(null);
  const [cho, setCho] = useState(false);
  const hen = useHen();
  const can = cau.c - cau.a;
  const benCoTrong = cau.a + (dat ?? 0);
  const trai = cau.trongBenTrai ? benCoTrong : cau.c;
  const phai = cau.trongBenTrai ? cau.c : benCoTrong;
  const nghieng = Math.max(-15, Math.min(15, ((phai - trai) / 10) * 5));

  const chon = (n: number) => {
    if (khoa || cho) return;
    setDat(n);
    setCho(true);
    hen(() => {
      if (n === can) onDung();
      else {
        onSai();
        hen(() => { setDat(null); setCho(false); }, 900);
      }
    }, 1000);
  };

  const dia2 = (
    <>
      <QuaNangG so={cau.a} mau="pur" x={-24} k={1.15} />
      {dat === null ? <ChoTrongG x={24} k={1.15} chiRa={goiY >= 3} /> : <g className={s.hienG}><QuaNangG so={dat} mau="or" x={24} k={1.15} /></g>}
    </>
  );
  const dia1 = <QuaNangG so={cau.c} mau="blue" k={1.5} />;

  return (
    <div className={k.manCot}>
      <div className={cx(s.bang, s.bangCan)}>
        <CanDia nghieng={nghieng} trai={cau.trongBenTrai ? dia2 : dia1} phai={cau.trongBenTrai ? dia1 : dia2} />
      </div>
      <div className={s.phepTinh}>
        {cau.tru ? (
          <>{cau.c} − <O gt={dat === null ? '' : String(dat)} dang={dat === null} goi={goiY >= 3 && can} rong /> = {cau.a}</>
        ) : cau.trongBenTrai ? (
          <>{cau.a} + <O gt={dat === null ? '' : String(dat)} dang={dat === null} goi={goiY >= 3 && can} rong /> = {cau.c}</>
        ) : (
          <>{cau.c} = {cau.a} + <O gt={dat === null ? '' : String(dat)} dang={dat === null} goi={goiY >= 3 && can} rong /></>
        )}
      </div>
      <p className={k.chuThich}>Chọn một quả nặng đặt vào đĩa trống:</p>
      <div className={k.hangNgang}>
        {cau.chon.map((n) => (
          <button key={n} type="button" disabled={khoa || cho} className={cx(s.nutNang, dat === n && k.mo, goiY >= 3 && n === can && k.chiRa)} onClick={() => chon(n)} aria-label={`Quả nặng ${n}`}>
            <QuaNang so={n} mau="or" w={70} />
          </button>
        ))}
      </div>
    </div>
  );
}
