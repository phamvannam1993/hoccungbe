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
export type CauChung = {
  de: string; goiY: [string, string]; khen: string;
  /** Mã nhận ra câu (để không hỏi lại câu vừa gặp). Mặc định dùng chính đề `de`. Câu lấy từ kho nên đặt mã riêng. */
  maCau?: string;
};

/** Bậc luyện của một màn: 1 Dễ → 2 Vừa → 3 Khó. Được 3 sao thì lên bậc; 3 sao ở bậc Khó là "Giỏi". */
export type Bac = 1 | 2 | 3;
export const TEN_BAC = ['', 'Dễ', 'Vừa', 'Khó'] as const;
/** yeu: số lượt liền chỉ được 1 sao ở bậc đang mở — đủ 2 thì lùi một bậc. */
type TienDo = Record<string, { bac: Bac; gioi?: boolean; yeu?: number }>;
/** Màn chưa chơi bắt đầu ở bậc Vừa (bậc Dễ chỉ để lùi về khi bé làm chưa được). */
const BAC_DAU: Bac = 2;
/** Số câu gần nhất của mỗi màn được nhớ để không ra lại. */
const NHO_CAU = 60;
/** Câu sai được hỏi lại ở cuối lượt, tối đa ngần này câu mỗi lượt. */
const LAP_LAI = 2;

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
/** 3 sao: không sai câu nào. 2 sao: sai 1–2 lần. Từ 3 lần trở lên: 1 sao. */
export const tinhSao = (soSai: number) => (soSai === 0 ? 3 : soSai <= 2 ? 2 : 1);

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
  /** Sinh một lượt câu cho màn ở bậc `bac` (1 dễ, 2 vừa, 3 khó). */
  raCau: (ma: string, bac: Bac) => C[];
  veCau: (cau: C, props: PropsMan<C>) => ReactNode;
  bieuTuong: (ma: string) => ReactNode;
  /** Lời chào ở trang chọn màn. */
  chao?: string;
  /** Đọc đề bằng giọng khác (vd tiếng Anh) — mặc định speakText tiếng Việt. */
  doc?: (cau: C) => void;
};

function docLuu<T = Record<string, number>>(khoa: string, macDinh = '{}'): T {
  try {
    return JSON.parse(localStorage.getItem(khoa) || macDinh);
  } catch {
    return JSON.parse(macDinh);
  }
}
function ghiLuu(khoa: string, v: unknown) {
  try { localStorage.setItem(khoa, JSON.stringify(v)); } catch { /* bỏ qua */ }
}
const maCauCua = (c: CauChung) => c.maCau ?? c.de;

