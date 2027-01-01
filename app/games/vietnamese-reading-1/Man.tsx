'use client';

// Bảy màn của "Vần khó và đọc hiểu". Mỗi màn chỉ lo một câu: bé làm đúng → onDung, sai → onSai.
// `goiY` = số lần sai ở câu này (0–3); từ 3 trở lên màn tự chỉ ra đáp án cho bé làm theo.

import { useEffect, useRef, useState } from 'react';
import { cx, type PropsMan } from '../_khung/KhungTroChoi';
import { speakSequence, speakText, unlockAudio } from '../../components/edu/utils/speech';
import { useNoi } from '../../lib/useNoi';
import { boThanh, chamCongDon, type CauBeDoc, type CauCauCa, type CauCong, type CauDocDoan, type CauGhep, type CauNgheVan, type CauNgheViet } from './data';
import { AnhTranh, Ca, Cong, LoaTo, Mic, NgonTay, TaiNghe } from './Tranh';
import s from './VietnameseReading1Game.module.css';

const docCham = (t: string) => speakSequence([{ text: t, lang: 'vi', speed: 0.55 }]);

/* ─────────── 1. Ghép vần khó ─────────── */

export function ManGhep({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauGhep>) {
  const [xong, setXong] = useState(false);
  const [thu, setThu] = useState<string | null>(null);
  const [bo, setBo] = useState<string[]>([]);
  const [doi, setDoi] = useState<string | null>(null);
  // Bậc Khó: âm đầu cho sẵn, bé chọn vần (phân biệt các vần gần giống nhau).
  const chonVan = cau.an === 'van';
  const dapAn = chonVan ? cau.van : cau.am;

  const chon = (x: string) => {
    if (khoa || xong || bo.includes(x)) return;
    unlockAudio();
    if (x === dapAn) {
      setXong(true);
      setThu(null);
      onDung();
    } else {
      setThu(x);
      setBo((b) => [...b, x]);
      onSai();
    }
  };

  const ketQua = doi ?? (xong ? cau.tieng : thu ? (chonVan ? `${cau.am}${thu}` : `${thu}${cau.van}`) : '');
  const oChon = (
    <span className={cx(s.o, chonVan ? s.oXanh : s.oHong, !xong && !thu && s.oTrong, thu && !xong && s.rung)} key={thu ?? 'chon'}>
      {xong ? dapAn : thu ?? '?'}
    </span>
  );

  return (
    <div className={s.manCot}>
      <div className={cx(s.canh, s.canhXanh)}>
        <div className={s.hangGhep}>
          {chonVan ? <span className={cx(s.o, s.oHong)}>{cau.am}</span> : oChon}
          <b className={s.dauCong}>+</b>
          {chonVan ? oChon : <span className={cx(s.o, s.oXanh)}>{cau.van}</span>}
          {cau.thanh && (
            <>
              <b className={s.dauCong}>+</b>
              <span className={cx(s.o, s.oVang, s.oNho)}>{cau.thanh}</span>
            </>
          )}
          <b className={s.dauCong}>=</b>
          <span className={cx(s.oKetQua, xong && s.hienRa)}>{ketQua || '…'}</span>
        </div>
        <div className={cx(s.theTranh, xong ? s.tranhNo : s.tranhCho)}>
          <AnhTranh tranh={cau.tranh} anh={anh} size={120} />
          <span>{cau.tranh.ten}</span>
        </div>
      </div>
      <p className={s.chuThich}>{chonVan ? 'Chọn vần:' : 'Chọn âm đầu:'}</p>
      <div className={cx(s.hangNgang, cau.chon.length === 4 && s.hangBon)}>
        {cau.chon.map((x) => (
          <button
            key={x}
            type="button"
            className={cx(s.nutO, chonVan ? s.oXanh : s.oHong, bo.includes(x) && s.mo, xong && x === dapAn && s.dung, goiY >= 3 && !xong && x === dapAn && s.chiRa)}
            disabled={khoa}
            onClick={() => chon(x)}
          >
            {x}
          </button>
        ))}
      </div>
      {/* Khi bé chọn vần, dòng “cùng vần …” sẽ lộ đáp án: chỉ hiện sau khi làm xong. */}
      {cau.doiAm.length > 0 && (!chonVan || xong) && (
        <div className={s.doiAm}>
          <span>Đổi âm đầu, cùng vần {cau.van}:</span>
          {cau.doiAm.map((d) => (
            <button
              key={d.tieng}
              type="button"
              className={cx(s.chip, doi === d.tieng && s.chipSang)}
              onClick={() => {
                unlockAudio();
                setDoi(d.tieng);
                speakText(d.tieng);
                window.setTimeout(() => setDoi((x) => (x === d.tieng ? null : x)), 1800);
              }}
            >
              <b>{d.am}</b>{d.tieng.slice(d.am.length)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────── 2. Câu cá vần khó ─────────── */

export function ManCauCa({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauCauCa>) {
  const [bat, setBat] = useState<string[]>([]);
  const [bo, setBo] = useState<string[]>([]);
  const [lac, setLac] = useState<string | null>(null);
  const can = cau.ca.filter((c) => c.dung).length;

  const cham = (i: number) => {
    const c = cau.ca[i];
    if (khoa || bat.includes(c.tieng) || bo.includes(c.tieng)) return;
    unlockAudio();
    if (c.dung) {
      const moi = [...bat, c.tieng];
      setBat(moi);
      if (moi.length === can) onDung();
      else speakText(`${c.tieng}. Vần ${cau.van}.`);
    } else {
      setBo((b) => [...b, c.tieng]);
      setLac(c.tieng);
      onSai();
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.hoCau}>
        <svg className={s.canCau} viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden>
          <path d="M40 60 L250 18" stroke="#8a5a2e" strokeWidth="6" strokeLinecap="round" />
          <path d="M250 18 L252 118" stroke="#6c6282" strokeWidth="1.6" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.hoCam} src="/icons/khao_sat/15_tiger_mascot.webp" alt="" draggable={false} />
        <div className={s.bienVan}>vần <b>{cau.van}</b></div>
        <div className={s.gioCa} aria-label={`Đã câu ${bat.length} trên ${can}`}>
          {Array.from({ length: can }, (_, k) => (
            <span key={k} className={cx(s.oGio, bat[k] && s.oGioDay)}>{bat[k] ?? ''}</span>
          ))}
        </div>
        <div className={s.mat}>
          {cau.ca.map((c, i) => {
            const daBat = bat.includes(c.tieng);
            return (
              <button
                key={c.tieng}
                type="button"
                className={cx(
                  s.ca,
                  daBat && s.caBat,
                  bo.includes(c.tieng) && s.mo,
                  lac === c.tieng && s.rung,
                  goiY >= 3 && c.dung && !daBat && s.chiRa,
                )}
                style={{ animationDelay: `${(i % 3) * 0.4}s` }}
                disabled={khoa || daBat}
                onClick={() => cham(i)}
                onAnimationEnd={() => setLac((x) => (x === c.tieng ? null : x))}
                aria-label={c.tieng}
              >
                <Ca mau={i} size={92} />
                <span className={cx(s.nhanCa, daBat && s.nhanCaDung)}>{c.tieng}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─────────── 3. Nghe vần, chọn tranh ─────────── */

export function ManNgheVan({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauNgheVan>) {
  const [da, setDa] = useState<string[]>([]);
  const [xong, setXong] = useState(false);
  const [cho, setCho] = useState(false);
  const hen = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hen.current), []);

  const cham = (ma: string, ten: string) => {
    if (khoa || xong || cho) return;
    unlockAudio();
    setDa((d) => (d.includes(ma) ? d : [...d, ma]));
    if (ma === cau.dung) {
      setXong(true);
      onDung();
    } else {
      // Đọc to tên tranh trước, rồi Hổ mới nhắc.
      speakText(ten);
      setCho(true);
      hen.current = window.setTimeout(() => {
        setCho(false);
        onSai();
      }, 1500);
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.hangNghe}>
        <button type="button" className={s.nutLoaTo} onClick={() => { unlockAudio(); speakText(`Vần ${cau.van}`); }} aria-label={`Nghe vần ${cau.van}`}>
          <LoaTo size={70} />
        </button>
        <div className={s.bongVan}>vần “{cau.van}”</div>
      </div>
      <div className={cx(s.luoiTranh, cau.tranh.length === 4 && s.luoiBon)}>
        {cau.tranh.map((t) => {
          const daCham = da.includes(t.ma);
          const dung = t.ma === cau.dung;
          return (
            <button
              key={t.ma}
              type="button"
              className={cx(
                s.theChon,
                daCham && !dung && s.mo,
                xong && dung && s.dung,
                goiY >= 3 && !xong && dung && s.chiRa,
              )}
              disabled={khoa}
              onClick={() => cham(t.ma, t.ten)}
            >
              <span className={s.khungAnh}><AnhTranh tranh={t} anh={anh} size={110} /></span>
              <span className={cx(s.tenTranh, !(daCham || goiY >= 2) && s.anTen)}>{t.ten}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────── 4. Đọc đoạn, trả lời ─────────── */

function CauSang({ cau, tu, sang }: { cau: string; tu: string; sang: boolean }) {
  const i = sang ? cau.indexOf(tu) : -1;
  if (i < 0) return <>{cau}</>;
  return (
    <>
      {cau.slice(0, i)}
      <mark className={s.tuKhoa}>{tu}</mark>
      {cau.slice(i + tu.length)}
    </>
  );
}

export function ManDocDoan({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauDocDoan>) {
  const [bo, setBo] = useState<string[]>([]);
  const [xong, setXong] = useState(false);
  const url = cau.anh ? anh[cau.anh] : undefined;
  const chiCau = xong || goiY >= 3;

  const chon = (d: string) => {
    if (khoa || xong || bo.includes(d)) return;
    unlockAudio();
    if (d === cau.dung) {
      setXong(true);
      onDung();
    } else {
      setBo((b) => [...b, d]);
      onSai();
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.giay}>
        <div className={s.doan}>
          {cau.doan.map((c, k) => (
            <button
              key={k}
              type="button"
              className={cx(s.cauDoan, chiCau && k === cau.cauKhoa && s.cauSang, goiY >= 2 && !xong && k === cau.cauKhoa && s.cauGoi)}
              onClick={() => { unlockAudio(); speakText(c); }}
            >
              <CauSang cau={c} tu={cau.tuKhoa} sang={chiCau && k === cau.cauKhoa} />
            </button>
          ))}
        </div>
        {url && /^https?:\/\//i.test(url) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={s.anhDoan} src={url} alt="" draggable={false} />
        )}
      </div>
      <button
        type="button"
        className={s.nutNhoLoa}
        onClick={() => { unlockAudio(); speakSequence(cau.doan.map((t) => ({ text: t, lang: 'vi' as const }))); }}
      >
        <LoaTo size={26} /> Nghe đọc đoạn
      </button>
      <div className={s.cauHoi}>{cau.hoi}</div>
      <div className={s.hangNgang}>
        {cau.dap.map((d) => (
          <button
            key={d}
            type="button"
            className={cx(s.nutDap, xong && d === cau.dung && s.nutDapDung, bo.includes(d) && s.mo, goiY >= 3 && !xong && d === cau.dung && s.chiRa)}
            disabled={khoa}
            onClick={() => chon(d)}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────── 5. Bé đọc, Hổ nghe ─────────── */

type Thu = 'cho' | 'thu' | 'xong';

/** Trình duyệt không nhận dạng được giọng: thu âm, nghe lại, bé tự chấm. */
function ThuAmTuCham({ khoa, onDung, nhac }: { khoa: boolean; onDung: () => void; nhac: (t: string) => void }) {
  const [trangThai, setTrangThai] = useState<Thu>('cho');
  const [url, setUrl] = useState<string | null>(null);
  const may = useRef<MediaRecorder | null>(null);
  const coThuAm = typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  useEffect(() => () => may.current?.stream.getTracks().forEach((t) => t.stop()), []);

  const batDau = async () => {
    unlockAudio();
    try {
      const luong = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(luong);
      const manh: Blob[] = [];
      m.ondataavailable = (e) => manh.push(e.data);
      m.onstop = () => {
        luong.getTracks().forEach((t) => t.stop());
        setUrl(URL.createObjectURL(new Blob(manh, { type: m.mimeType || 'audio/webm' })));
        setTrangThai('xong');
      };
      may.current = m;
      m.start();
      setTrangThai('thu');
    } catch {
      nhac('Chưa mở được micro. Con đọc to cho bố mẹ nghe rồi tự chấm nhé.');
      setTrangThai('xong');
    }
  };

  return (
    <div className={s.manCot}>
      <p className={s.chuThich}>Máy này chưa nghe được giọng nói. Con thu âm, nghe lại rồi tự chấm nhé.</p>
      <div className={s.hangNgang}>
        {coThuAm && trangThai !== 'thu' && (
          <button type="button" className={cx(s.nutMic)} disabled={khoa} onClick={batDau}>
            <Mic size={44} /> {trangThai === 'xong' ? 'Thu lại' : 'Thu âm'}
          </button>
        )}
        {trangThai === 'thu' && (
          <button type="button" className={cx(s.nutMic, s.nutMicNghe)} onClick={() => may.current?.stop()}>
            <Mic size={44} dangNghe /> Đọc xong rồi
          </button>
        )}
        {url && (
          <button type="button" className={s.nutNhoLoa} onClick={() => new Audio(url).play().catch(() => {})}>
            <LoaTo size={26} /> Nghe lại giọng con
          </button>
        )}
      </div>
      {(trangThai === 'xong' || !coThuAm) && (
        <div className={s.hangNgang}>
          <button type="button" className={cx(s.nutTo, s.nutXanh)} disabled={khoa} onClick={onDung}>Con đọc tốt rồi</button>
          <button type="button" className={cx(s.nutTo, s.nutNhat)} disabled={khoa} onClick={() => { setTrangThai('cho'); nhac('Con đọc lại thật chậm, rõ từng tiếng nhé.'); }}>Đọc lại</button>
        </div>
      )}
    </div>
  );
}

export function ManBeDoc({ cau, goiY, khoa, onDung, onSai, nhac }: PropsMan<CauBeDoc>) {
  const noi = useNoi('vi-VN', true);
  const [luot, setLuot] = useState(0);
  const daXet = useRef(0);
  const [tuChamKhiLoi, setTuChamKhiLoi] = useState(false);
  // Chữ đã đọc đúng ở các lượt trước (cộng dồn trong cùng một câu).
  const [daDung, setDaDung] = useState<boolean[]>([]);
  const [docTheo, setDocTheo] = useState<string[] | null>(null);
  const hen = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hen.current), []);
  const nghe = `${noi.chu} ${noi.tamThoi}`.trim();
  const kq = chamCongDon(cau.cau, noi.dangNghe ? nghe : '', daDung);
  const xongLuot = luot > 0 && !noi.dangNghe;
  const tuSai = xongLuot ? kq.tuSai : [];

  // Đọc đủ hết (kể cả cộng dồn) thì tự dừng nghe.
  useEffect(() => {
    if (noi.dangNghe && kq.soDung === kq.soChu) noi.dung();
  }, [noi, kq.soDung, kq.soChu]);

  // Mic tắt → chấm một lần cho lượt này, cộng dồn với các lượt trước.
  useEffect(() => {
    if (luot === 0 || noi.dangNghe || daXet.current === luot) return;
    daXet.current = luot;
    if (!noi.chu) {
      nhac(noi.loi || 'Hổ chưa nghe thấy gì. Con bấm micro rồi đọc to hơn nhé.');
      return;
    }
    const r = chamCongDon(cau.cau, noi.chu, daDung);
    const sot = r.qua || luot < 2 ? null : r.tuSai;
    // Cập nhật trạng thái ngoài thân effect (tránh render dây chuyền).
    window.setTimeout(() => { setDaDung(r.dung); if (sot) setDocTheo(sot); }, 0);
    if (r.qua) {
      onDung();
      return;
    }
    onSai();
    if (luot >= 2) {
      // Sau 2 lượt vẫn sót: Hổ đọc mẫu riêng các chữ đó, bé đọc theo rồi qua câu.
      window.clearTimeout(hen.current);
      hen.current = window.setTimeout(() => nhac(`Con đọc theo Hổ nhé: ${r.tuSai.join(', ')}.`), 2200);
    }
  }, [luot, noi.dangNghe, noi.chu, noi.loi, cau.cau, daDung, onDung, onSai, nhac]);

  const batDau = () => {
    unlockAudio();
    setLuot((x) => x + 1);
    noi.batDau();
  };

  const chu = cau.cau.split(/\s+/);

  return (
    <div className={s.manCot}>
      <div className={s.giayDoc}>
        <div className={s.cauDoc}>
          {chu.map((t, k) => {
            const trang = kq.dung[k] ? s.chuDung : xongLuot ? s.chuLai : '';
            return (
              <button key={k} type="button" className={cx(s.chuDoc, trang)} onClick={() => { unlockAudio(); speakText(t.replace(/[.,!?]/g, '')); }}>
                {t}
              </button>
            );
          })}
        </div>
        {tuSai.length > 0 && <p className={s.nhacLai}>Đọc lại chữ “{tuSai.join('”, “')}” nhé!</p>}
        {docTheo && docTheo.length > 0 && !noi.dangNghe && (
          <div className={s.hangNgang}>
            <button type="button" className={s.nutNhoLoa} onClick={() => { unlockAudio(); docCham(docTheo.join(', ')); }}>
              <LoaTo size={26} /> Nghe Hổ đọc: {docTheo.join(', ')}
            </button>
            <button type="button" className={cx(s.nutTo, s.nutXanh)} disabled={khoa} onClick={onDung}>Con đã đọc theo Hổ</button>
          </div>
        )}
        {noi.dangNghe && (
          <p className={s.dangNghe}>
            <small className={s.nhanNghe}>Hổ nghe được:</small> {nghe.length > 60 ? `…${nghe.slice(-60).replace(/^\S*\s/, '')}` : nghe || '…'}
          </p>
        )}
      </div>
      <button type="button" className={cx(s.nutNhoLoa, goiY >= 3 && s.chiRa)} onClick={() => { unlockAudio(); docCham(cau.cau); }}>
        <LoaTo size={26} /> Nghe Hổ đọc mẫu
      </button>
      {noi.coHoTro && !tuChamKhiLoi ? (
        <>
          <button
            type="button"
            className={cx(s.nutMic, noi.dangNghe && s.nutMicNghe, goiY >= 3 && !noi.dangNghe && s.chiRa)}
            disabled={khoa}
            onClick={() => (noi.dangNghe ? noi.dung() : batDau())}
          >
            <Mic size={48} dangNghe={noi.dangNghe} /> {noi.dangNghe ? 'Đọc xong rồi' : luot ? 'Đọc lại' : 'Bấm rồi đọc'}
          </button>
          {(goiY >= 3 || !!noi.loi) && (
            <button type="button" className={cx(s.nutTo, s.nutNhat)} disabled={khoa} onClick={() => setTuChamKhiLoi(true)}>
              Hổ nghe chưa rõ? Con tự chấm
            </button>
          )}
        </>
      ) : (
        <ThuAmTuCham khoa={khoa} onDung={onDung} nhac={nhac} />
      )}
    </div>
  );
}

/* ─────────── 6. Nghe – viết ─────────── */

const AM_DAU = /^(ngh|ng|nh|ch|tr|th|kh|gh|gi|ph|qu|[bcdđghklmnpqrstvx])/i;

function TachAm({ tieng, sang }: { tieng: string; sang: boolean }) {
  const m = tieng.match(AM_DAU);
  if (!m || !sang) return <span>{tieng}</span>;
  return (
    <span>
      <span className={s.amSang}>{m[0]}</span>
      {tieng.slice(m[0].length)}
    </span>
  );
}

export function ManNgheViet({ cau, goiY, khoa, onDung, onSai }: PropsMan<CauNgheViet>) {
  const [bo, setBo] = useState<string[]>([]);
  const [xong, setXong] = useState(false);
  const mau = [s.oXanhLa, s.oVang, s.oHong, s.oXanh];

  const chon = (t: string) => {
    if (khoa || xong || bo.includes(t)) return;
    unlockAudio();
    if (t === cau.dung) {
      setXong(true);
      onDung();
    } else {
      setBo((b) => [...b, t]);
      onSai();
    }
  };

  return (
    <div className={s.manCot}>
      <div className={s.hangViet}>
        <div className={s.nutNghe}>
          <button type="button" className={s.nutLoaTo} onClick={() => { unlockAudio(); speakText(cau.cauDu); }} aria-label="Nghe lại câu">
            <TaiNghe size={64} />
          </button>
          <button type="button" className={s.nutCham} onClick={() => { unlockAudio(); docCham(cau.cauDu); }}>Nghe chậm</button>
        </div>
        <div className={s.oLi}>
          <span className={s.chuViet}>
            {cau.truoc && `${cau.truoc} `}
            <span className={cx(s.oDien, xong && s.oDienXong)}>{xong ? cau.dung : goiY >= 3 ? <i>{cau.dung}</i> : ''}</span>
            {/^[.?!]$/.test(cau.sau) ? cau.sau : ` ${cau.sau}`}
          </span>
        </div>
      </div>
      <div className={cx(s.hangNgang, cau.chon.length === 4 && s.hangBon)}>
        {cau.chon.map((t, k) => (
          <button
            key={t}
            type="button"
            className={cx(s.nutO, s.nutTu, mau[k % mau.length], bo.includes(t) && s.mo, xong && t === cau.dung && s.dung, goiY >= 3 && !xong && t === cau.dung && s.chiRa)}
            disabled={khoa}
            onClick={() => chon(t)}
          >
            <TachAm tieng={t} sang={goiY >= 1} />
          </button>
        ))}
      </div>
      {goiY >= 1 && !xong && <p className={s.chuThich}>Âm đầu được tô màu cam. Con nghe chậm rồi chọn lại nhé.</p>}
    </div>
  );
}

/* ─────────── 7. Cổng chính tả ─────────── */

export function ManCong({ cau, goiY, khoa, onDung, onSai, anh }: PropsMan<CauCong>) {
  const [j, setJ] = useState(0);
  const [qua, setQua] = useState<[string[], string[]]>([[], []]);
  const [lac, setLac] = useState(0);
  const t = cau.tieng[j];
  const xong = j >= cau.tieng.length;

  const di = (k: 0 | 1) => {
    if (khoa || xong) return;
    unlockAudio();
    const cong = cau.cong[k];
    if (cong.hep === t.hep) {
      const moi: [string[], string[]] = [[...qua[0]], [...qua[1]]];
      moi[k].push(t.tieng);
      setQua(moi);
      setJ(j + 1);
      if (j + 1 >= cau.tieng.length) onDung();
      else speakText(`${t.tieng}. Tiếp theo: ${cau.tieng[j + 1].tieng}.`);
    } else {
      setLac((x) => x + 1);
      onSai();
    }
  };

  const url = t?.anh ? anh[t.anh] : undefined;
  const nguyenAm = t ? boThanh(t.con)[0] : '';

  return (
    <div className={s.manCot}>
      <div className={cx(s.canh, s.canhXanh, s.canhCong)}>
        {cau.cong.map((c, k) => (
          <button
            key={c.chu}
            type="button"
            className={cx(s.cong, !xong && goiY >= 3 && c.hep === t.hep && s.chiRa)}
            disabled={khoa}
            onClick={() => di(k as 0 | 1)}
            aria-label={`Cổng ${c.chu}`}
          >
            <Cong chu={c.chu} mau={c.hep ? 'pink' : 'blue'} size={190} />
            <span className={s.choQua}>
              {cau.anCho && goiY < 1 && !xong
                ? <i className={s.choAn}>?</i>
                : c.cho.map((v) => (
                  <i key={v} className={cx(goiY >= 1 && !xong && v === nguyenAm && s.amSangO)}>{v}</i>
                ))}
            </span>
            <span className={s.daQua}>
              {qua[k].map((w) => <b key={w} className={s.hienRa}>{w}</b>)}
            </span>
          </button>
        ))}
      </div>
      {!xong && t && (
        <div className={cx(s.theTieng, lac > 0 && s.rung)} key={`${j}-${lac}`}>
          {url && /^https?:\/\//i.test(url) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="" draggable={false} />
          )}
          <span className={s.chuTieng}>
            <span className={s.oDauTrong}>?</span>
            <span className={cx(goiY >= 1 && s.amSang)}>{t.con[0]}</span>
            {t.con.slice(1)}
          </span>
          <button type="button" className={s.nutLoaNho} onClick={() => { unlockAudio(); speakText(t.tieng); }} aria-label={`Nghe ${t.tieng}`}>
            <LoaTo size={30} />
          </button>
          <span className={s.tayChi}><NgonTay size={40} /></span>
        </div>
      )}
      <p className={s.chuThich}>Chạm vào cổng để dẫn tiếng đi qua.</p>
    </div>
  );
}
