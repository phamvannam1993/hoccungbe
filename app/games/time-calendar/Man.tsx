'use client';

// Năm màn của Chủ đề 8. Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useState } from 'react';
import { cx, khungCss as k, type PropsMan } from '../_khung/KhungTroChoi';
import { speakText } from '../../components/edu/utils/speech';
import {
  THU, THU_NGAN, soNgayThang, tenLech, thu, thuCuaNgay, thuNgayMot,
  type Cau, type CauDongHo, type CauLich, type CauMotNgay, type CauTau, type CauToLich, type KimDh, type MatDh, type Viec, type ViecNgay,
} from './data';
import { DauTau, DongHo, DongHoSo, HinhViec, Troi } from './Tranh';
import s from './TimeCalendarGame.module.css';

const m7 = (n: number) => ((n % 7) + 7) % 7;
/** Kiểu mặt / kim của câu → props cho DongHo. */
const mat = (c: MatDh) => ({ itSo: c.itSo, khongSo: c.khongSo, donSac: c.donSac });

/** Lưới 4 đồng hồ để chạm; đúng là đồng hồ chỉ `gio` mà không đổi kim (duy nhất). */
function LuoiDongHo({ dhs, gio, m, goiY, khoa, onDung, onSai }: {
  dhs: KimDh[]; gio: number; m: MatDh; goiY: number; khoa: boolean; onDung: () => void; onSai: () => void;
}) {
  const dung = dhs.findIndex((d) => d.gio === gio && !d.doiKim);
  const { bo, da, chon } = useChon(dung, khoa, onDung, onSai);
  return (
    <div className={cx(s.luoiDongHo, dhs.length > 3 && s.luoiDongHo4)}>
      {dhs.map((d, i) => (
        <button
          key={`${d.gio}-${d.doiKim ? 1 : 0}`}
          type="button"
          className={cx(s.oDongHo, bo.includes(i) && k.mo, goiY >= 3 && i === dung && !khoa && k.chiRa, da === i && s.daNoi)}
          disabled={khoa || bo.includes(i)}
          onClick={() => chon(i)}
          aria-label={`Đồng hồ ${i + 1}`}
        >
          <DongHo gio={d.gio} doiKim={d.doiKim} size={112} nho {...mat(m)} kimSang={goiY >= 1 && da === null && !m.donSac} lopKimSang={s.nhapNhay} />
        </button>
      ))}
    </div>
  );
}

/** Nút chọn dạng viên thuốc như bản vẽ; sai thì mờ đi (không đỏ), gợi ý mức 3 thì nhấp nháy. */
function NutChon({ nhan, bo, chiRa, dung, khoa, onChon }: { nhan: string; bo: boolean; chiRa: boolean; dung: boolean; khoa: boolean; onChon: () => void }) {
  return (
    <button type="button" disabled={khoa || bo} className={cx(s.vien, bo && k.mo, chiRa && k.chiRa, dung && s.vienDung)} onClick={onChon}>
      {nhan}
    </button>
  );
}

/** Dùng chung cho câu chọn 1 trong vài đáp án số. */
function useChon(dung: number, khoa: boolean, onDung: () => void, onSai: () => void) {
  const [bo, setBo] = useState<number[]>([]);
  const [da, setDa] = useState<number | null>(null);
  const chon = (x: number) => {
    if (khoa || bo.includes(x)) return;
    if (x === dung) {
      setDa(x);
      onDung();
    } else {
      setBo((b) => [...b, x]);
      onSai();
    }
  };
  return { bo, da, chon };
}

/* ─────────── 1. Đồng hồ của Hổ ─────────── */

