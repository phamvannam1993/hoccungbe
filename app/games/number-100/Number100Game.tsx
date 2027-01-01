'use client';

// "Số đến 100" — Chủ đề 5 Toán 1 (Bài 21–23). Trang chọn màn + 6 màn, mỗi màn 5 câu.
// Sai không bị phạt: Hổ nhắc cách làm (2 mức), tới lần sai thứ 3 thì màn chỉ ra đáp án cho bé làm theo.

import { useEffect, useRef, useState } from 'react';
import { MAN, SO_CAU, raCau, tinhSao, type Cau, type MaMan } from './data';
import { ManBangSo, ManBoQue, ManCaSau, ManEch, ManTheDoc, ManToaTau } from './Man';
import { BieuTuongMan, Loa, Sao } from './Tranh';
import { speakText, stopSpeaking, unlockAudio } from '../../components/edu/utils/speech';
import { useVocabImages } from '../../components/edu/utils/vocabImages';
import { useThuongSao } from '../../lib/useThuongSao';
import s from './Number100Game.module.css';

const KHOA_LUU = 'so-den-100:sao';
const HO = '/icons/khao_sat/15_tiger_mascot.webp';
const CHAO = 'Chọn một màn để chơi nhé! Mỗi màn có 5 câu.';

type TrangThai = 'lam' | 'dung' | 'xong';

function docLuu(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(KHOA_LUU) || '{}');
  } catch {
    return {};
  }
}

