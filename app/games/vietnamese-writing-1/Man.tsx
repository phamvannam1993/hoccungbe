'use client';

// Sáu màn của "Viết câu và kể chuyện". Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useMemo, useRef, useState, type PointerEvent as PE } from 'react';
import { cx, khungCss as k, type PropsMan } from '../_khung/KhungTroChoi';
import { speakText } from '../../components/edu/utils/speech';
import { chuTo } from './chuTo';
import { type CauChuHoa, type CauDien, type CauGio, type CauHoanThanh, type CauKe, type CauXep } from './data';
import { CanhCau, Gio, HinhTu, Mic, Sticker, TranhTruyen } from './Tranh';
import s from './VietnameseWriting1Game.module.css';

/* ─────────── ảnh kho từ vựng (có SVG dự phòng) ─────────── */

function AnhKho({ url, hinh, alt }: { url?: string; hinh: string; alt: string }) {
  const [loi, setLoi] = useState(false);
  if (url && !loi) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={url} alt={alt} className={s.anhKho} draggable={false} onError={() => setLoi(true)} />;
  }
  return <HinhTu ten={hinh} />;
}

/* ─────────── 1. Điền âm, vần theo tranh ─────────── */

export function ManDien({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauDien>) {
  const [da, setDa] = useState<string | null>(null);
  const [sai, setSai] = useState<string | null>(null);
  const chon = (x: string) => {
    if (khoa || da) return;
    if (x === cau.thieu) {
      setDa(x);
      onDung();
    } else {
      setSai(x);
      window.setTimeout(() => setSai(null), 500);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      <div className={s.dienKhung}>
        <div className={s.tranhTu}>
          <AnhKho url={anh[cau.khoaAnh]} hinh={cau.hinh} alt={cau.ten} />
        </div>
        <div className={s.tuDien}>
          {cau.truoc && <span>{cau.truoc}</span>}
          <span className={cx(s.oTrong, da && s.oDa)}>{da ?? (goiY >= 3 ? <i>{cau.thieu}</i> : '')}</span>
          {cau.sau && <span>{cau.sau}</span>}
        </div>
      </div>
      <div className={s.hangLuaChon}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            className={cx(s.nutChon, s.nutChonTo, da === x && s.nutDung, sai === x && k.rung, goiY >= 3 && !da && x === cau.thieu && k.chiRa)}
            disabled={khoa}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 2. Xếp chữ thành câu ─────────── */

export function ManXep({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauXep>) {
  const n = cau.tu.length;
  const [o, setO] = useState<number[]>([]); // chỉ số từ (trong cau.tu) đã đặt vào hàng
  const [rung, setRung] = useState(false);
  // Mọi cách xếp được chấp nhận (cách chính + các cách khác cũng đúng).
  const cacCach = [cau.tu, ...(cau.khac ?? [])];
  /** Số từ đầu của `ds` khớp liên tiếp với một cách xếp đúng nào đó (lấy cách khớp dài nhất). */
  const khopDau = (ds: number[]) => Math.max(...cacCach.map((c) => {
    let d = 0;
    while (d < ds.length && cau.tu[ds[d]] === c[d]) d++;
    return d;
  }));
  const dungHet = (ds: number[]) => ds.length === n && khopDau(ds) === n;
  const xong = dungHet(o);
  const dungDau = khopDau(o);
  // Gợi ý mức 3: chỉ thẻ tiếp theo của một cách đúng đang khớp với phần bé đã xếp.
  let canChi = -1;
  if (goiY >= 3 && dungDau === o.length && o.length < n) {
    const cach = cacCach.find((c) => o.every((x, i) => cau.tu[x] === c[i])) ?? cau.tu;
    canChi = cau.tu.findIndex((t, i) => t === cach[o.length] && !o.includes(i));
  }

  const dat = (idx: number) => {
    if (khoa || xong || o.includes(idx)) return;
    const moi = [...o, idx];
    setO(moi);
    speakText(cau.tu[idx]);
    if (moi.length === n) {
      if (dungHet(moi)) onDung();
      else {
        const giu = khopDau(moi);
        setRung(true);
        window.setTimeout(() => {
          setRung(false);
          setO(moi.slice(0, giu));
        }, 600);
        onSai();
      }
    }
  };
  const bo = (i: number) => {
    if (khoa || xong) return;
    setO(o.slice(0, i));
  };

  return (
    <div className={k.manCot}>
      <div className={s.khayThe}>
        {cau.xao.map((idx) => {
          const daDat = o.includes(idx);
          const laChi = idx === canChi;
          return (
            <button
              key={idx}
              type="button"
              className={cx(s.theChu, idx === 0 && s.theHoa, daDat && s.theAn, laChi && k.chiRa)}
              style={{ ['--mau' as string]: ['#ff5c92', '#2f93ea', '#9157d6', '#1fb487', '#ff8a3d'][idx % 5] }}
              disabled={khoa || daDat}
              onClick={() => dat(idx)}
            >
              {cau.tu[idx]}
            </button>
          );
        })}
      </div>
      <div className={cx(s.hangCau, rung && k.rung, xong && s.hangXong)}>
        {Array.from({ length: n }, (_, i) => {
          const idx = o[i];
          return idx === undefined ? (
            <span key={i} className={cx(s.oCau, i === o.length && s.oCauDang)}>{i === 0 ? <small>Aa</small> : ''}</span>
          ) : (
            <button key={i} type="button" className={cx(s.theChu, s.theTrongHang)} style={{ ['--mau' as string]: ['#ff5c92', '#2f93ea', '#9157d6', '#1fb487', '#ff8a3d'][idx % 5] }} onClick={() => bo(i)} disabled={khoa}>
              {cau.tu[idx]}
            </button>
          );
        })}
        <span className={s.dauCham}>.</span>
      </div>
      <p className={k.chuThich}>Chạm thẻ trong hàng để lấy ra.</p>
    </div>
  );
}

/* ─────────── 3. Hoàn thành câu theo tranh ─────────── */

export function ManHoanThanh({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauHoanThanh>) {
  const [da, setDa] = useState<string | null>(null);
  const [sai, setSai] = useState<string | null>(null);
  const chon = (x: string) => {
    if (khoa || da) return;
    if (x === cau.dung) {
      setDa(x);
      onDung();
    } else {
      setSai(x);
      window.setTimeout(() => setSai(null), 500);
      onSai();
    }
  };
  return (
    <div className={k.manCot}>
      {cau.khoaAnh ? (
        <div className={cx(s.canhKhung, s.canhAnh)}>
          <AnhKho url={anh[cau.khoaAnh]} hinh="" alt="" />
        </div>
      ) : (
        <div className={s.canhKhung}>
          <CanhCau canh={cau.canh} />
        </div>
      )}
      <p className={s.cauDien}>
        {cau.truoc}{' '}
        <span className={cx(s.oTrong, s.oTrongChu, da && s.oDa)}>{da ?? (goiY >= 3 ? <i>{cau.dung}</i> : '')}</span>
        {cau.sau === '.' ? '.' : <> {cau.sau}</>}
      </p>
      <div className={s.hangLuaChon}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            className={cx(s.nutChon, da === x && s.nutDung, sai === x && k.rung, goiY >= 3 && !da && x === cau.dung && k.chiRa)}
            disabled={khoa}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 4. Giỏ từ ngữ ─────────── */

export function ManGio({ cau, goiY, khoa, onDung, onSai, nhac, anh }: PropsMan<CauGio>) {
  const [chonThe, setChonThe] = useState<number | null>(null);
  const [vao, setVao] = useState<Record<number, 0 | 1>>({});
  const [rung, setRung] = useState<number | null>(null);
  const con = cau.the.map((_, i) => i).filter((i) => vao[i] === undefined);
  const trongGio = (gi: 0 | 1) => cau.the.map((t, i) => ({ ...t, i })).filter((t) => vao[t.i] === gi);
  const chiThe = goiY >= 3 && chonThe === null ? con[0] : -1;
  const chiGio = goiY >= 3 && chonThe !== null ? cau.the[chonThe].gio : -1;

  const chamThe = (i: number) => {
    if (khoa || vao[i] !== undefined) return;
    setChonThe(i);
    speakText(cau.the[i].tu);
  };
  const chamGio = (gi: 0 | 1) => {
    if (khoa) return;
    if (chonThe === null) {
      nhac('Con chạm một thẻ từ trước, rồi mới chạm giỏ nhé.');
      return;
    }
    const t = cau.the[chonThe];
    if (t.gio === gi) {
      const moi = { ...vao, [chonThe]: gi };
      setVao(moi);
      setChonThe(null);
      if (Object.keys(moi).length === cau.the.length) onDung();
    } else {
      setRung(chonThe);
      window.setTimeout(() => setRung(null), 500);
      onSai();
    }
  };
  const anhTu = (tu: string) => anh[`am-van:${tu.replace(/ /g, '-')}`];

  return (
    <div className={k.manCot}>
      <div className={s.khayThe}>
        {cau.the.map((t, i) =>
          vao[i] !== undefined ? null : (
            <button
              key={i}
              type="button"
              className={cx(s.theTu, chonThe === i && s.theTuChon, rung === i && k.rung, chiThe === i && k.chiRa)}
              disabled={khoa}
              onClick={() => chamThe(i)}
            >
              {anhTu(t.tu) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={anhTu(t.tu)} alt="" className={s.anhNho} draggable={false} />
              )}
              <span>{t.tu}</span>
            </button>
          ),
        )}
      </div>
      <div className={s.haiGio}>
        {([0, 1] as const).map((gi) => {
          const ds = trongGio(gi);
          const day = ds.length === cau.the.filter((t) => t.gio === gi).length;
          return (
            <button
              key={gi}
              type="button"
              className={cx(s.gio, gi === 1 && s.gio2, chiGio === gi && k.chiRa, chonThe !== null && s.gioCho)}
              disabled={khoa}
              onClick={() => chamGio(gi)}
              aria-label={`Giỏ ${cau.gio[gi].ten}`}
            >
              <span className={s.trongGio}>
                {ds.map((t) => <span key={t.i} className={cx(s.chipGio, k.hienRa)}>{t.tu}</span>)}
              </span>
              <span className={s.hinhGio}><Gio /></span>
              <b className={s.tenGio}>{cau.gio[gi].ten}</b>
              {day && <span className={cx(s.sticker, k.hienRa)}><Sticker /></span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── 5. Xếp tranh kể chuyện ─────────── */

function ThuAm() {
  const [tt, setTt] = useState<'cho' | 'thu' | 'xong' | 'loi'>('cho');
  const [url, setUrl] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);

  const batDau = async () => {
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(st);
      const manh: Blob[] = [];
      r.ondataavailable = (e) => manh.push(e.data);
      r.onstop = () => {
        st.getTracks().forEach((t) => t.stop());
        // Giữ ngay trên máy: không gửi đi đâu.
        setUrl(URL.createObjectURL(new Blob(manh, { type: r.mimeType })));
        setTt('xong');
      };
      rec.current = r;
      r.start();
      setTt('thu');
    } catch {
      setTt('loi');
    }
  };
  const dung = () => rec.current?.stop();

  return (
    <div className={s.thuAm}>
      {tt !== 'thu' ? (
        <button type="button" className={cx(k.nutTo, s.nutMic)} onClick={batDau}>
          <Mic /> {tt === 'xong' ? 'Kể lại lần nữa' : 'Thu âm con kể lại'}
        </button>
      ) : (
        <button type="button" className={cx(k.nutTo, s.nutMic, s.dangThu)} onClick={dung}>
          <span className={s.chamDo} /> Xong, dừng thu
        </button>
      )}
      {tt === 'xong' && url && <audio src={url} controls className={s.amThanh} />}
      {tt === 'loi' && <small>Máy chưa cho dùng micro. Con kể to cho bố mẹ nghe nhé!</small>}
      <small>Tiếng chỉ lưu trên máy này để con nghe lại.</small>
    </div>
  );
}

export function ManKe({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauKe>) {
  const n = cau.cau.length;
  const [o, setO] = useState<number[]>([]); // bước truyện đã đặt vào ô 1..n
  const [rung, setRung] = useState(false);
  const xong = o.length === n && o.every((b, i) => b === i);
  const dungDau = (() => {
    let d = 0;
    while (d < o.length && o[d] === d) d++;
    return d;
  })();
  const chi = goiY >= 3 && dungDau === o.length ? dungDau : -1;

  const dat = (b: number) => {
    if (khoa || xong || o.includes(b)) return;
    const moi = [...o, b];
    setO(moi);
    if (moi.length === n) {
      if (moi.every((x, i) => x === i)) {
        nhac(`Đúng rồi! ${cau.cau.join(' ')} Con bấm micro để kể lại nhé, hoặc bấm "Truyện tiếp".`);
      } else {
        let giu = 0;
        while (moi[giu] === giu) giu++;
        setRung(true);
        window.setTimeout(() => {
          setRung(false);
          setO(moi.slice(0, giu));
        }, 600);
        onSai();
      }
    }
  };
  const bo = (i: number) => {
    if (khoa || xong) return;
    setO(o.slice(0, i));
  };

  return (
    <div className={k.manCot}>
      {!xong && (
        <div className={cx(s.khayTranh, n === 3 && s.baTranh)}>
          {cau.tron.map((b) => (
            <button
              key={b}
              type="button"
              className={cx(s.theTranh, cau.chu && s.theTranhChu, o.includes(b) && s.theAn, chi === b && k.chiRa)}
              disabled={khoa || o.includes(b)}
              onClick={() => dat(b)}
              aria-label={`Tranh: ${cau.cau[b]}`}
            >
              <span className={s.oHinh}><TranhTruyen truyen={cau.truyen} buoc={cau.buoc[b]} /></span>
              {cau.chu && <span className={s.chuTranh}>{cau.cau[b]}</span>}
            </button>
          ))}
        </div>
      )}
      <div className={cx(s.hangTranh, n === 3 && s.baTranh, rung && k.rung)}>
        {Array.from({ length: n }, (_, i) => {
          const b = o[i];
          return (
            <div key={i} className={s.oTranhCot}>
              {b === undefined ? (
                <span className={cx(s.oTranh, i === o.length && s.oCauDang)}>{i + 1}</span>
              ) : (
                <button type="button" className={cx(s.theTranh, s.theTranhDat, xong && s.theTranhXong)} onClick={() => bo(i)} disabled={khoa || xong}>
                  <span className={s.soTranh}>{i + 1}</span>
                  <TranhTruyen truyen={cau.truyen} buoc={cau.buoc[b]} />
                </button>
              )}
              {xong && <small className={cx(s.loiTranh, k.hienRa)}>{cau.cau[i]}</small>}
            </div>
          );
        })}
      </div>
      {xong && !khoa && (
        <div className={cx(s.sauKe, k.hienRa)}>
          <ThuAm />
          <button type="button" className={cx(k.nutTo, k.nutXanh)} onClick={onDung}>Truyện tiếp ›</button>
        </div>
      )}
    </div>
  );
}

/* ─────────── 6. Tô chữ hoa ─────────── */

type Diem = { x: number; y: number };
const BAN_KINH = 36; // toạ độ 600×520
const DAT = 0.7;

const diemDau = (d: string): Diem => {
  const m = d.match(/M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/);
  return m ? { x: Number(m[1]), y: Number(m[2]) } : { x: 0, y: 0 };
};

export function ManToChu({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauChuHoa>) {
  const chu = useMemo(() => chuTo(cau.chu), [cau.chu]);
  const [net, setNet] = useState(0);
  const [muc, setMuc] = useState(0); // % phủ nét đang tô
  const [vet, setVet] = useState<Diem[]>([]); // vết mực nét đang tô
  const [mo, setMo] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const netRef = useRef<(SVGPathElement | null)[]>([]);
  const mau = useRef<Diem[] | null>(null);
  const phu = useRef<Set<number>>(new Set());
  const ngoai = useRef(0);
  const dangVe = useRef(false);
  const xong = net >= chu.paths.length;

  const layMau = () => {
    if (mau.current) return mau.current;
    const p = netRef.current[net];
    if (!p) return [];
    const dai = p.getTotalLength();
    const ds: Diem[] = [];
    for (let d = 0; d <= dai; d += 8) {
      const q = p.getPointAtLength(d);
      ds.push({ x: q.x, y: q.y });
    }
    mau.current = ds;
    return ds;
  };
  const toaDo = (e: PE<SVGSVGElement>): Diem => {
    const svg = svgRef.current!;
    const r = svg.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 600, y: ((e.clientY - r.top) / r.height) * 520 };
  };
  const them = (p: Diem) => {
    const ds = layMau();
    let gan = Infinity;
    ds.forEach((q, i) => {
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      if (d < gan) gan = d;
      if (d <= BAN_KINH) phu.current.add(i);
    });
    if (gan > BAN_KINH * 1.8) ngoai.current++;
    setVet((m) => [...m, p]);
    const tl = ds.length ? phu.current.size / ds.length : 0;
    setMuc(tl);
    if (tl >= DAT) xongNet();
  };
  const xongNet = () => {
    dangVe.current = false;
    phu.current = new Set();
    mau.current = null;
    ngoai.current = 0;
    setVet([]);
    setMuc(0);
    const moi = net + 1;
    setNet(moi);
    if (moi >= chu.paths.length) onDung();
  };
  const down = (e: PE<SVGSVGElement>) => {
    if (khoa || xong) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dangVe.current = true;
    setMo(false);
    them(toaDo(e));
  };
  const move = (e: PE<SVGSVGElement>) => {
    if (!dangVe.current) return;
    them(toaDo(e));
  };
  const up = () => {
    if (!dangVe.current) return;
    dangVe.current = false;
    const soDiem = vet.length;
    if (soDiem > 6 && ngoai.current / soDiem > 0.5) {
      // Tô lệch hẳn: nét mờ đi, Hổ nhắc lại chỗ đặt bút.
      phu.current = new Set();
      ngoai.current = 0;
      setMuc(0);
      setMo(true);
      window.setTimeout(() => { setVet([]); setMo(false); }, 450);
      onSai();
    }
  };

  const dauNet = !xong ? diemDau(chu.paths[net]) : null;
  const so = chu.numberPositions ?? [];
  const rong = (i: number) => (chu.strokeWidths?.[i] ?? 16) * 2.2;

  return (
    <div className={k.manCot}>
      <div className={s.toKhung}>
        <svg
          ref={svgRef}
          viewBox="0 0 600 520"
          className={cx(s.oLi, xong && s.oLiXong)}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          role="img"
          aria-label={`Tô chữ ${cau.chu} hoa`}
        >
          <rect x="0" y="0" width="600" height="520" rx="26" fill="#fff" />
          {Array.from({ length: 13 }, (_, i) => 40 + i * 40).map((y) => (
            <line key={y} x1="20" y1={y} x2="580" y2={y} stroke={(y - 100) % 160 === 0 ? '#9fc8ef' : '#dbe9f7'} strokeWidth={(y - 100) % 160 === 0 ? 2.5 : 1.5} />
          ))}
          {Array.from({ length: 7 }, (_, i) => 60 + i * 80).map((x) => (
            <line key={x} x1={x} y1="20" x2={x} y2="500" stroke="#e8f1fb" strokeWidth="1.5" />
          ))}
          <line x1="96" y1="20" x2="96" y2="500" stroke="#ffb3c8" strokeWidth="2.5" />
          {chu.paths.map((d, i) => (
            <path
              key={i}
              ref={(el) => { netRef.current[i] = el; }}
              d={d}
              data-net={i}
              fill="none"
              stroke={xong ? '#1fb487' : i < net ? '#ff5c92' : '#c9bfd6'}
              strokeWidth={i < net || xong ? rong(i) : 10}
              strokeDasharray={i < net || xong ? undefined : '18 14'}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cx(xong && s.netXong)}
            />
          ))}
          {!xong && goiY >= 3 && (
            <path d={chu.paths[net]} fill="none" stroke="#ff8a3d" strokeWidth={rong(net)} strokeLinecap="round" pathLength={100} className={s.netChi} />
          )}
          {!xong && vet.length > 1 && (
            <polyline
              points={vet.map((p) => `${p.x.toFixed(0)},${p.y.toFixed(0)}`).join(' ')}
              fill="none"
              stroke="#ff5c92"
              strokeWidth={rong(net)}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cx(mo && s.mucMo)}
              opacity={0.85}
            />
          )}
          {!xong && so[net] && (
            <g>
              <circle cx={so[net].x} cy={so[net].y} r="20" fill="#fff" stroke="#9157d6" strokeWidth="4" />
              <text x={so[net].x} y={so[net].y + 1} textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="900" fill="#9157d6">{net + 1}</text>
            </g>
          )}
          {dauNet && <circle cx={dauNet.x} cy={dauNet.y} r="16" fill="#1fb487" stroke="#fff" strokeWidth="5" className={s.chamXanh} />}
        </svg>
        <div className={s.toBen}>
          <span className={cx(s.chuMau, cau.chu.length > 1 && s.chuMauTu, xong && s.chuMauXong)}>{cau.chu}</span>
          <div className={s.thanhPhu}><span style={{ width: `${Math.round((xong ? 1 : (net + Math.min(1, muc / DAT)) / chu.paths.length) * 100)}%` }} /></div>
          <small>Nét {Math.min(net + 1, chu.paths.length)}/{chu.paths.length}</small>
        </div>
      </div>
    </div>
  );
}
