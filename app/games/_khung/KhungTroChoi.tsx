'use client';

// Khung chung cho các trò "nhiều màn" lớp 1 (Số đến 100, Đo độ dài, Giờ và lịch…): trang chọn màn, Hổ đọc đề,
// chặng 5 câu, sai thì Hổ nhắc cách làm (2 mức) rồi màn tự chỉ đáp án (goiY ≥ 3), xong màn 1–3 sao (lưu máy)
// và thưởng sao như các trò khác. Mỗi trò chỉ cần: danh sách màn, hàm sinh câu, và hàm vẽ một câu.
// ?man=<mã> trên URL mở thẳng màn đó (lối vào từ trang bài học).

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { speakText, stopSpeaking, unlockAudio } from '../../components/edu/utils/speech';
import { useVocabImages } from '../../components/edu/utils/vocabImages';
import { useThuongSao } from '../../lib/useThuongSao';
import s from './Khung.module.css';

export const SO_CAU = 5;

export type ThongTinMan = { ma: string; ten: string; bai: string; moTa: string; mau: string };

/** Mọi câu đều có: đề (Hổ đọc), 2 lời gợi ý cách làm, lời khen nêu cách bé đã làm. */
export type CauChung = { de: string; goiY: [string, string]; khen: string };

export type PropsMan<C> = {
  cau: C;
  /** Số lần sai ở câu này (0–3). Từ 3 trở lên: màn tự chỉ ra đáp án cho bé làm theo. */
  goiY: number;
  /** true khi câu đã xong (đang chờ sang câu sau) — khoá mọi nút. */
  khoa: boolean;
  onDung: () => void;
  onSai: () => void;
  /** Hổ nói một câu, không tính là sai. */
  nhac: (loi: string) => void;
  /** Ảnh từ vựng (useVocabImages): 'dong-vat:frog' → URL. Có thể rỗng lúc đầu. */
  anh: Record<string, string>;
};

/** 0 lần sai → 3 sao; 1–3 → 2 sao; nhiều hơn → 1 sao. */
export const tinhSao = (soSai: number) => (soSai === 0 ? 3 : soSai <= 3 ? 2 : 1);

export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(' ');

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

/** Bàn phím số 0–9 + xoá (dùng cho câu gõ số). */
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

/** Lớp dùng chung cho màn: manCot, hangNgang, chuThich, mo, chiRa, dung, rung, hienRa, nutTo, nutXanh, nutNhat, oSo, oRong, oDang. */
export const khungCss = s;

const HO = '/icons/khao_sat/15_tiger_mascot.webp';

function VeCau<C>({ ve, p }: { ve: (cau: C, props: PropsMan<C>) => ReactNode; p: PropsMan<C> }) {
  return <>{ve(p.cau, p)}</>;
}

type Props<C extends CauChung> = {
  /** Khoá localStorage lưu sao từng màn, vd 'do-do-dai:sao'. */
  khoaLuu: string;
  tieuDe: string;
  /** Chữ nhỏ góc trái ở trang chọn màn (vd 'Toán 1 · Chủ đề 6') và góc phải (vd 'Bài 25–28'). */
  nhanTrai: string;
  nhanPhai: string;
  man: ThongTinMan[];
  raCau: (ma: string) => C[];
  veCau: (cau: C, props: PropsMan<C>) => ReactNode;
  bieuTuong: (ma: string) => ReactNode;
  /** Lời chào ở trang chọn màn. */
  chao?: string;
  /** Đọc đề bằng giọng khác (vd tiếng Anh) — mặc định speakText tiếng Việt. */
  doc?: (cau: C) => void;
};

function docLuu(khoa: string): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(khoa) || '{}');
  } catch {
    return {};
  }
}

