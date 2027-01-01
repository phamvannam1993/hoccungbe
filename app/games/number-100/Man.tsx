'use client';

// Sáu màn của Chủ đề 5. Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useState } from 'react';
import type { CauBangSo, CauBoQue, CauCaSau, CauEch, CauTheDoc, CauToaTau, Dau } from './data';
import { docSo } from '../../lib/cauTaoSo';
import { speakText } from '../../components/edu/utils/speech';
import { BanhXe, BoQue, DauTau, Ech, La, LaSen, Loa, MiengCaSau, Que } from './Tranh';
import s from './Number100Game.module.css';

export type PropsMan<C> = {
  cau: C;
  goiY: number;
  khoa: boolean;
  onDung: () => void;
  onSai: () => void;
  /** Hổ nhắc một câu, không tính là sai. */
  nhac: (loi: string) => void;
  anh: Record<string, string>;
};

const cx = (...xs: (string | false | undefined)[]) => xs.filter(Boolean).join(' ');

/* ─────────── bàn phím số ─────────── */

export function BanPhim({ onSo, onXoa, khoa }: { onSo: (d: string) => void; onXoa: () => void; khoa: boolean }) {
  return (
    <div className={s.banPhim}>
      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => (
        <button key={d} type="button" className={s.phim} disabled={khoa} onClick={() => onSo(d)}>{d}</button>
      ))}
      <button type="button" className={cx(s.phim, s.phimXoa)} disabled={khoa} onClick={onXoa} aria-label="Xoá">⌫</button>
    </div>
  );
}

/* ─────────── 1. Bó que tính ─────────── */