export default function Number100Game() {
  const anh = useVocabImages();
  const [man, setMan] = useState<MaMan | null>(null);
  const [ds, setDs] = useState<Cau[]>([]);
  const [i, setI] = useState(0);
  const [goiY, setGoiY] = useState(0);
  const [soSai, setSoSai] = useState(0);
  const [trangThai, setTrangThai] = useState<TrangThai>('lam');
  const [loi, setLoi] = useState(CHAO);
  const [vui, setVui] = useState(false);
  const [sao, setSao] = useState<Record<string, number>>({});
  const [lanChoi, setLanChoi] = useState(0);
  const hen = useRef<number | undefined>(undefined);
  const vaoManRef = useRef<(ma: MaMan) => void>(() => {});

  useThuongSao(trangThai === 'xong');

  useEffect(() => {
    const t = window.setTimeout(() => {
      setSao(docLuu());
      // Vào từ trang bài học: /tro-choi/so-den-100?man=ca-sau → mở thẳng màn đó.
      const ma = new URLSearchParams(window.location.search).get('man');
      if (ma && MAN.some((m) => m.ma === ma)) vaoManRef.current(ma as MaMan);
    }, 0);
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
      window.clearTimeout(hen.current);
    };
  }, []);

  const cau = ds[i];
  const thongTin = MAN.find((m) => m.ma === man);

  const noi = (t: string, coVui = false) => {
    setLoi(t);
    setVui(coVui);
    speakText(t);
  };

  const vaoMan = (ma: MaMan) => {
    unlockAudio();
    window.clearTimeout(hen.current);
    const moi = raCau(ma);
    setMan(ma);
    setDs(moi);
    setI(0);
    setGoiY(0);
    setSoSai(0);
    setTrangThai('lam');
    setLanChoi((x) => x + 1);
    noi(moi[0].de);
  };

  useEffect(() => {
    vaoManRef.current = vaoMan;
  });

  const veBang = () => {
    window.clearTimeout(hen.current);
    stopSpeaking();
    setMan(null);
    setTrangThai('lam');
    setLoi(CHAO);
    setVui(false);
  };

  const onDung = () => {
    if (!cau || trangThai !== 'lam') return;
    setTrangThai('dung');
    noi(cau.khen, true);
    hen.current = window.setTimeout(() => {
      if (i + 1 < ds.length) {
        setI(i + 1);
        setGoiY(0);
        setTrangThai('lam');
        noi(ds[i + 1].de);
      } else {
        const d = tinhSao(soSai);
        const luu = { ...docLuu(), [man as string]: Math.max(d, docLuu()[man as string] || 0) };
        try { localStorage.setItem(KHOA_LUU, JSON.stringify(luu)); } catch { /* bỏ qua */ }
        setSao(luu);
        setTrangThai('xong');
        noi(d === 3 ? 'Tuyệt vời! Con được 3 sao!' : d === 2 ? 'Giỏi lắm! Con được 2 sao. Chơi lại để lấy 3 sao nhé!' : 'Con làm xong rồi! Chơi lại để được nhiều sao hơn nhé!', true);
      }
    }, 2600);
  };

  const onSai = () => {
    if (!cau || trangThai !== 'lam') return;
    const g = Math.min(3, goiY + 1);
    setGoiY(g);
    setSoSai((x) => x + 1);
    noi(g <= 2 ? `Thử lại nhé. ${cau.goiY[g - 1]}` : 'Hổ chỉ cho con rồi đó, con làm theo nhé!');
  };

  const nhac = (t: string) => noi(t);

  const props = { goiY, khoa: trangThai !== 'lam', onDung, onSai, nhac, anh };
  const khoaCau = `${lanChoi}-${i}`;

  const saoXong = tinhSao(soSai);
  const chiSo = man ? MAN.findIndex((m) => m.ma === man) : -1;

  return (
    <div className={s.app}>
      <div className={s.khung}>
        <header className={s.dau}>
          {man ? (
            <button type="button" className={s.nutVe} onClick={veBang}>‹ Chọn màn</button>
          ) : (
            <span className={s.nhanChuDe}>Toán 1 · Chủ đề 5</span>
          )}
          <h1 className={s.tieuDe}>{thongTin ? thongTin.ten : 'Số đến 100'}</h1>
          {man && trangThai !== 'xong' ? (
            <div className={s.cham} aria-label={`Câu ${i + 1} trên ${SO_CAU}`}>
              {Array.from({ length: SO_CAU }, (_, k) => (
                <span key={k} className={k < i || (k === i && trangThai === 'dung') ? s.chamXong : k === i ? s.chamDang : ''} />
              ))}
            </div>
          ) : (
            <span className={s.nhanBai}>{thongTin ? thongTin.bai : 'Bài 21–23'}</span>
          )}
        </header>

        <div className={s.ho}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HO} alt="Hổ con" className={vui ? s.hoVui : ''} draggable={false} />
          <div className={s.bong}>
            <span>{loi}</span>
            {man && cau && trangThai === 'lam' && (
              <button type="button" className={s.nutLoa} onClick={() => speakText(cau.de)} aria-label="Nghe lại đề">
                <Loa />
              </button>
            )}
          </div>
        </div>

        {!man && (
          <div className={s.luoiMan}>
            {MAN.map((m) => (
              <button key={m.ma} type="button" className={s.theMan} style={{ ['--mau' as string]: m.mau }} onClick={() => vaoMan(m.ma)}>
                <span className={s.baiMan}>{m.bai}</span>
                <span className={s.hinhMan}><BieuTuongMan ma={m.ma} /></span>
                <b>{m.ten}</b>
                <small>{m.moTa}</small>
                <span className={s.saoMan}>
                  {[1, 2, 3].map((k) => <Sao key={k} sang={(sao[m.ma] || 0) >= k} size={22} />)}
                </span>
              </button>
            ))}
          </div>
        )}

        {man && cau && trangThai !== 'xong' && (
          <div className={s.vung} key={khoaCau}>
            {cau.loai === 'bo-que' && <ManBoQue cau={cau} {...props} />}
            {cau.loai === 'the-doc' && <ManTheDoc cau={cau} {...props} />}
            {cau.loai === 'ca-sau' && <ManCaSau cau={cau} {...props} />}
            {cau.loai === 'toa-tau' && <ManToaTau cau={cau} {...props} />}
            {cau.loai === 'bang-so' && <ManBangSo cau={cau} {...props} />}
            {cau.loai === 'ech-nhay' && <ManEch cau={cau} {...props} />}
          </div>
        )}

        {man && trangThai === 'xong' && (
          <div className={s.ketQua}>
            <div className={s.saoLon}>
              {[1, 2, 3].map((k) => <Sao key={k} sang={saoXong >= k} size={72} />)}
            </div>
            <p>{soSai === 0 ? 'Không sai câu nào!' : `Con đã làm xong ${SO_CAU} câu.`}</p>
            <div className={s.hangNgang}>
              <button type="button" className={s.nutTo} onClick={() => vaoMan(man)}>Chơi lại</button>
              {chiSo < MAN.length - 1 && (
                <button type="button" className={`${s.nutTo} ${s.nutXanh}`} onClick={() => vaoMan(MAN[chiSo + 1].ma)}>
                  Màn tiếp: {MAN[chiSo + 1].ten}
                </button>
              )}
              <button type="button" className={`${s.nutTo} ${s.nutNhat}`} onClick={veBang}>Chọn màn</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