export default function KhungTroChoi<C extends CauChung>({
  khoaLuu, tieuDe, nhanTrai, nhanPhai, man: dsMan, raCau, veCau, bieuTuong,
  chao = 'Chọn một màn để chơi nhé! Mỗi màn có 5 câu.', doc,
}: Props<C>) {
  const anh = useVocabImages();
  const [man, setMan] = useState<string | null>(null);
  const [ds, setDs] = useState<C[]>([]);
  const [i, setI] = useState(0);
  const [goiY, setGoiY] = useState(0);
  const [soSai, setSoSai] = useState(0);
  const [trangThai, setTrangThai] = useState<'lam' | 'dung' | 'xong'>('lam');
  const [loi, setLoi] = useState(chao);
  const [vui, setVui] = useState(false);
  const [sao, setSao] = useState<Record<string, number>>({});
  const [lanChoi, setLanChoi] = useState(0);
  const hen = useRef<number | undefined>(undefined);
  const vaoManRef = useRef<(ma: string) => void>(() => {});

  useThuongSao(trangThai === 'xong');

  const cau = ds[i];
  const thongTin = dsMan.find((m) => m.ma === man);

  const noi = (t: string, coVui = false) => {
    setLoi(t);
    setVui(coVui);
    speakText(t);
  };
  const docDe = (c: C) => {
    setLoi(c.de);
    setVui(false);
    if (doc) doc(c);
    else speakText(c.de);
  };

  const vaoMan = (ma: string) => {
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
    docDe(moi[0]);
  };

  useEffect(() => {
    vaoManRef.current = vaoMan;
  });

  useEffect(() => {
    const t = window.setTimeout(() => {
      setSao(docLuu(khoaLuu));
      const ma = new URLSearchParams(window.location.search).get('man');
      if (ma && dsMan.some((m) => m.ma === ma)) vaoManRef.current(ma);
    }, 0);
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
      window.clearTimeout(hen.current);
    };
  }, [khoaLuu, dsMan]);

  const veBang = () => {
    window.clearTimeout(hen.current);
    stopSpeaking();
    setMan(null);
    setTrangThai('lam');
    setLoi(chao);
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
        docDe(ds[i + 1]);
      } else {
        const d = tinhSao(soSai);
        const cu = docLuu(khoaLuu);
        const luu = { ...cu, [man as string]: Math.max(d, cu[man as string] || 0) };
        try { localStorage.setItem(khoaLuu, JSON.stringify(luu)); } catch { /* bỏ qua */ }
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

  const props: Omit<PropsMan<C>, 'cau'> = { goiY, khoa: trangThai !== 'lam', onDung, onSai, nhac: (t) => noi(t), anh };
  const saoXong = tinhSao(soSai);
  const chiSo = man ? dsMan.findIndex((m) => m.ma === man) : -1;

  return (
    <div className={s.app}>
      <div className={s.khung}>
        <header className={s.dau}>
          {man ? (
            <button type="button" className={s.nutVe} onClick={veBang}>‹ Chọn màn</button>
          ) : (
            <span className={s.nhanChuDe}>{nhanTrai}</span>
          )}
          <h1 className={s.tieuDe}>{thongTin ? thongTin.ten : tieuDe}</h1>
          {man && trangThai !== 'xong' ? (
            <div className={s.cham} aria-label={`Câu ${i + 1} trên ${ds.length}`}>
              {ds.map((_, k) => (
                <span key={k} className={k < i || (k === i && trangThai === 'dung') ? s.chamXong : k === i ? s.chamDang : ''} />
              ))}
            </div>
          ) : (
            <span className={s.nhanBai}>{thongTin ? thongTin.bai : nhanPhai}</span>
          )}
        </header>

        <div className={s.ho}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HO} alt="Hổ con" className={vui ? s.hoVui : ''} draggable={false} />
          <div className={s.bong}>
            <span>{loi}</span>
            {man && cau && trangThai === 'lam' && (
              <button type="button" className={s.nutLoa} onClick={() => docDe(cau)} aria-label="Nghe lại đề">
                <Loa />
              </button>
            )}
          </div>
        </div>

        {!man && (
          <div className={s.luoiMan}>
            {dsMan.map((m) => (
              <button key={m.ma} type="button" className={s.theMan} style={{ ['--mau' as string]: m.mau }} onClick={() => vaoMan(m.ma)}>
                <span className={s.baiMan}>{m.bai}</span>
                <span className={s.hinhMan}>{bieuTuong(m.ma)}</span>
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
          <div className={s.vung} key={`${lanChoi}-${i}`}>
            <VeCau ve={veCau} p={{ ...props, cau }} />
          </div>
        )}

        {man && trangThai === 'xong' && (
          <div className={s.ketQua}>
            <div className={s.saoLon}>
              {[1, 2, 3].map((k) => <Sao key={k} sang={saoXong >= k} size={72} />)}
            </div>
            <p>{soSai === 0 ? 'Không sai câu nào!' : `Con đã làm xong ${ds.length} câu.`}</p>
            <div className={s.hangNgang}>
              <button type="button" className={s.nutTo} onClick={() => vaoMan(man)}>Chơi lại</button>
              {chiSo < dsMan.length - 1 && (
                <button type="button" className={cx(s.nutTo, s.nutXanh)} onClick={() => vaoMan(dsMan[chiSo + 1].ma)}>
                  Màn tiếp: {dsMan[chiSo + 1].ten}
                </button>
              )}
              <button type="button" className={cx(s.nutTo, s.nutNhat)} onClick={veBang}>Chọn màn</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