function DongHoDoc({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauDongHo>) {
  const kimDai = cau.kieu === 'kim-dai';
  const dapAn = kimDai ? 12 : cau.gio;
  const { bo, da, chon } = useChon(dapAn, khoa, onDung, onSai);
  return (
    <div className={s.hangDongHo}>
      <div className={s.dongHoTo}>
        <DongHo gio={cau.gio} {...mat(cau)} kimSang={!kimDai && goiY >= 1 && da === null} lopKimSang={s.nhapNhay}
          sang={cau.itSo && goiY >= 2 && da === null ? cau.gio : null} lopSoSang={s.nhapNhay} />
      </div>
      <div className={s.cotVien}>
        {cau.chon.map((h) => (
          <NutChon key={h} nhan={kimDai ? `Số ${h}` : `${h} giờ`} bo={bo.includes(h)} chiRa={goiY >= 3 && h === dapAn} dung={da === h} khoa={khoa} onChon={() => chon(h)} />
        ))}
      </div>
    </div>
  );
}

function DongHoQuay({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauDongHo>) {
  const [gio, setGio] = useState(cau.chon[0]);
  const [keo, setKeo] = useState(false);
  const [rung, setRung] = useState(false);
  const h = Math.round(gio) % 12 || 12;
  const tha = () => {
    if (!keo) return;
    setKeo(false);
    setGio(h);
    speakText(`${h} giờ`);
  };
  const xong = () => {
    if (khoa) return;
    if (h === cau.gio) onDung();
    else {
      setRung(true);
      window.setTimeout(() => setRung(false), 500);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      {cau.dongHoSo && <div className={s.dongHoSo}><DongHoSo gio={cau.gio} size={170} /></div>}
      <div className={cx(s.dongHoTo, s.dongHoKeo, rung && k.rung, khoa && s.dongHoXong)}>
        <DongHo
          gio={gio}
          dangKeo={keo}
          {...mat(cau)}
          kimSang={goiY >= 1 && !khoa}
          sang={goiY >= 3 && !khoa ? cau.gio : null}
          lopKimSang={s.nhapNhay}
          lopSoSang={s.nhapNhay}
          onKeo={khoa ? undefined : (g) => { setKeo(true); setGio(g); }}
          onTha={tha}
        />
      </div>
      <p className={k.chuThich}>{cau.donSac ? 'Kéo kim ngắn, hoặc chạm vào vạch.' : cau.itSo ? 'Kéo kim ngắn màu hồng, hoặc chạm vào vạch.' : 'Kéo kim ngắn màu hồng, hoặc chạm vào số.'}</p>
      <div className={k.hangNgang}>
        <span className={s.gioDang}>{h} giờ</span>
        <button type="button" className={cx(k.nutTo, k.nutXanh)} disabled={khoa} onClick={xong}>Xong</button>
      </div>
    </div>
  );
}

/** Chạm vào đồng hồ đúng trong 4 cái (đề bằng lời, bằng đồng hồ số, hoặc câu suy luận). */
function DongHoChon({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauDongHo>) {
  return (
    <div className={k.manCot}>
      {cau.dongHoSo ? <div className={s.dongHoSo}><DongHoSo gio={cau.gio} size={170} /></div> : cau.nhan && <p className={s.cauViec}>{cau.nhan}</p>}
      <LuoiDongHo dhs={cau.dhs ?? []} gio={cau.gio} m={cau} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} />
    </div>
  );
}

export function ManDongHo(p: PropsMan<CauDongHo>) {
  return p.cau.kieu === 'quay' ? <DongHoQuay {...p} /> : p.cau.kieu === 'chon' ? <DongHoChon {...p} /> : <DongHoDoc {...p} />;
}

/* ─────────── 2. Một ngày của Hổ ─────────── */

function TheViec({ v, anh }: { v: Viec; anh: Record<string, string> }) {
  const url = anh[v.anh];
  return (
    <>
      <span className={s.anhViec}>
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" draggable={false} />
        ) : (
          <HinhViec ve={v.ve} size={56} />
        )}
      </span>
      <b>{v.viec}</b>
      <small>{v.gio} giờ {v.buoi}</small>
    </>
  );
}

function MotNgayNoi({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<Extract<CauMotNgay, { kieu: 'noi' }>>) {
  // noi[c] = chỉ số việc đã nối với đồng hồ ở cột c.
  const [noi, setNoi] = useState<Record<number, number>>({});
  const [chonDH, setChonDH] = useState<number | null>(null);
  const [chonViec, setChonViec] = useState<number | null>(null);
  const [rung, setRung] = useState<number | null>(null);
  const daNoiViec = Object.values(noi);

  const thuNoi = (c: number, v: number) => {
    setChonDH(null);
    setChonViec(null);
    if (cau.thuTuDongHo[c] === v) {
      const moi = { ...noi, [c]: v };
      setNoi(moi);
      if (Object.keys(moi).length === 3) onDung();
      else speakText(`${cau.viec[v].gio} giờ, Hổ ${cau.viec[v].viec}.`);
    } else {
      setRung(v);
      window.setTimeout(() => setRung(null), 500);
      onSai();
    }
  };
  const chamDH = (c: number) => {
    if (khoa || noi[c] !== undefined) return;
    if (chonViec !== null) thuNoi(c, chonViec);
    else setChonDH(c);
  };
  const chamViec = (v: number) => {
    if (khoa || daNoiViec.includes(v)) return;
    speakText(`${cau.viec[v].gio} giờ ${cau.viec[v].buoi}, Hổ ${cau.viec[v].viec}.`);
    if (chonDH !== null) thuNoi(chonDH, v);
    else setChonViec(v);
  };
  // Gợi ý mức 3: chỉ cặp đầu tiên chưa nối (theo đồng hồ đang chọn nếu có).
  const cChi = goiY >= 3 ? (chonDH ?? [0, 1, 2].find((c) => noi[c] === undefined) ?? null) : null;
  const vChi = cChi !== null ? cau.thuTuDongHo[cChi] : null;
  const viTriViec = (v: number) => v; // thẻ việc xếp theo thứ tự trong ngày

  return (
    <div className={s.noiKhung}>
      <div className={s.hang3}>
        {[0, 1, 2].map((c) => (
          <button
            key={c}
            type="button"
            className={cx(s.oDongHo, chonDH === c && s.dangChon, noi[c] !== undefined && s.daNoi, cChi === c && k.chiRa)}
            disabled={khoa}
            onClick={() => chamDH(c)}
            aria-label={`Đồng hồ ${c + 1}`}
          >
            <DongHo gio={cau.viec[cau.thuTuDongHo[c]].gio} size={112} nho {...mat(cau)} />
          </button>
        ))}
      </div>
      <svg className={s.day} viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden>
        {[0, 1, 2].map((c) =>
          noi[c] !== undefined ? (
            <line key={c} x1={50 + c * 100} y1="2" x2={50 + viTriViec(noi[c]) * 100} y2="98" stroke="#ff5c92" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ) : null,
        )}
        {chonDH !== null && <circle cx={50 + chonDH * 100} cy="6" r="4" fill="#ff5c92" />}
      </svg>
      <div className={s.hang3}>
        {cau.viec.map((v, i) => (
          <button
            key={v.viec}
            type="button"
            className={cx(s.theViec, chonViec === i && s.dangChon, daNoiViec.includes(i) && s.daNoi, rung === i && k.rung, vChi === i && k.chiRa)}
            disabled={khoa}
            onClick={() => chamViec(i)}
          >
            <TheViec v={v} anh={anh} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Chạm vào đồng hồ chỉ giờ Hổ làm việc đó (4 đồng hồ; giờ cho bằng lời hoặc bằng đồng hồ số). */
function MotNgayDongHo({ cau, goiY, khoa, onDung, onSai }: PropsMan<Extract<CauMotNgay, { kieu: 'dong-ho-viec' }>>) {
  const h = cau.viecNgay.gio;
  return (
    <div className={k.manCot}>
      {cau.dongHoSo ? (
        <div className={s.hangSo}>
          <p className={s.cauViec}>Hổ {cau.viecNgay.viec} lúc</p>
          <DongHoSo gio={h} size={130} />
          <p className={s.cauViec}><b>buổi {cau.viecNgay.buoi}</b></p>
        </div>
      ) : (
        <p className={s.cauViec}>Hổ {cau.viecNgay.viec} lúc <b>{h} giờ {cau.viecNgay.buoi}</b></p>
      )}
      <LuoiDongHo dhs={cau.dhs} gio={h} m={cau} goiY={goiY} khoa={khoa} onDung={onDung} onSai={onSai} />
    </div>
  );
}

/** Xếp 3–4 thẻ việc theo thứ tự trong ngày: chạm lần lượt từ việc sớm nhất. */
function MotNgaySapXep({ cau, goiY, khoa, onDung, onSai }: PropsMan<Extract<CauMotNgay, { kieu: 'sap-xep' }>>) {
  const [da, setDa] = useState<number[]>([]);
  const [rung, setRung] = useState<number | null>(null);
  const tiep = cau.thuTu[da.length];
  const cham = (i: number) => {
    if (khoa || da.includes(i)) return;
    if (i === tiep) {
      const moi = [...da, i];
      setDa(moi);
      if (moi.length === cau.viecs.length) onDung();
      else speakText(`${cau.viecs[i].gio} giờ ${cau.viecs[i].buoi}, ${cau.viecs[i].viec}.`);
    } else {
      setRung(i);
      window.setTimeout(() => setRung(null), 500);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <div className={cx(s.luoiDongHo, cau.viecs.length > 3 && s.luoiDongHo4)}>
        {cau.viecs.map((v, i) => (
          <button
            key={v.viec}
            type="button"
            className={cx(s.theViec, s.theXep, da.includes(i) && s.daNoi, rung === i && k.rung, goiY >= 3 && i === tiep && !khoa && k.chiRa)}
            disabled={khoa}
            onClick={() => cham(i)}
          >
            {da.includes(i) && <i className={s.soThuTu}>{da.indexOf(i) + 1}</i>}
            <DongHo gio={v.gio} size={100} nho {...mat(cau)} />
            <b>{v.viec}</b>
            <small className={cx(goiY >= 1 && s.buoiSang)}>buổi {v.buoi}</small>
          </button>
        ))}
      </div>
      {goiY >= 1 && <p className={cx(k.chuThich, k.hienRa)}>Sáng → trưa → chiều → tối</p>}
    </div>
  );
}

/** Chọn tranh đúng cả giờ lẫn buổi: đồng hồ + bầu trời sáng / tối. */
function MotNgayBuoi({ cau, goiY, khoa, onDung, onSai }: PropsMan<Extract<CauMotNgay, { kieu: 'buoi' }>>) {
  const { bo, da, chon } = useChon(cau.dung, khoa, onDung, onSai);
  return (
    <div className={k.manCot}>
      <p className={s.cauViec}>Hổ {cau.viecNgay.viec} lúc <b>{cau.viecNgay.gio} giờ {cau.viecNgay.buoi}</b></p>
      <div className={cx(s.luoiDongHo, s.luoiDongHo4)}>
        {cau.the.map((t, i) => (
          <button
            key={`${t.gio}-${t.dem ? 1 : 0}`}
            type="button"
            className={cx(s.oDongHo, s.oBuoi, bo.includes(i) && k.mo, goiY >= 3 && i === cau.dung && !khoa && k.chiRa, da === i && s.daNoi)}
            disabled={khoa || bo.includes(i)}
            onClick={() => chon(i)}
            aria-label={`Tranh ${i + 1}`}
          >
            <Troi dem={t.dem} size={96} />
            <DongHo gio={t.gio} size={100} nho {...mat(cau)} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** Hai việc, mỗi việc một đồng hồ và buổi: chạm việc Hổ làm trước. */
function MotNgayTruoc({ cau, goiY, khoa, onDung, onSai }: PropsMan<Extract<CauMotNgay, { kieu: 'truoc' }>>) {
  const { bo, da, chon } = useChon(cau.dung, khoa, onDung, onSai);
  const the = (v: ViecNgay, i: number) => (
    <button
      key={v.viec}
      type="button"
      className={cx(s.theViec, s.theTruoc, bo.includes(i) && k.mo, goiY >= 3 && i === cau.dung && !khoa && k.chiRa, da === i && s.daNoi)}
      disabled={khoa || bo.includes(i)}
      onClick={() => chon(i)}
    >
      <DongHo gio={v.gio} size={112} nho {...mat(cau)} />
      <b>{v.viec}</b>
      <small className={cx(goiY >= 1 && s.buoiSang)}>buổi {v.buoi}</small>
    </button>
  );
  return (
    <div className={k.manCot}>
      <div className={s.haiViec}>{cau.cap.map(the)}</div>
      {goiY >= 1 && <p className={cx(k.chuThich, k.hienRa)}>Sáng → trưa → chiều → tối</p>}
    </div>
  );
}

export function ManMotNgay(p: PropsMan<CauMotNgay>) {
  const c = p.cau;
  if (c.kieu === 'noi') return <MotNgayNoi {...p} cau={c} />;
  if (c.kieu === 'truoc') return <MotNgayTruoc {...p} cau={c} />;
  if (c.kieu === 'sap-xep') return <MotNgaySapXep {...p} cau={c} />;
  if (c.kieu === 'buoi') return <MotNgayBuoi {...p} cau={c} />;
  return <MotNgayDongHo {...p} cau={c} />;
}

/* ─────────── 3. Tờ lịch bóc ─────────── */

function ToLich({ mau, tren, so, nhan, nhat }: { mau: string; tren: string; so: number | string; nhan?: string; nhat?: boolean }) {
  return (
    <div className={s.toLich}>
      <div className={s.dauLich} style={{ background: mau }}>
        <i /><i />
        <span>{tren}</span>
      </div>
      <b className={cx(nhat && s.soNhat)}>{so}</b>
      {nhan && <small>{nhan}</small>}
    </div>
  );
}

function HangTuan({ sang, chi, moc }: { sang: number; chi: number | null; moc?: number[] }) {
  return (
    <div className={s.hangTuan}>
      {THU_NGAN.map((t, i) => (
        <span key={t} className={cx(s.chipThu, i === 6 && s.chipCN, i === sang && s.chipNay, moc?.includes(i) && s.chipQua, chi === i && k.chiRa)}>{t}</span>
      ))}
    </div>
  );
}

export function ManToLich({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauToLich>) {
  const thuDich = m7(cau.homNay + cau.lech);
  const thuGoc = m7(cau.homNay + cau.goc);
  const hoiNgay = cau.hoi === 'ngay';
  const dung = hoiNgay ? cau.ngay + cau.lech : thuDich;
  const [rung, setRung] = useState(false);
  const { bo, da, chon } = useChon(dung, khoa, onDung, (() => {
    setRung(true);
    window.setTimeout(() => setRung(false), 500);
    onSai();
  }));
  const goc = <ToLich key="goc" mau="#e8432f" tren={THU[thuGoc]} so={cau.ngay + cau.goc} nhan={tenLech(cau.goc)} />;
  const dich = (
    <div key="dich" className={cx(s.lichDich, rung && k.rung)}>
      <ToLich mau="#2f93ea" tren={THU[thuDich]} so={cau.ngay + cau.lech} nhan={tenLech(cau.lech)} />
      <div className={cx(s.toBoc, da !== null && s.boc)}>
        {hoiNgay
          ? <ToLich mau="#2f93ea" tren={THU[thuDich]} so="?" nhan={tenLech(cau.lech)} nhat />
          : <ToLich mau="#2f93ea" tren="?" so={cau.ngay + cau.lech} nhan={tenLech(cau.lech)} nhat />}
      </div>
    </div>
  );
  const huong = Math.sign(cau.lech - cau.goc);
  const giua = Array.from({ length: Math.abs(cau.lech - cau.goc) - 1 }, (_, i) => m7(thuGoc + huong * (i + 1)));
  const muiTen = (
    <svg key="mt" viewBox="0 0 40 30" className={s.muiTenNho} aria-hidden>
      <path d="M4 15 h28 m-8 -8 l8 8 l-8 8" stroke="#ff5c92" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const hangLich = huong > 0 ? [goc, muiTen, dich] : [dich, muiTen, goc];
  return (
    <div className={k.manCot}>
      <div className={s.banLich}>{hangLich}</div>
      {goiY >= 1 && (
        <div className={k.hienRa}>
          <HangTuan sang={thuGoc} moc={goiY >= 2 ? giua : undefined} chi={goiY >= 3 ? thuDich : null} />
        </div>
      )}
      <div className={k.hangNgang}>
        {cau.chon.map((x) => (
          <NutChon key={x} nhan={hoiNgay ? `Ngày ${x}` : THU[x]} bo={bo.includes(x)} chiRa={goiY >= 3 && x === dung} dung={da === x} khoa={khoa} onChon={() => chon(x)} />
        ))}
      </div>
    </div>
  );
}

/* ─────────── 4. Tàu bảy ngày ─────────── */

const MAU_TOA = ['#ffc531', '#1fb487', '#2f93ea', '#ff8a3d', '#9157d6', '#ff6233', '#ff5c92'];

export function ManTau({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauTau>) {
  const { bo, da, chon } = useChon(cau.dung, khoa, onDung, onSai);
  return (
    <div className={k.manCot}>
      <div className={s.duongRay}>
        <div className={cx(s.doanTau, da !== null && s.tauChay)}>
          <span className={s.dauTau}><DauTau /></span>
          {THU_NGAN.map((t, i) => {
            // Toa bị che (bậc cao): toa đáp án có dấu hỏi, các toa che khác để trống.
            const trong = cau.trong.includes(i) && da === null;
            const hoi = i === (cau.kieu === 'thieu' ? cau.moc : cau.dung);
            const moc = i === cau.moc;
            const sang = goiY >= 1 && ((cau.kieu === 'sau' || cau.kieu === 'truoc') ? moc : cau.kieu === 'giua' && (moc || i === m7(cau.moc + 2)));
            return trong ? (
              <span key={t} className={cx(s.toa, s.toaTrong, !hoi && s.toaRong, hoi && goiY >= 3 && k.chiRa)}>{hoi ? '?' : ''}</span>
            ) : (
              <span
                key={t}
                className={cx(s.toa, sang && s.toaSang, cau.trong.includes(i) && k.hienRa)}
                style={{ background: MAU_TOA[i] }}
              >
                {t}
              </span>
            );
          })}
        </div>
      </div>
      <div className={k.hangNgang}>
        {cau.chon.map((x) => (
          <NutChon key={x} nhan={THU[x]} bo={bo.includes(x)} chiRa={goiY >= 3 && x === cau.dung} dung={da === x} khoa={khoa} onChon={() => chon(x)} />
        ))}
      </div>
      <p className={k.chuThich}>T2 là thứ Hai, T3 là thứ Ba… CN là Chủ nhật.</p>
    </div>
  );
}

/* ─────────── 5. Xem lịch tháng ─────────── */

export function ManLich({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauLich>) {
  const chamO = cau.kieu === 'dau-tien' || cau.kieu === 'cuoi-cung' || cau.kieu === 'tuan-sau';
  /** Chỉ một hàng tuần (bậc Dễ, Vừa). */
  const tuan = cau.kieu === 'tuan-thu' || cau.kieu === 'tuan-ngay';
  /** Câu hỏi "ngày n là thứ mấy / tuần sau": moc là một ngày, không phải một thứ. */
  const mocLaNgay = cau.kieu === 'thu-may' || cau.kieu === 'tuan-thu' || cau.kieu === 'tuan-sau';
  const { bo, da, chon } = useChon(cau.dung, khoa, onDung, onSai);
  const [boO, setBoO] = useState<number[]>([]);
  const [rung, setRung] = useState<number | null>(null);
  const [danhDau, setDanhDau] = useState<number[]>([]);
  const [daO, setDaO] = useState<number | null>(null);

  const cot = mocLaNgay ? thuCuaNgay(cau.moc, cau.thang, cau.nam) : cau.moc;
  const sangCot = cau.kieu !== 'so-ngay' && ((mocLaNgay ? goiY >= 2 : goiY >= 1) || (cau.kieu === 'dem-thu' && danhDau.length > 0));

  const cham = (n: number) => {
    if (khoa) return;
    if (chamO) {
      if (boO.includes(n)) return;
      if (n === cau.dung) {
        setDaO(n);
        onDung();
      } else {
        setBoO((b) => [...b, n]);
        setRung(n);
        window.setTimeout(() => setRung(null), 500);
        onSai();
      }
    } else if (cau.kieu === 'dem-thu') {
      if (thuCuaNgay(n, cau.thang, cau.nam) !== cau.moc) return;
      if (!danhDau.includes(n)) {
        const moi = [...danhDau, n];
        setDanhDau(moi);
        speakText(String(moi.length));
      }
    } else {
      speakText(`Ngày ${n}`);
    }
  };

  const soNgay = soNgayThang(cau.thang, cau.nam);
  const o: (number | null)[] = tuan
    ? Array.from({ length: 7 }, (_, i) => (cau.dau ?? 1) + i)
    : [...Array(thuNgayMot(cau.thang, cau.nam)).fill(null), ...Array.from({ length: soNgay }, (_, i) => i + 1)];
  while (o.length % 7) o.push(null);
  const bi = (i: number) => cau.kieu === 'tuan-ngay' && da === null && !!cau.an?.includes(i);

  return (
    <div className={s.hangLich}>
      <div className={s.lichThang}>
        <div className={s.dauThang}>Tháng {cau.thang} năm {cau.nam}</div>
        {tuan && <div className={s.phuDe}>Một tuần trong tháng</div>}
        <div className={s.luoiLich}>
          {THU_NGAN.map((t, i) => (
            <span key={t} className={cx(s.tenCot, i === 6 && s.cn, sangCot && i === cot && s.cotSang)}>{t}</span>
          ))}
          {o.map((n, i) =>
            n === null ? (
              <span key={`r${i}`} className={cx(s.oNgay, s.oTrong, sangCot && i % 7 === cot && s.cotNhat)} />
            ) : bi(i) ? (
              <span key={n} className={cx(s.oNgay, s.oAn, i === cau.moc && s.oAnHoi, goiY >= 3 && i === cau.moc && k.chiRa)}>
                {i === cau.moc ? '?' : ''}
              </span>
            ) : (
              <button
                key={n}
                type="button"
                disabled={khoa || boO.includes(n)}
                className={cx(
                  s.oNgay,
                  i % 7 === 6 && s.cn,
                  sangCot && i % 7 === cot && s.cotNhat,
                  mocLaNgay && goiY >= 1 && n === cau.moc && s.oHoi,
                  cau.kieu === 'tuan-ngay' && cau.an?.includes(i) && k.hienRa,
                  cau.kieu === 'so-ngay' && goiY >= 2 && n === soNgay && s.oHoi,
                  danhDau.includes(n) && s.oDem,
                  boO.includes(n) && k.mo,
                  rung === n && k.rung,
                  chamO && goiY >= 3 && n === cau.dung && k.chiRa,
                  daO === n && s.oDung,
                )}
                onClick={() => cham(n)}
              >
                {n}
                {danhDau.includes(n) && <i>{danhDau.indexOf(n) + 1}</i>}
              </button>
            ),
          )}
        </div>
      </div>
      {!chamO && (
        <div className={s.cotVien}>
          {cau.chon.map((x) => (
            <NutChon
              key={x}
              nhan={cau.kieu === 'dem-thu' || cau.kieu === 'so-ngay' ? `${x} ngày` : cau.kieu === 'tuan-ngay' ? `Ngày ${x}` : THU[x]}
              bo={bo.includes(x)}
              chiRa={goiY >= 3 && x === cau.dung}
              dung={da === x}
              khoa={khoa}
              onChon={() => chon(x)}
            />
          ))}
        </div>
      )}
      {chamO && (
        <p className={cx(k.chuThich, s.loiCham)}>
          Chạm vào ô {cau.kieu === 'dau-tien' ? `${thu(cau.moc)} đầu tiên` : cau.kieu === 'cuoi-cung' ? `${thu(cau.moc)} cuối cùng` : `${thu(cot)} tuần sau`}.
        </p>
      )}
    </div>
  );
}

/* ─────────── chọn màn theo loại câu ─────────── */

export function veCau(cau: Cau, p: PropsMan<Cau>) {
  switch (cau.loai) {
    case 'dong-ho':
      return <ManDongHo {...(p as PropsMan<CauDongHo>)} cau={cau} />;
    case 'mot-ngay':
      return <ManMotNgay {...(p as PropsMan<CauMotNgay>)} cau={cau} />;
    case 'to-lich':
      return <ManToLich {...(p as PropsMan<CauToLich>)} cau={cau} />;
    case 'tau-bay-ngay':
      return <ManTau {...(p as PropsMan<CauTau>)} cau={cau} />;
    default:
      return <ManLich {...(p as PropsMan<CauLich>)} cau={cau} />;
  }
}