/** Sinh lượt câu, thay câu bé vừa gặp gần đây (hoặc trùng trong lượt) bằng câu khác nếu kho còn. */
function raLuot<C extends CauChung>(raCau: (ma: string, bac: Bac) => C[], ma: string, bac: Bac, daGap: Set<string>): C[] {
  const luot = raCau(ma, bac);
  const dung = new Set<string>();
  for (let k = 0; k < luot.length; k++) {
    const key = maCauCua(luot[k]);
    if (!daGap.has(key) && !dung.has(key)) { dung.add(key); continue; }
    // Lấy câu CÙNG VỊ TRÍ ở lượt khác: có màn câu phụ thuộc vị trí (tầng tháp, trạm trên đảo, độ khó tăng dần).
    let thay: C | undefined;
    for (let lan = 0; lan < 12 && !thay; lan++) {
      const c = raCau(ma, bac)[k];
      if (c && !daGap.has(maCauCua(c)) && !dung.has(maCauCua(c))) thay = c;
    }
    if (thay) luot[k] = thay;
    dung.add(maCauCua(luot[k]));
  }
  return luot;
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
  const [tienDo, setTienDo] = useState<TienDo>({});
  const [bac, setBac] = useState<Bac>(1);
  /** Kết quả bậc sau lượt vừa xong: 'len' lên bậc, 'gioi' vừa giỏi màn. */
  const [doiBac, setDoiBac] = useState<'len' | 'gioi' | 'lui' | null>(null);
  /** Chỉ số câu đã được thêm để hỏi lại hoặc chính là câu hỏi lại. */
  const lapLai = useRef<Set<number>>(new Set());
  const soGoc = useRef(0);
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

  const khoaTienDo = `${khoaLuu}:tien-do`;
  const khoaDaGap = (ma: string) => `${khoaLuu}:da-gap:${ma}`;

  const vaoMan = (ma: string, bacChon?: Bac) => {
    unlockAudio();
    window.clearTimeout(hen.current);
    const td = docLuu<TienDo>(khoaTienDo);
    const b: Bac = bacChon ?? td[ma]?.bac ?? BAC_DAU;
    const daGap = docLuu<string[]>(khoaDaGap(ma), '[]');
    const moi = raLuot(raCau, ma, b, new Set(daGap));
    ghiLuu(khoaDaGap(ma), [...daGap, ...moi.map(maCauCua)].slice(-NHO_CAU));
    lapLai.current = new Set();
    soGoc.current = moi.length;
    setBac(b);
    setDoiBac(null);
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
      setTienDo(docLuu<TienDo>(`${khoaLuu}:tien-do`));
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
        const ma = man as string;
        const cu = docLuu(khoaLuu);
        const luu = { ...cu, [ma]: Math.max(d, cu[ma] || 0) };
        ghiLuu(khoaLuu, luu);
        setSao(luu);
        // Lên bậc: 3 sao ở bậc đang mở cao nhất. 3 sao ở bậc Khó → Giỏi.
        const td = docLuu<TienDo>(khoaTienDo);
        const hienTai = td[ma] ?? { bac: BAC_DAU };
        let doi: 'len' | 'gioi' | 'lui' | null = null;
        if (bac === hienTai.bac) {
          if (d === 3) {
            if (bac < 3) { td[ma] = { ...hienTai, bac: (bac + 1) as Bac, yeu: 0 }; doi = 'len'; }
            else if (!hienTai.gioi) { td[ma] = { ...hienTai, gioi: true, yeu: 0 }; doi = 'gioi'; }
            else td[ma] = { ...hienTai, yeu: 0 };
          } else if (d === 1 && bac > 1) {
            const yeu = (hienTai.yeu ?? 0) + 1;
            if (yeu >= 2) { td[ma] = { ...hienTai, bac: (bac - 1) as Bac, yeu: 0 }; doi = 'lui'; }
            else td[ma] = { ...hienTai, yeu };
          } else td[ma] = { ...hienTai, yeu: 0 };
          ghiLuu(khoaTienDo, td);
          setTienDo({ ...td });
        }
        setDoiBac(doi);
        setTrangThai('xong');
        noi(
          doi === 'lui' ? `Mình luyện lại bậc ${TEN_BAC[bac - 1]} cho thật chắc rồi lên lại nhé!`
          : doi === 'gioi' ? 'Hoan hô! Con làm đúng hết cả bậc Khó. Con đã giỏi màn này rồi!'
          : doi === 'len' ? `Tuyệt vời! Con được 3 sao và lên bậc ${TEN_BAC[bac + 1]} rồi!`
          : d === 3 ? 'Tuyệt vời! Con được 3 sao!'
          : d === 2 ? 'Giỏi lắm! Con được 2 sao. Chơi lại để lấy 3 sao nhé!'
          : 'Con làm xong rồi! Chơi lại để được nhiều sao hơn nhé!',
          true,
        );
      }
    }, 2600);
  };

  const onSai = () => {
    if (!cau || trangThai !== 'lam') return;
    const g = Math.min(3, goiY + 1);
    setGoiY(g);
    setSoSai((x) => x + 1);
    // Lần sai đầu của một câu: hỏi lại câu đó ở cuối lượt (câu hỏi lại thì không thêm nữa).
    if (goiY === 0 && !lapLai.current.has(i) && ds.length - soGoc.current < LAP_LAI) {
      lapLai.current.add(i);
      lapLai.current.add(ds.length);
      setDs((d) => [...d, cau]);
    }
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
          <h1 className={s.tieuDe}>
            {thongTin ? thongTin.ten : tieuDe}
            {thongTin ? <span className={cx(s.bacDang, s[`bac${bac}`])}>{TEN_BAC[bac]}</span> : null}
          </h1>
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
                <span className={s.thangBac} aria-label={tienDo[m.ma]?.gioi ? 'Đã giỏi' : `Đang ở bậc ${TEN_BAC[tienDo[m.ma]?.bac ?? BAC_DAU]}`}>
                  {([1, 2, 3] as Bac[]).map((k) => (
                    <i key={k} className={(tienDo[m.ma]?.bac ?? BAC_DAU) > k || tienDo[m.ma]?.gioi ? s.bacQua : (tienDo[m.ma]?.bac ?? BAC_DAU) === k ? s.bacMo : ''}>{TEN_BAC[k]}</i>
                  ))}
                </span>
                {tienDo[m.ma]?.gioi ? <span className={s.huyHieu}>Giỏi</span> : null}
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
            {doiBac === 'len' ? <p className={s.thongBaoBac}>Lên bậc {TEN_BAC[bac + 1]}! Câu sẽ khó hơn một chút.</p> : null}
            {doiBac === 'gioi' ? <p className={s.thongBaoBac}>Con đã <b>Giỏi</b> màn này!</p> : null}
            {doiBac === null && bac < 3 ? <p className={s.goiBac}>Được 3 sao để lên bậc {TEN_BAC[bac + 1]} nhé!</p> : null}
            <div className={s.hangNgang}>
              {doiBac === 'len' ? (
                <button type="button" className={cx(s.nutTo, s.nutXanh)} onClick={() => vaoMan(man, (bac + 1) as Bac)}>Chơi bậc {TEN_BAC[bac + 1]}</button>
              ) : null}
              {doiBac === 'lui' ? (
                <button type="button" className={cx(s.nutTo, s.nutXanh)} onClick={() => vaoMan(man, (bac - 1) as Bac)}>Luyện bậc {TEN_BAC[bac - 1]}</button>
              ) : null}
              <button type="button" className={s.nutTo} onClick={() => vaoMan(man, bac)}>Chơi lại bậc {TEN_BAC[bac]}</button>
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