export function ManBoQue({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauBoQue>) {
  const c = Math.floor(cau.so / 10);
  const d = cau.so % 10;
  const [bo, setBo] = useState(cau.boSan);
  const [roi, setRoi] = useState(cau.so - cau.boSan * 10);
  const [o, setO] = useState<[string, string, string]>(['', '', '']);
  const xongBo = roi < 10;
  const oDangDien = o[0] === '' ? 0 : o[1] === '' ? 1 : 2;

  const boThem = () => {
    if (roi < 10) {
      nhac(`Chỉ còn ${roi} que rời, chưa đủ 10 que để bó. Giờ con điền số nhé.`);
      return;
    }
    setBo((b) => b + 1);
    setRoi((r) => r - 10);
    speakText(`${bo + 1} bó. ${bo + 1} chục.`);
  };

  const dien = (ch: string) => {
    if (!xongBo) {
      nhac('Con bó hết các que thành bó 10 que trước nhé.');
      return;
    }
    const moi: [string, string, string] = [...o];
    if (oDangDien < 2) moi[oDangDien] = ch;
    else if (moi[2].length < 2) moi[2] += ch;
    setO(moi);
    if (moi[2].length === 2) {
      if (moi[0] === String(c) && moi[1] === String(d) && moi[2] === String(cau.so)) onDung();
      else {
        onSai();
        setO([moi[0] === String(c) ? moi[0] : '', moi[1] === String(d) ? moi[1] : '', '']);
      }
    }
  };
  const xoa = () => {
    const moi: [string, string, string] = [...o];
    if (moi[2]) moi[2] = moi[2].slice(0, -1);
    else if (moi[1]) moi[1] = '';
    else moi[0] = '';
    setO(moi);
  };

  return (
    <div className={s.manCot}>
      <div className={s.khayQue}>
        <div className={s.nhomQue}>
          {Array.from({ length: bo }, (_, i) => (
            <span key={i} className={cx(s.bo, i === bo - 1 && i >= cau.boSan && s.nay)}><BoQue h={70} /></span>
          ))}
        </div>
        <div className={s.queRoi}>
          {Array.from({ length: roi }, (_, i) => (
            <span key={i} className={cx(goiY >= 1 && !xongBo && i < 10 && s.queSang)}><Que h={56} /></span>
          ))}
        </div>
      </div>
      <div className={s.hangNgang}>
        <button type="button" className={cx(s.nutTo, xongBo && s.nutMo)} disabled={khoa} onClick={boThem}>
          Bó 10 que
        </button>
        <span className={s.demBo}>{bo} bó · {roi} que rời</span>
      </div>
      <div className={cx(s.phepDien, !xongBo && s.mo)}>
        <span className={cx(s.oSo, oDangDien === 0 && xongBo && s.oDang)}>{o[0] || (goiY >= 3 ? <i>{c}</i> : '')}</span> chục
        <span className={cx(s.oSo, oDangDien === 1 && s.oDang)}>{o[1] || (goiY >= 3 ? <i>{d}</i> : '')}</span> đơn vị =
        <span className={cx(s.oSo, s.oRong, oDangDien === 2 && s.oDang)}>{o[2] || (goiY >= 3 ? <i>{cau.so}</i> : '')}</span>
      </div>
      <BanPhim onSo={dien} onXoa={xoa} khoa={khoa} />
    </div>
  );
}

/* ─────────── 2. Thẻ đọc số ─────────── */

export function ManTheDoc({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauTheDoc>) {
  const [bo, setBo] = useState<string[]>([]);
  const chon = (x: string) => {
    if (khoa || bo.includes(x)) return;
    if (x === cau.dung) onDung();
    else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };
  return (
    <div className={s.manCot}>
      {cau.kieu === 'so-ra-chu' ? (
        <div className={s.theLon}>{cau.so}</div>
      ) : (
        <button type="button" className={s.theNghe} onClick={() => speakText(docSo(cau.so))}>
          <Loa size={34} /> <span>{docSo(cau.so)}</span>
        </button>
      )}
      <div className={cau.kieu === 'so-ra-chu' ? s.theChuCot : s.theSoHang}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            disabled={khoa || bo.includes(x)}
            className={cx(
              cau.kieu === 'so-ra-chu' ? s.theChu : s.theSo,
              bo.includes(x) && s.mo,
              goiY >= 3 && x === cau.dung && s.chiRa,
              khoa && x === cau.dung && s.dung,
            )}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 3. Cá sấu háu ăn ─────────── */

function SoTach({ n, sangChuc }: { n: number; sangChuc: boolean }) {
  const t = String(n);
  return (
    <span className={s.soCaSau}>
      <span className={cx(sangChuc && s.gachChuc)}>{t[0]}</span>
      <span>{t.slice(1)}</span>
    </span>
  );
}

export function ManCaSau({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauCaSau>) {
  const [bo, setBo] = useState<Dau[]>([]);
  const [daChon, setDaChon] = useState<Dau | null>(null);
  const chon = (x: Dau) => {
    if (khoa || bo.includes(x)) return;
    if (x === cau.dung) {
      setDaChon(x);
      onDung();
    } else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };
  const caSau = anh['dong-vat:crocodile'];
  return (
    <div className={s.manCot}>
      {caSau && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={caSau} alt="Cá sấu" className={s.anhCaSau} draggable={false} />
      )}
      <div className={s.soSanh}>
        <SoTach n={cau.a} sangChuc={goiY >= 1} />
        <span className={cx(s.oDau, !!daChon && s.oDauXong)}>
          {daChon ? <MiengCaSau dau={daChon} size={84} /> : '?'}
        </span>
        <SoTach n={cau.b} sangChuc={goiY >= 1} />
      </div>
      <div className={s.hangDau}>
        {(['>', '<', '='] as Dau[]).map((x) => (
          <button
            key={x}
            type="button"
            disabled={khoa || bo.includes(x)}
            className={cx(s.nutDau, bo.includes(x) && s.mo, goiY >= 3 && x === cau.dung && s.chiRa)}
            onClick={() => chon(x)}
            aria-label={x === '>' ? 'lớn hơn' : x === '<' ? 'bé hơn' : 'bằng'}
          >
            <MiengCaSau dau={x} size={58} />
            <b>{x}</b>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 4. Xếp toa tàu ─────────── */

const MAU_TOA = ['#f97316', '#0ea5e9', '#a855f7', '#eab308', '#14b8a6'];

function Toa({ n, i }: { n: number; i: number }) {
  return (
    <span className={s.toa} style={{ background: MAU_TOA[i % MAU_TOA.length] }}>
      <b>{n}</b>
      <BanhXe />
    </span>
  );
}

export function ManToaTau({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauToaTau>) {
  const [noi, setNoi] = useState<number[]>([]);
  const [rung, setRung] = useState<number | null>(null);
  const tang = [...cau.so].sort((a, b) => a - b);
  const can =
    cau.kieu === 'xep' ? tang[noi.length] : cau.kieu === 'lon-nhat' ? tang[tang.length - 1] : tang[0];

  const cham = (n: number) => {
    if (khoa || noi.includes(n)) return;
    if (n !== can) {
      setRung(n);
      window.setTimeout(() => setRung(null), 500);
      onSai();
      return;
    }
    const moi = [...noi, n];
    setNoi(moi);
    if (cau.kieu !== 'xep' || moi.length === cau.so.length) onDung();
    else speakText(String(n));
  };

  return (
    <div className={s.manCot}>
      <div className={cx(s.duongRay, khoa && cau.kieu === 'xep' && s.tauChay)}>
        <span className={s.dauTau}><DauTau /></span>
        {cau.kieu === 'xep'
          ? cau.so.map((_, i) =>
              noi[i] !== undefined ? (
                <Toa key={i} n={noi[i]} i={cau.so.indexOf(noi[i])} />
              ) : (
                <span key={i} className={s.choToa} />
              ),
            )
          : null}
      </div>
      <div className={s.sanGa}>
        {cau.so.map((n, i) =>
          noi.includes(n) && cau.kieu === 'xep' ? (
            <span key={n} className={s.toaTrong} />
          ) : (
            <button
              key={n}
              type="button"
              disabled={khoa}
              className={cx(s.nutToa, rung === n && s.rung, goiY >= 3 && n === can && s.chiRa, khoa && n === can && s.dung)}
              onClick={() => cham(n)}
            >
              <Toa n={n} i={i} />
            </button>
          ),
        )}
      </div>
      {cau.kieu === 'xep' && <p className={s.chuThich}>bé → lớn</p>}
    </div>
  );
}

/* ─────────── 5. Bảng số bị lá che ─────────── */

export function ManBangSo({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauBangSo>) {
  const [nhap, setNhap] = useState('');
  const dai = String(cau.hoi).length;
  const hangHoi = Math.floor((cau.hoi - cau.hangDau) / 10);
  const cotHoi = (cau.hoi - cau.hangDau) % 10;
  const dien = (ch: string) => {
    if (khoa || nhap.length >= dai) return;
    const moi = nhap + ch;
    setNhap(moi);
    if (moi.length === dai) {
      if (Number(moi) === cau.hoi) onDung();
      else {
        onSai();
        window.setTimeout(() => setNhap(''), 500);
      }
    }
  };
  return (
    <div className={s.manCot}>
      <div className={s.bangSo}>
        {Array.from({ length: cau.soHang * 10 }, (_, k) => {
          const n = cau.hangDau + k;
          const hang = Math.floor(k / 10);
          const cot = k % 10;
          const laHoi = n === cau.hoi;
          const biChe = cau.la.includes(n) && !(laHoi && khoa);
          return (
            <span
              key={n}
              className={cx(
                s.oBang,
                goiY >= 2 && (hang === hangHoi || cot === cotHoi) && s.oDanh,
                laHoi && khoa && s.dung,
              )}
            >
              {biChe ? (
                <span className={cx(s.la, laHoi && s.laHoi)}>
                  <La sang={laHoi} />
                  {laHoi && goiY >= 3 && <i className={s.soMo}>{n}</i>}
                </span>
              ) : (
                n
              )}
            </span>
          );
        })}
      </div>
      <div className={s.hangNgang}>
        <span className={s.chuThich}>Lá sáng che số:</span>
        <span className={cx(s.oSo, s.oRong, s.oDang)}>{nhap}</span>
      </div>
      <BanPhim onSo={dien} onXoa={() => setNhap((x) => x.slice(0, -1))} khoa={khoa} />
    </div>
  );
}

/* ─────────── 6. Ếch nhảy tia số ─────────── */

export function ManEch({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauEch>) {
  const [bo, setBo] = useState<number[]>([]);
  const ech = anh['dong-vat:frog'];
  const viTri = (khoa ? cau.hoi : cau.ech) - cau.dau; // 0..6
  const chon = (x: number) => {
    if (khoa || bo.includes(x)) return;
    if (x === cau.hoi) onDung();
    else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };
  return (
    <div className={s.manCot}>
      <div className={s.hoNuoc}>
        <div className={s.tiaSo}>
          {Array.from({ length: 7 }, (_, i) => {
            const n = cau.dau + i;
            const trong = n === cau.hoi && !khoa;
            return (
              <span key={n} className={s.oSen}>
                <span className={s.laSen}><LaSen /></span>
                <b className={cx(s.soSen, trong && s.senTrong, goiY >= 2 && (n === cau.ech) && s.senSang)}>
                  {trong ? (goiY >= 3 ? <i>{n}</i> : '?') : n}
                </b>
              </span>
            );
          })}
          <span className={s.ech} style={{ left: `calc(${(viTri + 0.5) * (100 / 7)}% )` }}>
            {ech ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={ech} alt="Ếch" draggable={false} />
            ) : (
              <Ech />
            )}
          </span>
        </div>
      </div>
      <div className={s.hangDau}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            disabled={khoa || bo.includes(x)}
            className={cx(s.nutDa, bo.includes(x) && s.mo, goiY >= 3 && x === cau.hoi && s.chiRa, khoa && x === cau.hoi && s.dung)}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}
